// Local integration check. Playwright and desktop Chrome are optional test tools.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const gallery = require('./gallery.cjs');

const root = path.resolve(__dirname, '../..');
const bundle = 'viewer3d/dist/viewer.js';
const files = ['index.html','style.css','logo.svg','LICENSE-icons.txt','app.js','icons.js',
  'dimensions.js','site.js','species.js','garden.js','roof.js',bundle,'viewer3d/dist/LICENSES.txt'];

// Only serve the public files, even when testing from the workspace root.
function stage(dir) {
  const workflow = fs.readFileSync(path.join(root,'.github/workflows/pages.yml'),'utf8');
  const copied = [...workflow.matchAll(/^ +cp (.+) public\/\S*$/gm)].flatMap(m=>m[1].split(/\s+/));
  assert.deepEqual(copied.sort(), [...files].sort(), 'Review the public file list');
  const target = path.join(dir,'leland');
  fs.mkdirSync(path.join(target,'viewer3d/dist'), {recursive:true});
  for (const file of files) fs.copyFileSync(path.join(root,file),path.join(target,file));
  const types = {'.html':'text/html','.css':'text/css','.svg':'image/svg+xml','.js':'text/javascript','.txt':'text/plain'};
  return http.createServer((req,res)=>{
    const staged = req.url.startsWith('/leland/');
    const file = req.url.slice(staged ? 8 : 1) || 'index.html';
    if (!files.includes(file)) return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type':types[path.extname(file)]+'; charset=utf-8'});
    res.end(fs.readFileSync(path.join(staged ? target : root,file)));
  });
}

// Identical crowns exactly 10 m apart provide a scale on the overhead image.
const parcel = (a,b)=>({kind:'parcel',color:'#407650',points:[[a,1],[b,1],[b,19],[a,19]]});
const tree = x=>({kind:'tree',x,y:12,w:3,h:3,color:'#ef00ff'});
const fixture = {version:1,name:'Test B',w:30,h:20,north:22.35,objects:[
  parcel(0,14),parcel(14,14.4),parcel(14.4,30),
  {kind:'house',vertical:true,x:16,y:3,w:4,h:6},tree(8),tree(18),
  {kind:'shrub',hidden:true,w:1,h:1},{kind:'pond',x:31,y:10,w:2,h:2},
  {kind:'redline',points:[[1,17],[15,16],[29,17]]},
  {kind:'walk',points:[[18,9],[18,11],[7,11],[7,16]],weight:1},
  {kind:'rect',paved:true,x:16,y:9,w:5,h:3,color:'#d2aa86'},
  {kind:'circle',x:4,y:4,w:3,h:3}
].map((o,i)=>({id:'o'+(i+1),x:0,y:0,name:o.kind,note:'',...o}))};

