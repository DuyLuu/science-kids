// SK-211: where a scene stands and what it does next, with no clock and no audio, as iOS
// (`SKKit/Sources/ContentModel/ScenePlayback.swift`). The driver feeds it time, the child's hands
// and the ends of the voice; it answers with what to say or stop.
import type { MotionScene } from '@science-kids/content-schema';
import {
  CUE_TOLERANCE, clampT, cueIndexAt, nextCueIndex, previousCueIndex, reachesEnd, speedToCue,
} from './engine.ts';

export type SceneEvent = { type: 'speak'; cue: number } | { type: 'stopVoice' };

/** Seconds without a move before the cue under the hand is said. */
export const SETTLE_DELAY = 0.4;
/** Least time the run stays on a cue. */
export const MINIMUM_HOLD = 1.2;

export class ScenePlayback {
  readonly scene: MotionScene;
  t: number;
  isPlaying = false;
  reachedEnd: boolean;
  /** The cue whose voice is playing (between `speak` and `voiceEnded`). */
  voiceCue: number | null = null;
  /** The cue region last said. */
  announced: number | null = null;
  holdLeft = 0;
  pending: { cue: number; wait: number } | null = null;

  constructor(scene: MotionScene, t?: number) {
    this.scene = scene;
    this.t = clampT(scene, t ?? scene.axis.min);
    this.reachedEnd = t !== undefined && reachesEnd(scene, this.t);
  }

  get cueIndex() {
    return cueIndexAt(this.scene, this.t);
  }

  get isOnLastCue() {
    return this.cueIndex === this.scene.cues.length - 1 && reachesEnd(this.scene, this.t);
  }

  get needsTime() {
    return this.isPlaying || this.pending !== null;
  }

  /** Play: from the end it starts again. On a cue not said yet it says it first. */
  play(): SceneEvent[] {
    const events: SceneEvent[] = [];
    this.pending = null;
    this.isPlaying = true;
    if (reachesEnd(this.scene, this.t)) {
      if (this.voiceCue !== null) events.push({ type: 'stopVoice' });
      this.voiceCue = null;
      this.t = this.scene.axis.min;
      this.announced = null;
      this.holdLeft = 0;
    }
    const shown = this.cueIndex;
    if (Math.abs(this.t - this.scene.cues[shown]!.t) <= CUE_TOLERANCE && this.announced !== shown) {
      events.push(...this.announce(shown));
    }
    return events;
  }

  /** The scene stops where it is; a voice playing goes on. */
  pause() {
    this.isPlaying = false;
    this.holdLeft = 0;
  }

  /** The slider: `t` follows the hand, the run stops. */
  scrub(value: number): SceneEvent[] {
    const events: SceneEvent[] = [];
    this.isPlaying = false;
    this.holdLeft = 0;
    const before = this.cueIndex;
    this.t = clampT(this.scene, value);
    this.noteEnd();
    const now = this.cueIndex;
    if (now !== before) {
      this.announced = null;
      if (this.voiceCue !== null && this.voiceCue !== now) {
        events.push({ type: 'stopVoice' });
        this.voiceCue = null;
      }
    }
    this.pending = { cue: now, wait: SETTLE_DELAY };
    return events;
  }

  /** `t` jumps to cue `index`, which is said. */
  jump(index: number): SceneEvent[] {
    const cue = this.scene.cues[index];
    if (!cue) return [];
    this.isPlaying = false;
    this.holdLeft = 0;
    this.pending = null;
    this.t = cue.t;
    this.noteEnd();
    if (this.voiceCue === index) return [];
    const events: SceneEvent[] = [];
    if (this.voiceCue !== null) events.push({ type: 'stopVoice' });
    this.voiceCue = null;
    events.push(...this.announce(index));
    return events;
  }

  next(): SceneEvent[] {
    const index = nextCueIndex(this.scene, this.t);
    return index === null ? [] : this.jump(index);
  }

  previous(): SceneEvent[] {
    const index = previousCueIndex(this.scene, this.t);
    return index === null ? [] : this.jump(index);
  }

  /** "Next step" (Reduce Motion): the next cue; from the last, the first again. */
  stepForward(): SceneEvent[] {
    return this.jump(nextCueIndex(this.scene, this.t) ?? 0);
  }

  voiceEnded(cue: number) {
    if (this.voiceCue === cue) this.voiceCue = null;
  }

  /** Web: the child asked to hear cue `index` again; a run waits for it. */
  replay(index: number) {
    this.voiceCue = index;
    this.announced = index;
  }

  /**
   * Web: something outside silenced the scene (hidden tab). It stops, and a line cut short is
   * said again by the next Play, so that the run never goes past an unfinished line.
   */
  cut() {
    this.pause();
    this.pending = null;
    if (this.voiceCue !== null) this.announced = null;
    this.voiceCue = null;
  }

  /** `seconds` passed. */
  advance(seconds: number): SceneEvent[] {
    if (!(seconds > 0)) return [];
    const events: SceneEvent[] = [];
    if (this.pending) {
      const waiting = { cue: this.pending.cue, wait: this.pending.wait - seconds };
      if (waiting.wait <= 0) {
        this.pending = null;
        if (this.announced !== waiting.cue && this.voiceCue !== waiting.cue) events.push(...this.announce(waiting.cue));
      } else this.pending = waiting;
    }
    if (!this.isPlaying) return events;
    let left = seconds;
    while (left > 0 && this.isPlaying) {
      // On a cue: wait for its voice and the least hold.
      if (this.voiceCue !== null || this.holdLeft > 0) {
        const used = Math.min(left, Math.max(this.holdLeft, 0));
        this.holdLeft -= used;
        left -= used;
        if (this.voiceCue !== null || this.holdLeft > 0) return events;
        continue;
      }
      const target = nextCueIndex(this.scene, this.t);
      if (target === null) {
        this.isPlaying = false;
        break;
      }
      const speed = speedToCue(this.scene, target);
      const goal = this.scene.cues[target]!.t;
      if (!(speed > 0)) {
        this.t = goal;
        events.push(...this.arrive(target));
        continue;
      }
      const needed = (goal - this.t) / speed;
      // A step that would stop just short of the goal lands on it, or the cue is never said.
      if (needed > left && goal - (this.t + speed * left) > CUE_TOLERANCE) {
        this.t += speed * left;
        left = 0;
      } else {
        this.t = goal;
        left -= Math.min(needed, left);
        events.push(...this.arrive(target));
      }
    }
    return events;
  }

  private noteEnd() {
    if (reachesEnd(this.scene, this.t)) this.reachedEnd = true;
  }

  private arrive(index: number) {
    this.noteEnd();
    return this.announce(index);
  }

  private announce(index: number): SceneEvent[] {
    this.announced = index;
    this.voiceCue = index;
    this.holdLeft = MINIMUM_HOLD;
    this.noteEnd();
    return [{ type: 'speak', cue: index }];
  }
}
