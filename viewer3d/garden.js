import { Color, Group, IcosahedronGeometry, InstancedMesh, Object3D } from 'three';
import { parts, shade } from './parts.js';

const tau=2*Math.PI,soil=0x68452e,timber=0xae7140;
function ball(p,color,x,y,z,r,h=r){
  p.add(new IcosahedronGeometry(r).scale(1,h/r,1),color,x,y,z);
}

// One shared template and a single draw call per repeated planting. All
// instances belong to the parent plan object, including decorative crowns.
function repeat(group,cache,name,color,template,placements){
  if(!placements.length)return;
  const key=name+':'+color;
  if(!cache.has(key)){
    const p=parts();
    template(p,color);
    cache.set(key,p.build());
  }
  const {geometry,material}=cache.get(key);
  const plants=new InstancedMesh(geometry,material,placements.length);
  plants.name=name;
  plants.castShadow=plants.receiveShadow=true;
  const pose=new Object3D();
  placements.forEach(([x,y,z,r,h,angle=0,tint=1],i)=>{
    pose.position.set(x,y,z);
    pose.scale.set(r,h,r);
    pose.rotation.y=angle;
    pose.updateMatrix();
    plants.setMatrixAt(i,pose.matrix);
    plants.setColorAt(i,new Color(tint,tint,tint));
  });
  group.add(plants);
}

function greens(p,color){
  for(let i=0;i<8;i++){
    const a=i*2.4;
    const g=new IcosahedronGeometry(1).scale(.27,.45,.25).rotateX(.98)
      .translate(0,.39,.46).rotateY(a);
    p.add(g,shade(color,[1,1.42,.77][i%3]));
  }
  ball(p,shade(color,1.55),0,.6,0,.46,.43);
}
function flowers(p,color){
  ball(p,0x488242,0,.31,0,.91,.32);
  for(let i=0;i<5;i++){
    const a=i*2.4,r=i===4?.08:.54,x=r*Math.cos(a),z=r*Math.sin(a),y=.72+i*.052;
    p.cylinder(0x3f7739,.036,y,x,y/2,z,.031,5);
    const tint=i===3?0xffdad0:shade(color,1+i*.17);
    for(let j=0;j<5;j++){
      ball(p,tint,x+.18*Math.sin(j*tau/5),y,z+.18*Math.cos(j*tau/5),.16,.09);
    }
    ball(p,0xffc74c,x,y+.062,z,.144,.095);
  }
}

function planters(group,cache,{kind,color,shape}){
  const multi=kind==='beds',flower=kind==='flower';
  const w=multi?6.4:shape.width,d=multi?5.4:shape.depth;
  const p=parts(),crops=[];
  const y=multi?.24:flower?.145:.53;
  if(multi){
    p.box(0xe2d8bd,w,.055,d,0,.0275,0);
    group.scale.set(shape.width/w,1,shape.depth/d);
  }
  for(let i=0;i<(multi?6:1);i++){
    const x=multi?.34+i%3*2.02+.84-w/2:0;
    const z=multi?.33+Math.floor(i/3)*2.57+1.085-d/2:0;
    const width=multi?1.68:w,depth=multi?2.17:d;
    const rim=Math.min(.064,width*.12,depth*.12);
    const rows=kind==='raised'?3:1;
    for(let j=0;j<rows;j++){
      p.box(j%2?0x936035:timber,width,y/rows-.009,depth,x,(j+.5)*y/rows,z);
    }
    p.box(soil,width-2*rim,.032,depth-2*rim,x,y,z);
    for(const sign of [-1,1]){
      p.box(0xdb9e65,rim,.065,depth,x+sign*(width-rim)/2,y,z);
      p.box(0xdb9e65,width-2*rim,.065,rim,x,y,z+sign*(depth-rim)/2);
    }
    const nx=multi?3:Math.min(12,Math.max(1,Math.floor(width/.34)));
    const nz=multi?4:Math.min(24,Math.max(1,Math.floor(depth/.34)));
    const radius=multi?(i%2?.185:.222):Math.min(.21,(width-2*rim)/nx*.5,(depth-2*rim)/nz*.5);
    for(let j=0;j<nx*nz;j++){
      const cx=x-width/2+(multi?.36+j%3*.48:(j%nx+.5)*width/nx);
      const cz=z-depth/2+(multi?.36+Math.floor(j/3)*.48:(Math.floor(j/nx)+.5)*depth/nz);
      crops.push([cx,y,cz,radius,radius*(flower?1.8:1.23),j*.73,.9+(j%4)*.09]);
      if(multi&&(i===2||i===3))ball(p,0xff9429,cx-.05,y+.25,cz-.04,.067);
    }
  }
  group.add(p.build());
  repeat(group,cache,flower?'flowers':'vegetables',color,flower?flowers:greens,crops);
  group.userData.height=y+.5;
}

