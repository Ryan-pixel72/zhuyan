import * as THREE from 'three';
import {installGuideSection} from './headlight-guide-v10.js';
import {installExitPupil} from './headlight-exit-pupil-v10.js';
const referenceTrace=new URLSearchParams(location.search).has('opticalReference');
import {prepareHeadlightOpticsV09,rebuildHeadlightV09,configureHeadlightOpticsV09,updateHeadlightOpticsV09,setHeadlightOpticsDiagnostics as diagnosticsV09} from './headlight-optics-v09.js?v=vehicle-startup-1';
import {buildLayeredLampContextV10} from './headlight-bvh-v10.js';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// One current B, active on the current page. The unchanged V09 material is the A path.
// The new path starts at the actual rasterized outer-cover entry point and
// carries that same ray through all real source interfaces and reflector hits.
const prepared=new WeakMap(),contexts=new WeakMap(),updaters=[],guides=[],coverRecords=[];let diagnosticCamera=null;
const controls={events:{value:64},enclosure:{value:1},enabled:{value:1},diagnostic:{value:0},layers:{value:new THREE.Vector4(1,1,1,1)},housing:{value:1},ledEmission:{value:0},ledColour:{value:new THREE.Color('#f3f5ff')}};
const LIMITS={steps:512,events:64,epsilonMetres:.000002,maxDistanceMetres:2.5};
function groupOf(mesh){for(let p=mesh;p;p=p.parent)if(/^(MEDIUM|LOW)__Headlights$/.test(p.name))return p;return null;}

export async function prepareHeadlightOpticsV10(root, readAsset = readVehicleAsset){
 if(prepared.has(root))return prepared.get(root);
 const previous=await prepareHeadlightOpticsV09(root, readAsset),reports=[];
 root.updateMatrixWorld(true);
 const groups=[];root.traverse(o=>{if(/^(MEDIUM|LOW)__Headlights$/.test(o.name))groups.push(o);});
 for(const group of groups){
  if(!referenceTrace){
   const lod=group.name.split('__')[0];
   try {
    const depths=new Float32Array(await readAsset('lamp-depth-'+lod+'.bin','arrayBuffer'));
    const cover=group.children.find(mesh=>mesh.material?.name==='WEB_GlassLights');
    if(cover && depths.length===cover.geometry.attributes.position.count){
     contexts.set(group,{depths});
     continue;
    }
   } catch { /* Reconstruct using the source geometry if the optional cache is unavailable. */ }
  }
  const ctx=buildLayeredLampContextV10(group,root),indicator=group.children.find(m=>m.userData.v09IndicatorOptic);
  if(!indicator)throw Error('V10 verified original amber absorption path missing');
  ctx.amberNominalPath=indicator.userData.v09IndicatorOptic.nominalAbsorptionPathMetres;
  contexts.set(group,ctx);reports.push(ctx.report);await new Promise(resolve=>setTimeout(resolve,0));
 }
 const audit={baseline:previous,coherentPath:{enabledByDefault:referenceTrace,productionPath:'Source entry/exit refraction to measured cavity depth; rasterized interior radiance',method:'Actual triangle intersections from outer PC entry through PC exit, air, closed PMMA entry/exit, then reached cup/guide/cavity; reflected conductor ray continues through actual exit geometry',
  rootCause:'V09 projected the entry + in-medium distance into the raster transmission buffer. Its measured exit normal attenuated Fresnel only; it did not bend the exiting ray or locate its cavity hit. Separately, reflector pupil Snell correction changed direction at the unrefracted raster point. V07 reflection BVH omitted every dielectric triangle.',
  source:'The already verified V09 source-derived lenses, cups, original cover and connected lower indicator; no proxy optical shape or new silhouette',
  opticalMedia:'Air 1.0 / PC 1.585 / air / PMMA 1.49 / air. Source amber absorption is integrated over actually travelled material distance.',
  energy:'Exact unpolarized interface Fresnel, conductor F0, existing independently switched guide emission; no emission on the cover',
  limits:LIMITS,limitations:'Deterministic dominant specular path, not full path tracing: subdominant internal Fresnel branches are not recursively split; no caustics, dispersion or volumetric scattering. Roughness filters outgoing environmental radiance; local microfacet multiple scattering is not integrated.',
  diagnostic:'0 radiance, 1 first reached opaque material, 2 failure classes (red BVH cap, magenta non-air escape, cyan event cap, green complete), 3 real dielectric interface count; pathEvents14/32/64 and enclosure0/1 retain causal reproduction without separate candidates',groups:reports},exteriorGeometryChanged:false};
 prepared.set(root,audit);return audit;
}

