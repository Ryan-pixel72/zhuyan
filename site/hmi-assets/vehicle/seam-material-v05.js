import * as THREE from 'three';
import { decodeVehicleGzip, readExactVehicleBytes } from './vehicle-download-v4.js';

// Three r180 runtime seam isolation. Material isolation follows the actual folded paint lip.
// No screen coordinates, image mask, displacement, topology or UV changes.
const prepared = new WeakMap();
const VERSION = 'v06-geometric-seam-distance-5';
const FULL_BLACK_METRES = .0005;
const FEATHER_END_METRES = .0012;

// Optional lossless copies of the vertex fields produced by buildDistanceAttribute.
export async function loadPreparedSeams(signal) {
  const bytes = await decodeVehicleGzip(await readExactVehicleBytes('seams-v06.gz', signal, 'auto'));
  const length = new DataView(bytes).getUint32(0,true);
  const records = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,length)));
  return {records,bytes,start:4 + Math.ceil(length/4)*4};
}
function readPreparedSeam(mesh,cache) {
  const entry=cache?.records[mesh.parent.name+'/'+mesh.name], source=mesh.geometry;
  if (!entry || source.attributes.position.count!==entry.count || source.index.count!==entry.indices) return null;
  if (!entry.stats.adopted) return {stats:entry.stats,geometry:null};
  const stamp=entry.stats.before;
  if (checksum(source.attributes.position)!==stamp.position || checksum(source.index)!==stamp.index ||
      checksum(source.attributes.normal)!==stamp.normal) return null;
  const offset=cache.start+entry.offset, n=entry.count;
  if (offset+n*8>cache.bytes.byteLength) return null;
  const geometry=source.clone();
  geometry.setAttribute('seamDistance',new THREE.BufferAttribute(new Float32Array(cache.bytes,offset,n),1));
  geometry.setAttribute('seamFold',new THREE.BufferAttribute(new Float32Array(cache.bytes,offset+n*4,n),1));
  return {stats:entry.stats,geometry};
}

function sourcePart(mesh) {
  for (let node = mesh; node; node = node.parent) {
    const part = node.userData?.part_name || node.name.replace(/^(?:LOW|MEDIUM)__/, '');
    if (/^(?:Body|DoorFrLeft|DoorFrRight|DoorRearLeft|DoorRearRight)$/.test(part)) return part;
  }
  return null;
}

