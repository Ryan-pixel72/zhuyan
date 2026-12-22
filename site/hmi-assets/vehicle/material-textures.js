import * as THREE from 'three';
import { readExactVehicleBytes, requireActive } from './vehicle-download-v4.js';
import { decodeVehicleImage, vehicleReadbackCanvas } from './vehicle-raster-v1.js';
export const detailTextures={lightsBump:null,wheelBump:null};
function configureBump(texture, name){
  Object.assign(texture, {
    name,
    colorSpace: THREE.NoColorSpace,
    flipY: false,
    anisotropy: 8,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter
  });
  texture.needsUpdate=true;
  return texture;
}

export async function loadExactWheelTexture(name, signal) {
  try {
    return await loadWheelMask(name, signal);
  } catch (error) {
    requireActive(signal);
    console.warn('改用原轮胎纹理', error);
  }
  const loader = new THREE.TextureLoader();
  async function load(filename) {
    let blob;
    if (filename.endsWith('.webp')) {
      const bytes = await readExactVehicleBytes(filename, signal);
      blob = new Blob([bytes], { type: 'image/webp' });
    } else {
      const response = await fetch(new URL(filename, import.meta.url), { signal, priority: 'low' });
      if (!response.ok) throw new Error('无法读取 ' + filename);
      blob = await response.blob();
    }
    const url = URL.createObjectURL(blob);
    try {
      const texture = await loader.loadAsync(url);
      if (signal?.aborted) {
        texture.dispose();
        requireActive(signal);
      }
      return texture;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  try {
    return await load(`${name}-exact.webp`);
  } catch (error) {
    requireActive(signal);
    return load(`${name}.png`);
  }
}

async function loadWheelMask(name, signal) {
  const bytes = await readExactVehicleBytes(`${name}-r8-v1.bin`, signal, 'auto');
  const tileSize = 4096;
  const width = tileSize * 2;
  const stripeHeight = 128;
  const plane = new Uint8Array(width * width);
  const canvas = vehicleReadbackCanvas(tileSize, stripeHeight);
  const context = canvas.getContext('2d', { colorSpace: 'srgb', willReadFrequently: true });
  if (!context || bytes.byteLength <= 16) throw new Error('轮胎纹理读取失败');
  const lengths = new DataView(bytes, 0, 16);
  let cursor = 16;
  try {
    for (let tile = 0; tile < 4; tile += 1) {
      const length = lengths.getUint32(tile * 4, true);
      const image = await decodeVehicleImage(new Uint8Array(bytes, cursor, length));
      cursor += length;
      try {
        requireActive(signal);
        if (image.width !== tileSize || image.height !== tileSize) throw new Error('轮胎纹理尺寸无效');
        const start = (tile % 2) * tileSize + Math.floor(tile / 2) * tileSize * width;
        for (let y = 0; y < tileSize; y += stripeHeight) {
          context.drawImage(image, 0, y, tileSize, stripeHeight, 0, 0, tileSize, stripeHeight);
          const { data } = context.getImageData(0, 0, tileSize, stripeHeight);
          for (let row = 0; row < stripeHeight; row += 1) {
            const source = row * tileSize * 4;
            const destination = start + (y + row) * width;
            for (let x = 0; x < tileSize; x += 1) plane[destination + x] = data[source + x * 4];
          }
        }
      } finally {
        image.close?.();
      }
    }
    if (cursor !== bytes.byteLength) throw new Error('轮胎纹理数据不完整');
  } finally {
    canvas.width = canvas.height = 1;
  }
  // Both authored shaders read only the first channel. Preserve every sample,
  // the full 8K resolution, and the original mip filtering in a native R8 texture.
  const texture = new THREE.DataTexture(plane, width, width, THREE.RedFormat, THREE.UnsignedByteType);
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export async function loadWheelDetailTexture(signal){
  if (!detailTextures.wheelBump) {
    const texture = await loadExactWheelTexture('wheel-bump', signal);
    detailTextures.wheelBump = configureBump(texture, 'Original_WheelBMP_8192');
  }
  return detailTextures.wheelBump;
}

export async function loadVehicleLightDetail(root){
  let embedded;
  root.traverse(mesh=>{
    if(!embedded && mesh.isMesh && mesh.material?.name==='WEB_LightsTex' && mesh.material.map?.name==='LightsBMP'){
      embedded=mesh.material.map;
    }
  });
  // LightsBMP in the GLB is byte-for-byte identical to lights-bump.jpg. A
  // separate texture can interpret the shared decoded pixels as linear data.
  const texture=embedded?.clone() ?? await new THREE.TextureLoader().loadAsync('/zhuyan/hmi-assets/vehicle/lights-bump.jpg');
  detailTextures.lightsBump = configureBump(texture, 'Original_LightsBMP_4096');
}
