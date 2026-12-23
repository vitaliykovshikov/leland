import { Box3, BufferGeometry, LineBasicMaterial, LineSegments, Float32BufferAttribute, Group, InstancedMesh, Vector3 } from 'three';
import { plantHeight, plantModel } from './plants.js';
import { gardenModel } from './garden.js';
import { gardenKinds } from './scene-data.js';
import { parts } from './parts.js';
import { buildings } from './buildings.js';
import { fixtures } from './fixtures.js';

import { surfaceLayers } from './surfaces.js';

// Five treads follow the lines of the 2D symbol. Rise towards an adjoining
// landing if one touches the end of the flight, otherwise left or up the plan.
function stairRotation(item,objects) {
  // Infer the initial high end in the unturned footprint, then apply the
  // user's angle. A 180° turn must reverse the flight even beside a landing.
  const {width,depth}=item.shape,[x,,z]=item.bounds.center;
  const b={minX:x-width/2,maxX:x+width/2,minZ:z-depth/2,maxZ:z+depth/2};
  const across=width>depth;
  const axis=across ? 'X' : 'Z',cross=across ? 'Z' : 'X';
  let best=0,reverse=false;
  for(const o of objects) {
    if(!['entry','deck','house'].includes(o.kind))continue;
    const c=o.bounds;
    const overlap=Math.min(b['max'+cross],c['max'+cross])-Math.max(b['min'+cross],c['min'+cross]);
    if(overlap<=best)continue;
    const far=Math.abs(c['min'+axis]-b['max'+axis])<.01;
    if(far || Math.abs(c['max'+axis]-b['min'+axis])<.01) {
      best=overlap;
      reverse=far;
    }
  }
  return (across ? Math.PI/2 : 0)-(reverse ? Math.PI : 0);
}

const plantKey=({kind,species,color})=>kind+color+(species||'');

function model(item,cache,objects) {
  const {kind,shape,color,bounds}=item;
  const plant=kind==='tree' || kind==='shrub';
  let key=plant ? plantKey(item) : kind+color;
  if(kind==='septic')key+=':'+shape.width+':'+shape.depth;
  if(shape.roof)key+=':'+shape.roof.type+':'+shape.roof.rise/shape.roof.height;
  if(!cache.has(key)) {
    let base;
    if(plant)base=plantModel(item);
    else {
      const p=parts();
      const draw=buildings[kind] || fixtures[kind];
      draw(p,color,shape);
      base=p.build();
    }
    // Centre the complete template, including its roof and transparent panels.
    const box=new Box3().setFromObject(base);
    const center=box.getCenter(new Vector3()),size=box.getSize(new Vector3());
    base.traverse(part=>{
      part.geometry.translate(-center.x,-box.min.y,-center.z);
    });
    // Translating a float32 buffer can change its span by a fraction of a
    // millimetre on asymmetrical roofs. Fit the actual centred geometry.
    box.setFromObject(base).getSize(size);
    cache.set(key,{base,size});
  }
  const {base,size}=cache.get(key);
  const mesh=base.clone();
  // The template starts at ground level. Only Y changes, including on a
  // rotated house or an individual plant sharing the same geometry.
  const height=item.heightM ?? shape.roof?.height ?? (plant ? plantHeight(item) : size.y);
  const rotation=kind==='stairs' ? stairRotation(item,objects) : shape.vertical ? -Math.PI/2 : 0;
  const swap=Math.abs(rotation)===Math.PI/2;
  mesh.rotation.y=rotation;
  mesh.scale.set((swap ? shape.depth : shape.width)/size.x,height/size.y,
    (swap ? shape.width : shape.depth)/size.z);
  mesh.userData.height=height;
  mesh.position.fromArray(bounds.center);
  return mesh;
}

