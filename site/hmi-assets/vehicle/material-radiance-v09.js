import * as THREE from 'three';
import {buildMaterialRadiance,installMaterialProbe} from './material-radiance-v07.js';

// These are finite, stationary diffusion/negative surfaces. Their placement is
// derived from exact source-mesh reflection rays in the unchanged HOME camera,
// rather than only the close-up camera used by V07. No screen UV or vehicle
// rotation is used by this field. The same field feeds substrate AND clearcoat.
export const paintPhotographyV09=Object.freeze({
 method:'Unprojected original dusk/ground radiance plus finite world-space diffusion surfaces',
 sourceEvidence:'workspace_validation/HMI_WebVisual_09/paint_home_reflection_rays.json',
 sources:[
  {name:'HoodLongDiffusion',center:[-8,4.15,-5.3],u:[0,0,1],v:[0,1,0],halfSize:[3.1,.95],linearRadiance:.8,color:'#f1edfa',edgeFraction:.45,profileFraction:.44},
  {name:'DoorShoulderDiffusion',center:[4.2,6,-6.5],u:[0,0,1],v:[1,0,0],halfSize:[3.8,1.05],linearRadiance:3.2,color:'#eeeafa'},
  {name:'LowerDoorCreaseDiffusion',center:[8,4.6,-8],u:[0,0,1],v:[0,1,0],halfSize:[4.3,.65],linearRadiance:3.4,color:'#eeebf7'},
  {name:'RearQuarterDiffusion',center:[-3.4,4.3,8],u:[1,0,0],v:[0,1,0],halfSize:[4.8,.85],linearRadiance:2.6,color:'#f0ecf8'},
  {name:'HoodLowerNegative',center:[-7.96,2.55,-5.3],u:[0,0,1],v:[0,1,0],halfSize:[3.5,.45],linearRadiance:.004,color:'#eeeeee'},
  {name:'ForehoodNegative',center:[-7.94,6.2,-2.9],u:[0,0,1],v:[0,1,0],halfSize:[1.7,2.55],linearRadiance:.035,color:'#eeeeee',edgeFraction:.18,partialOpacity:.78},
  {name:'DoorMiddleNegative',center:[8,.72,-8],u:[0,0,1],v:[0,1,0],halfSize:[4.3,.50],linearRadiance:.009,color:'#eeeeee'},
 ],
 filtering:'Energy-normalized Gaussian diffuser convolution; finite support and angular GGX footprint approximation. No reflection texture or emitted paint light.',
 limitations:'Material-linked, two-sided photographic surfaces; analytic convolution is not full transport or vehicle self-reflection. Original background and all non-paint material probes remain unchanged.',
});
const vec=a=>`vec${a.length}(${a.map(v=>Number(v).toFixed(7)).join(',')})`;
const calls=paintPhotographyV09.sources.map(s=>`v09PaintCard(point,ray,roughness,${vec(s.center)},${vec(s.u)},${vec(s.v)},${vec(s.halfSize)},${Number(s.linearRadiance).toFixed(7)},${vec(new THREE.Color(s.color).toArray())},${Number(s.edgeFraction??.10).toFixed(7)},${Number(s.profileFraction??.60).toFixed(7)},${Number(s.partialOpacity??1).toFixed(7)},nearest,coverage,radiance);`).join('\n');
const FIELD=`
uniform float v07ProbeEnabled;
#define v09PaintWorldPoint (cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz)
void v09PaintCard(vec3 point,vec3 ray,float roughness,vec3 center,vec3 u,vec3 v,vec2 halfSize,float power,vec3 tint,float edgeFraction,float profileFraction,float partialOpacity,inout float nearest,inout float coverage,inout vec3 radiance){
 vec3 n=cross(u,v);float cosine=dot(ray,n);
 if(abs(cosine)<.0001)return;
 float distanceToPlane=dot(center-point,n)/cosine;
 if(distanceToPlane<=.001||distanceToPlane>=nearest)return;
 vec3 hit=point+ray*distanceToPlane-center;
 vec2 xy=abs(vec2(dot(hit,u),dot(hit,v)));
 float angularFootprint=max(.008,distanceToPlane*roughness*roughness*.6/max(.12,abs(cosine)));
 vec2 edge=halfSize*edgeFraction+vec2(angularFootprint);
 if(any(greaterThan(xy,halfSize+edge)))return;
 vec2 soft=1.-smoothstep(halfSize-edge,halfSize+edge,xy);float alpha=soft.x*soft.y;
 if(alpha<=.0001)return;
 vec2 sigmaSource=halfSize*vec2(.80,profileFraction),sigmaFiltered=sqrt(sigmaSource*sigmaSource+vec2(angularFootprint*angularFootprint));
 vec2 normalized=xy/sigmaFiltered;
 float profile=power>.1?(sigmaSource.x*sigmaSource.y/(sigmaFiltered.x*sigmaFiltered.y))*exp(-.5*dot(normalized,normalized)):1.;
 nearest=distanceToPlane;
 if(partialOpacity<.999){
  // This finite scrim transmits the already evaluated source field behind it.
  // Mixing only against the original sky would discard the hood diffuser at
  // the softened boundary and create an isolated dark insert instead of depth.
  float frontCoverage=alpha*partialOpacity;
  float combinedCoverage=frontCoverage+coverage*(1.-frontCoverage);
  radiance=(tint*(power*profile)*frontCoverage+radiance*coverage*(1.-frontCoverage))/max(combinedCoverage,.0001);
  coverage=combinedCoverage;
 }else{coverage=alpha;radiance=tint*(power*profile);}
}
vec3 v09PaintRadiance(vec3 point,vec3 ray,float roughness,vec3 original){
 if(v07ProbeEnabled<.5)return original;
 float nearest=1e8,coverage=0.;vec3 radiance=vec3(0.);ray=normalize(ray);
 ${calls}
 return mix(original,radiance,coverage);
}
`;

