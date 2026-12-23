import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { Box3, Color, Matrix4, Vector3 } from 'three';
import { readPlan, describeScene } from './scene-data.js';
import { createPlot } from './model.js';
import garden from './checks/garden.cjs';
import species from '../species.js';
import { objectInfo } from './selection.js';
import ornamentals from './checks/ornamentals.cjs';

function render(objects){
  const source={...garden,objects},json=JSON.stringify(source);
  const data=readPlan(json);
  assert.deepEqual(data,{name:garden.name,...describeScene(source)});
  const scene=createPlot(data);
  assert.equal(JSON.stringify(source),json);
  scene.plot.updateMatrixWorld();
  return {...scene,find:id=>scene.plot.children.find(n=>n.userData.objectId===id)};
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' vs '+b);
const object=kind=>garden.objects.find(o=>o.kind===kind);
const matrix=(node,i)=>{
  const m=new Matrix4();
  node.getMatrixAt(i,m);
  return m;
};

test('all SVG species have distinct crowns, correct diameter, colour and legacy fallback',()=>{
  const definitions=runInNewContext(readFileSync(new URL('../garden.js',import.meta.url),'utf8')+'\ngarden.definitions()',{plantSpecies:species});
  for(const key of Object.keys(species))assert.ok(definitions.includes('id="species-'+key+'"'),key);
  const objects=Object.entries(species).map(([key,{kind,diameter}])=>({
    kind,species:key,id:key,color:'#9961bb',x:3,y:1,w:diameter,h:diameter
  }));
  for(const kind of ['tree','shrub'])objects.push({kind,id:kind,color:'#9961bb',x:2,y:3,w:2,h:2});
  const {find}=render(objects);
  const signatures=new Set();
  for(const o of objects){
    const mesh=find(o.id),box=new Box3().setFromObject(mesh);
    const {color,position}=mesh.geometry.attributes;
    signatures.add(position.count+'-'+mesh.userData.height);
    close(box.min.y,0);
    close(box.max.y,mesh.userData.height);
    close(box.min.x,o.x-garden.w/2);
    close(box.min.z,o.y-garden.h/2);
    close(box.max.x-box.min.x,o.w);
    close(box.max.z-box.min.z,o.h);
    const tint=new Color(o.color);
    let match=false;
    for(let i=0;i<color.count;i++)if(Math.abs(color.getX(i)-tint.r)+Math.abs(color.getY(i)-tint.g)+Math.abs(color.getZ(i)-tint.b)<.00001){match=true;break}
    assert.ok(match,o.id);
  }
  assert.equal(signatures.size,objects.length);
});

test('every tree has a smaller juvenile crown and old orchard trees keep separate IDs',()=>{
  const types=Object.keys(species).filter(k=>species[k].base===k);
  assert.equal(types.length,13);
  for(const key of types){
    const adult=species[key],small=species[key+'Young'];
    assert.equal(small.base,key);
    assert.ok(small.diameter<adult.diameter && small.height<adult.height);
  }
  for(const key of ['apple','plum'])assert.ok(species[key+'Old'].diameter>species[key].diameter);
  const objects=Object.entries(species).filter(([,v])=>v.kind==='tree').map(([key,v])=>({
    id:key,kind:'tree',species:key,x:1,y:1,w:v.diameter,h:v.diameter
  }));
  const {find}=render(objects);
  for(const o of objects)close(find(o.id).userData.height,species[o.species].height);
  const resized=render([{id:'legacy',kind:'tree',species:'apple',x:1,y:1,w:2,h:2}]);
  close(resized.find('legacy').userData.height,2.56);
});

test('ornamental presets keep editable height, species, colour and growing conditions across JSON',()=>{
  const {example}=ornamentals;
  assert.equal(example.objects.length,12);
  for(const explicit of [false,true]){
    const objects=example.objects.map(o=>explicit?{...o,heightM:1.25,color:'#ed6b34'}:o);
    const {find}=render(objects);
    const data=readPlan(JSON.stringify({...example,objects}));
    data.objects.forEach((item,i)=>{
      const v=species[objects[i].species],height=find(item.id).userData.height;
      close(height,explicit?1.25:v.height);
      assert.equal(item.color,explicit?'#ed6b34':v.color);
      const info=objectInfo(item,objects[i],{},height);
      assert.equal(info.type,v.name);
      const metrics=Object.fromEntries(info.metrics);
      assert.equal(metrics['Світло'],v.light);
      assert.equal(metrics['Ґрунт'],v.soil);
    });
  }
});

