import * as THREE from 'three';
import {readVehicleAsset} from './vehicle-asset-cache.js?v=vehicle-startup-1';

// Independent original optical assets, omitted by the prior MEDIUM-FBX export.
// All coordinates are the existing lamp-local coordinates. The source outer
// cover, body panels, camera, lighting and vehicle root are never moved.
const prepared=new WeakMap();
export const opticalIorV09=Object.freeze({outer:1.585,inner:1.49});
// The existing HMI work material Official_Indicator_AmberCrystal provides the
// linear tint, IOR and roughness. Transfer tint as volume absorption rather
// than tinting the metallic backing or adding permanent emissive white cells.
const indicatorOpticsV09=Object.freeze({linearTransmittance:[.36,.125,.012],roughness:.055});
function groupOf(mesh){for(let p=mesh;p;p=p.parent)if(/^(MEDIUM|LOW)__Headlights$/.test(p.name))return p;return null;}
async function signature(g){
 const arrays=[g.attributes.position.array,g.attributes.normal.array,g.index.array],bytes=new Uint8Array(arrays.reduce((s,a)=>s+a.byteLength,0));let offset=0;
 for(const a of arrays){bytes.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),offset);offset+=a.byteLength;}
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
}
function originalPart(group,name){return group.children.find(m=>m.isMesh&&m.material.name===name);}
function appendRecords(records,role){
 const position=[],normal=[],index=[],thickness=[],exit=[],ids=[];
 for(const side of [1,-1])for(const record of records){
  const base=position.length/3;
  record.position.forEach(p=>position.push(p[0]*side,p[1],p[2]));
  record.normal.forEach(n=>normal.push(n[0]*side,n[1],n[2]));
  record.index.forEach((face,i)=>{
   const name=record.materials[record.materialIndex[i]]||'';
   const selected=role==='lens'||(role==='reflector'?/PrecisionChrome/.test(name):/Housing/.test(name));
   if(selected)index.push(base+face[0],base+face[side===1?1:2],base+face[side===1?2:1]);
  });
  if(role==='lens'){
   thickness.push(...record.thicknessMetres);
   record.exitNormals.forEach(n=>exit.push(n[0]*side,n[1],n[2]));
  }
  ids.push({source:record.name,side,vertices:record.position.length,triangles:record.index.length});
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(normal,3));g.setIndex(index);
 if(role==='lens'){
  g.setAttribute('v09RealThickness',new THREE.Float32BufferAttribute(thickness,1));g.setAttribute('v09RealExitNormal',new THREE.Float32BufferAttribute(exit,3));
  g.setAttribute('v09ClosedMedium',new THREE.Float32BufferAttribute(new Float32Array(thickness.length).fill(1),1));
  g.setAttribute('v09AmberMedium',new THREE.Float32BufferAttribute(new Float32Array(thickness.length),1));
  g.setAttribute('v08BackingDepth',new THREE.Float32BufferAttribute(thickness.flatMap(t=>[t,1]),2));
 }
 if(role==='reflector')for(let i=0;i<3;i++)g.setAttribute(`v08Optical${i}`,new THREE.Float32BufferAttribute(new Float32Array(position.length/3*4),4));
 g.computeBoundingBox();g.computeBoundingSphere();return {geometry:g,sourceParts:ids};
}
function addPart(group,built,source,role){
 const m=new THREE.Mesh(built.geometry,source.clone());m.name=group.name+'_V09_'+role;
 m.userData={part_name:'Headlights',quality:group.name.split('__')[0],v09DerivedHeadlight:true,v09SourceParts:built.sourceParts,v09Role:role,
  v08OpticalLink:{sourceScale:.001,method:'Original closed optic/cup from HMI work Blend; no fake screen highlights',verifiedSourceParts:built.sourceParts.length}};
 group.add(m);return m;
}
function markOriginalIndicatorMedium(clear,matte,nominalPath){
 const cp=clear.geometry.attributes.position,mp=matte.geometry.attributes.position,scale=clear.userData.v09OriginalClosedMedium.sourceScale;
 const key=(p,i)=>[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*scale*1e6)).join(',');
 const clearMask=new Float32Array(clear.geometry.attributes.v09ClosedMedium.array),rimKeys=new Set();
 for(let i=0;i<cp.count;i++)if(clearMask[i]>.5)rimKeys.add(key(cp,i));
 const parent=Array.from({length:mp.count},(_,i)=>i),coincident=new Map();
 const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
 for(let i=0;i<mp.count;i++){const k=key(mp,i);if(coincident.has(k))parent[find(i)]=find(coincident.get(k));else coincident.set(k,i);}
 const ix=matte.geometry.index;
 for(let i=0;i<ix.count;i+=3){const a=find(ix.getX(i));parent[find(ix.getX(i+1))]=a;parent[find(ix.getX(i+2))]=a;}
 const lowerRoots=new Set();for(let i=0;i<mp.count;i++)if(rimKeys.has(key(mp,i)))lowerRoots.add(find(i));
 if(lowerRoots.size!==2)throw Error('Visual09 indicator must match the two original shared closed volumes only');
 const matteMask=new Float32Array(mp.count);for(let i=0;i<mp.count;i++)if(lowerRoots.has(find(i)))matteMask[i]=1;
 clear.geometry.setAttribute('v09AmberMedium',new THREE.Float32BufferAttribute(clearMask,1));
 matte.geometry.setAttribute('v09AmberMedium',new THREE.Float32BufferAttribute(matteMask,1));
 for(const mesh of [clear,matte])mesh.userData.v09IndicatorOptic={sourceMaterial:'Official_Indicator_AmberCrystal',sourceEvidence:'headlight_original_amber_cells.json',nominalAbsorptionPathMetres:nominalPath,linearTransmittance:indicatorOpticsV09.linearTransmittance,roughness:indicatorOpticsV09.roughness,maskMethod:'Connected original lower Clear + Matte volume, matched at shared rim vertices; upper U-guide excluded',emissionCopied:false,newGeometryImported:false};
 return {clearVertices:clearMask.reduce((a,b)=>a+b,0),matteVertices:matteMask.reduce((a,b)=>a+b,0),closedVolumes:lowerRoots.size,nominalAbsorptionPathMetres:nominalPath};
}
export async function prepareDerivedHeadlightV09(root, readAsset = readVehicleAsset){
 if(prepared.has(root))return prepared.get(root);
 const [source,interfaces,pupils]=await Promise.all(['headlight-existing-optics-v09.json','headlight-original-interfaces-v09.json','headlight-closed-pupil-v09.json'].map(name=>readAsset(name)));
 if(source.records.filter(r=>r.role==='closed_internal_optic').length!==10||source.sourceUnchanged!==true)throw Error('Visual09 optical source inventory mismatch');
 const groups=[];root.traverse(o=>{if(/^(MEDIUM|LOW)__Headlights$/.test(o.name))groups.push(o);});
 const measured=interfaces.records.find(r=>r.group==='MEDIUM__Headlights'&&r.material==='WEB_GlassClear');
 const truePaths=measured.thicknessMetres.filter((_,i)=>measured.valid[i]>.5).sort((a,b)=>a-b);
 const indicatorNominalPath=(truePaths[Math.floor((truePaths.length-1)/2)]+truePaths[Math.floor(truePaths.length/2)])/2;
 const evidence=[];
 for(const group of groups){
  const clear=originalPart(group,'WEB_GlassClear'),bump=originalPart(group,'WEB_GlassBump'),matte=originalPart(group,'WEB_GlassBumpMatteLt'),chrome=originalPart(group,'WEB_ChromeLights'),black=originalPart(group,'WEB_PlasticBlack');
  if(!clear||!bump||!matte||!chrome||!black)throw Error('Visual09 expected original lamp material partitions unavailable');
  for(const mesh of [clear,matte]){
   const row=interfaces.records.find(r=>r.group===group.name&&r.material===mesh.material.name);
   if(!row||row.sourceSignature!==await signature(mesh.geometry))throw Error('Visual09 closed-medium data does not match original mesh');
   mesh.geometry.setAttribute('v09RealThickness',new THREE.Float32BufferAttribute(row.thicknessMetres,1));
   mesh.geometry.setAttribute('v09RealExitNormal',new THREE.Float32BufferAttribute(row.exitNormals.flat(),3));
   mesh.geometry.setAttribute('v09ClosedMedium',new THREE.Float32BufferAttribute(row.valid,1));
   mesh.userData.v09OriginalClosedMedium={sourceScale:row.sourceScale,method:interfaces.method};
  }
  const indicator=markOriginalIndicatorMedium(clear,matte,indicatorNominalPath);
  const removed=[];
  // An 11.86 mm source-space gap separates the lower shared closed guide from
  // the upper open sheets. No triangle crosses this measured partition.
  for(const mesh of [clear,bump]){
   const g=mesh.geometry,p=g.attributes.position,ix=g.index,keep=[];let upper=0;
   for(let i=0;i<ix.count;i+=3){const face=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)],above=face.map(j=>p.getY(j)>.1/.001);
    if(above.every(Boolean))upper++;else if(above.every(v=>!v))keep.push(...face);else throw Error('Visual09 optical partition crosses a source triangle');}
   mesh.userData.v09OriginalIndex=g.index;g.setIndex(keep);removed.push({material:mesh.material.name,removedOpenTriangles:upper,retainedClosedTriangles:keep.length/3});
  }
  const lens=addPart(group,appendRecords(source.records.filter(r=>r.role==='closed_internal_optic'),'lens'),clear.material,'closed_inner_optics');
  const cups=source.records.filter(r=>r.role==='original_separate_reflector');
  const metal=addPart(group,appendRecords(cups,'reflector'),chrome.material,'precision_reflector_cups');
  const housing=addPart(group,appendRecords(cups,'housing'),black.material,'recessed_cup_housing');
  for(const [mesh,category] of [[chrome,'originalChrome'],[metal,'derivedChrome']]){
   const row=pupils.records.find(r=>r.group===group.name&&r.category===category);
   if(!row||row.vertices!==mesh.geometry.attributes.position.count)throw Error('Visual09 closed-pupil vertex mapping mismatch');
   if(category==='originalChrome'&&row.sourceSignature!==await signature(mesh.geometry))throw Error('Visual09 closed-pupil source signature mismatch');
   // Overwrite ALL old open-sheet links, including explicit zero masks where
   // no complete new closed-volume path exists. No stale upper link survives.
   for(let slot=0;slot<3;slot++)mesh.geometry.setAttribute(`v08Optical${slot}`,new THREE.Float32BufferAttribute(row.links.flatMap(r=>r.slice(slot*4,slot*4+4)),4));
   mesh.geometry.setAttribute('v09InnerBack',new THREE.Float32BufferAttribute(row.links.flatMap(r=>r.slice(12,16)),4));
   mesh.userData.v08OpticalLink={sourceScale:.001,method:pupils.method,category,vertices:row.vertices,matched:row.links.filter(r=>r[3]>.999).length,oldOpenSheetLinksDiscarded:true,reflectorMedium:'air'};
  }
  // Signature validation above uses the complete immutable original buffers.
  // The replacement cups must not coexist with the old upper reflectors: they
  // occupy the same cavity and previously produced duplicate facet images.
  // A verified 7.596 mm vertical gap separates these from the lower indicator.
  {
   const g=chrome.geometry,p=g.attributes.position,ix=g.index,keep=[];let upper=0;
   for(let i=0;i<ix.count;i+=3){
    const face=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)],above=face.map(j=>p.getY(j)>.1/.001);
    if(above.every(Boolean))upper++;else if(above.every(v=>!v))keep.push(...face);else throw Error('Visual09 reflector partition crosses an original triangle');
   }
   if(group.name==='MEDIUM__Headlights'&&(upper!==7700||keep.length/3!==2468))throw Error('Visual09 verified reflector partition count changed');
   chrome.userData.v09OriginalIndex=ix;g.setIndex(keep);
   removed.push({material:chrome.material.name,removedDuplicateUpperTriangles:upper,retainedIndicatorTriangles:keep.length/3,originalBufferPreserved:true,signatureValidatedBeforePartition:true});
  }
  evidence.push({group:group.name,removed,indicator,newMeshes:[lens,metal,housing].map(m=>({name:m.name,triangles:m.geometry.index.count/3,vertices:m.geometry.attributes.position.count})),sourceScale:.001});
 }
 const audit={sourceBlend:source.source,sourceUnchanged:source.sourceUnchanged,sourceBytes:source.sourceBytes,sourceMtimeNs:source.sourceMtimeNs,
  method:'Restore 10 original closed inner optics and 10 separately partitioned cups per side; retain source outer cover/vehicle geometry; original low guide uses real shared-material exit interfaces',
  opticalClass:{outerCover:`optical polycarbonate analogue, IOR ${opticalIorV09.outer}`,inner:`PMMA analogue, IOR ${opticalIorV09.inner}; not claimed as measured Tesla composition`},
  lowerIndicator:{sourceMaterial:'Official_Indicator_AmberCrystal',linearTransmittance:indicatorOpticsV09.linearTransmittance,nominalPath:indicatorNominalPath,interpretation:'Source artistic tint calibrated as Beer-Lambert transmission at existing lower optic median path; not a measured absorption spectrum',newGeometryImported:false,UguideLEDControlPreserved:true},
  pupilTransport:{method:pupils.method,oldOpenSheetLinksDiscarded:true,orderedMedia:'environment air / outer PC / cavity air / inner PMMA / reflector air'},
  outerSilhouetteChanged:false,bodyGeometryChanged:false,geometricAlignmentEvidence:'All extracted optic/cup vertices lie within the original cover AABB and behind it along front and home rays (100% source check)',
  realTimeLimit:'Raster layered transmission with source-measured exit interface; not a full spectral path tracer. Browser visual acceptance remains separate.',groups:evidence};
 prepared.set(root,audit);return audit;
}

