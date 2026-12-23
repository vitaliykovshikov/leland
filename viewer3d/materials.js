import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshStandardMaterial, RepeatWrapping
} from 'three';

// The cap UVs from ShapeGeometry and ExtrudeGeometry are in metres.
// Each tile repeats seamlessly and is shared by all colours in the same plot.
const patterns = {
  asphalt: {repeat:[1,1]},
  gravel: {repeat:[1.6,1.6]},
  paving: {repeat:[1/.8,1/.8], columns:2, rows:2},
  parking: {repeat:[1,1/.8], columns:2, rows:2},
  concrete: {repeat:[1/2.4,1/2.4], columns:1, rows:1},
  boards: {repeat:[1/1.28,1/2], columns:8, rows:0},
  water: {repeat:[1/3.6,1/2.4]}
};

function ripple(u,v) {
  // Periodic, warped wave fronts baked once, without an animation loop.
  const x=2*Math.PI*u, y=2*Math.PI*v;
  const a=x*5+Math.sin(3*y+x)+.45*Math.sin(4*y-3*x);
  const b=y*7+1.1*Math.sin(3*x+y)+.6*Math.cos(5*x-2*y);
  const light=Math.sin(a+b)*.5+Math.cos(b-a)*.5;
  return .78+.035*Math.sin(a)+.05*Math.cos(b)+.035*Math.cos(y+x)+.26*light**6;
}

function makeMap(kind) {
  const {repeat,columns,rows}=patterns[kind];
  const size=128, pixels=new Uint8Array(size*size*4);
  let seed=73;
  for(let j=0;j<size;j++) for(let i=0;i<size;i++) {
    const u=(i+.5)/size,v=(j+.5)/size;
    let shade;
    if(kind==='water') shade=ripple(u,v);
    else {
      seed=seed*16807%2147483647;
      const noise=seed/2147483647-.5;
      if(kind==='asphalt') shade=.86+noise*.25;
      else if(kind==='gravel') shade=.87+noise*.23-(noise<-.4 ? .12 : 0);
      else {
        const x=u*columns,y=v*rows;
        const seam=Math.min(Math.abs(x-Math.round(x)),rows ? Math.abs(y-Math.round(y)) : 1);
        const alternate=(Math.floor(x)+Math.floor(y))%2;
        if(kind==='boards') shade=seam<.045 ? .35 : .84+.09*alternate+.05*Math.sin(200*u+Math.sin(v*6.28))+noise*.05;
        else if(kind==='concrete') shade=seam<.005 ? .73 : .9+noise*.12;
        else shade=seam<.022 ? .48 : .85+.12*alternate+noise*.045;
      }
    }
    const k=4*(i+j*size);
    pixels[k]=pixels[k+1]=pixels[k+2]=Math.round(Math.min(1,shade)*255);
    pixels[k+3]=255;
  }
  const map=new DataTexture(pixels,size,size);
  map.name=kind;
  map.wrapS=map.wrapT=RepeatWrapping;
  map.repeat.set(...repeat);
  map.generateMipmaps=true;
  map.minFilter=LinearMipmapLinearFilter;
  map.magFilter=LinearFilter;
  map.needsUpdate=true;
  return map;
}

export function groundMaterial(cache,kind,color) {
  if(kind && !cache.has(kind))cache.set(kind,makeMap(kind));
  const map=cache.get(kind) || null;
  const water=kind==='water';
  return new MeshStandardMaterial({
    color,map,roughness:water ? .32 : .92,bumpMap:map,bumpScale:water ? .055 : .009,
    // Composited in plan order, still depth-tested against solid buildings.
    transparent:true,depthWrite:false
  });
}
