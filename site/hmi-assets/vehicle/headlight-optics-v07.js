import * as THREE from 'three';
import {detailTextures} from './material-textures.js?v=vehicle-startup-1';
import {installMetricBump} from './metric-bump.js';

// Original indexed lamp surfaces are the reflection scene. Nothing here moves,
// subdivides or replaces the car mesh. This is bounded local specular transport,
// not an ambient-occlusion multiplier or a painted highlight.
const contexts=new WeakMap(),prepared=new WeakMap(),liveMaterials=[],uniformUpdaters=[];
const MAX_STEPS=384,SECONDARY_STEPS=384,LEAF_SIZE=8,MAX_DISTANCE=.8,SAH_BINS=12;
const TAGS={WEB_PlasticBlack:1,WEB_PlasticDkGlossy:2,WEB_ChromeLights:3,WEB_LightEmissive:4};
const control={mode:{value:1},outer:{value:1},projector:{value:1},prismatic:{value:1},frosted:{value:1},reflector:{value:1},ledEmission:{value:0}};

function lampGroup(mesh){for(let p=mesh;p;p=p.parent)if(/^(MEDIUM|LOW)__Headlights$/.test(p.name))return p;return null;}
function texture(rows,name){
 const width=1024,height=Math.ceil(rows.length/width),data=new Float32Array(width*height*4);
 rows.forEach((r,i)=>data.set(r,i*4));
 const t=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);
 t.name=name;t.colorSpace=THREE.NoColorSpace;t.minFilter=t.magFilter=THREE.NearestFilter;
 t.generateMipmaps=false;t.needsUpdate=true;
 return {texture:t,size:new THREE.Vector2(width,height),bytes:data.byteLength};
}
function buildContext(group){
 const triangles=[],v=new THREE.Vector3();
 let canonicalScale=null,geometryBytes=0;
 group.traverse(mesh=>{
  if(!mesh.isMesh)return;
  mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());
  if(Math.max(Math.abs(scale.x-scale.y),Math.abs(scale.y-scale.z))>1e-7)throw Error('V07 lamp BVH requires verified uniform source scale');
  if(canonicalScale===null)canonicalScale=scale.x;
  if(Math.abs(canonicalScale-scale.x)>1e-7)throw Error('V07 lamp primitive scales differ');
  if(mesh.position.length()>1e-8||Math.abs(mesh.quaternion.w-1)>1e-8||mesh.scale.distanceTo(new THREE.Vector3(1,1,1))>1e-8)throw Error('V07 lamp primitive local transform requires explicit canonical conversion');
  const tag=TAGS[mesh.material.name];if(!tag)return;
  const g=mesh.geometry,p=g.getAttribute('position'),n=g.getAttribute('normal'),ix=g.index;
  if(!p||!n||!ix)throw Error('V07 original indexed lamp position/normal missing');
  geometryBytes+=p.array.byteLength+n.array.byteLength+ix.array.byteLength;
  for(let i=0;i<ix.count;i+=3){
   const pts=[],ns=[];
   for(let j=0;j<3;j++){const k=ix.getX(i+j);pts.push(v.fromBufferAttribute(p,k).multiplyScalar(canonicalScale).toArray());ns.push(v.fromBufferAttribute(n,k).normalize().toArray());}
   const lo=[0,1,2].map(k=>Math.min(...pts.map(a=>a[k]))),hi=[0,1,2].map(k=>Math.max(...pts.map(a=>a[k])));
   const e1=pts[1].map((x,k)=>x-pts[0][k]),e2=pts[2].map((x,k)=>x-pts[0][k]);
   if(new THREE.Vector3(...e1).cross(new THREE.Vector3(...e2)).lengthSq()<1e-24)continue;
   triangles.push({p:pts[0],e1,e2,n:ns,tag,lo,hi,center:lo.map((x,k)=>(x+hi[k])*.5)});
  }
 });
 const nodes=[],ordered=[];let maximumDepth=0,sahSplits=0,medianSplits=0;
 const area=(lo,hi)=>{const x=Math.max(0,hi[0]-lo[0]),y=Math.max(0,hi[1]-lo[1]),z=Math.max(0,hi[2]-lo[2]);return 2*(x*y+y*z+z*x);};
 const empty=()=>({lo:[Infinity,Infinity,Infinity],hi:[-Infinity,-Infinity,-Infinity],count:0});
 function extend(box,lo,hi,count){for(let k=0;k<3;k++){box.lo[k]=Math.min(box.lo[k],lo[k]);box.hi[k]=Math.max(box.hi[k],hi[k]);}box.count+=count;}
 function partition(items,lo,hi,depth){
  let selected=null;
  // A capped construction depth guarantees the GPU stack bound. Any remaining
  // subtree then uses balanced splits; no source triangle is discarded.
  if(depth<30){
   for(let axis=0;axis<3;axis++){
    let cmin=Infinity,cmax=-Infinity;for(const t of items){cmin=Math.min(cmin,t.center[axis]);cmax=Math.max(cmax,t.center[axis]);}
    if(cmax-cmin<1e-10)continue;
    const bins=Array.from({length:SAH_BINS},empty),factor=SAH_BINS/(cmax-cmin);
    for(const t of items){const b=Math.min(SAH_BINS-1,Math.floor((t.center[axis]-cmin)*factor));extend(bins[b],t.lo,t.hi,1);}
    const prefix=[],suffix=[],left=empty(),right=empty();
    for(let b=0;b<SAH_BINS;b++){if(bins[b].count)extend(left,bins[b].lo,bins[b].hi,bins[b].count);prefix[b]={count:left.count,area:area(left.lo,left.hi)};}
    for(let b=SAH_BINS-1;b>=0;b--){if(bins[b].count)extend(right,bins[b].lo,bins[b].hi,bins[b].count);suffix[b]={count:right.count,area:area(right.lo,right.hi)};}
    for(let b=0;b<SAH_BINS-1;b++){
     if(!prefix[b].count||!suffix[b+1].count)continue;
     const cost=prefix[b].area*prefix[b].count+suffix[b+1].area*suffix[b+1].count;
     if(!selected||cost<selected.cost)selected={axis,b,cmin,factor,cost};
    }
   }
  }
  if(selected){
   const left=[],right=[];for(const t of items){const b=Math.min(SAH_BINS-1,Math.floor((t.center[selected.axis]-selected.cmin)*selected.factor));(b<=selected.b?left:right).push(t);}
   if(left.length&&right.length){sahSplits++;return [left,right,selected.axis];}
  }
  let axis=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[axis]-lo[axis])axis=k;
  items.sort((a,b)=>a.center[axis]-b.center[axis]);const mid=Math.floor(items.length/2);medianSplits++;return [items.slice(0,mid),items.slice(mid),axis];
 }
 function split(items,depth=0){
  const id=nodes.length,box=empty();for(const t of items)extend(box,t.lo,t.hi,1);
  const {lo,hi}=box,node={lo,hi,start:-1,count:0,escape:-1,left:-1,right:-1,axis:0,depth,escapes:new Array(8)};nodes.push(node);maximumDepth=Math.max(maximumDepth,depth);
  if(items.length<=LEAF_SIZE){node.start=ordered.length;node.count=items.length;ordered.push(...items);}
  else {const [left,right,axis]=partition(items,lo,hi,depth);node.axis=axis;node.left=split(left,depth+1);node.right=split(right,depth+1);}
  node.escape=nodes.length;return id;
 }
 split(triangles);
 // Eight direction-threaded escape links replace per-fragment dynamic arrays.
 // The SAH tree and triangle ordering are identical; every viable branch still
 // participates in the nearest intersection. Direction only changes visitation.
 function thread(id,escape,octant){
  const n=nodes[id];n.escapes[octant]=escape;
  if(n.start>=0)return;
  const negative=(octant>>n.axis)&1,near=negative?n.right:n.left,far=negative?n.left:n.right;
  thread(near,far,octant);thread(far,escape,octant);
 }
 for(let octant=0;octant<8;octant++)thread(0,nodes.length,octant);
 const nr=nodes.flatMap(n=>[[...n.lo,n.start>=0?n.start:-1-n.axis],[...n.hi,n.start>=0?n.count:n.right],n.escapes.slice(0,4),n.escapes.slice(4,8)]);
 const tr=ordered.flatMap(t=>[[...t.p,t.tag],[...t.e1,0],[...t.e2,0],[...t.n[0],0],[...t.n[1],0],[...t.n[2],0]]);
 const nt=texture(nr,`${group.name}_v07_reflection_bvh`),tt=texture(tr,`${group.name}_v07_reflection_triangles`);
 return {nodes:nt,triangles:tt,nodeCount:nodes.length,triangleCount:triangles.length,canonicalScale,sourceBytes:geometryBytes,
  report:{group:group.name,triangles:triangles.length,nodes:nodes.length,gpuBytes:nt.bytes+tt.bytes,canonicalScale,leafSize:LEAF_SIZE,primaryStepCap:MAX_STEPS,secondaryStepCap:SECONDARY_STEPS,stackSize:0,octantThreads:8,nodeBytes:64,maximumDepth,sahBins:SAH_BINS,sahSplits,medianSplits,geometryChanged:false}};
}

