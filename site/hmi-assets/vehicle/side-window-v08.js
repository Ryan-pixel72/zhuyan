import * as THREE from 'three';

// Source topology already contains the two broad B-pillar covers. They were
// routed through the same absorbing window shader as the windscreen. Classify
// connected source surfaces; never draw a line or change a vertex/normal/UV.
const ATTRIBUTE='sideWindowRegionV08',prepared=new WeakMap(),transportPartitions=new WeakMap(),originalBodyGeometry=new WeakMap();
const FRONT={roughness:.032,attenuation:'#424a58',distance:.006,thickness:.004};
const REAR={roughness:.052,attenuation:'#333b48',distance:.005,thickness:.004};
const PILLAR_COLOR=new THREE.Color('#080a0d');
const REAR_COLOR=new THREE.Color(REAR.attenuation);
function part(mesh){for(let p=mesh;p;p=p.parent){if(p.userData?.part_name)return p.userData.part_name;const m=/^(?:MEDIUM|LOW)__(.+)$/.exec(p.name||'');if(m)return m[1];}return '';}
function signature(g){let h=2166136261;for(const a of [g.attributes.position,g.attributes.normal,g.attributes.uv,g.index])if(a){const bytes=new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength);for(let i=0;i<bytes.length;i++)h=Math.imul(h^bytes[i],16777619)>>>0;}return h.toString(16);}
function classifyBodyGlass(mesh){
 const g=mesh.geometry,p=g.attributes.position,ix=g.index;if(!ix||!p)throw Error('V08 side-window topology requires original indexed geometry');
 const before=signature(g),weld=new Map(),ids=new Int32Array(p.count),parent=[];
 for(let i=0;i<p.count;i++){
  const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e5)).join(',');let id=weld.get(key);
  if(id===undefined){id=parent.length;parent.push(id);weld.set(key,id);}ids[i]=id;
 }
 function find(a){while(parent[a]!==a){parent[a]=parent[parent[a]];a=parent[a];}return a;}
 for(let i=0;i<ix.count;i+=3){const a=find(ids[ix.getX(i)]);parent[find(ids[ix.getX(i+1)])]=a;parent[find(ids[ix.getX(i+2)])]=a;}
 const components=new Map();for(let i=0;i<p.count;i++){const id=find(ids[i]);if(!components.has(id))components.set(id,[]);components.get(id).push(i);}
 mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());scale.set(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));
 const values=new Float32Array(p.count),classified=[],transportRegion=new Uint8Array(p.count),retainedComponents=[];let pillars=0,quarters=0,backlights=0,windscreens=0,roofs=0,cameraLenses=0;
 for(const vertices of components.values()){
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(const i of vertices){const q=[p.getX(i)*scale.x,p.getY(i)*scale.y,p.getZ(i)*scale.z];for(let k=0;k<3;k++){min[k]=Math.min(min[k],q[k]);max[k]=Math.max(max[k],q[k]);}}
  const minimumSide=min[0]*max[0]>0?Math.min(Math.abs(min[0]),Math.abs(max[0])):0;
  let role=0;
  if(minimumSide>.58&&min[1]>.90&&max[1]<1.39&&min[2]>-.50&&max[2]<-.10&&max[2]-min[2]<.30){role=1;pillars++;}
  else if(minimumSide>.55&&min[1]>1.0&&max[2]<-1.0&&min[2]>-1.65&&max[2]-min[2]<.50){role=2;quarters++;}
  if(role){for(const i of vertices)values[i]=role;classified.push({role:role===1?'existing_B_pillar_cover':'existing_rear_quarter_window',vertices:vertices.length,canonicalBounds:{min,max}});}
  // Backlight is a separate, already closed source component. Its material
  // remains the original Body glass; only its transmission draw is separated.
  let optical=role===2?(min[0]>0?1:2):0;
  if(!role&&min[0]<0&&max[0]>0&&Math.max(Math.abs(min[0]),Math.abs(max[0]))<.60&&min[2]<-1.8&&max[2]<-.50){optical=3;backlights++;}
  if(!role&&min[0]<0&&max[0]>0&&min[2]>.14&&max[2]>1.29&&max[2]<1.34&&min[1]>.82&&max[1]<1.37){optical=4;windscreens++;}
  if(!role&&min[0]<0&&max[0]>0&&min[2]>-.60&&max[2]<.30&&min[1]>1.29){optical=5;roofs++;}
  if(optical)for(const i of vertices)transportRegion[i]=optical;
  else{
   const cameraLens=minimumSide>.88&&min[1]>.69&&max[1]<.72&&min[2]>1.07&&max[2]<1.10;
   if(role!==1&&!cameraLens)throw Error('Unclassified retained Body optical component: '+JSON.stringify({min,max}));
   if(cameraLens)cameraLenses++;
   retainedComponents.push({role:cameraLens?'existing_side_camera_lens':'existing_B_pillar_cover',vertices:vertices.length,canonicalBounds:{min,max}});
  }
 }
 if(pillars!==2||quarters!==2||backlights!==1||windscreens!==1||roofs!==1||cameraLenses!==2)throw Error(`V08 Body window topology changed: ${mesh.parent.name}: ${pillars} pillar / ${quarters} quarter / ${backlights} backlight / ${windscreens} windscreen / ${roofs} roof / ${cameraLenses} side-camera components`);
 g.setAttribute(ATTRIBUTE,new THREE.BufferAttribute(values,1));
 const after=signature(g);if(after!==before)throw Error('V08 window classification modified original geometry');
 g.userData.sideWindowV08={classification:'original connected components',classified,originalAttributesUnchanged:true,signatureBefore:before,signatureAfter:after};
 const buckets=Array.from({length:6},()=>({indices:[],sourceTriangleIds:[]}));
 for(let i=0;i<ix.count;i+=3){
  const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2),region=transportRegion[a];
  if(transportRegion[b]!==region||transportRegion[c]!==region)throw Error('V08 source triangle crosses a disconnected window region');
  buckets[region].indices.push(a,b,c);buckets[region].sourceTriangleIds.push(i/3);
 }
 transportPartitions.set(mesh,{buckets,retainedComponents});
 return {mesh:mesh.name,parent:mesh.parent.name,vertices:p.count,...g.userData.sideWindowV08};
}

