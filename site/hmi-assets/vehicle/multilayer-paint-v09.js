import * as THREE from 'three';
import {createMultilayerPaint} from './multilayer-paint-v07.js';
import {installMaterialProbeV10} from './material-radiance-v10.js';

// Preserve the already-independent substrate/coat microstructure. V09 corrects
// the disproportional blue channel introduced by the prior material override,
// using verified original GLB pigment ratios at unchanged photopic reflectance.
export function createMultilayerPaintV09(source,mesh,{probe}={}){
 const material=createMultilayerPaint(source,mesh);
 const expected=[.13286831974983215,.08437620848417282,.17464740574359894],original=source.color.toArray();
 if(source.name!=='WEB_CarPaint'||original.some((v,i)=>Math.abs(v-expected[i])>2e-5))throw Error('Visual09 pigment calibration requires the verified original GLB CarPaint');
 const weights=new THREE.Vector3(.2126,.7152,.0722),old=material.color.toArray();
 const luminance=c=>c.reduce((a,v,i)=>a+v*weights.getComponent(i),0),gain=luminance(old)/luminance(original);
 material.color.copy(source.color).multiplyScalar(gain);
 material.userData.visual09Paint={version:'v09-source-pigment-and-finite-world-reflections',originalLinearPigment:original,priorLinearPigment:old,calibratedLinearPigment:material.color.toArray(),samePhotopicReflectance:true,pigmentLuminance:luminance(old),sourceRatioGain:gain,layerStructure:'Retained independent metallic-flake substrate plus dielectric clearcoat; each layer samples the same new physical radiance field with its own normal/roughness',globalExposureChanged:false,geometryChanged:false};
 const key=material.customProgramCacheKey.call(material);material.customProgramCacheKey=()=>key+'|v09-source-pigment-ratio-1';
 if(probe)installMaterialProbeV10(material,probe);
 return material;
}
