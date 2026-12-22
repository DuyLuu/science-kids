// SK-211: the pure part of a motion scene, the same numbers as iOS
// (`SKKit/Sources/ContentModel/SceneEngine.swift`; contract in SK-188 "Hợp đồng `motion_scene`").
// Keyframes at `t`, the layers' state, the cue at `t`, how long a stretch runs, and the geometry
// of the three primitives. No DOM, no clock, no audio.
import type { MotionScene } from '@science-kids/content-schema';

export type SceneLayer = MotionScene['layers'][number];
export type SceneKeyframe = MotionScene['tracks'][number]['frames'][number];

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

export type Ease = 'linear' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'hold';

const eases: Record<Ease, (u: number) => number> = {
  linear: (u) => u,
  ease_in: (u) => u * u,
  ease_out: (u) => 1 - (1 - u) * (1 - u),
  ease_in_out: (u) => 3 * u * u - 2 * u * u * u,
  hold: () => 0,
};

/** `e(u)` for `u` in [0, 1]; an absent or unknown name eases linearly. */
export const ease = (name: string | undefined, u: number): number =>
  (Object.hasOwn(eases, name ?? '') ? eases[name as Ease] : eases.linear)(u);

/** The value of `frames` at `t`; outside them the first or last value. `null` for an empty track. */
export function trackValue(frames: readonly SceneKeyframe[], t: number): number | null {
  const first = frames[0];
  const last = frames.at(-1);
  if (!first || !last) return null;
  if (t <= first.t) return first.v;
  if (t >= last.t) return last.v;
  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i]!;
    const b = frames[i + 1]!;
    if (!(a.t <= t && t < b.t)) continue;
    return a.v + (b.v - a.v) * ease(a.ease, (t - a.t) / (b.t - a.t));
  }
  return last.v;
}

/** Everything needed to draw one layer at one `t`, in frame units and degrees. */
export interface LayerState {
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  opacity: number;
  scale: number;
  angle: number;
  radius: number;
  fill: number;
}

export function layerState(scene: MotionScene, layer: SceneLayer, t: number): LayerState {
  const value = (prop: string, own: number | undefined, fallback: number): number => {
    const track = scene.tracks.find((x) => x.layer === layer.key && x.prop === prop);
    return (track && trackValue(track.frames, t)) ?? own ?? fallback;
  };
  let x = value('x', layer.x, layer.x);
  let y = value('y', layer.y, layer.y);
  if (layer.orbit) {
    const a = (value('orbit_angle', layer.orbit_angle, 0) * Math.PI) / 180;
    x = layer.orbit.cx + layer.orbit.radius * Math.cos(a);
    y = layer.orbit.cy - layer.orbit.radius * Math.sin(a);
  }
  return {
    key: layer.key,
    x,
    y,
    w: layer.w ?? 0,
    h: layer.h ?? 0,
    rotation: value('rotation', layer.rotation, 0),
    opacity: clamp(value('opacity', layer.opacity, 1), 0, 1),
    scale: value('scale', layer.scale, 1),
    angle: value('angle', layer.angle, 0),
    radius: value('radius', layer.radius, 0),
    fill: clamp(value('fill', layer.fill, 0), 0, 1),
  };
}

// ---- Cues ----

/** `t` closer than this to a cue counts as on it (float noise of the slider). */
export const CUE_TOLERANCE = 1e-6;
export const DEFAULT_RUN_SECONDS = 3;

export const clampT = (scene: MotionScene, t: number) => clamp(t, scene.axis.min, scene.axis.max);

/** The last cue with `cue.t ≤ t` (the first cue before it). */
export function cueIndexAt(scene: MotionScene, t: number): number {
  let index = 0;
  scene.cues.forEach((cue, i) => {
    if (cue.t <= t + CUE_TOLERANCE) index = i;
  });
  return index;
}

export function reachesEnd(scene: MotionScene, t: number): boolean {
  const last = scene.cues.at(-1);
  return !last || t >= last.t - CUE_TOLERANCE;
}

export function nextCueIndex(scene: MotionScene, t: number): number | null {
  const index = scene.cues.findIndex((c) => c.t > t + CUE_TOLERANCE);
  return index < 0 ? null : index;
}

/** Where ◀ goes: the cue shown when `t` is past it, else the one before. */
export function previousCueIndex(scene: MotionScene, t: number): number | null {
  const shown = cueIndexAt(scene, t);
  if (t > scene.cues[shown]!.t + CUE_TOLERANCE) return shown;
  return shown > 0 ? shown - 1 : null;
}