test('E: one visible root per garden object, no extra orchard trees, crops follow the SVG grids',()=>{
  const {find,plot,summary,drawing}=render(garden.objects);
  drawing.visible=false;
  assert.deepEqual(summary.models,garden.objects.map(o=>o.id));
  assert.equal(plot.children.filter(n=>n.userData.objectId).length,20);
  const get=kind=>find(object(kind).id);
  assert.equal(get('orchard').children.length,0);
  assert.equal(get('beds').getObjectByName('vegetables').count,72);
  assert.equal(get('raised').getObjectByName('vegetables').count,33);
  assert.equal(get('flower').getObjectByName('flowers').count,36);
  assert.equal(get('borderPlants').getObjectByName('borderPlants').count,182);
  for(const o of garden.objects){
    const root=find(o.id);
    assert.ok(root.visible);
    root.traverse(n=>{
      if(n!==root)assert.equal(n.userData.objectId,undefined);
      for(const attr of [n.geometry?.attributes.position,n.geometry?.attributes.normal,n.instanceMatrix])
        if(attr)assert.ok(attr.array.every(Number.isFinite));
    });
  }
  const compost=get('compost');
  close(compost.rotation.y,-Math.PI/15);
  assert.equal(render([{...object('forest'),hidden:true}]).summary.models.length,0);
});

test('a trellis places exactly count bushes evenly along the edited segment',()=>{
  for(const count of [2,14,500]){
    const o={...object('vine'),count,points:[[12,1],[3,13]]};
    const {find}=render([o]);
    const bushes=find(o.id).getObjectByName('vineBush');
    assert.equal(bushes.count,count);
    for(let i=0;i<count;i++){
      const v=new Vector3().setFromMatrixPosition(matrix(bushes,i));
      close(v.x,-9*i/(count-1));
      close(v.z,-7+12*i/(count-1));
    }
  }
});

test('forest respects a concave boundary down to every vertex and is repeatable after reloading',()=>{
  const points=[[1,1],[19,1],[19,6],[7,6],[7,15],[1,15]];
  const forest=p=>({...object('forest'),points:p});
  const trees=o=>render([o]).find(o.id).getObjectByName('forest');
  const first=trees(forest(points));
  assert.ok(first.count>8);
  for(const list of [points,points.toReversed(),[...points,points[0]]]){
    const again=trees(forest(list));
    assert.deepEqual(again.instanceMatrix.array,first.instanceMatrix.array);
    assert.deepEqual(again.instanceColor.array,first.instanceColor.array);
  }
  const v=new Vector3(),positions=first.geometry.attributes.position;
  for(let i=0;i<first.count;i++){
    const m=matrix(first,i);
    for(let j=0;j<positions.count;j++){
      v.fromBufferAttribute(positions,j).applyMatrix4(m);
      const x=v.x+12,y=v.z+8;
      assert.ok(x>=1&&x<=19&&y>=1&&y<=15&&(x<=7||y<=6));
    }
  }
  const rotated=trees({...forest(points.map(([x,y])=>[20-y,x])),rotation:90});
  assert.equal(rotated.count,first.count);
  for(let i=0;i<first.count;i++){
    const before=new Vector3().setFromMatrixPosition(matrix(first,i));
    const after=new Vector3().setFromMatrixPosition(matrix(rotated,i));
    close(after.x,-before.z);
    close(after.z,before.x+4);
  }
});

test('invalid forests retain an outline and malformed species and trellises are rejected',()=>{
  const o={...object('forest'),points:[[0,0],[6,6],[0,6],[6,0]]};
  const {summary,find}=render([o]);
  assert.deepEqual(summary.outlines,[o.id]);
  assert.ok(find(o.id).isLineLoop);
  for(const count of [0,1,2.5,501,undefined])assert.throws(()=>render([{...object('vine'),count}]),/trellis/);
  for(const species of ['currant','constructor','unknown'])assert.throws(()=>render([{...object('tree'),species}]),/species/);
});
