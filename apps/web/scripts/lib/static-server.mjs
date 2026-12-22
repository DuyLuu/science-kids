// A small static file server for local use: MIME types, byte ranges (Safari needs them for
// audio), CORS. Used by serve-content.mjs and preview.mjs.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';

export const MIME = {
  '.caf': 'audio/x-caf', '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

/** `bytes=a-b` for a file of `size` → [start, end], 'invalid' when unsatisfiable, null when not a single range. */
export function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header ?? '');
  if (!m || (m[1] === '' && m[2] === '')) return null;
  const start = m[1] === '' ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  const end = m[1] === '' || m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
  return start > end || start >= size ? 'invalid' : [start, end];
}

export function createStaticServer({ root, name, cacheControl = () => 'no-cache' }) {
  const base = normalize(root + sep);

  return createServer(async (req, res) => {
    const headers = {
      'X-SK-Server': name,
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Range',
      'Access-Control-Expose-Headers': 'Content-Range, Content-Length, X-SK-Server',
    };
    const fail = (status, extra = {}) => res.writeHead(status, { ...headers, ...extra }).end();
    if (req.method === 'OPTIONS') return fail(204, { 'Access-Control-Allow-Methods': 'GET, HEAD' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return fail(405);

    let path;
    try {
      path = normalize(join(base, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    } catch {
      return fail(400);
    }
    if (!(path + sep).startsWith(base)) return fail(403);

    let info = await stat(path).catch(() => null);
    if (info?.isDirectory()) {
      path = join(path, 'index.html');
      info = await stat(path).catch(() => null);
    }
    let status = 200;
    if (!info?.isFile()) {
      // The static export's own not-found page, when there is one.
      path = join(base, '404.html');
      info = await stat(path).catch(() => null);
      if (!info) return fail(404);
      status = 404;
    }

    headers['Content-Type'] = MIME[extname(path)] ?? 'application/octet-stream';
    headers['Cache-Control'] = cacheControl(path.slice(base.length));
    headers['Accept-Ranges'] = 'bytes';
    const range = status === 200 ? parseRange(req.headers.range, info.size) : null;
    if (range === 'invalid') return fail(416, { 'Content-Range': `bytes */${info.size}` });
    const [start, end] = range ?? [0, info.size - 1];
    if (range) {
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
    }
    headers['Content-Length'] = Math.max(0, end - start + 1);
    res.writeHead(status, headers);
    if (req.method === 'HEAD' || info.size === 0) return res.end();
    createReadStream(path, { start, end }).on('error', () => res.destroy()).pipe(res);
  });
}

/**
 * Listens on the loopback addresses only. Resolves to { close } or, when the port already
 * answers as the same `name`, to null (reuse it).
 */
export async function listenLocal(options, port) {
  const running = await fetch(`http://localhost:${port}/`, { method: 'HEAD', signal: AbortSignal.timeout(1000) })
    .then((r) => r.headers.get('x-sk-server'))
    .catch(() => undefined);
  if (running === options.name) return null;
  if (running !== undefined) throw new Error(`cổng ${port} đang bị một server khác dùng`);

  const servers = [];
  for (const host of ['127.0.0.1', '::1']) {
    const server = createStaticServer(options);
    await new Promise((resolve, reject) => {
      server.once('error', (error) => (host === '::1' && error.code === 'EADDRNOTAVAIL' ? resolve() : reject(error)));
      server.listen(port, host, resolve);
    });
    servers.push(server);
  }
  return { close: () => servers.forEach((s) => s.close()) };
}
