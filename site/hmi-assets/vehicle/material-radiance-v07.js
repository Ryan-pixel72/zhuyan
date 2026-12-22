import * as THREE from 'three';

// Finite world-space photographic sets captured in linear HDR. Reflection-only
// visibility / material light linking is an intentional real-time substitute for
// full light transport. Sources have real positions and parallax, never screen UVs.
const BOX_MIN = [-15, -.004, -15], BOX_MAX = [15, 14.6, 15];
// Geometry ray samples, rather than screen-space guesses, place these sources.
// Hood rays reach x=-15 at y=10.09–10.316,z=-10.322–-6.33. Upper-door
// rays reach the ceiling at (9.082,14.6,-1.868); the lower door sees ground
// at x=2.956 and 5.582. The middle door's x=15,y=.03 ray stays unilluminated.
const EMITTERS = [
  {name:'V07_HoodCurveKey',position:[-15,10.2,-8.4],size:[6.0,1.15],normal:[1,0,0],radiance:2.8,color:'#f4f0ff',edge:.38,profile:1},
  {name:'V07_UpperDoorKey',position:[9.082,14.6,-1.868],size:[3.0,5.5],normal:[0,-1,0],radiance:3.4,color:'#f2edff',edge:.34,profile:1},
  {name:'V07_LowerDoorBounce',position:[4.5,-.0035,-1.0],size:[3.6,7.0],normal:[0,1,0],radiance:.42,baseRadiance:.08,color:'#ece7ff',edge:.55},
  {name:'V07_RearKey',position:[-6.6,7.7,15],size:[9.45,1.95],normal:[0,0,-1],radiance:2.8,color:'#eeeaff',edge:.35,profile:1}
];
const FLAGS = [
  {name:'V07_HoodCurveNegative',position:[-15,9.2,-8.4],size:[6.6,.7],normal:[1,0,0]},
  {name:'V07_UpperDoorNegative',position:[11.1,14.6,-1.868],size:[.7,6.1],normal:[0,-1,0]}
];
// Measured front-wheel reflection rays intersect the finite box at these planes.
// These additional sources belong only to the wheel probe: they must not turn the
// headlight's broad optical window white or wash out the violet paint substrate.
const WHEEL_EMITTERS = [
  {name:'V07_MetalEdge',position:[-15,8.3,5.25],size:[9.8,2.3],normal:[1,0,0],radiance:5.2,color:'#faf8f6',edge:.50,profile:1},
  {name:'V07_WheelBackCut',position:[.06,3.90,15],size:[4.7,4.0],normal:[0,0,-1],radiance:4.3,color:'#faf9f7',edge:.46,profile:1},
  {name:'V07_WheelTopCut',position:[9.10,14.6,2.74],size:[3.5,3.0],normal:[0,-1,0],radiance:4.4,color:'#f1f3ff',edge:.17},
  {name:'V07_WheelRimStrip',position:[15,1.06,-13.2],size:[4.5,1.8],normal:[-1,0,0],radiance:4.8,color:'#f8f6fa',edge:.48,profile:1}
];
const WHEEL_FLAGS = [
  {name:'V07_WheelBackNegative',position:[2.60,3.90,15],size:[1.0,3.8],normal:[0,0,-1]},
  {name:'V07_WheelTopNegative',position:[11.4,14.6,2.74],size:[.75,3.6],normal:[0,-1,0]},
  {name:'V07_WheelRimNegative',position:[15,1.06,-10.9],size:[1.0,1.4],normal:[-1,0,0]}
];
function orient(mesh, normal) {
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(...normal));
}
function makeRig(emitters=EMITTERS,flags=FLAGS,name='Visual07FiniteReflectionSet') {
  const group=new THREE.Group();group.name=name;
  for(const spec of emitters){
    const material=new THREE.MeshBasicMaterial({color:spec.color,side:THREE.FrontSide,depthWrite:true});
    material.userData.transmissionBoundsUndeformed=true;
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{sourceColor:{value:new THREE.Color(spec.color)},sourceRadiance:{value:spec.radiance},sourceBaseRadiance:{value:spec.baseRadiance??.003},sourceEdge:{value:spec.edge},sourceProfile:{value:spec.profile||0}});
      shader.vertexShader='varying vec2 vSourceUV;\n'+shader.vertexShader;
      shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSourceUV=uv;');
      shader.fragmentShader='varying vec2 vSourceUV;uniform vec3 sourceColor;uniform float sourceRadiance,sourceBaseRadiance,sourceEdge,sourceProfile;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`vec2 a=abs(vSourceUV*2.-1.);float mask=(1.-smoothstep(1.-sourceEdge,1.,a.x))*(1.-smoothstep(1.-sourceEdge,1.,a.y));
      // A physical diffuser's centre is slightly brighter than its edges.
      float centre=mix(.68,1.,pow(max(0.,1.-a.x*a.x),.45));
      if(sourceProfile>.5){mask*=exp(-2.2*a.y*a.y-1.1*a.x*a.x);centre=1.;}
      outgoingLight=sourceColor*(sourceBaseRadiance+sourceRadiance*mask*centre);
      #include <opaque_fragment>`);
    };
    material.customProgramCacheKey=()=> 'v07-finite-source-gaussian-4';
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(...spec.size),material);
    mesh.name=spec.name;mesh.position.fromArray(spec.position);orient(mesh,spec.normal);
    mesh.userData.reflectionSource={...spec};group.add(mesh);
  }
  for(const spec of flags){const material=new THREE.MeshBasicMaterial({color:'#030305',side:THREE.FrontSide});material.userData.transmissionBoundsUndeformed=true;
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(...spec.size),material);
    mesh.name=spec.name;mesh.position.fromArray(spec.position);orient(mesh,spec.normal);group.add(mesh);}
  return group;
}
function sampleCubeRadiance(renderer,target){
  const pixels=new Uint16Array(target.width*target.height*4), values=[];let minimum=Infinity,maximum=0,sum=0,count=0;
  const faceStats=[];
  for(let face=0;face<6;face++){
    renderer.readRenderTargetPixels(target,0,0,target.width,target.height,pixels,face);
    let faceMax=0,faceSum=0,faceCount=0;
    for(let i=0;i<pixels.length;i+=64){const r=THREE.DataUtils.fromHalfFloat(pixels[i]),g=THREE.DataUtils.fromHalfFloat(pixels[i+1]),b=THREE.DataUtils.fromHalfFloat(pixels[i+2]);
      const y=.2126*r+.7152*g+.0722*b;if(!Number.isFinite(y))continue;
      values.push(y);minimum=Math.min(minimum,y);maximum=Math.max(maximum,y);sum+=y;count++;faceMax=Math.max(faceMax,y);faceSum+=y;faceCount++;
    }
    faceStats.push({face,maximum:faceMax,mean:faceSum/faceCount});
  }
  values.sort((a,b)=>a-b);const q=p=>values[Math.min(values.length-1,Math.floor(values.length*p))];
  return {colorSpace:'linear-sRGB',sampledPixels:count,min:minimum,p01:q(.01),median:q(.5),p99:q(.99),p999:q(.999),max:maximum,mean:sum/count,faceStats};
}

