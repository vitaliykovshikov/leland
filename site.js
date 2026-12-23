// Site-specific symbols and drafting aids. Geometry is measured in metres.
const siteKinds={
  parcel:['Межа ділянки','LandPlot','#e3f0ed','#2c705d'],
  pond:['Ставок','Waves','#daf3f8','#287693',4,4.1],
  forest:['Ліс','Trees','#e0eedc','#356d41'],
  dugout:['Копанка','Waves','#d9f3f2','#267f86'],
  gazebo:['Альтанка','House','#f9ecdb','#986237',1.9,4],
  base:['База','House','#f3eaed','#815145',3.3,2.6],
  entry:['Вхід','RectangleHorizontal','#f6f0df','#946f48',1.55,2.6],
  stairs:['Сходи','AlignJustify','#f4eadb','#896749',1.6,1.05],
  walk:['Доріжка','Route','#f2eddd','#90714c',2,5],
  concrete:['Бетонне покриття','Grid2x2','#e8edee','#647577'],
  greenhouse:['Теплиця','House','#dcf1ee','#3a8377',3.5,2.5],
  compost:['Компост','Shovel','#f3e9d6','#89613a',1.7,2.4],
  raised:['Висока грядка','Sprout','#eaf1d7','#66852e',1,2],
  flower:['Клумба','Flower2','#f9e8ec','#aa4c6b',.9,.8],
  orchard:['Садок','Trees','#e6f1d8','#578139',7,16.3],
  shrub:['Кущ','Leaf','#e8f3dc','#5b8131',.6,.6],
  septic:['Септики','CircleParking','#e4edf3','#56707d',6.65,1],
  vine:['Шпалера','Waypoints','#eee7f4','#775a94']
};
// Editable outlines in metres, relative to the placement point.
const landscapeOutlines={
  forest:[[-8,-2],[-6,-4],[0,-3.5],[5,-4],[8,-2],[7,2],[3,4],[-2,3],[-6,4],[-8,1]],
  dugout:[[-4,-.5],[-3,-2],[-1,-2.5],[2,-2],[4,-1],[3.5,1.5],[1,2.5],[-2,2],[-3.5,1]]
};
const landscape=o=>Object.hasOwn(landscapeOutlines,o.kind);
const siteGroups={
  vines:['Виноградник','vine'],raised:['Високі грядки','raised'],flowers:['Клумби','flower'],
  walks:['Доріжки','walk'],fruit:['Дерева садка','tree'],plants:['Насадження','borderPlants'],
  smallplants:['Кущі й квіти','shrub'],context:['Орієнтири','parcel']
};
// Remove hand jitter while keeping the ends and significant bends editable.
// Iterative Ramer–Douglas–Peucker avoids recursion on long pen strokes.
function simplifyStroke(samples,tolerance){
  const end=samples.length-1;
  if(end<2)return samples;
  const keep=new Set([0,end]),stack=[[0,end]];
  while(stack.length){
    const [start,finish]=stack.pop();
    const [x,y]=samples[start],dx=samples[finish][0]-x,dy=samples[finish][1]-y;
    const length2=dx*dx+dy*dy;
    let best=tolerance*tolerance,split=-1;
    for(let i=start+1;i<finish;i++){
      const a=samples[i][0]-x,b=samples[i][1]-y;
      const t=length2?clamp((a*dx+b*dy)/length2,0,1):0;
      const error=(a-dx*t)**2+(b-dy*t)**2;
      if(error>best){best=error;split=i}
    }
    if(split!==-1){
      keep.add(split);
      stack.push([start,split],[split,finish]);
    }
  }
  return samples.filter((_,i)=>keep.has(i));
}
function strokePath(o){
  if(!o.points){
    // The original survey stores normalized cubic segments inside a bounding box.
    const curve=o.curve||[['m',[.25,0]],['c',[.25,.65],[.75,.35],[.75,1]]];
    return curve.map(([cmd,...points])=>cmd.toUpperCase()+points.map(([a,b])=>[o.x+a*o.w,o.y+b*o.h]).join(' ')).join('');
  }
  const p=o.points;
  if(!o.smooth||p.length<3)return pointsPath(p,false);
  // Interpolate the handles. Limit each tangent by the shorter adjacent span.
  const tangents=p.map((v,i)=>{
    const a=p[i-1]||v,b=p[i+1]||v;
    const k=Math.min(distance(v,a)||Infinity,distance(v,b)||Infinity)/(3*distance(a,b));
    return Number.isFinite(k)?[(b[0]-a[0])*k,(b[1]-a[1])*k]:[0,0];
  });
  const handle=(i,sign)=>p[i].map((v,j)=>precise(v+sign*tangents[i][j]));
  return 'M'+p[0]+p.slice(1).map((v,i)=>'C'+handle(i,1)+' '+handle(i+1,-1)+' '+v).join('');
}
// Older drawn paths have rounded ends, while survey curves have flat ends.
const roundStart=o=>o.roundStart??!!o.points;
const roundEnd=o=>o.roundEnd??!!o.points;
function walkSurface(o,d,color,width){
  const start=roundStart(o),end=roundEnd(o);
  const stroke=path(d,'none',`stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="${start&&end?'round':'butt'}"`);
  if(start===end)return stroke;
  // SVG uses one linecap per path. Add the single rounded end as a disc.
  let point=o.points?.at(start?0:-1);
  if(!point){
    const curve=strokeGeometry(o);
    const p=curve.getPointAtLength(start?0:curve.getTotalLength());
    point=[p.x,p.y];
  }
  return stroke+`<circle cx="${point[0]}" cy="${point[1]}" r="${width/2}" fill="${color}"/>`;
}
function walkArt(o,preview=false){
  const d=strokePath(o);
  return walkSurface(o,d,'#a79982',o.weight+.04)+walkSurface(o,d,o.color||'#e4d8c2',o.weight)+
    path(d,'none',preview?`stroke="#17684b" stroke-width="${1.5/s}" stroke-dasharray="${5/s} ${4/s}"`:
      'stroke="transparent" stroke-width="10" vector-effect="non-scaling-stroke"');
}
function strokeGeometry(o){
  const curve=document.createElementNS('http://www.w3.org/2000/svg','path');
  curve.setAttribute('d',strokePath(o));
  return curve;
}
function editableWalkPoints(o){
  if(o.points)return o.points;
  const curve=strokeGeometry(o),length=curve.getTotalLength();
  const count=clamp(Math.ceil(length/.1),2,4096);
  const samples=Array.from({length:count+1},(_,i)=>{
    const {x,y}=curve.getPointAtLength(length*i/count);
    return turnPoint([x,y],pivot(o),o.rotation||0).map(precise);
  });
  return simplifyStroke(samples,.015);
}
function landscapeSymbol(o){
  const b=box(o);
  const d=pointsPath(o.points.map(([a,c])=>[a-b.x,c-b.y]));
  const forest=o.kind==='forest';
  const edge=forest?'#355e3c':'#357e82';
  let art=path(d,forest?'url(#woodland)':'url(#water)',`stroke="${edge}" stroke-width=".09" stroke-linejoin="round"`);
  if(!forest)art+=path(d,'url(#ripples)');
  return `<g transform="translate(${b.x} ${b.y})">${art}</g>`;
}
function siteSymbol(o){
  if(landscape(o))return landscapeSymbol(o);
  const {x,y,w,h,kind,variant=0}=o;
  const {range}=garden;
  const box=(color,edge='#886d50',r=.02)=>rect(0,0,w,h,color,r,'stroke="'+edge+'" stroke-width=".038"');
  const lines=(count,vertical,color,weight=.04)=>range(count,i=>{
    const n=(i+1)/(count+1);
    return line(vertical?`M${w*n} 0V${h}`:`M0 ${h*n}H${w}`,color,weight);
  });
  let art='';
  switch(kind){
    case 'parcel':
      return path(shape(o),o.color,`stroke="${o.color}" fill-opacity=".083" stroke-width="1.65" vector-effect="non-scaling-stroke" pointer-events="stroke"`)+
        path(shape(o),'none','stroke="transparent" stroke-width="7" vector-effect="non-scaling-stroke" pointer-events="stroke"');
    case 'concrete':
      return path(shape(o),o.color||'#d8dbd9','stroke="#86918e" stroke-width=".065"');
    case 'vine':{
      const [[a,b],[c,d]]=o.points;
      return line(shape(o),'#526a3a',.1)+range(o.count,i=>{
        const t=i/(o.count-1);
        return use('bush0',a+(c-a)*t,b+(d-b)*t,.19);
      })+path(shape(o),'none','stroke="transparent" stroke-width="8" vector-effect="non-scaling-stroke"');
    }
    case 'walk':return walkArt(o);
    case 'pond':
      art=box('url(#water)','#418893',.04)+rect(.04,.04,w-.08,h-.08,'url(#ripples)',.03,'opacity=".8"');break;
    case 'entry':art=box('#e8dec9');break;
    case 'stairs':art=box('#d8c2a0')+lines(4,w>h,'#967957',.032);break;
    case 'gazebo':case 'base':
      art=box(kind==='base'?'#969fa0':'#d5a065')+
        path(`M0 0L${w/2} ${h/2}L${w} 0ZM0 ${h}L${w/2} ${h/2}L${w} ${h}Z`,'#fff','opacity=".23"')+
        line(`M0 0L${w} ${h}M0 ${h}L${w} 0`,'#775e43',.04);break;
    case 'compost':art=box('#865735')+lines(7,false,'#bc9666',.06)+lines(2,true,'#745638',.07);break;
    case 'greenhouse':
      art=box('#9ed4cd','#51887e')+rect(0,0,w,h/2,'#cae9df')+lines(5,true,'#f2fff9',.07)+lines(1,false,'#629987',.07);break;
    case 'raised':case 'flower':{
      const nx=clamp(Math.floor(w/.34),1,12),ny=clamp(Math.floor(h/.34),1,24);
      art=box('#946238','#725134')+rect(.045,.045,w-.09,h-.09,'#765032',.02,'stroke="#caa16d" stroke-width=".055"')+
        tintArtwork(range(nx*ny,i=>use(kind==='raised'?'veg':'bush4',(i%nx+.5)*w/nx,(Math.floor(i/nx)+.5)*h/ny,kind==='raised'?.65:.19)),o.color);
      if(kind==='flower')art+=range(7,i=>`<circle cx="${w*(.15+(i*.353)%.7)}" cy="${h*(.15+(i*.22)%.7)}" r=".065" fill="${i%2?'#ef9691':'#ffe1a7'}"/>`);
      break;
    }
    case 'orchard':art=o.color?rect(0,0,w,h,o.color,.02,`fill-opacity=".32" stroke="${o.color}" stroke-width=".05"`):box('#e1eecf','#779665');break;
    case 'shrub':art=use('bush'+variant,w/2,h/2,w/2);break;
    case 'septic':
      art=box('#d9ded9','#748580')+range(5,i=>{
        const cx=(i+.5)*w/5,cy=h/2,r=Math.min(h*.43,w/11),a=r*.66;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f2eb" stroke="#607575" stroke-width=".04"/>`+
          line(`M${cx-a} ${cy-a}l${2*a} ${2*a}M${cx-a} ${cy+a}l${2*a} ${-2*a}`,'#71817e',.03);
      });break;
  }
  return `<g transform="translate(${x} ${y})">${art}</g>`;
}
function sitePlan(data=project){return Boolean(data.site&&Array.isArray(data.dimensions))}
function parcelArea(data){
  return data.objects.filter(o=>o.kind==='parcel').reduce((sum,o)=>sum+area(o),0);
}
function surveyVisible(){return edit?showEditSurvey:showSize}
function siteLabels(){
  const labels=project.objects.filter(o=>!o.hidden&&o.kind!=='text'&&o.showLabel!==false&&s>=(o.minScale||0));
  const auto=[];
  for(const [key,name] of [['vines','Виноградник'],['raised','Високі грядки'],['flowers','Клумби']]){
    const subset=project.objects.filter(o=>o.group===key&&!o.hidden);
    if(!subset.length||key==='flowers'&&s<14)continue;
    const b=box({points:subset.flatMap(planCorners)});
    auto.push({name,id:subset[0].id,label:[b.x+b.w/2,b.y-(key==='vines'&&surveyVisible()?1.1+20/s:12/s)]});
  }
  const taken=[];
  return [...labels,...auto].map(o=>{
    const [x,y]=anchor(o),k=clamp(s/24,.73,1.12);
    measure.font='600 12.5px Arial';
    const half=(measure.measureText(o.name).width+23)*k/2;
    const a=x*s,b=y*s;
    if(taken.some(t=>Math.abs(t.x-a)<t.half+half&&Math.abs(t.y-b)<t.k*12+k*12+2))return '';
    taken.push({x:a,y:b,half,k});
    return label(o);
  }).join('');
}
function surveyMarks(){
  const style='stroke="#526774" stroke-width="'+.95/s+'"';
  const caption=(x,y,name)=>`<g transform="translate(${x} ${y}) scale(${1/s})">${rect(-23,-8,46,16,'white',3,'opacity=".93"')}<text text-anchor="middle" y="4" font-size="11" fill="#344d5c">${name}</text></g>`;
  let html='';
  if(surveyVisible()&&s>=7)for(const [a,b] of project.dimensions||[]){
    const len=distance(a,b),u=(a[1]-b[1])/len*4/s,v=(b[0]-a[0])/len*4/s;
    html+=path('M'+a+'L'+b+[a,b].map(([x,y])=>'M'+[x-u,y-v]+'L'+[x+u,y+v]).join(''),'none',style);
    if(len*s>46&&s>7)html+=caption((a[0]+b[0])/2,(a[1]+b[1])/2,num(len)+' м');
  }
  if(showLevels)for(const [x,y,z] of project.heights||[]){
    html+=`<circle cx="${x}" cy="${y}" r="${2/s}" fill="#425667"/>`+caption(x+25/s,y-6/s,num(z));
  }
  if(showNames&&s>=18)project.objects.filter(o=>o.kind==='vine'&&!o.hidden).forEach((o,i)=>{
    const [x,y]=o.points[1];
    html+=`<text x="${x}" y="${y-5/s}" font-size="${10/s}" text-anchor="middle" fill="#385432" stroke="white" stroke-width="${2/s}" paint-order="stroke">${i+1}</text>`;
  });
  return html;
}
function focusSite(target){
  const zones={
    house:['house','deck','entry','stairs','septic','concrete'],
    garden:['greenhouse','orchard','compost','pond','flower','gazebo','raised','base'],
    vines:['vine']
  };
  if(!Object.hasOwn(zones,target))return fit();
  const subset=project.objects.filter(o=>!o.hidden&&zones[target].includes(o.kind));
  if(!subset.length)return fit();
  const bounds=box({points:subset.flatMap(planCorners)});
  const margin=target==='house'?1.5:3;
  focusBox(bounds.x-margin,bounds.y-margin,bounds.w+2*margin,bounds.h+2*margin);
}
function focusBox(x,y,w,h){
  const W=stage.clientWidth,H=stage.clientHeight;
  fit();
  zoom=clamp(Math.min((W-60)/w,(H-156)/h)/s,1,Math.max(12,project.w/2,project.h/2));
  layout({point:[x+w/2,y+h/2],pixel:[W/2,H/2]});
}
// Angles run clockwise from the top of the drawing. Legacy survey files
// used a north arrow 92.25 degrees to the left of vertical.
const defaultNorth=22.35;
function northAngle(data=project){
  return data.north??(sitePlan(data)?Number((360-92.25+defaultNorth).toFixed(2)):defaultNorth);
}
function siteNav(){
  $('zones').hidden=!sitePlan();
  $('wind').hidden=!sitePlan();
  const north=document.querySelector('.north');
  north.querySelector('svg').style.transform=`rotate(${northAngle()}deg)`;
  north.title=`Північ · ${num(northAngle())}° за годинниковою стрілкою від верху плану`;
  $('reference').hidden=!(sitePlan()&&(showLevels||surveyVisible()&&s>=7));
}

