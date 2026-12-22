// build-content over a small made-up content folder: what is left out and what stops it.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { assertSafeOut, buildContent, verifyContent } from '../scripts/build-content.mjs';
import { REPO_DIR } from '../scripts/lib/paths.mjs';

const sha = (body) => createHash('sha256').update(body).digest('hex');

function write(root, path, body) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), body);
  return body;
}

function fixture(t) {
  const base = mkdtempSync(join(tmpdir(), 'sk-web-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const root = join(base, 'content');
  const image = 'picture';
  const [caf, ogg] = ['caf-bytes', 'ogg-bytes'];
  write(root, '.build/pack/assets/p.webp', image);
  write(root, `.audio-opus/en/a.caf`, caf);
  write(root, `.audio-opus/en/a.ogg`, ogg);
  write(root, '.audio-opus/index.json', JSON.stringify({ clips: { a: {
    caf: 'en/a.caf', caf_sha256: sha(caf), caf_bytes: caf.length,
    ogg: 'en/a.ogg', ogg_sha256: sha(ogg), ogg_bytes: ogg.length, duration_ms: 500,
  } } }));
  write(root, '.build/ui-voice/manifest.json', JSON.stringify({ clips: {} }));
  const text = { en: 'a', vi: 'b', audio: { en: sha(caf) } };
  const lesson = (id, extra = {}) => ({
    id, slug: id, order: 1, title: text, objective: text, est_minutes: 5, sensitive: false, archived: false,
    vocab: [], reward: {}, learn: [{ image: { asset: sha(image) } }], warmup: [], quiz: [], ...extra,
  });
  const topics = [];
  const listed = [];
  const topic = (key, flags, lessons) => {
    const body = JSON.stringify({ topic: { id: key, slug: key, title: text, strand: 'materials', level: 1, sensitive: false, archived: false, ...flags }, lessons });
    write(root, `.build/pack/topics/${key}.json`, body);
    topics.push({ id: key, path: `topics/${key}.json`, sha256: sha(body) });
    listed.push({ key, topic_id: key, number: listed.length + 1, lessons: lessons.map((l, i) => ({ lesson_id: l.id, number: i + 1 })) });
  };
  topic('shown', {}, [lesson('one'), lesson('secret', { sensitive: true }), lesson('old', { archived: true })]);
  topic('gone', { archived: true }, [lesson('two')]);
  topic('touchy', { sensitive: true }, [lesson('three')]);
  topics.push({ id: 'unlisted', path: 'topics/nowhere.json', sha256: '' });
  write(root, '.build/pack/catalog/v1/manifest.json', JSON.stringify({
    content_version: 'v', rules: {}, topics,
    assets: [
      { sha256: sha(image), kind: 'image', path: 'assets/p.webp', size: image.length, width: 4, height: 3, credit: { title: 'P' } },
      { sha256: sha(caf), kind: 'audio' },
    ],
  }));
  write(root, 'syllabus.json', JSON.stringify({ groups: [{ age_group: 'explorer', topics: listed }] }));
  return { root, out: join(base, 'out') };
}

test('archived, sensitive and unlisted content is left out; a second run changes nothing', async (t) => {
  const { root, out } = fixture(t);
  await buildContent({ contentDir: root, outDir: out });
  const index = JSON.parse(readFileSync(join(out, 'v1/index.json'), 'utf8'));
  assert.deepEqual(index.groups[0].topics.map((x) => x.key), ['shown']);
  assert.deepEqual(index.groups[0].topics[0].lessons.map((l) => l.id), ['one']);
  assert.deepEqual(verifyContent(out).problems, []);
  const again = await buildContent({ contentDir: root, outDir: out });
  assert.deepEqual([again.copied, again.written, again.removed], [0, 0, 0]);
});

test('a missing clip file stops the build and is named', async (t) => {
  const { root, out } = fixture(t);
  rmSync(join(root, '.audio-opus/en/a.ogg'));
  await assert.rejects(buildContent({ contentDir: root, outDir: out }), /thiếu clip en\/a\.ogg/);
});

test('an output inside the sources is refused before anything is touched', async (t) => {
  const { root } = fixture(t);
  for (const out of [root, join(root, '.build/pack')]) {
    await assert.rejects(buildContent({ contentDir: root, outDir: out }), /nằm trong/);
  }
  for (const name of ['content', 'tools/x', 'apps/ios/y']) {
    assert.throws(() => assertSafeOut(join(REPO_DIR, name), root), /nằm trong/);
  }
  assert.equal(readFileSync(join(root, '.build/pack/assets/p.webp'), 'utf8'), 'picture');
});
