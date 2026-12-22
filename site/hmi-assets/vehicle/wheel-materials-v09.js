import * as THREE from 'three';
import {rebuildWheelMaterial} from './wheel-materials-v07.js?v=vehicle-startup-1';
import {installWheelVisibilityV07} from './wheel-visibility-v07.js?v=vehicle-startup-1';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// Only material-region attributes are transferred from the existing HIGH work
// copy. The web model's position/index/custom-normal/UV arrays are immutable.
// These are source material boundaries, not normals used as a painted mask.
const VERSION='v09-source-high-wheel-regions-1';
const TARGETS=new Set(['WEB_WheelRimAlumGlossy','WEB_WheelPaintBlack','WEB_WheelMetalDk']);
const REGIONS=['source_base_metal','face','side','edge_bevel','outer_lip','inner_barrel','center_cap'];
let latest=null;
function ancestry(mesh){for(let o=mesh;o;o=o.parent)if(o.userData?.part_name)return {part:o.userData.part_name,quality:o.userData.quality};return {}}
function bytesHash(a){let h=2166136261;for(const b of new Uint8Array(a.buffer,a.byteOffset,a.byteLength))h=Math.imul(h^b,16777619);return `${a.constructor.name}:${a.length}:${h>>>0}`}
function invariant(g){return ['position','normal','uv'].map(n=>bytesHash(g.getAttribute(n).array)).concat(bytesHash(g.index.array)).join('|')}

export async function prepareWheelMaterialsV09(root, readAsset = readVehicleAsset){
 const cache=await readAsset('wheel-source-regions-v09.json');if(cache.version!==VERSION||cache.entries.length!==24)throw Error('Visual09 wheel region version/count mismatch');
 const parts=[];let attributeBytes=0;
 root.traverse(mesh=>{
  if(!mesh.isMesh||Array.isArray(mesh.material)||!TARGETS.has(mesh.material.name))return;
  const {part,quality}=ancestry(mesh);if(!/^Wheel(?:Fr|Rear)/.test(part||''))return;
  const key=`${quality}/${part}/${mesh.material.name}`,entry=cache.entries.find(e=>e.key===key),g=mesh.geometry;
  if(!entry||entry.count!==g.attributes.position.count||entry.source!==invariant(g))throw Error(`Original wheel source changed: ${key}`);
  const regions=Uint8Array.from(atob(entry.packed),c=>c.charCodeAt(0));
  if(regions.length!==entry.count||regions.some(r=>r>6))throw Error(`Invalid wheel source labels: ${key}`);
  // V07 has already cloned the geometry for local visibility. Adding a small
  // independent attribute leaves every original geometry buffer unchanged.
  g.setAttribute('wheelSourceRegion',new THREE.Uint8BufferAttribute(regions,1,false));
  if(entry.source!==invariant(g))throw Error('Wheel geometry changed during material-region transfer');
  const counts=Object.fromEntries(REGIONS.map((r,i)=>[r,regions.reduce((n,x)=>n+(x===i),0)]));
  mesh.userData.visual09WheelRegions={source:cache.sourceBlend,key,counts,sourceGeometryUnchanged:true};
  attributeBytes+=regions.byteLength;parts.push({mesh:mesh.name,key,vertices:regions.length,regions:counts,originalPositionIndexNormalUVUnchanged:true});
 });
 const expectedLevels=new Set();
 root.traverse(node=>{if(/^LOD_(MEDIUM|LOW)$/.test(node.name))expectedLevels.add(node.name.slice(4));});
 const expectedParts=cache.entries.filter(entry=>expectedLevels.has(entry.key.split('/')[0]));
 if(!expectedParts.length||parts.length!==expectedParts.length||
  expectedParts.some(entry=>parts.filter(part=>part.key===entry.key).length!==1)){
  throw Error('Missing original wheel metal primitives');
 }
 latest={version:VERSION,source:cache.sourceBlend,parts,attributeBytes,extraDrawCalls:0,extraTextureBytes:0,extraTriangles:0};return latest;
}
export function inspectWheelMaterialsV09(){return latest?structuredClone(latest):null}

