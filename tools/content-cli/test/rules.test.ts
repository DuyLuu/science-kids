// content/rules.json (B5.3) vs default_rules of the SK-003 test vectors: same keys, same values.
// Plus `authoring` (SK-026): the table "Đặc tả theo nhóm tuổi" written out by hand below.
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, test } from "node:test";
import { AGE_GROUPS, loadRules, RULES_SCHEMA_FILE } from "../src/build/rules.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { PLAY_TYPES_BY_AGE } from "../src/validate/age-rules.ts";
import { QUIZ_FORMATS } from "../src/validate/format-renderers.ts";
import { CLI_ROOT } from "./helpers.ts";

const VECTOR_DIR = path.resolve(CLI_ROOT, "../../packages/content-schema/test-vectors");
/**
 * SK-071 step 2: how the app opens the baskets; a group-level key (the app and the engine read it,
 * `rules.play_mode`), Explorer only. Absent = all_at_once (Discoverer, SK-079 decision 1).
 */
const PLAY_MODE: Record<string, string | undefined> = { explorer: "one_group_at_a_time" };
/**
 * SK-080 (Duy 29/11 sáng, decision 1): how arrange_board is played; a group-level key like play_mode
 * (the app and the engine read it, `rules.arrange_mode`), every group writes it.
 */
const ARRANGE_MODE: Record<string, string> = { explorer: "one_slot_at_a_time", discoverer: "check_all", scientist: "check_all" };
/** SK-080 wave 1: content schema has only these four layouts (tree, table, groups, venn in wave 2). */
const ARRANGE_LAYOUTS = ["row", "cycle", "axis", "stack"];
/** Keys rules.json adds on top of the scoring vectors: XP (B4.4), default voice (B4.1), authoring (SK-026), topic (SK-081). */
const EXTRA_KEYS = ["xp_per_correct", "xp_lesson_complete", "xp_game_complete", "xp_mastery_review", "default_voice_mode", "authoring", "topic"];
/**
 * SK-081 (R1–R3, decision 2): topic-level rules, read by content-cli only. required_formats is not
 * "every allowed format": picture_bar_chart, and order_sequence in Explorer, are not required.
 */
const DISCOVERER_REQUIRED = ["single_choice", "true_false", "fill_blank_bank", "order_sequence"];
const TOPIC: Record<string, unknown> = {
  explorer: { min_play_types: 3, curve: "rising", required_formats: ["single_choice", "true_false"] },
  discoverer: { min_play_types: 3, curve: "rising", required_formats: DISCOVERER_REQUIRED },
  scientist: { min_play_types: 3, curve: "rising", required_formats: DISCOVERER_REQUIRED },
};
/**
 * Duy 14/11 (SK-043): true_false (and the "check Na's idea" question, which is true_false) has one
 * try in Explorer and Discoverer. Scientist gets the same (dev 14/11: the reason, two sides, holds
 * for every group, and the iOS app already falls back to it when the key is missing). Optional key,
 * not in default_rules of the vectors yet (proposal for tester in SK-043 "dev 14/11").
 */
const MAX_TRIES_BY_FORMAT: Record<string, Record<string, number> | undefined> = { explorer: { true_false: 1 }, discoverer: { true_false: 1 }, scientist: { true_false: 1 } };
const V1_FORMATS = ["single_choice", "multi_choice", "true_false", "fill_blank_bank", "order_sequence", "picture_bar_chart", "arrange_board"];
const WARMUP_FORMATS = ["single_choice", "multi_choice", "true_false", "fill_blank_bank"];

/**
 * SK-026 "Đặc tả theo nhóm tuổi", 6 v1 formats only. Duy 1/11 (D3). Two cells the table leaves
 * open, set by the coordinator 1/11 with content-editor: Scientist max_words_en 15 (upper end of
 * 12–15, as Explorer 8 and Discoverer 10), Scientist picture_bar_chart 4 (TEMPLATE before 1/11).
 * "multi_choice ≤ 6" is [2, 6]: 2 is the content schema minimum.
 */
