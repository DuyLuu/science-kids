// Authoring rules per age group (SK-026): read `rules.<age_group>.authoring` of content/rules.json
// for the topic's age_group and check its lessons' warmup and quiz. Runs in `validate` and in
// `build`, on documents that already passed packages/content-schema (shape + cross-file checks).
// Pure: no I/O, the caller prints. One line per issue:
//   <file> <JSON pointer> [<code>] <message>      (warnings: message starts with "cảnh báo: ")
// Archived content (SK-062: `archived: true` on the lesson or on its topic) stays in content/ but the
// app does not show it: topic-level rules (multi_choice_correct_spread) leave it out, and the
// finishing warnings (ARCHIVED_SKIPS) are not reported on it. Per-lesson rules still run on it.
import { compareAppVersions, maxAppVersion } from "../app-version.ts";
import { authoringOf, type Authoring, type ImageSlot, type Range, type Rules } from "../build/rules.ts";
import { briefKeywords, composedPartSearches, composedReuses, crossReuse, findRef, imageRefs, isComposedBrief, isOwnBrief, isReuseBrief, KEYWORDS_LABEL, legacyPlayRefs, legacyTrayKeyRefs, reuseTarget, type Here, type ImageNode, type ImageRef } from "../images/slots.ts";
import { displayPointer, getAt } from "../json-pointer.ts";
import { collectSpoken, locateCommon, type ContentKind } from "../spoken.ts";
import { blockFirstAppVersion, firstAppVersion, playFirstAppVersion } from "./format-renderers.ts";
import { charsOf, checkExperimentTopic, checkScientistLesson, scientistBlocks } from "./scientist-rules.ts";
import { checkSceneLesson, sceneBlocks } from "./scene-rules.ts";
import { lintLesson, lintTopic, type LintFinding, type QuizLintRules } from "./quiz-lint.ts";
import { keyPointPictures, keyPointScores, keyPointWarnings, type KeyPointGroup } from "./key-points.ts";

export type Severity = "error" | "warning";
export type IssueCode =
  | "age_rules_missing"
  | "age_format_not_allowed"
  | "age_option_count"
  | "age_image_required"
  | "age_first_item_dok"
  | "age_dok_mix"
  | "age_misconception_count"
  | "age_format_variety"
  | "age_dok_order"
  | "quiz_hard_run"
  | "quiz_last_item_hardest"
  | "quiz_true_false_count"
  | "topic_na_balance"
  | "quiz_na_absolute"
  | "topic_longest_answer"
  | "quiz_prompt_says_answer"
  | "age_words_en"
  | "format_not_rendered"
  | "image_missing"
  | "image_brief_keywords"
  | "image_reuse_target_missing"
  | "multi_choice_correct_spread"
  | "multi_choice_single_correct"
  | "vocab_item_uses_lesson_word"
  | "fact_words_en"
  | "fact_same_as_sentence"
  | "fact_same_as_reward"
  | "fact_age_group"
  | "fact_numbers"
  | "play_type_not_allowed"
  | "play_legacy_tray"
  | "sort_image_required"
  | "sort_feedback_required"
  | "sort_image_reused"
  | "sort_count"
  | "arrange_layout_not_allowed"
  | "arrange_card_count"
  | "arrange_feedback_required"
  | "arrange_layout_mismatch"
  | "arrange_slot_count_explorer"
  | "arrange_label_long"
  | "arrange_word_long"
  | "play_message_long"
  | "hint_missing"
  | "hint_reveals_answer"
  | "hint_too_long"
  | "hint_names_position"
  | "alt_words_en"
  | "choice_alt_missing"
  | "choice_alt_duplicate"
  | "choice_alt_reveals_prompt"
  | "key_point_picture"
  | "cover_image_unknown"
  | "cover_image_alt_missing"
  | "lesson_order_duplicate"
  | "lesson_block_age_group"
  | "read_passage_count"
  | "read_paragraph_count"
  | "read_words_total"
  | "read_paragraph_words"
  | "read_paragraph_chars"
  | "read_stop_words"
  | "read_fact_count"
  | "experiment_words"
  | "experiment_material_count"
  | "experiment_material_unknown"
  | "experiment_material_label"
  | "experiment_material_banned"
  | "experiment_topic_count"
  | "open_response_count"
  | "open_response_words"
  | "open_response_point_words"
  | "scene_axis_range"
  | "scene_t_out_of_range"
  | "scene_cue_not_increasing"
  | "scene_keyframe_not_increasing"
  | "scene_cue_count"
  | "scene_say_too_long"
  | "scene_layer_missing"
  | "scene_track_prop_invalid"
  | "scene_track_duplicate"
  | "scene_flash_rate"
  | "scene_primitive_unknown"
  | "scene_image_missing"
  | "scene_after_group_missing"
  | "scene_predict_no_answer"
  | "scene_predict_many_answers"
  | "scene_option_image_missing"
  | "scene_label_too_long"
  | "scene_label_count"
  | "scene_wave_ring_no_backdrop"
  | "scene_layer_count";

/** Level of each code. format_not_rendered: error in build, warning in validate. */
export const ISSUE_LEVELS: Readonly<Record<IssueCode, Severity | "build: error, validate: warning">> = {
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
  // SK-191: questions a child answers without learning (validate/quiz-lint.ts, authoring.quiz_lint).
  // Warnings until the quizzes are rewritten in batches.
  quiz_true_false_count: "warning",
  topic_na_balance: "warning",
  quiz_na_absolute: "warning",
  topic_longest_answer: "warning",
  quiz_prompt_says_answer: "warning",
  age_words_en: "warning",
  format_not_rendered: "build: error, validate: warning",
  image_missing: "warning",
  image_brief_keywords: "warning",
  // SK-071 (tester 29/11): a "Dùng lại hình `<key>` ở bài `<topic>/<lesson>`" brief whose lesson no longer has that key.
  image_reuse_target_missing: "warning",
  // SK-047: a warning while content-editor reworked the 40 Discoverer lessons; an error since the
  // content passed (15/11), so validate exits 1 and build stops on it.
  multi_choice_correct_spread: "error",
  // SK-166: a multi_choice with exactly one right answer whose instruction promises several ("Pick all the right answers.").
  multi_choice_single_correct: "warning",
  // SK-047 wave 1: an approximation (label vs vocab term), so it stays a warning.
  vocab_item_uses_lesson_word: "warning",
  // SK-070: `fact` ("Bé có biết?") of an explore_groups group.
  fact_words_en: "error",
  fact_same_as_sentence: "error",
  fact_same_as_reward: "warning",
  // SK-076: renamed from fact_not_explorer when Discoverer started showing `fact` (only Scientist left).
  fact_age_group: "warning",
  // SK-076: numbers and units of a fact (an approximation of the authoring rule, so a warning).
  fact_numbers: "warning",
  // SK-071: type of ## Chơi per age group; sort_into_groups (Explorer) needs pictures and feedback.
  // SK-078: build_tray left the packs (and with it the SK-072 tray codes explorer_tray_rule,
  // tray_rule_age, tray_message_unused, tray_unreachable); a markdown tray is read, dropped, and
  // reported once as play_legacy_tray (replaces explorer_play_legacy, every age group).
  play_type_not_allowed: "error",
  play_legacy_tray: "warning",
  sort_image_required: "error",
  sort_feedback_required: "error",
  sort_image_reused: "error",
  // SK-079: number of baskets or cards outside sort_group_count / sort_item_count of the age group.
  sort_count: "error",
  // SK-080: arrange_board (Chơi and Quiz): layout and number of cards per age group, feedback of the
  // Chơi cards, and the layout against the lesson's thinking_tool (a warning: the table is advice).
  arrange_layout_not_allowed: "error",
  arrange_card_count: "error",
  arrange_feedback_required: "error",
  arrange_layout_mismatch: "warning",
  // SK-080 (designer/tester 29/11): an Explorer board with more places than the app draws at a 72 pt
  // touch target on iPhone (axis does not fold); a warning, the app still draws it.
  arrange_slot_count_explorer: "warning",
  // SK-116 (designer spec S2, pm 05/12): characters of a card name (arrange_label_max_chars,
  // arrange_label_max_word_chars_en) and of what the mascot says in Chơi (play_message_max_chars).
  // Warnings while content-editor shortens the S10 list; pm turns them into errors when it is empty.
  arrange_label_long: "warning",
  arrange_word_long: "warning",
  play_message_long: "warning",
  // SK-084: `hint` of a warm-up or quiz item (every age group); approximations, so warnings.
  hint_missing: "warning",
  hint_reveals_answer: "warning",
  hint_too_long: "warning",
  hint_names_position: "warning",
  // SK-069: VoiceOver text of a picture, and the picture of each key point on Tổng kết.
  alt_words_en: "warning",
  // SK-175: `alt` of Explorer single_choice cards, which VoiceOver reads before the child answers.
  choice_alt_missing: "warning",
  choice_alt_duplicate: "warning",
  choice_alt_reveals_prompt: "warning",
  key_point_picture: "warning",
  // Topic list thumbnail (design/play-ui/topic-lessons-spec.md 2.4-2.5): frontmatter cover_image names
  // an image key the lesson does not have. An error: build could not fill the asset.
  cover_image_unknown: "error",
  // SK-118: the cover Image has no alt.en or alt.vi (the pack ships it as the topic list thumbnail).
  cover_image_alt_missing: "error",
  // Two live lessons of one topic with the same `order`: list order and "Bài n" become ambiguous.
  // Archived lessons (SK-062) are left out, so a live lesson may reuse the number of an archived one.
  lesson_order_duplicate: "error",
  // SK-101 (pm chốt 02/12, D3): Scientist Đọc, Thí nghiệm, Câu hỏi mở (validate/scientist-rules.ts).
  // A block whose age group has no rules for it (Explorer, Discoverer) is a warning: the app may still draw it.
  lesson_block_age_group: "warning",
  read_passage_count: "error",
  read_paragraph_count: "error",
  read_words_total: "error",
  read_paragraph_words: "error",
  // Designer lượt 3 (02/12): characters, not words, overflow the iPhone card with VI on; a warning.
  read_paragraph_chars: "warning",
  read_stop_words: "warning",
  read_fact_count: "warning",
  experiment_words: "warning",
  experiment_material_count: "warning",
  experiment_material_unknown: "warning",
  experiment_material_label: "warning",
  // Fire, knives, mains electricity, chemicals: never in a home experiment.
  experiment_material_banned: "error",
  // Topic level (≥ 1 lesson and ≤ half of them): a warning while a topic is written lesson by lesson.
  experiment_topic_count: "warning",
  open_response_count: "error",
  open_response_words: "error",
  open_response_point_words: "warning",
  // SK-188: motion_scene (validate/scene-rules.ts). scene_image_missing: the layer picture is still to come
  // while writing (warning in validate); build refuses a scene layer without a picture (error, build/command.ts).
  scene_axis_range: "error",
  scene_t_out_of_range: "error",
  scene_cue_not_increasing: "error",
  scene_keyframe_not_increasing: "error",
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
  scene_label_too_long: "error",
  scene_label_count: "error",
  scene_wave_ring_no_backdrop: "warning",
  scene_layer_count: "error",
};

/** SK-033 codes: build folds them into one count line per file instead of one line each. */
export const IMAGE_WARNING_CODES: ReadonlySet<IssueCode> = new Set(["image_missing", "image_brief_keywords"]);

/**
 * SK-062: finishing warnings (pictures still to find) that mean nothing for archived content, which
 * is never published. The markdown check skips md_needs_check on it the same way.
 */
export const ARCHIVED_SKIPS: ReadonlySet<IssueCode> = new Set([
  "image_missing",
  "image_brief_keywords",
  "image_reuse_target_missing",
  "play_legacy_tray",
  "alt_words_en",
  "choice_alt_missing",
  "choice_alt_duplicate",
  "choice_alt_reveals_prompt",
  "key_point_picture",
  // SK-084: content-editor fixes hints when a lesson is opened again; archived lessons are not.
  "hint_missing",
  "hint_reveals_answer",
  "hint_too_long",
  "hint_names_position",
  // SK-174: quiz pacing is a rewrite-time concern, not for archived lessons.
  "quiz_hard_run",
  "quiz_last_item_hardest",
  // SK-191 (the topic-level ones only read live lessons).
  "quiz_true_false_count",
  "topic_na_balance",
  "quiz_na_absolute",
  "topic_longest_answer",
  "quiz_prompt_says_answer",
]);

export type Issue = {
  file: string;
  pointer: string;
  code: IssueCode;
  severity: Severity;
  message: string;
  /** SK-191 topic-level codes: the questions behind the line. */
  related?: { file: string; pointer: string }[];
};
export type AgeDoc = {
  display: string;
  data: Record<string, unknown> & { kind: ContentKind };
  /** Markdown only: the `>` note lines (text after ">"), for what authors write there (SK-069 "Ghép ý chính"). */
  notes?: { line: number; text: string }[];
  /** Markdown only (SK-078): the ## Chơi block that convert read but left out of `data` (build_tray). */
  legacyPlay?: { type: string; block?: unknown };
};
export type AgeRulesOptions = {
  /** Lowest app version of every topic (--min-app-version); block min_app_version can raise it. */
  minAppVersion: string;
  /** build: format_not_rendered is an error; validate: a warning. */
  mode: "build" | "validate";
  /** How the rules file is named in messages. */
  rulesDisplay: string;
  /**
   * Pictures of other lessons, for image_reuse_target_missing. Default: the lessons of `docs` only
   * (a lesson outside the call is not checked). The markdown path also reads the content root.
   */
  reuseLookup?: ReuseLookup;
};

/** A lesson a brief points to: topic slug, and its slug or its order in that topic. */
export type ReusePlace = { topic: string; slug?: string; order?: number };
/**
 * Pictures of the lesson at `place` (image refs + SK-078 legacy tray keys), "missing" when the
 * lesson does not exist, undefined when it cannot be known here (not in the call).
 */
export type ReuseLookup = (place: ReusePlace) => { refs: ImageRef[] } | "missing" | undefined;