function compost(group,{color,shape}){
  const p=parts();
  for(const s of [-1,1]){
    for(const t of [-1,1])p.box(shade(color,.62),.125,1.14,.125,s*.785,.57,t*1.135);
    for(let i=0;i<7;i++){
      const tint=shade(color,1+i%2*.22);
      p.box(tint,.064,.117,2.22,s*.812,.104+i*.15,0);
      p.box(tint,1.46,.117,.064,0,.104+i*.15,s*1.16);
    }
  }
  p.box(0x503527,1.49,.76,2.14,0,.38,0);
  for(let i=0;i<52;i++){
    const a=i*2.4,r=Math.sqrt((i+.5)/52);
    ball(p,[0x69412b,0x906238,0x939949,0x4c3825][i%4],
      .59*Math.cos(a)*r,.97-.2*r,.91*Math.sin(a)*r,.19,.112);
  }
  group.add(p.build());
  group.scale.set(shape.width/1.7,1,shape.depth/2.4);
  group.userData.height=1.14;
}

function vineBush(p,color){
  p.cylinder(0x734928,.11,1,0,.5,0,.062,6);
  for(let i=0;i<8;i++){
    const a=i*2.4;
    ball(p,shade(0x659538,.78+.22*(i%4)),.41*Math.sin(a),.48+i*.065,.4*Math.cos(a),.58,.115);
  }
  for(const s of [-1,1])for(let j=0;j<5;j++)
    ball(p,shade(color,1+.16*(j%3)),.2*Math.sin(j*2),.61-j*.044,s*.81,.136,.037);
}
function trellis(group,cache,{shape,color}){
  const [[,a],[,b]]=shape.commands;
  const dx=b[0]-a[0],dz=b[2]-a[2],length=Math.hypot(dx,dz);
  const at=(t,y)=>[a[0]+dx*t,y,a[2]+dz*t];
  const p=parts(),bushes=[];
  const posts=Math.min(128,Math.max(1,Math.ceil(length/3)));
  for(let i=0;i<=posts;i++)p.cylinder(0x967352,.058,1.67,...at(i/posts,.835),.052,8);
  for(const y of [.59,1.06,1.54])p.rod(0x586561,at(0,y),at(1,y),.018);
  const radius=Math.min(.19,length/(shape.count-1)*.48);
  for(let i=0;i<shape.count;i++)bushes.push([...at(i/(shape.count-1),0),radius,1.55,-Math.atan2(dz,dx),1-.07*(i%3)]);
  group.add(p.build());
  repeat(group,cache,'vineBush',color,vineBush,bushes);
  group.userData.height=1.72;
}

function hedge(p,color){
  for(let i=0;i<6;i++){
    const a=i*tau/6;
    ball(p,shade(color,1+(i%3)*.28),.42*Math.sin(a),.36,.42*Math.cos(a),.57,.37);
  }
  ball(p,shade(color,1.58),0,.59,0,.68,.47);
}
function border(group,cache,{shape,color}){
  // Corresponds to the eleven rows of garden.borderPlants in the SVG library.
  let seed=14;
  const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  const bushes=[];
  function chain(x,z,dx,dz,n,r){
    for(let i=0;i<n;i++){
      const type=Math.floor(rand()*6);
      const cx=x+dx*i+rand()*.28,cz=z+dz*i+rand()*.28;
      const size=Math.min(r*(.62+rand()*.54),cx,30-cx,cz,20-cz);
      bushes.push([cx-15,0,cz-10,size,size*1.37,i*.76,.85+.11*type]);
    }
  }
  chain(.5,.56,.59,0,49,.62);chain(.48,1.15,0,.55,22,.53);
  chain(29.3,.7,0,.57,33,.48);chain(15.7,19.28,.53,0,26,.51);
  chain(6.37,19.23,.52,0,7,.59);chain(7,1.42,.6,0,9,.46);
  chain(20.5,1.7,.58,.09,13,.55);chain(1.25,4.9,0,.5,7,.68);
  chain(19.1,18.15,.55,0,4,.66);chain(7.04,12.64,.56,0,6,.45);
  chain(13.65,12.7,.53,0,6,.48);
  repeat(group,cache,'borderPlants',color,hedge,bushes);
  group.scale.set(shape.width/30,1,shape.depth/20);
  group.userData.height=1.25;
}

