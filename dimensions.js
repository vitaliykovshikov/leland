// Lengths stay in metres. Layout and line weights are computed in screen pixels.
let showMeasurements=true,showEditSurvey=false;
const metres=n=>num(n)+' м';
const diameterText=n=>'Ø '+Number(n.toFixed(4)).toString().replace('.',',')+' м';
const roundStructures=['firePit','fountain','well','manhole'];
const roundStructure=o=>roundStructures.includes(o.kind);
const roundObject=o=>o.kind==='circle'||o.kind==='tree'||o.kind==='shrub'||roundStructure(o);
const edgeLengths=points=>points.map((p,i)=>distance(p,points[(i+1)%points.length]));

function strokeLength(o){
  return strokeGeometry(o).getTotalLength();
}
const lineMeasure=o=>smoothLine(o)?'≈ '+metres(strokeLength(o)):metres(lineLength(o.points));

function sizeDescription(o){
  if(roundObject(o))return diameterText(o.w);
  if(o.kind==='road')return metres(lineLength(o.points))+' · шир. '+metres(o.weight);
  if(o.kind==='walk')return '≈ '+metres(strokeLength(o))+' · шир. '+metres(o.weight);
  if(openLine(o))return lineMeasure(o);
  if(o.points)return 'Периметр '+metres(edgeLengths(o.points).reduce((a,b)=>a+b,0));
  return num(o.w)+' × '+metres(o.h);
}

function objectMetrics(o){
  let html='';
  if(amount(o))html+=metric(o.kind==='road'?'Довжина по осі':o.kind==='line'||o.kind==='redline'?'Довжина':o.kind==='vine'?'Кількість':roundObject(o)?'Діаметр':'Площа',amount(o));
  if(!edit&&supportsHeight(o)&&o.heightM!==undefined)html+=metric('Висота',o.heightM.toLocaleString('uk-UA',{maximumSignificantDigits:15})+' м');
  if(!edit&&o.kind==='house'){
    const roof=houseRoof.profile(o);
    html+=metric('Дах',houseRoof.types[roof?.type??'gable']);
    if(roof?.rise)html+=metric('Підйом даху',metres(roof.rise));
    if(roof)html+=metric('Висота карниза',metres(roof.eaves));
  }
  if(o.kind==='vine')html+=metric('Довжина',metres(distance(...o.points)))+metric('Крок',metres(distance(...o.points)/(o.count-1)));
  if(o.kind==='road')html+=metric('Ширина дороги',metres(o.weight));
  if(o.kind==='circle')html+=metric('Площа',num(area(o))+' м²');
  if(o.kind==='walk')html+=metric('Довжина по осі','≈ '+metres(strokeLength(o)))+metric('Ширина доріжки',metres(o.weight));
  if(edit&&o.points&&!openLine(o)){
    const lengths=edgeLengths(o.points);
    html+=metric('Периметр',metres(lengths.reduce((a,b)=>a+b,0)))+
      '<div class="sideLengths">'+lengths.map((d,i)=>
        `<span><small>${i+1}–${(i+1)%lengths.length+1}</small>${metres(d)}</span>`).join('')+'</div>';
  }else if(!o.points&&!roundObject(o)&&(edit||o.kind!=='text'&&!plant(o)&&o.kind!=='walk')){
    html+=metric(o.kind==='walk'?'Габарити':'Розміри',num(o.w)+' × '+metres(o.h));
  }
  return html;
}

function syncMetrics(o){
  const metrics=$('objectMetrics');
  if(!metrics||metrics.dataset.object!==o.id)return;
  metrics.innerHTML=objectMetrics(o);
  const b=fieldBounds(o);
  for(const field of $('details').querySelectorAll('input[type=number]')){
    if(field===document.activeElement||field.name==='heightM'||field.name==='roofRiseM')continue;
    const key=field.name;
    const value=key==='rotation'?(o.rotation||0):/^[xy]\d+$/.test(key)?o.points[+key.slice(1)][key[0]==='x'?0:1]:b[key]??o[key];
    if(Number.isFinite(value))field.value=Number(value.toFixed(4));
  }
}

