import * as THREE from 'three';
import {buildMaterialRadianceV09,paintPhotographyV09} from './material-radiance-v09.js';
import {installMaterialProbe} from './material-radiance-v07.js';

// The seven world-space sources are shared by the clearcoat and metal base.
// Calibrate the finite apertures separately from their depth compositing.
const forehoodNegative={value:1};
// Home-camera rays on the actual hood cross x=-8 between y=3.9..6
// and z=-5.4..-1.9. Align the diffuser's long axis with that sweep.
const placement={
 HoodLongDiffusion:{center:[-8,5.1,-3.75],u:[0,.49,.8717],v:[0,.8717,-.49],halfSize:[4.35,.79],linearRadiance:2.05,color:'#e3d9ff',profileFraction:.55},
 ForehoodNegative:{partialOpacity:.30},
 DoorShoulderDiffusion:{center:[4.4,5.8,-6.6],halfSize:[5.4,2.5]},
 LowerDoorCreaseDiffusion:{center:[2.45,.045,-1.48],u:[0,0,1],v:[1,0,0],halfSize:[2.6,.72],edgeFraction:.45,linearRadiance:2.1},
 DoorMiddleNegative:{center:[8,.75,-7.7],halfSize:[4.4,.48],partialOpacity:.55}
};
const sources=paintPhotographyV09.sources.map(s=>({...s,...placement[s.name]}));
const COUNT=sources.length;
if(COUNT!==7)throw Error('Visual10 expects the frozen seven-source paint field');
const vec=a=>`vec${a.length}(${a.map(v=>Number(v).toFixed(7)).join(',')})`;
const calls=sources.map((s,i)=>`
 sourceRadiance[${i}]=v10PaintCard(point,ray,roughness,${vec(s.center)},${vec(s.u)},${vec(s.v)},${vec(s.halfSize)},${Number(s.linearRadiance).toFixed(7)},${vec(new THREE.Color(s.color).toArray())},${Number(s.edgeFraction??.10).toFixed(7)},${Number(s.profileFraction??.60).toFixed(7)},${Number(s.partialOpacity??1).toFixed(7)},sourceDepth[${i}]);
 ${s.name==='ForehoodNegative'?`sourceRadiance[${i}].a*=v10ForehoodNegative;`:''}`).join('\n');
const FIELD=`
uniform float v07ProbeEnabled,v10ForehoodNegative,overheadFinish;
#define v10PaintWorldPoint (cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)
vec4 v10PaintCard(vec3 point,vec3 ray,float roughness,vec3 center,vec3 u,vec3 v,vec2 halfSize,float power,vec3 tint,float edgeFraction,float profileFraction,float partialOpacity,out float distanceToPlane){
 distanceToPlane=1e20;
 vec3 n=cross(u,v);float cosine=dot(ray,n);
 if(abs(cosine)<.0001)return vec4(0.);
 distanceToPlane=dot(center-point,n)/cosine;
 if(distanceToPlane<=.001){distanceToPlane=1e20;return vec4(0.);}
 vec3 hit=point+ray*distanceToPlane-center;
 vec2 xy=abs(vec2(dot(hit,u),dot(hit,v)));
 // Kept byte-for-byte in meaning from V09 to isolate visibility/compositing.
 // This remains an angular Gaussian-footprint approximation, not exact GGX.
 float angularFootprint=max(.008,distanceToPlane*roughness*roughness*.6/max(.12,abs(cosine)));
 vec2 edge=halfSize*edgeFraction+vec2(angularFootprint);
 if(any(greaterThan(xy,halfSize+edge)))return vec4(0.);
 vec2 soft=1.-smoothstep(halfSize-edge,halfSize+edge,xy);float alpha=soft.x*soft.y;
 if(alpha<=.0001)return vec4(0.);
 vec2 sigmaSource=halfSize*vec2(.80,profileFraction),sigmaFiltered=sqrt(sigmaSource*sigmaSource+vec2(angularFootprint*angularFootprint));
 vec2 normalized=xy/sigmaFiltered;
 float profile=power>.1?(sigmaSource.x*sigmaSource.y/(sigmaFiltered.x*sigmaFiltered.y))*exp(-.5*dot(normalized,normalized)):1.;
 return vec4(tint*(power*profile),alpha*partialOpacity);
}
vec3 v10PaintRadiance(vec3 point,vec3 ray,float roughness,vec3 original){
 if(v07ProbeEnabled<.5)return original;
 ray=normalize(ray);
 float sourceDepth[${COUNT}];vec4 sourceRadiance[${COUNT}];
 ${calls}
 // Weight each source by the transmittance of every closer source. This is
 // exactly depth-sorted premultiplied "over", without sorting vector records.
 // V09's nearest-only update discarded farther radiance even at feathered
 // boundaries. A nearer low-alpha card must retain the complete field behind.
 // Coplanar ties retain the original source-index priority deterministically.
 float backgroundWeight=1.;vec3 result=vec3(0.);
 for(int i=0;i<${COUNT};i++){
  float weight=sourceRadiance[i].a;
  if(weight==0.)continue;
  backgroundWeight*=1.-sourceRadiance[i].a;
  for(int j=0;j<${COUNT};j++){
   if(sourceDepth[j]<sourceDepth[i]||(sourceDepth[j]==sourceDepth[i]&&j<i))weight*=1.-sourceRadiance[j].a;
  }
  result+=sourceRadiance[i].rgb*weight;
 }
 vec3 dusk=result+original*backgroundWeight;
 if(overheadFinish<=0.)return dusk;
 // Two long studio diffusers reflected in the curved flanks. Evaluate the
 // metal and clearcoat lobes with their own reflection direction and roughness.
 float side=ray.x<0.?-1.:1.;
 float distanceToCard;
 vec4 strip=v10PaintCard(point,ray,roughness,vec3(side*2.45,2.75,0.),
     vec3(0.,0.,1.),vec3(.7071,-side*.7071,0.),vec2(3.6,1.15),
     3.15,vec3(.94,.97,1.),.48,.75,1.,distanceToCard);
 float ambient=dot(dusk,vec3(.2126,.7152,.0722));
 vec3 studio=mix(vec3(.97,.98,1.)*(.048+.18*ambient),strip.rgb,strip.a);
 // Broad ceiling bounces remain visible across the flatter center of the hood.
 for(int i=0;i<2;i++){
   float x=i==0?-1.:1.;
   vec4 ceiling=v10PaintCard(point,ray,roughness,vec3(x*1.48,3.25,.6),
       vec3(0.,0.,1.),vec3(1.,0.,0.),vec2(4.,1.08),
       .72,vec3(.98,.99,1.),.72,.62,1.,distanceToCard);
   studio+=ceiling.rgb*ceiling.a;
 }
 return mix(dusk,studio,overheadFinish);
}
`;

