import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createStaticServer } from '../scripts/lib/static-server.mjs';

test('Range, CORS and audio MIME types', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'sk-web-'));
  writeFileSync(join(root, 'a.ogg'), 'x'.repeat(300));
  writeFileSync(join(root, 'a.caf'), 'x'.repeat(300));
  const server = createStaticServer({ root, name: 'test' });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => { server.close(); rmSync(root, { recursive: true, force: true }); });
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const [file, type] of [['a.ogg', 'audio/ogg'], ['a.caf', 'audio/x-caf']]) {
    const part = await fetch(`${base}/${file}`, { headers: { range: 'bytes=0-99' } });
    assert.equal(part.status, 206);
    assert.equal(part.headers.get('content-type'), type);
    assert.equal(part.headers.get('access-control-allow-origin'), '*');
    assert.equal((await part.arrayBuffer()).byteLength, 100);
  }
  // Outside the root: refused.
  assert.equal((await fetch(`${base}/..%2f..%2fetc%2fpasswd`)).status, 403);
});
