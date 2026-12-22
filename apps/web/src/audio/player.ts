// The voice of the lesson, as `SpeechPlayer.swift`: one utterance at a time, its clips in order.
// A new request stops the one playing. Two limits: waiting for files takes at most
// `LOAD_TIMEOUT_MS` in all for one play, and a clip ready to sound has `START_TIMEOUT_MS` to do so.
// A clip past either, or one that cannot load, is skipped quietly (the text stays on screen) and
// the utterance still ends, so nothing waits for it for good. No DOM here: `web-backend.ts` sounds.
import { firstVoice, secondVoice, type LanguageMode } from '@science-kids/lesson-engine';
import type { ClipSource } from '../content/assets.ts';
import type { Clip, Speech, SpeechEnd, Utterance } from './types.ts';

export const START_TIMEOUT_MS = 750;
/** Unlike the app's files on a phone, the web's may still be on the way. */
export const LOAD_TIMEOUT_MS = 5000;
/** A started clip that never says it ended (audio interrupted by the system) is given this long over its length. */
const END_MARGIN_MS = 1500;
/** Read-ahead requests at once: below the browser's six per host, so the clip due is never queued. */
const PRELOAD_LANES = 4;

export interface LoadedClip {
  seconds: number;
}

export interface ClipBackend<T extends LoadedClip = LoadedClip> {
  /** Reads and decodes; needs no gesture. */
  load(source: ClipSource): Promise<T>;
  /** Inside a click or key handler. `false`: the browser gives no sound yet. */
  unlock(): boolean;
  /** Resolves once the clip sounds, to the function that silences it; `onEnded` when it is over. */
  start(clip: T, onEnded: () => void): Promise<() => void>;
}

/** What happened, for tests (`window.__skSpeech` in debug builds). */
export interface SpeechStats {
  sounded: string[];
  finished: string[];
  interrupted: string[];
  heard: string[];
  failed: string[];
  /** Clips sounding at this moment, and the most at any moment (never more than 1). */
  playing: number;
  maxPlaying: number;
  /** Start and end of each clip that sounded, in ms (`clock`). */
  times: { hash: string; id: string; start: number; end: number }[];
}

export interface Player extends Speech {
  readonly stats: SpeechStats;
}