const read = page=>page.evaluate(()=>({project,undo,redo,activeId}));
const saved = page=>page.evaluate(()=>JSON.parse(localStorage.getItem(projectPrefix+activeId)).plan);
const canvas = '#scene3d canvas';
async function enter(page) {
  await page.click('#show3d');
  await page.locator(canvas).waitFor();
  assert.equal(await page.locator(canvas).count(),1);
}
async function leave(page) {
  await page.click('#showPlan');
  assert.equal(await page.locator(canvas).count(),0);
  assert.equal(await page.locator('#stage').evaluate(el=>el.inert),false);
}
async function draw(page) {
  await page.click('#edit');
  await page.click('[data-tool=rect]');
  const {x,y,width,height}=await page.locator('#plan').boundingBox();
  await page.mouse.move(x+width*.35,y+height*.36);
  await page.mouse.down();
  await page.mouse.move(x+width*.48,y+height*.5,{steps:4});
  await page.mouse.up();
  const data = (await read(page)).project;
  assert.equal(data.objects.at(-1).kind,'rect');
  assert.deepEqual(await saved(page),data);
  await page.click('#view');
}
async function openFixture(page) {
  await page.setInputFiles('#upload',{name:'B.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});
  await page.waitForFunction(()=>project.name==='Test B');
  assert.deepEqual(await saved(page),fixture);
}
async function twoDimensions(page,requests) {
  assert.equal((await read(page)).project.objects.length,0);
  await draw(page);
  const data = await saved(page);
  await page.reload();
  assert.deepEqual((await read(page)).project,data);
  for(const format of ['SVG','PNG']) {
    await page.click('#export');
    const [image]=await Promise.all([page.waitForEvent('download'),page.locator('#menu').getByText(format).click()]);
    const contents=fs.readFileSync(await image.path());
    if(format==='SVG') assert.match(contents.toString(),/<svg[^>]+id="plan"/);
    else assert.equal(contents.subarray(1,4).toString(),'PNG');
  }
  await page.click('#export');
  const [download] = await Promise.all([page.waitForEvent('download'),page.locator('#menu').getByText('Проєкт JSON').click()]);
  assert.match(download.suggestedFilename(),/_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.json$/);
  const bytes = fs.readFileSync(await download.path());
  assert.deepEqual(JSON.parse(bytes),data);
  await page.setInputFiles('#upload',{name:'copy.json',mimeType:'application/json',buffer:bytes});
  await page.waitForFunction(name=>project.name!==name,data.name);
  assert.deepEqual((await saved(page)).objects,data.objects);
  assert.ok(!requests.some(url=>url.endsWith(bundle)), '3D must load lazily');
}

async function listeners(cdp) {
  const list=[];
  for (const expression of ['window','document']) {
    const {result:{objectId}}=await cdp.send('Runtime.evaluate',{expression});
    const {listeners}=await cdp.send('DOMDebugger.getEventListeners',{objectId,depth:1});
    list.push(...listeners.map(l=>[expression,l.type,l.useCapture,l.lineNumber].join('/')));
    await cdp.send('Runtime.releaseObject',{objectId});
  }
  return list.sort();
}
async function cycles(page,cdp) {
  const state=await read(page);
  const before=await listeners(cdp);
  let during;
  for(let i=0;i<10;i++) {
    await enter(page);
    const mounted=await listeners(cdp);
    if(!i) during=mounted;
    assert.deepEqual(mounted,during);
    if(!i) {
      await page.waitForTimeout(320);
      const frames=await page.evaluate(()=>window.frameCount);
      await page.waitForTimeout(550);
      assert.equal(await page.evaluate(()=>window.frameCount),frames,'Idle animation loop');
    }
    await leave(page);
    assert.deepEqual(await listeners(cdp),before);
    assert.deepEqual(await read(page),state);
  }
  console.log('10 cycles, idle, window/document listeners',before.length,during.length,before.length);
}
async function crowns(page) {
  const png = await page.locator(canvas).screenshot();
  return page.evaluate(async encoded=>{
    const img=await createImageBitmap(new Blob([Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))]));
    const c=document.createElement('canvas');
    c.width=img.width; c.height=img.height;
    const ctx=c.getContext('2d');
    ctx.drawImage(img,0,0);
    const {data}=ctx.getImageData(0,0,c.width,c.height);
    const groups=[[],[]];
    for(let i=0;i<data.length;i+=4) {
      if(data[i]>110 && data[i+2]>110 && data[i+1]<70) {
        const x=(i/4)%c.width;
        groups[+(x>=c.width/2)].push(x);
      }
    }
    return groups.map(xs=>xs.reduce((s,x)=>s+x,0)/xs.length);
  },png.toString('base64'));
}
async function moveTree(page) {
  await enter(page);
  await page.click('#scene3d #home');
  await page.click('#scene3d #above');
  const [a,b]=await crowns(page);
  const ppm=(b-a)/10;
  assert.ok(ppm>5,'Missing crown pixels');
  await page.click('#edit');
  await page.click('#labels [data-id="o5"]');
  await page.keyboard.press('Shift+ArrowRight');
  assert.equal((await saved(page)).objects[4].x,9);
  await page.click('#view');
  await enter(page);
  // The selected tree is highlighted on return from 2D. Measure its plan
  // colour only after explicitly checking the selection and restoring it.
  assert.equal(await page.textContent('#scene3d #cardTitle'),'tree');
  await page.click('#scene3d #cardClose');
  const [moved,still]=await crowns(page);
  assert.ok(Math.abs((moved-a)/ppm-1)<.05 && Math.abs(still-b)<1);
  await page.click('#edit');
  await page.click('#undo');
  assert.deepEqual(await saved(page),fixture);
  await page.click('#view');
  await enter(page);
  const [back]=await crowns(page);
  assert.ok(Math.abs(back-a)<1);
  console.log('Crown displacement and undo (m)',((moved-a)/ppm).toFixed(3),((back-a)/ppm).toFixed(3));
  await leave(page);
}

