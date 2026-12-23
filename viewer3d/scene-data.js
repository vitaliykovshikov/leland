import species from '../species.js';
import houseRoof from '../roof.js';

// Convert a validated Le Dacha v1 plan to plain data, in metres. No DOM,
// Three.js objects, project references, notes or photo URLs cross this boundary.
const colors = {
  house:'#414d59', deck:'#ad824c', entry:'#e8dec9', stairs:'#d8c2a0',
  gazebo:'#d5a065', base:'#969fa0', greenhouse:'#9ed4cd', shed:'#789385',
  pergola:'#936036', carport:'#486a80', carportShed:'#486a80', grill:'#5d5147',
  firePit:'#b94f25', birdFeeder:'#815145', fountain:'#247d91', well:'#86633f',
  manhole:'#506460', septic:'#d9ded9', tree:'#638f38', shrub:'#518731',
  forest:'#356d41', orchard:'#e1eecf', borderPlants:'#327252', beds:'#668831',
  flower:'#da85a0', raised:'#946238', vine:'#775a94', compost:'#865735',
  path:'#d5c6b5', concrete:'#d8dbd9', parking:'#b3b6b7', pond:'#67afc2',
  dugout:'#65bbb5', pool:'#65b8d1', walk:'#e4d8c2', road:'#919ba1',
  parcel:'#41955e', area:'#69ae86', rect:'#77a3c8', circle:'#479eb1',
  line:'#33453c', redline:'#f20e16', text:'#253e33'
};
const round = new Set(['circle','tree','shrub','firePit','fountain','well','manhole']);
const annotation = new Set(['line','redline','text','circle','rect','area']);
const surfaces = new Set(['path','parking','concrete','pool','pond','dugout']);
export const gardenKinds=new Set(['borderPlants','flower','raised','beds','vine','compost','forest','orchard']);
const models = new Set([
  ...gardenKinds,
  'house','deck','entry','stairs','base','gazebo','greenhouse','pergola','shed','carport','carportShed',
  'grill','firePit','birdFeeder','well','fountain','manhole','septic','tree','shrub'
]);
const open = new Set(['walk','road','line','redline','vine']);
const template = [['m',[.25,0]],['c',[.25,.65],[.75,.35],[.75,1]]];

function bounds(minX, minZ, maxX, maxZ) {
  return {
    minX, minZ, maxX, maxZ,
    center: [(minX + maxX)/2, 0, (minZ + maxZ)/2],
    width: maxX - minX, depth: maxZ - minZ
  };
}

function enclosing(points, pad = 0) {
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (const [x,,z] of points) {
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, z);
    bottom = Math.max(bottom, z);
  }
  return bounds(left - pad, top - pad, right + pad, bottom + pad);
}

// Same interpolation as strokePath in site.js. Compute handles in plan space
// so rounding agrees with SVG even if the sheet dimensions are fractional.
function smoothCommands(points, world) {
  const distance = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const tangents = points.map((p,i) => {
    const a = points[i-1] || p, b = points[i+1] || p;
    const k = Math.min(distance(p,a) || Infinity, distance(p,b) || Infinity)/(3*distance(a,b));
    return Number.isFinite(k) ? [(b[0]-a[0])*k,(b[1]-a[1])*k] : [0,0];
  });
  const handle = (i,sign) => world(points[i].map((v,j) => Number((v+sign*tangents[i][j]).toFixed(5))));
  const commands = [['m',world(points[0])]];
  for (let i=1; i<points.length; i++) {
    commands.push(['c',handle(i-1,1),handle(i,-1),world(points[i])]);
  }
  return commands;
}

function stroke(o, world) {
  let commands;
  if (!o.points) {
    // Legacy paths use normalized coordinates, not absolute plan vertices.
    commands = (o.curve || template).map(([op,...points]) =>
      [op,...points.map(([u,v]) => world([o.x + u*o.w, o.y + v*o.h]))]);
  } else if (o.smooth && o.points.length>2 && (o.kind==='walk' || o.kind==='line')) {
    commands = smoothCommands(o.points,world);
  } else {
    commands = o.points.map((p,i) => [i ? 'l' : 'm',world(p)]);
  }
  const width = {line:.065, redline:.255, vine:.1}[o.kind] ?? o.weight;
  const rounded = o.kind==='line' || o.kind==='redline';
  const shape = {
    type:'stroke', commands, width,
    roundStart:o.kind==='walk' ? o.roundStart ?? !!o.points : rounded,
    roundEnd:o.kind==='walk' ? o.roundEnd ?? !!o.points : rounded
  };
  if (o.kind==='road') shape.markings = o.markings ?? true;
  if (o.kind==='vine') shape.count = o.count;
  // A cubic lies inside the hull of its control points. Frame conservatively,
  // including the whole stroke even at joins and the small bushes on a trellis.
  const pad = o.kind==='vine' ? .19 : width/2+(o.kind==='walk' ? .02 : 0);
  return {shape, bounds:enclosing(commands.flatMap(c => c.slice(1)), pad)};
}

