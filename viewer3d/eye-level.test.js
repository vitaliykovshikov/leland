import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { lookFrom, placementError } from './eye-level.js';
import { describeScene } from './scene-data.js';

test('eye camera stays 1.6 metres above each point, facing the second point horizontally',()=>{
  const camera=new PerspectiveCamera();
  for(const [x,z] of [[0,8],[0,-7],[-9,3],[9,-3]]){
    const origin=new Vector3(x,0,z),target=new Vector3();
    assert.ok(lookFrom(camera,origin,target));
    assert.deepEqual(camera.position.toArray(),[x,1.6,z]);
    const forward=camera.getWorldDirection(new Vector3());
    assert.ok(forward.distanceTo(target.sub(origin).normalize())<1e-9);
    assert.equal(origin.y,0);
  }
  const position=camera.position.clone();
  assert.equal(lookFrom(camera,new Vector3(),new Vector3()),false);
  assert.ok(camera.position.equals(position));
});

test('placement checks sheet and rotated building walls but permits paths and hidden buildings',()=>{
  const plan={w:20,h:20,objects:[
    {kind:'house',id:'house',x:6,y:9,w:8,h:2,rotation:45},
    {kind:'shed',id:'shed',x:5,y:11,w:5,h:4,hidden:true},
    {kind:'walk',id:'walk',points:[[3,12],[10,12]],weight:1}
  ]};
  const data=describeScene(plan);
  const check=(x,z)=>placementError(new Vector3(x,0,z),data);
  assert.match(check(-11,0),/плану/);
  assert.match(check(2,2),/споруда/);
  assert.equal(check(-2,2),'');
  assert.equal(check(4,2),'');
});
