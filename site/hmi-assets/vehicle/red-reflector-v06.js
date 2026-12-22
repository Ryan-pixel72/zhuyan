// Thin pigmented optical face over a textured reflector, viewed through the
// existing clear cover. The source atlas records its normal-incidence response;
// this shader adds only the extra two-way path at oblique angles (Beer–Lambert).
// The single-surface approximation needs no added mesh or screen-space overlay.
export function installRedReflectorDepth(material){
 const previous=material.onBeforeCompile;
 const key=material.customProgramCacheKey.call(material);
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    float redCosView=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
    float redCosInside=sqrt(1.-(1.-redCosView*redCosView)/(1.49*1.49));
    float redExtraPath=2.*.0012*(1./max(redCosInside,.45)-1.);
    diffuseColor.rgb*=exp(-vec3(230.,1550.,2100.)*redExtraPath);
  `);
 };
 material.customProgramCacheKey=()=>`${key}|v06-red-reflector-path-1`;
 material.userData.transmissionBoundsUndeformed=true;
 material.userData.opticalDepth={model:'extra two-way Beer-Lambert path over original normal-incidence red atlas',pigmentedDepthMetres:.0012,ior:1.49,absorptionPerMetre:[230,1550,2100],geometryUnchanged:true};
 return material;
}
