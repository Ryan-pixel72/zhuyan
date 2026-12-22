const directory = new URL('.', import.meta.url);
const cacheName = 'portfolio-cockpit-vehicle-exact-v2';
const interrupted = new Map();
const active = new Map();
let cachePromise;

function assetCache() {
  cachePromise ??= Promise.resolve().then(() => globalThis.caches?.open(cacheName)).catch(() => null);
  return cachePromise;
}

async function cachedBytes(cache, url, expectedBytes) {
  try {
    const response = await cache?.match(url);
    if (!response) return null;
    const bytes = await response.arrayBuffer();
    const required = expectedBytes ?? Number(response.headers.get('Content-Length'));
    if (bytes.byteLength === required && required > 0) return bytes;
    await cache.delete(url);
  } catch {
    // An unavailable browser cache must not prevent opening the cockpit.
  }
  return null;
}

function remember(cache, url, bytes) {
  if (!cache || !bytes.byteLength) return;
  const headers = { 'Content-Length': String(bytes.byteLength) };
  cache.put(url, new Response(bytes, { headers })).catch(() => {});
}

function rangeMatches(response, record, expectedBytes) {
  if (response.status !== 206) return false;
  const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('Content-Range') ?? '');
  if (!range) return false;
  const [, start, end, total] = range.map(Number);
  return start === record.received && end === total - 1 && total === (expectedBytes ?? record.total) &&
    (!record.etag || response.headers.get('ETag') === record.etag);
}

async function download(url, signal, priority, expectedBytes) {
  const cache = await assetCache();
  const stored = await cachedBytes(cache, url, expectedBytes);
  signal?.throwIfAborted();
  if (stored) return stored;

  const startFresh = () => ({ chunks: [], received: 0, total: expectedBytes });
  let record = interrupted.get(url) ?? startFresh();
  try {
    let response;
    if (record.received && record.total > record.received) {
      const headers = { Range: `bytes=${record.received}-` };
      if (record.etag && !record.etag.startsWith('W/')) headers['If-Range'] = record.etag;
      response = await fetch(url, { headers, signal, priority, cache: 'no-store' });
      if (!rangeMatches(response, record, expectedBytes)) {
        record = startFresh();
        if (response.status !== 200) {
          response.body?.cancel().catch(() => {});
          response = undefined;
        }
      }
    }
    response ??= await fetch(url, { signal, priority });
    if (!response.ok) throw new Error(`无法读取车辆资源 (${response.status})`);
    const encoding = response.headers.get('Content-Encoding');
    if (!response.body || (encoding && encoding !== 'identity')) {
      interrupted.delete(url);
      const bytes = await response.arrayBuffer();
      if (expectedBytes === undefined) remember(cache, url, bytes);
      return bytes;
    }
    if (!record.received) {
      record.total ??= Number(response.headers.get('Content-Length')) || undefined;
      record.etag = response.headers.get('ETag');
    }

    const reader = response.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        record.chunks.push(value);
        record.received += value.byteLength;
      }
    } finally {
      reader.releaseLock();
    }
    if (record.total !== undefined && record.received !== record.total) throw new Error('车辆资源不完整');

    const bytes = new Uint8Array(record.received);
    let offset = 0;
    for (const chunk of record.chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    interrupted.delete(url);
    remember(cache, url, bytes);
    return bytes.buffer;
  } catch (error) {
    if (record.received > 0 && record.total > record.received) interrupted.set(url, record);
    else interrupted.delete(url);
    throw error;
  }
}

// Only the immutable, full-quality vehicle files go in this cache. A request
// stopped for another cockpit module retains the bytes already received.
export async function readExactVehicleBytes(name, signal, priority = 'low', expectedBytes) {
  const url = new URL(name, directory).href;
  const previous = active.get(url);
  if (previous) {
    try {
      const bytes = await previous;
      signal?.throwIfAborted();
      return bytes;
    } catch {
      signal?.throwIfAborted();
      if (active.get(url) === previous) active.delete(url);
      return readExactVehicleBytes(name, signal, priority, expectedBytes);
    }
  }

  signal?.throwIfAborted();
  const pending = download(url, signal, priority, expectedBytes);
  active.set(url, pending);
  try {
    return await pending;
  } finally {
    if (active.get(url) === pending) active.delete(url);
  }
}
