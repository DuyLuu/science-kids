// Clips through Web Audio: decoded ahead, started without a gap, and one tap unlocks them all on
// iPhone Safari. `.ogg` where `canPlayType` takes Ogg Opus, else the same Opus in `.caf`.
import type { ClipSource } from '../content/assets.ts';
import type { ClipBackend, LoadedClip } from './player.ts';

export interface WebClip extends LoadedClip {
  buffer: AudioBuffer;
}

/** The clips are speech from a 24 kHz voice. */
const DECODE_RATE = 24000;

export function clipUrls(source: ClipSource, takesOgg: boolean): string[] {
  const lesson = takesOgg ? [source.ogg, source.caf] : [source.caf];
  return [source.m4a, ...lesson].filter((url): url is string => !!url);
}

export function createWebBackend({ muted = () => false }: { muted?: () => boolean } = {}): ClipBackend<WebClip> {
  let context: AudioContext | undefined;
  let output: GainNode | undefined;
  let decoder: OfflineAudioContext | undefined;
  let ogg: boolean | undefined;

  const takesOgg = () => (ogg ??= new Audio().canPlayType('audio/ogg; codecs=opus') !== '');
  const resume = () => context!.resume().catch(() => {});

  return {
    async load(source) {
      // Decoding needs no gesture here, so the first clip is ready before the child taps.
      decoder ??= new OfflineAudioContext(1, 1, DECODE_RATE);
      let failure: unknown = new Error('clip without a file');
      for (const url of clipUrls(source, takesOgg())) {
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
          const buffer = await decoder.decodeAudioData(await response.arrayBuffer());
          return { buffer, seconds: buffer.duration };
        } catch (error) {
          failure = error;
        }
      }
      console.warn('audio: clip skipped', failure);
      throw failure;
    },

    unlock() {
      // Only inside a gesture: an AudioContext made outside one stays shut and warns.
      if (navigator.userActivation && !navigator.userActivation.isActive) return false;
      if (!context) {
        context = new AudioContext();
        output = context.createGain();
        output.connect(context.destination);
        // iPhone Safari opens the output when something is started inside the tap.
        const nothing = context.createBufferSource();
        nothing.buffer = context.createBuffer(1, 1, DECODE_RATE);
        nothing.connect(output);
        nothing.start();
      }
      if (context.state !== 'running') void resume();
      return true;
    },

    async start(clip, onEnded) {
      if (!context || !output) throw new Error('audio is locked');
      if (context.state !== 'running') await resume();
      // Still shut: never answer "started"; the player's timeout skips the clip.
      if (context.state !== 'running') return new Promise<never>(() => {});
      output.gain.value = muted() ? 0 : 1;
      const node = context.createBufferSource();
      node.buffer = clip.buffer;
      node.connect(output);
      node.onended = () => onEnded();
      node.start();
      return () => {
        node.onended = null;
        node.stop();
        node.disconnect();
      };
    },
  };
}