export async function prepareHeadlightOpticsV07(root){
 if(prepared.has(root))return prepared.get(root);
 root.updateMatrixWorld(true);const groups=[];root.traverse(o=>{if(/^(MEDIUM|LOW)__Headlights$/.test(o.name))groups.push(o);});
 if(!groups.length)throw Error('V07 cannot find source headlight groups');
 const start=performance.now(),reports=[];
 for(const g of groups){const c=buildContext(g);contexts.set(g,c);reports.push(c.report);await new Promise(resolve=>setTimeout(resolve,0));}
 const result={method:'per-fragment original lamp triangles, binned SAH BVH with eight-octant threaded stackless traversal, directional local reflection with one secondary material approximation',elapsedMilliseconds:performance.now()-start,groups:reports,
  limits:'No refracted secondary geometry traversal, caustics or full multi-bounce path tracing. Ray-count caps are bounded; diagnostic mode 3 exposes exhausted primary (magenta) or secondary (cyan) traversal.'};
 prepared.set(root,result);return result;
}

const GLSL=`
uniform sampler2D lampNodes;
uniform sampler2D lampTriangles;
uniform vec2 lampNodeSize;
uniform vec2 lampTriangleSize;
uniform float lampNodeCount;
uniform float lampReflectionMode;
uniform float lampLayerReflection;
uniform float lampLedEmission;
uniform int lampPrimaryBudget;
uniform int lampSecondaryBudget;
uniform mat3 lampViewToLocal;
uniform mat3 lampLocalToWorld;
varying vec3 vLampPoint;
vec4 lampFetch(sampler2D tex,vec2 size,float i){int index=int(i);return texelFetch(tex,ivec2(index&1023,index>>10),0);}
float lampBoxEntry(vec3 origin,vec3 inverseDir,vec3 lo,vec3 hi,float distanceLimit){
 vec3 a=(lo-origin)*inverseDir,b=(hi-origin)*inverseDir;
 vec3 mn=min(a,b),mx=max(a,b);
 float entry=max(max(mn.x,mn.y),max(mn.z,.00004));
 return entry<=min(min(mx.x,mx.y),min(mx.z,distanceLimit))?entry:1e20;
}
// Hit = distance, primitive index, barycentric u, barycentric v. A negative
// primitive means the ray escapes; a negative distance means its cap exhausted.
vec4 lampTrace(vec3 origin,vec3 direction,int cap){
 vec3 safeDirection=max(abs(direction),vec3(1e-8))*(step(vec3(0.),direction)*2.-1.);
 vec3 inv=1./safeDirection;float best=${MAX_DISTANCE.toFixed(3)};vec4 hit=vec4(best,-1.,0.,0.);
 int octant=(direction.x<0.?1:0)|(direction.y<0.?2:0)|(direction.z<0.?4:0);
 int cursor=0;bool completed=false;
 for(int stepIndex=0;stepIndex<cap;stepIndex++){
  vec4 a=lampFetch(lampNodes,lampNodeSize,float(cursor*4)),b=lampFetch(lampNodes,lampNodeSize,float(cursor*4+1));
  if(lampBoxEntry(origin,inv,a.xyz,b.xyz,best)<=best){
   if(a.w<0.){
    int axis=int(-1.-a.w);
    cursor=((octant>>axis)&1)==1?int(b.w):cursor+1;
    continue;
   }
  for(int leaf=0;leaf<${LEAF_SIZE};leaf++){
   if(float(leaf)>=b.w)break;
   float id=a.w+float(leaf),offset=id*6.;
   vec3 p=lampFetch(lampTriangles,lampTriangleSize,offset).xyz,e1=lampFetch(lampTriangles,lampTriangleSize,offset+1.).xyz,e2=lampFetch(lampTriangles,lampTriangleSize,offset+2.).xyz;
   vec3 q=cross(direction,e2);float determinant=dot(e1,q);
   if(abs(determinant)<1e-12)continue;
   float reciprocal=1./determinant;vec3 t=origin-p;float u=dot(t,q)*reciprocal;
   if(u<0.||u>1.)continue;
   vec3 r=cross(t,e1);float v=dot(direction,r)*reciprocal;
   if(v<0.||u+v>1.)continue;
   float distanceHit=dot(e2,r)*reciprocal;
   if(distanceHit>.00004&&distanceHit<best){best=distanceHit;hit=vec4(best,id,u,v);}
  }
  }
  vec4 exits=lampFetch(lampNodes,lampNodeSize,float(cursor*4+2+(octant>>2)));
  cursor=int(exits[octant&3]);
  if(cursor>=int(lampNodeCount)){completed=true;break;}
 }
 // Includes a for-loop finishing exactly MAX_STEPS with work still pending.
 if(!completed)hit.x=-abs(hit.x);
 return hit;
}
vec3 lampHitNormal(vec4 hit){
 float offset=hit.y*6.;
 return normalize(lampFetch(lampTriangles,lampTriangleSize,offset+3.).xyz*(1.-hit.z-hit.w)+lampFetch(lampTriangles,lampTriangleSize,offset+4.).xyz*hit.z+lampFetch(lampTriangles,lampTriangleSize,offset+5.).xyz*hit.w);
}
#if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
vec3 lampEnvironment(vec3 localDirection,float roughness){
 return textureCubeUV(envMap,envMapRotation*normalize(lampLocalToWorld*localDirection),roughness).rgb*envMapIntensity;
}
vec3 lampDistantRadiance(vec3 viewDir,vec3 normal,float roughness){
 // Exactly the stock Three.js expression, evaluated only if it contributes.
 vec3 reflectVec=reflect(-viewDir,normal);
 reflectVec=normalize(mix(reflectVec,normal,roughness*roughness));
 reflectVec=inverseTransformDirection(reflectVec,viewMatrix);
 return textureCubeUV(envMap,envMapRotation*reflectVec,roughness).rgb*envMapIntensity;
}
vec3 lampLocalRadiance(vec3 viewDir,vec3 normal,float roughness){
 if(lampLayerReflection<.5)return vec3(0.);
 if(lampReflectionMode<.5)return lampDistantRadiance(viewDir,normal,roughness);
 vec3 n=normalize(lampViewToLocal*normal);
 vec3 dir=normalize(lampViewToLocal*normalize(mix(reflect(-viewDir,normal),normal,roughness*roughness)));
 vec3 origin=vLampPoint+n*.00008;vec4 hit=lampTrace(origin,dir,lampPrimaryBudget);
 if(lampReflectionMode>2.5&&hit.x<0.)return vec3(3.,0.,3.);
 if(hit.y<0.)return lampDistantRadiance(viewDir,normal,roughness);
 float tag=lampFetch(lampTriangles,lampTriangleSize,hit.y*6.).w;
 if(lampReflectionMode>1.5&&lampReflectionMode<2.5)return tag<1.5?vec3(.8,.06,.02):tag<2.5?vec3(.04,.7,.03):tag<3.5?vec3(.04,.10,1.):vec3(1.,.6,.02);
 vec3 hn=lampHitNormal(hit);if(dot(hn,dir)>0.)hn=-hn;
 // The diffuse/emissive guide has no dependency on secondary visibility.
 // Its exact original radiance can return before tracing an unused mirror ray.
 // Cap diagnostics likewise count only rays used by the material evaluation.
 if(tag>=3.5){if(lampReflectionMode>2.5)return lampDistantRadiance(viewDir,normal,roughness);return lampEnvironment(hn,1.)*.48+vec3(.77,.84,1.)*lampLedEmission;}
 vec3 p=origin+dir*abs(hit.x),nextDirection=reflect(dir,hn);
 vec4 second=lampTrace(p+hn*.0001,nextDirection,lampSecondaryBudget);
 if(lampReflectionMode>2.5)return second.x<0.?vec3(0.,3.,3.):lampDistantRadiance(viewDir,normal,roughness);
 // The next reflection is bounded to one additional intersection. Dark molded
 // surfaces absorb; aluminium returns neutral conductor radiance. No white
 // pattern, environment recoloring or camera-fixed highlight is introduced.
 float visibility=1.;
 if(second.y>=0.){
  float secondTag=lampFetch(lampTriangles,lampTriangleSize,second.y*6.).w;
  visibility=secondTag<2.5?.025:secondTag<3.5?.35:.7;
 }
 // Aluminium has no diffuse term or dielectric Fresnel in this hit response.
 // Returning here removes two unused calculations without changing its result.
 if(tag>=2.5)return lampEnvironment(nextDirection,max(.075,roughness))*.72*visibility;
 float cosine=saturate(dot(-dir,hn)),fresnel=.04+.96*pow(1.-cosine,5.);
 vec3 ambient=lampEnvironment(hn,1.);
 if(tag<1.5)return ambient*.002+lampEnvironment(nextDirection,.66)*fresnel*.12*visibility;
 if(tag<2.5)return ambient*.004+lampEnvironment(nextDirection,.20)*fresnel*visibility;
 return vec3(0.);
}
#endif
`;

