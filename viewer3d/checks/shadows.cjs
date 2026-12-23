// Measure the rendered shadow independently of the compass and of Three.js.
const assert=require('node:assert/strict');
const path=require('node:path');
const example=north=>({version:1,name:'Північ '+north,w:16,h:16,north,objects:[
  {kind:'tree',species:'spruce',id:'o1',name:'Ялина',note:'',x:7.3,y:7.3,w:1.4,h:1.4,heightM:6}
]});

async function shadowAngle(page,lit,shaded){
  return page.evaluate(async images=>{
    const read=async url=>{
      const image=new Image();
      image.src=url;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=image.width;
      canvas.height=image.height;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(image,0,0);
      return ctx.getImageData(0,0,canvas.width,canvas.height);
    };
    const [a,b]=await Promise.all(images.map(read));
    const {width:w,height:h}=a;
    let dx=0,dy=0,pixels=0;
    for(let i=0;i<w*h;i++){
      const x=i%w+.5-w/2,y=Math.floor(i/w)+.5-h/2;
      // Exclude the crown at the centre and the outer edges of the board.
      const r=Math.hypot(x,y)/Math.min(w,h);
      if(r<.055||r>.32||a.data[4*i+1]-b.data[4*i+1]<12)continue;
      dx+=x;dy+=y;pixels++;
    }
    return {pixels,degrees:(Math.atan2(dx,-dy)*180/Math.PI+360)%360};
  },[lit,shaded].map(png=>'data:image/png;base64,'+png.toString('base64')));
}

async function shadows(page,touch,standalone=false){
  const ui=page.locator(standalone?'main':'#scene3d');
  const button=ui.locator('#shadows');
  const press=async locator=>{
    if(touch)await locator.evaluate(btn=>btn.style.webkitTapHighlightColor='transparent');
    await locator[touch?'tap':'click']();
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  };
  const capture=()=>ui.locator('canvas').screenshot({
    style:'.toolbar,.info,.compass,.dimension{visibility:hidden!important}'
  });
  const state=()=>page.evaluate(()=>JSON.stringify({project,undo,redo}));
  const check=async expected=>{
    assert.equal(await button.getAttribute('aria-pressed'),'true');
    const on=await capture();
    await press(button);
    assert.equal(await button.getAttribute('aria-pressed'),'false');
    const off=await capture();
    const {pixels,degrees}=await shadowAngle(page,off,on);
    assert.ok(pixels>24,'No visible shadow on the ground');
    const error=Math.abs((degrees-expected+540)%360-180);
    console.log('North shadow',expected,'measured',degrees.toFixed(2),'pixels',pixels);
    assert.ok(error<3,'Shadow has the wrong direction');
    await press(button);
    assert.ok(on.equals(await capture()),'Shadow toggle did not restore the frame');
  };
  for(const north of standalone&&!touch?[0,90,22.35,237.6]:[22.35]){
    const plan=example(north);
    await page.setInputFiles(standalone?'#file':'#upload',{
      name:'shadows.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(plan))
    });
    await page.waitForFunction(name=>document.getElementById('projectName').textContent===name,plan.name);
    const before=standalone?null:await state();
    if(!standalone)await page.click('#show3d');
    await press(ui.locator('#above'));
    await press(ui.locator('#objectsOnly'));
    await check(north);
    if(north===237.6){
      // Orienting the camera moves north to the top of the display.
      await press(ui.locator('#orientNorth'));
      await check(0);
    }
    if(north===22.35){
      await press(button);
      await press(ui.locator('#objectsOnly'));
      assert.equal(await button.getAttribute('aria-pressed'),'false');
      if(!standalone){
        await page.click('#showPlan');
        assert.equal(await state(),before);
        await page.click('#show3d');
        assert.equal(await button.getAttribute('aria-pressed'),'false');
      }
      await press(button);
      if(process.env.CHECK_SHOTS)await page.screenshot({path:path.join(process.env.CHECK_SHOTS,
        'north-'+(standalone?'standalone':'editor')+(touch?'-touch':'')+'.png')});
    }
    if(!standalone)await page.click('#showPlan');
  }
}
module.exports={shadows,example};