/** capture is the existing dusk scene including its sky, real ground and keys. */
export function buildMaterialRadiance({renderer,scene,capture,probePosition=[0,.8,0],includeVisible=false,resolution=1024}){
  if(!capture?.isScene)throw new Error('V07 reflection build requires the retained dusk capture scene');
  // Keep the original scene/sky and its already-built glass probe untouched.
  // Only this new material probe excludes the old overlapping broad softboxes.
  const legacy=capture.getObjectByName('WorldPhotographyDiffusers');
  const excludedLegacySources=legacy?legacy.children.map(o=>o.name):[];
  if(legacy)legacy.removeFromParent();
  const rig=makeRig();capture.add(rig);
  const visibleRig=includeVisible?rig.clone(true):null;if(visibleRig)scene.add(visibleRig);
  const target=new THREE.WebGLCubeRenderTarget(resolution,{type:THREE.HalfFloatType});
  target.texture.colorSpace=THREE.LinearSRGBColorSpace;
  const camera=new THREE.CubeCamera(.1,30000,target);camera.position.fromArray(probePosition);
  const previousTarget=renderer.getRenderTarget(),previousShadowAuto=renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate=false;camera.update(renderer,capture);
  const radiance=sampleCubeRadiance(renderer,target);
  const pmrem=new THREE.PMREMGenerator(renderer);const filtered=pmrem.fromCubemap(target.texture);
  // A second material-linked probe is part of this same scene, not another look
  // candidate. Reusing the capture target keeps transient GPU memory bounded.
  const wheelRig=makeRig(WHEEL_EMITTERS,WHEEL_FLAGS,'Visual07WheelReflectionSet');capture.add(wheelRig);
  if(visibleRig)visibleRig.add(wheelRig.clone(true));
  camera.update(renderer,capture);const wheelRadiance=sampleCubeRadiance(renderer,target);
  const wheelFiltered=pmrem.fromCubemap(target.texture);pmrem.dispose();
  renderer.setRenderTarget(previousTarget);renderer.shadowMap.autoUpdate=previousShadowAuto;
  const probe={texture:filtered.texture,position:new THREE.Vector3(...probePosition),boxMin:new THREE.Vector3(...BOX_MIN),boxMax:new THREE.Vector3(...BOX_MAX)};
  const wheelProbe={...probe,texture:wheelFiltered.texture};
  return {...probe,probe,wheelProbe,rig:visibleRig,captureRig:rig,wheelCaptureRig:wheelRig,renderTarget:filtered,wheelRenderTarget:wheelFiltered,cubeTarget:target,
    audit:{version:'v07-ray-calibrated-material-reflection-set-4',probePosition,boxMin:BOX_MIN,boxMax:BOX_MAX,cubeResolution:resolution,emitters:EMITTERS,negativeFlags:FLAGS,excludedLegacySources,radiance,wheelEmitters:WHEEL_EMITTERS,wheelNegativeFlags:WHEEL_FLAGS,wheelRadiance,
      sourceVisibility:includeVisible?'finite source geometry visible in scene and captured probes':'world-fixed finite reflection-only photographic emitters; visible sky remains original; not full light-transport consistency',
      materialLightLinking:'Base probe for paint/optical materials; wheel probe adds three ray-aligned finite sources and negative flags only for wheel/brake metal',
      parallax:'Box-projected specular direction; emitters lie on corresponding box planes; diffuse irradiance remains angular',
      limitations:'Single local probe; no vehicle self-reflection or dynamic occluders. Distant sky inside the local probe is approximately projected.'}};
}

