'use strict';
const $ = id => document.getElementById(id);
const icon = name => `<svg class="icon ${name==='MousePointer2'?'pointer':''}" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num = n=>Number(n.toFixed(2)).toString().replace('.',',');
const snap = n=>Math.round(n*10)/10;
const clamp = (n,min,max)=>Math.max(min,Math.min(n,max));
const distance = (a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const copy = obj=>JSON.parse(JSON.stringify(obj));
const stage=$('stage'), plan=$('plan'), menu=$('menu'), dialog=document.querySelector('dialog');
const outdoorKinds=Object.keys(garden.outdoor);
const settings = {
  ...siteKinds,
  house:['Будинок','House','#fbeae0','#ae5d34',11,8],
  deck:['Тераса','Fence','#f8efdc','#9b7037',4,6],
  pergola:['Пергола','Pergola','#f7ecd9','#936036',4,3],
  firePit:['Вогнище','FirePit','#ffead8','#b94f25',1.4,1.4],
  grill:['Мангал','Grill','#eceae7','#5d5147',1,.5],
  carport:['Навіс для машини','Carport','#e5eef2','#486a80',3.6,6],
  carportShed:['Навіс для машини + сарай','CarportShed','#e5eef2','#486a80',3.6,8.4],
  shed:['Сарай','Shed','#e8efea','#436754',3.6,2.4],
  birdFeeder:['Годівничка для птахів','BirdFeeder','#f9edda','#9f5a2c',.6,.5],
  fountain:['Фонтан','Fountain','#dff3f6','#247d91',1.2,1.2],
  well:['Криниця','Well','#f4ebdc','#86633f',1.2,1.2],
  manhole:['Люк','Manhole','#e5ebea','#506460',.8,.8],
  pool:['Басейн','Waves','#def3fa','#2b819e',6.5,4.2],
  parking:['Парковка','CarFront','#ebeff2','#596875',5,6],
  path:['Доріжка','Route','#f1eee6','#8c7753'],
  beds:['Город','Sprout','#ebf3da','#668831',6.4,5.4],
  tree:['Дерево','TreeDeciduous','#e1efe3','#327252',3.4,3.4],
  borderPlants:['Насадження','Trees','#e1efe3','#327252',30,20],
  area:['Область','Pentagon','#e6f2ea','#247452'],
  rect:['Прямокутник','RectangleHorizontal','#e6eef8','#386593'],
  circle:['Коло','Circle','#e3f2f5','#257587',1,1],
  road:['Дорога','Road','#e7ebee','#485a64'],
  redline:['Червона лінія','MoveRight','#ffe8e8','#e51c24'],
  line:['Лінія','MoveRight','#eeeef6','#62578f'],
  text:['Текст','Type','#f2ecf7','#87609b']
};
const projectPrefix='le-dacha.project.', activeKey='le-dacha.active';
const projects=new Map();
const newId=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
let serial=Date.now();
function make(kind,props={}){
  const [name,,,,w,h]=settings[kind];
  return {id:'o'+serial++, kind, name, note:'', x:0,y:0,...(w==null?{}:{w,h}),...props};
}
function demo(){
  const trees=[[2.4,2.6,4.4],[5,1.9,2.7],[1.9,6.4,2.7],[2.8,10.4,4.4],[9,1.8,2.4],[17.7,2,3.4],[20.7,2.5,2.6],[27.5,2.6,4.5],[28.8,11.8,2],[19.8,17.6,4.1],[7.9,18.6,2.6]];
  return {version:1,name:'Моя ділянка',w:30,h:20,north:defaultNorth,objects:[
    make('path',{points:[[11,12.1],[12.6,12.1],[12.6,20],[11,20],[11,17.3],[6,17.3],[6,15.9],[11,15.9]],label:[11.8,16.2],note:'Пішохідна доріжка від хвіртки та парковки до будинку. Плитка 40 × 40 см.'}),
    make('parking',{x:1,y:14,note:'Місце для автомобіля біля в’їзду.'}),
    make('deck',{x:16.7,y:5.1,note:'Відкрита дерев’яна тераса.'}),
    make('pool',{x:22,y:5.9,note:'Відкритий басейн поряд із терасою.'}),
    make('beds',{x:22,y:13.1,note:'Шість піднятих грядок із проходами.'}),
    make('house',{x:5.7,y:4.1,note:'Житловий будинок із виходом на терасу.'}),
    make('borderPlants',{showLabel:false}),
    ...trees.map(([x,y,d],i)=>make('tree',{name:'Дерево '+(i+1),x:snap(x-d/2),y:snap(y-d/2),w:d,h:d,variant:[0,1,2,1,0,0,1,2,0,0,2][i],showLabel:false}))
  ]};
}
function polylineKind(kind){return kind==='redline'||kind==='road'}
const defaultRoadWidth=6;
function photoLink(value){
  if(typeof value!=='string'||!/^https?:\/\//i.test(value.trim()))return null;
  try{
    const url=new URL(value.trim());
    return url.hostname&&!url.username&&!url.password?url:null;
  }catch{return null}
}
const supportsHeight=o=>['house','tree','shrub'].includes(o.kind);
const validHeight=n=>Number.isFinite(n)&&n>0;

function validate(data){
  const validNum=n=>Number.isFinite(n)&&Math.abs(n)<=10000;
  const size=n=>validNum(n)&&n>=.1&&n<=1000;
  const point=p=>Array.isArray(p)&&p.length===2&&p.every(validNum);
  const ids=new Set();
  if(data?.version!==1||!size(data.w)||!size(data.h)||typeof data.name!=='string'||!Array.isArray(data.objects))throw Error();
  if(data.north!=null&&(!validNum(data.north)||data.north<0||data.north>=360))throw Error();
  data.north=northAngle(data);
  // Older local plans and exported JSON included a fixed lawn layer.
  data.objects=data.objects.filter(o=>o.kind!=='lawn');
  if(data.dimensions&&(!Array.isArray(data.dimensions)||!data.dimensions.every(p=>Array.isArray(p)&&p.length===2&&p.every(point))))throw Error();
  if(data.heights&&(!Array.isArray(data.heights)||!data.heights.every(p=>Array.isArray(p)&&p.length===3&&p.every(validNum))))throw Error();
  for(const o of data.objects){
    if(o.heightM!==undefined&&(!supportsHeight(o)||!validHeight(o.heightM)))throw Error();
    if(!houseRoof.valid(o))throw Error();
    if(o.rotation!=null&&(!Number.isFinite(o.rotation)||o.rotation<0||o.rotation>=360))throw Error();
    if(o.photoUrl!=null&&!photoLink(o.photoUrl))delete o.photoUrl;
    if(o.kind==='vine'&&(!Number.isInteger(o.count)||o.count<2||o.count>500))throw Error();
    if(o.species!=null&&(typeof o.species!=='string'||!Object.hasOwn(garden.species,o.species)||garden.species[o.species].kind!==o.kind))throw Error();
    if(o.qty!=null||o.minScale!=null&&!validNum(o.minScale))throw Error();
    if(o.kind==='parcel'&&!o.color)throw Error();
    if((roundStructure(o)||o.kind==='circle')&&o.w!==o.h)throw Error();
    if(o.originalColor!=null&&(!o.color||typeof o.originalColor!=='string'||!/^#[0-9a-f]{6}$/i.test(o.originalColor)))throw Error();
    if(o.group&&(!Object.hasOwn(siteGroups,o.group)||typeof o.group!=='string'))throw Error();
    if(o.kind==='walk'){
      if([o.smooth,o.roundStart,o.roundEnd].some(v=>v!=null&&typeof v!=='boolean')||(o.points&&o.curve))throw Error();
      if(!size(o.weight)||o.curve&&(!Array.isArray(o.curve)||!o.curve.every(c=>Array.isArray(c)&&['m','l','c'].includes(c[0])&&c.length===(c[0]==='c'?4:2)&&c.slice(1).every(point))))throw Error();
    }
    if(typeof o.kind!=='string'||!Object.hasOwn(settings,o.kind)||typeof o.name!=='string'||typeof o.note!=='string'||typeof o.id!=='string'||!/^o\d+$/.test(o.id)||ids.has(o.id)||
       !validNum(o.x)||!validNum(o.y)||o.label&&!point(o.label)||o.color!=null&&(typeof o.color!=='string'||!/^#[0-9a-f]{6}$/i.test(o.color))||o.variant!=null&&![0,1,2,3].includes(o.variant))throw Error();
    ids.add(o.id);
    if(polylineKind(o.kind)||o.kind==='line'||o.kind==='walk'&&o.points){
      if(o.kind==='line'&&o.smooth!=null&&typeof o.smooth!=='boolean')throw Error();
      if(o.kind==='road'&&(!size(o.weight)||o.markings!=null&&typeof o.markings!=='boolean'))throw Error();
      if(!Array.isArray(o.points)||!o.points.every(point)||!validLine(o.points))throw Error();
    }else if(landscape(o)||['area','path','vine','parcel','concrete'].includes(o.kind)){
      if(!Array.isArray(o.points)||(o.kind==='vine'?o.points.length!==2:o.points.length<3)||!o.points.every(point))throw Error();
      if(landscape(o)&&!validContour(o.points))throw Error();
    }else if(o.points||!size(o.w)||!size(o.h))throw Error();
  }
  return data;
}
let activeId,project,storageError=false;
function loadProjects(){
  try{
    for(let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(!key?.startsWith(projectPrefix))continue;
      try{
        const entry=JSON.parse(localStorage.getItem(key));
        projects.set(key.slice(projectPrefix.length),{plan:validate(entry.plan),updated:entry.updated});
      }catch{toast('Один із проєктів не вдалося прочитати')}
    }
    activeId=localStorage.getItem(activeKey);
    if(!projects.size){
      const legacy=localStorage.getItem('le-dacha.v1');
      if(legacy)project=validate(JSON.parse(legacy));
    }
  }catch{storageError=true}
  if(!projects.has(activeId))activeId=projects.keys().next().value||newId();
  project=projects.get(activeId)?.plan||project||{version:1,name:'Моя ділянка',w:30,h:20,north:defaultNorth,objects:[]};
}
loadProjects();
let edit=false, tool='select', selected=null, hover=null, groupOpen=new Set();
let showGrid=true,showNames=true,showSize=true,showLevels=false,zoom=1,pan=[0,0],s=1,tx=0,ty=0;
let draft=[], cursor=null, drag=null, space=false, undo=[],redo=[];
let pointIndex=null;
const draftUndo=[],draftRedo=[];
let lineMode='straight';
const drawingPoints=()=>tool==='area'||tool==='walk'||tool==='line'||polylineKind(tool);
const byId=id=>project.objects.find(o=>o.id===id);
const plant=o=>['tree','borderPlants','shrub'].includes(o.kind);
const plantKinds=new Set(['tree','borderPlants','shrub','forest','orchard','vine','flower','beds','raised']);
const structures=new Set(['house','deck','gazebo','base','greenhouse','pool',...roundStructures,...outdoorKinds,'entry','stairs','compost','septic','parking','concrete']);
const categories=[
  ['structures','Споруди','House'],['vegetation','Рослини','Leaf'],['other','Інше','LandPlot']
];
const categoryOf=o=>plantKinds.has(o.kind)?'vegetation':structures.has(o.kind)?'structures':'other';
const categoryOpen=new Map();
const groupOf=o=>o.group||(plant(o)?'plants':null);
const searchCollapsed=new Set();
function matchesSearch(o,q){
  const species=garden.species[o.species]?.name||'';
  return [o.name,settings[o.kind][0],species].some(name=>name.toLowerCase().includes(q));
}
function members(id){
  const [name,kind]=siteGroups[id],q=$('query').value.toLowerCase().trim();
  const title=categories.find(([key])=>key===categoryOf({kind}))[1];
  const all=title.toLowerCase().includes(q)||name.toLowerCase().includes(q);
  return project.objects.filter(o=>groupOf(o)===id&&(all||matchesSearch(o,q)));
}
const multiLine=o=>o.kind==='line'&&o.points.length>2;
const smoothLine=o=>multiLine(o)&&o.smooth;
const segment=o=>o.kind==='line'&&o.points.length===2||o.kind==='vine';
const drawnWalk=o=>o.kind==='walk'&&Array.isArray(o.points);
const openLine=o=>o.kind==='line'||o.kind==='vine'||polylineKind(o.kind)||drawnWalk(o);
function validLine(points){
  return points.length>=2&&points.every((p,i)=>!i||distance(points[i-1],p)>.001);
}
function lineLength(points){
  return points.slice(1).reduce((sum,p,i)=>sum+distance(points[i],p),0);
}
const precise=n=>Number(n.toFixed(5));
const box=o=>{
  if(!o.points)return o;
  const xs=o.points.map(p=>p[0]),ys=o.points.map(p=>p[1]);
  const x=Math.min(...xs),y=Math.min(...ys);
  return {x,y,w:precise(Math.max(...xs)-x),h:precise(Math.max(...ys)-y)};
};
// Point lists stay in world coordinates so vertex editing, paths and exports
// continue to work. Their mean is invariant under rotation, unlike a box centre.
function pivot(o){
  if(!o.points)return [o.x+o.w/2,o.y+o.h/2];
  const sum=o.points.reduce(([x,y],[a,b])=>[x+a,y+b],[0,0]);
  return sum.map(n=>n/o.points.length);
}
function turnPoint([x,y],[a,b],degrees){
  const r=degrees*Math.PI/180,c=Math.cos(r),t=Math.sin(r);
  return [a+(x-a)*c-(y-b)*t,b+(x-a)*t+(y-b)*c];
}
function setRotation(o,angle){
  const next=Number((((angle%360)+360)%360).toFixed(4))%360;
  const delta=next-(o.rotation||0);
  if(!delta)return true;
  const center=pivot(o);
  const turn=p=>turnPoint(p,center,delta).map(v=>Number(v.toFixed(10)));
  if(o.points){
    const points=o.points.map(turn);
    if(!points.every(p=>p.every(n=>Math.abs(n)<=10000)))return false;
    o.points=points;
  }
  if(o.label)o.label=turn(o.label);
  if(next)o.rotation=next;else delete o.rotation;
  return true;
}
function rotatedArt(o,art){
  return o.rotation&&!o.points?`<g transform="rotate(${o.rotation} ${pivot(o).join(' ')})">${art}</g>`:art;
}
function planCorners(o){
  if(o.points)return o.points;
  return o.rotation?corners(o).map(p=>turnPoint(p,pivot(o),o.rotation)):corners(o);
}
const circleCenter=o=>[precise(o.x+o.w/2),precise(o.y+o.w/2)];
function circleBounds([cx,cy],diameter){
  return {x:precise(cx-diameter/2),y:precise(cy-diameter/2),w:diameter,h:diameter};
}
function fieldBounds(o){
  if(o.kind!=='circle')return box(o);
  const [x,y]=circleCenter(o);
  return {x,y,w:o.w,h:o.h};
}
function resizeHandles(o){
  if(o.kind!=='circle')return planCorners(o);
  const [x,y]=circleCenter(o),r=o.w/2;
  return [[x+r,y],[x,y+r],[x-r,y],[x,y-r]];
}
function area(o){
  if(o.kind==='circle')return Math.PI*(o.w/2)**2;
  return o.points?Math.abs(o.points.reduce((sum,[x,y],i,p)=>{
    const [a,b]=p[(i+1)%p.length];return sum+x*b-y*a;
  },0))/2:o.w*o.h;
}
function validContour(points){
  if(points.length===2)return distance(...points)>.001;
  if(area({points})<.001)return false;
  const side=([x,y],[a,b],[u,v])=>Math.round(1e8*((a-x)*(v-y)-(b-y)*(u-x)));
  const overlaps=(a,b,c,d)=>Math.max(Math.min(a,b),Math.min(c,d))<=Math.min(Math.max(a,b),Math.max(c,d));
  const n=points.length;
  for(let i=0;i<n;i++){
    const a=points[i],b=points[(i+1)%n];
    if(!distance(a,b))return false;
    for(let j=i+2;j<n;j++){
      if(i===0&&j===n-1)continue;
      const c=points[j],d=points[(j+1)%n];
      if(overlaps(a[0],b[0],c[0],d[0])&&overlaps(a[1],b[1],c[1],d[1])&&
        side(a,b,c)*side(a,b,d)<=0&&side(c,d,a)*side(c,d,b)<=0)return false;
    }
  }
  return true;
}
const amount=o=>o.kind==='text'||o.kind==='borderPlants'||o.kind==='walk'?'':o.kind==='vine'?o.count+' кущ.':openLine(o)?lineMeasure(o):
  roundObject(o)?diameterText(o.w):num(area(o))+' м²';
const corners=({x,y,w,h})=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const pointsPath=(points,closed=true)=>'M'+points.join('L')+(closed?'Z':'');
const shape=o=>o.kind==='line'?strokePath(o):o.points?pointsPath(o.points,!openLine(o)):pointsPath(corners(o));
const {rect,path,line,use}=garden;
const measure=document.createElement('canvas').getContext('2d');
function materialDefs(){
  $('materials').innerHTML=garden.definitions()+['house','parking','pool','deck','beds','borderPlants'].map(k=>`<g id="sym-${k}">${garden.symbol(k)}</g>`).join('')+
    Object.keys(houseRoof.types).map(type=>`<g id="sym-house-${type}">${garden.symbol('house',type)}</g>`).join('');
}
function roadArt(points,width,markings=true,color='#919ba1'){
  const d=pointsPath(points,false);
  const stroke=(color,size,attrs='')=>path(d,'none',`stroke="${color}" stroke-width="${size}" stroke-linejoin="round" ${attrs}`);
  const rim=Math.min(.12,width*.04);
  return stroke('#606b70',width)+stroke(color,width-2*rim)+
    (markings?stroke('#fffdf0',Math.min(.14,width*.03),'stroke-dasharray="1.8 1.2"'):'');
}
const plantPalette=[
  ['Хвойний','#286445'],['Трав’яний','#629c42'],['Салатовий','#a3bd46'],['Бірюзовий','#328f8a'],
  ['Золотистий','#e1ac32'],['Теракотовий','#d4733f'],['Бордовий','#ad4058'],['Лавандовий','#8e65bb']
];
const objectPalette=[
  ['Графітовий','#465360'],['Сірий','#96a0a5'],['Пісочний','#d4b383'],['Теракотовий','#c66b49'],
  ['Червоний','#d53e47'],['Зелений','#45845b'],['Блакитний','#418fc0'],['Фіолетовий','#8864b7']
];
// These objects store a base color even before the user picks a swatch.
const baseColors={parcel:'#41955e',area:'#69ae86',rect:'#77a3c8',circle:'#479eb1',line:'#33453c',text:'#253e33'};
function setObjectColor(o,color){
  if(!color){
    if(o.originalColor)o.color=o.originalColor;
    else if(!Object.hasOwn(baseColors,o.kind))delete o.color;
    delete o.originalColor;
    return;
  }
  if(Object.hasOwn(baseColors,o.kind)){
    const base=o.originalColor||o.color||baseColors[o.kind];
    if(color.toLowerCase()===base.toLowerCase()){
      o.color=base;delete o.originalColor;return;
    }
    o.originalColor=base;
  }
  o.color=color;
}
// Average brightness of each textured material, used to preserve shading.
const materialTone={house:.55,deck:.67,parking:.76,pool:.66,path:.79,pond:.65,dugout:.65,
  gazebo:.6,base:.59,entry:.77,stairs:.7,compost:.32,greenhouse:.68,septic:.74};
function tintArtwork(art,color,tone=.52){
  if(!color)return art;
  const id='tint-'+color.slice(1).toLowerCase()+(tone===.52?'':'-'+Math.round(tone*100));
  if(!document.getElementById(id)){
    const channels=color.slice(1).match(/../g).map(hex=>parseInt(hex,16)/255);
    const matrix=channels.map(c=>`0.19 0.64 0.07 0 ${(c-tone).toFixed(4)}`).join(' ')+' 0 0 0 1 0';
    $('materials').insertAdjacentHTML('beforeend',`<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${matrix}"/></filter>`);
  }
  return `<g filter="url(#${id})">${art}</g>`;
}
function treeShadow(o,data){
  const radians=northAngle(data)*Math.PI/180;
  const rx=o.w/2,ry=o.h/2,offset=.26*rx;
  const dx=precise(offset*Math.sin(radians)),dy=precise(-offset*Math.cos(radians));
  return `<ellipse class="treeShadow" cx="${o.x+rx}" cy="${o.y+ry}" rx="${rx}" ry="${ry}" transform="translate(${dx} ${dy})" fill="#354829" opacity=".18" pointer-events="none"/>`;
}
function artwork(o,data=project){
  let art=baseArtwork(o);
  if(plantKinds.has(o.kind)&&!['beds','flower','raised','orchard'].includes(o.kind))art=tintArtwork(art,o.color);
  else if(Object.hasOwn(materialTone,o.kind))art=tintArtwork(art,o.color,materialTone[o.kind]);
  else if(o.paved&&o.originalColor)art=tintArtwork(art,o.color,materialTone.path);
  return (o.kind==='tree'?treeShadow(o,data):'')+rotatedArt(o,art);
}
function baseArtwork(o){
  const {kind,x,y,w,h,color}=o;
  const [, , , ,width,height]=settings[kind];
  if(o.species)return use('species-'+o.species,x+w/2,y+h/2,w/2);
  if(Object.hasOwn(siteKinds,kind))return siteSymbol(o);
  if(kind==='house'){
    const roof=houseRoof.profile(o);
    const symbol=roof?'sym-house-'+roof.type:'sym-house';
    const transform=o.vertical?`translate(${x+w} ${y}) rotate(90) scale(${h/11} ${w/8})`:
      `translate(${x} ${y}) scale(${w/11} ${h/8})`;
    return `<use href="#${symbol}" transform="${transform}"/>`;
  }
  if(kind==='beds'&&color)return `<g transform="translate(${x} ${y}) scale(${w/width} ${h/height})">${garden.beds(art=>tintArtwork(art,color))}</g>`;
  if(roundStructure(o))return `<g transform="translate(${x+w/2} ${y+h/2}) scale(${w})">${garden[kind](color)}</g>`;
  if(Object.hasOwn(garden.outdoor,kind))return `<g transform="translate(${x} ${y}) scale(${w/width} ${h/height})">${garden.outdoor[kind](color)}</g>`;
  if(kind==='road')return roadArt(o.points,o.weight,o.markings,color);
  if(kind==='redline')return path(shape(o),'none',`stroke="${color||'#f20e16'}" stroke-width=".255" stroke-linejoin="round" stroke-linecap="round"`)+
    path(shape(o),'none','stroke="transparent" stroke-width="13" vector-effect="non-scaling-stroke"');
  if(kind==='line'){
    const d=strokePath(o);
    return path(d,'none',`stroke="${color||baseColors.line}" stroke-width=".065" stroke-linecap="round" stroke-linejoin="round"`)+path(d,'none','stroke="transparent" stroke-width="14" vector-effect="non-scaling-stroke"');
  }
  if(kind==='text')return `<text x="${x}" y="${y+h*.8}" fill="${color}" font-size="${h}" font-weight="600">${esc(o.name)}</text>`;
  if(kind==='circle'){
    const tint=color||baseColors.circle;
    return `<circle cx="${x+w/2}" cy="${y+w/2}" r="${w/2}" fill="${tint}" fill-opacity=".32" stroke="${tint}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  }
  if(kind==='path'||o.paved)return path(shape(o),'url(#pavers)','stroke="#a6a08e" stroke-width=".045"');
  if(kind==='area'||kind==='rect')return path(shape(o),color,`stroke="${color}" stroke-width=".06" fill-opacity=".55" stroke-linejoin="round"`);
  if(kind==='tree')return `<g transform="translate(${x+w/2} ${y+h/2}) scale(${w/2} ${h/2})">${use('tree'+(o.variant||0),0,0)}</g>`;
  return `<use href="#sym-${kind}" transform="translate(${x} ${y}) scale(${w/width} ${h/height})"/>`;
}
function visibleItems(data){
  // Keep road surfaces under the existing survey lines, text and other objects.
  return data.objects.filter(o=>!o.hidden).sort((a,b)=>(b.kind==='road')-(a.kind==='road'));
}
function drawItems(){
  $('items').innerHTML=visibleItems(project).map(o=>`<g data-id="${o.id}">${artwork(o)}</g>`).join('');
}
function drawEdge(){
  const {w,h}=project;
  $('edge').innerHTML=rect(0,0,w,h,'url(#innerGrid)',0,'class="editGrid" opacity=".5" pointer-events="none"')+
    (sitePlan()?'':rect(0,0,w,h,'none',0,'stroke="#53674b" stroke-width="1.7" vector-effect="non-scaling-stroke" pointer-events="none"'));
}
function anchor(o){
  if(drawnWalk(o)||multiLine(o)){
    const curve=strokeGeometry(o),p=curve.getPointAtLength(curve.getTotalLength()/2);
    return [p.x,p.y];
  }
  if(polylineKind(o.kind)){
    const [a,b]=labelEdge(o);
    return [(a[0]+b[0])/2,(a[1]+b[1])/2];
  }
  if(o.label)return o.label;
  const b=box(o),center=[b.x+b.w/2,b.y+b.h/2];
  if(!o.points||segment(o))return center;
  // The centre of a concave bounding box may be outside a path.
  const ys=[...new Set(o.points.map(p=>p[1]))].sort((a,b)=>a-b);
  let best=center,score=0;
  for(let j=1;j<ys.length;j++){
    const y=(ys[j-1]+ys[j])/2,xs=[];
    o.points.forEach(([x1,y1],i)=>{
      const [x2,y2]=o.points[(i+1)%o.points.length];
      if((y1>y)!==(y2>y))xs.push(x1+(x2-x1)*(y-y1)/(y2-y1));
    });
    xs.sort((a,b)=>a-b);
    for(let i=1;i<xs.length;i+=2){
      const size=(xs[i]-xs[i-1])*(ys[j]-ys[j-1]);
      if(size>score){score=size;best=[(xs[i]+xs[i-1])/2,y]}
    }
  }
  return best;
}
let collectingLabels=null, labelBoxes=[];
function labelEdge(o){
  let index=1;
  for(let i=2;i<o.points.length;i++){
    if(distance(o.points[i-1],o.points[i])>distance(o.points[index-1],o.points[index]))index=i;
  }
  if(Number.isInteger(o.labelEdge)&&o.labelEdge>=1&&o.labelEdge<o.points.length)index=o.labelEdge;
  return [o.points[index-1],o.points[index]];
}
function label(o){
  const [x,y]=anchor(o);
  const k=clamp(s/24,sitePlan() ? .73 : .65,1.15),fs=12.5;
  measure.font='600 '+fs+'px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
  const name=o.name.length>28?o.name.slice(0,27)+'…':o.name;
  const w=Math.ceil(measure.measureText(name).width)+18;
  if(o.kind==='redline'){
    const [a,b]=labelEdge(o);
    let angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    if(Math.abs(angle)>90)angle+=180;
    const scale=Math.min(Math.max(.72,s*.125),distance(a,b)*s/w);
    if(scale<.52)return '';
    if(collectingLabels)collectingLabels.push({x:tx+x*s,y:ty+y*s-11*scale,hw:w*scale/2,hh:10*scale});
    return `<text data-id="${o.id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale/s})" text-anchor="middle" y="-5" font-size="${fs}" font-weight="600" fill="${o.color||'#ed1018'}" stroke="#fff" stroke-width="2" paint-order="stroke">${esc(name)}</text>`;
  }
  if(collectingLabels)collectingLabels.push({x:tx+x*s,y:ty+y*s,hw:w*k/2,hh:12*k});
  return `<g data-id="${o.id}" transform="translate(${x} ${y}) scale(${k/s})">
    ${rect(-w/2,-10.5,w,24,'#34452e',6,'opacity=".14"')}
    ${rect(-w/2,-12,w,24,'#fff',6,'fill-opacity=".94" stroke="#324633" stroke-opacity=".13"')}
    <text text-anchor="middle" y="4.2" font-size="${fs}" font-weight="600" fill="#253329">${esc(name)}</text></g>`;
}
function drawLabels(){
  collectingLabels=[];
  $('labels').innerHTML=showNames?sitePlan()?siteLabels():project.objects.filter(o=>!o.hidden&&o.kind!=='text'&&o.showLabel!==false).map(label).join(''):'';
  labelBoxes=collectingLabels;collectingLabels=null;
}
function dimension(length,x,y,angle){
  const d=length*s, t=num(length)+' м',gap=t.length*4.3;
  return `<g transform="translate(${x} ${y}) scale(${1/s}) rotate(${angle})" stroke="#58665d" stroke-width="1">
    <path d="M0 -7V22M${d} -7V22M0 0H${d/2-gap}M${d/2+gap} 0H${d}" fill="none"/>
    <path d="M-4 4L4 -4M${d-4} 4l8 -8" stroke-width="1.5"/>
    <text x="${d/2}" y="4.5" text-anchor="middle" font-size="14" font-weight="550" stroke="none" fill="#39473e">${t}</text></g>`;
}
// An anchor ties an exact, unsnapped plan point to a pixel in the visible stage.
const planPoint=([x,y])=>[(x-tx)/s,(y-ty)/s];
const midpoint=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
const stageCenter=()=>[stage.clientWidth/2,stage.clientHeight/2];
let lastCenter=null;
function layout(anchor){
  const {w,h}=project,W=stage.clientWidth,H=stage.clientHeight;
  if(anchor===undefined&&lastCenter&&(lastCenter[0]!==W/2||lastCenter[1]!==H/2)&&
     (zoom!==1||pan[0]||pan[1])){
    anchor={point:planPoint(lastCenter),pixel:stageCenter()};
  }
  lastCenter=[W/2,H/2];
  const small=W<=620, side=small?56:Math.min(205,Math.max(180,W*.18)),vertical=small?208:Math.min(200,Math.max(168,H*.21));
  s=Math.max(.05,Math.min((W-(sitePlan()?50:side))/w,(H-(sitePlan()?(small?166:102):vertical))/h)*zoom);
  const left=(W-w*s)/2+(small?10:16),top=(H-h*s)/2+(sitePlan()?-20:small?6:0);
  if(anchor){
    const {point,pixel}=anchor;
    pan=[pixel[0]-point[0]*s-left,pixel[1]-point[1]*s-top];
  }
  tx=left+pan[0];ty=top+pan[1];
  $('world').setAttribute('transform',`translate(${tx} ${ty}) scale(${s})`);
  const grid=(id,step,x,y,minor,major)=>{
    let d='';
    for(let i=1;i<10;i++){const p=i*step/10;d+=`M${p} 0V${step}M0 ${p}H${step}`}
    return `<pattern id="${id}" x="${x}" y="${y}" width="${step}" height="${step}" patternUnits="userSpaceOnUse">
      ${showGrid&&s>=10?path(d,'none',`stroke="${minor}" stroke-width="${.58*step/s}"`):''}
      ${showGrid?path(`M0 0H${step}M0 0V${step}`,'none',`stroke="${major}" stroke-width="${1.75*step/s}"`):''}</pattern>`;
  };
  $('gridDefs').innerHTML=grid('grid',s,tx,ty,'#e3e9e5','#c8d3cb')+grid('innerGrid',1,0,0,edit?'#8fa98f':'#b3cba3',edit?'#57795e':'#8fa887');
  const offset=(small?19:31)/s;
  siteNav();
  $('dimensions').innerHTML=sitePlan()?surveyMarks():showSize?dimension(w,0,-offset,0)+dimension(h,-offset,h,-90):'';
  $('percent').textContent=Math.round(zoom*100)+'%';
  const step=[.1,.2,.5,1,2,3,5,10,20,50,100].filter(n=>n*s<(small?91:135)).pop()||.1;
  $('scale').style.width=step*s+'px';
  $('scale').firstElementChild.textContent=num(step)+' м';
  drawLabels();drawOverlay();
}
function badge(kind,color){
  const [,name,bg,col]=settings[kind];
  return `<span class="badge" style="background:${color?color+'20':bg};color:${color||col}">${icon(name)}</span>`;
}
function speciesIcon(key,color){
  return `<svg class="speciesIcon" viewBox="-1.2 -1.2 2.4 2.4" aria-hidden="true">${tintArtwork(use('species-'+key,0,0),color)}</svg>`;
}
function itemBadge(o){
  const marker=o.species?`<span class="badge">${speciesIcon(o.species,o.color)}</span>`:badge(o.kind,o.color);
  return o.photoUrl?`<span class="withPhoto">${marker}<span title="Є фото" aria-label="Є фото">${icon('Image')}</span></span>`:marker;
}
function row(o,expanded=false){
  return `<div class="row ${o.hidden?'off':''}" data-row="${o.id}"><button class="rowMain" ${o.qty?'aria-expanded="'+expanded+'"':''}>${itemBadge(o)}<span class="rowName"><span class="cut">${esc(o.name)}</span>${edit&&!o.qty&&!roundObject(o)&&(!openLine(o)||drawnWalk(o))?'<small class="cut">'+sizeDescription(o)+'</small>':''}</span><span class="amount">${o.qty!=null?o.qty+' шт.':amount(o)}</span>${o.qty?icon('ChevronDown'):''}</button>
   <button class="see" title="${o.hidden?'Показати':'Приховати'}" aria-label="${o.hidden?'Показати':'Приховати'} ${esc(o.name)}">${icon(o.hidden?'EyeOff':'Eye')}</button></div>`;
}
function list(){
  const q=$('query').value.toLowerCase().trim(),objects=project.objects;
  const order=['house','deck',...outdoorKinds,...roundStructures,'pond','dugout','forest','road','redline','gazebo','base','greenhouse','compost','orchard','septic','concrete','pool','parking','path','beds','stairs','entry','parcel',...Object.keys(settings)];
  const rows=objects.filter(o=>!groupOf(o)).sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
  for(const [id,[name,kind]] of Object.entries(siteGroups)){
    const items=members(id);
    if(items.length)rows.push({id,name,kind,items,qty:items.length,hidden:items.every(o=>o.hidden)});
  }
  let total=0;
  const html=categories.map(([key,title,symbol])=>{
    const matchesCategory=title.toLowerCase().includes(q);
    let count=0;
    const content=rows.filter(o=>categoryOf(o)===key).map(o=>{
      if(!o.qty){
        if(!matchesCategory&&!matchesSearch(o,q))return '';
        count++;return row(o);
      }
      count+=o.qty;
      const expanded=q?!searchCollapsed.has(o.id):groupOpen.has(o.id);
      return row(o,expanded)+(expanded?'<div class="nested">'+o.items.map(c=>row(c)).join('')+'</div>':'');
    }).join('');
    if(!count)return '';
    total+=count;
    const open=q?!searchCollapsed.has(key):(categoryOpen.get(key)??(objects.length<20||key==='vegetation'));
    return `<section class="category">
      <button class="categoryHead" data-category="${key}" aria-expanded="${open}" aria-controls="section-${key}">
        ${icon(symbol)}${title}<span>${count}</span>${icon('ChevronDown')}
      </button>
      <div id="section-${key}" ${open?'':'hidden'}>${content}</div>
    </section>`;
  }).join('');
  $('count').textContent=total;
  $('rows').innerHTML=html||`<p class="empty">${q?'Нічого не знайдено':'Додайте об’єкти в режимі редагування'}</p>`;
  $('summary').innerHTML=icon('LandPlot')+(sitePlan()?`<span>Сума площ контурів<b>≈ ${num(parcelArea(project))} м²</b></span>`:`<span>Площа ділянки<b>${num(project.w*project.h)} м² · ${num(project.w)} × ${num(project.h)} м</b></span>`)+icon('Settings2');
  $('projectName').textContent=project.name;
  document.title=project.name+' — Le Dacha';
}
const narrow=window.matchMedia('(max-width:960px)');
const mobile=()=>narrow.matches;
const touchScreen=navigator.maxTouchPoints>0||matchMedia('(any-pointer: coarse)').matches;
const editingShape=o=>edit&&['walk','path','circle','line'].includes(o?.kind);
const isDrawing=()=>!['select','hand'].includes(tool);
function toast(message){
  clearTimeout(toast.timeout);
  $('toast').textContent=message;$('toast').hidden=false;
  toast.timeout=setTimeout(()=>$('toast').hidden=true,3000);
}
function save(changed=true){
  const old=projects.get(activeId);
  const entry={plan:project,updated:changed||!old?Date.now():old.updated};
  projects.set(activeId,entry);
  try{
    if(changed||!old||storageError)localStorage.setItem(projectPrefix+activeId,JSON.stringify(entry));
    localStorage.setItem(activeKey,activeId);
    storageError=false;
  }catch{storageError=true}
  $('status').classList.toggle('error',storageError);
  $('status').innerHTML=storageError?icon('CloudOff')+'<span>Не збережено</span>':icon('CloudCheck')+'<span>Збережено</span>';
  $('status').title=storageError?'Сховище недоступне. Експортуйте проєкт у JSON.':'Зберегти в цьому браузері (Ctrl або ⌘ + S)';
  if(storageError)toast($('status').title);
}
function manualSave(){
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  save();
  if(!storageError)toast('Проєкт «'+project.name+'» збережено');
}
$('status').onclick=manualSave;
function record(before){
  if(JSON.stringify(before)===JSON.stringify(project))return;
  undo.push(before);
  if(undo.length>80)undo.shift();
  redo=[];save();historyButtons();
}
function change(fn){
  if(sceneSession)showPlan();
  const before=copy(project);
  fn();record(before);render();
}
function historyButtons(){
  $('undo').disabled=!(drawingPoints()?draftUndo:undo).length;
  $('redo').disabled=!(drawingPoints()?draftRedo:redo).length;
}
function updateDraft(points){
  draft=points;pointIndex=null;cursor=null;
  instruction();historyButtons();drawOverlay();
}
function changeDraft(points){
  draftUndo.push(draft);
  if(draftUndo.length>80)draftUndo.shift();
  draftRedo.length=0;
  updateDraft(points);
}
function travel(back){
  if(drawingPoints()){
    const from=back?draftUndo:draftRedo;
    if(!from.length||drag)return;
    (back?draftRedo:draftUndo).push(draft);
    place.last=null;
    return updateDraft(from.pop());
  }
  const from=back?undo:redo;
  if(!from.length||drag)return;
  (back?redo:undo).push(project);
  const prev=project;project=from.pop();
  if(prev.w!==project.w||prev.h!==project.h)fit();
  if(!byId(selected))selected=null;
  setTool('select');save();render();
}
function fit(){zoom=1;pan=[0,0];layout(null)}
function zoomAt(value,point,pixel){
  zoom=clamp(value,.25,Math.max(12,project.w/2,project.h/2));
  clearHover();layout({point,pixel});
}
function setZoom(factor,pivot=stageCenter()){
  zoomAt(zoom*factor,planPoint(pivot),pivot);
}
function hidePanel(hidden){
  document.body.classList.toggle('collapsed',hidden);layout();
}
function select(id,open=true){
  selected=id;pointIndex=null;clearHover();details();
  // Keep the drawing visible when the properties panel would cover it.
  const shape=editingShape(byId(id));
  if(mobile()&&(!id||shape))hidePanel(true);
  else if(id&&open&&!(shape&&touchScreen))hidePanel(false);
  drawOverlay();
}
function render(){
  pointIndex=null;
  if(!byId(selected))selected=null;
  clearHover();drawItems();drawEdge();list();details();layout();historyButtons();
}
// A projection is a transient view. Never put the camera or the renderer in
// the project, the SVG, or its history. Keep the 2D layout intact underneath.
const sceneHost=$('scene3d'), sceneNotice=$('sceneNotice');
// Omit data-src for a 2D-only build. Stored plans use the same format.
const viewerSrc=sceneHost.dataset.src?.trim();
const sidebar=document.querySelector('aside');
// Only this tab's live session remembers 3D views, separate from plan JSON.
const cameraViews=new Map();
let viewerScript=null, sceneSession=null;
function loadViewer(){
  if(window.LeDacha3D?.mount)return Promise.resolve(window.LeDacha3D);
  if(!viewerScript){
    viewerScript=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL(viewerSrc,document.baseURI).href;
      script.onload=()=>{
        if(window.LeDacha3D?.mount)resolve(window.LeDacha3D);
        else script.onerror();
      };
      script.onerror=()=>{
        script.remove();
        viewerScript=null;
        reject(new Error('Не вдалося завантажити 3D-переглядач.'));
      };
      document.head.append(script);
    });
  }
  return viewerScript;
}
function showPlan(){
  const previous=sceneSession;
  sceneSession=null;
  if(previous?.dispose){
    const view=previous.dispose();
    if(view)cameraViews.set(previous.projectId,view);
  }
  sceneNotice.hidden=true;
  sceneHost.parentElement.classList.remove('in3d');
  sceneHost.hidden=true;
  stage.inert=sidebar.inert=false;
  $('showPlan').setAttribute('aria-pressed','true');
  $('show3d').setAttribute('aria-pressed','false');
  $('show3d').removeAttribute('aria-busy');
  if(previous?.projectId===activeId&&Object.hasOwn(previous,'choice')){
    select(previous.choice,false);
  }
}
function sceneMessage(message,retry=false){
  sceneNotice.querySelector('span').textContent=message;
  $('retry3d').hidden=!retry;
  sceneNotice.hidden=false;
}
async function show3d(){
  if(!viewerSrc||edit||sceneSession||drag||pointers.size)return;
  const session={projectId:activeId};
  sceneSession=session;
  clearHover();
  releaseSpace();
  menu.hidden=true;
  $('show3d').setAttribute('aria-busy','true');
  sceneMessage('Завантаження 3D…');
  function fail(message){
    if(sceneSession!==session)return;
    showPlan();
    sceneMessage(message,true);
  }
  try{
    const viewer=await loadViewer();
    // A different project, a cancelled request or an edit may have superseded us.
    if(sceneSession!==session)return;
    sceneHost.hidden=false;
    session.dispose=viewer.mount(sceneHost,project,fail,cameraViews.get(session.projectId),{
      selected,photoLink,
      type:o=>garden.species[o.species]?.name||settings[o.kind][0],
      onSelect:id=>{session.choice=id},
      onEdit:id=>{
        if(sceneSession!==session||!byId(id))return;
        setMode(true);
      }
    });
    stage.inert=sidebar.inert=true;
    sceneHost.parentElement.classList.add('in3d');
    sceneNotice.hidden=true;
    $('show3d').removeAttribute('aria-busy');
    $('showPlan').setAttribute('aria-pressed','false');
    $('show3d').setAttribute('aria-pressed','true');
  }catch(error){
    fail(error.message||'Не вдалося відкрити 3D.');
  }
}
$('showPlan').onclick=$('dismiss3d').onclick=showPlan;
$('show3d').onclick=$('retry3d').onclick=show3d;
function setMode(next){
  const chosen=sceneSession?.choice;
  showPlan();
  edit=next;
  $('projection').hidden=edit||!viewerSrc;
  $('view').setAttribute('aria-pressed',!edit);
  $('edit').setAttribute('aria-pressed',edit);
  $('history').hidden=!edit;
  setTool('select');details();list();
  if(edit&&chosen&&selected===chosen)select(chosen);
  else if(mobile()&&editingShape(byId(selected)))hidePanel(true);
  else layout();
}
function setTool(name,mode='straight'){
  lineMode=mode;
  tool=name;draft=[];cursor=null;walkExtension=null;place.last=null;clearHover();menu.hidden=true;
  pointIndex=null;draftUndo.length=draftRedo.length=0;historyButtons();
  if(isDrawing()){
    selected=null;details();
    if(mobile())hidePanel(true);
  }
  plan.classList.toggle('edit',edit);
  plan.classList.toggle('drawing',isDrawing());
  plan.classList.toggle('panning',tool==='hand'||space);
  const buttons=[
    ['select','MousePointer2','Вибір (V)'],['hand','Hand','Переміщення плану (H)'],['ruler','Ruler','Виміряти відстань (M)'],
    ...(edit?[null,['line','MoveRight','Лінія (L)'],['walk','Route','Намалювати доріжку (W)'],['rect','RectangleHorizontal','Прямокутник (R)'],['circle','Circle','Коло (C)'],['area','Pentagon','Область (A)'],['text','Type','Текст (T)'],['insert','Plus','Додати об’єкт']]:[]),
    null,['grid','Grid3x3','Сітка й відображення']
  ];
  $('tools').innerHTML=buttons.map(b=>b?`<button data-tool="${b[0]}" class="${tool===b[0]||b[0]==='insert'&&(tool.startsWith('put:')||polylineKind(tool))?'active':''}" aria-label="${b[2]}" title="${b[2]}">${icon(b[1])}</button>`:'<div class="divider"></div>').join('');
  instruction();drawOverlay();
}
function instruction(){
  if(tool==='circle'&&draft.length){
    $('instruction').innerHTML=`<form id="circleSize">
      <label for="diameter">Діаметр, м</label>
      <input id="diameter" inputmode="decimal" placeholder="2,5" autocomplete="off" required>
      <button class="primary" title="Додати коло" aria-label="Додати коло">${icon('Check')}</button>
      <button type="button" id="cancelTool" title="Вийти (Esc)">${icon('X')}</button>
    </form>`;
    const input=$('diameter');
    input.oninput=()=>{input.setCustomValidity('');drawOverlay()};
    $('circleSize').onsubmit=e=>{e.preventDefault();finishCircle()};
    if(!touchScreen)input.focus({preventScroll:true});
    return;
  }
  if(tool==='line'){
    const modes={straight:'Пряма',broken:'Ламана',smooth:'Плавна'};
    const hint=lineMode==='straight'?'Вкажіть початок і кінець лінії':lineMode==='smooth'?'Ведіть від руки або ставте точки':'Позначте точки повороту';
    $('instruction').hidden=false;
    $('instruction').innerHTML=`<div class="lineOptions"><div role="group" aria-label="Тип лінії">${Object.entries(modes).map(([mode,label])=>
      `<button data-mode="${mode}" aria-pressed="${mode===lineMode}" ${mode==='straight'&&draft.length>1?'disabled':''}>${label}</button>`).join('')}</div>
      <span>${draft.length>=2?'Продовжуйте або завершіть галочкою чи Enter':hint}</span></div>
      ${draft.length>=2?'<button id="finish" class="primary" title="Завершити лінію">'+icon('Check')+'</button>':''}
      <button id="cancelTool" title="Вийти (Esc)">${icon('X')}</button>`;
    return;
  }
  const msg={
    circle:'Потягніть від центра до краю або натисніть на центр і введіть діаметр',
    walk:walkExtension?'Продовжіть від позначеного кінця. Потягніть або ставте точки.':'Ведіть мишею чи пальцем або ставте точки й натисніть Enter',
    road:'Позначте точки осі дороги. Завершіть подвійним натисканням або Enter',
    redline:'Позначте точки червоної лінії. Завершіть подвійним натисканням або Enter',
    ruler:'Виберіть дві точки для вимірювання',rect:'Позначте два протилежні кути',
    area:'Додавайте вершини. Щоб замкнути контур, натисніть першу точку або Enter',
    text:'Виберіть місце для тексту'
  }[tool]||(tool.startsWith('put:')?'Вкажіть центр об’єкта на плані':'');
  const hint=drawingPoints()&&draft.length>2?'Натисніть проміжну точку, щоб видалити її. Enter — завершити.':msg;
  $('instruction').hidden=!hint;
  $('instruction').innerHTML=hint+((tool==='area'&&draft.length>=3||(tool==='walk'||polylineKind(tool))&&draft.length>=2)?'<button id="finish" title="Завершити">'+icon('Check')+'</button>':'')+'<button id="cancelTool" title="Вийти (Esc)">'+icon('X')+'</button>';
}
function circleDiameter(edge){
  const text=$('diameter')?.value.trim();
  if(text){
    const d=Number(text.replace(',','.'));
    return /^(?:\d+([.,]\d{0,4})?|[.,]\d{1,4})$/.test(text)&&d>=.1&&d<=1000?d:null;
  }
  return edge?clamp(snap(2*distance(draft[0],edge)),0,1000):null;
}
function finishCircle(edge){
  const diameter=circleDiameter(edge);
  if(!diameter){
    const input=$('diameter');
    if(input){
      input.setCustomValidity('Введіть діаметр від 0,1 до 1000 м, до 4 знаків після коми.');
      input.reportValidity();
    }else instruction();
    return;
  }
  add(make('circle',{...circleBounds(draft[0],diameter),color:baseColors.circle,showLabel:false}));
}
function handle([x,y],index,first=false){
  const active=index===pointIndex;
  const touch=touchScreen&&index>=0;
  const radius=touch?(active?10:first?9:7.5):(active?7:first?6:4.6);
  return `<circle cx="${x}" cy="${y}" r="${radius/s}" fill="${active?'#196f4e':'white'}" stroke="${active?'white':'#196f4e'}" stroke-width="${(touch?3:2)/s}" data-index="${index}"/>`;
}
function canRemovePoint(o){
  if(!edit||pointIndex==null)return false;
  if(drawingPoints())return pointIndex>0&&pointIndex<draft.length-1;
  if(tool!=='select'||!o?.points?.[pointIndex]||o.hidden)return false;
  return openLine(o)?pointIndex>0&&pointIndex<o.points.length-1:o.points.length>3;
}
function positionPointButton(o){
  const button=$('removePoint');
  button.hidden=!canRemovePoint(o);
  if(button.hidden)return;
  const [x,y]=(drawingPoints()?draft:o.points)[pointIndex];
  const left=x*s+tx,top=y*s+ty;
  if(left<0||top<0||left>stage.clientWidth||top>stage.clientHeight){button.hidden=true;return}
  const w=button.offsetWidth;
  button.style.left=clamp(left-w/2,6,stage.clientWidth-w-6)+'px';
  button.style.top=(top<60?top+16:top-52)+'px';
}
function removePoint(){
  const o=byId(selected);
  if(!canRemovePoint(o))return toast(o&&openLine(o)?'Кінцеві точки можна переміщати.':'У контурі має залишитися щонайменше три вершини.');
  const points=(drawingPoints()?draft:o.points).filter((_,i)=>i!==pointIndex);
  if(drawingPoints()){
    place.last=null;
    return changeDraft(points);
  }
  if(!(openLine(o)?validLine(points):validContour(points)))return toast('Після видалення точки збігаються або контур перетинає сам себе.');
  change(()=>{o.points=points;delete o.label});
}
$('removePoint').onclick=removePoint;
function rotationHandle(o){
  const [x,y]=pivot(o),angle=o.rotation||0,r=angle*Math.PI/180;
  let height=o.h/2;
  if(o.points){
    height=0;
    for(const [u,v] of o.points)height=Math.max(height,(u-x)*Math.sin(r)-(v-y)*Math.cos(r));
  }
  const top=-height*s,offset=top-(touchScreen?64:55),size=touchScreen?16:13;
  const label=drag?.rotating&&drag.moved?
    `<g pointer-events="none" transform="translate(0 -33)">${rect(-32,-11,64,22,'#165e46',6)}<text fill="white" font-size="12" text-anchor="middle" y="4">${num(angle)}°</text></g>`:'';
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${1/s})">
    <path d="M0 ${top} V${offset}" stroke="#136947" stroke-width="1.5" stroke-dasharray="4 3" pointer-events="none"/>
    <g data-rotate transform="translate(0 ${offset}) rotate(${-angle})">
      <title>Повернути об’єкт · Shift для кроку 15°</title>
      <circle r="${touchScreen?23:16}" fill="transparent"/>
      <circle r="${size}" fill="#146948" stroke="white" stroke-width="2"/>
      <path d="M6 -1a6 6 0 1 0-1 4M6 -6v5H1" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      ${label}
    </g></g>`;
}
function highlight(o,active){
  return rotatedArt(o,highlightArt(o,active));
}
function highlightArt(o,active){
  const stroke=`stroke="${active?'#116a47':'#21815c'}" stroke-width="${2.3/s}" stroke-linejoin="round" fill-opacity=".16" pointer-events="none"`;
  if(roundObject(o))return `<ellipse cx="${o.x+o.w/2}" cy="${o.y+o.h/2}" rx="${o.w/2}" ry="${o.h/2}" fill="#40b86c" ${stroke}/>`;
  if(o.kind==='walk'){
    const d=strokePath(o);
    return `<g opacity=".38" pointer-events="none">${walkSurface(o,d,'#30b979',o.weight)}</g>`+path(d,'none',stroke);
  }
  if(o.kind==='road')return path(shape(o),'none',`stroke="#30b979" stroke-opacity=".38" stroke-width="${o.weight}" stroke-linejoin="round" pointer-events="none"`)+path(shape(o),'none',stroke);
  if(o.kind==='borderPlants'&&!active)return `<use href="#sym-borderPlants" transform="translate(${o.x} ${o.y}) scale(${o.w/30} ${o.h/20})" opacity=".5" style="filter:brightness(1.4)" pointer-events="none"/>`;
  return path(shape(o),openLine(o)?'none':'#45b980',stroke);
}
function drawOverlay(){
  let html='',handles='',construction=null;
  const o=byId(selected);
  positionPointButton(o);
  const hovered=Object.hasOwn(siteGroups,hover)?members(hover):[byId(hover)];
  hovered.forEach(h=>{if(h&&!h.hidden&&h!==o)html+=highlight(h,false)});
  if(o&&!o.hidden){
    html+=highlight(o,true);
    if(edit&&tool==='select'){
      handles=resizeHandles(o).map((p,i)=>handle(p,i,drawnWalk(o)&&i===0)).join('')+rotationHandle(o);
    }
  }
  if(tool==='walk'||tool==='line'){
    $('overlay').innerHTML=strokeOverlay();
    return;
  }
  if(tool==='circle'&&draft.length){
    const center=draft[0],diameter=circleDiameter(cursor);
    if(diameter){
      construction={kind:'circle',...circleBounds(center,diameter)};
      html+=baseArtwork(construction);
    }
    handles=handle(center,-1,true);
  }else if(isDrawing()&&(cursor||draft.length)){
    const p=cursor||draft.at(-1);
    if(draft.length&&(cursor||draft.length>=2)){
      let points=!cursor||tool==='ruler'&&draft.length===2?draft:[...draft,p];
      const a=points[0],b=points.at(-1);
      if(tool==='rect')points=[a,[b[0],a[1]],b,[a[0],b[1]]];
      const closed=tool==='rect'||tool==='area'&&points.length>=3;
      if(tool==='road')html+=`<g opacity=".75" pointer-events="none">${roadArt(points,defaultRoadWidth)}</g>`;
      html+=path(pointsPath(points,closed),closed?'#32985b':'none',`fill-opacity=".18" stroke="${tool==='redline'?'#f20e16':'#136644'}" stroke-width="${2/s}" stroke-dasharray="${5/s} ${3/s}"`);
      if(edit&&showMeasurements&&tool!=='ruler'){
        if(tool==='rect')construction={kind:'rect',...box({points:[a,b]})};
        else{
          const vertices=points.filter((p,i)=>!i||distance(p,points[i-1])>.00001);
          if(vertices.length>1)construction={kind:tool,points:vertices,weight:tool==='road'?defaultRoadWidth:undefined};
        }
      }
      const hint=tool==='rect'?num(Math.abs(b[0]-a[0]))+' × '+num(Math.abs(b[1]-a[1]))+' м':num(distance(points.at(-2),b))+' м';
      const w=hint.length*7+18;
      if(!construction)html+=`<g transform="translate(${b}) scale(${1/s})" pointer-events="none">${rect(-w/2,-39,w,24,'#205b43',6)}<text fill="white" font-size="13" text-anchor="middle" y="-23">${hint}</text></g>`;
    }
    handles=draft.map((v,i)=>handle(v,i,i===0)).join('');
    if(cursor&&(draft.length<2||tool==='area'||polylineKind(tool)))html+=handle(p,-1);
  }
  $('overlay').innerHTML=html+dimensionOverlay(o,construction)+handles;
}
function clearHover(){
  hover=null;
  $('tip').hidden=true;
  document.querySelector('#rows .lit')?.classList.remove('lit');
}
function preview(id,e){
  const o=byId(id);
  if(!o||o.hidden||isDrawing()||tool==='hand'||space||drag){
    if(hover){clearHover();drawOverlay()}
    return;
  }
  if(hover!==id){
    clearHover();hover=id;drawOverlay();
    const target=document.querySelector('[data-row="'+id+'"]')||document.querySelector('[data-row="'+groupOf(o)+'"]');
    (target?.closest('[hidden]')?target.closest('.category')?.querySelector('.categoryHead'):target)?.classList.add('lit');
    $('tip').innerHTML='<strong>'+esc(o.name)+'</strong>'+(amount(o)?' · '+amount(o):'')+(edit&&o.kind!=='line'&&!roundObject(o)?'<p>'+sizeDescription(o)+'</p>':'')+(o.note?'<p>'+esc(o.note.slice(0,150))+'</p>':'');
  }
  const tip=$('tip');
  tip.hidden=false;
  const [x,y]=screenPos(e);
  tip.style.left=clamp(x+16,5,stage.clientWidth-tip.offsetWidth-6)+'px';
  tip.style.top=(y+tip.offsetHeight+24>stage.clientHeight?y-tip.offsetHeight-14:y+18)+'px';
}
const field=(caption,key,value,type='text',attrs='')=>`<label class="field">${caption}<input name="${key}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
const numberField=(caption,key,value,min=.1)=>field(caption,key,Number(value.toFixed(4)),'number',`min="${min}" max="1000" step="0.0001" required`);
const metric=(label,value)=>`<div class="metric"><span>${label}</span><b>${value}</b></div>`;
function plantGuide(v){
  if(!v?.latin)return '';
  return `<div class="plantGuide"><i>${esc(v.latin)}</i>
    <strong>${v.light} · ${v.soil.toLowerCase()}</strong>
    <span>Орієнтовно ${diameterText(v.diameter)} · висота ${metres(v.height)}</span>
    ${v.tip}</div>`;
}
function speciesPicker(o){
  const current=garden.species[o.species];
  const choices=Object.entries(garden.species).filter(([key,v])=>v.kind===o.kind&&(!v.base||v.base===key));
  const sizes=current?.base?Object.entries(garden.species).filter(([,v])=>v.base===current.base):[];
  return `<label class="field">Вид рослини<select name="species">
    <option value="">${settings[o.kind][0]} без уточнення</option>
    ${choices.map(([key,v])=>`<option value="${key}" ${key===(current?.base||o.species)?'selected':''}>${v.name}</option>`).join('')}
  </select></label>`+(sizes.length?`<label class="field">Розмір дерева<select name="treeSize">
    ${sizes.map(([key,v])=>`<option value="${key}" ${key===o.species?'selected':''}>${v.stage} · ${diameterText(v.diameter)} · висота ${metres(v.height)}</option>`).join('')}
  </select></label><p class="sizeHint">Вибір розміру оновить діаметр і висоту зі збереженням центру.</p>`:'');
}
function colorPicker(o){
  const current=o.color?.toLowerCase();
  const palette=plantKinds.has(o.kind)?plantPalette:objectPalette;
  const title=plantKinds.has(o.kind)?'Колір рослини':'Колір об’єкта';
  const canReset=Object.hasOwn(baseColors,o.kind)?!!o.originalColor:!!current;
  const buttons=palette.map(([name,color])=>
    `<button class="swatch" data-tint="${color}" style="--tint:${color}" title="${name}" aria-label="${name}" aria-pressed="${current===color}">${icon('Check')}</button>`).join('');
  return `<div class="objectColors" role="group" aria-label="${title}">
    <div class="paletteHead">${title}<button data-tint="" ${canReset?'':'disabled'}>Скинути</button></div>
    <div class="swatches">${buttons}</div>
    <label class="customTint"><input name="color" type="color" value="${current||settings[o.kind][3]}">Власний колір</label>
  </div>`;
}
function photoControls(){
  return `<div id="photoActions" hidden>
    <a id="openPhoto" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">
      ${icon('Image')}<span>Відкрити фото<small class="cut" dir="ltr"></small></span>${icon('ExternalLink')}
    </a>
    ${edit?'<button data-action="remove-photo" title="Прибрати посилання" aria-label="Прибрати посилання">'+icon('X')+'</button>':''}
  </div>`;
}
function syncPhoto(value){
  const url=photoLink(value),link=$('openPhoto'),input=$('photoUrl');
  $('photoActions').hidden=!url;
  if(url){
    link.href=url.href;
    link.querySelector('small').textContent=url.host;
  }else link.removeAttribute('href');
  if(input){
    const invalid=!!value.trim()&&!url;
    input.setAttribute('aria-invalid',String(invalid));
    $('photoError').hidden=!invalid;
  }
}
function savePhoto(o,value){
  value=value.trim();
  if(value&&!photoLink(value)){
    toast('Посилання не збережено. Введіть адресу з https:// або http://');
    value=o.photoUrl||'';
  }
  $('photoUrl').value=value;
  syncPhoto(value);
  if(value===(o.photoUrl||''))return;
  const before=copy(project);
  if(value)o.photoUrl=value;
  else delete o.photoUrl;
  record(before);list();
  $('details').querySelector('.titleRow').firstElementChild.outerHTML=itemBadge(o);
}
function roofControls(o){
  const type=o.roofType??'gable';
  return `<div class="roofControls">
    <label class="field">Форма даху<select name="roofType">
      ${Object.entries(houseRoof.types).map(([key,title])=>
        `<option value="${key}" ${type===key?'selected':''}>${title}</option>`).join('')}
    </select></label>
    ${type==='flat'?'':field(type==='shed'?'Перепад висот, м':'Підйом гребеня, м','roofRiseM',o.roofRiseM??'','number',
      'min="0" step="any" inputmode="decimal" aria-describedby="roofInfo roofError"')}
    <p id="roofError" role="alert" hidden></p>
    <div id="roofInfo" aria-live="polite"></div>
    <button data-action="reset-roof" ${houseRoof.profile(o)?'':'hidden'}>Відновити типовий дах</button>
  </div>`;
}
function syncRoof(o){
  if(o.kind!=='house'||!$('roofInfo'))return;
  const roof=houseRoof.profile(o);
  $('details').querySelector('[name=heightM]').placeholder='Умовна · '+num(houseRoof.defaultHeight);
  const input=$('details').querySelector('[name=roofRiseM]');
  if(input)input.placeholder=roof?'Авто · '+num(roof.rise):'За моделлю';
  $('heightHint').textContent=roof?'Загальна висота будинку разом із дахом.':'Від землі до найвищої точки, включно з димарем.';
  if(!roof){
    $('roofInfo').textContent='Введіть підйом від карниза до гребеня або залиште поле порожнім для типової моделі.';
    return;
  }
  const {type,height,rise,eaves}=roof;
  const y=6+rise/height*36;
  const line=type==='hip'?'L18 6H38':type==='shed'?'L53 6':type==='flat'?'':'L28 6';
  const end=type==='shed'?6:y;
  $('roofInfo').innerHTML=`<svg viewBox="0 0 56 46" aria-hidden="true">
    <path d="M7 ${y}H49V42H7Z" fill="#fafffc" stroke="#96b9aa"/>
    <path d="M3 ${y}${line}L53 ${end}V${y}Z" fill="#c7e6d8" stroke="currentColor" stroke-linejoin="round" stroke-width="2"/>
    <path d="M3 ${y}H53" stroke="currentColor" stroke-dasharray="2 2"/>
    </svg><span>Висота карниза<b>${metres(eaves)}</b></span>`;
}
function details(){
  const o=byId(selected),el=$('details');
  const panel=$('openPanel');
  panel.classList.toggle('properties',!!o);
  panel.title=o?(edit?'Властивості':'Про об’єкт'):'Об’єкти';
  panel.setAttribute('aria-label',panel.title);
  $('list').hidden=!!o;el.hidden=!o;
  if(!o){el.innerHTML='';return}
  let html=`<div class="panelHead"><button data-action="back" title="До списку">${icon('ArrowLeft')}</button><h2>${edit?'Властивості':'Про об’єкт'}</h2><button data-action="close" title="Закрити">${icon('X')}</button></div>`;
  if(sitePlan())html+='<button class="outlined" data-action="focus">'+icon('Maximize')+'Наблизити об’єкт</button>';
  if(edit&&(o.points||editingShape(o)))html+='<button class="outlined" data-action="shape">'+icon('Waypoints')+'Змінити форму на плані</button>';
  const species=garden.species[o.species];
  html+=`<div class="titleRow">${itemBadge(o)}<h3>${esc(edit?(species?.name||settings[o.kind][0]):o.name)}</h3></div>`;
  html+=`<div id="objectMetrics" data-object="${o.id}">${objectMetrics(o)}</div>`+plantGuide(species);
  if(!edit){
    html+=`<p class="note">${esc(o.note)}</p>${photoControls()}<button class="outlined" data-action="edit">${icon('Pencil')}Редагувати</button>`;
  }else{
    const b=fieldBounds(o);
    if(supportsHeight(o)){
      html+=field('Висота, м','heightM',o.heightM??'','number',
        'min="0" step="any" inputmode="decimal" placeholder="Умовна" aria-describedby="heightHint heightError"')+
        '<p id="heightError" role="alert" hidden>Висота має бути більшою за нуль.</p>'+
        `<p id="heightHint">Від землі до найвищої точки${o.kind==='house'?', включно з димарем':''}. Очистьте поле, щоб повернути умовну висоту.</p>`;
    }
    if(o.kind==='house')html+=roofControls(o);
    html+=`<div class="turnControls">
      ${field('Кут повороту, °','rotation',o.rotation||0,'number','required step="any"')}
      <button class="outlined" data-turn="-90" title="Повернути ліворуч на 90°" aria-label="Повернути ліворуч на 90°">−90°</button>
      <button class="outlined" data-turn="90" title="Повернути праворуч на 90°" aria-label="Повернути праворуч на 90°">+90°</button>
    </div>`;
    html+=field(o.kind==='text'?'Текст':'Назва','name',o.name,'text','maxlength="120" required')+
      `<label class="field">Опис<textarea name="note" maxlength="2000" placeholder="Додаткова інформація">${esc(o.note)}</textarea></label>`+
      field('Посилання на фото','photoUrl',o.photoUrl||'','url','id="photoUrl" placeholder="https://…" autocomplete="off" spellcheck="false" aria-describedby="photoError"')+
      '<p id="photoError" hidden>Адреса має починатися з https:// або http://</p>'+photoControls();
    if(roundObject(o)&&plant(o))html+=speciesPicker(o);
    html+=colorPicker(o);
    if(o.kind==='vine')html+=field('Кількість кущів','count',o.count,'number','min="2" max="500" step="1" required');
    if(o.kind==='road')html+=numberField('Ширина дороги, м','weight',o.weight)+
      `<label class="check"><input type="checkbox" name="markings" ${o.markings!==false?'checked':''}> Осьова розмітка</label>`;
    if(o.kind==='walk'){
      html+=numberField('Ширина доріжки, м','weight',o.weight);
      html+=`<label class="check"><input type="checkbox" name="roundStart" ${roundStart(o)?'checked':''}> Заокруглити початок</label>
        <label class="check"><input type="checkbox" name="roundEnd" ${roundEnd(o)?'checked':''}> Заокруглити кінець</label>`;
      if(o.points)html+=`<label class="check"><input type="checkbox" name="smooth" ${o.smooth?'checked':''}> Згладити вигини</label>`;
      else html+='<p class="note">Ця доріжка збережена як крива. Після перетворення на точки або продовження вигини можуть трохи змінитися.</p>'+
        '<button class="outlined" data-action="walk-points">'+icon('Waypoints')+'Перетворити на точки</button>';
      html+='<div class="field">Продовжити доріжку<div class="pair"><button class="outlined" data-action="extend-start">З початку</button><button class="outlined" data-action="extend-end">З кінця</button></div></div>';
    }
    if(o.kind==='line')html+=`<label class="check"><input type="checkbox" name="smooth" ${o.smooth?'checked':''}> Згладити вигини</label>`;
    if(openLine(o)&&!drawnWalk(o)&&!multiLine(o)){
      html+=o.points.map(([x,y],i)=>`<div class="pair">${numberField('X'+(i+1)+', м','x'+i,x,-1000)}${numberField('Y'+(i+1)+', м','y'+i,y,-1000)}</div>`).join('');
    }else{
      const suffix=o.kind==='circle'?' центра, м':', м';
      html+=`<div class="pair">${numberField('X'+suffix,'x',b.x,-1000)}${numberField('Y'+suffix,'y',b.y,-1000)}</div>`;
    }
    if(!o.points||landscape(o))html+=`<div class="pair">${o.kind==='text'?'':numberField(roundObject(o)?'Діаметр, м':'Ширина, м','w',b.w)}${roundObject(o)?'':numberField(o.kind==='text'?'Висота, м':'Глибина, м','h',b.h)}</div>`;
    html+='<div class="keyHint">Стрілки — 10 см · Shift + стрілки — 1 м</div>';
    if(o.points)html+='<p class="note">Перетягуйте маркери, щоб змінювати форму.'+
      (o.points.length>(openLine(o)?2:3)?' Натисніть '+(openLine(o)?'проміжну точку':'вершину')+', щоб видалити її.':'')+'</p>';
    if(o.kind==='area'||o.kind==='rect')html+=`<label class="check"><input type="checkbox" name="paved" ${o.paved?'checked':''}> Покриття з плитки</label>`;
    if(o.kind!=='text')html+=`<label class="check"><input type="checkbox" name="showLabel" ${o.showLabel!==false?'checked':''}> Підпис на плані</label>`;
    html+=`<div class="buttonRow"><button class="outlined wide" data-action="copy">${icon('Copy')}Копія</button><button class="outlined danger" data-action="delete" title="Видалити">${icon('Trash2')}</button></div>`;
    html+='<div class="buttonRow"><button class="primary wide" data-action="done">Готово</button></div>';
  }
  el.innerHTML=html;
  syncRoof(o);
  syncPhoto(o.photoUrl||'');
}
function move(o,dx,dy){
  const shift=([x,y])=>[precise(x+dx),precise(y+dy)];
  if(o.points)o.points=o.points.map(shift);
  else [o.x,o.y]=shift([o.x,o.y]);
  if(o.label)o.label=shift(o.label);
}
function sizeText(o){
  measure.font='600 100px -apple-system,BlinkMacSystemFont,Arial,sans-serif';
  o.w=Math.max(.1,snap(measure.measureText(o.name).width*o.h/100));
}
// Preview a numeric change without committing partial keyboard input to history.
function applyField(o,key,value){
  if(key==='roofType'){
    o.roofType=value;
    if(value==='flat')delete o.roofRiseM;
    return houseRoof.valid(o);
  }
  if(key==='heightM'||key==='roofRiseM'){
    if(!supportsHeight(o))return false;
    if(value===undefined)delete o[key];
    else if(validHeight(value))o[key]=value;
    else return false;
    return houseRoof.valid(o);
  }
  if(key==='rotation')return setRotation(o,value);
  if(o.kind==='line'&&key==='smooth'&&value&&o.points.length===2)o.points.splice(1,0,midpoint(...o.points));
  if(key==='color'){setObjectColor(o,value);return true}
  if(key==='species'||key==='treeSize'){
    const from=garden.species[o.species];
    if(key==='species'&&from?.base&&garden.species[value]?.base){
      const sameStage=value+o.species.slice(from.base.length);
      if(garden.species[sameStage])value=sameStage;
      if(o.w===from.diameter)Object.assign(o,circleBounds(circleCenter(o),garden.species[value].diameter));
    }
    const next=garden.species[value];
    if(key==='treeSize'){
      if(!next?.base||next.base!==garden.species[o.species]?.base)return false;
      Object.assign(o,circleBounds(circleCenter(o),next.diameter));
      delete o.heightM;
    }
    const previous=from?.name||settings[o.kind][0];
    if(value)o.species=value;else delete o.species;
    if(o.name===previous)o.name=next?.name||settings[o.kind][0];
    return true;
  }
  if(/^[xy]\d+$/.test(key)){
    o.points[+key.slice(1)][key[0]==='x'?0:1]=value;
    if(!validLine(o.points))return false;
  }else if(key==='x'||key==='y'){
    const b=fieldBounds(o);move(o,key==='x'?value-b.x:0,key==='y'?value-b.y:0);
  }else if(o.kind==='circle'&&key==='w'){
    Object.assign(o,circleBounds(circleCenter(o),value));
  }else if(landscape(o)&&(key==='w'||key==='h')){
    const b=box(o),axis=key==='w'?0:1,origin=axis?b.y:b.x;
    const scale=value/b[key];
    const resize=p=>{p[axis]=precise(origin+(p[axis]-origin)*scale)};
    o.points.forEach(resize);
    if(o.label)resize(o.label);
    if(!validContour(o.points))return false;
  }else o[key]=value;
  if(roundObject(o))o.h=o.w;
  if(o.kind==='text')sizeText(o);
  return true;
}
function redrawObject(o){
  const el=$('items').querySelector('[data-id="'+o.id+'"]');
  if(el)el.innerHTML=artwork(o);
  syncMetrics(o);
  drawLabels();drawOverlay();
  if(sitePlan())$('dimensions').innerHTML=surveyMarks();
}
let numericPreview=null;
function resetPreview(){
  if(!numericPreview)return;
  const old=byId(numericPreview.id);
  numericPreview=null;
  if(old)redrawObject(old);
}
$('details').addEventListener('focusin',e=>{
  if(e.target.type==='number')e.target.dataset.initial=e.target.value;
});
$('details').oninput=e=>{
  const input=e.target,o=byId(selected);
  if(input.name==='photoUrl')return syncPhoto(input.value);
  if(input.type!=='number'||!o)return;
  if(input.name==='heightM'||input.name==='roofRiseM'){
    const rise=input.name==='roofRiseM';
    const error=$(rise?'roofError':'heightError');
    if(o.kind==='house')$(rise?'heightError':'roofError').hidden=true;
    const next={...o};
    const value=input.value===''?undefined:input.valueAsNumber;
    // An incomplete number can also have an empty value. Never treat it as a reset.
    let message='';
    if(input.validity.badInput||value!==undefined&&!validHeight(value)){
      message=rise?'Підйом має бути більшим за нуль.':'Висота має бути більшою за нуль.';
    }else if(!applyField(next,input.name,value)){
      message=rise?'Підйом має бути меншим за висоту будинку ('+metres(o.heightM??houseRoof.defaultHeight)+').':
        'Висота будинку має перевищувати підйом даху ('+metres(o.roofRiseM)+').';
    }
    error.textContent=message;
    error.hidden=!message;
    input.setCustomValidity(message);
    input.setAttribute('aria-invalid',String(!!message));
    syncRoof(message?o:next);
    return;
  }
  if(!input.validity.valid){resetPreview();return}
  const next=copy(o);
  if(!applyField(next,input.name,input.valueAsNumber)){resetPreview();return}
  numericPreview=next;
  // Use the preview for rendering only. Autosave and undo see the committed geometry.
  const index=project.objects.indexOf(o);
  project.objects[index]=next;
  try{redrawObject(next)}
  finally{project.objects[index]=o}
};
$('details').onchange=e=>{
  const input=e.target,key=input.name,o=byId(selected);
  if(!o||!key)return;
  if(key==='photoUrl')return savePhoto(o,input.value);
  const elevation=key==='heightM'||key==='roofRiseM';
  const value=elevation&&input.value===''?undefined:
    input.type==='number'?input.valueAsNumber:input.type==='checkbox'?input.checked:input.value;
  const valid=input.validity.valid&&(key!=='name'||input.value.trim());
  if(!valid&&elevation){
    input.value=o[key]??'';
    input.setCustomValidity('');
    input.removeAttribute('aria-invalid');
    syncRoof(o);
    return;
  }
  if(!valid){resetPreview();details();toast('Перевірте значення поля');return}
  numericPreview=null;
  const before=copy(project);
  if(!applyField(o,key,value)){project=before;details();toast(openLine(o)?'Сусідні точки лінії мають бути різними':'Перевірте розміри контуру');return}
  record(before);redrawObject(o);list();
  if(key==='rotation')input.value=o.rotation||0;
  if(input.type==='number')input.dataset.initial=input.value;
  if(elevation&&o.kind==='house'){
    syncRoof(o);
    $('details').querySelector('[data-action=reset-roof]').hidden=!houseRoof.profile(o);
  }
  if(key==='roofType'||key==='paved'||key==='species'||key==='treeSize'||key==='color'||key==='smooth'&&o.kind==='line')details();
};
$('details').addEventListener('focusout',resetPreview);
function removeSelected(){
  if(!edit||!selected)return;
  change(()=>{project.objects=project.objects.filter(o=>o.id!==selected);selected=null});
}
function duplicate(){
  const src=byId(selected);
  if(!edit||!src)return;
  const o=copy(src);o.id='o'+serial++;move(o,.6,.6);o.hidden=false;
  change(()=>{project.objects.push(o);selected=o.id});
}
$('details').onclick=e=>{
  const turn=e.target.closest('[data-turn]');
  if(turn&&edit){
    const o=byId(selected);
    if(o)change(()=>{if(!setRotation(o,(o.rotation||0)+Number(turn.dataset.turn)))toast('Об’єкт за межами допустимих координат')});
    return;
  }
  const swatch=e.target.closest('[data-tint]');
  if(swatch&&edit){
    const o=byId(selected),color=swatch.dataset.tint;
    if(!o||o.color===color)return;
    const before=copy(project);
    setObjectColor(o,color);
    record(before);redrawObject(o);list();details();
    return;
  }
  switch(e.target.closest('button')?.dataset.action){
    case 'reset-roof':{
      const o=byId(selected);
      if(o?.kind==='house'&&edit)change(()=>{delete o.roofType;delete o.roofRiseM});
      break;
    }
    case 'remove-photo':savePhoto(byId(selected),'');break;
    case 'shape':hidePanel(true);break;
    case 'walk-points':{
      const o=byId(selected),points=editableWalkPoints(o);
      if(!validLine(points))return toast('Не вдалося визначити точки доріжки');
      updateWalk(o,{points,smooth:true,roundStart:roundStart(o),roundEnd:roundEnd(o)});
      break;
    }
    case 'extend-start':case 'extend-end':
      extendWalk(byId(selected),e.target.closest('button').dataset.action==='extend-start');break;
    case 'focus':{
      const o=byId(selected),b=box({points:planCorners(o)}),pad=Math.max(1.5,Math.max(b.w,b.h)*.15)+(['road','walk'].includes(o.kind)?o.weight/2:0);
      if(mobile())hidePanel(true);
      focusBox(b.x-pad,b.y-pad,b.w+pad*2,b.h+pad*2);
      break;
    }
    case 'edit':setMode(true);break;
    case 'copy':duplicate();break;
    case 'delete':removeSelected();break;
    case 'back':selected=null;pointIndex=null;details();drawOverlay();break;
    case 'close':case 'done':select(null);break;
  }
};
$('query').oninput=()=>{searchCollapsed.clear();list();$('rows').scrollTop=0};
$('rows').onclick=e=>{
  const header=e.target.closest('[data-category]');
  if(header){
    const key=header.dataset.category;
    const open=header.getAttribute('aria-expanded')!=='true';
    header.setAttribute('aria-expanded',open);
    $('section-'+key).hidden=!open;
    if($('query').value.trim()){
      if(open)searchCollapsed.delete(key);else searchCollapsed.add(key);
    }else categoryOpen.set(key,open);
    return;
  }
  const id=e.target.closest('.row')?.dataset.row;
  if(!id)return;
  if(e.target.closest('.see')){
    const objects=Object.hasOwn(siteGroups,id)?members(id):[byId(id)];
    const hide=objects.some(o=>!o.hidden);
    change(()=>objects.forEach(o=>o.hidden=hide));
  }else if(Object.hasOwn(siteGroups,id)){
    const state=$('query').value.trim()?searchCollapsed:groupOpen;
    if(state.has(id))state.delete(id);else state.add(id);
    list();
  }
  else{
    const o=byId(id);
    if(o.hidden)change(()=>{o.hidden=false});
    setTool('select');select(id);
  }
};
$('rows').onpointerover=e=>{
  if(e.pointerType==='touch')return;
  hover=e.target.closest('.row')?.dataset.row;drawOverlay();
};
$('rows').onpointerleave=()=>{clearHover();drawOverlay()};
function add(o){
  change(()=>{project.objects.push(o);selected=o.id});
  setTool('select');select(o.id);
}
const defaultWalkWidth=.9;
let walkExtension=null;
function extendWalk(o,fromStart){
  const points=editableWalkPoints(o);
  if(!validLine(points))return toast('Не вдалося визначити кінці доріжки');
  setTool('walk');
  walkExtension={id:o.id,points,fromStart};
  draft=[fromStart?points[0]:points.at(-1)];
  instruction();drawOverlay();
}
function walkDraft(points,freehand){
  const base=walkExtension&&byId(walkExtension.id);
  if(!base)return {kind:'walk',points,weight:defaultWalkWidth,smooth:freehand};
  const past=walkExtension.points;
  const extra=points.slice(1);
  return {...base,points:walkExtension.fromStart?[...extra.reverse(),...past]:[...past,...extra],
    smooth:base.smooth??true,roundStart:roundStart(base),roundEnd:roundEnd(base)};
}
function finishWalk(points,freehand){
  if(!validLine(points))return toast('Намалюйте доріжку або позначте дві різні точки');
  const next=walkDraft(points,freehand);
  if(!walkExtension){
    const o=make('walk',{...next,group:'walks',showLabel:false});
    delete o.w;delete o.h;
    groupOpen.add('walks');categoryOpen.set(categoryOf(o),true);
    return add(o);
  }
  updateWalk(byId(walkExtension.id),next);
}
function updateWalk(o,next){
  change(()=>{
    Object.assign(o,{points:next.points,smooth:next.smooth,roundStart:next.roundStart,roundEnd:next.roundEnd,x:0,y:0});
    delete o.w;delete o.h;delete o.curve;delete o.label;
    selected=o.id;
  });
  setTool('select');select(o.id);
}
function traceStroke(d,end){
  const raw=d.samples.slice();
  // Replace a near-duplicate last pen sample with the grid-snapped endpoint.
  if(raw.length>1&&distance(raw.at(-1),end)<.09)raw[raw.length-1]=end;
  else if(distance(raw.at(-1),end)>.001)raw.push(end);
  const samples=simplifyStroke(raw,clamp(1.5/s,.045,.25));
  const points=draft.slice();
  for(const p of samples){
    if(!points.length||distance(points.at(-1),p)>.04)points.push(p);
  }
  return points;
}
function strokeOverlay(){
  const tracing=drag?.samples&&drag.moved;
  const points=tracing?traceStroke(drag,cursor):draft.slice();
  if(!tracing&&cursor&&(!points.length||distance(cursor,points.at(-1))>.001))points.push(cursor);
  let html='';
  if(points.length>1){
    const next=tool==='line'?{kind:'line',points,smooth:lineMode==='smooth'}:walkDraft(points,!!tracing);
    const art=tool==='line'?path(strokePath(next),'none',`stroke="#17684b" stroke-width="${2/s}" stroke-dasharray="${5/s} ${3/s}"`):walkArt(next,true);
    html=`<g opacity=".88" pointer-events="none">${art}</g>`;
    if(showMeasurements){
      const text=sizeDescription(next),w=text.length*6.7+18;
      const [x,y]=points.at(-1);
      const left=clamp(x*s+tx, w/2+6,stage.clientWidth-w/2-6);
      const top=y*s+ty;
      html+=`<g transform="translate(${(left-tx)/s} ${(top<48?top+32-ty:top-32-ty)/s}) scale(${1/s})" pointer-events="none">
        ${rect(-w/2,-12,w,24,'#205b43',6)}<text fill="white" text-anchor="middle" y="4" font-size="12">${text}</text></g>`;
    }
  }
  if(cursor)html+=handle(cursor,-1);
  if(!tracing||touchScreen)html+=(tracing?points:draft).map((p,i)=>handle(p,i,i===0)).join('');
  return html;
}
function finishLine(points){
  if(!validLine(points))return toast('Позначте щонайменше дві різні точки');
  const smooth=lineMode==='smooth';
  if(smooth&&points.length===2)points=[points[0],midpoint(...points),points[1]];
  add(make('line',{points,smooth,showLabel:false,color:baseColors.line}));
}
function finishDrawing(){
  if(tool==='line')return finishLine(draft);
  if(tool==='walk')return finishWalk(draft,false);
  if(polylineKind(tool)){
    if(!validLine(draft))return toast('Позначте щонайменше дві різні точки');
    return add(make(tool,tool==='road'?{points:draft,weight:defaultRoadWidth,markings:true}:{points:draft}));
  }
  if(tool!=='area')return;
  if(draft.length<3)return toast('Позначте щонайменше три вершини області');
  if(!validContour(draft))return toast('Контур має бути без перетинів. Backspace видаляє останню точку.');
  add(make('area',{points:draft,color:'#69ae86'}));
}
function place(p,double=false){
  if(tool==='circle'){
    if(draft.length)return finishCircle(p);
    draft=[p];cursor=null;
  }else if(drawingPoints()){
    if(tool==='line'&&lineMode==='straight'&&draft.length)return finishLine([draft[0],p]);
    if(tool!=='area'&&double&&draft.length>=2)return finishDrawing();
    if(tool==='area'&&draft.length>2&&(distance(p,draft[0])*s<10||double))return finishDrawing();
    if(!draft.length||distance(p,draft.at(-1))>0)return changeDraft([...draft,p]);
  }else if(tool==='text'){
    showForm('Додати текст',field('Текст','name','','text','maxlength="120" required autofocus'),'Додати',values=>{
      if(!values.name.trim())return;
      const o=make('text',{name:values.name,x:p[0],y:p[1],h:.5,color:'#253e33'});
      sizeText(o);add(o);
    });
  }else if(tool.startsWith('put:')){
    const key=tool.slice(4),preset=garden.species[key];
    const o=preset?make(preset.kind,{species:key,name:preset.name,w:preset.diameter,h:preset.diameter}):make(key);
    if(o.w){o.x=snap(p[0]-o.w/2);o.y=snap(p[1]-o.h/2)}
    if(landscape(o))o.points=landscapeOutlines[o.kind].map(([x,y])=>[snap(p[0]+x),snap(p[1]+y)]);
    if(plant(o)||roundStructure(o)||o.kind==='grill'||o.kind==='birdFeeder')o.showLabel=false;
    if(o.kind==='raised')o.group='raised';
    if(o.kind==='flower')o.group='flowers';
    if(o.kind==='walk')o.group='walks';
    if(o.kind==='vine')Object.assign(o,{count:14,points:[p,[p[0],snap(p[1]+32.5)]],group:'vines',showLabel:false});
    if(o.kind==='walk')o.weight=defaultWalkWidth;
    if(o.kind==='concrete'||o.kind==='parcel'){
      o.points=corners({x:p[0]-2,y:p[1]-2,w:4,h:4});
      if(o.kind==='parcel')o.color='#41955e';
    }
    add(o);
  }else if(!draft.length||draft.length===2)draft=[p];
  else if(distance(p,draft[0])){
    const a=draft[0];
    if(tool==='ruler')draft.push(p);
    if(tool==='rect'){
      const b=box({points:[a,p]});
      if(b.w&&b.h)add(make('rect',{...b,color:'#77a3c8'}));
      else toast('Виберіть кут по діагоналі');
    }
  }
  instruction();drawOverlay();
}
function screenPos(e){
  const r=stage.getBoundingClientRect();
  return [e.clientX-r.x,e.clientY-r.y];
}
function pos(e){
  return planPoint(screenPos(e)).map(snap);
}
function updateObject(o,original,p,screen,shift){
  if(drag.rotating){
    const [x,y]=pivot(original);
    const bearing=pos=>{
      const [u,v]=planPoint(pos);
      return Math.atan2(v-y,u-x)*180/Math.PI;
    };
    const step=shift?15:1;
    const angle=(original.rotation||0)+bearing(screen)-bearing(drag.screen);
    const next=copy(original);
    if(setRotation(next,Math.round(angle/step)*step)){
      delete o.rotation;
      Object.assign(o,next);
      redrawObject(o);
    }
    return;
  }
  Object.assign(o,copy(original));
  if(drag.index==null){
    move(o,p[0]-drag.start[0],p[1]-drag.start[1]);
  }else if(o.kind==='circle'){
    const axis=drag.index%2,sign=drag.index<2?1:-1;
    const delta=sign*(screen[axis]-drag.screen[axis])/s;
    const diameter=clamp(precise(original.w+snap(2*delta)),.1,1000);
    Object.assign(o,circleBounds(circleCenter(original),diameter));
  }else if(o.points){
    const [a,b]=original.points[drag.index];
    o.points[drag.index]=[precise(a+p[0]-drag.start[0]),precise(b+p[1]-drag.start[1])];
    if(o.label)delete o.label;
  }else{
    const [x,y]=corners(original)[(drag.index+2)%4];
    const [a,b]=corners(original)[drag.index];
    // Keep the opposite corner and any imported sub-grid offset fixed.
    const delta=original.rotation
      ?turnPoint([(screen[0]-drag.screen[0])/s,(screen[1]-drag.screen[1])/s],[0,0],-original.rotation).map(snap)
      :[p[0]-drag.start[0],p[1]-drag.start[1]];
    const px=precise(a+delta[0]),py=precise(b+delta[1]);
    o.w=Math.max(.1,precise(Math.abs(x-px)));o.h=Math.max(.1,precise(Math.abs(y-py)));
    if(roundObject(o))o.h=o.w;
    if(o.kind==='text')sizeText(o);
    o.x=px<x?precise(x-o.w):x;o.y=py<y?precise(y-o.h):y;
    if(original.rotation){
      const fixed=turnPoint([x,y],pivot(original),original.rotation);
      const shifted=turnPoint([x,y],pivot(o),original.rotation);
      o.x=precise(o.x+fixed[0]-shifted[0]);
      o.y=precise(o.y+fixed[1]-shifted[1]);
    }
  }
  redrawObject(o);
}
function stopDrag(revert=false){
  if(!drag)return;
  const d=drag;drag=null;plan.classList.remove('dragging');
  if(d.frame!=null)cancelAnimationFrame(d.frame);
  if(revert&&d.type==='draw'){draft=d.initialDraft;cursor=null;drawOverlay()}
  if(d.before&&d.moved){
    const item=byId(d.id);
    if(!revert&&item?.points&&!(openLine(item)?validLine(item.points):validContour(item.points))){revert=true;toast('Точки збігаються або контур перетинає сам себе')}
    if(revert){project=d.before;selected=d.previous}
    else record(d.before);
    render();
  }
}
const pointers=new Map();
function startPinch(){
  stopDrag(true);
  const [a,b]=pointers.values();
  drag={type:'pinch',span:Math.max(1,distance(a,b)),zoom,point:planPoint(midpoint(a,b))};
}
// The two pointer moves arrive separately. Draw the pair once per frame
// against the original world point, even when the zoom limit is reached.
function drawPinch(){
  const [a,b]=pointers.values();
  drag.frame=null;
  zoomAt(drag.zoom*distance(a,b)/drag.span,drag.point,midpoint(a,b));
}
function endPointer(e,cancel=false){
  if(!pointers.has(e.pointerId))return false;
  if(drag?.type==='pinch'){
    if(drag.frame!=null){
      cancelAnimationFrame(drag.frame);
      if(!cancel)drawPinch();
    }
    pointers.delete(e.pointerId);
    drag=null;
    if(pointers.size>=2)startPinch();
    return false;
  }
  pointers.delete(e.pointerId);
  if(cancel)stopDrag(true);
  return !cancel&&!!drag;
}
function hitHandle(e,screen){
  const index=Number(e.target.dataset.index);
  if(index>=0)return index;
  const o=byId(selected);
  const points=drawingPoints()?draft:edit&&tool==='select'?(o?.kind==='circle'?resizeHandles(o):o?.points):null;
  if(!points)return null;
  // Allow a larger touch target, keeping the closest vertex on dense paths.
  const p=planPoint(screen);
  let radius=(e.pointerType==='touch'?19:7)/s,nearest=null;
  if(o?.kind==='circle')radius=Math.min(radius,o.w*.35);
  points.forEach((v,i)=>{
    const d=distance(p,v);
    if(d<radius){nearest=i;radius=d}
  });
  return nearest;
}
plan.onpointerdown=e=>{
  if(e.button!==0&&e.button!==1)return;
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  plan.setPointerCapture(e.pointerId);
  const screen=screenPos(e),start=pos(e);
  pointers.set(e.pointerId,screen);
  if(pointers.size>1){
    if(pointers.size===2)startPinch();
    return;
  }
  clearHover();
  const item=e.target.closest('[data-id]')?.dataset.id;
  const rotating=edit&&tool==='select'&&!!e.target.closest('[data-rotate]');
  const index=rotating?null:hitHandle(e,screen);
  const id=rotating||index!=null?selected:item;
  const o=byId(id);
  const type=space||tool==='hand'||e.button===1?'pan':isDrawing()?'draw':edit&&o?'object':'pan';
  drag={type,screen,start,id,rotating,pan:pan.slice(),index,previous:selected,initialDraft:draft,
    touch:e.pointerType==='touch',clickable:tool==='select'&&!space&&e.button===0};
  if(type==='draw'&&pointIndex!=null){pointIndex=null;drawOverlay()}
  if(type==='draw'&&(tool==='walk'||tool==='line'&&lineMode==='smooth'))drag.samples=[start];
  if(type==='object'&&!drag.touch)startObjectDrag();
};
function startObjectDrag(){
  drag.before=copy(project);
  select(drag.id,false);
}
plan.onpointermove=e=>{
  const screen=screenPos(e);
  if(pointers.has(e.pointerId))pointers.set(e.pointerId,screen);
  else if(drag)return;
  if(drag?.type==='pinch'){
    if(drag.frame==null)drag.frame=requestAnimationFrame(drawPinch);
    return;
  }
  const p=planPoint(screen).map(snap);
  if(!drag){
    if(pointers.size)return;
    if(isDrawing()&&pointIndex==null){cursor=tool==='circle'&&draft.length?planPoint(screen):p;drawOverlay()}
    else if(e.pointerType!=='touch')preview(e.target.closest('[data-id]')?.dataset.id,e);
    return;
  }
  if(distance(screen,drag.screen)>(drag.touch?6:3))drag.moved=true;
  if(!drag.moved)return;
  if(drag.type==='pan'){
    plan.classList.add('dragging');
    pan=drag.pan.map((v,i)=>v+screen[i]-drag.screen[i]);layout();
  }else if(drag.type==='object'){
    // A first finger resting on an object may be the start of a pinch.
    if(!drag.before)startObjectDrag();
    const o=byId(drag.id);
    updateObject(o,drag.before.objects.find(obj=>obj.id===o.id),p,screen,e.shiftKey);
  }else{
    if(drag.samples){
      const events=e.getCoalescedEvents?.();
      for(const event of events?.length?events:[e]){
        const point=planPoint(screenPos(event)).map(precise);
        if(distance(point,drag.samples.at(-1))>=Math.max(.035,1.5/s))drag.samples.push(point);
      }
    }
    if(!draft.length&&(['ruler','rect','circle'].includes(tool)||tool==='line'&&lineMode==='straight'))draft=[drag.start];
    cursor=tool==='circle'?planPoint(screen):p;drawOverlay();
  }
};
plan.onpointerup=e=>{
  if(!endPointer(e))return;
  const d=drag;
  stopDrag();
  if(!d.moved&&d.index!=null&&(
    d.type==='object'&&byId(d.id)?.points||
    d.type==='draw'&&drawingPoints()&&d.index>0&&d.index<draft.length-1
  )){
    pointIndex=d.index;cursor=null;place.last=null;
    drawOverlay();return;
  }
  if(d.type==='draw'){
    const p=tool==='circle'&&draft.length?planPoint(screenPos(e)):pos(e);
    if(d.samples&&d.moved){
      const points=traceStroke(d,p);
      cursor=null;
      if(points.length<2)drawOverlay();
      else if(tool==='line')finishLine(points);
      else finishWalk(points,true);
      return;
    }
    const double=place.last&&performance.now()-place.last.time<350&&distance(place.last.point,p)*s<6;
    place.last={point:p,time:performance.now()};
    place(p,double);
  }else if(!d.moved&&d.clickable)select(d.id||null);
};
plan.onpointercancel=e=>endPointer(e,true);
plan.onlostpointercapture=e=>{if(e.target===plan)endPointer(e,true)};
// Keep Safari's page zoom out of gestures on the plan.
plan.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
plan.onpointerleave=()=>{if(!drag){cursor=null;clearHover();drawOverlay()}};
plan.addEventListener('wheel',e=>{
  e.preventDefault();
  if(!drag)setZoom(Math.exp(-clamp(e.deltaY,-120,120)*.0025),screenPos(e));
},{passive:false});
$('instruction').onclick=e=>{
  const mode=e.target.closest('[data-mode]')?.dataset.mode;
  if(mode&&tool==='line'){
    lineMode=mode;place.last=null;
    instruction();drawOverlay();return;
  }
  if(e.target.closest('#finish'))finishDrawing();
  if(e.target.closest('#cancelTool'))setTool('select');
};
$('plus').onclick=()=>setZoom(1.25);
$('minus').onclick=()=>setZoom(.8);
$('percent').onclick=()=>setZoom(1/zoom);
$('fit').onclick=fit;
$('view').onclick=()=>{if(!sceneSession)setMode(false)};
$('edit').onclick=()=>setMode(true);
$('openPanel').onclick=()=>hidePanel(false);
$('collapse').onclick=()=>hidePanel(true);
$('undo').onclick=()=>travel(true);
$('redo').onclick=()=>travel(false);
function positionPopup(button){
  const r=button.getBoundingClientRect(),toolbar=button.closest('#tools')&&innerWidth>620;
  menu.style.left=clamp(toolbar?r.right+14:r.left,8,innerWidth-menu.offsetWidth-8)+'px';
  menu.style.top=clamp(toolbar?r.top:r.bottom+9,8,innerHeight-menu.offsetHeight-8)+'px';
}
function openPopup(button,html,catalog=false){
  if(!menu.hidden&&popup.anchor===button){menu.hidden=true;return false}
  popup.anchor=button;
  menu.classList.toggle('catalog',catalog);
  menu.innerHTML=html;
  menu.hidden=false;menu.scrollTop=0;
  positionPopup(button);
  return true;
}
function popup(button,entries){
  const html=entries.map((entry,i)=>{
    if(!entry)return '<div class="divider"></div>';
    const [name,title,,checked]=entry;
    return `<button data-index="${i}">${icon(name)}${title}${checked?'<span class="end">'+icon('Check')+'</span>':''}</button>`;
  }).join('');
  if(!openPopup(button,html))return;
  menu.onclick=e=>{
    const selected=e.target.closest('button');
    if(!selected)return;
    menu.hidden=true;entries[selected.dataset.index][2]();
  };
}
document.addEventListener('pointerdown',e=>{
  if(!menu.contains(e.target)&&!popup.anchor?.contains(e.target))menu.hidden=true;
});

// The library offers presets and drawing tools. The sidebar groups placed objects.
const preset=kind=>({kind,title:settings[kind][0],tool:'put:'+kind});
const drawing=(kind,title=settings[kind][0],mode)=>({kind,title,tool:kind,mode});
const speciesItems=Object.entries(garden.species).map(([species,v])=>({
  species,kind:v.kind,title:v.name,tool:'put:'+species,
  section:v.section||(v.perennial?'Багаторічники':v.latin?'Кущі':'')
}));
const plantSections=(...names)=>names.flatMap(name=>speciesItems.filter(item=>item.section===name));
const catalog=[
  {title:'Споруди',symbol:'house',items:['house','deck','entry','stairs','base','shed','carport','carportShed'].map(preset)},
  {title:'Дерева',symbol:'tree',items:[
    ...plantSections('Плодові дерева','Листяні дерева','Хвойні дерева'),
    ...['tree','forest','orchard'].map(key=>({...preset(key),section:'Інші насадження'}))
  ]},
  {title:'Кущі та ягоди',symbol:'shrub',items:[preset('shrub'),...plantSections('Кущі та горіхи','Кущі')]},
  {title:'Декоративні рослини',symbol:'flower',items:plantSections('Багаторічники','Злаки')},
  {title:'Ліани',symbol:'vine',items:plantSections('Ліани')},
  {title:'Сад і город',symbol:'beds',items:['flower','beds','raised','greenhouse','vine','compost'].map(preset)},
  {title:'Відпочинок і декор',symbol:'pergola',items:['pergola','gazebo','firePit','grill','birdFeeder'].map(preset)},
  {title:'Вода й комунікації',symbol:'pool',items:['pond','dugout','pool','fountain','well','manhole','septic'].map(preset)},
  {title:'Дороги й покриття',symbol:'road',items:[
    drawing('walk','Намалювати доріжку'),{...preset('walk'),title:'Доріжка за шаблоном'},
    drawing('road'),preset('parking'),preset('concrete')
  ]},
  {title:'Креслення та межі',symbol:'parcel',items:[
    drawing('line','Пряма лінія'),drawing('line','Ламана лінія','broken'),drawing('line','Плавна лінія','smooth'),
    drawing('circle'),drawing('rect'),drawing('area'),drawing('text'),drawing('redline'),preset('parcel')
  ]}
];
function catalogItem(item,group,index){
  const {kind,title,species,mode}=item;
  const graphic=mode==='smooth'?icon('Curve'):mode==='broken'?icon('Waypoints'):icon(settings[kind][1]);
  const preview=species?speciesIcon(species):graphic;
  const v=garden.species[species];
  if(v?.base)return `<button class="catalogItem treeStage" data-group="${group}" data-item="${index}" aria-label="${esc(v.baseName+' · '+v.stage)}">
    <b>${v.stage}</b><span>${diameterText(v.diameter)}</span><span>↕ ${metres(v.height)}</span></button>`;
  if(v?.latin)return `<button class="catalogItem ornamental" data-group="${group}" data-item="${index}">
    ${preview}<span><b>${esc(title)}</b><span>${v.light} · ${v.soil.toLowerCase()}</span>
    <span>${diameterText(v.diameter)} · висота ${metres(v.height)}</span></span></button>`;
  const diameter=species?'<small>'+diameterText(garden.species[species].diameter)+'</small>':'';
  return `<button class="catalogItem" data-group="${group}" data-item="${index}">${preview}<span>${esc(title)}</span>${diameter}</button>`;
}
function insertMenu(button){
  const html=`<div class="panelHead">
    <button id="catalogBack" aria-label="До категорій" hidden>${icon('ArrowLeft')}</button>
    <h2 id="catalogTitle">Бібліотека елементів</h2>
    <button id="catalogClose" aria-label="Закрити бібліотеку">${icon('X')}</button>
  </div>
  <label class="search">${icon('Search')}<input type="search" id="catalogSearch" placeholder="Пошук у бібліотеці" aria-label="Пошук у бібліотеці" autocomplete="off"></label>
  <div id="catalogItems"></div>`;
  if(!openPopup(button,html,true))return;
  const search=$('catalogSearch'),results=$('catalogItems'),back=$('catalogBack');
  let active=null;
  const normalize=s=>s.toLowerCase().replace(/[’ʼ‘'«»()]/g,'').replaceAll('ґ','г')
    .replace(/яблон[яю]|яблуню/g,'яблуня').replace(/молод[аеиуі]|мал[аеиуі]/g,'мал')
    .replace(/стар[аеиуі]/g,'стар').replace(/доросл[аеиуі]/g,'доросл');
  function show(){
    const query=normalize(search.value.trim());
    const root=active===null&&!query;
    back.hidden=root;
    $('catalogTitle').textContent=query?'Результати пошуку':root?'Бібліотека елементів':catalog[active].title;
    results.innerHTML=catalog.map(({title,symbol,items},i)=>{
      if(root)return `<button class="catalogGroup" data-group="${i}">${badge(symbol)}<span>${title}</span><small>${items.length}</small>${icon('ChevronDown')}</button>`;
      if(!query&&active!==i)return '';
      let section='',tree=null,matches='';
      for(const [j,item] of items.entries()){
        const v=garden.species[item.species];
        const terms=[title,item.title,item.section,v?.perennial?'квіти':settings[item.kind][0]];
        if(v)terms.push('рослини',v.latin,v.alias,v.light,v.soil,v.tip,v.stage);
        if(query==='тінь'&&v?.light&&!v.light.toLowerCase().split(' ').includes(query))continue;
        const haystack=normalize(terms.join(' '));
        if(query&&!query.split(/\s+/).every(word=>haystack.includes(word)))continue;
        if(tree&&tree!==v?.base){matches+='</div></div>';tree=null}
        if(!query&&item.section&&section!==item.section){
          section=item.section;
          matches+='<h3>'+section+'</h3>';
        }
        if(v?.base&&!tree){
          tree=v.base;
          matches+=`<div class="treeRow"><div>${speciesIcon(tree)}<span><b>${esc(v.baseName)}</b>${v.light} · ${v.soil.toLowerCase()}</span></div><div>`;
        }
        matches+=catalogItem(item,i,j);
      }
      if(tree)matches+='</div></div>';
      return matches&&query?'<h3>'+title+'</h3>'+matches:matches;
    }).join('')||'<p class="empty">Нічого не знайдено</p>';
    results.scrollTop=0;
  }
  search.oninput=show;
  search.onkeydown=e=>{
    if(e.key==='Enter'&&search.value.trim()){
      e.preventDefault();results.querySelector('.catalogItem')?.click();
    }
  };
  menu.onclick=e=>{
    const target=e.target.closest('button');
    if(!target)return;
    if(target.id==='catalogClose'){menu.hidden=true;button.focus();return}
    const {group,item}=target.dataset;
    if(item!=null){
      const choice=catalog[group].items[item];
      setTool(choice.tool,choice.mode);
      return;
    }
    active=target===back?null:Number(group);
    search.value='';show();
    if(!touchScreen)(active===null?search:back).focus({preventScroll:true});
  };
  show();
  if(!touchScreen)search.focus({preventScroll:true});
}
$('tools').onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const t=button.dataset.tool;
  if(t==='grid')popup(button,[
    ['Grid3x3','Сітка 10 см',()=>{showGrid=!showGrid;layout()},showGrid],
    ['Type','Підписи',()=>{showNames=!showNames;layout()},showNames],
    ...(edit?[['Ruler','Розміри об’єктів',()=>{showMeasurements=!showMeasurements;drawOverlay()},showMeasurements]]:[]),
    ['ScanLine',sitePlan()?'Відступи з PDF':'Розміри ділянки',()=>{
      if(sitePlan()&&edit)showEditSurvey=!showEditSurvey;
      else showSize=!showSize;
      layout();
    },sitePlan()?surveyVisible():showSize],
    ...(sitePlan()?[['MapPin','Висотні позначки',()=>{showLevels=!showLevels;layout()},showLevels]]:[])
  ]);
  else if(t==='insert')insertMenu(button);
  else setTool(t===tool?'select':t);
};
function showForm(title,body,submit,action){
  dialog.classList.toggle('library',title==='Мої проєкти');
  const f=$('form');
  f.innerHTML=`<div class="panelHead"><h2>${title}</h2><button title="Закрити" type="button" data-dismiss>${icon('X')}</button></div>`+
    body+(submit?`<div class="buttonRow"><button type="button" class="outlined" data-dismiss>Скасувати</button><button class="primary">${submit}</button></div>`:'');
  f.querySelectorAll('[data-dismiss]').forEach(b=>b.onclick=()=>dialog.close());
  f.onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(f));dialog.close();action?.(values)};
  dialog.showModal();
}
function openProject(id,next=null,startEditing=false){
  // Keep each plan's undo history in its own session.
  const current=projects.get(activeId);
  Object.assign(current,{plan:project,undo,redo});
  activeId=id;
  const entry=projects.get(id);
  project=next||entry.plan;
  undo=entry?.undo||[];redo=entry?.redo||[];
  selected=null;groupOpen=new Set();categoryOpen.clear();searchCollapsed.clear();$('query').value='';
  setMode(startEditing);fit();render();
  if(mobile())hidePanel(true);
  save(!!next);
}
function uniqueName(base,except){
  const names=new Set([...projects].filter(([id])=>id!==except).map(([,entry])=>entry.plan.name.toLowerCase()));
  let name=base.trim().slice(0,64)||'Нова ділянка';
  const stem=name.slice(0,58);
  for(let i=2;names.has(name.toLowerCase());i++)name=stem+' ('+i+')';
  return name;
}
function addProject(next,startEditing=false){
  next.name=uniqueName(next.name);
  openProject(newId(),next,startEditing);
}
function projectForm(blank=false){
  const {name,w,h}=project;
  showForm(blank?'Новий проєкт':'Параметри ділянки',
    field('Назва','name',blank?uniqueName('Нова ділянка'):name,'text','maxlength="64" required autofocus')+
    (sitePlan()&&!blank?'<p>Площі за контурами вихідного плану орієнтовні. Межі змінюються за вершинами на кресленні.</p>'+project.objects.filter(o=>o.kind==='parcel').map(o=>metric(esc(o.name),amount(o))).join(''):'<div class="pair">'+numberField('Ширина, м','w',w,1)+numberField('Довжина, м','h',h,1)+'</div>')+
    field('Північ, ° за годинниковою стрілкою від верху плану','north',blank?defaultNorth:northAngle(),'number','min="0" max="359.99" step="0.01" required')+
    (blank?'<p>Новий план відкриється на чистій сітці. Поточний залишиться в «Моїх проєктах».</p>':sitePlan()?'':'<p>Об’єкти збережуть свої розміри та координати відносно лівого верхнього кута.</p>'),
    blank?'Створити':'Застосувати',data=>{
      const w=+data.w||project.w,h=+data.h||project.h,name=data.name.trim()||'Моя ділянка';
      const north=+data.north;
      if(blank)addProject({version:1,name,w,h,north,objects:[]},true);
      else{
        const resized=w!==project.w||h!==project.h;
        change(()=>Object.assign(project,{name:uniqueName(name,activeId),w,h,north}));
        if(resized)fit();
      }
      if(mobile())hidePanel(true);
    });
  $('form').elements.namedItem('name').select();
}
function copyProject(){
  showForm('Зберегти копію',field('Назва проєкту','name',uniqueName(project.name.slice(0,54)+' — копія'),'text','maxlength="64" required autofocus'),
    'Зберегти',data=>addProject({...copy(project),name:data.name},true));
}
function projectPreview(data){
  const layers=visibleItems(data).map(o=>artwork(o,data)).join('');
  return `<svg class="miniPlan" aria-hidden="true" viewBox="0 0 ${data.w} ${data.h}">
    ${rect(0,0,data.w,data.h,'#fafcf9',0,'stroke="#728572" stroke-width="1.5" vector-effect="non-scaling-stroke"')}
    ${layers}</svg>`;
}
function library(){
  const entries=[...projects].sort(([a,x],[b,y])=>Number(b===activeId)-Number(a===activeId)||y.updated-x.updated);
  const date=new Intl.DateTimeFormat('uk-UA',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const cards=entries.map(([id,entry],index)=>{
    const data=entry.plan;
    return `<button type="button" class="projectRow" data-entry="${index}" aria-current="${id===activeId}">
      ${projectPreview(data)}
      <span class="projectInfo"><strong class="cut">${esc(data.name)}</strong>
      <span>${sitePlan(data)?'Контури · ≈ '+num(parcelArea(data))+' м²':num(data.w)+' × '+num(data.h)+' м · '+num(data.w*data.h)+' м²'}</span>
      <small>${date.format(entry.updated)}</small></span>
      ${id===activeId?icon('Check'):''}</button>`;
  }).join('');
  showForm('Мої проєкти',`
    <div class="libraryActions">
      <button type="button" class="primary" id="newProject">${icon('Plus')}Новий проєкт</button>
      <button type="button" class="outlined" id="importProject">${icon('FolderOpen')}Імпорт JSON</button>
    </div>
    <div class="projectList">${cards}</div>
    <div class="projectOptions">
      <button type="button" id="projectSettings">${icon('Settings2')}Параметри ділянки</button>
      <button type="button" id="projectCopy">${icon('Copy')}Зберегти копію</button>
      <button type="button" id="projectDemo">${icon('House')}Додати приклад</button>
    </div>
    <small class="localNote">${storageError?'Збереження недоступне. Експортуйте проєкти в JSON.':'Проєкти автоматично зберігаються в цьому браузері.'}</small>`);
  const launch=fn=>()=>{dialog.close();fn()};
  $('newProject').onclick=launch(()=>projectForm(true));
  $('projectSettings').onclick=launch(()=>projectForm());
  $('projectCopy').onclick=launch(copyProject);
  $('projectDemo').onclick=launch(()=>addProject({...demo(),name:'Приклад ділянки'}));
  $('importProject').onclick=launch(()=>$('upload').click());
  $('form').querySelectorAll('[data-entry]').forEach(button=>{
    const [id]=entries[button.dataset.entry];
    button.onclick=launch(()=>{if(id!==activeId)openProject(id)});
  });
}
document.querySelector('.north').onclick=$('summary').onclick=()=>projectForm();
$('project').onclick=library;
$('upload').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';
  if(!file)return;
  try{
    const data=validate(JSON.parse(await file.text()));
    addProject(data);
  }catch{toast('Не вдалося прочитати проєкт Le Dacha у форматі JSON')}
};
$('help').onclick=()=>showForm('Як працювати з планом',`
  <p><b>Поворот.</b> У режимі редагування виберіть об’єкт і потягніть за круглу стрілку. Утримуйте Shift для кроку 15°. У властивостях можна ввести точний кут або повернути об’єкт на 90° в обидва боки. Додатний кут відраховується за годинниковою стрілкою.</p>
  ${viewerSrc?`
  <p><b>Висота в 3D.</b> У властивостях будинку, дерева або куща введіть висоту в метрах від землі до найвищої точки моделі. Залиште поле порожнім для умовної висоти. Розміри на плані зберігаються.</p>
  <p><b>Дах будинку.</b> Виберіть форму даху. Підйом від карниза до гребеня входить до загальної висоти будинку. Для односхилого даху вкажіть перепад між краями, для плоского підйом дорівнює нулю.</p>
  <p><b>План і 3D.</b> У режимі «Перегляд» натисніть «3D», щоб оглянути поточний проєкт. Обертайте макет одним пальцем або лівою кнопкою миші. Змінюйте масштаб двома пальцями або коліщатком, пересувайте вид двома пальцями або правою кнопкою. Кнопка «Уся ділянка» або клавіша 0 повертає початковий ракурс. Натисніть компас, щоб спрямувати північ угору.</p>
  <p>До перезавантаження сторінки редактор пам’ятає ракурс, масштаб і стан сітки 3D окремо для кожного проєкту.</p>
  <p>У 3D натисніть на елемент або знайдіть його за назвою в меню «Об’єкти». У картці можна відкрити фото або перейти до редагування цього елемента у 2D.</p>
  <p><b>Рослини.</b> У режимі редагування натисніть «+» і виберіть «Дерева», «Кущі та ягоди», «Декоративні рослини» або «Ліани». Щоб підібрати рослину для місця, введіть у пошук «сонце», «півтінь», «тінь» або «вологий ґрунт». Розміри в бібліотеці орієнтовні. Їх можна змінити у властивостях.</p>
  <p><b>Модель будинку.</b> У 3D виберіть будинок → «Відкрити GLB». Підійде локальна статична модель із кольорами без текстур до 10 МіБ. Розміри відповідатимуть плану. Кнопка 90° змінить напрямок фасаду. «Повернути типову модель» або вихід із 3D скасовує заміну. Файл у проєкті не зберігається.</p>
  <p><b>Рельєф.</b> У 3D для планів з висотними позначками є окремий пробний перегляд. Натисніть точку для читання висоти з плану або кольорову поверхню для оцінки між точками. Сірим позначено місця без оцінки. Для перевірки по черзі виключаємо точки з розрахунку й порівнюємо результати з планом. «До макета» або Esc повертає попередній ракурс.</p>
  <p><b>З рівня очей.</b> У 3D натисніть «З рівня очей». На плані згори виберіть місце на землі, потім напрямок погляду. Камера на висоті 1,6 м. Потягніть зображення або натисніть стрілки, щоб озирнутися. «Інша точка» змінює місце. «До огляду» або Esc повертає попередній ракурс.</p>
  <p><b>Умовні тіні.</b> У 3D натисніть «Умовні тіні», щоб приховати або показати тіні від моделей. Вони падають на північ проєкту. Довжина приблизна, бо дата, час і місце не враховуються.</p>
  <p>«Лише об’єкти» приховує сітку, межі, розміри та допоміжні лінії в 3D. Натисніть ще раз, щоб повернути попередню розмітку.</p>
  <p>Кнопка «План» або Esc повертає до креслення. «Редагування» відкриває інструменти 2D. PNG і SVG завжди містять креслення.</p>
  `:''}
  <p>Натисніть назву проєкту вгорі, щоб переглянути збережені плани, створити новий проєкт, зробити копію або імпортувати JSON.</p>
  <p>Для імпортованих планів із відступами кнопки внизу наближають окремі зони. У меню сітки вмикаються відступи й висотні позначки з PDF. Це вихідні виміри, які не змінюються при переміщенні об’єктів.</p>
  <p><b>Сітка.</b> Клітинка дорівнює 10 × 10 см. Темніші лінії йдуть через 1 м. Коліщатко змінює масштаб навколо курсора, а жест двома пальцями — між дотиками. Кнопки «+» і «−» зберігають центр видимої області. Клавіша 0 вміщує весь план. Для переміщення затисніть пробіл або виберіть руку.</p>
  <p><b>Перегляд.</b> Наведіть курсор на об’єкт або торкніться його для деталей. Лінійка вимірює відстань між двома точками.</p>
  <p><b>Редагування.</b> Виберіть інструмент і позначте точки. Замкніть область натисканням на першу вершину або Enter. Рухайте об’єкти чи їхні маркери.</p>
  <p><b>Бібліотека.</b> Натисніть «+» і виберіть категорію або введіть частину назви. Пошук охоплює всю бібліотеку.</p>
  <p><b>Фото.</b> Виберіть об’єкт у режимі редагування, вставте адресу в поле «Посилання на фото» й натисніть Enter. Кнопка «Відкрити фото» відкриває посилання в новій вкладці. Щоб прибрати посилання, натисніть хрестик поруч із кнопкою.</p>
  <p><b>Колір.</b> Виберіть об’єкт у режимі редагування. Натисніть на відтінок або відкрийте «Власний колір». «Скинути» відновлює початкове забарвлення.</p>
  <p><b>Розмір дерева.</b> Виберіть мале або доросле дерево. Для яблуні та сливи є також старе. У властивостях поле «Розмір дерева» замінює діаметр і висоту типовими для цього розміру. Центр дерева залишається на місці.</p>
  <p><b>Доріжка (W).</b> Ведіть мишею із затиснутою кнопкою або пальцем. Відпустіть, щоб зберегти доріжку. Для точного контуру ставте точки й завершіть галочкою, подвійним натисканням або Enter. У властивостях можна змінити ширину, згладити вигини чи продовжити доріжку з потрібного кінця.</p>
  <p><b>Краї доріжки.</b> Зніміть позначку «Заокруглити початок» або «Заокруглити кінець», щоб зробити відповідний край прямим. Більший маркер позначає початок намальованої доріжки.</p>
  <p><b>Коло (C).</b> Потягніть від центра до краю або позначте їх по черзі. Для точного розміру натисніть у центрі, введіть діаметр у метрах і натисніть галочку або Enter. Змінюйте діаметр у властивостях або перетягуйте маркери на колі.</p>
  <p><b>Лінія (L).</b> Для прямої позначте два кінці. Для ламаної чи плавної лінії ставте точки й завершіть галочкою або Enter. Плавну лінію можна провести від руки. Щоб зігнути готовий відрізок, увімкніть «Згладити вигини» й потягніть точку посередині.</p>
  <p><b>Видалення точки.</b> Під час побудови або на вибраному об’єкті натисніть проміжний маркер, а потім «Видалити точку», Delete або Backspace. Якщо під час побудови жодну точку не вибрано, Backspace прибере останню. Ctrl або ⌘ + Z повертає точку.</p>
  <p><b>Дорога.</b> Виберіть «+» → «Дороги й покриття» → «Дорога». Позначте дві або більше точок осі й натисніть Enter або галочку. Початкова ширина — 6 м. У властивостях можна змінити її та вимкнути осьову розмітку.</p>
  <p><b>Червона лінія.</b> Виберіть «+» → «Креслення та межі» → «Червона лінія» й позначте точки по черзі. Завершіть подвійним натисканням, галочкою або Enter. Усі відрізки утворюють один об’єкт.</p>
  <p>Під час редагування довжини сторін показано в метрах. Виберіть об’єкт для детальних вимірів. Розміри оновлюються під час зміни форми. Їх можна приховати в меню сітки.</p>
  <p>У режимі редагування виберіть об’єкт і натисніть стрілку для переміщення на 10 см. Shift зі стрілкою переміщує на 1 м.</p>
  <p>Esc — скасувати побудову. Delete — видалити. Ctrl або ⌘ + Z — скасувати зміну.</p>
  <p><b>Збереження.</b> Кожен план зберігається автоматично в цьому браузері. Для ручного збереження натисніть Ctrl або ⌘ + S. Для резервної копії або перенесення використовуйте «Експорт» → «Проєкт JSON».</p>`);
function exportTimestamp(date=new Date()){
  const pad=n=>String(n).padStart(2,'0');
  const day=[date.getFullYear(),date.getMonth()+1,date.getDate()].map(pad).join('-');
  const time=[date.getHours(),date.getMinutes(),date.getSeconds()].map(pad).join('-');
  return day+'_'+time;
}
function download(blob,ext){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  const suffix=ext==='json'?'_'+exportTimestamp():'';
  a.download=project.name+suffix+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
async function exportImage(png){
  const svg=plan.cloneNode(true),k=Math.min(90,3100/Math.max(project.w,project.h));
  const width=Math.ceil(k*project.w)+240,height=Math.ceil(k*project.h)+240;
  svg.setAttribute('width',width);svg.setAttribute('height',height);
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  svg.setAttribute('font-family','Arial,sans-serif');
  svg.querySelector('#world').setAttribute('transform',`translate(120 120) scale(${k})`);
  svg.querySelector('#overlay').remove();
  svg.querySelector('#paper').remove();
  svg.querySelectorAll('.editGrid').forEach(el=>el.remove());
  svg.insertAdjacentHTML('beforeend',`<g transform="translate(56 54)" fill="#263f32">
    <text y="-29" font-size="20" text-anchor="middle">Пн</text>
    <path transform="rotate(${northAngle()})" d="M0 -23L-15 20L0 11L15 20Z"/></g>`);
  if(sitePlan()){
    svg.insertAdjacentHTML('beforeend',`<g fill="#263f32" font-size="28">
      <text x="${width/2}" y="72" text-anchor="middle">${esc(project.name)}</text>
      <text x="${width/2}" y="${height-45}" text-anchor="middle" font-size="22">Контури орієнтовні${surveyVisible()||showLevels?' · Виміри з вихідного плану':''}</text></g>`);
  }
  const old=s;s=k/2;
  svg.querySelector('#labels').innerHTML=showNames?sitePlan()?siteLabels():project.objects.filter(o=>!o.hidden&&o.kind!=='text'&&o.showLabel!==false).map(label).join(''):'';
  svg.querySelector('#dimensions').innerHTML=sitePlan()?surveyMarks():showSize?dimension(project.w,0,-60/k,0)+dimension(project.h,-60/k,project.h,-90):'';
  s=old;
  const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'});
  if(!png)return download(blob,'svg');
  const src=URL.createObjectURL(blob);
  try{
    const img=new Image();img.src=src;await img.decode();
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    canvas.getContext('2d').drawImage(img,0,0);
    canvas.toBlob(file=>file?download(file,'png'):toast('Не вдалося зберегти PNG'));
  }catch{toast('Помилка створення PNG. Спробуйте SVG.')}
  finally{URL.revokeObjectURL(src)}
}
$('export').onclick=()=>popup($('export'),[
  ['FileJson','Проєкт JSON',()=>download(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}),'json')],
  ['Image','Зображення PNG',()=>exportImage(true)],
  ['FileCode2','Креслення SVG',()=>exportImage(false)]
]);
document.addEventListener('keydown',e=>{
  if(dialog.open)return;
  if(sceneSession){
    if(sceneHost.shadowRoot?.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){
      if(!menu.hidden)menu.hidden=true;
      else showPlan();
      e.preventDefault();
    }else if((e.ctrlKey||e.metaKey)&&e.code==='KeyS'){
      e.preventDefault();manualSave();
    }
    return;
  }
  if(e.target.id==='photoUrl'&&(e.key==='Enter'||e.key==='Escape')){
    e.preventDefault();
    if(e.key==='Escape'){
      e.target.value=byId(selected).photoUrl||'';
      syncPhoto(e.target.value);
    }
    e.target.blur();return;
  }
  if(e.key==='Enter'&&e.target.matches('#details input[name=rotation],#details input[name=heightM],#details input[name=roofRiseM]')){
    e.preventDefault();e.target.blur();return;
  }
  if(e.key==='Escape'){
    if(e.target.matches('#details input[type=number]')){
      e.preventDefault();
      e.target.value=e.target.dataset.initial??e.target.defaultValue;
      if(e.target.name==='heightM'||e.target.name==='roofRiseM'){
        $(e.target.name==='heightM'?'heightError':'roofError').hidden=true;
        syncRoof(byId(selected));
        e.target.setCustomValidity('');
        e.target.removeAttribute('aria-invalid');
      }
      resetPreview();
      e.target.blur();
      return;
    }
    if(!menu.hidden){menu.hidden=true;return}
    stopDrag(true);
    if(pointIndex!=null){pointIndex=null;drawOverlay();return}
    if(tool!=='select')setTool('select');else select(null);
    return;
  }
  if(drag)return;
  if((e.ctrlKey||e.metaKey)&&e.code==='KeyS'){
    e.preventDefault();manualSave();return;
  }
  if(e.target.matches('input,textarea,select,[contenteditable]')||!menu.hidden)return;
  if(e.ctrlKey||e.metaKey){
    if(edit&&['KeyZ','KeyY'].includes(e.code)){e.preventDefault();travel(e.code==='KeyZ'&&!e.shiftKey)}
    if(edit&&e.code==='KeyD'&&selected){e.preventDefault();duplicate()}
    return;
  }
  const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(direction&&edit&&tool==='select'&&selected&&!e.altKey&&!space){
    e.preventDefault();
    const o=byId(selected);
    if(!o||o.hidden)return;
    const before=copy(project),step=e.shiftKey?1:.1;
    move(o,direction[0]*step,direction[1]*step);
    // Holding a key down should undo as one movement.
    if(e.repeat&&undo.length&&!redo.length)save();
    else record(before);
    clearHover();
    redrawObject(o);
    return;
  }
  if(e.code==='Space'&&!e.repeat){e.preventDefault();space=true;plan.classList.add('panning')}
  if(e.code==='Enter'&&drawingPoints()&&e.target!==$('removePoint')){e.preventDefault();finishDrawing()}
  if(e.key==='Delete'||e.key==='Backspace'){
    e.preventDefault();
    if(e.repeat)return;
    if(pointIndex!=null)return removePoint();
    if(drawingPoints()){
      if(draft.length>(walkExtension?1:0)){
        place.last=null;
        changeDraft(draft.slice(0,-1));
      }
    }else if(draft.length){
      draft.pop();
      instruction();drawOverlay();
    }else removeSelected();
  }
  if(e.key==='0')fit();
  const keys={KeyV:'select',KeyH:'hand',KeyM:'ruler',...(edit?{KeyL:'line',KeyW:'walk',KeyA:'area',KeyT:'text',KeyR:'rect',KeyC:'circle'}:{})};
  if(keys[e.code])setTool(keys[e.code]);
});
function releaseSpace(){space=false;plan.classList.toggle('panning',tool==='hand')}
window.addEventListener('keyup',e=>{if(e.code==='Space')releaseSpace()});
window.addEventListener('blur',()=>{pointers.clear();stopDrag(true);releaseSpace()});
narrow.onchange=()=>hidePanel(mobile());
new ResizeObserver(()=>{
  layout();
  if(!menu.hidden&&menu.classList.contains('catalog')&&popup.anchor?.isConnected)positionPopup(popup.anchor);
  else menu.hidden=true;
}).observe(stage);
$('zones').onclick=e=>{if(e.target.dataset.zone)focusSite(e.target.dataset.zone)};
$('wind').onclick=windRose;
materialDefs();setMode(false);hidePanel(mobile());render();
if(!storageError)save(false);
else{projects.set(activeId,{plan:project,updated:Date.now()});$('status').innerHTML=icon('CloudOff')+'<span>Не збережено</span>';toast('Локальне сховище недоступне. Зробіть копію у форматі JSON.')}
