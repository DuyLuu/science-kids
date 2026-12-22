// SK-026: authoring rules per age group (src/validate/age-rules.ts) and `content-cli validate`.
// Fixtures: test/fixtures/age-rules/ (scripts/make-age-fixtures.ts) + lesson 1 of content-schema.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { validateDocuments } from "@science-kids/content-schema/validate";
import { imageRefs } from "../src/images/slots.ts";
import { stemEn } from "../src/validate/age-rules.ts";
import { loadRules } from "../src/build/rules.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { checkAgeRules, reuseLookupOf, correctSpreadLimit, countWords, EXPLORER_ARRANGE_MAX_SLOTS, labelWords, FACT_NUMBER_RULES, FACT_UNITS_VI, factDegreesVi, factNumbers, factUnits, factUnitsVi, formatIssue, ISSUE_LEVELS, sameWord, sentencesOf, type AgeDoc, type Issue } from "../src/validate/age-rules.ts";
import { firstAppVersion, FORMAT_FIRST_APP_VERSION, FORMAT_FIRST_APP_VERSION_BY_GROUP, playFirstAppVersion, QUIZ_FORMATS } from "../src/validate/format-renderers.ts";
import { CLI_ROOT, LESSON_FILE, rulesFileWithoutLaterWarnings, TOPIC_FILE, withOrderSequence, withoutLaterWarnings } from "./helpers.ts";

const cli = path.join(CLI_ROOT, "src", "cli.ts");
const FIXTURES = path.join(CLI_ROOT, "test", "fixtures", "age-rules");
type Row = { file: string; description: string; group: string; context: string[]; errors: { pointer: string; code: string }[] };
const EXPECTED: { valid: { group: string; files: string[] }[]; invalid: Row[] } = JSON.parse(readFileSync(path.join(FIXTURES, "expected.json"), "utf8"));
const { rules } = loadRules(DEFAULT_RULES_FILE);
/** SK-026 tests count every warning: rules without the warning-only keys of SK-033 (images.test.ts) and SK-047 (tested below with the real rules). */
const RULES_026 = withoutLaterWarnings(rules!);
const RULES_026_ARGS = ["--rules", rulesFileWithoutLaterWarnings()];

const doc = (file: string): AgeDoc & { text: string } => {
  const text = readFileSync(path.resolve(CLI_ROOT, file), "utf8");
  return { display: file, text, data: JSON.parse(text) };
};
const check = (files: string[], mode: "build" | "validate" = "validate", minAppVersion = "0.1.0", withRules = RULES_026) =>
  checkAgeRules(files.map(doc), withRules, { minAppVersion, mode, rulesDisplay: "content/rules.json" });
const only = (issues: Issue[], severity: Issue["severity"]) => issues.filter((issue) => issue.severity === severity).map(({ pointer, code }) => ({ pointer, code }));
/** Runs the CLI from tools/content-cli (paths in output are relative to it). */
const run = (...args: string[]) => {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd: CLI_ROOT, encoding: "utf8", env: { ...process.env, INIT_CWD: CLI_ROOT } });
  return { status: result.status, out: result.stdout, err: result.stderr, lines: result.stdout.split("\n").filter(Boolean) };
};
const LESSON1 = [path.relative(CLI_ROOT, TOPIC_FILE), path.relative(CLI_ROOT, LESSON_FILE)];

describe("bảng mã và bảng format → bản app", () => {
  test("11 mã của SK-026, 2 mã cảnh báo hình của SK-033, 1 mã dùng lại hình liên bài (SK-071), 2 mã của SK-047, 5 mã fact của SK-070/SK-076, 6 mã Chơi của SK-071/SK-078/SK-079, 4 mã arrange_board của SK-080, 4 mã hint của SK-084 và 2 mã của SK-069 và 2 mã nhịp quiz của SK-174 và 3 mã choice_alt_* của SK-175, đúng mức", () => {
    assert.deepEqual(ISSUE_LEVELS, {
      age_rules_missing: "error",
      age_format_not_allowed: "error",
      age_option_count: "error",
      age_image_required: "error",
      age_first_item_dok: "error",
      age_dok_mix: "error",
      age_misconception_count: "error",
      age_format_variety: "error",
      age_dok_order: "warning",
      quiz_hard_run: "warning",
      quiz_last_item_hardest: "warning",
      quiz_true_false_count: "warning",
      topic_na_balance: "warning",
      quiz_na_absolute: "warning",
      topic_longest_answer: "warning",
      quiz_prompt_says_answer: "warning",
      age_words_en: "warning",
      format_not_rendered: "build: error, validate: warning",
      image_missing: "warning",
      image_brief_keywords: "warning",
      // SK-071 tester 29/11: a cross-lesson "Dùng lại hình" brief whose lesson no longer has the key.
      image_reuse_target_missing: "warning",
      // SK-047: a warning while content-editor reworked the 40 Discoverer lessons, an error since 15/11.
      multi_choice_correct_spread: "error",
      // SK-166: one right answer, an instruction that promises several.
      multi_choice_single_correct: "warning",
      vocab_item_uses_lesson_word: "warning",
      // SK-070: fact of an explore_groups group.
      fact_words_en: "error",
      fact_same_as_sentence: "error",
      fact_same_as_reward: "warning",
      // SK-076: fact_not_explorer renamed (Discoverer shows fact), numbers and units of a fact.
      fact_age_group: "warning",
      fact_numbers: "warning",
      // SK-071: type of ## Chơi per age group, sort_into_groups pictures and feedback.
      // SK-078: the four SK-072 tray codes left with build_tray; play_legacy_tray replaces explorer_play_legacy.
      play_type_not_allowed: "error",
      play_legacy_tray: "warning",
      sort_image_required: "error",
      sort_feedback_required: "error",
      sort_image_reused: "error",
      // SK-079: baskets / cards outside sort_group_count / sort_item_count of the age group.
      sort_count: "error",
      // SK-080: arrange_board layout and cards per age group, Chơi card feedback, layout vs thinking_tool.
      arrange_layout_not_allowed: "error",
      arrange_card_count: "error",
      arrange_feedback_required: "error",
      arrange_layout_mismatch: "warning",
      // SK-080: Explorer board with more places than the layout fits at 72 pt (axis > 4, cycle > 5, stack > 4).
      arrange_slot_count_explorer: "warning",
      // SK-116: card names and Chơi bubble length, warnings until the S10 list is empty.
      arrange_label_long: "warning",
      arrange_word_long: "warning",
      play_message_long: "warning",
      // SK-084: hint of a warm-up or quiz item, every age group.
      hint_missing: "warning",
      hint_reveals_answer: "warning",
      hint_too_long: "warning",
      hint_names_position: "warning",
      // SK-069: alt.en length, key point pictures of Tổng kết.
      alt_words_en: "warning",
      choice_alt_missing: "warning",
      choice_alt_duplicate: "warning",
      choice_alt_reveals_prompt: "warning",
      key_point_picture: "warning",
      // Topic list thumbnails (topic-lessons-spec 2.5): cover_image key, two live lessons with one order.
      cover_image_unknown: "error",
      cover_image_alt_missing: "error",
      lesson_order_duplicate: "error",
      // SK-101: Scientist blocks (levels pinned with reasons in test/scientist.test.ts).
      lesson_block_age_group: "warning",
      read_passage_count: "error",
      read_paragraph_count: "error",
      read_words_total: "error",
      read_paragraph_words: "error",
      read_paragraph_chars: "warning",
      read_stop_words: "warning",
      read_fact_count: "warning",
      experiment_words: "warning",
      experiment_material_count: "warning",
      experiment_material_unknown: "warning",
      experiment_material_label: "warning",
      experiment_material_banned: "error",
      experiment_topic_count: "warning",
      open_response_count: "error",
      open_response_words: "error",
      open_response_point_words: "warning",
      // SK-188: motion_scene (test/scene.test.ts has the per-code tests).
      scene_axis_range: "error",
      scene_t_out_of_range: "error",
      scene_cue_not_increasing: "error",
      scene_keyframe_not_increasing: "error",
      scene_label_count: "error",
      scene_wave_ring_no_backdrop: "warning",
      scene_label_too_long: "error",
      scene_layer_count: "error",
      scene_cue_count: "error",
      scene_say_too_long: "error",
      scene_layer_missing: "error",
      scene_track_prop_invalid: "error",
      scene_track_duplicate: "error",
      scene_flash_rate: "error",
      scene_primitive_unknown: "error",
      scene_image_missing: "build: error, validate: warning",
      scene_after_group_missing: "error",
      scene_predict_no_answer: "error",
      scene_predict_many_answers: "error",
      scene_option_image_missing: "error",
    });
  });

  test("mỗi format của content-schema có một dòng; 0.1.0 hiện cả 6 format như hasRenderer của iOS (SK-043: order_sequence, picture_bar_chart)", () => {
    assert.deepEqual(Object.keys(FORMAT_FIRST_APP_VERSION).sort(), [...QUIZ_FORMATS].sort());
    assert.deepEqual(
      Object.entries(FORMAT_FIRST_APP_VERSION).filter(([, version]) => version === "0.1.0").map(([format]) => format).sort(),
      ["fill_blank_bank", "multi_choice", "order_sequence", "picture_bar_chart", "single_choice", "true_false"],
    );
  });

  test("cột Explorer (SK-040): đủ mọi format; 0.1.0 hiện đúng 3 format như hasRenderer(for: .explorer); Scientist dùng cột Discoverer", () => {
    assert.deepEqual(Object.keys(FORMAT_FIRST_APP_VERSION_BY_GROUP), ["explorer"]);
    const explorer = FORMAT_FIRST_APP_VERSION_BY_GROUP.explorer!;
    assert.deepEqual(Object.keys(explorer).sort(), [...QUIZ_FORMATS].sort());
    assert.deepEqual(
      Object.entries(explorer).filter(([, version]) => version === "0.1.0").map(([format]) => format).sort(),
      ["order_sequence", "single_choice", "true_false"],
    );
    assert.equal(firstAppVersion("order_sequence", "explorer"), "0.1.0");
    assert.equal(firstAppVersion("multi_choice", "explorer"), null);
    assert.equal(firstAppVersion("order_sequence", "discoverer"), "0.1.0");
    assert.equal(firstAppVersion("picture_bar_chart", "scientist"), "0.1.0");
    assert.equal(firstAppVersion("picture_bar_chart", "explorer"), null);
    assert.equal(firstAppVersion("multi_choice", "scientist"), "0.1.0");
  });
});

describe("đếm từ EN", () => {
  test("tách câu sau . ! ? …; ô trống {1} là một từ, gạch ngang không phải", () => {
    assert.deepEqual(sentencesOf("Oranges have vitamins. Rice gives energy!  Why?"), ["Oranges have vitamins.", "Rice gives energy!", "Why?"]);
    assert.equal(countWords("Animals, including humans, need food, water and {1} to live."), 10);
    assert.equal(countWords("Fats — like oil — give energy."), 5);
    assert.equal(countWords("It's 5 o'clock."), 3);
  });
});

describe("fixture hợp lệ", () => {
  for (const { group, files } of EXPECTED.valid) {
    test(`${group}: qua content-schema, không lỗi luật tuổi`, () => {
      const report = validateDocuments(files.map(doc).map(({ display, text }) => ({ file: display, text })));
      assert.deepEqual(report.errors, []);
      assert.deepEqual(only(check(files), "error"), []);
    });
  }

  test("cảnh báo: không nhóm nào có (Explorer order_sequence ở q4 hiện được từ 0.1.0, SK-040)", () => {
    // SK-101: the Scientist lesson has read_passage, home_experiment, open_response, drawn from app 0.4.0.
    const warnings = (group: string, version = "0.1.0") => only(check(EXPECTED.valid.find((row) => row.group === group)!.files, "validate", version), "warning");
    assert.deepEqual(warnings("explorer"), []);
    assert.deepEqual(only(check(EXPECTED.valid.find((row) => row.group === "explorer")!.files, "build"), "error"), []);
    assert.deepEqual(warnings("discoverer"), []);
    assert.deepEqual(warnings("scientist", "0.4.0"), []);
    assert.deepEqual(warnings("scientist").map(({ code }) => code), ["format_not_rendered", "format_not_rendered", "format_not_rendered"]);
  });

  test("Scientist có 2 câu misconception: không lỗi", () => {
    const lesson = doc(EXPECTED.valid.find((row) => row.group === "scientist")!.files[1]!).data as unknown as { quiz: { misconception_id?: string }[] };
    assert.equal(lesson.quiz.filter((item) => item.misconception_id).length, 2);
  });
});

describe("fixture một lỗi (test/fixtures/age-rules/invalid)", () => {
  test("có mọi ca SK-026 nêu ở tiêu chí GĐ 0", () => {
    const names = EXPECTED.invalid.map((row) => path.basename(row.file, ".json"));
    for (const name of [
      "explorer-option-no-image",
      "explorer-single-choice-4-options",
      "explorer-fill-blank-bank",
      "explorer-true-false-no-image",
      "discoverer-single-choice-2-options",
      "scientist-single-choice-3-options",
      "discoverer-first-item-dok",
      "discoverer-no-misconception",
      "scientist-3-misconceptions",
      "discoverer-2-formats",
      // SK-078 (the SK-072 tray cases left with build_tray)
      "scientist-play-sort-into-groups",
    ]) assert.ok(names.includes(name), name);
  });

  for (const row of EXPECTED.invalid) {
    test(`${path.basename(row.file)}: ${row.description} -> ${row.errors.map((e) => `${e.pointer} [${e.code}]`).join(", ")}`, () => {
      const files = [...row.context, row.file];
      const report = validateDocuments(files.map(doc).map(({ display, text }) => ({ file: display, text })));
      assert.deepEqual(report.errors, [], "fixture phải hợp lệ theo content-schema");
      const issues = check(files);
      const errors = issues.filter((issue) => issue.severity === "error");
      assert.deepEqual(errors.map(({ file, pointer, code }) => ({ file, pointer, code })), row.errors.map((e) => ({ file: row.file, ...e })), errors.map(formatIssue).join("\n"));
    });
  }
});

