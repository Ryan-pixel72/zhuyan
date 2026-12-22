const base = new URL('.', import.meta.url);
let transfer;

async function fetchChecked(name, signal, priority) {
  const response = await fetch(new URL(name, base), { signal, priority });
  if (!response.ok) throw new Error('无法读取车辆资源 ' + name);
  return response;
}

async function downloadModel(signal) {
  const { bytes, parts } = await (await fetchChecked('model-exact-v2.json', signal, 'high')).json();
  const model = new Uint8Array(bytes);
  await Promise.all(parts.map(async ({ name, offset, bytes: length }) => {
    const packed = await (await fetchChecked(name, signal, 'low')).arrayBuffer();
    const header = new Uint8Array(packed, 0, 2);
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
