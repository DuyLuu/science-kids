// SK-211: runs one scene page, as iOS `SceneDriver.swift`: `ScenePlayback` fed with frames, the
// child's hands and the ends of the voice; its events become the cues' voice. No React, no DOM:
// the page hands in the voice, the frame clock and what to remember.
import type { MotionScene } from '@science-kids/content-schema';
import { firstVoice, type LanguageMode, type SpeechEnd, type Utterance } from '@science-kids/lesson-engine';
import { ScenePlayback, type SceneEvent } from './playback.ts';

export const SECONDS_PER_WORD = 0.35;
/** Bounds of the reading time of a cue with nothing to hear. */
export const SILENT_RANGE = [1.5, 5] as const;

export function silentSeconds(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.min(Math.max(words * SECONDS_PER_WORD, SILENT_RANGE[0]), SILENT_RANGE[1]);
}

export interface SceneHost {
  speech: {
    readonly speaking: string | null;
    play(utterance: Utterance): void;
    playSecond(utterance: Utterance): void;
    stop(): void;
    onEnd(listener: (end: SpeechEnd) => void): () => void;
  };
  languageMode: LanguageMode;
  /** The cue's line, with the explanation on the last cue once guessed. */
  utterance(cue: number): Utterance;
  /** The words printed for the cue, for the reading time. */
  printed(cue: number): string;
  /** The last cue was reached; called until the lesson remembers it. */
  markFinished(): void;
  /** `requestAnimationFrame`, with its time in ms. */
  frame(callback: (ms: number) => void): number;
  cancelFrame(id: number): void;
}

/** A frame longer than this is a stall, not time the child watched. */
const MAX_STEP = 0.25;

export class SceneDriver {
  readonly playback: ScenePlayback;
  /** Changes with every change to draw. */
  version = 0;
  private readonly host: () => SceneHost;
  private readonly listeners = new Set<() => void>();
  private loop: number | null = null;
  private last: number | null = null;
  private silent: ReturnType<typeof setTimeout> | undefined;
  /** The cue whose voice plays now, and its utterance id (`null`: a silent reading time). */
  private cue: number | null = null;
  private voiceId: string | null = null;
  private unsubscribe: (() => void) | undefined;

  /** `finished`: the scene was watched to its end before; it opens on its last cue. */
  constructor(scene: MotionScene, finished: boolean, host: () => SceneHost) {
    this.host = host;
    this.playback = new ScenePlayback(scene, finished ? scene.cues.at(-1)!.t : undefined);
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  };

  attach() {
    this.unsubscribe?.();
    this.unsubscribe = this.host().speech.onEnd(this.voiceEnded);
  }

  /** The page goes away: no clock, no ends; the cue voice stops with the page. */
  detach() {
    this.stopClock();
    this.stopVoice();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.playback.pause();
    this.playback.pending = null;
  }

  play() { this.apply(this.playback.play()); }
  pause() { this.playback.pause(); this.apply([]); }
  scrub(t: number) { this.apply(this.playback.scrub(t)); }
  next() { this.apply(this.playback.next()); }
  previous() { this.apply(this.playback.previous()); }
  jump(index: number) { this.apply(this.playback.jump(index)); }
  stepForward() { this.apply(this.playback.stepForward()); }

  /** The listen button: the cue shown, again (`second`: its Vietnamese voice). */
  listen(second = false) {
    const index = this.playback.cueIndex;
    clearTimeout(this.silent);
    const utterance = this.host().utterance(index);
    this.cue = index;
    this.voiceId = utterance.id;
    this.playback.replay(index);
    if (second) this.host().speech.playSecond(utterance);
    else this.host().speech.play(utterance);
    this.apply([]);
  }

  /** The tab is hidden: everything stops until the child presses Play. */
  hide() {
    const voice = this.voiceId;
    const speaking = this.host().speech.speaking;
    this.forgetVoice();
    this.playback.cut();
    if (voice && (speaking === voice || speaking === `${voice}.second`)) this.host().speech.stop();
    this.stopClock();
    this.changed();
  }

  private changed() {
    this.version++;
    this.listeners.forEach((l) => l());
  }

  private apply(events: SceneEvent[]) {
    for (const event of events) {
      if (event.type === 'speak') this.speak(event.cue);
      else this.stopVoice();
    }
    if (this.playback.reachedEnd) this.host().markFinished();
    this.changed();
    this.startClock();
  }

  private speak(index: number) {
    clearTimeout(this.silent);
    const host = this.host();
    const utterance = host.utterance(index);
    this.cue = index;
    if (firstVoice(utterance, host.languageMode).clips.length === 0) {
      // Nothing to hear: the run waits a reading time, as if the line were read.
      this.voiceId = null;
      if (host.speech.speaking !== null) host.speech.stop();
      this.silent = setTimeout(() => this.finishVoice(index), silentSeconds(host.printed(index)) * 1000);
      return;
    }
    this.voiceId = utterance.id;
    host.speech.play(utterance);
  }

  private voiceEnded = (end: SpeechEnd) => {
    const { cue, voiceId: id } = this;
    if (cue === null || id === null || (end.id !== id && end.id !== `${id}.second`)) return;
    if (end.outcome === 'interrupted') {
      // Played again (the listen button): that play decides.
      if (end.next === id || end.next === `${id}.second`) return;
      // Silenced from outside, not replaced by another line: the run must not go past it.
      if (end.next === null) {
        this.forgetVoice();
        this.playback.cut();
        this.changed();
        return;
      }
    }
    this.finishVoice(cue);
  };

  private finishVoice(index: number) {
    if (this.cue !== index) return;
    this.forgetVoice();
    this.playback.voiceEnded(index);
    this.changed();
  }

  private forgetVoice() {
    clearTimeout(this.silent);
    this.cue = null;
    this.voiceId = null;
  }

  private stopVoice() {
    const { cue, voiceId: id } = this;
    // Forgotten first: the end of our own stop is not an outside one.
    this.forgetVoice();
    const speaking = this.host().speech.speaking;
    if (id && (speaking === id || speaking === `${id}.second`)) this.host().speech.stop();
    if (cue !== null) this.playback.voiceEnded(cue);
  }

  private startClock() {
    if (this.loop !== null || !this.playback.needsTime) return;
    this.last = null;
    const tick = (ms: number) => {
      this.loop = null;
      const seconds = this.last === null ? 0 : Math.min((ms - this.last) / 1000, MAX_STEP);
      this.last = ms;
      const { t, isPlaying, pending } = this.playback;
      const events = this.playback.advance(seconds);
      for (const event of events) {
        if (event.type === 'speak') this.speak(event.cue);
        else this.stopVoice();
      }
      if (this.playback.reachedEnd) this.host().markFinished();
      // A run waiting for its voice changes nothing on screen.
      if (events.length || t !== this.playback.t || isPlaying !== this.playback.isPlaying || (pending && !this.playback.pending)) {
        this.changed();
      }
      if (this.playback.needsTime) this.loop = this.host().frame(tick);
    };
    this.loop = this.host().frame(tick);
  }

  private stopClock() {
    if (this.loop !== null) this.host().cancelFrame(this.loop);
    this.loop = null;
  }
}
