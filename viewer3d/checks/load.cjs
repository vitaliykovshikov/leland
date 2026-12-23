// Example D. Keep the same sheet, base objects and camera at both loads.
const gallery=require('./gallery.cjs');
module.exports=function load(extraTrees=false){
  const objects=gallery.objects.slice(0,49).map((o,i)=>({...o,id:'o'+(i+1)}));
  const add=props=>objects.push({id:'o'+(objects.length+1),x:0,y:0,note:'',...props});
  for(let i=0;i<51;i++){
    const kind=['tree','shrub','flower','well','tree','raised'][i%6];
    const d=kind==='tree'?2.7:1.1;
    add({name:'Зразок '+(i+1),kind,w:d,h:d,x:1+(i%17)*4.5,y:22+4*Math.floor(i/17)});
  }
  if(extraTrees)for(let i=0;i<500;i++){
    const species=[undefined,'apple','spruce','birch','cherry'][i%5];
    const d=2.1+.12*(i%6);
    add({name:'Дерево '+(i+1),kind:'tree',species,w:d,h:d,
      x:.8+(i%25)*3.2,y:34+Math.floor(i/25)*3.1,rotation:(i*23)%360});
  }
  return {version:1,w:81,h:97,north:22.35,name:'D · '+objects.length,objects};
};
