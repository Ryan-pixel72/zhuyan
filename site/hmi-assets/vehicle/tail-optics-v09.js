import * as THREE from 'three';
import {rebuildRearOptics} from './rear-optics.js?v=vehicle-startup-1';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// Only the existing tail/bumper optical solids receive new medium interfaces.
// Source position, custom normal, UV, topology and the original LED controls stay.
const TARGETS=new Set(['WEB_GlassLights','WEB_GlassRedLights','WEB_GlassBump','WEB_GlassBumpAdd']);
const PARTS=new Set(['Body','TaillightsTrunk','Taillights','ChargingCover']);
const prepared=new WeakMap();
function groupOf(mesh){for(let p=mesh;p;p=p.parent){const a=/^(MEDIUM|LOW)__(.+)$/.exec(p.name||'');if(a&&PARTS.has(a[2]))return p;}return null;}
async function signature(g){
 const arrays=[g.attributes.position.array,g.attributes.normal.array,g.index.array],bytes=new Uint8Array(arrays.reduce((s,a)=>s+a.byteLength,0));let at=0;
 for(const a of arrays){bytes.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),at);at+=a.byteLength;}
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');
}
export async function prepareTailOpticsV09(root, readAsset = readVehicleAsset){
 if(prepared.has(root))return prepared.get(root);
 const data=await readAsset('tail-interfaces-v09.json');if(data.version!=='v09-closed-tail-interface-1')throw Error('V09 tail interface version mismatch');
 const meshes=[];root.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)&&TARGETS.has(m.material.name)&&groupOf(m))meshes.push(m);});
 const audit=[];
 for(const mesh of meshes){
  const group=groupOf(mesh),key=group.name+'/'+mesh.material.name,record=data.records.find(r=>r.key===key),g=mesh.geometry;
  if(!record||record.vertexCount!==g.attributes.position.count||record.sourceSignature!==await signature(g))throw Error('V09 original tail interface mismatch '+key);
  const bytes=Uint8Array.from(atob(record.packed),c=>c.charCodeAt(0));if(bytes.byteLength!==record.vertexCount*20)throw Error('V09 tail attribute size mismatch');
  const source=new Float32Array(bytes.buffer),thickness=new Float32Array(record.vertexCount),normal=new Float32Array(record.vertexCount*3),valid=new Float32Array(record.vertexCount);
  for(let i=0;i<record.vertexCount;i++){thickness[i]=source[i*5];normal.set(source.subarray(i*5+1,i*5+4),i*3);valid[i]=source[i*5+4];}
  g.setAttribute('tailNormalThicknessV09',new THREE.Float32BufferAttribute(thickness,1));g.setAttribute('tailExitNormalV09',new THREE.Float32BufferAttribute(normal,3));g.setAttribute('tailInterfaceValidV09',new THREE.Float32BufferAttribute(valid,1));
  const {packed,...meta}=record;const mediumKey=key.replace(/^LOW__/, 'MEDIUM__');meta.absorptionCalibrationMetres=data.records.find(r=>r.key===mediumKey)?.medianMetres??record.medianMetres;mesh.userData.tailClosedInterfaceV09=meta;audit.push(meta);
 }
 const expectedLevels=new Set();
 root.traverse(node=>{if(/^LOD_(MEDIUM|LOW)$/.test(node.name))expectedLevels.add(node.name.slice(4));});
 const expectedRecords=data.records.filter(record=>expectedLevels.has(record.key.split('__')[0]));
 if(!expectedRecords.length||audit.length!==expectedRecords.length||
  expectedRecords.some(record=>audit.filter(actual=>actual.key===record.key).length!==1)){
  throw Error('V09 tail interface mesh count mismatch');
 }
 const result={version:data.version,method:data.method,parts:audit,geometryChanged:false,addedDrawCalls:0,addedTextureBytes:0,LEDControlsChanged:false,unmatchedRays:'Explicit zero mask; measured median only for distance fallback, no invented exit normal correction',realTimeLimit:'Locally planar source-thickness approximation in layered raster transmission; not spectral path tracing'};
 prepared.set(root,result);return result;
}
function installClosedTailMedium(material,mesh){
 const record=mesh.userData.tailClosedInterfaceV09;if(!record)throw Error('V09 tail medium requires prepared actual source interfaces');
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.thickness=record.medianMetres/record.sourceScale;
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.tailSourceScaleV09={value:record.sourceScale};
  shader.vertexShader='attribute float tailNormalThicknessV09,tailInterfaceValidV09;attribute vec3 tailExitNormalV09;varying float vTailThicknessV09,vTailValidV09;varying vec3 vTailExitV09;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTailThicknessV09=tailNormalThicknessV09;vTailValidV09=tailInterfaceValidV09;vTailExitV09=normalMatrix*tailExitNormalV09;');
  shader.fragmentShader='uniform float tailSourceScaleV09;varying float vTailThicknessV09,vTailValidV09;varying vec3 vTailExitV09;\n'+shader.fragmentShader;
  const chunk=THREE.ShaderChunk.transmission_fragment.replace('material.thickness = thickness;','material.thickness = vTailThicknessV09 / tailSourceScaleV09;').replace('material.transmissionAlpha = mix(',`// The source solid has a separate outward exit interface.
   vec3 tailInsideV09=refract(-v,n,1./material.ior);
   vec3 tailExitV09=inverseTransformDirection(normalize(vTailExitV09),viewMatrix);
   float tailCosV09=clamp(dot(normalize(tailInsideV09),tailExitV09),0.,1.);
   float tailF0V09=pow((material.ior-1.)/(material.ior+1.),2.);
   float tailFexitV09=tailF0V09+(1.-tailF0V09)*pow(1.-tailCosV09,5.);
   transmitted.rgb*=mix(1.,1.-tailFexitV09,step(.999,vTailValidV09));
   material.transmissionAlpha = mix(`);
  if(!shader.fragmentShader.includes('#include <transmission_fragment>'))throw Error('V09 tail transmission hook mismatch');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',chunk);
  const pars=THREE.ShaderChunk.transmission_pars_fragment.replace('return normalize( refractionVector ) * thickness * modelScale;','return normalize( refractionVector ) * thickness * modelScale / max(.05,abs(dot(normalize(refractionVector),normalize(n))));');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_pars_fragment>',pars);
 };
 material.customProgramCacheKey=()=>key+'|v09-original-closed-tail-interface-1';
 material.userData.tailClosedInterfaceV09=record;material.userData.transmissionBoundsUndeformed=true;
}
function installSatinInsert(material,mesh){
 mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();material.clearcoat=0;
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.tailSatinScaleV09={value:scale};
  shader.vertexShader='uniform vec3 tailSatinScaleV09;varying vec3 vTailSatinP;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTailSatinP=position*tailSatinScaleV09;');
  shader.fragmentShader='varying vec3 vTailSatinP;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float tailSatinFootprint=max(length(dFdx(vTailSatinP)),length(dFdy(vTailSatinP)));
   float tailSatinResolved=1.-smoothstep(.000035,.00014,tailSatinFootprint);
   // Unresolved machining slopes are integrated into the actual GGX lobe.
   roughnessFactor=pow(pow(roughnessFactor,4.)+.00045*(1.-tailSatinResolved*tailSatinResolved),.25);
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   // Micron satin relief follows the real insert in object space. It is not
   // a bright stripe, colour texture, silhouette displacement or screen effect.
   float tailSatinU=vTailSatinP.x*.91+vTailSatinP.z*.41;
   float tailSatinHeight=sin(tailSatinU*57119.866)*.0000007*tailSatinResolved;
   vec3 tailDx=dFdx(-vViewPosition),tailDy=dFdy(-vViewPosition);
   vec3 tailRx=cross(tailDy,normal),tailRy=cross(normal,tailDx);float tailDet=dot(tailDx,tailRx);
   if(abs(tailDet)>1e-12)normal=normalize(abs(tailDet)*normal-sign(tailDet)*(dFdx(tailSatinHeight)*tailRx+dFdy(tailSatinHeight)*tailRy));
  `);
 };
 material.customProgramCacheKey=()=>key+'|v09-uncoated-satin-insert-1';
 material.userData.transmissionBoundsUndeformed=true;
 material.userData.tailSatinV09={physicalTreatment:'uncoated satin aluminium insert',originalBaseColorAndRoughnessRetained:true,reliefPitchMetres:.00011,reliefAmplitudeMetres:.0000007,unresolvedSlopeVariance:.00045,noColorHighlightTexture:true};
}
export function rebuildRearOpticsV09(source,mesh,part){
 const m=rebuildRearOptics(source,mesh,part);if(!m)return null;
 const role=m.userData.web_role;
 if(TARGETS.has(source.name)){
  const record=mesh.userData.tailClosedInterfaceV09;if(!record)throw Error('V09 tail actual closed interfaces not prepared');
  m.specularIntensity=1;
  if(role==='taillight_ruby_lens'){
   // Source GLB linear artistic tint is calibrated as one-way transmittance at
   // measured source median thickness. Clear boundary and bulk pigment are
   // independent; this is not a measured spectrophotometric material claim.
   m.color.setRGB(1,1,1);m.transmission=1;m.attenuationColor.copy(source.color);m.attenuationDistance=record.absorptionCalibrationMetres;
   m.userData.tailPigmentV09={method:'Source linear red tint transferred to Beer-Lambert bulk at real source median thickness; remove duplicated surface tint',linearTransmittance:source.color.toArray(),nominalThicknessMetres:record.absorptionCalibrationMetres};
  }else if(role==='taillight_clear_prism'){
   m.color.setRGB(1,1,1);m.attenuationColor.setRGB(.998,.998,.998);m.attenuationDistance=1;
   m.userData.tailClearV09='Retained original UV optical relief; removed erroneous short-path blue-gray absorption';
  }
  if(role==='taillight_clear_cover'||role==='rear_reflector_cover')m.ior=1.585;
  installClosedTailMedium(m,mesh);
 }
 if(role==='taillight_satin_insert')installSatinInsert(m,mesh);
 // Existing red side atlas, LED on/off amplitude and passive red backing stay.
 m.userData.visual09Tail=true;
 return m;
}