const GLSL=`
uniform sampler2D v10Nodes,v10Triangles,v10Materials;
uniform float v10NodeCount,v10CoherentPath,v10PathDiagnostic,v10Housing,v10LedEmission,v10AmberNominalPath,v10EventBudget,v10Enclosure;
uniform vec4 v10PathLayers;
uniform vec3 v10CameraLocal,v10LedColour;
uniform mat4 v10LocalToWorld;
varying vec3 v10EntryPoint;
vec4 v10Fetch(sampler2D tex,float offset){int i=int(offset);return texelFetch(tex,ivec2(i&1023,i>>10),0);}
float v10Box(vec3 origin,vec3 inv,vec3 lo,vec3 hi,float nearest){
 vec3 a=(lo-origin)*inv,b=(hi-origin)*inv,mn=min(a,b),mx=max(a,b);
 float entry=max(max(mn.x,mn.y),max(mn.z,${LIMITS.epsilonMetres.toFixed(8)}));
 return entry<=min(min(mx.x,mx.y),min(mx.z,nearest))?entry:1e20;
}
bool v10Included(float tag){
 if(tag<2.5)return v10Housing>.5;
 if(tag<3.5)return v10PathLayers.z>.5;
 if(tag<4.5)return v10PathLayers.w>.5;
 if(tag<5.5)return v10PathLayers.x>.5;
 return tag<8.5?v10PathLayers.y>.5:v10Housing>.5&&v10Enclosure>.5;
}
vec4 v10Trace(vec3 origin,vec3 direction){
 vec3 safeDir=max(abs(direction),vec3(1e-9))*(step(vec3(0.),direction)*2.-1.),inv=1./safeDir;
 float nearest=${LIMITS.maxDistanceMetres.toFixed(5)};vec4 hit=vec4(nearest,-1.,0.,0.);
 int octant=(direction.x<0.?1:0)|(direction.y<0.?2:0)|(direction.z<0.?4:0),cursor=0;bool completed=false;
 for(int stepIndex=0;stepIndex<${LIMITS.steps};stepIndex++){
  vec4 a=v10Fetch(v10Nodes,float(cursor*4)),b=v10Fetch(v10Nodes,float(cursor*4+1));
  if(v10Box(origin,inv,a.xyz,b.xyz,nearest)<=nearest){
   if(a.w<0.){int axis=int(-1.-a.w);cursor=((octant>>axis)&1)==1?int(b.w):cursor+1;continue;}
   for(int leaf=0;leaf<8;leaf++){
    if(float(leaf)>=b.w)break;
    float id=a.w+float(leaf),offset=id*6.;vec4 pt=v10Fetch(v10Triangles,offset);
    if(!v10Included(pt.w))continue;
    vec3 e1=v10Fetch(v10Triangles,offset+1.).xyz,e2=v10Fetch(v10Triangles,offset+2.).xyz;
    vec3 q=cross(direction,e2);float det=dot(e1,q);if(abs(det)<1e-13)continue;
    vec3 t=origin-pt.xyz;float u=dot(t,q)/det;if(u<0.||u>1.)continue;
    vec3 r=cross(t,e1);float v=dot(direction,r)/det;if(v<0.||u+v>1.)continue;
    float distanceHit=dot(e2,r)/det;
    if(distanceHit>${LIMITS.epsilonMetres.toFixed(8)}&&distanceHit<nearest){nearest=distanceHit;hit=vec4(nearest,id,u,v);}
   }
  }
  vec4 exits=v10Fetch(v10Nodes,float(cursor*4+2+(octant>>2)));cursor=int(exits[octant&3]);
  if(cursor>=int(v10NodeCount)){completed=true;break;}
 }
 if(!completed)hit.x=-abs(hit.x);return hit;
}
vec3 v10HitNormal(vec4 hit){
 float o=hit.y*6.;return normalize(v10Fetch(v10Triangles,o+3.).xyz*(1.-hit.z-hit.w)+v10Fetch(v10Triangles,o+4.).xyz*hit.z+v10Fetch(v10Triangles,o+5.).xyz*hit.w);
}
vec3 v10GeometricNormal(vec4 hit){float o=hit.y*6.;return normalize(cross(v10Fetch(v10Triangles,o+1.).xyz,v10Fetch(v10Triangles,o+2.).xyz));}
float v10Fresnel(float cosine,float fromIor,float toIor){
 float c=clamp(cosine,0.,1.),eta=fromIor/toIor,s2=eta*eta*max(0.,1.-c*c);if(s2>=1.)return 1.;
 float ct=sqrt(max(0.,1.-s2)),rs=(fromIor*c-toIor*ct)/max(1e-7,fromIor*c+toIor*ct),rp=(fromIor*ct-toIor*c)/max(1e-7,fromIor*ct+toIor*c);
 return clamp(.5*(rs*rs+rp*rp),0.,1.);
}
vec3 v10Environment(vec3 point,vec3 ray,float roughness){
 #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
  vec3 wp=(v10LocalToWorld*vec4(point,1.)).xyz,wd=normalize(mat3(v10LocalToWorld)*ray);
  vec3 radiance=textureCubeUV(envMap,envMapRotation*wd,roughness).rgb*envMapIntensity;
  // The same finite world lights as A, evaluated at this actual transported
  // hit instead of at the original unrefracted raster point.
  return v08PhotographicRadiance(wp,wd,roughness,radiance);
 #else
  return vec3(0.);
 #endif
}
vec3 v10TagColour(float tag){return tag<1.5?vec3(.8,.03,.02):tag<2.5?vec3(.02,.5,.05):tag<3.5?vec3(.03,.15,1.):tag<4.5?vec3(1.,.6,.02):tag<5.5?vec3(.1,.8,.9):tag<7.5?vec3(.6,.2,.9):vec3(.8,.8,.8);}
vec4 v10TraceCover(vec3 entry,vec3 entryWorldNormal){
 vec3 ray=normalize(entry-v10CameraLocal),point=entry;
 mat3 worldToLocal=transpose(mat3(v10LocalToWorld));
 vec3 normal=normalize(worldToLocal*entryWorldNormal);if(dot(ray,normal)>0.)normal=-normal;
 float medium=1.,mediumTag=0.,interfaces=0.,firstOpaque=0.,roughnessPath=.018;
 vec3 throughput=vec3(1.),radiance=vec3(0.);bool ended=false,invalid=false;float failure=0.;
 if(v10PathLayers.x>.5){
  float f=v10Fresnel(-dot(ray,normal),1.,1.585);
  throughput*=1.-f;ray=refract(ray,normal,1./1.585);medium=1.585;mediumTag=5.;interfaces=1.;
 }
 point+=ray*${LIMITS.epsilonMetres.toFixed(8)};
 for(int eventIndex=0;eventIndex<${LIMITS.events};eventIndex++){
  if(float(eventIndex)>=v10EventBudget)break;
  if(max(max(throughput.r,throughput.g),throughput.b)<.00005){ended=true;break;}
  vec4 hit=v10Trace(point,ray);
  if(hit.x<0.){invalid=true;failure=1.;break;}
  if(hit.y<0.){
   // An escaping ray must actually have exited the closed material first.
   if(medium>1.001){invalid=true;failure=2.;break;}
   radiance+=throughput*v10Environment(point,ray,roughnessPath);ended=true;break;
  }
  if(mediumTag>6.5&&mediumTag<7.5)throughput*=exp(log(vec3(.36,.125,.012))*hit.x/v10AmberNominalPath);
  else if(medium>1.001)throughput*=exp(log(vec3(.998))*hit.x);
  point+=ray*hit.x;
  float tag=v10Fetch(v10Triangles,hit.y*6.).w;
  vec3 gn=v10GeometricNormal(hit),hn=v10HitNormal(hit);
  if(dot(hn,gn)<0.)hn=-hn;
  bool entering=dot(ray,gn)<0.;if(!entering)hn=-hn;
  // Grazing interpolated normals are constrained to the actual triangle's
  // incident hemisphere; this prevents an invalid Snell normal, not faceting.
  if(dot(ray,hn)>=-.0001)hn=entering?gn:-gn;
  if(tag>4.5&&tag<7.5){
   float toIor=entering?(tag<5.5?1.585:1.49):1.;
   float f=v10Fresnel(-dot(ray,hn),medium,toIor);vec3 nextRay=refract(ray,hn,medium/toIor);
   // Smooth shading normals must still send the transmitted ray through the
   // real geometric interface. A grazing invalid hemisphere would otherwise
   // put the ray outside while recording an inside medium (or vice versa).
   if(dot(nextRay,nextRay)>1e-10&&dot(nextRay,gn)*(entering?-1.:1.)<=0.){hn=entering?gn:-gn;f=v10Fresnel(-dot(ray,hn),medium,toIor);nextRay=refract(ray,hn,medium/toIor);}
   if(dot(nextRay,nextRay)<1e-10){vec3 reflected=reflect(ray,hn);if(dot(reflected,gn)*(entering?1.:-1.)<=0.)reflected=reflect(ray,entering?gn:-gn);ray=reflected;}
   else{throughput*=1.-f;ray=normalize(nextRay);medium=toIor;mediumTag=entering?tag:0.;}
   interfaces+=1.;point+=ray*${LIMITS.epsilonMetres.toFixed(8)};continue;
  }
  if(firstOpaque==0.)firstOpaque=tag;
  if(tag>2.5&&tag<3.5){
   // Genuine neutral aluminium conductor: no diffuse grey plastic term.
   vec3 f0=vec3(.91,.91,.90);throughput*=f0+(1.-f0)*pow(1.-clamp(-dot(ray,hn),0.,1.),5.);
   roughnessPath=max(roughnessPath,.10);vec3 reflected=reflect(ray,hn);if(dot(reflected,gn)*(entering?1.:-1.)<=0.)reflected=reflect(ray,entering?gn:-gn);ray=reflected;point+=ray*${LIMITS.epsilonMetres.toFixed(8)};continue;
  }
  if(tag>3.5&&tag<4.5){
   float f=v10Fresnel(-dot(ray,hn),1.,1.49);
   // The actual scattering guide retains its own existing LED control.
   radiance+=throughput*(v10Environment(point,hn,1.)*vec3(.34,.34,.33)*(1.-f)+v10LedColour*v10LedEmission*(1.-f));
   ended=true;break;
  }
  if(tag>7.5&&tag<8.5){
   // An open frosted sheet is not fabricated into a closed optical volume.
   // Its physical reflection and transmission are a thin-sheet approximation.
   float f=v10Fresnel(-dot(ray,hn),1.,1.49);
   radiance+=throughput*v10Environment(point,reflect(ray,hn),.065)*f;
   throughput*=1.-f;point+=ray*${LIMITS.epsilonMetres.toFixed(8)};continue;
  }
  if(tag>8.5){
   float source=v10Fetch(v10Triangles,hit.y*6.+1.).w;vec4 base=v10Fetch(v10Materials,source*2.),optics=v10Fetch(v10Materials,source*2.+1.);
   float cosI=clamp(-dot(ray,hn),0.,1.);vec3 f0=mix(vec3(.04),base.rgb,base.a),f=f0+(1.-f0)*pow(1.-cosI,5.);
   radiance+=throughput*(v10Environment(point,hn,1.)*base.rgb*(1.-base.a)*(1.-f)+optics.rgb);
   throughput*=f;roughnessPath=max(roughnessPath,optics.a);vec3 reflected=reflect(ray,hn);
   if(dot(reflected,gn)*(entering?1.:-1.)<=0.)reflected=reflect(ray,entering?gn:-gn);
   ray=reflected;point+=ray*${LIMITS.epsilonMetres.toFixed(8)};
   if(max(max(throughput.r,throughput.g),throughput.b)<.00005){ended=true;break;}
   continue;
  }
  vec3 albedo=tag<1.5?vec3(.00152,.00182,.00273):vec3(.00750,.01096,.01764);
  float roughness=tag<1.5?.66:.20,f=v10Fresnel(-dot(ray,hn),1.,1.5);
  radiance+=throughput*v10Environment(point,hn,1.)*albedo*(1.-f);
  // Continue the reflected lobe through the same occluding source geometry.
  throughput*=f;roughnessPath=max(roughnessPath,roughness);vec3 reflected=reflect(ray,hn);if(dot(reflected,gn)*(entering?1.:-1.)<=0.)reflected=reflect(ray,entering?gn:-gn);ray=reflected;point+=ray*${LIMITS.epsilonMetres.toFixed(8)};
  if(max(max(throughput.r,throughput.g),throughput.b)<.00005){ended=true;break;}
 }
 if(!ended){invalid=true;if(failure==0.)failure=3.;}
 if(v10PathDiagnostic>.5&&v10PathDiagnostic<1.5)return vec4(v10TagColour(firstOpaque),1.);
 if(v10PathDiagnostic>1.5&&v10PathDiagnostic<2.5)return vec4(failure==1.?vec3(3.,0.,0.):failure==2.?vec3(3.,0.,3.):failure==3.?vec3(0.,3.,3.):vec3(.015,.25,.015),1.);
 if(v10PathDiagnostic>2.5)return vec4(vec3(interfaces/64.,.08,1.-interfaces/64.),1.);
 // Never substitute the old, geometrically unrelated screen sample on failure.
 // Invalid paths are deliberately visible in diagnostics and contribute only
 // radiance actually gathered before the bounded path stopped.
 return vec4(radiance,1.);
}
vec4 v10CavityTransmission(vec3 n){
 vec3 px=dFdx(v10EntryPoint),py=dFdy(v10EntryPoint);
 vec3 nx=dFdx(n),ny=dFdy(n);
 vec3 a=.31*px+.17*py,b=-.17*px+.31*py;
 vec3 na=.31*nx+.17*ny,nb=-.17*nx+.31*ny;
 // A single traversal call site limits live shader state for all five taps.
 vec4 sum=vec4(0.);
 for(int k=0;k<5;k++){
  vec2 offset=k==1?vec2(1,0):k==2?vec2(-1,0):k==3?vec2(0,1):k==4?vec2(0,-1):vec2(0);
  vec4 tap=v10TraceCover(v10EntryPoint+offset.x*a+offset.y*b,normalize(n+offset.x*na+offset.y*nb));
  sum+=tap;
  if(k==0){vec3 contrast=fwidth(tap.rgb);if(v10PathDiagnostic>.5||max(max(contrast.r,contrast.g),contrast.b)<.045)return tap;}
 }
 return .2*sum;
}
`;

