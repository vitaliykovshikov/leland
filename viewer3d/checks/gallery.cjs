// Synthetic example E. Keep all fixtures independent of personal plans.
const objects=[
  {kind:'concrete',name:'Бетон',points:[[1,1],[11,1],[11,6],[8,6],[8,8],[1,8]]},
  {kind:'house',name:'Будинок',x:2,y:1.5,w:7,h:4.9},
  {kind:'parking',name:'Парковка',x:1,y:8,w:5,h:6},
  {kind:'path',name:'Плитка',points:[[6,7],[12,7],[12,4],[13.6,4],[13.6,8.6],[7.6,8.6],[7.6,13],[6,13]]},
  {kind:'pool',name:'Басейн',x:14,y:1.6,w:6.5,h:4.2},
  {kind:'pond',name:'Ставок',x:8.45,y:10,w:4,h:3.5,color:'#439aa5'},
  {kind:'dugout',name:'Копанка',points:[[15,9],[17,8],[20.5,8.6],[21,10],[20.8,13],[18,13.8],[17,12],[15,12.7],[14.5,11]]},
  {kind:'rect',name:'Майданчик',x:9,y:6,w:2,h:1,paved:true,color:'#c17a54',originalColor:'#77a3c8'},
  {kind:'walk',name:'До ставка',weight:1,roundStart:false,roundEnd:true,smooth:true,
    points:[[6.8,13],[6.8,13.45],[7.3,14.1],[9.4,14.75],[12.3,14.45],[13.4,13.4],[13.45,10.9],[12.8,8.2]]},
  {kind:'walk',name:'До басейну',x:13.6,y:6.15,w:4.2,h:1.55,weight:1,
    curve:[['m',[0,1]],['c',[.35,1],[1,1],[1,0]]]},
  {kind:'road',name:'Вулиця',weight:4.4,markings:true,points:[[0,17.8],[12,17.8],[18,18.6],[58,18.6]]},
  {kind:'road',name:'Заїзд',weight:4.6,markings:false,points:[[3.5,14],[3.5,15.65]]},
  {kind:'entry',name:'Вхід',x:4.62,y:6.4,w:2.25,h:.76},
  {kind:'stairs',name:'Сходи',x:5.1,y:7.16,w:1.4,h:1.5},
  {kind:'deck',name:'Тераса',x:9,y:1.5,w:3,h:4.5},
  {kind:'carport',name:'Навіс',x:1.2,y:8,w:3.6,h:6},
  {kind:'greenhouse',name:'Теплиця',x:21.6,y:1.1,w:3.5,h:2.5},
  {kind:'shed',name:'Сарай',x:25.9,y:1.1,w:3.6,h:2.4,color:'#698571'},
  {kind:'base',name:'База',x:30.1,y:1.1,w:3.3,h:2.6},
  {kind:'pergola',name:'Пергола',x:21.55,y:5.2,w:4,h:3,color:'#b77f47'},
  {kind:'gazebo',name:'Альтанка',x:25.9,y:10,w:2.5,h:4},
  {kind:'carportShed',name:'Навіс із сараєм',x:29.6,y:8,w:3.6,h:8.4},
  {kind:'well',name:'Криниця',x:27.8,y:5,w:1.2,h:1.2,color:'#cfb78b'},
  {kind:'septic',name:'Септики',x:30.05,y:5,w:3.1,h:.76},
  {kind:'grill',name:'Мангал',x:26.1,y:7.3,w:1,h:.5},
  {kind:'birdFeeder',name:'Годівничка',x:21.8,y:9.4,w:.6,h:.5},
  {kind:'firePit',name:'Вогнище',x:22.7,y:11.2,w:1.4,h:1.4,color:'#baa993'},
  {kind:'fountain',name:'Фонтан',x:22.4,y:14,w:1.5,h:1.5,color:'#429eb3'},
  {kind:'manhole',name:'Люк',x:28.1,y:7.2,w:.8,h:.8}
];
for(const o of require('./garden.cjs').objects){
  if(o.points)objects.push({...o,points:o.points.map(([x,y])=>[x+34,y])});
  else objects.push({...o,x:o.x+34});
}
// Add the plain plants and drawing tools below the original 49 physical samples.
for(let variant=0;variant<4;variant++){
  objects.push({kind:'tree',variant,name:'Дерево '+(variant+1),x:1+4*variant,y:22.5,w:3,h:3},
    {kind:'shrub',variant,name:'Кущ '+(variant+1),x:1.75+4*variant,y:27,w:1.5,h:1.5});
}
objects.push(
  {kind:'walk',name:'Шаблон',x:17,y:22.5,w:4,h:6,weight:1.1,rotation:18},
  {kind:'area',name:'Мощена зона',points:[[22,23],[25,22],[27,24],[26,28],[22,27]],paved:true},
  {kind:'circle',name:'Мощене коло',x:28,y:23,w:4,h:4,paved:true},
  {kind:'parcel',color:'#41955e',name:'Контур',points:[[34,22],[57,22],[57,29],[34,29]]},
  {kind:'area',name:'Зона',points:[[35,23],[38,23],[39,24],[38,28],[35,27]]},
  {kind:'rect',name:'Прямокутник',x:40,y:24,w:3,h:2,rotation:25},
  {kind:'circle',name:'Коло',x:44,y:23,w:3,h:3},
  {kind:'line',name:'Пряма',points:[[48,23],[56,23]]},
  {kind:'line',name:'Ламана',points:[[48,25],[50,24],[53,25],[56,24]]},
  {kind:'line',name:'Плавна',points:[[48,27],[50,26],[53,27],[56,26]],smooth:true},
  {kind:'redline',name:'Червона лінія',points:[[48,28],[56,28]]},
  {kind:'text',name:'Креслення',x:40,y:27,w:7,h:1.3}
);
// Append to preserve the original fixture IDs and performance samples.
const species=require('../../species.js');
const existing=new Set(objects.map(o=>o.species));
Object.entries(species).filter(([key])=>!existing.has(key)).forEach(([key,v],i)=>{
  const {kind,name,diameter:d}=v;
  objects.push({kind,name,species:key,x:3.4+(i%9)*6.4-d/2,y:33+Math.floor(i/9)*6.4-d/2,w:d,h:d});
});
module.exports={version:1,name:'Споруди, водойми й сад',w:58,h:69,north:22.35,
  objects:objects.map((o,i)=>({x:0,y:0,note:'',...o,id:'o'+(i+1)}))};
