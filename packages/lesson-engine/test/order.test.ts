// The golden permutations of `QuizWaveOneTests.goldenPermutations` (iOS).
import assert from "node:assert/strict";
import { test } from "node:test";
import { fnv1a64, permutation, seedOf, shuffledAvoiding, splitMix64 } from "../src/index.ts";

const a = "00000000-0000-4000-8000-000000000001";
const b = "9f2c4e1a-6b3d-4c5e-8f7a-0b1c2d3e4f50";

test("FNV-1a and SplitMix64", () => {
  assert.equal(fnv1a64(""), 0xcbf29ce484222325n);
  assert.equal(fnv1a64("q1"), 0x08d21307b572d497n);
  const next = splitMix64(seedOf(a, "q1"));
  assert.deepEqual([next(), next(), next()], [0x80f94d0d8e443a9bn, 0x22eaf3ac2ca461a6n, 0xc4a4fbbe8e00eb7fn]);
});

test("goldenPermutations", () => {
  const cases: [string, string, number, number[]][] = [
    [a, "q1", 3, [1, 0, 2]], [a, "q2", 3, [1, 2, 0]], [a, "q2", 4, [2, 1, 0, 3]],
    [a, "q4", 4, [3, 1, 2, 0]], [a, "w1", 4, [1, 0, 3, 2]], [a, "play", 4, [3, 1, 2, 0]],
    [b, "q1", 3, [2, 1, 0]], [b, "q1", 4, [2, 0, 3, 1]], [b, "q2", 4, [2, 1, 3, 0]],
    [b, "w1", 3, [0, 2, 1]], [b, "play", 4, [0, 1, 2, 3]],
    [a, "q1", 1, [0]], [a, "q1", 0, []],
  ];
  for (const [attempt, key, count, expected] of cases) assert.deepEqual(permutation(count, attempt, key), expected, `${attempt} ${key} ${count}`);
});

test("order cards never come out in answer order", () => {
  // Attempt b, key "play", 4 items: the permutation is the identity.
  const items = ["a", "b", "c", "d"].map((key) => ({ key }));
  assert.deepEqual(shuffledAvoiding(items, ["a", "b", "c", "d"], b, "play").map((i) => i.key), ["b", "c", "d", "a"]);
});
