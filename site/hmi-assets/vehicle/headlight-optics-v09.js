import {installHeadlightGuideV09} from './headlight-guide-v09.js';
import {prepareDerivedHeadlightV09,finishHeadlightMediumV09,opticalIorV09} from './headlight-derived-v09.js?v=vehicle-startup-1';
import * as THREE from 'three';
import {prepareHeadlightOpticsV07,rebuildHeadlightV07,updateHeadlightOpticsV07,setHeadlightOpticsDiagnostics as setV07Diagnostics} from './headlight-optics-v07.js?v=vehicle-startup-1';
import {installHeadlightPhotographyV08,headlightPhotographyV08} from './headlight-photography-v08.js';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// V08 retains the complete local reflection scene. The additional correction
// addresses direct-light visibility at the lamp's millimetre scale and the
// actual closed cover interfaces; it changes neither silhouette nor exposure.
const prepared=new WeakMap(),covers=[],lampMaterials=[];
const options={localShadows:{value:1},coverThickness:{value:1},opticalSnell:{value:1},backingProjection:{value:1},finitePhotography:{value:1}};
const shadowUniforms={v08LampShadow0:{value:null},v08LampShadow1:{value:null},v08LampShadow2:{value:null},v08LampShadow3:{value:null},v08LampMatrix0:{value:new THREE.Matrix4()},v08LampMatrix1:{value:new THREE.Matrix4()},v08LampMatrix2:{value:new THREE.Matrix4()},v08LampMatrix3:{value:new THREE.Matrix4()},v08LampSpotPosition:{value:new THREE.Vector3()},v08LampShadowReady:{value:0},v08LampSpotReady:{value:0},v08LampShadowEnabled:options.localShadows,v08LampShadowBias:{value:.00015/11.9},v08LampShadowTexel:{value:new THREE.Vector2(1/1024,1/1024)}};
let runtime=null;
function groupOf(mesh){for(let p=mesh;p;p=p.parent)if(/^(MEDIUM|LOW)__Headlights$/.test(p.name))return p;return null;}
function visible(mesh){for(let p=mesh;p;p=p.parent)if(!p.visible)return false;return true;}
async function signature(geometry){
 const arrays=[geometry.attributes.position.array,geometry.attributes.normal.array,geometry.index.array],bytes=new Uint8Array(arrays.reduce((s,a)=>s+a.byteLength,0));let offset=0;
 for(const a of arrays){bytes.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),offset);offset+=a.byteLength;}
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
}
export async function prepareHeadlightOpticsV09(root, readAsset = readVehicleAsset){
 if(prepared.has(root))return prepared.get(root);
 const [data,opticalData]=await Promise.all([readAsset('headlight-thickness-v08.json'),readAsset('headlight-optical-links-v08.json')]);
 const evidence=[];
 const candidates=[];root.traverse(mesh=>{if(mesh.isMesh&&groupOf(mesh)&&mesh.material.name==='WEB_GlassLights')candidates.push(mesh);});
 for(const mesh of candidates){
  const record=data.groups.find(r=>r.name===groupOf(mesh).name);if(!record||record.sourceSignature!==await signature(mesh.geometry))throw Error('V08 original lens geometry does not match the verified opposing-interface cache');
  mesh.geometry.setAttribute('v08LensThickness',new THREE.Float32BufferAttribute(record.thicknessMetres,1));
  mesh.geometry.setAttribute('v08ExitNormal',new THREE.Float32BufferAttribute(record.exitNormals.flat(),3));
  mesh.userData.v08CoverInterface={sourceScale:record.sourceScale,statistics:record.statistics,sourceSignature:record.sourceSignature};covers.push(mesh);evidence.push({group:record.name,...mesh.userData.v08CoverInterface});
 }
 const opticalEvidence=[];
 const opticalMeshes=[];root.traverse(mesh=>{if(mesh.isMesh&&groupOf(mesh)&&['WEB_ChromeLights','WEB_GlassClear'].includes(mesh.material.name))opticalMeshes.push(mesh);});
 for(const mesh of opticalMeshes){
  const group=opticalData.groups.find(r=>r.name===groupOf(mesh).name),isChrome=mesh.material.name==='WEB_ChromeLights',record=group?.[isChrome?'chrome':'clear'];
  if(!record||record.sourceSignature!==await signature(mesh.geometry))throw Error('V08 optical links do not match original source geometry');
  if(isChrome){for(let slot=0;slot<3;slot++)mesh.geometry.setAttribute(`v08Optical${slot}`,new THREE.Float32BufferAttribute(record.links.flatMap(row=>row.slice(slot*4,slot*4+4)),4));}
  else mesh.geometry.setAttribute('v08BackingDepth',new THREE.Float32BufferAttribute(record.backingDepth.flat(),2));
  const {links,unmatchedReasons,backingDepth,...statistics}=record;
  mesh.userData.v08OpticalLink={...statistics,sourceScale:group.scale,method:isChrome?'source-connected lens correspondence with ordered outer-cover entry/exit interfaces':'distance to original opaque structure, used as refractive projection depth; not closed glass volume'};
  opticalEvidence.push({group:group.name,material:mesh.material.name,...mesh.userData.v08OpticalLink});
 }
 const sourceRepair=await prepareDerivedHeadlightV09(root, readAsset);
 const baseline=await prepareHeadlightOpticsV07(root);
 const audit={sourceRepair,reflectionTransport:baseline,coverInterfaces:evidence,opticalInterfaces:opticalEvidence,localDirectLightVisibility:{method:'one directional plus one point-source 1024² original-geometry depth map per headlight; co-located ground spots share visibility; updated on vehicle/light/LOD changes, not camera motion',normalBiasMetres:0,depthBiasMetres:.00015,updates:0,projections:[]},exteriorGeometryChanged:false,internalGeometryRepaired:true};prepared.set(root,audit);return audit;
}

