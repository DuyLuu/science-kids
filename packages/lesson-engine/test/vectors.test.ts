// Every case of the shared vectors, read straight from content-schema.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { after, test } from "node:test";
import * as engine from "../src/index.ts";

const directory = new URL("../../content-schema/test-vectors/", import.meta.url);
type Run = (input: any, rules: any) => unknown;

/** Suite → function, and the number of cases it must at least have (README of the vectors). */
const SUITES: Record<string, [number, Run]> = {
  "item-scoring": [33, (i, r) => engine.scoreItem(i.item, i.tries, r)],
  "lesson-score": [12, (i) => engine.scoreLesson(i.quiz_results, i.warmup_results)],
  stars: [27, (i, r) => engine.computeStars(i.attempts, r)],
  streak: [18, (i, r) => engine.computeStreak(i.studied_dates, i.today, r)],
  "local-date": [13, (i) => engine.localDate(i.completed_at, i.timezone)],
  "warmup-selection": [27, (i, r) => engine.selectWarmup(i.history, i.current_lesson, i.today, r)],
  "sort-into-groups": [34, (i, r) => engine.sortIntoGroups(i.block, i.placed, i.held, i.actions, r)],
  "arrange-board": [37, (i, r) => engine.arrangeBoard(i.block, i.placed, i.actions, r)],
  "arrange-board-scoring": [7, (i, r) => engine.scoreArrangeItem(i.block, i.actions, r)],
  "key-point-pictures": [14, (i) => engine.matchKeyPointPictures(i.key_points, i.groups)],
  "lesson-xp": [14, (i, r) => engine.computeLessonXP(i.score, i.game_completed, i.open_response, i.experiment_done, r)],
};

const ran: Record<string, number> = {};

test("the vector folder holds exactly the known suites", () => {
  const files = readdirSync(directory).filter((f) => f.endsWith(".json") && f !== "vector.schema.json");
  assert.deepEqual(files.sort(), Object.keys(SUITES).map((s) => `${s}.json`).sort());
});

for (const [suite, [minimum, run]] of Object.entries(SUITES)) {
  test(suite, async (t) => {
    const file = JSON.parse(readFileSync(new URL(`${suite}.json`, directory), "utf8"));
    assert.ok(file.cases.length >= minimum, `${suite}: ${file.cases.length} cases, expected at least ${minimum}`);
    ran[suite] = 0;
    for (const c of file.cases) {
      await t.test(c.id, () => {
        ran[suite]! += 1;
        assert.deepStrictEqual(run(c.input, { ...file.default_rules, ...c.rules }), c.expected, c.description);
      });
    }
    assert.equal(ran[suite], file.cases.length, `${suite}: a case was not run`);
  });
}

after(() => {
  let total = 0;
  for (const [suite, count] of Object.entries(ran)) {
    console.log(`vectors ${suite.padEnd(22)} ${count}`);
    total += count;
  }
  console.log(`vectors ${"total".padEnd(22)} ${total}`);
});
