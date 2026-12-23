#!/usr/bin/env node
// A release export on this machine as the hosting would serve it (SK-209): the headers of its
// _headers file, and content whose CORS allows the app's origin only. For tests of the CSP.
//   SK_DIST_DIR=.next-trial PORT=3209 SK_CONTENT_PORT=4209 node scripts/release/serve.mjs
// Build first: NEXT_PUBLIC_CONTENT_BASE_URL=http://localhost:4209 npm run release:build -- --local
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CONTENT_OUT, isMain, WEB_DIR } from '../lib/paths.mjs';
import { createStaticServer } from '../lib/static-server.mjs';
import { IMMUTABLE, SHORT } from './content.mjs';
import { parseHeaders } from './inspect.mjs';

/** Headers of every rule that matches `path` (one "*" per pattern, as Cloudflare). */
export function headersFor(rules, path) {
  const headers = {};
  for (const { pattern, headers: set } of rules) {
    const [before, after] = pattern.split('*');
    if (after === undefined ? path === before : path.startsWith(before) && path.endsWith(after)) Object.assign(headers, set);
  }
  return headers;
}

/** The local static server with `change(headers, path)` applied to every answer. */
function server(root, name, change) {
  const made = createStaticServer({ root, name });
  made.prependListener('request', (req, res) => {
    const writeHead = res.writeHead.bind(res);
    res.writeHead = (status, headers = {}) => writeHead(status, change(headers, new URL(req.url, 'http://x').pathname));
  });
  return made;
}

function listen(root, name, port, change) {
  for (const host of ['127.0.0.1', '::1']) {
    server(root, name, change).listen(port, host);
  }
}

if (isMain(import.meta.url)) {
  const root = join(WEB_DIR, process.env.SK_DIST_DIR ?? '.next-trial');
  const port = Number(process.env.PORT ?? 3209);
  const contentPort = Number(process.env.SK_CONTENT_PORT ?? 4209);
  if (!existsSync(join(root, '_headers'))) throw new Error(`chưa có bản release ở ${root}`);
  const rules = parseHeaders(readFileSync(join(root, '_headers'), 'utf8'));
  listen(root, 'release', port, (headers, path) => {
    const { 'Access-Control-Allow-Origin': _a, 'Access-Control-Allow-Headers': _b, 'Access-Control-Expose-Headers': _c, ...own } = headers;
    return { ...own, ...headersFor(rules, path) };
  });
  listen(CONTENT_OUT, 'release-content', contentPort, (headers, path) => ({
    ...headers,
    'Access-Control-Allow-Origin': `http://localhost:${port}`,
    'Cache-Control': path.startsWith('/assets/') ? IMMUTABLE : SHORT,
  }));
  console.log(`release: app http://localhost:${port} · nội dung http://localhost:${contentPort}`);
}
