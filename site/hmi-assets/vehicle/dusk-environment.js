import {makeDiffusers} from './soft-diffusers.js';
import {cloudSky} from './cloud-sky.js';
import {twilightProfile} from './twilight-radiance.js';
import {installGroundAtmosphere} from './ground-atmosphere.js';
import {shadowProfile} from './ground-soft-shadow.js';
import * as THREE from 'three';
// One HDR radiance field drives both visible infinite sky and specular/diffuse IBL.
// Photographed HDR sky plus a static world-space procedural cloud layer; no screen-locked highlights.
export async function installDusk({renderer,scene,ground,sun,hdr,rotation,preparedEnvironment}){
 hdr.mapping=THREE.EquirectangularReflectionMapping;
 const radianceScale=twilightProfile.radianceScale;
 const pmrem=preparedEnvironment?null:new THREE.PMREMGenerator(renderer);
 const capture=new THREE.Scene();const sky=cloudSky(hdr,rotation);sky.renderOrder=-1000;capture.add(sky);
 // Illuminate the captured ground with the rebuilt sky, not the ungraded HDR.
 let cubeTarget,cube,skyEnv;
 if(!preparedEnvironment){
   cubeTarget=new THREE.WebGLCubeRenderTarget(1024,{type:THREE.HalfFloatType});cube=new THREE.CubeCamera(.1,30000,cubeTarget);cube.position.set(0,.8,0);cube.update(renderer,capture);skyEnv=pmrem.fromCubemap(cubeTarget.texture);capture.environment=skyEnv.texture;capture.environmentIntensity=1;
 }
 installGroundAtmosphere(ground.material,hdr,rotation);
 // Capture the real ground hemisphere, instead of reflecting the HDR's mirrored sky below the car.
 const reflectionGround=new THREE.Mesh(ground.geometry.clone(),ground.material.clone());reflectionGround.rotation.copy(ground.rotation);reflectionGround.position.copy(ground.position);installGroundAtmosphere(reflectionGround.material,hdr,rotation);capture.add(reflectionGround);
 const groundKey=new THREE.SpotLight('#e9e5f4',320,40,.72,1,2);groundKey.name='WorldGroundPhotographyKey';groundKey.position.set(5,3.6,-12);groundKey.target.position.set(1,0,3);groundKey.castShadow=true;groundKey.shadow.mapSize.set(2048,2048);groundKey.shadow.camera.near=.5;groundKey.shadow.camera.far=40;groundKey.shadow.bias=-.0001;groundKey.shadow.radius=.72;groundKey.shadow.normalBias=.015;scene.add(groundKey,groundKey.target);
 const captureKey=groundKey.clone();captureKey.castShadow=false;captureKey.target=groundKey.target.clone();capture.add(captureKey,captureKey.target);
 const foregroundFill=new THREE.SpotLight('#e1dcf4',2500,40,.25,1,2);foregroundFill.name='WorldForegroundSoftPool';foregroundFill.position.set(5,3.6,-12);foregroundFill.target.position.set(4,0,4);foregroundFill.castShadow=true;foregroundFill.shadow.mapSize.set(1024,1024);foregroundFill.shadow.camera.near=.5;foregroundFill.shadow.camera.far=40;foregroundFill.shadow.bias=-.0001;foregroundFill.shadow.radius=.25;foregroundFill.shadow.normalBias=.015;scene.add(foregroundFill,foregroundFill.target);const captureFill=foregroundFill.clone();captureFill.castShadow=false;captureFill.target=foregroundFill.target.clone();capture.add(captureFill,captureFill.target);
 const diffusers=makeDiffusers();capture.add(diffusers);let env={texture:preparedEnvironment};if(!preparedEnvironment){cube.update(renderer,capture);env=pmrem.fromCubemap(cubeTarget.texture);}
 scene.background=null;const visibleSky=sky.clone();visibleSky.renderOrder=-1000;scene.add(visibleSky);scene.add(diffusers.clone());scene.environment=env.texture;scene.backgroundRotation.y=rotation;scene.environmentRotation.y=0;scene.backgroundIntensity=radianceScale;scene.environmentIntensity=1;scene.backgroundBlurriness=0;scene.fog=null;
 // Read the brightest upper-hemisphere sample for an evidence-based key direction.
 const d=hdr.image.data,w=hdr.image.width,h=hdr.image.height;const decode=hdr.type===THREE.HalfFloatType?THREE.DataUtils.fromHalfFloat:x=>x;let max=-1,px=0,py=0;
 for(let y=Math.floor(h*.15);y<h*.49;y+=4)for(let x=0;x<w;x+=4){const i=(y*w+x)*4,Y=.2126*decode(d[i])+.7152*decode(d[i+1])+.0722*decode(d[i+2]);if(Y>max){max=Y;px=x;py=y}}
 const phi=(px/w-.5)*2*Math.PI,lat=(.5-py/h)*Math.PI;const direction=new THREE.Vector3(Math.cos(phi)*Math.cos(lat),Math.sin(lat),Math.sin(phi)*Math.cos(lat)).applyAxisAngle(new THREE.Vector3(0,1,0),rotation);
 sun.position.set(5,3.6,-12);sun.target.position.set(0,0,0);sun.intensity=.45;sun.color.set('#eee7f3');Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:.5,far:45});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.008;sun.shadow.bias=-.00004;
 pmrem?.dispose();return {capture,releaseCapture:()=>{skyEnv?.dispose();reflectionGround.geometry.dispose();reflectionGround.material.dispose();},hdr,env,cubeTarget,visibleSky,rotation,radianceScale,skyProfile:twilightProfile,keyIntensity:sun.intensity,keyDirection:sun.position.toArray(),keyLuminance:max,groundKey:{type:'SpotLight',position:[5,3.6,-12],target:[1,0,3],intensity:320,penumbra:1,castsShadow:true},shadowProfile,foregroundFill:{position:[5,3.6,-12],target:[4,0,4],intensity:2500,angle:.25},groundExtinction:'55m start, 240m scale capped at 30%; upper-horizon sky join only at 220-1000m; linear radiance before tone map'};
}
