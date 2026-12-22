import * as THREE from 'three';

// Optional local finish hook, called only for Body/WEB_GlassWindsTexture after
// the existing Visual05 normal repair. The caller must isolate the Body material
// cache key so side windows never inherit this part-specific shader.
export function installWindshieldEdgeFinish(material,mesh){
 if(mesh.parent?.name?.replace(/^(?:LOW|MEDIUM)__/,'')!=='Body'||material.name!=='WEB_GlassWindsTexture')return material;
 mesh.updateWorldMatrix(true,false);
 const scale=mesh.getWorldScale(new THREE.Vector3());
 scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey.call(material);
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.uniforms.windshieldScale={value:scale};
  shader.vertexShader='uniform vec3 windshieldScale;varying vec3 vWindshieldP;varying float vWindshieldUp;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWindshieldP=position*windshieldScale;vWindshieldUp=normal.y;');
  shader.fragmentShader='varying vec3 vWindshieldP;varying float vWindshieldUp;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float windshieldRegion=smoothstep(.145,.17,vWindshieldP.z)*(1.-smoothstep(1.29,1.31,vWindshieldP.z));
    windshieldRegion*=smoothstep(.83,.87,vWindshieldP.y)*(1.-smoothstep(1.35,1.37,vWindshieldP.y))*smoothstep(.25,.65,vWindshieldUp);
    float windshieldWidth=mix(.61,.75,smoothstep(.15,1.30,vWindshieldP.z));
    float windshieldSide=smoothstep(windshieldWidth-.095,windshieldWidth-.012,abs(vWindshieldP.x));
    float windshieldTop=1.-smoothstep(.16,.25,vWindshieldP.z);
    float windshieldEdge=windshieldRegion*max(windshieldSide,windshieldTop);
    roughnessFactor=mix(roughnessFactor,.16,windshieldEdge);
  `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
    material.specularColor*=1.-.18*windshieldEdge;
  `);
  const transmissionChunk=THREE.ShaderChunk.transmission_fragment.replace('material.attenuationDistance = attenuationDistance;', 'material.attenuationDistance = attenuationDistance * mix(1., .84, windshieldRegion);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',transmissionChunk);
 };
 material.customProgramCacheKey=()=>`${key}|v06-windshield-local-finish-3`;
 material.userData.transmissionBoundsUndeformed=true;
 material.userData.v06WindshieldFinish={roughness:[.11,.16],frontAbsorptionDistanceRatio:.84,scope:'front exterior top and side boundary only',normalRepairUnchanged:true};
 return material;
}
