import * as THREE from 'three';

const emptyMap=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);
emptyMap.needsUpdate=true;

// One material program across the compact car. Sample the authored photographic
// reflection texture, with inexpensive direct lighting for the first frame.
export function compactVehicleMaterial(source,environment) {
  const map=source.map||emptyMap;
  map.updateMatrix();
  const uniforms={
    compactProbe:{value:environment},albedoMap:{value:map},mapTransform:{value:map.matrix},
    pigment:{value:source.color},emission:{value:source.emissive},
    roughness:{value:source.roughness},metalness:{value:source.metalness},
    emissionPower:{value:source.emissiveIntensity},alpha:{value:source.opacity}
  };
  const material=new THREE.ShaderMaterial({
    name:source.name,uniforms,side:source.side,transparent:source.transparent,depthWrite:source.depthWrite,
    userData:source.userData,
    vertexShader:
      'uniform mat3 mapTransform;varying vec2 imageUv;varying vec3 worldPoint,worldNormal;\n'
      +'#include <common>\n'
      +'void main(){vec4 p=modelMatrix*vec4(position,1.);worldPoint=p.xyz;'
      +'worldNormal=inverseTransformDirection(normalMatrix*normal,viewMatrix);'
      +'imageUv=(mapTransform*vec3(uv,1.)).xy;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:
      '#define ENVMAP_TYPE_CUBE_UV\n#define CUBEUV_TEXEL_WIDTH (1./336.)\n#define CUBEUV_TEXEL_HEIGHT (1./128.)\n#define CUBEUV_MAX_MIP 5.\n'
      +'#include <cube_uv_reflection_fragment>\n'
      +'uniform sampler2D compactProbe,albedoMap;uniform vec3 pigment,emission;'
      +'uniform float roughness,metalness,emissionPower,alpha;'
      +'varying vec2 imageUv;varying vec3 worldPoint,worldNormal;'
      +'void main(){vec3 normal=normalize(worldNormal),view=normalize(cameraPosition-worldPoint);'
      +'vec3 base=pigment*texture2D(albedoMap,imageUv).rgb;'
      +'float facing=max(dot(normal,view),0.);'
      +'vec3 diffuse=textureCubeUV(compactProbe,normal,1.).rgb;'
      +'vec3 reflected=textureCubeUV(compactProbe,reflect(-view,normal),roughness*.76).rgb;'
      +'vec3 f0=mix(vec3(.036),base,metalness);'
      +'vec3 fresnel=f0+(1.-f0)*pow(1.-facing,5.);'
      +'float daylight=max(dot(normal,normalize(vec3(5.,3.6,-12.))),0.);'
      +'vec3 result=base*(diffuse*.75+.19+daylight*.33)*(1.-metalness*.7)'
      +'+reflected*(fresnel*1.06+.026)+emission*emissionPower;'
      +'gl_FragColor=vec4(result,alpha);\n'
      +'#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
  });
  material.color=source.color;
  // Keep the image discoverable for disposal without asking Three to compile
  // its stock map branch in addition to the shared compact shader sampler.
  material.assetTexture=source.map;
  material.clearcoatRoughness=source.clearcoatRoughness;
  for(const [name,uniform] of Object.entries({roughness:'roughness',emissiveIntensity:'emissionPower'})){
    Object.defineProperty(material,name,{
      get:()=>uniforms[uniform].value,set:value=>{uniforms[uniform].value=value;}
    });
  }
  source.dispose();
  return material;
}
