import {
  BoxGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial,
  Shape, ShapeGeometry, TubeGeometry, Vector3
} from 'three';
import { groundMaterial } from './materials.js';

// The editor's rectangular symbols use a local frame, polygons absolute plan vertices.
function rectangle(w,d,r=0) {
  const x=w/2,y=d/2;
  const s=new Shape();
  s.moveTo(-x+r,-y);
  s.lineTo(x-r,-y);
  if(r) s.quadraticCurveTo(x,-y,x,-y+r);
  s.lineTo(x,y-r);
  if(r) s.quadraticCurveTo(x,y,x-r,y);
  s.lineTo(-x+r,y);
  if(r) s.quadraticCurveTo(-x,y,-x,y-r);
  s.lineTo(-x,-y+r);
  if(r) s.quadraticCurveTo(-x,-y,-x+r,-y);
  return s;
}

function topShape(shape,points) {
  if(points) return new Shape(points);
  if(shape.type==='rectangle') return rectangle(shape.width,shape.depth);
  const ellipse=new Shape();
  ellipse.absellipse(0,0,shape.width/2,shape.depth/2,0,Math.PI*2);
  return ellipse;
}

function slab(group,shape,material,height,order,thickness=0) {
  const geometry=thickness ? new ExtrudeGeometry(shape,{
    depth:thickness,bevelEnabled:false,curveSegments:8
  }) : new ShapeGeometry(shape,32);
  const mesh=new Mesh(geometry,material);
  mesh.rotation.x=-Math.PI/2;
  mesh.position.y=height-thickness;
  mesh.renderOrder=order;
  mesh.receiveShadow=true;
  group.add(mesh);
  return mesh;
}

function ring(outer,inner) {
  outer.holes.push(inner);
  return outer;
}

function waterCap(group,shape,cache,color,level,order) {
  const material=groundMaterial(cache,'water',color);
  const mesh=slab(group,shape,material,level,order);
  mesh.name='water';
  // A soft light gradient across the cap, independent of the repeating ripples.
  const geometry=mesh.geometry;
  geometry.computeBoundingBox();
  const {min,max}=geometry.boundingBox;
  const position=geometry.attributes.position,colors=[];
  for(let i=0;i<position.count;i++) {
    const u=(position.getX(i)-min.x)/(max.x-min.x);
    const v=(position.getY(i)-min.y)/(max.y-min.y);
    const light=.67+.35*u+.31*(1-v);
    colors.push(light,light,light);
  }
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3));
  material.vertexColors=true;
}

// The pool symbol in garden.js has a 35 cm surround beyond the nominal
// 6.5 × 4.2 m rectangle. Scale the two axes exactly as the SVG does.
function pool(group,w,d,color,cache,level,order) {
  const sx=w/6.5,sz=d/4.2,scale=Math.min(sx,sz,1);
  const deck=rectangle(7.2*sx,4.9*sz,.12*scale);
  const rim=rectangle(w,d,.4*scale);
  const water=rectangle(5.94*sx,3.64*sz,.23*scale);
  // A separate inner path keeps the water cap free of holes.
  slab(group,ring(deck,rectangle(w,d,.4*scale)),groundMaterial(cache,'boards','#deb586'),level+.06,order+1,.06);
  slab(group,ring(rim,rectangle(5.94*sx,3.64*sz,.23*scale)),groundMaterial(cache,null,'#fff6e3'),level+.13,order+2,.13);
  waterCap(group,water,cache,color,level+.025,order);

  const steel=new MeshStandardMaterial({color:0xcedde1,metalness:.22,roughness:.36});
  const ladder=new Group();
  ladder.position.set(2.125*sx,level+.13,-d/2+.1*sz);
  ladder.scale.setScalar(scale);
  for(const x of [-.275,.275]) {
    const path=new CatmullRomCurve3([
      new Vector3(x,0,0),new Vector3(x,.4,0),new Vector3(x,.54,.2),
      new Vector3(x,.4,.4),new Vector3(x,-.1,.4)
    ]);
    ladder.add(new Mesh(new TubeGeometry(path,16,.032,8,false),steel));
  }
  for(const y of [.025,.22]) {
    const step=new Mesh(new BoxGeometry(.55,.035,.085),steel);
    step.position.set(0,y,.4);
    ladder.add(step);
  }
  group.add(ladder);
}

function parkingMark(group,w,d,level,order,cache) {
  const symbol=new Shape();
  symbol.moveTo(-.32,-.5);
  symbol.lineTo(-.14,-.5);
  symbol.lineTo(-.14,-.12);
  symbol.lineTo(.04,-.12);
  symbol.bezierCurveTo(.51,-.12,.51,.5,.04,.5);
  symbol.lineTo(-.32,.5);
  const hole=new Shape();
  hole.moveTo(-.14,.04);
  hole.lineTo(.04,.04);
  hole.bezierCurveTo(.26,.04,.26,.34,.04,.34);
  hole.lineTo(-.14,.34);
  const mark=slab(group,ring(symbol,hole),groundMaterial(cache,null,'#fffdf2'),level+.002,order+1);
  mark.scale.setScalar(Math.min(1.35,w*.42,d*.36));
}

export function ground(item,points,cache,order,level) {
  const {kind,color,shape,bounds}=item;
  const group=new Group();
  const {width:w,depth:d}=shape;
  if(!points) group.position.set(bounds.center[0],0,bounds.center[2]);
  if(kind==='pool') {
    pool(group,w,d,color,cache,level,order);
  } else if(kind==='pond') {
    const edge=Math.min(.085,w*.045,d*.045);
    const inside=()=>rectangle(w-edge*2,d-edge*2,edge*.6);
    const bank=ring(rectangle(w,d,edge),inside());
    slab(group,bank,groundMaterial(cache,'concrete','#829b92'),level+.045,order+1,.045);
    waterCap(group,inside(),cache,color,level,order);
  } else if(kind==='dugout') {
    waterCap(group,new Shape(points),cache,color,level,order);
  } else {
    const finish=kind==='concrete' || kind==='parking' ? kind : 'paving';
    slab(group,topShape(shape,points),groundMaterial(cache,finish,color),level,order,level).name=finish;
    if(kind==='parking')parkingMark(group,w,d,level,order,cache);
  }
  return group;
}