function windRose(){
  const values=[16.6,8.5,16.1,6.9,13.9,10.2,14.7,13];
  const names=['Пн','ПнСх','Сх','ПдСх','Пд','ПдЗх','Зх','ПнЗх'];
  let lines='',captions='',vertices=[];
  values.forEach((value,i)=>{
    const angle=(northAngle()-90+45*i)*Math.PI/180;
    const at=r=>[Math.cos(angle)*r,Math.sin(angle)*r];
    const [x,y]=at(128);
    vertices.push(at(value*5.6));
    lines+=line('M0 0L'+at(101),'#9fb7ab',1);
    captions+=`<text x="${x}" y="${y-3}" font-weight="600">${names[i]}</text><text x="${x}" y="${y+13}">${num(value)}%</text>`;
  });
  showForm('Роза вітрів',`<svg width="100%" viewBox="-162 -162 324 324" font-size="13" text-anchor="middle" fill="#264635">
    ${[28,56,84].map(r=>'<circle r="'+r+'" stroke="#c3d2cb" fill="none"/>').join('')}
    ${lines}${path(pointsPath(vertices),'#539d78','fill-opacity=".32" stroke="#216549" stroke-width="2"')}${captions}
    </svg><p>Напрямки й частки вітрів з вихідного плану. Північ — ${num(northAngle())}° за годинниковою стрілкою від верху плану.</p>`);
}