const shadowGLSL=`
uniform sampler2D v08LampShadow0,v08LampShadow1,v08LampShadow2,v08LampShadow3;
uniform float v08LampShadowReady,v08LampSpotReady,v08LampShadowEnabled,v08LampShadowBias;
uniform vec2 v08LampShadowTexel;
varying vec4 v08LampDirectionalCoord,v08LampSpotCoord;
varying float v08LampSide;
float v08DepthCompare(sampler2D map,vec2 uv,float z){return step(z,unpackRGBAToDepth(texture2D(map,uv)));}
float v08LampVisibility(int kind){
 if(v08LampShadowReady<.5||v08LampShadowEnabled<.5)return 1.;
 if(kind==1&&v08LampSpotReady<.5)return 1.;
 vec4 projected=kind==0?v08LampDirectionalCoord:v08LampSpotCoord;
 vec3 q=projected.xyz/projected.w;
 if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
 float total=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
  vec2 uv=q.xy+vec2(float(x),float(y))*v08LampShadowTexel*.65;
  if(kind==0)total+=v08LampSide<0.?v08DepthCompare(v08LampShadow0,uv,q.z-v08LampShadowBias):v08DepthCompare(v08LampShadow1,uv,q.z-v08LampShadowBias);
  else total+=v08LampSide<0.?v08DepthCompare(v08LampShadow2,uv,q.z):v08DepthCompare(v08LampShadow3,uv,q.z);
 }
 return total/9.;
}
`;
function installLocalDirectShadow(material){
 // Source audit: all 65,866 affected triangles in both LODs lie entirely on
 // one side of x=0. Select that side in the vertex stage and interpolate two
 // coordinates, algebraically identical to selecting four in the fragment.
 // Maps, matrices, biases and all nine PCF samples are unchanged.
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);Object.assign(shader.uniforms,shadowUniforms);
  shader.vertexShader='uniform mat4 v08LampMatrix0,v08LampMatrix1,v08LampMatrix2,v08LampMatrix3;uniform vec3 v08LampSpotPosition;varying vec4 v08LampDirectionalCoord,v08LampSpotCoord;varying float v08LampSide;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 v08Point=modelMatrix*vec4(position,1.);v08LampDirectionalCoord=position.x<0.?v08LampMatrix0*v08Point:v08LampMatrix1*v08Point;vec4 v08BiasedPoint=vec4(v08Point.xyz+normalize(v08LampSpotPosition-v08Point.xyz)*.00015,1.);v08LampSpotCoord=position.x<0.?v08LampMatrix2*v08BiasedPoint:v08LampMatrix3*v08BiasedPoint;v08LampSide=position.x;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <packing>','#include <packing>\n'+shadowGLSL);
  const chunk=`
   #if NUM_DIR_LIGHTS > 0
    float v08DirectionalVisibility=1.;bool v08DirectionalSampled=false;
   #endif
   #if NUM_SPOT_LIGHTS > 0
    // Both verified spot sources have the same origin. Their true occlusion
    // is identical even though their cone/falloff differs; sample it once.
    float v08SpotVisibility=1.;bool v08SpotSampled=false;
   #endif
  `+THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );',`getDirectionalLightInfo( directionalLight, directLight );
   // Physical direct diffuse/specular/sheen share base N.L; clearcoat uses
   // its own N.L. With both nonpositive the exact direct contribution is zero.
   if(directLight.visible&&max(dot(geometryNormal,directLight.direction),dot(geometryClearcoatNormal,directLight.direction))>0.){
    if(!v08DirectionalSampled){v08DirectionalVisibility=v08LampVisibility(0);v08DirectionalSampled=true;}
    directLight.color *= v08DirectionalVisibility;
   }`).replace('getSpotLightInfo( spotLight, geometryPosition, directLight );',`getSpotLightInfo( spotLight, geometryPosition, directLight );
   if(directLight.visible&&max(dot(geometryNormal,directLight.direction),dot(geometryClearcoatNormal,directLight.direction))>0.){
    if(!v08SpotSampled){v08SpotVisibility=v08LampVisibility(1);v08SpotSampled=true;}
    directLight.color *= v08SpotVisibility;
   }`);
  if(!chunk.includes('directLight.color *= v08DirectionalVisibility;')||!chunk.includes('directLight.color *= v08SpotVisibility;'))throw Error('V08 direct-light hook does not match renderer');
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',chunk);
  // Local reflected aluminium must use the same neutral conductor reflectance
  // as the directly visible reflector material, rather than V07's .72 proxy.
  shader.fragmentShader=shader.fragmentShader.replace('lampEnvironment(nextDirection,max(.075,roughness))*.72*visibility','lampEnvironment(nextDirection,max(.075,roughness))*.91*visibility');
 };
 material.customProgramCacheKey=()=>key+'|v08-lamp-submillimetre-direct-visibility-3';
 material.userData.transmissionBoundsUndeformed=true;
 material.userData.v08DirectShadow={biasMetres:.00015,resolutionPerLamp:1024};
}
function installCoverInterfaces(material,mesh){
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v08CoverScale={value:mesh.userData.v08CoverInterface.sourceScale};shader.uniforms.v08CoverEnabled=options.coverThickness;
  shader.vertexShader='attribute float v08LensThickness;attribute vec3 v08ExitNormal;varying float v08Thickness;varying vec3 v08ExitViewNormal;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv08Thickness=v08LensThickness;v08ExitViewNormal=normalMatrix*v08ExitNormal;');
  shader.fragmentShader='varying float v08Thickness;varying vec3 v08ExitViewNormal;uniform float v08CoverScale,v08CoverEnabled;\n'+shader.fragmentShader;
  const transmission=THREE.ShaderChunk.transmission_fragment.replace('material.thickness = thickness;','material.thickness = mix(thickness,v08Thickness/v08CoverScale,v08CoverEnabled);')
   .replace('material.transmissionAlpha = mix(',`// The opposite source interface has an independent exit Fresnel term.
    vec3 v08Inside=refract(-v,n,1./material.ior);
    vec3 v08Exit=inverseTransformDirection(normalize(v08ExitViewNormal),viewMatrix);
    float v08ExitCos=clamp(dot(normalize(v08Inside),v08Exit),0.,1.);
    float v08R0=pow((material.ior-1.)/(material.ior+1.),2.);
    float v08F=v08R0+(1.-v08R0)*pow(1.-v08ExitCos,5.);
    transmitted.rgb*=mix(1.,1.-v08F,v08CoverEnabled);
    material.transmissionAlpha = mix(`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',transmission);
  const pars=THREE.ShaderChunk.transmission_pars_fragment.replace('return normalize( refractionVector ) * thickness * modelScale;','return normalize( refractionVector ) * thickness * modelScale / mix(1.,max(.05,abs(dot(normalize(refractionVector),normalize(n)))),v08CoverEnabled);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_pars_fragment>',pars);
 };
 material.customProgramCacheKey=()=>key+'|v08-source-cover-interfaces-1';
 material.userData.v08CoverInterface=mesh.userData.v08CoverInterface;
 material.userData.transmissionBoundsUndeformed=true;
}

// The opaque reflector pass cannot infer the curved transparent surfaces in
// front of it from the camera vector. Carry those actual source interfaces to
// the reflector, and evaluate its radiance using the direction inside the lens.
// Every V09 correspondence has both inner and outer source interfaces.
// Unmatched surfaces have an explicit zero mask; old open-sheet links are replaced.
const opticalPupilGLSL=`
varying vec4 v08LensOptical0,v08LensOptical1,v08LensOptical2,v09LensInnerBack;
uniform float v08OpticalEnabled;
const float V09_OUTER_IOR=${opticalIorV09.outer.toFixed(5)};
const float V09_INNER_IOR=${opticalIorV09.inner.toFixed(5)};
bool v09HasClosedPupil(){return v08OpticalEnabled>.5&&v08LensOptical0.w>.999&&v09LensInnerBack.w>.999;}
// Exact unpolarized dielectric interface transmission, with incident/transmitted
// media explicit. Total internal reflection contributes no transmitted energy.
float v09InterfaceTransmission(float cosine,float fromIor,float toIor){
 float c=clamp(cosine,0.,1.),eta=fromIor/toIor;
 float sinT2=eta*eta*max(0.,1.-c*c);if(sinT2>=1.)return 0.;
 float ct=sqrt(max(0.,1.-sinT2));
 float rs=(fromIor*c-toIor*ct)/max(1e-6,fromIor*c+toIor*ct);
 float rp=(fromIor*ct-toIor*c)/max(1e-6,fromIor*ct+toIor*c);
 return clamp(1.-.5*(rs*rs+rp*rp),0.,1.);
}
vec3 v09IncidentAtReflectorInAir(vec3 viewDir){
 if(!v09HasClosedPupil())return viewDir;
 vec3 ray=-normalize(lampViewToLocal*viewDir);
 vec3 outerFront=normalize(v08LensOptical1.xyz),outerBack=normalize(v08LensOptical2.xyz);
 vec3 innerFront=normalize(v08LensOptical0.xyz),innerBack=normalize(v09LensInnerBack.xyz);
 if(dot(ray,outerFront)>-.01||dot(ray,innerFront)>-.01)return viewDir;
 ray=refract(ray,outerFront,1./V09_OUTER_IOR);if(dot(ray,ray)<.01)return viewDir;
 ray=refract(ray,-outerBack,V09_OUTER_IOR);if(dot(ray,ray)<.01)return viewDir;
 ray=refract(ray,innerFront,1./V09_INNER_IOR);if(dot(ray,ray)<.01)return viewDir;
 // V08 omitted this real PMMA -> cavity-air exit and incorrectly left the
 // reflector immersed in an unbounded dielectric. V09 restores that boundary.
 ray=refract(ray,-innerBack,V09_INNER_IOR);if(dot(ray,ray)<.01)return viewDir;
 return normalize(transpose(lampViewToLocal)*(-ray));
}
vec4 v09ExitPupilToEnvironment(vec3 localDirection){
 vec3 ray=normalize(localDirection),initialRay=ray;
 if(!v09HasClosedPupil())return vec4(ray,1.);
 vec3 outerFront=normalize(v08LensOptical1.xyz),outerBack=normalize(v08LensOptical2.xyz);
 vec3 innerFront=normalize(v08LensOptical0.xyz),innerBack=normalize(v09LensInnerBack.xyz);
 if(dot(ray,innerBack)>=-.01)return vec4(ray,1.);
 float energy=v09InterfaceTransmission(-dot(ray,innerBack),1.,V09_INNER_IOR);
 ray=refract(ray,innerBack,1./V09_INNER_IOR);if(dot(ray,ray)<.01)return vec4(initialRay,0.);
 energy*=v09InterfaceTransmission(dot(ray,innerFront),V09_INNER_IOR,1.);
 ray=refract(ray,-innerFront,V09_INNER_IOR);if(dot(ray,ray)<.01)return vec4(initialRay,0.);
 if(dot(ray,outerBack)>=-.01)return vec4(normalize(ray),energy);
 energy*=v09InterfaceTransmission(-dot(ray,outerBack),1.,V09_OUTER_IOR);
 ray=refract(ray,outerBack,1./V09_OUTER_IOR);if(dot(ray,ray)<.01)return vec4(initialRay,0.);
 energy*=v09InterfaceTransmission(dot(ray,outerFront),V09_OUTER_IOR,1.);
 ray=refract(ray,-outerFront,V09_OUTER_IOR);if(dot(ray,ray)<.01)return vec4(initialRay,0.);
 return vec4(normalize(ray),energy);
}
`;
function installOpticalPupil(material,mesh){
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v08OpticalEnabled=options.opticalSnell;
  shader.vertexShader='attribute vec4 v08Optical0,v08Optical1,v08Optical2,v09InnerBack;varying vec4 v08LensOptical0,v08LensOptical1,v08LensOptical2,v09LensInnerBack;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv08LensOptical0=v08Optical0;v08LensOptical1=v08Optical1;v08LensOptical2=v08Optical2;v09LensInnerBack=v09InnerBack;');
  const anchor='vec3 lampEnvironment(vec3 localDirection,float roughness){';
  if(!shader.fragmentShader.includes(anchor))throw Error('V08 optical pupil requires verified local-reflection implementation');
  shader.fragmentShader=shader.fragmentShader.replace(anchor,opticalPupilGLSL+'\n'+anchor+'\n vec4 v08External=v09ExitPupilToEnvironment(localDirection);localDirection=v08External.xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('envMapRotation*normalize(lampLocalToWorld*localDirection),roughness).rgb*envMapIntensity;','envMapRotation*normalize(lampLocalToWorld*localDirection),roughness).rgb*envMapIntensity*v08External.w;');
  shader.fragmentShader=shader.fragmentShader.replace('reflectVec=inverseTransformDirection(reflectVec,viewMatrix);','vec4 v08External=v09ExitPupilToEnvironment(normalize(lampViewToLocal*reflectVec));reflectVec=normalize(lampLocalToWorld*v08External.xyz);');
  shader.fragmentShader=shader.fragmentShader.replace('envMapRotation*reflectVec,roughness).rgb*envMapIntensity;','envMapRotation*reflectVec,roughness).rgb*envMapIntensity*v08External.w;');
  shader.fragmentShader=shader.fragmentShader.replace('vec3 lampLocalRadiance(vec3 viewDir,vec3 normal,float roughness){','vec3 lampLocalRadiance(vec3 viewDir,vec3 normal,float roughness){\n viewDir=v09IncidentAtReflectorInAir(viewDir);');
 };
 material.customProgramCacheKey=()=>key+'|v09-source-four-interface-air-pupil-1';material.userData.v08OpticalPupil=mesh.userData.v08OpticalLink;
}
function installBackingProjection(material,mesh){
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v08BackingEnabled=options.backingProjection;shader.uniforms.v08BackingScale={value:mesh.userData.v08OpticalLink.sourceScale};
  shader.vertexShader='attribute vec2 v08BackingDepth;varying vec2 v08ProjectedBacking;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv08ProjectedBacking=v08BackingDepth;');
  shader.fragmentShader='uniform float v08BackingScale,v08BackingEnabled;varying vec2 v08ProjectedBacking;\n'+shader.fragmentShader;
  const transmission=THREE.ShaderChunk.transmission_fragment.replace('material.thickness = thickness;','material.thickness = mix(thickness,v08ProjectedBacking.x/v08BackingScale,v08BackingEnabled*step(.999,v08ProjectedBacking.y));');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',transmission);
  const pars=THREE.ShaderChunk.transmission_pars_fragment.replace('return normalize( refractionVector ) * thickness * modelScale;','return normalize( refractionVector ) * thickness * modelScale / mix(1.,max(.05,abs(dot(normalize(refractionVector),normalize(n)))),v08BackingEnabled);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_pars_fragment>',pars);
 };
 material.customProgramCacheKey=()=>key+'|v08-source-backing-projection-1';material.userData.v08BackingProjection=mesh.userData.v08OpticalLink;
}

export function rebuildHeadlightV09(source,mesh){
 const material=rebuildHeadlightV07(source,mesh);if(!material)return null;
 if(source.name==='WEB_ChromeLights'){material.color.setRGB(.91,.91,.90,THREE.LinearSRGBColorSpace);material.userData.v08ConductorF0=[.91,.91,.90];}
 if(source.name==='WEB_LightEmissive'){material.color.setRGB(.34,.34,.33,THREE.LinearSRGBColorSpace);material.emissive.set('#f3f5ff');}
 if(source.name==='WEB_GlassLights')installCoverInterfaces(material,mesh);
 else installLocalDirectShadow(material);
 if(source.name==='WEB_ChromeLights')installOpticalPupil(material,mesh);
 if(source.name==='WEB_GlassClear')installBackingProjection(material,mesh);
 installHeadlightPhotographyV08(material,options.finitePhotography);
 finishHeadlightMediumV09(material,mesh,source);
 installHeadlightGuideV09(material);
 material.userData.v09Material=true;lampMaterials.push(material);return material;
}

export function configureHeadlightOpticsV09({renderer,vehicle,sun,scene=vehicle.parent}){
 if(runtime)throw Error('Configure Visual08 lamp shadow rig once');
 const shadowScene=new THREE.Scene(),proxies=[],depthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});
 vehicle.traverse(source=>{
  if(!source.isMesh)return;
  const materials=Array.isArray(source.material)?source.material:[source.material];
  if(!source.castShadow||materials.some(m=>m.transmission>.1))return;
  const proxy=new THREE.Mesh(source.geometry,depthMaterial);proxy.matrixAutoUpdate=false;proxy.frustumCulled=true;shadowScene.add(proxy);proxies.push({source,proxy});
 });
 const spots=[];scene.traverse(o=>{if(o.isSpotLight)spots.push(o);});
 const spotPositions=spots.map(s=>s.getWorldPosition(new THREE.Vector3()));if(spotPositions.some(p=>p.distanceTo(spotPositions[0])>1e-5))throw Error('V08 shared spot visibility requires the verified co-located light sources');
 const targets=[0,1,2,3].map(i=>{const t=new THREE.WebGLRenderTarget(1024,1024,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:true,stencilBuffer:false});t.texture.name=`Visual08_Lamp_${i}_DirectVisibility`;t.texture.colorSpace=THREE.NoColorSpace;t.texture.generateMipmaps=false;return t;});
 const cameras=[new THREE.OrthographicCamera(-1,1,1,-1,.1,12),new THREE.OrthographicCamera(-1,1,1,-1,.1,12),new THREE.PerspectiveCamera(10,1,.1,40),new THREE.PerspectiveCamera(10,1,.1,40)];
 for(let i=0;i<4;i++)shadowUniforms[`v08LampShadow${i}`].value=targets[i].texture;
 runtime={renderer,vehicle,sun,spots,scene:shadowScene,proxies,targets,cameras,lastKey:'',updates:0,projections:[]};
 return {proxyCount:proxies.length,resolutionPerLampPerSource:1024,spotSourcesSharingVisibility:spots.map(s=>s.name),allSourceGeometryRetained:true};
}
function updateDirectVisibility(){
 if(!runtime)return;const r=runtime,{renderer,vehicle,sun}=r;
 vehicle.updateMatrixWorld(true);sun.updateWorldMatrix(true,false);sun.target.updateWorldMatrix(true,false);
 const cover=covers.find(visible);if(!cover)return;
 for(const s of r.spots)s.updateWorldMatrix(true,false);
 const key=[cover.uuid,...cover.matrixWorld.elements,...vehicle.matrixWorld.elements,...sun.matrixWorld.elements,...sun.target.matrixWorld.elements,...r.spots.flatMap(s=>s.matrixWorld.elements)].join(',');if(key===r.lastKey)return;r.lastKey=key;
 for(const {source,proxy} of r.proxies){proxy.visible=visible(source);proxy.matrix.copy(source.matrixWorld);proxy.matrixWorld.copy(source.matrixWorld);}
 const saved={target:renderer.getRenderTarget(),face:renderer.getActiveCubeFace(),mip:renderer.getActiveMipmapLevel(),color:renderer.getClearColor(new THREE.Color()).clone(),alpha:renderer.getClearAlpha(),shadow:renderer.shadowMap.enabled,autoClear:renderer.autoClear};
 const lightDirection=sun.getWorldPosition(new THREE.Vector3()).sub(sun.target.getWorldPosition(new THREE.Vector3())).normalize(),p=cover.geometry.attributes.position;
 const points=[[],[]];for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i);points[v.x<0?0:1].push(v.applyMatrix4(cover.matrixWorld));}
 const bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);r.projections=[];
 try{
  renderer.shadowMap.enabled=false;renderer.autoClear=true;renderer.setClearColor(0xffffff,1);
  for(let source=0;source<(r.spots.length?2:1);source++)for(let side=0;side<2;side++){
   const index=source*2+side,camera=r.cameras[index],box=new THREE.Box3().setFromPoints(points[side]),center=box.getCenter(new THREE.Vector3());
   if(source===0)camera.position.copy(center).addScaledVector(lightDirection,6);else{r.spots[0].getWorldPosition(camera.position);shadowUniforms.v08LampSpotPosition.value.copy(camera.position);}
   camera.lookAt(center);camera.updateMatrixWorld(true);
   const viewPoints=points[side].map(p=>p.clone().applyMatrix4(camera.matrixWorldInverse)),localBox=new THREE.Box3().setFromPoints(viewPoints);
   if(source===0){camera.left=localBox.min.x-.015;camera.right=localBox.max.x+.015;camera.bottom=localBox.min.y-.015;camera.top=localBox.max.y+.015;camera.updateProjectionMatrix();}
   else{const ratios=viewPoints.map(p=>new THREE.Vector3(p.x/-p.z,p.y/-p.z,0)),rb=new THREE.Box3().setFromPoints(ratios),pad=.015/camera.position.distanceTo(center);camera.projectionMatrix.makePerspective((rb.min.x-pad)*camera.near,(rb.max.x+pad)*camera.near,(rb.max.y+pad)*camera.near,(rb.min.y-pad)*camera.near,camera.near,camera.far);camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();}
   shadowUniforms[`v08LampMatrix${index}`].value.copy(bias).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
   renderer.setRenderTarget(r.targets[index]);renderer.render(r.scene,camera);
   r.projections.push({source:source?'co-located spots':'directional',side,metresPerTexelAtLamp:[(localBox.max.x-localBox.min.x+.03)/1024,(localBox.max.y-localBox.min.y+.03)/1024],depthBiasMetres:.00015});
  }
  r.updates++;shadowUniforms.v08LampShadowReady.value=1;shadowUniforms.v08LampSpotReady.value=r.spots.length?1:0;
  for(const cover of covers){const audit=prepared.get((()=>{let p=cover;while(p.parent&&p.parent!==vehicle)p=p.parent;return p;})());if(audit){audit.localDirectLightVisibility.updates=r.updates;audit.localDirectLightVisibility.projections=r.projections;}}
 }finally{renderer.setRenderTarget(saved.target,saved.face,saved.mip);renderer.setClearColor(saved.color,saved.alpha);renderer.shadowMap.enabled=saved.shadow;renderer.autoClear=saved.autoClear;}
}
export function updateHeadlightOpticsV09(camera){updateDirectVisibility();updateHeadlightOpticsV07(camera);}
export function setHeadlightOpticsDiagnostics(optionsIn={}){
 if(optionsIn.localShadows!==undefined)options.localShadows.value=optionsIn.localShadows?1:0;
 if(optionsIn.coverThickness!==undefined)options.coverThickness.value=optionsIn.coverThickness?1:0;
 if(optionsIn.opticalSnell!==undefined)options.opticalSnell.value=optionsIn.opticalSnell?1:0;
 if(optionsIn.backingProjection!==undefined)options.backingProjection.value=optionsIn.backingProjection?1:0;
 if(optionsIn.finitePhotography!==undefined)options.finitePhotography.value=optionsIn.finitePhotography?1:0;
 return {...setV07Diagnostics(optionsIn),localShadows:options.localShadows.value,coverThickness:options.coverThickness.value,opticalSnell:options.opticalSnell.value,backingProjection:options.backingProjection.value,finitePhotography:options.finitePhotography.value,photography:headlightPhotographyV08,localShadowUpdates:runtime?.updates||0,localShadowProjections:runtime?.projections||[]};
}
