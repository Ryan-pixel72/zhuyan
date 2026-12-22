import {loadPreparedSeams} from './seam-material-v05.js';
import {loadPreparedLighting} from './prepared-lighting.js?v=vehicle-startup-1';
import {prepareTailOpticsV09} from './tail-optics-v09.js?v=vehicle-startup-1';
import {prepareSideWindowsV09 as prepareSideWindowsV08,finishSideWindowsV09 as finishSideWindowsV08} from './side-window-v09.js';
import {groundVehicleV08,createGroundContactV08} from './contact-v08.js';
import {prepareHeadlightOpticsV10 as prepareHeadlightOpticsV09,setHeadlightOpticsDiagnostics,updateHeadlightOpticsV10 as updateHeadlightOpticsV09,configureHeadlightOpticsV10 as configureHeadlightOpticsV09} from './headlight-optics-v10.js?v=vehicle-startup-1';
import {buildMaterialRadianceV10 as buildMaterialRadiance,installMaterialProbeV10 as installMaterialProbe} from './material-radiance-v10.js?v=overhead-silver-1';
import {createMultilayerPaintV09 as createMultilayerPaint} from './multilayer-paint-v09.js';
import {loadWheelReflectionAtlas,prepareWheelMaterialsV07,exportWheelVisibilityV07} from './wheel-materials-v07.js?v=vehicle-startup-1';
import {prepareWheelMaterialsV09} from './wheel-materials-v09.js?v=vehicle-startup-1';
import {installMetricBump} from './metric-bump.js';
import {prepareSeamMaterial} from './seam-material-v09.js';
import {loadVehicleLightDetail,loadWheelDetailTexture} from './material-textures.js?v=vehicle-startup-1';
import {createVehicleAssetCache} from './vehicle-asset-cache.js?v=vehicle-startup-1';
import {materialContextKey,rebuildPartMaterial} from './part-materials.js?v=vehicle-startup-1';
import {installWindshieldEdgeFinish} from './windshield-finish-v06.js';
import {repairWindshieldNormals} from './windshield-normals.js';
import {makeSurfaceAntialias} from './surface-antialias.js';
import {tuneWheelMaterial} from './wheel-materials.js';
import {installDusk} from './dusk-environment.js';
import {makeGround} from './ground-material.js';
import * as THREE from 'three';
import {loadApprovedSky,loadApprovedVehicle,loadOriginalVehicle} from './approved-vehicle-assets.js';
import {hasCachedVehicleAssets,requireActive} from './vehicle-download-v4.js';
import {cancelVehicleTransfer,readVehicleStartupProgress,loadVehicleOptics} from './vehicle-transfer-runtime-v5.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';

// World-space footprints on the overhead studio floor. Their origins come from
// the actual left/right LED meshes; camera motion never moves the beams.
function installOverviewFloor(ground,group,finish,headlights,daylight){
  const bounds=[new THREE.Box3(),new THREE.Box3()],point=new THREE.Vector3();
  group.updateWorldMatrix(true,true);
  group.traverse(mesh=>{
    if(!mesh.isMesh || ![].concat(mesh.material).some(m=>m.userData.web_role==='headlight_led'))return;
    const positions=mesh.geometry.getAttribute('position');
    for(let i=0;i<positions.count;i++){
      point.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);
      bounds[Number(point.x>0)].expandByPoint(point);
    }
  });
  if(bounds.some(box=>box.isEmpty()))throw Error('无法定位原车左右前大灯');
  const origins=bounds.map(box=>{
    const center=box.getCenter(new THREE.Vector3());
    return new THREE.Vector2(center.x,box.max.z);
  });
  const mat=ground.material,prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  // Scene-linear radiance for #e3e9f7 after the renderer's shared AgX resolve
  // at 1.3 exposure. This keeps the ground in the same pipeline as the car.
  const daylightFloor={value:new THREE.Vector3(1.618,1.992,4.752)};
  mat.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer);
    Object.assign(shader.uniforms,{overviewFinish:finish,overviewBeam:headlights,overviewDaylight:daylight,overviewDaylightFloor:daylightFloor,overviewLampOrigins:{value:origins}});
    shader.fragmentShader=`uniform float overviewFinish,overviewBeam,overviewDaylight;
      uniform vec3 overviewDaylightFloor;
      uniform vec2 overviewLampOrigins[2];
      float lowBeamPool(vec2 p,float side){
        // The projector's narrow centre sits outboard of the LED strip centroid.
        // Its brightest throw lands ahead of the bumper; the wide spill overlaps
        // the opposite lamp softly between the two nearly parallel axes.
        float forward=p.y;
        float axis=side*(.114+.014*max(forward,0.));
        float spread=clamp(1.+.126*forward,.70,1.65);
        vec2 offset=vec2((p.x-axis)/spread,forward-1.475);
        float aperture=smoothstep(.05,1.3,forward);
        vec2 core=offset/vec2(mix(.047,.096,aperture),.865);
        vec2 shoulder=offset/vec2(.309,.882);
        vec2 spill=offset/vec2(1.166,2.5);
        return smoothstep(-1.8,-.65,forward)*(
          mix(.44,.346,aperture)*exp(-.5*dot(core,core))+
          .385*exp(-.5*dot(shoulder,shoulder))+
          .070*exp(-.5*dot(spill,spill)));
      }
    `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
      if(overviewFinish>0.){
        float pool=lowBeamPool(vGroundWorld.xz-overviewLampOrigins[0],-1.)+
                   lowBeamPool(vGroundWorld.xz-overviewLampOrigins[1],1.);
        vec3 nightFloor=vec3(.0035)+vec3(.080,.084,.090)*overviewBeam*pool;
        vec3 dayFloor=overviewDaylightFloor+vec3(.55,.52,.47)*overviewBeam*pool;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(nightFloor,dayFloor,overviewDaylight),overviewFinish);
      }
      #include <tonemapping_fragment>`);
  };
  mat.customProgramCacheKey=()=>key+'|overhead-floor-daylight-2';
  mat.needsUpdate=true;
}