type Entry = { key: string; image?: unknown; label?: { en?: string }; correct?: boolean };
type QuizItem = {
  key: string;
  format: string;
  dok: number;
  image?: unknown;
  misconception_id?: string;
  instruction?: { en?: string };
  options?: Entry[];
  items?: Entry[];
  bank?: Entry[];
  answers?: string[];
  /** SK-080: arrange_board. */
  cards?: Entry[];
};
type VocabTerm = { key: string; term?: { en?: string }; tier?: "core" | "extra" };

/** Array counted by option_count, per format; true_false has none. */
const COUNTED: Readonly<Record<string, { field: "options" | "items" | "bank"; noun: string }>> = {
  single_choice: { field: "options", noun: "lựa chọn" },
  multi_choice: { field: "options", noun: "lựa chọn" },
  picture_bar_chart: { field: "options", noun: "lựa chọn" },
  order_sequence: { field: "items", noun: "thẻ" },
  fill_blank_bank: { field: "bank", noun: "từ trong ngân hàng" },
};
/** Formats whose options are picture cards (choice_option). Not picture_bar_chart: the child taps a bar, options carry no image (SK-043, 14/11). */
const CHOICE_FORMATS = new Set(["single_choice", "multi_choice"]);
const SECTIONS = [
  { field: "warmup", name: "Khởi động", formats: (a: Authoring) => a.warmup_formats },
  { field: "quiz", name: "Quiz", formats: (a: Authoring) => a.quiz_formats },
] as const;

const range = ([min, max]: Range) => (min === max ? `${min}` : `${min}–${max}`);
const outside = (n: number, [min, max]: Range) => n < min || n > max;

/** Sentences of an EN string: split after . ! ? … followed by space. */
export function sentencesOf(text: string): string[] {
  return text.split(/(?<=[.!?…])\s+/).map((part) => part.trim()).filter(Boolean);
}

