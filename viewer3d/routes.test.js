import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Raycaster, Vector3 } from 'three';
import { createPlot } from './model.js';
import { describeScene, readPlan } from './scene-data.js';
import { routePaths } from './routes.js';

const walk={kind:'walk',id:'w',points:[[2,3],[10,3]],weight:1.2,color:'#c68b51'};
const road={...walk,kind:'road',id:'r',weight:4};
const plan=(...objects)=>({version:1,name:'C',w:20,h:20,objects});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,a+' vs '+b);

function scene(...objects) {
  const source=plan(...objects),snapshot=JSON.stringify(source);
  const data=describeScene(source);
  assert.deepEqual({name:'C',...data},readPlan(snapshot));
  const result=createPlot(data);
  result.plot.updateMatrixWorld();
  assert.equal(JSON.stringify(source),snapshot);
  const find=id=>result.plot.children.find(n=>n.userData.objectId===id);
  return {...result,find};
}
function covers(mesh,x,y) {
  const ray=new Raycaster(new Vector3(x-10,1,y-10),new Vector3(0,-1,0));
  return ray.intersectObject(mesh,true).length>0;
}

test('C: all four independent walk caps, colour, exact width and 2 cm edging',()=>{
  for(const roundStart of [true,false])for(const roundEnd of [true,false]) {
    const route=scene({...walk,roundStart,roundEnd}).find('w');
    const core=route.getObjectByName('walk');
    const box=new Box3().setFromObject(core);
    near(box.min.x+10,roundStart ? 1.4 : 2);
    near(box.max.x+10,roundEnd ? 10.6 : 10);
    near(box.max.z-box.min.z,1.2);
    assert.equal(core.material.color.getHexString(),'c68b51');
    near(new Box3().setFromObject(route).getSize(new Vector3()).z,1.24);
    assert.equal(covers(core,1.6,3.2),roundStart);
    assert.equal(covers(core,10.4,3.2),roundEnd);
    assert.ok(!covers(core,1.5,3.5));
    assert.ok(!covers(core,10.5,3.5));
  }
});

test('C: round joins cover both turns, a hairpin and repeated samples without spikes',()=>{
  for(const last of [[6,8],[6,1],[2,3],[2,3.01]]) {
    const route=scene({...walk,points:[[2,3],[6,3],[6,3],last]}).find('w');
    const core=route.getObjectByName('walk');
    for(let i=0;i<100;i++) {
      const t=2*Math.PI*i/100;
      assert.ok(covers(core,6+.584*Math.cos(t),3+.584*Math.sin(t)));
    }
    assert.ok(!covers(core,6.61,3));
    assert.ok(core.geometry.attributes.position.array.every(Number.isFinite));
  }
  const empty=scene({...walk,points:[[1,1],[1,1]]});
  assert.deepEqual(empty.summary.skipped,['w']);
});

test('C: road width includes both edges, dashes keep their phase through a bend',()=>{
  const route=scene(road).find('r');
  const size=new Box3().setFromObject(route).getSize(new Vector3());
  near(size.x,8);
  near(size.z,4);
  near(new Box3().setFromObject(route.getObjectByName('road')).getSize(new Vector3()).z,3.76);
  const stripe=route.getObjectByName('markings');
  near(new Box3().setFromObject(stripe).getSize(new Vector3()).z,.12);
  for(const offset of [.01,1.79,3.01,4.79,6.01,7.79])assert.ok(covers(stripe,2+offset,3));
  for(const offset of [1.81,2.99,4.81,5.99,7.81])assert.ok(!covers(stripe,2+offset,3));
  const bent=scene({...road,points:[[2,3],[3,3],[3,8]]}).find('r').getObjectByName('markings');
  assert.ok(covers(bent,3,3.78));
  assert.ok(!covers(bent,3,3.82));
  assert.ok(covers(bent,3,5.01));
  assert.ok(!scene({...road,markings:false}).find('r').getObjectByName('markings'));
});

test('C: multiple curve subpaths remain separate, historical defaults and path polygons survive',()=>{
  const survey={id:'survey',kind:'walk',weight:.9,x:3,y:3,w:7,h:6};
  const curve=[['m',[0,0]],['l',[0,1]],['m',[1,0]],['l',[1,1]]];
  const input=plan(walk,road,survey,{...survey,id:'split',curve});
  const {objects}=describeScene(input);
  assert.deepEqual(objects.map(o=>[o.shape.roundStart,o.shape.roundEnd]),
    [[true,true],[false,false],[false,false],[false,false]]);
  assert.ok(routePaths(objects[2].shape.commands)[0].length>16);
  const {summary,find,drawing}=scene(...input.objects,{kind:'path',id:'old',points:[[1,1],[4,1],[4,4]]});
  assert.deepEqual(summary.surfaces,['old']);
  assert.deepEqual(summary.routes,['w','r','survey','split']);
  assert.ok(!covers(find('split'),6.5,6));
  assert.ok(covers(find('split'),3,6));
  assert.ok(covers(find('split'),10,6));
  const marks=find('r').getObjectByName('markings');
  assert.ok(marks.renderOrder<find('w').getObjectByName('edge').renderOrder);
  drawing.visible=false;
  for(const id of summary.routes)assert.ok(find(id).visible);
});

test('C: cubic flat ends meet perpendicular paving and the asphalt edge stays below a walk',()=>{
  const paths=scene(...[
    {kind:'walk',id:'curve',x:3,y:5,w:4,h:2,weight:1,curve:[['m',[0,1]],['c',[.35,1],[1,1],[1,0]]]},
    road
  ]);
  const walkMesh=paths.find('curve').getObjectByName('walk');
  for(const shift of [-.49,.49]) {
    assert.ok(covers(walkMesh,3.002,7+shift));
    assert.ok(!covers(walkMesh,2.998,7+shift));
    assert.ok(covers(walkMesh,7+shift,5.002));
    assert.ok(!covers(walkMesh,7+shift,4.998));
  }
  assert.ok(paths.find('r').getObjectByName('edge').renderOrder<walkMesh.renderOrder);
});

test('C: standalone input rejects ambiguous walk data and invalid flags',()=>{
  for(const bad of [{...walk,roundEnd:'false'},{...walk,curve:[]},{...road,markings:1}]) {
    assert.throws(()=>readPlan(JSON.stringify(plan(bad))));
  }
});
