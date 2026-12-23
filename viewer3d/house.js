import houseRoof from '../roof.js';
import { shade } from './parts.js';

// Local +X is the photographed gable, -X faces the separate terrace.
// The canopy is on -Z and the steel flue is on the opposite long wall.
const plaster=0xa7bfba,frame=0x232931,steel=0x383e44,flue=0xb5c3ce;
const end=3.02,wall=1.57,plate=2.87,peak=4.51;
const sides=[-1,1];

// A frame and individual panes on a long wall or gable. Keep the sash and
// sill in front of the glazing so the recess reads even in an overhead view.
function windowUnit(p,side,offset,y,w,h,panes){
  const long=side===0;
  const layer=(color,u,v,width,height,d,depth)=>{
    if(long)p.box(color,width,height,depth,offset+u,y+v,-wall-d);
    else p.box(color,depth,height,width,side*(end+d),y+v,offset+u);
  };
  layer(0x80958e,0,0,w+.072,h+.071,.008,.024);
  layer(frame,0,0,w,h,.028,.047);
  let u=-w/2+.035;
  for(let i=0;i<panes.length;i++){
    const width=(w-.07)*panes[i],mid=u+width/2;
    const tint=[0x465461,0x68798a,0x40515f,0x84919b][i%4];
    layer(tint,mid,0,width-.064,h-.117,.055,.012);
    layer(shade(tint,1.22),mid,h*.32,width-.065,h*.18,.063,.005);
    layer(shade(tint,.8),mid,-h*.32,width-.065,h*.18,.063,.005);
    layer(0x32393e,u+.01,0,.023,h-.02,.07,.018);
    u+=width;
  }
  layer(steel,0,-h/2,w+.096,.046,.072,.127);
}

function metalRoof(p,color){
  const slope=(peak-plate)/wall,angle=Math.atan(slope),run=1.81,drop=slope*run;
  const length=Math.hypot(run,drop),eave=peak-drop;
  for(const s of sides){
    const z=s*run/2,y=peak-drop/2;
    p.box(frame,6.45,.088,length,0,y+.016,z,s*angle);
    p.box(color,6.47,.049,length+.025,0,y+.079,z,s*angle);
    // Narrow standing ribs alternate with shallow seams on both roof planes.
    for(let i=-17;i<=17;i++){
      const x=i*.182;
      p.box(shade(color,1.19),.032,.036,length,x,y+.12,z,s*angle);
      p.box(shade(color,.83),.012,.014,length,x+.069,y+.113,z,s*angle);
    }
    for(const t of sides)p.box(steel,.044,.176,length+.068,t*3.23,y+.064,z,s*angle);
    p.rod(frame,[-3.24,eave+.015,s*1.842],[3.24,eave+.015,s*1.842],.059);
    for(let i=-5;i<=5;i++)p.rod(steel,[i*.58,eave+.014,s*1.81],[i*.58,eave+.014,s*1.887],.019);
    const x=-2.75;
    p.rod(frame,[x,eave,s*1.84],[x,eave-.21,s*1.63],.043);
    p.rod(frame,[x,eave-.21,s*1.63],[x,.18,s*1.63],.043);
    p.rod(frame,[x,.18,s*1.63],[x,.09,s*1.75],.043);
  }
  p.box(shade(color,1.28),6.52,.079,.135,0,peak+.115,0);
}

function sideCanopy(p,color){
  const z=-2.33;
  // Service opening, its dark reveal and pale sliding panel.
  p.box(frame,1.54,1.27,.047,-.03,.635,-wall-.018);
  p.box(0x252b2a,.62,1.18,.054,.389,.59,-wall-.031);
  p.box(0xc3c8bf,.87,1.18,.07,-.32,.59,-wall-.049);
  p.box(steel,.026,.19,.047,.01,.56,-wall-.096);
  p.box(frame,.318,.401,.06,2.38,1.133,-wall-.02);
  p.box(0x667077,.213,.143,.026,2.38,1.2,-wall-.056);
  for(const x of [-2.12,-.32,1.5]){
    p.box(steel,.047,1.54,.047,x,.77,z);
    p.box(frame,.053,.078,.86,x,1.56,-1.953,-.13);
    p.beam(steel,[x,1.31,z],[x,1.56,-2.065],.033);
  }
  for(const y of [.35,.85])p.box(frame,3.66,.04,.039,-.31,y,z);
  p.box(frame,3.91,.07,.885,-.31,1.605,-1.96,-.13);
  p.box(color,3.95,.033,.9,-.31,1.652,-1.96,-.13);
  for(let i=-10;i<=10;i++)p.box(shade(color,1.32),.032,.029,.905,-.31+i*.19,1.677,-1.96,-.13);
}

