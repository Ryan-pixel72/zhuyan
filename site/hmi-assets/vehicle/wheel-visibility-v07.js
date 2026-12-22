import * as THREE from 'three';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// Geometry-derived local indirect-light visibility. The cosine hemisphere is
// reduced to an AO value and a bent normal: this is not mirror ray tracing.
// Original position, index, normal and UV arrays are never changed.
const SAMPLES=24, DISTANCE=.26, BIAS=.00012, MIN_HIT=.00006;
const VERSION='v07-wheel-bvh-bent-24-1';
const TARGETS=new Set(['WEB_WheelRimAlumGlossy','WEB_WheelPaintBlack','WEB_WheelBrakeDisk','WEB_WheelMetalDk','WEB_WheelCaliperTex']);
let latest=null;
const materialName=m=>Array.isArray(m)?m.map(n=>n.name).join('|'):m?.name;
function bytesHash(a){let h=2166136261;const bytes=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);for(const b of bytes)h=Math.imul(h^b,16777619);return `${a.constructor.name}:${a.length}:${h>>>0}`}
function invariant(g){return ['position','normal','uv'].map(n=>bytesHash(g.getAttribute(n).array)).concat(bytesHash(g.index.array)).join('|')}
async function signature(meshes){
 const chunks=[],encoder=new TextEncoder();
 for(const m of meshes){chunks.push(encoder.encode(JSON.stringify([m.name,materialName(m.material),m.matrixWorld.elements])));for(const n of ['position','normal','uv','index']){const a=n==='index'?m.geometry.index:m.geometry.getAttribute(n);chunks.push(new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength));}}
 const size=chunks.reduce((a,b)=>a+b.length,0);if(size>16e6)throw Error('Wheel signature exceeds scoped geometry budget');
 const bytes=new Uint8Array(size);let p=0;for(const c of chunks){bytes.set(c,p);p+=c.length}
 const hash=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(hash)].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function pack(values){let s='';for(let i=0;i<values.length;i+=8192)s+=String.fromCharCode(...values.subarray(i,i+8192));return btoa(s)}
