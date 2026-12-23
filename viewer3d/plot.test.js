import test from 'node:test';
import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import { readPlan } from './scene-data.js';
import { createPlot } from './model.js';

const project = (...objects)=>({version:1,name:'B',w:30,h:20,north:22.35,objects});
const render = data=>createPlot(readPlan(JSON.stringify(data)));
const parcel=(id,x,w)=>({id,kind:'parcel',points:[[x,1],[x+w,1],[x+w,19],[x,19]]});
const tree = {id:'o5',kind:'tree',x:2,y:2,w:4,h:4,color:'#aabbcc'};
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' vs '+b);
function visibleIDs(plot) {
  const objects=new Map();
  plot.traverseVisible(node=>{
    if (node.userData.objectId) objects.set(node.userData.objectId,node);
  });
  return objects;
}
const find=(plot,id)=>visibleIDs(plot).get(id);

test('B: distinct adjoining parcels, model sizes and exactly one result per visible ID',()=>{
  const plan=project(
    parcel('o1',0,14),parcel('o2',14,.4),parcel('o3',14.4,15.6),
    {id:'o4',kind:'house',vertical:true,x:18,y:6,w:4,h:6},
    tree,{...tree,id:'o6',kind:'shrub',w:.7,h:.5},
    {...tree,id:'o7',kind:'shrub',hidden:true},
    {...tree,id:'o8',kind:'pond',x:33},
    {...tree,id:'o9',kind:'text'},
    {id:'o10',kind:'walk',points:[[10,10],[15,10]],weight:1}
  );
  const {plot,summary}=render(plan);
  assert.deepEqual(summary,{
    models:['o4','o5','o6'],parcels:['o1','o2','o3'],surfaces:['o8'],routes:['o10'],flat:[],outlines:[],skipped:['o9']
  });
  assert.equal(Object.values(summary).flat().length,9);
  assert.equal(visibleIDs(plot).size,8);
  assert.ok(!find(plot,'o7'));
  assert.ok(!find(plot,'o9'));
  assert.deepEqual(find(plot,'o4').position.toArray(),[5,0,-1]);
  close(find(plot,'o4').rotation.y,-Math.PI/2);
  for(const [id,w] of [['o1',14],['o2',.4],['o3',15.6]]) {
    const node=find(plot,id);
    close(node.userData.area,w*18);
    assert.equal(node.children.length,2);
    const size=new Box3().setFromObject(node.children[0]).getSize(new Vector3());
    close(size.x,w);
    close(size.z,18);
  }
  for(const obj of [tree,plan.objects[5]]) {
    const mesh=find(plot,obj.id);
    const box=new Box3().setFromObject(mesh);
    const size=box.getSize(new Vector3());
    close(size.x,obj.w);
    close(size.z,obj.h);
    close(box.min.y,0);
    close(box.max.y,mesh.userData.height);
    close(box.min.x,obj.x-15);
    close(box.min.z,obj.y-10);
  }
});

test('objects only hides drafting geometry but keeps real surfaces, routes and models',()=>{
  const points=[[1,1],[5,1],[4,4]];
  const line=kind=>({id:kind,kind,points,weight:1});
  const rect=kind=>({...tree,id:kind,kind});
  const plan=project(
    parcel('p1',0,14),parcel('p2',14,.4),parcel('p3',14.4,15.6),
    tree,rect('house'),rect('pond'),{...rect('shrub'),hidden:true},
    line('redline'),line('line'),line('walk'),line('road'),line('path'),
    {...line('vine'),points:points.slice(0,2),count:4},
    line('area'),rect('rect'),rect('circle'),
    {...line('area'),id:'pavedArea',paved:true},
    {...rect('rect'),id:'pavedRect',paved:true}
  );
  const before=JSON.stringify(plan);
  const {plot,drawing,grid}=render(plan);
  const all=visibleIDs(plot);
  assert.equal(all.size,17);
  assert.ok(!all.has('shrub'));
  for(const enabled of [false,true]) {
    grid.visible=enabled;
    drawing.visible=false;
    const nodes=[];
    plot.traverseVisible(n=>nodes.push(n));
    assert.ok(!nodes.includes(grid));
    assert.equal(nodes.filter(n=>n.isMesh && n.parent===plot && !n.userData.objectId).length,1,'ground alone');
    assert.deepEqual([...visibleIDs(plot).keys()],
      ['o5','house','pond','walk','road','path','vine','pavedArea','pavedRect']);
    drawing.visible=true;
    assert.equal(grid.visible,enabled);
    assert.deepEqual([...visibleIDs(plot).keys()],[...all.keys()]);
  }
  assert.equal(JSON.stringify(plan),before);
});

test('empty and sub-metre plans have no sample objects or bogus grid lines',()=>{
  const {summary,plot,grid}=render({...project(),w:.5,h:.5});
  assert.equal(Object.values(summary).flat().length,0);
  assert.equal(visibleIDs(plot).size,0);
  assert.equal(grid.geometry.attributes.position.count,0);
});

test('reject invalid files before replacing the displayed scene',()=>{
  for(const plan of [{},project(tree,tree),project({...tree,x:null}),
    project({...tree,kind:'parcel'}),project({...tree,kind:'other'}),
    project({...tree,color:'#00'}),{...project(),w:1e6}]) {
    assert.throws(()=>readPlan(JSON.stringify(plan)));
  }
  assert.throws(()=>readPlan('{'));
});

test('flat drawing types, paved surfaces and degenerate outlines are counted separately',()=>{
  const {summary}=render(project(
    {id:'path',kind:'path',points:[[1,1],[1,3],[2,3]]},
    {id:'line',kind:'line',points:[[1,1],[3,1],[2,2]],smooth:true},
    {id:'area',kind:'area',points:[[1,1],[1,2],[1,3]]},
    {...tree,kind:'circle'}, {...tree,kind:'walk',weight:1,id:'walk'}
  ));
  assert.deepEqual(summary.flat,['line','o5']);
  assert.deepEqual(summary.routes,['walk']);
  assert.deepEqual(summary.surfaces,['path']);
  assert.deepEqual(summary.outlines,['area']);
  assert.deepEqual(summary.skipped,[]);
});
