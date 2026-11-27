// SK-069 mục 7: TypeScript copy of KeyPointPictures (LessonRecap.swift) against the shared vector
// packages/content-schema/test-vectors/key-point-pictures.json (expected taken from the Swift code).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { keyPointPictures, keyPointScores, keyPointStem, keyPointWarnings, keyPointWords } from "../src/validate/key-points.ts";
import { CLI_ROOT } from "./helpers.ts";

type Case = {
  id: string;
  input: { key_points: string[]; groups: { label: string; sentence: string }[] };
  expected: (number | null)[];
  derived?: { key_point_scores?: number[][]; key_point_warnings?: { no_shared_words: number[]; same_best_group: { group: number; key_points: number[] }[] } };
};
const VECTOR = path.join(CLI_ROOT, "..", "..", "packages", "content-schema", "test-vectors", "key-point-pictures.json");
const suite: { cases: Case[] } = JSON.parse(readFileSync(VECTOR, "utf8"));

describe("key-point-pictures.json (vector chung với Swift)", () => {
  test("có ít nhất 8 ca", () => assert.ok(suite.cases.length >= 8, String(suite.cases.length)));
  for (const c of suite.cases) {
    test(`${c.id}: kết quả ghép và ma trận điểm`, () => {
      assert.deepEqual(keyPointPictures(c.input.key_points, c.input.groups), c.expected);
      if (c.derived?.key_point_scores) assert.deepEqual(keyPointScores(c.input.key_points, c.input.groups), c.derived.key_point_scores);
      if (c.derived?.key_point_warnings) assert.deepEqual(keyPointWarnings(keyPointScores(c.input.key_points, c.input.groups), c.input.groups.length), c.derived.key_point_warnings);
    });
  }

  test("cảnh báo trên 14 ca đúng bảng PM (tiêu chí nghiệm thu mục 7, chỉ số từ 0)", () => {
    const fired = Object.fromEntries(
      suite.cases.map((c) => {
        const warnings = keyPointWarnings(keyPointScores(c.input.key_points, c.input.groups), c.input.groups.length);
        return [c.id.slice(-3), warnings];
      }),
    );
    const noShared = Object.entries(fired).filter(([, w]) => w.no_shared_words.length > 0).map(([id, w]) => [id, w.no_shared_words]);
    const same = Object.entries(fired).filter(([, w]) => w.same_best_group.length > 0).map(([id, w]) => [id, w.same_best_group]);
    assert.deepEqual(noShared, [["004", [0, 1, 2]], ["005", [0, 1, 2]], ["007", [0]], ["011", [0, 1]], ["013", [1]]]);
    assert.deepEqual(same, [["010", [{ group: 2, key_points: [0, 1] }]]]);
  });

  test("giữ nguyên cách tách từ của app: where -> wher (không phải từ dừng), flies -> fli (QĐ 6, 7)", () => {
    assert.deepEqual([...keyPointWords("Where rivers flow")], ["wher", "river", "flow"]);
    assert.equal(keyPointStem("flies"), "fli");
    assert.equal(keyPointStem("berries"), "berry");
    assert.deepEqual([...keyPointWords("air-sacs in the lungs")], ["air", "sac", "lung"]);
  });
});