function indexedDrawGeometry(source,indices){
 const geometry=new THREE.BufferGeometry();
 for(const [name,attribute]of Object.entries(source.attributes))geometry.setAttribute(name,attribute);
 geometry.setIndex(new THREE.BufferAttribute(new source.index.array.constructor(indices),1));
 geometry.userData={...source.userData};
 // Three's default bounds scan every position, including unreferenced vertices.
 // These draws retain the source attributes, so derive bounds from their index.
 const p=source.attributes.position,v=new THREE.Vector3(),box=new THREE.Box3();
 for(const i of indices)box.expandByPoint(v.fromBufferAttribute(p,i));
 const center=box.getCenter(new THREE.Vector3());let radiusSq=0;
 for(const i of indices)radiusSq=Math.max(radiusSq,center.distanceToSquared(v.fromBufferAttribute(p,i)));
 geometry.boundingBox=box;geometry.boundingSphere=new THREE.Sphere(center,Math.sqrt(radiusSq));
 return geometry;
}

function separateBodyTransport(mesh){
 const source=mesh.geometry,{buckets,retainedComponents}=transportPartitions.get(mesh),sourceHash=signature(source);
 if(!buckets||buckets.some(b=>!b.indices.length))throw Error('V08 expected all six original Body index partitions');
 const coverage=new Uint8Array(source.index.count/3);
 for(const bucket of buckets)for(const triangle of bucket.sourceTriangleIds)coverage[triangle]++;
 if(!coverage.every(n=>n===1))throw Error('V08 Body triangle partition duplicates or loses source faces');
 originalBodyGeometry.set(mesh,source);
 const sourceMesh=mesh.name,sourcePart=mesh.parent.name,lod=sourcePart.startsWith('MEDIUM__')?'MEDIUM':'LOW';
 const group=new THREE.Group();group.name=`V08_OpticalComponents_${lod}`;mesh.parent.add(group);
 const report={sourceMesh,sourcePart,sourceVertexCount:source.attributes.position.count,sourceIndexCount:source.index.count,sourceTriangleCount:source.index.count/3,sourceAttributesUnchanged:true,sourceSignatureBefore:sourceHash,sourceSignatureAfter:null,triangleCoverageExactlyOnce:true,retainedComponents,retainedIndexCount:buckets[0].indices.length,retainedTriangleCount:buckets[0].sourceTriangleIds.length,retainedSourceTriangleIds:buckets[0].sourceTriangleIds,partitions:[]};
 mesh.geometry=indexedDrawGeometry(source,buckets[0].indices);
 mesh.userData.v08BodyOpticalPartition={sourceMesh,sourcePart,role:'retained_B_pillars_and_side_camera_lenses',sourceTriangleCount:report.sourceTriangleCount,sourceTriangleIds:buckets[0].sourceTriangleIds};
 const roles=['','QuarterLeft','QuarterRight','Backlight','Windscreen','Roof'];
 for(let region=1;region<=5;region++){
  const bucket=buckets[region],geometry=indexedDrawGeometry(source,bucket.indices),draw=new THREE.Mesh(geometry,mesh.material);
  draw.name=`V08_Optical${roles[region]}_${lod}`;
  draw.position.copy(mesh.position);draw.quaternion.copy(mesh.quaternion);draw.scale.copy(mesh.scale);draw.matrixAutoUpdate=mesh.matrixAutoUpdate;if(!draw.matrixAutoUpdate)draw.matrix.copy(mesh.matrix);
  const metadata={sourceMesh,sourcePart,role:roles[region],sourceTriangleIds:bucket.sourceTriangleIds,sourceTriangleCount:report.sourceTriangleCount,drawIndexCount:bucket.indices.length,drawTriangleCount:bucket.sourceTriangleIds.length,sourceAttributesShared:true,boundsFromReferencedVertices:true};
  draw.userData={...mesh.userData,v08BodyOpticalPartition:metadata};
  // The windscreen stays directly below the original Body node: the established
  // normal repair and edge-finish hooks therefore execute exactly as before.
  // Other components never contain front-windscreen faces and keep their source normals.
  (region===4?mesh.parent:group).add(draw);
  report.partitions.push({mesh:draw.name,...metadata,indexedBoundsLocal:{min:geometry.boundingBox.min.toArray(),max:geometry.boundingBox.max.toArray()},indexedSphereLocal:{center:geometry.boundingSphere.center.toArray(),radius:geometry.boundingSphere.radius}});
 }
 report.sourceSignatureAfter=signature(source);
 if(sourceHash!==report.sourceSignatureAfter)throw Error('V08 optical partition modified source position, normal, UV or indices');
 mesh.userData.v08BodyPartitionProof=report;
 return report;
}