/** Compose after an existing material's shader hook, before per-mesh seam clones. */
export function installMaterialProbe(material,probe){
  if(!probe?.texture)throw new Error('V07 local reflection probe missing');
  const previous=material.onBeforeCompile,previousKey=material.customProgramCacheKey.call(material);
  material.envMap=probe.texture;material.envMapIntensity=1;
  material.onBeforeCompile=function(shader,renderer){
    previous.call(this,shader,renderer);
    Object.assign(shader.uniforms,{v07ProbePosition:{value:probe.position},v07ProbeMin:{value:probe.boxMin},v07ProbeMax:{value:probe.boxMax},v07ProbeEnabled:this.userData.visual07ProbeEnabled});
    shader.vertexShader='varying vec3 v07ReflectionWorldPosition;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nv07ReflectionWorldPosition=(modelMatrix*vec4(transformed,1.)).xyz;');
    shader.fragmentShader=`varying vec3 v07ReflectionWorldPosition;uniform vec3 v07ProbePosition,v07ProbeMin,v07ProbeMax;uniform float v07ProbeEnabled;
    vec3 v07BoxDirection(vec3 direction){
      if(v07ProbeEnabled<.5)return direction;
      vec3 safeDirection=sign(direction+vec3(1e-12))*max(abs(direction),vec3(1e-6));
      vec3 farPlane=mix(v07ProbeMin,v07ProbeMax,step(vec3(0.),safeDirection));
      vec3 distances=(farPlane-v07ReflectionWorldPosition)/safeDirection;
      float hit=max(0.,min(min(distances.x,distances.y),distances.z));
      return normalize(v07ReflectionWorldPosition+direction*hit-v07ProbePosition);
    }\n`+shader.fragmentShader;
    const chunk=THREE.ShaderChunk.envmap_physical_pars_fragment;
    let patched=chunk.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );','reflectVec = v07BoxDirection( inverseTransformDirection( reflectVec, viewMatrix ) );');
    if(material.userData.visual09Wheel){
      const sample='vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );';
      if(!patched.includes(sample))throw new Error('Missing wheel radiance sampling hook');
      // Integrate the PMREM lobe over the rectangular pixel footprint where
      // reflection direction changes faster than the material's own lobe width.
      // Smooth faces keep one fetch. Four Gauss nodes integrate bevel gradients
      // without moving a highlight off its original surface.
      patched=patched.replace(sample,`
        vec3 ray=envMapRotation*reflectVec;
        vec3 dx=dFdx(ray),dy=dFdy(ray);
        float spread=max(dot(dx,dx),dot(dy,dy));
        vec4 envMapColor;
        if(spread>pow(max(.025,roughness*roughness),2.)){
          vec3 a=.28867513*(dx+dy),b=.28867513*(dx-dy);
          envMapColor=.25*(textureCubeUV(envMap,normalize(ray+a),roughness)
            +textureCubeUV(envMap,normalize(ray-a),roughness)
            +textureCubeUV(envMap,normalize(ray+b),roughness)
            +textureCubeUV(envMap,normalize(ray-b),roughness));
        }else{envMapColor=textureCubeUV(envMap,ray,roughness);}
      `);
    }
    if(patched===chunk)throw new Error('V07 requires the inspected Three r180 IBL direction chunk');
    shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',patched);
  };
  material.customProgramCacheKey=()=>`${previousKey}|v07-finite-parallax-probe-1`;
  material.userData={...material.userData,visual07ProbeEnabled:{value:1},visual07Reflection:{kind:'finite-world-HDR-PMREM',boxMin:probe.boxMin.toArray(),boxMax:probe.boxMax.toArray(),position:probe.position.toArray()}};
  material.needsUpdate=true;return material;
}
