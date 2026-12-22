// The playback cases of iOS: SKKit/Tests/ContentModelTests/SceneEngineTests.swift, "Playback".
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { layerState } from './engine.ts';
import { handScene, pilots } from './fixtures.test-helpers.ts';
import { ScenePlayback, type SceneEvent } from './playback.ts';

const speak = (cue: number): SceneEvent => ({ type: 'speak', cue });
const stop: SceneEvent = { type: 'stopVoice' };

/** `seconds` in 1/60 s ticks; each voice ends after `voice` seconds. The cues said, in order. */
function run(playback: ScenePlayback, seconds: number, voice = 0.5) {
  const said: number[] = [];
  let left: { cue: number; seconds: number } | null = null;
  const dt = 1 / 60;
  for (let elapsed = 0; elapsed < seconds; elapsed += dt) {
    for (const event of playback.advance(dt)) {
      if (event.type === 'speak') {
        said.push(event.cue);
        left = { cue: event.cue, seconds: voice };
      } else left = null;
    }
    if (left && (left.seconds -= dt) <= 0) {
      playback.voiceEnded(left.cue);
      left = null;
    }
  }
  return said;
}

test('a run says every cue and stops at the end', () => {
  const playback = new ScenePlayback(handScene());
  assert.deepEqual(playback.play(), [speak(0)]);
  playback.voiceEnded(0);
  assert.deepEqual(run(playback, 20), [1, 2]);
  assert.equal(playback.isPlaying, false);
  assert.equal(playback.reachedEnd, true);
  assert.equal(playback.t, 10);
});

test('the run waits for the voice', () => {
  const playback = new ScenePlayback(handScene());
  playback.play();
  playback.advance(3);
  assert.equal(playback.t, 0);
  playback.voiceEnded(0);
  playback.advance(1);
  assert.ok(Math.abs(playback.t - 2) < 1e-9);
  assert.deepEqual(playback.advance(1.5), [speak(1)]);
  assert.equal(playback.t, 4);
  playback.advance(5);
  assert.equal(playback.t, 4);
  playback.voiceEnded(1);
  playback.advance(0.1);
  assert.ok(playback.t > 4);
});

test('a fast drag says only where the hand stops', () => {
  const playback = new ScenePlayback(handScene());
  const said: SceneEvent[] = [];
  for (let value = 0; value <= 10; value += 0.5) said.push(...playback.scrub(value), ...playback.advance(0.05));
  assert.deepEqual(said, []);
  assert.equal(playback.reachedEnd, true);
  assert.deepEqual(run(playback, 1), [2]);
  playback.scrub(5);
  assert.deepEqual(run(playback, 1), [1]);
  playback.scrub(5.5);
  assert.deepEqual(run(playback, 1), []);
});

test('jumps and "Next step"', () => {
  const playback = new ScenePlayback(handScene());
  assert.deepEqual(playback.next(), [speak(1)]);
  assert.equal(playback.t, 4);
  assert.deepEqual(playback.next(), [stop, speak(2)]);
  assert.equal(playback.reachedEnd, true);
  assert.deepEqual(playback.next(), []);
  assert.deepEqual(playback.previous(), [stop, speak(1)]);
  playback.voiceEnded(1);
  playback.scrub(6);
  assert.deepEqual(playback.previous(), [speak(1)]);
  assert.equal(playback.t, 4);
  const reduced = new ScenePlayback(handScene());
  reduced.stepForward();
  reduced.stepForward();
  assert.equal(reduced.t, 10);
  reduced.stepForward();
  assert.equal(reduced.t, 0);
  assert.equal(reduced.isPlaying, false);
});

test('Play from the end starts again', () => {
  const playback = new ScenePlayback(handScene(), 10);
  assert.equal(playback.reachedEnd, true);
  playback.play();
  assert.equal(playback.t, 0);
  assert.equal(playback.isPlaying, true);
});

test('cut (web): a line cut short is said again before the run goes on', () => {
  const playback = new ScenePlayback(handScene());
  playback.play();
  playback.cut();
  assert.equal(playback.isPlaying, false);
  assert.deepEqual(playback.advance(10), []);
  assert.deepEqual(playback.play(), [speak(0)]);
});

test('each pilot scene runs to its end, steps to its end, and stands still on each cue', () => {
  for (const scene of pilots) {
    const playback = new ScenePlayback(scene);
    playback.play();
    playback.voiceEnded(0);
    assert.deepEqual(run(playback, scene.cues.length * 10), scene.cues.map((_, i) => i).slice(1), scene.title.en);
    assert.ok(playback.reachedEnd && playback.isOnLastCue);
    const stepping = new ScenePlayback(scene);
    for (let i = 1; i < scene.cues.length; i++) {
      stepping.stepForward();
      assert.equal(stepping.cueIndex, i);
      for (const layer of scene.layers) assert.deepEqual(layerState(scene, layer, stepping.t), layerState(scene, layer, scene.cues[i]!.t));
    }
    assert.ok(stepping.reachedEnd);
  }
});

test('the bolt never flashes: its opacity only rises', () => {
  const storm = pilots.find((p) => p.layers.some((l) => l.key === 'bolt'))!;
  for (const key of ['bolt', 'bolt_halo']) {
    const layer = storm.layers.find((l) => l.key === key)!;
    let last = 0;
    for (let t = 0; t <= storm.axis.max; t += 0.01) {
      const now = layerState(storm, layer, t).opacity;
      assert.ok(now >= last - 1e-12);
      last = now;
    }
  }
});