export async function createVehicleRenderer({canvas, invalidate, signal, createAccessMotion, onLoadStatus, onFirstFrame}) {
  let presented=false;
  const overheadFinish={value:0},overheadDaylight={value:0};
  const pipelineAudit={textures:[],glassScale:[]};
  const quality='MEDIUM',groups={},emissive=[],paints=[],glasses=[];
  let assetInfo={},visual07Radiance=null;
  const context = canvas.getContext('webgl2', { alpha:true, depth:true, antialias:true, preserveDrawingBuffer:true, powerPreference:'high-performance' });
  if (!context || context.getParameter(context.MAX_TEXTURE_SIZE) < 8192 ||
      !(context.getExtension('EXT_color_buffer_float') || context.getExtension('EXT_color_buffer_half_float'))) {
    cancelVehicleTransfer();
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    const error = new Error('当前浏览器设备无法运行原版实时 3D');
    error.code = 'vehicle-gpu-unavailable';
    throw error;
  }
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true,invariantPosition:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.AgXToneMapping;renderer.toneMappingExposure=1.3;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.info.autoReset=false;
renderer.reuseTransmissionColor=true;
// V09: audited undeformed opaque geometry avoids hidden expensive optical/PBR
// shading, with the full original geometry, 4x MSAA and all material layers.
renderer.transmissionOpaquePrepass=true;
renderer.transmissionExteriorOnly=true;
renderer.finalLinearTransmissionComposite=true;
renderer.partialTransmissionMipmaps=true;
const surfaceAntialias=makeSurfaceAntialias(renderer);
const scene=new THREE.Scene();const horizon=new THREE.Color('#90778f');scene.fog=new THREE.Fog(horizon,45,240);
const camera=new THREE.PerspectiveCamera(10,1,5,10000);
const vehicleRoot=new THREE.Group();vehicleRoot.name='VehicleRoot';scene.add(vehicleRoot);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(3000,3000),makeGround());ground.rotation.x=-Math.PI/2;ground.position.y=-.004;ground.receiveShadow=true;scene.add(ground);
const sun=new THREE.DirectionalLight('#ffdfd0',1.0);sun.position.set(8,4.5,3);sun.target.position.set(0,.3,0);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:30});sun.shadow.bias=-.00008;sun.shadow.normalBias=.015;sun.shadow.radius=2;scene.add(sun,sun.target);
RectAreaLightUniformsLib.init();const rig=new THREE.Group();rig.name='PhotographyFill';scene.add(rig);
function setFillPower(power){const fill=rig.getObjectByName('Fill');fill.intensity=power;fill.visible=power!==0;}
function area(name,color,power,w,h,pos,target){const l=new THREE.RectAreaLight(color,power,w,h);l.name=name;l.visible=power!==0;l.position.fromArray(pos);l.lookAt(new THREE.Vector3(...target));rig.add(l);return l}
area('Key','#ddd6ff',0,4,.8,[-2,7,3],[0,.7,0]);area('Fill','#ffd7e5',0,4,2,[-4,5,4],[0,.7,0]);area('Rim','#cfc4ff',0,4,.7,[-3,7,-4],[0,.7,0]);

