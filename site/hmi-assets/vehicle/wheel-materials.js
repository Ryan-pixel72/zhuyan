// Surface response only. The source wheel atlas, UVs and all geometry stay intact.
// Local millimetres are converted to metres, so grain follows the rotating wheel.
const grainGLSL=`
varying vec3 vWheelMetres;
float wheelHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float wheelNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(wheelHash(i),wheelHash(i+vec3(1,0,0)),f.x),mix(wheelHash(i+vec3(0,1,0)),wheelHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(wheelHash(i+vec3(0,0,1)),wheelHash(i+vec3(1,0,1)),f.x),mix(wheelHash(i+vec3(0,1,1)),wheelHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`;
function microSurface(material,rubber){
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vWheelMetres;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWheelMetres=position*.001;');
  shader.fragmentShader=grainGLSL+'\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float wheelFootprint=max(length(dFdx(vWheelMetres)),length(dFdy(vWheelMetres)));
   float wheelMicroAA=1.-smoothstep(.001,.005,wheelFootprint);
   float wheelGrain=wheelNoise(vWheelMetres*${rubber?'240.':'65.'});
   float wheelRoughAA=1.-smoothstep(${rubber?'.002,.008':'.008,.03'},wheelFootprint);
   roughnessFactor=clamp(roughnessFactor+(wheelGrain-.5)*${rubber?'.06':'.055'}*wheelRoughAA,.08,1.);
  `);
  if(rubber)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   float wheelHeight=(wheelNoise(vWheelMetres*800.)*.6+wheelGrain*.4)*.000035*wheelMicroAA;
   vec3 wheelDx=dFdx(-vViewPosition),wheelDy=dFdy(-vViewPosition);
   vec3 wheelR1=cross(wheelDy,normal),wheelR2=cross(normal,wheelDx);
   float wheelDet=dot(wheelDx,wheelR1);
   vec3 wheelGradient=sign(wheelDet)*(dFdx(wheelHeight)*wheelR1+dFdy(wheelHeight)*wheelR2);
   if(abs(wheelDet)>1e-12)normal=normalize(abs(wheelDet)*normal-wheelGradient);
  `);
 };
 material.customProgramCacheKey=()=>rubber?'rubber-object-grain-v1':'alloy-object-grain-v1';
 material.userData.precisionSurface=rubber?'35um filtered object-space rubber grain':'object-space alloy roughness variation';
 material.needsUpdate=true;
}
export function tuneWheelMaterial(m){
 if(m.name==='WEB_WheelRimAlumGlossy'){m.metalness=1;m.roughness=.18;microSurface(m,false)}
 else if(['WEB_WheelPaintBlack','WEB_WheelMetalDk'].includes(m.name)){m.color.set('#30333b');m.metalness=.95;m.roughness=.32;microSurface(m,false)}
 else if(m.name==='WEB_WheelBrakeDisk'){m.metalness=.88;m.roughness=.41;microSurface(m,false)}
 else if(m.name==='WEB_WheelTireBump'){m.color.multiplyScalar(.72);m.metalness=0;m.roughness=.82;microSurface(m,true)}
 return m;
}