function chimney(p){
  const x=1.04,z=2.023;
  // Steel supports, inspection tee, collars and rain cap on the external flue.
  for(const s of sides){
    p.box(frame,.037,2.43,.037,x+s*.23,1.215,z+.127);
    p.box(frame,.041,.047,.69,x+s*.23,2.15,wall+.334);
    p.beam(frame,[x+s*.23,2.12,z+.11],[x+s*.23,2.52,wall],.029);
  }
  p.box(frame,.524,.047,.043,x,2.15,z+.127);
  p.rod(steel,[x,2.34,wall],[x,2.34,z],.09);
  p.cylinder(flue,.087,2.92,x,3.572,z);
  for(let i=0;i<6;i++)p.cylinder(0x788891,.099,.029,x,2.16+.547*i,z);
  p.box(frame,.032,2.5,.032,x-.22,3.467,z+.08);
  for(const y of [2.48,3.62,4.7])p.beam(frame,[x-.22,y,z+.08],[x,y,z],.025);
  p.cylinder(steel,.068,.106,x,5.048,z);
  p.cylinder(0xc2cbd0,.145,.087,x,5.126,z,.018,16);
}

// Keep the same outline as the photographed model. Heights in template space
// are fitted to the requested total by model.js, including the ridge cover.
function fittedRoof(p,color,{type,height,rise}){
  const top=houseRoof.defaultHeight,x=3.26,z=1.84;
  const eave=top*(1-rise/height),trim=Math.min(.135,eave*.07);
  const base=eave-trim;
  // All facade details stay below the cornice. The flue and attic window
  // above it follow the roof, so the chimney cannot displace the ridge.
  p.mapHeight(y=>y<=plate ? y*base/plate : base+(y-plate)*(top-base)/(top-plate));
  if(type==='flat'){
    const lip=trim*.38;
    p.box(color,2*x,trim-lip,2*z,0,base+(trim-lip)/2,0);
    for(const s of sides){
      p.box(steel,2*x,lip,.09,0,top-lip/2,s*(z-.045));
      p.box(steel,.09,lip,2*z-.18,s*(x-.045),top-lip/2,0);
    }
    return;
  }

  const shed=type==='shed',hip=type==='hip';
  const slopes=shed?[1]:sides;
  // The gable and the high side of a shed continue up to the roof. Only
  // the hipped roof has a horizontal eave on all four sides.
  if(hip)p.box(frame,2*x,trim,2*z,0,eave-trim/2,0);
  else{
    p.box(plaster,2*end,trim,2*wall,0,eave-trim/2,0);
    for(const s of slopes)p.box(frame,2*x,trim,.04,0,eave-trim/2,s*(z-.02));
  }
  const seam=Math.min(.038,(top-eave)*.09,trim*.45);
  const high=top-seam;
  const ridge=hip?1.35:x;
  const peakZ=shed?-z:0;
  const low=[-x,eave,z],right=[x,eave,z];
  const a=[-ridge,high,peakZ],b=[ridge,high,peakZ];
  const plane=points=>{
    p.panel(color,points);
    if(!hip)p.panel(frame,points.map(([u,v,w])=>[u,v-trim,w]).reverse());
  };
  plane([low,right,b,a]);
  if(!shed)plane([a,b,[x,eave,-z],[-x,eave,-z]]);
  for(const s of sides){
    if(hip){
      p.panel(shade(color,.82),[[s*x,eave,s*z],[s*x,eave,-s*z],[s*ridge,high,0]]);
    }else{
      // Close the triangular end wall up to the underside of the overhang.
      const lift=(high-eave)*(z-wall)/(shed?2*z:z);
      const side=[[s*end,eave,-wall],[s*end,shed?high-lift:eave+lift,-wall]];
      if(!shed)side.push([s*end,high,0]);
      side.push([s*end,eave+lift,wall],[s*end,eave,wall]);
      p.panel(plaster,s===1?side:side.reverse());
      for(const dir of slopes){
        const start=[s*x,eave,dir*z],finish=[s*x,high,peakZ];
        const edge=[start,[s*x,base,dir*z],[s*x,high-trim,peakZ],finish];
        p.panel(steel,s*dir===1?edge:edge.reverse());
      }
    }
  }
  if(shed){
    const back=high-(high-eave)*(z-wall)/(2*z);
    p.panel(plaster,[[end,eave,-wall],[-end,eave,-wall],[-end,back,-wall],[end,back,-wall]]);
    p.panel(steel,[[x,high-trim,-z],[-x,high-trim,-z],[-x,high,-z],[x,high,-z]]);
  }
  // Raised seams follow the slope and terminate exactly at the hips.
  const light=shade(color,1.28);
  for(const s of slopes){
    for(let i=-17;i<=17;i++){
      const u=i*.182;
      const t=hip?Math.min(1,(x-Math.abs(u)-.02)/(x-ridge)):1;
      const y=eave+(high-eave)*t,w=s*z+(peakZ-s*z)*t;
      p.beam(light,[u,eave,s*z],[u,y,w],.025,seam);
    }
  }
  if(hip)for(const s of sides){
    for(let i=-9;i<=9;i++){
      const w=i*.187,t=1-Math.abs(w)/z;
      p.beam(light,[s*x,eave,w],[s*(x-t*(x-ridge)),eave+(high-eave)*t,w],.025,seam);
    }
    for(const dir of sides)p.rod(steel,[s*x,eave,dir*z],[s*ridge,high,0],seam*.8);
  }
  p.box(light,2*ridge,seam,.11,0,top-seam/2,shed?-z+.055:0);
  for(const s of slopes){
    const down=-2.75;
    p.box(steel,2*x,.5*trim,.064,0,eave-trim*.32,s*(z+.032));
    p.rod(frame,[down,eave-trim*.48,s*1.865],[down,eave*.87,s*1.63],Math.min(.043,trim*.29));
    p.rod(frame,[down,eave*.87,s*1.63],[down,eave*.05,s*1.63],.043);
  }
}

