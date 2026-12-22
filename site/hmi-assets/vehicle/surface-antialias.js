import * as THREE from 'three';
import {FXAAShader} from 'three/addons/shaders/FXAAShader.js';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
// Filter the live resolved framebuffer, including specular shading edges that
// MSAA coverage samples cannot smooth. Preserve the existing one AgX/sRGB output.
export function makeSurfaceAntialias(renderer){
 const material=new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.clone(FXAAShader.uniforms),vertexShader:FXAAShader.vertexShader,fragmentShader:FXAAShader.fragmentShader,depthTest:false,depthWrite:false,toneMapped:false});
 const quad=new FullScreenQuad(material),size=new THREE.Vector2();let texture=null;
 function render(){
  renderer.getDrawingBufferSize(size);
  if(!texture||texture.image.width!==size.x||texture.image.height!==size.y){texture?.dispose();texture=new THREE.FramebufferTexture(size.x,size.y);texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.colorSpace=THREE.NoColorSpace;material.uniforms.tDiffuse.value=texture;material.uniforms.resolution.value.set(1/size.x,1/size.y)}
  renderer.copyFramebufferToTexture(texture);quad.render(renderer);
 }
 return {render};
}