// A small in-memory checksum, not a hash of the GLB or any original asset file.
function checksum(attribute) {
  if (!attribute) return null;
  const array = attribute.isInterleavedBufferAttribute ? attribute.data.array : attribute.array;
  const bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
  let hash = 2166136261;
  for (let i = 0; i < bytes.length; i++) hash = Math.imul(hash ^ bytes[i], 16777619);
  return `${attribute.count}:${attribute.itemSize}:${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

function shapeSignature(geometry) {
  return {
    position: checksum(geometry.getAttribute('position')),
    index: checksum(geometry.index),
    normal: checksum(geometry.getAttribute('normal')),
    uv: checksum(geometry.getAttribute('uv')),
    groups: JSON.stringify(geometry.groups),
    drawRange: JSON.stringify(geometry.drawRange)
  };
}

function inSeamRegion(ax, ay, az, bx, by, bz) {
  const x = (ax + bx) * .5, y = (ay + by) * .5, z = (az + bz) * .5;
  if (Math.abs(x) <= .82 || y <= .28 || y >= .96) return false;
  if (!((z > .88 && z < .98) || (z > -.26 && z < -.13))) return false;
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  return Math.abs(dy) > .15 * Math.hypot(dx, dy, dz);
}

function buildDistanceAttribute(mesh) {
  const original = mesh.geometry;
  const position = original?.getAttribute('position'), index = original?.index;
  if (!position || !index) throw new Error('V05 seam isolation requires the indexed source paint primitive');
  mesh.updateWorldMatrix(true, false);
  // At loading time the car is at the origin. These coordinates are used only
  // once to build an object-attached scalar attribute; it cannot swim in motion.
  const points = new Float64Array(position.count * 3), welded = new Uint32Array(position.count);
  const unique = [], weldMap = new Map(), scratch = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    scratch.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
    points[i * 3] = scratch.x; points[i * 3 + 1] = scratch.y; points[i * 3 + 2] = scratch.z;
    const key = `${Math.round(scratch.x * 1e6)},${Math.round(scratch.y * 1e6)},${Math.round(scratch.z * 1e6)}`;
    let id = weldMap.get(key);
    if (id === undefined) { id = unique.length; unique.push([scratch.x, scratch.y, scratch.z]); weldMap.set(key, id); }
    welded[i] = id;
  }
  // Only relevant candidate edges enter this map, keeping load-time memory small.
  const edges = new Map();
  let degenerateTriangles = 0;
  function recordEdge(a, b, flag) {
    if (a === b) return;
    const A = unique[a], B = unique[b];
    if (!inSeamRegion(...A, ...B)) return;
    if (a > b) [a, b] = [b, a];
    const key = `${a}:${b}`;
    const edge = edges.get(key);
    if (edge) { edge.flags |= flag; edge.faces++; }
    else edges.set(key, {a, b, flags: flag, faces: 1});
  }
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    const ai = a * 3, bi = b * 3, ci = c * 3;
    const ux = points[bi] - points[ai], uy = points[bi + 1] - points[ai + 1], uz = points[bi + 2] - points[ai + 2];
    const vx = points[ci] - points[ai], vy = points[ci + 1] - points[ai + 1], vz = points[ci + 2] - points[ai + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz);
    if (length < 1e-15) { degenerateTriangles++; continue; }
    const flag = Math.abs(nz / length) > .3 ? 1 : 2;
    recordEdge(welded[a], welded[b], flag);
    recordEdge(welded[b], welded[c], flag);
    recordEdge(welded[c], welded[a], flag);
  }
  const guides = [];
  for (const edge of edges.values()) {
    if (edge.flags !== 3) continue; // Must separate a return face and a main face.
    const A = unique[edge.a], B = unique[edge.b];
    const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], lengthSquared = dx * dx + dy * dy + dz * dz;
    if (lengthSquared > 1e-20) guides.push([A[0], A[1], A[2], dx, dy, dz, lengthSquared]);
  }
  const stats = {
    version: VERSION, part: sourcePart(mesh), vertexCount: position.count,
    triangleCount: index.count / 3, logicalWeldedVertices: unique.length,
    candidateEdges: edges.size, guideSegments: guides.length, degenerateTriangles,
    fullBlackMetres: FULL_BLACK_METRES, featherEndMetres: FEATHER_END_METRES,
    verticesWithinCore: 0, verticesWithinFeather: 0,
    guideLengthMetres: guides.reduce((sum, g) => sum + Math.sqrt(g[6]), 0)
  };
  if (!guides.length) { stats.adopted = false; stats.reason = 'No eligible fold boundary'; return {stats, geometry: null}; }
  const distance = new Float32Array(position.count);
  const fold = new Float32Array(position.count);
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
  const sourceNormals = original.getAttribute('normal');
  for (let i = 0; i < position.count; i++) {
    const x = points[i * 3], y = points[i * 3 + 1], z = points[i * 3 + 2];
    let bestSquared = Infinity;
    for (const g of guides) {
      const px = x - g[0], py = y - g[1], pz = z - g[2];
      const t = Math.max(0, Math.min(1, (px * g[3] + py * g[4] + pz * g[5]) / g[6]));
      const dx = px - t * g[3], dy = py - t * g[4], dz = pz - t * g[5];
      bestSquared = Math.min(bestSquared, dx * dx + dy * dy + dz * dz);
    }
    const value = Math.sqrt(bestSquared);
    distance[i] = value;
    scratch.fromBufferAttribute(sourceNormals, i).applyMatrix3(normalMatrix).normalize();
    fold[i] = Math.abs(scratch.z);
    if (value <= FULL_BLACK_METRES) stats.verticesWithinCore++;
    if (value <= FEATHER_END_METRES) stats.verticesWithinFeather++;
  }
  const before = shapeSignature(original), geometry = original.clone();
  geometry.setAttribute('seamDistance', new THREE.Float32BufferAttribute(distance, 1));
  geometry.setAttribute('seamFold', new THREE.Float32BufferAttribute(fold, 1));
  const after = shapeSignature(geometry);
  const sourceUnchanged = shapeSignature(original);
  const unchanged = JSON.stringify(before) === JSON.stringify(after) && JSON.stringify(before) === JSON.stringify(sourceUnchanged);
  if (!unchanged) { geometry.dispose(); throw new Error('V05 seam isolation changed source shape, normals, UVs, indices or groups'); }
  stats.adopted = true;
  stats.shapeAttributesUnchanged = true;
  stats.before = before; stats.after = after;
  return {stats, geometry};
}

/** Returns a per-mesh material clone; the caller assigns it and registers it in paint controls. */
export function prepareSeamMaterial(mesh, material, cache) {
  if (!mesh?.isMesh || !sourcePart(mesh) || material?.name !== 'WEB_CarPaint') return material;
  if (prepared.has(mesh)) return prepared.get(mesh);
  if (!material.isMeshPhysicalMaterial) throw new Error('V05 seam material expects the current physical paint material');
  const {stats, geometry} = readPreparedSeam(mesh,cache) || buildDistanceAttribute(mesh);
  mesh.userData.visual05Seam = stats;
  if (!geometry) return material;
  const next = material.clone();
  const previousCompile = material.onBeforeCompile;
  const previousKey = material.customProgramCacheKey.call(material);
  next.userData = {...material.userData, visual05SeamMaterial: VERSION, transmissionBoundsUndeformed: true};
  next.onBeforeCompile = function(shader, renderer) {
    previousCompile.call(this, shader, renderer);
    for (const [source, marker] of [[shader.vertexShader, '#include <begin_vertex>'], [shader.fragmentShader, '#include <metalnessmap_fragment>'], [shader.fragmentShader, '#include <lights_physical_fragment>']]) {
      if (!source.includes(marker)) throw new Error(`V05 seam shader requires Three r180 chunk ${marker}`);
    }
    shader.vertexShader = 'attribute float seamDistance;attribute float seamFold;\nvarying float vSeamDistance;varying float vSeamFold;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeamDistance=seamDistance;vSeamFold=seamFold;');
    shader.fragmentShader = 'varying float vSeamDistance;varying float vSeamFold;\n' + shader.fragmentShader;
    // roughnessFactor and metalnessFactor both exist after this chunk. Apply
    // the dielectric base before lights_physical_fragment constructs material.
    shader.fragmentShader = shader.fragmentShader.replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
      float visual05SeamMask=1.-smoothstep(${FULL_BLACK_METRES},${FEATHER_END_METRES},vSeamDistance);
      // The narrow dark opening and the turned-in paint lip have different BRDFs.
      // Restrict glare suppression to the actual return-face orientation, keeping
      // the adjacent broad purple panel and its clearcoat unchanged.
      float seamReturn=(1.-smoothstep(.001,.0045,vSeamDistance))*smoothstep(.16,.60,vSeamFold);
      float seamReflectMask=max(visual05SeamMask,seamReturn);
      float seamBevel=(1.-smoothstep(.001,.0045,vSeamDistance))*smoothstep(.025,.09,vSeamFold)*(1.-smoothstep(.2,.5,vSeamFold));
      roughnessFactor=mix(roughnessFactor,.6,seamBevel);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.010,.017),seamReturn*.8);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.0030,.0034,.0042),visual05SeamMask);
      metalnessFactor=mix(metalnessFactor,0.,seamReflectMask);
      roughnessFactor=mix(roughnessFactor,.78,seamReflectMask);
    `);
    // The physical struct now exists; change only the local seam BRDF, before
    // direct/IBL evaluation. Exterior paint and global lights remain unchanged.
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      material.specularColor*=mix(1.,.06,seamBevel);
      material.specularColor=mix(material.specularColor,vec3(.006),seamReflectMask);
      #ifdef USE_CLEARCOAT
        material.clearcoat*=(1.-seamReflectMask)*(1.-seamBevel);
      #endif
    `);
  };
  next.customProgramCacheKey = () => `${previousKey}|${VERSION}`;
  next.needsUpdate = true;
  mesh.geometry = geometry;
  prepared.set(mesh, next);
  return next;
}
