import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Raycaster, Vector3 } from 'three';
import { readPlan, describeScene } from './scene-data.js';
import { createPlot } from './model.js';
import { objectInfo, selectable } from './selection.js';
import check from './checks/roof.cjs';

const {example}=check;
const house=example.objects[0];
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' vs '+b);
function render(objects){
  const plan={...example,objects};
  const json=JSON.stringify(plan);
  const data=readPlan(json);
  assert.deepEqual(data,{name:plan.name,...describeScene(plan)});
  const scene=createPlot(data);
  scene.plot.updateMatrixWorld();
  assert.equal(JSON.stringify(plan),json);
  return {data,roots:selectable(scene.plot)};
}
// Cast down on the actual surface at a position relative to the model's
// original template axes, including the offset of the long side canopy.
function sample(node,x,z){
  const pos=node.geometry.attributes.position;
  const ends=[];
  for(let i=0;i<pos.count;i++){
    if(Math.abs(Math.abs(pos.getX(i))-3.26)<1e-5)ends.push(pos.getZ(i));
  }
  const centerZ=(Math.min(...ends)+Math.max(...ends))/2;
  const origin=node.localToWorld(new Vector3(x,10,z+centerZ));
  const hits=new Raycaster(origin,new Vector3(0,-1,0)).intersectObject(node);
  assert.ok(hits.length,'No roof at '+x+', '+z);
  return hits[0].point.y;
}

test('the ridge and cornice are 6 and 4 metres, independently of roof orientation',()=>{
  for(const vertical of [false,true])for(const rotation of [0,37,90]){
    const objects=example.objects.map(o=>({...o,rotation,vertical}));
    const {data,roots}=render(objects);
    for(const [i,item] of data.objects.entries()){
      const roof=item.shape.roof,node=roots.get(item.id);
      const box=new Box3().setFromObject(node);
      close(box.min.y,0);
      close(box.max.y,6);
      close(box.max.x-box.min.x,item.bounds.width);
      close(box.max.z-box.min.z,item.bounds.depth);
      const expected=roof.type==='flat'?6:4;
      close(roof.eaves,expected);
      // Both outside corners of the fascia must carry the eave datum.
      const positions=node.geometry.attributes.position;
      let corners=0;
      for(let j=0;j<positions.count;j++){
        if(Math.abs(Math.abs(positions.getX(j))-3.26)<1e-5&&
          Math.abs(positions.getY(j)*node.scale.y-expected)<1e-5)corners++;
      }
      assert.ok(corners>=4);
      const card=objectInfo(item,objects[i]);
      assert.ok(card.metrics.some(([k,v])=>k==='Висота карниза'&&v===expected+' м'));
    }
  }
});

test('all four surfaces have distinct profiles and heights in one scene',()=>{
  const {roots}=render(example.objects);
  const [gable,hip,shed,flat]=example.objects.map(o=>roots.get(o.id));
  close(sample(gable,.1,0),6);
  close(sample(hip,.1,0),6);
  close(sample(gable,2.9,0),6);
  assert.ok(sample(hip,2.9,0)<4.65);
  assert.ok(sample(shed,.1,-1.6)>sample(shed,.1,1.6)+1.6);
  close(sample(flat,.1,-1.6),sample(flat,.1,1.6));
  const {roots:others}=render([house,{...house,id:'two',roofRiseM:1},
    {...house,id:'three',heightM:9},{...house,id:'four',heightM:9,roofRiseM:3}]);
  assert.notEqual(others.get('o1').geometry,others.get('two').geometry);
  assert.notEqual(others.get('o1').geometry,others.get('three').geometry);
  assert.equal(others.get('o1').geometry,others.get('four').geometry);
});

test('reject invalid shapes, rises and incompatible heights even for hidden records',()=>{
  for(const change of [{roofType:'curved'},{roofType:'__proto__'},{roofType:null},{kind:'tree'},
    {roofType:'flat'},{heightM:1},{heightM:undefined,roofRiseM:5.5},
    ...[0,-1,'2',null,6,6.2,Infinity,NaN].map(roofRiseM=>({roofRiseM}))]){
    const source={...example,objects:[{...house,hidden:true,...change}]};
    assert.throws(()=>describeScene(source),/roof/);
    assert.throws(()=>readPlan(JSON.stringify(source)),/roof/);
  }
});

test('automatic rises, manual rise without shape and legacy house remain independent',()=>{
  const bare={...house,roofType:undefined,roofRiseM:undefined};
  const {data,roots}=render([bare,{...bare,id:'hip',roofType:'hip'},
    {...bare,id:'shed',roofType:'shed'},{...bare,id:'rise',roofRiseM:1.25}]);
  assert.deepEqual(data.objects.map(o=>o.shape.roof?.rise),[undefined,2,1,1.25]);
  assert.equal(data.objects.at(-1).shape.roof.type,'gable');
  assert.notEqual(roots.get('o1').geometry,roots.get('rise').geometry);
});
