#!/usr/bin/env node
// `npm run release:content -- --dry-run` (SK-209): what would be uploaded to the content bucket,
// with which headers, and which CORS the bucket needs. Reads only. There is no upload in this
// script: the first one waits for Duy (cho-duy.md 23d).
//   --dry-run          required
//   --content <dir>    the built content (default apps/web/.content)
//   --ios <dir>        what the iOS publish puts in the same bucket (default content/.build/pack-split/remote)
//   --web-origin <url> origin of the web app (or SK_WEB_ORIGIN): the only one CORS allows
//   --out <dir>        where to write plan.tsv and cors.json (default test-results/release-content)
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import dns from 'node:dns';
import net from 'node:net';
import { extname, join, resolve } from 'node:path';
import { isMain, CONTENT_OUT, REPO_DIR, WEB_DIR } from '../lib/paths.mjs';
import { verifyContent } from '../build-content.mjs';
import { walk } from './files.mjs';
import { leaks } from './inspect.mjs';

export const TYPES = {
  '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.ogg': 'audio/ogg', '.caf': 'audio/x-caf', '.m4a': 'audio/mp4',
};
export const IMMUTABLE = 'public, max-age=31536000, immutable';
/** v1/ keeps its names from one release to the next, so it may only be cached briefly. */
export const SHORT = 'public, max-age=300';
const ASSET = /^assets\/[0-9a-f]{64}\.(webp|ogg|caf)$/;
const ALLOWED = /^(assets\/[0-9a-f]{64}\.(webp|ogg|caf)|v1\/(index|credits)\.json|v1\/(topics|lessons)\/[a-z0-9-]+\.json|v1\/ui-voice\/[\w./-]+\.m4a)$/;

/** Assets first, then the files that name them, v1/index.json last (the switch). */
const rank = (key) => (key.startsWith('assets/') ? 0 : key === 'v1/index.json' ? 2 : 1);

export function planUpload(dir) {
  const keys = walk(dir).filter((k) => !k.endsWith('.DS_Store'));
  const stray = keys.filter((k) => !ALLOWED.test(k));
  if (stray.length) throw new Error(`${stray.length} file không thuộc bố cục nội dung, ví dụ ${stray[0]}`);
  if (!keys.includes('v1/index.json')) throw new Error('thiếu v1/index.json (chạy npm run content)');
  return keys.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1)).map((key) => ({
    key,
    bytes: statSync(join(dir, key)).size,
    type: TYPES[extname(key)],
    cache: ASSET.test(key) ? IMMUTABLE : SHORT,
  }));
}

/** R2 bucket CORS (dashboard format): the web app only. The iOS app sends no Origin and needs none. */
export function corsRules(origin) {
  const url = new URL(origin);
  if (url.origin !== origin.replace(/\/$/, '') || origin.includes('*')) throw new Error(`web origin "${origin}": cần dạng https://ten-mien, không đường dẫn, không *`);
  if (url.protocol !== 'https:') throw new Error(`web origin "${origin}": phải là https`);
  return [{ AllowedOrigins: [url.origin], AllowedMethods: ['GET', 'HEAD'], AllowedHeaders: ['Range'], ExposeHeaders: ['Content-Length', 'Content-Range'], MaxAgeSeconds: 7200 }];
}

/** Any attempt to open a connection ends the run: a dry run needs no network. */
function forbidNetwork() {
  const stop = () => { throw new Error('dry-run đã thử mở kết nối ra ngoài'); };
  net.Socket.prototype.connect = stop;
  dns.lookup = stop;
  dns.promises.lookup = stop;
  globalThis.fetch = stop;
}

const sum = (files) => files.reduce((n, f) => n + f.bytes, 0);
const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
const count = (n) => n.toLocaleString('vi-VN');
const versionOf = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).content_version : undefined);

