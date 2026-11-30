// SK-084: hint_missing, hint_reveals_answer, hint_too_long, hint_names_position (src/validate/age-rules.ts),
// on lesson 1 of content-schema (Discoverer, max_words_en 10) with the real content/rules.json.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { loadRules } from "../src/build/rules.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { checkAgeRules, foldText, hintPlaces, hintSays, type AgeDoc } from "../src/validate/age-rules.ts";
import { LESSON_FILE, TOPIC_FILE } from "./helpers.ts";

const { rules } = loadRules(DEFAULT_RULES_FILE);
/**
 * Lesson 1 with neutral hints everywhere: its q5 hint names fish and eggs (two right answers), its q3
 * hint is two sentences of 11 words (both stay in the content-schema fixture, outside this ticket).
 */
const lesson1 = (edit: (lesson: any, topic: any) => void = () => {}): AgeDoc[] => {
  const topic = JSON.parse(readFileSync(TOPIC_FILE, "utf8"));
  const lesson = JSON.parse(readFileSync(LESSON_FILE, "utf8"));
  lesson.quiz[2].hint = { en: "These noodles are made from rice.", vi: "Bún làm từ gạo." };
  lesson.quiz[4].hint = { en: "Think of what helps muscles grow.", vi: "Em nghĩ xem món nào giúp cơ bắp lớn." };
  edit(lesson, topic);
  return [
    { display: "topic.json", data: topic },
    { display: "lesson.json", data: lesson },
  ];
};
const hintIssues = (docs: AgeDoc[], withRules = rules!) =>
  checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" })
    .filter((issue) => issue.code.startsWith("hint_") || (issue.code === "age_words_en" && issue.pointer.includes("/hint")))
    .map(({ pointer, code, severity }) => ({ pointer, code, severity }));
const messages = (docs: AgeDoc[]) =>
  checkAgeRules(docs, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).filter((issue) => issue.code.startsWith("hint_")).map((issue) => issue.message);
const warn = (pointer: string, code: string) => ({ pointer, code, severity: "warning" });

