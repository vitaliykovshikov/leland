import {
  CanvasTexture, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Raycaster, SRGBColorSpace
} from 'three';
import { housePreviews } from './external-house.js';
import species from '../species.js';
import houseRoof from '../roof.js';
import { routePaths } from './routes.js';

const titles={
  house:'Будинок',deck:'Тераса',entry:'Вхід',stairs:'Сходи',base:'База',gazebo:'Альтанка',
  greenhouse:'Теплиця',shed:'Сарай',pergola:'Пергола',carport:'Навіс',carportShed:'Навіс із сараєм',
  grill:'Мангал',firePit:'Вогнище',birdFeeder:'Годівничка',well:'Криниця',fountain:'Фонтан',
  manhole:'Люк',septic:'Септики',tree:'Дерево',shrub:'Кущ',forest:'Ліс',orchard:'Садок',
  borderPlants:'Насадження',beds:'Грядки',flower:'Клумба',raised:'Висока грядка',vine:'Шпалера',
  compost:'Компост',path:'Доріжка з плитки',concrete:'Бетонне покриття',parking:'Парковка',
  pond:'Ставок',dugout:'Копанка',pool:'Басейн',walk:'Доріжка',road:'Дорога',parcel:'Межа ділянки',
  area:'Область',rect:'Прямокутник',circle:'Коло',line:'Лінія',redline:'Червона лінія',text:'Текст'
};
const number=n=>n.toLocaleString('uk-UA',{maximumFractionDigits:4});
const metres=n=>number(n)+' м';

