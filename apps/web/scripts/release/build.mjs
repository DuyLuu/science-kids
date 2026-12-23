#!/usr/bin/env node
// The build that may be uploaded (SK-209): from an empty folder, debug off, then the CSP of every
// page. `npm run build` alone has no CSP.
//   node scripts/release/build.mjs [--local]     into SK_DIST_DIR (default .next-release, with
//                                                --local .next-trial: a trial never sits where
//                                                the upload is taken from)
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { isMain, WEB_DIR } from '../lib/paths.mjs';
import { addressProblem } from './address.mjs';
import { hardenExport } from './csp.mjs';

/** The folder the README uploads. */
export const RELEASE_DIR = '.next-release';

/**
 * A real check removes the release of before as its first act: a run that ends red half way must
 * not leave an older export that can still be uploaded.
 */
export function clearRelease(root, { local = false } = {}) {
  if (!local) rmSync(join(root, RELEASE_DIR), { recursive: true, force: true });
}

/** Where the export goes and what it is built with; throws when it may not be built. */
export function releaseSettings(env = process.env, { local = false } = {}) {
  const dist = env.SK_DIST_DIR || (local ? '.next-trial' : RELEASE_DIR);
  if (local && dist === RELEASE_DIR) throw new Error(`--local không được ghi vào ${RELEASE_DIR}: đó là thư mục đem đưa lên`);
  // The folder is deleted first: only an export folder of this app.
  if (!/^(out|\.next-[\w-]+)$/.test(dist)) throw new Error(`SK_DIST_DIR="${dist}": chỉ nhận out hoặc .next-<tên>`);
  const url = env.NEXT_PUBLIC_CONTENT_BASE_URL || (local ? 'http://localhost:4100' : '');
  if (!url) throw new Error('chưa đặt NEXT_PUBLIC_CONTENT_BASE_URL (địa chỉ https của nội dung). Chỉ thử trên máy thì thêm --local');
  const problem = addressProblem(url, { local });
  if (problem) throw new Error(`NEXT_PUBLIC_CONTENT_BASE_URL ${problem}${local ? '' : '. Chỉ thử trên máy thì thêm --local'}`);
  const parsed = new URL(url);
  return { dist, url: url.replace(/\/+$/, ''), origin: parsed.origin };
}

export function buildRelease({ local = false } = {}) {
  const { dist, url, origin } = releaseSettings(process.env, { local });
  rmSync(join(WEB_DIR, dist), { recursive: true, force: true });
  console.log(`release: build vào ${dist}, nội dung từ ${url}`);
  execFileSync('npm', ['run', 'build'], {
    cwd: WEB_DIR,
    stdio: 'inherit',
    // "0", not unset: only then is the debug code removed from the bundle.
    env: { ...process.env, SK_DIST_DIR: dist, NEXT_PUBLIC_SK_DEBUG: '0', NEXT_PUBLIC_CONTENT_BASE_URL: url },
  });
  const pages = hardenExport(join(WEB_DIR, dist), origin);
  console.log(`release: CSP cho ${pages} trang`);
  return { dist, dir: join(WEB_DIR, dist) };
}

if (isMain(import.meta.url)) {
  try {
    buildRelease({ local: process.argv.includes('--local') });
  } catch (error) {
    console.error(`release:build: ${error.message}`);
    process.exitCode = 1;
  }
}
