import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Color, Raycaster, Vector3 } from 'three';
import { createPlot } from './model.js';
import { describeScene, readPlan } from './scene-data.js';
import gallery from './checks/gallery.cjs';

const kinds=['house','deck','entry','stairs','base','gazebo','greenhouse','shed','pergola',
  'carport','carportShed','grill','firePit','birdFeeder','well','fountain','manhole','septic'];
const structures=gallery.objects.filter(o=>kinds.includes(o.kind));
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' vs '+b);
function render(objects) {
  const plan={...gallery,objects};
  const json=JSON.stringify(plan);
  const data=describeScene(plan);
  assert.deepEqual({name:gallery.name,...data},readPlan(json));
  const result=createPlot(data);
  result.plot.updateMatrixWorld();
  assert.equal(JSON.stringify(plan),json);
  const find=id=>result.plot.children.find(node=>node.userData.objectId===id);
  return {...result,find};
}
const object=(kind,props={})=>({...structures.find(o=>o.kind===kind),id:kind,...props});

test('E: all 18 models fit the exact footprint at default and custom sizes',()=>{
  assert.deepEqual(new Set(structures.map(o=>o.kind)),new Set(kinds));
  for(const factor of [1,.63,1.85]) {
    const objects=structures.map(o=>({...o,w:o.w*factor,h:o.h*factor,color:'#6c379b'}));
    const {find,summary,drawing}=render(objects);
    assert.deepEqual(summary.models,objects.map(o=>o.id));
    assert.deepEqual(summary.flat,[]);
    drawing.visible=false;
    for(const o of objects) {
      const mesh=find(o.id);
      assert.ok(mesh.visible && mesh.castShadow);
      const bounds=new Box3().setFromObject(mesh);
      close(bounds.min.y,0);
      close(bounds.max.y,mesh.userData.height);
      close(bounds.min.x,o.x-gallery.w/2);
      close(bounds.min.z,o.y-gallery.h/2);
      close(bounds.max.x,bounds.min.x+o.w);
      close(bounds.max.z,bounds.min.z+o.h);
      let tinted=false;
      const tint=new Color(o.color);
      mesh.traverse(part=>{
        if(part!==mesh)assert.equal(part.userData.objectId,undefined);
        const {position,normal,color}=part.geometry.attributes;
        for(const attribute of [position,normal,color])assert.ok(attribute.array.every(Number.isFinite));
        for(let i=0;i<color.count && !tinted;i++) {
          if(Math.abs(color.getX(i)-tint.r)+Math.abs(color.getY(i)-tint.g)+Math.abs(color.getZ(i)-tint.b)<.00001)tinted=true;
        }
      });
      assert.ok(tinted,o.kind+' missing its user colour');
    }
  }
});

test('house rotates once for vertical plans, including the external chimney and gable roof',()=>{
  const normal=object('house',{w:11,h:8});
  const rotated={...normal,id:'rotated',w:8,h:11,vertical:true};
  const {find}=render([normal,rotated]);
  const a=find('house'),b=find('rotated');
  assert.equal(a.geometry,b.geometry);
  close(b.rotation.y,-Math.PI/2);
  const bounds=new Box3().setFromObject(b);
  close(bounds.max.x-bounds.min.x,8);
  close(bounds.max.z-bounds.min.z,11);
  const chimney=new Vector3(1.04,5.126,2.023);
  const flueTop=a.localToWorld(chimney.clone()).sub(a.position);
  assert.ok(height(a,flueTop.x,flueTop.z)>5.1);
  // Continuous ridge along the house, dropping away on both long sides.
  close(height(a,-4,0),height(a,4,0));
  assert.ok(height(a,0,0)>height(a,0,2)+.8);
  assert.ok(height(a,0,0)>height(a,0,-2)+.8);
  const v=b.localToWorld(chimney.clone()).sub(b.position);
  const u=a.localToWorld(chimney.clone()).sub(a.position);
  close(v.x,-u.z);
  close(v.z,u.x);
});

function height(mesh,x,z) {
  const ray=new Raycaster(new Vector3(mesh.position.x+x,10,mesh.position.z+z),new Vector3(0,-1,0));
  return ray.intersectObject(mesh,true)[0]?.point.y;
}