async function objectsOnly(page,{standalone=false,touch=false}={}) {
  const ui=page.locator(standalone?'main':'#scene3d');
  const button=ui.locator('#objectsOnly'),grid=ui.locator('#grid');
  const press=async target=>{
    if(touch) {
      // Suppress Chrome's transient blue tap rectangle before it is composited.
      await target.evaluate(btn=>btn.style.webkitTapHighlightColor='transparent');
      await target.tap();
    } else await target.click();
    // Wait for the queued WebGL repaint and its presentation before capturing.
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  };
  // Compare only the rendered scene. Chrome antialiases the floating buttons
  // differently after a click. Check the controls separately below.
  const shot=()=>ui.locator('canvas').screenshot({
    style:'.toolbar,.info,.compass,.dimension{visibility:hidden!important}'
  });
  const state=standalone ? null : await read(page);
  if(standalone) {
    await page.setInputFiles('#file',{name:'B.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,fixture.name);
  } else await enter(page);
  await press(ui.locator('#above'));
  await ui.locator('#above[aria-pressed=true]').waitFor();
  if(await grid.getAttribute('aria-pressed')==='true') await press(grid);
  let clean,normal;
  for(const enabled of [false,true]) {
    if(enabled) await press(grid);
    const before=await shot();
    if(normal) assert.ok(!before.equals(normal),'Grid did not appear');
    normal=before;
    await press(button);
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    assert.ok(await grid.isDisabled());
    assert.equal(await ui.locator('.dimension:visible, #area:visible, #sheetSize:visible').count(),0);
    assert.ok(await ui.locator('#home').isVisible());
    const after=await shot();
    assert.ok(!before.equals(after),'Missing visual change');
    if(clean) assert.ok(clean.equals(after),'Grid leaked into objects-only view');
    clean=after;
    await press(button);
    assert.equal(await button.getAttribute('aria-pressed'),'false');
    assert.equal(await grid.getAttribute('aria-pressed'),String(enabled));
    assert.ok(await grid.isEnabled());
    assert.ok(await ui.locator('#sheetSize').isVisible());
    const restored=await shot();
    if(process.env.CHECK_SHOTS) {
      const key=[standalone?'standalone':'editor',touch?'touch':'mouse',enabled?'grid':'plain'].join('-');
      for(const [mode,bytes] of Object.entries({before,after,restored}))
        fs.writeFileSync(path.join(process.env.CHECK_SHOTS,key+'-'+mode+'.png'),bytes);
    }
    assert.ok(before.equals(restored),'Scene did not return to its original appearance');
  }
  await press(button);
  if(standalone) {
    await page.setInputFiles('#file',{name:'empty.json',mimeType:'application/json',
      buffer:Buffer.from(JSON.stringify({...fixture,name:'Empty',objects:[]}))});
    await page.waitForFunction(()=>document.getElementById('projectName').textContent==='Empty');
  } else {
    await leave(page);
    assert.deepEqual(await read(page),state);
    assert.deepEqual(await saved(page),state.project);
    await enter(page);
  }
  assert.equal(await button.getAttribute('aria-pressed'),'false');
  assert.equal(await grid.getAttribute('aria-pressed'),'true');
  await press(grid);
  if(!standalone) await leave(page);
  console.log('Objects only, grid off/on, exact restoration',standalone?'standalone':'editor',touch?'touch':'mouse');
}

async function routeAccuracy(page) {
  const {describeScene}=await import('../scene-data.js');
  const {routePaths}=await import('../routes.js');
  const sample={kind:'walk',weight:1,x:2,y:4,w:8,h:9};
  const walks=[
    ...gallery.objects.filter(o=>o.kind==='walk'),
    sample,{...sample,points:[[0,2],[3,8],[8,1]]},
    {...sample,w:80,h:64,curve:[['m',[0,0]],['l',[.1,.3]],['c',[1,1],[0,1],[1,0]]]},
    {...sample,smooth:true,points:[[1,1],[3,5],[3.2,4],[11,12],[10,1]]}
  ].map((o,i)=>({...o,id:'w'+i}));
  const scene=describeScene({...gallery,objects:walks});
  const paths=scene.objects.map(o=>routePaths(o.shape.commands)[0].map(v=>
    [v.x+gallery.w/2,gallery.h/2-v.y]));
  // Sample the editor's real SVG independently of the 3D subdivision.
  const error=await page.evaluate(({walks,paths})=>{
    let worst=0;
    for(const [i,walk] of walks.entries()) {
      const svg=strokeGeometry(walk);
      const length=svg.getTotalLength(),n=Math.ceil(length/.01);
      const line=paths[i];
      for(let k=0;k<=n;k++) {
        const p=svg.getPointAtLength(k*length/n);
        // getPointAtLength ignores the enclosing rotation applied by rotatedArt.
        if(walk.rotation&&!walk.points)[p.x,p.y]=turnPoint([p.x,p.y],pivot(walk),walk.rotation);
        let nearest=Infinity;
        for(let j=1;j<line.length;j++) {
          const [x,y]=line[j-1],dx=line[j][0]-x,dy=line[j][1]-y;
          const t=Math.min(1,Math.max(0,((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy)));
          nearest=Math.min(nearest,(p.x-x-t*dx)**2+(p.y-y-t*dy)**2);
        }
        worst=Math.max(worst,nearest);
      }
    }
    return Math.sqrt(worst);
  },{walks,paths});
  console.log('SVG vs 3D axis, worst sampled error (mm)',(1000*error).toFixed(2));
  assert.ok(error<=.05);
}

async function surfaces(page,standalone=false) {
  const ui=page.locator(standalone ? 'body' : '#scene3d');
  async function load(plan) {
    await page.setInputFiles(standalone ? '#file' : '#upload',{
      name:'E.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))
    });
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,plan.name);
    if(!standalone) await enter(page);
  }
  await load(gallery);
  assert.ok(await ui.locator('#shapeWarning').isHidden());
  assert.match(await ui.locator('#counts').textContent(),/Покриття й водойми9/);
  assert.match(await ui.locator('#counts').textContent(),/Доріжки та дороги5/);
  assert.match(await ui.locator('#counts').textContent(),/Будинки1Інші споруди й малі об’єкти17/);
  assert.match(await ui.locator('#counts').textContent(),/Плоскі проєкції8Пропущено0Усього116/);
  assert.match(await ui.locator('#counts').textContent(),/Дерева32Кущі21Багаторічники5Ліани5Злаки2Сад і город10/);
  assert.equal(await ui.locator('#count').textContent(),'Об’єкти · 116');
  for(const view of ['angle','above','home']) {
    await ui.locator('#'+view).click();
    await page.mouse.move(0,0);
    if(process.env.CHECK_SHOTS && !standalone) {
      await ui.locator('canvas').screenshot({path:path.join(process.env.CHECK_SHOTS,'gallery-'+view+'.png')});
    }
  }
  await ui.locator('#objectsOnly').click();
  assert.ok(await ui.locator('#sheetSize').isHidden());
  assert.equal(await ui.locator('#count').textContent(),'Об’єкти · 107');
  for(const view of ['angle','above']){
    await ui.locator('#'+view).click();
    await page.mouse.move(0,0);
    if(process.env.CHECK_SHOTS&&!standalone)
      await ui.locator('canvas').screenshot({path:path.join(process.env.CHECK_SHOTS,'gallery-only-'+view+'.png')});
  }
  if(!standalone) {
    await leave(page);
    assert.deepEqual(await saved(page),gallery);
  }
  const fixtures=require('./small-objects.cjs');
  await load(fixtures);
  assert.match(await ui.locator('#counts').textContent(),/Будинки0Інші споруди й малі об’єкти7/);
  assert.ok(await ui.locator('#home').isHidden());
  if(!standalone) {
    if(process.env.CHECK_SHOTS) {
      await ui.locator('#objectsOnly').click();
      await page.mouse.move(0,0);
      await ui.locator('canvas').screenshot({path:path.join(process.env.CHECK_SHOTS,'fixtures.png')});
    }
    await leave(page);
  }
  const garden=require('./garden.cjs');
  await load(garden);
  assert.match(await ui.locator('#counts').textContent(),/Дерева4Кущі6Сад і город10/);
  assert.match(await ui.locator('#counts').textContent(),/Плоскі проєкції0Пропущено0Усього20/);
  await ui.locator('#objectsOnly').click();
  for(const view of ['angle','above']){
    await ui.locator('#'+view).click();
    await page.mouse.move(0,0);
    if(process.env.CHECK_SHOTS&&!standalone)
      await ui.locator('canvas').screenshot({path:path.join(process.env.CHECK_SHOTS,'garden-'+view+'.png')});
  }
  if(!standalone){
    await leave(page);
    assert.deepEqual(await saved(page),garden);
    await enter(page);
    await leave(page);
    assert.deepEqual(await saved(page),garden);
  }
  const errorPlan={...gallery,name:'Перетин',objects:[
    ...gallery.objects,{...gallery.objects[0],id:'o'+(gallery.objects.length+1),points:[[10,1],[13,3],[10,3],[13,1]]}
  ]};
  await load(errorPlan);
  await ui.locator('#shapeWarning').waitFor();
  assert.match(await ui.locator('#counts').textContent(),/Лише обрис1/);
  await ui.locator('#home').click();
  if(!standalone) await leave(page);
  console.log('Surface gallery and invalid contour OK',standalone?'standalone':'editor');
}

async function main() {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'leland-check-'));
  const server=stage(dir);
  let browser;
  const errors=[];
  try {
    await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
    const base='http://127.0.0.1:'+server.address().port+'/';
    browser=await chromium.launch({channel:'chrome'});
    console.log('Chrome',browser.version(),files.length,'public files');
    async function create(url,touch=false) {
      const page=await browser.newPage(touch ? {hasTouch:true,isMobile:true,viewport:{width:820,height:1180}} : {viewport:{width:1280,height:840}});
      page.setDefaultTimeout(6500);
      const requests=[];
      page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)});
      page.on('request',r=>requests.push(r.url()));
      await page.route('**/*',route=>{
        const url=route.request().url();
        if (url.startsWith('file:') || url.startsWith(base)) return route.continue();
        errors.push('Unexpected external request');
        return route.abort();
      });
      await page.addInitScript(()=>{
        window.frameCount=0;
        const raf=window.requestAnimationFrame.bind(window);
        window.requestAnimationFrame=fn=>raf(t=>{window.frameCount++;fn(t)});
      });
      await page.goto(url);
      return {page,requests,cdp:await page.context().newCDPSession(page)};
    }
    for(const touch of [false,true]){
      const session=await create(base+'leland/',touch);
      await require('./rotation.cjs')(session.page,session.cdp,touch);
      await require('./height.cjs').height(session.page,touch);
      await require('./roof.cjs').roofs(session.page,touch);
      await require('./shadows.cjs').shadows(session.page,touch);
      await require('./ornamentals.cjs').ornamentals(session.page,touch);
      await require('./eye-level.cjs').eyes(session.page,touch);
      await require('./terrain.cjs').terrain(session.page,touch);
      await require('./external-house.cjs').externalHouse(session.page,touch);
      await require('./inspection.cjs').inspection(session,touch);
      await session.page.close();
    }
    for (const url of [pathToFileURL(path.join(root,'index.html')).href,base,base+'leland/']) {
      const {page,requests,cdp}=await create(url);
      await twoDimensions(page,requests);
      await page.click('#project');
      await page.click('#newProject');
      await page.locator('#form').getByText('Створити',{exact:true}).click();
      await page.click('#view');
      await enter(page);
      assert.match(await page.textContent('#scene3d #count'),/· 0$/);
      await leave(page);
      await openFixture(page);
      await moveTree(page);
      assert.equal(requests.filter(url=>url.endsWith(bundle)).length,1);
      if(url.endsWith('leland/')) {
        await routeAccuracy(page);
        await cycles(page,cdp);
        await projects(page);
        await objectsOnly(page);
        await failures(page,dir);
        await surfaces(page);
      }
      console.log('PASS',url.startsWith('file:')?'file':new URL(url).pathname);
      await page.close();
    }
    const touch=await create(base+'leland/',true);
    await tablet(touch.page,touch.cdp);
    await objectsOnly(touch.page,{touch:true});
    await touch.page.close();
    for(const file of ['viewer3d/index.html','viewer3d/dist/le-dacha-3d.html']) {
      const mobile=file.includes('dist/');
      const standalone=await create(pathToFileURL(path.join(root,file)).href,mobile);
      if(mobile) await standalone.page.setViewportSize({width:390,height:844});
      await objectsOnly(standalone.page,{standalone:true,touch:mobile});
      await surfaces(standalone.page,true);
      await require('./height.cjs').height(standalone.page,mobile,true);
      await require('./roof.cjs').roofs(standalone.page,mobile,true);
      await require('./shadows.cjs').shadows(standalone.page,mobile,true);
      await require('./eye-level.cjs').eyes(standalone.page,mobile,true);
      await require('./terrain.cjs').terrain(standalone.page,mobile,true);
      await require('./external-house.cjs').externalHouse(standalone.page,mobile,true);
      await require('./inspection.cjs').inspection(standalone,mobile,true);
      await standalone.page.close();
    }
    assert.deepEqual(errors,[]);
    console.log('PASS editor checks');
  } finally {
    await browser?.close();
    server.close();
    fs.rmSync(dir,{recursive:true,force:true});
  }
}


