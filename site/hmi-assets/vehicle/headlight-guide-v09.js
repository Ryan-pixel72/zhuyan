import * as THREE from 'three';

// One PMMA-like exit boundary above the existing scattering LED guide. There
// is no extra clearcoat film, UV emission pattern, new geometry or added pass.
// The original light switch and 1.8 on-intensity remain under main.js control.
const PMMA_IOR=1.49;
const emitterColour={value:new THREE.Color('#f3f5ff')};
const fresnelGLSL=`
// Exact unpolarized Fresnel for air / dielectric at the viewing direction.
// By reciprocity this is the exit loss for the matching internal Snell ray.
float v09GuideExitTransmission(float cosAir){
 cosAir=clamp(cosAir,0.,1.);
 const float eta=${PMMA_IOR.toFixed(6)};
 float cosMedium=sqrt(max(0.,1.-(1.-cosAir*cosAir)/(eta*eta)));
 float rs=(cosAir-eta*cosMedium)/max(1e-6,cosAir+eta*cosMedium);
 float rp=(eta*cosAir-cosMedium)/max(1e-6,eta*cosAir+cosMedium);
 return clamp(1.-.5*(rs*rs+rp*rp),0.,1.);
}
`;
const legacyGuideHit='return lampEnvironment(hn,1.)*.48+vec3(.77,.84,1.)*lampLedEmission;';
export function installHeadlightGuideV09(material){
 const guide=material.userData.web_role==='headlight_led';
 const local=material.userData.v07OpticalTransport?.localBVH===true;
 if(!guide&&!local)return material;
 if(material.userData.guideExitV09)throw Error('V09 guide interface installed twice');
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 if(guide){
  emitterColour.value.copy(material.emissive);
  material.ior=PMMA_IOR;material.specularIntensity=1;
  material.clearcoat=0;
  // Base colour, roughness, actual normals, emissive colour, current intensity
  // and onEmission are intentionally retained. Removing the separate coat
  // avoids attenuating the emitted radiance twice at the same physical face.
 }
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.fragmentShader=fresnelGLSL+shader.fragmentShader;
  if(guide){
   const anchor='#include <lights_fragment_end>';
   if(!shader.fragmentShader.includes(anchor))throw Error('V09 guide emission hook mismatch');
   shader.fragmentShader=shader.fragmentShader.replace(anchor,anchor+`\n// Emission exits the same surface used by the physical reflection lobe.
    totalEmissiveRadiance*=v09GuideExitTransmission(max(0.,dot(normal,normalize(vViewPosition))));
   `);
  }else{
   if(!shader.fragmentShader.includes(legacyGuideHit))throw Error('V09 reflected guide radiance hook mismatch');
   shader.uniforms.guideEmissionColourV09=emitterColour;
   shader.fragmentShader='uniform vec3 guideEmissionColourV09;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace(legacyGuideHit,'return lampEnvironment(hn,1.)*.48+guideEmissionColourV09*lampLedEmission*v09GuideExitTransmission(max(0.,dot(-dir,hn)));');
  }
 };
 material.customProgramCacheKey=()=>key+'|v09-single-pmma-guide-exit-1';
 material.userData.guideExitV09={part:guide?'actual original LED guide':'local reflection of that same guide',ior:PMMA_IOR,
  method:'Unpolarized dielectric exit Fresnel applied to existing emitted radiance; native GGX reflection uses one matching PMMA-like surface',
  clearcoatRemoved:guide,emissionColourAndIntensityRetained:true,sourceNormalsRetained:true,extraDrawCalls:0,extraReflectionRays:0,
  limitation:'Locally planar interface above a diffuse scattering emitter; does not model volume scattering or individual LED injection optics'};
 material.needsUpdate=true;return material;
}
