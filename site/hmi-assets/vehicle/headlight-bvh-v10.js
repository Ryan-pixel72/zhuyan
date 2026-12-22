import * as THREE from 'three';

// The existing source geometry is the acceleration structure: neither a proxy
// lamp nor new optical geometry is created. Traversal is derived from the
// verified V07 octant-threaded SAH implementation; unlike V07, this inventory
// includes every real dielectric interface and its cross-material amber volume.
const LEAF_SIZE=8,SAH_BINS=12,MAX_STEPS=512,SECONDARY_STEPS=512;
const TAGS={WEB_PlasticBlack:1,WEB_PlasticDkGlossy:2,WEB_ChromeLights:3,WEB_LightEmissive:4,WEB_GlassLights:5,WEB_GlassClear:6,WEB_GlassBump:6,WEB_GlassBumpMatteLt:6};

function texture(rows,name){
 const width=1024,height=Math.ceil(rows.length/width),data=new Float32Array(width*height*4);
 rows.forEach((r,i)=>data.set(r,i*4));
 const t=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);
 t.name=name;t.colorSpace=THREE.NoColorSpace;t.minFilter=t.magFilter=THREE.NearestFilter;
 t.generateMipmaps=false;t.needsUpdate=true;
 return {texture:t,size:new THREE.Vector2(width,height),bytes:data.byteLength};
}
export function buildLayeredLampContextV10(group,root){
 const triangles=[],v=new THREE.Vector3(),partitions=[];
 let canonicalScale=null,geometryBytes=0;
 group.traverse(mesh=>{
  if(!mesh.isMesh)return;
  mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());
  if(Math.max(Math.abs(scale.x-scale.y),Math.abs(scale.y-scale.z))>1e-7)throw Error('V10 lamp BVH requires verified uniform source scale');
  if(canonicalScale===null)canonicalScale=scale.x;
  if(Math.abs(canonicalScale-scale.x)>1e-7)throw Error('V10 lamp primitive scales differ');
  if(mesh.position.length()>1e-8||Math.abs(mesh.quaternion.w-1)>1e-8||mesh.scale.distanceTo(new THREE.Vector3(1,1,1))>1e-8)throw Error('V10 lamp primitive local transform requires explicit canonical conversion');
  const baseTag=TAGS[mesh.material.name];if(!baseTag)return;
  const g=mesh.geometry,p=g.getAttribute('position'),n=g.getAttribute('normal'),ix=g.index;
  if(!p||!n||!ix)throw Error('V10 original indexed lamp position/normal missing');
  geometryBytes+=p.array.byteLength+n.array.byteLength+ix.array.byteLength;
  const materialCounts={};
  for(let i=0;i<ix.count;i+=3){
   const ids=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];
   const closed=g.getAttribute('v09ClosedMedium'),amber=g.getAttribute('v09AmberMedium');
   let tag=baseTag;
   if(baseTag===6){
    const closedFace=closed&&ids.every(k=>closed.getX(k)>.5);
    tag=closedFace?(amber&&ids.every(k=>amber.getX(k)>.5)?7:6):8;
   }
   materialCounts[tag]=(materialCounts[tag]||0)+1;
   const pts=[],ns=[];
   for(let j=0;j<3;j++){const k=ix.getX(i+j);pts.push(v.fromBufferAttribute(p,k).multiplyScalar(canonicalScale).toArray());ns.push(v.fromBufferAttribute(n,k).normalize().toArray());}
   const lo=[0,1,2].map(k=>Math.min(...pts.map(a=>a[k]))),hi=[0,1,2].map(k=>Math.max(...pts.map(a=>a[k])));
   const e1=pts[1].map((x,k)=>x-pts[0][k]),e2=pts[2].map((x,k)=>x-pts[0][k]);
   if(new THREE.Vector3(...e1).cross(new THREE.Vector3(...e2)).lengthSq()<1e-24)continue;
   triangles.push({p:pts[0],e1,e2,n:ns,tag,source:partitions.length,sourceFace:i/3,lo,hi,center:lo.map((x,k)=>(x+hi[k])*.5)});
  }
  partitions.push({mesh:mesh.name,material:mesh.material.name,triangles:ix.count/3,transportTags:materialCounts,baseColor:mesh.material.color?.toArray()||[0,0,0],metalness:mesh.material.metalness||0,roughness:mesh.material.roughness??.5,emissive:mesh.material.emissive?.toArray()||[0,0,0]});
 });
 // A lamp-only acceleration structure left clear gaps sampling the sky
 // behind an opaque car. Add the original same-LOD nearby enclosure as exact
 // occluders, in the lamp's metric coordinates. No source mesh is duplicated
 // in the raster scene and no proxy box or black screen patch is introduced.
 const enclosureParts=new Set(['Body','Frunk','Hood','Undercarriage']),farEnclosureParts=new Set(['Dash','DoorFrLeft','DoorFrRight']),quality=group.name.split('__')[0],near=new THREE.Box3();
 for(const t of triangles){near.expandByPoint(new THREE.Vector3(...t.lo));near.expandByPoint(new THREE.Vector3(...t.hi));}const far=near.clone().expandByScalar(2.5);near.expandByScalar(.8);
 const canonicalToWorld=group.matrixWorld.clone().multiply(new THREE.Matrix4().makeScale(1/canonicalScale,1/canonicalScale,1/canonicalScale)),worldToCanonical=canonicalToWorld.clone().invert();
 const enclosure=[];
 root.traverse(mesh=>{
  if(!mesh.isMesh||Array.isArray(mesh.material))return;
  let owner=mesh;while(owner&&!/^(MEDIUM|LOW)__/.test(owner.name))owner=owner.parent;
  if(!owner||!owner.name.startsWith(quality+'__')||(!enclosureParts.has(owner.name.split('__')[1])&&!farEnclosureParts.has(owner.name.split('__')[1])))return;
  const scope=farEnclosureParts.has(owner.name.split('__')[1])?far:near;
  const m=mesh.material;if(/Glass|Emissive/.test(m.name)||m.transparent&&m.opacity<.99||m.transmission>.01)return;
  const g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal,ix=g.index;if(!p||!n||!ix)return;
  mesh.updateWorldMatrix(true,false);const transform=worldToCanonical.clone().multiply(mesh.matrixWorld),normalTransform=new THREE.Matrix3().getNormalMatrix(transform);
  if(!g.boundingBox)g.computeBoundingBox();if(!g.boundingBox.clone().applyMatrix4(transform).intersectsBox(scope))return;
  const source=partitions.length;let count=0;
  for(let i=0;i<ix.count;i+=3){
   const pts=[],ns=[];for(let j=0;j<3;j++){const k=ix.getX(i+j);pts.push(v.fromBufferAttribute(p,k).applyMatrix4(transform).toArray());ns.push(v.fromBufferAttribute(n,k).applyNormalMatrix(normalTransform).toArray());}
   const lo=[0,1,2].map(k=>Math.min(...pts.map(a=>a[k]))),hi=[0,1,2].map(k=>Math.max(...pts.map(a=>a[k])));
   if(lo.some((x,k)=>x>scope.max.getComponent(k))||hi.some((x,k)=>x<scope.min.getComponent(k)))continue;
   const e1=pts[1].map((x,k)=>x-pts[0][k]),e2=pts[2].map((x,k)=>x-pts[0][k]);if(new THREE.Vector3(...e1).cross(new THREE.Vector3(...e2)).lengthSq()<1e-24)continue;
   triangles.push({p:pts[0],e1,e2,n:ns,tag:9,source,sourceFace:i/3,lo,hi,center:lo.map((x,k)=>(x+hi[k])*.5)});count++;
  }
  if(count){const report={mesh:mesh.name,part:owner.name,material:m.name,triangles:count,originalTriangles:ix.count/3,transportTags:{9:count},baseColor:m.color?.toArray()||[0,0,0],metalness:m.metalness||0,roughness:m.roughness??.5,emissive:m.emissive?.toArray()||[0,0,0],originalGeometryUnchanged:true};partitions.push(report);enclosure.push(report);}
 });
 const nodes=[],ordered=[];let maximumDepth=0,sahSplits=0,medianSplits=0;
 const area=(lo,hi)=>{const x=Math.max(0,hi[0]-lo[0]),y=Math.max(0,hi[1]-lo[1]),z=Math.max(0,hi[2]-lo[2]);return 2*(x*y+y*z+z*x);};
 const empty=()=>({lo:[Infinity,Infinity,Infinity],hi:[-Infinity,-Infinity,-Infinity],count:0});
 function extend(box,lo,hi,count){for(let k=0;k<3;k++){box.lo[k]=Math.min(box.lo[k],lo[k]);box.hi[k]=Math.max(box.hi[k],hi[k]);}box.count+=count;}
 function partition(items,lo,hi,depth){
  let selected=null;
  // A capped construction depth guarantees the GPU stack bound. Any remaining
  // subtree then uses balanced splits; no source triangle is discarded.
  if(depth<30){
   for(let axis=0;axis<3;axis++){
    let cmin=Infinity,cmax=-Infinity;for(const t of items){cmin=Math.min(cmin,t.center[axis]);cmax=Math.max(cmax,t.center[axis]);}
    if(cmax-cmin<1e-10)continue;
    const bins=Array.from({length:SAH_BINS},empty),factor=SAH_BINS/(cmax-cmin);
    for(const t of items){const b=Math.min(SAH_BINS-1,Math.floor((t.center[axis]-cmin)*factor));extend(bins[b],t.lo,t.hi,1);}
    const prefix=[],suffix=[],left=empty(),right=empty();
    for(let b=0;b<SAH_BINS;b++){if(bins[b].count)extend(left,bins[b].lo,bins[b].hi,bins[b].count);prefix[b]={count:left.count,area:area(left.lo,left.hi)};}
    for(let b=SAH_BINS-1;b>=0;b--){if(bins[b].count)extend(right,bins[b].lo,bins[b].hi,bins[b].count);suffix[b]={count:right.count,area:area(right.lo,right.hi)};}
    for(let b=0;b<SAH_BINS-1;b++){
     if(!prefix[b].count||!suffix[b+1].count)continue;
     const cost=prefix[b].area*prefix[b].count+suffix[b+1].area*suffix[b+1].count;
     if(!selected||cost<selected.cost)selected={axis,b,cmin,factor,cost};
    }
   }
  }
  if(selected){
   const left=[],right=[];for(const t of items){const b=Math.min(SAH_BINS-1,Math.floor((t.center[selected.axis]-selected.cmin)*selected.factor));(b<=selected.b?left:right).push(t);}
   if(left.length&&right.length){sahSplits++;return [left,right,selected.axis];}
  }
  let axis=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[axis]-lo[axis])axis=k;
  items.sort((a,b)=>a.center[axis]-b.center[axis]);const mid=Math.floor(items.length/2);medianSplits++;return [items.slice(0,mid),items.slice(mid),axis];
 }
 function split(items,depth=0){
  const id=nodes.length,box=empty();for(const t of items)extend(box,t.lo,t.hi,1);
  const {lo,hi}=box,node={lo,hi,start:-1,count:0,escape:-1,left:-1,right:-1,axis:0,depth,escapes:new Array(8)};nodes.push(node);maximumDepth=Math.max(maximumDepth,depth);
  if(items.length<=LEAF_SIZE){node.start=ordered.length;node.count=items.length;ordered.push(...items);}
  else {const [left,right,axis]=partition(items,lo,hi,depth);node.axis=axis;node.left=split(left,depth+1);node.right=split(right,depth+1);}
  node.escape=nodes.length;return id;
 }
 split(triangles);
 // Eight direction-threaded escape links replace per-fragment dynamic arrays.
 // The SAH tree and triangle ordering are identical; every viable branch still
 // participates in the nearest intersection. Direction only changes visitation.
 function thread(id,escape,octant){
  const n=nodes[id];n.escapes[octant]=escape;
  if(n.start>=0)return;
  const negative=(octant>>n.axis)&1,near=negative?n.right:n.left,far=negative?n.left:n.right;
  thread(near,far,octant);thread(far,escape,octant);
 }
 for(let octant=0;octant<8;octant++)thread(0,nodes.length,octant);
 const nr=nodes.flatMap(n=>[[...n.lo,n.start>=0?n.start:-1-n.axis],[...n.hi,n.start>=0?n.count:n.right],n.escapes.slice(0,4),n.escapes.slice(4,8)]);
 const tr=ordered.flatMap(t=>[[...t.p,t.tag],[...t.e1,t.source],[...t.e2,t.sourceFace],[...t.n[0],0],[...t.n[1],0],[...t.n[2],0]]);
 const mt=texture(partitions.flatMap(p=>[[...p.baseColor,p.metalness],[...p.emissive,p.roughness]]),`${group.name}_v10_source_materials`);
 const nt=texture(nr,`${group.name}_v10_layered_bvh`),tt=texture(tr,`${group.name}_v10_layered_triangles`);
 return {sourceRoot:root,trace:(origin,direction,layers)=>traceCPU(nt.texture.image.data,tt.texture.image.data,nodes.length,origin,direction,layers),partitions,materials:mt,nodes:nt,triangles:tt,nodeCount:nodes.length,triangleCount:triangles.length,canonicalScale,sourceBytes:geometryBytes,
  report:{group:group.name,triangles:triangles.length,nodes:nodes.length,gpuBytes:nt.bytes+tt.bytes+mt.bytes,enclosure,canonicalScale,leafSize:LEAF_SIZE,primaryStepCap:MAX_STEPS,secondaryStepCap:SECONDARY_STEPS,stackSize:0,octantThreads:8,nodeBytes:64,maximumDepth,sahBins:SAH_BINS,sahSplits,medianSplits,geometryChanged:false,partitions}};
}


