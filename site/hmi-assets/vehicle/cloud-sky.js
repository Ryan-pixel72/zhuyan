import * as THREE from 'three';
import {twilightGLSL,twilightUniforms} from './twilight-radiance.js';
// Infinite world-fixed sky; translation does not move the distant cloud field.
// Visible background and reflection capture execute exactly the same radiance.
export function cloudSky(hdr,rotation){return new THREE.Mesh(new THREE.SphereGeometry(5000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,uniforms:twilightUniforms(hdr,rotation),vertexShader:`varying vec3 vSkyDirection;void main(){vSkyDirection=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`precision highp float;
varying vec3 vSkyDirection;
${twilightGLSL}
void main(){gl_FragColor=vec4(sampleTwilightSky(vSkyDirection),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))}
