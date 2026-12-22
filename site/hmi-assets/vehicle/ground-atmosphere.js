import {twilightGLSL,twilightUniforms} from './twilight-radiance.js';
import {installGroundShadowShader} from './ground-soft-shadow.js';

// Keep the near/mid-distance ground readable. Only the very distant boundary
// joins the same horizon radiance as the sky; no screen-space fog or vignette.
export function installGroundAtmosphere(material,hdr,rotation){
 material.onBeforeCompile=shader=>{
  installGroundShadowShader(shader);
  Object.assign(shader.uniforms,twilightUniforms(hdr,rotation));
  shader.vertexShader='varying vec3 vGroundWorld;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvGroundWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader='varying vec3 vGroundWorld;\n'+twilightGLSL+'\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
   float groundDistance=length(vGroundWorld-cameraPosition);
   float localHaze=.30*(1.-exp(-pow(max(groundDistance-55.,0.)/240.,1.2)));
   float horizonJoin=smoothstep(220.,1000.,groundDistance);
   float groundHaze=mix(localHaze,1.,horizonJoin);
   if(groundHaze>0.){
    vec3 hazeDirection=normalize(vGroundWorld-cameraPosition);
    // Sample the sky side of the horizon; the original HDR has a lower-
    // hemisphere discontinuity which must not become a visible ground seam.
    hazeDirection.y=max(hazeDirection.y,.0002);
    vec3 horizonRadiance=sampleTwilightSky(normalize(hazeDirection));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,horizonRadiance,groundHaze);
   }
   #include <tonemapping_fragment>`);
 };
 material.customProgramCacheKey=()=> 'twilight-ground-precision-pcss-v1';material.needsUpdate=true;
}
