import {loadPreparedSeams} from './seam-material-v05.js';
import {loadPreparedLighting} from './prepared-lighting.js?v=vehicle-startup-1';
import {prepareTailOpticsV09} from './tail-optics-v09.js?v=vehicle-startup-1';
import {prepareSideWindowsV09 as prepareSideWindowsV08,finishSideWindowsV09 as finishSideWindowsV08} from './side-window-v09.js';
import {groundVehicleV08,createGroundContactV08} from './contact-v08.js';
import {createMultilayerPaintV09 as createMultilayerPaint} from './multilayer-paint-v09.js';
import {loadWheelReflectionAtlas,prepareWheelMaterialsV07,exportWheelVisibilityV07} from './wheel-materials-v07.js?v=vehicle-startup-1';
import {prepareWheelMaterialsV09} from './wheel-materials-v09.js?v=vehicle-startup-1';
import {installMetricBump} from './metric-bump.js';
import {prepareSeamMaterial} from './seam-material-v09.js';
import {loadVehicleLightDetail,loadWheelDetailTexture} from './material-textures.js?v=vehicle-startup-1';
import {createVehicleAssetCache} from './vehicle-asset-cache.js?v=vehicle-startup-1';
import {materialContextKey,rebuildPartMaterial} from './part-materials.js?v=vehicle-startup-1';
import {installWindshieldEdgeFinish} from './windshield-finish-v06.js';
import {repairWindshieldNormals} from './windshield-normals.js';
import {makeSurfaceAntialias} from './surface-antialias.js';
import {tuneWheelMaterial} from './wheel-materials.js';
import {installDusk} from './dusk-environment.js';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {createSkyTexture} from './vehicle-startup.js';

import {prepareHeadlightOpticsV10 as prepareHeadlightOpticsV09,updateHeadlightOpticsV10 as updateHeadlightOpticsV09,configureHeadlightOpticsV10 as configureHeadlightOpticsV09} from './headlight-optics-v10.js?v=vehicle-startup-1';
import {installMaterialProbeV10 as installMaterialProbe} from './material-radiance-v10.js?v=overhead-silver-1';

