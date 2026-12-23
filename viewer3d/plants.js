import speciesData from '../species.js';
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
export const plantHeight=({species,kind,shape})=>{
  const preset=speciesData[species],d=Math.max(shape.width,shape.depth);
  // Keep the original crown-to-height relation for resized legacy trees.
  return heights[species||kind]?.(d) ?? preset.height;
};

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

function rowan(p,color){
  branch(p,[0,0,0],[0,3.3,0],.16);
  for(let i=0;i<14;i++){
    const a=i*2.4,r=i<9?1.25:.55,h=3+.13*i+.14*Math.cos(i*3);
    const leaf=radial(a,r,h);
    branch(p,[0,1.2+i*.13,0],leaf,.09);
    tuft(p,shade(color,1+(i%4)*.15),leaf,.81,.76,a,1);
    for(let j=0;j<2;j++){
      const [x,y,z]=radial(a+(j-.5)*.45,r+.74,h-.13);
      for(let k=0;k<6;k++)tuft(p,k%2?0xf96517:0xce3820,
        [x+.12*Math.sin(k*2.4),y-k*.05,z+.12*Math.cos(k*2.4)],.095);
    }
  }
}

function evergreen(p,color,flat){
  if(!flat)branch(p,[0,0,0],[0,2.7,0],.085);
  for(let i=0;i<30;i++){
    const a=i*2.4,t=i/30;
    const r=flat?.88*Math.sqrt(1-t):.39*(1-t**2);
    const h=flat?.09+.11*t:.64+t*2.3;
    const tip=radial(a,r,h);
    if(flat)branch(p,[0,0,0],tip,.03);
    const g=new IcosahedronGeometry(1,1)
      .scale(flat?.32:.163,flat?.11:.55,flat?.164:.16)
      .rotateZ(flat?.09:.21).rotateY(-a);
    p.add(g,shade(color,1+(i%5)*.11),...tip);
  }
}

// Flowering shrubs share a scaffold. The flower heads range from low
// clusters to the tall, tapering panicles of lilac and hydrangea.
function flowering(p,color,key){
  const woody=key==='ninebark'||key==='dogwood';
  const foliage=woody?color:key==='peony'?0x38673d:0x54833b;
  const panicle=key==='lilac'||key==='hydrangea';
  const flower=woody?0xf9efe2:color;
  const count=key==='cinquefoil'?19:13;
  for(let i=0;i<count;i++){
    const a=i*2.4,t=(i+.5)/count,r=.62*Math.sqrt(1-t),h=.45+t*.43+.09*Math.sin(i*3);
    const tip=radial(a,r,h);
    branch(p,[0,0,0],tip,.026,key==='dogwood'?0xac3534:0x597335);
    tuft(p,shade(foliage,1+(i%5)*.13),tip,.31,.31,i,1);
    if(woody&&i%2)continue;
    const size=key==='peony'?.16:key==='hydrangea'?.14:key==='lilac'?.095:.08;
    const [x,y,z]=radial(a,r+.14,h+.27);
    const layers=panicle?3:1;
    for(let j=0;j<layers;j++){
      const s=size*(1-j*.27);
      for(let k=0;k<5;k++){
        const b=k*tau/5;
        tuft(p,shade(flower,1+(k%3)*.14),
          [x+s*.64*Math.cos(b),y+j*size*.87,z+s*.64*Math.sin(b)],s*.7,s*(panicle?.92:.48),k);
      }
    }
    if(!panicle)tuft(p,key==='peony'?shade(color,1.3):0xdda441,[x,y+size*.4,z],size*.57);
  }
}

function perennial(p,color,key){
  const hosta=key==='hosta',iris=key==='iris';
  for(let i=0;i<24;i++){
    const a=i*2.4,t=i/24;
    const length=iris?.38:.26,angle=(hosta?1.22:iris?.69:1.06)*(1-t*.75);
    const g=new IcosahedronGeometry(1,1).scale(iris?.016:.04,length,hosta?.139:iris?.033:.084)
      .rotateZ(-angle).rotateY(-a);
    p.add(g,shade(hosta?color:iris?0x568148:0x517848,1+i%4*.16),
      ...radial(a,length*Math.sin(angle),length*Math.cos(angle)));
  }
  if(hosta)return;
  for(let i=0;i<7;i++){
    const a=i*2.4,r=.34*Math.sqrt(1-i/7);
    const tip=radial(a,r,.79+.037*i+.04*Math.sin(i*3));
    branch(p,[0,0,0],tip,.012,0x56753d);
    const [x,y,z]=tip;
    for(let j=0;j<(iris?6:11);j++){
      const b=j*tau/(iris?6:11);
      const tilt=iris&&j%2?-1.04:.36;
      const petal=new IcosahedronGeometry(1).scale(.084,.026,iris?.054:.032).rotateZ(-tilt).rotateY(-b);
      p.add(petal,shade(color,1+j%3*.21),x+.08*Math.cos(b),y-.06*Math.sin(tilt),z+.08*Math.sin(b));
    }
    tuft(p,iris?0xffdd59:0xaa4e24,[x,y+.02,z],iris?.023:.053,.045);
  }
}

