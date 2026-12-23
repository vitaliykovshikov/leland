import { CylinderGeometry, IcosahedronGeometry, Quaternion, Vector3 } from 'three';
import { parts, shade } from './parts.js';

const tau=Math.PI*2;
const wood=0x765039,up=new Vector3(0,1,0);
const radial=(a,r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];

// All heights are indicative. Model.js fits the canopy to the plan diameter.
const heights={
  tree:d=>Math.min(10,1.4+d),shrub:d=>Math.min(1.8,.2+d*.68),
  apple:d=>Math.min(6,.9+.83*d),cherry:d=>Math.min(7,1.15+.87*d),
  birch:d=>Math.min(17,1.9+1.7*d),spruce:d=>Math.min(15,.85+1.9*d),
  currant:d=>Math.min(2,.22+.7*d),lavender:d=>Math.min(1,.15+.6*d)
};
export const plantHeight=({species,kind,shape})=>heights[species||kind](Math.max(shape.width,shape.depth));

function branch(p,start,end,r,color=wood){
  const axis=new Vector3(...end).sub(new Vector3(...start));
  const center=new Vector3(...start).lerp(new Vector3(...end),.5);
  p.add(new CylinderGeometry(r*.53,r,axis.length(),9),color,...center,
    new Quaternion().setFromUnitVectors(up,axis.normalize()));
}
function tuft(p,color,pos,r,h=r,tilt=0,detail=0){
  p.add(new IcosahedronGeometry(r,detail).rotateY(tilt).scale(1,h/r,1),color,...pos);
}

function tree(p,color){
  branch(p,[0,0,0],[0,4.8,0],.32);
  const palette=[1,1.35,.82,1.15,1.52].map(k=>shade(color,k));
  for(let i=0;i<15;i++){
    const angle=i*2.4,r=i<8?2.05:i<14?1.45:0;
    const center=[r*Math.sin(angle),4.05+i*.18+.31*Math.cos(i*3),r*Math.cos(angle)];
    branch(p,[0,1.65+i*.14,0],center,.15);
    const crown=new IcosahedronGeometry(1.53,1).scale(1,1.08,.95).rotateX(angle).rotateY(i);
    p.add(crown,palette[i%5],...center);
  }
}
function shrub(p,color){
  for(let i=0;i<7;i++){
    const a=i*Math.PI/3,r=i===6?0:.26;
    tuft(p,shade(color,.85+(i%3)*.15),[r*Math.sin(a),r?.21:.42,r*Math.cos(a)],.27,.27,a,1);
  }
}