/**
 * SK-047 (Duy 15/11, proposal 4.6, 4.7): in one topic at most half of the multi_choice items share a
 * number of right answers; a quiz fill_blank_bank uses a word of the lesson's vocab. Discoverer and
 * Scientist only (Explorer has neither format).
 */
const SK047 = { multi_choice_correct_spread: 0.5, vocab_item_uses_lesson_word: true };
/** SK-116 (designer spec S2, pm 05/12): card names and Chơi bubble, Discoverer and Scientist alike. */
const SK116 = { arrange_label_max_chars: { en: 22, vi: 21 }, arrange_label_max_word_chars_en: 10, play_message_max_chars: { en: 78, vi: 100 } };
/** SK-167 (dev 11/12): Scientist card names are two-line cards on iPhone 16; the SK116 scan showed 87 names over 22/21 all fit, longest EN 42 / VI 46; ceiling 44 / 48 (about 5% padding, 2 chars). */
const SK116_SCIENTIST = { ...SK116, arrange_label_max_chars: { en: 44, vi: 48 } };
/** SK-033 (Duy 9/11): every question, option and bank word should have a picture; a warning until Duy approves the pilot lesson. SK-078: tray_item left with the tray. */
const IMAGE_EXPECTED = ["question", "choice_option", "sequence_item", "bank_word"];
/** SK-101: the three Scientist block rules as rules.json has them (their values are pinned in test/scientist.test.ts). */
const SK101 = (({ read_passage, home_experiment, open_response }) => ({ read_passage, home_experiment, open_response }))(JSON.parse(readFileSync(path.resolve(CLI_ROOT, "../../content/rules.json"), "utf8")).scientist.authoring);
const AUTHORING = {
  explorer: {
    // SK-080 (PM 29/11 chiều, T12 (b)): arrange_board only in Chơi for Explorer in wave 1.
    quiz_formats: ["single_choice", "true_false", "order_sequence"],
    play_types: ["sort_into_groups", "arrange_board"],
    // SK-080: wave-1 layouts, 3–5 cards to place (tier 1–2 three, tier 3–4 four or five).
    arrange_layouts: ARRANGE_LAYOUTS,
    arrange_card_count: [3, 5],
    // SK-079: basket and card ranges per age group (SK-071 counts for Explorer).
    sort_group_count: [2, 3],
    sort_item_count: [4, 6],
    warmup_formats: ["single_choice", "true_false"],
    option_count: { single_choice: [2, 3], order_sequence: [3, 3] },
    image_required: ["choice_option", "sequence_item", "true_false", "arrange_card"],
    image_expected: IMAGE_EXPECTED,
    image_search_keywords: true,
    dok_mix: [3, 3, 0],
    first_item_dok: 1,
    misconception_items: [1, 1],
    min_formats: 2,
    max_words_en: 8,
    play_message_max_chars: { en: 66, vi: 80 }, // SK-116: Explorer cards show no name, so no label keys
  },
  discoverer: {
    quiz_formats: V1_FORMATS,
    // SK-079 (PM decisions 1–2): baskets, 3 at once, 2–3 baskets and 4–8 cards.
    play_types: ["sort_into_groups", "arrange_board"],
    arrange_layouts: ARRANGE_LAYOUTS,
    arrange_card_count: [3, 6],
    sort_group_count: [2, 3],
    sort_item_count: [4, 8],
    warmup_formats: WARMUP_FORMATS,
    option_count: { single_choice: [3, 4], multi_choice: [2, 6], order_sequence: [3, 5], picture_bar_chart: [3, 4] },
    image_required: ["arrange_card"], // SK-080: every arrange_board card has a picture (Explorer and Discoverer)
    image_expected: IMAGE_EXPECTED,
    image_search_keywords: true,
    dok_mix: [2, 3, 1],
    first_item_dok: 1,
    misconception_items: [1, 1],
    min_formats: 3,
    max_words_en: 10,
    ...SK116,
    ...SK047,
  },
  scientist: {
    quiz_formats: V1_FORMATS,
    play_types: ["arrange_board"], // SK-080
    arrange_layouts: ARRANGE_LAYOUTS,
    arrange_card_count: [4, 6],
    warmup_formats: WARMUP_FORMATS,
    option_count: { single_choice: [4, 4], multi_choice: [2, 6], order_sequence: [3, 6], picture_bar_chart: [4, 4] },
    image_required: [],
    // SK-101: pictures of the Scientist blocks, a warning like the quiz pictures (SK-033).
    image_expected: [...IMAGE_EXPECTED, "read_paragraph", "read_choice", "experiment_choice", "experiment_step", "open_question"],
    image_search_keywords: true,
    dok_mix: [1, 3, 2],
    first_item_dok: 1,
    misconception_items: [1, 2],
    min_formats: 3,
    max_words_en: 15,
    ...SK116_SCIENTIST,
    ...SK047,
    // SK-101 (pm chốt 02/12, D3): Đọc, Thí nghiệm, Câu hỏi mở; values pinned in test/scientist.test.ts.
    ...SK101,
  },
};

