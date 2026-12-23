import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Group, OrthographicCamera, Vector3 } from 'three';
import { sampleHouse } from './checks/house-glb.js';
import { readHouse, fitHouse, maxBytes } from './external-house.js';
import { describeScene } from './scene-data.js';
import { selectable, pick, highlight } from './selection.js';
import fixture from './checks/external-house.cjs';

const bytes=await sampleHouse();
function item(vertical,rotation){
  const house={...fixture.example.objects[0],x:1.3,y:3.4,vertical,rotation};
  return describeScene({...fixture.example,objects:[house]}).objects[0];
}
function close(a,b){assert.ok(Math.abs(a-b)<.00001,a+' ≠ '+b)}

test('fit includes the flue, canopy and trim, despite an offset file origin',async()=>{
  const model=await readHouse(bytes);
  for(const vertical of [false,true])for(const rotation of [0,37,90,270])for(let turn=0;turn<4;turn++){
    const house=item(vertical,rotation);
    const root=fitHouse(model,house,5.4,turn);
    const local=root.clone();
    local.rotation.y=0;
    const box=new Box3().setFromObject(local,true);
    const size=box.getSize(new Vector3()),center=box.getCenter(new Vector3());
    close(size.x,4.25);
    close(size.y,5.4);
    close(size.z,6.5);
    close(box.min.y,0);
    close(center.x,house.bounds.center[0]);
    close(center.z,house.bounds.center[2]);
    const direction=new Vector3(1,0,0).transformDirection(model.pivot.matrixWorld);
    const angle=(rotation+(Number(vertical)+turn)*90)*Math.PI/180;
    close(direction.x,Math.cos(angle));
    close(direction.z,Math.sin(angle));
  }
});

test('a multipart GLB has one selectable ID, reversible highlighting and shadows',async()=>{
  const model=await readHouse(bytes),house=item(true,37);
  const root=fitHouse(model,house,5.4);
  const plot=new Group();
  plot.add(root);
  assert.deepEqual([...selectable(plot).keys()],[house.id]);
  const parts=[];
  root.traverse(o=>{if(o.isMesh)parts.push([o,o.material])});
  assert.ok(parts.length>1);
  const restore=highlight(root,house.id);
  for(const [o,material] of parts){
    assert.ok(o.castShadow&&o.receiveShadow);
    assert.notEqual(o.material,material);
  }
  restore();
  for(const [o,material] of parts)assert.equal(o.material,material);
  const camera=new OrthographicCamera(-8,8,8,-8,.1,60);
  camera.position.set(0,20,0);
  camera.up.set(0,0,-1);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  const [x,,z]=house.bounds.center;
  assert.equal(pick(camera,{x:x/8,y:-z/8},{plot}),house.id);
});

function modify(callback){
  const view=new DataView(bytes),length=view.getUint32(12,true);
  const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  callback(json);
  const value=JSON.stringify(json);
  const padded=new TextEncoder().encode(value.padEnd(Math.ceil(value.length/4)*4));
  const result=new Uint8Array(bytes.byteLength-length+padded.length);
  result.set(new Uint8Array(bytes,0,20));
  result.set(padded,20);
  result.set(new Uint8Array(bytes,20+length),20+padded.length);
  const header=new DataView(result.buffer);
  header.setUint32(8,result.length,true);
  header.setUint32(12,padded.length,true);
  return result.buffer;
}

test('reject invalid files, remote resources, excessive budgets and degenerate geometry',async()=>{
  let index=0;
  for(const data of [bytes.slice(0,80),new ArrayBuffer(maxBytes+1),
    modify(j=>j.buffers[0].uri='https://example.test/mesh.bin'),
    modify(j=>j.images=[{uri:'https://example.test/photo.png'}]),
    modify(j=>j.nodes[0].children.push(0)),
    modify(j=>j.nodes[0].matrix[0]=0),
    modify(j=>j.accessors[0].count=1000000),
    modify(j=>j.animations=[{}])])await assert.rejects(readHouse(data),`case ${++index}`);
});

test('file extras cannot supply plan IDs or instance information',async()=>{
  const model=await readHouse(modify(j=>j.nodes[1].extras={objectId:'wrong',instances:[{objectId:'other'}]}));
  assert.deepEqual([...selectable(fitHouse(model,item(false,0),5)).keys()],['o1']);
});