function fruitTree(p,color,blossoms){
  const trunk=blossoms?0x603930:wood;
  branch(p,[0,0,0],[0,2.35,0],.18,trunk);
  for(let i=0;i<13;i++){
    const a=i*2.4,outer=i<8;
    const r=outer?1.19:.57;
    const y=(outer?2.32:3.16)+.17*Math.cos(i*3);
    const center=radial(a,r,y);
    branch(p,[0,outer?1.02:1.5,0],center,.094,trunk);
    const tint=shade(color,[1,.87,1.22,1.38,.75][i%5]);
    if(blossoms && i%3!==0)tint.lerp(shade(0xffb6cd,1),.48);
    tuft(p,tint,center,.94,blossoms?.68:.86,i,1);
    // Fruit or blossom clusters on the outer and upper faces of each lobe.
    for(let j=0;j<(blossoms?6:3);j++){
      const b=a+(j%3-1)*.92,e=j<3?(j-1)*.61:1.14;
      const x=center[0]+.91*Math.cos(e)*Math.cos(b),z=center[2]+.91*Math.cos(e)*Math.sin(b);
      const h=y+(blossoms?.66:.83)*Math.sin(e);
      if(blossoms){
        for(let k=0;k<3;k++)tuft(p,k===0?0xff91b5:0xffebef,[x+.081*Math.sin(k*2.1),h+k*.035,z+.081*Math.cos(k*2.1)],.113);
      }else{
        tuft(p,j===2?0xff7026:0xe33221,[x,h,z],.125,.138,i);
        tuft(p,0xb0cd48,[x+.04,h+.119,z],.072,.036);
      }
    }
  }
  tuft(p,blossoms?0xffccd8:shade(color,1.34),[0,3.54,0],.74,.57,0,1);
}
function birch(p,color){
  const bark=0xfff8dc;
  branch(p,[0,0,0],[0,7.4,0],.19,bark);
  for(let i=0;i<16;i++){
    const a=i*2.41;
    tuft(p,0x514e45,radial(a,.17-i*.004, .22+i*.28),.093,.05,i);
  }
  for(let i=0;i<15;i++){
    const a=i*2.4,y=4.1+i*.32,r=1.52-i*.062;
    const tip=radial(a,r,y);
    branch(p,[0,y-1.65,0],tip,.066,bark);
    tuft(p,shade(color,1+(i%4)*.23),tip,.74,1.27,i,1);
    for(const s of [-1,1]){
      const drop=radial(a+s*.26,r+.42,y-.68);
      branch(p,tip,drop,.022,0x967956);
      tuft(p,shade(color,s>0?.85:1.22),drop,.39,.98,i);
    }
  }
  tuft(p,shade(color,1.5),[0,9,0],.93,1.52,.5,1);
}
function spruce(p,color){
  p.cylinder(wood,.14,5,0,2.5,0,.075,9);
  for(let layer=0;layer<7;layer++){
    const y=.81+layer*.91,r=1.84-layer*.208,h=layer===6?1.37:2.08;
    const tint=shade(color,.72+.14*layer);
    // A scalloped skirt of boughs, with tips drooping at different heights.
    const ring=Array.from({length:24},(_,i)=>radial(i*tau/24+layer*.29,
      r*(i%2?.64:1-.064*Math.cos(i*3)),y+(i%2?.34:0)+.09*Math.sin(i*7)));
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length];
      p.panel(shade(tint,i%2?1:.83),[a,[0,y+h,0],b]);
      p.panel(shade(tint,.62),[a,b,[0,y+.08,0]]);
    }
  }
}
function currant(p,color){
  for(let i=0;i<11;i++){
    const a=i*2.4,y=.6+(i%3)*.13,r=i<8?.44:.17;
    const tip=radial(a,r,y);
    branch(p,[0,0,0],tip,.033);
    tuft(p,shade(color,1+(i%4)*.14),tip,.31,.33,i,1);
    if(i<8)for(let j=0;j<6;j++){
      const c=radial(a+.082*Math.sin(j*2),r+.285,y+.1-j*.058);
      tuft(p,j%2?0x352139:0x482e56,c,.057);
      tuft(p,0xc29fc7,[c[0],c[1]+.047,c[2]],.017);
    }
  }
}
function lavender(p,color){
  for(let i=0;i<35;i++){
    const a=i*2.4,r=.34*Math.sqrt((i+.3)/35),h=.64-r*.78+.045*Math.sin(i*3);
    const base=radial(a,r*.25,.012),tip=radial(a,r,h);
    branch(p,base,tip,.009,0x597950);
    tuft(p,shade(0x779565,1+i%3*.18),radial(a,r*.63,.13),.085,.15,i);
    for(let j=0;j<4;j++){
      tuft(p,shade(color,1+j*.19),radial(a,r*(.84+j*.055),h-.114+j*.038),.032-j*.002,.045,a);
    }
  }
}

const shapes={tree,shrub,apple:(p,c)=>fruitTree(p,c,false),cherry:(p,c)=>fruitTree(p,c,true),
  birch,spruce,currant,lavender};
export function plantModel({kind,species,color}){
  const p=parts();
  shapes[species||kind](p,color);
  return p.build();
}