// Visual08: indexed tire placement and actual-ground contact receiver.
let contactV08=null,contactUpdates=0;
function updateContact(){if(contactV08?.update())contactUpdates=contactV08.updates;}

async function environment() {
  // Both paths use the original lighting. A cold visitor no longer has to
  // download the optional large lighting cache before seeing the live frame.
  const probeFiles = ['env', 'base', 'wheel', 'paint'].map(key => `ibl-${key}.f16.gz`);
  const prepared = hasCachedVehicleAssets(probeFiles).then(cached =>
    cached ? loadPreparedLighting(signal).catch(() => null) : null);
  const [hdr, cached] = await Promise.all([loadApprovedSky(signal), prepared]);
  requireActive(signal);
  const installed = await installDusk({ renderer, scene, ground, sun, hdr, rotation: 0, preparedEnvironment: cached?.environment });
  visual07Radiance = cached ?? buildMaterialRadiance({ renderer, scene, capture: installed.capture });
  installed.releaseCapture();
  performance.mark(cached ? 'hmi-vehicle-probes-cached' : 'hmi-vehicle-probes-generated');
  pipelineAudit.visual07Radiance = visual07Radiance.audit;
  ground.material.userData.transmissionBoundsUndeformed = true;
  pipelineAudit.environment = {
    diffusers: 'five finite world-space radiance panels aligned to hood, windshield edges and body curvature; same visible and PMREM geometry',
    clouds: 'world-direction thin stratus; shared art-directed HDR radiance for visible sky and PMREM',
    source: 'qwantani_dusk_2_puresky',
    rotation: installed.rotation,
    radianceScale: installed.radianceScale,
    skyProfile: installed.skyProfile,
    keyIntensity: installed.keyIntensity,
    keyDirection: installed.keyDirection,
    keyLuminance: installed.keyLuminance,
    groundExtinction: installed.groundExtinction,
    groundKey: installed.groundKey,
    foregroundFill: installed.foregroundFill,
    shadowProfile: installed.shadowProfile,
  };
  pipelineAudit.groundTextures = {
    map: ground.material.map.colorSpace,
    roughnessMap: ground.material.roughnessMap.colorSpace,
    bumpMap: ground.material.bumpMap.colorSpace,
  };
  return installed;
}
function tuneMaterial(m,mesh){for(const slot of ['map','emissiveMap','normalMap','roughnessMap','metalnessMap','aoMap']){if(m[slot])pipelineAudit.textures.push({material:m.name,slot,colorSpace:m[slot].colorSpace,expected:['map','emissiveMap'].includes(slot)?'srgb':''})}
const role=m.userData.web_role||m.name.replace('WEB_','');const rebuilt=rebuildPartMaterial(m,mesh);let n=rebuilt||m;
if(rebuilt){}
else if(role==='paint'||m.name==='WEB_CarPaint'){n=createMultilayerPaint(m,mesh);paints.push(n)}
else if(role==='window'||/GlassWindsTexture|GlassClear/.test(m.name)){n=new THREE.MeshPhysicalMaterial({name:m.name,color:new THREE.Color('#ffffff'),metalness:0,roughness:.11,specularIntensity:.6,envMapIntensity:.7,transmission:1.0,ior:1.46,thickness:.006,attenuationColor:new THREE.Color('#263343'),attenuationDistance:.004,side:THREE.FrontSide});n.depthWrite=true;n.userData={...m.userData};glasses.push(n)}
else if(role==='lamp_glass'){n.transparent=false;n.depthWrite=true;n.side=THREE.FrontSide;n.transmission=.85;n.roughness=.06}
if(role==='emissive'||/Emissive/.test(m.name)){n.emissiveIntensity=0;emissive.push(n)}
if(!rebuilt){installWindshieldEdgeFinish(n,mesh);tuneWheelMaterial(n);if(n.userData.precisionSurface)n.userData.transmissionBoundsUndeformed=true}else installMetricBump(n);
finishSideWindowsV08(n,mesh);
if(/^WEB_int/i.test(n.name)){n.envMapIntensity=.3;if(n.color)n.color.multiplyScalar(.55)}
if(!['window','lamp_glass'].includes(role))n.side=THREE.FrontSide;
if(n.map)n.map.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return n}
async function model(){
  const t=performance.now();
  const rawAsset=createVehicleAssetCache(signal);
  const modelDownload=loadApprovedVehicle(signal);
  const optics=loadVehicleOptics(signal).catch(error=>{
    // Navigation may abort the model before readAsset ever consumes optics.
    // The model and texture promises already propagate that cancellation.
    if (signal.aborted) return null;
    console.warn('正在重新读取原始光学数据',error);
    return null;
  });
  const readAsset=async(name,format)=>{
    if(format==='arrayBuffer')return rawAsset(name,format);
    return (await optics)?.[name] ?? rawAsset(name,format);
  };
  readAsset('lamp-depth-MEDIUM.bin','arrayBuffer').catch(()=>{});
  const stageTexture = texture => {
    requireActive(signal);
    renderer.initTexture(texture);
  };
  const [loaded,seams]=await Promise.all([
    modelDownload,
    loadPreparedSeams(signal).catch(()=>null),
    loadWheelDetailTexture(signal).then(stageTexture),
    loadWheelReflectionAtlas(signal).then(stageTexture)
  ]);
  requireActive(signal);
  performance.mark('hmi-vehicle-original-model-decoded');
  try {
    return await prepareModel(loaded.gltf,seams,loaded.packed ? readAsset : rawAsset,t);
  } catch (error) {
    requireActive(signal);
    if(!loaded.packed)throw error;
    console.warn('原版车辆准备使用备用源文件',error);
    vehicleRoot.remove(loaded.gltf.scene);
    loaded.gltf.scene.traverse(object=>{
      object.geometry?.dispose();
      for(const material of [].concat(object.material||[]))material.dispose();
    });
    for(const key of Object.keys(groups))delete groups[key];
    paints.length=emissive.length=glasses.length=0;
    pipelineAudit.textures.length=pipelineAudit.glassScale.length=0;
    return prepareModel(await loadOriginalVehicle(signal),seams,rawAsset,t);
  }
}

