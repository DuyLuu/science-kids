#!/usr/bin/env node
// `npm run preview`: serves the static export (out/, or SK_DIST_DIR) on PORT, and the content.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ensureContent } from './lib/ensure-content.mjs';
import { WEB_DIR } from './lib/paths.mjs';
import { listenLocal } from './lib/static-server.mjs';
import { serveContent } from './serve-content.mjs';

const root = join(WEB_DIR, process.env.SK_DIST_DIR ?? 'out');
if (!existsSync(join(root, 'index.html'))) {
  console.error(`preview: chưa có ${root}. Chạy: npm run build`);
  process.exit(1);
}
const port = Number(process.env.PORT ?? 3000);
await ensureContent();
await serveContent();
const app = await listenLocal({ root, name: 'preview' }, port);
console.log(app ? `preview: http://localhost:${port}` : `preview: cổng ${port} đã có preview đang chạy`);
