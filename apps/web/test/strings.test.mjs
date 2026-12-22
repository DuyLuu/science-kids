import assert from 'node:assert/strict';
import { test } from 'node:test';
import { convertCatalog, convertLocalization, webKey } from '../scripts/export-strings.mjs';

test('keys lose their format specifiers', () => {
  assert.equal(webKey('badges.badge.done %lld'), 'badges.badge.done');
  assert.equal(webKey('a.b %@ %lld'), 'a.b');
});

test('positional and plain specifiers become {n}; %% becomes %', () => {
  const unit = (value) => ({ stringUnit: { value } });
  assert.equal(convertLocalization('k %@ %lld', unit('%@ has %lld, 100%%'), 'k'), '{0} has {1}, 100%');
  assert.equal(convertLocalization('k %@ %lld', unit('%2$lld of %1$@'), 'k'), '{1} of {0}');
});

test('a plural keeps its forms and the argument it counts', () => {
  const value = convertLocalization('k %lld', {
    variations: { plural: { one: { stringUnit: { value: '%lld star' } }, other: { stringUnit: { value: '%lld stars' } } } },
  }, 'k');
  assert.deepEqual(value, { text: '{count}', plurals: { count: { arg: 0, one: '{0} star', other: '{0} stars' } } });
});

test('braces in a source string are refused', () => {
  assert.throws(() => convertLocalization('k', { stringUnit: { value: 'a {b}' } }, 'k'), /ngoặc nhọn/);
  assert.equal(typeof convertCatalog, 'function');
});
