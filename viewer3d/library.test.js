import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { Box3, Mesh, PlaneGeometry } from 'three';
import { describeScene, readPlan } from './scene-data.js';
import { createPlot } from './model.js';
import { selectable } from './selection.js';
import gallery from './checks/gallery.cjs';
import load from './checks/load.cjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const app=read('app.js');
const {settings,catalog}=runInNewContext(
  app.slice(app.indexOf('const settings ='),app.indexOf('const projectPrefix'))+
  app.slice(app.indexOf('const preset=kind'),app.indexOf('function catalogItem'))+
  '\n({settings,catalog})',{
    garden:runInNewContext(read('species.js')+read('garden.js')+'\ngarden'),
    siteKinds:runInNewContext(read('site.js')+'\nsiteKinds')
  });

test('E covers every editor kind, library tool, plant species and variant',()=>{
  const {objects}=gallery;
  assert.deepEqual(new Set(objects.map(o=>o.kind)),new Set(Object.keys(settings)));
  for(const {kind,species,tool,mode,title} of catalog.flatMap(group=>group.items)){
    assert.ok(objects.some(o=>{
      if(o.kind!==kind||o.species!==species||o.paved)return false;
      if(kind==='walk')return tool==='put:walk' ? !o.points&&!o.curve : !!o.points;
      if(kind==='line')return (o.smooth?'smooth':o.points.length>2?'broken':undefined)===mode;
      return true;
    }),title);
  }
  for(const kind of ['tree','shrub']){
    const plain=objects.filter(o=>o.kind===kind&&!o.species);
    assert.deepEqual(plain.map(o=>o.variant),[0,1,2,3]);
    assert.equal(new Set(describeScene({...gallery,objects:plain}).objects.map(o=>o.color)).size,4);
  }
  assert.throws(()=>describeScene({...gallery,objects:[{...objects[1],kind:'missing',color:'#abcabc'}]}),/правила/);
});

test('E keeps all physical samples and removes only drafting marks, including after edits',()=>{
  for(const changed of [false,true]){
    const objects=gallery.objects.map(o=>{
      if(!changed)return o;
      const color='#ab6281';
      // Vertex-based objects store the final transformed points in the plan.
      if(o.points)return {...o,color,points:o.points.map(([x,y])=>[.9*y,55-.9*x])};
      return {...o,color,rotation:32,w:o.w*.9,h:o.h*.9};
    });
    const data=readPlan(JSON.stringify({...gallery,objects}));
    // The real label uses CanvasTexture and is checked in checks/editor.cjs.
    const {plot,drawing,summary}=createPlot(data,()=>new Mesh(new PlaneGeometry()));
    assert.deepEqual(summary.outlines,[]);
    assert.deepEqual(summary.skipped,[]);
    assert.equal(selectable(plot).size,objects.length);
    drawing.visible=false;
    const roots=selectable(plot);
    for(const item of data.objects){
      const {id,kind,detail,color}=item;
      const guide=kind==='parcel'||(['area','rect','circle','line','redline','text'].includes(kind)&&!item.paved);
      assert.equal(roots.has(id),!guide,id);
      if(changed)assert.equal(color,'#ab6281',id);
      if(guide)continue;
      assert.ok(['model','surface','route'].includes(detail),kind);
      const box=new Box3().setFromObject(roots.get(id));
      assert.ok(!box.isEmpty()&&[...box.min,...box.max].every(Number.isFinite),id);
      if(detail==='model')assert.ok(box.max.y>box.min.y,id);
    }
  }
});

test('D preserves the base plan and maps all 600 objects to selectable roots',()=>{
  const base=load(),large=load(true);
  assert.equal(base.objects.length,100);
  assert.deepEqual(large.objects.slice(0,100),base.objects);
  const {plot}=createPlot(readPlan(JSON.stringify(large)));
  const roots=selectable(plot);
  assert.equal(roots.size,600);
  const trees=large.objects.slice(100).map(o=>roots.get(o.id));
  assert.equal(new Set(trees).size,5);
  assert.ok(trees.every(o=>o.isInstancedMesh));
});
