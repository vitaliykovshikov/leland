import {
  BufferGeometry, CircleGeometry, DoubleSide, Group, LineBasicMaterial, LineLoop, Mesh, MeshStandardMaterial, Path,
  PlaneGeometry, Shape, ShapeGeometry, ShapeUtils, Vector2
} from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { ground } from './ground.js';
import { route } from './routes.js';

// Project into the XY plane before rotating it onto the ground (local Y -> -Z).
const xy = ([x,,z]) => new Vector2(x,-z);

// Earcut can silently return only part of a self-intersecting polygon.
// Reject crossings and non-adjacent touches before building a filled surface.
export function simple(points) {
  if(points.length<3 || Math.abs(ShapeUtils.area(points))<1e-8)return false;
  const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
  const edges=points.map((a,i)=>{
    const b=points[(i+1)%points.length];
    return {a,b,i,left:Math.min(a.x,b.x),right:Math.max(a.x,b.x)};
  }).sort((a,b)=>a.left-b.left);
  for(let i=0;i<edges.length;i++) {
    const {a,b,i:index,right}=edges[i];
    if(a.equals(b))return false;
    for(let j=i+1;j<edges.length && edges[j].left<=right;j++) {
      const {a:c,b:d,i:other}=edges[j];
      const gap=Math.abs(index-other);
      if(gap===1 || gap===edges.length-1)continue;
      if(Math.max(a.y,b.y)<Math.min(c.y,d.y) || Math.max(c.y,d.y)<Math.min(a.y,b.y))continue;
      if(side(a,b,c)*side(a,b,d)<=0 && side(c,d,a)*side(c,d,b)<=0)return false;
    }
  }
  return true;
}

function invalidOutline(points,order) {
  const outline=new LineLoop(new BufferGeometry().setFromPoints(points),
    new LineBasicMaterial({color:0xd96015,transparent:true,depthWrite:false}));
  outline.rotation.x=-Math.PI/2;
  outline.position.y=.05;
  outline.renderOrder=order;
  outline.userData.invalidContour=true;
  return outline;
}

function surface(geometry, color, order, opacity=1) {
  const material = new MeshStandardMaterial({
    color, side:DoubleSide, transparent:true, opacity, depthWrite:false
  });
  const mesh = new Mesh(geometry,material);
  mesh.rotation.x = -Math.PI/2;
  mesh.position.y = .006;
  mesh.renderOrder = order;
  mesh.receiveShadow = true;
  return mesh;
}

function ribbon(points, width, color, order, cap='butt') {
  const style = SVGLoader.getStrokeStyle(width,color,'round',cap);
  const geometry = SVGLoader.pointsToStroke(points,style,6);
  return geometry ? surface(geometry,color,order) : null;
}

function stroke({shape,color,kind},overlay) {
  const path = new Path();
  for (const [cmd,...points] of shape.commands) {
    const coords=points.flatMap(([x,,z])=>[x,-z]);
    if (cmd==='m') path.moveTo(...coords);
    if (cmd==='l') path.lineTo(...coords);
    if (cmd==='c') path.bezierCurveTo(...coords);
  }
  const layer = kind==='redline' ? overlay+3 : overlay;
  return ribbon(path.getPoints(16),shape.width,color,layer,
    shape.roundStart && shape.roundEnd ? 'round' : 'butt');
}

// Reserve successive slots for each object's slab, edging and details.
// Keep roads below the ordered surfaces and drafting marks above them.
export function surfaceLayers(objects,borderWidth) {
  const count=objects.length;
  const maps=new Map();
  const order=index=>4+index*4;
  const overlay=order(count);
  // As in visibleItems(), roads precede the rest in their original order.
  const layers=new Map();
  for(const item of objects)if(item.kind==='road')layers.set(item,layers.size);
  for(const item of objects)if(item.kind!=='road')layers.set(item,layers.size);
  return {
    gridOrder:overlay+1,
    footprint(item) {
      const index=layers.get(item);
      return footprint(item,borderWidth,maps,order(index),overlay,.012+.018*index/count);
    }
  };
}

function footprint(item,borderWidth,maps,order,overlay,level) {
  const {kind,shape,color,bounds} = item;
  if(item.detail==='route') return route(item,maps,order,level);
  if (shape.type==='label') return null;
  if (shape.type==='stroke') return stroke(item,overlay);
  const points=shape.points?.map(xy);
  if(points) {
    if(points[0].equals(points.at(-1)))points.pop();
    if(!simple(points))return invalidOutline(points,overlay+4);
  }
  if(item.detail==='surface') {
    const result=ground(item,points,maps,order,level);
    if(kind==='dugout') {
      const shore=ribbon([...points,points[0]],.09,'#527d71',order+1);
      if(shore) {
        shore.position.y=level+.003;
        result.add(shore);
      }
    }
    return result;
  }
  if (shape.type==='polygon') {
    const area=Math.abs(ShapeUtils.area(points));
    const geometry = new ShapeGeometry(new Shape(points));
    if (kind!=='parcel') return surface(geometry,color,order,kind==='area' ? .65 : 1);
    const parcel = new Group();
    parcel.userData.area = area;
    parcel.add(surface(geometry,color,1,.22));
    const edge = ribbon([...points,points[0]],borderWidth,color,overlay+2);
    if (edge) parcel.add(edge);
    return parcel;
  }
  const rect = shape.type==='rectangle';
  const geometry = rect ? new PlaneGeometry(shape.width,shape.depth) :
    new CircleGeometry(.5,40).scale(shape.width,shape.depth,1);
  const mesh = surface(geometry,color,order,kind==='orchard' ? .58 : 1);
  mesh.position.x = bounds.center[0];
  mesh.position.z = bounds.center[2];
  return mesh;
}