/** Words of one sentence: whitespace tokens with a letter or digit (a blank {1} counts as a word; "—" does not). */
export function countWords(sentence: string): number {
  return sentence.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** "[<code>] <message>", the part after the pointer (build prints its problems as <file> <pointer> <text>). */
export function issueText(issue: Issue): string {
  return `[${issue.code}] ${issue.severity === "warning" ? "cảnh báo: " : ""}${issue.message}`;
}

/** <file> <JSON pointer> [<code>] <message> */
export function formatIssue(issue: Issue): string {
  return `${issue.file} ${displayPointer(issue.pointer)} ${issueText(issue)}`;
}

/**
 * cover_image_unknown: frontmatter cover_image (JSON cover_image.image_key) must be the image key of
 * an Image of this lesson, as in its image selection file (learn.explore.explore_water, q3.q3_river).
 * The pictures of a dropped tray (legacy_tray_images) do not count: they are not in the pack.
 */
function checkCoverImage(lesson: AgeDoc, push: Push): void {
  const cover = lesson.data.cover_image as { image_key?: unknown } | undefined;
  if (typeof cover?.image_key !== "string") return;
  const key = cover.image_key;
  const refs = imageRefs("lesson", lesson.data);
  const found = refs.find((ref) => ref.key === key);
  if (found) {
    const alt = found.image.alt as { en?: unknown; vi?: unknown } | undefined;
    const blank = (v: unknown) => typeof v !== "string" || v.trim() === "";
    const missing = [blank(alt?.en) ? "alt.en" : "", blank(alt?.vi) ? "alt.vi" : ""].filter(Boolean);
    if (missing.length) push(lesson, "/cover_image", "cover_image_alt_missing", `cover_image: ${key}: hình này thiếu ${missing.join(" và ")}; điền alt EN và VI cho hình trước khi dùng làm ảnh bìa`);
    return;
  }
  const hint = findRef(refs, key.slice(key.lastIndexOf(".") + 1));
  const legacy = legacyTrayKeyRefs(lesson.data).some((ref) => ref.key === key);
  const why = legacy ? "đây là hình của khay cũ đã bỏ (SK-078), không vào gói" : "bài không có hình mang khoá này";
  push(lesson, "/cover_image", "cover_image_unknown", `cover_image: ${key}: ${why}${hint ? ` (có phải ${hint.key}?)` : ""}; dùng khoá hình như trong file chọn ảnh của bài (vd ${refs[0]?.key ?? "learn.explore.explore_water"})`);
}

/** lesson_order_duplicate: live lessons of one topic (archived ones already left out) sharing an `order`. */
function checkOrderDuplicates(live: AgeDoc[], push: Push): void {
  const byOrder = new Map<number, AgeDoc[]>();
  for (const lesson of live) {
    const order = Number(lesson.data.order);
    byOrder.set(order, [...(byOrder.get(order) ?? []), lesson]);
  }
  for (const [order, same] of byOrder) {
    if (same.length < 2) continue;
    for (const lesson of same) {
      const others = same.filter((other) => other !== lesson).map((other) => String(other.data.slug));
      push(lesson, "/order", "lesson_order_duplicate", `order ${order} trùng với bài ${others.join(", ")} cùng chủ đề (không tính bài lưu kho): thứ tự danh sách và số "Bài ${order}" không rõ; đổi order và tên file của một bài`);
    }
  }
}

export function checkAgeRules(docs: AgeDoc[], rules: Rules, options: AgeRulesOptions): Issue[] {
  const issues: Issue[] = [];
  const topics = docs.filter((doc) => doc.data.kind === "topic");
  const lessons = docs.filter((doc) => doc.data.kind === "lesson");
  const reuseLookup = options.reuseLookup ?? reuseLookupOf(docs);
  for (const topic of topics) {
    const group = String(topic.data.age_group);
    const authoring = authoringOf(rules, group);
    const own = lessons.filter((lesson) => lesson.data.topic_id === topic.data.id);
    // SK-062: an archived topic archives all of its lessons.
    const archived = (doc: AgeDoc) => topic.data.archived === true || doc.data.archived === true;
    const live = own.filter((lesson) => !archived(lesson));
    const push = (doc: AgeDoc, pointer: string, code: IssueCode, message: string, severity: Severity = ISSUE_LEVELS[code] === "warning" ? "warning" : "error") => {
      if (ARCHIVED_SKIPS.has(code) && archived(doc)) return;
      issues.push({ file: doc.display, pointer, code, severity, message });
    };

    if (!authoring) {
      const why = Object.hasOwn(rules, group) ? `nhóm tuổi ${group} chưa có authoring trong ${options.rulesDisplay}` : `nhóm tuổi ${group} không có trong ${options.rulesDisplay}`;
      push(topic, "/age_group", "age_rules_missing", `${why}; chưa kiểm được luật soạn theo tuổi`);
    }
    // Same as build: the topic needs the newest of --min-app-version and every block min_app_version.
    const versions = [options.minAppVersion];
    for (const doc of [topic, ...own]) for (const pointer of locateCommon(doc.data.kind, doc.data, "AppVersion")) versions.push(String(getAt(doc.data, pointer)));
    const appVersion = maxAppVersion(versions);

    for (const lesson of own) {
      for (const section of SECTIONS) {
        const list = (lesson.data[section.field] ?? []) as QuizItem[];
        list.forEach((item, i) => {
          const pointer = `/${section.field}/${i}`;
          if (authoring) checkItem(lesson, item, pointer, section.name, section.formats(authoring), authoring, group, push);
          const first = firstAppVersion(item.format, group);
          // A format the group's rules do not allow already has age_format_not_allowed: one line per problem.
          const notAllowed = authoring !== undefined && !section.formats(authoring).includes(item.format);
          if (!notAllowed && (first === null || compareAppVersions(first, appVersion) > 0)) {
            const since = first === null ? `chưa bản app nào hiện được format này ở nhóm ${group}` : `app hiện được từ ${first}, cần --min-app-version ${first} trở lên`;
            const effect = options.mode === "build" ? "app cũ sẽ bỏ câu này" : "build sẽ báo lỗi";
            push(lesson, `${pointer}/format`, "format_not_rendered", `format ${item.format} chưa hiện được ở app ${appVersion}: ${since}; ${effect}`, options.mode === "build" ? "error" : "warning");
          }
        });
      }
      if (authoring) checkQuiz(lesson, (lesson.data.quiz ?? []) as QuizItem[], authoring, group, push);
      checkSingleCorrect(lesson, lesson.data, push);
      checkPlayType(lesson, lesson.data.play as { type?: string } | undefined, authoring, group, push);
      // SK-080: a Chơi type needs an app that draws it too; an older app skips the Chơi step.
      const playType = (lesson.data.play as { type?: string } | undefined)?.type;
      if (playType !== undefined && playTypesFor(group, authoring).includes(playType)) {
        const first = playFirstAppVersion(playType, group);
        if (first === null || compareAppVersions(first, appVersion) > 0) {
          const since = first === null ? `chưa bản app nào vẽ được dạng Chơi này ở nhóm ${group}` : `app vẽ được từ ${first}, cần --min-app-version ${first} trở lên`;
          const effect = options.mode === "build" ? "app cũ sẽ bỏ bước Chơi" : "build sẽ báo lỗi";
          push(lesson, "/play/type", "format_not_rendered", `Chơi ${playType} chưa hiện được ở app ${appVersion}: ${since}; ${effect}`, options.mode === "build" ? "error" : "warning");
        }
      }
      // SK-101: read_passage, home_experiment, open_response need an app that draws them; an older app skips them.
      for (const { pointer, type } of scientistBlocks(lesson.data)) {
        const first = blockFirstAppVersion(type);
        if (first !== undefined && (first === null || compareAppVersions(first, appVersion) > 0)) {
          const since = first === null ? "chưa bản app nào vẽ được block này" : `app vẽ được từ ${first}, cần --min-app-version ${first} trở lên`;
          const effect = options.mode === "build" ? "app cũ sẽ bỏ phần này" : "build sẽ báo lỗi";
          push(lesson, `${pointer}/type`, "format_not_rendered", `${type} chưa hiện được ở app ${appVersion}: ${since}; ${effect}`, options.mode === "build" ? "error" : "warning");
        }
      }
      checkScientistLesson(lesson, authoring, group, push);
      // SK-188: motion_scene needs an app that draws it; an older app skips the block (the Học page is simply missing).
      for (const { pointer } of sceneBlocks(lesson.data)) {
        const first = blockFirstAppVersion("motion_scene");
        if (first !== undefined && (first === null || compareAppVersions(first, appVersion) > 0)) {
          const since = first === null ? "chưa bản app nào vẽ được cảnh chuyển động" : `app vẽ được từ ${first}, cần --min-app-version ${first} trở lên`;
          const effect = options.mode === "build" ? "app cũ sẽ bỏ trang cảnh" : "build sẽ báo lỗi";
          push(lesson, `${pointer}/type`, "format_not_rendered", `motion_scene chưa hiện được ở app ${appVersion}: ${since}; ${effect}`, options.mode === "build" ? "error" : "warning");
        }
      }
      checkSceneLesson(lesson, authoring?.scene, options.mode, push);
      if ((lesson.data.play as { type?: string } | undefined)?.type === "arrange_board") checkArrange(lesson, lesson.data.play as ArrangeBoard, "/play", "Chơi", authoring, group, push);
      checkLayoutMismatch(lesson, push);
      if (authoring?.play_message_max_chars) checkPlayMessages(lesson, authoring.play_message_max_chars, group, (rules as Record<string, { arrange_mode?: string } | undefined>)[group]?.arrange_mode, push);
      checkSort(lesson, lesson.data.play as Sort | undefined, authoring, group, { topic: String(topic.data.slug), slug: String(lesson.data.slug), order: Number(lesson.data.order) }, push);
      if (authoring?.vocab_item_uses_lesson_word === true) checkVocabItems(lesson, push);
      checkCoverImage(lesson, push);
    }
    checkOrderDuplicates(live, push);
    if (authoring?.home_experiment) checkExperimentTopic(topic, live, authoring.home_experiment, group, push);
    if (authoring?.multi_choice_correct_spread !== undefined) checkCorrectSpread(topic, live, authoring.multi_choice_correct_spread, group, push);
    if (authoring?.image_search_keywords === true) {
      for (const doc of [topic, ...own]) {
        const here = { topic: String(topic.data.slug), slug: doc.data.kind === "lesson" ? String(doc.data.slug) : undefined, order: doc.data.kind === "lesson" ? Number(doc.data.order) : undefined };
        checkBriefs(doc, here, push);
        checkReuseTargets(doc, here, reuseLookup, push);
      }
    }
    if (authoring?.max_words_en !== undefined) {
      for (const doc of [topic, ...own]) checkWords(doc, authoring.max_words_en, group, push);
    }
    for (const lesson of own) checkFacts(lesson, authoring?.max_words_en, group, push);
    if (authoring && authoring.hint_warnings !== false) for (const lesson of own) checkHints(lesson, authoring?.max_words_en, group, push);
    // SK-069: on by default (rules.json can turn them off); not checked without authoring, like the other age rules.
    if (authoring) for (const doc of [topic, ...own]) checkAltWords(doc, authoring.alt_max_words_en ?? ALT_MAX_WORDS_EN, push);
    // SK-175: Explorer only, and only when rules.json lists the function words.
    if (group === "explorer" && authoring?.choice_alt_function_words) for (const lesson of own) checkChoiceAlts(lesson, authoring.choice_alt_function_words, push);
    if (authoring && authoring.key_point_picture !== false) for (const lesson of own) checkKeyPoints(lesson, push);
    if (authoring?.quiz_lint) checkQuizLint(topic, live, topic.data.archived === true, authoring.quiz_lint, group, issues);
  }
  return issues;
}

/** SK-191: validate/quiz-lint.ts on the live lessons of a topic (archived content gets no line). */
function checkQuizLint(topic: AgeDoc, live: AgeDoc[], archived: boolean, rules: QuizLintRules, group: string, issues: Issue[]): void {
  const findings: LintFinding<AgeDoc>[] = [...live.flatMap((lesson) => lintLesson(lesson, rules, sameWord, group)), ...(archived ? [] : lintTopic(topic, live, rules, group))];
  for (const { doc, pointer, code, message, related } of findings) {
    issues.push({ file: doc.display, pointer, code, severity: "warning", message, ...(related ? { related: related.map((entry) => ({ file: entry.doc.display, pointer: entry.pointer })) } : {}) });
  }
}

/** imageRefs walks the schema (slow): once per document for checkBriefs, checkSort and checkAltWords. */
const REFS = new WeakMap<object, ReturnType<typeof imageRefs>>();
function refsOf(doc: AgeDoc): ReturnType<typeof imageRefs> {
  let refs = REFS.get(doc.data);
  if (!refs) REFS.set(doc.data, (refs = imageRefs(doc.data.kind, doc.data)));
  return refs;
}

export type Push = (doc: AgeDoc, pointer: string, code: IssueCode, message: string, severity?: Severity) => void;

function checkItem(doc: AgeDoc, item: QuizItem, pointer: string, sectionName: string, allowed: string[], authoring: Authoring, group: string, push: Push) {
  if (!allowed.includes(item.format)) {
    push(doc, `${pointer}/format`, "age_format_not_allowed", `format ${item.format} không dùng ở ${sectionName} của nhóm ${group} (được dùng: ${allowed.join(", ")})`);
    return;
  }
  const counted = COUNTED[item.format];
  const limits = authoring.option_count[item.format];
  if (counted && limits) {
    const n = item[counted.field]?.length ?? 0;
    if (outside(n, limits)) push(doc, `${pointer}/${counted.field}`, "age_option_count", `${item.format} có ${n} ${counted.noun}; nhóm ${group} cần ${range(limits)}`);
  }
  const missing: Missing[] = [];
  // SK-080: the board is the picture of an arrange_board question; its cards carry the pictures.
  if (item.image === undefined && item.format !== "arrange_board") {
    if (item.format === "true_false") missing.push({ pointer, slot: "true_false", key: item.key });
    missing.push({ pointer, slot: "question", key: item.key });
  }
  if (CHOICE_FORMATS.has(item.format)) item.options?.forEach((option, j) => option.image === undefined && missing.push({ pointer: `${pointer}/options/${j}`, slot: "choice_option", key: option.key }));
  if (item.format === "order_sequence") item.items?.forEach((card, j) => card.image === undefined && missing.push({ pointer: `${pointer}/items/${j}`, slot: "sequence_item", key: card.key }));
  if (item.format === "fill_blank_bank") item.bank?.forEach((word, j) => word.image === undefined && missing.push({ pointer: `${pointer}/bank/${j}`, slot: "bank_word", key: word.key }));
  if (item.format === "arrange_board") item.cards?.forEach((card, j) => card.image === undefined && missing.push({ pointer: `${pointer}/cards/${j}`, slot: "arrange_card", key: card.key }));
  reportMissing(doc, missing, authoring, group, push);
  if (item.format === "arrange_board") checkArrange(doc, item as unknown as ArrangeBoard, pointer, sectionName, authoring, group, push);
}

export type Missing = { pointer: string; slot: ImageSlot; key: string };

/** What each slot is called: [noun for the message, "mọi …" for the rule]. */
const SLOT_WORDS: Readonly<Record<ImageSlot, [string, string]>> = {
  question: ["câu", "mọi câu Khởi động và Quiz có hình minh hoạ"],
  choice_option: ["lựa chọn", "mọi lựa chọn có hình"],
  sequence_item: ["thẻ", "mọi thẻ sắp thứ tự có hình"],
  true_false: ["câu true_false", "câu đúng/sai có hình"],
  bank_word: ["thẻ từ", "mọi thẻ từ trong ngân hàng có hình"],
  arrange_card: ["thẻ", "mọi thẻ ráp hình (arrange_board) có hình"],
  read_paragraph: ["đoạn", "mọi đoạn đọc có hình hoặc sơ đồ"],
  read_choice: ["lựa chọn Dừng lại nghĩ", "mọi lựa chọn có hình"],
  experiment_choice: ["lựa chọn", "mọi lựa chọn Dự đoán, Quan sát có hình"],
  experiment_step: ["bước", "mọi bước thí nghiệm có hình"],
  open_question: ["câu hỏi mở", "câu hỏi mở có hình minh hoạ"],
};

/**
 * One line per place (pointer): age_image_required (error) when a slot of the place is in
 * image_required, else image_missing (warning) when one is in image_expected, else nothing.
 * The first slot listed for a place names it (true_false before question).
 */
export function reportMissing(doc: AgeDoc, missing: Missing[], authoring: Authoring, group: string, push: Push) {
  const required = new Set(authoring.image_required);
  const expected = new Set(authoring.image_expected ?? []);
  const places = new Map<string, Missing[]>();
  for (const entry of missing) places.set(entry.pointer, [...(places.get(entry.pointer) ?? []), entry]);
  for (const [pointer, slots] of places) {
    const hard = slots.find((entry) => required.has(entry.slot));
    if (hard) {
      const [noun, rule] = SLOT_WORDS[hard.slot];
      const what = hard.slot === "true_false" ? " (hình vật được nói tới)" : hard.slot === "question" ? " (hình minh hoạ câu hỏi)" : "";
      push(doc, pointer, "age_image_required", `${noun} ${hard.key} thiếu image${what}; nhóm ${group} bắt buộc ${rule}`);
      continue;
    }
    const soft = slots.find((entry) => expected.has(entry.slot));
    if (soft) {
      const [noun, rule] = SLOT_WORDS[soft.slot];
      push(doc, pointer, "image_missing", `${noun} ${soft.key} thiếu image${soft.slot === "question" ? " (hình minh hoạ câu hỏi)" : ""}; nhóm ${group} cần ${rule} (SK-033)`);
    }
  }
}

/**
 * SK-071: types of ## Chơi per age group when rules.<group>.authoring.play_types is absent.
 * SK-078: build_tray is gone. SK-079: Discoverer sorts into baskets too. SK-080: arrange_board in
 * every age group.
 */
export const PLAY_TYPES_BY_AGE: Readonly<Record<string, readonly string[]>> = {
  explorer: ["sort_into_groups", "arrange_board"],
  discoverer: ["sort_into_groups", "arrange_board"],
  scientist: ["arrange_board"],
};
export const playTypesFor = (group: string, authoring: Authoring | undefined): readonly string[] => authoring?.play_types ?? PLAY_TYPES_BY_AGE[group] ?? [];

/**
 * - play_legacy_tray (warning, SK-078): the markdown ## Chơi is still a build_tray block. convert read
 *   it and left it out of the JSON (no `play` key: the lesson goes Học → Quiz); every age group, one
 *   line per lesson, none on archived content (ARCHIVED_SKIPS). Not checked against play_types.
 * - play_type_not_allowed (error, SK-071): any other type the age group does not use
 *   (sort_into_groups at Scientist, which has none yet).
 */
function checkPlayType(doc: AgeDoc, play: { type?: string } | undefined, authoring: Authoring | undefined, group: string, push: Push) {
  if (doc.legacyPlay?.type === "build_tray") {
    const next =
      group === "explorer" ? "đổi sang sort_into_groups (xếp vào giỏ, SK-071 bước 2)" : group === "discoverer" ? "khay phân nhóm đổi sang sort_into_groups (SK-079), khay vòng/chuỗi/tầng chờ arrange_board (SK-080)" : "chờ dạng Chơi mới (SK-080)";
    push(doc, "/play/type", "play_legacy_tray", `## Chơi còn là khay build_tray: khay không còn vào gói từ SK-078, bài đi thẳng Học → Quiz; ${next}. Block giữ trong markdown làm nguyên liệu`);
  }
  const type = play?.type;
  if (type === undefined) return;
  const allowed = playTypesFor(group, authoring);
  if (allowed.includes(type)) return;
  push(doc, "/play/type", "play_type_not_allowed", `type ${type} không dùng ở ## Chơi của nhóm ${group} (được dùng: ${allowed.length > 0 ? allowed.join(", ") : "chưa có dạng nào"}, SK-071)`);
}

type SortGroup = { key: string; image?: ImageNode };
type SortItem = { key: string; group?: string; image?: ImageNode; feedback?: unknown };
type Sort = { type?: string; groups?: SortGroup[]; items?: SortItem[] };

/**
 * SK-071, SK-079, sort_into_groups of ## Chơi (any age group; play_types says which may use it,
 * checkPlayType: Explorer and Discoverer):
 * - sort_count (error, SK-079): number of baskets outside authoring.sort_group_count, or of cards
 *   outside authoring.sort_item_count (Explorer 2–3 / 4–6, Discoverer 2–3 / 4–8); one line each.
 *   Without the key only the content schema limits hold (2–3 baskets; cards: block.schema.json,
 *   still 4–6 until content-schema widens it to 8 for Discoverer, SK-079).
 * - sort_image_required (error): a basket or a card without image (one line each).
 * - sort_feedback_required (error): a card without feedback (the hint the mascot says on a wrong basket).
 *   Its EN length is age_words_en (max_words_en of the group: Explorer 8, Discoverer 10).
 * - sort_image_reused (error): a basket shows the same picture as a card (the child would only
 *   match two equal pictures). Same picture = a "Dùng lại hình" brief that leads to the other one,
 *   both briefs reusing the same picture, or the same alt.en. build also compares the assets.
 * Labels (en and vi, non-empty) of baskets and cards, unique keys, item.group and a card per basket:
 * content-schema.
 */
function checkSort(doc: AgeDoc, play: Sort | undefined, authoring: Authoring | undefined, group: string, here: Here, push: Push) {
  if (play?.type !== "sort_into_groups") return;
  const groups = play.groups ?? [];
  const items = play.items ?? [];
  const counts = [
    { field: "groups", noun: "giỏ", n: groups.length, limits: authoring?.sort_group_count, key: "sort_group_count" },
    { field: "items", noun: "thẻ", n: items.length, limits: authoring?.sort_item_count, key: "sort_item_count" },
  ] as const;
  for (const { field, noun, n, limits, key } of counts) {
    if (limits && outside(n, limits)) push(doc, `/play/${field}`, "sort_count", `sort_into_groups có ${n} ${noun}; nhóm ${group} cần ${range(limits)} (${key}, SK-079)`);
  }
  const maxWords = authoring?.max_words_en;
  groups.forEach((entry, g) => {
    if (entry.image === undefined) push(doc, `/play/groups/${g}`, "sort_image_required", `giỏ ${entry.key} thiếu image (ảnh mẫu dán trên giỏ, lấy từ ô Học, SK-071)`);
  });
  items.forEach((item, j) => {
    if (item.image === undefined) push(doc, `/play/items/${j}`, "sort_image_required", `thẻ ${item.key} thiếu image (mọi thẻ xếp vào giỏ có hình, SK-071)`);
    if (item.feedback === undefined) push(doc, `/play/items/${j}`, "sort_feedback_required", `thẻ ${item.key} thiếu feedback.en/feedback.vi (gợi ý khi xếp sai, ${maxWords === undefined ? "" : `≤ ${maxWords} từ EN, `}không nói đáp án, SK-071)`);
  });
  const refs = refsOf(doc);
  const pictureOf = (pointer: string): { id: string; alt: string } | undefined => {
    const ref = refs.find((entry) => entry.pointer === pointer);
    if (!ref) return undefined;
    let current = ref;
    const seen = new Set<string>([current.key]);
    for (;;) {
      const cross = crossReuse(current.image.brief, here);
      if (cross) return { id: `${cross.lesson.topic ?? here.topic}/${cross.lesson.slug ?? cross.lesson.order}/${cross.tokens[0] ?? ""}`, alt: factKey(ref.image.alt.en) };
      const target = reuseTarget(current.image.brief, refs, current.key, here);
      const next = target === undefined ? undefined : refs.find((entry) => entry.key === target);
      if (!next || seen.has(next.key)) return { id: current.key, alt: factKey(ref.image.alt.en) };
      seen.add(next.key);
      current = next;
    }
  };
  const cards = items.map((item, j) => ({ item, picture: pictureOf(`/play/items/${j}/image`) }));
  groups.forEach((entry, g) => {
    const basket = pictureOf(`/play/groups/${g}/image`);
    if (!basket) return;
    for (const { item, picture } of cards) {
      if (!picture) continue;
      const how = picture.id === basket.id ? `cùng một hình (${basket.id})` : picture.alt !== "" && picture.alt === basket.alt ? `cùng alt.en "${entry.image!.alt.en}"` : undefined;
      if (how) push(doc, `/play/groups/${g}/image`, "sort_image_reused", `ảnh giỏ ${entry.key} trùng ảnh thẻ ${item.key} (${how}): bé chỉ cần ghép hai hình giống nhau; lấy ảnh khác ở ô Học, con vật khác loài với mọi thẻ (SK-071)`);
    }
  });
}

type ArrangeCard = { key: string; label?: { en?: string; vi?: string }; image?: ImageNode; feedback?: unknown };
type ArrangeBoard = { type?: string; format?: string; layout?: string; slots?: { key: string; answer: string }[]; cards?: ArrangeCard[]; fixed?: string[] };

/**
 * SK-080, arrange_board of ## Chơi (`/play`) or of a warm-up / quiz item (any age group; play_types
 * and quiz_formats say which may use it). Shape, answers, fixed slots and cycle_needs_fixed:
 * content-schema (refs.mjs).
 * - arrange_layout_not_allowed (error): layout not in authoring.arrange_layouts of the group.
 * - arrange_card_count (error): cards the child places (cards − cards of fixed slots) outside
 *   authoring.arrange_card_count (Explorer 3–5, Discoverer 3–6, Scientist 4–6).
 * - pictures of the cards: image_required / image_expected slot arrange_card (age_image_required,
 *   image_missing); cards of fixed slots too (they are shown on the board).
 * - arrange_feedback_required (error, Chơi only): a card the child places without feedback (the
 *   mascot says it on a wrong place; Explorer always, Discoverer on "Nghe gợi ý"). A quiz item has
 *   hint and explanation_* instead. Its EN length is age_words_en like every Spoken.
 * - arrange_slot_count_explorer (warning): Explorer board with more slots than
 *   EXPLORER_ARRANGE_MAX_SLOTS of its layout (axis > 4, cycle > 5, stack > 4).
 */
/**
 * SK-080 (designer spec 29/11, tester E1e lỗi 3): most places (fixed slots included) of an Explorer
 * arrange_board per layout before a place gets under the 72 pt touch target on iPhone 16. row is not
 * listed: from 5 places the app folds it into a two-row snake.
 */
export const EXPLORER_ARRANGE_MAX_SLOTS: Readonly<Record<string, number>> = { axis: 4, cycle: 5, stack: 4 };

function checkArrange(doc: AgeDoc, board: ArrangeBoard, pointer: string, where: string, authoring: Authoring | undefined, group: string, push: Push) {
  const layouts = authoring?.arrange_layouts;
  if (layouts && board.layout !== undefined && !layouts.includes(board.layout)) {
    push(doc, `${pointer}/layout`, "arrange_layout_not_allowed", `arrange_board layout ${board.layout} không dùng ở ${where} của nhóm ${group} (được dùng: ${layouts.join(", ")}; arrange_layouts, SK-080)`);
  }
  const cards = board.cards ?? [];
  // A fixed key with no slot (already md_ref_unknown / arrange_fixed_unknown) adds nothing (tester 29/11).
  const fixedCards = new Set((board.fixed ?? []).flatMap((slot) => board.slots?.find((entry) => entry.key === slot)?.answer ?? []));
  const placed = cards.filter((card) => !fixedCards.has(card.key));
  const limits = authoring?.arrange_card_count;
  if (limits && outside(placed.length, limits)) {
    const fixedNote = fixedCards.size > 0 ? ` (${cards.length} thẻ, ${fixedCards.size} ở ô mốc)` : "";
    push(doc, `${pointer}/cards`, "arrange_card_count", `arrange_board có ${placed.length} thẻ bé phải đặt${fixedNote}; nhóm ${group} cần ${range(limits)} (arrange_card_count, SK-080)`);
  }
  const slotMax = group === "explorer" && board.layout !== undefined ? EXPLORER_ARRANGE_MAX_SLOTS[board.layout] : undefined;
  const slotCount = board.slots?.length ?? 0;
  if (slotMax !== undefined && slotCount > slotMax) {
    push(doc, `${pointer}/slots`, "arrange_slot_count_explorer", `arrange_board layout ${board.layout} có ${slotCount} ô; Explorer nên ≤ ${slotMax} ô (ô nhỏ hơn vùng chạm 72 pt trên iPhone; designer/tester SK-080)`);
  }
  checkArrangeLabels(doc, cards, pointer, authoring, group, push);
  if (pointer === "/play" && authoring) {
    const missing = cards.flatMap((card, j) => (card.image === undefined ? [{ pointer: `${pointer}/cards/${j}`, slot: "arrange_card" as const, key: card.key }] : []));
    reportMissing(doc, missing, authoring, group, push);
  }
  if (pointer !== "/play") return;
  const maxWords = authoring?.max_words_en;
  cards.forEach((card, j) => {
    if (!fixedCards.has(card.key) && card.feedback === undefined) push(doc, `${pointer}/cards/${j}`, "arrange_feedback_required", `thẻ ${card.key} thiếu feedback.en/feedback.vi (gợi ý khi đặt sai, ${maxWords === undefined ? "" : `≤ ${maxWords} từ EN, `}không nói đáp án, SK-080)`);
  });
}

/**
 * Words of an EN card name as the card face can break it (SK-116, arrange_word_long): split on
 * spaces and after a hyphen; punctuation stuck to a word stays with it (it takes room on that line).
 */
export function labelWords(text: string): string[] {
  return text.normalize("NFC").split(/\s+|(?<=-)/u).filter((word) => word !== "");
}

/**
 * SK-116 (designer spec S2), every card of an arrange_board (Chơi and Quiz, fixed cards too: they are
 * drawn on the board), only when the group has the keys (Discoverer, Scientist; Explorer cards show
 * no name). Characters: charsOf (Unicode after NFC, spaces and punctuation included).
 * - arrange_label_long (warning): label.en / label.vi longer than arrange_label_max_chars; one line per card.
 * - arrange_word_long (warning): an EN word longer than arrange_label_max_word_chars_en (breaks mid-word).
 */
function checkArrangeLabels(doc: AgeDoc, cards: ArrangeCard[], pointer: string, authoring: Authoring | undefined, group: string, push: Push) {
  const max = authoring?.arrange_label_max_chars;
  const maxWord = authoring?.arrange_label_max_word_chars_en;
  cards.forEach((card, j) => {
    if (max) {
      const over = (["en", "vi"] as const).flatMap((lang) => {
        const text = card.label?.[lang];
        const n = text === undefined ? 0 : charsOf(text);
        return n > max[lang] ? [`label.${lang} ${n} > ${max[lang]}`] : [];
      });
      if (over.length > 0) push(doc, `${pointer}/cards/${j}/label`, "arrange_label_long", `${card.key}: ${over.join(", ")} ký tự (tên thẻ cắt "…" trên iPhone; nhóm ${group}, arrange_label_max_chars, SK-116); rút còn tên + một ý ngắn, chi tiết sang feedback`);
    }
    if (maxWord !== undefined && card.label?.en !== undefined) {
      const long = labelWords(card.label.en).filter((word) => [...word].length > maxWord);
      if (long.length > 0) push(doc, `${pointer}/cards/${j}/label/en`, "arrange_word_long", `${card.key}: từ EN ${long.map((word) => `"${word}" ${[...word].length}`).join(", ")} > ${maxWord} ký tự (gãy giữa từ trên mặt thẻ; arrange_label_max_word_chars_en, SK-116)`);
    }
  });
}

type PlayLines = { messages?: Record<string, { en?: string; vi?: string } | undefined>; cards?: { key: string; feedback?: { en?: string; vi?: string } }[]; items?: { key: string; feedback?: { en?: string; vi?: string } }[] };

/**
 * SK-116 (designer spec S2, S7) play_message_long (warning): what the mascot bubble of ## Chơi says,
 * every `messages.*` and every card `feedback` (arrange_board cards of one_slot_at_a_time boards, sort_into_groups items), longer
 * than play_message_max_chars of the group (Discoverer, Scientist EN 78 / VI 100; Explorer 66 / 80).
 * One line per sentence and language.
 */
function checkPlayMessages(lesson: AgeDoc, max: { en: number; vi: number }, group: string, arrangeMode: string | undefined, push: Push) {
  const play = lesson.data.play as (PlayLines & { type?: string }) | undefined;
  if (!play) return;
  // SK-166 (ios-dev): an arrange_board played as check_all (Discoverer, Scientist; also when the key is missing) only speaks a
  // card's feedback, the bubble never shows it, so it cannot be cut. one_slot_at_a_time (Explorer) shows it.
  const feedbackShown = !(play.type === "arrange_board" && arrangeMode !== "one_slot_at_a_time");
  const lines: { pointer: string; what: string; text?: { en?: string; vi?: string } }[] = [];
  for (const [name, text] of Object.entries(play.messages ?? {})) lines.push({ pointer: `/play/messages/${name}`, what: `messages.${name}`, text });
  for (const field of ["cards", "items"] as const) {
    if (field === "cards" && !feedbackShown) continue;
    (play[field] ?? []).forEach((entry, j) => entry.feedback && lines.push({ pointer: `/play/${field}/${j}/feedback`, what: `${entry.key} feedback`, text: entry.feedback }));
  }
  for (const line of lines) {
    for (const lang of ["en", "vi"] as const) {
      const text = line.text?.[lang];
      if (text === undefined) continue;
      const n = charsOf(text);
      if (n > max[lang]) push(lesson, `${line.pointer}/${lang}`, "play_message_long", `${line.what}.${lang} ${n} > ${max[lang]} ký tự (bong bóng lời màn Chơi; nhóm ${group}, play_message_max_chars, SK-116)`);
    }
  }
}

/** SK-080: layouts (and formats) that draw each thinking tool; a tool not listed is not checked. */
export const THINKING_TOOL_SHAPES: Readonly<Record<string, readonly string[]>> = {
  sequence: ["row"],
  causal_chain: ["row"],
  cluster: ["groups", "venn", "tree"],
  feedback_loop: ["cycle"],
  spectrum: ["axis"],
  timeline: ["axis"],
  layer: ["stack"],
  comparison: ["table", "picture_bar_chart"],
  hierarchy: ["tree"],
};

/**
 * - arrange_layout_mismatch (warning, SK-080): the lesson has thinking_tool and its Chơi (arrange_board
 *   layout; sort_into_groups counts as groups) or quiz item 5 (arrange_board layout, picture_bar_chart)
 *   draws another shape than THINKING_TOOL_SHAPES gives. Other Chơi types and quiz formats are not
 *   shapes, so they are not compared.
 */
function checkLayoutMismatch(doc: AgeDoc, push: Push) {
  const tool = doc.data.thinking_tool;
  if (typeof tool !== "string") return;
  const shapes = THINKING_TOOL_SHAPES[tool];
  if (!shapes) return;
  const play = doc.data.play as ArrangeBoard | undefined;
  const places: { pointer: string; shape: string; what: string }[] = [];
  if (play?.type === "arrange_board" && play.layout) places.push({ pointer: "/play/layout", shape: play.layout, what: `Chơi arrange_board layout ${play.layout}` });
  if (play?.type === "sort_into_groups") places.push({ pointer: "/play/type", shape: "groups", what: "Chơi sort_into_groups (giỏ = groups)" });
  const q5 = ((doc.data.quiz ?? []) as ArrangeBoard[])[4];
  if (q5?.format === "arrange_board" && q5.layout) places.push({ pointer: "/quiz/4/layout", shape: q5.layout, what: `câu 5 arrange_board layout ${q5.layout}` });
  if (q5?.format === "picture_bar_chart") places.push({ pointer: "/quiz/4/format", shape: "picture_bar_chart", what: "câu 5 picture_bar_chart" });
  for (const place of places) {
    if (!shapes.includes(place.shape)) push(doc, place.pointer, "arrange_layout_mismatch", `${place.what} lệch hình tư duy thinking_tool: ${tool} của bài (hình hợp: ${shapes.join(", ")}; SK-080)`);
  }
}

/**
 * Every Image brief carries "Từ khoá tìm ảnh (EN): …", or reuses another picture ("Dùng lại hình
 * `<key>`…", no keywords needed). A reuse of this document must name one of its keys; a reuse of
 * another lesson is not checked here (that lesson may not be in the call). A composed brief
 * ("[sơ đồ ghép ảnh]", dev 10/11) needs keywords only for the parts still to find: it is fine
 * with keywords, "Từ khoá cho <phần>: …", or at least one reused picture in backticks. A brief
 * for a picture Science Kids draws ("[hình vẽ]", dev 10/11) needs no keywords: nothing is searched.
 */
function checkBriefs(doc: AgeDoc, here: Here, push: Push) {
  const refs = refsOf(doc);
  // SK-078: a reuse may still name a picture of the dropped markdown tray (kept in the selection file):
  // markdown has the block (legacyPlay), JSON has its image keys (legacy_tray_images, written by import).
  const targets = [...refs, ...(doc.legacyPlay ? legacyPlayRefs(doc.data, doc.legacyPlay.block) : []), ...legacyTrayKeyRefs(doc.data)];
  for (const ref of refs) {
    const brief = ref.image.brief;
    if (brief === undefined) {
      push(doc, ref.pointer, "image_brief_keywords", `hình ${ref.key} chưa có brief nên chưa có "${KEYWORDS_LABEL} …" (từ khoá tiếng Anh cho content-cli images search)`);
    } else if (isComposedBrief(brief)) {
      if (composedPartSearches(brief).length === 0 && composedReuses(brief, targets, ref.key, here).length === 0) {
        push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief ghép của hình ${ref.key} không có "${KEYWORDS_LABEL} …" cho ảnh cần tìm và không nêu hình dùng lại nào (vd "dùng lại hình \`tray_sea\`"; bài khác thì "\`<bài>/<key>\`")`);
      }
    } else if (isReuseBrief(brief)) {
      if (!crossReuse(brief, here) && reuseTarget(brief, targets, ref.key, here) === undefined) {
        push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief "Dùng lại …" của hình ${ref.key} không nêu key của hình nào trong bài (vd "Dùng lại hình \`tray_sea\`."; bài khác thì thêm "ở bài \`<chủ đề>/<bài>\`")`);
      }
    } else if (isOwnBrief(brief)) {
      // Drawn by Science Kids: the brief says what to draw, no search.
    } else if (briefKeywords(brief) === undefined) {
      push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief của hình ${ref.key} thiếu "${KEYWORDS_LABEL} …" ở cuối dòng (từ khoá cho images search); hình dùng lại thì mở đầu bằng "Dùng lại hình \`<key>\`."`);
    }
  }
}

/**
 * Pictures a lesson offers to a "Dùng lại hình" brief of another lesson: its image refs plus the
 * pictures of a dropped tray (SK-078: legacy_tray_images in JSON and in converted markdown, the
 * ## Chơi block read by convert). The selection file keeps those, so a reuse of them still works.
 */
export function reusableRefs(doc: AgeDoc): ImageRef[] {
  return [...refsOf(doc), ...(doc.legacyPlay ? legacyPlayRefs(doc.data, doc.legacyPlay.block) : []), ...legacyTrayKeyRefs(doc.data)];
}

/**
 * ReuseLookup over the lessons of `docs` (a lesson finds its topic through topic_id); `fallback`
 * answers for a lesson that is not among them. A document whose pictures cannot be listed (shape
 * not valid yet) answers undefined: nothing is reported against it.
 */
export function reuseLookupOf(docs: AgeDoc[], fallback?: ReuseLookup): ReuseLookup {
  const topicSlugs = new Map(docs.filter((doc) => doc.data.kind === "topic").map((doc) => [doc.data.id, String(doc.data.slug)]));
  const lessons = docs
    .filter((doc) => doc.data.kind === "lesson")
    .map((doc) => ({ doc, topic: topicSlugs.get(doc.data.topic_id), slug: String(doc.data.slug), order: Number(doc.data.order) }));
  return (place) => {
    const found = lessons.find((entry) => entry.topic === place.topic && (place.slug !== undefined ? entry.slug === place.slug : entry.order === place.order));
    if (!found) return fallback?.(place);
    try {
      return { refs: reusableRefs(found.doc) };
    } catch {
      return undefined;
    }
  };
}

const placeText = (place: ReusePlace) => (place.slug !== undefined ? `${place.topic}/${place.slug}` : `bài ${place.order} của ${place.topic}`);

/**
 * image_reuse_target_missing (warning, SK-071 tester 29/11): a brief that reuses a picture of another
 * lesson ("Dùng lại hình `<key>` ở bài `<topic>/<lesson>`", "ở bài hai", `<topic>/<lesson>/<key>`, or
 * a part of a composed brief) whose lesson no longer has that key (dropped tray keys still count:
 * legacy_tray_images), or a lesson that does not exist. A lesson the lookup does not know (JSON
 * validate without that file) is not checked. A brief without any key in it is left to checkBriefs.
 */
function checkReuseTargets(doc: AgeDoc, here: Here, lookup: ReuseLookup, push: Push) {
  for (const ref of refsOf(doc)) {
    const brief = ref.image.brief;
    const wanted: { tokens: string[]; place: ReusePlace }[] = [];
    if (isComposedBrief(brief)) {
      for (const reuse of composedReuses(brief, [], ref.key, here)) {
        const lesson = reuse.part.lesson;
        if (lesson === undefined) continue;
        const cut = lesson.lastIndexOf("/");
        wanted.push({ tokens: [reuse.part.same_as], place: { topic: lesson.slice(0, cut), slug: lesson.slice(cut + 1) } });
      }
    } else {
      const cross = crossReuse(brief, here);
      const topic = cross?.lesson.topic ?? here.topic;
      if (cross && topic !== undefined && cross.tokens.length > 0) {
        wanted.push({ tokens: cross.tokens, place: { topic, ...(cross.lesson.slug !== undefined ? { slug: cross.lesson.slug } : { order: cross.lesson.order }) } });
      }
    }
    for (const { tokens, place } of wanted) {
      const target = lookup(place);
      if (target === undefined) continue;
      const names = tokens.map((token) => `\`${token}\``).join(", ");
      if (target === "missing") {
        push(doc, `${ref.pointer}/brief`, "image_reuse_target_missing", `brief của hình ${ref.key} dùng lại hình ${names} ở bài ${placeText(place)}, nhưng không có bài đó; sửa tên bài trong brief (\`<chủ đề>/<slug bài>\`) hoặc tìm ảnh mới`);
      } else if (!tokens.some((token) => findRef(target.refs, token) !== undefined)) {
        push(doc, `${ref.pointer}/brief`, "image_reuse_target_missing", `brief của hình ${ref.key} dùng lại hình ${names} ở bài ${placeText(place)}, nhưng bài đó không còn hình này; trỏ sang hình đang có của bài đó (vd ảnh ô Học) hoặc tìm ảnh mới`);
      }
    }
  }
}

