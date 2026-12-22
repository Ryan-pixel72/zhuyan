import * as THREE from 'three';

// The same unmodified tire vertices determine placement and near-field occlusion.
// No tire deformation, camera offset, floating shadow card or painted patch.
function tires(group){const out=[];group.traverse(o=>{if(o.isMesh&&(Array.isArray(o.material)?o.material:[o.material]).some(m=>m.name==='WEB_WheelTireBump'))out.push(o)});return out;}
function tireBounds(mesh){
 mesh.updateWorldMatrix(true,false);const p=mesh.geometry.getAttribute('position'),index=mesh.geometry.index;
 const used=index?new Set(index.array):Array.from({length:p.count},(_,i)=>i),v=new THREE.Vector3(),lo=new THREE.Vector3(Infinity,Infinity,Infinity),hi=new THREE.Vector3(-Infinity,-Infinity,-Infinity);
 for(const i of used){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);lo.min(v);hi.max(v)}
 return {mesh:mesh.name,parent:mesh.parent?.name,minimum:lo.toArray(),maximum:hi.toArray(),radiusY:(hi.y-lo.y)/2,vertexCount:p.count};
}

export function groundVehicleV08(groups,groundY){
 const report={groundY,method:'Per-LOD rigid translation from actual indexed tire vertices; no vertex or silhouette modification',levels:{}};
 for(const [quality,group] of Object.entries(groups)){
  group.updateWorldMatrix(true,true);const wheelMeshes=tires(group);if(wheelMeshes.length!==4)throw Error(`V08 grounding expects four real tires in ${quality}, found ${wheelMeshes.length}`);
  const before=wheelMeshes.map(tireBounds),worldDelta=groundY-Math.max(...before.map(x=>x.minimum[1]));
  const parentInverse=new THREE.Matrix3();if(group.parent)parentInverse.setFromMatrix4(group.parent.matrixWorld).invert();
  const localDelta=new THREE.Vector3(0,worldDelta,0).applyMatrix3(parentInverse);
  group.position.add(localDelta);group.updateWorldMatrix(true,true);
  const after=wheelMeshes.map(tireBounds).map(x=>({...x,gapMetres:x.minimum[1]-groundY}));
  if(after.some(x=>x.gapMetres>5e-7||x.gapMetres<-.0001))throw Error(`V08 grounding tolerance failed for ${quality}`);
  report.levels[quality]={worldTranslationMetres:[0,worldDelta,0],localTranslation:localDelta.toArray(),before,after};
  group.userData.v08Grounding=report.levels[quality];
 }
 return report;
}

export function inspectGroundContactV08(groups,quality,groundY){
 const group=groups[quality];if(!group)return [];
 return tires(group).map(tireBounds).map(x=>({...x,gapMetres:x.minimum[1]-groundY}));
}