export function house(p,color,{roof}={}){
  p.box(0x848e87,2*end,.095,2*wall,0,.0475,0);
  p.box(plaster,2*end,plate-.095,2*wall,0,(plate+.095)/2,0);
  for(const s of sides){
    if(!roof)p.panel(plaster,[[s*end,plate,-s*wall],[s*end,peak,0],[s*end,plate,s*wall]]);
    p.box(steel,.054,.034,2*wall+.04,s*end,plate-.057,0);
  }
  windowUnit(p,1,0,2.128,2.056,.814,[.2,.27,.27,.26]);
  if(!roof||roof.type==='gable'&&roof.rise/roof.height>.14)windowUnit(p,1,0,3.432,.986,.61,[.22,.56,.22]);
  windowUnit(p,0,.03,2.173,3.076,.881,[.25,.24,.25,.26]);
  // The rear faces the terrace. Its door is indicative, as it is obscured
  // in the reference views. The terrace and stairs stay separate objects.
  p.box(frame,.059,1.99,1.037,-end-.024,1.47,-.51);
  p.box(0x45535d,.036,1.76,.84,-end-.067,1.47,-.51);
  p.box(0xc3c6bc,.039,.166,.038,-end-.096,1.39,-.21);
  windowUnit(p,-1,.704,1.95,1.074,1.027,[.48,.52]);
  if(!roof)metalRoof(p,color);
  sideCanopy(p,color);
  chimney(p);
  if(roof)fittedRoof(p,color,roof);
}
