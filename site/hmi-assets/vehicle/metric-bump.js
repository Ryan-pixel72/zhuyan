import * as THREE from 'three';

// r180's normalized screen derivatives make the built-in bumpScale depend on
// pixel footprint. Preserve their lengths so these measured heights are metres.
// Texture sampling, mip filtering and UVs remain the native Three.js path.
export function installMetricBump(material){
 if(!material.bumpMap)return;
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey.call(material);
 const chunk=THREE.ShaderChunk.bumpmap_pars_fragment
  .replace('normalize( dFdx( surf_pos.xyz ) )','dFdx( surf_pos.xyz )')
  .replace('normalize( dFdy( surf_pos.xyz ) )','dFdy( surf_pos.xyz )');
 material.onBeforeCompile=function(shader,renderer){previous.call(this,shader,renderer);shader.fragmentShader=shader.fragmentShader.replace('#include <bumpmap_pars_fragment>',chunk)};
 material.customProgramCacheKey=()=>`${key}|metric-bump-v1`;
 material.userData.bumpHeightMetres=material.bumpScale;
 // This hook changes fragment normals only; the renderer may bound its writes.
 material.userData.transmissionBoundsUndeformed=true;
}