describe("content-cli validate", () => {
  let root: string;
  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "content-cli-validate-"));
  });
  after(() => rmSync(root, { recursive: true, force: true }));
  /** Copies of lesson 1 in <root>/<name>/an-uong-lanh-manh/, edited. */
  const lesson1Copy = (name: string, edit: { topic?: (t: any) => void; lesson?: (l: any) => any }) => {
    const dir = path.join(root, name, "an-uong-lanh-manh");
    mkdirSync(dir, { recursive: true });
    const topic = JSON.parse(readFileSync(TOPIC_FILE, "utf8"));
    let lesson = JSON.parse(readFileSync(LESSON_FILE, "utf8"));
    edit.topic?.(topic);
    lesson = edit.lesson?.(lesson) ?? lesson;
    const files = [path.join(dir, "topic.json"), path.join(dir, path.basename(LESSON_FILE))];
    writeFileSync(files[0]!, JSON.stringify(topic, null, 2));
    writeFileSync(files[1]!, JSON.stringify(lesson, null, 2));
    return files;
  };

  test("bài 1: exit 0, không lỗi, không cảnh báo", () => {
    const result = run("validate", ...LESSON1, ...RULES_026_ARGS);
    assert.equal(result.status, 0, result.out);
    assert.match(result.out, /nhóm discoverer · 0 lỗi · 0 cảnh báo/);
    assert.equal(result.lines.filter((line) => line.includes("[")).length, 0, result.out);
  });

  test("bài 1 đổi sang Explorer: exit 1, có đủ các dòng của tiêu chí", () => {
    const files = lesson1Copy("explorer", { topic: (t) => (t.age_group = "explorer") });
    const result = run("validate", ...files, ...RULES_026_ARGS);
    assert.equal(result.status, 1, result.out);
    // Files outside the cwd print with their absolute path (same rule as content-schema validate.mjs).
    const lesson = files[1]!;
    for (const tail of [
      "/warmup/0/format [age_format_not_allowed]",
      "/quiz/1/format [age_format_not_allowed]",
      "/quiz/4/format [age_format_not_allowed]",
      "/quiz/3/options/0 [age_image_required]",
      "/quiz/5 [age_image_required]",
      "/quiz [age_dok_mix]",
    ]) assert.ok(result.lines.some((line) => line.startsWith(`${lesson} ${tail} `)), `${tail}\n${result.out}`);
    // Warnings come after errors and never count as errors.
    const firstWarning = result.lines.findIndex((line) => line.includes("] cảnh báo: "));
    const lastError = result.lines.findLastIndex((line) => /\] (?!cảnh báo: )/.test(line) && line.includes(" [age_"));
    assert.ok(firstWarning > lastError, result.out);
    // 9 age_words_en (Explorer: 8 words); SK-047 rewrote q2 of lesson 1, whose sentences pass 8 words.
    // SK-078: lesson 1 has no Chơi any more (the SK-072 explorer_tray_rule line is gone).
    // SK-084: 8, the q2 hint (9 words) moved from age_words_en to hint_too_long, off in RULES_026.
    assert.match(result.out, /8 lỗi · 8 cảnh báo/);
  });

  test("rules.json thiếu authoring của nhóm, hoặc thiếu cả nhóm: [age_rules_missing], exit 1", () => {
    const rulesFile = path.join(root, "rules-no-authoring.json");
    const base = JSON.parse(readFileSync(DEFAULT_RULES_FILE, "utf8"));
    delete base.discoverer.authoring;
    writeFileSync(rulesFile, JSON.stringify(base));
    let result = run("validate", ...LESSON1, "--rules", rulesFile);
    assert.equal(result.status, 1, result.out);
    assert.deepEqual(result.lines.filter((line) => line.includes(" [")), [
      `${TOPIC_FILE} /age_group [age_rules_missing] nhóm tuổi discoverer chưa có authoring trong ${rulesFile}; chưa kiểm được luật soạn theo tuổi`,
    ]);
    delete base.discoverer;
    writeFileSync(rulesFile, JSON.stringify(base));
    result = run("validate", ...LESSON1, "--rules", rulesFile);
    assert.equal(result.status, 1, result.out);
    assert.match(result.out, /topic\.json \/age_group \[age_rules_missing\] nhóm tuổi discoverer không có trong/);
  });

  // SK-043: Discoverer renders every format from 0.1.0, so format_not_rendered needs an older --min-app-version.
  test("q2 thành order_sequence, --min-app-version 0.0.9: validate chỉ cảnh báo format_not_rendered (mọi câu, kể cả order_sequence), exit 0; 0.1.0 thì không", () => {
    const files = lesson1Copy("sequence", { lesson: withOrderSequence });
    const clean = run("validate", ...files, "--min-app-version", "0.1.0", ...RULES_026_ARGS);
    assert.equal(clean.status, 0, clean.out);
    assert.deepEqual(clean.lines.filter((line) => line.includes(" [")), []);
    const result = run("validate", ...files, "--min-app-version", "0.0.9", ...RULES_026_ARGS);
    assert.equal(result.status, 0, result.out);
    const lines = result.lines.filter((line) => line.includes(" ["));
    // 0.0.9 is older than every renderer: each of the 2 warm-up and 6 quiz items gets one line.
    assert.equal(lines.length, 8, result.out);
    assert.ok(lines.every((line) => line.includes("[format_not_rendered] cảnh báo:")), result.out);
    assert.ok(lines.some((line) => /01-thuc-an-cho-ta-nhung-gi\.json \/quiz\/1\/format \[format_not_rendered\] cảnh báo: format order_sequence chưa hiện được ở app 0\.0\.9: app hiện được từ 0\.1\.0/.test(line)), result.out);
  });

  test("format_not_rendered: lỗi ở build; format chưa có bản app nào (null) thì --min-app-version cao mấy cũng lỗi", () => {
    const files = lesson1Copy("sequence-build", { lesson: withOrderSequence });
    const docs = files.map((file) => ({ display: file, data: JSON.parse(readFileSync(file, "utf8")) }));
    const errorsAt = (minAppVersion: string, withRules = RULES_026, data = docs) =>
      only(checkAgeRules(data, withRules, { minAppVersion, mode: "build", rulesDisplay: "rules" }), "error").filter((issue) => issue.code === "format_not_rendered");
    assert.ok(errorsAt("0.0.9").some((issue) => issue.pointer === "/quiz/1/format"));
    assert.deepEqual(errorsAt("0.1.0"), []);
    // Lesson 1 formats render from 0.1.0: nothing at 0.1.0.
    assert.deepEqual(check(LESSON1, "build"), []);
    // null (no app renders it): the Explorer column has multi_choice and fill_blank_bank at null. With rules
    // that allow them for Explorer, every such item is an error whatever --min-app-version.
    const asExplorer = docs.map((d) => (d.data.kind === "topic" ? { ...d, data: { ...d.data, age_group: "explorer" } } : d));
    const allFormats = { ...RULES_026.discoverer!.authoring as object };
    const explorerRules = { ...RULES_026, explorer: { ...RULES_026.explorer!, authoring: allFormats } };
    const lesson = docs.find((d) => d.data.kind === "lesson")!.data as { quiz: { format: string }[]; warmup: { format: string }[] };
    const nulls = (["warmup", "quiz"] as const).flatMap((section) =>
      lesson[section].flatMap((item, i) => (firstAppVersion(item.format, "explorer") === null ? [{ pointer: `/${section}/${i}/format`, code: "format_not_rendered" }] : [])),
    );
    assert.ok(nulls.length > 0);
    for (const minAppVersion of ["0.1.0", "9.9.9"]) assert.deepEqual(errorsAt(minAppVersion, explorerRules, asExplorer), nulls, minAppVersion);
  });

  test("input sai content-schema: in lỗi schema, exit 1, chưa chạy luật tuổi", () => {
    const files = lesson1Copy("schema", { lesson: (l) => (l.quiz.pop(), l) });
    const result = run("validate", ...files);
    assert.equal(result.status, 1);
    assert.match(result.out, /\/quiz /);
    assert.match(result.out, /chưa kiểm luật theo tuổi/);
  });

  test("sai cách gọi: exit 2", () => {
    assert.equal(run("validate").status, 2);
    assert.equal(run("validate", ...LESSON1, "--min-app-version", "1.0").status, 2);
    assert.equal(run("validate", ...LESSON1, "--bogus").status, 2);
  });
});

