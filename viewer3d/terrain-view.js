import {
  BufferGeometry, CanvasTexture, DoubleSide, Float32BufferAttribute, LineBasicMaterial, LineLoop,
  Mesh, MeshBasicMaterial, PlaneGeometry, Points, PointsMaterial, Raycaster, Scene, SRGBColorSpace, Vector3
} from 'three';
import { terrainData } from './terrain.js';

const metres=n=>n.toLocaleString('uk-UA',{minimumFractionDigits:2,maximumFractionDigits:2})+' м';
const number=n=>n.toLocaleString('uk-UA',{maximumFractionDigits:1});
const palette=['#21699b','#49bba6','#f4ba53'];

function texture(w,h,paint){
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  paint(canvas.getContext('2d'));
  const map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;
  return map;
}

function surface(faces,low,high){
  const positions=[],uv=[];
  for(const {a,b,c} of faces){
    for(const p of [a,b,c]){
      positions.push(p.x,p.z-low,p.y);
      uv.push(high===low ? .5 : (p.z-low)/(high-low),.5);
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  const map=texture(256,1,ctx=>{
    const gradient=ctx.createLinearGradient(0,0,256,0);
    palette.forEach((color,i)=>gradient.addColorStop(i/2,color));
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,256,1);
  });
  return new Mesh(geometry,new MeshBasicMaterial({map,side:DoubleSide}));
}

export function terrainView(data,$,requestPaint){
  const {marks,faces,rings,area,covered,checks,skipped,low,high}=terrainData(data);
  const scene=new Scene();
  const base=new Mesh(new PlaneGeometry(data.sheet.width,data.sheet.depth),new MeshBasicMaterial({color:0xe0e6e3}));
  base.rotation.x=-Math.PI/2;
  base.position.y=-.05;
  scene.add(base);
  for(const ring of rings){
    const outline=new BufferGeometry().setFromPoints(ring.map(p=>new Vector3(p.x,-.025,p.y)));
    scene.add(new LineLoop(outline,new LineBasicMaterial({color:0x58716a})));
  }
  const relief=faces.length?surface(faces,low,high):null;
  if(relief)scene.add(relief);
  const positions=marks.map(p=>new Vector3(p.x,relief?p.z-low:0,p.y));
  let cursor;
  if(positions.length){
    const map=texture(64,64,ctx=>{
      for(const [r,color] of [[31,'#22473e'],[27,'white'],[16,'#153f37']]){
        ctx.fillStyle=color;
        ctx.beginPath();
        ctx.arc(32,32,r,0,2*Math.PI);
        ctx.fill();
      }
    });
    const dots=new Points(new BufferGeometry().setFromPoints(positions),
      new PointsMaterial({map,size:12,sizeAttenuation:false,transparent:true,depthTest:false,depthWrite:false}));
    cursor=new Points(new BufferGeometry().setFromPoints([new Vector3()]),
      new PointsMaterial({map,size:21,sizeAttenuation:false,transparent:true,depthTest:false,depthWrite:false}));
    cursor.visible=false;
    cursor.renderOrder=1;
    scene.add(dots,cursor);
  }

  $('terrainStats').textContent=relief ?
    'Покриття '+number(covered/area*100)+' % · '+number(covered)+' м²' :
    !data.survey.points?'Некоректні дані або понад 512 точок.':'Замало даних для поверхні. Основа плоска.';
  $('terrainMarks').textContent='Позначок у межах — '+marks.length+(skipped?' · пропущено '+skipped:'');
  $('terrainScale').hidden=!relief;
  $('terrainLow').textContent=metres(low);
  $('terrainHigh').textContent=metres(high);
  $('terrainRamp').style.background=low===high?palette[1]:'linear-gradient(to right,'+palette.join(',')+')';
  $('terrainCheck').textContent=checks.length?
    (checks.length===1?'Одна контрольна точка · різниця ':'Перевірено точок — '+checks.length+'. Середня абсолютна різниця ')+
    metres(checks.reduce((n,c)=>n+c.error,0)/checks.length)+'.':'Немає точок для перевірки.';
  $('terrainCheck').hidden=!relief;
  const reading=$('terrainReading');
  reading.textContent=relief?'Натисніть точку або кольорову ділянку':marks.length?'Натисніть точку, щоб побачити висоту':'';
  const ray=new Raycaster();
  function probe(point,camera,width,height){
    let best=14,index=-1;
    positions.forEach((v,i)=>{
      const p=v.clone().project(camera);
      const d=Math.hypot((p.x-point.x)*width,(p.y-point.y)*height)/2;
      if(Math.abs(p.z)<=1 && d<best){best=d;index=i}
    });
    if(!cursor)return;
    requestPaint();
    if(index>=0){
      cursor.visible=true;
      cursor.position.copy(positions[index]);
      reading.textContent='Позначка на плані · '+metres(marks[index].z);
      return;
    }
    ray.setFromCamera(point,camera);
    const hit=relief && ray.intersectObject(relief)[0];
    cursor.visible=!!hit;
    if(hit)cursor.position.copy(hit.point);
    reading.textContent=hit?'Оцінка між точками · '+metres(hit.point.y+low):'Тут немає даних про висоту';
  }
  return {scene,probe};
}
