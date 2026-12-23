import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Raycaster, Vector3 } from 'three';
import { createPlot } from './model.js';
import { describeScene, readPlan } from './scene-data.js';
import gallery from './checks/gallery.cjs';

function scene(objects) {
  const source={...gallery,objects};
  const copy=JSON.stringify(source);
  const data=describeScene(source);
  const result=createPlot(data);
  result.plot.updateMatrixWorld();
  assert.equal(JSON.stringify(source),copy);
  assert.deepEqual({name:source.name,...data},readPlan(copy));
  return {...result,find:id=>result.plot.children.find(n=>n.userData.objectId===id)};
}
function hit(mesh,x,y) {
  const origin=new Vector3(x-gallery.w/2,30,y-gallery.h/2);
  return new Raycaster(origin,new Vector3(0,-1,0)).intersectObject(mesh,true);
}
const lShape=[[1,1],[7,1],[7,3],[3,3],[3,6],[1,6]];
const close=(n,m)=>assert.ok(Math.abs(n-m)<.00001,n+' vs '+m);

test('E: six physical surface types and three paved shapes retain colour, dimensions and ID',()=>{
  const {summary,find,drawing}=scene(gallery.objects);
  drawing.visible=false;
  assert.deepEqual(summary.surfaces,['o1','o3','o4','o5','o6','o7','o8','o59','o60']);
  assert.deepEqual(summary.routes,['o9','o10','o11','o12','o58']);
  assert.deepEqual(summary.flat,['o62','o63','o64','o65','o66','o67','o68']);
  assert.deepEqual(summary.parcels,['o61']);
  assert.deepEqual(summary.skipped,['o69']); // Text needs the browser's canvas label.
  assert.deepEqual(summary.outlines,[]);
  for(const id of summary.surfaces) {
    const node=find(id);
    assert.ok(node.visible);
    node.traverse(child=>{
      if(!child.geometry)return;
      assert.ok(child.geometry.attributes.position.array.every(Number.isFinite));
      assert.ok(child.material.depthTest);
    });
  }
  const pool=find('o5'),pond=find('o6'),parking=find('o3');
  assert.equal(pond.getObjectByName('water').material.color.getHexString(),'439aa5');
  assert.equal(find('o8').getObjectByName('paving').material.color.getHexString(),'c17a54');
  assert.equal(find('o4').getObjectByName('paving').material.map,find('o8').getObjectByName('paving').material.map);
  assert.equal(parking.getObjectByName('parking').material.map.name,'parking');
  const size=node=>new Box3().setFromObject(node).getSize(new Vector3());
  close(size(pool).x,7.2);
  close(size(pool).z,4.9);
  close(size(pond).x,4);
  close(size(pond).z,3.5);
  close(size(parking).x,5);
  close(size(parking).z,6);
  assert.equal(hit(pool,17,3)[0].object.name,'water');
  assert.equal(hit(pool.getObjectByName('water'),14.05,2).length,0);
  assert.equal(hit(pond.getObjectByName('water'),8.46,11).length,0);
  assert.equal(hit(pond,11,12)[0].object.name,'water');
});

test('concave shores and paving do not fill the cutout for either winding or a repeated closing point',()=>{
  for(const kind of ['dugout','concrete','path','area']) {
    for(const points of [lShape,lShape.slice().reverse(),[...lShape,lShape[0]]]) {
      const {find,summary}=scene([{id:'a',kind,points,paved:kind==='area'}]);
      assert.deepEqual(summary.surfaces,['a']);
      const node=find('a');
      assert.ok(hit(node,2,5).length);
      assert.ok(hit(node,6,2).length);
      assert.equal(hit(node,6,5).length,0);
      assert.equal(hit(node,.5,2).length,0);
    }
  }
});

test('circle paving is clipped, surface order follows plan, house remains above concrete',()=>{
  const circle={id:'c',kind:'circle',paved:true,x:1,y:1,w:2,h:2};
  const concrete={id:'d',kind:'concrete',points:lShape};
  for(const objects of [[circle,concrete],[concrete,circle]]) {
    const {find}=scene([...objects,gallery.objects[1]]);
    assert.equal(hit(find('c'),1.1,1.1).length,0);
    const [a,b]=objects.map(o=>hit(find(o.id),2,2)[0]);
    assert.ok(a.point.y<b.point.y);
    assert.ok(a.object.renderOrder<b.object.renderOrder);
    assert.ok(hit(find('o2'),4,2)[0].point.y>hit(find('d'),4,2)[0].point.y);
  }
});

test('bad contours get only an outline, including crossings with non-zero signed area',()=>{
  const bad=[[[1,1],[4,4],[1,4],[5,1]],[[0,0],[1,1],[2,2]],[[1,1],[4,1],[4,1],[1,2]],[[0,0],[4,0]]];
  const objects=bad.map((points,i)=>({id:'d'+i,kind:'dugout',points}));
  const {summary,find}=scene([...objects,...gallery.objects]);
  assert.deepEqual(summary.outlines,objects.map(o=>o.id));
  for(const o of objects) assert.ok(find(o.id).isLineLoop);
  assert.equal(summary.surfaces.length,9);
  assert.equal(summary.models.length,93);
  assert.ok(summary.models.includes('o2'));
});
