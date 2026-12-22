import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ageGroupOf, EMPTY_DRAFT, limitName, profileOf, suggestedVoice } from './model.ts';

test('grade to age group', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(ageGroupOf), ['explorer', 'discoverer', 'discoverer', 'scientist', 'scientist']);
});

test('the suggested voice follows the rules of the content, else the language', () => {
  assert.equal(suggestedVoice('en_first', null, {}), 'en');
  assert.equal(suggestedVoice('en_first', 1, {}), 'both');
  assert.equal(suggestedVoice('vi_first', 4, {}), 'both');
  assert.equal(suggestedVoice('vi_first', 4, { scientist: { vi_first: 'vi' } }), 'vi');
});

test('a profile needs a name, a picture and a grade', () => {
  const full = { ...EMPTY_DRAFT, name: '  Minh  ', avatar: 'ca', grade: 5 };
  assert.equal(profileOf({ ...full, name: '   ' }, {}, 'x', 't'), null);
  assert.equal(profileOf({ ...full, avatar: null }, {}, 'x', 't'), null);
  assert.equal(profileOf({ ...full, grade: null }, {}, 'x', 't'), null);
  const profile = profileOf(full, {}, 'x', 't')!;
  assert.deepEqual([profile.name, profile.age_group, profile.voice_mode, profile.language_mode], ['Minh', 'scientist', 'both', 'bilingual']);
  assert.equal(profileOf({ ...full, voice: 'vi' }, {}, 'x', 't')!.voice_mode, 'vi');
});

test('a name is cut at 20 letters', () => {
  assert.equal([...limitName('ế'.normalize('NFD').repeat(25)).normalize('NFC')].length, 20);
  assert.equal(limitName('Minh'), 'Minh');
});
