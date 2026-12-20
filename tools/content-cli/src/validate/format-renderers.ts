// Quiz format -> first app version that renders it (SK-026, code `format_not_rendered`).
// One table for build and validate. An app older than this drops the question (Lesson.swift),
// so the quiz has fewer than 6 questions; build refuses such a lesson unless --min-app-version
// (or a block min_app_version) is at least this version, so older apps see "cần cập nhật".
//
// Source: iOS `QuizAnswer.hasRenderer(for:)` (apps/ios/Packages/SKKit/Sources/LessonPlayer/ContentScoring.swift).
// The app picks the screens from the topic's age_group (SK-040: `.explorer` / `.discoverer`;
// Scientist runs as Discoverer), so the table has a column per presentation:
// FORMAT_FIRST_APP_VERSION is the Discoverer one (also Scientist), and a group listed in
// FORMAT_FIRST_APP_VERSION_BY_GROUP uses its own full column. firstAppVersion() picks.
//
// Versions: the iOS MARKETING_VERSION is 0.1.0 (apps/ios/Config/Base.xcconfig) and no build has
// shipped yet (SK-020 todo: no TestFlight, no store). So a renderer that lands before the first
// shipped build is listed at 0.1.0, which is the --min-app-version default (SK-040: Explorer
// order_sequence). Once a build ships, a new renderer gets the next MARKETING_VERSION, and
// content using it needs --min-app-version (or a block min_app_version) that high.
// ios-dev proposes an update each time a renderer ships (in the ticket of that renderer); dev edits
// this file. Android (after the iOS beta) gets its own column when it ships.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const QUIZ_ITEM_SCHEMA = fileURLToPath(import.meta.resolve("@science-kids/content-schema/schema/quiz-item.schema.json"));

/** The `format` enum of quiz-item.schema.json (content schema v1 and its additions). */
export const QUIZ_FORMATS: readonly string[] = JSON.parse(readFileSync(QUIZ_ITEM_SCHEMA, "utf8")).$defs.QuizItem.properties.format.enum;

/** Discoverer and Scientist. null = no app version renders it yet. Every format of QUIZ_FORMATS has a row (test/age-rules.test.ts). */
export const FORMAT_FIRST_APP_VERSION: Readonly<Record<string, string | null>> = {
  single_choice: "0.1.0",
  multi_choice: "0.1.0",
  true_false: "0.1.0",
  fill_blank_bank: "0.1.0",
  // SK-043 (ios-dev 14/11, lượt 2): Discoverer A2 screens, before the first shipped build.
  order_sequence: "0.1.0",
  picture_bar_chart: "0.1.0",
  // SK-080 (ios-dev 29/11, PM 29/11 chiều mục 5): Discoverer question in DiscovererQuestionStep,
  // MARKETING_VERSION 0.3.0. A pack with an arrange_board question builds with --min-app-version 0.3.0.
  arrange_board: "0.3.0",
};

/**
 * Age groups whose screens differ from Discoverer, each with a full column (every format of
 * QUIZ_FORMATS). Explorer (SK-040) shows only the formats of rules.explorer quiz_formats; the app
 * drops any other format in an Explorer lesson.
 */
export const FORMAT_FIRST_APP_VERSION_BY_GROUP: Readonly<Record<string, Readonly<Record<string, string | null>>>> = {
  explorer: {
    single_choice: "0.1.0",
    true_false: "0.1.0",
    order_sequence: "0.1.0", // SK-040, before the first shipped build
    multi_choice: null,
    fill_blank_bank: null,
    picture_bar_chart: null,
    // SK-080: no Explorer question screen in app 0.3.0 (hasRenderer drops it). PM 29/11 chiều (T12 (b)):
    // arrange_board is out of explorer quiz_formats for wave 1; wave 2 decides (a).
    arrange_board: null,
  },
};

/** First app version that renders `format` in a topic of `ageGroup`; null = none yet. */
export function firstAppVersion(format: string, ageGroup: string): string | null {
  const column = FORMAT_FIRST_APP_VERSION_BY_GROUP[ageGroup] ?? FORMAT_FIRST_APP_VERSION;
  return column[format] ?? null;
}

/**
 * SK-080: Chơi type (lesson.play.type) -> first app version that draws it. An app without it skips
 * the Chơi step (PlayBlock.unknown); build refuses such a pack like a quiz format (format_not_rendered
 * at /play/type), so a new Chơi never ships to an app that cannot show it. Same for every age group
 * so far. null = no app version yet.
 */
export const PLAY_FIRST_APP_VERSION: Readonly<Record<string, string | null>> = {
  sort_into_groups: "0.1.0", // SK-071 (Explorer), SK-079 (Discoverer), before the first shipped build
  arrange_board: "0.3.0", // SK-080 (ios-dev 29/11): ArrangeStep, every group; build with --min-app-version 0.3.0
};

/** First app version that draws the Chơi `type` in a topic of `ageGroup`; null = none yet. */
export function playFirstAppVersion(type: string, _ageGroup: string): string | null {
  return PLAY_FIRST_APP_VERSION[type] ?? null;
}

/**
 * SK-101: block type -> first app version that draws it (read_passage in learn, lesson.experiment,
 * lesson.open_response). An older app skips the block (unknown learn type; unknown lesson keys), so
 * build refuses the pack below this version (format_not_rendered at <block>/type). 0.4.0 is the
 * MARKETING_VERSION after 0.3.0 (apps/ios/Config/Base.xcconfig), set by dev 02/12 before ios-dev
 * ships the screens: ios-dev confirms or corrects it in SK-101. Types not listed (explore_groups,
 * sentence_card, word_list) are drawn since 0.1.0. null = no app version yet.
 */
export const BLOCK_FIRST_APP_VERSION: Readonly<Record<string, string | null>> = {
  read_passage: "0.4.0",
  home_experiment: "0.4.0",
  open_response: "0.4.0",
  // SK-188 (dev 20/12): motion_scene, the next MARKETING_VERSION after 0.4.0; ios-dev confirms when the renderer ships.
  motion_scene: "0.5.0",
};

/** First app version of a block type; undefined = not tracked (drawn since 0.1.0). */
export function blockFirstAppVersion(type: string): string | null | undefined {
  return Object.hasOwn(BLOCK_FIRST_APP_VERSION, type) ? BLOCK_FIRST_APP_VERSION[type] : undefined;
}
