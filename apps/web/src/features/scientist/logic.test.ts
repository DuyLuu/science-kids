import assert from 'node:assert/strict';
import { test } from 'node:test';
import { line, otherLine, pieces } from './logic.ts';

const said = { en: 'oxygen', vi: 'ô-xi' };

test('English is read first, except in Tiếng Việt trước', () => {
  assert.equal(line(said, 'bilingual'), 'oxygen');
  assert.equal(line(said, 'en_first'), 'oxygen');
  assert.equal(line(said, 'vi_first'), 'ô‑xi');
  assert.deepEqual(otherLine(said, 'en_first'), { text: 'ô‑xi', lang: 'vi' });
  assert.deepEqual(otherLine(said, 'vi_first'), { text: 'oxygen', lang: 'en' });
});

test('bold words cut the paragraph; a bad range stays plain', () => {
  const text = 'A litter shows variation.';
  const cut = pieces(text, [
    { term_key: 'variation', start: 15, length: 9 },
    { term_key: 'litter', start: 2, length: 6 },
    { term_key: 'over', start: 4, length: 3 },
    { term_key: 'out', start: 20, length: 40 },
  ]);
  assert.deepEqual(cut.filter((p) => p.term).map((p) => [p.term, p.text]), [['litter', 'litter'], ['variation', 'variation']]);
  assert.equal(cut.map((p) => p.text).join(''), text);
  assert.deepEqual(pieces(text), [{ text }]);
});
