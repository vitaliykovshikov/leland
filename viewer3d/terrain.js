import { ShapeUtils, Vector2 } from 'three';
import { simple } from './surfaces.js';

const eps=1e-8;
const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

function contains(ring,p){
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const a=ring[j],b=ring[i];
    if(Math.abs(side(a,b,p))<eps && (p.x-a.x)*(p.x-b.x)+(p.y-a.y)*(p.y-b.y)<=eps)return true;
    if((a.y>p.y)!==(b.y>p.y) && p.x<a.x+(b.x-a.x)*(p.y-a.y)/(b.y-a.y))inside=!inside;
  }
  return inside;
}

// All triangles are counterclockwise in plan coordinates.
function triangle(a,b,c){
  const det=side(a,b,c);
  if(Math.abs(det)<eps)return;
  if(det<0)return triangle(b,a,c);
  const x=b.x-a.x,y=b.y-a.y,u=c.x-a.x,v=c.y-a.y;
  const m=x*x+y*y,n=u*u+v*v;
  const dx=(v*m-y*n)/(2*det),dy=(x*n-u*m)/(2*det);
  return {a,b,c,area:det/2,cx:a.x+dx,cy:a.y+dy,r2:dx*dx+dy*dy};
}

// Incremental Delaunay triangulation. Rebuild just the cavity around each
// new mark. A consistent input order also breaks ties on the same circle.
function triangulate(points){
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const x=Math.min(...xs),y=Math.min(...ys);
  const span=Math.max(Math.max(...xs)-x,Math.max(...ys)-y)*64;
  if(span<.001)return [];
  const all=[...points,{x:x-span,y:y-span},{x:x+2*span,y:y-span},{x,y:y+2*span}];
  const ids=new Map(all.map((p,i)=>[p,i]));
  let faces=[triangle(...all.slice(-3))];
  for(const p of points){
    const edges=new Map(),keep=[];
    for(const t of faces){
      if((p.x-t.cx)**2+(p.y-t.cy)**2>t.r2+eps){keep.push(t);continue}
      for(const [a,b] of [[t.a,t.b],[t.b,t.c],[t.c,t.a]]){
        const i=ids.get(a),j=ids.get(b);
        const key=Math.min(i,j)*all.length+Math.max(i,j);
        if(!edges.delete(key))edges.set(key,[a,b]);
      }
    }
    for(const [a,b] of edges.values()){
      const face=triangle(a,b,p);
      if(face)keep.push(face);
    }
    faces=keep;
  }
  return faces.filter(t=>[t.a,t.b,t.c].every(p=>ids.get(p)<points.length));
}

// Vertices alone are insufficient in concave parcels. Reject triangles
// crossing a boundary or enclosing a notch, including boundary contacts.
function within({a,b,c},ring){
  const edges=[[a,b],[b,c],[c,a]];
  if(!contains(ring,{x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3}))return false;
  for(let i=0;i<ring.length;i++){
    const p=ring[i],q=ring[(i+1)%ring.length];
    // Clip each boundary segment to the open interior of the triangle.
    // An edge on a triangle side is fine, a chord through it is not.
    let start=0,end=1;
    for(const [u,v] of edges){
      const from=side(u,v,p)-eps,to=side(u,v,q)-eps;
      if(from<=0 && to<=0){end=0;break}
      if(from<=0)start=Math.max(start,from/(from-to));
      if(to<=0)end=Math.min(end,from/(from-to));
    }
    if(start<end)return false;
  }
  return true;
}

function mesh(points,ring){
  if(points.length<3)return [];
  const gaps=points.map(p=>{
    let nearest=Infinity;
    for(const q of points)if(q!==p)nearest=Math.min(nearest,distance(p,q));
    return nearest;
  }).sort((a,b)=>a-b);
  const median=(gaps[Math.floor((gaps.length-1)/2)]+gaps[Math.floor(gaps.length/2)])/2;
  // Screening heuristics for a preview, not estimates of survey precision.
  return triangulate(points).filter(t=>{
    const {a,b,c}=t;
    const longest=Math.max(distance(a,b),distance(b,c),distance(c,a));
    return longest<=2.5*median && 2*t.area>=.1*longest**2 && within(t,ring);
  });
}

function interpolate(faces,p){
  for(const {a,b,c,area} of faces){
    const u=side(b,c,p),v=side(c,a,p),w=side(a,b,p);
    if(Math.min(u,v,w)>=-eps)return (a.z*u+b.z*v+c.z*w)/(2*area);
  }
}

export function terrainData({survey,sheet,objects}){
  const {minX,maxX,minZ,maxZ}=sheet;
  const rings=survey.hasParcels ? objects.filter(o=>o.kind==='parcel')
    .map(o=>o.shape.points.map(([x,,z])=>new Vector2(x,z))).filter(simple) :
    [[new Vector2(minX,minZ),new Vector2(maxX,minZ),new Vector2(maxX,maxZ),new Vector2(minX,maxZ)]];
  const area=rings.reduce((sum,r)=>sum+Math.abs(ShapeUtils.area(r)),0);
  const raw=survey.points||[];
  // Ignore all conflicting measurements within a millimetre of one another.
  const points=raw.filter((p,i)=>!raw.some((q,j)=>(j<i||q.z!==p.z)&&distance(p,q)<.001))
    .sort((p,q)=>p.x-q.x||p.y-q.y);
  const faces=[],checks=[],marks=new Set();
  let remaining=32;
  for(const ring of rings){
    const local=points.filter(p=>contains(ring,p));
    for(const p of local)marks.add(p);
    faces.push(...mesh(local,ring));
    // Refit without each control, including re-estimation of the gap limit.
    // Bound work for large files. Never extrapolate to a withheld hull point.
    if(local.length<4)continue;
    const count=Math.min(remaining,local.length);
    for(let i=0;i<count;i++){
      const p=local[Math.floor(i*local.length/count)];
      const predicted=interpolate(mesh(local.filter(q=>q!==p),ring),p);
      if(predicted!==undefined)checks.push({observed:p.z,predicted,error:Math.abs(predicted-p.z)});
    }
    remaining-=count;
  }
  const heights=Array.from(marks,p=>p.z);
  return {rings,area,faces,marks:[...marks],checks,skipped:raw.length-marks.size,
    covered:faces.reduce((sum,t)=>sum+t.area,0),
    low:marks.size?Math.min(...heights):0,high:marks.size?Math.max(...heights):0};
}
