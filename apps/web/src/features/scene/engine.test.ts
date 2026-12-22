// The numbers of iOS: apps/ios/Packages/SKKit/Tests/ContentModelTests/SceneEngineTests.swift.
import assert from 'node:assert/strict';
import { isScenePlayable } from '@science-kids/lesson-engine';
import { test } from 'node:test';
import {
  cueIndexAt, ease, glowDotPoints, layerState, litDisc, litDotCount, nextCueIndex, previousCueIndex,
  reachesEnd, ringPoint, runSeconds, sheetLayer, speedToCue, stretchStart, trackValue, waveRing, type Point,
} from './engine.ts';
import { handScene, pilots } from './fixtures.test-helpers.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) < tolerance, `${a} vs ${b}`);

test('easings', () => {
  assert.equal(ease(undefined, 0.25), 0.25);
  assert.equal(ease('bounce', 0.25), 0.25);
  assert.equal(ease('toString', 0.25), 0.25);
  near(ease('ease_in', 0.5), 0.25);
  near(ease('ease_out', 0.5), 0.75);
  near(ease('ease_in_out', 0.25), 0.15625);
  assert.equal(ease('hold', 0.99), 0);
  for (const name of ['linear', 'ease_in', 'ease_out', 'ease_in_out']) {
    assert.equal(ease(name, 0), 0);
    near(ease(name, 1), 1);
  }
});

test('a track holds outside its keyframes and eases inside', () => {
  const frames = [{ t: 2, v: 10, ease: 'ease_out' as const }, { t: 4, v: 20, ease: 'hold' as const }, { t: 6, v: 0 }];
  assert.equal(trackValue(frames, 0), 10);
  assert.equal(trackValue(frames, 3), 17.5);
  assert.equal(trackValue(frames, 5.9), 20);
  assert.equal(trackValue(frames, 6), 0);
  assert.equal(trackValue(frames, 9), 0);
  assert.equal(trackValue([], 1), null);
});

test('layer state from tracks and orbit', () => {
  const scene = handScene();
  const state = layerState(scene, scene.layers[0]!, 5);
  assert.equal(state.x, 50);
  assert.equal(state.y, 50);
  near(state.angle, 25);
  assert.equal(state.opacity, 1);
  assert.equal(state.scale, 1);
  const moon = { key: 'moon', kind: 'image' as const, x: 0, y: 0, w: 10, h: 10, orbit: { cx: 100, cy: 100, radius: 50 }, orbit_angle: 90 };
  const orbit = layerState(scene, moon, 0);
  near(orbit.x, 100);
  near(orbit.y, 50);
});

test('cue for t, ◀ ▶', () => {
  const scene = handScene();
  assert.deepEqual([0, 3.99, 4, 4 - 1e-9, 9.9, 10].map((t) => cueIndexAt(scene, t)), [0, 0, 1, 1, 1, 2]);
  assert.equal(reachesEnd(scene, 9.9), false);
  assert.equal(reachesEnd(scene, 10), true);
  assert.equal(nextCueIndex(scene, 4), 2);
  assert.equal(nextCueIndex(scene, 10), null);
  assert.equal(previousCueIndex(scene, 5), 1);
  assert.equal(previousCueIndex(scene, 4), 0);
  assert.equal(previousCueIndex(scene, 0), null);
});

test('run seconds per stretch', () => {
  const scene = handScene([['a', 0], ['b', 4, 2], ['c', 10], ['d', 10.5, 0.2], ['e', 11, 9]]);
  assert.deepEqual([1, 2, 3, 4].map((i) => runSeconds(scene, i)), [2, 3, 1, 4]);
  assert.equal(speedToCue(scene, 1), 2);
  assert.equal(speedToCue(scene, 2), 2);
  assert.equal(stretchStart(scene, 0), 0);
});

function area(points: Point[]) {
  let sum = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length]!;
    sum += a.x * b.y - b.x * a.y;
  });
  return Math.abs(sum) / 2;
}

test('lit_disc: fraction, side, drawn area', () => {
  const r = 100;
  for (const [angle, fraction] of [[0, 0], [90, 0.5], [180, 1], [270, 0.5], [45, (1 - Math.cos(Math.PI / 4)) / 2]] as const) {
    const disc = litDisc(angle);
    near(disc.litFraction, fraction);
    if (fraction > 0) near(area(disc.outline(r, 400)) / (Math.PI * r * r), fraction, 2e-3);
  }
  assert.ok(litDisc(0).isDark && litDisc(360).isDark);
  assert.equal(litDisc(90).side, 1);
  assert.equal(litDisc(270).side, -1);
  assert.ok(litDisc(60).outline(r).every((p) => p.x >= -r * 0.51));
  near(litDisc(60).terminatorSemiAxis(r), 50);
});

test('wave_ring: two bands, ±16°', () => {
  const ring = waveRing(40, 6, 30, 1)!;
  assert.deepEqual(ring.bands, [{ inner: 34, outer: 40 }, { inner: 25, outer: 31 }]);
  assert.equal(ring.start, -46);
  assert.equal(ring.end, -14);
  assert.equal(waveRing(0, 6, 0, 1), null);
  assert.equal(waveRing(40, 6, 0, 0), null);
  assert.ok(waveRing(5, 6, 0, 1)!.bands.every((b) => b.inner >= 0));
  const up = ringPoint(0, 0, 10, 90);
  near(up.x, 0);
  near(up.y, -10);
});

test('glow_dots: the contract vector, first three dots', () => {
  const points = glowDotPoints(190, 102, 180, 44, 18);
  assert.equal(points.length, 18);
  const expected = [[147.863712, 91.5613], [197.572731, 102.797591], [226.356259, 88.603947]];
  expected.forEach(([x, y], i) => {
    near(points[i]!.x, x!, 1e-6);
    near(points[i]!.y, y!, 1e-6);
  });
  assert.deepEqual(glowDotPoints(190, 102, 180, 44, 18), points);
});

test('glow_dots: how many are lit', () => {
  assert.deepEqual([[18, 0], [18, 0.5], [5, 0.5], [18, 1.4], [18, -1]].map(([d, f]) => litDotCount(d!, f!)), [0, 9, 3, 18, 0]);
});

test('the pilot scenes: playable, their shapes, a backdrop under the rings', () => {
  assert.deepEqual(pilots.map((p) => p.cues.length), [6, 5, 5]);
  assert.ok(pilots.every(isScenePlayable));
  assert.deepEqual(
    new Set(pilots.flatMap((p) => p.layers.flatMap((l) => l.shape ?? []))),
    new Set(['lit_disc', 'wave_ring', 'glow_dots']),
  );
  assert.ok(pilots.every((p) => sheetLayer(p)));
});
