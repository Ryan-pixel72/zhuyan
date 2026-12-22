import * as THREE from 'three';

// Ground-only PCSS: blocker depth determines penumbra width. The car and UI
// retain the stock shader. Live shadow maps still update with the vehicle.
export const shadowProfile={directionalSize:[22,18],directionalNear:.5,directionalFar:45,spotNear:.5,spotFar:40,spotAngle:.72,sourceRadius:.55,sunAngularRadius:.045,blockerSamples:16,filterSamples:32};
export function installGroundShadowShader(shader){
 const p=shadowProfile;
 Object.assign(shader.uniforms,{precisionOrthoSize:{value:new THREE.Vector2(...p.directionalSize)},precisionOrthoNearFar:{value:new THREE.Vector2(p.directionalNear,p.directionalFar)},precisionSpotNearFar:{value:new THREE.Vector2(p.spotNear,p.spotFar)},precisionSpotTan:{value:Math.tan(p.spotAngle)},precisionSourceRadius:{value:p.sourceRadius},precisionSunRadius:{value:p.sunAngularRadius}});
 let chunk=THREE.ShaderChunk.shadowmap_pars_fragment;
 const start=chunk.indexOf('float getShadow( '),end=chunk.indexOf('vec2 cubeToUV(',start);
 if(start<0||end<0)throw new Error('Three r180 shadow chunk changed; PCSS injection blocked');
 const replacement=`
 uniform vec2 precisionOrthoSize,precisionOrthoNearFar,precisionSpotNearFar;
 uniform float precisionSpotTan,precisionSourceRadius,precisionSunRadius;
 float precisionLinearDepth(float depth,bool perspective){
  if(perspective)return precisionSpotNearFar.x*precisionSpotNearFar.y/(precisionSpotNearFar.y-depth*(precisionSpotNearFar.y-precisionSpotNearFar.x));
  return mix(precisionOrthoNearFar.x,precisionOrthoNearFar.y,depth);
 }
 vec2 precisionDisk(float index,float count){float radius=sqrt((index+.5)/count),angle=index*2.39996323;return radius*vec2(cos(angle),sin(angle));}
 float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
  bool perspective=shadowCoord.w>1.5;vec3 sc=shadowCoord.xyz/shadowCoord.w;sc.z+=shadowBias;
  if(sc.x<0.||sc.x>1.||sc.y<0.||sc.y>1.||sc.z<=0.||sc.z>=1.)return 1.;
  float receiver=precisionLinearDepth(sc.z,perspective),blockers=0.,blockerSum=0.;
  vec2 search=perspective?vec2(.018):vec2(.36)/precisionOrthoSize;
  for(int i=0;i<16;i++){
   vec2 uv=sc.xy+precisionDisk(float(i),16.)*search;
   float depth=unpackRGBAToDepth(texture2D(shadowMap,uv));
   if(depth<sc.z){blockerSum+=precisionLinearDepth(depth,perspective);blockers+=1.;}
  }
  if(blockers<.5)return 1.;
  float blocker=blockerSum/blockers,separation=max(receiver-blocker,0.);
  float worldRadius=perspective?precisionSourceRadius*separation/max(blocker,.1):precisionSunRadius*separation;
  vec2 radius=perspective?vec2(worldRadius/(2.*tan(shadowRadius)*receiver)):vec2(worldRadius)/precisionOrthoSize;
  radius=clamp(radius,vec2(.75)/shadowMapSize,vec2(.022));
  float visibility=0.;for(int i=0;i<32;i++)visibility+=texture2DCompare(shadowMap,sc.xy+precisionDisk(float(i),32.)*radius,sc.z);
  return mix(1.,visibility/32.,shadowIntensity);
 }
 `;
 chunk=chunk.slice(0,start)+replacement+chunk.slice(end);
 shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',chunk);
}
