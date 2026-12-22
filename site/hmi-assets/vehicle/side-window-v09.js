import * as THREE from 'three';
import {prepareSideWindowsV08,finishSideWindowsV08} from './side-window-v08.js';

// V09 changes only the already identified original B-pillar covers. V08 owns
// every glass pane, transport partition and the established windscreen finish.
const prepared=new WeakMap();
const ATTRIBUTE='sideWindowRegionV08';
function signature(geometry){
 let hash=2166136261;
 for(const attribute of [geometry.attributes.position,geometry.attributes.normal,geometry.attributes.uv,geometry.index]){
  if(!attribute)continue;
  const bytes=new Uint8Array(attribute.array.buffer,attribute.array.byteOffset,attribute.array.byteLength);
  for(const byte of bytes)hash=Math.imul(hash^byte,16777619)>>>0;
 }
 return hash.toString(16);
}
function drawGeometry(source,indices){
 const geometry=new THREE.BufferGeometry();
 for(const [name,attribute]of Object.entries(source.attributes))geometry.setAttribute(name,attribute);
 geometry.setIndex(new THREE.BufferAttribute(new source.index.array.constructor(indices),1));
 geometry.userData={...source.userData};
 const box=new THREE.Box3(),point=new THREE.Vector3();
 for(const i of indices)box.expandByPoint(point.fromBufferAttribute(source.attributes.position,i));
 const center=box.getCenter(new THREE.Vector3());let radiusSquared=0;
 for(const i of indices)radiusSquared=Math.max(radiusSquared,center.distanceToSquared(point.fromBufferAttribute(source.attributes.position,i)));
 geometry.boundingBox=box;geometry.boundingSphere=new THREE.Sphere(center,Math.sqrt(radiusSquared));
 return geometry;
}
function pillarMaterial(){
 const material=new THREE.MeshPhysicalMaterial({
  name:'WEB_V09_B_PillarSatinCoat',color:'#080a0d',metalness:0,
  roughness:.24,ior:1.50,specularIntensity:1,envMapIntensity:1,
  // This strongly absorbing structural cover has one visible dielectric
  // interface. A second .7 clearcoat lobe made the black trim a silver band.
  clearcoat:0,clearcoatRoughness:.13,
  transmission:0,transparent:false,depthWrite:true,side:THREE.FrontSide
 });
 material.userData={web_role:'side_pillar_structural_trim',transmissionBoundsUndeformed:true,
  visual09Pillar:{
   construction:'Original broad B-pillar cover faces, independent strongly absorbing opaque black dielectric',
   opticalInterface:'Single physical dielectric Fresnel interface, IOR1.50; redundant clearcoat lobe removed; no fixed reflection stripe',
   baseRoughness:.24,coatRoughness:.13,coatWeight:0,
   sameWorldEnvironment:true,noGeometryEdits:true,noEmission:true,
   priorInheritedGlass:{ior:1.46,specularIntensity:.6,envMapIntensity:.7,materialTransmission:1,shaderTransmission:0},
   sourceOfFinish:'Art-directed opaque coated-trim response calibrated against supplied Sketch; no measured OEM coating data claimed'
  }};
 return material;
}