function installCoherentCover(material,mesh){
 const ctx=contexts.get(groupOf(mesh));if(!ctx)throw Error('prepareHeadlightOpticsV10 must run before material rebuild');
 const uniforms={v10Nodes:{value:ctx.nodes.texture},v10Triangles:{value:ctx.triangles.texture},v10Materials:{value:ctx.materials.texture},v10NodeCount:{value:ctx.nodeCount},v10CoherentPath:controls.enabled,v10PathDiagnostic:controls.diagnostic,v10PathLayers:controls.layers,v10Housing:controls.housing,v10EventBudget:controls.events,v10Enclosure:controls.enclosure,v10LedEmission:controls.ledEmission,v10LedColour:controls.ledColour,v10CameraLocal:{value:new THREE.Vector3()},v10LocalToWorld:{value:new THREE.Matrix4()},v10CanonicalScale:{value:ctx.canonicalScale},v10AmberNominalPath:{value:ctx.amberNominalPath}};
 coverRecords.push({mesh,ctx});
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);Object.assign(shader.uniforms,uniforms);
  shader.vertexShader='uniform float v10CanonicalScale;varying vec3 v10EntryPoint;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv10EntryPoint=position*v10CanonicalScale;');
  shader.fragmentShader=shader.fragmentShader.replace('void main() {',GLSL+'\nvoid main() {');
  const anchor='vec4 transmitted = getIBLVolumeRefraction(';
  if(!shader.fragmentShader.includes(anchor))throw Error('V10 cover transmission hook mismatch');
  shader.fragmentShader=shader.fragmentShader.replace(anchor,'vec4 transmitted;\n if(v10CoherentPath>.5)transmitted=v10CavityTransmission(n);\n else transmitted = getIBLVolumeRefraction(');
  const exit='transmitted.rgb*=mix(1.,1.-v08F,v08CoverEnabled);';
  if(!shader.fragmentShader.includes(exit))throw Error('V10 baseline exit Fresnel hook mismatch');
  shader.fragmentShader=shader.fragmentShader.replace(exit,'if(v10CoherentPath<.5){'+exit+'}');
 };
 material.customProgramCacheKey=()=>key+'|v10-actual-layered-cavity-2';
 const inverse=new THREE.Matrix4(),scale=new THREE.Matrix4().makeScale(1/ctx.canonicalScale,1/ctx.canonicalScale,1/ctx.canonicalScale);
 updaters.push(camera=>{
  mesh.updateWorldMatrix(true,false);uniforms.v10LocalToWorld.value.copy(mesh.matrixWorld).multiply(scale);
  inverse.copy(uniforms.v10LocalToWorld.value).invert();camera.getWorldPosition(uniforms.v10CameraLocal.value).applyMatrix4(inverse);
 });
 material.userData.v10CoherentOptics={sourceTriangles:ctx.triangleCount,defaultEnabled:true,limits:LIMITS,entry:'actual source cover surface',rasterCameraCompositionChanged:false};
 return material;
}