function unpack(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
function worldGeometry(mesh){
 const g=mesh.geometry,p=g.getAttribute('position'),n=g.getAttribute('normal'),positions=new Float64Array(p.count*3),normals=new Float64Array(p.count*3),v=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);positions.set(v.toArray(),i*3);v.fromBufferAttribute(n,i).applyNormalMatrix(nm);normals.set(v.toArray(),i*3)}
 return {positions,normals,index:g.index.array};
}
function makeBVH(world){
 const triangles=[];
 for(const w of world){const p=w.positions,ix=w.index;for(let i=0;i<ix.length;i+=3){
  const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,ax=p[a],ay=p[a+1],az=p[a+2],ux=p[b]-ax,uy=p[b+1]-ay,uz=p[b+2]-az,vx=p[c]-ax,vy=p[c+1]-ay,vz=p[c+2]-az;
  if(Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)<1e-14)continue;
  triangles.push({ax,ay,az,ux,uy,uz,vx,vy,vz,lo:[Math.min(ax,p[b],p[c]),Math.min(ay,p[b+1],p[c+1]),Math.min(az,p[b+2],p[c+2])],hi:[Math.max(ax,p[b],p[c]),Math.max(ay,p[b+1],p[c+1]),Math.max(az,p[b+2],p[c+2])],center:[(ax+p[b]+p[c])/3,(ay+p[b+1]+p[c+1])/3,(az+p[b+2]+p[c+2])/3]});
 }}
 function build(ts){const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(const t of ts)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],t.lo[k]);hi[k]=Math.max(hi[k],t.hi[k])}const n={lo,hi};if(ts.length<=10){n.ts=ts;return n}let axis=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[axis]-lo[axis])axis=k;ts.sort((a,b)=>a.center[axis]-b.center[axis]);const half=ts.length>>1;n.left=build(ts.slice(0,half));n.right=build(ts.slice(half));return n}
 const root=build(triangles);
 function box(n,o,d){let near=MIN_HIT,far=DISTANCE;for(let k=0;k<3;k++){if(Math.abs(d[k])<1e-14){if(o[k]<n.lo[k]||o[k]>n.hi[k])return false;continue}let a=(n.lo[k]-o[k])/d[k],b=(n.hi[k]-o[k])/d[k];if(a>b)[a,b]=[b,a];near=Math.max(near,a);far=Math.min(far,b);if(near>far)return false}return true}
 function hit(t,o,d){const px=d[1]*t.vz-d[2]*t.vy,py=d[2]*t.vx-d[0]*t.vz,pz=d[0]*t.vy-d[1]*t.vx,det=t.ux*px+t.uy*py+t.uz*pz;if(Math.abs(det)<1e-14)return false;const inv=1/det,tx=o[0]-t.ax,ty=o[1]-t.ay,tz=o[2]-t.az,u=(tx*px+ty*py+tz*pz)*inv;if(u<0||u>1)return false;const qx=ty*t.uz-tz*t.uy,qy=tz*t.ux-tx*t.uz,qz=tx*t.uy-ty*t.ux,v=(d[0]*qx+d[1]*qy+d[2]*qz)*inv;if(v<0||u+v>1)return false;const distance=(t.vx*qx+t.vy*qy+t.vz*qz)*inv;return distance>MIN_HIT&&distance<DISTANCE}
 return {triangles:triangles.length,occluded(o,d){const stack=[root];while(stack.length){const n=stack.pop();if(!box(n,o,d))continue;if(n.ts){for(const t of n.ts)if(hit(t,o,d))return true}else stack.push(n.left,n.right)}return false}};
}
function attach(mesh,entry){
 const original=mesh.geometry,before=invariant(original),count=original.attributes.position.count;
 if(entry.source!==before||entry.count!==count)throw Error('Wheel visibility cache source mismatch');
 const packed=unpack(entry.packed);if(packed.length!==count*4)throw Error('Wheel visibility cache length mismatch');
 const ao=new Float32Array(count),bent=new Float32Array(count*3);let sum=0,min=1,max=0;
 for(let i=0;i<count;i++){ao[i]=packed[i*4]/SAMPLES;if(ao[i]>1)throw Error('Wheel visibility cache range mismatch');sum+=ao[i];min=Math.min(min,ao[i]);max=Math.max(max,ao[i]);for(let k=0;k<3;k++)bent[i*3+k]=(packed[i*4+k+1]-127)/127;}
 const g=original.clone();g.setAttribute('wheelVisibility',new THREE.Float32BufferAttribute(ao,1));g.setAttribute('wheelBentNormal',new THREE.Float32BufferAttribute(bent,3));if(invariant(g)!==before)throw Error('Wheel source geometry changed');mesh.geometry=g;
 return {mesh:mesh.name,material:materialName(mesh.material),vertices:count,visibility:{min,max,mean:sum/count},sourceAttributesUnchanged:true};
}
export async function prepareWheelVisibilityV07(root, readAsset = readVehicleAsset){
 const started=performance.now();root.updateWorldMatrix(true,true);
 let cache=null;try{const data=await readAsset('wheel-visibility-data-v07.json');if(data.version===VERSION)cache=data}catch{}
 const wheels=[];root.traverse(o=>{if(/^Wheel(?:Fr|Rear)/.test(o.userData?.part_name||''))wheels.push(o)});
 const result={version:VERSION,samples:SAMPLES,maxDistance:DISTANCE,originBias:BIAS,groups:[]},reports=[];
 for(const wheel of wheels){
  const name=wheel.userData.part_name,quality=wheel.userData.quality,brakeName=name.replace('Wheel','Brake'),meshes=[];wheel.traverse(o=>{if(o.isMesh)meshes.push(o)});
  root.traverse(o=>{if(o.userData?.part_name===brakeName&&o.userData?.quality===quality)o.traverse(m=>{if(m.isMesh)meshes.push(m)})});
  const key=`${quality}/${name}`,sourceSignature=await signature(meshes),targets=meshes.filter(m=>TARGETS.has(materialName(m.material))),cached=cache?.groups?.find(g=>g.key===key&&g.signature===sourceSignature);
  if(cached&&targets.every(m=>cached.entries.some(e=>e.mesh===m.name&&e.source===invariant(m.geometry)&&e.count===m.geometry.attributes.position.count))){
   try{const parts=targets.map(m=>attach(m,cached.entries.find(e=>e.mesh===m.name)));result.groups.push(cached);reports.push({key,cacheUsed:true,runtimeRays:0,parts});continue}catch{throw Error('Invalid wheel visibility cache; refusing partial geometry assignment')}
  }
  const world=meshes.map(worldGeometry),bvh=makeBVH(world),entries=[],parts=[];let rays=0;
  for(const mesh of targets){
   const w=world[meshes.indexOf(mesh)],count=w.positions.length/3,packed=new Uint8Array(count*4),seen=new Map(),inverseNormal=new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld).invert(),localBent=new THREE.Vector3();
   for(let i=0;i<count;i++){
    const p=[w.positions[i*3],w.positions[i*3+1],w.positions[i*3+2]],n=[w.normals[i*3],w.normals[i*3+1],w.normals[i*3+2]],key=p.concat(n).map(v=>Math.round(v*1e7)).join('/');
    if(seen.has(key)){packed.set(seen.get(key),i*4);continue}
    const tangent=Math.abs(n[1])<.95?new THREE.Vector3(n[2],0,-n[0]).normalize():new THREE.Vector3(0,n[2],-n[1]).normalize(),normal=new THREE.Vector3(...n),bitangent=new THREE.Vector3().crossVectors(normal,tangent),o=p.map((v,k)=>v+n[k]*BIAS),bent=new THREE.Vector3();let visible=0;
    for(let s=0;s<SAMPLES;s++){const r=Math.sqrt((s+.5)/SAMPLES),phi=s*2.399963229728653,z=Math.sqrt(1-r*r),d=new THREE.Vector3().copy(tangent).multiplyScalar(r*Math.cos(phi)).addScaledVector(bitangent,r*Math.sin(phi)).addScaledVector(normal,z);rays++;if(!bvh.occluded(o,d.toArray())){visible++;bent.add(d)}}
    if(bent.lengthSq()<1e-12)bent.copy(normal);localBent.copy(bent.normalize()).applyMatrix3(inverseNormal).normalize();
    const v=[visible,...localBent.toArray().map(x=>Math.round(x*127)+127)];packed.set(v,i*4);seen.set(key,v);
    if(i&&i%5000===0)await new Promise(resolve=>setTimeout(resolve,0));
   }
   const entry={mesh:mesh.name,count,source:invariant(mesh.geometry),packed:pack(packed)};entries.push(entry);parts.push(attach(mesh,entry));
  }
  result.groups.push({key,signature:sourceSignature,entries});reports.push({key,cacheUsed:false,runtimeRays:rays,triangles:bvh.triangles,parts});
 }
 latest=result;return {version:VERSION,elapsedMs:performance.now()-started,groups:reports,approximation:'Cosine AO plus bent-normal visibility cone, not mirror ray-traced reflection'};
}
export function exportWheelVisibilityV07(){if(!latest)throw Error('Wheel visibility not prepared');return structuredClone(latest)}
export function installWheelVisibilityV07(material,mesh){
 if(!mesh.geometry.getAttribute('wheelVisibility'))return;
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey.call(material);
 material.onBeforeCompile=function(s,r){previous.call(this,s,r);s.vertexShader='attribute float wheelVisibility;attribute vec3 wheelBentNormal;varying float vWheelVisibility;varying vec3 vWheelBentNormal;\n'+s.vertexShader;s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWheelVisibility=wheelVisibility;vWheelBentNormal=normalize(normalMatrix*wheelBentNormal);');s.fragmentShader='varying float vWheelVisibility;varying vec3 vWheelBentNormal;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
   float wVisibility=clamp(vWheelVisibility,0.,1.);
   reflectedLight.indirectDiffuse*=wVisibility;
   vec3 wReflect=reflect(-geometryViewDir,normal);
   float wOpenCone=smoothstep(-.12,.45*(1.-wVisibility),dot(wReflect,normalize(vWheelBentNormal)));
   float wDirectionalOcclusion=mix(1.,wOpenCone,smoothstep(.03,.75,1.-wVisibility));
   float wRoughOcclusion=computeSpecularOcclusion(saturate(dot(normal,geometryViewDir)),wVisibility,material.roughness);
   reflectedLight.indirectSpecular*=mix(wDirectionalOcclusion,wRoughOcclusion,smoothstep(.10,.55,material.roughness));
   #ifdef USE_CLEARCOAT
    clearcoatSpecularIndirect*=wDirectionalOcclusion;
   #endif
  `);
 };
 material.customProgramCacheKey=()=>`${key}|${VERSION}`;material.userData.v07LocalVisibility=true;
}