function orchardTree(p,color,key){
  const base=speciesData[key].base;
  const old=key.endsWith('Old'),young=key.endsWith('Young');
  const n=young?7:old?16:12;
  const trunk=old?.265:young?.078:.16;
  branch(p,[0,0,0],[old?.25:0,1.55,0],trunk);
  for(let i=0;i<n;i++){
    const a=i*2.4,t=i/n;
    const r=(old?1.67:young?.76:1.15)*Math.sqrt(1-t);
    const h=1.6+t*(base==='pear'?2.15:old?.96:1.48)+.14*Math.cos(i*4);
    const tip=radial(a,r,h);
    const fork=radial(a+.3,r*.56,h-.62);
    branch(p,[old?.12:0,.72+t*.6,0],fork,trunk*.55);
    branch(p,fork,tip,trunk*.36);
    const size=.61+.12*Math.cos(i*4);
    tuft(p,shade(color,1+i%4*.14),tip,size,size*(old?.76:1),i,1);
    for(let j=0;j<(young?1:3);j++){
      const b=a+(j-1)*.77;
      const [x,y,z]=radial(b,size*.96,j===2?.17:-.06).map((c,k)=>tip[k]+c);
      if(base==='magnolia'){
        for(let k=0;k<7;k++){
          const angle=k*tau/7;
          const g=new IcosahedronGeometry(1).scale(.103,.041,.051).rotateZ(.55).rotateY(-angle);
          p.add(g,k%2?0xffdae5:0xfff8f5,x+.08*Math.cos(angle),y,z+.08*Math.sin(angle));
        }
        tuft(p,0xe7ad4b,[x,y+.034,z],.046);
      }else if(base==='sweetCherry'){
        for(const side of [-1,1]){
          const drop=[x+.06*side,y-.14,z];
          branch(p,[x,y,z],drop,.008,0x6f6f33);
          tuft(p,side>0?0xbf1325:0x8d1028,drop,.067);
        }
      }else{
        const tint={pear:0xeed045,apple:0xee4424,peach:0xff9a47,plum:0x63318a}[base];
        tuft(p,tint,[x,y,z],.102,base==='plum'?.13:.105);
        if(base==='pear')tuft(p,0xcccc39,[x,y+.091,z],.067,.098);
      }
    }
  }
}

function conifer(p,color,key){
  const dense=speciesData[key].base==='conica';
  const levels=dense?9:7;
  branch(p,[0,0,0],[0,3.75,0],.09);
  if(!dense)tuft(p,shade(color,1.24),[0,3.72,0],.16,.36,0,1);
  for(let i=0;i<levels;i++){
    const t=i/levels,r=(1-t)*.94;
    const y=(dense?.22:.72)+t*(dense?3.6:3.2);
    if(dense)p.cylinder(shade(color,1+t*.3),r,1.05,0,y+.525,0,0,15);
    for(let j=0;j<9;j++){
      const a=j*tau/9+i*1.85;
      const tip=radial(a,r,y);
      if(!dense){
        branch(p,[0,y+.2,0],tip,.034);
        tuft(p,shade(color,1.13+t*.2),radial(a,.37*r,y+.18),.26*r,.18+r*.14,a);
      }
      const spray=new IcosahedronGeometry(1).scale(.36*r,.14+r*.15,.21*r).rotateZ(.24).rotateY(-a);
      p.add(spray,shade(color,1+(j%3)*.11+t*.15),...radial(a,.74*r,y+.09));
    }
  }
}

function berryBush(p,color,key){
  const fruits={elder:0x332437,viburnum:0xed3037,hazel:0xc89153,cotoneaster:0xd43821,pyracantha:0xff7823};
  const flat=key==='cotoneaster',nuts=key==='hazel';
  for(let i=0;i<14;i++){
    const a=i*2.4,t=i/14,r=.78*Math.sqrt(1-t),y=.35+t*(flat?.23:.84);
    const tip=radial(a,r,y);
    branch(p,[0,0,0],tip,.034);
    tuft(p,shade(color,1+(i%4)*.13),tip,.365,nuts?.54:.34,a,1);
    for(let k=0;k<(nuts?2:flat?4:key==='pyracantha'?12:7);k++){
      const [x,h,z]=radial(a,r+.32,y+.1);
      tuft(p,fruits[key],[x+.09*Math.cos(k*2.4),h-.019*k,z+.09*Math.sin(k*2.4)],nuts?.084:.052);
    }
  }
}

