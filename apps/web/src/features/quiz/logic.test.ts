import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { QuestionStatus } from '@science-kids/lesson-engine';
import {
  bankLook, cardLook, sameSet, draftSlots, explorerTap, firstWrongPlace, hintedCard, hintLevel, lockedPlaces, multiLook, placing,
  shownSlots, usesBlocks, wrongBankKeys, wrongPicked,
} from './logic.ts';

const open: QuestionStatus = { kind: 'open' };
const retry: QuestionStatus = { kind: 'retry', last: { selected: 'b' } };
const right: QuestionStatus = { kind: 'done', correct: true, firstTry: false, last: { selected: 'a' } };
const out: QuestionStatus = { kind: 'done', correct: false, firstTry: false, last: { selected: 'b' } };

test('thẻ: chưa hiện kết quả khi đang đọc tên; hết lượt thì đáp án đúng nâng lên', () => {
  assert.equal(cardLook('a', ['a'], true, right, 'a'), 'naming');
  assert.equal(cardLook('b', ['b', 'a'], false, right, 'a'), 'tried');
  assert.equal(cardLook('b', ['b'], false, retry, null), 'tried');
  assert.equal(cardLook('a', ['b', 'a'], true, right, null), 'right');
  assert.equal(cardLook('a', ['b', 'c'], true, out, null), 'answer');
  assert.equal(cardLook('d', ['b'], false, out, null), 'idle');
});

test('gợi ý Explorer: nhún nhẹ sau câu nói, nâng lên khi hết lượt', () => {
  assert.equal(hintLevel(open, 0, false, null), 'off');
  assert.equal(hintLevel(retry, 1, false, null), 'off');
  assert.equal(hintLevel(retry, 1, false, 1), 'soft');
  assert.equal(hintLevel(out, 2, false, 1), 'strong');
  assert.equal(hintLevel(out, 2, true, 1), 'off');
  assert.equal(hintLevel(right, 2, false, 1), 'off');
});

test('chạm thẻ Explorer', () => {
  assert.equal(explorerTap(false, false, open), 'answer');
  assert.equal(explorerTap(false, true, retry), 'none');
  assert.equal(explorerTap(true, false, out), 'goOn');
  assert.equal(explorerTap(false, true, out), 'nameOnly');
  assert.equal(explorerTap(true, true, right), 'none');
});

test('chọn nhiều: chỉ thẻ sai bị lõm, thẻ đúng giữ chọn', () => {
  const wrong = wrongPicked([{ selected: ['a', 'b'] }], new Set(['a', 'c']));
  assert.deepEqual([...wrong], ['b']);
  assert.equal(multiLook('b', false, ['a'], wrong, retry), 'tried');
  assert.equal(multiLook('a', true, ['a'], wrong, retry), 'naming');
  assert.equal(multiLook('c', true, ['a'], wrong, retry), 'idle');
  assert.equal(multiLook('c', true, [], wrong, out), 'answer');
});

test('điền từ', () => {
  const wrong = wrongBankKeys([{ filled: ['x', 'b'] }], ['a', 'b']);
  assert.deepEqual([...wrong], ['x']);
  assert.equal(bankLook('x', [], ['x', 'b'], wrong, ['a', 'b'], retry, false), 'tried');
  assert.equal(bankLook('a', [], [], wrong, ['a', 'b'], out, false), 'answer');
});

test('thứ tự: ô đúng bị khoá, hết lượt hiện đáp án', () => {
  const answer = ['a', 'b', 'c'];
  const after: QuestionStatus = { kind: 'retry', last: { order: ['a', 'c', 'b'] } };
  const locked = lockedPlaces(answer, after);
  assert.deepEqual([...locked], [0]);
  const draft = draftSlots(answer, locked);
  assert.deepEqual(draft, ['a', null, null]);
  assert.equal(placing('c', 0, draft, locked), null);
  assert.equal(placing('a', 1, draft, locked), null);
  assert.deepEqual(placing('c', 1, draft, locked), ['a', 'c', null]);
  assert.equal(hintedCard(answer, draft), 'b');
  assert.equal(firstWrongPlace(answer, after), 1);
  const done: QuestionStatus = { kind: 'done', correct: false, firstTry: false, last: { order: ['a', 'c', 'b'] } };
  assert.deepEqual(shownSlots(draft, answer, done, false), answer);
  assert.deepEqual(shownSlots(draft, answer, done, true), ['a', 'c', 'b']);
});

test('biểu đồ: khối đếm được khi số nguyên đến 10', () => {
  assert.equal(usesBlocks([3, 1, 0]), true);
  assert.equal(usesBlocks([3.5, 1]), false);
  assert.equal(usesBlocks([11]), false);
});

test('nộp lại đúng tập ô vừa sai: so tập, không theo thứ tự chọn', () => {
  assert.equal(sameSet(['b', 'a'], ['a', 'b']), true);
  assert.equal(sameSet(['a'], ['a', 'b']), false);
});