export function buildMaterialRadianceV09(options){
 const prior=buildMaterialRadiance(options),{renderer,capture}=options;
 // V07's wheel and non-paint probes have already been filtered and are retained.
 // Reuse its transient cube allocation to capture ONLY original sky/real ground.
 const rigs=[prior.captureRig,prior.wheelCaptureRig],savedTarget=renderer.getRenderTarget(),savedShadowAuto=renderer.shadowMap.autoUpdate;
 let background;
 try{
  for(const rig of rigs)capture.remove(rig);
  renderer.shadowMap.autoUpdate=false;
  const cube=new THREE.CubeCamera(.1,30000,prior.cubeTarget);cube.position.copy(prior.probe.position);cube.update(renderer,capture);
  const pmrem=new THREE.PMREMGenerator(renderer);background=pmrem.fromCubemap(prior.cubeTarget.texture);pmrem.dispose();
 }finally{for(const rig of rigs)capture.add(rig);renderer.setRenderTarget(savedTarget);renderer.shadowMap.autoUpdate=savedShadowAuto;}
 const paintProbe={texture:background.texture,position:prior.probe.position,photography:paintPhotographyV09};
 // Preserve the existing caller's material selection and every old wheel probe.
 prior.probe.visual09PaintBackground=paintProbe;prior.wheelProbe.visual09PaintBackground=paintProbe;
 return {...prior,paintProbe,paintRenderTarget:background,audit:{...prior.audit,visual09Paint:{...paintPhotographyV09,background:'Original sky + cloned real ground + unchanged world keys; old paint/wheel cards excluded only from new paint background capture',backgroundColorSpace:THREE.LinearSRGBColorSpace,cubeResolution:options.resolution||1024,additionalPerFramePasses:0,otherMaterialProbesUnchanged:true}}};
}

export function installMaterialProbeV09(material,probe){
 if(!material.userData.visual09Paint)return installMaterialProbe(material,probe);
 const paint=probe.visual09PaintBackground;if(!paint?.texture)throw Error('Visual09 paint background probe missing');
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey.call(material);
 material.envMap=paint.texture;material.envMapIntensity=1;
 material.userData.visual07ProbeEnabled={value:1};
 material.userData.visual09Reflection={...paintPhotographyV09,backgroundProjected:false,sharedClearcoatAndBaseField:true};
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v07ProbeEnabled=this.userData.visual07ProbeEnabled;
  const original=THREE.ShaderChunk.envmap_physical_pars_fragment;
  const anchor='return envMapColor.rgb * envMapIntensity;';
  const modified=original.replace(anchor,'return v09PaintRadiance(v09PaintWorldPoint,reflectVec,roughness,envMapColor.rgb * envMapIntensity);');
  if(modified===original||!shader.fragmentShader.includes('#include <envmap_physical_pars_fragment>'))throw Error('Visual09 paint radiance hook mismatch');
  // Clearcoat calls the same getIBLRadiance with its own normal/roughness; no
  // white lobe is painted or added after physical Fresnel/energy integration.
  shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',FIELD+'\n'+modified);
 };
 material.customProgramCacheKey=()=>key+'|v09-world-paint-radiance-4';material.needsUpdate=true;return material;
}
