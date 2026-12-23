import { BoxGeometry, IcosahedronGeometry, TorusGeometry } from 'three';
import { shade } from './parts.js';

const wood=0xa66134,iron=0x394449,stone=0xd8c9aa,signs=[-1,1];

function grill(p,color) {
  for(const s of signs) {
    for(const t of signs)p.box(iron,.038,.74,.038,s*.36,.37,t*.17);
    p.box(color,.025,.23,.445,s*.422,.81,0);
    p.box(color,.86,.23,.024,0,.81,s*.209);
    p.box(iron,.04,.035,.33,s*.48,.88,0);
    for(const t of signs)p.box(iron,.065,.024,.025,s*.45,.88,t*.155);
    for(let i=-4;i<=4;i++)p.box(0x212024,.029,.025,.01,i*.085,.758,s*.222);
  }
  p.box(iron,.76,.03,.38,0,.21,0);
  p.box(0x302422,.83,.13,.43,0,.759,0);
  for(let i=0;i<18;i++) {
    p.add(new IcosahedronGeometry(.061),[0x4b3e3a,0xff8c37,0x6d4633,0xdd4922][i%4],
      (i%6-2.5)*.127,.85,(Math.floor(i/6)-1)*.11);
  }
  for(let i=-3;i<=3;i++) {
    const x=i*.108;
    p.rod(0xd7d7cd,[x,.936,-.245],[x,.936,.18],.009);
    p.box(wood,.032,.027,.12,x,.94,.19);
  }
}

function masonry(p,color,inner,y,h,count) {
  p.ring(color,.5,inner,y,h);
  for(let i=0;i<count;i++) {
    const a=i*2*Math.PI/count;
    const point=r=>[r*Math.sin(a),y+h,r*Math.cos(a)];
    p.rod(shade(color,.45),point(inner+.005),point(.494),.005);
  }
}

function firePit(p,color) {
  p.cylinder(shade(color,.64),.485,.16,0,.08,0);
  masonry(p,color,.35,.16,.13,12);
  p.cylinder(0x3c312d,.35,.04,0,.18,0);
  for(const s of signs)p.rod(wood,[-.24,.26+s*.03,s*.17],[.24,.26+s*.03,-s*.17],.055);
  for(const [x,z,h,tint] of [[-.11,-.04,.27,0xf37327],[.05,-.07,.42,0xff902a],[.1,.07,.2,0xe85115],[0,.07,.28,0xffdc67]])
    p.cylinder(tint,.087,h,x,.31+h/2,z,.008,6);
}

function birdFeeder(p,color) {
  p.cylinder(0x80512e,.052,1.42,0,.71,0);
  p.box(wood,.54,.036,.49,0,1.42,0);
  for(const s of signs) {
    p.box(wood,.54,.046,.025,0,1.456,s*.23);
    p.box(wood,.025,.046,.47,s*.255,1.456,0);
    for(const t of signs)p.box(wood,.032,.28,.032,s*.22,1.55,t*.119-.065);
    p.box(color,.6,.034,.235,0,1.727,s*.096-.063,s*.58);
  }
  for(let i=0;i<15;i++)p.add(new IcosahedronGeometry(.016),i%2 ? 0xf2c476 : 0xffedb0,
    (i%8-3.5)*.054,1.453,.115+.05*Math.floor(i/8));
}

function well(p,color) {
  for(let i=0;i<4;i++) {
    p.ring(shade(color, i%2 ? 1 : .87),.46,.34,i*.16,.152);
    for(let j=0;j<12;j++) {
      const a=(j+i*.5)*Math.PI/6;
      p.rod(shade(color,.42),[.458*Math.sin(a),i*.16,.458*Math.cos(a)],
        [.458*Math.sin(a),i*.16+.152,.458*Math.cos(a)],.006);
    }
  }
  masonry(p,color,.338,.64,.13,12);
  p.cylinder(0x2b7884,.34,.04,0,.24,0);
  for(const s of signs)p.box(wood,.09,.85,.113,s*.394,1.18,0);
  p.rod(wood,[-.45,1.4,0],[.45,1.4,0],.065);
  p.rod(0xedd497,[-.084,1.4,0],[.084,1.4,0],.084);
  p.rod(0xcc9c62,[0,1.4,.077],[0,.26,.077],.012);
  p.rod(iron,[.45,1.4,0],[.45,1.25,.126],.016);
  p.rod(wood,[.45,1.25,.126],[.35,1.25,.126],.025);
}

function fountain(p,color) {
  p.cylinder(0xafaa96,.46,.12,0,.06,0,.49,48);
  masonry(p,stone,.415,.12,.13,16);
  p.cylinder(color,.416,.074,0,.156,0,.416,48);
  p.cylinder(stone,.125,.204,0,.295,0,.082);
  p.cylinder(color,.099,.05,0,.408,0);
  p.cylinder(0xe2ffff,.028,.19,0,.52,0,.012);
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    const jet=t=>{
      const r=.035+.27*t;
      return [r*Math.sin(a),.435-.245*t+.79*t*(1-t),r*Math.cos(a)];
    };
    for(let j=0;j<10;j++)p.rod(0xc2f6ff,jet(j/10),jet((j+1)/10),.009);
    const [x,,z]=jet(1);
    p.add(new TorusGeometry(.046,.005,5,16).rotateX(Math.PI/2),0xe2fbff,x,.196,z);
  }
}

function manhole(p,color) {
  p.cylinder(shade(color,.5),.5,.057,0,.0285,0,.5,48);
  p.ring(color,.48,.414,.057,.017);
  p.cylinder(color,.39,.017,0,.065,0,.39,48);
  for(let i=-2;i<=2;i++) {
    const z=i*.096,w=2*Math.sqrt(.323**2-z*z);
    p.add(new BoxGeometry(w,.017,.034).translate(0,.08,z).rotateY(Math.PI/4),shade(color,1.4));
  }
  for(const s of signs)p.box(iron,.085,.01,.027,0,.076,s*.302);
}

function septic(p,color,{width,depth}) {
  // Size the five covers in plan metres so resizing never turns them into ovals.
  const r=Math.min(depth*.43,width/11);
  p.box(color,width,.065,depth,0,.0325,0);
  for(let i=-2;i<=2;i++) {
    const x=i*width/5;
    p.cylinder(iron,r,.038,x,.084,0);
    p.cylinder(0xeeeada,r*.91,.024,x,.115,0);
    for(const s of signs)p.add(new BoxGeometry(r*1.47,.014,r*.07).rotateY(s*Math.PI/4),iron,x,.132,0);
  }
}

export const fixtures={grill,firePit,birdFeeder,well,fountain,manhole,septic};