function checkQuiz(doc: AgeDoc, quiz: QuizItem[], authoring: Authoring, group: string, push: Push) {
  if (quiz.length === 0) return;
  if (quiz[0]!.dok !== authoring.first_item_dok) {
    push(doc, "/quiz/0/dok", "age_first_item_dok", `câu 1 là DOK ${quiz[0]!.dok}; nhóm ${group} cần câu 1 là DOK ${authoring.first_item_dok}`);
  }
  const mix = [1, 2, 3].map((dok) => quiz.filter((item) => item.dok === dok).length);
  if (mix.some((n, i) => n !== authoring.dok_mix[i])) {
    push(doc, "/quiz", "age_dok_mix", `phân bổ DOK 1·2·3 là ${mix.join("·")}; nhóm ${group} cần ${authoring.dok_mix.join("·")}`);
  }
  const misconceptions = quiz.filter((item) => item.misconception_id !== undefined).length;
  if (outside(misconceptions, authoring.misconception_items)) {
    push(doc, "/quiz", "age_misconception_count", `${misconceptions} câu có misconception_id; nhóm ${group} cần ${range(authoring.misconception_items)}`);
  }
  const formats = [...new Set(quiz.map((item) => item.format))];
  if (formats.length < authoring.min_formats) {
    push(doc, "/quiz", "age_format_variety", `quiz dùng ${formats.length} format (${formats.join(", ")}); nhóm ${group} cần ít nhất ${authoring.min_formats}`);
  }
  for (let i = 1; i < quiz.length; i++) {
    const [before, now] = [quiz[i - 1]!.dok, quiz[i]!.dok];
    if (now < before) push(doc, `/quiz/${i}/dok`, "age_dok_order", `DOK giảm từ ${before} (câu ${i}) xuống ${now} (câu ${i + 1}); quiz xếp dễ → khó`);
  }
  checkQuizPacing(doc, quiz, authoring, group, push);
}

