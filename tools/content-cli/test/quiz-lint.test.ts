// SK-191: quiz lint warnings (src/validate/quiz-lint.ts), with the thresholds of the real content/rules.json.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { authoringOf, loadRules } from "../src/build/rules.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { checkAgeRules, ISSUE_LEVELS, sameWord, type AgeDoc } from "../src/validate/age-rules.ts";
import { lintLesson, lintTopic, QUIZ_LINT_CODES, type LintDoc, type QuizLintRules } from "../src/validate/quiz-lint.ts";
import { LESSON_FILE, TOPIC_FILE } from "./helpers.ts";

const { rules } = loadRules(DEFAULT_RULES_FILE);
const lintOf = (group: string) => authoringOf(rules!, group)!.quiz_lint as QuizLintRules;
const pair = (en: string, vi = en) => ({ en, vi });

const lesson = (data: Record<string, unknown>, file = "01-bai.md"): LintDoc => ({ display: `content/x/${file}`, data: { id: file, ...data } });
const codes = (doc: LintDoc, group: string, code: string) =>
  lintLesson(doc, lintOf(group), sameWord, group).filter((finding) => finding.code === code).map((finding) => finding.pointer);

const tf = (key: string, answer = false) => ({ key, format: "true_false", answer });
const na = (key: string, en: string, answer: boolean, vi = en) => ({ key, format: "true_false", speaker: "na", answer, statement: pair(en, vi) });
const choice = (key: string, prompt: string, right: string, ...wrong: string[]) => ({
  key,
  format: "single_choice",
  prompt: pair(prompt),
  options: [{ key: "a", correct: true, label: pair(right) }, ...wrong.map((label, i) => ({ key: `w${i}`, correct: false, label: pair(label) }))],
});