async function projects(page) {
  const before=await read(page);
  await enter(page);
  await page.click('#scene3d #grid');
  await page.click('#scene3d #shadows');
  const {x,y,width,height}=await page.locator(canvas).boundingBox();
  await page.mouse.move(x+width/2,y+height/2);
  await page.mouse.down();
  await page.mouse.move(x+width*.6,y+height*.45,{steps:6});
  await page.mouse.up();
  await page.mouse.wheel(0,-140);
  await page.waitForTimeout(200);
  await page.click('#project');
  await page.locator('.projectRow[aria-current=false]').first().click();
  const view=()=>page.evaluate(()=>cameraViews.get(activeId));
  assert.equal(await page.locator(canvas).count(),0);
  await enter(page);
  assert.equal(await page.getAttribute('#scene3d #grid','aria-pressed'),'false');
  assert.equal(await page.getAttribute('#scene3d #shadows','aria-pressed'),'true');
  await page.click('#project');
  await page.locator('.projectRow').filter({hasText:'Test B'}).click();
  assert.deepEqual(await read(page),before);
  const previous=await view();
  assert.ok(previous.grid && !previous.preset && !previous.shadows);
  await enter(page);
  assert.equal(await page.getAttribute('#scene3d #grid','aria-pressed'),'true');
  assert.equal(await page.getAttribute('#scene3d #shadows','aria-pressed'),'false');
  await page.click('#scene3d #shadows');
  await page.keyboard.press('Escape');
  const next=await view();
  assert.ok(next.offset.every((v,i)=>Math.abs(v-previous.offset[i])<1e-5));
  assert.deepEqual(await read(page),before);
  console.log('Projects, history, mouse and camera OK');
}