// Read-only CPU counterpart used only for bounded pixel-ray evidence. It walks
// the exact packed float32 BVH consumed by WebGL, including the same octant
// order and caps, rather than a separately rebuilt substitute scene.
function traceCPU(nodes,triangles,nodeCount,origin,direction,layers={outer:true,inner:true,reflector:true,guide:true,housing:true}){
 const p=origin.toArray(),d=direction.toArray(),inv=d.map(v=>1/(Math.max(Math.abs(v),1e-9)*(v<0?-1:1))),oct=(d[0]<0?1:0)|(d[1]<0?2:0)|(d[2]<0?4:0);
 let cursor=0,nearest=2.5,best=null,completed=false,visits=0;
 const A=new THREE.Vector3(),B=new THREE.Vector3(),Q=new THREE.Vector3(),T=new THREE.Vector3(),R=new THREE.Vector3();
 const included=tag=>tag<2.5?layers.housing:tag<3.5?layers.reflector:tag<4.5?layers.guide:tag<5.5?layers.outer:tag<8.5?layers.inner:layers.housing&&(layers.enclosure??true);
 for(let step=0;step<512;step++){
  visits++;const k=cursor*16;let entry=.000002,exit=nearest;
  for(let axis=0;axis<3;axis++){const a=(nodes[k+axis]-p[axis])*inv[axis],b=(nodes[k+4+axis]-p[axis])*inv[axis];entry=Math.max(entry,Math.min(a,b));exit=Math.min(exit,Math.max(a,b));}
  if(entry<=exit){
   if(nodes[k+3]<0){const axis=-1-nodes[k+3];cursor=((oct>>axis)&1)?nodes[k+7]:cursor+1;continue;}
   for(let j=0;j<nodes[k+7];j++){
    const id=nodes[k+3]+j,t=id*24,tag=triangles[t+3];if(!included(tag))continue;
    A.fromArray(triangles,t+4);B.fromArray(triangles,t+8);Q.crossVectors(direction,B);const det=A.dot(Q);if(Math.abs(det)<1e-13)continue;
    T.copy(origin).sub(new THREE.Vector3().fromArray(triangles,t));const u=T.dot(Q)/det;if(u<0||u>1)continue;R.crossVectors(T,A);const v=direction.dot(R)/det;if(v<0||u+v>1)continue;
    const distance=B.dot(R)/det;if(distance<=.000002||distance>=nearest)continue;
    nearest=distance;const gn=new THREE.Vector3().crossVectors(A,B).normalize(),normal=new THREE.Vector3().fromArray(triangles,t+12).multiplyScalar(1-u-v).addScaledVector(new THREE.Vector3().fromArray(triangles,t+16),u).addScaledVector(new THREE.Vector3().fromArray(triangles,t+20),v).normalize();
    best={distance,id,u,v,tag,source:triangles[t+7],sourceFace:triangles[t+11],geometricNormal:gn.toArray(),normal:normal.toArray()};
   }
  }
  cursor=nodes[k+8+oct];if(cursor>=nodeCount){completed=true;break;}
 }
 return {hit:best,completed,visits};
}
