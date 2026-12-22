import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { createPlayer, LOAD_TIMEOUT_MS, START_TIMEOUT_MS, type ClipBackend } from './player.ts';
import type { SpeechEnd, Utterance } from './types.ts';
import { clipUrls } from './web-backend.ts';

const say = (id: string, ...hashes: string[]): Utterance => ({
  id,
  clips: (hashes.length ? hashes : [`${id}-en`]).map((hash) => ({
    hash, language: hash.endsWith('vi') ? 'vi' as const : 'en' as const, text: hash,
  })),
});

/** Sounds nothing; the test says when a clip ends. */
function fake(
  t: TestContext,
  { missing = [] as string[], hanging = [] as string[], slow = {} as Record<string, number>, allow = true } = {},
) {
  let now = 0;
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const playing = new Map<string, () => void>();
  const loaded: string[] = [];
  const backend: ClipBackend<{ seconds: number; hash: string }> = {
    load: (source) => {
      const hash = source.ogg!;
      loaded.push(hash);
      if (missing.includes(hash)) {
        const error = new Error('404');
        return slow[hash] ? new Promise((_, reject) => setTimeout(() => reject(error), slow[hash])) : Promise.reject(error);
      }
      const clip = { seconds: 1, hash };
      return slow[hash] ? new Promise((resolve) => setTimeout(() => resolve(clip), slow[hash])) : Promise.resolve(clip);
    },
    unlock: () => allow,
    start: (clip, onEnded) => {
      if (hanging.includes(clip.hash)) return new Promise(() => {});
      playing.set(clip.hash, onEnded);
      return Promise.resolve(() => void playing.delete(clip.hash));
    },
  };
  const speech = createPlayer(backend, { clock: () => now });
  const hashes = ['a-en', 'a-vi', 'b-en', 'c-en', 'bad-en', 'hang-en'];
  speech.addSources(Object.fromEntries(hashes.map((h) => [h, { ms: 1000, ogg: h }])));
  const ends: SpeechEnd[] = [];
  speech.onEnd((end) => ends.push(end));
  const settle = () => new Promise<void>((resolve) => setImmediate(resolve));
  const finish = async (hash: string) => {
    const end = playing.get(hash);
    assert.ok(end, `${hash} is not playing`);
    end();
    await settle();
  };
  /** Time passes in steps, so that a timer set on the way is kept. */
  const pass = async (ms: number) => {
    for (let left = ms; left > 0; left -= 50) {
      now += Math.min(left, 50);
      t.mock.timers.tick(Math.min(left, 50));
      await settle();
    }
  };
  return { speech, playing, loaded, ends, settle, finish, pass };
}

test('clips in order, one at a time, one end', async (t) => {
  const { speech, playing, ends, settle, finish } = fake(t);
  speech.configure({ languageMode: 'vi_first', autoRead: true });
  speech.play(say('u', 'a-en', 'a-vi'));
  await settle();
  assert.deepEqual([...playing.keys()], ['a-en']);
  await finish('a-en');
  assert.deepEqual([...playing.keys()], ['a-vi']);
  await finish('a-vi');
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
  assert.equal(speech.speaking, null);
});

test('"Cả hai": the main voice is EN only, the second button VI', async (t) => {
  const { speech, playing, settle, finish } = fake(t);
  speech.play(say('u', 'a-en', 'a-vi'));
  await settle();
  await finish('a-en');
  assert.equal(playing.size, 0);
  speech.playSecond(say('u', 'a-en', 'a-vi'));
  assert.equal(speech.speaking, 'u.second');
  await settle();
  assert.deepEqual([...playing.keys()], ['a-vi']);
});

test('ten taps: only the last one sounds, never two', async (t) => {
  const { speech, playing, ends, settle } = fake(t);
  for (let i = 0; i < 10; i++) {
    speech.play(say(`u${i}`, i % 2 ? 'b-en' : 'c-en'));
    if (i % 3 === 0) await settle();
  }
  await settle();
  assert.equal(playing.size, 1);
  assert.equal(speech.stats.maxPlaying, 1);
  assert.equal(speech.speaking, 'u9');
  assert.equal(ends.filter((e) => e.outcome === 'interrupted').length, 9);
  speech.stop();
  assert.equal(playing.size, 0);
  assert.deepEqual(ends.at(-1), { id: 'u9', outcome: 'interrupted', next: null });
});

test('a missing clip is skipped and the utterance still finishes', async (t) => {
  const { speech, playing, ends, settle, finish } = fake(t, { missing: ['bad-en'] });
  speech.play(say('u', 'bad-en', 'b-en'));
  await settle();
  assert.deepEqual([...playing.keys()], ['b-en']);
  await finish('b-en');
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
  assert.deepEqual(speech.stats.failed, ['bad-en']);
});

test('a clip that has not started in 750 ms is skipped', async (t) => {
  const { speech, ends, settle } = fake(t, { hanging: ['hang-en'] });
  speech.play(say('u', 'hang-en'));
  await settle();
  t.mock.timers.tick(START_TIMEOUT_MS - 1);
  assert.equal(speech.speaking, 'u');
  t.mock.timers.tick(1);
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
});

