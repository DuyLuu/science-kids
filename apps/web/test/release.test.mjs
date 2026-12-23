// SK-209: every check of release:check has a case that turns it red.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { clearRelease, releaseSettings } from '../scripts/release/build.mjs';
import { addressProblem } from '../scripts/release/address.mjs';
import { corsRules, IMMUTABLE, planUpload, SHORT } from '../scripts/release/content.mjs';
import { hardenExport, inlineHashes, policiesOf, withPolicy } from '../scripts/release/csp.mjs';
import { headerProblems, inspectExport, LIMITS } from '../scripts/release/inspect.mjs';
import { headersFor } from '../scripts/release/serve.mjs';
import { WEB_DIR } from '../scripts/lib/paths.mjs';

const made = [];
after(() => made.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function folder(files) {
  const dir = mkdtempSync(join(tmpdir(), 'sk209-'));
  made.push(dir);
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), body);
  }
  return dir;
}

const ORIGIN = 'https://content.example.test';
const PAGE = '<!DOCTYPE html><html><head><meta charSet="utf-8"/><meta name="robots" content="noindex, nofollow"/></head><body><script>self.a=1</script><script src="/_next/static/chunks/x.js"></script></body></html>';

/** A small export that passes, plus `extra`. */
function site(extra = {}) {
  const dir = folder({
    'index.html': PAGE,
    _headers: readFileSync(join(WEB_DIR, 'public/_headers'), 'utf8'),
    'robots.txt': readFileSync(join(WEB_DIR, 'public/robots.txt'), 'utf8'),
    '_next/static/chunks/x.js': 'console.log(1)',
  });
  hardenExport(dir, ORIGIN);
  for (const [path, body] of Object.entries(extra)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), body);
  }
  return dir;
}

const redOn = (dir, pattern, options) => {
  const { ok, problems } = inspectExport(dir, { env: {}, ...options });
  assert.equal(ok, false);
  assert.match(problems.join('\n'), pattern);
};

test('CSP: a hash for every inline script, none for script files, no unsafe-inline for scripts', () => {
  const html = withPolicy(PAGE, ORIGIN);
  const [csp] = policiesOf(html);
  const hash = createHash('sha256').update('self.a=1').digest('base64');
  assert.deepEqual(inlineHashes(PAGE), [`'sha256-${hash}'`]);
  assert.match(csp, new RegExp(`script-src 'self' 'sha256-${hash.replace(/[+]/g, '\\+')}';`));
  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /connect-src 'self' https:\/\/content\.example\.test;/);
  assert.equal(withPolicy(html, ORIGIN), html);
});

test('a clean export is green', () => {
  assert.deepEqual(inspectExport(site(), { env: {} }).problems, []);
});

test('red: a /dev page', () => {
  redOn(site({ 'dev/ui/index.html': withPolicy(PAGE, ORIGIN) }), /dev\/ui\/index\.html: trang \/dev/);
  redOn(site({ 'dev/ui.txt': 'x' }), /trang \/dev/);
});

test('red: a fake secret key, and the value of a secret variable of the shell', () => {
  // Put together here so that the repo holds nothing that looks like a key.
  redOn(site({ '_next/static/chunks/x.js': `k="${'AKIA'}${'ABCDEFGHIJKLMNOP'}"` }), /khoá AWS\/R2/);
  redOn(site({ '_next/static/chunks/x.js': `k="${'sk-'}ant-${'api03-abcdefghijklmnopqrstuvwx'}"` }), /khoá API/);
  // The app's own class and variable names start with "sk-" as well.
  assert.equal(inspectExport(site({ '_next/static/chunks/x.css': '.a{color:var(--sk-color-role-text-on-content-secondary)}.sk-type-eyebrow-on-content-large-x{}' }), { env: {} }).ok, true);
  redOn(site({ '_next/static/chunks/x.js': `-----BEGIN ${'PRIVATE'} KEY-----` }), /khoá riêng tư/);
  redOn(site({ '_next/static/chunks/x.js': `k="${'sb_'}secret_abcdefghij123456"` }), /Supabase/);
  const value = 'gia-tri-gia-cho-test-0123';
  redOn(site({ '_next/static/chunks/x.js': `k="${value}"` }), /giá trị của biến MY_SECRET/, { env: { MY_SECRET: value } });
});

test('red: a path of this machine', () => {
  redOn(site({ '_next/static/chunks/x.js': `f="${homedir()}/notes"` }), /x\.js: đường dẫn máy/);
  redOn(site({ '_next/static/chunks/x.js': `f="/Users/${'someone'}/repo"` }), /đường dẫn máy/);
});

test('red: a debug build', () => {
  redOn(site({ '_next/static/chunks/x.js': 'window.__skSpeech=stats' }), /bản debug \(__skSpeech\)/);
});