function main(argv) {
  if (!argv.includes('--dry-run')) {
    console.error('release:content: chưa có đường đẩy thật. Lần đầu đưa nội dung ra dịch vụ ngoài đang chờ Duy (docs/cho-duy.md mục 23d).');
    console.error('Xem trước sẽ đẩy gì: npm run release:content -- --dry-run');
    return 2;
  }
  forbidNetwork();
  const option = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
  const dir = resolve(option('--content', CONTENT_OUT));
  const ios = resolve(option('--ios', join(REPO_DIR, 'content/.build/pack-split/remote')));
  const out = resolve(option('--out', join(WEB_DIR, 'test-results/release-content')));
  const origin = option('--web-origin', process.env.SK_WEB_ORIGIN);
  const cors = origin ? corsRules(origin) : undefined;

  const plan = planUpload(dir);
  const { lessons, problems } = verifyContent(dir);
  if (problems.length) throw new Error(`nội dung thiếu ${problems.length} file, ví dụ: ${problems[0]}`);
  for (const file of plan.filter((f) => f.key.endsWith('.json'))) {
    const found = leaks(readFileSync(join(dir, file.key), 'utf8'));
    if (found.length) throw new Error(`${file.key}: ${found.join(', ')}`);
  }

  // Same key = same bytes (the name is the sha256), so the iOS upload would already hold it.
  const iosKeys = existsSync(join(ios, 'assets')) ? new Set(walk(join(ios, 'assets')).map((f) => `assets/${f}`)) : undefined;
  const shared = plan.filter((f) => iosKeys?.has(f.key) && statSync(join(ios, f.key)).size === f.bytes);
  const version = versionOf(join(dir, 'v1/index.json'));
  const pack = versionOf(join(REPO_DIR, 'content/.build/pack/catalog/v1/manifest.json'));
  const iosVersion = versionOf(join(ios, 'catalog/v1/manifest.json'));

  console.log(`\nrelease:content --dry-run · nội dung ${version} · ${lessons} bài · không mở kết nối`);
  if (pack && pack !== version) console.log(`  CHÚ Ý: gói đã build là ${pack}: chạy npm run content trước khi đẩy`);
  console.log('  loại                 file        dung lượng  Content-Type / Cache-Control');
  const kinds = new Map();
  for (const f of plan) {
    const kind = `${f.key.split('/')[0]}/*${extname(f.key)}`;
    kinds.set(kind, [...(kinds.get(kind) ?? []), f]);
  }
  for (const [kind, files] of kinds) {
    console.log(`  ${kind.padEnd(16)} ${count(files.length).padStart(8)} ${mb(sum(files)).padStart(14)}  ${files[0].type} · ${files[0].cache}`);
  }
  console.log(`Tổng: ${count(plan.length)} file, ${mb(sum(plan))} (${count(sum(plan))} byte), file lớn nhất ${count(plan.reduce((m, f) => Math.max(m, f.bytes), 0))} byte`);
  if (iosKeys) {
    console.log(`Đã có từ gói iOS (${iosVersion}, cùng tên sha và cỡ): ${count(shared.length)} file, ${mb(sum(shared))}`);
    console.log(`Còn phải đẩy nếu gói iOS đã lên trước: ${count(plan.length - shared.length)} file, ${mb(sum(plan) - sum(shared))}`);
    // The split pack always has a version of its own, so the files are compared, not the versions.
    // Only the .ogg clips are the web's own.
    const lacking = plan.filter((f) => ASSET.test(f.key) && !f.key.endsWith('.ogg') && !iosKeys.has(f.key)).length;
    if (lacking) console.log(`  CHÚ Ý: ${count(lacking)} ảnh và clip .caf của web không có trong gói iOS: hai bên khác bản, tách lại gói iOS trước khi đẩy chung`);
  } else console.log(`Không có ${ios}: chưa so được với gói iOS`);

  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'plan.tsv'), `key\tbytes\tcontent_type\tcache_control\tin_ios_pack\n${plan.map((f) => `${f.key}\t${f.bytes}\t${f.type}\t${f.cache}\t${iosKeys?.has(f.key) ? 'yes' : 'no'}`).join('\n')}\n`);
  console.log(`Danh sách từng file theo thứ tự đẩy: ${join(out, 'plan.tsv')}`);
  if (cors) {
    writeFileSync(join(out, 'cors.json'), `${JSON.stringify(cors, null, 2)}\n`);
    console.log(`CORS của bucket (chỉ ${cors[0].AllowedOrigins[0]}): ${join(out, 'cors.json')}`);
  } else console.log('CORS: chưa có tên miền web. Thêm --web-origin https://… (hoặc SK_WEB_ORIGIN) để in cors.json.');
  console.log('Không upload.');
  return 0;
}

if (isMain(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`release:content: ${error.message}`);
    process.exitCode = 1;
  }
}
