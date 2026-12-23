const assert=require('node:assert/strict');
const path=require('node:path');
const example={version:1,name:'Висоти схилу',w:24,h:24,north:22.35,
  objects:[{id:'o1',x:0,y:0,kind:'parcel',name:'Ділянка',color:'#4c873f',note:'',points:[[1,1],[23,1],[23,23],[1,23]]},
    {id:'o2',kind:'house',name:'Будинок',x:5,y:8,w:9,h:6,note:''}],
  heights:[[4,4,102],[12,4,102.4],[20,4,102.8],[4,12,101],[12,12,101.4],[20,12,101.8],
    [4,20,100],[12,20,100.4],[20,20,100.8]]};

async function terrain(page,touch,standalone=false){
  const ui=page.locator(standalone?'main':'#scene3d');
  const loc=id=>ui.locator('#'+id);
  const ready=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const press=async id=>{await loc(id)[touch?'tap':'click']();await ready()};
  const state=()=>page.evaluate(()=>JSON.stringify({project,undo,redo}));
  async function load(plan){
    await page.setInputFiles(standalone?'#file':'#upload',{
      name:'terrain.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))
    });
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,plan.name);
    if(!standalone)await page.click('#show3d');
    await ready();
  }
  await load(example);
  const before=standalone?null:await state();
  await press('home');
  await press('terrainStart');
  assert.ok(await loc('terrainPanel').isVisible());
  assert.ok(await loc('eyeStart').isHidden());
  assert.match(await loc('terrainStats').innerText(),/52,9 % · 256 м²/);
  assert.match(await loc('terrainCheck').innerText(),/0,00 м/);
  const canvas=ui.locator('canvas');
  const {width:w,height:h}=await canvas.boundingBox();
  const tap=async dx=>canvas[touch?'tap':'click']({position:{x:w/2+dx,y:h/2}});
  await tap(0);
  assert.match(await loc('terrainReading').innerText(),/Позначка на плані · 101,40 м/);
  if(process.env.CHECK_SHOTS)await page.screenshot({path:path.join(process.env.CHECK_SHOTS,
      'terrain-'+(standalone?'portable':'editor')+(touch?'-touch':'')+'.png')});
  await tap(25);
  assert.match(await loc('terrainReading').innerText(),/Оцінка між точками/);
  await tap(w*.44);
  assert.match(await loc('terrainReading').innerText(),/немає даних/);
  await press('angle');
  await press('plus');
  await press('terrainBack');
  assert.equal(await loc('home').getAttribute('aria-pressed'),'true');
  await press('terrainStart');
  await page.keyboard.press('Escape');
  assert.ok(await loc('terrainPanel').isHidden());
  assert.ok(await loc('terrainStart').isVisible());
  if(!standalone){
    await page.click('#showPlan');
    assert.equal(await state(),before);
  }
  await load({...example,name:'Поодинокі точки',heights:example.heights.slice(0,2)});
  await press('terrainStart');
  assert.match(await loc('terrainStats').innerText(),/плоска/);
  assert.ok(await loc('terrainScale').isHidden());
  if(!standalone)await page.click('#showPlan');
  await load({...example,name:'Без висот',heights:[]});
  assert.ok(await loc('terrainPanel').isHidden());
  assert.ok(await loc('terrainStart').isHidden());
  if(!standalone)await page.click('#showPlan');
  console.log('Terrain OK',standalone?'standalone':'editor',touch?'touch':'mouse');
}
module.exports={example,terrain};
