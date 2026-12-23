import test from 'node:test';
import assert from 'node:assert/strict';
import { OrthographicCamera } from 'three';
import { createPlot } from './model.js';
import { describeScene, readProject } from './scene-data.js';
import { selectable, pick, highlight, objectInfo, photoLink } from './selection.js';
import inspection from './checks/inspection.cjs';
import garden from './checks/garden.cjs';
import gallery from './checks/gallery.cjs';

const {example}=inspection;
function load(plan){
  const scene=createPlot(describeScene(plan));
  scene.plot.updateMatrixWorld();
  const camera=new OrthographicCamera(-plan.w/2,plan.w/2,plan.h/2,-plan.h/2,.1,80);
  camera.position.set(0,40,0);
  camera.up.set(0,0,-1);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  const at=(x,y)=>pick(camera,{x:x*2/plan.w-1,y:1-y*2/plan.h},scene);
  return {scene,at,roots:selectable(scene.plot)};
}

test('roof, canopy, shed and glazing resolve to plan IDs, never to a crossed guide',()=>{
  const {scene,at,roots}=load(example);
  assert.equal(at(12,8),'o1');
  assert.equal(at(3.8,7.3),'o2');
  assert.equal(at(3.8,12.4),'o2');
  assert.equal(at(16,8),'o8');
  assert.equal(at(3,2.5),'o9');
  assert.equal(at(19,5),'o4');
  assert.equal(at(22,15),null);
  assert.ok(!roots.has('o6'));
  scene.drawing.visible=false;
  assert.equal(at(16,8),null);
  assert.equal(at(3,2.5),null);
  assert.equal(at(12,8),'o1');
  assert.ok(!selectable(scene.plot).has('o9'));
});

test('whole-object highlighting restores shared materials exactly, including transparent children',()=>{
  const {roots}=load(example);
  const tree=roots.get('o4'),other=roots.get('o5');
  assert.equal(tree.material,other.material);
  const reset=highlight(tree);
  assert.notEqual(tree.material,other.material);
  assert.equal(other.material.emissive.getHex(),0);
  reset();
  assert.equal(tree.material,other.material);
  const shelter=roots.get('o2'),glass=shelter.getObjectByName('glazing');
  const before=[shelter.material,glass.material];
  const clear=highlight(shelter);
  assert.notEqual(shelter.material,before[0]);
  assert.notEqual(glass.material,before[1]);
  assert.ok(glass.material.opacity>before[1].opacity);
  clear();
  assert.equal(shelter.material,before[0]);
  assert.equal(glass.material,before[1]);
});

test('each instanced trellis bush selects its parent, plant materials remain shared after clearing',()=>{
  const vine=garden.objects.find(o=>o.kind==='vine');
  const {at,roots}=load({...garden,objects:[vine]});
  const bushes=roots.get(vine.id).getObjectByName('vineBush');
  const original=bushes.material;
  const clear=highlight(roots.get(vine.id));
  assert.notEqual(bushes.material,original);
  for(let i=0;i<vine.count;i++){
    const [a,b]=vine.points;
    assert.equal(at(a[0]+i*(b[0]-a[0])/(vine.count-1),a[1]),vine.id);
  }
  clear();
  assert.equal(bushes.material,original);
});

test('house notes and explicit photo links are read separately from geometry',()=>{
  const {data,records}=readProject(JSON.stringify(example));
  assert.ok(!JSON.stringify(data).includes('photos.example'));
  const card=objectInfo(data.objects[0],records[0]);
  assert.equal(card.photo.href,example.objects[0].photoUrl);
  assert.equal(card.note,example.objects[0].note);
  assert.deepEqual(card.metrics[0],['Розміри','4,25 × 6,5 м']);
  for(const value of ['data:image/png;base64,AAA','file:///tmp/test','javascript:alert(1)','//host',
    'https://user:pass@example.test','https://',null,[]])assert.equal(photoLink(value),null);
  assert.equal(photoLink('http://example.test/image').host,'example.test');
});

test('all example E models, curves, polygons and markers have finite readable properties',()=>{
  for(const plan of [gallery,example]){
    const {data,records}=readProject(JSON.stringify(plan));
    for(const item of data.objects){
      const card=objectInfo(item,records.find(o=>o.id===item.id));
      assert.ok(card.type&&card.name&&card.metrics.length,item.kind);
      assert.doesNotMatch(JSON.stringify(card.metrics),/NaN|undefined|∞/);
    }
  }
});

test('D: pick first, middle and last plants independently and restore every instance',()=>{
  const objects=Array.from({length:12},(_,i)=>({
    id:'o'+i,kind:'tree',species:'apple',x:i*4+1,y:4,w:2,h:2,rotation:i*21
  }));
  objects[2].hidden=true;
  objects[4].color='#9933aa';
  const {scene,at,roots}=load({version:1,w:48,h:10,objects});
  const group=roots.get('o0');
  assert.ok(group.isInstancedMesh);
  assert.equal(group.count,10);
  assert.ok(!roots.has('o2'));
  assert.notEqual(roots.get('o4').geometry,group.geometry);
  assert.notDeepEqual(roots.get('o4').geometry.attributes.color.array,group.geometry.attributes.color.array);
  const matrices=group.instanceMatrix.array.slice(),material=group.material;
  const check=()=>{
    assert.equal(selectable(scene.plot).size,11);
    for(const [i,o] of objects.entries())assert.equal(at(2+i*4,5),o.hidden?null:o.id);
  };
  check();
  for(const id of ['o0','o6','o11']){
    const restore=highlight(group,id);
    const selected=selectable(scene.plot).get(id);
    assert.equal(group.count,9);
    assert.notEqual(selected.material,material);
    assert.equal(group.material,material);
    check();
    restore();
    assert.equal(group.count,10);
    assert.deepEqual(group.instanceMatrix.array,matrices);
    check();
  }
});
