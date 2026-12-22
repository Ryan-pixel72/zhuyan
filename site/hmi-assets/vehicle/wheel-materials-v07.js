import * as THREE from 'three';
import {detailTextures,loadExactWheelTexture} from './material-textures.js?v=vehicle-startup-1';
import {prepareWheelVisibilityV07,exportWheelVisibilityV07,installWheelVisibilityV07} from './wheel-visibility-v07.js?v=vehicle-startup-1';

export {exportWheelVisibilityV07};
let reflectionAtlas=null;
// Read-only reuse by the scoped Visual08 rubber material; avoid a second 8K allocation.
export function getOriginalWheelReflectionAtlas(){return reflectionAtlas;}
export async function loadWheelReflectionAtlas(signal){
 if(!reflectionAtlas){reflectionAtlas=await loadExactWheelTexture('wheel-reflection',signal);reflectionAtlas.name='Original_WheelREFL_8192_Data';reflectionAtlas.colorSpace=THREE.NoColorSpace;reflectionAtlas.flipY=false;reflectionAtlas.anisotropy=8;reflectionAtlas.needsUpdate=true;}
 return reflectionAtlas;
}
export async function prepareWheelMaterialsV07(root, readAsset){
 await loadWheelReflectionAtlas();
 return prepareWheelVisibilityV07(root, readAsset);
}
function cuttingTangents(g,center){
 const p=g.attributes.position,n=g.attributes.normal,a=new Float32Array(p.count*4),normal=new THREE.Vector3(),tangent=new THREE.Vector3(),axis=new THREE.Vector3(1,0,0);
 for(let i=0;i<p.count;i++){normal.fromBufferAttribute(n,i).normalize();tangent.set(0,-(p.getZ(i)-center.z),p.getY(i)-center.y).addScaledVector(normal,-normal.dot(new THREE.Vector3(0,-(p.getZ(i)-center.z),p.getY(i)-center.y)));if(tangent.lengthSq()<1e-12){axis.set(Math.abs(normal.x)<.8?1:0,Math.abs(normal.x)<.8?0:1,0);tangent.crossVectors(normal,axis)}tangent.normalize();a.set([tangent.x,tangent.y,tangent.z,1],i*4)}
 g.setAttribute('tangent',new THREE.BufferAttribute(a,4));
}
const noise=`
varying vec3 vWheelP;varying vec2 vWheelUV;varying float vWheelFace;
float wh7(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float wn7(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(wh7(i),wh7(i+vec3(1,0,0)),f.x),mix(wh7(i+vec3(0,1,0)),wh7(i+vec3(1,1,0)),f.x),f.y),mix(mix(wh7(i+vec3(0,0,1)),wh7(i+vec3(1,0,1)),f.x),mix(wh7(i+vec3(0,1,1)),wh7(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ring7(float r,float period){return sin(r*6.2831853/period)*(1.-smoothstep(.18,.6,fwidth(r)/period));}
`;
const heightNormal=`
 vec3 wdX=dFdx(-vViewPosition),wdY=dFdy(-vViewPosition);
 vec3 wR1=cross(wdY,normal),wR2=cross(normal,wdX);float wDet=dot(wdX,wR1);
 vec3 wGradient=sign(wDet)*(dFdx(wHeight)*wR1+dFdy(wHeight)*wR2);
 if(abs(wDet)>1e-12)normal=normalize(abs(wDet)*normal-wGradient);
`;
function installFinish(m,mesh,kind,center){
 mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 const atlas=kind==='rubber'||kind==='disc';
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{wheelCenter:{value:center},wheelScale:{value:scale}});if(atlas)s.uniforms.wheelReflectAtlas={value:reflectionAtlas};
  s.vertexShader='uniform vec3 wheelCenter,wheelScale;varying vec3 vWheelP;varying vec2 vWheelUV;varying float vWheelFace;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWheelP=(position-wheelCenter)*wheelScale;vWheelUV=uv;vWheelFace=abs(normal.x);');
  s.fragmentShader=noise+(atlas?'uniform sampler2D wheelReflectAtlas;\n':'')+s.fragmentShader;
  let finish='',height='';
  if(kind==='alloy'){
   // Aluminium is already a separate source primitive. Only its return faces
   // receive the anodized finish; the existing curved fronts remain conductive.
   finish=`float cutFace=smoothstep(.58,.93,vWheelFace);float outerLip=smoothstep(.252,.263,wr);float innerBarrel=(1.-smoothstep(.02,.065,abs(vWheelP.x)))*(1.-cutFace);
    diffuseColor.rgb*=mix(vec3(.36,.38,.40),vec3(1.),max(cutFace,outerLip*.78));
    diffuseColor.rgb*=mix(1.,.45,innerBarrel);
    roughnessFactor=mix(.255,.135,cutFace)+.045*innerBarrel+.004*(wg-.5)*wAA;
   `;
   height='ring7(wr,.00023)*.0000012*cutFace';
  }else if(kind==='black_coat'){
   finish='roughnessFactor=mix(.34,.235,smoothstep(.25,.90,vWheelFace))+.014*(wg-.5)*wAA;';
   height='wn7(vWheelP*1200.)*.000005*(1.-smoothstep(.0004,.0014,wp))';
  }else if(kind==='disc'){
   // The original REFL atlas contains the actual concentric machining pattern.
   // It is a data mask, never an sRGB colour or a fabricated reflection image.
   finish=`float reflectDetail=texture2D(wheelReflectAtlas,vWheelUV).r;
    float swept=smoothstep(.075,.095,wr)*(1.-smoothstep(.166,.174,wr));
    diffuseColor.rgb*=mix(vec3(.20,.21,.23),vec3(1.),swept);
    roughnessFactor=mix(.46,.31,swept)+.10*(1.-reflectDetail)*swept;
   `;
   height='ring7(wr,.00023)*.0000015*swept';
  }else if(kind==='rubber'){
   finish=`float sidewall=smoothstep(.28,.84,vWheelFace);
    float mouldMask=1.-texture2D(wheelReflectAtlas,vWheelUV).r;
    float shoulder=smoothstep(.15,.45,vWheelFace)*(1.-smoothstep(.55,.88,vWheelFace));
    roughnessFactor=mix(.86,.69,sidewall)+shoulder*.035-.045*mouldMask*sidewall+.045*(wg-.5)*wAA;
    diffuseColor.rgb*=1.32;
   `;
   // Map relief carries the existing text/tread. This adds unresolved rubber
   // pores without overwriting the original micro-relief normal.
   height='(wn7(vWheelP*1700.)*.7+wg*.3)*.000045*(1.-smoothstep(.00035,.0018,wp))';
  }else if(kind==='caliper'){
   finish='roughnessFactor=.27+.025*(wg-.5)*wAA;';height='wn7(vWheelP*1400.)*.000008*(1.-smoothstep(.0004,.0018,wp))';
  }else finish='roughnessFactor=.33+.025*(wg-.5)*wAA;';
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float wp=max(length(dFdx(vWheelP)),length(dFdy(vWheelP))),wr=length(vWheelP.yz),wg=wn7(vWheelP*130.);
    float wAA=1.-smoothstep(.0015,.006,wp);${finish}
  `);
  if(height)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\nfloat wHeight=${height};${heightNormal}`);
  // Retain Three.js native geometric roughness. V06 added variance=.004 and
  // a fourth-root floor (~.251), broadening a nominal .115 metal lobe >2x.
  // The explicit extra floor is removed; analytic tool marks are pixel filtered.
 };
 m.customProgramCacheKey=()=>`v07-wheel-${kind}-physical-1`;
 installWheelVisibilityV07(m,mesh);
}
export function rebuildWheelMaterial(source,mesh){
 let brake=false;for(let o=mesh;o;o=o.parent)if(/^Brake/.test(o.userData?.part_name||o.name.replace(/^(?:LOW|MEDIUM)__/,'')||'')){brake=true;break}
 const kind={WEB_WheelRimAlumGlossy:'alloy',WEB_WheelPaintBlack:'black_coat',WEB_WheelBrakeDisk:'disc',WEB_WheelTireBump:'rubber',WEB_WheelMetalDk:brake?'brake_hardware':'dark_metal',WEB_WheelCaliperTex:'caliper'}[source.name];if(!kind)return source;
 if(!reflectionAtlas)throw Error('prepareWheelMaterialsV07 must finish before replacing wheel materials');
 const g=mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();const center=g.boundingBox.getCenter(new THREE.Vector3());
 const m=new THREE.MeshPhysicalMaterial({name:source.name,side:THREE.FrontSide,transparent:false,depthWrite:true});m.userData={...source.userData,v05PartMaterial:kind,v07PartMaterial:kind,v07SourceMaterial:source.name};
 if(kind==='alloy'){m.color.setRGB(.63,.65,.68);m.metalness=1;m.roughness=.135;m.anisotropy=.18;cuttingTangents(g,center)}
 else if(kind==='black_coat'){m.color.setRGB(.008,.009,.012);m.metalness=0;m.roughness=.235;m.clearcoat=.2;m.clearcoatRoughness=.16;m.ior=1.48;m.specularIntensity=.65}
 else if(kind==='disc'){m.color.setRGB(.47,.49,.52);m.metalness=1;m.roughness=.31;m.anisotropy=.42;cuttingTangents(g,center)}
 else if(kind==='rubber'){m.color.setRGB(1,1,1);m.map=source.map;m.metalness=0;m.roughness=.72;m.ior=1.48;m.specularIntensity=.48;m.bumpMap=detailTextures.wheelBump;m.bumpScale=.00023;}
 else if(kind==='caliper'){m.color.setRGB(1,1,1);m.map=source.map;m.metalness=0;m.roughness=.27;m.clearcoat=.42;m.clearcoatRoughness=.16;m.ior=1.48;m.specularIntensity=.8;}
 else if(kind==='brake_hardware'){m.color.setRGB(.085,.09,.10);m.metalness=1;m.roughness=.33;}
 else{m.color.setRGB(.11,.12,.14);m.metalness=1;m.roughness=.33;}
 installFinish(m,mesh,kind,center);m.userData.transmissionBoundsUndeformed=true;return m;
}
