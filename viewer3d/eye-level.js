import { OrthographicCamera, PerspectiveCamera } from 'three';
import { groundAt } from './navigation.js';
import { bindTap } from './selection.js';

const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const buildings=new Set(['house','base','shed','greenhouse']);
export const eyeHeight=1.6;

// Plan coordinates have +Z down. Undo each building's clockwise rotation
// before testing the actual footprint, not its enclosing rectangle.
export function placementError(point,{sheet,objects}){
  if(!point||point.x<sheet.minX||point.x>sheet.maxX||point.z<sheet.minZ||point.z>sheet.maxZ)
    return 'Виберіть місце в межах плану.';
  for(const {kind,bounds,shape} of objects){
    if(!buildings.has(kind)||shape.type!=='rectangle')continue;
    const dx=point.x-bounds.center[0],dz=point.z-bounds.center[2];
    const angle=(shape.rotation||0)*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
    if(Math.abs(dx*c+dz*s)<=shape.width/2&&Math.abs(dz*c-dx*s)<=shape.depth/2)
      return 'Тут споруда. Виберіть місце поряд із нею.';
  }
  return '';
}

export function lookFrom(camera,origin,target){
  const dx=target.x-origin.x,dz=target.z-origin.z;
  if(Math.hypot(dx,dz)<.01)return false;
  camera.position.set(origin.x,eyeHeight,origin.z);
  camera.rotation.set(0,Math.atan2(-dx,-dz),0,'YXZ');
  camera.zoom=1;
  camera.updateProjectionMatrix();
  return true;
}