function localReflections(material,mesh,layer,enabled=true){
 const ctx=contexts.get(lampGroup(mesh));if(!ctx)throw Error('prepareHeadlightOpticsV07 must run before material rebuild');
 if(!enabled){
  // The exterior cover never traces the lamp cavity. Do not make its shader
  // carry inactive BVH samplers, dynamic stacks or matrix updaters: a uniform
  // early return can still reserve those registers on the mobile/Apple driver.
  material.onBeforeCompile=shader=>{
   shader.uniforms.lampOuterReflection=control[layer];
   const chunk=THREE.ShaderChunk.envmap_physical_pars_fragment.replace('return envMapColor.rgb * envMapIntensity;','return envMapColor.rgb * envMapIntensity * lampOuterReflection;');
   shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>','uniform float lampOuterReflection;\n'+chunk);
  };
  material.customProgramCacheKey=()=>`v07-lamp-exterior-no-bvh-${layer}`;
  material.userData.v07OpticalTransport={layer,localBVH:false,triangles:ctx.triangleCount,worldSpaceEnvironment:true,oneSecondaryApproximation:false};
  material.userData.transmissionBoundsUndeformed=true;
  return material;
 }
 const uniforms={lampNodes:{value:ctx.nodes.texture},lampTriangles:{value:ctx.triangles.texture},lampNodeSize:{value:ctx.nodes.size},lampTriangleSize:{value:ctx.triangles.size},lampNodeCount:{value:ctx.nodeCount},
  lampReflectionMode:enabled?control.mode:{value:0},lampLayerReflection:control[layer],lampLedEmission:control.ledEmission,lampPrimaryBudget:{value:MAX_STEPS},lampSecondaryBudget:{value:SECONDARY_STEPS},lampViewToLocal:{value:new THREE.Matrix3()},lampLocalToWorld:{value:new THREE.Matrix3()},lampCanonicalScale:{value:ctx.canonicalScale}};
 material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms);
  shader.vertexShader='uniform float lampCanonicalScale;varying vec3 vLampPoint;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLampPoint=position*lampCanonicalScale;');
  const envChunk=THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/vec3 getIBLRadiance\([\s\S]*?\n\t\}\n/,`vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
   #ifdef ENVMAP_TYPE_CUBE_UV
    return lampLocalRadiance(viewDir,normal,roughness);
   #else
    return vec3(0.);
   #endif
  }
`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>',GLSL+'\n'+envChunk);
 };
 material.customProgramCacheKey=()=>`v07-lamp-local-transport-sah-octant-lazy-radiance-6-${enabled}-${layer}`;
 const inverse=new THREE.Matrix4(),rotation=new THREE.Matrix4();
 // Update these outside render traversal: this uniform-only operation must not
 // invalidate the renderer's opaque-color reuse or bounded optical resolve.
 uniformUpdaters.push(camera=>{
  mesh.updateWorldMatrix(true,false);
  inverse.copy(mesh.matrixWorld).invert().multiply(camera.matrixWorld);
  uniforms.lampViewToLocal.value.setFromMatrix4(inverse);
  rotation.extractRotation(mesh.matrixWorld);uniforms.lampLocalToWorld.value.setFromMatrix4(rotation);
 });
 material.userData.v07OpticalTransport={layer,localBVH:enabled,triangles:ctx.triangleCount,worldSpaceEnvironment:true,oneSecondaryApproximation:true};
 material.userData.transmissionBoundsUndeformed=true;
 return material;
}
function physical(source,role,p){
 const m=new THREE.MeshPhysicalMaterial({name:source.name,side:THREE.FrontSide,depthWrite:true,...p});
 m.userData={...source.userData,web_role:role,v05PartMaterial:role,v07Material:true};liveMaterials.push(m);return m;
}
export function rebuildHeadlightV07(source,mesh){
 if(!lampGroup(mesh))return null;
 const ctx=contexts.get(lampGroup(mesh));if(!ctx)throw Error('V07 headlight preparation missing');
 const thickness=metres=>metres/ctx.canonicalScale,name=source.name;
 if(name==='WEB_GlassLights')return localReflections(physical(source,'headlight_outer_cover',{color:'#ffffff',metalness:0,roughness:.018,transmission:1,ior:1.52,thickness:thickness(.002),attenuationColor:'#f8fcff',attenuationDistance:.25,specularIntensity:.8}),mesh,'outer',false);
 if(['WEB_GlassClear','WEB_GlassBump','WEB_GlassBumpMatteLt'].includes(name)){
  const projector=name==='WEB_GlassClear',frosted=name==='WEB_GlassBumpMatteLt';
  const m=physical(source,projector?'headlight_projector_optic':frosted?'headlight_frosted_optic':'headlight_prismatic_optic',{color:'#ffffff',metalness:0,roughness:projector?.025:frosted?.065:.025,
   specularIntensity:projector?.45:frosted?.8:.55,transmission:1,ior:projector?1.52:1.49,thickness:thickness(projector?.0015:.0008),attenuationColor:'#ffffff',attenuationDistance:1,
   bumpMap:projector?null:detailTextures.lightsBump,bumpScale:frosted?.00008:.00012});
  m.userData.transmissionInner=true;m.userData.transmissionInnerLayer=projector?1:2;
  localReflections(m,mesh,projector?'projector':frosted?'frosted':'prismatic');installMetricBump(m);return m;
 }
 if(name==='WEB_ChromeLights')return localReflections(physical(source,'headlight_aluminium_reflector',{color:'#d1d7e0',metalness:1,roughness:.10}),mesh,'reflector');
 if(name==='WEB_LightEmissive'){
  const m=physical(source,'headlight_led',{color:'#9aa8b8',metalness:0,roughness:.24,clearcoat:.55,clearcoatRoughness:.065,specularIntensity:.65,emissive:'#e2edff',emissiveIntensity:0});m.userData.onEmission=1.8;return m;
 }
 if(name==='WEB_PlasticBlack')return physical(source,'headlight_matte_cavity',{color:'#050609',metalness:0,roughness:.66,specularIntensity:.35});
 if(name==='WEB_PlasticDkGlossy')return physical(source,'headlight_gloss_surround',{color:'#151b24',metalness:0,roughness:.20,clearcoat:.22,clearcoatRoughness:.14,specularIntensity:.7});
 return null;
}

export function updateHeadlightOpticsV07(camera){
 camera.updateMatrixWorld();
 const led=liveMaterials.find(m=>m.userData.web_role==='headlight_led');control.ledEmission.value=led?.emissiveIntensity||0;
 for(const update of uniformUpdaters)update(camera);
}

// 0 = baseline infinite IBL, 1 = local transport, 2 = actual hit material IDs,
// 3 = traversal-cap inspection (magenta primary / cyan secondary). Individual layer
// switches isolate its IBL reflection without removing its real transmission.
export function setHeadlightOpticsDiagnostics(options={}){
 if(options.mode!==undefined)control.mode.value=options.mode;
 for(const key of ['outer','projector','prismatic','frosted','reflector'])if(options[key]!==undefined)control[key].value=options[key]?1:0;
 return Object.fromEntries(Object.entries(control).map(([k,v])=>[k,v.value]));
}