test('a file that takes 1.2 s still sounds', async (t) => {
  const { speech, playing, pass } = fake(t, { slow: { 'b-en': 1200 } });
  speech.play(say('u', 'b-en'));
  await pass(1200);
  assert.deepEqual([...playing.keys()], ['b-en']);
  assert.deepEqual(speech.stats.failed, []);
});

test('past 5 s of waiting in one play the rest that is not ready is dropped at once', async (t) => {
  const { speech, playing, ends, pass, finish } = fake(t, { slow: { 'a-en': 3000, 'b-en': 3000, 'c-en': 60_000 } });
  speech.configure({ languageMode: 'en_first', autoRead: true });
  speech.preload(say('u', 'hang-en').clips);
  await pass(50);
  speech.play(say('u', 'a-en', 'c-en', 'bad-en', 'hang-en'));
  await pass(3000);
  await finish('a-en');
  await pass(LOAD_TIMEOUT_MS - 3000 - 50);
  assert.equal(speech.speaking, 'u');
  assert.equal(playing.size, 0);
  await pass(50);
  // 'bad-en' was never read: no more waiting for it. 'hang-en' was already there and sounds.
  assert.deepEqual(speech.stats.failed, ['c-en', 'bad-en']);
  assert.deepEqual([...playing.keys()], ['hang-en']);
  await finish('hang-en');
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
  // The next play has its own 5 s.
  speech.play(say('v', 'b-en'));
  await pass(3000);
  assert.deepEqual([...playing.keys()], ['b-en']);
});

test('a file slower than 5 s is dropped and stays silent when it arrives', async (t) => {
  const { speech, playing, ends, pass } = fake(t, { slow: { 'b-en': 6000 } });
  speech.play(say('u', 'b-en'));
  await pass(LOAD_TIMEOUT_MS);
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
  await pass(2000);
  assert.equal(playing.size, 0);
});

test('files that fail late share the 5 s too', async (t) => {
  const hashes = ['a-en', 'b-en', 'c-en'];
  const f = fake(t, { missing: hashes, slow: Object.fromEntries(hashes.map((h) => [h, 4000])) });
  f.speech.play(say('u', ...hashes));
  await f.pass(LOAD_TIMEOUT_MS - 50);
  assert.equal(f.ends.length, 0);
  await f.pass(100);
  assert.deepEqual(f.ends, [{ id: 'u', outcome: 'finished' }]);
  assert.deepEqual(f.speech.stats.failed, hashes);
});

test('a 404 is skipped without waiting', async (t) => {
  const { speech, ends, settle } = fake(t, { missing: ['bad-en'] });
  speech.play(say('u', 'bad-en'));
  await settle();
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
});

test('turning the page, another button or leaving while a file is on the way: it never sounds', async (t) => {
  const { speech, playing, pass, ends } = fake(t, { slow: { 'b-en': 1200 } });
  speech.play(say('u', 'b-en'));
  await pass(500);
  speech.play(say('v', 'c-en'));
  await pass(1000);
  assert.deepEqual([...playing.keys()], ['c-en']);
  speech.preload([]);
  speech.play(say('w', 'b-en'));
  await pass(500);
  speech.stop();
  await pass(1000);
  assert.equal(playing.size, 0);
  assert.equal(speech.stats.heard.includes('b-en'), false);
  assert.deepEqual(ends.map((e) => e.outcome), ['interrupted', 'interrupted', 'interrupted']);
});

test('a clip that never says it ended does not hold the voice for good', async (t) => {
  const { speech, ends, settle } = fake(t);
  speech.play(say('u', 'b-en'));
  await settle();
  t.mock.timers.tick(1000 + 1500);
  await settle();
  assert.deepEqual(ends, [{ id: 'u', outcome: 'finished' }]);
  assert.equal(speech.stats.playing, 0);
});

test('autoplay waits for the unlock and for "Tự đọc"; a tap unlocks', async (t) => {
  const { speech, playing, settle } = fake(t);
  speech.autoplay(say('u', 'b-en'));
  await settle();
  assert.equal(playing.size, 0);
  speech.configure({ languageMode: 'bilingual', autoRead: false });
  speech.play(say('v', 'c-en'));
  assert.equal(speech.unlocked, true);
  await settle();
  assert.equal(playing.size, 1);
  speech.autoplay(say('u', 'b-en'));
  await settle();
  assert.equal(playing.size, 0);
});

test('the browser refuses: not unlocked', (t) => {
  const { speech } = fake(t, { allow: false });
  speech.unlock();
  assert.equal(speech.unlocked, false);
});

test('preload reads each clip once and playing uses it', async (t) => {
  const { speech, loaded, settle } = fake(t);
  speech.preload(say('u', 'a-en', 'b-en').clips);
  await settle();
  speech.play(say('u', 'b-en'));
  await settle();
  assert.deepEqual(loaded, ['a-en', 'b-en']);
});

test('.ogg where the browser takes it, else .caf; app lines are .m4a', () => {
  const source = { ms: 1, ogg: 'x.ogg', caf: 'x.caf' };
  assert.deepEqual(clipUrls(source, true), ['x.ogg', 'x.caf']);
  assert.deepEqual(clipUrls(source, false), ['x.caf']);
  assert.deepEqual(clipUrls({ ms: 1, m4a: 'x.m4a' }, false), ['x.m4a']);
});