function geometry(o, world) {
  // Vertex lists are stored in plan coordinates, with rotation already applied.
  // Older walks instead store local control points inside a rotatable rectangle.
  const radians=(o.rotation||0)*Math.PI/180;
  const cos=Math.cos(radians),sin=Math.sin(radians);
  if (open.has(o.kind)) {
    if(o.points || !radians)return stroke(o,world);
    const cx=o.x+o.w/2,cy=o.y+o.h/2;
    return stroke(o,([x,y])=>world([cx+(x-cx)*cos-(y-cy)*sin,cy+(x-cx)*sin+(y-cy)*cos]));
  }
  if (o.points) {
    const points = o.points.map(world);
    return {shape:{type:'polygon',points}, bounds:enclosing(points)};
  }
  const [x,,z] = world([o.x,o.y]);
  const type = o.kind==='text' ? 'label' : round.has(o.kind) ?
    (o.w===o.h ? 'circle' : 'ellipse') : 'rectangle';
  // w and h already describe the final footprint, even for a vertical house.
  const shape = {type, width:o.w, depth:o.h};
  if (o.kind==='house') shape.vertical = !!o.vertical;
  if(!radians)return {shape,bounds:bounds(x,z,x+o.w,z+o.h)};
  shape.rotation=o.rotation;
  const cx=x+o.w/2,cz=z+o.h/2;
  const extent=type==='rectangle'||type==='label' ? (a,b)=>Math.abs(a)+Math.abs(b) : Math.hypot;
  const dx=extent(o.w*cos,o.h*sin)/2,dz=extent(o.w*sin,o.h*cos)/2;
  return {shape,bounds:bounds(cx-dx,cz-dz,cx+dx,cz+dz)};
}

function describe(o, world) {
  const {id,kind} = o;
  if(o.species!=null && (typeof o.species!=='string' || !Object.hasOwn(species,o.species) ||
    species[o.species].kind!==kind))throw new Error('Invalid species');
  if(kind==='vine' && (!Number.isInteger(o.count)||o.count<2||o.count>500||o.points?.length!==2))
    throw new Error('Invalid trellis');
  const paved = o.paved && ['area','rect','circle'].includes(kind);
  const detail = kind==='walk' || kind==='road' ? 'route' :
    paved || surfaces.has(kind) ? 'surface' :
    annotation.has(kind) ? 'annotation' : kind==='parcel' ? 'outline' :
    models.has(kind) ? 'model' : null;
  if(!detail)throw new Error('Немає правила 3D для типу '+kind);
  const defaultPaving=paved && !o.originalColor && (!o.color || o.color===colors[kind]);
  const variantColor=(kind==='tree'||kind==='shrub') && o.variant ?
    [null,'#8da949','#598e55','#8fa04d'][o.variant] : null;
  const color=defaultPaving ? colors.path : o.color ?? species[o.species]?.color ?? variantColor ?? colors[kind];
  const item = {id,kind,detail,color,...geometry(o,world)};
  if (o.heightM!==undefined) item.heightM=o.heightM;
  const roof=houseRoof.profile(o);
  if(roof)item.shape.roof=roof;
  if (o.species) item.species = o.species;
  if(kind==='forest' && o.rotation)item.forestRotation=o.rotation;
  if (o.variant!=null) item.variant = o.variant;
  if (o.paved) item.paved = true;
  return item;
}

