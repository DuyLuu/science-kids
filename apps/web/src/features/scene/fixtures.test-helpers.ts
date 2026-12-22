// The scenes of the node:test files: the hand-made one of iOS `SceneEngineTests.swift` and the
// three pilot scenes of `apps/ios/TestContent/discoverer/fixture-discoverer-scene` (read only).
import type { MotionScene } from '@science-kids/content-schema';
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../../../../ios/TestContent/discoverer/fixture-discoverer-scene/', import.meta.url);

export const pilots: MotionScene[] = readdirSync(dir)
  .filter((f) => f.endsWith('.json') && f !== 'topic.json')
  .sort()
  .map((f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8')).learn.find((b: { type: string }) => b.type === 'motion_scene'));

const both = (text: string) => ({ en: text, vi: text });

/** Axis 0…10, cues at 0, 4 (run 2 s), 10 (default), one disc. */
export function handScene(cues: [string, number, number?][] = [['a', 0], ['b', 4, 2], ['c', 10]]): MotionScene {
  return {
    id: '00000000-0000-4000-8000-000000000000', key: 's', type: 'motion_scene', version: 1, after_group: 'g', title: both('Scene'),
    frame: { width: 360, height: 300 }, axis: { unit: 'day', min: 0, max: 10, label: both('Days') },
    layers: [{ key: 'dot', kind: 'primitive', shape: 'lit_disc', x: 0, y: 50, w: 20, h: 20 }],
    tracks: [
      { key: 'x', layer: 'dot', prop: 'x', frames: [{ t: 0, v: 0 }, { t: 10, v: 100 }] },
      { key: 'angle', layer: 'dot', prop: 'angle', frames: [{ t: 0, v: 0, ease: 'ease_in' }, { t: 10, v: 100 }] },
    ],
    cues: cues.map(([key, t, run_seconds]) => ({ key, t, ...(run_seconds !== undefined && { run_seconds }), say: both(`say ${key}`), alt: both(`alt ${key}`) })),
    predict: {
      question: both('Q'),
      options: [{ key: 'yes', label: both('Yes'), correct: true }, { key: 'no', label: both('No') }],
      explanation_correct: both('Right'), explanation_wrong: both('Not yet'),
    },
  } as MotionScene;
}