async function prepareModel(gltf,seams,readAsset,t){
  await loadVehicleLightDetail(gltf.scene);
  const setWheelMaterials=async()=>{
    pipelineAudit.wheelMaterialsV07=await prepareWheelMaterialsV07(gltf.scene,readAsset);
    pipelineAudit.wheelMaterialsV09=await prepareWheelMaterialsV09(gltf.scene,readAsset);
    performance.mark('hmi-vehicle-original-wheels-ready');
  };
  const preparation=await Promise.allSettled([
    prepareHeadlightOpticsV09(gltf.scene,readAsset),
    prepareTailOpticsV09(gltf.scene,readAsset),
    setWheelMaterials()
  ]);
  requireActive(signal);
  for(const result of preparation)if(result.status==='rejected')throw result.reason;
  performance.mark('hmi-vehicle-original-materials-ready');
  const [headlights,taillights]=preparation.map(result=>result.value);
  pipelineAudit.headlightOpticsV09=headlights;
  pipelineAudit.tailOpticsV09=taillights;
  pipelineAudit.sideWindowsV08=prepareSideWindowsV08(gltf.scene);const materialCache=new Map();gltf.scene.traverse(o=>{if(o.name==='LOD_MEDIUM')groups.MEDIUM=o;if(o.name==='LOD_LOW')groups.LOW=o;if(o.isMesh){repairWindshieldNormals(o);const mats=Array.isArray(o.material)?o.material:[o.material];const tuned=mats.map(m=>{const key=materialContextKey(m,o);if(!materialCache.has(key))materialCache.set(key,tuneMaterial(m,o));const base=materialCache.get(key),isolated=prepareSeamMaterial(o,base,seams);if(isolated!==base)paints.push(isolated);return isolated});o.material=Array.isArray(o.material)?tuned:tuned[0];o.castShadow=!tuned.some(m=>m.transmission>.1);o.receiveShadow=true;o.frustumCulled=true;if(tuned.some(m=>m.transmission>.1)){o.updateWorldMatrix(true,false);const scale=o.getWorldScale(new THREE.Vector3());for(const mat of tuned){if(mat.userData.web_role==='window'){const metres=mat.userData.worldThicknessMetres??.006;mat.thickness=metres/Math.abs(scale.x);mat.userData.worldThicknessMetres=metres}}pipelineAudit.glassScale.push({name:o.name,scale:scale.toArray(),windowLocalThickness:tuned.filter(m=>m.userData.web_role==='window').map(m=>m.thickness)})}}});vehicleRoot.add(gltf.scene);pipelineAudit.groundingV08=groundVehicleV08(groups,ground.position.y);if(groups.LOW)groups.LOW.visible=false;groups.MEDIUM.visible=true;const box=new THREE.Box3().setFromObject(groups.MEDIUM);assetInfo={loadMilliseconds:Math.round(performance.now()-t),bounds:{min:box.min.toArray(),max:box.max.toArray()},geometries:renderer.info.memory.geometries,materials:materialCache.size,animations:gltf.animations.length,qualityLevels:Object.keys(groups)};return gltf}

  function dispose(){
    const geometries=new Set(), materials=new Set(), textures=new Set();
    scene.traverse(object=>{
      if(object.geometry)geometries.add(object.geometry);
      for(const material of [].concat(object.material||[])){
        materials.add(material);
        for(const value of Object.values(material))if(value?.isTexture)textures.add(value);
      }
    });
    for(const item of [...geometries,...materials,...textures])item.dispose();
    visual07Radiance?.dispose?.();renderer.dispose();renderer.forceContextLoss();
  }
  function reportProgress() {
    if (signal.aborted) return;
    const {loaded, total} = readVehicleStartupProgress();
    onLoadStatus?.(loaded < total
      ? `正在下载 3D ${(loaded / 1000000).toFixed(1)} / ${(total / 1000000).toFixed(1)} MB`
      : '正在解码车模和原版灯光…');
  }
  reportProgress();
  const progressTimer = setInterval(reportProgress, 500);
  try{
    const initialized=await Promise.allSettled([environment(),model()]);
  for(const part of initialized)if(part.status==='rejected')throw part.reason;
  onLoadStatus?.('正在绘制实时 3D…');
  performance.mark('hmi-vehicle-original-environment-ready');
  const seenV07=new Set();vehicleRoot.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])if(!seenV07.has(m)&&(m.userData.visual07Material||m.userData.v07PartMaterial)){seenV07.add(m);installMaterialProbe(m,(m.userData.v07PartMaterial&&m.metalness===1)?visual07Radiance.wheelProbe:visual07Radiance.probe,overheadFinish)}else if(m.userData.v07Material){m.envMap=m.userData.web_role==='headlight_outer_cover'?scene.environment:visual07Radiance.texture;m.needsUpdate=true}});pipelineAudit.headlightRigV09=configureHeadlightOpticsV09({renderer,vehicle:vehicleRoot,sun,scene});contactV08=createGroundContactV08({renderer,ground,vehicle:vehicleRoot,groups,getQuality:()=>quality});updateContact();
    requireActive(signal);
  }catch(error){cancelVehicleTransfer();dispose();throw error;}
  finally{clearInterval(progressTimer);}
  const access=createAccessMotion(groups);
  const beam={value:0};
  installOverviewFloor(ground,groups.MEDIUM,overheadFinish,beam,overheadDaylight);
  let lampProgress=0,beamProgress=0,beamTarget=false,lastLampTime=performance.now();
  const fade=t=>t*t*(3-2*t);
  function advanceLamps(now){
    const step=Math.max(0,Math.min(64,now-lastLampTime))/430;
    lastLampTime=now;
    const advance=(t,on)=>on?Math.min(1,t+step):Math.max(0,t-step);
    lampProgress=advance(lampProgress,lastLight);
    beamProgress=advance(beamProgress,beamTarget);
    const intensity=fade(lampProgress);
    for(const m of emissive)m.emissiveIntensity=(m.userData.onEmission??3)*intensity;
    beam.value=fade(beamProgress);
    return lampProgress!==Number(lastLight)||beamProgress!==Number(beamTarget);
  }
  const silver=new THREE.Color('#858b94'),daylightSilver=new THREE.Color('#bcc5d2');
  const finishes=[...new Set(paints)].map(material=>({
    material,home:material.color.clone(),roughness:material.roughness,coat:material.clearcoatRoughness
  }));
  function updatePaint(top,daylight){
    if(overheadFinish.value===top && overheadDaylight.value===daylight)return;
    overheadFinish.value=top;
    overheadDaylight.value=daylight;
    for(const {material,home,roughness,coat} of finishes){
      material.color.lerpColors(home,daylight===1 ? daylightSilver : silver,top);
      material.roughness=THREE.MathUtils.lerp(roughness,.32,top);
      material.clearcoatRoughness=THREE.MathUtils.lerp(coat,.15,top);
    }
  }
  // Shadow maps update on demand. Seed them on the first vehicle draw, after the probes and rig are ready.
  renderer.shadowMap.needsUpdate=true;
  const pivot=new THREE.Vector3(),direction=new THREE.Spherical();
  const homeRadius=Math.hypot(16.682194,-.043,16.893775);
  const homeYaw=Math.atan2(16.682194,16.893775),homePolar=Math.acos(-.043/homeRadius);
  let lastFrameKey=null;
  let yaw=0,pitch=0,pendingYaw=0,pendingPitch=0,aspect=1,topWeight=0,lastLight,ended=false;
  return {
    // Seed the live camera from the last presented turntable frame, before the first draw.
    setOrbitYaw(angle){
      yaw=angle;
      pendingYaw=0;
    },
    setVehicleState(state){
      access.setTargets(state);
      const {lights}=state;
      const on=lights.lowBeam||lights.highBeam||lights.position;
      const litBeam=lights.lowBeam||lights.highBeam;
      if(lastLight===on && beamTarget===litBeam)return;
      lastLight=on;beamTarget=litBeam;lastLampTime=performance.now();
      invalidate();
    },
    setPointer(p){
      if(!p.dragging||topWeight>.999)return;
      pendingYaw-=Math.PI*p.deltaX*aspect;pendingPitch-=Math.PI*p.deltaY;
    },
    render(frame){
      if(ended||!frame.present||!frame.panes.vehicle.opacity)return;
      const pane=frame.panes.vehicle,top=frame.camera.topWeight;
      aspect=pane.width/pane.height;topWeight=top;
      const scale=frame.display.scale;
      const w=Math.max(1,Math.round(pane.width*scale)),h=Math.max(1,Math.round(pane.height*scale));
      // Keep the buffer during the split animation; CSS scales it. Reallocate once at rest.
      if(frame.settled||canvas.dataset.sized!=='true'){
        // Small embedded screens otherwise hand a crisp still to a half-density
        // WebGL buffer. Use native pixels within the existing desktop budget.
        const ratio=Math.min(frame.display.pixelRatio || devicePixelRatio,Math.max(1.5,Math.min(3,1440/Math.max(w,h))));
        if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio);
        if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setSize(w,h,false);
        canvas.dataset.sized='true';
      }
      const step=.14;
      yaw+=pendingYaw*step;pitch+=pendingPitch*step;pendingYaw*=1-step;pendingPitch*=1-step;
      pitch=THREE.MathUtils.clamp(pitch,.025-homePolar,Math.PI*.505-homePolar);
      const polar=THREE.MathUtils.lerp(homePolar+pitch,.035,top);
      direction.set(homeRadius,polar,THREE.MathUtils.lerp(homeYaw,Math.PI,top)+yaw*(1-top));
      pivot.set(0,THREE.MathUtils.lerp(1.143,.58,top),0);
      camera.position.setFromSpherical(direction).add(pivot);camera.lookAt(pivot);camera.aspect=aspect;
      // Sketch three-pane composition: a 600 px car in the 628 x 980 vehicle pane.
      camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(THREE.MathUtils.lerp(36/120*homeRadius,4.94,top)/(2*homeRadius*aspect)));
      camera.updateProjectionMatrix();
      camera.projectionMatrix.elements[8]=-2*.02383937*frame.weights.single;
      camera.projectionMatrix.elements[9]=-2*.03145617*aspect*(1-top);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      const motion=access.advance(performance.now());
      if(motion.changed){
        renderer.shadowMap.needsUpdate=true;
        if(!motion.moving)contactV08.update(true);
      }
      // A returning settings/app surface may expose the identical preserved buffer.
      const lampsMoving=advanceLamps(performance.now());
      const daylight=Number(frame.theme==='light' && top>0);
      const frameKey=[w,h,daylight,canvas.width,canvas.height,yaw,pitch,top,frame.weights.single,lastLight,lampProgress,beamProgress].join(',');
      if(frameKey===lastFrameKey && !lampsMoving && !motion.changed && !motion.moving && !renderer.shadowMap.needsUpdate)return;
      lastFrameKey=frameKey;
      updatePaint(top,daylight);
      updateHeadlightOpticsV09(camera);renderer.render(scene,camera);surfaceAntialias.render();
      if(!presented && !renderer.getContext().isContextLost()){
        presented=true;
        canvas.dataset.vehicleSource='approved';
        onFirstFrame?.();
      }
      if(lampsMoving||motion.moving||Math.abs(pendingYaw)+Math.abs(pendingPitch)>.00008)invalidate();
    },
    dispose(){if(!ended){ended=true;dispose();}}
  };
}