export function createPlayer<T extends LoadedClip>(
  backend: ClipBackend<T>,
  {
    startTimeout = START_TIMEOUT_MS, loadTimeout = LOAD_TIMEOUT_MS, clock = () => performance.now(),
  }: { startTimeout?: number; loadTimeout?: number; clock?: () => number } = {},
): Player {
  const ends = new Set<(end: SpeechEnd) => void>();
  const changes = new Set<() => void>();
  const sources: Record<string, ClipSource> = {};
  const cache = new Map<string, Promise<T>>();
  /** Clips of `cache` that are decoded: no wait for them. */
  const ready = new Set<string>();
  const stats: SpeechStats = {
    sounded: [], finished: [], interrupted: [], heard: [], failed: [], playing: 0, maxPlaying: 0, times: [],
  };
  let wanted = new Set<string>();
  let queued: string[] = [];
  let lanes = 0;

  let unlocked = false;
  let autoRead = true;
  let language: LanguageMode = 'bilingual';
  let current: Utterance | null = null;
  let queue: Clip[] = [];
  /** Spent waiting for files in this play. */
  let waited = 0;
  /** Changes with every clip turn: whatever answers for an older one is silenced. */
  let turn = 0;
  let silence: (() => void) | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const changed = () => changes.forEach((l) => l());
  const end = (event: SpeechEnd) => ends.forEach((l) => l(event));

  const load = (hash: string): Promise<T> => {
    let clip = cache.get(hash);
    if (!clip) {
      const source = sources[hash];
      clip = source ? backend.load(source) : Promise.reject(new Error(`no source for clip ${hash}`));
      cache.set(hash, clip);
      // A failed read is tried again the next time.
      const read = clip;
      read.then(
        () => cache.get(hash) === read && ready.add(hash),
        () => cache.get(hash) === read && cache.delete(hash),
      );
    }
    return clip;
  };

  const fill = () => {
    while (lanes < PRELOAD_LANES && queued.length) {
      const hash = queued.shift()!;
      if (cache.has(hash)) continue;
      lanes++;
      load(hash).catch(() => {}).finally(() => {
        lanes--;
        fill();
      });
    }
  };

  const cut = () => {
    turn++;
    clearTimeout(timer);
    if (silence) {
      silence();
      silence = null;
      stats.playing--;
      const last = stats.times.at(-1);
      if (last && last.end === 0) last.end = clock();
    }
  };

  const next = () => {
    const utterance = current;
    if (!utterance) return;
    const mine = ++turn;
    const clip = queue.shift();
    if (!clip) {
      current = null;
      stats.finished.push(utterance.id);
      changed();
      end({ id: utterance.id, outcome: 'finished' });
      return;
    }
    const skip = () => {
      if (mine !== turn) return;
      clearTimeout(timer);
      stats.failed.push(clip.hash);
      next();
    };
    const loading = !ready.has(clip.hash);
    const since = clock();
    const left = loadTimeout - waited;
    if (loading && left <= 0) {
      // Still read for the next time.
      load(clip.hash).catch(() => {});
      return skip();
    }
    const mustStart = () => {
      clearTimeout(timer);
      timer = setTimeout(skip, startTimeout);
    };
    if (loading) {
      timer = setTimeout(() => {
        waited = loadTimeout;
        skip();
      }, left);
    } else mustStart();
    const over = () => {
      if (mine !== turn) return;
      clearTimeout(timer);
      silence?.();
      silence = null;
      stats.playing--;
      const last = stats.times.at(-1);
      if (last) last.end = clock();
      next();
    };
    load(clip.hash)
      .then(async (loaded) => {
        if (mine !== turn) return;
        if (loading) {
          waited += clock() - since;
          mustStart();
        }
        const stop = await backend.start(loaded, over);
        // Given up on, replaced or stopped meanwhile: it must not sound.
        if (mine !== turn) return stop();
        clearTimeout(timer);
        silence = stop;
        stats.playing++;
        stats.maxPlaying = Math.max(stats.maxPlaying, stats.playing);
        if (!stats.sounded.includes(utterance.id)) stats.sounded.push(utterance.id);
        stats.heard.push(clip.hash);
        stats.times.push({ hash: clip.hash, id: utterance.id, start: clock(), end: 0 });
        timer = setTimeout(over, loaded.seconds * 1000 + END_MARGIN_MS);
      }, () => {
        // A read that fails late has used up its share of the wait too.
        if (mine === turn && loading) waited += clock() - since;
        skip();
      })
      .catch(skip);
  };

  const start = (utterance: Utterance | null) => {
    const stopped = current;
    const replacement = utterance && utterance.clips.length ? utterance : null;
    cut();
    current = replacement;
    queue = replacement ? [...replacement.clips] : [];
    waited = 0;
    if (stopped) {
      stats.interrupted.push(stopped.id);
      end({ id: stopped.id, outcome: 'interrupted', next: replacement?.id ?? null });
    }
    // A listener may have started something else meanwhile.
    if (current !== replacement) return;
    if (stopped?.id !== replacement?.id) changed();
    if (replacement) next();
  };

  const listen = <L>(set: Set<L>, listener: L) => {
    set.add(listener);
    return () => void set.delete(listener);
  };

  const unlock = () => {
    const was = unlocked;
    unlocked = backend.unlock() || unlocked;
    if (unlocked !== was) changed();
  };
  /** A listen button is a gesture: it may be the first one, or the system took the audio away. */
  const tap = (utterance: Utterance | null) => {
    if (!utterance) return;
    unlock();
    start(utterance);
  };

  return {
    stats,
    get unlocked() { return unlocked; },
    get autoRead() { return autoRead; },
    get speaking() { return current?.id ?? null; },
    unlock,
    configure: (settings) => { ({ autoRead, languageMode: language } = settings); },
    addSources: (more) => { Object.assign(sources, more); },
    play: (u) => tap(firstVoice(u, language)),
    playSecond: (u) => tap(secondVoice(u, language)),
    autoplay: (u) => start(u && unlocked && autoRead ? firstVoice(u, language) : null),
    stop: () => start(null),
    preload: (clips) => {
      wanted = new Set(clips.map((c) => c.hash));
      for (const hash of cache.keys()) {
        if (!wanted.has(hash) && !current?.clips.some((c) => c.hash === hash)) {
          cache.delete(hash);
          ready.delete(hash);
        }
      }
      queued = [...wanted].filter((hash) => sources[hash] && !cache.has(hash));
      fill();
    },
    onEnd: (listener) => listen(ends, listener),
    subscribe: (listener) => listen(changes, listener),
  };
}