export function prepareSideWindowsV08(root){
 if(prepared.has(root))return prepared.get(root);
 root.updateMatrixWorld(true);const bodyGlass=[],bodyMeshes=[],doors=[];
 root.traverse(mesh=>{if(!mesh.isMesh)return;const name=mesh.material?.name,partName=part(mesh);
  if(name==='WEB_GlassWindsTexture'&&partName==='Body'){bodyGlass.push(classifyBodyGlass(mesh));bodyMeshes.push(mesh);}
  if(name==='WEB_GlassWindsTexture'&&/^Door(?:Fr|Rear)(?:Left|Right)$/.test(partName))doors.push({mesh:mesh.name,parent:mesh.parent.name,part:partName,category:partName.startsWith('DoorFr')?'front_acoustic_window':'rear_privacy_window'});
 });
 const bodyOpticalPartitions=bodyMeshes.map(separateBodyTransport);root.updateMatrixWorld(true);
 const report={bodyGlass,bodyOpticalPartitions,doors,method:'Original connected-surface material partition; source position, normal and UV unchanged; source triangles assigned exactly once to retained B-pillars/side-camera lenses or five closed cabin-window draws per LOD',windshield:'Original front windscreen normal repair and Visual06 finish execute unchanged; windscreen, roof and backlight preserve their glass properties while joining the same view-independent transmission transport as every side pane',textureEvidence:'Original WindsMaskOPC side-window UVs are in one uniform dark patch; this mask cannot supply missing front/rear/pillar material distinction'};
 prepared.set(root,report);return report;
}
export function finishSideWindowsV08(material,mesh){
 if(material.name!=='WEB_GlassWindsTexture')return material;
 const partName=part(mesh);
 if(/^Door(?:Fr|Rear)(?:Left|Right)$/.test(partName)){
  const front=partName.startsWith('DoorFr'),finish=front?FRONT:REAR;
  material.color.set('#ffffff');material.metalness=0;material.roughness=finish.roughness;
  material.transmission=1;material.ior=1.52;material.specularIntensity=1;material.envMapIntensity=1;
  material.attenuationColor.set(finish.attenuation);material.attenuationDistance=finish.distance;
  mesh.updateWorldMatrix(true,false);const scale=mesh.getWorldScale(new THREE.Vector3());material.thickness=finish.thickness/Math.abs(scale.x);
  material.depthWrite=true;material.side=THREE.FrontSide;
  material.userData.worldThicknessMetres=finish.thickness;
  // Source windows are closed, ~3.7 mm shells: the opposite door's cabin-facing
  // surface is FrontSide too. Render each whole window in the existing linear,
  // depth-tested transmission layers, ordered far-to-near by projected bounds.
  // Otherwise the near window samples an opaque-only target where the opposite
  // pane is absent, exposing unfiltered pink sky instead of two panes' absorption.
  // This moves the same draw into the existing pass; it does not darken glass,
  // duplicate its geometry, or alter the Body/windscreen material.
  material.userData.transmissionInner=true;
  material.userData.transmissionInnerLayer=0;
  material.userData.transmissionRestoreDepth=true;
  material.userData.sideWindowV08={part:partName,category:front?'front_acoustic_window':'rear_privacy_window',finish,normalPathTransmissionRGB:material.attenuationColor.toArray().map(v=>Math.pow(v,finish.thickness/finish.distance)),sourceShapeUnchanged:true,transmissionTransport:'original closed door panes, linear far-to-near resolves; opposite pane absorption precedes near pane'};
  material.userData.transmissionBoundsUndeformed=true;
  return material;
 }
 if(partName!=='Body')return material;
 if(!mesh.geometry.getAttribute(ATTRIBUTE))throw Error('prepareSideWindowsV08 must run before Body material finishing');
 const previous=material.onBeforeCompile,priorKey=material.customProgramCacheKey.call(material);
 material.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  shader.uniforms.sidePillarColorV08={value:PILLAR_COLOR};shader.uniforms.sideRearColorV08={value:REAR_COLOR};
  shader.vertexShader='attribute float '+ATTRIBUTE+';varying float vSideWindowRegionV08;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSideWindowRegionV08='+ATTRIBUTE+';');
  shader.fragmentShader='varying float vSideWindowRegionV08;uniform vec3 sidePillarColorV08,sideRearColorV08;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float sidePillarV08=step(.5,vSideWindowRegionV08)*(1.-step(1.5,vSideWindowRegionV08));
   float sideQuarterV08=step(1.5,vSideWindowRegionV08);
   diffuseColor.rgb=mix(diffuseColor.rgb,sidePillarColorV08,sidePillarV08);`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.18,sidePillarV08);
   roughnessFactor=mix(roughnessFactor,${REAR.roughness},sideQuarterV08);`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
   material.specularColor*=mix(1.,1.6666667,sideQuarterV08);
   material.specularF90=mix(material.specularF90,1.,sideQuarterV08);`);
  // The windscreen finisher may already have expanded this chunk. Compose with
  // it instead of replacing its absorption function or front-edge response.
  if(shader.fragmentShader.includes('#include <transmission_fragment>'))shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_fragment>',THREE.ShaderChunk.transmission_fragment);
  shader.fragmentShader=shader.fragmentShader.replace('vec3 pos = vWorldPosition;',`material.transmission*=1.-sidePillarV08;
   material.thickness*=mix(1.,.6666666667,sideQuarterV08);
   material.attenuationColor=mix(material.attenuationColor,sideRearColorV08,sideQuarterV08);
   material.attenuationDistance=mix(material.attenuationDistance,${REAR.distance},sideQuarterV08);
   vec3 pos = vWorldPosition;`);
 };
 material.customProgramCacheKey=()=>`${priorKey}|v08-original-side-components-1`;
 material.userData.sideWindowV08={category:'existing_pillar_and_quarter_surfaces',attribute:ATTRIBUTE,classification:mesh.geometry.userData.sideWindowV08,unchangedClass0:'windscreen, roof and backlight',pillar:{material:'opaque black dielectric exterior trim',roughness:.18,metalness:0,transmission:0},quarter:REAR};
 if(mesh.userData.v08BodyOpticalPartition?.role!=='retained_B_pillars_and_side_camera_lenses'&&mesh.userData.v08BodyOpticalPartition){
  material.userData.transmissionInner=true;material.userData.transmissionInnerLayer=0;material.userData.transmissionRestoreDepth=true;
  material.userData.sideWindowV08.transmissionTransport={...mesh.userData.v08BodyOpticalPartition,materialProperties:'Windscreen/roof/backlight unchanged Body glass and original windscreen finish; quarter retains existing REAR finish'};
 }
 material.userData.transmissionBoundsUndeformed=true;
 return material;
}
