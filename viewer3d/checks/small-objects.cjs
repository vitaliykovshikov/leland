// Close-up from the same templates as the synthetic library plan.
const gallery=require('./gallery.cjs');
const positions={
  well:[.35,.4],birdFeeder:[2.05,.59],grill:[3.2,.6],septic:[2,1.6],
  firePit:[.3,2.48],fountain:[2.1,2.65],manhole:[4.2,2.85]
};
module.exports={...gallery,name:'Малі об’єкти',w:5.5,h:4.5,
  objects:gallery.objects.filter(o=>positions[o.kind]).map(o=>{
    const [x,y]=positions[o.kind];
    return {...o,x,y};
  })};
