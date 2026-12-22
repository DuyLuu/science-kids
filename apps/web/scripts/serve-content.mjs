#!/usr/bin/env node
// Serves apps/web/.content on port 4100 (SK_CONTENT_PORT).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { CONTENT_OUT, isMain } from './lib/paths.mjs';
import { listenLocal } from './lib/static-server.mjs';

export const CONTENT_PORT = Number(process.env.SK_CONTENT_PORT ?? 4100);

export async function serveContent(port = CONTENT_PORT) {
  if (!existsSync(join(CONTENT_OUT, 'v1/index.json'))) throw new Error('chưa có apps/web/.content: chạy npm run content');
  const server = await listenLocal({
    root: CONTENT_OUT,
    name: 'content',
    // Files under assets/ are named by their content and never change.
    cacheControl: (path) => (path.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'),
  }, port);
  console.log(server ? `content: http://localhost:${port}` : `content: dùng server đang chạy ở cổng ${port}`);
  return server;
}

if (isMain(import.meta.url)) {
  serveContent().catch((error) => {
    console.error(`serve-content: ${error.message}`);
    process.exitCode = 1;
  });
}
