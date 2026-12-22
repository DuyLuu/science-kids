import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalog, format, mergeCatalogs, translate } from './index.ts';
import { spoken } from './spoken.ts';

test('the iOS catalogue and the feature files are merged', () => {
  assert.ok(Object.keys(catalog).length >= 889);
  assert.equal(translate('lesson.back', 'vi'), 'Về hành trình');
  assert.equal(translate('web.loading.page', 'en'), 'Loading…');
  assert.throws(() => mergeCatalogs({ a: { k: { en: '', vi: '' } }, b: { k: { en: '', vi: '' } } }), /"k"/);
});

test('parameters and plurals', () => {
  assert.equal(format('{1} of {0}', 'en', [3, 'x']), 'x of 3');
  const stars = { text: '{count}', plurals: { count: { arg: 0, one: '{0} star', other: '{0} stars' } } };
  assert.equal(format(stars, 'en', [1]), '1 star');
  assert.equal(format(stars, 'en', [2]), '2 stars');
});

test('which language shows, as Language.swift', () => {
  const value = { en: 'Oxygen', vi: 'Khí ô-xi' };
  assert.deepEqual(spoken(value, 'bilingual'), { text: 'Oxygen', lang: 'en', second: { text: 'Khí ô‑xi', lang: 'vi' } });
  assert.equal(spoken(value, 'vi_first').text, 'Khí ô‑xi');
  assert.equal(spoken(value, 'vi_first').second, null);
  assert.equal(spoken(value, 'bilingual', 'name').lang, 'vi');
  assert.equal(spoken(value, 'en_first', 'name').text, 'Oxygen');
});
