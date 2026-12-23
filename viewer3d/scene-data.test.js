import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { Box3, OrthographicCamera, Vector3 } from 'three';
import { describeScene } from './scene-data.js';
import { createPlot } from './model.js';

const plan = (...objects) => ({version:1, w:30, h:20, objects});
const house = {id:'o1', kind:'house', x:3, y:4, w:8, h:6};
const tree = {id:'o2', kind:'tree', x:23, y:14, w:4, h:4};
const close = (n,m) => assert.ok(Math.abs(n-m)<1e-9, n+' differs from '+m);

// Use the existing 2D code as the reference without loading the editor or a plan.
const site = runInNewContext(readFileSync(new URL('../site.js',import.meta.url),'utf8')+
  '\n({strokePath,northAngle,siteKinds})', {
  distance:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),
  precise:n=>Number(n.toFixed(5))
});

test('A: metres, dimensions, one grid step and actual prototype mesh placement',()=>{
  const data = describeScene(plan(house,tree));
  const [home,oak] = data.objects;
  assert.deepEqual(home.bounds.center,[-8,0,-3]);
  assert.deepEqual(oak.bounds.center,[10,0,6]);
  assert.deepEqual(home.shape,{type:'rectangle',width:8,depth:6,vertical:false});
  assert.deepEqual(oak.shape,{type:'circle',width:4,depth:4});
  const moved = describeScene(plan({...house,x:3.1})).objects[0];
  close(moved.bounds.center[0]-home.bounds.center[0],.1);
  const {plot} = createPlot(data);
  for (const item of data.objects) {
    const mesh = plot.children.find(m=>m.userData.objectId===item.id);
    assert.deepEqual(mesh.position.toArray(),item.bounds.center);
  }
});

test('top projection preserves right and down, north rotates without moving the plan',()=>{
  const camera = new OrthographicCamera(-15,15,10,-10,.1,100);
  camera.position.set(0,40,0);
  camera.up.set(0,0,-1);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  for (const north of [0,22.35,90,180,270]) {
    const data = describeScene({...plan(house,tree),north});
    for (const [i,obj] of [house,tree].entries()) {
      const screen = new Vector3(...data.objects[i].bounds.center).project(camera);
      close((screen.x+1)*15,obj.x+obj.w/2);
      close((1-screen.y)*10,obj.y+obj.h/2);
    }
    const [x,y,z] = data.northVector;
    close(Math.atan2(x,-z)*180/Math.PI+(north>180 ? 360 : 0),north);
    assert.equal(y,0);
  }
  for (const p of [plan(),{...plan(),site:'survey',dimensions:[]}]) {
    assert.equal(describeScene(p).north,site.northAngle(p));
  }
});

test('empty and hidden plans, outlying bounds, vertical house without double rotation',()=>{
  const empty=describeScene(plan());
  assert.deepEqual(empty.objects,[]);
  assert.deepEqual(empty.frame,empty.sheet);
  assert.deepEqual(empty.frame.center,[0,0,0]);
  const outside={...house,vertical:true,x:-4,y:19};
  assert.deepEqual(describeScene(plan({...outside,hidden:true})),empty);
  const data=describeScene(plan(outside));
  assert.deepEqual(data.objects[0].bounds.center,[-15,0,12]);
  assert.equal(data.objects[0].shape.vertical,true);
  assert.deepEqual(data.frame,{minX:-19,minZ:-10,maxX:15,maxZ:15,width:34,depth:25,center:[-2,0,2.5]});
  const mesh=createPlot(data).plot.children.find(m=>m.userData.objectId==='o1');
  close(mesh.rotation.y,-Math.PI/2);
  const size=new Box3().setFromObject(mesh).getSize(new Vector3());
  close(size.x,8);
  close(size.z,6);
});