async function failures(page,dir) {
  const recover=async (pattern,retry=false)=>{
    await page.locator('#retry3d').waitFor();
    assert.match(await page.textContent('#sceneNotice'),pattern);
    assert.equal(await page.locator(canvas).count(),0);
    assert.ok(await page.isVisible('#plan'));
    if(retry) {
      await page.click('#retry3d');
      await page.locator(canvas).waitFor();
      await leave(page);
    }
    const count=(await saved(page)).objects.length;
    await draw(page);
    assert.equal((await saved(page)).objects.length,count+1);
    await page.reload();
    assert.deepEqual((await read(page)).project,await saved(page));
    await enter(page);
    await leave(page);
    await page.reload();
  };
  await enter(page);
  await page.locator(canvas).evaluate(c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await recover(/графічний контекст/);
  await page.evaluate(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args) {
      if(kind==='webgl2') {
        HTMLCanvasElement.prototype.getContext=original;
        return null;
      }
      return original.call(this,kind,...args);
    };
  });
  await page.click('#show3d');
  await recover(/WebGL 2/);
  await page.route('**/'+bundle,r=>r.abort(),{times:1});
  await page.click('#show3d');
  await recover(/завантажити/,true);
  const file=path.join(dir,'leland/index.html');
  const html=fs.readFileSync(file,'utf8');
  const data=await saved(page);
  fs.writeFileSync(file,html.replace('data-src="'+bundle+'"',''));
  await page.reload();
  assert.deepEqual((await read(page)).project,data);
  assert.ok(await page.isHidden('#projection'));
  await draw(page);
  assert.ok(await page.isHidden('#projection'));
  assert.equal(await page.evaluate(()=>typeof window.LeDacha3D),'undefined');
  fs.writeFileSync(file,html);
  await page.reload();
  assert.deepEqual((await read(page)).project,await saved(page));
  await enter(page);
  await leave(page);
  console.log('Context loss, WebGL unavailable, missing JS, 2D-only configuration OK');
}

