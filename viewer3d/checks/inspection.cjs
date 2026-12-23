const assert=require('node:assert/strict');
const path=require('node:path');
const example={version:1,name:'Сад біля будинку',w:24,h:16,north:22.35,objects:[
  {kind:'house',name:'Дачний будинок',vertical:true,x:9.875,y:4.75,w:4.25,h:6.5,
    note:'Вхід із боку тераси. Димар на західній стіні.',photoUrl:'https://photos.example.test/house'},
  {kind:'carportShed',name:'Навіс із сараєм',x:2,y:6,w:3.6,h:8.4},
  {kind:'walk',name:'До будинку',points:[[7,15],[7,11],[9.8,11]],weight:1.15,smooth:true},
  {kind:'tree',species:'apple',name:'Яблуня біля воріт',x:17,y:3,w:4,h:4},
  {kind:'tree',species:'apple',name:'Яблуня біля входу',x:16,y:9,w:4,h:4},
  {kind:'tree',name:'Приховано',x:3,y:2,w:4,h:4,hidden:true},
  {kind:'text',name:'В’їзд',x:2.25,y:14.65,w:3,h:.95,photoUrl:'javascript:alert(1)'},
  {kind:'line',name:'Вісь',points:[[1,8],[23,8]]},
  {kind:'rect',name:'Грядка <1>',x:2,y:2,w:2,h:1,note:'<img src="test">'},
  {kind:'flower',name:'Тюльпани',x:10,y:12,w:4,h:1}
].map((o,i)=>({id:'o'+(i+1),x:0,y:0,note:'',...o}))};

async function inspection({page,cdp},touch,standalone=false){
  const ui=page.locator(standalone?'body':'#scene3d');
  const press=selector=>ui.locator(selector)[touch?'tap':'click']();
  const state=()=>page.evaluate(()=>JSON.stringify({project,undo,redo}));
  const load=async plan=>{
    await page.setInputFiles(standalone?'#file':'#upload',{name:'garden.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))});
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,plan.name);
    if(!standalone)await page.click('#show3d');
    await ui.locator('canvas').waitFor();
  };
  let photos=0;
  await page.context().route('https://photos.example.test/**',route=>{
    photos++;
    return route.fulfill({contentType:'text/plain',body:'Test photo'});
  });
  await load(example);
  const before=standalone?null:await state();
  const image=async name=>{
    if(!process.env.CHECK_SHOTS)return;
    await page.screenshot({path:path.join(process.env.CHECK_SHOTS,name+(standalone?'-standalone':'')+(touch?'-touch':'')+'.png')});
  };
  const card=ui.locator('#objectCard');
  await press('#above');
  const {x,y,width,height}=await ui.locator('canvas').boundingBox();
  const mid={x:x+width/2,y:y+height/2};
  const click=()=>touch?page.touchscreen.tap(mid.x,mid.y):page.mouse.click(mid.x,mid.y);
  await click();
  await card.waitFor();
  assert.equal(await ui.locator('#cardTitle').textContent(),'Дачний будинок');
  assert.match(await ui.locator('#cardMetrics').textContent(),/4,25 × 6,5 м/);
  assert.equal(await ui.locator('#cardPhoto').getAttribute('target'),'_blank');
  assert.equal(await ui.locator('#cardPhoto').getAttribute('rel'),'noopener noreferrer');
  assert.equal(photos,0);
  if(!touch&&!standalone){
    const [popup]=await Promise.all([page.waitForEvent('popup'),press('#cardPhoto')]);
    await popup.waitForLoadState();
    assert.equal(photos,1);
    await popup.close();
  }
  await press('#home');
  await image('selected');
  await press('#cardClose');
  if(touch){
    const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    const a={...mid,id:1},b={x:mid.x+65,y:mid.y,id:2};
    await send('touchStart',a);
    await send('touchMove',{...a,x:a.x+34});
    await send('touchMove',a);
    await send('touchEnd');
    await send('touchStart',a,b);
    await send('touchMove',a,{...b,x:b.x+18});
    await send('touchEnd');
  }else{
    await page.mouse.move(mid.x,mid.y);
    await page.mouse.down();
    await page.mouse.move(mid.x+35,mid.y,{steps:3});
    await page.mouse.move(mid.x,mid.y,{steps:3});
    await page.mouse.up();
  }
  assert.ok(await card.isHidden(),'Camera movement must not select a roof');
  await press('#angle');
  await press('#stats');
  assert.equal(await ui.locator('#objectList button').count(),9);
  await image('list');
  await ui.locator('#objectQuery').fill('наВіс');
  assert.equal(await ui.locator('#objectList button').count(),1);
  await press('[data-object=o2]');
  assert.equal(await ui.locator('#cardTitle').textContent(),'Навіс із сараєм');
  assert.ok(await ui.locator('#cardPhoto').isHidden());
  await press('#stats');
  await press('[data-object=o9]');
  assert.equal(await ui.locator('#cardNote').textContent(),'<img src="test">');
  await press('#stats');
  await press('[data-object=o7]');
  assert.ok(await ui.locator('#cardPhoto').isHidden());
  await press('#objectsOnly');
  assert.ok(await card.isHidden());
  await press('#stats');
  assert.equal(await ui.locator('#objectList button').count(),6);
  assert.equal(await ui.locator('[data-object=o7]').count(),0);
  await press('[data-object=o4]');
  assert.equal(await ui.locator('#cardTitle').textContent(),'Яблуня біля воріт');
  assert.equal(await ui.locator('#cardEdit').isVisible(),!standalone);
  if(standalone){
    await load({...example,name:'Порожній',objects:[]});
    assert.ok(await card.isHidden());
  }else{
    assert.equal(await state(),before);
    await press('#cardEdit');
    assert.equal(await page.evaluate(()=>edit&&selected),'o4');
    assert.equal(await page.locator('#details input[name=name]').inputValue(),'Яблуня біля воріт');
    assert.equal(await state(),before);
    await page.click('#view');
    await page.click('#show3d');
    await card.waitFor();
    await press('#stats');
    await press('[data-object=o1]');
    await page.click('#edit');
    assert.equal(await page.evaluate(()=>edit&&selected),'o1');
    assert.equal(await state(),before);
  }
  console.log('3D selection OK',touch?'touch':'mouse',standalone?'standalone':'editor');
}
module.exports={inspection,example};