// Original authored rendering pipeline. The compact stage is already live while these assets load.
export async function prepareDetailedVehicle({renderer, signal}) {
  const groups={},emissive=[],paints=[],glasses=[];
  const pipelineAudit={textures:[],glassScale:[]};
  let assetInfo={};
  // Schedule both original model and photographic light sources at background priority.
  const hdrUrl=new URL('./sky.hdr',import.meta.url);
  const hdrData=fetch(hdrUrl,{signal,priority:'low'}).then(response=>{
    if(!response.ok)throw Error('无法读取完整天空材质');
    return response.arrayBuffer();
  });
  const [gltf,lighting,data]=await Promise.all([model(),loadPreparedLighting(signal),hdrData]);
  const hdr=createSkyTexture(data);
  signal.throwIfAborted();

  return {groups,paints,emissive,visual:mount,dispose:()=>{lighting.dispose();hdr.dispose();}};

  async function mount({scene,ground,sun,vehicleRoot,overheadFinish}) {
    renderer.reuseTransmissionColor=true;
    renderer.transmissionOpaquePrepass=true;
    renderer.transmissionExteriorOnly=true;
    renderer.finalLinearTransmissionComposite=true;
    renderer.partialTransmissionMipmaps=true;
    sun.shadow.mapSize.set(4096,4096);
    // The startup map used smaller buffers. Force allocation at the authored size.
    sun.shadow.map?.dispose();
    sun.shadow.map=null;
    const installed=await installDusk({renderer,scene,ground,sun,hdr,rotation:0,preparedEnvironment:lighting.environment});
    installed.releaseCapture();
    ground.material.userData.transmissionBoundsUndeformed=true;
    vehicleRoot.add(gltf.scene);
    const seen=new Set();
    vehicleRoot.traverse(object=>{
      if(!object.isMesh)return;
      for(const material of [].concat(object.material)) {
        if(!seen.has(material)&&(material.userData.visual07Material||material.userData.v07PartMaterial)){
          seen.add(material);
          const probe=material.userData.v07PartMaterial&&material.metalness===1?lighting.wheelProbe:lighting.probe;
          installMaterialProbe(material,probe,overheadFinish);
        }else if(material.userData.v07Material){
          material.envMap=material.userData.web_role==='headlight_outer_cover'?scene.environment:lighting.texture;
          material.needsUpdate=true;
        }
      }
    });
    configureHeadlightOpticsV09({renderer,vehicle:vehicleRoot,sun,scene});
    const contact=createGroundContactV08({renderer,ground,vehicle:vehicleRoot,groups,getQuality:()=> 'MEDIUM'});
    contact.update();
    const antialias=makeSurfaceAntialias(renderer);
    return {contact,render:antialias.render,updateHeadlights:updateHeadlightOpticsV09,root:gltf.scene};
  }

function tuneMaterial(m,mesh){for(const slot of ['map','emissiveMap','normalMap','roughnessMap','metalnessMap','aoMap']){if(m[slot])pipelineAudit.textures.push({material:m.name,slot,colorSpace:m[slot].colorSpace,expected:['map','emissiveMap'].includes(slot)?'srgb':''})}
const role=m.userData.web_role||m.name.replace('WEB_','');const rebuilt=rebuildPartMaterial(m,mesh);let n=rebuilt||m;
if(rebuilt){}
else if(role==='paint'||m.name==='WEB_CarPaint'){n=createMultilayerPaint(m,mesh);paints.push(n)}
else if(role==='window'||/GlassWindsTexture|GlassClear/.test(m.name)){n=new THREE.MeshPhysicalMaterial({name:m.name,color:new THREE.Color('#ffffff'),metalness:0,roughness:.11,specularIntensity:.6,envMapIntensity:.7,transmission:1.0,ior:1.46,thickness:.006,attenuationColor:new THREE.Color('#263343'),attenuationDistance:.004,side:THREE.FrontSide});n.depthWrite=true;n.userData={...m.userData};glasses.push(n)}
else if(role==='lamp_glass'){n.transparent=false;n.depthWrite=true;n.side=THREE.FrontSide;n.transmission=.85;n.roughness=.06}
if(role==='emissive'||/Emissive/.test(m.name)){n.emissiveIntensity=0;emissive.push(n)}
if(!rebuilt){installWindshieldEdgeFinish(n,mesh);tuneWheelMaterial(n);if(n.userData.precisionSurface)n.userData.transmissionBoundsUndeformed=true}else installMetricBump(n);
finishSideWindowsV08(n,mesh);
if(/^WEB_int/i.test(n.name)){n.envMapIntensity=.3;if(n.color)n.color.multiplyScalar(.55)}
if(!['window','lamp_glass'].includes(role))n.side=THREE.FrontSide;
if(n.map)n.map.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return n}
async function model(){
  const t=performance.now();
  const readAsset=createVehicleAssetCache(signal);
  const modelDownload=loadVehicle();
  [
    'headlight-thickness-v08.json',
    'headlight-optical-links-v08.json',
    'headlight-existing-optics-v09.json',
    'headlight-original-interfaces-v09.json',
    'headlight-closed-pupil-v09.json',
    'tail-interfaces-v09.json',
    'wheel-visibility-data-v07.json',
    'wheel-source-regions-v09.json'
  ].forEach(name=>readAsset(name).catch(()=>{}));
  ['lamp-depth-LOW.bin','lamp-depth-MEDIUM.bin'].forEach(name=>readAsset(name,'arrayBuffer').catch(()=>{}));
  const [gltf,seams]=await Promise.all([
    modelDownload,
    loadPreparedSeams(signal).catch(()=>null),
    loadWheelDetailTexture(),
    loadWheelReflectionAtlas()
  ]);
  signal.throwIfAborted();
  await loadVehicleLightDetail(gltf.scene);
  const setWheelMaterials=async()=>{
    pipelineAudit.wheelMaterialsV07=await prepareWheelMaterialsV07(gltf.scene,readAsset);
    pipelineAudit.wheelMaterialsV09=await prepareWheelMaterialsV09(gltf.scene,readAsset);
  };
  const [headlights,taillights]=await Promise.all([
    prepareHeadlightOpticsV09(gltf.scene,readAsset),
    prepareTailOpticsV09(gltf.scene,readAsset),
    setWheelMaterials()
  ]);
  signal.throwIfAborted();
  pipelineAudit.headlightOpticsV09=headlights;
  pipelineAudit.tailOpticsV09=taillights;
  pipelineAudit.sideWindowsV08=prepareSideWindowsV08(gltf.scene);const materialCache=new Map();gltf.scene.traverse(o=>{if(o.name==='LOD_MEDIUM')groups.MEDIUM=o;if(o.name==='LOD_LOW')groups.LOW=o;if(o.isMesh){repairWindshieldNormals(o);const mats=Array.isArray(o.material)?o.material:[o.material];const tuned=mats.map(m=>{const key=materialContextKey(m,o);if(!materialCache.has(key))materialCache.set(key,tuneMaterial(m,o));const base=materialCache.get(key),isolated=prepareSeamMaterial(o,base,seams);if(isolated!==base)paints.push(isolated);return isolated});o.material=Array.isArray(o.material)?tuned:tuned[0];o.castShadow=!tuned.some(m=>m.transmission>.1);o.receiveShadow=true;o.frustumCulled=true;if(tuned.some(m=>m.transmission>.1)){o.updateWorldMatrix(true,false);const scale=o.getWorldScale(new THREE.Vector3());for(const mat of tuned){if(mat.userData.web_role==='window'){const metres=mat.userData.worldThicknessMetres??.006;mat.thickness=metres/Math.abs(scale.x);mat.userData.worldThicknessMetres=metres}}pipelineAudit.glassScale.push({name:o.name,scale:scale.toArray(),windowLocalThickness:tuned.filter(m=>m.userData.web_role==='window').map(m=>m.thickness)})}}});pipelineAudit.groundingV08=groundVehicleV08(groups,-.004);groups.LOW.visible=false;groups.MEDIUM.visible=true;const box=new THREE.Box3().setFromObject(groups.MEDIUM);assetInfo={loadMilliseconds:Math.round(performance.now()-t),bounds:{min:box.min.toArray(),max:box.max.toArray()},geometries:renderer.info.memory.geometries,materials:materialCache.size,animations:gltf.animations.length,qualityLevels:Object.keys(groups)};return gltf}

  async function loadVehicle(){
    const response=await fetch(new URL('./model.json',import.meta.url),{signal,priority:'low'});
    if(!response.ok)throw new Error('车辆资源清单加载失败');
    const {parts,bytes}=await response.json();
    const buffer=new Uint8Array(bytes);
    // Fetch in parallel while preserving the original byte order.
    const chunks=await Promise.all(parts.map(async part=>{
      const res=await fetch(new URL(part,import.meta.url),{signal,priority:'low'});
      if(!res.ok)throw new Error('车辆模型加载失败');
      return new Uint8Array(await res.arrayBuffer());
    }));
    let offset=0;
    for(const chunk of chunks){buffer.set(chunk,offset);offset+=chunk.length;}
    if(offset!==bytes)throw new Error('车辆资源不完整');
    return new GLTFLoader().parseAsync(buffer.buffer,new URL('.',import.meta.url).href);
  }
}
