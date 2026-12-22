// content/rules.json (B5.3: the single source of `rules`), checked against schema/rules.schema.json.
// build copies the file as is into manifest.rules; publish (later) copies it to app_config.
// `rules.<age_group>.authoring` (SK-026) is read by content-cli only (validate, build); the app and
// the server ignore it.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { CLI_ROOT } from "../paths.ts";
import type { QuizLintRules } from "../validate/quiz-lint.ts";

export const RULES_SCHEMA_FILE = path.join(CLI_ROOT, "schema", "rules.schema.json");
export const AGE_GROUPS = ["explorer", "discoverer", "scientist"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];
export type Rules = Partial<Record<AgeGroup, Record<string, unknown>>>;
export type RulesError = { pointer: string; message: string };

/** Quiz length of content schema v1 (lesson.schema.json: quiz has exactly 6 items). */
export const QUIZ_LENGTH = 6;

export type Range = [number, number];
/** schema/rules.schema.json#/$defs/ImageSlot. SK-078: tray_item (build_tray items) removed with the tray. SK-080: arrange_card (cards of arrange_board, Quiz and Chơi). */
export const IMAGE_SLOTS = ["question", "choice_option", "sequence_item", "true_false", "bank_word", "arrange_card", "read_paragraph", "read_choice", "experiment_choice", "experiment_step", "open_question"] as const;
export type ImageSlot = (typeof IMAGE_SLOTS)[number];
/** rules.<age_group>.authoring, shape of schema/rules.schema.json#/$defs/Authoring. */
export type Authoring = {
  quiz_formats: string[];
  warmup_formats: string[];
  option_count: Partial<Record<string, Range>>;
  image_required: ImageSlot[];
  /** SK-033: missing image here is a warning (image_missing) unless image_required also lists the slot. */
  image_expected?: ImageSlot[];
  /** SK-033: every Image brief carries "Từ khoá tìm ảnh (EN): …" (warning image_brief_keywords). */
  image_search_keywords?: boolean;
  dok_mix: [number, number, number];
  first_item_dok: number;
  misconception_items: Range;
  min_formats: number;
  max_words_en?: number;
  /** SK-174: a run of more than this many quiz items of DOK >= 2 in a row is a warning (quiz_hard_run). Absent = not checked. */
  max_consecutive_hard?: number;
  /** SK-174: true = item 6 must not be the hardest of the quiz (warning quiz_last_item_hardest). Absent = not checked. */
  last_item_not_hardest?: boolean;
  /** SK-047: in one topic, at most max(1, floor(this × n)) of the n multi_choice items share a number of right answers. */
  multi_choice_correct_spread?: number;
  /** SK-047 (wave 1): every fill_blank_bank of the quiz puts a word of the lesson's vocab in a blank (warning). */
  vocab_item_uses_lesson_word?: boolean;
  /** SK-071: block types of ## Chơi; absent = PLAY_TYPES_BY_AGE of src/validate/age-rules.ts. */
  play_types?: string[];
  /** SK-079: baskets of sort_into_groups (sort_count); absent = content schema limits only. */
  sort_group_count?: Range;
  /** SK-079: cards of sort_into_groups (sort_count); absent = content schema limits only. */
  sort_item_count?: Range;
  /** SK-080: layouts of arrange_board (arrange_layout_not_allowed); absent = every layout of the content schema. */
  arrange_layouts?: string[];
  /** SK-080: cards the child places (cards − fixed) of an arrange_board (arrange_card_count); absent = content schema limits only. */
  arrange_card_count?: Range;
  /** SK-116: characters of an arrange_board card name, EN and VI (arrange_label_long, warning); absent = not checked (Explorer). */
  arrange_label_max_chars?: { en: number; vi: number };
  /** SK-116: characters of the longest EN word of a card name (arrange_word_long, warning); absent = not checked. */
  arrange_label_max_word_chars_en?: number;
  /** SK-116: characters of each messages.* and card feedback of ## Chơi (play_message_long, warning); absent = not checked. */
  play_message_max_chars?: { en: number; vi: number };
  /** SK-069: alt.en word limit (alt_words_en); absent = ALT_MAX_WORDS_EN (10). */
  alt_max_words_en?: number;
  /** SK-175: function words left out when choice_alt_reveals_prompt compares alt with prompt (Explorer only); absent = the three choice_alt_* warnings are not checked. */
  choice_alt_function_words?: BilingualWords;
  /** SK-084: false turns the four hint_* warnings off; absent = on. */
  hint_warnings?: boolean;
  /** SK-191: quiz lint thresholds (validate/quiz-lint.ts); absent = the five quiz_* / topic_* warnings are not checked. */
  quiz_lint?: QuizLintRules;
  /** SK-069: false turns key_point_picture off; absent = on. */
  key_point_picture?: boolean;
  /** SK-128: false turns the five rubric_* warnings (K1, K5, K6, K14, K16) off; absent = on. */
  rubric_warnings?: boolean;
  /** SK-101: Scientist Đọc (read_passage); present = every lesson has exactly one. */
  read_passage?: ReadPassageRules;
  /** SK-101: Thí nghiệm tại nhà; present = the group may have one per lesson. */
  home_experiment?: HomeExperimentRules;
  /** SK-101: câu hỏi mở; present = every lesson has exactly one. */
  open_response?: OpenResponseRules;
  /** SK-069 mục 9: times one picture may be shown in one run of Khởi động + Quiz; absent = IMAGE_MAX_PER_RUN_BY_AGE of src/images/usage.ts. */
  image_max_per_run?: number;
  /** SK-188: limits of motion_scene (Học); absent = SCENE_DEFAULTS of src/validate/scene-rules.ts. */
  scene?: SceneRules;
};

