import { decodeOptics } from './optics-codec.js';
import previousModel from './model-exact-v2.json' with { type: 'json' };
import currentModel from './model-exact-v3.json' with { type: 'json' };
import { enableVehicleRanges, hasCachedVehicleAssets, decodeVehicleGzip, readExactVehicleBytes, requireActive, vehicleDownloadProgress } from './vehicle-download-v4.js';

const media = VEHICLE_STARTUP_MEDIA;
const optics = VEHICLE_OPTICS;
let modelIndex = currentModel;
let modelChoice;
// A returning visitor with an intact earlier texture set pays no upgrade cost.
function chooseModel() {
  return modelChoice ??= hasCachedVehicleAssets(previousModel.parts.slice(0,3).map(p=>p.name))
    .then(cached => modelIndex = cached ? previousModel : currentModel);
}

export async function loadVehicleOptics(signal) {
  const bytes = await readExactVehicleBytes(optics[0], signal, 'auto', optics[1]);
  requireActive(signal);
  const json = await decodeVehicleGzip(bytes);
  requireActive(signal);
  return decodeOptics(json);
}
let transfer;
let mediaWarmup;

// Warm a second part only when the first actually transferred at >= 10 Mbps.
// Retain both promises for handoff, including on browsers without CacheStorage.
let head;
export function warmVehicleHead(onCached, onFastLink) {
  if (head || transfer || document.hidden || navigator.connection?.saveData) return;
  const controller = new AbortController();
  const session = { controller, pending: new Map() };
  head = session;
  chooseModel().then(async ({parts}) => {
    const cached = await hasCachedVehicleAssets([
      ...parts.map(part => part.name), ...media.map(([name]) => name),
      optics[0], 'seams-v06.gz', 'lamp-depth-MEDIUM.bin',
    ]);
    if (head !== session || document.hidden) return;
    if (cached && onCached) {
      head = undefined;
      onCached();
      return;
    }
    // A slow network can still render a fully cached model before the click.
    // On a miss, keep speculative downloads limited to fast connections.
    if (navigator.connection?.effectiveType && navigator.connection.effectiveType !== '4g') {
      head = undefined;
      return;
    }
    const warm = part => {
      requireActive(controller.signal);
      const bytes = readExactVehicleBytes(part.name, controller.signal, 'low', part.transferBytes);
      session.pending.set(part.name, bytes);
      return bytes;
    };
    const started = performance.now();
    await warm(parts[0]);
    if (head !== session || document.hidden || navigator.connection?.saveData) return;
    const ms = performance.now() - started;
    // A single local cache hit must not qualify a slow connection. Use two
    // actual network responses before signalling desktop interaction readiness.
    const first = performance.getEntriesByName(new URL(parts[0].name, import.meta.url).href).pop();
    if (parts[0].transferBytes / ms < 1250 || (ms <= 150 && !first?.transferSize)) return;
    await warm(parts[1]);
    if (head !== session || document.hidden || navigator.connection?.saveData) return;
    const second = performance.getEntriesByName(new URL(parts[1].name, import.meta.url).href).pop();
    if (first?.transferSize > 0 && second?.transferSize > 0 &&
        (parts[0].transferBytes + parts[1].transferBytes) / (performance.now() - started) >= 6250) {
      onFastLink?.();
    }
  }).catch(() => { if (head === session) head = undefined; });
}

async function downloadModel(signal, priority, lead) {
  const { bytes, parts } = await chooseModel();
  requireActive(signal);
  const model = new Uint8Array(bytes);
  // Avoid leaving the largest part alone at the end of a slow transfer.
  // Assembly uses byte offsets, so this does not change the GLB.
  const order = [...parts].sort((a,b) => b.transferBytes - a.transferBytes);
  await Promise.all(order.map(async ({ name, offset, bytes: length, transferBytes }) => {
    const fetchPart = () => readExactVehicleBytes(name, signal, priority, transferBytes);
    const staged = lead?.pending.get(name);
    const packed = await (staged ? staged.catch(fetchPart) : fetchPart());
    lead?.pending.delete(name);
    requireActive(signal);
    const decoded = await decodeVehicleGzip(packed);
    if (decoded.byteLength !== length) throw new Error('车辆资源不完整');
    model.set(new Uint8Array(decoded), offset);
  }));
  return model.buffer;
}

export function readVehicleStartupProgress() {
  return vehicleDownloadProgress([...modelIndex.parts.map(({ name, transferBytes }) => [name, transferBytes]), ...media, optics]);
}

// Start the original model download while the renderer module is being parsed.
// The renderer takes over the same promise, without a second transfer.
export function prepareVehicleTransfer(foreground = false) {
  enableVehicleRanges();
  if (foreground && !mediaWarmup) {
    const controller = new AbortController();
    mediaWarmup = controller;
    Promise.allSettled(media.map(([name, bytes]) => readExactVehicleBytes(name, controller.signal, 'auto', bytes)))
      .finally(() => { if (mediaWarmup === controller) mediaWarmup = undefined; });
  }
  if (transfer) return;
  const lead = head;
  head = undefined;
  const controller = lead?.controller ?? new AbortController();
  const model = downloadModel(controller.signal, foreground ? 'auto' : 'low', lead).catch(error => {
    controller.abort(error);
    throw error;
  });
  model.catch(() => {});
  transfer = { controller, model };
}

export function cancelVehicleTransfer() {
  head?.controller.abort();
  head = undefined;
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
