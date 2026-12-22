import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {MeshoptDecoder} from './meshopt-decoder.js';
import {compactVehicleMaterial} from './fast-vehicle-material.js';

async function readCompressed(name, signal, priority='high') {
  const response=await fetch(new URL(name,import.meta.url),{signal,priority});
  if(!response.ok)throw Error('无法读取车辆资源 '+name);
  const payload=await response.arrayBuffer();
  const bytes=new Uint8Array(payload,0,2);
  // Static hosts may already expand the .gz response via Content-Encoding.
  if(bytes[0]!==0x1f||bytes[1]!==0x8b)return payload;
  return new Response(new Blob([payload]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export function createSkyTexture(buffer) {
  const {data,width,height,type}=new HDRLoader().parse(buffer);
  const texture=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,type);
  texture.colorSpace=THREE.LinearSRGBColorSpace;
  texture.minFilter=texture.magFilter=THREE.LinearFilter;
  texture.flipY=true;
  texture.needsUpdate=true;
  return texture;
}

async function readModel(name,signal,priority) {
  const buffer=await readCompressed(name,signal,priority);
  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer,new URL('.',import.meta.url).href);
}

export async function loadVehicleStartup(signal) {
  const model=readModel('vehicle-startup.glb.gz',signal,'high');
  const sky=readCompressed('sky-startup.hdr.gz',signal).then(createSkyTexture);
  const probe=readCompressed('ibl-startup.rgbe.gz',signal).then(buffer=>{
    if(buffer.byteLength!==336*128*4)throw Error('车辆光照数据不完整');
    const bytes=new Uint8Array(buffer),half=new Uint16Array(bytes.length);
    const powers=Float32Array.from({length:256},(_,index)=>2**(index-136));
    for(let index=0;index<bytes.length;index+=4){
      const scale=powers[bytes[index+3]];
      for(let channel=0;channel<3;channel++)half[index+channel]=THREE.DataUtils.toHalfFloat(bytes[index+channel]*scale);
      half[index+3]=0x3c00;
    }
    const texture=new THREE.DataTexture(half,336,128,THREE.RGBAFormat,THREE.HalfFloatType);
    texture.mapping=THREE.CubeUVReflectionMapping;
    texture.colorSpace=THREE.LinearSRGBColorSpace;
    texture.minFilter=texture.magFilter=THREE.LinearFilter;
    texture.needsUpdate=true;
    return texture;
  });
  const [gltf,hdr,environment]=await Promise.all([model,sky,probe]);
  return {...prepareModel(gltf,environment),hdr,environment};
}

export async function loadVehicleRefinement(environment,signal) {
  const model=await readModel('vehicle-refinement.glb.gz',signal,'low');
  return prepareModel(model,environment);
}

function prepareModel(gltf,environment) {
  const body=gltf.scene.getObjectByName('LOD_LOW');
  if(!body)throw Error('缺少车辆初始模型');
  const paints=new Set(),emissive=new Set(),materials=new Map();
  body.traverse(mesh=>{
    if(!mesh.isMesh)return;
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    const prepared=[].concat(mesh.material).map(material=>{
      if(materials.has(material))return materials.get(material);
      const role=material.userData.web_role;
      material.side=THREE.FrontSide;
      if(role==='window'){
        material.transmission=0;
        material.color.set('#111426');
        material.metalness=.46;
      }
      if(role==='lamp_glass'){
        material.transmission=0;
        material.transparent=true;
        material.opacity=.20;
        material.depthWrite=false;
        if(material.name==='WEB_GlassRedLights')material.color.set('#ae252f');
      }
      const emits=role==='emissive'||/Emissive/.test(material.name);
      if(emits){
        material.emissive.copy(material.color);
        if(material.emissive.getHex()===0)material.emissive.set('#edf3ff');
        material.emissiveIntensity=0;
      }
      const fast=compactVehicleMaterial(material,environment);
      materials.set(material,fast);
      if(role==='paint')paints.add(fast);
      if(emits)emissive.add(fast);
      return fast;
    });
    mesh.material=Array.isArray(mesh.material)?prepared:prepared[0];
  });
  return {root:gltf.scene,groups:{LOW:body},paints,emissive};
}
