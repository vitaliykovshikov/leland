import { house } from './house.js';
import { shade } from './parts.js';

const trim=0xfff0d5, dark=0x3d4646, timber=0xa3643d, pane=0x568399;
const signs=[-1,1];

// Hipped roof with an optional ridge, centred on the footprint.
function hip(p,color,w,d,eaves,rise,ridge=0) {
  const x=w/2,z=d/2,y=eaves+rise;
  const corners=[[-x,eaves,z],[x,eaves,z],[x,eaves,-z],[-x,eaves,-z]];
  const left=[-ridge/2,y,0],right=[ridge/2,y,0];
  const cap=shade(color,.65);
  p.box(cap,w,.13,d,0,eaves-.065,0);
  for(let i=0;i<4;i++) {
    const a=corners[i],b=corners[(i+1)%4];
    const peak=a[0]<0 ? left : right;
    const face=[a,b,b[0]<0 ? left : right];
    if(ridge && a[0]!==b[0])face.push(peak);
    p.panel(i%2 ? shade(color,.88) : color,face);
    p.rod(cap,a,peak,.035);
  }
  if(ridge)p.rod(cap,left,right,.07);
}

function windowFrame(p,x,y,z,w,h) {
  p.box(trim,w+.13,h+.13,.08,x,y,z);
  p.box(dark,w,h,.09,x,y,z);
  p.box(pane,w-.12,h-.12,.1,x,y,z);
  p.box(trim,.047,h,.12,x,y,z);
  p.box(trim,w,.047,.12,x,y+h*.18,z);
  p.box(trim,w+.24,.09,.22,x,y-h/2-.06,z);
}

function deck(p,color) {
  p.box(shade(color,.6),4,.44,6,0,.22,0);
  for(let i=0;i<25;i++)p.box(shade(color,1+.06*(i%3)),.149,.06,6,(i-12)*.16,.47,0);
  // Dining set and bench from the deck symbol.
  p.cylinder(dark,.085,.66,0,.83,-1.97);
  p.cylinder(trim,.62,.08,0,1.2,-1.97);
  for(const s of signs) {
    for(const [x,z] of [[.83*s,0],[0,.73*s]]) {
      p.box(timber,.42,.42,.42,x,.71,z-1.97);
      p.box(trim,.48,.08,.48,x,.96,z-1.97);
      p.box(timber,x ? .07 : .48,.36,z ? .07 : .48,x+Math.sign(x)*.2,1.13,z-1.97+Math.sign(z)*.2);
    }
  }
  p.box(timber,2.85,.28,.92,0,.64,1.43);
  p.box(0xead2b0,2.85,.56,.16,0,1,1.06);
  for(const x of [-.9,0,.9])p.box(trim,.87,.15,.67,x,.85,1.5);
  p.box(timber,2.25,.39,.54,0,.695,2.43);
  p.box(trim,2.27,.05,.55,0,.91,2.43);
}

function entry(p,color) {
  p.box(shade(color,.67),1.55,.43,2.6,0,.215,0);
  for(let i=0;i<6;i++)p.box(color,1.55,.07,.424,0,.465,(i-2.5)*2.6/6);
}

function stairs(p,color) {
  for(let i=0;i<5;i++) {
    const h=(5-i)*.1;
    p.box(shade(color,.65),1,h-.03,.2,0,(h-.03)/2,(i-2)*.2);
    p.box(color,1,.03,.2,0,h-.015,(i-2)*.2);
  }
}

function base(p,color) {
  p.box(0x837c70,3.1,.2,2.38,0,.1,0);
  p.box(0xe7d4b3,3.1,2.13,2.38,0,1.265,0);
  for(let i=0;i<11;i++)p.box(0xcbb899,3.12,.02,2.4,0,.28+i*.18,0);
  p.box(dark,.95,1.97,.1,-.72,1.18,1.2);
  p.box(timber,.82,1.89,.085,-.72,1.15,1.24);
  windowFrame(p,.62,1.43,1.19,.92,.89);
  hip(p,color,3.3,2.6,2.43,.96);
}

function gazebo(p,color) {
  p.box(0x9e734c,1.87,.18,3.97,0,.09,0);
  for(const s of signs) {
    for(const z of [-1.8,0,1.8])p.box(timber,.12,2.3,.12,s*.79,1.27,z);
    for(const y of [.35,.98,2.32])p.box(timber,.1,.09,3.7,s*.79,y,0);
    for(let i=0;i<16;i++)p.box(0xdca568,.055,.6,.055,s*.79,.66,(i-7.5)*.22);
    for(const z of signs)p.beam(timber,[s*.79,1.9,z*1.8],[s*.79,2.36,z*1.34],.085);
    p.box(timber,1.64,.12,.14,0,2.31,s*1.8);
  }
  hip(p,color,1.9,4,2.46,1);
}

