import { readExactVehicleBytes } from './vehicle-download-v3.js';

const base = new URL('.', import.meta.url);
let transfer;

async function downloadModel(signal) {
  const response = await fetch(new URL('model-exact-v2.json', base), { signal, priority: 'high' });
  if (!response.ok) throw new Error('无法读取车辆清单');
  const { bytes, parts } = await response.json();
  const model = new Uint8Array(bytes);
  await Promise.all(parts.map(async ({ name, offset, bytes: length, transferBytes }) => {
    const packed = await readExactVehicleBytes(name, signal, 'low', transferBytes);
    const header = new Uint8Array(packed, 0, Math.min(packed.byteLength, 2));
    const isGzip = header[0] === 31 && header[1] === 139;
    const decoded = isGzip
      ? await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      : packed;
    if (decoded.byteLength !== length) throw new Error('车辆资源不完整');
    model.set(new Uint8Array(decoded), offset);
  }));
  return model.buffer;
}

// Start the original model download while the renderer module is being parsed.
// The renderer takes over the same promise, without a second transfer.
export function prepareVehicleTransfer() {
  if (transfer || typeof DecompressionStream !== 'function') return;
  const controller = new AbortController();
  const model = downloadModel(controller.signal).catch(error => {
    controller.abort(error);
    throw error;
  });
  model.catch(() => {});
  transfer = { controller, model };
}

export function cancelVehicleTransfer() {
  transfer?.controller.abort();
  transfer = undefined;
}

export async function takeVehicleTransfer(signal) {
  signal.throwIfAborted();
  prepareVehicleTransfer();
  const current = transfer;
  const abort = () => current.controller.abort(signal.reason);
  signal.addEventListener('abort', abort, { once: true });
  try {
    const model = await current.model;
    signal.throwIfAborted();
    return model;
  } finally {
    signal.removeEventListener('abort', abort);
    if (transfer === current) transfer = undefined;
  }
}
