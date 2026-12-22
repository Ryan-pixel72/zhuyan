import { MeshoptDecoder } from './meshopt-decoder.js';

export const exactTriangleExtension = 'UC_exact_triangle_indices';

// The triangle codec may cycle a triangle's corners. Recover the original
// indices before the vehicle's source-specific optics and wheel checks run.
export function restoreTriangleOrder(indices, rotations) {
  for (let offset = 0, triangle = 0; offset < indices.length; offset += 3, triangle += 1) {
    const rotation = (rotations[triangle >>> 2] >>> ((triangle & 3) * 2)) & 3;
    if (rotation === 0) continue;
    const a = indices[offset];
    const b = indices[offset + 1];
    const c = indices[offset + 2];
    if (rotation === 1) {
      indices[offset] = b;
      indices[offset + 1] = c;
      indices[offset + 2] = a;
    } else if (rotation === 2) {
      indices[offset] = c;
      indices[offset + 1] = a;
      indices[offset + 2] = b;
    } else {
      throw new Error('Invalid vehicle triangle order');
    }
  }
}

export function createExactGeometryExtension(parser) {
  return {
    name: exactTriangleExtension,
    loadBufferView(index) {
      const view = parser.json.bufferViews[index];
      const extension = view.extensions?.[exactTriangleExtension];
      if (!extension) return null;
      return decodeTriangleView(view, extension);
    },
  };

  async function decodeTriangleView(view, { buffer, byteOffset, byteLength, encodedLength, count, byteStride }) {
    const rotationsLength = Math.ceil(count / 12);
    if (count % 3 || ![2, 4].includes(byteStride) || view.byteLength !== count * byteStride ||
        byteLength !== encodedLength + rotationsLength) {
      throw new Error('Invalid vehicle triangle view');
    }
    const source = new Uint8Array(await parser.getDependency('buffer', buffer), byteOffset, byteLength);
    const decoded = await MeshoptDecoder.decodeGltfBufferAsync(count, byteStride, source.subarray(0, encodedLength), 'TRIANGLES', 'NONE');
    const indices = byteStride === 2 ? new Uint16Array(decoded.buffer) : new Uint32Array(decoded.buffer);
    restoreTriangleOrder(indices, source.subarray(encodedLength));
    return indices.buffer;
  }
}
