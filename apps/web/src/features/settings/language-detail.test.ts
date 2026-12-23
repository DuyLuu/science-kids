import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { matchingVoice } from '../onboarding/model.ts';
import { languageDetail } from './language-detail.ts';

const strings = JSON.parse(readFileSync(new URL('../../i18n/generated/strings.json', import.meta.url), 'utf8'));
const MODES = ['en_first', 'vi_first', 'bilingual'] as const;
const VOICES = ['en', 'vi', 'both'] as const;

test('nine pairs, nine lines, each of them written', () => {
  const keys = MODES.flatMap((mode) => VOICES.map((voice) => languageDetail(mode, true, voice)));
  assert.equal(new Set(keys).size, 9);
  for (const key of keys) assert.ok(JSON.stringify(strings).includes(`"${key}"`), key);
});

test('a row not in use says what it gives, whatever the profile hears', () => {
  for (const mode of MODES) for (const voice of VOICES) {
    assert.equal(languageDetail(mode, false, voice), languageDetail(mode, true, matchingVoice(mode)));
    assert.doesNotMatch(languageDetail(mode, false, voice), /voice_/);
  }
});