export function setPaintRadianceDiagnosticsV10({forehoodNegative:enabled}={}){
 if(enabled!==undefined){
  if(![true,false,0,1].includes(enabled))throw Error('Forehood diagnostic is an on/off isolation, not a lighting gain');
  forehoodNegative.value=enabled?1:0;
 }
 return getPaintRadianceDiagnosticsV10();
}
export function getPaintRadianceDiagnosticsV10(){
 return {version:'v10-depth-composed-finite-paint-field-1',forehoodNegative:forehoodNegative.value===1,
  sourceCount:COUNT,sourceParameters:sources,extraFramePasses:0,
  compositing:'Each source weighted by every nearer source alpha; deterministic coplanar ties',
  approximation:'Preserves V09 Gaussian/aperture footprint approximation to isolate composition. This is not full GGX convolution or vehicle self-reflection.',
  visualAcceptance:false};
}
export function buildMaterialRadianceV10(options){
 const prior=buildMaterialRadianceV09(options);
 return {...prior,audit:{...prior.audit,visual10Paint:getPaintRadianceDiagnosticsV10()}};
}
export function installMaterialProbeV10(material,probe,overheadFinish={value:0}){
 if(!material.userData.visual09Paint)return installMaterialProbe(material,probe);
 const paint=probe.visual09PaintBackground;if(!paint?.texture)throw Error('Visual10 requires the unchanged V09 background-only probe');
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey.call(material);
 material.envMap=paint.texture;material.envMapIntensity=1;
 material.userData.visual07ProbeEnabled={value:1};
 material.userData.visual09Reflection={...paintPhotographyV09,backgroundProjected:false,sharedClearcoatAndBaseField:true};
 material.userData.visual10Reflection=getPaintRadianceDiagnosticsV10();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.uniforms.overheadFinish=overheadFinish;
  shader.uniforms.v07ProbeEnabled=this.userData.visual07ProbeEnabled;shader.uniforms.v10ForehoodNegative=forehoodNegative;
  const original=THREE.ShaderChunk.envmap_physical_pars_fragment,anchor='return envMapColor.rgb * envMapIntensity;';
  if(original.split(anchor).length!==2||!shader.fragmentShader.includes('#include <envmap_physical_pars_fragment>'))throw Error('Visual10 paint radiance hook mismatch');
  const modified=original.replace(anchor,'return v10PaintRadiance(v10PaintWorldPoint,reflectVec,roughness,envMapColor.rgb * envMapIntensity);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',FIELD+'\n'+modified);
 };
 material.customProgramCacheKey=()=>key+'|v10-depth-composed-finite-paint-field-1';
 material.needsUpdate=true;return material;
}
