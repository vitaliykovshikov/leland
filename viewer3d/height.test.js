import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Matrix4 } from 'three';
import { createPlot } from './model.js';
import { describeScene, readPlan } from './scene-data.js';
import { selectable, objectInfo } from './selection.js';
import { plantHeight } from './plants.js';
import heightCheck from './checks/height.cjs';

const {example}=heightCheck;
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' vs '+b);

test('heightM is optional, positive, finite and restricted to supported objects',()=>{
  for(const value of [null,0,-1,'4',false,{},[],Infinity,NaN]){
    const plan={...example,objects:[{...example.objects[0],heightM:value}]};
    assert.throws(()=>describeScene(plan),/height/);
    assert.throws(()=>readPlan(JSON.stringify(plan)),/height/);
  }
  assert.throws(()=>readPlan(JSON.stringify({...example,objects:[{...example.objects[3],heightM:1}]})),/height/);
  const data=readPlan(JSON.stringify(example));
  assert.ok(data.objects.every(o=>!Object.hasOwn(o,'heightM')));
  const result=createPlot(data);
  for(const item of data.objects.slice(1,3))close(result.heights.get(item.id),plantHeight(item));
  assert.ok(result.heights.get('o1')>5); // Includes the flue.
});

test('height changes only the vertical extent, even for the rotated house and legacy plans',()=>{
  const original=JSON.stringify(example);
  const base=readPlan(original);
  const defaults=selectable(createPlot(base).plot);
  const objects=example.objects.slice(0,3).map((o,i)=>({...o,heightM:[6.25,7,.075][i]}));
  const data=readPlan(JSON.stringify({...example,objects,heights:[[1,1,240]]}));
  const {plot,heights}=createPlot(data);
  const roots=selectable(plot);
  for(const [i,item] of data.objects.entries()){
    const {id,heightM}=item;
    assert.deepEqual(item,{...base.objects[i],heightM:objects[i].heightM});
    assert.equal(heights.get(id),heightM);
    const box=new Box3().setFromObject(roots.get(id));
    const old=new Box3().setFromObject(defaults.get(id));
    close(box.min.y,0);
    close(box.max.y,heightM);
    for(const key of ['x','z']){
      close(box.min[key],old.min[key]);
      close(box.max[key],old.max[key]);
    }
    const {metrics}=objectInfo(item,objects[i]);
    assert.ok(metrics.some(([label,n])=>label==='Висота'&&n===heightM.toLocaleString('uk-UA')+' м'));
  }
  assert.equal(JSON.stringify(example),original);
});

test('each instanced plant keeps its own Y scale, including mixed manual and automatic heights',()=>{
  for(const template of example.objects.slice(1,3)){
    const objects=Array.from({length:10},(_,i)=>({...template,id:'o'+i,x:4*i,rotation:17*i,
      ...(i%2?{heightM:.5+i/2}:{})}));
    const data=describeScene({...example,objects});
    const {plot,heights}=createPlot(data);
    const group=selectable(plot).get('o0');
    assert.equal(group.count,objects.length);
    const matrix=new Matrix4();
    group.geometry.computeBoundingBox();
    for(const [i,item] of data.objects.entries()){
      const expected=objects[i].heightM??plantHeight(item);
      group.getMatrixAt(i,matrix);
      const box=group.geometry.boundingBox.clone().applyMatrix4(matrix);
      close(box.min.y,0);
      close(box.max.y,expected);
      close(heights.get(item.id),expected);
      assert.equal(group.userData.instances[i].objectId,item.id);
    }
  }
});
