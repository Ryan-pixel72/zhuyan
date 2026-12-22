import * as THREE from 'three';

// Measure the cavity behind the cover once. Do not include either of the
// transparent shells in the distance to the diffusor, cup, or dark housing.
export function installExitPupil(material,mesh,ctx){
 const g=mesh.geometry,position=g.attributes.position,normal=g.attributes.normal;
 const depths=ctx.depths || new Float32Array(position.count),point=new THREE.Vector3(),inward=new THREE.Vector3();
 const layers={housing:true,reflector:true,guide:true,outer:false,inner:false,enclosure:false};
 let hits=0;
 if(depths.length!==position.count)throw Error('前灯深度与模型不匹配');
 if(ctx.depths){for(const value of depths)if(value>0)hits++;}
 else for(let i=0;i<position.count;i++){
  point.fromBufferAttribute(position,i).multiplyScalar(ctx.canonicalScale);
  inward.fromBufferAttribute(normal,i).normalize().negate();
  const result=ctx.trace(point,inward,layers);
  if(result.completed&&result.hit){
   depths[i]=result.hit.distance;hits++;
  }
 }
 g.setAttribute('cavityDepthV10',new THREE.BufferAttribute(depths,1));
 material.userData.exitPupilV10={vertices:depths.length,hits};
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.vertexShader='attribute float cavityDepthV10; varying float vCavityDepth;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCavityDepth=cavityDepthV10;');
  shader.fragmentShader='varying float vCavityDepth;\n'+shader.fragmentShader;
  const begin=shader.fragmentShader.indexOf('vec4 transmitted = getIBLVolumeRefraction(');
  const end=shader.fragmentShader.indexOf(';',begin);
  if(begin<0||end<0)throw Error('Source cover transmission shader unavailable');
  // Both normals are source measurements. Reproject only the *difference*
  // between the emerging ray and the original camera ray at backing depth.
  // The latter already points at the correct rasterized part for a parallel shell.
  const replacement=`
   vec3 incident=-v;
   vec3 inside=refract(incident,n,1./material.ior);
   vec3 exitNormal=inverseTransformDirection(normalize(v08ExitViewNormal),viewMatrix);
   if(dot(inside,exitNormal)>0.)exitNormal=-exitNormal;
   vec3 outgoing=refract(inside,exitNormal,material.ior);
   float axial=max(.08,-dot(inside,n));
   vec3 exitPoint=vWorldPosition+inside*v08Thickness/axial;
   float remaining=max(vCavityDepth-v08Thickness,0.);
   bool tir=dot(outgoing,outgoing)<.001;
   vec3 hit=exitPoint;
   if(!tir)hit+=outgoing*remaining/max(.08,-dot(outgoing,n));
   vec4 clip=projectionMatrix*viewMatrix*vec4(hit,1.);
   vec2 uv=clip.xy/clip.w*.5+.5;
   vec4 transmitted=getTransmissionSample(clamp(uv,0.,1.),material.roughness,material.ior);
   vec3 entryF=EnvironmentBRDF(n,v,material.specularColor,material.specularF90,material.roughness);
   transmitted.rgb*= (1.-entryF)*material.diffuseColor*volumeAttenuation(v08Thickness/axial,material.attenuationColor,material.attenuationDistance);
   if(tir)transmitted.rgb=vec3(0.);
  `;
  shader.fragmentShader=shader.fragmentShader.slice(0,begin)+replacement+shader.fragmentShader.slice(end+1);
 };
 material.customProgramCacheKey=()=>key+'|v10-two-interface-raster-pupil';
}