export function rebuildHeadlightV10(source,mesh){
 const material=rebuildHeadlightV09(source,mesh);if(!material)return null;
 if(source.name==='WEB_LightEmissive'){installGuideSection(material,mesh);guides.push(material);}
 if(source.name==='WEB_GlassLights'){
  if(referenceTrace)installCoherentCover(material,mesh);
  else installExitPupil(material,mesh,contexts.get(groupOf(mesh)));
 }
 return material;
}
export function configureHeadlightOpticsV10(options){return configureHeadlightOpticsV09(options);}
export function updateHeadlightOpticsV10(camera){
 updateHeadlightOpticsV09(camera);diagnosticCamera=camera;
 const guide=guides[0];if(guide){controls.ledEmission.value=guide.emissiveIntensity;controls.ledColour.value.copy(guide.emissive);}
 for(const update of updaters)update(camera);
}
export function setHeadlightOpticsDiagnostics(options={}){
 if(options.pathEvents!==undefined){const n=Number(options.pathEvents);if(![14,32,64].includes(n))throw Error('Validated diagnostic event budgets only');controls.events.value=n;}
 if(options.enclosure!==undefined)controls.enclosure.value=options.enclosure?1:0;
 if(options.coherentPath!==undefined)controls.enabled.value=options.coherentPath?1:0;
 if(options.pathDiagnostic!==undefined)controls.diagnostic.value=Number(options.pathDiagnostic);
 const layers=options.pathLayers;if(layers){for(const [name,index] of [['outer',0],['inner',1],['reflector',2],['guide',3]])if(layers[name]!==undefined)controls.layers.value.setComponent(index,layers[name]?1:0);if(layers.housing!==undefined)controls.housing.value=layers.housing?1:0;}
 return {...diagnosticsV09(options),coherentPath:controls.enabled.value,pathEvents:controls.events.value,enclosure:controls.enclosure.value,pathDiagnostic:controls.diagnostic.value,pathLayers:{outer:controls.layers.value.x,inner:controls.layers.value.y,reflector:controls.layers.value.z,guide:controls.layers.value.w,housing:controls.housing.value},coherentPathLimits:LIMITS};
}

