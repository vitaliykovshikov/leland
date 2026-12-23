import { Plane, Raycaster, Vector3 } from 'three';

// Keep the whole viewport below the horizon, even across the top edge at 30° FOV.
export const maxTilt = 70 * Math.PI / 180;
const ground = new Plane(new Vector3(0,1,0),0);
const ray = new Raycaster();

export function groundAt(camera, point) {
  camera.updateMatrixWorld();
  ray.setFromCamera(point,camera);
  return ray.ray.intersectPlane(ground,new Vector3());
}

// Match the ground point under the old midpoint to the new midpoint, including
// when the zoom has reached a limit but two-finger translation continues.
export function moveAt(controls, from, to, factor) {
  const camera=controls.object;
  const anchor=groundAt(camera,from);
  if (!anchor || !Number.isFinite(factor) || factor<=0) return;
  if (factor!==1) controls.dollyIn(1/factor);
  const after=groundAt(camera,to);
  if (!after) return;
  const shift=anchor.sub(after);
  shift.y=0;
  controls.target.add(shift);
  camera.position.add(shift);
  controls.update();
}

// Store the focus in plan coordinates. Changing the sheet dimensions moves
// the scene origin but should not move this focus relative to the drawing.
export function snapshot(controls,sheet,preset,grid,shadows=true) {
  const camera=controls.object;
  return {
    preset, grid, shadows, overhead:camera.isOrthographicCamera===true, zoom:camera.zoom,
    x:controls.target.x-sheet.minX, y:controls.target.z-sheet.minZ,
    focusHeight:controls.target.y,
    offset:camera.position.clone().sub(controls.target).toArray()
  };
}

export function restore(controls,sheet,view) {
  const camera=controls.object;
  controls.target.set(view.x+sheet.minX,view.focusHeight??0,view.y+sheet.minZ);
  camera.position.fromArray(view.offset).add(controls.target);
  camera.zoom=view.zoom;
  camera.updateProjectionMatrix();
  controls.update();
}

// OrbitControls keeps its native mouse handling. Capture touch pointers first
// so it never receives half a pinch as a second pan or an unpaired release.
export function bindNavigation(canvas,controls,signal,requestPaint,manual) {
  const points=new Map();
  let previous=null;
  const options={capture:true,passive:false,signal};
  function position(e) {
    const rect=canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function ndc(p) {
    return {x:2*p.x/canvas.clientWidth-1,y:1-2*p.y/canvas.clientHeight};
  }
  function measure() {
    const [a,b]=points.values();
    if (!a || points.size>2) return null;
    if (!b) return a;
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(8,Math.hypot(b.x-a.x,b.y-a.y))};
  }
  // Sample both contacts together once per painted frame. Changing the set
  // of contacts resets the baseline without applying a movement.
  function flush() {
    const next=measure(), last=previous;
    previous=next;
    if (!last || !next || (last.x===next.x && last.y===next.y && last.span===next.span)) return;
    manual();
    if (points.size===2) {
      moveAt(controls,ndc(last),ndc(next),next.span/last.span);
    } else {
      const rate=2*Math.PI/canvas.clientHeight;
      controls.rotateLeft((next.x-last.x)*rate);
      controls.rotateUp((next.y-last.y)*rate);
    }
  }
  function touch(e) {
    if (e.pointerType!=='touch') return;
    e.stopImmediatePropagation();
    if (e.cancelable) e.preventDefault();
    if (e.type==='pointerdown') {
      flush();
      canvas.setPointerCapture(e.pointerId);
      points.set(e.pointerId,position(e));
      previous=measure();
    } else if (points.has(e.pointerId)) {
      if (e.type==='pointermove') {
        points.set(e.pointerId,position(e));
        requestPaint();
      } else {
        flush();
        points.delete(e.pointerId);
        previous=measure();
      }
    }
  }
  for (const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture']) {
    canvas.addEventListener(type,touch,options);
  }
  function reset() {
    for (const id of points.keys()) {
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    }
    points.clear();
    previous=null;
  }
  canvas.ownerDocument.defaultView.addEventListener('blur',reset,{signal});
  signal.addEventListener('abort',reset,{once:true});
  for (const type of ['gesturestart','gesturechange','gestureend']) {
    canvas.addEventListener(type,e=>e.preventDefault(),options);
  }
  canvas.addEventListener('wheel',e=>{
    e.stopImmediatePropagation();
    e.preventDefault();
    if (points.size || !e.deltaY) return;
    const point=ndc(position(e));
    const units=e.deltaMode===1 ? 16 : e.deltaMode===2 ? canvas.clientHeight : 1;
    const delta=e.deltaY*units*(e.ctrlKey?10:1);
    manual();
    moveAt(controls,point,point,Math.exp(-Math.max(-500,Math.min(500,delta))*.0015));
    requestPaint();
  },options);
  return {flush,reset,get active(){return points.size>0}};
}
