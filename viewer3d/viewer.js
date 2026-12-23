import species from '../species.js';
import {
  CanvasTexture, DirectionalLight, HemisphereLight, Mesh, MeshBasicMaterial,
  OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Scene, Vector3, WebGLRenderer
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createPlot } from './model.js';
import { terrainView } from './terrain-view.js';
import { eyeLevel } from './eye-level.js';
import { bindNavigation, maxTilt, snapshot, restore } from './navigation.js';
import { bindTap, inspector, objectInfo, pick, textMesh } from './selection.js';
import { describeScene, readProject, gardenKinds } from './scene-data.js';


function makeScene(data,records) {
  const {frame,sheet,northVector} = data;
  const scene = new Scene();
  const {plot, drawing, grid, summary, heights} = createPlot(data,item=>textMesh(item,objectInfo(item,records.get(item.id)).name));
  scene.add(plot, new HemisphereLight(0xfffdf8,0xffefdb,1.72));
  const span = Math.hypot(frame.width,frame.depth);
  let tallest=0;
  for(const height of heights.values())tallest=Math.max(tallest,height);
  const radius = span/2+Math.max(10,tallest);
  const sun = new DirectionalLight(0xfff5de,2.22);
  // Fixed in plan coordinates. A light south of the plot projects each
  // metre of height 18/23 m north, independently of the viewing angle.
  sun.target.position.fromArray(frame.center);
  sun.position.set(-18*northVector[0],23,-18*northVector[2]).setLength(radius*2).add(sun.target.position);
  Object.assign(sun.shadow.camera, {left:-radius,right:radius,bottom:-radius,top:radius,near:.1,far:radius*4});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.normalBias = .026;
  sun.shadow.bias = -.00015;
  scene.add(sun,sun.target);

  const stamp = document.createElement('canvas');
  const scale = 600/Math.max(sheet.width,sheet.depth);
  stamp.width=Math.ceil(sheet.width*scale)+160;
  stamp.height=Math.ceil(sheet.depth*scale)+160;
  const brush=stamp.getContext('2d');
  brush.shadowColor='rgba(30,55,40,.28)';
  brush.shadowBlur=46;
  brush.fillRect(80,80,sheet.width*scale,sheet.depth*scale);
  const shadow = new Mesh(new PlaneGeometry(stamp.width/scale,stamp.height/scale),
    new MeshBasicMaterial({map:new CanvasTexture(stamp),transparent:true,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  shadow.position.y=-.8;
  shadow.renderOrder=-1;
  scene.add(shadow);
  return {scene,sun,grid,summary,plot,drawing,heights,tallest};
}

function disposeScene(scene) {
  const resources = new Set();
  scene.traverse(node=>{
    if(node.isInstancedMesh) resources.add(node);
    if(node.geometry) resources.add(node.geometry);
    if(node.material) resources.add(node.material);
    if(node.material?.map) resources.add(node.material.map);
    if(node.shadow) resources.add(node.shadow);
  });
  for(const resource of resources) resource.dispose();
}

const num = n=>n.toLocaleString('uk-UA',{maximumFractionDigits:2});
function showDetails($,data,{drawing,summary,heights}) {
  const {sheet,objects,name} = data;
  const {models,parcels,surfaces,routes,outlines,flat,skipped} = summary;
  const area = drawing.children.reduce((sum,child)=>sum+(child.userData.area||0),0);
  $('reportName').textContent = name;
  if ($('projectName')) {
    $('projectName').textContent = name;
    document.title=name+' · Le Dacha 3D';
  }
  $('widthLabel').textContent=num(sheet.width)+' м';
  $('depthLabel').textContent=num(sheet.depth)+' м';
  const dimensions=num(sheet.width)+' × '+num(sheet.depth)+' м';
  $('sheetSize').textContent=parcels.length ? num(area)+' м²' : dimensions;
  $('area').textContent=parcels.length ? 'Аркуш '+dimensions : num(sheet.width*sheet.depth)+' м²';
  const specified=objects.filter(o=>o.heightM!==undefined).length;
  const caption=!specified?'Висоти умовні':specified===heights.size?'Висоти задано':'Частина висот умовна';
  $('caption').textContent=(parcels.length?'Сума площ контурів · ':'')+caption;
  $('count').textContent='Об’єкти · '+objects.length;
  $('shapeWarning').hidden=!outlines.length;
  $('shapeWarning').textContent=outlines.length ?
    'Помилки контурів ('+outlines.length+'). Показано лише помаранчевий обрис.' : '';
  $('home').hidden=!objects.some(o=>o.kind==='house');
  const modeled=new Set(models);
  const garden=objects.filter(o=>gardenKinds.has(o.kind)&&modeled.has(o.id)).length;
  const houses=objects.filter(o=>o.kind==='house').length;
  const trees=objects.filter(o=>o.kind==='tree').length;
  const perennials=objects.filter(o=>species[o.species]?.perennial).length;
  const bushes=objects.filter(o=>o.kind==='shrub').length;
  const vines=objects.filter(o=>species[o.species]?.section==='Ліани').length;
  const grasses=objects.filter(o=>species[o.species]?.section==='Злаки').length;
  $('counts').replaceChildren();
  for(const [label,value] of [['Контури ділянок',parcels.length],['Будинки',houses],
    ['Інші споруди й малі об’єкти',models.length-houses-trees-bushes-garden],
    ['Дерева',trees],['Кущі',bushes-perennials-vines-grasses],
    ...(perennials?[['Багаторічники',perennials]]:[]),...(vines?[['Ліани',vines]]:[]),...(grasses?[['Злаки',grasses]]:[]),
    ['Сад і город',garden],['Покриття й водойми',surfaces.length],
    ['Доріжки та дороги',routes.length],
    ['Лише обрис',outlines.length],['Плоскі проєкції',flat.length],['Пропущено',skipped.length],
    ['Усього',objects.length]]) {
    const dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=label;
    dd.textContent=value;
    $('counts').append(dt,dd);
  }
  const texts=objects.filter(o=>o.kind==='text'&&skipped.includes(o.id)).length;
  $('omissions').hidden=!skipped.length && !outlines.length;
  $('omissions').textContent=['Текстові підписи — '+texts,'Без геометрії — '+(skipped.length-texts)]
    .filter((_,i)=>i ? skipped.length>texts : texts)
    .concat(outlines.length ? ['Помаранчеві обриси позначають контури з перетинами або без площі. Перевірте їхні вершини в редакторі.'] : []).join('. ');
}

function start(root, firstPlan, onFailure, savedView, editor={}) {
  const $ = id => root.getElementById(id);
  const canvas = root.querySelector('canvas');
  const context = canvas.getContext('webgl2',{alpha:true,antialias:true});
  if (!context) throw new Error('WebGL 2 недоступний. Перевірте апаратне прискорення або спробуйте інший браузер.');
  const renderer = new WebGLRenderer({canvas,context,alpha:true,antialias:true});
  let shadows=savedView?.shadows??true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  let data, frame, sheet, current;
  let focusHouse=false,terrain=null;
  const perspective = new PerspectiveCamera(30,1,.1,350);
  const overhead = new OrthographicCamera(-1,1,1,-1,.1,350);
  let camera = perspective;
  const controls = new OrbitControls(camera,canvas);
  controls.screenSpacePanning = false;
  // Wheel and pinch use the same ground anchor in bindNavigation().
  controls.minDistance=5;

  controls.minZoom=.5;
  controls.maxPolarAngle=maxTilt;

  let width, height, pending=0, initial=true, disposed=false;
  const events = new AbortController();
  const observer=new ResizeObserver(size);
  const eye=eyeLevel(root,events.signal,requestPaint);
  function locate(item){
    const center=new Vector3().fromArray(item.bounds.center);
    const point=center.clone().project(camera);
    if(Math.abs(point.x)<.9&&Math.abs(point.y)<.84&&Math.abs(point.z)<1)return point;
    // Bring an off-screen list selection into view without changing scale or angle.
    initial=false;
    camera.position.sub(controls.target).add(center);
    controls.target.copy(center);
    controls.update();
    return {x:0,y:0};
  }
  const selection=inspector(root,editor,requestPaint,locate,disposeScene,()=>{
    renderer.shadowMap.needsUpdate=shadows;
  });
  const cancelTap=bindTap(canvas,events.signal,point=>{
    if(terrain)return terrain.probe(point,camera,width,height);
    if(current&&!disposed)selection.choose(pick(camera,point,current),point);
  });
  const navigation=bindNavigation(canvas,controls,events.signal,requestPaint,()=>{initial=false});
  let lastView;
  function dispose() {
    if(disposed)return lastView;
    if(current && !context.isContextLost()) navigation.flush();
    if(current && width && height) {
      const preset=initial && !focusHouse;
      lastView=terrain?.view ?? snapshot(controls,sheet,preset,current.grid.visible,shadows);
    }
    disposed=true;
    events.abort();
    observer.disconnect();
    cancelAnimationFrame(pending);
    controls.dispose();
    selection.clear();
    if(terrain)disposeScene(terrain.scene);
    if(current)disposeScene(current.scene);
    renderer.dispose();
    if(!context.isContextLost()) renderer.forceContextLoss();
    return lastView;
  }
  function fail(message) {
    dispose();
    onFailure(message);
  }

  function label(el,point,end) {
    const center = new Vector3(0,point.y,0).project(camera);
    point.project(camera);
    end.project(camera);
    // Offset in screen pixels, perpendicular to the visible edge of the base.
    const angle = Math.atan((point.y-end.y)*height/((end.x-point.x)*width));
    const dx=-Math.sin(angle), dy=Math.cos(angle);
    const side=Math.sign(dx*(point.x-center.x)*width+dy*(center.y-point.y)*height);
    const x=(point.x+1)*width/2+dx*side*16;
    const y=(1-point.y)*height/2+dy*side*16;
    el.hidden = point.z>1 || point.z< -1 || x<18 || x>width-18 || y<22 ||
      y>height-22 || (y<100 && (x<175 || x>width-120)) ||
      (y>height-94 && (Math.abs(x-width/2)<154 || x<390 || x>width-142)) ||
      (width<=760 && y>height-154 && x<325);
    el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+angle+'rad)';
  }
  function paint() {
    if(disposed || context.isContextLost()) return;
    navigation.flush();
    pending=0;
    if(camera===perspective) {
      // Keep depth precision at the ground when fitting a large survey.
      perspective.near=Math.max(.1,controls.getDistance()*.08);
      perspective.updateProjectionMatrix();
    }
    renderer.render(terrain?.scene||current.scene,eye.camera||camera);
    const azimuth=eye.camera?eye.azimuth:controls.getAzimuthalAngle();
    const rotation=data.north+azimuth*180/Math.PI;
    $('north').style.transform='rotate('+rotation+'deg)';
    $('north').firstElementChild.style.transform='rotate('+(-rotation)+'deg)';
    if(eye.camera)return eye.draw();
    const top=controls.getPolarAngle()<.001;
    const x=camera.position.x>=controls.target.x?sheet.maxX:sheet.minX;
    const z=top || camera.position.z<controls.target.z?sheet.minZ:sheet.maxZ;
    label($('widthLabel'),new Vector3(0,-.78,z),new Vector3(1,-.78,z));
    label($('depthLabel'),new Vector3(x,-.78,0),new Vector3(x,-.78,1));
    $('above').setAttribute('aria-pressed',String(top && camera===overhead));
    $('angle').setAttribute('aria-pressed',String(initial && !focusHouse && camera===perspective));
    $('home').setAttribute('aria-pressed',String(initial && focusHouse));
    const ortho=camera===overhead;
    $('plus').disabled=ortho ? camera.zoom>=controls.maxZoom : controls.getDistance()<=controls.minDistance+1e-6;
    $('minus').disabled=ortho ? camera.zoom<=controls.minZoom : controls.getDistance()>=controls.maxDistance-1e-6;
  }
  function requestPaint() {
    if(!pending && !disposed) pending=requestAnimationFrame(()=>{
      try { paint(); }
      catch { fail('Не вдалося оновити 3D-макет.'); }
    });
  }
  function fit(top,focus=false) {
    navigation.reset();
    focusHouse=focus;
    const home=focus ? data.objects.find(o=>o.kind==='house') : null;
    const target=home ? home.bounds : frame;
    initial=true;
    camera=top?overhead:perspective;
    controls.object=camera;
    controls.target.fromArray(target.center);
    if(home)controls.target.y=home.heightM===undefined?2.06:home.heightM/2;
    controls.cursor.fromArray(frame.center);
    camera.zoom=1;
    if(top) camera.position.set(0,Math.max(60,frame.width,frame.depth,current.tallest+10),.0001).add(controls.target);
    else {
      const direction=home ? (home.shape.vertical ? [1,.57,1.15] : [1.15,.57,-1]) : [.54,.84,1];
      camera.position.set(...direction).normalize();
      if(home?.shape.rotation)camera.position.applyAxisAngle(new Vector3(0,1,0),-home.shape.rotation*Math.PI/180);
      camera.position.add(controls.target);
    }
    camera.lookAt(controls.target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if(!top) {
      // Fit the perimeter in camera space, including clearance for the floating controls.
      const slope=Math.tan(camera.fov*Math.PI/360);
      let radius=1;
      const inverse=camera.quaternion.clone().invert();
      const margin=home ? .65 : 1;
      const include = (x,y,z)=>{
        const p=new Vector3(x,y,z).sub(controls.target).applyQuaternion(inverse);
        radius=Math.max(radius,p.z+Math.abs(p.x)/(slope*camera.aspect*.92),p.z+Math.abs(p.y)/(slope*.78));
      };
      for(const x of [target.minX-margin,target.maxX+margin])
        for(const z of [target.minZ-margin,target.maxZ+margin]) include(x,home ? 0 : -.8,z);
      // Include the tops of tall objects on small sheets or near a far edge.
      for(const {id,bounds:box} of data.objects) {
        const height=current.heights.get(id);
        if(!height || (home && id!==home.id))continue;
        for(const x of [box.minX,box.maxX]) for(const z of [box.minZ,box.maxZ])
          include(x,height,z);
      }
      camera.position.sub(controls.target).setLength(radius).add(controls.target);
    }
    controls.update();
    requestPaint();
  }
  function size() {
    if(disposed)return;
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w || !h)return;
    if(w!==width || h!==height) navigation.reset();
    width=w;
    height=h;
    const aspect=width/height;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3600000/(width*height))));
    renderer.setSize(width,height,false);
    const span=Math.hypot(frame.width,frame.depth);
    controls.maxTargetRadius=span*.7;
    controls.maxDistance=Math.max(180,6*(span+Math.max(12,current.tallest))/Math.min(1,aspect));
    perspective.far=overhead.far=controls.maxDistance+2*span+30;
    perspective.near=overhead.near=Math.max(.1,span/5000);
    perspective.aspect=aspect;
    perspective.updateProjectionMatrix();
    // Leave room for the plan card above the top-left corner of the sheet.
    const info=root.querySelector('.info');
    const inset=Math.min(Math.max(100,info.offsetTop+info.offsetHeight+10),height*.24);
    const half=Math.max(frame.width/(2*aspect*.85),frame.depth/(2*(1-2*inset/height)),1);
    controls.maxZoom=Math.max(12,2*half/2.5);
    Object.assign(overhead,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
    overhead.updateProjectionMatrix();
    if(eye.camera)eye.resize();
    if(initial) fit(camera===overhead,focusHouse);
    else {
      controls.update();
      requestPaint();
    }
  }
  function zoom(inward) {
    if(eye.camera)return eye.changeZoom(inward?1.25:.8);
    initial=false;
    if(inward) controls.dollyIn(.8);
    else controls.dollyOut(.8);
  }

  function setShadows(enabled) {
    shadows=enabled;
    current.sun.castShadow=enabled;
    renderer.shadowMap.enabled=enabled;
    renderer.shadowMap.needsUpdate=enabled;
    $('shadows').setAttribute('aria-pressed',String(enabled));
  }

  function objectsOnly(active) {
    current.drawing.visible=!active;
    root.querySelector('main').classList.toggle('objects-only',active);
    $('objectsOnly').setAttribute('aria-pressed',String(active));
    $('objectsOnly').title=active ? 'Повернути розмітку' : 'Сховати розмітку та межі';
    $('grid').disabled=active;
    $('grid').setAttribute('aria-pressed',String(!active && current.grid.visible));
    // Frame markers cast shadows. Refresh their shadow map only on change.
    renderer.shadowMap.needsUpdate=shadows;
  }

  $('terrainStart').onclick=()=>{
    if(terrain || eye.camera || !data.survey)return;
    navigation.flush();
    cancelTap();
    terrain={...terrainView(data,$,requestPaint),initial,focusHouse,
      view:snapshot(controls,sheet,initial&&!focusHouse,current.grid.visible,shadows)};
    root.querySelector('main').classList.add('terrain-active');
    $('terrainPanel').hidden=false;
    $('terrainBack').focus({preventScroll:true});
    fit(true);
  };
  function leaveTerrain(resume=true){
    if(!terrain)return;
    navigation.reset();
    cancelTap();
    const {view,scene}=terrain;
    disposeScene(scene);
    root.querySelector('main').classList.remove('terrain-active');
    $('terrainPanel').hidden=true;
    ({focusHouse,initial}=terrain);
    terrain=null;
    if(!resume)return;
    controls.object=camera=view.overhead ? overhead : perspective;
    if(initial)fit(view.overhead,focusHouse);
    else restore(controls,sheet,view);
    $('terrainStart').focus({preventScroll:true});
    requestPaint();
  }
  $('terrainBack').onclick=()=>leaveTerrain();

  function load({data:next,records}) {
    const source=new Map(records.map(record=>[record.id,record]));
    const replacement=makeScene(next,source);
    leaveTerrain(false);
    $('terrainStart').hidden=!next.survey;
    eye.exit(false);
    cancelTap();
    selection.clear();
    replacement.grid.visible=current?.grid.visible ?? savedView?.grid ?? false;
    if (current) disposeScene(current.scene);
    current=replacement;
    data=next;
    ({frame,sheet}=next);
    setShadows(shadows);
    objectsOnly(false);
    showDetails($,next,current);
    selection.load(current,next,source);
    initial=true;
    focusHouse=false;
    camera=perspective;
    size();
  }
  $('eyeStart').onclick=()=>{
    navigation.flush();
    navigation.reset();
    cancelTap();
    eye.start(data,current.tallest);
  };
  $('orientNorth').onclick=()=>{
    if(eye.camera)return eye.north();
    initial=false;
    controls.rotateLeft(controls.getAzimuthalAngle()+data.north*Math.PI/180);
    requestPaint();
  };
  if(root===document) {
    $('open').onclick=()=>$('file').click();
    $('file').onchange=async event=>{
      const file=event.target.files[0];
      if(!file)return;
      event.target.value='';
      $('open').disabled=true;
      try {
        const next=readProject(await file.text());
        if(!disposed)load(next);
      } catch {
        $('problem').showModal();
      } finally {
        $('open').disabled=disposed;
      }
    };
    $('reset').onclick=()=>{leaveTerrain(false);eye.exit(false);fit(false)};
  }
  $('home').onclick=()=>fit(false,true);
  controls.addEventListener('start',()=>{initial=false});
  controls.addEventListener('change',requestPaint);
  $('minus').onclick=()=>zoom(false);
  $('plus').onclick=()=>zoom(true);
  $('angle').onclick=()=>fit(false);
  $('above').onclick=()=>fit(true);
  $('objectsOnly').onclick=()=>{
    objectsOnly(current.drawing.visible);
    selection.visibility();
    requestPaint();
  };
  $('shadows').onclick=()=>{
    setShadows(!shadows);
    requestPaint();
  };
  $('grid').onclick=()=>{
    const {grid}=current;
    grid.visible=!grid.visible;
    $('grid').setAttribute('aria-pressed',String(grid.visible));
    requestPaint();
  };
  // The editor handles Escape on document. Leave a temporary view before leaving 3D.
  window.addEventListener('keydown',e=>{
    if((!eye.camera&&!terrain)||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||
       root.querySelector('dialog[open]')||document.querySelector('dialog[open],#menu:not([hidden])'))return;
    if(terrain ? e.key==='Escape' : eye.key(e.key)){
      if(terrain)leaveTerrain();
      e.preventDefault();
      e.stopPropagation();
    }
  },{capture:true,signal:events.signal});
  window.addEventListener('keydown',e=>{
    if(eye.camera||disposed || navigation.active || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey ||
       root.activeElement?.matches('input,textarea,select,[contenteditable]') || root.querySelector('dialog[open]') || document.querySelector('dialog[open]') ||
       document.querySelector('#menu:not([hidden])') || e.target.matches?.('input,textarea,select,[contenteditable]'))return;
    const step=Math.PI/24;
    switch(e.key) {
      case '0': fit(false); break;
      case '=': case '+': zoom(true); break;
      case '-': zoom(false); break;
      case 'ArrowLeft': initial=false; controls.rotateLeft(step); break;
      case 'ArrowRight': initial=false; controls.rotateLeft(-step); break;
      case 'ArrowUp': initial=false; controls.rotateUp(step); break;
      case 'ArrowDown': initial=false; controls.rotateUp(-step); break;
      default:return;
    }
    e.preventDefault();
  },{signal:events.signal});
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    fail('Браузер втратив графічний контекст.');
  },{signal:events.signal});
  try {
    load(firstPlan);
    if(savedView) {
      if(savedView.preset) fit(savedView.overhead);
      else {
        initial=false;
        controls.object=camera=savedView.overhead ? overhead : perspective;
        restore(controls,sheet,savedView);
      }
    }
    cancelAnimationFrame(pending);
    paint();
    if(context.isContextLost())throw new Error('Не вдалося показати перший кадр.');
    root.querySelector('.toolbar').hidden=false;
    observer.observe(canvas);
    return dispose;
  } catch(error) {
    dispose();
    throw error;
  }
}

function mount(host, project, onFailure, savedView, editor) {
  const root=host.shadowRoot || host.attachShadow({mode:'open'});
  root.innerHTML=VIEWER_TEMPLATE;
  try {
    const data={name:project.name,...describeScene(project)};
    const stop=start(root,{data,records:project.objects},onFailure,savedView,editor);
    return ()=>{
      const view=stop();
      root.replaceChildren();
      return view;
    };
  } catch(error) {
    root.replaceChildren();
    throw error;
  }
}

const initialPlan=document.getElementById('initialPlan');
if(initialPlan) {
  try {
    start(document,readProject(initialPlan.textContent),message=>showError('Перегляд призупинено',message));
    performance.mark('viewer-first-frame');
    statusPanel.hidden=true;
    document.body.classList.add('ready');
    document.getElementById('reset').disabled=false;
    document.getElementById('open').disabled=false;
  } catch(error) {
    if(error.message.startsWith('WebGL 2')){
      showError('WebGL 2 недоступний','Перевірте апаратне прискорення або відкрийте макет в іншому браузері.');
    } else {
      showError('Не вдалося відкрити 3D','Перезапустіть макет або спробуйте інший браузер.');
    }
  }
} else {
  window.LeDacha3D={mount};
}
