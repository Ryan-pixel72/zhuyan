import * as THREE from 'three';
import {installMaterialProbe} from './material-radiance-v07.js';

// The clear resin and pigment/metal flake substrate use independent normals.
// Subpixel flakes are integrated into roughness rather than blinking pixels.
export function createMultilayerPaint(source,mesh,{probe}={}){
  mesh.updateWorldMatrix(true,false);const objectScale=mesh.getWorldScale(new THREE.Vector3());
  const material=new THREE.MeshPhysicalMaterial({name:source.name,color:'#6e548a',metalness:.94,roughness:.265,
    clearcoat:1,clearcoatRoughness:.09,ior:1.5,specularIntensity:1,side:THREE.FrontSide});
  material.userData={...source.userData,visual07Material:'multilayer-paint',transmissionBoundsUndeformed:true,visual07Paint:{version:'v07-dyed-metal-flake-under-clear-resin',flakePitchMetres:.000065,flakeSlope:.10,
    baseRoughness:.265,coatRoughness:.09,coatCoverage:1,objectScale:objectScale.toArray(),
    layers:['absorbing violet pigment with metallic flakes','unperturbed smooth dielectric clearcoat'],
    filtering:'object-space flakes fade with pixel footprint; unresolved normal variance adds to substrate roughness only'}};
  material.onBeforeCompile=shader=>{
    shader.uniforms.v07PaintScale={value:objectScale};
    shader.vertexShader=`uniform vec3 v07PaintScale;varying vec3 v07PaintP,v07PaintX,v07PaintY,v07PaintZ;\n`+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      v07PaintP=position*v07PaintScale;v07PaintX=normalMatrix*vec3(1,0,0);v07PaintY=normalMatrix*vec3(0,1,0);v07PaintZ=normalMatrix*vec3(0,0,1);`);
    shader.fragmentShader=`varying vec3 v07PaintP,v07PaintX,v07PaintY,v07PaintZ;
    vec3 v07FlakeHash(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
\n`+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float v07Footprint=max(length(dFdx(v07PaintP)),length(dFdy(v07PaintP)));
      float v07Resolved=1.-smoothstep(.000025,.00013,v07Footprint);
      vec3 v07Grain=v07FlakeHash(floor(v07PaintP/.000065));
      // A grain changes material reflectance, never adds emitted/highlight light.
      diffuseColor.rgb*=1.+(v07Grain.x-.5)*.045*v07Resolved;
      float v07SlopeVariance=.0033*(1.-v07Resolved*v07Resolved);
      // GGX alpha is perceptual roughness squared; add slope variance in alpha².
      roughnessFactor=pow(pow(roughnessFactor,4.)+v07SlopeVariance,.25);`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 v07FlakeLocal=(v07Grain-.5)*2.;
      vec3 v07FlakeView=normalize(v07PaintX)*v07FlakeLocal.x+normalize(v07PaintY)*v07FlakeLocal.y+normalize(v07PaintZ)*v07FlakeLocal.z;
      v07FlakeView-=normal*dot(normal,v07FlakeView);
      normal=normalize(normal+v07FlakeView*(.10*v07Resolved));
      // Beer-Lambert pigment path below the resin, before PBR light integration.
      float v07Cosine=clamp(dot(normal,normalize(vViewPosition)),.001,1.);
      float v07RefractedCosine=sqrt(1.-(1.-v07Cosine*v07Cosine)/(1.5*1.5));
      diffuseColor.rgb*=exp(-vec3(.045,.085,.018)*(2./v07RefractedCosine-2.));`);
  };
  material.customProgramCacheKey=()=> 'v07-layered-pigment-metal-clearcoat-1';
  if(probe)installMaterialProbe(material,probe);
  return material;
}
