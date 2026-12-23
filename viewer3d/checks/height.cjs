// A private browser profile and synthetic v1 records, no edits to personal plans.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const example={version:1,name:'Висота',w:25,h:16,north:22.35,objects:[
  {kind:'house',name:'Будинок',x:4,y:4,w:8,h:6,rotation:15},
  {kind:'tree',species:'apple',name:'Яблуня',x:16,y:4,w:4,h:4},
  {kind:'shrub',species:'currant',name:'Смородина',x:17,y:10,w:1.4,h:1.4},
  {kind:'well',name:'Криниця',x:3,y:12,w:1,h:1}
].map((o,i)=>({id:'o'+(i+1),note:'',...o}))};
const values=[6.25,8.5,.75];

async function height(page,touch,standalone=false){
  const ui=page.locator(standalone?'body':'#scene3d');
  const press=locator=>locator[touch?'tap':'click']();
  const upload=buffer=>page.setInputFiles(standalone?'#file':'#upload',
    {name:'height.json',mimeType:'application/json',buffer});
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem(projectPrefix+activeId)).plan);
  const screenshot=async name=>{
    if(process.env.CHECK_SHOTS&&!standalone)await page.screenshot({
      path:path.join(process.env.CHECK_SHOTS,name+(touch?'-touch':'')+'.png')
    });
  };
  if(!standalone){
    await upload(Buffer.from(JSON.stringify(example)));
    await page.waitForFunction(name=>project.name===name,example.name);
    assert.deepEqual(await saved(),example);
    const select=id=>page.evaluate(id=>select(id),id);
    const input=page.locator('#details [name=heightM]');
    await press(page.locator('#edit'));
    await select('o4');
    assert.equal(await input.count(),0);
    await select('o1');
    assert.equal(await input.inputValue(),'');
    for(const value of ['0','-2']){
      await input.fill(value);
      assert.equal(await input.evaluate(e=>e.validity.valid),false);
      assert.ok(await page.locator('#heightError').isVisible());
      await input.press('Enter');
      assert.equal(await input.inputValue(),'');
      assert.deepEqual(await saved(),example);
    }
    assert.equal(await page.evaluate(()=>[NaN,Infinity,-1,0,null,'2',false].every(heightM=>{
      const next=copy(project);
      next.objects[0].heightM=heightM;
      try{validate(next);return false}catch{return true}
    })),true);
    for(const [i,value] of values.entries()){
      const o=example.objects[i];
      await select(o.id);
      await input.fill(String(value));
      assert.ok(await page.locator('#heightError').isHidden());
      assert.deepEqual((await saved()).objects[i],o);
      await input.press('Enter');
      assert.deepEqual((await saved()).objects[i],{...o,heightM:value});
      if(i!==0)continue;
      await input.fill('10');
      await input.press('Escape');
      assert.equal(await input.inputValue(),'6.25');
      await screenshot('height-field');
      await input.fill('');
      await input.press('Enter');
      assert.deepEqual(await saved(),example);
      await press(page.locator('#undo'));
      assert.equal((await saved()).objects[0].heightM,value);
      await press(page.locator('#redo'));
      assert.deepEqual(await saved(),example);
      await press(page.locator('#undo'));
      await select(o.id);
      await press(page.locator('#details [data-action=copy]'));
      assert.equal((await saved()).objects.at(-1).heightM,value);
      await press(page.locator('#undo'));
      assert.equal((await saved()).objects.length,4);
    }
    await press(page.locator('#view'));
    await select('o1');
    assert.match(await page.textContent('#objectMetrics'),/Висота6,25 м/);
    await press(page.locator('#export'));
    const [file]=await Promise.all([page.waitForEvent('download'),press(page.locator('#menu').getByText('Проєкт JSON'))]);
    const bytes=fs.readFileSync(await file.path());
    const exported=await saved();
    assert.deepEqual(JSON.parse(bytes),exported);
    await upload(bytes);
    await page.waitForFunction(name=>project.name!==name,exported.name);
    assert.deepEqual((await saved()).objects,exported.objects);
    await page.reload();
    assert.deepEqual(await page.evaluate(()=>project.objects),exported.objects);
    await press(page.locator('#show3d'));
  }else{
    const objects=example.objects.map((o,i)=>({...o,heightM:values[i]}));
    await upload(Buffer.from(JSON.stringify({...example,objects})));
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,example.name);
  }
  await ui.locator('canvas').waitFor();
  assert.match(await ui.locator('#caption').textContent(),/Частина висот умовна/);
  for(const [i,value] of values.entries()){
    await press(ui.locator('#stats'));
    await press(ui.locator('[data-object="o'+(i+1)+'"]'));
    assert.ok((await ui.locator('#cardMetrics').textContent()).includes('Висота'+value.toLocaleString('uk-UA')+' м'));
    if(i===0)await screenshot('height-card');
    await press(ui.locator('#cardClose'));
  }
  if(!standalone){
    await press(page.locator('#edit'));
    await selectHeightReset(page);
    await press(page.locator('#view'));
    await press(page.locator('#show3d'));
    await ui.locator('#cardTitle').waitFor();
    assert.match(await ui.locator('#cardMetrics').textContent(),/Умовна висота/);
    await press(page.locator('#showPlan'));
  }
  console.log('Height OK',standalone?'standalone':'editor',touch?'touch':'mouse');
}

async function selectHeightReset(page){
  await page.evaluate(()=>select('o2'));
  const input=page.locator('#details [name=heightM]');
  await input.fill('');
  await input.press('Enter');
  assert.deepEqual(await page.evaluate(()=>byId('o2')),example.objects[1]);
}

module.exports={height,example};
