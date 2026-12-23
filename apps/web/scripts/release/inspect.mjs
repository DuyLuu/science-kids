#!/usr/bin/env node
// Looks at an exported site before it goes anywhere (SK-209). Reads only.
//   node scripts/release/inspect.mjs <dir> [--local]
//   --local: the content server may be http://localhost (a trial, never to be uploaded).
import { existsSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { isMain, REPO_DIR, WEB_DIR } from '../lib/paths.mjs';
import { addressProblem } from './address.mjs';
import { inlineHashes, placementProblem, policiesOf, policy } from './csp.mjs';
import { walk } from './files.mjs';

// Cloudflare Pages, free plan (developers.cloudflare.com/pages/platform/limits, read 23/12/2026).
export const LIMITS = { files: 20_000, fileBytes: 25 * 1024 * 1024, rules: 100, line: 2000 };

/** Left in the code only when NEXT_PUBLIC_SK_DEBUG was not "0" at build time. */
const DEBUG_MARKS = ['__skSpeech', 'sk.mute', 'data-cue'];

const SECRETS = [
  ['khoá riêng tư', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['khoá AWS/R2', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  // Not after a letter or "-": the app's own classes and variables start with "sk-" too.
  ['khoá API dạng sk-', /(?<![\w-])sk-(?:(?:ant|proj|svcacct)-[A-Za-z0-9_-]{24,}|[A-Za-z0-9]{32,})/],
  ['khoá API dạng sk_', /(?<![\w-])(?:(?:sk|rk)_live_[A-Za-z0-9]{16,}|sk_[0-9a-f]{32,})/],
  ['khoá Google', /(?<![\w-])AIza[0-9A-Za-z_-]{30,}/],
  ['khoá GitHub', /(?<![\w-])(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['khoá Slack', /(?<![\w-])xox[abeoprs]-[A-Za-z0-9-]{10,}/],
  ['khoá quản trị Supabase', /(?<![\w-])sbp_[A-Za-z0-9]{30,}/],
  ['URL có user:mật khẩu', /\b[a-z][a-z0-9+.-]{1,20}:\/\/[^\s"'`\/:@<>{}()\\]+:[^\s"'`\/@<>{}()\\]+@[a-z0-9[]/i],
  ['khoá Supabase bí mật', /\bsb_secret_[A-Za-z0-9_-]{10,}/],
  ['JWT', /\beyJ[A-Za-z0-9_-]{15,}\.eyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{10,}/],
  ['chuỗi kết nối có mật khẩu', /\bpostgres(?:ql)?:\/\/[^\s"':/]+:[^\s"'@]+@/],
  ['tên biến bí mật', /R2_SECRET_ACCESS_KEY|SUPABASE_SERVICE_ROLE_KEY|service_role/],
];
const PATHS = /\/Users\/[^/"'\s\\]+\/|file:\/\/\/(?:Users|home|private|var|tmp|[A-Z]:)|[A-Z]:\\{1,2}Users\\|\/private\/(?:tmp|var)\/|\/var\/folders\//;

/** Secrets and paths of this machine in one text. */
export function leaks(text, env = process.env) {
  const found = SECRETS.filter(([, re]) => re.test(text)).map(([what]) => what);
  // The values of variables of this shell that are named like a secret; the value is never printed.
  for (const [name, value] of Object.entries(env)) {
    // NEXT_PUBLIC_ is meant to be in the pages, unless its name says it is a secret.
    const secret = name.startsWith('NEXT_PUBLIC_')
      ? /SECRET|TOKEN|PASSWORD/i.test(name)
      : /SECRET|TOKEN|PASSWORD|API_KEY|ACCESS_KEY|_KEY$|DB_URL|DATABASE_URL/i.test(name);
    if (secret && (value?.length ?? 0) >= 12 && text.includes(value)) {
      found.push(`giá trị của biến ${name}`);
    }
  }
  if (PATHS.test(text) || text.includes(homedir()) || text.includes(REPO_DIR)) found.push('đường dẫn máy');
  return found;
}

const isDevPage = (file) => /(^|\/)dev(\/|\.(html|txt)$)/.test(file);

/** Everything a real export holds. Anything else is red: _redirects, _worker.js, .git/, .htm, .sql… */
const ALLOWED_FILES = [
  /^(index\.html|404\.html|robots\.txt|_headers)$/,
  /^([\w-]+\/)?(index\.html|index\.txt|__next\.[\w.-]+\.txt)$/,
  /^art\/[\w.-]+\.(svg|png)$/,
  /^fonts\/[\w-]+\/([\w-]+\.ttf|OFL\.txt)$/,
  /^_next\/static\/chunks\/[\w.~-]+\.(js|css)$/,
  /^_next\/static\/media\/[\w.~-]+\.webp$/,
  /^_next\/static\/[\w-]+\/_(buildManifest|ssgManifest|clientMiddlewareManifest)\.js$/,
];

/** The security headers of "/*", each with exactly this value. */
const REQUIRED_HEADERS = {
  'Content-Security-Policy': "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Robots-Tag': 'noindex, nofollow',
};

/** What is wrong inside a _headers file. No rule may add to, replace or detach a security header. */
export function headerProblems(text) {
  const problems = [];
  const guarded = new Map(Object.keys(REQUIRED_HEADERS).map((name) => [name.toLowerCase(), name]));
  const all = new Map();
  let pattern;
  let rules = 0;
  let catchAll = 0;
  for (const line of text.split('\n')) {
    if (line.length > LIMITS.line) problems.push(`_headers: có dòng dài quá ${LIMITS.line} ký tự`);
    const body = line.trim();
    if (!body || body.startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      pattern = body;
      rules++;
      if (pattern === '/*') catchAll++;
      continue;
    }
    if (body.startsWith('!')) {
      problems.push(`_headers: ${pattern} gỡ header bằng "!"`);
      continue;
    }
    const colon = body.indexOf(':');
    const name = body.slice(0, colon).trim().toLowerCase();
    const value = body.slice(colon + 1).trim();
    if (!guarded.has(name)) continue;
    if (pattern !== '/*') problems.push(`_headers: ${pattern} đụng vào ${guarded.get(name)}`);
    // Cloudflare joins a header given twice with a comma.
    else if (all.has(name)) problems.push(`_headers: ${guarded.get(name)} khai hai lần`);
    else all.set(name, value);
  }
  if (rules > LIMITS.rules) problems.push(`_headers: ${rules} luật, quá ${LIMITS.rules}`);
  if (catchAll !== 1) problems.push(`_headers: cần đúng một luật /*, có ${catchAll}`);
  for (const [name, value] of Object.entries(REQUIRED_HEADERS)) {
    if (all.get(name.toLowerCase()) !== value) problems.push(`_headers: ${name} phải đúng là "${value}"`);
  }
  return problems;
}

/** `header: value` rules of a _headers file. */
export function parseHeaders(text) {
  const rules = [];
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) rules.push({ pattern: line.trim(), headers: {} });
    else {
      const colon = line.indexOf(':');
      if (colon > 0 && rules.length) rules.at(-1).headers[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
    }
  }
  return rules;
}

/** Problems of the export in `dir`; `ok` when the list is empty. */
export function inspectExport(dir, { local = false, env = process.env } = {}) {
  const problems = [];
  const files = walk(dir);
  const origins = new Set();
  let bytes = 0;

  if (!files.includes('index.html')) problems.push('không có index.html');
  if (files.length > LIMITS.files) problems.push(`${files.length} file, quá ${LIMITS.files} của hosting`);
  for (const file of files) {
    const path = join(dir, file);
    const size = statSync(path).size;
    bytes += size;
    if (size > LIMITS.fileBytes) problems.push(`${file}: ${size} byte, quá 25 MiB`);
    if (isDevPage(file)) problems.push(`${file}: trang /dev chỉ dành cho bản debug`);
    if (!ALLOWED_FILES.some((re) => re.test(file))) problems.push(`${file}: không nằm trong danh sách file được đưa lên`);
    // latin1 keeps every byte, so ASCII marks are found in binary files too.
    const text = readFileSync(path, /\.(html|js|css|json|txt|svg)$|_headers$/.test(file) ? 'utf8' : 'latin1');
    for (const what of leaks(text, env)) problems.push(`${file}: ${what}`);
    if (/\.(js|html)$/.test(file)) {
      for (const mark of DEBUG_MARKS) if (text.includes(mark)) problems.push(`${file}: dấu của bản debug (${mark})`);
    }
    if (file.endsWith('.html')) {
      const found = policiesOf(text);
      if (found.length !== 1) {
        problems.push(`${file}: cần đúng một thẻ CSP, có ${found.length} (chạy npm run release:build)`);
        continue;
      }
      const origin = /connect-src 'self' ([^;]+)/.exec(found[0])?.[1] ?? '';
      origins.add(origin);
      if (found[0] !== policy(inlineHashes(text), origin)) problems.push(`${file}: CSP không khớp script nội tuyến của trang`);
      const misplaced = placementProblem(text);
      if (misplaced) problems.push(`${file}: ${misplaced}`);
      // The CSP would block these in the browser; a page that asks for them is wrong all the same.
      const foreign = /<(?:script|link|img|iframe|audio|source|object|embed|form)\b[^>]*?\s(?:src|href|data|action)=["']?(?:[a-z][a-z0-9+.-]*:)?\/\/([^/"'\s>]+)/i.exec(text);
      if (foreign) problems.push(`${file}: tải từ nơi khác (${foreign[1]})`);
      if (!/<meta name="robots" content="noindex/.test(text)) problems.push(`${file}: thiếu thẻ noindex`);
    }
  }

  if (origins.size > 1) problems.push(`các trang trỏ tới nhiều server nội dung: ${[...origins].join(', ')}`);
  for (const origin of origins) {
    const problem = addressProblem(origin, { local });
    if (problem) problems.push(`server nội dung ${problem} (đặt NEXT_PUBLIC_CONTENT_BASE_URL)`);
    // A CSP source is a bare origin.
    else if (new URL(origin).origin !== origin) problems.push('CSP: server nội dung không phải một origin');
  }

  // Both files are the repo's own, to the character.
  for (const name of ['robots.txt', '_headers']) {
    const path = join(dir, name);
    if (!existsSync(path)) problems.push(`không có ${name}`);
    else if (!readFileSync(path).equals(readFileSync(join(WEB_DIR, 'public', name)))) {
      problems.push(`${name}: khác apps/web/public/${name}`);
    }
  }
  if (existsSync(join(dir, '_headers'))) problems.push(...headerProblems(readFileSync(join(dir, '_headers'), 'utf8')));
  return { ok: problems.length === 0, files: files.length, bytes, origins: [...origins], problems };
}

export function report(dir, result) {
  console.log(`inspect: ${dir}: ${result.files} file, ${(result.bytes / 1e6).toFixed(2)} MB, nội dung từ ${result.origins.join(', ') || '?'}`);
  for (const p of result.problems.slice(0, 40)) console.error(`  ĐỎ  ${p}`);
  if (result.problems.length > 40) console.error(`  … và ${result.problems.length - 40} lỗi nữa`);
  console.log(result.ok ? 'inspect: xanh' : `inspect: ĐỎ, ${result.problems.length} lỗi`);
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const dir = args.find((a) => !a.startsWith('--'));
  if (!dir || !existsSync(dir)) {
    console.error('inspect: cần thư mục bản xuất, ví dụ: npm run release:inspect -- .next-release');
    process.exitCode = 2;
  } else {
    const result = inspectExport(resolve(dir), { local: args.includes('--local') });
    report(dir, result);
    process.exitCode = result.ok ? 0 : 1;
  }
}
