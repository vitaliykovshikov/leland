const assert=require('node:assert/strict');
const path=require('node:path');
const species=require('../../species.js');
const positions={
  rowan:[3,3],thuja:[6.7,1.4],juniper:[2,7],lilac:[9.6,2.1],
  hydrangea:[7.4,4.8],cinquefoil:[5,6.6],ninebark:[10.7,5.5],dogwood:[13,2.6],
  hosta:[3.8,6.4],peony:[9.1,6.5],iris:[6.1,6.7],echinacea:[7.5,6.8]
};
const example={version:1,name:'Декоративні рослини Житомирщини',w:15,h:9,north:22.35,
  objects:Object.entries(positions).map(([key,[x,y]],i)=>{
    const {kind,name,diameter:d}=species[key];
    return {kind,name,species:key,id:'o'+(i+1),x:x-d/2,y:y-d/2,w:d,h:d,showLabel:false,note:''};
  })};

async function ornamentals(page,touch){
  const press=locator=>locator[touch?'tap':'click']();
  const open=()=>press(page.locator('#tools [data-tool=insert]'));
  const shots=process.env.CHECK_SHOTS;
  const shoot=async name=>{
    if(shots)await page.screenshot({path:path.join(shots,name+(touch?'-touch':'')+'.png')});
  };
  const importJSON=async plan=>{
    await page.setInputFiles('#upload',{name:'flowers.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))});
    await page.waitForFunction(name=>project.name===name,plan.name);
  };
  await importJSON({...example,name:'Посадка',objects:[]});
  await press(page.locator('#edit'));
  await open();
  await press(page.locator('.catalogGroup').filter({hasText:'Декоративні рослини'}));
  assert.equal(await page.locator('.ornamental').count(),7);
  assert.equal(await page.locator('.ornamental use').count(),7);
  await shoot('catalog');
  const query=page.locator('#catalogSearch');
  for(const [text,key] of [['яблоня молода','appleYoung'],['горобина мала','rowanYoung'],['черешня','sweetCherry'],['сосна канадська','conicaYoung'],['піроканта','pyracantha'],['кізильник','cotoneaster'],['міскантуси','miscanthus'],['вічі','veitchii'],['вологий ґрунт','dogwood'],['вологий грунт','iris'],['Smaragd','thuja'],['півонія','peony'],['ірис','iris'],['тінь','hosta']]){
    await query.fill(text);
    assert.ok(await page.locator('.catalogItem').evaluateAll((buttons,key)=>buttons.some(btn=>
      catalog[btn.dataset.group].items[btn.dataset.item].species===key),key),text);
  }
  assert.equal(await page.locator('.ornamental').count(),2);
  await press(page.locator('.ornamental').filter({hasText:'Хоста'}));
  await page.evaluate(()=>place([5,4]));
  assert.equal(await page.locator('#details [name=species]').inputValue(),'hosta');
  assert.match(await page.textContent('#details .plantGuide'),/Півтінь або тінь/);
  assert.equal(await page.evaluate(()=>project.objects[0].w),1);
  await shoot('guide');
  await page.locator('#details [name=species]').selectOption('peony');
  assert.match(await page.textContent('#details .plantGuide'),/Paeonia lactiflora/);
  assert.equal(await page.evaluate(()=>project.objects[0].name),'Півонія молочноквіткова');
  await page.evaluate(()=>select(null));
  await open();
  await press(page.locator('.catalogGroup').filter({hasText:'Дерева'}));
  assert.equal(await page.locator('.treeRow').count(),13);
  assert.equal(await page.locator('.treeStage').count(),28);
  await shoot('trees');
  await press(page.getByRole('button',{name:'Яблуня · Мала',exact:true}));
  await page.evaluate(()=>place([9,5]));
  const tree=()=>page.evaluate(()=>project.objects.at(-1));
  const young=await tree();
  assert.equal(young.species,'appleYoung');
  assert.equal(young.w,1.4);
  await page.locator('#details [name=treeSize]').selectOption('appleOld');
  const old=await tree();
  assert.deepEqual([old.x+old.w/2,old.y+old.h/2,old.w,old.name],[9,5,6,'Яблуня (стара)']);
  await press(page.locator('#undo'));
  assert.deepEqual(await tree(),young);
  await press(page.locator('#redo'));
  assert.deepEqual(await tree(),old);
  await page.locator('#details [name=species]').selectOption('plum');
  assert.equal((await tree()).species,'plumOld');
  await page.locator('#details [name=treeSize]').selectOption('plumYoung');
  assert.equal((await tree()).w,species.plumYoung.diameter);
  await page.evaluate(()=>$('view').click());
  await importJSON(example);
  assert.equal(await page.locator('#items use[href^="#species-"]').count(),12);
  await shoot('plants');
  await press(page.locator('#show3d'));
  const ui=page.locator('#scene3d');
  assert.match(await ui.locator('#counts').textContent(),/Дерева2Кущі6Багаторічники4/);
  await press(ui.locator('#objectsOnly'));
  await shoot('plants-3d');
  await press(page.locator('#showPlan'));
  assert.deepEqual(await page.evaluate(()=>project),example);
  console.log('Ornamentals OK',touch?'touch':'mouse');
}
module.exports={example,ornamentals};
