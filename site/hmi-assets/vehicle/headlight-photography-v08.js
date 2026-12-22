import * as THREE from 'three';

// Finite, world-fixed reflection sources for the optical assembly. Their
// coordinates are derived from the measured outgoing lamp rays. Unlike a
// camera highlight, the intersection depends on the actual surface position,
// curvature, view direction, roughness and vehicle transform. The sky and all
// other material environments remain the original captured radiance field.
export const headlightPhotographyV08={
 method:'analytic finite world-space photographic reflection rig, shared by cover and inner optics',
 filtering:'projected GGX angular footprint (roughness squared); energy-normalized convolution of a Gaussian diffusion-source cross-section, finite aperture and soft edges',
 sources:[
  {name:'OpticalCoverUpperDiffusion',center:[0,3,2.95],u:[1,0,0],v:[0,0,1],halfSize:[2.55,.62],linearRadiance:3.7},
  {name:'NearGroundReturn',center:[0,.02,1.72],u:[1,0,0],v:[0,0,1],halfSize:[2.3,.48],linearRadiance:1.10},
  {name:'OpticalReflectorRightCard',center:[6,1.35,2.4],u:[0,0,1],v:[0,1,0],halfSize:[2.2,.35],linearRadiance:2.8},
  {name:'OpticalReflectorLeftCard',center:[-6,1.35,2.4],u:[0,0,1],v:[0,1,0],halfSize:[2.2,.35],linearRadiance:2.8},
  {name:'OpticalReflectorRightFlag',center:[6,2.65,2.4],u:[0,0,1],v:[0,1,0],halfSize:[2.2,.85],linearRadiance:.004},
  {name:'OpticalReflectorLeftFlag',center:[-6,2.65,2.4],u:[0,0,1],v:[0,1,0],halfSize:[2.2,.85],linearRadiance:.004},
 ],
 limitations:'Specular field only, with analytic roughness filtering rather than full multi-bounce source integration. Does not replace real transmission or paint radiance.',
};
const glslVector=a=>`vec${a.length}(${a.map(x=>Number(x).toFixed(6)).join(',')})`;
const callsFor=sources=>sources.map(s=>`v08FiniteCard(point,ray,roughness,${glslVector(s.center)},${glslVector(s.u)},${glslVector(s.v)},${glslVector(s.halfSize)},${s.linearRadiance.toFixed(6)},nearest,coverage,radiance);`).join('\n');
const fieldFor=sourceCalls=>`
uniform float v08FinitePhotography;
// vViewPosition already carries -view-space position; reuse it exactly.
#define v08ReflectionWorldPoint ( cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz )
void v08FiniteCard(vec3 point,vec3 ray,float roughness,vec3 center,vec3 axisU,vec3 axisV,vec2 halfSize,float sourceRadiance,inout float nearest,inout float coverage,inout float radiance){
 vec3 n=cross(axisU,axisV);float cosine=dot(ray,n);
 if(abs(cosine)<.0001)return;
 float distanceToPlane=dot(center-point,n)/cosine;
 if(distanceToPlane<=.001||distanceToPlane>=nearest)return;
 vec3 q=point+ray*distanceToPlane-center;
 vec2 xy=abs(vec2(dot(q,axisU),dot(q,axisV)));
 // Angular spread grows with roughness and distance, and is stretched at
 // grazing angles. The material BRDF/Fresnel still sets reflected energy.
 float footprint=max(.006,distanceToPlane*roughness*roughness*.6/max(.08,abs(cosine)));
 vec2 soft=1.-smoothstep(halfSize-vec2(footprint),halfSize+vec2(footprint),xy);
 float alpha=soft.x*soft.y;
 if(alpha<=.0001)return;
 float emissionProfile=1.;
 if(sourceRadiance>.1){
  float sigmaSource=halfSize.y*.5,sigmaFiltered=sqrt(sigmaSource*sigmaSource+footprint*footprint);
  emissionProfile=(sigmaSource/sigmaFiltered)*exp(-.5*xy.y*xy.y/(sigmaFiltered*sigmaFiltered))*exp(-.7*xy.x*xy.x/(halfSize.x*halfSize.x));
 }
 nearest=distanceToPlane;coverage=alpha;radiance=sourceRadiance*emissionProfile;
}
vec3 v08PhotographicRadiance(vec3 point,vec3 ray,float roughness,vec3 original){
 if(v08FinitePhotography<.5)return original;
 ray=normalize(ray);float nearest=1e8,coverage=0.,radiance=0.;
 ${sourceCalls}
 return mix(original,vec3(radiance),coverage);
}
`;
export function installHeadlightPhotographyV08(material,control){
 const interior=['headlight_matte_cavity','headlight_gloss_surround','headlight_aluminium_reflector'].includes(material.userData.web_role);
 const exteriorSources=headlightPhotographyV08.sources.filter(s=>s.name!=='NearGroundReturn').map(s=>s.name==='OpticalCoverUpperDiffusion'?{...s,center:[.3,6,.90],halfSize:[3.5,.70],linearRadiance:.85}:s);
 const GLSL=fieldFor(callsFor(interior?headlightPhotographyV08.sources:exteriorSources));
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v08FinitePhotography=control;
  shader.fragmentShader=GLSL+'\n'+shader.fragmentShader;
  // All interfaces share one field. The source radiance is applied before
  // the existing physical BRDF, Snell exit transmission and local occlusion.
  shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',THREE.ShaderChunk.envmap_physical_pars_fragment);
  const replacements=[
   ['textureCubeUV(envMap,envMapRotation*normalize(lampLocalToWorld*localDirection),roughness).rgb*envMapIntensity','v08PhotographicRadiance(v08ReflectionWorldPoint,normalize(lampLocalToWorld*localDirection),roughness,textureCubeUV(envMap,envMapRotation*normalize(lampLocalToWorld*localDirection),roughness).rgb*envMapIntensity)'],
   ['textureCubeUV(envMap,envMapRotation*reflectVec,roughness).rgb*envMapIntensity','v08PhotographicRadiance(v08ReflectionWorldPoint,reflectVec,roughness,textureCubeUV(envMap,envMapRotation*reflectVec,roughness).rgb*envMapIntensity)'],
   ['return envMapColor.rgb * envMapIntensity;','return v08PhotographicRadiance(v08ReflectionWorldPoint,reflectVec,roughness,envMapColor.rgb * envMapIntensity);'],
   ['return envMapColor.rgb * envMapIntensity * lampOuterReflection;','return v08PhotographicRadiance(v08ReflectionWorldPoint,reflectVec,roughness,envMapColor.rgb * envMapIntensity) * lampOuterReflection;'],
  ];
  let hooks=0;for(const [from,to] of replacements)if(shader.fragmentShader.includes(from)){shader.fragmentShader=shader.fragmentShader.replace(from,to);hooks++;}
  if(!hooks)throw Error('Visual08 finite lamp reflection field has no verified radiance hook');
 };
 material.customProgramCacheKey=()=>key+'|v08-finite-world-photography-4';material.userData.v08Photography=headlightPhotographyV08;
}
