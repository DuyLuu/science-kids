import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSilentSpeech } from './silent.ts';
import type { SpeechEnd } from './types.ts';

const say = (id: string) => ({ id, clips: [{ hash: 'h', language: 'en' as const, text: 'x' }] });

test('speaking changes are told to subscribers; a new play interrupts', async () => {
  const speech = createSilentSpeech();
  const states: (string | null)[] = [];
  const ends: SpeechEnd[] = [];
  speech.subscribe(() => states.push(speech.speaking));
  speech.onEnd((end) => ends.push(end));
  speech.autoplay(say('locked'));
  assert.deepEqual(states, []);
  speech.unlock();
  speech.play(say('a'));
  speech.play(say('b'));
  await Promise.resolve();
  assert.deepEqual(states, [null, 'a', 'b', null]);
  assert.deepEqual(ends, [{ id: 'a', outcome: 'interrupted', next: 'b' }, { id: 'b', outcome: 'finished' }]);
});