test('stairs have five separate treads rising to a landing on either axis',()=>{
  for(const across of [true,false])for(const reverse of [true,false]) {
    const stairs=object('stairs',{x:3,y:3,w:across?2:1,h:across?1:2});
    const entry=object('entry',{x:across?(reverse?5:2):3,y:across?3:(reverse?5:2),w:1,h:1});
    const {find}=render([stairs,entry,{...stairs,id:'turned',rotation:180}]);
    for(let i=0;i<5;i++) {
      const d=(i-2)*.4;
      close(height(find('stairs'),across?d:0,across?0:d),.1*(reverse?i+1:5-i));
      close(height(find('turned'),across?d:0,across?0:d),.1*(reverse?5-i:i+1));
    }
  }
});

test('combined shelter is one ID with an open bay and separate enclosed shed',()=>{
  const {find,summary}=render([object('carportShed'),object('greenhouse'),object('pergola')]);
  const combined=find('carportShed');
  assert.equal(summary.models.filter(id=>id==='carportShed').length,1);
  for(const kind of ['greenhouse','carportShed']) {
    const glass=find(kind).getObjectByName('glazing');
    assert.ok(glass.material.transparent && glass.material.opacity<1);
  }
  const atBay=new Raycaster(combined.position.clone().add(new Vector3(0,1,5)),new Vector3(0,0,-1));
  const firstWall=atBay.intersectObject(combined,true)[0];
  assert.ok(firstWall.distance>6.6 && firstWall.distance<7);
  assert.ok(height(combined,0,-3)>height(combined,0,1.2));
  assert.equal(height(find('pergola'),0,0),undefined);
  assert.ok(height(find('pergola'),.2,0)>2);
});

test('hollow well and fountain rims stand above the water, hidden items stay out',()=>{
  const {find,summary}=render([object('well'),object('fountain'),object('manhole',{hidden:true})]);
  assert.deepEqual(summary.models,['well','fountain']);
  for(const kind of ['well','fountain']) {
    const mesh=find(kind),r=mesh.userData.bounds.depth/2;
    // Sample the water between two fountain jets.
    const a=Math.PI/8;
    assert.ok(height(mesh,0,.94*r)>height(mesh,.42*r*Math.sin(a),.42*r*Math.cos(a)),kind);
  }
});

test('clockwise plan rotation preserves local dimensions and fits the projected corners',()=>{
  const angle=22.35,r=angle*Math.PI/180;
  const objects=['house','carportShed','parking','pond','rect','pool'].map(kind=>{
    const o=gallery.objects.find(item=>item.kind===kind);
    return {...o,rotation:angle,vertical:kind==='house'};
  });
  const {find}=render(objects);
  const data=describeScene({...gallery,objects});
  for(const o of objects){
    const model=find(o.id),{bounds,shape}=data.objects.find(item=>item.id===o.id);
    close(shape.width,o.w);
    close(shape.depth,o.h);
    close(bounds.width,o.w*Math.cos(r)+o.h*Math.sin(r));
    close(bounds.depth,o.w*Math.sin(r)+o.h*Math.cos(r));
    const v=new Vector3(1,0,0).applyQuaternion(model.quaternion);
    const a=r+(o.vertical?Math.PI/2:0);
    close(v.x,Math.cos(a));close(v.z,Math.sin(a));
    close(model.position.x,o.x+(o.w-gallery.w)/2);
    close(model.position.z,o.y+(o.h-gallery.h)/2);
  }
});

test('rotate legacy walk control points once, keep edited vertices in world coordinates',()=>{
  const old=gallery.objects.find(o=>o.curve);
  const drawn=gallery.objects.find(o=>o.kind==='walk'&&o.points);
  const objects=[old,drawn].map(o=>({...o,rotation:90}));
  const data=readPlan(JSON.stringify({...gallery,objects}));
  const start=data.objects[0].shape.commands[0][1];
  close(start[0],old.x+(old.w-gallery.w-old.h)/2);
  close(start[2],old.y+(old.h-gallery.h-old.w)/2);
  assert.deepEqual(data.objects[1].shape,describeScene({...gallery,objects:[drawn]}).objects[0].shape);
  for(const rotation of [360,-1,'90'])assert.throws(()=>readPlan(JSON.stringify({...gallery,objects:[{...old,rotation}]})));
});
