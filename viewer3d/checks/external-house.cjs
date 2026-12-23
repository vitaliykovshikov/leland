const assert=require('node:assert/strict');
const path=require('node:path');
const example={version:1,name:'Будинок з файлу',w:16,h:16,north:22.35,objects:[
  {id:'o1',kind:'house',name:'Дачний будинок',x:5.875,y:4.75,w:4.25,h:6.5,vertical:true,
    rotation:23,heightM:5.4,note:''}
]};

async function externalHouse(page,touch,standalone=false){
  const {sampleHouse}=await import('./house-glb.js');
  const buffer=Buffer.from(await sampleHouse());
  const ui=page.locator(standalone?'main':'#scene3d');
  const loc=id=>ui.locator('#'+id);
  const ready=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const press=async id=>{await loc(id)[touch?'tap':'click']();await ready()};
  const state=()=>page.evaluate(()=>JSON.stringify({project,undo,redo}));
  const shot=async name=>{
    if(process.env.CHECK_SHOTS)await page.screenshot({path:path.join(process.env.CHECK_SHOTS,
      'glb-'+(standalone?'portable-':'editor-')+(touch?'touch-':'')+name+'.png')});
  };
  await page.setInputFiles(standalone?'#file':'#upload',{
    name:'model.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(example))
  });
  await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,example.name);
  const before=standalone?null:await state();
  if(!standalone)await page.click('#show3d');
  await press('above');
  const canvas=ui.locator('canvas');
  const pick=async()=>{await canvas[touch?'tap':'click']();await loc('houseOpen').waitFor()};
  await pick();
  await press('home');
  const upload=bytes=>loc('houseFile').setInputFiles({name:'house.glb',mimeType:'model/gltf-binary',buffer:bytes});
  const broken=async()=>{
    await upload(buffer.subarray(0,42));
    await loc('houseStatus').filter({hasText:'Модель не змінено'}).waitFor();
  };
  await broken();
  assert.ok(await loc('houseRestore').isHidden());
  assert.match(await loc('cardMetrics').textContent(),/Дах/);
  const timings=[];
  for(let i=0;i<3;i++){
    // From file selection through decoding and the first render opportunity.
    await loc('houseFile').evaluate(input=>{
      window.modelTime=new Promise(done=>input.addEventListener('change',()=>{
        const start=performance.now(),status=input.parentElement.querySelector('#houseStatus');
        const observer=new MutationObserver(()=>{
          if(!status.textContent.includes('house.glb'))return;
          observer.disconnect();
          requestAnimationFrame(()=>requestAnimationFrame(()=>done(performance.now()-start)));
        });
        observer.observe(status,{childList:true});
      },{once:true,capture:true}));
    });
    await upload(buffer);
    await loc('houseStatus').filter({hasText:'house.glb'}).waitFor();
    timings.push(Math.round(await page.evaluate(()=>window.modelTime)));
  }
  assert.match(await loc('cardMetrics').textContent(),/5,4 м/);
  assert.doesNotMatch(await loc('cardMetrics').textContent(),/Дах/);
  await shot('card');
  await press('cardClose');
  await shot('facade');
  await press('above');
  await pick();
  assert.match(await loc('cardTitle').innerText(),/Дачний будинок/);
  await press('houseTurn');
  assert.match(await loc('houseStatus').textContent(),/90°/);
  await broken();
  assert.ok(await loc('houseRestore').isVisible());
  await press('houseRestore');
  assert.ok(await loc('houseTurn').isHidden());
  assert.match(await loc('cardMetrics').textContent(),/Дах/);
  await upload(buffer);
  await loc('houseRestore').waitFor();
  if(!standalone){
    await page.click('#showPlan');
    assert.equal(await state(),before);
    await page.click('#show3d');
    await loc('houseOpen').waitFor();
    assert.ok(await loc('houseRestore').isHidden());
    await page.click('#showPlan');
  }
  console.log('GLB OK',standalone?'portable':'editor',touch?'touch':'mouse',buffer.length,'bytes',timings,'ms');
}
module.exports={externalHouse,example};