export function finishHeadlightMediumV09(material,mesh,source){
 if(source.name==='WEB_GlassLights'){
  material.ior=opticalIorV09.outer;material.specularIntensity=1;
  material.userData.v09PhysicalClass='Optical polycarbonate analogue; natural dielectric Fresnel, existing source cover thickness';
 }
 if(['WEB_GlassClear','WEB_GlassBump','WEB_GlassBumpMatteLt'].includes(source.name)){
  material.ior=opticalIorV09.inner;material.specularIntensity=1;material.color.setRGB(1,1,1);material.attenuationColor.setRGB(.998,.998,.998);material.attenuationDistance=1;
  material.userData.v09PhysicalClass='Single PMMA-class optical medium across original front/frosted-back material partitions';
 }
 if(!mesh.geometry.getAttribute('v09RealThickness'))return;
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);shader.uniforms.v09SourceScale={value:mesh.userData.v09OriginalClosedMedium?.sourceScale||.001};
  shader.uniforms.v09AmberTransmittance={value:new THREE.Vector3(...indicatorOpticsV09.linearTransmittance)};
  shader.uniforms.v09AmberNominalPath={value:mesh.userData.v09IndicatorOptic?.nominalAbsorptionPathMetres||1};
  shader.vertexShader='attribute float v09RealThickness,v09ClosedMedium,v09AmberMedium;attribute vec3 v09RealExitNormal;varying float v09MediumThickness,v09MediumValid,v09AmberMask;varying vec3 v09MediumExitNormal;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nv09MediumThickness=v09RealThickness;v09MediumValid=v09ClosedMedium;v09MediumExitNormal=normalMatrix*v09RealExitNormal;v09AmberMask=v09AmberMedium;');
  shader.fragmentShader='uniform float v09SourceScale,v09AmberNominalPath;uniform vec3 v09AmberTransmittance;varying float v09MediumThickness,v09MediumValid,v09AmberMask;varying vec3 v09MediumExitNormal;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,${indicatorOpticsV09.roughness.toFixed(6)},step(.999,v09AmberMask));`);
  // This assignment follows the inherited projected-backing assignment. The
  // opaque cavity distance is never treated as dielectric thickness again.
  const anchor='material.attenuationDistance = attenuationDistance;';
  if(!shader.fragmentShader.includes(anchor)){
   shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',THREE.ShaderChunk.transmission_fragment);
  }
  if(!shader.fragmentShader.includes(anchor))throw Error('Visual09 transmission hook mismatch');
  shader.fragmentShader=shader.fragmentShader.replace(anchor,'material.thickness=mix(material.thickness,v09MediumThickness/v09SourceScale,step(.999,v09MediumValid));\n'+anchor);
  shader.fragmentShader=shader.fragmentShader.replace('material.attenuationColor = attenuationColor;',`material.attenuationColor = mix(attenuationColor,v09AmberTransmittance,step(.999,v09AmberMask));
   material.attenuationDistance=mix(material.attenuationDistance,v09AmberNominalPath,step(.999,v09AmberMask));`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_pars_fragment>',THREE.ShaderChunk.transmission_pars_fragment);
  shader.fragmentShader=shader.fragmentShader.replace('return normalize( refractionVector ) * thickness * modelScale;',
   'return normalize( refractionVector ) * thickness * modelScale / max(.05,abs(dot(normalize(refractionVector),normalize(n))));');
  const mix='material.transmissionAlpha = mix(';
  shader.fragmentShader=shader.fragmentShader.replace(mix,`// Fresnel loss at the actual independent source exit interface.
   vec3 v09Inside=refract(-v,n,1./material.ior);
   vec3 v09Exit=inverseTransformDirection(normalize(v09MediumExitNormal),viewMatrix);
   float v09ExitCos=clamp(dot(normalize(v09Inside),v09Exit),0.,1.);
   float v09F0=pow((material.ior-1.)/(material.ior+1.),2.);
   float v09ExitF=v09F0+(1.-v09F0)*pow(1.-v09ExitCos,5.);
   transmitted.rgb*=mix(1.,1.-v09ExitF,step(.999,v09MediumValid));
   ${mix}`);
 };
 material.customProgramCacheKey=()=>key+'|v09-source-closed-medium-amber-partition-2';
 material.userData.v09RealInterfaces=true;material.userData.transmissionBoundsUndeformed=true;
}
