// Browser check using a disposable plan, independent of existing user projects.
const assert=require('node:assert/strict');
const path=require('node:path');
module.exports=async function rotation(page,cdp,touch=false){
  const plan={version:1,name:'Поворот',w:30,h:20,north:22.35,objects:[
    {kind:'house',name:'Будинок',x:11,y:7,w:8,h:6},
    {kind:'walk',name:'Доріжка',x:0,y:0,points:[[2,10],[4,10],[6,10]],weight:1}
  ].map((o,i)=>({id:'o'+(i+1),note:'',...o}))};
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem(projectPrefix+activeId)).plan);
  const house=async()=>(await saved()).objects[0];
  await page.setInputFiles('#upload',{name:'rotation.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))});
  await page.waitForFunction(()=>project.name==='Поворот');
  await page.click('#edit');
  await page.evaluate(()=>select('o1',false));
  const center=async selector=>{
    const {x,y,width,height}=await page.locator(selector.startsWith('[data-index')?'#overlay '+selector:selector).boundingBox();
    return {x:x+width/2,y:y+height/2};
  };
  const start=await center('[data-rotate]');
  const a=await center('#overlay [data-index="0"]'),b=await center('#overlay [data-index="2"]');
  const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  const end={x:mid.x+mid.y-start.y,y:mid.y};
  if(touch){
    const dispatch=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    await dispatch('touchStart',start);
    await dispatch('touchMove',end);
    await dispatch('touchEnd');
  }else{
    await page.mouse.move(start.x,start.y);
    await page.mouse.down();
    await page.mouse.move(end.x,end.y,{steps:5});
    await page.mouse.up();
  }
  assert.equal((await house()).rotation,90);
  if(touch)return console.log('Touch rotation OK');
  await page.click('#undo');
  assert.deepEqual(await house(),plan.objects[0]);
  await page.click('#redo');
  assert.equal((await house()).rotation,90);
  await page.evaluate(()=>select('o1'));
  await page.click('[data-turn="-90"]');
  assert.deepEqual(await house(),plan.objects[0]);
  const input=page.locator('#details [name=rotation]');
  await input.fill('22.35');
  assert.deepEqual(await house(),plan.objects[0]);
  await input.press('Enter');
  assert.equal((await house()).rotation,22.35);
  if(process.env.CHECK_SHOTS)await page.screenshot({path:path.join(process.env.CHECK_SHOTS,'rotation.png')});
  const fixed=await center('[data-index="2"]'),moving=await center('[data-index="0"]');
  await page.mouse.move(moving.x,moving.y);
  await page.mouse.down();
  await page.mouse.move(moving.x-31,moving.y-49,{steps:4});
  await page.mouse.up();
  const corner=await center('[data-index="2"]');
  assert.ok(Math.hypot(fixed.x-corner.x,fixed.y-corner.y)<.1);
  assert.ok((await house()).w>8 && (await house()).h>6);
  await page.evaluate(()=>select('o2'));
  await page.click('[data-turn="90"]');
  assert.deepEqual((await saved()).objects[1].points,[[4,8],[4,10],[4,12]]);
  await page.click('#export');
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#menu').getByText('Проєкт JSON').click()]);
  const bytes=require('node:fs').readFileSync(await download.path());
  const exported=await saved();
  assert.deepEqual(JSON.parse(bytes),exported);
  await page.setInputFiles('#upload',{name:'roundtrip.json',mimeType:'application/json',buffer:bytes});
  await page.waitForFunction(name=>project.name!==name,exported.name);
  assert.deepEqual((await saved()).objects,exported.objects);
  if(await page.locator('#view').isVisible())await page.click('#view');
  await page.click('#show3d');
  await page.locator('#scene3d canvas').waitFor();
  await page.click('#showPlan');
  const data=await saved();
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>project),data);
  console.log('Rotation, preview, resize, history, project and 3D OK');
};