export function inspectHeadlightPathsV10({points,width,height,maxEvents=controls.events.value}){
 if(!diagnosticCamera)throw Error('Headlight camera not yet updated');
 if(points.length>32)throw Error('At most 32 evidence rays per call');
 if(![14,32,64,96].includes(maxEvents))throw Error('Bounded diagnostic event count only');
 const raycaster=new THREE.Raycaster(),matrix=new THREE.Matrix4();
 const layers={outer:controls.layers.value.x>.5,inner:controls.layers.value.y>.5,reflector:controls.layers.value.z>.5,guide:controls.layers.value.w>.5,housing:controls.housing.value>.5,enclosure:controls.enclosure.value>.5};
 const visible=m=>{for(let p=m;p;p=p.parent)if(!p.visible)return false;return true;};
 const refract=(ray,normal,eta)=>{const d=normal.dot(ray),k=1-eta*eta*(1-d*d);return k<0?null:ray.clone().multiplyScalar(eta).sub(normal.clone().multiplyScalar(eta*d+Math.sqrt(k))).normalize();};
 const fresnel=(cosine,from,to)=>{const c=Math.min(1,Math.max(0,cosine)),s2=(from/to)**2*(1-c*c);if(s2>=1)return 1;const ct=Math.sqrt(1-s2),rs=(from*c-to*ct)/(from*c+to*ct),rp=(from*ct-to*c)/(from*ct+to*c);return .5*(rs*rs+rp*rp);};
 return points.map(pixel=>{
  raycaster.setFromCamera(new THREE.Vector2(pixel.x/width*2-1,1-pixel.y/height*2),diagnosticCamera);
  const intersection=raycaster.intersectObjects(coverRecords.filter(r=>visible(r.mesh)).map(r=>r.mesh),false)[0];if(!intersection)return {pixel,miss:true};
  const {mesh,ctx}=coverRecords.find(r=>r.mesh===intersection.object),localToWorld=mesh.matrixWorld.clone().multiply(new THREE.Matrix4().makeScale(1/ctx.canonicalScale,1/ctx.canonicalScale,1/ctx.canonicalScale));matrix.copy(localToWorld).invert();
  let point=intersection.point.clone().applyMatrix4(matrix),ray=raycaster.ray.direction.clone().transformDirection(matrix),normal=intersection.normal.clone().normalize(),medium=layers.outer?1.585:1,mediumTag=layers.outer?5:0,failure=null,firstOpaque=null;const events=[],throughput=new THREE.Vector3(1,1,1);
  if(normal.dot(ray)>0)normal.negate();if(layers.outer){throughput.multiplyScalar(1-fresnel(-normal.dot(ray),1,1.585));ray=refract(ray,normal,1/1.585);}point.addScaledVector(ray,LIMITS.epsilonMetres);
  for(let i=0;i<maxEvents;i++){
   if(Math.max(...throughput.toArray())<.00005){events.push({event:i,ended:'negligible_throughput',throughput:throughput.toArray()});break;}
   const result=ctx.trace(point,ray,layers);if(!result.completed){failure='bvh_cap';break;}if(!result.hit){failure=medium>1.001?'non_air_escape':null;const escape={event:i,escape:true,point:point.toArray(),direction:ray.toArray(),medium,throughput:throughput.toArray()};
    if(firstOpaque===null){
     const candidates=[];ctx.sourceRoot.traverse(m=>{if(!m.isMesh||!visible(m))return;const materials=Array.isArray(m.material)?m.material:[m.material];if(materials.some(a=>a.transmission>.01||a.transparent&&a.opacity<.99||/Glass|Emissive/.test(a.name)))return;candidates.push(m);});
     const saved=candidates.map(m=>m.material),doubleSide=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),probe=new THREE.Raycaster(point.clone().applyMatrix4(localToWorld),ray.clone().transformDirection(localToWorld),LIMITS.epsilonMetres,6);
     try{for(const m of candidates)m.material=doubleSide;escape.fullSourceOpaqueHits=probe.intersectObjects(candidates,false).slice(0,4).map(h=>({mesh:h.object.name,parent:h.object.parent?.name,distance:h.distance,point:h.point.toArray()}));}
     finally{candidates.forEach((m,k)=>m.material=saved[k]);doubleSide.dispose();}
    }
    events.push(escape);break;}
   const hit=result.hit,gn=new THREE.Vector3(...hit.geometricNormal),hn=new THREE.Vector3(...hit.normal),entering=ray.dot(gn)<0;
   if(hn.dot(gn)<0)hn.negate();if(!entering)hn.negate();if(ray.dot(hn)>=-.0001)hn.copy(entering?gn:gn.clone().negate());point.addScaledVector(ray,hit.distance);
   if(mediumTag===7)throughput.multiply(new THREE.Vector3(...[.36,.125,.012].map(x=>Math.exp(Math.log(x)*hit.distance/ctx.amberNominalPath))));else if(medium>1.001)throughput.multiplyScalar(Math.exp(Math.log(.998)*hit.distance));
   const evidence={event:i,...hit,sourceName:ctx.partitions[hit.source]?.mesh,entering,medium,mediumTag,point:point.toArray(),direction:ray.toArray(),visits:result.visits,beforeThroughput:throughput.toArray(),hemisphereCorrection:false};events.push(evidence);
   const reflected=()=>{let r=ray.clone().reflect(hn);if(r.dot(gn)*(entering?1:-1)<=0){evidence.hemisphereCorrection=true;r=ray.clone().reflect(entering?gn:gn.clone().negate());}return r;};
   if(hit.tag>4.5&&hit.tag<7.5){
    const to=entering?(hit.tag<5.5?1.585:1.49):1;let next=refract(ray,hn,medium/to);
    if(next&&next.dot(gn)*(entering?-1:1)<=0){evidence.hemisphereCorrection=true;hn.copy(entering?gn:gn.clone().negate());next=refract(ray,hn,medium/to);}
    const f=fresnel(-ray.dot(hn),medium,to);evidence.fresnel=f;evidence.tir=!next;
    if(next){throughput.multiplyScalar(1-f);ray=next;medium=to;mediumTag=entering?hit.tag:0}else ray=reflected();
   }else if(hit.tag>7.5&&hit.tag<8.5){throughput.multiplyScalar(1-fresnel(-ray.dot(hn),1,1.49));}
   else if(hit.tag>2.5&&hit.tag<3.5){if(firstOpaque===null)firstOpaque=hit.tag;const c=Math.max(0,Math.min(1,-ray.dot(hn)));throughput.multiply(new THREE.Vector3(...[.91,.91,.90].map(f=>f+(1-f)*(1-c)**5)));ray=reflected();}
   else if(hit.tag>3.5&&hit.tag<4.5){if(firstOpaque===null)firstOpaque=hit.tag;evidence.ended='guide';break;}
   else {if(firstOpaque===null)firstOpaque=hit.tag;
    if(hit.tag>8.5){const m=ctx.partitions[hit.source],c=Math.max(0,Math.min(1,-ray.dot(hn)));throughput.multiply(new THREE.Vector3(...m.baseColor.map(color=>{const f=.04*(1-m.metalness)+color*m.metalness;return f+(1-f)*(1-c)**5;})));}
    else throughput.multiplyScalar(fresnel(-ray.dot(hn),1,1.5));
    ray=reflected();if(Math.max(...throughput.toArray())<.00005){evidence.ended='negligible_throughput';break;}
   }
   evidence.afterThroughput=throughput.toArray();point.addScaledVector(ray,LIMITS.epsilonMetres);if(i===maxEvents-1)failure='event_cap';
  }
  return {pixel,cover:mesh.name,firstOpaque,failure,cpuMaxEvents:maxEvents,gpuMaxEvents:controls.events.value,events};
 });
}
