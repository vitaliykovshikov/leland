import { BufferGeometry, Float32BufferAttribute, Group, Mesh, Vector2 } from 'three';
import { groundMaterial } from './materials.js';

// Work in the ground plane (x, -z), as in surfaces.js. All distances are metres.
const point=([x,,z])=>new Vector2(x,-z);
const midpoint=(a,b)=>a.clone().lerp(b,.5);
const tolerance=.005;

function distanceToChord(p,a,b) {
  const dx=b.x-a.x,dy=b.y-a.y;
  const s=dx*dx+dy*dy;
  const t=s ? Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/s)) : 0;
  return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);
}

function append(path,p) {
  if(!path.length || path[path.length-1].distanceToSquared(p)>1e-16)path.push(p);
}

function tangentAligned(a,b,d) {
  const u=b.clone().sub(a),v=d.clone().sub(a);
  return !u.lengthSq() || (u.dot(v)>0 && Math.abs(u.cross(v))<=.002*u.length()*v.length());
}

function cubic(path,a,b,c,d,first,last,depth=0) {
  // A Bézier stays inside its control hull. Measuring to the finite chord
  // also handles loops and collinear control points beyond the endpoints.
  // The first and last chord also set the orientation of a flat cap.
  if(depth>=18 || (distanceToChord(b,a,d)<=tolerance && distanceToChord(c,a,d)<=tolerance &&
      (!first || tangentAligned(a,b,d)) && (!last || tangentAligned(d,c,a)))) {
    append(path,d);
    return;
  }
  const ab=midpoint(a,b),bc=midpoint(b,c),cd=midpoint(c,d);
  const left=midpoint(ab,bc),right=midpoint(bc,cd),middle=midpoint(left,right);
  cubic(path,a,ab,left,middle,first,false,depth+1);
  cubic(path,middle,right,cd,d,false,last,depth+1);
}

export function routePaths(commands) {
  const paths=[];
  let path;
  for(const [i,[op,...args]] of commands.entries()) {
    const pts=args.map(point);
    if(op==='m') {
      path=[pts[0]];
      paths.push(path);
    } else if(op==='c') {
      const last=i===commands.length-1 || commands[i+1][0]==='m';
      cubic(path,path[path.length-1],...pts,path.length===1,last);
    }
    else append(path,pts[0]);
  }
  return paths.filter(p=>p.length>1);
}

// Continue the SVG 1.8 m dash / 1.2 m gap through corners. A bend inside
// a dash stays part of that dash and gets the same round join as the road.
function dashes(path) {
  const result=[];
  let on=true,remaining=1.8,dash=[path[0]];
  for(let i=1;i<path.length;i++) {
    const a=path[i-1],b=path[i],length=a.distanceTo(b);
    let offset=0;
    while(offset<length) {
      const step=Math.min(remaining,length-offset);
      offset+=step;
      const p=offset>=length ? b : a.clone().lerp(b,offset/length);
      if(on)append(dash,p);
      remaining-=step;
      if(remaining<1e-9) {
        if(on && dash.length>1)result.push(dash);
        on=!on;
        remaining=on ? 1.8 : 1.2;
        if(on)dash=[p];
      }
    }
  }
  if(on && dash.length>1)result.push(dash);
  return result;
}

// Combine segment quads, outer corner fans and independent caps in one mesh.
// The same world-space UVs meet on the inside of even very tight turns.
function strip(paths,width,start,end) {
  const vertices=[],uv=[],indices=[];
  const r=width/2;
  const maxAngle=Math.min(Math.PI/10,2*Math.acos(1-Math.min(1,tolerance/r)));
  function vertex(p,x=0,y=0) {
    vertices.push(p.x+x,p.y+y,0);
    uv.push(p.x+x,p.y+y);
    return vertices.length/3-1;
  }
  function arc(p,from,to,turn) {
    if(Math.abs(turn)<1e-10)return;
    const count=Math.abs(turn)===Math.PI ? 2*Math.ceil(Math.PI/(2*maxAngle)) :
      Math.ceil(Math.abs(turn)/maxAngle);
    const angle=Math.atan2(vertices[from*3+1]-p.y,vertices[from*3]-p.x);
    const center=vertex(p);
    let prev=from;
    for(let j=1;j<=count;j++) {
      const a=angle+turn*j/count;
      const next=j===count ? to : vertex(p,r*Math.cos(a),r*Math.sin(a));
      if(turn>0)indices.push(center,prev,next);
      else indices.push(center,next,prev);
      prev=next;
    }
  }
  for(const [part,path] of paths.entries()) {
    // With mixed caps walkSurface adds just one disc to the whole SVG path.
    const roundFirst=start && (end || part===0);
    const roundLast=end && (start || part===paths.length-1);
    let previous,left,right;
    for(let i=1;i<path.length;i++) {
      const a=path[i-1],b=path[i];
      const direction=b.clone().sub(a).normalize();
      const x=-direction.y*r,y=direction.x*r;
      const al=vertex(a,x,y),ar=vertex(a,-x,-y);
      const bl=vertex(b,x,y),br=vertex(b,-x,-y);
      indices.push(al,ar,br,al,br,bl);
      if(previous) {
        const turn=Math.atan2(previous.cross(direction),previous.dot(direction));
        if(turn>0)arc(a,right,ar,turn);
        else arc(a,left,al,turn);
      } else if(roundFirst)arc(a,al,ar,Math.PI);
      if(i===path.length-1 && roundLast)arc(b,br,bl,Math.PI);
      previous=direction;
      left=bl;
      right=br;
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function route(item,maps,order,level) {
  const {shape,kind,color}=item;
  const paths=routePaths(shape.commands);
  if(!paths.length)return null;
  const group=new Group();
  const {width,roundStart,roundEnd}=shape;
  function layer(name,geometry,finish,tint) {
    const mesh=new Mesh(geometry,groundMaterial(maps,finish,tint));
    mesh.name=name;
    mesh.rotation.x=-Math.PI/2;
    mesh.position.y=level+.001*group.children.length;
    mesh.renderOrder=order+group.children.length;
    mesh.receiveShadow=true;
    group.add(mesh);
  }
  if(kind==='walk') {
    layer('edge',strip(paths,width+.04,roundStart,roundEnd),null,'#a79982');
    layer('walk',strip(paths,width,roundStart,roundEnd),'gravel',color);
  } else {
    const rim=Math.min(.12,width*.04);
    layer('edge',strip(paths,width,false,false),null,'#606b70');
    layer('road',strip(paths,width-2*rim,false,false),'asphalt',color);
    if(shape.markings) {
      const marks=paths.flatMap(dashes);
      if(marks.length)layer('markings',strip(marks,Math.min(.14,width*.03),false,false),null,'#fffdf0');
    }
  }
  return group;
}