/** Seconds the stretch that ends at cue `index` runs: default 3, kept within 1–4. */
export const runSeconds = (scene: MotionScene, index: number) =>
  clamp(scene.cues[index]!.run_seconds ?? DEFAULT_RUN_SECONDS, 1, 4);

export const stretchStart = (scene: MotionScene, index: number) => (index > 0 ? scene.cues[index - 1]!.t : scene.axis.min);

/** `t` per second while running toward cue `index`. */
export const speedToCue = (scene: MotionScene, index: number) =>
  (scene.cues[index]!.t - stretchStart(scene, index)) / runSeconds(scene, index);

// ---- lit_disc ----

export interface Point {
  x: number;
  y: number;
}

export function litDisc(angle: number) {
  let phase = angle % 360;
  if (phase < 0) phase += 360;
  const side = phase <= 180 ? 1 : -1;
  const c = Math.cos((phase * Math.PI) / 180);
  const litFraction = (1 - c) / 2;
  const isDark = litFraction < 1e-6;
  return {
    phase,
    side,
    c,
    litFraction,
    isDark,
    terminatorSemiAxis: (r: number) => r * Math.abs(c),
    /** The lit region around (0, 0), y down: the limb, then the terminator back to the top. */
    outline(r: number, samples = 48): Point[] {
      if (isDark || r <= 0 || samples < 2) return [];
      const points: Point[] = [];
      for (let i = 0; i <= samples; i++) {
        const a = -Math.PI / 2 + (Math.PI * i) / samples;
        points.push({ x: side * r * Math.cos(a), y: r * Math.sin(a) });
      }
      for (let i = 1; i < samples; i++) {
        const a = Math.PI / 2 - (Math.PI * i) / samples;
        points.push({ x: side * c * r * Math.cos(a), y: r * Math.sin(a) });
      }
      return points;
    },
  };
}

// ---- wave_ring ----

export const RING_HALF_SPREAD = 16;
export const RING_BAND_GAP = 9;
export const DEFAULT_THICKNESS = 6;

/** Two bands around the centre; `start`/`end` in screen degrees (clockwise, y down). */
export function waveRing(radius: number, thickness: number, angle: number, opacity: number) {
  if (!(radius > 0 && opacity > 0)) return null;
  const depth = Math.max(thickness, 0);
  const bands = [radius, radius - RING_BAND_GAP]
    .filter((outer) => outer > 0)
    .map((outer) => ({ inner: Math.max(outer - depth, 0), outer }));
  return { bands, start: -angle - RING_HALF_SPREAD, end: -angle + RING_HALF_SPREAD };
}

/** A point at content angle `a` (degrees, counter-clockwise on the screen). */
export function ringPoint(cx: number, cy: number, r: number, a: number): Point {
  const rad = (a * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

// ---- glow_dots ----

export const DEFAULT_DOTS = 12;
export const DEFAULT_DOT_SIZE = 5;
export const HALO_RADIUS_FACTOR = 0.95;
export const HALO_OPACITY = 0.45;

/** LCG seed 77, dots at least 11 u apart: bit for bit as content-cli and iOS. */
export function glowDotPoints(x: number, y: number, w: number, h: number, dots: number): Point[] {
  let state = 77;
  // state · 1664525 stays under 2^53, so plain numbers are exact.
  const next = () => {
    state = (state * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    return state / 4_294_967_296;
  };
  const points: Point[] = [];
  let rejected = 0;
  while (points.length < dots) {
    const px = x - w / 2 + next() * w;
    const py = y - h / 2 + next() * h;
    if (rejected < 500 && points.some((p) => Math.hypot(p.x - px, p.y - py) < 11)) {
      rejected++;
      continue;
    }
    rejected = 0;
    points.push({ x: px, y: py });
  }
  return points;
}

/** `round(dots · fill)`, half away from zero; dot `k` is lit when `k <` it. */
export const litDotCount = (dots: number, fill: number) =>
  clamp(Math.round(dots * clamp(fill, 0, 1)), 0, dots);

// ---- The sheets under wave rings ----

/** Corner radius of the frame and alpha from which the backdrop counts as paper. */
export const SHEET_RADIUS = 6;
export const PAPER_ALPHA = 0.9;

/** The scene's first layer when it is a picture as large as the frame, centred; else `null`. */
export function sheetLayer(scene: MotionScene): SceneLayer | null {
  const first = scene.layers[0];
  if (!first || first.kind !== 'image' || !first.image) return null;
  const { width, height } = scene.frame;
  const centred = Math.abs(first.x - width / 2) < 0.5 && Math.abs(first.y - height / 2) < 0.5;
  return centred && (first.w ?? 0) >= width - 0.5 && (first.h ?? 0) >= height - 0.5 ? first : null;
}
