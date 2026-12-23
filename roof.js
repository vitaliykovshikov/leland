// Shared by the classic 2D editor and the bundled 3D viewer. All lengths are metres.
const houseRoof=(()=>{
  const types={gable:'Двосхилий',shed:'Односхилий',hip:'Вальмовий',flat:'Плоский'};
  const defaultHeight=5.1695; // Top of the original model's chimney cap.
  function valid(o){
    if(o.roofType===undefined&&o.roofRiseM===undefined)return true;
    if(o.kind!=='house')return false;
    if(o.roofType!==undefined&&(typeof o.roofType!=='string'||!Object.hasOwn(types,o.roofType)))return false;
    return o.roofRiseM===undefined || (o.roofType!=='flat' && Number.isFinite(o.roofRiseM) &&
      o.roofRiseM>0 && o.roofRiseM<(o.heightM??defaultHeight));
  }
  function profile(o){
    // Unconfigured plans retain the original measured facade, ridge and flue.
    if(o.roofType===undefined&&o.roofRiseM===undefined)return null;
    const type=o.roofType??'gable',height=o.heightM??defaultHeight;
    const rise=type==='flat'?0:o.roofRiseM??height/(type==='shed'?6:3);
    return {type,height,rise,eaves:height-rise};
  }
  return {types,defaultHeight,valid,profile};
})();
if(typeof module!=='undefined')module.exports=houseRoof;