function dimensionOverlay(active,construction){
  if(!edit||!showMeasurements)return '';
  const W=stage.clientWidth,H=stage.clientHeight;
  const occupied=labelBoxes.slice(),seen=new Set();
  for(const o of project.objects){
    if(!o.hidden&&o.kind==='text')occupied.push({x:tx+(o.x+o.w/2)*s,y:ty+(o.y+o.h/2)*s,hw:o.w*s/2,hh:o.h*s/2});
  }
  let strokes='',captions='';
  const screen=([x,y])=>[x*s+tx,y*s+ty];

  function caption(x,y,angle,text,primary=false,force=false){
    const w=text.length*(primary?7.2:6.5)+12,h=primary?21:18;
    const co=Math.abs(Math.cos(angle)),si=Math.abs(Math.sin(angle));
    const hw=(co*w+si*h)/2,hh=(si*w+co*h)/2;
    if(x+hw<0||x-hw>W||y+hh<0||y-hh>H)return false;
    if(!force&&occupied.some(t=>Math.abs(x-t.x)<t.hw+hw+3&&Math.abs(y-t.y)<t.hh+hh+3))return false;
    occupied.push({x,y,hw,hh});
    const deg=angle*180/Math.PI;
    const rotation=deg>=90?deg-180:deg< -90?deg+180:deg;
    captions+=`<g transform="translate(${x} ${y}) rotate(${rotation})">
      ${rect(-w/2,-h/2,w,h,primary?'#145f48':'#f7fffb',4,primary?'':'stroke="#94b7a7" stroke-width=".8"')}
      <text text-anchor="middle" y="4" font-weight="${primary?600:500}" font-size="${primary?12:11}" fill="${primary?'#fff':'#245946'}">${text}</text></g>`;
    return true;
  }

  function edge(a,b,side,primary,prefix=''){
    const length=distance(a,b);
    if(length<.00001)return;
    const key=[a.join(','),b.join(',')].sort().join('|');
    if(seen.has(key))return;
    seen.add(key);
    const [x,y]=screen(a),[u,v]=screen(b),pixels=length*s;
    if(Math.max(x,u)<-60||Math.min(x,u)>W+60||Math.max(y,v)<-60||Math.min(y,v)>H+60)return;
    const angle=Math.atan2(v-y,u-x),nx=side*Math.sin(angle),ny=-side*Math.cos(angle);
    const text=prefix==='Ø '?diameterText(length):prefix+metres(length);
    const short=pixels<text.length*7+18;
    if(!primary&&short&&pixels<26)return;
    // Keep the label on the visible portion when the endpoints are off screen.
    let lo=0,hi=1;
    for(const [start,delta,limit] of [[x,u-x,W],[y,v-y,H]]){
      if(!delta)continue;
      const t1=-start/delta,t2=(limit-start)/delta;
      lo=Math.max(lo,Math.min(t1,t2));hi=Math.min(hi,Math.max(t1,t2));
    }
    if(lo>hi)return;
    const mid=(lo+hi)/2;
    const mx=x+(u-x)*mid,my=y+(v-y)*mid;
    const offset=primary?24:12;
    let z=offset,placed=false;
    const shifts=short?[0]:[0,-.18,.18,-.3,.3];
    for(const gap of primary?[offset,-offset,offset+24,-offset-24]:[offset,-offset]){
      z=gap;
      for(const shift of shifts){
        const t=shift*(hi-lo);
        if(caption(mx+nx*z+(u-x)*t,my+ny*z+(v-y)*t,angle,text,primary)){
          placed=true;break;
        }
      }
      if(placed)break;
    }
    if(!primary)return;
    if(!placed){
      z=offset;
      caption(mx+nx*z,my+ny*z,angle,text,true,true);
    }
    const start=Math.sign(z)*7,end=z+Math.sign(z)*4;
    const ticks=short?'':`M${x+nx*start} ${y+ny*start}L${x+nx*end} ${y+ny*end}M${u+nx*start} ${v+ny*start}L${u+nx*end} ${v+ny*end}`;
    const mark=short?`M${mx} ${my}l${nx*z} ${ny*z}`:`M${x+nx*z} ${y+ny*z}L${u+nx*z} ${v+ny*z}`;
    strokes+=path(ticks+mark,'none','stroke="#16684d" stroke-width="1.1"');
  }

  function polyline(points,primary){
    for(let i=1;i<points.length;i++)edge(points[i-1],points[i],1,primary);
  }
  function polygon(points,primary){
    const winding=points.reduce((sum,[x,y],i)=>{
      const [a,b]=points[(i+1)%points.length];return sum+x*b-y*a;
    },0);
    points.forEach((a,i)=>edge(a,points[(i+1)%points.length],winding<0?-1:1,primary));
  }

  const focus=construction||active||byId(hover);
  if(focus&&!focus.hidden){
    const p=planCorners(focus);
    if(drawnWalk(focus)||smoothLine(focus)){
      const [x,y]=screen(anchor(focus));
      caption(x,y+25,0,sizeDescription(focus),true,true);
    }else if(focus.kind==='road'){
      polyline(p,true);
      const [a,b]=labelEdge(focus),len=distance(a,b);
      if(len){
        const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        const dx=(b[1]-a[1])*focus.weight/(2*len),dy=(a[0]-b[0])*focus.weight/(2*len);
        edge([mid[0]-dx,mid[1]-dy],[mid[0]+dx,mid[1]+dy],1,true,'Шир. ');
      }
    }else if(openLine(focus)||p.length===2)polyline(p,true);
    else if(focus.points)polygon(p,true);
    else{
      edge(p[0],p[1],1,true,roundObject(focus)?'Ø ':'');
      if(!roundObject(focus))edge(p[3],p[0],1,true);
      if(focus.kind==='walk'){
        const [x,y]=screen(midpoint(p[2],p[3]));
        caption(x,y+21,0,sizeDescription(focus),true,true);
      }
    }
    if(focus.points&&!drawnWalk(focus)&&!smoothLine(focus)&&!segment(focus)&&focus===active){
      const lengths=edgeLengths(p);
      p.forEach((point,i)=>{
        const [x,y]=screen(point);
        if((i===p.length-1&&openLine(focus)?lengths[i-1]:lengths[i])*s>=42)captions+=`<text x="${x+8}" y="${y-7}" font-size="11" font-weight="700" stroke="white" stroke-width="3" paint-order="stroke" fill="#165139">${i+1}</text>`;
      });
    }
  }
  for(const o of project.objects){
    if(o.kind==='parcel'&&o!==focus&&!o.hidden)polygon(o.points,false);
  }
  for(const o of project.objects){
    if(focus||o.hidden||o.kind==='parcel'||o.kind==='text'||o.kind==='borderPlants')continue;
    const b=box(o);
    if(polylineKind(o.kind)){polyline(o.points,false);continue}
    if(multiLine(o)){
      if(smoothLine(o)){
        const [x,y]=screen(anchor(o));
        caption(x,y+18,0,lineMeasure(o));
      }else polyline(o.points,false);
      continue;
    }
    if(segment(o)){
      if(distance(...o.points)*s>92&&o.kind==='line')edge(...o.points,1,false);
      continue;
    }
    if(b.w*s<70||b.h*s<54)continue;
    if(o.points&&!drawnWalk(o)){polygon(o.points,false);continue}
    const [x,y]=screen([b.x+b.w/2,b.y+b.h/2]);
    if(x<0||y<0||x>W||y>H)continue;
    const text=sizeDescription(o);
    if(text.length*6.5+12<=b.w*s+12)caption(x,y+(showNames&&o.showLabel!==false?25:0),0,text);
  }
  return `<g class="measurements" transform="scale(${1/s}) translate(${-tx} ${-ty})" pointer-events="none">${strokes}${captions}</g>`;
}
