import * as THREE from 'three';
import {detailTextures} from './material-textures.js?v=vehicle-startup-1';
import {getOriginalWheelReflectionAtlas} from './wheel-materials-v07.js?v=vehicle-startup-1';

// New, clean molded rubber: source lettering/height stays registered to the
// original UVs. Radial manufacturing zones live on the actual tire surface.
// No displaced vertices, dirt map, painted light, clearcoat, or screen-space mask.
const GLSL=`
varying vec3 vTireP;varying vec2 vTireUV;varying float vTireAxialNormal;
uniform sampler2D tireSourceReflection;
float tireHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float tireNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(tireHash(i),tireHash(i+vec3(1,0,0)),f.x),mix(tireHash(i+vec3(0,1,0)),tireHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(tireHash(i+vec3(0,0,1)),tireHash(i+vec3(1,0,1)),f.x),mix(tireHash(i+vec3(0,1,1)),tireHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float tireFilteredRing(float radius,float pitch){return sin(radius*6.28318530718/pitch)*(1.-smoothstep(.16,.6,fwidth(radius)/pitch));}
`;
// Rough-diffuse approximation from Oren & Nayar (SIGGRAPH 1994), combined with
// the retained GGX dielectric surface lobe. This is a chosen rubber lookdev
// approximation, not a claim of measured BRDF data for this exact tire.
// https://www.cs.columbia.edu/CAVE/publications/pdfs/Oren_SIGGRAPH94.pdf
const roughDiffuse=`
float tireRoughDiffuse(vec3 n,vec3 v,vec3 l,float roughness){
 float nv=max(dot(n,v),.001),nl=max(dot(n,l),.001);
 float s2=pow(mix(.25,.42,roughness),2.);
 float A=1.-.5*s2/(s2+.33),B=.45*s2/(s2+.09);
 float azimuth=max(0.,dot(v-n*nv,l-n*nl));
 return A+B*azimuth/max(nv,nl);
}
`;
export function rebuildRubberV08(source,mesh){
 if(source.name!=='WEB_WheelTireBump')return null;
 const reflection=getOriginalWheelReflectionAtlas();if(!reflection)throw Error('Original wheel data must load before Visual08 rubber');
 const g=mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();
 const center=g.boundingBox.getCenter(new THREE.Vector3());mesh.updateWorldMatrix(true,false);
 const scale=mesh.getWorldScale(new THREE.Vector3());scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 const m=new THREE.MeshPhysicalMaterial({name:source.name,color:0xffffff,map:source.map,metalness:0,roughness:.78,ior:1.5,specularIntensity:.56,bumpMap:detailTextures.wheelBump,bumpScale:.00065,side:THREE.FrontSide});
 m.userData={...source.userData,v05PartMaterial:'rubber',v07PartMaterial:'rubber',visual08Rubber:true,transmissionBoundsUndeformed:true,
  rubberV08:{sourceUVRetained:true,sourceHeightMap:'Original_WheelBMP_8192',sourceReflectionMask:'Original_WheelREFL_8192_Data',heightMetres:.00065,zones:['bead','branded sidewall','molded rib band','shoulder','tread'],diffuse:'rough-diffuse plus GGX dielectric',vertexDisplacement:false}};
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{tireCenter:{value:center},tireScale:{value:scale},tireSourceReflection:{value:reflection}});
  s.vertexShader='uniform vec3 tireCenter,tireScale;varying vec3 vTireP;varying vec2 vTireUV;varying float vTireAxialNormal;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTireP=(position-tireCenter)*tireScale;vTireUV=uv;vTireAxialNormal=abs(normal.x);');
  s.fragmentShader=GLSL+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float tireR=length(vTireP.yz),tireFootprint=max(length(dFdx(vTireP)),length(dFdy(vTireP)));
   float tireSide=smoothstep(.26,.88,vTireAxialNormal);
   float tireBead=(1.-smoothstep(.280,.290,tireR))*tireSide;
   float tireShoulder=smoothstep(.317,.343,tireR)*(1.-smoothstep(.70,.96,vTireAxialNormal));
   float tireRibs=smoothstep(.282,.287,tireR)*(1.-smoothstep(.299,.305,tireR))*tireSide;
   float tireEmboss=1.-texture2D(tireSourceReflection,vTireUV).r;
   float tirePoreAA=1.-smoothstep(.00012,.0007,tireFootprint);
   float tireGrain=tireNoise(vTireP*430.);
   roughnessFactor=mix(.87,.735,tireSide)-.10*tireBead+.035*tireShoulder-.065*tireEmboss*tireSide;
   roughnessFactor+=.028*(tireGrain-.5)+.018*tireRibs*tireFilteredRing(tireR,.0014);
   diffuseColor.rgb*=mix(1.02,1.25,tireSide)*mix(1.,.85,tireBead);
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   float tireHeight=tireFilteredRing(tireR,.0014)*.000025*tireRibs+tireNoise(vTireP*5500.)*.000015*tirePoreAA;
   vec3 tireDx=dFdx(-vViewPosition),tireDy=dFdy(-vViewPosition);
   vec3 tireRx=cross(tireDy,normal),tireRy=cross(normal,tireDx);float tireDet=dot(tireDx,tireRx);
   vec3 tireGradient=sign(tireDet)*(dFdx(tireHeight)*tireRx+dFdy(tireHeight)*tireRy);
   if(abs(tireDet)>1e-12)normal=normalize(abs(tireDet)*normal-tireGradient);
  `);
  const direct='reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );';
  if(!THREE.ShaderChunk.lights_physical_pars_fragment.includes(direct))throw Error('Visual08 rubber requires audited physical direct-diffuse chunk');
  const lighting=THREE.ShaderChunk.lights_physical_pars_fragment.replace(direct,'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor ) * tireRoughDiffuse(geometryNormal,geometryViewDir,directLight.direction,material.roughness);');
  s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>',roughDiffuse+lighting);
 };
 m.customProgramCacheKey=()=> 'visual08-molded-rubber-rough-diffuse-zones-1';
 return m;
}