/** SK-174: optional pacing warnings of a quiz (authoring.max_consecutive_hard, authoring.last_item_not_hardest); absent keys = off. */
function checkQuizPacing(doc: AgeDoc, quiz: QuizItem[], authoring: Authoring, group: string, push: Push) {
  const maxRun = authoring.max_consecutive_hard;
  if (maxRun !== undefined) {
    for (let i = 0; i < quiz.length; ) {
      if (quiz[i]!.dok < 2) { i++; continue; }
      let end = i;
      while (end + 1 < quiz.length && quiz[end + 1]!.dok >= 2) end++;
      const length = end - i + 1;
      if (length > maxRun) {
        const doks = quiz.slice(i, end + 1).map((item) => item.dok).join(",");
        push(doc, `/quiz/${i + maxRun}/dok`, "quiz_hard_run", `${length} câu khó (DOK ≥ 2) liền nhau từ câu ${i + 1} (DOK ${doks}); nhóm ${group} cho tối đa ${maxRun}`);
      }
      i = end + 1;
    }
  }
  if (authoring.last_item_not_hardest === true && quiz.length >= 2) {
    const doks = quiz.map((item) => item.dok);
    const hardest = Math.max(...doks);
    const last = quiz.length - 1;
    if (doks[last]! >= hardest && doks.some((dok) => dok !== hardest)) {
      push(doc, `/quiz/${last}/dok`, "quiz_last_item_hardest", `câu ${quiz.length} (DOK ${doks[last]}) là câu khó nhất của quiz (DOK ${doks.join(",")}); nhóm ${group} cần câu cuối không khó nhất`);
    }
  }
}

/**
 * SK-166: true when an instruction promises more than one right answer: "Pick all the right answers.",
 * "Pick all …", "all the right/correct answers". "Pick the right answer or answers." does not promise.
 */
export function promisesSeveralAnswers(instructionEn: string): boolean {
  return /\bpick all\b/i.test(instructionEn) || /\ball (?:of )?the (?:right|correct) answers\b/i.test(instructionEn);
}

/** multi_choice_single_correct (warning): a multi_choice of the warm-up or quiz with one right answer and an instruction that promises several. */
function checkSingleCorrect(doc: AgeDoc, data: Record<string, unknown>, push: Push) {
  for (const section of ["warmup", "quiz"] as const) {
    ((data[section] ?? []) as QuizItem[]).forEach((item, i) => {
      if (item.format !== "multi_choice" || typeof item.instruction?.en !== "string") return;
      const right = (item.options ?? []).filter((option) => option.correct === true).length;
      if (right === 1 && promisesSeveralAnswers(item.instruction.en)) {
        push(doc, `/${section}/${i}/instruction`, "multi_choice_single_correct", `câu ${item.key} là multi_choice chỉ có 1 đáp án đúng nhưng instruction hứa nhiều đáp án ("${item.instruction.en}"): đổi chữ thành "Pick the right answer or answers." hoặc đổi sang single_choice (SK-166)`);
      }
    });
  }
}

function checkWords(doc: AgeDoc, max: number, group: string, push: Push) {
  for (const { pointer, node } of collectSpoken(doc.data.kind, doc.data)) {
    // SK-070: a group fact has its own rule (fact_words_en, an error): one line per problem.
    // SK-084: a hint too (hint_too_long counts the whole hint, so it covers each of its sentences).
    if (GROUP_FACT.test(pointer) || ITEM_HINT.test(pointer)) continue;
    for (const sentence of sentencesOf(node.en)) {
      const n = countWords(sentence);
      if (n > max) push(doc, `${pointer}/en`, "age_words_en", `câu EN ${n} từ, nhóm ${group} tối đa ${max}: "${sentence}"`);
    }
  }
}

/** JSON pointer of the hint of a warm-up or quiz item: /warmup/<i>/hint, /quiz/<i>/hint. */
const ITEM_HINT = /^\/(warmup|quiz)\/\d+\/hint$/;

/** JSON pointer of the fact of an explore_groups group: /learn/<b>/groups/<g>/fact. */
const GROUP_FACT = /^\/learn\/\d+\/groups\/\d+\/fact$/;

/** SK-070, SK-076: age groups that show `fact` on the Learn page ("Bé có biết?"). Others: fact_age_group. */
export const FACT_AGE_GROUPS: ReadonlySet<string> = new Set(["explorer", "discoverer"]);

/**
 * SK-070 rule 12 (Explorer), SK-076 decision 4 (Discoverer): at most `count` numbers in fact.en,
 * each at most `max` (Discoverer: unless the lesson itself already says that number, `taught`), no
 * unit of `units` in fact.en nor of `unitsVi` in fact.vi.
 * A group without an entry is not checked. Not in content/rules.json: that file goes into the
 * manifest and only gains keys the app reads (as TRAY_RULE_BY_AGE of SK-072).
 */
export type FactNumberRule = {
  count: number;
  max: number;
  /** A number above max is fine when another EN text of the lesson says it (SK-076 decision 4); Explorer never (decision 9). */
  taught: boolean;
  /** Units the group does not use, in fact.en (whole words, plural -s) ... */
  units: readonly string[];
  /** ... and in fact.vi (whole words). */
  unitsVi: readonly string[];
  /** "degree(s)": never, or only with zero / one hundred written in words (SK-067, SK-076). */
  degrees: "never" | "zero_or_hundred_in_words";
};
/**
 * VI of the EN units (SK-076 tester dev round 3): ton/tonne → tấn; km/kilometre → km, ki-lô-mét,
 * cây số; km/h, kph → km/h, km/giờ, ki-lô-mét/giờ; mile, mph → dặm, dặm/giờ; ° → °.
 * "degree(s)" → "độ" after a number, checked apart as EN does (factDegreesVi), since "độ" alone is
 * an everyday word ("nhiệt độ", "tốc độ").
 */
export const FACT_UNITS_VI: readonly string[] = ["tấn", "km", "ki-lô-mét", "cây số", "km/h", "km/giờ", "ki-lô-mét/giờ", "dặm", "dặm/giờ", "°"];
export const FACT_NUMBER_RULES: Readonly<Record<string, FactNumberRule>> = {
  // "Không đơn vị lạ (tấn, km)" (SK-070 brief).
  // "Số không quá mười", no exception (SK-070 rule 12, SK-076 decision 9).
  explorer: { count: 1, max: 10, taught: false, units: ["ton", "tonne", "km", "kilometre", "kilometer", "km/h", "kph", "mph", "mile", "°"], unitsVi: FACT_UNITS_VI, degrees: "never" },
  // "Không dùng tấn, km/h"; distances by comparison, no km or mile (SK-076 decision 9); temperature
  // only zero and one hundred degrees C, in words (SK-076).
  discoverer: { count: 1, max: 100, taught: true, units: ["ton", "tonne", "km", "kilometre", "kilometer", "km/h", "kph", "mph", "mile", "°"], unitsVi: FACT_UNITS_VI, degrees: "zero_or_hundred_in_words" },
};

