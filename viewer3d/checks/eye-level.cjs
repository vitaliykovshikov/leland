const assert=require('node:assert/strict');
const path=require('node:path');
const example={version:1,name:'Два ракурси',w:24,h:24,north:22.35,objects:[
  {kind:'house',name:'Будинок',x:8,y:9,w:8,h:6},
  {kind:'tree',species:'birch',name:'Береза',x:2,y:4,w:4,h:4},
  {kind:'tree',species:'apple',name:'Яблуня',x:17,y:8,w:4,h:4},
  {kind:'shrub',species:'lavender',name:'Лаванда',x:7,y:15,w:.8,h:.8},
  {kind:'shrub',species:'hydrangea',name:'Гортензія',x:14,y:16,w:1.7,h:1.7},
  {kind:'walk',name:'Доріжка',weight:1.1,points:[[11,15],[11,18],[16,21],[22,22]]}
].map((o,i)=>({id:'o'+i,note:'',x:0,y:0,...o}))};

async function eyes(page,touch,standalone=false){
  const ui=page.locator(standalone?'main':'#scene3d');
  const loc=id=>ui.locator('#'+id);
  const ready=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const press=async id=>{
    if(touch)await loc(id).evaluate(el=>el.style.webkitTapHighlightColor='transparent');
    await loc(id)[touch?'tap':'click']();
    await ready();
  };
  const shoot=async name=>{
    if(process.env.CHECK_SHOTS)await page.screenshot({path:path.join(process.env.CHECK_SHOTS,
      'eye-'+(standalone?'portable-':'editor-')+(touch?'touch-':'')+name+'.png')});
  };
  const capture=()=>ui.locator('canvas').screenshot({style:'.toolbar,.info,.compass,.dimension,#eyeStatus,#eyeMarker{visibility:hidden!important}'});
  const state=()=>page.evaluate(()=>JSON.stringify({project,undo,redo}));
  await page.setInputFiles(standalone?'#file':'#upload',{
    name:'eye.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(example))
  });
  await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,example.name);
  const before=standalone?null:await state();
  if(!standalone)await page.click('#show3d');
  await press(touch?'above':'home');
  await press('plus');
  await page.keyboard.press('ArrowRight');
  await ready();
  await shoot('overview');
  const original=await capture();
  await press('eyeStart');
  const pad=loc('eyePad');
  const {width:w,height:h}=await pad.boundingBox();
  const d=Math.min(w*.89,h-2*Math.min(h*.26,w<=760?156:116));
  const click=async(x,y)=>{
    await pad[touch?'tap':'click']({position:{x:w/2+x*d/24,y:h/2+y*d/24}});
    await ready();
  };
  await click(0,0);
  assert.match(await loc('eyeHint').textContent(),/споруда/);
  await click(-8,7);
  assert.ok(await loc('eyeMarker').isVisible());
  await shoot('marker');
  await click(0,0);
  assert.match(await loc('eyeTitle').textContent(),/1,6/);
  const first=await capture();
  await shoot('west');
  await page.keyboard.press('ArrowRight');
  await ready();
  assert.ok(!first.equals(await capture()));
  const turned=await capture();
  const area=await pad.boundingBox();
  const x=area.x+w/2,y=area.y+h/2;
  if(touch){
    const client=await page.context().newCDPSession(page);
    for(const [type,dx] of [['touchStart',0],['touchMove',30],['touchMove',60],['touchEnd',0]])
      await client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
    await client.detach();
  }else{
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+60,y+20,{steps:4});
    await page.mouse.up();
  }
  await ready();
  assert.ok(!turned.equals(await capture()),'Dragging must change the view');
  await press('eyeAgain');
  await click(8,7);
  await click(0,0);
  assert.match(await loc('eyeTitle').textContent(),/1,6/);
  await shoot('east');
  assert.ok(!first.equals(await capture()));
  await press('eyeBack');
  // WebGL can round a colour channel by one level after a camera change.
  async function assertRestored(){
    const returned=await capture();
    if(original.equals(returned))return;
    const max=await page.evaluate(async urls=>{
      const pixels=async url=>{
        const img=new Image();
        img.src=url;
        await img.decode();
        const canvas=document.createElement('canvas');
        canvas.width=img.width;canvas.height=img.height;
        const ctx=canvas.getContext('2d');
        ctx.drawImage(img,0,0);
        return ctx.getImageData(0,0,img.width,img.height).data;
      };
      const [a,b]=await Promise.all(urls.map(pixels));
      let difference=0;
      for(let i=0;i<a.length;i++)difference=Math.max(difference,Math.abs(a[i]-b[i]));
      return difference;
    },[original,returned].map(buf=>'data:image/png;base64,'+buf.toString('base64')));
    assert.ok(max<=1,'Previous view changed by '+max);
  }
  await assertRestored();
  await press('eyeStart');
  await page.keyboard.press('Escape');
  await ready();
  assert.ok(await pad.isHidden());
  assert.ok(await loc('eyeStart').isVisible());
  await assertRestored();
  if(!standalone){
    await page.click('#showPlan');
    assert.equal(await state(),before);
  }
  console.log('Eye level OK',standalone?'standalone':'editor',touch?'touch':'mouse');
}
module.exports={example,eyes};