function machiningTangents(g,center){
 const p=g.attributes.position,n=g.attributes.normal,values=new Float32Array(p.count*4),normal=new THREE.Vector3(),tangent=new THREE.Vector3(),fallback=new THREE.Vector3();
 for(let i=0;i<p.count;i++){
  normal.fromBufferAttribute(n,i).normalize();tangent.set(0,-(p.getZ(i)-center.z),p.getY(i)-center.y);
  tangent.addScaledVector(normal,-tangent.dot(normal));
  if(tangent.lengthSq()<1e-12){fallback.set(Math.abs(normal.x)<.8?1:0,Math.abs(normal.x)<.8?0:1,0);tangent.crossVectors(normal,fallback)}
  tangent.normalize();values.set([tangent.x,tangent.y,tangent.z,1],i*4);
 }
 g.setAttribute('tangent',new THREE.BufferAttribute(values,4));
}

const GLSL=`
varying vec3 vRimP;
varying vec4 vRimRegionA;
varying vec3 vRimRegionB;
uniform float rimCoated;
float rimGrain(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float rimCutRing(float r,float pitch){return sin(r*6.2831853/pitch)*(1.-smoothstep(.18,.55,fwidth(r)/pitch));}
`;

export function rebuildWheelMaterialV09(source,mesh){
 const {part}=ancestry(mesh);
 if(!/^Wheel(?:Fr|Rear)/.test(part||'')||!TARGETS.has(source.name))return rebuildWheelMaterial(source,mesh);
 const g=mesh.geometry;if(!g.getAttribute('wheelSourceRegion'))throw Error('True source wheel partitions must load before material reconstruction');
 if(!g.boundingBox)g.computeBoundingBox();const center=g.boundingBox.getCenter(new THREE.Vector3());
 mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 machiningTangents(g,center);
 const m=new THREE.MeshPhysicalMaterial({name:source.name,color:0xffffff,metalness:1,roughness:.19,anisotropy:.28,clearcoat:.10,clearcoatRoughness:.19,side:THREE.FrontSide,transparent:false,depthWrite:true});
 m.userData={...source.userData,v05PartMaterial:'source_partitioned_alloy',v07PartMaterial:'source_partitioned_alloy',visual09Wheel:true,visual09WheelProbe:true,transmissionBoundsUndeformed:true,
  wheelV09:{regions:REGIONS,source:mesh.userData.visual09WheelRegions,originalFinish:source.name==='WEB_WheelPaintBlack'?'dark-coated-alloy':'machined-alloy',physicalStructure:'original finish identity crossed with HIGH face / side / edge bevel / lip / inner barrel / center / original hardware',fixedHighlightTexture:false,sourceNormalsRetained:true}};
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{rimCenter:{value:center},rimScale:{value:scale},rimCoated:{value:source.name==='WEB_WheelPaintBlack'?1:0},rimFinishF0:{value:source.color.clone()},rimFinishMetal:{value:source.metalness},rimFinishRough:{value:source.roughness}});
  s.vertexShader='uniform vec3 rimCenter,rimScale;attribute float wheelSourceRegion;varying vec3 vRimP;varying vec4 vRimRegionA;varying vec3 vRimRegionB;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vRimP=(position-rimCenter)*rimScale;
   vRimRegionA=vec4(wheelSourceRegion<.5?1.:0.,abs(wheelSourceRegion-1.)<.5?1.:0.,abs(wheelSourceRegion-2.)<.5?1.:0.,abs(wheelSourceRegion-3.)<.5?1.:0.);
   vRimRegionB=vec3(abs(wheelSourceRegion-4.)<.5?1.:0.,abs(wheelSourceRegion-5.)<.5?1.:0.,abs(wheelSourceRegion-6.)<.5?1.:0.);
  `);
  s.fragmentShader='uniform vec3 rimFinishF0; uniform float rimFinishMetal,rimFinishRough;\n'+GLSL+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float rBase=vRimRegionA.x,rFace=vRimRegionA.y,rSide=vRimRegionA.z,rEdge=vRimRegionA.w;
   float rLip=vRimRegionB.x,rBarrel=vRimRegionB.y,rCenter=vRimRegionB.z;
   // Linear conductor reflectance. The dark returns remain conductive, unlike
   // the former uniformly black dielectric WEB_WheelPaintBlack override.
   vec3 rimMachinedF0=vec3(.085,.091,.10)*rBase + vec3(.66,.68,.70)*rFace
    + vec3(.042,.048,.058)*rSide + vec3(.77,.79,.81)*rEdge
    + vec3(.37,.40,.44)*rLip + vec3(.022,.027,.034)*rBarrel
    + vec3(.115,.128,.15)*rCenter;
   // HIGH "face" identifies a face region, not bare aluminium chemistry.
   // Retain the GLB's original finish identity as a second independent axis:
   // the broad black-coated spoke panels must not turn into chrome plates.
   vec3 rimCoatedF0=vec3(.048,.055,.065)*rBase+vec3(.085,.098,.118)*rFace
    +vec3(.018,.023,.032)*rSide+vec3(.145,.165,.19)*rEdge
    +vec3(.075,.09,.11)*rLip+vec3(.012,.015,.022)*rBarrel
    +vec3(.055,.067,.085)*rCenter;
   diffuseColor.rgb=mix(rimMachinedF0,rimCoatedF0,rimCoated);
   float rimBareRough=.34*rBase+.165*rFace+.29*rSide+.115*rEdge+.205*rLip+.42*rBarrel+.25*rCenter;
   float rimCoatedRough=.35*rBase+.205*rFace+.31*rSide+.16*rEdge+.24*rLip+.43*rBarrel+.29*rCenter;
   roughnessFactor=mix(rimBareRough,rimCoatedRough,rimCoated);
   float rFootprint=max(length(dFdx(vRimP)),length(dFdy(vRimP)));
   float rResolved=1.-smoothstep(.0002,.0012,rFootprint);
   float rRoughGrain=(rimGrain(floor(vRimP*3500.))-.5)*rResolved;
   roughnessFactor+=rRoughGrain*(.012*rFace+.022*rSide+.008*rEdge+.016*rLip+.035*rBarrel+.018*rCenter);
   float rMachined=clamp(rFace+rEdge+rLip*.6,0.,1.)*mix(1.,.10,rimCoated);
  `);
  // Use the GLB metallic substrate on painted spoke faces. Their dark finish
  // and the separate dielectric lacquer have different angular responses.
  s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
   metalnessFactor=mix(1.,rimFinishMetal,rimCoated);
   if(rimCoated>.5){
    diffuseColor.rgb=rimFinishF0*mix(.55,1.,rFace+.55*rLip);
    roughnessFactor=max(roughnessFactor,rimFinishRough+.055*rSide);
   }
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   // Micrometre machining relief is surface-space, pixel filtered and modifies
   // the physical normal. It is never a white/albedo reflection stripe.
   float rimHeight=rimCutRing(length(vRimP.yz),.00023)*.0000014*rMachined;
   vec3 rimDx=dFdx(-vViewPosition),rimDy=dFdy(-vViewPosition);
   vec3 rimRx=cross(rimDy,normal),rimRy=cross(normal,rimDx);float rimDet=dot(rimDx,rimRx);
   vec3 rimGradient=sign(rimDet)*(dFdx(rimHeight)*rimRx+dFdy(rimHeight)*rimRy);
   if(abs(rimDet)>1e-12)normal=normalize(abs(rimDet)*normal-rimGradient);
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
   #ifdef USE_ANISOTROPY
    material.anisotropy=.08*rBase+.28*rFace+.12*rSide+.18*rEdge+.32*rLip+.07*rBarrel+.20*rCenter;
    material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));
   #endif
   #ifdef USE_CLEARCOAT
    material.clearcoat=.04*rFace+.18*rSide+.04*rEdge+.10*rLip+.06*rBarrel+.14*rCenter;
    if(rimCoated>.5)material.clearcoat=.24*rFace+.16*rSide+.14*rLip+.06*rEdge+.06*rBarrel+.14*rCenter;
    // Keep Three.js geometric specular AA after the region-specific override.
    // Dropping geometryRoughness here reintroduces subpixel bevel sparkle.
    material.clearcoatRoughness=min(1.,max(.12,.17*rFace+.22*rSide+.12*rEdge+.17*rLip+.28*rBarrel+.20*rCenter)+geometryRoughness);
   #endif
  `);
 };
 m.customProgramCacheKey=()=>`${VERSION}-metal-source-finish-3`;
 installWheelVisibilityV07(m,mesh);
 return m;
}