async function tablet(page,cdp) {
  await openFixture(page);
  await enter(page);
  const touch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  const a={x:280,y:440,id:1},b={x:540,y:450,id:2};
  const swipe=async()=>{
    await touch('touchStart',a);
    await touch('touchMove',{...a,x:330});
    await touch('touchEnd');
  };
  for(const [width,height] of [[820,1180],[1180,820]]) {
    await page.setViewportSize({width,height});
    await page.locator('#scene3d #angle').tap();
    await swipe();
    await page.waitForFunction(()=>sceneHost.shadowRoot.getElementById('angle').getAttribute('aria-pressed')==='false');
    await leave(page);
    const distance=()=>page.evaluate(()=>Math.hypot(...cameraViews.get(activeId).offset));
    const before=await distance();
    await enter(page);
    await touch('touchStart',a,b);
    await touch('touchMove',{...a,x:210},{...b,x:610});
    await touch('touchMove',{...a,x:210});
    await touch('touchMove',{...a,x:230});
    await touch('touchCancel');
    await leave(page);
    assert.ok(await distance()<before,'Pinch did not zoom in');
    await enter(page);
    await cdp.send('Page.setWebLifecycleState',{state:'frozen'});
    await cdp.send('Page.setWebLifecycleState',{state:'active'});
    await page.locator('#scene3d #angle').tap();
    await swipe();
    await page.keyboard.press('ArrowLeft');
    await page.waitForFunction(()=>sceneHost.shadowRoot.getElementById('angle').getAttribute('aria-pressed')==='false');
    assert.equal(await page.locator(canvas).count(),1);
    assert.deepEqual((await read(page)).project,fixture);
  }
  await leave(page);
  console.log('Touch emulation portrait and landscape OK');
}

main().catch(error=>{console.error(error);process.exitCode=1});