export function createGroundContactV08({renderer,ground,vehicle,groups,getQuality}){
 const resolution=2048,ambientResolution=512,span=8,cameraBelow=.02,heightRange=.8,decay=.022,biasMetres=.00035;
 const targetOptions={type:THREE.HalfFloatType,format:THREE.RGBAFormat,depthBuffer:true,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false};
 const heightTarget=new THREE.WebGLRenderTarget(resolution,resolution,{...targetOptions,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
 const target=new THREE.WebGLRenderTarget(resolution,resolution,{...targetOptions,depthBuffer:false}),scratch=new THREE.WebGLRenderTarget(resolution,resolution,{...targetOptions,depthBuffer:false});
 const ambientTarget=new THREE.WebGLRenderTarget(ambientResolution,ambientResolution,{...targetOptions,depthBuffer:false}),ambientScratch=new THREE.WebGLRenderTarget(ambientResolution,ambientResolution,{...targetOptions,depthBuffer:false});
 heightTarget.texture.name='Visual08_OriginalUnderbodyHeight';target.texture.name='Visual08_GeometryNearContact';scratch.texture.name='Visual08_ContactFilter';ambientTarget.texture.name='Visual08_GeometryHemisphereVisibility';
 const capture=new THREE.Scene(),depthCamera=new THREE.OrthographicCamera(-span/2,span/2,span/2,-span/2,.0001,cameraBelow+heightRange);
 depthCamera.up.set(0,0,-1);
 const groundY={value:ground.position.y};
 const depth=new THREE.MeshDepthMaterial({side:THREE.DoubleSide,depthWrite:true,depthTest:true,blending:THREE.NoBlending});
 depth.onBeforeCompile=s=>{
  s.uniforms.contactGroundY=groundY;
  s.vertexShader='uniform float contactGroundY;varying float vContactHeight;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvContactHeight=(modelMatrix*vec4(transformed,1.)).y-contactGroundY;');
  const fragment='gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );';
  if(!s.fragmentShader.includes(fragment))throw Error('V08 depth shader interface changed');
  s.fragmentShader='varying float vContactHeight;\n'+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace(fragment,`float height=max(vContactHeight,0.);float occlusion=exp(-height/${decay.toFixed(5)});gl_FragColor=vec4(occlusion,height,1.,1.);`);
 };
 depth.customProgramCacheKey=()=> 'v08-ground-contact-exact-height-2';
 const proxies=[];vehicle.traverse(o=>{
  if(!o.isMesh||!o.castShadow)return;
  const proxy=new THREE.Mesh(o.geometry,depth);proxy.matrixAutoUpdate=false;proxy.frustumCulled=false;capture.add(proxy);proxies.push({original:o,proxy});
 });
 if(!proxies.length)throw Error('V08 contact capture requires the loaded original vehicle');
 const filter=new THREE.ShaderMaterial({uniforms:{source:{value:target.texture},direction:{value:new THREE.Vector2()}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D source;uniform vec2 direction;varying vec2 vUv;void main(){gl_FragColor=texture2D(source,vUv)*.5+(texture2D(source,vUv-direction)+texture2D(source,vUv+direction))*.25;}',depthWrite:false,depthTest:false,blending:THREE.NoBlending,toneMapped:false});
 const filterScene=new THREE.Scene(),filterCamera=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),filter);quad.frustumCulled=false;filterScene.add(quad);
 // Cosine-weighted ground-hemisphere visibility queried against the actual
 // upward height field. This retains underbody sky occlusion above the narrow
 // tire contact band; it is not a fixed ellipse or a model-shaped image asset.
 // A 512px low-frequency result is filtered over centimetres; 2048px tire
 // contact remains separate and is never downsampled with this broad term.
 const ambientShader=new THREE.ShaderMaterial({uniforms:{heightField:{value:heightTarget.texture}},vertexShader:filter.vertexShader,fragmentShader:`
 uniform sampler2D heightField;varying vec2 vUv;
 float sampleHeight(int j){if(j==0)return .008;if(j==1)return .020;if(j==2)return .040;if(j==3)return .075;if(j==4)return .125;if(j==5)return .205;if(j==6)return .325;if(j==7)return .50;return .78;}
 void main(){
  float occluded=0.;
  for(int i=0;i<12;i++){
   float u=(float(i)+.5)/12.,slope=sqrt(u/max(1.-u,.001)),angle=float(i)*2.39996323;
   vec2 direction=vec2(cos(angle),sin(angle))*slope;float hit=0.;
   for(int j=0;j<9;j++){
    float height=sampleHeight(j);vec2 uv=vUv+direction*height/${span.toFixed(1)};
    if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)break;
    vec4 field=texture2D(heightField,uv);
    if(field.b>.5&&height>=field.g+.0002){hit=1.;break;}
   }
   occluded+=hit;
  }
  gl_FragColor=vec4(vec3(occluded/12.),1.);
 }`,depthWrite:false,depthTest:false,blending:THREE.NoBlending,toneMapped:false});
 const projection={value:new THREE.Matrix4()},map={value:target.texture},ambientMap={value:ambientTarget.texture},enabled={value:1};
 const attached=new WeakSet();let pose='',updates=0,lastActiveCasters=0;
 function attach(material){
  if(attached.has(material))return;
  const previous=material.onBeforeCompile,previousKey=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,r){
   previous.call(this,shader,r);
   Object.assign(shader.uniforms,{v08ContactProjection:projection,v08ContactMap:map,v08AmbientMap:ambientMap,v08ContactEnabled:enabled});
   shader.vertexShader='uniform mat4 v08ContactProjection;varying vec2 v08ContactUV;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nv08ContactUV=(v08ContactProjection*(modelMatrix*vec4(transformed,1.))).xy*.5+.5;');
   // Correct only this ground receiver. Existing car-material shadow bias is untouched.
   let shadowVertex=THREE.ShaderChunk.shadowmap_vertex;
   for(const kind of ['directional','point','spot']){
    const value=`${kind}LightShadows[ i ].shadowNormalBias`;
    shadowVertex=shadowVertex.split(value).join(`min(${value},${biasMetres.toFixed(6)})`);
   }
   shader.vertexShader=shader.vertexShader.replace('#include <shadowmap_vertex>',shadowVertex);
   // The existing PCSS normalised spotlight bias -.0001 means about 4 cm at
   // a 14.5 m light distance. Bound receiver bias in physical metres instead.
   const oldBias='sc.z+=shadowBias;';
   if(shader.fragmentShader.includes(oldBias))shader.fragmentShader=shader.fragmentShader.replace(oldBias,`float biasReceiverDistance=precisionLinearDepth(sc.z,perspective);float biasPerMetre=perspective?(precisionSpotNearFar.x*precisionSpotNearFar.y/((precisionSpotNearFar.y-precisionSpotNearFar.x)*biasReceiverDistance*biasReceiverDistance)):1./(precisionOrthoNearFar.y-precisionOrthoNearFar.x);float maximumPhysicalBias=${biasMetres.toFixed(6)}*biasPerMetre;sc.z+=clamp(shadowBias,-maximumPhysicalBias,maximumPhysicalBias);`);
   shader.fragmentShader='varying vec2 v08ContactUV;uniform sampler2D v08ContactMap,v08AmbientMap;uniform float v08ContactEnabled;\n'+shader.fragmentShader;
   if(!shader.fragmentShader.includes('#include <aomap_fragment>'))throw Error('V08 contact requires a PBR ground receiver');
   shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
    vec2 v08UV=v08ContactUV;
    float v08Inside=step(0.,v08UV.x)*step(v08UV.x,1.)*step(0.,v08UV.y)*step(v08UV.y,1.);
    float v08NearOcclusion=texture2D(v08ContactMap,v08UV).r;
    float v08BodyOcclusion=texture2D(v08AmbientMap,v08UV).r;
    float v08Visibility=1.-max(.98*v08NearOcclusion,.96*v08BodyOcclusion)*v08Inside*v08ContactEnabled;
    reflectedLight.indirectDiffuse*=v08Visibility;
    reflectedLight.indirectSpecular*=v08Visibility;
   `);
  };
  material.customProgramCacheKey=()=>previousKey+'|v08-physical-ground-contact-hemisphere-3-affine-vertex';
  material.userData.transmissionBoundsUndeformed=true;material.userData.v08GroundContact=true;material.needsUpdate=true;attached.add(material);
 }
 const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
 function update(force=false){
  attach(ground.material);vehicle.updateWorldMatrix(true,true);groundY.value=ground.position.y;
  const key=[getQuality(),groundY.value,...vehicle.matrixWorld.elements].join(',');if(!force&&key===pose)return false;pose=key;
  const center=vehicle.getWorldPosition(new THREE.Vector3());depthCamera.position.set(center.x,groundY.value-cameraBelow,center.z);depthCamera.lookAt(center.x,groundY.value+1,center.z);depthCamera.updateMatrixWorld(true);projection.value.multiplyMatrices(depthCamera.projectionMatrix,depthCamera.matrixWorldInverse);
  lastActiveCasters=0;for(const {original,proxy} of proxies){proxy.visible=visible(original);if(proxy.visible){proxy.matrix.copy(original.matrixWorld);proxy.matrixWorld.copy(original.matrixWorld);lastActiveCasters++;}}
  const previousTarget=renderer.getRenderTarget(),face=renderer.getActiveCubeFace(),level=renderer.getActiveMipmapLevel(),clear=renderer.getClearColor(new THREE.Color()),alpha=renderer.getClearAlpha(),auto=renderer.autoClear,shadows=renderer.shadowMap.enabled;
  try{
   renderer.autoClear=true;renderer.shadowMap.enabled=false;renderer.setClearColor(0x000000,0);renderer.setRenderTarget(heightTarget);renderer.render(capture,depthCamera);
   quad.material=filter;filter.uniforms.source.value=heightTarget.texture;filter.uniforms.direction.value.set(.7/resolution,0);renderer.setRenderTarget(scratch);renderer.render(filterScene,filterCamera);
   filter.uniforms.source.value=scratch.texture;filter.uniforms.direction.value.set(0,.7/resolution);renderer.setRenderTarget(target);renderer.render(filterScene,filterCamera);
   quad.material=ambientShader;renderer.setRenderTarget(ambientTarget);renderer.render(filterScene,filterCamera);
   quad.material=filter;filter.uniforms.source.value=ambientTarget.texture;filter.uniforms.direction.value.set(1.5/ambientResolution,0);renderer.setRenderTarget(ambientScratch);renderer.render(filterScene,filterCamera);
   filter.uniforms.source.value=ambientScratch.texture;filter.uniforms.direction.value.set(0,1.5/ambientResolution);renderer.setRenderTarget(ambientTarget);renderer.render(filterScene,filterCamera);
  }finally{renderer.setRenderTarget(previousTarget,face,level);renderer.setClearColor(clear,alpha);renderer.autoClear=auto;renderer.shadowMap.enabled=shadows;}
  updates++;return true;
 }
 attach(ground.material);
 function samples(points){
  const read=(rt,u,v)=>{const data=new Uint16Array(4);renderer.readRenderTargetPixels(rt,Math.max(0,Math.min(rt.width-1,Math.floor(u*rt.width))),Math.max(0,Math.min(rt.height-1,Math.floor(v*rt.height))),1,1,data);return Array.from(data,THREE.DataUtils.fromHalfFloat)};
  return points.map(p=>{const point=new THREE.Vector3(p.x,ground.position.y,p.z).applyMatrix4(projection.value),u=point.x*.5+.5,v=point.y*.5+.5;return {...p,uv:[u,v],field:read(heightTarget,u,v),near:read(target,u,v)[0],ambient:read(ambientTarget,u,v)[0]}});
 }
 return {update,get updates(){return updates},setEnabled:value=>{enabled.value=value?1:0},samples,audit:()=>({method:'Original geometry height field; exact-height near contact plus cosine-weighted hemisphere visibility for underbody sky occlusion, applied to actual ground PBR indirect lighting. Real directional shadows retain ground-only world-space bias bounds.',resolution,ambientResolution,ambientCosineDirections:12,ambientHeightSteps:9,ambientApproximation:'Upward nearest-surface height field, treated as an occluding column above the measured surface; finite 0.8m height and deterministic hemisphere sampling, not complete ray tracing.',poseUpdatesOnly:true,span,metresPerTexel:span/resolution,heightRange,cameraBelow,decay,biasMetres,updates,activeCasters:lastActiveCasters,floatingReceiver:false,tireVerticesModified:false,groundY:ground.position.y,tires:inspectGroundContactV08(groups,getQuality(),ground.position.y)}),get texture(){return target.texture},get ambientTexture(){return ambientTarget.texture}};
}
