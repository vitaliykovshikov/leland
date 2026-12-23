import { Box3, Group, LoadingManager, Matrix4, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const maxBytes=10*1024*1024;
const invalid=()=>{throw new Error('Unsupported house GLB')};

// Accept one self-contained static colour model. Check the container before
// passing it to Three so no file can initiate a texture or buffer request.
function checkContainer(bytes){
  if(bytes.byteLength>maxBytes || bytes.byteLength<28)invalid();
  const view=new DataView(bytes);
  const word=i=>view.getUint32(i,true);
  const length=word(12),end=20+length;
  if(word(0)!==0x46546c67 || word(4)!==2 || word(8)!==bytes.byteLength ||
    word(16)!==0x4e4f534a || end+8>bytes.byteLength || word(end+4)!==0x004e4942 ||
    end+8+word(end)!==bytes.byteLength)invalid();
  const data=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  if(data.asset.version!=='2.0' || data.buffers.length!==1 || data.buffers[0].uri!=null ||
     data.buffers[0].byteLength>word(end) || data.nodes.length>512 ||
     ['images','textures','animations','skins','cameras','extensionsUsed','extensionsRequired']
       .some(k=>data[k]?.length))invalid();
  if(data.accessors.some(a=>a.sparse || a.bufferView==null || !(a.count>0 && a.count<=750000)))invalid();
  if(data.meshes.some(m=>m.primitives.some(p=>p.targets || p.extensions || (p.mode??4)!==4)))invalid();
  // Prevent cycles, repeated subtrees and excessive work even with instancing.
  const visited=new Set();
  let triangles=0,draws=0;
  function visit(id){
    if(visited.has(id))invalid();
    visited.add(id);
    const node=data.nodes[id];
    if(node.extensions || node.skin!=null || node.camera!=null)invalid();
    if(node.matrix && (node.matrix.length!==16 || !node.matrix.every(Number.isFinite) ||
       !new Matrix4().fromArray(node.matrix).determinant()))invalid();
    if(node.scale && node.scale.some(v=>!Number.isFinite(v)||v===0))invalid();
    if(node.mesh!=null){
      for(const p of data.meshes[node.mesh].primitives){
        const count=data.accessors[p.indices??p.attributes.POSITION].count;
        triangles+=count/3;
        if(count%3 || triangles>250000 || ++draws>256)invalid();
      }
    }
    for(const child of node.children||[])visit(child);
  }
  for(const scene of data.scenes)for(const id of scene.nodes)visit(id);
  if(!draws)invalid();
}

export async function readHouse(bytes){
  checkContainer(bytes);
  const manager=new LoadingManager();
  manager.setURLModifier(invalid);
  const {scene}=await new GLTFLoader(manager).parseAsync(bytes,'');
  scene.updateMatrixWorld(true);
  scene.traverse(node=>{
    if(!node.matrixWorld.elements.every(Number.isFinite))invalid();
    // Imported extras never participate in selection or batching.
    node.userData={};
    if(!node.isMesh)return;
    const {geometry,material}=node;
    if(!material.isMeshStandardMaterial || node.isInstancedMesh || node.isSkinnedMesh)invalid();
    const positions=geometry.getAttribute('position');
    if(positions.itemSize!==3)invalid();
    for(const attribute of Object.values(geometry.attributes)){
      if(attribute.count!==positions.count)invalid();
    }
    const indices=geometry.index;
    if(indices)for(let i=0;i<indices.count;i++)if(!Number.isInteger(indices.getX(i)) || indices.getX(i)<0 || indices.getX(i)>=positions.count)invalid();
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    node.castShadow=node.receiveShadow=true;
  });
  const bounds=new Box3().setFromObject(scene,true);
  const size=bounds.getSize(new Vector3());
  if(!size.toArray().every(v=>Number.isFinite(v)&&v>1e-6))invalid();
  const centre=bounds.getCenter(new Vector3());
  scene.position.set(-centre.x,-bounds.min.y,-centre.z);
  const pivot=new Group(),root=new Group();
  pivot.add(scene);
  root.add(pivot);
  return {root,pivot,size};
}

// Apply the optional quarter-turn before fitting the unrotated footprint.
// The parent then follows the same clockwise plan rotation as the original.
export function fitHouse(model,item,height,turns=0){
  const {root,pivot,size}=model;
  const {width,depth,vertical,rotation=0}=item.shape;
  const quarter=(turns+(vertical?1:0))%4;
  pivot.rotation.y=-quarter*Math.PI/2;
  root.scale.set(width/(quarter%2?size.z:size.x),height/size.y,depth/(quarter%2?size.x:size.z));
  root.rotation.y=-rotation*Math.PI/180;
  root.position.fromArray(item.bounds.center);
  root.userData={objectId:item.id,bounds:item.bounds,height};
  root.updateMatrixWorld(true);
  return root;
}

// The original meshes can share cached geometry. Detach them intact and
// return them to the scene before the viewer disposes the project.
export function housePreviews($,swap,dispose){
  const active=new Map();
  let selected=null,generation=0;
  const file=$('houseFile'),status=$('houseStatus');
  const hint='GLB до 10 МіБ без текстур. Лише до виходу з 3D.';
  function display(item,node){
    generation++;
    selected=item?.kind==='house'?{item,node}:null;
    $('housePreview').hidden=!selected;
    if(!selected)return false;
    const entry=active.get(item.id);
    $('houseOpen').disabled=false;
    $('houseOpen').querySelector('span').textContent=entry?'Замінити GLB':'Відкрити GLB';
    $('houseTurn').hidden=$('houseRestore').hidden=!entry;
    status.classList.remove('error');
    status.textContent=entry?entry.name+' · '+entry.turns*90+'° · до виходу з 3D':hint;
    return !!entry;
  }
  $('houseOpen').onclick=()=>file.click();
  file.onchange=async()=>{
    const source=file.files[0];
    file.value='';
    if(!selected||!source)return;
    const {item,node}=selected,token=++generation;
    const previous=active.get(item.id);
    $('houseOpen').disabled=true;
    status.textContent='Завантаження моделі…';
    status.classList.remove('error');
    let model;
    try{
      if(source.size>maxBytes)invalid();
      model=await readHouse(await source.arrayBuffer());
    }catch{
      if(token!==generation)return;
      $('houseOpen').disabled=false;
      status.textContent='Модель не змінено. Виберіть статичний GLB 2.0 до 10 МіБ без текстур і стиснення.';
      status.classList.add('error');
      return;
    }
    if(token!==generation)return dispose(model.root);
    const original=previous?.original??node;
    fitHouse(model,item,original.userData.height);
    active.set(item.id,{model,original,turns:0,name:source.name});
    swap(node,model.root);
    if(previous)dispose(previous.model.root);
  };
  $('houseTurn').onclick=()=>{
    const {item,node}=selected;
    const entry=active.get(item.id);
    entry.turns=(entry.turns+1)%4;
    fitHouse(entry.model,item,node.userData.height,entry.turns);
    swap(node,node);
  };
  $('houseRestore').onclick=()=>{
    const {item,node}=selected;
    const {original}=active.get(item.id);
    active.delete(item.id);
    swap(node,original);
    dispose(node);
  };
  function clear(){
    display(null);
    for(const {model,original} of active.values()){
      model.root.parent.add(original);
      model.root.removeFromParent();
      dispose(model.root);
    }
    active.clear();
  }
  return {display,clear};
}
