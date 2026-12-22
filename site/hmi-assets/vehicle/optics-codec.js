// Lossless, byte-planar numeric arrays. A float32 is used only if the source
// JS number round-trips exactly. The wire format is always little endian.
const formats = { u8: 'Uint8', u16: 'Uint16', f32: 'Float32', f64: 'Float64' };
const strides = { u8: 1, u16: 2, f32: 4, f64: 8 };

export function encodeOptics(data) {
  const blocks = [];
  let offset = 0;
  const metadata = JSON.stringify(data, (_, item) => {
    if (!Array.isArray(item) || item.length < 20) return item;
    const width = Array.isArray(item[0]) ? item[0].length : 0;
    if (width && !item.every(row => Array.isArray(row) && row.length === width)) return item;
    const values = width ? item.flat() : item;
    if (!values.every(Number.isFinite)) return item;
    const format = values.every(n => n >= 0 && n <= 65535 && Number.isInteger(n))
      ? (values.every(n => n <= 255) ? 'u8' : 'u16')
      : (values.every(n => n === Math.fround(n)) ? 'f32' : 'f64');
    const stride = strides[format];
    const bytes = new Uint8Array(stride * values.length);
    const tmp = new DataView(new ArrayBuffer(stride));
    for (let i = 0; i < values.length; i++) {
      tmp['set' + formats[format]](0, values[i], true);
      for (let b = 0; b < stride; b++) bytes[b * values.length + i] = tmp.getUint8(b);
    }
    const record = { $array: format, offset, width, length: values.length };
    blocks.push(bytes);
    offset += bytes.length;
    return record;
  });
  const header = new TextEncoder().encode(metadata);
  const output = new Uint8Array(4 + header.length + offset);
  new DataView(output.buffer).setUint32(0, header.length, true);
  output.set(header, 4);
  offset = header.length + 4;
  for (const block of blocks) {
    output.set(block, offset);
    offset += block.length;
  }
  return output;
}

export function decodeOptics(buffer) {
  const view = new DataView(buffer);
  const size = view.getUint32(0, true);
  const json = new TextDecoder().decode(new Uint8Array(buffer, 4, size));
  return JSON.parse(json, (_, item) => {
    if (!item?.$array) return item;
    const { $array: format, offset, width, length } = item;
    const stride = strides[format];
    const start = 4 + size + offset;
    if (!stride || start + length * stride > buffer.byteLength) throw new Error('光学数据不完整');
    const tmp = new DataView(new ArrayBuffer(stride));
    const values = new Array(length);
    for (let i = 0; i < length; i++) {
      for (let b = 0; b < stride; b++) tmp.setUint8(b, view.getUint8(start + b * length + i));
      values[i] = tmp['get' + formats[format]](0, true);
    }
    if (!width) return values;
    const result = [];
    for (let i = 0; i < length; i += width) result.push(values.slice(i, i + width));
    return result;
  });
}