// The survey camera and OrbitControls stay untouched throughout both steps.
// Only these temporary cameras and the DOM marker know the chosen point.
export function eyeLevel(root,signal,repaint){
  const $=id=>root.getElementById(id);
  const main=root.querySelector('main'),pad=$('eyePad'),marker=$('eyeMarker');
  const arrow=marker.firstElementChild,compass=$('orientNorth');
  const map=new OrthographicCamera(),eye=new PerspectiveCamera(60,1,.035,1000);
  map.rotation.x=-Math.PI/2;
  let data=null,camera=null,origin=null,aim=null,width,height;
  const points=new Map();
  function hint(message,error=false){
    $('eyeHint').textContent=message;
    $('eyeHint').classList.toggle('error',error);
  }
  function status(){
    main.classList.toggle('eye-active',!!camera);
    main.classList.toggle('eye-view',camera===eye);
    pad.hidden=$('eyeActions').hidden=$('eyeStatus').hidden=!camera;
    $('eyeAgain').hidden=!origin;
    marker.hidden=!origin||camera!==map;
    compass.disabled=camera===map;
    compass.title=camera===eye?'Дивитися на північ':'Спрямувати північ угору';
    compass.setAttribute('aria-label',compass.title);
    $('eyeTitle').textContent=camera===eye?'З рівня очей · 1,6 м':origin?'2 з 2 · Напрямок погляду':'1 з 2 · Місце огляду';
    hint(camera===eye?'Потягніть зображення або натисніть стрілки, щоб озирнутися.':
      origin?'Натисніть на об’єкт або місце, куди хочете дивитися.':'Натисніть на плані там, де хочете стати.');
    if(camera)pad.focus({preventScroll:true});
    repaint();
  }
  function resize(){
    reset();
    width=pad.clientWidth;
    height=pad.clientHeight;
    if(!camera||!width||!height)return;
    const {frame}=data;
    const aspect=width/height;
    const inset=Math.min(height*.26,width<=760?156:116);
    const half=Math.max(frame.width/(aspect*1.78),frame.depth/(2-4*inset/height));
    Object.assign(map,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
    map.updateProjectionMatrix();
    eye.aspect=aspect;
    // In portrait, keep enough horizontal view to see a facade.
    eye.fov=Math.min(88,Math.max(60,2*Math.atan(.5/aspect)*180/Math.PI));
    eye.updateProjectionMatrix();
    repaint();
  }
  function start(plan,tallest){
    data=plan;
    const {frame}=data,span=Math.hypot(frame.width,frame.depth);
    origin=aim=null;
    camera=map;
    map.position.fromArray(frame.center);
    map.position.y=Math.max(60,span,tallest+10);
    map.far=eye.far=map.position.y+span*2+100;
    map.zoom=1;
    status();
    resize();
  }
  function exit(focus=true){
    if(!camera)return;
    reset();
    camera=data=origin=aim=null;
    status();
    if(focus)$('eyeStart').focus({preventScroll:true});
  }
  function reset(){
    cancelTap();
    for(const id of points.keys())if(pad.hasPointerCapture(id))pad.releasePointerCapture(id);
    points.clear();
  }
  const cancelTap=bindTap(pad,signal,point=>{
    if(camera!==map)return;
    const hit=groundAt(map,point);
    if(!origin){
      const error=placementError(hit,data);
      if(error)return hint(error,true);
      origin=hit;
      aim=null;
    }else{
      if(!hit||!lookFrom(eye,origin,hit))return hint('Виберіть напрямок далі від позначки.',true);
      camera=eye;
    }
    status();
  });
  $('eyeBack').onclick=()=>exit();
  $('eyeAgain').onclick=()=>{
    reset();
    camera=map;
    origin=aim=null;
    status();
  };
  function draw(){
    if(camera===eye){
      const horizon=50+50*Math.tan(eye.rotation.x)*eye.zoom/Math.tan(eye.fov*Math.PI/360);
      main.style.setProperty('--horizon',clamp(horizon,0,100)+'%');
    }else if(origin){
      const screen=origin.clone().project(map);
      const x=(1+screen.x)*width/2,y=(1-screen.y)*height/2;
      marker.style.left=x+'px';
      marker.style.top=y+'px';
      arrow.hidden=!aim;
      if(aim){
        const dx=aim.x-x,dy=aim.y-y;
        arrow.style.width=Math.min(90,Math.hypot(dx,dy))+'px';
        arrow.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
      }
    }
    $('plus').disabled=camera.zoom>=maxZoom();
    $('minus').disabled=camera.zoom<=minZoom();
  }
  const minZoom=()=>camera===map?1:.65;
  const maxZoom=()=>camera===map?Math.max(12,map.top):3;
  function changeZoom(factor,from,to=from){
    const ndc=p=>({x:2*p.x/width-1,y:1-2*p.y/height});
    const anchor=camera===map&&from?groundAt(map,ndc(from)):null;
    camera.zoom=clamp(camera.zoom*factor,minZoom(),maxZoom());
    camera.updateProjectionMatrix();
    if(anchor){
      map.position.add(anchor.sub(groundAt(map,ndc(to))));
      map.position.x=clamp(map.position.x,data.frame.minX,data.frame.maxX);
      map.position.z=clamp(map.position.z,data.frame.minZ,data.frame.maxZ);
    }
    repaint();
  }
  function turn(dx,dy){
    eye.rotation.y+=dx;
    eye.rotation.x=clamp(eye.rotation.x+dy,-1.38,1.38);
    repaint();
  }
  function position(e){
    const rect=pad.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function measure(){
    const [a,b]=points.values();
    if(!b)return a;
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(8,Math.hypot(b.x-a.x,b.y-a.y))};
  }
  pad.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    pad.setPointerCapture(e.pointerId);
    points.set(e.pointerId,position(e));
  },{signal});
  pad.addEventListener('pointermove',e=>{
    const pos=position(e);
    if(!points.has(e.pointerId)){
      if(origin&&camera===map&&e.pointerType==='mouse'){aim=pos;repaint()}
      return;
    }
    const prev=measure();
    points.set(e.pointerId,pos);
    const next=measure();
    if(points.size===2)changeZoom(next.span/prev.span,prev,next);
    if(points.size!==1)return;
    if(camera===map)changeZoom(1,prev,next);
    else{
      const rate=2*Math.tan(eye.fov*Math.PI/360)/(eye.zoom*height);
      turn((next.x-prev.x)*rate,(next.y-prev.y)*rate);
    }
  },{signal});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])
    pad.addEventListener(type,e=>points.delete(e.pointerId),{signal});
  pad.addEventListener('pointerleave',()=>{aim=null;if(camera===map)repaint()},{signal});
  pad.addEventListener('wheel',e=>{
    e.preventDefault();
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1);
    changeZoom(Math.exp(-clamp(delta,-500,500)*.0015),position(e));
  },{passive:false,signal});
  window.addEventListener('blur',reset,{signal});
  signal.addEventListener('abort',reset,{once:true});
  function key(name){
    const step=Math.PI/24;
    if(name==='Escape'||name==='0')exit();
    else if(name==='+'||name==='=')changeZoom(1.25);
    else if(name==='-')changeZoom(.8);
    else if(camera===eye&&name==='ArrowUp')turn(0,step);
    else if(camera===eye&&name==='ArrowDown')turn(0,-step);
    else if(camera===eye&&name==='ArrowLeft')turn(step,0);
    else if(camera===eye&&name==='ArrowRight')turn(-step,0);
    else return false;
    return true;
  }
  return {start,exit,resize,draw,key,changeZoom,
    north(){if(camera===eye){eye.rotation.y=-data.north*Math.PI/180;repaint()}},
    get camera(){return camera},
    get azimuth(){return camera===eye?eye.rotation.y:0}
  };
}