describe("SK-191 quiz lint", () => {
  test("năm mã đều là cảnh báo; rules.json bật đúng luật theo nhóm tuổi", () => {
    for (const code of QUIZ_LINT_CODES) assert.equal(ISSUE_LEVELS[code], "warning", code);
    assert.equal(lintOf("explorer").na_true_share, undefined);
    assert.equal(lintOf("explorer").longest_answer, undefined);
    assert.equal(lintOf("discoverer").longest_answer, undefined);
  });

  test("quiz_true_false_count: 3 câu đúng/sai trong Quiz bị bắt; 2 câu, hay câu thứ ba ở Khởi động, thì không", () => {
    const run = (quiz: unknown[], warmup: unknown[] = []) => codes(lesson({ quiz, warmup }), "explorer", "quiz_true_false_count");
    assert.deepEqual(run([tf("q1"), tf("q2"), na("q3", "x", false)]), ["/quiz"]);
    assert.deepEqual(run([tf("q1"), tf("q2"), choice("q3", "?", "a", "b")], [tf("w1")]), []);
  });

  test("topic_na_balance: số Đúng ngoài floor(n/3)…ceil(n/2) bị bắt, kèm các câu phía thừa", () => {
    const topic = lesson({}, "_topic.md");
    const run = (answers: boolean[], group = "discoverer") => {
      const lessons = answers.map((answer, i) => lesson({ quiz: [na(`q${i}`, "x", answer)] }, `0${i}.md`));
      return lintTopic(topic, lessons, lintOf(group), group).filter((finding) => finding.code === "topic_na_balance");
    };
    // n = 7: 2…4.
    assert.equal(run([true, true, false, false, false, false, false]).length, 0);
    assert.equal(run([true, true, true, true, false, false, false]).length, 0);
    const few = run([true, false, false, false, false, false, false]);
    assert.equal(few.length, 1);
    assert.equal(few[0]!.related!.length, 6);
    const many = run([true, true, true, true, true, false, false]);
    assert.equal(many[0]!.related!.length, 5);
    assert.match(many[0]!.message, /5\/7 đáp án Đúng.*cần 2–4/);
    assert.equal(run([false, false, false], "scientist").length, 1);
  });

  test("quiz_na_absolute: lời Na sai có chữ tuyệt đối (nguyên từ, VI giữ dấu); lời đúng, chữ nằm trong từ khác, câu không phải Na thì không", () => {
    const run = (item: unknown) => codes(lesson({ quiz: [item] }), "scientist", "quiz_na_absolute");
    assert.deepEqual(run(na("q1", "Seeds never travel.", false, "Hạt đứng yên.")), ["/quiz/0/statement"]);
    assert.deepEqual(run(na("q1", "Rocks sink.", false, "Hòn đá không  bao giờ nổi.")), ["/quiz/0/statement"]);
    assert.deepEqual(run(na("q1", "Seeds never travel.", true)), []);
    // "nevertheless", "chỉnh", "chi" are other words.
    assert.deepEqual(run(na("q1", "Nevertheless a ball falls.", false, "Em chỉnh lại cành chi.")), []);
    assert.deepEqual(run({ key: "q1", format: "true_false", answer: false, statement: pair("It never rains.") }), []);
  });

  test("topic_longest_answer: đáp án đúng là lựa chọn dài nhất duy nhất quá 40% câu; bằng 40%, dài bằng nhau, hay dưới 5 câu thì không", () => {
    const long = (i: number) => choice(`q${i}`, "?", "the much longer answer", "short", "tiny");
    const short = (i: number) => choice(`q${i}`, "?", "tiny", "the much longer answer");
    const tie = (i: number) => choice(`q${i}`, "?", "abcd", "efgh");
    const run = (quiz: unknown[]) => lintTopic(lesson({}, "_topic.md"), [lesson({ quiz })], lintOf("scientist"), "scientist").filter((finding) => finding.code === "topic_longest_answer");
    const found = run([long(1), long(2), long(3), short(4), short(5)]);
    assert.equal(found.length, 1);
    assert.equal(found[0]!.related!.length, 3);
    assert.equal(run([long(1), long(2), tie(3), short(4), short(5)]).length, 0);
    assert.equal(run([long(1), long(2), long(3), long(4)]).length, 0);
  });

  test("quiz_prompt_says_answer: ca hẻm núi, số ít / số nhiều, câu điền chỗ trống", () => {
    const run = (item: unknown) => codes(lesson({ quiz: [item] }), "discoverer", "quiz_prompt_says_answer");
    assert.deepEqual(run(choice("q1", "Which picture shows a deep canyon?", "a deep canyon", "a wide, flat field")), ["/quiz/0/prompt"]);
    assert.deepEqual(run(choice("q1", "Where do seeds come from?", "a seed pod", "a root")), ["/quiz/0/prompt"]);
    const blank = { key: "q2", format: "fill_blank_bank", prompt: pair("Pick the missing word"), sentence: pair("Snow melts, and the melted water is {1}."), answers: ["a"], bank: [{ key: "a", label: pair("melt") }, { key: "b", label: pair("freeze") }] };
    assert.deepEqual(run(blank), ["/quiz/0/prompt"]);
  });

  test("quiz_prompt_says_answer không bắt: chữ cũng ở lựa chọn sai, chữ chức năng, câu hỏi nêu sẵn các lựa chọn, multi_choice", () => {
    const run = (item: unknown) => codes(lesson({ quiz: [item] }), "discoverer", "quiz_prompt_says_answer");
    assert.deepEqual(run(choice("q1", "Which canyon is it?", "a deep canyon", "a wide canyon")), []);
    assert.deepEqual(run(choice("q1", "Which one shows the thing?", "the first one", "a root")), []);
    assert.deepEqual(run(choice("q1", "Does Earth have more land or more water?", "More water", "More land")), []);
    assert.deepEqual(run({ ...choice("q1", "Which canyon?", "a canyon", "a field"), format: "multi_choice" }), []);
  });

  test("validate: mã ra qua checkAgeRules với rules.json thật, bài lưu kho không bị nói", () => {
    const docs = (archived: boolean): AgeDoc[] => {
      const topic = JSON.parse(readFileSync(TOPIC_FILE, "utf8"));
      const data = JSON.parse(readFileSync(LESSON_FILE, "utf8"));
      data.archived = archived;
      data.quiz = [0, 1, 2].map((i) => ({ ...data.quiz[4], key: `t${i}`, format: "true_false", answer: true }));
      return [
        { display: "topic.json", data: topic },
        { display: "lesson.json", data },
      ];
    };
    const run = (archived: boolean) =>
      checkAgeRules(docs(archived), rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).filter((issue) => issue.code === "quiz_true_false_count");
    assert.deepEqual(run(false).map((issue) => [issue.pointer, issue.severity]), [["/quiz", "warning"]]);
    assert.deepEqual(run(true), []);
  });
});