// Minimum distance to every edge, including concave notches. A canopy fits
// only when its entire horizontal bounding disc lies in the polygon.
function clearance(points,x,z){
  let inside=false,best=Infinity;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[j],[c,d]=points[i];
    const dx=c-a,dz=d-b;
    if((b>z)!==(d>z) && x<a+(z-b)*dx/dz)inside=!inside;
    const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
    best=Math.min(best,(x-a-t*dx)**2+(z-b-t*dz)**2);
  }
  return inside?Math.sqrt(best):0;
}
function woodlandTree(p,color){
  p.cylinder(0x6e4a2f,.088,.63,0,.315,0,.04,7);
  for(let i=0;i<8;i++){
    const a=i*tau/8;
    ball(p,shade(color,1+(i%3)*.32),.44*Math.sin(a),.56+(i%2)*.1,.44*Math.cos(a),.55,.27);
  }
  ball(p,shade(color,1.71),0,.76,0,.73,.28);
}
function forest(item,cache,footprint){
  const floor=footprint(item);
  if(floor.userData.invalidContour)return floor;
  const group=new Group();
  group.add(floor);
  floor.material.color.multiplyScalar(.68);
  const a=(item.forestRotation||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
  const points=item.shape.points.map(([x,,z])=>{
    const u=x*c+z*s,v=z*c-x*s;
    left=Math.min(left,u);right=Math.max(right,u);
    top=Math.min(top,v);bottom=Math.max(bottom,v);
    return [u,v];
  });
  if(points[0][0]===points.at(-1)[0] && points[0][1]===points.at(-1)[1])points.pop();
  // Bound both work and draw count on large surveys. Use the local axes of
  // the original polygon, so translation and rotation keep the same trees.
  const width=right-left,depth=bottom-top;
  const pitch=Math.max(.34,Math.min(2.25,Math.min(width,depth)*.252),Math.max(width,depth)/32,Math.sqrt(width*depth/360));
  const nx=Math.max(1,Math.round(width/pitch)),nz=Math.max(1,Math.round(depth/pitch));
  const trees=[];
  let seed=913;
  const rand=()=>(seed=seed*16807%2147483647)/2147483647;
  let height=0;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const u=left+(i+.5+(rand()-.5)*.35)*width/nx;
    const v=top+(j+.5+(rand()-.5)*.35)*depth/nz;
    const r=Math.min(clearance(points,u,v)*.99,pitch*(.88+rand()*.34),3.6);
    if(r<Math.min(.24,pitch*.24))continue;
    const h=r*(2.05+rand()*1.05);
    trees.push([u*c-v*s,0,u*s+v*c,r,h,rand()*tau-a,.73+rand()*.52]);
    height=Math.max(height,h*1.05);
  }
  repeat(group,cache,'forest',item.color,woodlandTree,trees);
  group.userData.height=height;
  return group;
}

export function gardenModel(item,cache,footprint){
  // An orchard is a planting zone. The plan already lists its trees.
  if(item.kind==='orchard')return footprint(item);
  if(item.kind==='forest')return forest(item,cache,footprint);
  const group=new Group();
  if(item.kind==='vine')trellis(group,cache,item);
  else{
    group.position.fromArray(item.bounds.center);
    if(item.kind==='borderPlants')border(group,cache,item);
    else if(item.kind==='compost')compost(group,item);
    else planters(group,cache,item);
  }
  return group;
}
