// Independent garden section of example E. No data from saved projects.
const objects=[
  {kind:'borderPlants',name:'Бордюрні насадження',x:0,y:0,w:24,h:16},
  {kind:'forest',name:'Ліс',points:[[.6,1],[5.1,.8],[9,1.2],[9.7,3.2],[7.4,4.3],[5.8,3.9],[6,6],[1.6,6.8],[.7,4.7]]},
  {kind:'orchard',name:'Садок',x:1.6,y:7.5,w:8.6,h:6.2},
  {kind:'tree',species:'apple',name:'Яблуня',x:2,y:7.9,w:4,h:4},
  {kind:'tree',species:'cherry',name:'Вишня',x:6.3,y:8.45,w:3.2,h:3.2},
  {kind:'tree',species:'birch',name:'Береза',x:10.65,y:1.3,w:4.1,h:4.1},
  {kind:'tree',species:'spruce',name:'Ялина',x:15.85,y:1.45,w:3.6,h:3.6},
  {kind:'shrub',species:'currant',name:'Смородина',x:2.4,y:12,w:1.4,h:1.4},
  {kind:'shrub',species:'currant',name:'Смородина',x:4.1,y:12,w:1.4,h:1.4},
  ...Array.from({length:4},(_,i)=>({kind:'shrub',species:'lavender',name:'Лаванда',x:6.05+i*.97,y:12.29,w:.91,h:.91})),
  {kind:'vine',name:'Шпалера',points:[[10.8,6.25],[19.4,6.25]],count:10},
  {kind:'beds',name:'Грядки',x:13.95,y:7.3,w:5.4,h:5.4},
  {kind:'raised',name:'Висока грядка',x:19.9,y:8,w:1.2,h:3.9,color:'#79a344'},
  {kind:'raised',name:'Висока грядка',x:21.6,y:8,w:1.2,h:3.9,color:'#829d36'},
  {kind:'flower',name:'Клумба',x:10.4,y:13.35,w:4.1,h:1.08,color:'#cc3263'},
  {kind:'flower',name:'Клумба',x:17.32,y:13.35,w:4.1,h:1.08,color:'#ef942f'},
  {kind:'compost',name:'Компост',x:20.85,y:3.1,w:1.65,h:2.4,rotation:12}
];
module.exports={version:1,name:'Сад і город',w:24,h:16,north:22.35,
  objects:objects.map((o,i)=>({id:'o'+(100+i),x:0,y:0,note:'',...o}))};
