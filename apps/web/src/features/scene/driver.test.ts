import type { SpeechEnd, Utterance } from '@science-kids/lesson-engine';
import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { SceneDriver, silentSeconds, type SceneHost } from './driver.ts';
import { handScene } from './fixtures.test-helpers.ts';

/** A voice that ends only when the test says so, and a frame clock moved by hand. */
function world(t: TestContext, clips = true) {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let speaking: string | null = null;
  let listener: (end: SpeechEnd) => void = () => {};
  const said: string[] = [];
  let frames = new Map<number, (ms: number) => void>();
  let ids = 0;
  let now = 0;
  let finished = 0;
  const start = (u: Utterance) => {
    const old = speaking;
    speaking = u.id;
    said.push(u.id);
    if (old) listener({ id: old, outcome: 'interrupted', next: u.id });
  };
  const speech = {
    get speaking() { return speaking; },
    play: start,
    playSecond: (u: Utterance) => start({ ...u, id: `${u.id}.second` }),
    stop() {
      const old = speaking;
      speaking = null;
      if (old) listener({ id: old, outcome: 'interrupted', next: null });
    },
    onEnd(l: (end: SpeechEnd) => void) {
      listener = l;
      return () => void (listener = () => {});
    },
  };
  const host: SceneHost = {
    speech,
    languageMode: 'vi_first',
    utterance: (cue) => ({ id: `cue${cue}`, clips: clips ? [{ hash: `h${cue}`, lang: 'vi' } as never] : [] }),
    printed: () => 'một hai ba bốn năm sáu bảy tám chín mười',
    markFinished: () => void finished++,
    frame: (callback) => (frames.set(++ids, callback), ids),
    cancelFrame: (id) => void frames.delete(id),
  };
  const driver = new SceneDriver(handScene(), false, () => host);
  driver.attach();
  return {
    driver, said, speech,
    finished: () => finished,
    /** `seconds` of frames, 1/20 s each. */
    pass(seconds: number) {
      for (let i = 0; i < Math.round(seconds * 20); i++) {
        now += 50;
        const due = frames;
        frames = new Map();
        due.forEach((callback) => callback(now));
        t.mock.timers.tick(50);
      }
    },
    end() {
      const id = speaking!;
      speaking = null;
      listener({ id, outcome: 'finished' });
    },
  };
}

test('the next cue waits for the voice of the one before', (t) => {
  const w = world(t);
  w.driver.play();
  assert.deepEqual(w.said, ['cue0']);
  w.pass(10);
  assert.equal(w.driver.playback.t, 0);
  w.end();
  w.pass(3);
  assert.equal(w.driver.playback.t, 4);
  assert.deepEqual(w.said, ['cue0', 'cue1']);
  w.pass(10);
  assert.equal(w.driver.playback.t, 4);
});

test('a cue with nothing to hear (no clip) holds a reading time, then goes on', (t) => {
  const w = world(t, false);
  w.driver.play();
  assert.equal(silentSeconds('một hai ba bốn năm sáu bảy tám chín mười'), 3.5);
  assert.equal(silentSeconds('a'), 1.5);
  w.pass(3.3);
  assert.equal(w.driver.playback.t, 0);
  w.pass(30);
  assert.equal(w.driver.playback.t, 10);
  assert.ok(w.finished() > 0);
  assert.deepEqual(w.said, []);
});

test('a clip that fails ends at once and the run goes on', (t) => {
  const w = world(t);
  w.driver.play();
  for (let i = 0; i < 3; i++) {
    w.end();
    w.pass(5);
  }
  assert.equal(w.driver.playback.t, 10);
});

test('hidden tab: stops; Play says the cut line again', (t) => {
  const w = world(t);
  w.driver.play();
  w.driver.hide();
  assert.equal(w.speech.speaking, null);
  w.pass(10);
  assert.equal(w.driver.playback.t, 0);
  assert.equal(w.driver.playback.isPlaying, false);
  w.driver.play();
  assert.deepEqual(w.said, ['cue0', 'cue0']);
});

test('silenced from outside (the player stops on a hidden tab): the run does not go past the line', (t) => {
  const w = world(t);
  w.driver.play();
  w.speech.stop();
  w.pass(10);
  assert.equal(w.driver.playback.t, 0);
  assert.equal(w.driver.playback.isPlaying, false);
});

test('the listen button replays the cue and the run waits for it', (t) => {
  const w = world(t);
  w.driver.play();
  w.end();
  w.driver.listen();
  w.pass(10);
  assert.equal(w.driver.playback.t, 0);
  w.driver.listen(true);
  assert.equal(w.said.at(-1), 'cue0.second');
  w.pass(10);
  assert.equal(w.driver.playback.t, 0);
  w.end();
  w.pass(3);
  assert.equal(w.driver.playback.t, 4);
});

test('a drag across cues stops the voice and says only where it rests', (t) => {
  const w = world(t);
  w.driver.jump(1);
  w.driver.scrub(7);
  w.driver.scrub(10);
  assert.equal(w.speech.speaking, null);
  w.pass(1);
  assert.deepEqual(w.said, ['cue1', 'cue2']);
  assert.ok(w.finished() > 0);
});

test('leaving the page stops its voice and clock', (t) => {
  const w = world(t);
  w.driver.play();
  w.driver.detach();
  assert.equal(w.speech.speaking, null);
  w.pass(5);
  assert.equal(w.driver.playback.t, 0);
});