// Private text and URLs stay in the inspector, outside the renderer's scene data.
export function photoLink(value){
  if(typeof value!=='string'||!/^https?:\/\//i.test(value.trim()))return null;
  try{
    const url=new URL(value.trim());
    return url.hostname&&!url.username&&!url.password?url:null;
  }catch{return null}
}

export function objectInfo(item,record,editor={},modelHeight){
  const {kind,shape}=item;
  const type=editor.type?.(record)||species[item.species]?.name||titles[kind];
  const name=typeof record.name==='string'&&record.name.trim()||type;
  const metrics=[];
  if(shape.type==='stroke'){
    const paths=routePaths(shape.commands);
    const length=paths.reduce((sum,path)=>sum+path.reduce((n,p,i)=>i?n+p.distanceTo(path[i-1]):n,0),0);
    metrics.push(['Довжина',metres(+length.toFixed(2))]);
    if(kind==='walk'||kind==='road')metrics.push(['Ширина',metres(shape.width)]);
    if(kind==='vine')metrics.push(['Кущів',String(shape.count)]);
  }else if(shape.type==='polygon'){
    let area=0,perimeter=0;
    shape.points.forEach(([x,,z],i,points)=>{
      const [a,,b]=points[(i+1)%points.length];
      area+=x*b-z*a;
      perimeter+=Math.hypot(x-a,z-b);
    });
    metrics.push(['Площа',number(+Math.abs(area/2).toFixed(2))+' м²'],['Периметр',metres(+perimeter.toFixed(2))]);
  }else if(shape.type==='circle'){
    metrics.push(['Діаметр',metres(shape.width)]);
  }else{
    metrics.push(['Розміри',number(shape.width)+' × '+metres(shape.depth)]);
    if(shape.type==='rectangle')metrics.push(['Площа',number(+(shape.width*shape.depth).toFixed(2))+' м²']);
  }
  if(item.heightM!==undefined){
    metrics.push(['Висота',item.heightM.toLocaleString('uk-UA',{maximumSignificantDigits:15})+' м']);
  }else if(modelHeight && ['house','tree','shrub'].includes(kind)){
    metrics.push(['Умовна висота',metres(+modelHeight.toFixed(2))]);
  }
  if(kind==='house'){
    const roof=shape.roof;
    metrics.push(['Дах',houseRoof.types[roof?.type??'gable']]);
    if(roof?.rise)metrics.push(['Підйом даху',metres(roof.rise)]);
    if(roof)metrics.push(['Висота карниза',metres(roof.eaves)]);
  }
  const plant=species[item.species];
  if(plant?.light)metrics.push(['Світло',plant.light],['Ґрунт',plant.soil]);
  if(Number.isFinite(record.rotation)&&record.rotation)metrics.push(['Поворот',number(record.rotation)+'°']);
  return {name,type,metrics,note:typeof record.note==='string'?record.note.trim():'',
    photo:(editor.photoLink||photoLink)(record.photoUrl)};
}

export function textMesh(item,text){
  const {shape,bounds,color}=item;
  const stamp=document.createElement('canvas');
  stamp.width=Math.min(2048,Math.max(64,Math.ceil(shape.width/shape.depth*96)));
  stamp.height=96;
  const ctx=stamp.getContext('2d');
  ctx.font='600 76px Arial,sans-serif';
  ctx.textBaseline='middle';
  ctx.textAlign='center';
  ctx.lineWidth=7;
  ctx.strokeStyle='#ffffff';
  ctx.strokeText(text,stamp.width/2,49,stamp.width-6);
  ctx.fillStyle=color;
  ctx.fillText(text,stamp.width/2,49,stamp.width-6);
  const map=new CanvasTexture(stamp);
  map.colorSpace=SRGBColorSpace;
  const mesh=new Mesh(new PlaneGeometry(shape.width,shape.depth),
    new MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  mesh.rotation.x=-Math.PI/2;
  mesh.position.set(bounds.center[0],.045,bounds.center[2]);
  mesh.renderOrder=1000000;
  return mesh;
}

// Listen in capture phase before the touch navigator consumes the events.
// Once a contact moves or a second one arrives, lifting cannot select anything.
export function bindTap(canvas,signal,choose){
  let press=null;
  const options={capture:true,signal};
  const cancel=()=>{press=null};
  const moved=e=>Math.hypot(e.clientX-press.x,e.clientY-press.y)>press.tolerance;
  canvas.addEventListener('pointerdown',e=>{
    if(press||e.isPrimary===false||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return cancel();
    press={id:e.pointerId,x:e.clientX,y:e.clientY,tolerance:e.pointerType==='touch'?7:4};
  },options);
  canvas.addEventListener('pointermove',e=>{
    if(press&&(e.pointerId!==press.id||moved(e)))cancel();
  },options);
  canvas.addEventListener('pointerup',e=>{
    if(!press||e.pointerId!==press.id||moved(e))return cancel();
    cancel();
    const rect=canvas.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
    if(x>=0&&x<=1&&y>=0&&y<=1)choose({x:x*2-1,y:1-y*2});
  },options);
  for(const type of ['pointercancel','lostpointercapture','wheel'])canvas.addEventListener(type,cancel,options);
  canvas.ownerDocument.defaultView.addEventListener('blur',cancel,{signal});
  return cancel;
}

export function selectable(plot){
  const roots=new Map();
  plot.traverseVisible(node=>{
    if(node.userData.objectId)roots.set(node.userData.objectId,node);
    for(const entry of node.userData.instances || [])roots.set(entry.objectId,node);
  });
  return roots;
}

export function pick(camera,point,current){
  const ray=new Raycaster();
  ray.params.Line.threshold=.035;
  ray.setFromCamera(point,camera);
  const roots=selectable(current.plot);
  let guide=null;
  for(const {object,instanceId} of ray.intersectObjects([...new Set(roots.values())],true)){
    if(object.userData.instances)return object.userData.instances[instanceId].objectId;
    let node=object;
    while(node&&!node.userData.objectId)node=node.parent;
    if(!node)continue;
    // Technical marks must never take a click intended for a physical model.
    if(node.parent!==current.drawing)return node.userData.objectId;
    // A parcel's transparent interior is empty ground. Its edge and list
    // entry still select the whole parcel.
    if(node.userData.area && node.children[0]===object)continue;
    guide??=node.userData.objectId;
  }
  return guide;
}

// Lift one plant out of its batch for the same emissive highlight used on
// ordinary meshes. Fill the gap with the last instance and undo on deselect.
function highlightPlant(batch,id){
  const entries=batch.userData.instances;
  const index=entries.findIndex(entry=>entry.objectId===id);
  if(index<0)throw new Error('Невідомий об’єкт групи');
  // Keep bounds valid even if selection precedes the first render.
  if(!batch.boundingSphere)batch.computeBoundingSphere();
  const plant=new Mesh(batch.geometry,batch.material);
  plant.castShadow=plant.receiveShadow=true;
  plant.matrixAutoUpdate=false;
  batch.getMatrixAt(index,plant.matrix);
  plant.userData=entries[index];
  const last=entries.pop();
  batch.count--;
  if(index<batch.count){
    const matrix=new Matrix4();
    batch.getMatrixAt(batch.count,matrix);
    batch.setMatrixAt(index,matrix);
    batch.instanceMatrix.needsUpdate=true;
    entries[index]=last;
  }
  batch.parent.add(plant);
  plant.updateMatrixWorld(true);
  const restore=highlight(plant);
  return ()=>{
    restore();
    plant.removeFromParent();
    entries.push(last);
    entries[index]=plant.userData;
    batch.setMatrixAt(index,plant.matrix);
    batch.instanceMatrix.needsUpdate=true;
    batch.count++;
  };
}

// Templates, texture maps and materials may be shared between neighbours.
// Clone only the selected materials, then restore the exact original pointers.
export function highlight(root,id){
  if(root.userData.instances)return highlightPlant(root,id);
  const originals=[];
  root.traverse(node=>{
    if(!node.material)return;
    const material=node.material.clone();
    originals.push([node,node.material]);
    if(material.emissive){
      material.emissive.setHex(0xffa516);
      material.emissiveIntensity=.41;
    }else material.color.setHex(0xffac19);
    if(material.transparent)material.opacity=Math.min(1,material.opacity+.22);
    node.material=material;
  });
  return ()=>{
    for(const [node,original] of originals){
      node.material.dispose();
      node.material=original;
    }
  };
}

export function inspector(root,editor,requestPaint,locate,disposeScene,refreshShadows){
  const $=id=>root.getElementById(id);
  const panel=$('objectCard'),report=$('report'),search=$('objectQuery');
  let scene,items,records,selected=null,restore;
  const previews=housePreviews($,(old,next)=>{
    restore?.();
    restore=null;
    if(old!==next){
      old.parent.add(next);
      old.removeFromParent();
    }
    const scroll=panel.scrollTop;
    const left=panel.classList.contains('left'),high=panel.classList.contains('high');
    choose(selected,null,false);
    panel.classList.toggle('left',left);
    panel.classList.toggle('high',high);
    panel.scrollTop=scroll;
    refreshShadows();
  },disposeScene);
  const details=new Map();
  const info=item=>{
    if(!details.has(item.id))details.set(item.id,objectInfo(item,records.get(item.id),editor,scene.heights.get(item.id)));
    return details.get(item.id);
  };
  const element=(tag,text)=>{
    const el=document.createElement(tag);
    el.textContent=text;
    return el;
  };
  function choose(id,position,notify=true){
    restore?.();
    restore=null;
    const node=id&&selectable(scene.plot).get(id);
    selected=node?id:null;
    if(notify)editor.onSelect?.(selected);
    panel.hidden=!selected;
    $('cardPhoto').removeAttribute('href');
    requestPaint();
    const item=items.get(selected);
    const external=previews.display(item,node);
    if(!selected)return;
    const {name,type,metrics,note,photo}=info(item);
    restore=highlight(node,id);
    $('cardTitle').textContent=name;
    $('cardKind').textContent=name===type?'Об’єкт плану':type;
    $('cardColor').style.backgroundColor=item.color;
    $('cardNote').textContent=note;
    $('cardNote').hidden=!note;
    $('cardPhoto').hidden=!photo;
    if(photo){
      $('cardPhoto').href=photo.href;
      $('photoHost').textContent=photo.host;
    }
    $('cardEdit').hidden=!editor.onEdit;
    $('cardMetrics').replaceChildren();
    if(node.userData.invalidContour){
      $('cardMetrics').append(element('dt','Контур'),element('dd','Перевірте вершини'));
    }else{
      for(const [key,value] of metrics){
        if(external && ['Дах','Підйом даху','Висота карниза'].includes(key))continue;
        $('cardMetrics').append(element('dt',key),element('dd',value));
      }
    }
    // Keep a near-edge selection clear of the floating card.
    panel.classList.toggle('left',position?.x>.22);
    panel.classList.toggle('high',position?.y<-.03);
    panel.scrollTop=0;
  }
  function visibility(){
    const active=selectable(scene.plot);
    if(selected&&!active.has(selected))choose(null);
    $('count').textContent='Об’єкти · '+(scene.drawing.visible?items.size:active.size);
    $('summary').hidden=!scene.drawing.visible;
  }
  function list(){
    const query=search.value.trim().toLocaleLowerCase('uk');
    const nodes=selectable(scene.plot);
    const rows=document.createDocumentFragment();
    for(const item of items.values()){
      if(!nodes.has(item.id))continue;
      const {type,name,metrics}=info(item);
      if(!(name+' '+type).toLocaleLowerCase('uk').includes(query))continue;
      const button=document.createElement('button');
      button.type='button';
      button.dataset.object=item.id;
      button.setAttribute('aria-current',String(selected===item.id));
      const dot=document.createElement('i');
      dot.style.backgroundColor=item.color;
      const title=element('span',name);
      const size=(metrics[0][0]==='Діаметр'?'Ø ':'')+metrics[0][1];
      title.append(element('small',name===type?size:type+' · '+size));
      button.append(dot,title,element('b',selected===item.id?'✓':'›'));
      rows.append(button);
    }
    if(!rows.childElementCount)rows.append(element('p',query?'Збігів немає':'Немає видимих об’єктів'));
    $('objectList').replaceChildren(rows);
  }
  $('stats').onclick=()=>{
    search.value='';
    $('summary').open=false;
    list();
    report.showModal();
    $('objectList').scrollTop=0;
    $('objectList').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});
  };
  search.oninput=list;
  $('objectList').onclick=e=>{
    const button=e.target.closest('[data-object]');
    if(!button)return;
    report.close();
    const id=button.dataset.object;
    choose(id,locate(items.get(id)));
    $('cardClose').focus({preventScroll:true});
  };
  $('cardClose').onclick=()=>{choose(null);root.querySelector('canvas').focus({preventScroll:true})};
  $('cardEdit').onclick=()=>editor.onEdit?.(selected);
  function clear(){
    restore?.();
    restore=null;
    selected=null;
    panel.hidden=true;
    $('cardPhoto').removeAttribute('href');
    previews.clear();
    details.clear();
    $('objectList').replaceChildren();
  }
  return {
    choose,visibility,clear,
    load(next,data,source){
      scene=next;
      records=source;
      items=new Map(data.objects.map(item=>[item.id,item]));
      visibility();
      if(editor.selected&&items.has(editor.selected))choose(editor.selected,null,false);
    }
  };
}
