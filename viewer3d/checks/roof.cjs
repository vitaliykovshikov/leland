// Synthetic houses with identical footprints and different roof profiles.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const example={version:1,name:'Форми дахів',w:30,h:25,north:22.35,objects:[
  ['gable','Двосхилий'],['hip','Вальмовий'],['shed','Односхилий'],['flat','Плоский']
].map(([roofType,name],i)=>({
  kind:'house',id:'o'+(i+1),name,note:'',x:2.5+(i%2)*14,y:2+Math.floor(i/2)*12,
  w:11,h:7.5,heightM:6,roofType,...(roofType==='flat'?{}:{roofRiseM:2})
}))};

async function roofs(page,touch,standalone=false){
  const ui=page.locator(standalone?'body':'#scene3d');
  const upload=buffer=>page.setInputFiles(standalone?'#file':'#upload',
    {name:'roofs.json',mimeType:'application/json',buffer});
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem(projectPrefix+activeId)).plan);
  const shot=async name=>{
    if(!standalone&&process.env.CHECK_SHOTS)await page.screenshot({
      path:path.join(process.env.CHECK_SHOTS,'roof-'+name+(touch?'-touch':'')+'.png')
    });
  };
  await upload(Buffer.from(JSON.stringify(example)));
  await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,example.name);
  if(!standalone){
    assert.deepEqual(await saved(),example);
    assert.equal(await page.evaluate(()=>[NaN,Infinity,null,'2',6,7].every(roofRiseM=>{
      const next=copy(project);
      next.objects[0].roofRiseM=roofRiseM;
      try{validate(next);return false}catch{return true}
    })),true);
    await page.click('#edit');
    await page.evaluate(()=>select('o1'));
    const field=name=>page.locator('#details [name='+name+']');
    const enter=async(name,value)=>{
      await field(name).fill(value);
      await field(name).press('Enter');
    };
    assert.equal(await field('roofType').inputValue(),'gable');
    assert.match(await page.textContent('#roofInfo'),/4 м/);
    await shot('editor');
    await field('roofRiseM').fill('1.5');
    assert.match(await page.textContent('#roofInfo'),/4,5 м/);
    await field('roofRiseM').press('Escape');
    assert.equal(await field('roofRiseM').inputValue(),'2');
    assert.match(await page.textContent('#roofInfo'),/4 м/);
    for(const value of ['0','-1','6','7']){
      await enter('roofRiseM',value);
      assert.equal(await field('roofRiseM').inputValue(),'2');
      assert.ok(await page.locator('#roofError').isVisible());
    }
    await enter('heightM','1');
    assert.equal(await field('heightM').inputValue(),'6');
    assert.deepEqual(await saved(),example);
    await field('roofType').selectOption('flat');
    assert.equal(await field('roofRiseM').count(),0);
    assert.ok(!Object.hasOwn((await saved()).objects[0],'roofRiseM'));
    assert.match(await page.textContent('#roofInfo'),/6 м/);
    await page.click('#undo');
    assert.deepEqual(await saved(),example);
    await page.click('#redo');
    assert.equal((await saved()).objects[0].roofType,'flat');
    await page.evaluate(()=>select('o1'));
    await page.click('[data-action=reset-roof]');
    assert.ok(!Object.hasOwn((await saved()).objects[0],'roofType'));
    await enter('roofRiseM','5.5');
    await enter('heightM','');
    assert.equal(await field('heightM').inputValue(),'6');
    assert.equal((await saved()).objects[0].heightM,6);
    await enter('roofRiseM','');
    assert.ok(!Object.hasOwn((await saved()).objects[0],'roofRiseM'));
    await enter('roofRiseM','2');
    assert.match(await page.textContent('#roofInfo'),/4 м/);
    await field('roofType').selectOption('hip');
    await enter('roofRiseM','1.5');
    await page.click('#details [data-action=copy]');
    const copy=(await saved()).objects.at(-1);
    assert.equal(copy.roofType,'hip');
    assert.equal(copy.roofRiseM,1.5);
    assert.deepEqual([copy.w,copy.h,copy.heightM],[11,7.5,6]);
    await page.click('#undo');
    await page.click('#export');
    const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#menu').getByText('Проєкт JSON').click()]);
    const bytes=fs.readFileSync(await download.path());
    const plan=await saved();
    assert.deepEqual(JSON.parse(bytes),plan);
    await upload(bytes);
    await page.waitForFunction(name=>project.name!==name,plan.name);
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>project.objects),plan.objects);
    await upload(Buffer.from(JSON.stringify({...example,name:'Чотири дахи'})));
    await page.waitForFunction(()=>project.name==='Чотири дахи');
    await page.click('#show3d');
  }
  await ui.locator('canvas').waitFor();
  await shot('angle');
  await ui.locator('#above').click();
  await shot('above');
  for(const [i,o] of example.objects.entries()){
    await ui.locator('#stats').click();
    await ui.locator('[data-object='+o.id+']').click();
    const card=await ui.locator('#cardMetrics').textContent();
    assert.ok(card.includes('Дах'+o.name));
    assert.ok(card.includes('Висота карниза'+(i===3?6:4)+' м'));
    await ui.locator('#cardClose').click();
  }
  if(!standalone)await page.click('#showPlan');
  console.log('Roof profiles OK',standalone?'standalone':'editor',touch?'touch':'mouse');
}
module.exports={example,roofs};