export function prepareSideWindowsV09(root){
 if(prepared.has(root))return prepared.get(root);
 const inherited=prepareSideWindowsV08(root),sources=[];
 root.traverse(mesh=>{
  if(mesh.isMesh&&mesh.userData.v08BodyOpticalPartition?.role==='retained_B_pillars_and_side_camera_lenses')sources.push(mesh);
 });
 const expectedLevels=new Set();
 root.traverse(node=>{if(/^LOD_(MEDIUM|LOW)$/.test(node.name))expectedLevels.add(node.name.slice(4));});
 const actualLevels=sources.map(source=>source.parent.name.split('__')[0]);
 if(!expectedLevels.size||actualLevels.length!==expectedLevels.size||
  [...expectedLevels].some(level=>actualLevels.filter(actual=>actual===level).length!==1)){
  throw Error('V09 expected one retained source draw per authored vehicle branch');
 }
 const partitions=[];
 for(const mesh of sources){
  const source=mesh.geometry,region=source.getAttribute(ATTRIBUTE),index=source.index;
  if(!region||!index)throw Error('V09 B-pillar split requires V08 original component classification');
  const before=signature(source),pillar=[],camera=[],triangleCoverage=new Uint8Array(index.count/3);
  for(let i=0;i<index.count;i+=3){
   const tri=[index.getX(i),index.getX(i+1),index.getX(i+2)],roles=tri.map(v=>region.getX(v));
   if(!roles.every(r=>r===roles[0])||![0,1].includes(roles[0]))throw Error('V09 retained Body triangle crosses a pillar/camera boundary');
   (roles[0]===1?pillar:camera).push(...tri);triangleCoverage[i/3]++;
  }
  if(!pillar.length||!camera.length||!triangleCoverage.every(n=>n===1))throw Error('V09 pillar partition lost or duplicated source triangles');
  const lod=mesh.parent.name.startsWith('MEDIUM__')?'MEDIUM':'LOW';
  const pillarIndices=new Set(pillar),left=[],right=[],positions=source.attributes.position;
  for(const i of pillarIndices)(positions.getX(i)<0?left:right).push(i);
  const expected=lod==='MEDIUM'?690:190;
  if(left.length!==expected||right.length!==expected)throw Error(`V09 pillar source changed: ${lod} ${left.length}/${right.length}, expected ${expected}`);
  // New draw shares every original attribute; only disjoint source triangle
  // subsets receive an independent material. The source index itself is intact.
  const group=new THREE.Group();group.name=`V09_B_PillarMaterial_${lod}`;mesh.parent.add(group);
  const pillarDraw=new THREE.Mesh(drawGeometry(source,pillar),pillarMaterial());
  pillarDraw.name=`V09_OriginalB_Pillars_${lod}`;
  pillarDraw.position.copy(mesh.position);pillarDraw.quaternion.copy(mesh.quaternion);pillarDraw.scale.copy(mesh.scale);
  pillarDraw.matrixAutoUpdate=mesh.matrixAutoUpdate;if(!mesh.matrixAutoUpdate)pillarDraw.matrix.copy(mesh.matrix);
  pillarDraw.castShadow=true;pillarDraw.receiveShadow=true;
  const proof={sourceMesh:mesh.name,sourceParent:mesh.parent.name,lod,
   sourceIndexCount:index.count,pillarIndexCount:pillar.length,cameraIndexCount:camera.length,
   originalPillarVerticesPerSide:expected,triangleCoverageExactlyOnce:true,
   sourceSignatureBefore:before,sourceSignatureAfter:signature(source),
   positionNormalUvShared:true,sourceIndexUnchanged:true,
   unchanged:'All front/rear/quarter panes, windscreen, roof/backlight, their absorption, refraction transport, normals and edge finish',
   material:'Dedicated opaque black dielectric with independent satin clearcoat'};
  if(proof.sourceSignatureBefore!==proof.sourceSignatureAfter)throw Error('V09 changed source Body attributes');
  pillarDraw.userData={part_name:'Body',v09PillarPartition:proof};group.add(pillarDraw);
  mesh.geometry=drawGeometry(source,camera);
  mesh.userData.v09PillarPartition={...proof,role:'retained_side_camera_lenses_only'};
  partitions.push(proof);
 }
 root.updateMatrixWorld(true);
 const report={...inherited,pillarPartitionsV09:partitions,
  scope:'B-pillar material isolation only; no glass transparency, camera, environment, geometry or normal changes',
  visualAcceptance:'Requires root fixed-camera browser comparison; structural verification is not visual acceptance'};
 prepared.set(root,report);return report;
}

export function finishSideWindowsV09(material,mesh){
 if(material.name==='WEB_V09_B_PillarSatinCoat')return material;
 return finishSideWindowsV08(material,mesh);
}