// One cached plant geometry includes its vertex colours. Different colours
// and species therefore stay separate, even at the same crown diameter.
function addPlant(plot,group,plant) {
  if(!group.batch){
    const batch=new InstancedMesh(plant.geometry,plant.material,group.count);
    batch.castShadow=batch.receiveShadow=true;
    batch.userData.instances=[];
    plot.add(batch);
    group.batch=batch;
  }
  const {batch}=group;
  plant.updateMatrix();
  batch.setMatrixAt(batch.userData.instances.length,plant.matrix);
  batch.userData.instances.push(plant.userData);
}

export function createPlot({sheet,objects},label) {
  const plot = new Group();
  // Toggle the whole drafting layer without changing individual visibility.
  const drawing = new Group();
  const {box,build} = parts();
  const {width,depth,maxX,maxZ} = sheet;
  box(0x946f50,width-.04,.54,depth-.04,0,-.51,0);
  box(0x785943,width,.15,depth,0,-.23,0);
  const hasParcels=objects.some(o=>o.kind==='parcel');
  box(hasParcels ? 0xcdd7ab : 0x94bb6e,width,.16,depth,0,-.08,0);
  plot.add(build(),drawing);
  if (Math.min(width,depth)>=.5) {
    const frame = parts();
    for (const sign of [-1,1]) {
      frame.box(0xfffdea,width,.02,.072,0,.014,sign*(maxZ-.04));
      frame.box(0xfffdea,.072,.02,depth,sign*(maxX-.04),.014,0);
      for (const other of [-1,1]) {
        frame.box(0xfaf9e9,.22,.24,.22,sign*(maxX-.11),.12,other*(maxZ-.11));
        frame.box(0x47775a,.23,.06,.23,sign*(maxX-.11),.27,other*(maxZ-.11));
      }
    }
    drawing.add(frame.build());
  }
  const cache = new Map(),plants=new Map(),heights=new Map();
  for(const item of objects){
    if(item.kind!=='tree'&&item.kind!=='shrub')continue;
    const key=plantKey(item);
    if(!plants.has(key))plants.set(key,{count:0});
    plants.get(key).count++;
  }
  const summary = {models:[],parcels:[],surfaces:[],routes:[],outlines:[],flat:[],skipped:[]};
  const borderWidth = Math.min(.32,Math.max(.07,Math.max(width,depth)/390));
  const {footprint,gridOrder}=surfaceLayers(objects,borderWidth);
  for (const item of objects) {
    const mesh = item.kind==='text' && label ? label(item) :
      gardenKinds.has(item.kind) ? gardenModel(item,cache,footprint) :
      item.detail==='model' ? model(item,cache,objects) : footprint(item);
    if (!mesh) {
      summary.skipped.push(item.id);
      continue;
    }
    if(item.shape.rotation)mesh.rotateOnWorldAxis(new Vector3(0,1,0),-item.shape.rotation*Math.PI/180);
    if(mesh.userData.height){
      mesh.userData.bounds=item.bounds;
      heights.set(item.id,mesh.userData.height);
    }
    mesh.userData.objectId=item.id;
    const guide = item.detail==='outline' || item.detail==='annotation';
    const group=plants.get(plantKey(item));
    if(group?.count>=8)addPlant(plot,group,mesh);
    else (guide ? drawing : plot).add(mesh);
    if (mesh.userData.invalidContour) summary.outlines.push(item.id);
    else if (item.kind==='parcel') summary.parcels.push(item.id);
    else if (item.detail==='surface') summary.surfaces.push(item.id);
    else if (item.detail==='route') summary.routes.push(item.id);
    else if (item.detail==='model') summary.models.push(item.id);
    else summary.flat.push(item.id);
  }

  const lines = [];
  for(let x=1;x<width;x++) lines.push(x-maxX,.01,-maxZ,x-maxX,.01,maxZ);
  for(let z=1;z<depth;z++) lines.push(-maxX,.01,z-maxZ,maxX,.01,z-maxZ);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(lines,3));
  const grid = new LineSegments(geometry,new LineBasicMaterial({
    color:0xf5ffe7,transparent:true,opacity:.45,depthWrite:false
  }));
  grid.renderOrder=gridOrder;
  grid.visible=false;
  drawing.add(grid);
  return {plot,drawing,grid,summary,heights};
}