function pergola(p,color) {
  for(const s of signs) {
    for(const t of signs) {
      p.box(shade(color,.58),.24,.16,.24,s*1.82,.08,t*1.21);
      p.box(color,.17,2.38,.17,s*1.82,1.19,t*1.21);
      p.beam(color,[s*1.82,1.79,t*1.21],[s*1.28,2.33,t*1.21],.13);
    }
    p.box(color,4,.23,.18,0,2.4,s*1.21);
  }
  for(let i=0;i<10;i++)p.box(shade(color,1.16),.135,.18,3,(i-4.5)*.4,2.605,0);
}

function greenhouse(p,color) {
  const frame=shade(color,.54);
  p.box(0x8c9586,3.5,.15,2.5,0,.075,0);
  for(const s of signs) {
    p.box(0x795533,3.2,.22,.66,0,.26,s*.76);
    p.panel(color,[[-1.7,.15,s*1.2],[1.7,.15,s*1.2],[1.7,1.74,s*1.2],[-1.7,1.74,s*1.2]],true);
    p.panel(color,[[-1.7,1.74,s*1.2],[1.7,1.74,s*1.2],[1.7,2.45,0],[-1.7,2.45,0]],true);
    for(const y of [.19,1.74])p.box(frame,3.48,.065,.065,0,y,s*1.2);
    p.panel(color,[[s*1.7,.15,-1.2],[s*1.7,.15,1.2],[s*1.7,1.74,1.2],
      [s*1.7,2.45,0],[s*1.7,1.74,-1.2]],true);
    p.box(frame,.065,1.8,.065,1.72,1.04,s*.44);
  }
  for(let i=0;i<=6;i++) {
    const x=(i-3)*3.4/6;
    for(const s of signs) {
      p.box(0xe3efdf,.058,1.6,.06,x,.95,s*1.2);
      p.beam(0xe3efdf,[x,1.74,s*1.2],[x,2.45,0],.06);
    }
  }
  p.box(frame,3.5,.09,.095,0,2.45,0);
  p.box(frame,.065,.065,.94,1.72,1.94,0);
  p.box(dark,.1,.055,.14,1.73,1.13,.31);
}

// Shared shed and carport use the same origin as their combined 2D symbol.
function shed(p,color,{z=0}) {
  p.box(0x8c8a7e,3.46,.15,2.29,0,.075,z);
  p.box(shade(color,.55),3.38,2.18,2.22,0,1.23,z);
  for(let i=0;i<12;i++)p.box(0xbf956d,3.4,.154,2.24,0,.25+i*.17,z);
  const pitch=Math.atan(.55);
  for(const s of signs) {
    p.box(dark,3.6,.12,1.36,0,2.52,z+s*.59,s*pitch);
    p.box(color,3.6,.09,1.36,0,2.62,z+s*.59,s*pitch);
    for(let i=-5;i<=5;i++)p.box(shade(color,1.3),.03,.04,1.32,i*.3,2.685,z+s*.59,s*pitch);
    p.panel(0xaa805a,[[s*1.68,2.29,z+s*1.1],[s*1.68,2.29,z-s*1.1],[s*1.68,2.92,z]]);
    p.box(shade(color,.85),.63,2,.085,s*.33,1.14,z+1.15);
    p.beam(shade(color,1.4),[s*.6,.24,z+1.2],[s*.06,2.06,z+1.2],.047);
    p.box(trim,.04,.18,.05,s*.08,1.09,z+1.205);
  }
  p.box(shade(color,.68),3.6,.1,.16,0,2.976,z);
}

function carport(p,color,{z=0}) {
  const frame=shade(color,.55);
  p.box(0xbcc3bd,3.6,.09,6,0,.045,z);
  for(const s of signs) {
    p.box(trim,.055,.009,5,1.23*s,.095,z+.2);
    p.box(dark,.65,.12,.18,.76*s,.15,z-2.04);
    p.box(frame,.15,.18,5.92,s*1.65,2.38,z);
    for(const dz of [-2.7,0,2.7]) {
      p.box(frame,.25,.21,.25,s*1.65,.185,z+dz);
      p.box(color,.14,2.38,.14,s*1.65,1.28,z+dz);
      p.beam(frame,[s*1.65,1.97,z+dz],[s*1.23,2.41,z+dz],.09);
    }
  }
  for(const dz of [-2.7,0,2.7])p.box(color,3.6,.15,.16,0,2.47,z+dz);
  for(let i=0;i<=9;i++)p.box(frame,.044,.07,6,(i-4.5)*.394,2.58,z);
  p.panel(shade(color,1.35),[[-1.8,2.61,z+3],[1.8,2.61,z+3],[1.8,2.61,z-3],[-1.8,2.61,z-3]],true);
}

function carportShed(p,color) {
  shed(p,color,{z:-3});
  carport(p,color,{z:1.2});
}

export const buildings={house,deck,entry,stairs,base,gazebo,greenhouse,pergola,shed,carport,carportShed};
