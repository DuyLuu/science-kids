#!/usr/bin/env node
// `npm run dev`: art and fonts, content (built when missing), the content server, `next dev`.
// PORT (3000), SK_CONTENT_PORT (4100), SK_DIST_DIR, NEXT_PUBLIC_SK_DEBUG.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { ensureContent } from './lib/ensure-content.mjs';
import { WEB_DIR } from './lib/paths.mjs';
import { CONTENT_PORT, serveContent } from './serve-content.mjs';
import { syncArt } from './sync-art.mjs';

syncArt();
await ensureContent();
const content = await serveContent();

const next = spawn(join(WEB_DIR, 'node_modules/.bin/next'), ['dev', '-H', 'localhost', '-p', process.env.PORT ?? '3000', ...process.argv.slice(2)], {
  cwd: WEB_DIR,
  stdio: 'inherit',
  env: {
    NEXT_PUBLIC_CONTENT_BASE_URL: `http://localhost:${CONTENT_PORT}`,
    ...process.env,
    NEXT_TELEMETRY_DISABLED: '1',
  },
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => next.kill(signal));
next.on('exit', (code) => {
  content?.close();
  process.exit(code ?? 0);
});
