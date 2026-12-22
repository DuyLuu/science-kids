// Builds .content when it is missing; says so when it is older than the built pack.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildContent } from '../build-content.mjs';
import { CONTENT_OUT, REPO_DIR } from './paths.mjs';

export async function ensureContent() {
  const index = join(CONTENT_OUT, 'v1/index.json');
  const contentDir = join(REPO_DIR, 'content');
  const manifest = join(contentDir, '.build/pack/catalog/v1/manifest.json');
  if (!existsSync(index)) {
    console.log('content: chưa có .content, đang dựng…');
    await buildContent({ contentDir, outDir: CONTENT_OUT, log: (m) => console.log(`content: ${m}`) });
    return;
  }
  if (!existsSync(manifest)) return;
  const built = JSON.parse(readFileSync(index, 'utf8')).content_version;
  const pack = JSON.parse(readFileSync(manifest, 'utf8')).content_version;
  if (built !== pack) console.warn(`content: .content là bản ${built}, gói đã build là ${pack}. Chạy: npm run content`);
}
