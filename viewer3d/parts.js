import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry,
  Float32BufferAttribute, Mesh, MeshStandardMaterial, Path, Quaternion, Shape, Vector3
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const shade=(color,factor)=>new Color(color).multiplyScalar(factor);
const up=new Vector3(0,1,0);

// Local coordinates in metres, +Y up, +Z towards the bottom of the plan.
// Batch opaque parts of each object; glazing gets its own transparent pass.
export function parts() {
  const solid=[],glass=[];
  function add(geometry,color,x=0,y=0,z=0,rotation,clear=false) {
    const g=geometry.index ? geometry.toNonIndexed() : geometry;
    if(rotation)g.applyQuaternion(rotation);
    g.translate(x,y,z);
    g.deleteAttribute('uv');
    const tint=new Color(color);
    const colors=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
    g.setAttribute('color',new Float32BufferAttribute(colors,3));
    (clear ? glass : solid).push(g);
  }
  function box(color,w,h,d,x,y,z,tilt=0) {
    const g=new BoxGeometry(w,h,d);
    if(tilt)g.rotateX(tilt);
    add(g,color,x,y,z);
  }
  function cylinder(color,r,h,x,y,z,top=r,segments=24) {
    add(new CylinderGeometry(top,r,h,segments),color,x,y,z);
  }
  function beam(color,a,b,width,depth=width) {
    const start=new Vector3(...a),end=new Vector3(...b);
    const axis=end.clone().sub(start);
    const length=axis.length();
    const g=depth ? new BoxGeometry(width,length,depth) : new CylinderGeometry(width,width,length,10);
    add(g,color,...start.lerp(end,.5),new Quaternion().setFromUnitVectors(up,axis.normalize()));
  }
  const rod=(color,a,b,radius)=>beam(color,a,b,radius,0);
  function panel(color,points,clear=false) {
    const coordinates=[];
    for(let i=2;i<points.length;i++)coordinates.push(...points[0],...points[i-1],...points[i]);
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(coordinates,3));
    g.computeVertexNormals();
    add(g,color,0,0,0,null,clear);
  }
  function ring(color,outer,inner,y,h) {
    const circle=new Shape(),hole=new Path();
    circle.absarc(0,0,outer,0,2*Math.PI,false);
    hole.absarc(0,0,inner,0,2*Math.PI,true);
    circle.holes.push(hole);
    const g=new ExtrudeGeometry(circle,{depth:h,bevelEnabled:false,curveSegments:24});
    add(g.rotateX(-Math.PI/2),color,0,y,0);
  }
  // Reshape the parts already drawn, before adding independent surfaces.
  function mapHeight(transform) {
    for(const geometry of [...solid,...glass]){
      const pos=geometry.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setY(i,transform(pos.getY(i)));
      geometry.computeVertexNormals();
    }
  }
  function build() {
    const mesh=new Mesh(mergeGeometries(solid),new MeshStandardMaterial({
      vertexColors:true,flatShading:true,roughness:.82
    }));
    mesh.castShadow=mesh.receiveShadow=true;
    if(glass.length) {
      const panes=new Mesh(mergeGeometries(glass),new MeshStandardMaterial({
        vertexColors:true,side:DoubleSide,roughness:.23,
        transparent:true,opacity:.46,depthWrite:false
      }));
      panes.name='glazing';
      // Blend after the transparent paving layers below the roof.
      panes.renderOrder=Number.MAX_SAFE_INTEGER;
      mesh.add(panes);
    }
    return mesh;
  }
  return {add,box,cylinder,beam,rod,panel,ring,mapHeight,build};
}