test('red: CSP missing or stale, content on localhost, headers and robots, limits', () => {
  redOn(site({ 'index.html': PAGE }), /cần đúng một thẻ CSP, có 0/);
  redOn(site({ 'index.html': withPolicy(PAGE, ORIGIN).replace('self.a=1', 'self.a=2') }), /không khớp script nội tuyến/);
  redOn(site({ 'index.html': withPolicy(PAGE, 'http://localhost:4100') }), /server nội dung phải là https/);
  assert.equal(inspectExport(site({ 'index.html': withPolicy(PAGE, 'http://localhost:4100') }), { local: true, env: {} }).ok, true);
  redOn(site({ 'robots.txt': 'User-agent: *\nAllow: /\n' }), /robots\.txt: khác/);
  redOn(site({ _headers: `/*\n  X-Long: ${'a'.repeat(LIMITS.line)}\n` }), /dòng dài quá/);
});

// Put together while running, so that no scanner of the repo takes them for keys.
const x = (n) => 'a1B2c3D4'.repeat(8).slice(0, n);
const hex = (n) => '0123456789abcdef'.repeat(4).slice(0, n);

test('red: every shape of key', () => {
  const keys = [
    'AI' + 'za' + x(35), 'gh' + 'p_' + x(36), 'git' + 'hub_pat_' + x(40), 'sb' + 'p_' + hex(40), 'sk' + '_live_' + x(24),
    'sk' + '_' + hex(48), 'sk' + '-svcacct-' + x(40), 'AS' + 'IA' + 'ABCDEFGHIJKLMNOP', 'xo' + 'xb-' + '123456789012-abcdefghij',
    'https://' + 'user' + ':' + 'mat-khau' + '@host.example.test/x',
  ];
  for (const key of keys) redOn(site({ '_next/static/chunks/y.js': `k="${key}"` }), /y\.js: (khoá|URL có)/);
});

test('red: the value of a *_KEY variable, and of a public variable named like a secret; never printed', () => {
  const value = 'gia-tri-gia-cho-test-0456';
  const dir = site({ '_next/static/chunks/y.js': `k="${value}"` });
  for (const name of ['GEMINI_KEY', 'NEXT_PUBLIC_APP_SECRET', 'NEXT_PUBLIC_TOKEN']) {
    const { problems } = inspectExport(dir, { env: { [name]: value } });
    assert.match(problems.join('\n'), new RegExp(`giá trị của biến ${name}`));
    assert.ok(!problems.join('\n').includes(value));
  }
  assert.equal(inspectExport(dir, { env: { NEXT_PUBLIC_ANON_KEY: value } }).ok, true);
});

test('red: _headers that differs from the repo, and a content that weakens a security header', () => {
  const real = readFileSync(join(WEB_DIR, 'public/_headers'), 'utf8');
  assert.deepEqual(headerProblems(real), []);
  redOn(site({ _headers: `${real} ` }), /_headers: khác apps\/web\/public\/_headers/);
  const bad = [
    [`${real}/home/*\n  ! Content-Security-Policy\n`, /gỡ header/],
    [`${real}/home/*\n  referrer-policy: unsafe-url\n`, /đụng vào Referrer-Policy/],
    [real.replace("frame-ancestors 'none'", "frame-ancestors 'none' *"), /Content-Security-Policy phải đúng/],
    [real.replace('  X-Frame-Options: DENY\n', ''), /X-Frame-Options phải đúng/],
    [real.replace('  X-Content-Type-Options: nosniff\n', ''), /X-Content-Type-Options phải đúng/],
    [real.replace('  X-Frame-Options: DENY\n', '  X-Frame-Options: DENY\n  X-Frame-Options: ALLOWALL\n'), /khai hai lần/],
  ];
  for (const [text, pattern] of bad) assert.match(headerProblems(text).join('\n'), pattern);
});

test('red: any file a real export does not have', () => {
  const strays = [
    '_redirects', '_worker.js', '_routes.json', '.git/config', '.npmrc', '.dev.vars', '.env', 'a.sql', 'a.zip', 'a.htm',
    'other/INDEX.HTML', 'home/page.html', 'functions/x.js', 'x.js', '_next/static/chunks/a.js.map', 'art/a.pem',
  ];
  for (const name of strays) {
    const { problems } = inspectExport(site({ [name]: 'x' }), { env: {} });
    assert.ok(problems.some((p) => p.startsWith(`${name}: không nằm trong danh sách`)), name);
  }
});

