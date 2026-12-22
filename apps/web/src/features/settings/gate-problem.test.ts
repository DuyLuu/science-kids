import assert from 'node:assert/strict';
import { test } from 'node:test';
import { digitsOnly, newProblem, solves } from './gate-problem.ts';

test('the parent gate', () => {
  for (const r of [0, 0.5, 0.999999]) {
    const p = newProblem(undefined, () => r);
    assert.ok(p.left >= 11 && p.left <= 19 && p.right >= 3 && p.right <= 9);
    assert.notDeepEqual(newProblem(p, () => r), p);
  }
  assert.equal(solves({ left: 13, right: 7 }, '91'), true);
  assert.equal(solves({ left: 13, right: 7 }, '90'), false);
  assert.equal(digitsOnly(' 9a1 '), '91');
});
