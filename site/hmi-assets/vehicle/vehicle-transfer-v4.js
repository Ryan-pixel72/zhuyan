import modelIndex from './model-exact-v2.json' with { type: 'json' };
import { decodeVehicleGzip, readExactVehicleBytes, requireActive, vehicleDownloadProgress } from './vehicle-download-v4.js';

const media = VEHICLE_STARTUP_MEDIA;
const startupFiles = [...modelIndex.parts.map(({ name, transferBytes }) => [name, transferBytes]), ...media];
let transfer;
let mediaWarmup;

async function downloadModel(signal, priority) {
  const { bytes, parts } = modelIndex;
  const model = new Uint8Array(bytes);
  await Promise.all(parts.map(async ({ name, offset, bytes: length, transferBytes }) => {
    const packed = await readExactVehicleBytes(name, signal, priority, transferBytes);
    const decoded = await decodeVehicleGzip(packed);
    if (decoded.byteLength !== length) throw new Error('车辆资源不完整');
    model.set(new Uint8Array(decoded), offset);
  }));
  return model.buffer;
}

export function readVehicleStartupProgress() {
  return vehicleDownloadProgress(startupFiles);
}

// Start the original model download while the renderer module is being parsed.
// The renderer takes over the same promise, without a second transfer.
export function prepareVehicleTransfer(foreground = false) {
  if (foreground && !mediaWarmup) {
    const controller = new AbortController();
    mediaWarmup = controller;
    Promise.allSettled(media.map(([name, bytes]) => readExactVehicleBytes(name, controller.signal, 'auto', bytes)))
      .finally(() => { if (mediaWarmup === controller) mediaWarmup = undefined; });
  }
  if (transfer) return;
  const controller = new AbortController();
  const model = downloadModel(controller.signal, foreground ? 'auto' : 'low').catch(error => {
    controller.abort(error);
    throw error;
  });
  model.catch(() => {});
  transfer = { controller, model };
}

export function cancelVehicleTransfer() {
  transfer?.controller.abort();
  mediaWarmup?.abort();
  transfer = undefined;
  mediaWarmup = undefined;
}

export async function takeVehicleTransfer(signal) {
  requireActive(signal);
  if (!transfer) prepareVehicleTransfer(true);
  const current = transfer;
  const abort = () => current.controller.abort(signal.reason);
  signal.addEventListener('abort', abort, { once: true });
  try {
    const model = await current.model;
    requireActive(signal);
    return model;
  } finally {
    signal.removeEventListener('abort', abort);
    if (transfer === current) transfer = undefined;
  }
}