export function describeScene(project) {
  const {w,h} = project;
  const world = ([x,y]) => [x-w/2,0,y-h/2];
  const sheet = bounds(-w/2,-h/2,w/2,h/2);
  // Match northAngle() for older survey plans saved before north was explicit.
  const survey = project.site && Array.isArray(project.dimensions);
  const north = project.north ?? (survey ? 290.1 : 22.35);
  const radians = north*Math.PI/180;
  const northVector = [Math.sin(radians),0,-Math.cos(radians)];
  const objects = [];
  let frame = sheet;
  for (const o of project.objects) {
    if(o.heightM!==undefined && (!['house','tree','shrub'].includes(o.kind) ||
      !Number.isFinite(o.heightM) || o.heightM<=0))throw new Error('Invalid height');
    if(!houseRoof.valid(o))throw new Error('Invalid roof');
    if (o.hidden || o.kind==='lawn') continue;
    const item = describe(o,world);
    const b = item.bounds;
    if (!item.color || ![b.minX,b.minZ,b.maxX,b.maxZ].every(Number.isFinite)) {
      throw new Error('Невідома геометрія об’єкта ' + o.id);
    }
    objects.push(item);
    frame = bounds(Math.min(frame.minX,b.minX), Math.min(frame.minZ,b.minZ),
      Math.max(frame.maxX,b.maxX), Math.max(frame.maxZ,b.maxZ));
  }
  const data={sheet,frame,north,northVector,objects};
  if(Array.isArray(project.heights) && project.heights.length){
    // Survey elevations have a common datum, independent of object heightM.
    const rows=project.heights;
    const valid=rows.length<=512 && rows.every(row=>Array.isArray(row) && row.length===3 &&
      row.every(n=>Number.isFinite(n)&&Math.abs(n)<=10000));
    data.survey={
      hasParcels:project.objects.some(o=>o.kind==='parcel'),
      points:valid ? rows.map(([x,y,z])=>({x:x-w/2,y:y-h/2,z})) : null
    };
  }
  return data;
}

// Standalone file input does not go through the editor's validate() function.
// Check just the fields used in 3D before building any geometry or GPU resources.
export function readPlan(json) {
  return readProject(json).data;
}

// Keep the source records separate for the read-only inspector.
export function readProject(json) {
  const plan = JSON.parse(json.replace(/^\uFEFF/,''));
  const size = n => Number.isFinite(n) && n>=.1 && n<=1000;
  const coordinate = n => Number.isFinite(n) && Math.abs(n)<=10000;
  const point = p => Array.isArray(p) && p.length===2 && p.every(coordinate);
  if (plan?.version!==1 || !size(plan.w) || !size(plan.h) || !Array.isArray(plan.objects) ||
      (plan.north!=null && (!Number.isFinite(plan.north) || plan.north<0 || plan.north>=360))) {
    throw new Error('Invalid plan');
  }
  const ids = new Set();
  for (const o of plan.objects) {
    if (o?.kind==='lawn') continue;
    if (typeof o?.id!=='string' || !o.id || ids.has(o.id) ||
        (o.rotation!=null && (!Number.isFinite(o.rotation)||o.rotation<0||o.rotation>=360)) ||
        typeof o.kind!=='string' || !Object.hasOwn(colors,o.kind) ||
        (o.color!=null && (typeof o.color!=='string' || !/^#[0-9a-f]{6}$/i.test(o.color)))) {
      throw new Error('Invalid object');
    }
    ids.add(o.id);
    if ((o.kind==='walk'||o.kind==='road') && !size(o.weight)) throw new Error('Invalid width');
    if (o.kind==='road' && o.markings!=null && typeof o.markings!=='boolean') throw new Error('Invalid markings');
    if (o.kind==='walk' && ((o.points && o.curve) ||
        [o.smooth,o.roundStart,o.roundEnd].some(v=>v!=null && typeof v!=='boolean'))) throw new Error('Invalid walk');
    if (o.points!=null) {
      const polygon = ['area','concrete','path','parcel','forest','dugout'].includes(o.kind);
      if ((!polygon && !open.has(o.kind)) || !Array.isArray(o.points) ||
          o.points.length<2 || !o.points.every(point)) throw new Error('Invalid points');
    } else {
      if ((open.has(o.kind) && o.kind!=='walk') || ['parcel','forest','dugout','area','concrete','path'].includes(o.kind) ||
          !coordinate(o.x) || !coordinate(o.y) || !size(o.w) || !size(o.h)) throw new Error('Invalid dimensions');
      if (o.kind==='walk' && o.curve!=null && (!Array.isArray(o.curve) || o.curve.length<2 ||
          o.curve[0]?.[0]!=='m' || !o.curve.every(c=>Array.isArray(c) && ['m','l','c'].includes(c[0]) &&
          c.length===(c[0]==='c'?4:2) && c.slice(1).every(point)))) throw new Error('Invalid curve');
    }
  }
  const name = typeof plan.name==='string' && plan.name.trim() || 'Моя ділянка';
  return {data:{name,...describeScene(plan)},records:plan.objects};
}