function climber(p,color,key){
  const flower=key.startsWith('wisteria'),small=key==='wisteriaSmall';
  for(let j=0;j<3;j++){
    let last=[0,0,0];
    for(let i=1;i<=9;i++){
      const t=i/9,a=j*tau/3+t*4;
      const tip=radial(a,.1+t*t*(small?.42:.62),t*1.8);
      branch(p,last,tip,.024);
      last=tip;
      const size=.095+t*.14;
      tuft(p,shade(flower?0x5d893d:color,1+i%4*.14),tip,size,size*.95,a,1);
      if(i<5||key==='veitchii')continue;
      const [x,h,z]=radial(a,Math.hypot(tip[0],tip[2])+size,tip[1]);
      if(key==='actinidia')tuft(p,0x92af47,[x,h-.09,z],.067,.098);
      else for(let k=0;k<(flower?8:5);k++){
        const radius=(flower?.092:.069)*(1-k*.083);
        tuft(p,flower?shade(color,1+k*.09):0x5c3977,
          [x+.03*Math.cos(k*2.4),h-.037-k*(flower?.066:.045),z+.03*Math.sin(k*2.4)],radius);
      }
    }
  }
}

function grass(p,color,key){
  const tall=key==='miscanthus';
  for(let i=0;i<53;i++){
    const a=i*2.4,r=.24+.71*(i%11)/10;
    let prev=[0,0,0];
    for(let k=1;k<=4;k++){
      const t=k/4,pt=radial(a,r*t*t,t*(1.31-r*.71)+.23*Math.sin(t*Math.PI));
      const side=radial(a+Math.PI/2,.034*(1-t*.7),0);
      const edge=(v,s)=>v.map((x,i)=>x+s*side[i]);
      p.panel(shade(color,1+i%4*.12),[edge(prev,-1),edge(prev,1),edge(pt,1),edge(pt,-1)]);
      prev=pt;
    }
    if(i>=(tall?13:19))continue;
    const tip=radial(a,r*(tall?.72:1),1.63-r*(tall?.43:.74));
    branch(p,[0,0,0],tip,.012,0x918146);
    const plume=new IcosahedronGeometry(1,1).scale(.06,tall?.265:.18,.058).rotateZ(-r*.54).rotateY(-a);
    p.add(plume,tall?0xeadbb3:0xc99664,...tip);
  }
}

function periwinkle(p,color){
  for(let i=0;i<31;i++){
    const a=i*2.4,r=.83*Math.sqrt(i/31);
    tuft(p,shade(color,1+i%4*.12),radial(a,r,.1),.21,.09,i);
    if(i%3)continue;
    const [x,y,z]=radial(a,r,.19);
    for(let j=0;j<5;j++)tuft(p,0x8979e7,[x+.071*Math.cos(j*tau/5),y,z+.071*Math.sin(j*tau/5)],.059,.024);
    tuft(p,0xfff4dd,[x,y+.01,z],.029);
  }
}

const shapes={tree,shrub,rowan,
  sweetCherry:orchardTree,plum:orchardTree,peach:orchardTree,pear:orchardTree,magnolia:orchardTree,
  larch:conifer,conica:conifer,elder:berryBush,viburnum:berryBush,hazel:berryBush,cotoneaster:berryBush,pyracantha:berryBush,
  wisteria:climber,wisteriaSmall:climber,actinidia:climber,veitchii:climber,grape:climber,
  miscanthus:grass,pennisetum:grass,periwinkle,thuja:(p,c)=>evergreen(p,c,false),juniper:(p,c)=>evergreen(p,c,true),
  lilac:flowering,hydrangea:flowering,cinquefoil:flowering,ninebark:flowering,dogwood:flowering,peony:flowering,
  iris:perennial,echinacea:perennial,hosta:perennial,apple:(p,c)=>fruitTree(p,c,false),cherry:(p,c)=>fruitTree(p,c,true),
  birch,spruce,currant,lavender};
export function plantModel({kind,species,color}){
  const p=parts();
  const shape=speciesData[species]?.base||species||kind;
  const draw=shape==='apple'&&species!=='apple'?orchardTree:shapes[shape];
  draw(p,color,species);
  return p.build();
}