test('absolute polygon vertices, road thickness and visibility all affect the correct bounds',()=>{
  const parcel={id:'o3',kind:'parcel',color:'#add8e6',x:30,y:10,points:[[1,0],[38,2],[12,6]]};
  const road={id:'o4',kind:'road',points:[[2,1],[10,1]],weight:6,markings:false};
  const data=describeScene(plan(parcel,road,{...tree,hidden:true,x:1000}));
  assert.deepEqual(data.objects.map(o=>o.id),['o3','o4']);
  assert.deepEqual(data.objects[0].shape.points,[[-14,0,-10],[23,0,-8],[-3,0,-4]]);
  assert.equal(data.objects[0].color,parcel.color);
  assert.equal(data.objects[0].detail,'outline');
  assert.equal(data.objects[1].shape.markings,false);
  assert.equal(data.frame.maxX,23);
  assert.equal(data.frame.minZ,-12);
  assert.deepEqual(data.frame.center,[3.5,0,-1]);
});

test('walks: normalized cubics, default template, straight points, mixed caps and smoothed SVG parity',()=>{
  const walk={kind:'walk',id:'o5',x:4,y:3,w:8,h:6,weight:.9};
  const curve=[['m',[0,0]],['l',[.5,.25]],['c',[.6,.35],[.4,.8],[1,1]]];
  const points=[[1,2],[3,1],[7,8],[12,9]];
  for (const source of [walk,{...walk,curve},{...walk,points,smooth:true}]) {
    const {shape} = describeScene(plan(source)).objects[0];
    const expected=site.strokePath(source).match(/-?\d+(?:\.\d+)?/g).map(Number);
    const actual=shape.commands.flatMap(c=>c.slice(1).flatMap(([x,,z])=>[x+15,z+10]));
    assert.equal(expected.length,actual.length);
    actual.forEach((n,i)=>close(n,expected[i]));
    assert.equal(shape.roundStart,!!source.points);
    assert.equal(shape.roundEnd,!!source.points);
  }
  const {shape} = describeScene(plan({...walk,points,roundEnd:false})).objects[0];
  assert.deepEqual(shape.commands[0],['m',[-14,0,-8]]);
  assert.deepEqual(shape.commands.at(-1),['l',[-3,0,-1]]);
  assert.equal(shape.roundStart,true);
  assert.equal(shape.roundEnd,false);
  assert.equal(shape.width,.9);
});

test('conversion neither modifies the source nor retains its coordinates or private fields',()=>{
  const src=plan({...tree,species:'apple',variant:0,note:'private',photoUrl:'https://example.org/private'},
    {kind:'area',id:'o3',points:[[0,0],[2,0],[0,2]]});
  const before=JSON.stringify(src);
  const data=describeScene(src);
  assert.equal(JSON.stringify(src),before);
  assert.equal(data.objects[0].species,'apple');
  assert.equal(data.objects[0].variant,0);
  assert.ok(!JSON.stringify(data).includes('private'));
  data.objects[1].shape.points[0][0]=999;
  assert.equal(JSON.stringify(src),before);
});

test('all 43 editor kinds get an explicit color, shape, detail and finite dimensions',()=>{
  const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
  const settings=runInNewContext(app.slice(app.indexOf('const settings ='),app.indexOf('const projectPrefix'))+'\nsettings',{siteKinds:site.siteKinds});
  const objects=Object.keys(settings).map((kind,i)=>{
    const obj={kind,id:'o'+i,x:1,y:1,w:2,h:2};
    if (['parcel','area','forest','dugout','path','concrete'].includes(kind)) obj.points=[[0,0],[1,0],[1,1]];
    if (['road','line','redline','vine'].includes(kind)) obj.points=[[0,0],[1,1]];
    if (['road','walk'].includes(kind)) obj.weight=1;
    if (kind==='vine') obj.count=6;
    return obj;
  });
  const data=describeScene(plan(...objects));
  assert.equal(data.objects.length,43);
  for (const obj of data.objects) {
    assert.match(obj.color,/^#[0-9a-f]{6}$/i);
    assert.ok(obj.shape.type && obj.detail);
    assert.ok(Number.isFinite(obj.bounds.width) && Number.isFinite(obj.bounds.depth));
  }
});