const SMALL_NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const TENS: Readonly<Record<string, number>> = { thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const SCALES: Readonly<Record<string, number>> = { hundred: 100, thousand: 1_000, million: 1_000_000, billion: 1_000_000_000 };
/** "one" after these words is a pronoun ("this one", "each one"), and before "of"/"another" too. */
const ONE_PRONOUN_BEFORE = new Set(["this", "that", "each", "every", "no", "any", "the", "which", "big", "small", "little", "only", "other"]);

/** Value of one number token, or undefined. Plural scales ("millions") count as that scale; "dozen" is 12. */
function numberToken(token: string): number | undefined {
  if (/^\d+([.,]\d+)*$/.test(token)) return Number(token.replace(/,(?=\d{3}\b)/g, "").replace(",", "."));
  const small = SMALL_NUMBERS.indexOf(token);
  if (small !== -1) return small;
  if (TENS[token] !== undefined) return TENS[token];
  const scale = token.endsWith("s") ? token.slice(0, -1) : token;
  if (SCALES[scale] !== undefined) return SCALES[scale];
  if (token === "dozen" || token === "dozens") return 12;
  return undefined;
}

export type FactNumber = { text: string; value: number };

/**
 * Numbers of an EN text: runs of number tokens ("twenty-five", "one hundred and two", "3,000")
 * are one number. Ordinals ("first"), "once", "half" are not numbers; neither are "one" as a pronoun
 * ("this one", "one of") and "one by one".
 */
export function factNumbers(text: string): FactNumber[] {
  const tokens = splitDigitsFromUnits(text.toLowerCase().normalize("NFKC")).split(/[^\p{L}\p{N}.,]+/u).map((token) => token.replace(/^[.,]+|[.,]+$/g, "")).filter(Boolean);
  const numbers: FactNumber[] = [];
  let run: string[] = [];
  let total = 0;
  let current = 0;
  const close = () => {
    if (run.length > 0) numbers.push({ text: run.join(" "), value: total + current });
    run = [];
    total = 0;
    current = 0;
  };
  // "one by one", "two by two": a way of doing, not a number.
  const idiom = new Set<number>();
  tokens.forEach((token, i) => {
    if (tokens[i + 1] === "by" && tokens[i + 2] === token && numberToken(token) !== undefined) [i, i + 1, i + 2].forEach((at) => idiom.add(at));
  });
  tokens.forEach((token, i) => {
    const value = idiom.has(i) ? undefined : numberToken(token);
    const pronoun = token === "one" && run.length === 0 && (ONE_PRONOUN_BEFORE.has(tokens[i - 1] ?? "") || ["of", "another"].includes(tokens[i + 1] ?? ""));
    if (value === undefined || pronoun) {
      // "one hundred and two": "and" between two number tokens stays in the run.
      if (token === "and" && run.length > 0 && numberToken(tokens[i + 1] ?? "") !== undefined) return;
      close();
      return;
    }
    const scale = SCALES[token.endsWith("s") ? token.slice(0, -1) : token];
    if (scale !== undefined && scale >= 1_000) {
      total += (current || 1) * scale;
      current = 0;
    } else if (scale !== undefined) {
      current = (current || 1) * scale;
    } else {
      current += value;
    }
    run.push(token);
  });
  close();
  return numbers;
}

/**
 * "300km" → "300 km", "100km/h" → "100 km/h", "5kg" → "5 kg": a unit written against its number
 * (SK-076 tester dev round 2). Digit ordinals ("3rd", "21st") stay one token, as before.
 */
function splitDigitsFromUnits(text: string): string {
  return text.replace(/(\p{N})(?!(?:st|nd|rd|th)(?!\p{L}))(?=\p{L})/gu, "$1 ");
}

/**
 * Units of `units` that the EN text uses: a word unit with no letter right before or after it
 * (plural -s), so "300km" and "300 km" both count, "smile" does not; "°" and "km/h" anywhere.
 */
const EN_UNIT = new Map<string, RegExp>();
export function factUnits(text: string, units: readonly string[]): string[] {
  const lower = text.toLowerCase();
  const pattern = (unit: string) => EN_UNIT.get(unit) ?? EN_UNIT.set(unit, new RegExp(`(?<!\\p{L})${unit}s?(?!\\p{L})`, "u")).get(unit)!;
  const found = units.filter((unit) => (/^[a-z]+$/.test(unit) ? pattern(unit).test(lower) : lower.includes(unit)));
  // "km/h" is one unit, not also "km".
  return found.includes("km/h") ? found.filter((unit) => unit !== "km") : found;
}

/**
 * VI units of `units` that the text uses: no letter right before or after (case-insensitive), so
 * "300km" and "300 km" count as km; "°" anywhere ("100°C"). A unit with "/" ("km/giờ") is one unit,
 * as "km/h" for EN: its places are taken out before the shorter units are looked for, so
 * "100 km/giờ" is km/giờ only, and "đi 5 km, chạy 60 km/giờ" both. "tấn công" (attack) is not tấn.
 */
const VI_UNIT = new Map<string, RegExp>();
const VI_UNIT_NOT_BEFORE: Readonly<Record<string, string>> = { tấn: "(?!\\s+công(?!\\p{L}))" };
export function factUnitsVi(text: string, units: readonly string[]): string[] {
  let lower = text.toLowerCase().normalize("NFC");
  const pattern = (unit: string) =>
    VI_UNIT.get(unit) ??
    VI_UNIT.set(unit, new RegExp(`(?<!\\p{L})${unit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})${VI_UNIT_NOT_BEFORE[unit] ?? ""}`, "gu")).get(unit)!;
  const found = new Set<string>();
  // Longest first: "ki-lô-mét/giờ" before "km/giờ" before "km".
  for (const unit of [...units].sort((a, b) => b.length - a.length)) {
    if (/\p{L}/u.test(unit) ? pattern(unit).test(lower) : lower.includes(unit)) {
      found.add(unit);
      if (unit.includes("/")) lower = lower.replace(pattern(unit), " ");
    }
    pattern(unit).lastIndex = 0;
  }
  return units.filter((unit) => found.has(unit));
}

/** VI number words, for "hai độ", "một trăm độ" (factDegreesVi). */
const VI_NUMBER_WORDS = ["vài", "mấy", "không", "một", "mốt", "hai", "ba", "bốn", "tư", "năm", "lăm", "sáu", "bảy", "tám", "chín", "mười", "mươi", "trăm", "nghìn", "ngàn", "triệu", "linh", "lẻ"];
/** "độ" of these compounds is not a degree: "năm độ ẩm", "ba độ cao". */
const VI_DEGREE_NOT_BEFORE = ["ẩm", "cao", "sâu", "dài", "rộng", "mặn", "sáng", "cứng", "dày", "nghiêng", "chua"];
const VI_DEGREE = new RegExp(
  `(?<!\\p{L})(\\d+(?:[.,]\\d+)*|(?:${VI_NUMBER_WORDS.join("|")})(?:\\s+(?:${VI_NUMBER_WORDS.join("|")}))*)\\s*độ(?!\\p{L})(?!\\s+(?:${VI_DEGREE_NOT_BEFORE.join("|")})(?!\\p{L}))`,
  "gu",
);
/**
 * "độ" right after a number in a VI text (digits or words): the number of each, as written
 * ("100", "một trăm"). "nhiệt độ", "tốc độ", "độ ẩm" are not degrees. The VI side of the EN
 * "degree(s)" check (SK-076 tester dev round 3).
 */
export function factDegreesVi(text: string): string[] {
  return [...text.toLowerCase().normalize("NFC").matchAll(VI_DEGREE)].map((match) => match[1]!);
}

/** Text compared for "same as": lower case, letters and digits only, single spaces. */
export function factKey(text: string): string {
  return text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

type SpokenText = { en?: string; vi?: string };
type Group = { key: string; sentence?: SpokenText; fact?: SpokenText };

/**
 * SK-070: `fact` of every explore_groups group of the lesson.
 * - fact_words_en (error): EN words of the whole fact (countWords, as age_words_en counts a sentence)
 *   above max_words_en of the age group. A fact is one sentence, so its words are not split by sentence.
 * - fact_same_as_sentence (error): EN or VI equal (factKey) to the sentence of a group of the lesson.
 * - fact_same_as_reward (warning): EN or VI equal to reward.collectible.fact.
 * - fact_age_group (warning): a fact in a lesson whose age group does not show it (FACT_AGE_GROUPS).
 * - fact_numbers (warning, SK-076): more than FACT_NUMBER_RULES count numbers in fact.en (zero and
 *   one hundred in words together count once for Discoverer); a number above max (Discoverer: that
 *   no other EN text of the lesson says); a unit the age group does not use (fact.en or fact.vi).
 * A fact missing en or vi is a content-schema error (Spoken needs both).
 */
function checkFacts(lesson: AgeDoc, max: number | undefined, group: string, push: Push) {
  const learn = (lesson.data.learn ?? []) as { type?: string; groups?: Group[] }[];
  const sentences: { key: string; sentence: SpokenText }[] = [];
  const facts: { pointer: string; key: string; fact: SpokenText }[] = [];
  learn.forEach((block, b) => {
    if (block.type !== "explore_groups") return;
    (block.groups ?? []).forEach((entry, g) => {
      if (entry.sentence) sentences.push({ key: entry.key, sentence: entry.sentence });
      if (entry.fact) facts.push({ pointer: `/learn/${b}/groups/${g}/fact`, key: entry.key, fact: entry.fact });
    });
  });
  if (facts.length === 0) return;
  const reward = ((lesson.data.reward as { collectible?: { fact?: SpokenText } } | undefined)?.collectible?.fact) ?? undefined;
  const same = (a: SpokenText, b: SpokenText): "en" | "vi" | undefined => {
    for (const lang of ["en", "vi"] as const) {
      if (a[lang] !== undefined && b[lang] !== undefined && factKey(a[lang]!) !== "" && factKey(a[lang]!) === factKey(b[lang]!)) return lang;
    }
    return undefined;
  };
  for (const { pointer, key, fact } of facts) {
    if (!FACT_AGE_GROUPS.has(group)) {
      push(lesson, pointer, "fact_age_group", `nhóm ${group} chưa hiện "Bé có biết?" (fact), app bỏ qua; fact chỉ dành cho ${[...FACT_AGE_GROUPS].join(", ")} (SK-070, SK-076)`);
    }
    const numberRule = FACT_NUMBER_RULES[group];
    if (numberRule && fact.en !== undefined) checkFactNumbers(lesson, `${pointer}/en`, fact.en, numberRule, group, push);
    if (numberRule && fact.vi !== undefined) checkFactUnitsVi(lesson, `${pointer}/vi`, fact.vi, numberRule, group, push);
    if (max !== undefined && fact.en !== undefined) {
      const n = countWords(fact.en);
      if (n > max) push(lesson, `${pointer}/en`, "fact_words_en", `fact EN ${n} từ, nhóm ${group} tối đa ${max}: "${fact.en}"`);
    }
    for (const other of sentences) {
      const lang = same(fact, other.sentence);
      if (lang) push(lesson, `${pointer}/${lang}`, "fact_same_as_sentence", `fact.${lang} trùng sentence.${lang} của group ${other.key}${other.key === key ? " (chính group này)" : ""}: fact phải là điều mới, không nhắc lại câu chính`);
    }
    if (reward) {
      const lang = same(fact, reward);
      if (lang) push(lesson, `${pointer}/${lang}`, "fact_same_as_reward", `fact.${lang} trùng fact.${lang} của thẻ thưởng: bé sẽ mất điều bất ngờ của thẻ`);
    }
  }
}

/** EN text of the lesson outside its facts, for "the lesson already says this number" (SK-076). */
function lessonTextWithoutFacts(lesson: AgeDoc): string {
  return collectSpoken(lesson.data.kind, lesson.data)
    .filter(({ pointer }) => !GROUP_FACT.test(pointer))
    .map(({ node }) => node.en)
    .join(" ");
}

/** SK-076 decision 4, SK-070 rule 12: one line per problem, all on fact.en. */
function checkFactNumbers(lesson: AgeDoc, pointer: string, en: string, rule: FactNumberRule, group: string, push: Push) {
  const numbers = factNumbers(en);
  // SK-076 decision 4: "zero" and "one hundred" in words are the two temperature marks; together
  // ("freezes at zero and boils at one hundred") they count as one number.
  const marks = rule.degrees === "zero_or_hundred_in_words" && [0, 100].every((value) => numbers.some((n) => n.value === value && !/\d/.test(n.text)));
  if (numbers.length - (marks ? 1 : 0) > rule.count) {
    push(lesson, pointer, "fact_numbers", `fact EN có ${numbers.length} con số (${numbers.map((n) => `"${n.text}"`).join(", ")}), nhóm ${group} tối đa ${rule.count}: "${en}"`);
  }
  const big = numbers.filter((n) => n.value > rule.max);
  if (big.length > 0) {
    const said = rule.taught ? new Set(factNumbers(lessonTextWithoutFacts(lesson)).map((n) => n.value)) : new Set<number>();
    for (const n of big.filter((n) => !said.has(n.value))) {
      const why = rule.taught ? "mà bài chưa dạy số này" : `(nhóm ${group} không dùng số lớn hơn ${rule.max}, kể cả số bài đã dạy)`;
      push(lesson, pointer, "fact_numbers", `fact EN có số "${n.text}" (> ${rule.max}) ${why}; nhóm ${group} so với vật quen thay cho số lớn: "${en}"`);
    }
  }
  const units = factUnits(en, rule.units);
  if (units.length > 0) push(lesson, pointer, "fact_numbers", `fact EN dùng đơn vị ${units.join(", ")}, nhóm ${group} không dùng (so với vật quen): "${en}"`);
  if (factUnits(en, ["degree"]).length > 0) {
    const inWords = numbers.length > 0 && numbers.every((n) => (n.value === 0 || n.value === 100) && !/\d/.test(n.text));
    if (rule.degrees === "never") push(lesson, pointer, "fact_numbers", `fact EN nói nhiệt độ bằng độ, nhóm ${group} không dùng: "${en}"`);
    else if (!inWords) push(lesson, pointer, "fact_numbers", `fact EN nói độ khác "zero degrees" / "one hundred degrees" viết bằng chữ; nhóm ${group} chỉ dùng hai mốc đó (SK-067): "${en}"`);
  }
}

/**
 * fact.vi: units of the rule, and "độ" after a number as EN "degree(s)": never (Explorer), or only
 * "không độ" / "một trăm độ" in words (Discoverer).
 */
function checkFactUnitsVi(lesson: AgeDoc, pointer: string, vi: string, rule: FactNumberRule, group: string, push: Push) {
  const units = factUnitsVi(vi, rule.unitsVi);
  if (units.length > 0) push(lesson, pointer, "fact_numbers", `fact VI dùng đơn vị ${units.join(", ")}, nhóm ${group} không dùng (so với vật quen): "${vi}"`);
  const degrees = factDegreesVi(vi);
  if (degrees.length === 0) return;
  if (rule.degrees === "never") push(lesson, pointer, "fact_numbers", `fact VI nói nhiệt độ bằng độ (${degrees.map((n) => `"${n} độ"`).join(", ")}), nhóm ${group} không dùng: "${vi}"`);
  else if (!degrees.every((n) => n === "không" || n === "một trăm")) {
    push(lesson, pointer, "fact_numbers", `fact VI nói độ khác "không độ" / "một trăm độ" viết bằng chữ; nhóm ${group} chỉ dùng hai mốc đó (SK-067): "${vi}"`);
  }
}

/**
 * SK-084: text compared by hint_reveals_answer: lower case, no diacritics ("đ" as "d"), letters and
 * digits only, single spaces. "Chim cánh cụt!" -> "chim canh cut".
 */
export function foldText(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const EN_ARTICLE = /^(a|an|the) /;

/**
 * SK-084: does `hint` (one language) say `label` of a right answer? Whole words, folded (foldText).
 * EN: a leading article of the label is dropped and its last word may differ by -s, -es, -ed, -ing
 * (sameWord), so "Look at the birds" says "A bird". A label of 3 letters or fewer once folded must
 * also match with its diacritics (VI "cá" is not "cả", "cà"), else short words would match by chance.
 */
export function hintSays(hint: string, label: string, lang: "en" | "vi"): boolean {
  let wanted = foldText(label);
  if (lang === "en") wanted = wanted.replace(EN_ARTICLE, "");
  if (!/[\p{L}\p{N}]/u.test(wanted) || wanted.replace(/ /g, "").length < 2) return false;
  const short = wanted.replace(/ /g, "").length <= 3;
  const exact = (text: string) => text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const hintTokens = (short ? exact(hint) : foldText(hint)).split(" ");
  const labelTokens = (short ? exact(lang === "en" ? label.replace(/^\s*(a|an|the)\s+/i, "") : label) : wanted).split(" ");
  const k = labelTokens.length;
  for (let i = 0; i + k <= hintTokens.length; i++) {
    const window = hintTokens.slice(i, i + k);
    const head = window.slice(0, -1).every((token, j) => token === labelTokens[j]);
    if (!head) continue;
    const [last, want] = [window[k - 1]!, labelTokens[k - 1]!];
    if (last === want || (lang === "en" && sameWord(last, want))) return true;
  }
  return false;
}

/**
 * SK-084, TEMPLATE "Thứ tự trên màn" (SK-047): the app shuffles options and cards, so a hint never
 * names a place on the screen. EN: a place word before a card word ("the first card", "the last
 * picture", "the left one", "the top box"), "on/to the left/right", "left-hand", "the one above".
 * VI: a card word before a place word ("thẻ đầu", "hình bên trái", "ô cuối cùng"), "bên trái/phải".
 * Time words alone ("What happens first?", "at the end") are fine: order_sequence hints use them.
 * A capitalised place word inside a sentence is the name of a Học box, not a place: "Remember the
 * Middle picture.", "Em nhớ lại ô Cuối chuỗi nhé." are fine (whether that box gives the answer away
 * is hint_reveals_answer's job when its name is the answer).
 * Returns the phrases found (lower case).
 */
const EN_PLACE = [
  /(?<!\p{L})(?:first|second|third|last|middle|top|bottom|left|leftmost|rightmost)\s+(?:card|picture|photo|image|one|option|box|tile|button|answer|choice)s?(?!\p{L})/gu,
  /(?<!\p{L})right\s+(?:card|picture|photo|image|box|tile|button|side)s?(?!\p{L})/gu,
  /(?<!\p{L})(?:on|to)\s+the\s+(?:left|right)(?!\p{L})/gu,
  /(?<!\p{L})(?:left|right)-hand(?!\p{L})/gu,
  /(?<!\p{L})the\s+one\s+(?:above|below|beside|next\s+to)(?!\p{L})/gu,
];
const VI_PLACE = [
  /(?<!\p{L})(?:thẻ|hình|ảnh|ô|lựa chọn|đáp án|bức|tấm)\s+(?:ở\s+)?(?:đầu tiên|đầu|thứ nhất|thứ hai|thứ ba|cuối cùng|cuối|giữa|bên trái|bên phải|trên cùng|dưới cùng)(?!\p{L})/gu,
  /(?<!\p{L})bên\s+(?:trái|phải)(?!\p{L})/gu,
];
export function hintPlaces(text: string, lang: "en" | "vi"): string[] {
  const original = text.normalize("NFC");
  // toLowerCase keeps the length of these scripts, so match places index the original text.
  const lower = original.toLowerCase();
  const sentenceStart = (at: number) => /^[\s"“'(]*$/.test(original.slice(0, at)) || /[.!?…][\s"“'(]*$/.test(original.slice(0, at));
  const found: { at: number; end: number; text: string }[] = [];
  for (const pattern of lang === "en" ? EN_PLACE : VI_PLACE) {
    for (const match of lower.matchAll(pattern)) {
      const at = match.index!;
      const end = at + match[0].length;
      const words = [...original.slice(at, end).matchAll(/\p{L}+/gu)];
      const named = words.some((word, j) => /^\p{Lu}/u.test(word[0]) && !(j === 0 && sentenceStart(at)));
      if (!named) found.push({ at, end, text: match[0].replace(/\s+/g, " ") });
    }
  }
  // One phrase per place: "thẻ bên trái" also matches "bên trái"; keep the longer one.
  found.sort((a, b) => a.at - b.at || b.end - a.end);
  const kept: typeof found = [];
  for (const entry of found) if (!kept.some((other) => entry.at >= other.at && entry.end <= other.end)) kept.push(entry);
  return kept.map((entry) => entry.text);
}

/** Placeholder hints ("TODO", "…", "?"): no real text yet. */
const HINT_PLACEHOLDER = /^\s*(?:todo|tbd|xxx|\.\.\.|…|\?+|-+|\[.*\])\s*$/iu;

type HintItem = QuizItem & { hint?: SpokenText; answer?: unknown };

/** Labels of the right answers: right options (single, multi, picture_bar_chart), bank words in answers. None for true_false, order_sequence. */
function rightLabels(item: HintItem): Entry[] {
  if (item.format === "fill_blank_bank") return (item.answers ?? []).map((key) => item.bank?.find((word) => word.key === key)).filter((word): word is Entry => word !== undefined);
  return (item.options ?? []).filter((option) => option.correct === true);
}

/**
 * SK-084: `hint` of every warm-up and quiz item, every age group (all warnings):
 * - hint_missing: no hint, a side without a letter or digit, or a placeholder ("TODO", "…").
 *   content-schema already requires hint.en and hint.vi (non-blank), so on valid content it only
 *   catches placeholders.
 * - hint_reveals_answer: hint.en says label.en, or hint.vi says label.vi, of a right answer (hintSays).
 *   One line per item and language, all labels found in it. Not for true_false, order_sequence.
 * - hint_too_long: words of the whole hint.en (countWords) above max_words_en of the group. The hint
 *   is one sentence (TEMPLATE), so age_words_en leaves hints to this code.
 * - hint_names_position: hint.en or hint.vi names a place on the screen (hintPlaces).
 */
function checkHints(lesson: AgeDoc, max: number | undefined, group: string, push: Push) {
  for (const section of SECTIONS) {
    ((lesson.data[section.field] ?? []) as HintItem[]).forEach((item, i) => {
      const pointer = `/${section.field}/${i}/hint`;
      const hint = item.hint;
      const blank = (text: string | undefined) => text === undefined || !/[\p{L}\p{N}]/u.test(text) || HINT_PLACEHOLDER.test(text);
      if (!hint || blank(hint.en) || blank(hint.vi)) {
        const sides = !hint ? "không có hint" : (["en", "vi"] as const).filter((lang) => blank(hint[lang])).map((lang) => `hint.${lang} ${hint[lang] === undefined ? "thiếu" : `là "${hint[lang]}"`}`).join(", ");
        push(lesson, pointer, "hint_missing", `câu ${item.key} (${section.name}): ${sides}; mọi câu có gợi ý dẫn đường (TEMPLATE mục Quiz; Explorer tự đọc sau 8 s đứng im, SK-084)`);
        if (!hint) return;
      }
      const labels = rightLabels(item);
      for (const lang of ["en", "vi"] as const) {
        const text = hint[lang];
        if (text === undefined || blank(text)) continue;
        const said = labels.map((entry) => (entry.label as SpokenText | undefined)?.[lang]).filter((label): label is string => label !== undefined && hintSays(text, label, lang));
        if (said.length > 0) push(lesson, `${pointer}/${lang}`, "hint_reveals_answer", `câu ${item.key}: hint.${lang} nói tên đáp án đúng (${said.map((label) => `"${label}"`).join(", ")}): "${text}"; gợi ý trỏ tới điều nhìn thấy hay cách nghĩ, không gọi tên đáp án (TEMPLATE mục Quiz, SK-084)`);
        const places = hintPlaces(text, lang);
        if (places.length > 0) push(lesson, `${pointer}/${lang}`, "hint_names_position", `câu ${item.key}: hint.${lang} nói vị trí trên màn (${places.map((place) => `"${place}"`).join(", ")}): "${text}"; app xáo thứ tự lựa chọn, gọi vật bằng tên hay điều nhìn thấy (TEMPLATE SK-047, SK-084)`);
      }
      if (max !== undefined && hint.en !== undefined && !blank(hint.en)) {
        const n = countWords(hint.en);
        const sentences = sentencesOf(hint.en).length;
        if (n > max) push(lesson, `${pointer}/en`, "hint_too_long", `câu ${item.key}: hint EN ${n} từ${sentences > 1 ? ` (${sentences} câu)` : ""}, nhóm ${group} tối đa ${max} (một câu): "${hint.en}"`);
      }
    });
  }
}

/** SK-069 mục 3: words of alt.en, a hyphenated word counting as two (as content-editor counts, SK-068). */
export const ALT_MAX_WORDS_EN = 10;
export function altWords(text: string): number {
  return text.split(/[\s\-‐–—]+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** alt_words_en (warning): every Image of the document whose alt.en has more than `max` words. */
function checkAltWords(doc: AgeDoc, max: number, push: Push) {
  for (const ref of refsOf(doc)) {
    const n = altWords(ref.image.alt.en);
    if (n > max) push(doc, `${ref.pointer}/alt/en`, "alt_words_en", `alt.en của hình ${ref.key} ${n} từ (từ có gạch nối tính hai), tối đa ${max}: "${ref.image.alt.en}" (SK-069)`);
  }
}

type AltEntry = Entry & { image?: { alt?: { en?: string; vi?: string } } };

/** SK-175: alt compared for choice_alt_duplicate: lower case, white space collapsed, no final full stop. */
const altKey = (text: string) => text.trim().replace(/\s+/g, " ").replace(/\.$/, "").toLowerCase();

/** SK-175: EN content words of a text: whole words of 3+ letters, function words out, plural/-ing cut (stemEn). */
function contentWordsEn(text: string, stop: ReadonlySet<string>): Set<string> {
  const out = new Set<string>();
  for (const raw of text.toLowerCase().replace(/-/g, " ").match(/[a-z']+/g) ?? []) {
    const word = raw.replace(/^'+|'+$/g, "");
    if (word.length >= 3 && !stop.has(word)) out.add(stemEn(word));
  }
  return out;
}

/**
 * SK-175: canonical form so singular and plural meet: -ies -> y, -ves -> f, -fe -> f, -es after s/x/z/ch/sh dropped,
 * other -s (not -ss, -us, -is) dropped, -ing dropped, then a final silent "e" dropped (house/houses -> hous, leaves/leaf -> leaf).
 */
export function stemEn(word: string): string {
  let w = word;
  if (w.endsWith("ies") && w.length > 4) w = `${w.slice(0, -3)}y`;
  else if (w.endsWith("ves") && w.length > 4) w = `${w.slice(0, -3)}f`;
  else if (/(?:ses|xes|zes|ches|shes)$/.test(w) && w.length > 4) w = w.slice(0, -2);
  else if (w.endsWith("s") && !/(?:ss|us|is)$/.test(w) && w.length > 3) w = w.slice(0, -1);
  if (w.endsWith("ing") && w.length > 5) w = w.slice(0, -3);
  if (w.endsWith("fe") && w.length > 3) w = `${w.slice(0, -2)}f`;
  else if (w.endsWith("e") && w.length > 3) w = w.slice(0, -1);
  return w;
}

/** SK-175: VI units: every syllable of 2+ letters that is not a function word, plus every pair of neighbouring syllables. */
function unitsVi(text: string, stop: ReadonlySet<string>): Set<string> {
  const tokens = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  const out = new Set<string>();
  for (const token of tokens) if (!stop.has(token) && [...token].length >= 2) out.add(token);
  for (let i = 0; i + 1 < tokens.length; i++) out.add(`${tokens[i]} ${tokens[i + 1]}`);
  return out;
}

/**
 * SK-175 (SK-054 alt scan): `alt` of the picture of an option of an Explorer single_choice (Khởi động and Quiz);
 * the app has VoiceOver read it before the child answers (ChoiceAccessibility). Warnings:
 * - choice_alt_missing: an option with a picture whose alt.en or alt.vi is blank.
 * - choice_alt_duplicate: two options of one question with the same alt (EN and VI apart, folded by altKey).
 * - choice_alt_reveals_prompt: the alt of the right option has a content word of the same-language prompt that
 *   the alt of every wrong option lacks (EN stemmed, VI single syllables and syllable pairs, function words of
 *   rules authoring.choice_alt_function_words left out).
 */
function checkChoiceAlts(lesson: AgeDoc, words: { en: string[]; vi: string[] }, push: Push) {
  const stop = { en: new Set(words.en.map((w) => w.toLowerCase())), vi: new Set(words.vi.map((w) => w.toLowerCase())) };
  for (const section of SECTIONS) {
    ((lesson.data[section.field] ?? []) as (QuizItem & { prompt?: { en?: string; vi?: string } })[]).forEach((item, i) => {
      if (item.format !== "single_choice" || !item.options) return;
      const options = item.options as AltEntry[];
      const where = (j: number, lang: "en" | "vi") => `/${section.field}/${i}/options/${j}/image/alt/${lang}`;
      const alt = (option: AltEntry, lang: "en" | "vi") => option.image?.alt?.[lang]?.trim() ?? "";
      for (const lang of ["en", "vi"] as const) {
        options.forEach((option, j) => {
          if (option.image !== undefined && alt(option, lang) === "") push(lesson, where(j, lang), "choice_alt_missing", `câu ${item.key} (${section.name}), lựa chọn ${option.key}: thiếu alt.${lang}; VoiceOver đọc alt của thẻ ảnh trước khi bé trả lời (SK-175)`);
        });
        const seen = new Map<string, number[]>();
        options.forEach((option, j) => {
          const text = alt(option, lang);
          if (text !== "") seen.set(altKey(text), [...(seen.get(altKey(text)) ?? []), j]);
        });
        for (const same of seen.values()) {
          if (same.length < 2) continue;
          for (const j of same) push(lesson, where(j, lang), "choice_alt_duplicate", `câu ${item.key} (${section.name}), lựa chọn ${options[j]!.key}: alt.${lang} giống alt của ${same.filter((k) => k !== j).map((k) => options[k]!.key).join(", ")}: "${alt(options[j]!, lang)}"; mỗi thẻ tả điều riêng của hình (SK-175)`);
        }
        const prompt = item.prompt?.[lang] ?? "";
        const promptUnits = lang === "en" ? contentWordsEn(prompt, stop.en) : unitsVi(prompt, stop.vi);
        const unitsOf = (option: AltEntry) => (lang === "en" ? contentWordsEn(alt(option, lang), stop.en) : unitsVi(alt(option, lang), stop.vi));
        const wrong = options.filter((option) => option.correct !== true && alt(option, lang) !== "").map(unitsOf);
        options.forEach((option, j) => {
          if (option.correct !== true || alt(option, lang) === "") return;
          const leaked = [...unitsOf(option)].filter((unit) => promptUnits.has(unit) && !wrong.some((other) => other.has(unit))).sort();
          if (leaked.length > 0) push(lesson, where(j, lang), "choice_alt_reveals_prompt", `câu ${item.key} (${section.name}), lựa chọn đúng ${option.key}: alt.${lang} "${alt(option, lang)}" nói lại chữ của prompt mà alt của lựa chọn sai không có (${leaked.map((unit) => `"${unit}"`).join(", ")}); prompt.${lang}: "${prompt}". Tả điều nhìn thấy, không lặp câu hỏi (SK-175)`);
        });
      }
    });
  }
}

/**
 * SK-101 (pm chốt lượt 2 (f), 02/12): the lead sentence of a read_passage paragraph, what Tổng kết
 * matches a key point with: text.en trimmed, up to and including the first ".", "!" or "?" that is
 * followed by white space or the end; the whole text when there is none. The app does the same
 * (no pack field): "Earth spins around an imaginary line called its axis. It goes …" → "Earth spins
 * around an imaginary line called its axis."
 */
export function leadSentence(text: string): string {
  const trimmed = text.trim();
  const match = /^[\s\S]*?[.!?](?=\s|$)/u.exec(trimmed);
  return (match ? match[0] : trimmed).trim();
}

/**
 * Groups of the first explore_groups (what the app's recap uses), as the matcher reads them.
 * SK-101: a lesson without explore_groups uses the paragraphs of its first read_passage, one group
 * per paragraph: label "" and sentence = leadSentence(text.en); the card shows the paragraph image.
 */
export function recapGroups(lesson: AgeDoc["data"]): { key: string; label: string; vi: string; group: KeyPointGroup }[] {
  const learn = (lesson.learn ?? []) as { type?: string; groups?: { key: string; label: SpokenText; sentence: SpokenText }[]; paragraphs?: { key: string; text: SpokenText }[] }[];
  const block = learn.find((entry) => entry.type === "explore_groups");
  if (!block) {
    const passage = learn.find((entry) => entry.type === "read_passage");
    return (passage?.paragraphs ?? []).map((paragraph, j) => ({ key: paragraph.key, label: `đoạn ${j + 1}`, vi: "", group: { label: "", sentence: leadSentence(paragraph.text.en ?? "") } }));
  }
  return (block.groups ?? []).map((entry) => ({ key: entry.key, label: entry.label.en ?? "", vi: entry.label.vi ?? "", group: { label: entry.label.en ?? "", sentence: entry.sentence.en ?? "" } }));
}

const ORDINAL_VI: Readonly<Record<string, number>> = { một: 1, hai: 2, ba: 3, bốn: 4, tư: 4, năm: 5, sáu: 6 };
/**
 * The `>` line "Ghép ý chính …" of a lesson: "ý một ghép ô <label> (…), ý hai ghép ô <label> …".
 * Returns key point index (from 0) -> group index, for the labels it can read (label.en, label.vi or
 * key, longest first, case-insensitive); undefined when the lesson has no such line.
 */
export function declaredKeyPoints(notes: AgeDoc["notes"], groups: ReturnType<typeof recapGroups>): { line: number; map: Map<number, number> } | undefined {
  const note = notes?.find((entry) => /ghép ý chính/iu.test(entry.text));
  if (!note) return undefined;
  const map = new Map<number, number>();
  const names = groups.flatMap((group, j) => [group.label, group.vi, group.key].filter(Boolean).map((name) => ({ name: name.toLowerCase(), j }))).sort((a, b) => b.name.length - a.name.length);
  for (const match of note.text.matchAll(/ý\s+(một|hai|ba|bốn|tư|năm|sáu|\d)\s+ghép\s+(?:vào\s+)?ô\s+/giu)) {
    const n = /\d/.test(match[1]!) ? Number(match[1]) : ORDINAL_VI[match[1]!.toLowerCase()]!;
    const after = note.text.slice(match.index! + match[0].length).replace(/^[`"“]/, "").toLowerCase();
    const hit = names.find((entry) => after.startsWith(entry.name));
    if (hit) map.set(n - 1, hit.j);
  }
  return { line: note.line, map };
}

/**
 * SK-069 mục 7 (decisions 5, 8): key_point_picture (warning), one line per problem, with the reason
 * first in the message (mục 8 counts by reason):
 * - no_shared_words: a key point shares fewer than two words with every Học group (score matrix);
 * - same_best_group: two key points have the same best group (step 3 order), one line per group;
 * - declared_mismatch: the app's group for key point i differs from the "Ghép ý chính" `>` line.
 */
function checkKeyPoints(lesson: AgeDoc, push: Push) {
  const points = ((lesson.data.key_points ?? []) as SpokenText[]).map((point) => point.en ?? "");
  const groups = recapGroups(lesson.data);
  if (points.length === 0 || groups.length === 0) return;
  const scores = keyPointScores(points, groups.map((entry) => entry.group));
  const warnings = keyPointWarnings(scores, groups.length);
  const matched = keyPointPictures(points, groups.map((entry) => entry.group));
  const name = (j: number | null | undefined) => (j === null || j === undefined ? "không ô nào" : `ô ${j + 1} "${groups[j]!.label}"`);
  for (const i of warnings.no_shared_words) {
    const best = Math.max(...scores[i]!);
    push(lesson, `/key_points/${i}/en`, "key_point_picture", `no_shared_words: ý chính ${i + 1} không chung đủ hai từ EN với ô Học nào (nhiều nhất ${best}); app vẫn lấy ảnh ${name(matched[i])} cho thẻ Tổng kết. Sửa ý chính hay câu chính ô (TEMPLATE "Khung ảnh" luật 4)`);
  }
  for (const { group, key_points } of warnings.same_best_group) {
    push(lesson, `/key_points/${key_points[0]}/en`, "key_point_picture", `same_best_group: ý chính ${key_points.map((i) => i + 1).join(" và ")} cùng nhắm ${name(group)} (điểm ${key_points.map((i) => scores[i]![group]).join(", ")}); app chỉ cho một ý ô đó: ${key_points.map((i) => `ý ${i + 1} → ${name(matched[i])}`).join(", ")}. Hai ý hay hai ô viết quá giống nhau`);
  }
  const declared = declaredKeyPoints(lesson.notes, groups);
  if (declared) {
    for (const [i, j] of declared.map) {
      if (i < matched.length && matched[i] !== j) {
        push(lesson, `/key_points/${i}/en`, "key_point_picture", `declared_mismatch: dòng > "Ghép ý chính" (dòng ${declared.line}) ghi ý ${i + 1} ghép ${name(j)}, app ghép ${name(matched[i])} (điểm ${scores[i]![j] ?? 0} và ${matched[i] === null ? 0 : scores[i]![matched[i]!]}); in bảng bằng validate --key-points`);
      }
    }
  }
}

/** "01-vi-sao-ta-phai-tho": order and slug of a lesson, as its file name. */
function lessonName(doc: AgeDoc): string {
  return `${String(doc.data.order).padStart(2, "0")}-${String(doc.data.slug)}`;
}

/** SK-047: max(1, floor(ratio × n)); the epsilon keeps 0.29 × 100 at 29. */
export function correctSpreadLimit(n: number, ratio: number): number {
  return Math.max(1, Math.floor(ratio * n + 1e-9));
}

/**
 * SK-047 (proposal 4.6, 4.7): a topic-level rule. Gathers every multi_choice of the topic's
 * lessons in this call, warm-up and quiz, and counts them by number of right answers. A number
 * of right answers held by more than correctSpreadLimit items gets one line on the topic file.
 * Only the lessons in the call count: run it on the whole topic folder. `lessons` are the lessons
 * the child can play: archived ones (SK-062) are left out by the caller.
 */
function checkCorrectSpread(topic: AgeDoc, lessons: AgeDoc[], ratio: number, group: string, push: Push) {
  const items: { where: string; right: number }[] = [];
  const ordered = [...lessons].sort((a, b) => Number(a.data.order) - Number(b.data.order));
  for (const lesson of ordered) {
    for (const section of SECTIONS) {
      for (const item of (lesson.data[section.field] ?? []) as QuizItem[]) {
        if (item.format !== "multi_choice") continue;
        items.push({ where: `${lessonName(lesson)} ${item.key}`, right: (item.options ?? []).filter((option) => option.correct === true).length });
      }
    }
  }
  const n = items.length;
  const limit = correctSpreadLimit(n, ratio);
  const byRight = new Map<number, string[]>();
  for (const item of items) byRight.set(item.right, [...(byRight.get(item.right) ?? []), item.where]);
  const spread = [...byRight.entries()].sort(([a], [b]) => a - b).map(([right, list]) => `${right} đúng × ${list.length}`).join(" · ");
  for (const [right, list] of [...byRight.entries()].sort(([a], [b]) => a - b)) {
    if (list.length <= limit) continue;
    push(
      topic,
      "",
      "multi_choice_correct_spread",
      `chủ đề ${String(topic.data.slug)}: ${list.length}/${n} câu multi_choice có ${right} đáp án đúng; nhóm ${group} cho tối đa ${limit} câu cùng số đáp án đúng ` +
        `(max(1, floor(${ratio} × ${n}))), cần đổi ít nhất ${list.length - limit} câu sang số đáp án đúng khác. Phân bố: ${spread}. Các câu: ${list.join(", ")}`,
    );
  }
}

const IRREGULAR: Readonly<Record<string, string>> = { teeth: "tooth", feet: "foot", mice: "mouse", geese: "goose", children: "child", people: "person", men: "man", women: "woman" };

/** Lower case, hyphens as spaces, no edge punctuation, no leading article: "The Air-sacs." -> "air sacs". */
function normalizeWord(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[-‐–—]/g, " ")
    .replace(/[^\p{L}\p{N}' ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(a|an|the) /, "");
}

/**
 * Possible base forms of the last word (wave 1, no dictionary): the word itself, plus what is
 * left after -s, -es, -ies, -ves, -ed, -ied, -ing (with or without a final e, undoubling the last
 * consonant), plus a few irregular plurals. Stems under 3 letters are dropped.
 */
export function wordForms(text: string): Set<string> {
  const phrase = normalizeWord(text);
  const cut = phrase.lastIndexOf(" ");
  const [head, word] = cut < 0 ? ["", phrase] : [phrase.slice(0, cut + 1), phrase.slice(cut + 1)];
  const bases = new Set([word]);
  const add = (base: string) => base.length >= 3 && bases.add(base);
  const undouble = (base: string) => (/([b-df-hj-np-tv-z])\1$/.test(base) ? base.slice(0, -1) : base);
  if (IRREGULAR[word]) add(IRREGULAR[word]!);
  if (word.endsWith("ies") || word.endsWith("ied")) add(`${word.slice(0, -3)}y`);
  if (word.endsWith("ves")) (add(`${word.slice(0, -3)}f`), add(`${word.slice(0, -3)}fe`));
  if (word.endsWith("es")) add(word.slice(0, -2));
  if (word.endsWith("s") && !word.endsWith("ss")) add(word.slice(0, -1));
  if (word.endsWith("ed")) (add(word.slice(0, -2)), add(word.slice(0, -1)), add(undouble(word.slice(0, -2))));
  if (word.endsWith("ing")) (add(word.slice(0, -3)), add(`${word.slice(0, -3)}e`), add(undouble(word.slice(0, -3))));
  return new Set([...bases].map((base) => `${head}${base}`));
}

/** Same word up to case and -s, -es, -ed, -ing: the two sets of base forms meet. */
export function sameWord(a: string, b: string): boolean {
  const left = wordForms(a);
  for (const form of wordForms(b)) if (left.has(form)) return true;
  return false;
}

/**
 * SK-047 wave 1 of vocab_item_uses_lesson_word: every fill_blank_bank of the quiz is a "new word"
 * item, so at least one of its answers (bank label.en) is a term.en of a core word of the lesson's
 * vocab. Core only (coordinator 15/11): content-schema calls core "new words of the lesson, tested"
 * and extra "further reading"; the recap's new-word strip shows the core words (word_list).
 * Wave 2 also checks items with skill vocab. Warm-up items recall other lessons: not checked.
 */
function checkVocabItems(doc: AgeDoc, push: Push) {
  const vocab = (doc.data.vocab ?? []) as VocabTerm[];
  const termsOf = (tier: "core" | "extra") => vocab.filter((entry) => (entry.tier ?? "core") === tier).map((entry) => entry.term?.en ?? "").filter(Boolean);
  const [core, extra] = [termsOf("core"), termsOf("extra")];
  ((doc.data.quiz ?? []) as QuizItem[]).forEach((item, i) => {
    if (item.format !== "fill_blank_bank") return;
    const labels = (item.answers ?? []).map((key) => item.bank?.find((word) => word.key === key)?.label?.en ?? key);
    if (labels.some((label) => core.some((term) => sameWord(label, term)))) return;
    const words = core.length > 0 ? core.join(", ") : "bài chưa có từ core nào";
    const extraHit = extra.filter((term) => labels.some((label) => sameWord(label, term)));
    const extraNote = extraHit.length > 0 ? `; ${extraHit.join(", ")} là từ đọc thêm (tier: extra) của bài, chưa phải từ mới: dùng một từ core, hoặc đổi tier của từ đó thành core` : "";
    push(
      doc,
      `/quiz/${i}/answers`,
      "vocab_item_uses_lesson_word",
      `câu ${item.key}: từ trong chỗ trống (${labels.join(" + ")}) không trùng từ mới nào của bài (vocab tier core: ${words})${extraNote}; fill_blank_bank ở Quiz là câu Từ mới, chỗ trống dùng một từ mới của bài (so không phân biệt hoa thường, nhận -s, -es, -ed, -ing)`,
    );
  });
}