/** schema/rules.schema.json#/$defs/ReadPassageRules (SK-101). */
export type ReadPassageRules = { paragraph_count: Range; words_total: Range; paragraph_max_words: number; stop_question_max_words: number; stop_option_max_words: number; max_facts: number; paragraph_max_chars?: { en: number; vi: number } };
/** schema/rules.schema.json#/$defs/SceneRules (SK-188). */
export type SceneRules = { cue_count: Range; say_max_chars: { en: number; vi: number }; say_max_words_en: number };
export type BilingualWords = { en: string[]; vi: string[] };
/** schema/rules.schema.json#/$defs/HomeExperimentRules (SK-101). */
export type HomeExperimentRules = {
  goal_max_words: number;
  step_max_words: number;
  explanation_max_words: number;
  material_count_ok: number;
  per_topic_min: number;
  per_topic_max_share: number;
  material_ids: string[];
  banned: BilingualWords;
  banned_exceptions: BilingualWords;
  /** pm chốt lượt 2 (02/12): material_id -> words its label must have (glass_jar: plastic / nhựa). */
  material_label_requires?: Record<string, BilingualWords>;
};
/** schema/rules.schema.json#/$defs/OpenResponseRules (SK-101). */
export type OpenResponseRules = { prompt_max_words: number; sample_max_words: number; point_max_words: number };

export function authoringOf(rules: Rules, group: string): Authoring | undefined {
  if (!Object.hasOwn(rules, group)) return undefined;
  return rules[group as AgeGroup]?.authoring as Authoring | undefined;
}

export function loadRules(file: string): { rules?: Rules; errors: RulesError[] } {
  if (!existsSync(file)) return { errors: [{ pointer: "", message: "không tìm thấy file" }] };
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    return { errors: [{ pointer: "", message: `JSON không hợp lệ: ${(error as Error).message}` }] };
  }
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  const validate = ajv.compile(JSON.parse(readFileSync(RULES_SCHEMA_FILE, "utf8")));
  if (!validate(data)) {
    const errors = (validate.errors ?? []).map((error) => {
      const params = error.params as Record<string, unknown>;
      const detail = params.additionalProperty ?? params.propertyName ?? params.missingProperty;
      return { pointer: error.instancePath, message: `${error.message ?? "sai"}${detail ? `: ${String(detail)}` : ""} (rules.schema.json ${error.schemaPath})` };
    });
    return { errors };
  }
  const rules = data as Rules;
  const errors = authoringErrors(rules);
  return errors.length > 0 ? { errors } : { rules, errors };
}

/** What JSON Schema cannot say: every [min, max] has min <= max, dok_mix adds up to the quiz length. */
function authoringErrors(rules: Rules): RulesError[] {
  const errors: RulesError[] = [];
  for (const group of Object.keys(rules)) {
    const authoring = authoringOf(rules, group);
    if (!authoring) continue;
    const base = `/${group}/authoring`;
    const ranges: [string, Range][] = [
      ...Object.entries(authoring.option_count).map(([format, range]) => [`${base}/option_count/${format}`, range!] as [string, Range]),
      [`${base}/misconception_items`, authoring.misconception_items],
      ...(["sort_group_count", "sort_item_count", "arrange_card_count"] as const).filter((key) => authoring[key] !== undefined).map((key) => [`${base}/${key}`, authoring[key]!] as [string, Range]),
      ...(authoring.scene ? [[`${base}/scene/cue_count`, authoring.scene.cue_count] as [string, Range]] : []),
      ...(authoring.read_passage ? (["paragraph_count", "words_total"] as const).map((key) => [`${base}/read_passage/${key}`, authoring.read_passage![key]] as [string, Range]) : []),
    ];
    for (const [pointer, [min, max]] of ranges) {
      if (min > max) errors.push({ pointer, message: `khoảng [${min}, ${max}] có min lớn hơn max` });
    }
    const total = authoring.dok_mix.reduce((sum, n) => sum + n, 0);
    if (total !== QUIZ_LENGTH) errors.push({ pointer: `${base}/dok_mix`, message: `tổng ${authoring.dok_mix.join(" + ")} = ${total}, phải bằng ${QUIZ_LENGTH} (số câu quiz)` });
  }
  return errors;
}