describe("content/rules.json", () => {
  const { rules, errors } = loadRules(DEFAULT_RULES_FILE);
  const vectors = readdirSync(VECTOR_DIR)
    .filter((name) => name.endsWith(".json") && name !== "vector.schema.json")
    .sort()
    .map((name) => ({ name, defaults: JSON.parse(readFileSync(path.join(VECTOR_DIR, name), "utf8")).default_rules }));

  test("hợp lệ theo schema/rules.schema.json, đủ 3 nhóm tuổi", () => {
    assert.deepEqual(errors, []);
    assert.deepEqual(Object.keys(rules!), [...AGE_GROUPS]);
  });

  test("mọi file vector có cùng default_rules", () => {
    // 6 files at SK-015 (28/10); build-tray.json came later (29/10) and left at SK-078. What matters is that all agree.
    assert.ok(vectors.length >= 6, `${vectors.length} file vector`);
    for (const { name, defaults } of vectors) assert.deepEqual(defaults, vectors[0]!.defaults, name);
  });

  for (const group of AGE_GROUPS) {
    test(`${group}: khoá và giá trị luật chấm trùng default_rules, thêm đúng XP, giọng mặc định và authoring`, () => {
      const own = rules![group]!;
      const defaults = vectors[0]!.defaults as Record<string, unknown>;
      // SK-101: xp_open_response, xp_experiment (pm Q2), Scientist only (the open question, the home experiment), not in the vectors' default_rules (lesson-xp cases carry it).
      const optional = [...(MAX_TRIES_BY_FORMAT[group] ? ["max_tries_by_format"] : []), ...(PLAY_MODE[group] && !("play_mode" in defaults) ? ["play_mode"] : []), ...(!("arrange_mode" in defaults) ? ["arrange_mode"] : []), ...(group === "scientist" ? ["xp_open_response", "xp_experiment"] : [])];
      assert.deepEqual(Object.keys(own).sort(), [...new Set([...Object.keys(defaults), ...EXTRA_KEYS, ...optional])].sort());
      for (const key of Object.keys(defaults)) assert.deepEqual(own[key], defaults[key], `${group}.${key}`);
    });
  }

  test("XP theo B4.4 (GĐ 0: Explorer chưa đặt xp_* = 0, SK-026), giọng mặc định theo B4.1 (Explorer luôn both)", () => {
    for (const group of AGE_GROUPS) {
      const own = rules![group]!;
      assert.deepEqual(
        { per_correct: own.xp_per_correct, lesson: own.xp_lesson_complete, game: own.xp_game_complete, mastery: own.xp_mastery_review },
        { per_correct: 10, lesson: 20, game: 10, mastery: 20 },
      );
    }
    assert.deepEqual(rules!.discoverer!.default_voice_mode, { bilingual: "both", en_first: "en", vi_first: "both" });
    assert.deepEqual(rules!.scientist!.default_voice_mode, { bilingual: "both", en_first: "en", vi_first: "both" });
    assert.deepEqual(rules!.explorer!.default_voice_mode, { bilingual: "both", en_first: "both", vi_first: "both" });
  });

  test("max_tries_by_format (Duy 14/11, SK-043): true_false một lượt ở mọi nhóm; format khác theo max_tries", () => {
    for (const group of AGE_GROUPS) assert.deepEqual(rules![group]!.max_tries_by_format, MAX_TRIES_BY_FORMAT[group], group);
  });

  test("rules.schema.json: max_tries_by_format chỉ nhận format có thật và số >= 1", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "rules-tries-"));
    try {
      const file = path.join(dir, "rules.json");
      const bad: [unknown, RegExp][] = [
        [{ true_flase: 1 }, /\/explorer\/max_tries_by_format/],
        [{ true_false: 0 }, /\/explorer\/max_tries_by_format\/true_false/],
        [{}, /\/explorer\/max_tries_by_format/],
      ];
      for (const [value, pointer] of bad) {
        writeFileSync(file, JSON.stringify({ ...rules, explorer: { ...rules!.explorer, max_tries_by_format: value } }));
        const { errors } = loadRules(file);
        assert.ok(errors.some((error) => pointer.test(error.pointer)), `${JSON.stringify(value)}: ${JSON.stringify(errors)}`);
      }
      const { explorer, ...rest } = rules!;
      const { max_tries_by_format: _dropped, ...withoutKey } = explorer!;
      writeFileSync(file, JSON.stringify({ ...rest, explorer: withoutKey }));
      assert.deepEqual(loadRules(file).errors, [], "khoá tuỳ chọn: thiếu thì mọi format theo max_tries");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("SK-071: max_tries_by_format nhận khoá sort_into_groups (Quyết định 9); authoring.play_types chỉ nhận sort_into_groups, được rỗng (SK-078)", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "rules-sort-"));
    try {
      const file = path.join(dir, "rules.json");
      const withExplorer = (explorer: Record<string, unknown>) => JSON.stringify({ ...rules, explorer: { ...rules!.explorer, ...explorer } });
      writeFileSync(file, withExplorer({ max_tries_by_format: { true_false: 1, sort_into_groups: 2 } }));
      assert.deepEqual(loadRules(file).errors, []);
      writeFileSync(file, withExplorer({ max_tries_by_format: { sort_into_groups: 0 } }));
      assert.ok(loadRules(file).errors.some((error) => error.pointer === "/explorer/max_tries_by_format/sort_into_groups"));
      const authoring = rules!.explorer!.authoring as Record<string, unknown>;
      for (const value of [["sort_into_groups"], []]) {
        writeFileSync(file, withExplorer({ authoring: { ...authoring, play_types: value } }));
        assert.deepEqual(loadRules(file).errors, [], JSON.stringify(value));
      }
      // SK-078: build_tray is no longer a Chơi type.
      for (const value of [["hotspot_image"], ["build_tray"], ["sort_into_groups", "build_tray"], ["sort_into_groups", "sort_into_groups"]]) {
        writeFileSync(file, withExplorer({ authoring: { ...authoring, play_types: value } }));
        assert.ok(loadRules(file).errors.some((error) => error.pointer.startsWith("/explorer/authoring/play_types")), JSON.stringify(value));
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("play_mode (SK-071 bước 2): Explorer one_group_at_a_time ở cấp nhóm (không trong authoring); Discoverer, Scientist không có khoá (= all_at_once)", () => {
    for (const group of AGE_GROUPS) {
      assert.equal(rules![group]!.play_mode, PLAY_MODE[group], group);
      assert.equal("play_mode" in (rules![group]!.authoring as object), false, `${group}.authoring`);
    }
    const dir = mkdtempSync(path.join(tmpdir(), "rules-play-mode-"));
    try {
      const file = path.join(dir, "rules.json");
      const withMode = (group: string, value: unknown) => JSON.stringify({ ...rules, [group]: { ...rules![group as "explorer"], play_mode: value } });
      writeFileSync(file, withMode("discoverer", "all_at_once"));
      assert.deepEqual(loadRules(file).errors, []);
      for (const value of ["one_group", "", 1, null]) {
        writeFileSync(file, withMode("explorer", value));
        assert.ok(loadRules(file).errors.some((error) => error.pointer === "/explorer/play_mode"), JSON.stringify(value));
      }
      const bad = structuredClone(rules!) as any;
      bad.explorer.authoring.play_mode = "one_group_at_a_time";
      writeFileSync(file, JSON.stringify(bad));
      assert.ok(loadRules(file).errors.some((error) => error.pointer === "/explorer/authoring" && error.message.includes("play_mode")), "authoring không nhận play_mode");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("arrange_mode (SK-080, Duy 29/11 sáng): cấp nhóm, ngoài authoring; arrange_layouts, arrange_card_count trong authoring; schema từ chối giá trị sai", () => {
    for (const group of AGE_GROUPS) {
      assert.equal(rules![group]!.arrange_mode, ARRANGE_MODE[group], group);
      assert.equal("arrange_mode" in (rules![group]!.authoring as object), false, `${group}.authoring`);
    }
    const dir = mkdtempSync(path.join(tmpdir(), "rules-arrange-"));
    try {
      const file = path.join(dir, "rules.json");
      const withExplorer = (explorer: Record<string, unknown>) => JSON.stringify({ ...rules, explorer: { ...rules!.explorer, ...explorer } });
      const authoring = rules!.explorer!.authoring as Record<string, unknown>;
      const bad: [Record<string, unknown>, string][] = [
        [{ arrange_mode: "one_slot" }, "/explorer/arrange_mode"],
        [{ authoring: { ...authoring, arrange_layouts: ["ladder"] } }, "/explorer/authoring/arrange_layouts/0"],
        [{ authoring: { ...authoring, arrange_layouts: [] } }, "/explorer/authoring/arrange_layouts"],
        [{ authoring: { ...authoring, arrange_card_count: [5, 3] } }, "/explorer/authoring/arrange_card_count"],
        [{ authoring: { ...authoring, arrange_mode: "check_all" } }, "/explorer/authoring"],
      ];
      for (const [value, pointer] of bad) {
        writeFileSync(file, withExplorer(value));
        assert.ok(loadRules(file).errors.some((error) => error.pointer === pointer), `${JSON.stringify(value)}: ${JSON.stringify(loadRules(file).errors)}`);
      }
      const { arrange_mode: _mode, ...withoutMode } = rules!.explorer!;
      writeFileSync(file, JSON.stringify({ ...rules, explorer: withoutMode }));
      assert.deepEqual(loadRules(file).errors, [], "arrange_mode tuỳ chọn: thiếu = check_all");
      // Wave 2 layouts are names the rules file may list already (content schema still refuses them).
      writeFileSync(file, withExplorer({ authoring: { ...authoring, arrange_layouts: ["row", "groups"] } }));
      assert.deepEqual(loadRules(file).errors, []);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("topic (SK-081): ba nhóm có min_play_types, curve, required_formats theo ticket; schema từ chối giá trị sai", () => {
    for (const group of AGE_GROUPS) assert.deepEqual(rules![group]!.topic, TOPIC[group], group);
    const dir = mkdtempSync(path.join(tmpdir(), "rules-topic-"));
    try {
      const file = path.join(dir, "rules.json");
      const withTopic = (topic: unknown) => JSON.stringify({ ...rules, explorer: { ...rules!.explorer, topic } });
      const bad: [unknown, string][] = [
        [{ min_play_types: 0, curve: "rising", required_formats: [] }, "/explorer/topic/min_play_types"],
        [{ min_play_types: 3, curve: "flat", required_formats: [] }, "/explorer/topic/curve"],
        [{ min_play_types: 3, curve: "rising", required_formats: ["claim_check"] }, "/explorer/topic/required_formats/0"],
        [{ min_play_types: 3, curve: "rising" }, "/explorer/topic"],
        [{ min_play_types: 3, curve: "rising", required_formats: [], extra: 1 }, "/explorer/topic"],
      ];
      for (const [value, pointer] of bad) {
        writeFileSync(file, withTopic(value));
        assert.ok(loadRules(file).errors.some((error) => error.pointer === pointer), `${JSON.stringify(value)}: ${JSON.stringify(loadRules(file).errors)}`);
      }
      const { explorer, ...others } = rules!;
      const { topic: _dropped, ...withoutTopic } = explorer!;
      writeFileSync(file, JSON.stringify({ ...others, explorer: withoutTopic }));
      assert.deepEqual(loadRules(file).errors, [], "khoá tuỳ chọn: thiếu thì không kiểm luật cấp chủ đề");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  for (const group of AGE_GROUPS) {
    test(`${group}.authoring trùng bảng Đặc tả của SK-026`, () => {
      // SK-175: choice_alt_function_words is a word list for the choice_alt_* warnings, not a SK-026 number; tested in age-rules.test.ts.
      // SK-191: `quiz_lint` (thresholds of the quiz lint) either; tested in quiz-lint.test.ts.
      // SK-188: `scene` (limits of motion_scene) is not a SK-026 number either; tested in scene.test.ts.
      const { choice_alt_function_words: _words, scene: _scene, quiz_lint: _lint, ...table } = rules![group]!.authoring as Record<string, unknown>;
      assert.deepEqual(table, AUTHORING[group]);
    });
  }

  test("PLAY_TYPES_BY_AGE trùng play_types của rules.json (SK-071, SK-074 đợt 4)", () => {
    for (const group of AGE_GROUPS) {
      const authoring = rules![group]!.authoring as { play_types?: string[] };
      assert.deepEqual(authoring.play_types, [...PLAY_TYPES_BY_AGE[group]!], group);
    }
    assert.deepEqual(Object.keys(PLAY_TYPES_BY_AGE).sort(), [...AGE_GROUPS].sort());
  });

  test("format trong rules.schema.json trùng enum format của content-schema (quiz-item.schema.json)", () => {
    const schema = JSON.parse(readFileSync(RULES_SCHEMA_FILE, "utf8"));
    assert.deepEqual(schema.$defs.QuizFormat.enum, [...QUIZ_FORMATS]);
    const counted = schema.$defs.Authoring.properties.option_count.propertyNames.enum;
    // SK-080: arrange_board counts its cards with authoring.arrange_card_count, not option_count.
    assert.deepEqual(counted, QUIZ_FORMATS.filter((format) => format !== "true_false" && format !== "arrange_board"));
  });
});

describe("loadRules: authoring", () => {
  const base = JSON.parse(readFileSync(DEFAULT_RULES_FILE, "utf8"));
  const withAuthoring = (group: string, edit: (authoring: Record<string, unknown>) => void) => {
    const copy = structuredClone(base);
    edit(copy[group].authoring);
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-rules-"));
    const file = path.join(dir, "rules.json");
    writeFileSync(file, JSON.stringify(copy));
    try {
      return loadRules(file);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  };

  test("thiếu authoring vẫn hợp lệ theo schema (validate và build báo age_rules_missing)", () => {
    const copy = structuredClone(base);
    delete copy.scientist.authoring;
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-rules-"));
    writeFileSync(path.join(dir, "rules.json"), JSON.stringify(copy));
    const { rules, errors } = loadRules(path.join(dir, "rules.json"));
    rmSync(dir, { recursive: true, force: true });
    assert.deepEqual(errors, []);
    assert.equal(rules!.scientist!.authoring, undefined);
  });

  test("khoá gõ sai, format lạ, khoảng sai dạng: lỗi schema có pointer", () => {
    let result = withAuthoring("explorer", (a) => (a.max_word_en = 8));
    assert.ok(result.errors.some((e) => e.pointer === "/explorer/authoring" && e.message.includes("max_word_en")), JSON.stringify(result.errors));
    result = withAuthoring("explorer", (a) => (a.quiz_formats = ["single_choice", "sort_into_groups"]));
    assert.ok(result.errors.some((e) => e.pointer === "/explorer/authoring/quiz_formats/1"), JSON.stringify(result.errors));
    result = withAuthoring("discoverer", (a) => (a.option_count = { true_false: [2, 2] }));
    assert.ok(result.errors.some((e) => e.pointer === "/discoverer/authoring/option_count" && e.message.includes("true_false")), JSON.stringify(result.errors));
    result = withAuthoring("discoverer", (a) => (a.misconception_items = [1]));
    assert.ok(result.errors.some((e) => e.pointer === "/discoverer/authoring/misconception_items"), JSON.stringify(result.errors));
  });

  test("multi_choice_correct_spread chỉ nhận số trong (0, 1]; vocab_item_uses_lesson_word chỉ nhận boolean (SK-047)", () => {
    for (const value of [0, 1.5, "a", -0.5]) {
      const result = withAuthoring("discoverer", (a) => (a.multi_choice_correct_spread = value));
      assert.equal(result.rules, undefined, JSON.stringify(value));
      assert.ok(result.errors.length > 0 && result.errors.every((e) => e.pointer === "/discoverer/authoring/multi_choice_correct_spread"), `${JSON.stringify(value)}: ${JSON.stringify(result.errors)}`);
    }
    for (const value of [1, 0.25]) assert.deepEqual(withAuthoring("scientist", (a) => (a.multi_choice_correct_spread = value)).errors, [], String(value));
    const result = withAuthoring("scientist", (a) => (a.vocab_item_uses_lesson_word = "yes"));
    assert.ok(result.errors.some((e) => e.pointer === "/scientist/authoring/vocab_item_uses_lesson_word"), JSON.stringify(result.errors));
    // Optional keys: Explorer has neither, and a group without them is valid.
    assert.deepEqual(withAuthoring("discoverer", (a) => (delete a.multi_choice_correct_spread, delete a.vocab_item_uses_lesson_word)).errors, []);
  });

  test("sort_group_count, sort_item_count (SK-079): khoảng [min, max], tuỳ chọn; sai dạng hay min > max là lỗi có pointer", () => {
    let result = withAuthoring("discoverer", (a) => (a.sort_item_count = [8, 4]));
    assert.deepEqual(result.errors, [{ pointer: "/discoverer/authoring/sort_item_count", message: "khoảng [8, 4] có min lớn hơn max" }]);
    result = withAuthoring("explorer", (a) => (a.sort_group_count = [3]));
    assert.ok(result.errors.some((e) => e.pointer === "/explorer/authoring/sort_group_count"), JSON.stringify(result.errors));
    result = withAuthoring("explorer", (a) => (a.sort_item_count = "4-6"));
    assert.ok(result.errors.some((e) => e.pointer === "/explorer/authoring/sort_item_count"), JSON.stringify(result.errors));
    assert.deepEqual(withAuthoring("discoverer", (a) => (delete a.sort_group_count, delete a.sort_item_count)).errors, []);
  });

  test("min > max và dok_mix không cộng ra 6: lỗi có pointer", () => {
    let result = withAuthoring("scientist", (a) => ((a.option_count as Record<string, number[]>).single_choice = [5, 4]));
    assert.equal(result.rules, undefined);
    assert.deepEqual(result.errors, [{ pointer: "/scientist/authoring/option_count/single_choice", message: "khoảng [5, 4] có min lớn hơn max" }]);
    result = withAuthoring("explorer", (a) => (a.dok_mix = [3, 3, 1]));
    assert.deepEqual(result.errors, [{ pointer: "/explorer/authoring/dok_mix", message: "tổng 3 + 3 + 1 = 7, phải bằng 6 (số câu quiz)" }]);
  });
});