test('content address: no password, no IP, no localhost unless --local; build and inspect agree', () => {
  const bad = ['https://user:pw@content.example.test', 'https://192.168.1.5', 'https://[::1]', 'https://0.0.0.0', 'https://localhost', 'http://content.example.test'];
  for (const url of bad) {
    assert.ok(addressProblem(url), url);
    assert.throws(() => releaseSettings({ NEXT_PUBLIC_CONTENT_BASE_URL: url }), url);
  }
  for (const origin of ['https://192.168.1.5', 'https://[::1]', 'https://0.0.0.0']) redOn(site({ 'index.html': withPolicy(PAGE, origin) }), /server nội dung/);
  assert.ok(addressProblem('https://user:pw@content.example.test', { local: true }));
  assert.equal(addressProblem('http://localhost:4100', { local: true }), undefined);
  assert.equal(addressProblem('https://content.example.test/web'), undefined);
});

test('red: a CSP that is commented out, after a script, or outside head', () => {
  const good = withPolicy(PAGE, ORIGIN);
  const meta = /<meta http-equiv="Content-Security-Policy"[^>]*\/>/.exec(good)[0];
  redOn(site({ 'index.html': good.replace(meta, `<!--${meta}-->`) }), /không có thẻ CSP thật trong <head>/);
  redOn(site({ 'index.html': good.replace(meta, '').replace('</body>', `${meta}</body>`) }), /không có thẻ CSP thật trong <head>/);
  redOn(site({ 'index.html': good.replace(meta, `<script src="/x.js"></script>${meta}`) }), /đứng trước thẻ CSP/);
  redOn(site({ 'robots.txt': `${readFileSync(join(WEB_DIR, 'public/robots.txt'), 'utf8')}Allow: /\n` }), /robots\.txt: khác/);
});

test('red: a page that loads something from another host', () => {
  const page = (tag) => ({ 'home/index.html': withPolicy(PAGE.replace('</body>', `${tag}</body>`), ORIGIN) });
  redOn(site(page('<script src="https://elsewhere.example.test/a.js"></script>')), /home\/index\.html: tải từ nơi khác \(elsewhere\.example\.test\)/);
  redOn(site(page('<img alt="" src="//elsewhere.example.test/a.png"/>')), /tải từ nơi khác/);
  assert.deepEqual(inspectExport(site(page('<a href="https://elsewhere.example.test/">x</a><img src="/art/a.svg"/>')), { env: {} }).problems, []);
});

test('a trial never shares the folder of the upload; a real check removes the old release first', () => {
  assert.equal(releaseSettings({}, { local: true }).dist, '.next-trial');
  assert.equal(releaseSettings({ NEXT_PUBLIC_CONTENT_BASE_URL: ORIGIN }).dist, '.next-release');
  assert.throws(() => releaseSettings({ SK_DIST_DIR: '.next-release' }, { local: true }), /--local không được/);
  const root = folder({ '.next-release/index.html': 'old', '.next-trial/index.html': 'trial' });
  clearRelease(root, { local: true });
  assert.ok(existsSync(join(root, '.next-release')));
  clearRelease(root);
  assert.ok(!existsSync(join(root, '.next-release')));
  assert.ok(existsSync(join(root, '.next-trial')));
});

test('content plan: types, cache, index last, nothing that is not content', () => {
  const sha = 'a'.repeat(64);
  const dir = folder({ 'v1/index.json': '{}', 'v1/lessons/ab-1.json': '{}', [`assets/${sha}.ogg`]: 'x' });
  assert.deepEqual(planUpload(dir).map((f) => [f.key, f.type.split(';')[0], f.cache]), [
    [`assets/${sha}.ogg`, 'audio/ogg', IMMUTABLE],
    ['v1/lessons/ab-1.json', 'application/json', SHORT],
    ['v1/index.json', 'application/json', SHORT],
  ]);
  writeFileSync(join(dir, '.env'), 'A=1');
  assert.throws(() => planUpload(dir), /không thuộc bố cục/);
});

test('CORS: one https origin, never "*"', () => {
  assert.deepEqual(corsRules('https://app.example.test')[0].AllowedOrigins, ['https://app.example.test']);
  for (const bad of ['*', 'https://*.example.test', 'http://app.example.test', 'https://app.example.test/x']) assert.throws(() => corsRules(bad));
});

test('release:content without --dry-run stops and says it waits for Duy', () => {
  const run = spawnSync(process.execPath, [join(WEB_DIR, 'scripts/release/content.mjs')], { encoding: 'utf8' });
  assert.equal(run.status, 2);
  assert.match(run.stderr, /chờ Duy.*23d/);
});

test('_headers rules apply by path', () => {
  const rules = [{ pattern: '/*', headers: { A: '1' } }, { pattern: '/_next/static/*', headers: { B: '2' } }];
  assert.deepEqual(headersFor(rules, '/home/'), { A: '1' });
  assert.deepEqual(headersFor(rules, '/_next/static/a.js'), { A: '1', B: '2' });
});
