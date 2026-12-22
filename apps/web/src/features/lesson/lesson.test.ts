import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseStep, speechContext, stepName, uuid } from './context.ts';

test('&step=', () => {
  assert.deepEqual(parseStep('learn'), { name: 'learn' });
  assert.deepEqual(parseStep('quiz'), { name: 'quiz', index: 0 });
  assert.deepEqual(parseStep('quiz:2'), { name: 'quiz', index: 2 });
  assert.equal(parseStep('nothing'), undefined);
  assert.equal(parseStep(null), undefined);
  assert.equal(stepName(parseStep('warmup:1')!), 'warmup:1');
});

test('an app line gets a clip only when the clip says the printed words', () => {
  const key = 'lesson.play.sort.pick_first';
  const silent = speechContext('both', {}).line!(key);
  assert.equal(silent, null);
  const line = speechContext('both', { [key]: { en: { path: 'x', ms: 1, text: 'khác', sha: 'e' } } }).line!(key);
  assert.deepEqual(line!.audio, {});
  const said = speechContext('both', { [key]: { en: { path: 'x', ms: 1, text: line!.en, sha: 'e' } } }).line!(key);
  assert.deepEqual(said!.audio, { en: 'e' });
});

test('uuid() is a UUID even without crypto.randomUUID', () => {
  assert.match(uuid(), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
