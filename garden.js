// Vector symbols use metres as their coordinate system.
const garden = (() => {
  const range = (n, make) => Array.from({length:n},(_,i)=>make(i)).join('');
  let seed = 32;
  const rand = () => (seed = seed*16807%2147483647)/2147483647;
  const round = n => +n.toFixed(3);
  const rect = (x,y,w,h,fill,r=0,extra='') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const circle = (x,y,r,fill,extra='') =>
    `<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${fill}" ${extra}/>`;
  const path = (d,fill,extra='') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const use = (id,x,y,k=1,angle=0) => `<use href="#${id}" transform="translate(${x} ${y}) scale(${k}) rotate(${angle})"/>`;
  const line = (d,col,w) => path(d,'none',`stroke="${col}" stroke-width="${w}"`);
  const outline = (c,w) => `stroke="${c}" stroke-width="${w}"`;
  const pattern = (id,w,h,art) => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${art}</pattern>`;
  const gradient = (id,start,end,x=0,y=1) => `<linearGradient id="${id}" x2="${x}" y2="${y}"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient>`;
  const palettes = [
    ['#3f6941','#54804a','#729b52','#8cb362','#a7c979','#c6da8b'],
    ['#496537','#67843d','#8da949','#a7bf5d','#bfd57b','#d6e898'],
    ['#305c42','#3f754c','#598e55','#74a865','#8fbd7e','#b4d497'],
    ['#516731','#6a843d','#8fa04d','#aab957','#c3ca68','#dcdd85']
  ];
  function blob(x,y,r,points=24,rough=.19){
    const p = Array.from({length:points},(_,i)=>{
      const a=i*2*Math.PI/points, size=r*(1-rough*rand());
      return [round(x+Math.cos(a)*size),round(y+Math.sin(a)*size)];
    });
    const mid = i => p[i].map((v,j)=>round((v+p[(i+1)%points][j])/2));
    return 'M'+mid(points-1)+range(points,i=>'Q'+p[i]+' '+mid(i))+'Z';
  }
  function tree(index){
    const c = palettes[index];
    let result = path(blob(0,0,1,57,.15), c[0],outline(c[0],.014));
    const tufts=[];
    for(let i=0;i<13;i++){
      const a=i*Math.PI*2/13;
      const x=Math.cos(a)*.68,y=Math.sin(a)*.68;
      tufts.push([x,y,.31+rand()*.075]);
    }
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7;
      tufts.push([Math.cos(a)*.34,Math.sin(a)*.34,.32+rand()*.12]);
    }
    tufts.push([-.07,-.04,.38]);
    for(const [x,y,r] of tufts){
      const tone = Math.max(1,Math.min(3,Math.round(2.1-(x+y)*.94+rand()*.8)));
      result+=path(blob(x,y,r,28,.32),c[tone-1])+path(blob(x-.016,y-.025,r*.94,29,.28),c[tone]);
      result+=path(blob(x-.05,y-.065,r*.76,25,.39),c[tone+1],'opacity=".72"');
      result+=range(25,i=>{
        const a=rand()*Math.PI*2,d=rand()*.87*r;
        return circle(x+Math.cos(a)*d-.035,y+Math.sin(a)*d-.05,.009+rand()*.038,i%3?c[tone+2]:c[tone-1],'opacity=".55"');
      });
    }
    result+=`<g opacity=".22" stroke="#354327" stroke-width=".014" fill="none" stroke-linecap="round">${range(9,i=>`<path transform="rotate(${i*40+rand()*20})" d="M0 0Q.08 -.17 -.03 -.39L.01 -.67M-.03 -.39L-.19 -.55M.02 -.22L.17 -.4L.19 -.55"/>`)}</g>`;
    return `<g id="tree${index}">${result}</g>`;
  }
  function shrub(i){
    const c=palettes[i%4];
    return `<g id="bush${i}">`+circle(.09,.12,1,'#31461e','opacity=".24"')+path(blob(0,0,1,32),c[0])+path(blob(-.06,-.08,.93,40,.27),c[2])+range(44,j=>{
      const a=rand()*6.28, d=rand()*.85;
      return circle(Math.cos(a)*d-.05,Math.sin(a)*d-.06,.06+rand()*.13,c[1+Math.floor(rand()*5)],'opacity=".84"');
    })+(i>3?range(14,j=>circle(rand()*1.3-.65,rand()*1.22-.61,.105,j%3?'#fff4da':'#e5ae88')):'')+'</g>';
  }
  function woodland(){
    // Repeat overlapping crowns across tile boundaries without splitting the forest into objects.
    const crowns=[[.8,.6,2.1,2],[4.5,.9,2.35,0],[8,.5,1.85,2],
      [2.6,3.6,2.3,0],[6.5,4.2,2.15,2],[9.5,3.5,1.65,1],
      [.5,6.5,1.8,2],[4.2,7,2.4,2],[8.1,6.9,2,0]];
    const tile=crowns.map(([x,y,r,t],i)=>{
      let art='';
      for(const a of [x,x-10,x+10])for(const b of [y,y-9,y+9]){
        if(a+r*1.2>0&&a-r*1.2<10&&b+r*1.2>0&&b-r*1.2<9)
          art+=use('tree'+t,a,b,r,i*43);
      }
      return art;
    }).join('');
    return pattern('woodland',10,9,rect(0,0,10,9,'#477245')+tile);
  }
  // Types share the editable diameter and geometry of an ordinary tree or shrub.
  const species=plantSpecies;
  function speciesSymbols(){
    const spin=(count,angle,draw)=>range(count,i=>
      `<g transform="rotate(${round(angle+360*i/count)})">${draw(i)}</g>`);
    const scatter=(count,draw)=>range(count,i=>{
      const r=.78*Math.sqrt((i+.5)/count);
      return `<g transform="rotate(${round(i*137.51)}) translate(0 ${round(-r)})">${draw(i)}</g>`;
    });
    const blossom=spin(5,0,()=>circle(0,-.076,.065,'#ffe2ee',outline('#de94ac',.012)))+circle(0,0,.036,'#e7ac43');
    const bloom=(petals,r,color,center)=>spin(petals,0,i=>
      `<ellipse cy="-${r*.57}" rx="${r*.34}" ry="${r*.51}" fill="${color}" stroke="#59313d" stroke-opacity=".18" stroke-width=".012" opacity="${i%2?.88:1}"/>`)+circle(0,0,r*.32,center);
    const foliage=(dark,light)=>spin(11,0,i=>
      path('M0 0Q-.45 -.46 0 -.98Q.46 -.46 0 0',i%2?dark:light,outline(dark,.027))+
      line('M0 -.1V-.86',dark,.025));
    const cluster=(light,dark)=>spin(6,0,i=>circle(0,-.104,.094,i%2?light:dark,outline(dark,.009)))+
      circle(0,0,.115,light);
    const berries=(color,count=6)=>range(count,i=>{
      const a=i*2.4,r=.047*Math.sqrt(i),x=r*Math.cos(a),y=r*Math.sin(a);
      return circle(x,y,.052,color,outline('#462c35',.009))+circle(x-.012,y-.016,.014,'#ffffff99');
    });
    const fruit=(key,i)=>{
      if(key==='sweetCherry')return line('M-.07 .03L0 -.12L.07 .03','#6a491d',.022)+
        circle(-.065,.043,.069,'#a31e35')+circle(.065,.034,.069,'#e13140');
      if(key==='pear')return path('M0 -.14C-.065 -.14 -.045 -.07 -.1 .03A.112 .112 0 1 0 .1 .03C.05 -.06 .06 -.14 0 -.14','#e8ce49',outline('#867f26',.014));
      if(key==='magnolia')return bloom(9,.2,'#ffeff3','#d89259');
      const c={apple:'#da462d',plum:'#684497',peach:'#ff9d52'}[key];
      return circle(0,0,.106,c,outline('#573649',.014))+circle(-.03,-.038,.032,'#ffffff77')+
        line('M0 -.07Q.07 -.17 .13 -.1','#486826',.031);
    };
    const grass=(plumes,c)=>spin(33,9,i=>{
      const r=.67+(i*3%10)*.03;
      return line(`M0 0Q-.31 -.55 0 -${r}`,i%3?'#7c973d':'#b0bf59',.042);
    })+spin(plumes,5,i=>line('M0 0Q.14 -.46 0 -.72','#78672f',.026)+
      `<ellipse cy="-.72" rx="${plumes===8?.065:.097}" ry=".218" fill="${c}" stroke="#907749" stroke-width=".012"/>`);
    const symbols={
      grape:use('bush1',0,0,.92)+scatter(8,()=>berries('#503069',9)),
      actinidia:foliage('#315d36','#78a74e')+scatter(12,()=>circle(0,0,.097,'#b6c368',outline('#72843d',.024))),
      wisteria:use('bush0',0,0,.91)+scatter(10,()=>cluster('#c299e7','#8053bc')),
      wisteriaSmall:foliage('#31713f','#80aa59')+scatter(5,()=>cluster('#d4acf4','#9461cc')),
      veitchii:foliage('#903731','#e0663e')+scatter(8,()=>path('M0 .16L-.16 -.07L-.06 -.03L0 -.19L.07 -.03L.16 -.07Z','#be3535',outline('#8f2c24',.014))),
      elder:use('bush3',0,0,.97)+scatter(9,()=>berries('#322435',9)),
      viburnum:use('bush1',0,0,.96)+scatter(12,()=>berries('#dc2635')),
      hazel:use('bush2',0,0,.98)+scatter(8,()=>circle(-.065,0,.086,'#ad7a3f',outline('#6e4d25',.018))+circle(.06,.035,.086,'#d5a76a',outline('#83653c',.018))),
      cotoneaster:spin(9,3,i=>line('M0 0L0 -.92','#714f30',.031)+range(7,j=>
        circle(j%2?.075:-.075,-.27-j*.103,.107,i%2?'#326a42':'#558641')+
        circle(0,-.22-j*.1,.041,'#ee4636'))),
      pyracantha:use('bush2',0,0,.97)+scatter(15,()=>berries('#ff8420')),
      miscanthus:grass(8,'#eee2c1'),pennisetum:grass(6,'#c79d66'),
      periwinkle:foliage('#245638','#4a8861')+scatter(9,()=>bloom(5,.164,'#827af2','#f5f3de')),
      conica:range(4,i=>`<g transform="scale(${1-i*.21}) rotate(${i*20})">`+
        foliage(['#2b593e','#3b7751','#4e9757','#72a75f'][i],['#3c7b52','#559456','#75af61','#a8ce78'][i])+'</g>'),
      larch:spin(13,1,i=>line('M0 0L0 -.92','#69572d',.024)+range(8,j=>circle(j%2?.046:-.046,-.13-j*.103,.107,
        ['#539144','#a2c257','#75a734'][(i+j)%3]))),
      rowan:use('tree2',0,0,.94)+scatter(13,()=>range(9,i=>{
        const r=.046*Math.sqrt(i),x=r*Math.cos(i*2.4),y=r*Math.sin(i*2.4);
        return circle(x,y,.046,i%2?'#f5732c':'#d94323',outline('#93301d',.01))+circle(x-.012,y-.015,.011,'#ffd391');
      })),
      thuja:range(3,j=>`<g transform="rotate(${j*17}) scale(${1-.28*j})">`+
        spin(10,0,i=>path('M0 0L-.2 -.6L-.1 -.53L-.12 -.83L-.05 -.76L0 -1L.16 -.66L.1 -.7L.2 -.43Z',
          ['#185937','#298555','#60af56'][j],outline('#195f36',.022))+
          line('M0 -.1V-.83M0 -.55L-.105 -.67','#99ce6a',.024))+'</g>'),
      juniper:spin(10,7,i=>`<g transform="scale(${i%2?.86:1})">`+
        line('M0 0Q-.07 -.6 .1 -.93','#295963',.065)+
        range(6,j=>`<g transform="translate(${j*j*.003} ${-.15-j*.116}) rotate(${j%2?-32:38})">`+
          path('M0 .05Q-.18 -.05 0 -.25Q.19 -.03 0 .05',i%2?'#508687':'#74a699',outline('#335f63',.018))+'</g>')+'</g>'),
      lilac:use('bush2',0,0,.99)+scatter(10,()=>cluster('#d6acec','#ad6bc7')+
        circle(0,-.22,.092,'#eccdf6')),
      hydrangea:use('bush1',0,0,.98)+scatter(8,()=>cluster('#f5f8d3','#d0e584')+
        spin(5,0,()=>circle(0,-.073,.056,'#fffdf2'))),
      cinquefoil:use('bush0',0,0,.97)+scatter(13,()=>bloom(5,.151,'#ffe153','#d88a16')),
      ninebark:foliage('#65364a','#97415c')+scatter(14,i=>circle(0,0,.19,i%2?'#883650':'#ab5760'))+
        scatter(6,()=>bloom(6,.138,'#f9e0db','#efba99')),
      dogwood:foliage('#50823b','#a2be5a')+spin(7,0,()=>line('M0 0Q-.1 -.36 0 -.73M0 -.4L.16 -.57','#b7473a',.037))+
        scatter(8,()=>bloom(5,.115,'#f1f5e4','#d9d985')),
      hosta:range(2,j=>`<g transform="rotate(${j*20}) scale(${1-j*.44})">`+
        spin(7,8,i=>path('M0 -.1C-.42 -.08 -.4 -.65 0 -.99C.41 -.65 .44 -.08 0 -.1',
          i%2?'#559681':'#448572',outline('#cedd92',.047))+
          line('M0 -.15V-.88M0 -.18Q-.33 -.44 0 -.76M0 -.18Q.33 -.44 0 -.76','#a0ca94',.025))+'</g>'),
      peony:foliage('#35643c','#5e984b')+scatter(5,()=>bloom(10,.25,'#f086a4','#e14570')+
        bloom(7,.159,'#ffb0bc','#e05c88')+bloom(5,.086,'#f8769b','#ffd178')),
      iris:spin(21,1,i=>path('M0 0Q-.18 -.6 .09 -.99Q.06 -.56 0 0',i%2?'#41785d':'#8db45e'))+
        scatter(5,()=>bloom(3,.23,'#5943ac','#eeeaff')+'<g transform="rotate(60)">'+bloom(3,.16,'#a187ee','#ffd653')+'</g>'),
      echinacea:foliage('#477047','#82a44b')+scatter(6,()=>bloom(11,.217,'#ec78a4','#843e1d')+circle(0,-.015,.047,'#e8842f')),
      apple:use('tree1',0,0,.95)+scatter(14,i=>circle(0,.018,.083,'#5b492c','opacity=".55"')+
        circle(0,0,.074,i%3?'#d44230':'#ee702c',outline('#96302d',.012))+circle(-.024,-.028,.018,'#ffd5ae')),
      cherry:use('tree0',0,0,.94)+scatter(19,()=>blossom),
      birch:use('tree3',0,0,.97)+spin(9,4,i=>line(`M0 0Q-.08 -.28 .08 -${i%2?.59:.74}M0 -.36L-.18 -.55`,'#fcf7de',.023))+
        scatter(23,i=>circle(0,0,i%2?.12:.08,'#d7e98e','opacity=".46"')),
      spruce:range(4,j=>`<g transform="rotate(${j*16}) scale(${1-j*.22})">`+
        spin(12,0,i=>`<g transform="scale(1 ${i%2?.88:1})">`+
          path('M0 0L-.19 -.44L-.12 -.41L-.15 -.68L-.08 -.63L0 -1L.08 -.63L.15 -.68L.12 -.41L.19 -.44Z',
            ['#235242','#33725a','#529572','#8abe87'][j],outline('#204f40',.018))+
          line('M0 -.08V-.86M0 -.38L-.1 -.51M0 -.48L.085 -.58','#c2daa1',.012)+'</g>')+'</g>'),
      currant:use('bush2',0,0,.92)+scatter(10,()=>spin(4,12,()=>circle(0,-.087,.08,'#382843',outline('#211a2b',.01))+
        circle(-.022,-.11,.022,'#ae9bb9'))),
      lavender:circle(0,0,.62,'#68836b')+spin(25,0,i=>{
        const r=.7+(i*13%7)*.04;
        return path(`M0 0Q-.15 -.44 0 -${r}Q.16 -.44 0 0`,i%2?'#89a991':'#a8bba0')+
          line(`M0 0L0 -${r}`,'#425f48',.024)+
          range(4,j=>circle(j%2?.02:-.02,-r+j*.072,.067,i%2?'#7353a3':'#a57acc',outline('#604584',.009)));
      })+circle(0,0,.105,'#bed0a9')
    };
    for(const key of ['sweetCherry','plum','peach','pear','magnolia']){
      symbols[key]=use('tree'+(key==='plum'?2:1),0,0,.94)+scatter(key==='magnolia'?12:10,i=>fruit(key,i));
    }
    for(const [key,v] of Object.entries(species)){
      if(!v.base||key===v.base)continue;
      if(key.endsWith('Old')){
        symbols[key]=use('tree2',0,0,.99)+spin(7,9,()=>line('M0 0Q-.15 -.3 0 -.74M-.05 -.38L.19 -.51','#88613f',.04))+
          scatter(13,i=>fruit(v.base,i));
      }else if(['apple','plum','peach','pear','sweetCherry','magnolia'].includes(v.base)){
        symbols[key]=use('tree0',0,0,.91)+scatter(5,i=>fruit(v.base,i));
      }else symbols[key]=use('species-'+v.base,0,0,.96,16);
    }
    return Object.entries(symbols).map(([key,art])=>`<g id="species-${key}">${art}</g>`).join('');
  }
  function definitions(){
    seed=391;
    return range(4,tree)+range(6,shrub)+woodland()+speciesSymbols()+
      gradient('wood','#f2d0a6','#dab18a',1,1)+gradient('water','#59b5c0','#9ce0db',1,1)+
      gradient('carPaint','#eee','#fff',1,0)+gradient('glass','#273838','#697e7d',1,1)+
      pattern('tile',.19,.29,line('M.02 0V.29M0 .28H.19','#7e3d2e',.018)+line('M.06 0V.27','#ffe6b9',.025))+
      pattern('slat',.16,1,line('M.01 0V1','#a97853',.018)+line('M.04 0V1','#fce0bc',.03))+
      pattern('pavers',.8,.8,rect(0,0,.8,.8,'#e5dfd3')+rect(0,.4,.4,.4,'#dad5cb')+rect(.4,0,.4,.4,'#ede8df')+line('M0 0H.8V.8H0V0M.4 0V.8M0 .4H.8','#b4afa4',.018))+
      pattern('stone',1,.8,rect(0,0,1,.8,'#d4d3ca')+rect(.5,.4,.5,.4,'#e1ded5')+line('M0 0H1V.8H0V0M.5 0V.8M0 .4H1','#a9aba2',.018))+
      pattern('ripples',1.4,1,range(11,i=>line(`M${rand()*1.2} ${rand()}q.07 .045 .14 0t.13 0`,'#d8faf3',.018)))+
      `<g id="seat">${rect(-.26,-.25,.52,.5,'#765330',.09)}${rect(-.24,-.28,.48,.47,'#fff9e8',.08)}${rect(-.26,-.31,.52,.09,'#e7d7bb',.04,outline('#9f835c',.02))}</g>`+
      `<g id="veg">${range(8,i=>`<ellipse cx=".105" cy="0" rx=".13" ry=".062" transform="rotate(${i*45})" fill="${i%2?'#648344':'#80ab4a'}" stroke="#426032" stroke-width=".012"/>`)}${circle(0,0,.09,'#b4cc74')}</g>`;
  }
  function house(type){
    const face=(d,c)=>path(d,c)+path(d,'url(#tile)','opacity=".34"')+path(d,'none',outline('#834832',.075))+path(d,'none',outline('#efad81',.029));
    const base=rect(.2,.27,11.26,8.2,'#384022',.08,'opacity=".19"')+
      rect(-.01,-.01,11.02,8.02,'#f9e5ca',.05,outline('#674b34',.07));
    if(type==='flat')return base+rect(.12,.12,10.76,7.76,'#cc8261',0,outline('#944e38',.12))+
      rect(.38,.38,10.24,7.24,'#df9a73',0,outline('#f8c7a3',.09));
    if(type==='shed')return base+face('M.12 .12H10.88V7.88H.12Z','#d98159')+
      line('M.14 .22H10.86','#f9c59a',.17)+line('M.14 7.78H10.86','#924b35',.17);
    if(type==='gable')return base+face('M.12 .12H10.88V4H.12Z','#e8a07a')+
      face('M.12 4H10.88V7.88H.12Z','#cf7451')+line('M.12 4H10.88','#9f5138',.13);
    const hip=base+
      face('M.12 .12H10.88L7 4H4Z','#e8a07a')+
      face('M.12 .12L4 4L.12 7.88Z','#d98159')+
      face('M10.88 .12L7 4L10.88 7.88Z','#b96344')+
      face('M.12 7.88L4 4H7L10.88 7.88Z','#cf7451')+
      line('M4 4H7','#9f5138',.17)+line('M4 3.96H7','#f5ab7e',.07);
    if(type==='hip')return hip;
    return hip+
      face('M3.94 7.9L5.92 5.36L5.92 7.9Z','#df8963')+
      face('M7.9 7.9L5.92 5.36L5.92 7.9Z','#b95c42')+
      rect(8.25,1.37,.73,.98,'#623c2b',0,'opacity=".35"')+rect(8.05,1.18,.67,.88,'#fff1da',0,outline('#734e38',.05))+rect(8.19,1.32,.39,.6,'#674a3b')+
      [2.7,7.75].map(x=>rect(x,5.51,.66,.9,'#f3e3cb',.02,outline('#814c37',.05))+rect(x+.09,5.6,.48,.71,'url(#glass)')+line(`M${x+.09} 5.95h.48`,'#ddd6c2',.038)).join('');
  }
  function deck(){
    return rect(0,0,4,6,'url(#wood)',.03,outline('#936e4b',.055))+rect(0,0,4,6,'url(#slat)')+
      rect(.13,.13,3.74,5.74,'none',0,outline('#a67b52',.03))+
      use('seat',1.23,1.04,-1,0)+use('seat',2.77,1.04,1,180)+use('seat',2,.34)+
      use('seat',2,1.75,1,180)+circle(2.05,1.11,.65,'#7f633d','opacity=".5"')+circle(2,1.03,.62,'#faf4da',outline('#8f764a',.036))+use('bush0',2,1.03,.18)+
      use('bush2',.49,.48,.45)+use('bush4',3.54,.48,.41)+
      rect(.58,4.07,2.84,.88,'#ad8661',.1)+rect(.55,4,2.8,.86,'#f8f3e5',.1,outline('#b49d79',.04))+
      range(3,i=>rect(.68+i*.86,4.11,.82,.53,'#ebe8da',.06,outline('#c3b99d',.025)))+
      rect(.88,5.16,2.25,.54,'#fcf3db',.06,outline('#866a4b',.032))+use('bush2',3.58,5.53,.38);
  }
  // Unit-diameter stone basin, eight jets and a central nozzle, viewed from above.
  function fountain(color){
    const ring=(r,fill,stroke,weight)=>circle(0,0,r,fill,outline(stroke,weight));
    const repeat=(n,art)=>range(n,i=>`<g transform="rotate(${360*i/n})">${art}</g>`);
    return ring(.49,'#dfdbcc','#746f61',.02)+
      repeat(16,line('M0 -.415V-.48','#a8a393',.009))+
      ring(.446,'none','#fff7e8',.012)+
      ring(.411,color||'url(#water)','#557783',.023)+
      ring(.38,'none','#ebffff88',.009)+ring(.215,'none','#ebffff99',.008)+
      repeat(8,circle(0,-.305,.055,'none',outline('#e0fcff',.009))+
        circle(0,-.305,.028,'#f5ffff')+
        path('M-.013 -.095Q-.076 -.22 0 -.302Q-.038 -.216 .014 -.105Z','#f2ffff')+
        circle(.046,-.264,.01,'#ebffff'))+
      ring(.124,'#e1d7bd','#757870',.013)+ring(.089,'#46a7bc','#fff8e6',.014)+
      ring(.045,'#defbff','#ffffff',.012)+circle(-.01,-.01,.022,'#fff');
  }
  // Top view of a stone well with a wooden windlass. The outer diameter is one unit.
  function well(color){
    const wood=outline('#513722',.018);
    return circle(0,0,.488,color||'#d6c5a7',outline('#635442',.024))+
      range(12,i=>`<g transform="rotate(${i*30+15})">${line('M0 -.34V-.48','#46382688',.014)}</g>`)+
      circle(0,0,.458,'none',outline('#ffffff66',.014))+
      circle(0,0,.337,'#153845',outline('#54493a',.022))+
      circle(.018,.032,.29,'#347788')+
      line('M-.18 .15Q-.08 .25 .04 .22M.08 .21l.06 -.03M.06 -.2l.1 .05','#8acacc',.019)+
      rect(-.411,-.05,.822,.12,'#b87940',.025,wood)+
      line('M-.32 -.018H.32','#efbc7c',.018)+
      range(2,i=>rect(i*.79-.45,-.098,.11,.196,'#976034',.016,wood))+
      rect(-.085,-.068,.17,.15,'#f4db9f',.018,wood)+
      range(4,i=>rect(-.06+i*.035,-.062,.012,.138,'#a07849'))+
      line('M.434 0V.158H.367','#423a31',.034)+circle(.365,.158,.034,'#cb9259',wood);
  }
  function manhole(color){
    const metal=color||'#657571';
    const ribs=range(5,i=>{
      const y=(i-2)*.105,x=round(Math.sqrt(.29**2-y**2));
      return rect(-x,y-.02,2*x,.04,'#17252188',.018)+
        rect(-x,y-.033,2*x,.021,'#ffffff66',.01);
    });
    return circle(0,0,.485,metal,outline('#2d3937',.03))+
      circle(0,0,.444,'none',outline('#ffffff66',.018))+
      circle(0,0,.392,'none',outline('#192523',.032))+
      circle(0,0,.36,'none',outline('#ffffff55',.012))+
      `<g transform="rotate(-45)">${ribs}</g>`+
      range(2,i=>rect(-.06,i*.61-.325,.12,.04,'#172321',.018,outline('#ffffff66',.009)));
  }
  function pool(){
    return rect(-.35,-.35,7.2,4.9,'url(#wood)',.12,outline('#b59970',.04))+rect(-.35,-.35,7.2,4.9,'url(#slat)',.12)+
      rect(0,0,6.5,4.2,'#fff9ed',.4,outline('#95896b',.04))+
      rect(.2,.2,6.1,3.8,'#418f99',.27)+rect(.29,.28,5.97,3.67,'url(#water)',.23)+
      rect(.29,.28,5.97,3.67,'url(#ripples)',.23,'opacity=".65"')+
      range(3,i=>path(`M.28 ${.9+i*.18}a${1.2-i*.18} ${1.2-i*.18} 0 0 1 0 ${2.4-i*.36}`,'#e1ffff','fill-opacity=".19" '+outline('#e6fcf8',.032)))+
      line('M5.1 .05V.6M5.65 .05V.6M5.1 .32h.55M5.1 .53h.55','#517e80',.076)+line('M5.09 .05V.6M5.64 .05V.6M5.1 .32h.55M5.1 .53h.55','#f9fcf9',.04);
  }
  function car(){
    return rect(.17,.19,2.37,4.63,'#424338',.49,'opacity=".26"')+rect(0,0,2.3,4.56,'url(#carPaint)',.49,outline('#696f68',.053))+
      rect(-.12,1.3,2.54,.17,'white',.07,outline('#666f67',.036))+
      path('M.18 1.1Q1.15 .8 2.12 1.1V3.89Q1.15 4.1 .18 3.89Z','url(#glass)')+
      rect(.37,1.7,1.56,1.68,'#fff',.15,outline('#bfcbc7',.042))+
      line('M.13 .95L.44 1.8M2.17 .95L1.86 1.8M.17 4L.42 3.29M2.13 4L1.88 3.29M.12 2.5H.4M2.18 2.5H1.9','#efefeb',.074)+
      line('M.22 4.26l.4 .09M2.08 4.26l-.4 .09','#b66a4d',.097)+line('M.25 .38l.42 -.16M2.05 .38L1.63 .22','#aab5ac',.084);
  }
  function parking(){
    return rect(0,0,5,6,'url(#stone)',.03,outline('#95978b',.045))+`<g transform="translate(1.35 .71)">${car()}</g>`;
  }
  function pergola(color='#bc8651'){
    const timber=outline('#654428',.028);
    return rect(.14,.14,3.72,2.72,'#dcc8a72b')+
      range(10,i=>rect(.25+i*.4,.12,.13,2.88,'#40332038',.015))+
      range(2,i=>rect(.04,.2+i*2.39,3.92,.21,color,.025,timber))+
      range(10,i=>{
        const x=.13+i*.4;
        return rect(x,.02,.14,2.96,color,.014,timber)+line(`M${x+.04} .05v2.9`,'#fff2cd88',.035);
      })+
      range(4,i=>{
        const x=.18+3.64*(i%2),y=.28+2.44*Math.floor(i/2);
        return rect(x-.115,y-.115,.23,.23,color,.02,timber)+circle(x,y,.035,'#fff1cd');
      });
  }
  function firePit(color='#baa993'){
    return circle(0,0,.485,color,outline('#645748',.03))+
      range(12,i=>`<g transform="rotate(${i*30})">${line('M0 -.34V-.48','#54453899',.018)}</g>`)+
      circle(0,0,.35,'#3c312d',outline('#716354',.022))+
      range(2,i=>`<g transform="rotate(${i?35:-35})">${rect(-.29,-.05,.58,.1,'#9c5534',.025,outline('#341e13',.016))}${line('M-.25 -.02H.25','#e79850',.018)}</g>`)+
      path('M0 .21C-.19 .21-.24 .02-.12-.12Q-.12-.04-.08-.025Q.02-.12-.02-.28C.1-.19 .16-.1 .13 0L.2-.075Q.24 .17 0 .21Z','#ff792f',outline('#a73d1c',.012))+
      path('M0 .17Q-.13 .14-.07 .02L-.035 .06Q.025 0 .015-.09Q.18 .1 0 .17Z','#ffe283');
  }
  function grill(color='#657079'){
    return rect(.01,.07,.98,.34,'none',.045,outline('#363531',.02))+
      rect(.07,.02,.86,.44,color,.03,outline('#322f2c',.021))+
      rect(.13,.075,.74,.33,'#352e2a',.015)+
      range(18,i=>circle(.18+i%6*.128,.125+Math.floor(i/6)*.11,.047,['#d65527','#7a4433','#ffad4a','#534643'][i%4]))+
      range(7,i=>{
        const x=.18+i*.107;
        return line(`M${x} .04V.47`,'#efe5d1',.014)+rect(x-.02,.385,.04,.11,'#a86434',.01,outline('#54381e',.009));
      });
  }
  function carport(color='#6e96a4'){
    return rect(.04,.04,3.52,5.92,'#dce2df',.04)+
      `<g transform="translate(.65 .71)">${car()}</g>`+
      rect(.04,.04,3.52,5.92,color,.04,'fill-opacity=".33" '+outline('#405561',.07))+
      range(8,i=>line(`M${.32+i*.42} .09v5.82`,'#ffffff77',.034))+
      range(3,i=>rect(.06,.22+i*2.7,3.48,.16,color,.018,outline('#42535c',.026)))+
      range(6,i=>rect(.025+i%2*3.3,.18+Math.floor(i/2)*2.7,.25,.25,color,.02,outline('#31404a',.04)));
  }
  function shed(color='#698571'){
    return rect(.03,.03,3.54,2.34,color,.025,outline('#39493f',.06))+
      rect(.065,1.2,3.47,1.13,'#16271e40')+
      range(11,i=>line(`M${.3+i*.3} .055v2.29`,'#101c182e',.045)+line(`M${.34+i*.3} .055v2.29`,'#ffffff52',.025))+
      rect(.03,1.115,3.54,.17,color,.02,outline('#2e3933',.03))+
      line('M.06 1.155H3.54','#ffffff80',.032)+
      rect(1.15,2.22,1.3,.15,'#cda974',.015,outline('#564739',.035))+line('M1.8 2.22v.15','#564739',.035);
  }
  function carportShed(color){
    return shed(color)+`<g transform="translate(0 2.4)">${carport(color)}</g>`;
  }
  function birdFeeder(color='#b15e39'){
    const edge=outline('#694329',.015);
    return rect(.035,.026,.53,.46,'#dca363',.022,edge)+
      rect(.064,.06,.472,.39,'#865130',.013)+
      range(15,i=>circle(.1+i%8*.056,.357+Math.floor(i/8)*.052,.019,i%3?'#f5ce74':'#fff1cc'))+
      rect(.01,.01,.58,.3,color,.018,edge)+rect(.02,.16,.56,.14,'#45241838')+
      line('M.01 .16H.59','#ffdda5',.024)+
      path('M.51 .42L.59 .48 .49 .46Q.34 .46 .38 .37Q.44 .3 .51 .42Z','#487083',outline('#263e45',.01))+
      circle(.39,.374,.046,'#304552')+circle(.378,.363,.009,'white')+
      path('M.35 .36L.304 .384 .35 .39Z','#ffb633')+path('M.417 .39Q.46 .38 .504 .443Q.428 .438 .417 .39Z','#aac5c3');
  }
  const outdoor={pergola,grill,carport,carportShed,shed,birdFeeder};
  function beds(tint=art=>art){
    return rect(0,0,6.4,5.4,'#e2d8bd',.12,outline('#ab9e73',.04))+
      range(6,i=>{
        const x=.34+i%3*2.02,y=.33+Math.floor(i/3)*2.57;
        return rect(x+.06,y+.1,1.68,2.17,'#98845e',.05)+rect(x,y,1.68,2.17,'#8c6547',.04,outline('#63482f',.04))+rect(x+.08,y+.08,1.52,2.01,'#765038',.02,outline('#d6a06e',.096))+
          tint(range(12,j=>use('veg',x+.36+j%3*.48,y+.36+Math.floor(j/3)*.48,i%2?.85:1.04,j*11)+(i===2||i===3?circle(x+.31+j%3*.48,y+.32+Math.floor(j/3)*.48,.064,'#f1964b'):'')));
      });
  }
  function borderPlants(){
    seed=14;
    let out=path('M.1 12Q1.6 12.4 2 10T2.6 6Q2 1 7 2T14 1.5Q17 1.1 21 2.5T26 3Q28 3 29.9 5V.1H.1Z','#aec884')+
      path('M29.9 11Q29 11 29 13V17Q29 19 26 19H22Q20 17 18 18T14 19.9H29.9Z','#afc888');
    const chain=(x,y,dx,dy,n,r)=>range(n,i=>use('bush'+Math.floor(rand()*6),round(x+dx*i+rand()*.28),round(y+dy*i+rand()*.28),round(r*(.62+rand()*.54))));
    out+=chain(.5,.56,.59,0,49,.62)+chain(.48,1.15,0,.55,22,.53)+chain(29.3,.7,0,.57,33,.48)+chain(15.7,19.28,.53,0,26,.51)+
      chain(6.37,19.23,.52,0,7,.59)+chain(7,1.42,.6,0,9,.46)+chain(20.5,1.7,.58,.09,13,.55)+
      chain(1.25,4.9,0,.5,7,.68)+chain(19.1,18.15,.55,0,4,.66)+chain(7.04,12.64,.56,0,6,.45)+chain(13.65,12.7,.53,0,6,.48);
    return out;
  }
  const shapes={house,deck,pool,parking,beds,borderPlants};
  function symbol(kind,roofType){
    if(kind==='tree')return range(4,i=>use('tree'+i,1,1));
    return shapes[kind](roofType);
  }
  return { definitions, species, beds, fountain, well, manhole, firePit, outdoor, symbol, use, rect, path, line, range };
})();
