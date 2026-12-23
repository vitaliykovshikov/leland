import test from 'node:test';
import assert from 'node:assert/strict';
import { OrthographicCamera, PerspectiveCamera } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { bindNavigation, groundAt, maxTilt, moveAt, restore, snapshot } from './navigation.js';

function orbit(top=false) {
  const camera=top ? new OrthographicCamera(-20,20,15,-15,.1,500) :
    new PerspectiveCamera(30,4/3,.1,500);
  camera.position.set(...(top ? [0,60,.0001] : [15,30,40]));
  const c=new OrbitControls(camera);
  c.minZoom=.5;
  c.maxZoom=12;
  c.minDistance=5;
  c.maxDistance=180;
  c.maxPolarAngle=maxTilt;
  c.update();
  return c;
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' differs from '+b);
const sheet={minX:-15,minZ:-10};

test('view snapshots default to shadows on and preserve an explicit opt-out',()=>{
  const c=orbit();
  const initial=snapshot(c,sheet,false,false);
  assert.equal(initial.shadows,true);
  assert.deepEqual(snapshot(c,sheet,false,false,false),{...initial,shadows:false});
});

for (const top of [false,true]) {
  const mode=top?'orthographic':'perspective';
  test(mode+' zoom and pan preserve the same edge point through both zoom limits',()=>{
    const c=orbit(top);
    const from={x:.8,y:-.33},to={x:.63,y:-.28};
    const anchor=groundAt(c.object,from);
    moveAt(c,from,to,1.7);
    close(groundAt(c.object,to).distanceTo(anchor),0);
    for (const factor of [1e4,1e4,1e-4,1e-4]) {
      moveAt(c,to,to,factor);
      close(groundAt(c.object,to).distanceTo(anchor),0);
      close(c.target.y,0);
      assert.ok(c.object.position.y>0);
      if(top) close(c.object.zoom,factor>1?c.maxZoom:c.minZoom);
      else close(c.getDistance(),factor>1?c.minDistance:c.maxDistance);
    }
  });

  test(mode+' view restores focus in plan metres across a sheet resize',()=>{
    const original=orbit(top);
    if(!top)original.target.y=2.06;
    original.rotateLeft(.65);
    moveAt(original,{x:.2,y:.1},{x:.1,y:-.3},2);
    const view=snapshot(original,sheet,false,true);
    const c=orbit(top);
    restore(c,{minX:-18,minZ:-12},view);
    close(c.target.x,original.target.x-3);
    close(c.target.z,original.target.z-2);
    close(c.target.y,original.target.y);
    close(c.object.zoom,original.object.zoom);
    close(c.getDistance(),original.getDistance());
    close(c.getAzimuthalAngle(),original.getAzimuthalAngle());
    close(c.getPolarAngle(),original.getPolarAngle());
    assert.equal(view.overhead,top);
    assert.equal(view.grid,true);
  });
}

test('camera remains above the ground at maximum tilt and closest distance',()=>{
  const c=orbit();
  c.rotateUp(-Math.PI);
  c.dollyIn(.001);
  close(c.getPolarAngle(),maxTilt);
  assert.ok(c.object.position.y>1.6);
  assert.ok(groundAt(c.object,{x:1,y:1}));
});

test('pinch to rotation rebases on either remaining finger, cancel and blur clear stale touches',()=>{
  for(const released of [1,2]) {
    const c=orbit();
    const canvas=new EventTarget();
    const owner=new EventTarget();
    const events=new AbortController();
    Object.assign(canvas,{
      clientHeight:600,clientWidth:800,
      ownerDocument:{defaultView:owner},
      getBoundingClientRect:()=>({left:16,top:72}),
      hasPointerCapture:()=>false,setPointerCapture:()=>{}
    });
    const input=bindNavigation(canvas,c,events.signal,()=>{},()=>{});
    function send(type,id,x,y) {
      canvas.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),{
        pointerId:id,pointerType:'touch',clientX:x+16,clientY:y+72
      }));
    }
    const anchor=groundAt(c.object,{x:.6,y:0});
    send('pointerdown',1,600,300);
    send('pointerdown',2,680,300);
    send('pointermove',1,560,300);
    send('pointermove',2,720,300);
    input.flush();
    close(groundAt(c.object,{x:.6,y:0}).distanceTo(anchor),0);
    const {position}=c.object;
    const end=position.clone();
    const target=c.target.clone();
    send('pointerup',released,0,0);
    input.flush();
    close(position.distanceTo(end),0);
    const remaining=3-released;
    send('pointermove',remaining,remaining===1?561:721,300);
    input.flush();
    close(c.target.distanceTo(target),0);
    assert.ok(position.distanceTo(end)>0 && position.distanceTo(end)<.3);
    send('pointercancel',remaining,0,0);
    assert.equal(input.active,false);
    send('pointerdown',4,30,40);
    owner.dispatchEvent(new Event('blur'));
    assert.equal(input.active,false);
    events.abort();
    send('pointerdown',5,30,40);
    assert.equal(input.active,false);
  }
});