describe("SK-084 hint_*", () => {
  test("bài 1 với gợi ý trung tính: không dòng hint nào; q5 gốc (liệt kê cá, trứng; hai câu 11 từ) báo hint_reveals_answer cả EN và VI và hint_too_long; q3 gốc (hai câu, 11 từ) báo hint_too_long", () => {
    assert.deepEqual(hintIssues(lesson1()), []);
    const q3 = lesson1((lesson) => (lesson.quiz[2].hint = JSON.parse(readFileSync(LESSON_FILE, "utf8")).quiz[2].hint));
    assert.deepEqual(hintIssues(q3), [warn("/quiz/2/hint/en", "hint_too_long")]);
    const original = lesson1((lesson) => (lesson.quiz[4].hint = JSON.parse(readFileSync(LESSON_FILE, "utf8")).quiz[4].hint));
    // Two sentences, 11 words: also hint_too_long.
    assert.deepEqual(hintIssues(original), [warn("/quiz/4/hint/en", "hint_reveals_answer"), warn("/quiz/4/hint/vi", "hint_reveals_answer"), warn("/quiz/4/hint/en", "hint_too_long")]);
    assert.match(messages(original)[0]!, /\("fish", "egg"\)/);
    assert.match(messages(original)[1]!, /\("cá", "trứng"\)/);
  });

  test("hint_missing: chỗ giữ chỗ (TODO, …), một phía không có chữ, không có hint: một dòng ở /hint", () => {
    const docs = lesson1((lesson) => {
      lesson.quiz[0].hint.en = "TODO";
      lesson.quiz[2].hint.vi = "…";
      delete lesson.warmup[0].hint;
    });
    assert.deepEqual(hintIssues(docs), [warn("/warmup/0/hint", "hint_missing"), warn("/quiz/0/hint", "hint_missing"), warn("/quiz/2/hint", "hint_missing")]);
    const text = messages(docs);
    assert.match(text[0]!, /câu w1 \(Khởi động\): không có hint/);
    assert.match(text[1]!, /hint\.en là "TODO"/);
  });

  test("hint_reveals_answer: single_choice (số nhiều EN, VI không dấu), fill_blank_bank (từ trong answers), multi_choice; true_false không xét", () => {
    const docs = lesson1((lesson) => {
      lesson.quiz[0].hint = { en: "Oranges are juicy and sweet.", vi: "Em nghĩ tới quả cam nhé." };
      lesson.quiz[1].hint = { en: "Nutrients help your body.", vi: "Em nghĩ về cơ thể nhé." };
      lesson.quiz[3].hint.vi = "Em nhớ ô chất đạm nhé.";
      lesson.quiz[4].hint = { en: "Think of tofu.", vi: "Em nghĩ tới bữa sáng nhé." };
      lesson.quiz[5].hint = { en: "Fat is true.", vi: "Đúng hay sai?" };
    });
    assert.deepEqual(hintIssues(docs), [
      warn("/quiz/0/hint/en", "hint_reveals_answer"),
      warn("/quiz/0/hint/vi", "hint_reveals_answer"),
      warn("/quiz/1/hint/en", "hint_reveals_answer"),
      warn("/quiz/3/hint/vi", "hint_reveals_answer"),
      warn("/quiz/4/hint/en", "hint_reveals_answer"),
    ]);
  });

  test("hintSays: cả từ, bỏ dấu, bỏ mạo từ EN, -s/-es; nhãn ≤ 3 chữ cái phải trùng cả dấu", () => {
    assert.equal(foldText("Chim cánh cụt!"), "chim canh cut");
    assert.equal(foldText("Đậu phụ"), "dau phu");
    assert.equal(hintSays("Em tìm con chim canh cut nhé.", "Chim cánh cụt", "vi"), true);
    assert.equal(hintSays("Look for the boxes.", "A box", "en"), true);
    assert.equal(hintSays("What kind of category is it?", "cat", "en"), false);
    assert.equal(hintSays("Em nghĩ cả hai nhé.", "cá", "vi"), false);
    assert.equal(hintSays("Em nghĩ tới con cá nhé.", "cá", "vi"), true);
    assert.equal(hintSays("Look closely.", "a", "en"), false);
  });

  test("hint_too_long: cả hint EN quá max_words_en (Discoverer 10): 10 từ không báo, 11 báo, hai câu cộng lại; age_words_en không báo ở hint", () => {
    const ten = "Look at the food that helps your body grow big.";
    const eleven = "Look at the food that helps your body grow very big.";
    const two = "Think of your breakfast this morning. Which food helps you grow?";
    const docs = lesson1((lesson) => {
      lesson.quiz[0].hint.en = ten;
      lesson.quiz[2].hint.en = eleven;
      lesson.quiz[3].hint.en = two;
    });
    assert.deepEqual(hintIssues(docs), [warn("/quiz/2/hint/en", "hint_too_long"), warn("/quiz/3/hint/en", "hint_too_long")]);
    const text = messages(docs);
    assert.match(text[0]!, /hint EN 11 từ, nhóm discoverer tối đa 10/);
    assert.match(text[1]!, /hint EN 11 từ \(2 câu\), nhóm discoverer tối đa 10 \(một câu\)/);
  });

  test("hintPlaces: vị trí trên màn EN và VI; từ chỉ thời gian, 'the right answer', tên ô Học viết hoa thì không", () => {
    const en: [string, string[]][] = [
      ["Look at the first card.", ["first card"]],
      ["Tap the one on the left.", ["on the left"]],
      ["The last picture shows it.", ["last picture"]],
      ["Middle card has it.", ["middle card"]],
      ["Is it the one above?", ["the one above"]],
      ["What happens first?", []],
      ["What comes at the end?", []],
      ["Pick the right answer.", []],
      ["Remember the Middle picture.", []],
    ];
    for (const [text, want] of en) assert.deepEqual(hintPlaces(text, "en"), want, text);
    const vi: [string, string[]][] = [
      ["Em nhìn thẻ đầu nhé.", ["thẻ đầu"]],
      ["Em xem hình bên trái nhé.", ["hình bên trái"]],
      ["Ô cuối cùng là gì?", ["ô cuối cùng"]],
      ["Con nằm bên phải.", ["bên phải"]],
      ["Em nhớ lại ô Cuối chuỗi nhé.", []],
      ["Cái đầu của nó to.", []],
      ["Em nhớ ô Học về não nhé.", []],
    ];
    for (const [text, want] of vi) assert.deepEqual(hintPlaces(text, "vi"), want, text);
  });

  test("hint_names_position: một dòng mỗi phía nói vị trí", () => {
    const docs = lesson1((lesson) => {
      lesson.quiz[0].hint = { en: "Look at the first card.", vi: "Em nhìn thẻ đầu nhé." };
      lesson.warmup[1].hint.vi = "Em nhìn hình bên trái nhé.";
    });
    assert.deepEqual(hintIssues(docs), [warn("/warmup/1/hint/vi", "hint_names_position"), warn("/quiz/0/hint/en", "hint_names_position"), warn("/quiz/0/hint/vi", "hint_names_position")]);
  });

  test("tắt bằng authoring.hint_warnings: false; không báo ở bài hay chủ đề lưu kho; không chạy khi nhóm thiếu authoring", () => {
    const bad = (lesson: any) => (lesson.quiz[0].hint = { en: "TODO", vi: "Em nhìn thẻ đầu nhé." });
    assert.equal(hintIssues(lesson1(bad)).length, 2);
    const off = structuredClone(rules!) as any;
    off.discoverer.authoring.hint_warnings = false;
    assert.deepEqual(hintIssues(lesson1(bad), off), []);
    assert.deepEqual(hintIssues(lesson1((lesson) => (bad(lesson), (lesson.archived = true)))), []);
    assert.deepEqual(hintIssues(lesson1((lesson, topic) => (bad(lesson), (topic.archived = true)))), []);
    const none = structuredClone(rules!) as any;
    delete none.discoverer.authoring;
    assert.deepEqual(hintIssues(lesson1(bad), none), []);
  });
});
