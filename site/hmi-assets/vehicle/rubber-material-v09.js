import * as THREE from 'three';
import {rebuildRubberV08} from './rubber-material-v08.js?v=vehicle-startup-1';

// Isolated Fresnel-endpoint repair. Retain V08's actual height maps, source UV,
// dark albedo, manufacturing-zone roughness, rough diffuse and contact geometry.
// In Three r180 specularIntensity also multiplies F90. Reducing it to .56 had
// suppressed the rubber shoulder's grazing reflection, rather than only F0.
// Moving that same factor into linear specularColor keeps normal-incidence
// reflectance unchanged while restoring the dielectric limit at grazing.
export function rebuildRubberV09(source,mesh){
 const m=rebuildRubberV08(source,mesh);if(!m)return null;
 const previousIntensity=m.specularIntensity,previousColor=m.specularColor.clone();
 if(!THREE.ShaderChunk.lights_physical_fragment.includes('material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );'))throw Error('Visual09 rubber requires audited Three physical Fresnel endpoint');
 m.specularColor.copy(previousColor).multiplyScalar(previousIntensity);
 m.specularIntensity=1;
 const key=m.customProgramCacheKey.call(m);
 m.customProgramCacheKey=()=>`${key}|visual09-unit-dielectric-grazing`;
 const dielectricF0=((m.ior-1)/(m.ior+1))**2;
 m.userData.visual09Rubber=true;
 m.userData.rubberV09={change:'Separate the normal-incidence reflectance tint from the grazing Fresnel endpoint',F0Before:previousColor.toArray().map(v=>v*previousIntensity*dielectricF0),F0After:m.specularColor.toArray().map(v=>v*dielectricF0),F90Before:previousIntensity,F90After:1,originalSourceMapsAndUVRetained:true,roughnessAndBaseColorUnchanged:true,geometryAndContactUnchanged:true,addedClearcoat:false,visualAcceptance:'Pending fixed-camera browser comparison'};
 return m;
}