// SK-047: multi_choice_correct_spread (topic level) and vocab_item_uses_lesson_word (wave 1).
describe("SK-047: luật phân bố đáp án MC và câu Từ mới", () => {
  const topicData = JSON.parse(readFileSync(TOPIC_FILE, "utf8"));
  const lessonData = JSON.parse(readFileSync(LESSON_FILE, "utf8"));
  /** Deterministic fresh UUID for every "id" of a copy (content-schema wants ids unique across files). */
  const freshIds = (node: any, seed: string, counter = { n: 0 }): any => {
    if (Array.isArray(node)) return node.map((child) => freshIds(child, seed, counter));
    if (node === null || typeof node !== "object") return node;
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => {
        if (key !== "id") return [key, freshIds(value, seed, counter)];
        const hex = createHash("sha256").update(`${seed}:${counter.n++}`).digest("hex");
        return [key, `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`];
      }),
    );
  };
  /**
   * Lesson 1 copied once per entry of `rights`: lesson n (order n, slug bai-n) has its quiz q5
   * (multi_choice, 6 options) with that many right answers. Lesson 1 itself has one MC.
   */
  const topicWith = (rights: number[], edit?: (lessons: any[]) => void) => {
    const lessons = rights.map((right, i) => {
      const lesson = { ...freshIds(structuredClone(lessonData), `lesson-${i}`), order: i + 1, slug: `bai-${i + 1}` };
      lesson.quiz[4].options.forEach((option: { correct: boolean; feedback?: unknown }, j: number) => {
        option.correct = j < right;
        if (option.correct) delete option.feedback;
      });
      return lesson;
    });
    edit?.(lessons);
    return [
      { display: "topic.json", data: topicData },
      ...lessons.map((data, i) => ({ display: `0${i + 1}-bai-${i + 1}.json`, data })),
    ] as AgeDoc[];
  };
  // The real rules: RULES_026 drops vocab_item_uses_lesson_word.
  const spread = (docs: AgeDoc[], withRules = rules!) =>
    checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).filter((issue) => issue.code === "multi_choice_correct_spread");
  const vocabIssues = (docs: AgeDoc[], withRules = rules!) =>
    checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).filter((issue) => issue.code === "vocab_item_uses_lesson_word");

  // SK-166: multi_choice_single_correct, a warning of the lesson.
  const single = (docs: AgeDoc[]) =>
    checkAgeRules(docs, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).filter((issue) => issue.code === "multi_choice_single_correct");
  test("SK-166: multi_choice_single_correct bắt 1 đáp án đúng + instruction hứa nhiều; không bắt 'right answer or answers' hay 2 đáp án đúng", () => {
    const withInstruction = (right: number, en: string) => topicWith([right], (lessons) => void (lessons[0].quiz[4].instruction = { en, vi: "Em chọn." }));
    for (const en of ["Pick all the right answers.", "Pick all of them.", "Tick all the correct answers."]) {
      const hit = single(withInstruction(1, en));
      assert.equal(hit.length, 1, en);
      assert.equal(hit[0]!.severity, "warning");
      assert.equal(hit[0]!.pointer, "/quiz/4/instruction");
    }
    for (const en of ["Pick the right answer or answers.", "Pick the right answer.", "Pick the answer that is true."]) assert.deepEqual(single(withInstruction(1, en)), [], en);
    assert.deepEqual(single(withInstruction(2, "Pick all the right answers.")), [], "hai đáp án đúng thì lời hứa đúng");
    // Only multi_choice: the same words on a single_choice are not this rule's business.
    const asSingle = topicWith([1], (lessons) => {
      lessons[0].quiz[4].format = "single_choice";
      lessons[0].quiz[4].instruction = { en: "Pick all the right answers.", vi: "Em chọn." };
    });
    assert.deepEqual(single(asSingle), []);
  });

  test("giới hạn max(1, floor(tỉ lệ × n))", () => {
    const table = [1, 2, 3, 4, 5, 15, 40].map((n) => [n, correctSpreadLimit(n, 0.5)]);
    assert.deepEqual(table, [[1, 1], [2, 1], [3, 1], [4, 2], [5, 2], [15, 7], [40, 20]]);
    assert.equal(correctSpreadLimit(100, 0.29), 29, "0.29 × 100 không bị làm tròn xuống 28");
    assert.equal(correctSpreadLimit(6, 1), 6);
  });

  test("4 câu MC đều 2 đáp án đúng (như ho-hap 15/11): một dòng ở topic, nêu chủ đề, số đúng lặp, 4/4, giới hạn 2, bài và key", () => {
    const issues = spread(topicWith([2, 2, 2, 2]));
    assert.deepEqual(
      issues.map((issue) => formatIssue(issue)),
      [
        "topic.json / [multi_choice_correct_spread] chủ đề an-uong-lanh-manh: 4/4 câu multi_choice có 2 đáp án đúng; nhóm discoverer cho tối đa 2 câu cùng số đáp án đúng " +
          "(max(1, floor(0.5 × 4))), cần đổi ít nhất 2 câu sang số đáp án đúng khác. Phân bố: 2 đúng × 4. Các câu: 01-bai-1 q5, 02-bai-2 q5, 03-bai-3 q5, 04-bai-4 q5",
      ],
    );
    assert.equal(issues[0]!.severity, "error");
    // Same level in build: the topic does not build.
    const inBuild = checkAgeRules(topicWith([2, 2, 2, 2]), rules!, { minAppVersion: "0.1.0", mode: "build", rulesDisplay: "content/rules.json" });
    assert.deepEqual(inBuild.filter((issue) => issue.code === "multi_choice_correct_spread").map((issue) => issue.severity), ["error"]);
    // Two items moved to 1 and 3 right answers: 2 · 2 · 1 · 3, nothing above 2.
    assert.deepEqual(spread(topicWith([2, 1, 2, 3])), []);
  });

  test("1 câu MC: không báo; 2 câu cùng số đáp án đúng: báo (giới hạn 1); 2 câu khác số: không", () => {
    assert.deepEqual(spread(topicWith([2])), []);
    const two = spread(topicWith([3, 3]));
    assert.equal(two.length, 1);
    assert.match(two[0]!.message, /2\/2 câu multi_choice có 3 đáp án đúng; nhóm discoverer cho tối đa 1 câu/);
    assert.deepEqual(spread(topicWith([3, 2])), []);
  });

  test("mỗi số đáp án đúng vượt giới hạn một dòng; đếm cả câu MC ở Khởi động", () => {
    // 15 items as da-va-dat 15/11: 11 with 2, 4 with 3 -> only "2" is over 7.
    const daVaDat = spread(topicWith([...Array(11).fill(2), ...Array(4).fill(3)]));
    assert.equal(daVaDat.length, 1);
    assert.match(daVaDat[0]!.message, /11\/15 câu multi_choice có 2 đáp án đúng; nhóm discoverer cho tối đa 7 câu .* cần đổi ít nhất 4 câu .* Phân bố: 2 đúng × 11 · 3 đúng × 4\./);
    // 2 quiz items with 1 and 2 right answers, plus a warm-up MC with 2: n = 3, limit 1.
    const warm = spread(
      topicWith([1, 2], (lessons) => {
        lessons[1].warmup.push({ ...structuredClone(lessons[1].quiz[4]), key: "w3", recall_from: lessons[1].warmup[0].recall_from });
      }),
    );
    assert.equal(warm.length, 1);
    assert.match(warm[0]!.message, /2\/3 câu multi_choice có 2 đáp án đúng; .* Các câu: 02-bai-2 w3, 02-bai-2 q5$/);
  });

  // SK-062: archived content stays in content/, the app does not show it.
  test("SK-062: bài lưu kho không tính vào multi_choice_correct_spread; chủ đề lưu kho thì không kiểm", () => {
    // da-va-dat 22/11: 10/19 with archived lessons, 7/14 without; here [2, 1, 2, 2] -> 3/4 over 2.
    assert.equal(spread(topicWith([2, 1, 2, 2])).length, 1);
    const archiveLast = (lessons: any[]) => {
      lessons[2].archived = true;
      lessons[3].archived = true;
    };
    assert.deepEqual(spread(topicWith([2, 1, 2, 2], archiveLast)), []);
    // The line names live lessons only: lesson 3 is archived.
    const named = spread(topicWith([3, 3, 3, 1], (lessons) => (lessons[2].archived = true)));
    assert.equal(named.length, 1);
    assert.match(named[0]!.message, /2\/3 câu multi_choice có 3 đáp án đúng; .* Các câu: 01-bai-1 q5, 02-bai-2 q5$/);
    // archived: false counts as usual.
    assert.equal(spread(topicWith([2, 1, 2, 2], (lessons) => lessons.forEach((lesson) => (lesson.archived = false)))).length, 1);
    // Archived topic: none of its lessons count.
    const [topic, ...lessons] = topicWith([2, 2, 2, 2]);
    assert.deepEqual(spread([{ ...topic!, data: { ...topic!.data, archived: true } }, ...lessons]), []);
  });

  test("SK-062: nội dung lưu kho không có image_missing, image_brief_keywords; luật từng bài vẫn chạy", () => {
    const finishing = (issues: Issue[]) => issues.filter((issue) => issue.code === "image_missing" || issue.code === "image_brief_keywords").map((issue) => issue.file);
    const all = (docs: AgeDoc[]) => checkAgeRules(docs, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" });
    const live = all(topicWith([1, 2]));
    assert.ok(finishing(live).includes("01-bai-1.json") && finishing(live).includes("02-bai-2.json"), "fixture bài 1 phải có cảnh báo hình để test có nghĩa");

    // Lesson 2 archived and given a wrong first DOK: its picture warnings go, its error stays.
    const archivedLesson = all(
      topicWith([1, 2], (lessons) => {
        lessons[1].archived = true;
        lessons[1].quiz[0].dok = 2;
      }),
    );
    assert.ok(!finishing(archivedLesson).includes("02-bai-2.json"));
    assert.ok(finishing(archivedLesson).includes("01-bai-1.json"));
    assert.ok(archivedLesson.some((issue) => issue.file === "02-bai-2.json" && issue.code === "age_first_item_dok" && issue.severity === "error"));

    // Archived topic: no picture warning on the topic or any lesson.
    const [topic, ...lessons] = topicWith([1, 2]);
    assert.deepEqual(finishing(all([{ ...topic!, data: { ...topic!.data, archived: true } }, ...lessons])), []);

    // build: the same, so the per-file picture count line disappears too.
    const inBuild = checkAgeRules(topicWith([1, 2], (list) => list.forEach((lesson) => (lesson.archived = true))), rules!, { minAppVersion: "0.1.0", mode: "build", rulesDisplay: "content/rules.json" });
    assert.ok(finishing(inBuild).every((file) => file === "topic.json"));
  });

  test("nhóm không có khoá multi_choice_correct_spread thì không kiểm", () => {
    const rulesNoKey = structuredClone(rules!);
    delete (rulesNoKey.discoverer!.authoring as Record<string, unknown>).multi_choice_correct_spread;
    assert.deepEqual(spread(topicWith([2, 2, 2, 2]), rulesNoKey), []);
  });

  test("sameWord: không phân biệt hoa thường; nhận -s, -es, -ies, -ves, -ed, -ing và vài số nhiều bất quy tắc; khác từ thì không", () => {
    for (const [a, b] of [
      ["Materials", "material"],
      ["shakes", "shake"],
      ["boxes", "box"],
      ["studies", "study"],
      ["leaves", "leaf"],
      ["breathing", "breathe"],
      ["running", "run"],
      ["jumped", "jump"],
      ["breathed", "breathe"],
      ["teeth", "tooth"],
      ["Fresh air", "fresh air"],
      ["air sacs", "air-sac"],
      ["the Sun", "sun"],
    ]) assert.ok(sameWord(a!, b!), `${a} ~ ${b}`);
    for (const [a, b] of [
      ["water", "wind"],
      ["crust", "core"],
      ["one thing", "fair test"],
      ["glass", "glas"],
      ["oxygen", "fresh air"],
    ]) assert.ok(!sameWord(a!, b!), `${a} !~ ${b}`);
  });

  /** Lesson 1 with the vocab word `key` set to `tier`. */
  const withTier = (key: string, tier: "core" | "extra") => (lessons: any[]) => {
    lessons[0].vocab.find((entry: { key: string }) => entry.key === key).tier = tier;
  };
  const energyKey = (lessonData.vocab as { key: string; term: { en: string } }[]).find((entry) => entry.term.en === "energy")!.key;

  /** Lesson 1 q2 with the answer word q2_air relabelled `label` (lesson 1 itself asks "nutrients", a core word, since SK-047). */
  const answerAs = (label: string) => (lessons: any[]) => {
    const air = lessons[0].quiz[1].bank.find((word: { key: string }) => word.key === "q2_air");
    air.label.en = label;
    delete air.feedback;
    lessons[0].quiz[1].answers = ["q2_air"];
  };

  test("bài 1 (q2 điền nutrients, từ core nutrient, biến thể -s): không báo; câu điền từ ở Khởi động (w1 air) không kiểm", () => {
    assert.deepEqual(vocabIssues(topicWith([3])), []);
  });

  test("chỉ tính từ mới (tier: core): chỗ trống là energy, từ extra -> báo và nói energy là từ đọc thêm; energy thành core -> hết báo", () => {
    assert.deepEqual(
      vocabIssues(topicWith([3], answerAs("energy"))).map((issue) => formatIssue(issue)),
      [
        "01-bai-1.json /quiz/1/answers [vocab_item_uses_lesson_word] cảnh báo: câu q2: từ trong chỗ trống (energy) không trùng từ mới nào của bài (vocab tier core: nutrient, carbohydrate, protein, fat); " +
          "energy là từ đọc thêm (tier: extra) của bài, chưa phải từ mới: dùng một từ core, hoặc đổi tier của từ đó thành core; " +
          "fill_blank_bank ở Quiz là câu Từ mới, chỗ trống dùng một từ mới của bài (so không phân biệt hoa thường, nhận -s, -es, -ed, -ing)",
      ],
    );
    assert.deepEqual(
      vocabIssues(
        topicWith([3], (lessons) => {
          answerAs("energy")(lessons);
          withTier(energyKey, "core")(lessons);
        }),
      ),
      [],
    );
  });

  test("FB ở Quiz không có từ core nào: cảnh báo ở /quiz/<i>/answers của đúng câu; hai chỗ trống, một từ core là đạt", () => {
    const docs = topicWith([3], (lessons) => {
      lessons[0].quiz[1].answers = ["q2_sunlight"];
      delete lessons[0].quiz[1].bank.find((word: { key: string }) => word.key === "q2_sunlight").feedback;
    });
    assert.deepEqual(
      vocabIssues(docs).map((issue) => formatIssue(issue)),
      [
        "01-bai-1.json /quiz/1/answers [vocab_item_uses_lesson_word] cảnh báo: câu q2: từ trong chỗ trống (sunlight) không trùng từ mới nào của bài " +
          "(vocab tier core: nutrient, carbohydrate, protein, fat); fill_blank_bank ở Quiz là câu Từ mới, chỗ trống dùng một từ mới của bài (so không phân biệt hoa thường, nhận -s, -es, -ed, -ing)",
      ],
    );
    // Two blanks: one core word (nutrients) is enough.
    const twoBlanks = topicWith([3], ([lesson]) => {
      lesson.quiz[1].sentence.en = "Food gives us {1} and {2}.";
      lesson.quiz[1].answers = ["q2_sunlight", "q2_nutrients"];
    });
    assert.deepEqual(vocabIssues(twoBlanks), []);
    const rulesNoKey = structuredClone(rules!);
    delete (rulesNoKey.discoverer!.authoring as Record<string, unknown>).vocab_item_uses_lesson_word;
    assert.deepEqual(vocabIssues(docs, rulesNoKey), []);
  });

  test("content-cli validate trên bản sao 4 bài (MC đều 2 đúng): in dòng lỗi ở topic.json, exit 1", () => {
    const root = mkdtempSync(path.join(tmpdir(), "content-cli-spread-"));
    try {
      const dir = path.join(root, "an-uong-lanh-manh");
      mkdirSync(dir);
      const files = topicWith([2, 2, 2, 2]).map((doc) => {
        const file = path.join(dir, doc.display);
        writeFileSync(file, JSON.stringify(doc.data, null, 2));
        return file;
      });
      // RULES_026_ARGS: no image warnings, so the MC line is the only one.
      const result = run("validate", ...files, ...RULES_026_ARGS);
      assert.equal(result.status, 1, result.out);
      const lines = result.lines.filter((line) => line.includes(" ["));
      assert.deepEqual(lines.map((line) => line.replace(dir, "<dir>")), [
        "<dir>/topic.json / [multi_choice_correct_spread] chủ đề an-uong-lanh-manh: 4/4 câu multi_choice có 2 đáp án đúng; nhóm discoverer cho tối đa 2 câu cùng số đáp án đúng " +
          "(max(1, floor(0.5 × 4))), cần đổi ít nhất 2 câu sang số đáp án đúng khác. Phân bố: 2 đúng × 4. Các câu: 01-bai-1 q5, 02-bai-2 q5, 03-bai-3 q5, 04-bai-4 q5",
      ]);
      assert.match(result.out, /1 lỗi · 0 cảnh báo/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

// SK-078: Chơi is optional; a markdown build_tray reaches age-rules only as AgeDoc.legacyPlay.
describe("SK-078: bài không có Chơi, khay cũ chỉ còn cảnh báo play_legacy_tray", () => {
  const playIssues = (docs: AgeDoc[], mode: "build" | "validate" = "validate") =>
    checkAgeRules(docs, RULES_026, { minAppVersion: "0.1.0", mode, rulesDisplay: "content/rules.json" })
      .filter((issue) => issue.pointer.startsWith("/play"))
      .map(({ pointer, code, severity }) => ({ pointer, code, severity }));
  const withLegacy = (files: string[], edit?: (topic: any, lesson: any) => void) => {
    const docs = files.map(doc);
    const lesson = docs.find((d) => d.data.kind === "lesson")!;
    const topic = docs.find((d) => d.data.kind === "topic")!;
    delete (lesson.data as any).play;
    lesson.legacyPlay = { type: "build_tray" };
    edit?.(topic.data, lesson.data);
    return docs;
  };

  test("fixture hợp lệ: Explorer có giỏ, Discoverer và Scientist không có khoá play; không dòng nào ở /play", () => {
    for (const row of EXPECTED.valid) assert.deepEqual(playIssues(row.files.map(doc)), [], row.group);
    assert.equal((doc(EXPECTED.valid.find((row) => row.group === "explorer")!.files[1]!).data.play as any).type, "sort_into_groups");
    for (const group of ["discoverer", "scientist"]) assert.equal("play" in doc(EXPECTED.valid.find((row) => row.group === group)!.files[1]!).data, false, group);
  });

  test("khay cũ ở mọi nhóm tuổi: đúng một cảnh báo play_legacy_tray ở /play/type, không lỗi play_type_not_allowed, cả ở build", () => {
    for (const row of EXPECTED.valid) {
      const expected = [{ pointer: "/play/type", code: "play_legacy_tray", severity: "warning" }];
      assert.deepEqual(playIssues(withLegacy(row.files)), expected, row.group);
      assert.deepEqual(playIssues(withLegacy(row.files), "build"), expected, row.group);
    }
  });

  test("bài hoặc chủ đề lưu kho (ARCHIVED_SKIPS): không báo play_legacy_tray", () => {
    const files = EXPECTED.valid.find((row) => row.group === "discoverer")!.files;
    assert.deepEqual(playIssues(withLegacy(files, (_topic, lesson) => (lesson.archived = true))), []);
    assert.deepEqual(playIssues(withLegacy(files, (topic) => (topic.archived = true))), []);
  });

  test("SK-079: Discoverer dùng được sort_into_groups (không lỗi /play); Scientist chỉ có arrange_board (SK-080): sort_into_groups là play_type_not_allowed", () => {
    const sort = doc(EXPECTED.valid.find((row) => row.group === "explorer")!.files[1]!).data.play;
    const withSort = (group: string) => {
      const docs = EXPECTED.valid.find((row) => row.group === group)!.files.map(doc);
      (docs.find((d) => d.data.kind === "lesson")!.data as any).play = structuredClone(sort);
      return docs;
    };
    assert.deepEqual(playIssues(withSort("discoverer")).filter((issue) => issue.severity === "error"), []);
    const issues = playIssues(withSort("scientist")).filter((issue) => issue.severity === "error");
    assert.deepEqual(issues.filter((issue) => issue.code === "play_type_not_allowed"), [{ pointer: "/play/type", code: "play_type_not_allowed", severity: "error" }]);
  });
});

// SK-079: basket and card ranges per age group (rules.json authoring.sort_group_count, sort_item_count),
// the SK-071 basket codes at Discoverer, feedback length by max_words_en of the group.
describe("SK-079: sort_count, luật giỏ ở Discoverer", () => {
  const explorerFiles = EXPECTED.valid.find((row) => row.group === "explorer")!.files;
  const discovererFiles = EXPECTED.valid.find((row) => row.group === "discoverer")!.files;
  /** The Explorer fixture's sort block (2 baskets, 4 cards) in the lesson of `files`, edited. */
  const withSort = (files: string[], edit: (play: any) => void = () => {}) => {
    const docs = files.map(doc);
    const lesson = docs.find((d) => d.data.kind === "lesson")!.data as any;
    lesson.play = structuredClone(doc(explorerFiles[1]!).data.play);
    edit(lesson.play);
    return docs;
  };
  const addCards = (n: number) => (play: any) => {
    for (let i = 0; i < n; i++) play.items.push({ ...structuredClone(play.items[0]), key: `sort_extra_${i + 1}` });
  };
  const sortIssues = (docs: AgeDoc[], withRules = RULES_026) =>
    checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" })
      .filter((issue) => issue.pointer.startsWith("/play"))
      .map(({ pointer, code, severity }) => ({ pointer, code, severity }));
  const rulesWith = (group: string, edit: (authoring: any) => void) => {
    const copy = structuredClone(RULES_026) as any;
    edit(copy[group].authoring);
    return copy;
  };

  test("rules.json: Explorer 2–3 giỏ / 4–6 thẻ, Discoverer 2–3 / 4–8, Scientist không có khoá", () => {
    const authoring = (group: string) => (rules as any)[group].authoring;
    assert.deepEqual([authoring("explorer").sort_group_count, authoring("explorer").sort_item_count], [[2, 3], [4, 6]]);
    assert.deepEqual([authoring("discoverer").sort_group_count, authoring("discoverer").sort_item_count], [[2, 3], [4, 8]]);
    assert.equal(authoring("scientist").sort_item_count, undefined);
  });

  test("số thẻ ngoài sort_item_count: một lỗi sort_count ở /play/items (Explorer 4–6: 6 thẻ không báo; khoảng hẹp hơn thì báo)", () => {
    assert.deepEqual(sortIssues(withSort(explorerFiles, addCards(2))), []);
    const narrow = rulesWith("explorer", (a) => (a.sort_item_count = [4, 5]));
    assert.deepEqual(sortIssues(withSort(explorerFiles, addCards(2)), narrow), [{ pointer: "/play/items", code: "sort_count", severity: "error" }]);
    const message = checkAgeRules(withSort(explorerFiles, addCards(2)), narrow, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).find((issue) => issue.code === "sort_count")!.message;
    assert.equal(message, "sort_into_groups có 6 thẻ; nhóm explorer cần 4–5 (sort_item_count, SK-079)");
  });

  test("SK-079 mục B: content schema cho 4–8 thẻ; Discoverer 8 thẻ hợp lệ (schema và luật tuổi), 9 thẻ lỗi schema ở /play/items; Explorer 7 thẻ qua schema nhưng lỗi sort_count", () => {
    const schemaPointers = (docs: AgeDoc[]) => validateDocuments(docs.map((d) => ({ file: d.display, data: d.data }))).errors.map((error) => error.pointer);
    const cards = (docs: AgeDoc[]) => (docs.find((d) => d.data.kind === "lesson")!.data as any).play.items.length;
    const eight = withSort(discovererFiles, addCards(4));
    assert.equal(cards(eight), 8);
    assert.deepEqual(schemaPointers(eight), []);
    assert.deepEqual(sortIssues(eight), []);
    const nine = withSort(discovererFiles, addCards(5));
    assert.equal(cards(nine), 9);
    assert.deepEqual(schemaPointers(nine), ["/play/items"]);
    const seven = withSort(explorerFiles, addCards(3));
    assert.equal(cards(seven), 7);
    assert.deepEqual(schemaPointers(seven), []);
    assert.deepEqual(sortIssues(seven), [{ pointer: "/play/items", code: "sort_count", severity: "error" }]);
    const message = checkAgeRules(seven, RULES_026, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).find((issue) => issue.code === "sort_count")!.message;
    assert.equal(message, "sort_into_groups có 7 thẻ; nhóm explorer cần 4–6 (sort_item_count, SK-079)");
  });

  test("số giỏ ngoài sort_group_count: một lỗi sort_count ở /play/groups; thiếu khoá thì không kiểm (chỉ content schema)", () => {
    const three = rulesWith("discoverer", (a) => (a.sort_group_count = [3, 3]));
    assert.deepEqual(sortIssues(withSort(discovererFiles), three), [{ pointer: "/play/groups", code: "sort_count", severity: "error" }]);
    const none = rulesWith("discoverer", (a) => (delete a.sort_group_count, delete a.sort_item_count));
    assert.deepEqual(sortIssues(withSort(discovererFiles), none), []);
  });

  test("Discoverer: thẻ thiếu feedback, thẻ và giỏ thiếu ảnh, ảnh giỏ trùng ảnh thẻ: các mã sort_* của SK-071, như Explorer", () => {
    const docs = withSort(discovererFiles, (play) => {
      delete play.items[1].feedback;
      delete play.items[2].image;
      delete play.groups[1].image;
      play.groups[0].image.alt = structuredClone(play.items[0].image.alt);
    });
    assert.deepEqual(sortIssues(docs), [
      { pointer: "/play/groups/1", code: "sort_image_required", severity: "error" },
      { pointer: "/play/items/1", code: "sort_feedback_required", severity: "error" },
      { pointer: "/play/items/2", code: "sort_image_required", severity: "error" },
      { pointer: "/play/groups/0/image", code: "sort_image_reused", severity: "error" },
    ]);
    const message = checkAgeRules(docs, RULES_026, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json" }).find((issue) => issue.code === "sort_feedback_required")!.message;
    assert.match(message, /≤ 10 từ EN/);
  });

  test("feedback dài: age_words_en theo max_words_en của nhóm (Discoverer 10 từ: 10 không báo, 11 báo; Explorer 8)", () => {
    const feedback = (en: string) => (play: any) => (play.items[0].feedback = { en, vi: "Em nhìn lại nhé." });
    const words = (docs: AgeDoc[]) => sortIssues(docs).filter((issue) => issue.code === "age_words_en");
    const tenWords = "Look again at it and think hard where it lives.";
    const elevenWords = "Look again at it and think hard about where it lives.";
    assert.deepEqual([countWords(tenWords), countWords(elevenWords)], [10, 11]);
    assert.deepEqual(words(withSort(discovererFiles, feedback(tenWords))), []);
    assert.deepEqual(words(withSort(discovererFiles, feedback(elevenWords))), [{ pointer: "/play/items/0/feedback/en", code: "age_words_en", severity: "warning" }]);
    assert.deepEqual(words(withSort(explorerFiles, feedback(tenWords))), [{ pointer: "/play/items/0/feedback/en", code: "age_words_en", severity: "warning" }]);
  });
});

describe("fact_numbers: đơn vị viết liền chữ số (SK-076 tester dev lượt 2)", () => {
  const rule = FACT_NUMBER_RULES.discoverer!;
  const numbers = (text: string) => factNumbers(text).map((n) => [n.text, n.value]);

  test("bảng ca của tester: EN và VI, viết liền hay cách, đều ra số và đơn vị", () => {
    const en: [string, (string | number)[][], string[]][] = [
      ["Ice can sit many km above the sea.", [], ["km"]],
      ["The river runs 300km to the sea.", [["300", 300]], ["km"]],
      ["The river runs 300 km to the sea.", [["300", 300]], ["km"]],
      ["It can reach 100km/h.", [["100", 100]], ["km/h"]],
      ["It can reach 100 km/h.", [["100", 100]], ["km/h"]],
      ["Trucks drive 60mph on the road.", [["60", 60]], ["mph"]],
      ["Some trains run 3,000km in a week.", [["3,000", 3000]], ["km"]],
      ["The ship sails 2miles.", [["2", 2]], ["mile"]],
    ];
    for (const [text, wantNumbers, wantUnits] of en) {
      assert.deepEqual(numbers(text), wantNumbers, text);
      assert.deepEqual(factUnits(text, rule.units), wantUnits, text);
    }
    const vi: [string, (string | number)[][], string[]][] = [
      ["Băng có thể nằm cao nhiều km.", [], ["km"]],
      ["Sông dài 300 km ra biển.", [["300", 300]], ["km"]],
      ["Sông dài 300km ra biển.", [["300", 300]], ["km"]],
      // tester dev round 3: km/giờ is one unit, as km/h for EN.
      ["Gió thổi 100km/giờ.", [["100", 100]], ["km/giờ"]],
      ["Gió thổi 100 km/giờ.", [["100", 100]], ["km/giờ"]],
      ["Tàu đi 5dặm.", [["5", 5]], ["dặm"]],
    ];
    for (const [text, wantNumbers, wantUnits] of vi) {
      // factNumbers only reads EN in validate (SK-076 decision 9), but digits are the same in VI.
      assert.deepEqual(numbers(text), wantNumbers, text);
      assert.deepEqual(factUnitsVi(text, rule.unitsVi), wantUnits, text);
    }
  });

  test("không báo nhầm: chữ chứa đơn vị ('smile', 'skim', 'milestone', 'tons' trong 'buttons'), số thứ tự bằng chữ số", () => {
    assert.deepEqual(factUnits("A smile can skim past a milestone and two buttons.", rule.units), []);
    assert.deepEqual(factUnitsVi("Đi bộ thì mỏi chân.", rule.unitsVi), []);
    // "3rd", "21st" stay one token (not a number), as before; "5th" too.
    assert.deepEqual(numbers("The 3rd planet and the 21st day, the 5th moon."), []);
    // Plural s right after a digit unit, a unit and a digit both: one number, one unit.
    assert.deepEqual(numbers("Whales swim 5kms."), [["5", 5]]);
    assert.deepEqual(factUnits("Whales swim 5kms.", rule.units), ["km"]);
  });
});

describe("fact_numbers: đơn vị VI bằng EN (SK-076 tester dev lượt 3)", () => {
  test("mỗi đơn vị EN có bản VI; Explorer và Discoverer dùng chung một danh sách VI", () => {
    const enToVi: [string, string][] = [["ton", "tấn"], ["tonne", "tấn"], ["km", "km"], ["kilometre", "ki-lô-mét"], ["km/h", "km/giờ"], ["kph", "km/h"], ["mph", "dặm/giờ"], ["mile", "dặm"], ["°", "°"]];
    for (const group of ["explorer", "discoverer"]) {
      const rule = FACT_NUMBER_RULES[group]!;
      for (const [en, vi] of enToVi) {
        assert.ok(rule.units.includes(en), `${group} EN ${en}`);
        assert.ok(rule.unitsVi.includes(vi), `${group} VI ${vi}`);
      }
      assert.equal(rule.unitsVi, FACT_UNITS_VI);
    }
  });

  test("factUnitsVi: tấn, cây số, °; đơn vị có '/' là một đơn vị (không kèm km, dặm); 'tấn công' không phải tấn", () => {
    const cases: [string, string[]][] = [
      ["Con voi nặng 5 tấn.", ["tấn"]],
      ["Cá voi nặng hàng tấn.", ["tấn"]],
      ["Con voi nặng 5tấn.", ["tấn"]],
      ["Sư tử tấn công con mồi.", []],
      ["Gió thổi 100km/giờ.", ["km/giờ"]],
      ["Xe chạy 60 km/h.", ["km/h"]],
      ["Xe chạy 20 ki-lô-mét/giờ.", ["ki-lô-mét/giờ"]],
      ["Tàu chạy 30 dặm/giờ.", ["dặm/giờ"]],
      // Both kinds in one sentence: both are said.
      ["Đi 5 km rồi chạy 60 km/giờ.", ["km", "km/giờ"]],
      ["Nhà bà cách ba cây số.", ["cây số"]],
      ["Nước sôi ở 100°C.", ["°"]],
      ["Đi bộ thì mỏi chân, tấm thảm êm.", []],
    ];
    for (const [text, want] of cases) assert.deepEqual(factUnitsVi(text, FACT_UNITS_VI), want, text);
    // The same text twice: the cached patterns keep no state between calls.
    assert.deepEqual(factUnitsVi("Gió thổi 100 km/giờ.", FACT_UNITS_VI), ["km/giờ"]);
    assert.deepEqual(factUnitsVi("Gió thổi 100 km/giờ.", FACT_UNITS_VI), ["km/giờ"]);
  });

  test("factDegreesVi: 'độ' sau một con số (chữ số hoặc chữ); 'nhiệt độ', 'tốc độ', 'độ ẩm' thì không", () => {
    const cases: [string, string[]][] = [
      ["Nước sôi ở 100 độ.", ["100"]],
      ["Nước sôi ở 100độ.", ["100"]],
      ["Nước đóng băng ở không độ và sôi ở một trăm độ.", ["không", "một trăm"]],
      ["Trời lạnh thêm vài độ.", ["vài"]],
      ["Hôm nay ba mươi hai độ C.", ["ba mươi hai"]],
      ["Nhiệt độ và tốc độ gió thay đổi.", []],
      ["Mỗi năm độ ẩm lại tăng.", []],
      ["Núi có độ cao lớn.", []],
    ];
    for (const [text, want] of cases) assert.deepEqual(factDegreesVi(text), want, text);
  });
});

// SK-071 (tester 29/11): "Dùng lại hình `<key>` ở bài `<topic>/<lesson>`" whose lesson no longer has
// the key (content-editor dropped tray keys). legacy_tray_images (SK-078) still counts as there.
describe("image_reuse_target_missing: brief dùng lại hình của bài khác", () => {
  const files = EXPECTED.valid.find((row) => row.group === "discoverer")!.files;
  /** Topic + lesson 1 of the fixture + a lesson 2 (copy) whose q1 option 0 brief is `brief`. */
  const docsWith = (brief: string, edit?: (lesson1: any, lesson2: any, topic: any) => void) => {
    const [topic, lesson1] = files.map(doc);
    const lesson2 = { ...lesson1!, display: "02-bai-hai.json", data: structuredClone(lesson1!.data) } as AgeDoc & { text: string };
    Object.assign(lesson2.data, { slug: "bai-hai", order: 2 });
    (lesson2.data as any).quiz[0].options[0].image.brief = brief;
    edit?.(lesson1!.data, lesson2.data, topic!.data);
    return [topic!, lesson1!, lesson2];
  };
  const reuseIssues = (docs: AgeDoc[], options: { reuseLookup?: Parameters<typeof reuseLookupOf>[1] } = {}) =>
    checkAgeRules(docs, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "content/rules.json", ...options })
      // Only the brief under test (the fixture's own briefs point to topics that are not in the call).
      .filter((issue) => issue.code === "image_reuse_target_missing" && issue.file === "02-bai-hai.json" && issue.pointer === "/quiz/0/options/0/image/brief")
      .map(({ file, pointer, severity, message }) => ({ file, pointer, severity, message }));
  const at = { file: "02-bai-hai.json", pointer: "/quiz/0/options/0/image/brief", severity: "warning" };

  test("bài một còn khoá (ảnh Học, câu quiz, khay cũ legacy_tray_images): không cảnh báo", () => {
    const lesson1 = doc(files[1]!).data as any;
    assert.ok(lesson1.legacy_tray_images.includes("tray.tray_rice"));
    for (const key of ["explore_carb", "w2", "q1_orange", "tray_rice", "tray.tray_rice"]) {
      assert.deepEqual(reuseIssues(docsWith(`Dùng lại hình \`${key}\` ở bài \`an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi\`.`)), [], key);
    }
    assert.deepEqual(reuseIssues(docsWith("Dùng lại hình bát cơm của món tray_rice ở bài một")), []);
    assert.deepEqual(reuseIssues(docsWith("[sơ đồ ghép ảnh] Hai ảnh: cơm (`an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi/tray_rice`) và trứng (`explore_protein` ở bài `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi`).")), []);
  });

  test("khoá đã bỏ khỏi bài một: một cảnh báo ở brief của bài hai, nêu khoá và bài", () => {
    const issues = reuseIssues(docsWith("Dùng lại hình `tray_rice` ở bài `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi`.", (lesson1) => (lesson1.legacy_tray_images = lesson1.legacy_tray_images.filter((key: string) => key !== "tray.tray_rice"))));
    assert.equal(issues.length, 1);
    assert.deepEqual({ ...issues[0], message: undefined }, { ...at, message: undefined });
    assert.match(issues[0]!.message, /dùng lại hình `tray_rice` ở bài an-uong-lanh-manh\/thuc-an-cho-ta-nhung-gi, nhưng bài đó không còn hình này/);
    assert.deepEqual(reuseIssues(docsWith("Dùng lại hình `tray_gone` ở bài hai")).length, 0, "ở bài hai = chính bài này: checkBriefs lo");
    assert.equal(reuseIssues(docsWith("Dùng lại hình `tray_gone` ở bài một")).length, 1);
    assert.equal(reuseIssues(docsWith("[ảnh ghép] Ghép `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi/tray_gone` với `explore_carb` ở bài `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi`.")).length, 1);
  });

  test("bài đích không có trong lượt gọi (JSON): không kiểm; lookup báo không có bài: cảnh báo không có bài đó", () => {
    const brief = "Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`.";
    assert.deepEqual(reuseIssues(docsWith(brief)), []);
    const issues = reuseIssues(docsWith(brief), { reuseLookup: () => "missing" });
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /ở bài be-mat-trai-dat\/dat-va-nuoc-tren-trai-dat, nhưng không có bài đó/);
    assert.deepEqual(reuseIssues(docsWith(brief), { reuseLookup: () => ({ refs: [] }) }).length, 1);
  });

  test("bài hai lưu kho (ARCHIVED_SKIPS) hoặc luật tắt image_search_keywords: không cảnh báo", () => {
    const gone = "Dùng lại hình `tray_gone` ở bài `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi`.";
    assert.deepEqual(reuseIssues(docsWith(gone, (_l1, lesson2) => (lesson2.archived = true))), []);
    assert.equal(checkAgeRules(docsWith(gone), RULES_026, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).filter((issue) => issue.code === "image_reuse_target_missing").length, 0);
  });
});

// SK-080: arrange_board in ## Chơi and in the quiz (variants of content-schema: Discoverer row with
// arrows, quiz item 5 axis), checked with the real rules.json (wave-1 layouts, card counts, pictures).
describe("SK-080: arrange_board theo nhóm tuổi", () => {
  const VARIANTS = path.resolve(CLI_ROOT, "../../packages/content-schema/fixtures/variants");
  const topicFile = path.relative(CLI_ROOT, TOPIC_FILE);
  const docsOf = (variant: string, edit: (lesson: any, topic: any) => void = () => {}) => {
    const docs = [topicFile, path.relative(CLI_ROOT, path.join(VARIANTS, variant))].map(doc);
    edit(docs[1]!.data, docs[0]!.data);
    return docs;
  };
  const arrangeIssues = (docs: AgeDoc[], mode: "build" | "validate" = "validate", withRules = rules!) =>
    checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode, rulesDisplay: "content/rules.json" })
      .filter((issue) => issue.code.startsWith("arrange_") || issue.code === "format_not_rendered" || issue.code === "age_image_required" || issue.code === "age_format_not_allowed" || issue.code === "play_type_not_allowed")
      .map(({ pointer, code, severity }) => ({ pointer, code, severity }));
  const NOT_RENDERED_PLAY = { pointer: "/play/type", code: "format_not_rendered", severity: "warning" };
  const NOT_RENDERED_Q5 = { pointer: "/quiz/4/format", code: "format_not_rendered", severity: "warning" };

  test("bảng bản app: arrange_board từ 0.3.0 (Chơi mọi nhóm, câu Discoverer), câu Explorer null; dưới 0.3.0 validate cảnh báo, build báo lỗi", () => {
    assert.equal(firstAppVersion("arrange_board", "discoverer"), "0.3.0");
    assert.equal(firstAppVersion("arrange_board", "scientist"), "0.3.0");
    assert.equal(firstAppVersion("arrange_board", "explorer"), null);
    assert.equal(playFirstAppVersion("arrange_board", "explorer"), "0.3.0");
    assert.equal(playFirstAppVersion("arrange_board", "discoverer"), "0.3.0");
    assert.deepEqual(arrangeIssues(docsOf("play-arrange-board.json")), [NOT_RENDERED_PLAY]);
    assert.deepEqual(arrangeIssues(docsOf("play-arrange-board.json"), "build"), [{ ...NOT_RENDERED_PLAY, severity: "error" }]);
    assert.deepEqual(arrangeIssues(docsOf("quiz-arrange-board-axis.json")), [NOT_RENDERED_Q5]);
    assert.deepEqual(arrangeIssues(docsOf("quiz-arrange-board-axis.json"), "build", rules!).map((issue) => issue.severity), ["error"]);
    // --min-app-version 0.3.0: nothing.
    const at = (variant: string, minAppVersion: string) =>
      checkAgeRules(docsOf(variant), rules!, { minAppVersion, mode: "build", rulesDisplay: "x" }).filter((issue) => issue.code === "format_not_rendered");
    assert.deepEqual(at("play-arrange-board.json", "0.3.0"), []);
    assert.deepEqual(at("quiz-arrange-board-axis.json", "0.3.0"), []);
    assert.match(at("play-arrange-board.json", "0.2.0")[0]!.message, /^Chơi arrange_board chưa hiện được ở app 0\.2\.0: app vẽ được từ 0\.3\.0, cần --min-app-version 0\.3\.0 trở lên; app cũ sẽ bỏ bước Chơi$/);
  });

  test("arrange_layout_not_allowed: layout ngoài arrange_layouts của nhóm, ở Chơi và ở Quiz", () => {
    const narrow = structuredClone(rules!) as any;
    narrow.discoverer.authoring.arrange_layouts = ["cycle", "stack"];
    assert.deepEqual(arrangeIssues(docsOf("play-arrange-board.json"), "validate", narrow).filter((issue) => issue.code === "arrange_layout_not_allowed"), [{ pointer: "/play/layout", code: "arrange_layout_not_allowed", severity: "error" }]);
    assert.deepEqual(arrangeIssues(docsOf("quiz-arrange-board-axis.json"), "validate", narrow).filter((issue) => issue.code === "arrange_layout_not_allowed"), [{ pointer: "/quiz/4/layout", code: "arrange_layout_not_allowed", severity: "error" }]);
  });

  test("arrange_card_count: đếm thẻ bé phải đặt (trừ thẻ của ô mốc); Discoverer 3–6", () => {
    const counts = (docs: AgeDoc[]) => arrangeIssues(docs).filter((issue) => issue.code === "arrange_card_count");
    assert.deepEqual(counts(docsOf("play-arrange-board.json")), []); // 4 cards
    // Two fixed slots: 2 cards to place, under 3.
    const twoFixed = docsOf("play-arrange-board.json", (lesson) => (lesson.play.fixed = ["arrange_s1", "arrange_s4"]));
    assert.deepEqual(counts(twoFixed), [{ pointer: "/play/cards", code: "arrange_card_count", severity: "error" }]);
    const message = checkAgeRules(twoFixed, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).find((issue) => issue.code === "arrange_card_count")!.message;
    assert.equal(message, "arrange_board có 2 thẻ bé phải đặt (4 thẻ, 2 ở ô mốc); nhóm discoverer cần 3–6 (arrange_card_count, SK-080)");
    // A fixed key with no slot counts no card (tester 29/11: no undefined in the set).
    const withUnknown = docsOf("play-arrange-board.json", (lesson) => (lesson.play.fixed = ["arrange_s1", "arrange_s4", "arrange_s9"]));
    const unknownMessage = checkAgeRules(withUnknown, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).find((issue) => issue.code === "arrange_card_count")!.message;
    assert.equal(unknownMessage, "arrange_board có 2 thẻ bé phải đặt (4 thẻ, 2 ở ô mốc); nhóm discoverer cần 3–6 (arrange_card_count, SK-080)");
    // Quiz item with 3 cards is in range; Scientist needs 4–6.
    assert.deepEqual(counts(docsOf("quiz-arrange-board-axis.json")), []);
    const scientist = docsOf("quiz-arrange-board-axis.json", (_lesson, topic) => (topic.age_group = "scientist"));
    assert.deepEqual(counts(scientist), [{ pointer: "/quiz/4/cards", code: "arrange_card_count", severity: "error" }]);
  });

  test("ảnh thẻ (image_required arrange_card, Explorer và Discoverer) và feedback thẻ Chơi (arrange_feedback_required, trừ thẻ ô mốc)", () => {
    const docs = docsOf("play-arrange-board.json", (lesson) => {
      delete lesson.play.cards[1].image;
      delete lesson.play.cards[2].feedback;
      delete lesson.play.cards[0].feedback;
      lesson.play.fixed = ["arrange_s1"];
      lesson.play.cards.push({ key: "arrange_rice", label: { en: "Rice", vi: "Gạo" }, image: structuredClone(lesson.play.cards[3].image), feedback: structuredClone(lesson.play.cards[3].feedback) });
      lesson.play.slots.push({ key: "arrange_s5", answer: "arrange_rice" });
      delete lesson.play.arrows;
    });
    assert.deepEqual(arrangeIssues(docs).filter((issue) => issue.code !== "format_not_rendered"), [
      { pointer: "/play/cards/1", code: "age_image_required", severity: "error" },
      { pointer: "/play/cards/2", code: "arrange_feedback_required", severity: "error" },
    ]);
    const quiz = docsOf("quiz-arrange-board-axis.json", (lesson) => delete lesson.quiz[4].cards[0].image);
    assert.deepEqual(arrangeIssues(quiz).filter((issue) => issue.code !== "format_not_rendered"), [{ pointer: "/quiz/4/cards/0", code: "age_image_required", severity: "error" }]);
    // A quiz card needs no feedback (hint and explanation_* say it).
    assert.equal(arrangeIssues(docsOf("quiz-arrange-board-axis.json")).some((issue) => issue.code === "arrange_feedback_required"), false);
  });

  test("arrange_slot_count_explorer: Explorer axis > 4, cycle > 5, stack > 4 ô (gồm ô mốc) là cảnh báo; row và Discoverer không", () => {
    assert.deepEqual(EXPLORER_ARRANGE_MAX_SLOTS, { axis: 4, cycle: 5, stack: 4 });
    const slotWarnings = (docs: AgeDoc[]) => arrangeIssues(docs).filter((issue) => issue.code === "arrange_slot_count_explorer");
    // n slots (one card per slot), layout, age group.
    const board = (layout: string, n: number, group = "explorer", where: "play" | "quiz" = "play") =>
      docsOf(where === "play" ? "play-arrange-board.json" : "quiz-arrange-board-axis.json", (lesson, topic) => {
        topic.age_group = group;
        const target = where === "play" ? lesson.play : lesson.quiz[4];
        const card = target.cards[0];
        target.layout = layout;
        delete target.arrows;
        target.cards = Array.from({ length: n }, (_, i) => ({ ...structuredClone(card), key: `arrange_c${i + 1}` }));
        target.slots = Array.from({ length: n }, (_, i) => ({ key: `arrange_s${i + 1}`, answer: `arrange_c${i + 1}` }));
        target.fixed = layout === "cycle" ? ["arrange_s1"] : undefined;
        if (target.fixed === undefined) delete target.fixed;
      });
    const WARN = { pointer: "/play/slots", code: "arrange_slot_count_explorer", severity: "warning" };
    assert.deepEqual(slotWarnings(board("axis", 4)), []);
    assert.deepEqual(slotWarnings(board("axis", 5)), [WARN]);
    assert.deepEqual(slotWarnings(board("cycle", 5)), []);
    assert.deepEqual(slotWarnings(board("cycle", 6)), [WARN]); // the fixed slot counts as a place
    assert.deepEqual(slotWarnings(board("stack", 4)), []);
    assert.deepEqual(slotWarnings(board("stack", 5)), [WARN]);
    assert.deepEqual(slotWarnings(board("row", 6)), []); // row folds into a snake from 5 places
    assert.deepEqual(slotWarnings(board("axis", 5, "discoverer")), []);
    // Explorer quiz has no arrange_board (age_format_not_allowed stops the item first).
    assert.deepEqual(slotWarnings(board("axis", 5, "explorer", "quiz")), []);
    const message = checkAgeRules(board("cycle", 6), rules!, { minAppVersion: "0.3.0", mode: "build", rulesDisplay: "x" }).find((issue) => issue.code === "arrange_slot_count_explorer")!;
    assert.equal(message.severity, "warning"); // build does not stop on it
    assert.equal(message.message, "arrange_board layout cycle có 6 ô; Explorer nên ≤ 5 ô (ô nhỏ hơn vùng chạm 72 pt trên iPhone; designer/tester SK-080)");
  });

  test("arrange_layout_mismatch: thinking_tool và layout của Chơi / câu 5 lệch bảng (cảnh báo, đúng chỗ)", () => {
    const mismatch = (docs: AgeDoc[]) => arrangeIssues(docs).filter((issue) => issue.code === "arrange_layout_mismatch");
    assert.deepEqual(mismatch(docsOf("play-arrange-board.json")), []); // sequence + row
    const stack = docsOf("play-arrange-board.json", (lesson) => ((lesson.play.layout = "stack"), delete lesson.play.arrows));
    assert.deepEqual(mismatch(stack), [{ pointer: "/play/layout", code: "arrange_layout_mismatch", severity: "warning" }]);
    const message = checkAgeRules(stack, rules!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).find((issue) => issue.code === "arrange_layout_mismatch")!.message;
    assert.equal(message, "Chơi arrange_board layout stack lệch hình tư duy thinking_tool: sequence của bài (hình hợp: row; SK-080)");
    // Quiz item 5 axis: matches spectrum, not feedback_loop; no thinking_tool: nothing; open_field has no shape.
    const q5 = (tool: string | undefined) => docsOf("quiz-arrange-board-axis.json", (lesson) => (tool === undefined ? delete lesson.thinking_tool : (lesson.thinking_tool = tool)));
    assert.deepEqual(mismatch(q5("spectrum")), []);
    assert.deepEqual(mismatch(q5("feedback_loop")), [{ pointer: "/quiz/4/layout", code: "arrange_layout_mismatch", severity: "warning" }]);
    assert.deepEqual(mismatch(q5(undefined)), []);
    assert.deepEqual(mismatch(q5("open_field")), []);
    // sort_into_groups counts as groups: cluster fits, layer does not.
    const sort = doc(EXPECTED.valid.find((row) => row.group === "explorer")!.files[1]!).data.play;
    const withSort = (tool: string) => docsOf("play-arrange-board.json", (lesson) => ((lesson.play = structuredClone(sort)), (lesson.thinking_tool = tool)));
    assert.deepEqual(mismatch(withSort("cluster")), []);
    assert.deepEqual(mismatch(withSort("layer")), [{ pointer: "/play/type", code: "arrange_layout_mismatch", severity: "warning" }]);
  });

  test("Explorer: arrange_board chỉ ở Chơi (T12 (b), PM 29/11 chiều); Discoverer có ở Quiz và Chơi; Scientist chỉ có arrange_board ở Chơi", () => {
    for (const group of ["explorer", "discoverer", "scientist"]) assert.ok((rules as any)[group].authoring.play_types.includes("arrange_board"), group);
    assert.equal((rules as any).explorer.authoring.quiz_formats.includes("arrange_board"), false);
    for (const group of ["discoverer", "scientist"]) assert.ok((rules as any)[group].authoring.quiz_formats.includes("arrange_board"), group);
    assert.deepEqual((rules as any).scientist.authoring.play_types, ["arrange_board"]);
    // An Explorer arrange_board question is age_format_not_allowed (one line, no format_not_rendered).
    const explorerQ5 = docsOf("quiz-arrange-board-axis.json", (_lesson, topic) => (topic.age_group = "explorer")).map((d) => d);
    const codes = arrangeIssues(explorerQ5).filter((issue) => issue.pointer.startsWith("/quiz/4")).map((issue) => issue.code);
    assert.ok(codes.includes("age_format_not_allowed"), JSON.stringify(codes));
    assert.equal(codes.includes("format_not_rendered"), false);
  });
});

describe("cover_image_unknown và lesson_order_duplicate (topic-lessons-spec 2.5)", () => {
  const docs = () => LESSON1.map(doc);
  const codes = (list: AgeDoc[], code: string) => checkAgeRules(list, rules!, { minAppVersion: "0.3.0", mode: "validate", rulesDisplay: "x" }).filter((issue) => issue.code === code);

  test("cover_image: khoá hình có trong bài thì không báo; khoá lạ, khoá ngắn, khoá khay cũ thì lỗi ở /cover_image, có gợi ý", () => {
    const withCover = (key: string) => {
      const list = docs();
      list[1]!.data.cover_image = { image_key: key };
      return codes(list, "cover_image_unknown");
    };
    assert.deepEqual(codes(docs(), "cover_image_unknown"), []);
    assert.deepEqual(withCover("learn.explore.explore_carb"), []);
    assert.deepEqual(withCover("w2"), []);
    const short = withCover("explore_carb");
    assert.deepEqual(short.map(({ pointer, severity }) => [pointer, severity]), [["/cover_image", "error"]]);
    assert.match(short[0]!.message, /^cover_image: explore_carb: bài không có hình mang khoá này \(có phải learn\.explore\.explore_carb\?\); dùng khoá hình như trong file chọn ảnh/);
    assert.equal(withCover("learn.explore.explore_moon").length, 1);
    // SK-078: a picture of the dropped tray is not in the pack.
    const tray = docs();
    tray[1]!.data.legacy_tray_images = ["tray.tray_rice"];
    tray[1]!.data.cover_image = { image_key: "tray.tray_rice" };
    const legacy = codes(tray, "cover_image_unknown");
    assert.equal(legacy.length, 1);
    assert.match(legacy[0]!.message, /khay cũ đã bỏ/);
  });

  test("cover_image_alt_missing (SK-118): hình bìa có alt en+vi thì không báo; thiếu hoặc rỗng một trong hai thì lỗi ở /cover_image", () => {
    const run = (edit: (image: Record<string, any>) => void) => {
      const list = docs();
      list[1]!.data.cover_image = { image_key: "learn.explore.explore_carb" };
      const ref = imageRefs("lesson", list[1]!.data).find((r) => r.key === "learn.explore.explore_carb")!;
      edit(ref.image as Record<string, any>);
      return codes(list, "cover_image_alt_missing");
    };
    assert.deepEqual(run(() => {}), []);
    const noVi = run((image) => (image.alt.vi = "  "));
    assert.deepEqual(noVi.map(({ pointer, severity }) => [pointer, severity]), [["/cover_image", "error"]]);
    assert.match(noVi[0]!.message, /thiếu alt\.vi;/);
    assert.match(run((image) => (image.alt.en = ""))[0]!.message, /thiếu alt\.en;/);
    assert.match(run((image) => (image.alt = { en: "", vi: "" }))[0]!.message, /thiếu alt\.en và alt\.vi;/);
    // No cover_image: nothing to report, even if the picture has no alt.
    assert.deepEqual(codes(docs(), "cover_image_alt_missing"), []);
  });

  test("order trùng trong chủ đề: lỗi ở /order của cả hai bài; bài lưu kho không tính; chủ đề khác không tính", () => {
    const twin = (edit: (lesson: Record<string, any>) => void = () => {}) => {
      const list = docs();
      const copy = structuredClone(list[1]!);
      copy.display = "twin.json";
      copy.data.id = "00000000-0000-4000-8000-0000000000aa";
      copy.data.slug = "ban-sao";
      edit(copy.data);
      return [...list, copy];
    };
    const both = codes(twin(), "lesson_order_duplicate");
    assert.deepEqual(both.map(({ file, pointer, severity }) => [path.basename(file), pointer, severity]), [
      [path.basename(LESSON1[1]!), "/order", "error"],
      ["twin.json", "/order", "error"],
    ]);
    assert.match(both[1]!.message, /^order 1 trùng với bài thuc-an-cho-ta-nhung-gi cùng chủ đề \(không tính bài lưu kho\)/);
    assert.deepEqual(codes(twin((lesson) => (lesson.archived = true)), "lesson_order_duplicate"), []);
    assert.deepEqual(codes(twin((lesson) => (lesson.order = 2)), "lesson_order_duplicate"), []);
    assert.deepEqual(codes(twin((lesson) => (lesson.topic_id = "00000000-0000-4000-8000-0000000000bb")), "lesson_order_duplicate"), []);
  });
});

// SK-116 (designer spec S2, pm 05/12): card names of arrange_board and the Chơi bubble, by characters
// (Unicode after NFC, spaces and punctuation included), with the real rules.json; warnings for now.
describe("SK-116: độ dài tên thẻ arrange_board và lời màn Chơi", () => {
  const VARIANTS = path.resolve(CLI_ROOT, "../../packages/content-schema/fixtures/variants");
  const SK116_CODES = new Set(["arrange_label_long", "arrange_word_long", "play_message_long"]);
  const docsOf = (variant: string, edit: (lesson: any, topic: any) => void = () => {}) => {
    const docs = [path.relative(CLI_ROOT, TOPIC_FILE), path.relative(CLI_ROOT, path.join(VARIANTS, variant))].map(doc);
    edit(docs[1]!.data, docs[0]!.data);
    return docs;
  };
  const sk116 = (docs: AgeDoc[], mode: "build" | "validate" = "validate") =>
    checkAgeRules(docs, rules!, { minAppVersion: "0.4.0", mode, rulesDisplay: "content/rules.json" }).filter((issue) => SK116_CODES.has(issue.code));
  const brief = (issues: Issue[]) => issues.map(({ pointer, code, severity }) => ({ pointer, code, severity }));

  test("biến thể hợp lệ (nhãn ngắn, lời ngắn) không có cảnh báo nào", () => {
    assert.deepEqual(sk116(docsOf("play-arrange-board.json")), []);
    assert.deepEqual(sk116(docsOf("quiz-arrange-board-axis.json")), []);
  });

  test("arrange_label_long: EN > 22 hoặc VI > 21 ký tự (đúng ngưỡng thì không báo), một dòng mỗi thẻ, Chơi và Quiz, thẻ ô mốc cũng tính", () => {
    const docs = docsOf("play-arrange-board.json", (lesson) => {
      lesson.play.cards[0].label = { en: "A".repeat(22), vi: "Ă".repeat(21) }; // at the limit
      lesson.play.cards[1].label = { en: "Mouse: dozens a year!!", vi: "Chuột: vài chục con một năm" }; // en 22, vi 27
      lesson.play.cards[2].label = { en: "Elephant: one every four years", vi: "Voi: bốn năm một con" }; // en 30, vi 20
      lesson.play.cards[3].label = { en: "Albatross: one every two years", vi: "Hải âu lớn: hai năm một con" }; // both over
      lesson.play.fixed = ["arrange_s4"];
    });
    const issues = sk116(docs).filter((issue) => issue.code === "arrange_label_long");
    assert.deepEqual(brief(issues), [
      { pointer: "/play/cards/1/label", code: "arrange_label_long", severity: "warning" },
      { pointer: "/play/cards/2/label", code: "arrange_label_long", severity: "warning" },
      { pointer: "/play/cards/3/label", code: "arrange_label_long", severity: "warning" },
    ]);
    assert.equal(issues[2]!.message, 'arrange_bowl: label.en 30 > 22, label.vi 27 > 21 ký tự (tên thẻ cắt "…" trên iPhone; nhóm discoverer, arrange_label_max_chars, SK-116); rút còn tên + một ý ngắn, chi tiết sang feedback');
    // Characters after NFC: a decomposed "ế" counts as one.
    const nfd = docsOf("play-arrange-board.json", (lesson) => (lesson.play.cards[0].label = { en: "Seeds", vi: "Hạt giống nảy mầm nhanh".normalize("NFD") })); // 23 after NFC
    assert.deepEqual(brief(sk116(nfd)), [{ pointer: "/play/cards/0/label", code: "arrange_label_long", severity: "warning" }]);
    const fitsNfc = docsOf("play-arrange-board.json", (lesson) => (lesson.play.cards[0].label = { en: "Seeds", vi: "Hạt giống nảy mầm".normalize("NFD") })); // 17 after NFC
    assert.deepEqual(sk116(fitsNfc), []);
    // Quiz item, and build does not stop on it (Discoverer: 22 / 21).
    const quiz = docsOf("quiz-arrange-board-axis.json", (lesson) => {
      lesson.quiz[4].cards[0].label = { en: "Water from the tap at home", vi: "Nước" };
    });
    assert.deepEqual(brief(sk116(quiz, "build")), [{ pointer: "/quiz/4/cards/0/label", code: "arrange_label_long", severity: "warning" }]);
  });

  test("SK-167: Scientist arrange_label_max_chars EN 44 / VI 48 (đo thật: dài nhất hiện trọn EN 42 / VI 46); Discoverer vẫn 22 / 21", () => {
    const fill = (n: number, ch: string) => (ch.repeat(4) + " ").repeat(n).slice(0, n - 1) + ch; // words of 4, exactly n characters, no long word
    const label = (group: string, en: string, vi: string) =>
      docsOf("quiz-arrange-board-axis.json", (lesson, topic) => {
        topic.age_group = group;
        lesson.quiz[4].cards[0].label = { en, vi };
      });
    // The longest names the SK116 scan showed whole on iPhone 16 are fine, and so is the ceiling itself.
    assert.deepEqual(sk116(label("scientist", fill(42, "a"), fill(46, "ă")), "build"), []);
    assert.deepEqual(sk116(label("scientist", fill(44, "a"), fill(48, "ă")), "build"), []);
    // One character over, either language.
    const over = sk116(label("scientist", fill(45, "a"), fill(48, "ă")), "build");
    assert.deepEqual(brief(over), [{ pointer: "/quiz/4/cards/0/label", code: "arrange_label_long", severity: "warning" }]);
    assert.match(over[0]!.message, /^q5_water: label\.en 45 > 44 ký tự .*nhóm scientist/);
    assert.match(sk116(label("scientist", fill(44, "a"), fill(49, "ă")), "build")[0]!.message, /label\.vi 49 > 48 ký tự/);
    // A 26-character name was over the old Scientist limit (22), now fits; Discoverer still flags it.
    assert.deepEqual(sk116(label("scientist", "Water from the tap at home", "Nước"), "build"), []);
    assert.equal(sk116(label("discoverer", "Water from the tap at home", "Nước"), "build").length, 1);
  });

  test("arrange_word_long: từ EN > 10 ký tự (tách theo dấu cách và sau gạch nối; dấu câu dính từ tính vào)", () => {
    const withLabel = (en: string) => sk116(docsOf("play-arrange-board.json", (lesson) => (lesson.play.cards[0].label = { en, vi: "Thẻ" })));
    assert.deepEqual(withLabel("Sedimentary"), [
      { file: path.relative(CLI_ROOT, path.join(VARIANTS, "play-arrange-board.json")), pointer: "/play/cards/0/label/en", code: "arrange_word_long", severity: "warning", message: 'arrange_seed: từ EN "Sedimentary" 11 > 10 ký tự (gãy giữa từ trên mặt thẻ; arrange_label_max_word_chars_en, SK-116)' },
    ]);
    assert.deepEqual(withLabel("Albatross:"), []); // 10 with the colon
    assert.equal(withLabel("Albatrosses:")[0]!.message.includes('"Albatrosses:" 12'), true);
    assert.deepEqual(withLabel("Brush-turkey"), []); // breaks after the hyphen: "Brush-" 6, "turkey" 6
    assert.deepEqual(withLabel("Rice, then cooked rice"), []);
    // A label both too long and with a long word: one line per code.
    assert.deepEqual(withLabel("A metamorphic rock forms").map((issue) => issue.code), ["arrange_label_long", "arrange_word_long"]);
    assert.deepEqual(labelWords("Brush-turkey  lays eggs:"), ["Brush-", "turkey", "lays", "eggs:"]);
  });

  test("play_message_long: messages.* và feedback thẻ của Chơi, Discoverer/Scientist EN 78 / VI 100, Explorer 66 / 80; Quiz không tính", () => {
    const long = (n: number) => "a".repeat(n);
    const docs = docsOf("play-arrange-board.json", (lesson) => {
      lesson.play.messages.start = { en: long(78), vi: long(100) }; // at the limit
      lesson.play.messages.done = { en: long(79), vi: "Giỏi quá!" };
      lesson.play.cards[2].feedback = { en: "Short.", vi: long(101) };
    });
    assert.deepEqual(brief(sk116(docs)), [
      { pointer: "/play/messages/done/en", code: "play_message_long", severity: "warning" },
    ]);
    assert.equal(sk116(docs)[0]!.message, "messages.done.en 79 > 78 ký tự (bong bóng lời màn Chơi; nhóm discoverer, play_message_max_chars, SK-116)");
    // SK-166 (âm): Discoverer/Scientist chơi arrange_board kiểu check_all, feedback thẻ chỉ phát loa, không tính (kể cả khi rules thiếu khoá arrange_mode).
    const feedbackOnly = (group: string) => docsOf("play-arrange-board.json", (lesson, topic) => {
      topic.age_group = group;
      lesson.play.cards[2].feedback = { en: "Short.", vi: long(101) };
    });
    assert.deepEqual(sk116(feedbackOnly("discoverer")), []);
    assert.deepEqual(sk116(feedbackOnly("scientist")), []);
    // SK-166 (dương): Explorer chơi one_slot_at_a_time, feedback thẻ hiện trong bong bóng nên vẫn tính.
    const explorerFeedback = sk116(feedbackOnly("explorer"));
    assert.deepEqual(brief(explorerFeedback), [{ pointer: "/play/cards/2/feedback/vi", code: "play_message_long", severity: "warning" }]);
    assert.equal(explorerFeedback[0]!.message, "arrange_grain feedback.vi 101 > 80 ký tự (bong bóng lời màn Chơi; nhóm explorer, play_message_max_chars, SK-116)");
    // Explorer: tighter bubble (66 / 80); card names are not checked (Explorer cards show no name).
    const explorer = docsOf("play-arrange-board.json", (lesson, topic) => {
      topic.age_group = "explorer";
      lesson.play.messages.start = { en: long(67), vi: long(80) };
      lesson.play.cards[0].label = { en: "Albatross: one every two years", vi: "Hải âu lớn: hai năm một con" };
    });
    assert.deepEqual(brief(sk116(explorer)), [{ pointer: "/play/messages/start/en", code: "play_message_long", severity: "warning" }]);
    // sort_into_groups (Explorer valid fixture): item feedback counts too.
    const sortFiles = EXPECTED.valid.find((row) => row.group === "explorer")!.files;
    const sortDocs = sortFiles.map(doc);
    (sortDocs[1]!.data.play as any).items[0].feedback = { en: long(70), vi: "Ngắn." };
    assert.deepEqual(brief(sk116(sortDocs)), [{ pointer: "/play/items/0/feedback/en", code: "play_message_long", severity: "warning" }]);
    // Quiz explanations are not the Chơi bubble.
    const quiz = docsOf("quiz-arrange-board-axis.json", (lesson) => (lesson.quiz[4].explanation_correct = { en: long(120), vi: long(150) }));
    assert.deepEqual(sk116(quiz), []);
  });

  test("thiếu khoá trong rules.json thì không kiểm (mọi nhóm)", () => {
    const loose = structuredClone(rules!) as any;
    for (const group of ["explorer", "discoverer", "scientist"]) {
      delete loose[group].authoring.arrange_label_max_chars;
      delete loose[group].authoring.arrange_label_max_word_chars_en;
      delete loose[group].authoring.play_message_max_chars;
    }
    const docs = docsOf("play-arrange-board.json", (lesson) => {
      lesson.play.cards[0].label = { en: "Albatross: one every two years", vi: "Hải âu lớn: hai năm một con" };
      lesson.play.messages.done = { en: "a".repeat(200), vi: "Giỏi quá!" };
    });
    assert.deepEqual(checkAgeRules(docs, loose, { minAppVersion: "0.4.0", mode: "validate", rulesDisplay: "x" }).filter((issue) => SK116_CODES.has(issue.code)), []);
  });
});

describe("SK-174: cảnh báo nhịp quiz quiz_hard_run, quiz_last_item_hardest (mặc định tắt)", () => {
  const topicData = JSON.parse(readFileSync(TOPIC_FILE, "utf8"));
  const lessonData = JSON.parse(readFileSync(LESSON_FILE, "utf8"));
  const PACING = new Set(["quiz_hard_run", "quiz_last_item_hardest"]);
  const withAuthoring = (extra: Record<string, unknown>) => {
    const copy = structuredClone(rules!) as any;
    Object.assign(copy.discoverer.authoring, extra);
    return copy as typeof rules;
  };
  /** Pacing issues of a discoverer lesson whose six quiz items have these DOK levels. */
  const pacing = (doks: number[], extra: Record<string, unknown>, archived = false) => {
    const lesson = structuredClone(lessonData);
    lesson.quiz.forEach((item: { dok: number }, i: number) => (item.dok = doks[i]!));
    if (archived) lesson.archived = true;
    const docs = [{ display: "topic.json", data: topicData }, { display: "01.json", data: lesson }] as AgeDoc[];
    return checkAgeRules(docs, withAuthoring(extra)!, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).filter((issue) => PACING.has(issue.code));
  };
  const at = (issues: Issue[]) => issues.map(({ pointer, code }) => `${code} ${pointer}`);

  test("hai mã mức cảnh báo", () => {
    assert.equal(ISSUE_LEVELS.quiz_hard_run, "warning");
    assert.equal(ISSUE_LEVELS.quiz_last_item_hardest, "warning");
  });

  test("thiếu tham số thì không báo, kể cả DOK 1,2,2,2,2,3", () => {
    assert.deepEqual(pacing([1, 2, 2, 2, 2, 3], {}), []);
    assert.deepEqual(pacing([1, 2, 2, 2, 2, 3], { last_item_not_hardest: false }), []);
  });

  test("max_consecutive_hard = 2: 1,2,2,1,3,2 không báo; 1,1,2,2,2,3 báo một dòng ở /quiz/4/dok", () => {
    assert.deepEqual(pacing([1, 2, 2, 1, 3, 2], { max_consecutive_hard: 2 }), []);
    const issues = pacing([1, 1, 2, 2, 2, 3], { max_consecutive_hard: 2 });
    assert.deepEqual(at(issues), ["quiz_hard_run /quiz/4/dok"]);
    assert.equal(issues[0]!.severity, "warning");
    assert.match(issues[0]!.message, /2,2,2,3/);
    assert.match(issues[0]!.message, /tối đa 2/);
  });

  test("max_consecutive_hard = 1: 1,2,2,1,2,2 báo hai dòng, mỗi dãy một dòng", () => {
    assert.deepEqual(at(pacing([1, 2, 2, 1, 2, 2], { max_consecutive_hard: 1 })), ["quiz_hard_run /quiz/2/dok", "quiz_hard_run /quiz/5/dok"]);
  });

  test("last_item_not_hardest = true", () => {
    assert.deepEqual(at(pacing([1, 1, 2, 2, 2, 3], { last_item_not_hardest: true })), ["quiz_last_item_hardest /quiz/5/dok"]);
    assert.deepEqual(pacing([1, 2, 3, 2, 2, 1], { last_item_not_hardest: true }), []);
    assert.deepEqual(pacing([1, 1, 1, 1, 1, 1], { last_item_not_hardest: true }), []);
    assert.deepEqual(at(pacing([1, 3, 2, 2, 2, 3], { last_item_not_hardest: true })), ["quiz_last_item_hardest /quiz/5/dok"]);
  });

  test("bài archived: true không báo", () => {
    assert.deepEqual(pacing([1, 1, 2, 2, 2, 3], { max_consecutive_hard: 1, last_item_not_hardest: true }, true), []);
    assert.equal(at(pacing([1, 1, 2, 2, 2, 3], { max_consecutive_hard: 1, last_item_not_hardest: true })).length, 2);
  });

  test("rules.schema.json từ chối max_consecutive_hard: 0 và last_item_not_hardest: \"yes\"", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "rules-pacing-"));
    try {
      const file = path.join(dir, "rules.json");
      const bad: [Record<string, unknown>, RegExp][] = [
        [{ max_consecutive_hard: 0 }, /max_consecutive_hard/],
        [{ last_item_not_hardest: "yes" }, /last_item_not_hardest/],
      ];
      for (const [extra, pointer] of bad) {
        writeFileSync(file, JSON.stringify(withAuthoring(extra)));
        const { errors } = loadRules(file);
        assert.ok(errors.some((error) => pointer.test(error.pointer)), `${JSON.stringify(extra)}: ${JSON.stringify(errors)}`);
      }
      writeFileSync(file, JSON.stringify(withAuthoring({ max_consecutive_hard: 2, last_item_not_hardest: true })));
      assert.deepEqual(loadRules(file).errors, []);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("validate trên content/ với rules bật cả hai: có hai mã, vẫn exit 0; rules thật không có dòng nào", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "rules-pacing-cli-"));
    try {
      const file = path.join(dir, "rules.json");
      const on = structuredClone(rules!) as any;
      Object.assign(on.explorer.authoring, { max_consecutive_hard: 1, last_item_not_hardest: true });
      writeFileSync(file, JSON.stringify(on));
      const content = path.resolve(CLI_ROOT, "../../content");
      const enabled = run("validate", content, "--rules", file);
      assert.equal(enabled.status, 0, enabled.err);
      assert.ok(enabled.lines.some((line) => line.includes("[quiz_hard_run]")));
      assert.ok(enabled.lines.some((line) => line.includes("[quiz_last_item_hardest]")));
      const real = run("validate", content);
      assert.equal(real.status, 0, real.err);
      assert.ok(!real.lines.some((line) => line.includes("[quiz_hard_run]") || line.includes("[quiz_last_item_hardest]")));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("SK-175: choice_alt_missing, choice_alt_duplicate, choice_alt_reveals_prompt (alt thẻ lựa chọn Explorer)", () => {
  const topicData = JSON.parse(readFileSync(path.join(FIXTURES, "valid", "explorer", "fixture-explorer", "topic.json"), "utf8"));
  const lessonData = JSON.parse(readFileSync(path.join(FIXTURES, "valid", "explorer", "fixture-explorer", "01-fixture-explorer-lesson.json"), "utf8"));
  const CODES = new Set(["choice_alt_missing", "choice_alt_duplicate", "choice_alt_reveals_prompt"]);
  type Opt = { key: string; correct: boolean; en: string | null; vi: string | null };
  const opt = (key: string, correct: boolean, en: string | null, vi: string | null): Opt => ({ key, correct, en, vi });
  /** Issues of one explorer lesson whose quiz[0] is a single_choice with this prompt and these options. */
  const alts = (prompt: { en: string; vi: string }, options: Opt[], extra: { group?: string; archived?: boolean; format?: string; section?: "quiz" | "warmup"; words?: { en: string[]; vi: string[] } | null } = {}) => {
    const lesson = structuredClone(lessonData);
    const item = lesson[extra.section ?? "quiz"][0];
    item.format = extra.format ?? "single_choice";
    item.prompt = prompt;
    item.options = options.map((o) => ({
      key: o.key,
      label: { en: o.key, vi: o.key },
      image: { alt: { ...(o.en === null ? {} : { en: o.en }), ...(o.vi === null ? {} : { vi: o.vi }) } },
      correct: o.correct,
    }));
    if (extra.archived) lesson.archived = true;
    const topic = structuredClone(topicData);
    topic.age_group = extra.group ?? "explorer";
    const withRules = structuredClone(rules!) as any;
    if (extra.words === null) delete withRules.explorer.authoring.choice_alt_function_words;
    else if (extra.words) withRules.explorer.authoring.choice_alt_function_words = extra.words;
    const docs = [{ display: "topic.json", data: topic }, { display: "01.json", data: lesson }] as AgeDoc[];
    return checkAgeRules(docs, withRules, { minAppVersion: "0.1.0", mode: "validate", rulesDisplay: "x" }).filter((issue) => CODES.has(issue.code));
  };
  const at = (issues: Issue[]) => issues.map(({ pointer, code }) => `${code} ${pointer}`);
  // "Con nào là chim?" (SK-054): the right alt says "chim", the wrong ones do not.
  const BIRD = { en: "Which one is a bird?", vi: "Con nào là chim?" };
  const bird = (right: Opt) => [right, opt("q1_cat", false, "A cat sleeping on a sofa", "Mèo ngủ trên ghế"), opt("q1_cow", false, "A cow eating grass", "Bò ăn cỏ")];

  test("ba mã mức cảnh báo; rules.json thật có danh sách từ chức năng EN và VI cho Explorer, nhóm khác không", () => {
    for (const code of CODES) assert.equal(ISSUE_LEVELS[code as keyof typeof ISSUE_LEVELS], "warning");
    const authoring = (group: string) => (rules as any)[group].authoring.choice_alt_function_words;
    assert.ok(authoring("explorer").en.includes("the") && authoring("explorer").vi.includes("con"));
    assert.equal(authoring("discoverer"), undefined);
    assert.equal(authoring("scientist"), undefined);
  });

  test("alt đáp án đúng nói lại chữ của prompt thì báo, đúng chỗ alt.vi; alt tả điều nhìn thấy thì không", () => {
    const issues = alts(BIRD, bird(opt("q1_penguin", true, "A penguin standing on a rock", "Chim cánh cụt đứng trên tảng đá")));
    assert.deepEqual(at(issues), ["choice_alt_reveals_prompt /quiz/0/options/0/image/alt/vi"]);
    assert.equal(issues[0]!.severity, "warning");
    assert.match(issues[0]!.message, /"chim"/);
    assert.deepEqual(alts(BIRD, bird(opt("q1_penguin", true, "A penguin standing on a rock", "Cánh cụt đứng trên tảng đá"))), []);
  });

  test("EN: cắt đuôi -s, -es, -ing, -ies; báo ở alt.en; Khởi động cũng được kiểm", () => {
    const prompt = { en: "Which one is flying?", vi: "Con nào đang bay?" };
    const right = (en: string) => [opt("w1_a", true, en, "Có đôi cánh to"), opt("w1_b", false, "A cat on a sofa", "Mèo trên ghế"), opt("w1_c", false, "A cow eating grass", "Bò ăn cỏ")];
    assert.deepEqual(at(alts(prompt, right("A kite high above the trees"), { section: "warmup" })), []);
    assert.deepEqual(at(alts(prompt, right("A kite that flies above the trees"), { section: "warmup" })), ["choice_alt_reveals_prompt /warmup/0/options/0/image/alt/en"]);
    assert.deepEqual(at(alts({ en: "Which one has berries?", vi: "Con nào có quả?" }, right("A bush full of berry"))), ["choice_alt_reveals_prompt /quiz/0/options/0/image/alt/en"]);
    assert.deepEqual(at(alts({ en: "Which one is running?", vi: "Con nào chạy?" }, right("A dog is run fast"))), []);
  });

  test("từ của prompt nằm cả ở alt lựa chọn sai thì không báo; chỉ lựa chọn sai có từ đó thì không báo", () => {
    const both = [opt("q1_a", true, "A penguin and a bird", "Chim cánh cụt"), opt("q1_b", false, "A bird on a roof", "Chim đậu trên mái nhà"), opt("q1_c", false, "A cow eating grass", "Bò ăn cỏ")];
    assert.deepEqual(alts(BIRD, both), []);
    const onlyWrong = [opt("q1_a", true, "A penguin standing on a rock", "Cánh cụt đứng trên tảng đá"), opt("q1_b", false, "A bird on a roof", "Chim đậu trên mái nhà"), opt("q1_c", false, "A cow eating grass", "Bò ăn cỏ")];
    assert.deepEqual(alts(BIRD, onlyWrong), []);
  });

  test("từ chức năng trong rules.json thì không báo; bỏ khỏi danh sách thì báo (danh sách quyết định)", () => {
    const prompt = { en: "Which part is for thinking?", vi: "Bộ phận nào để nghĩ?" };
    const options = [opt("q1_brain", true, "A pink wrinkled organ", "Bộ não màu hồng"), opt("q1_leg", false, "A leg of a runner", "Chân người chạy"), opt("q1_eye", false, "An eye open wide", "Mắt mở to")];
    assert.deepEqual(alts(prompt, options), []);
    assert.deepEqual(at(alts(prompt, options, { words: { en: ["the"], vi: ["nào"] } })), ["choice_alt_reveals_prompt /quiz/0/options/0/image/alt/vi"]);
    // Without the list in rules.json none of the three codes is checked.
    assert.deepEqual(alts(BIRD, bird(opt("q1_penguin", true, "A bird on a rock", "Chim cánh cụt")), { words: null }), []);
  });

  test("alt trùng nhau trong một câu: báo cả hai lựa chọn, EN và VI riêng, bỏ qua hoa thường và dấu chấm cuối", () => {
    const options = [opt("q1_a", true, "A small animal", "Con vật bé"), opt("q1_b", false, "a  small   animal.", "Con vật nhỏ"), opt("q1_c", false, "A cow eating grass", "Bò ăn cỏ")];
    assert.deepEqual(at(alts({ en: "Which one is big?", vi: "Con nào to?" }, options)), ["choice_alt_duplicate /quiz/0/options/0/image/alt/en", "choice_alt_duplicate /quiz/0/options/1/image/alt/en"]);
  });

  test("rỗng alt.en / alt.vi (content-schema đã đòi có khoá): choice_alt_missing đúng chỗ, không kèm báo trùng", () => {
    const options = [opt("q1_a", true, "", "Cánh cụt đứng trên đá"), opt("q1_b", false, "A cat on a sofa", "   "), opt("q1_c", false, "A cow eating grass", "Bò ăn cỏ")];
    assert.deepEqual(at(alts({ en: "Which one is big?", vi: "Con nào to?" }, options)), ["choice_alt_missing /quiz/0/options/0/image/alt/en", "choice_alt_missing /quiz/0/options/1/image/alt/vi"]);
  });

  test("Discoverer cùng dữ liệu, bài lưu kho, format khác single_choice: không báo", () => {
    const right = opt("q1_penguin", true, "A bird standing on a rock", "Chim cánh cụt đứng trên tảng đá");
    assert.equal(alts(BIRD, bird(right)).length, 2);
    assert.deepEqual(alts(BIRD, bird(right), { group: "discoverer" }), []);
    assert.deepEqual(alts(BIRD, bird(right), { archived: true }), []);
    assert.deepEqual(alts(BIRD, bird(right), { format: "order_sequence" }), []);
  });

  test("rules.schema.json: choice_alt_function_words cần en và vi là mảng chuỗi", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "rules-alt-"));
    try {
      const file = path.join(dir, "rules.json");
      for (const bad of [{ en: ["a"] }, { en: ["a"], vi: "con" }, { en: [""], vi: [] }]) {
        const copy = structuredClone(rules!) as any;
        copy.explorer.authoring.choice_alt_function_words = bad;
        writeFileSync(file, JSON.stringify(copy));
        assert.ok(loadRules(file).errors.some((error) => /choice_alt_function_words/.test(error.pointer)), JSON.stringify(bad));
      }
      writeFileSync(file, JSON.stringify(rules));
      assert.deepEqual(loadRules(file).errors, []);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("SK-175: stemEn gộp số ít và số nhiều", () => {
  test("các dạng thường gặp", () => {
    const same = [["leaves", "leaf"], ["houses", "house"], ["knives", "knife"], ["wolves", "wolf"], ["berries", "berry"], ["boxes", "box"], ["buses", "bus"], ["beaches", "beach"], ["dishes", "dish"], ["trees", "tree"], ["roots", "root"], ["flowers", "flower"], ["lives", "life"]];
    for (const [a, b] of same) assert.equal(stemEn(a!), stemEn(b!), `${a} vs ${b}`);
    assert.notEqual(stemEn("leaf"), stemEn("lead"));
    assert.equal(stemEn("grass"), "grass");
    assert.equal(stemEn("cactus"), "cactus");
  });
});
