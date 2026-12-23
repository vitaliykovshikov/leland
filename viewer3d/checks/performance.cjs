// Run against a local portable build. The probe lives in the test page only.
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const load=require('./load.cjs');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'../dist/le-dacha-3d.html'),'utf8');
const viewport={width:1180,height:820};
async function run(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'le-dacha-bench-'));
  const browser=await chromium.launch({channel:'chrome'});
  try{
    console.log(os.cpus()[0].model,os.platform(),os.arch(),browser.version(),viewport);
    for(const extra of [false,true]){
      const plan=load(extra);
      const file=path.join(dir,'test.html');
      const html=source.replace(/(<script id="initialPlan" type="application\/json">)[\s\S]*?<\/script>/,
        (_,open)=>open+JSON.stringify(plan)+'</script>');
      if(html===source)throw Error('Missing initial plan');
      const {readPlan}=await import('../scene-data.js');
      readPlan(JSON.stringify(plan));
      fs.writeFileSync(file,html);
      const page=await browser.newPage({viewport,hasTouch:true,isMobile:true,deviceScaleFactor:2});
      page.on('pageerror',e=>console.error(e.message));
      await page.addInitScript(()=>{
        window.draws=0;
        const gl=WebGL2RenderingContext.prototype;
        for(const key of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']){
          const original=gl[key];
          gl[key]=function(...args){window.draws++;return original.apply(this,args)};
        }
      });
      await page.goto(pathToFileURL(file).href);
      await page.waitForSelector('body.ready',{state:'attached'});
      if(await page.locator('#projectName').textContent()!==plan.name)throw Error('Unexpected plan');
      const modes=await page.locator('#shadows').count()?[true,false]:[true];
      for(const shadows of modes){
        const result=await page.evaluate(async shadows=>{
          const toggle=document.getElementById('shadows');
          if(toggle && toggle.getAttribute('aria-pressed')!==String(shadows))toggle.click();
          document.getElementById('angle').click();
          const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2');
          const ext=gl.getExtension('WEBGL_debug_renderer_info');
          const gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'WebGL2';
          const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
          const first=performance.getEntriesByName('viewer-first-frame')[0].startTime;
          const step=()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));
          await frame();await frame();
          for(let i=0;i<4;i++){step();await frame()}
          const start=performance.now(),counts=[];
          let elapsed=0;
          while(elapsed<10000){
            window.draws=0;step();await frame();
            if(window.draws)counts.push(window.draws);
            elapsed=performance.now()-start;
          }
          counts.sort((a,b)=>a-b);
          return {gpu,px:[canvas.width,canvas.height],firstMs:shadows?Math.round(first):undefined,fps:+(counts.length*1000/elapsed).toFixed(2),
            frames:counts.length,ms:Math.round(elapsed),draws:counts[Math.floor(counts.length/2)]};
        },shadows);
        console.log(JSON.stringify({objects:plan.objects.length,shadows,...result}));
      }
      await page.close();
    }
  }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});
