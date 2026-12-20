// "Hợp đồng trường v1" (SK-001) transcribed by hand, checked against BOTH the JSON Schema
// files and the zod mirror: same fields, same required/optional, same enum values,
// same discriminators, and every $defs name has a zod export of the same name.
import assert from "node:assert/strict";
import test from "node:test";
import * as zod from "../src/index.ts";
import { loadSchemas } from "../scripts/lib/ajv.mjs";

const QUIZ_BASE = "id key format version dok prompt instruction? image? hint explanation_correct explanation_wrong misconception_id? p_correct? recall_from?";
const BLOCK_BASE = "id key type version min_app_version?";

// `x?` = optional (absent is valid; fields with a default are optional too).
// Interpretations of the ticket table, recorded in SK-001 "Quyết định đã ghi" (D9-D10):
//   Lesson.sensitive/archived/ai_draft default false like Topic (table lists them without "?").
const CONTRACT = {
  Text: "en vi",
  Spoken: "en vi audio?",
  SpokenAudio: "en? vi?",
  Image: "alt brief? asset?",
  Topic: "kind schema_version id slug age_group order title question? strand level difficulty prerequisite_topic_ids is_free oak_unit_ref? sensitive? archived? ai_draft? misconceptions",
  Difficulty: "abstraction prior_knowledge misconception vocabulary science_skill",
  Misconception: "id key statement correction note?",
  Lesson: "kind schema_version id topic_id slug order stage title objective key_points est_minutes sensitive? archived? ai_draft? thinking_tool? cover_image? warmup learn play? experiment? legacy_tray_images? quiz open_response? vocab reward", // legacy_tray_images: SK-078, authoring only (build removes it); thinking_tool: SK-080; experiment, open_response: SK-101
  Reward: "collectible?",
  CoverImage: "image_key asset?", // topic list thumbnail (topic-lessons-spec 2.4 step 4)
  BlockBase: BLOCK_BASE,
  ExploreGroups: `${BLOCK_BASE} prompt groups complete_when`,
  ExploreGroup: "key label color sentence image? examples fact?",
  SentenceCard: `${BLOCK_BASE} text image?`,
  WordList: `${BLOCK_BASE} title? term_keys`,
  SortIntoGroups: `${BLOCK_BASE} prompt groups items messages`,
  SortGroup: "key label color image?",
  SortItem: "key label group image? feedback?",
  SortMessages: "start done",
  // SK-080: arrange_board (Chơi block and quiz item share the board fields).
  ArrangeBoard: `${BLOCK_BASE} prompt layout slots cards fixed? axis? arrows? background_image? messages`,
  ArrangeBoardItem: `${QUIZ_BASE} layout slots cards fixed? axis? arrows? background_image?`,
  ArrangeSlot: "key label? answer",
  ArrangeCard: "key label image? feedback?",
  ArrangeArrow: "from to label",
  ArrangeTick: "slot label",
  ArrangeAxis: "ends ticks?",
  // SK-101: Scientist Đọc, Thí nghiệm, Câu hỏi mở.
  ReadPassage: `${BLOCK_BASE} paragraphs stop_and_think?`,
  ReadParagraph: "key text terms? image? fact?",
  ReadTerm: "term_key start length",
  PictureChoice: "key label image?",
  StopAndThink: "after_paragraph question options",
  ChoicePrompt: "question options",
  HomeExperiment: `${BLOCK_BASE} minutes title goal safety materials predict steps observe explanation`,
  ExperimentMaterial: "key material_id label",
  ExperimentStep: "key text adult? image?",
  OpenResponse: `${BLOCK_BASE} dok prompt image? hints sample_answer points`,
  OpenPoint: "key text",
  // SK-188: motion_scene (Học of Discoverer).
  MotionScene: `${BLOCK_BASE} after_group title frame axis layers tracks cues predict`,
  SceneFrame: "width height",
  SceneAxis: "unit min max label",
  SceneOrbit: "cx cy radius",
  SceneLayer: "key kind image? shape? color? dark_color? label? anchor? tone? x y w? h? rotation? opacity? scale? angle? radius? fill? orbit? orbit_angle? thickness? dots? dot_size?",
  SceneKeyframe: "t v ease?",
  SceneTrack: "key layer prop frames",
  SceneCue: "key t run_seconds? say alt",
  SceneOption: "key label image? correct?",
  ScenePredict: "question options explanation_correct explanation_wrong",
  QuizBase: QUIZ_BASE,
  ChoiceOption: "key label image? correct feedback?",
  SingleChoice: `${QUIZ_BASE} options`,
  MultiChoice: `${QUIZ_BASE} options`,
  TrueFalse: `${QUIZ_BASE} answer statement? speaker? labels? feedback_true? feedback_false?`,
  TrueFalseLabels: "true false",
  FillBlankBank: `${QUIZ_BASE} sentence bank answers`,
  BankWord: "key label image? feedback?",
  OrderSequence: `${QUIZ_BASE} items answer`,
  SequenceItem: "key label image?",
  PictureBarChart: `${QUIZ_BASE} chart options`,
  BarChart: "title? unit? bars",
  Bar: "key label image? value",
  RecallFromPriorKnowledge: "kind note",
  RecallFromLesson: "kind lesson_id",
  VocabTerm: "id key term example image? tier?",
  Collectible: "id key set name tag? image fact rarity?",
};

const UNIONS = {
  QuizItem: ["format", ["single_choice", "multi_choice", "true_false", "fill_blank_bank", "order_sequence", "picture_bar_chart", "arrange_board"]],
  RecallFrom: ["kind", ["prior_knowledge", "lesson"]],
  LearnBlock: ["type", ["explore_groups", "sentence_card", "word_list", "read_passage", "motion_scene"]], // SK-101: read_passage; SK-188: motion_scene
  PlayBlock: ["type", ["sort_into_groups", "arrange_board"]], // SK-078: build_tray removed; SK-080: arrange_board
  Block: ["type", ["explore_groups", "sentence_card", "word_list", "sort_into_groups", "arrange_board", "read_passage", "home_experiment", "open_response", "motion_scene"]],
};

const ENUMS = {
  "Topic.age_group": ["explorer", "discoverer", "scientist"],
  "Topic.strand": ["plants_animals", "living_environment", "humans_health", "materials", "energy_forces", "earth_sky"],
  "Lesson.stage": ["opener", "core", "apply", "review"],
  "VocabTerm.tier": ["core", "extra"],
  "Collectible.rarity": ["common", "rare"],
};
const ARRANGE_LAYOUTS = ["row", "cycle", "axis", "stack"]; // SK-080 wave 1
const THINKING_TOOLS = ["sequence", "cluster", "feedback_loop", "spectrum", "layer", "comparison", "timeline", "causal_chain", "hierarchy", "tension", "constellation", "open_field"];
const SCENE_COLORS = ["giay", "diep", "diep_tham", "giay_lom", "than_tre", "chu_phu", "do_son", "vang_hoe", "vang_hoe_light", "gi_dong", "la_tre", "cham", "cham_deep", "nau_dat", "muc_bong"]; // SK-188: keys of color.palette
const COLOR_TOKENS = ["do_son", "vang_hoe", "gi_dong", "cham", "nau_dat"];

// Not part of the field table: scalar types, rule wrappers around QuizItem.
const NOT_IN_TABLE = ["NonEmptyString", "AssetHash", "Uuid", "Key", "Slug", "AppVersion", "ColorToken", "SchemaVersion", "WarmupItem", "LessonQuizItem", "ThinkingTool", "ArrangeLayout", "SceneColor"];

const defs = Object.assign({}, ...loadSchemas().map((schema) => schema.$defs));
const parse = (spec) => {
  const fields = spec.split(/\s+/);
  return { all: fields.map((f) => f.replace("?", "")).sort(), required: fields.filter((f) => !f.endsWith("?")).sort() };
};

function jsonSchemaFields(name) {
  const def = defs[name];
  const base = def.$ref?.startsWith("#/$defs/") ? jsonSchemaFields(def.$ref.slice("#/$defs/".length)) : { all: [], required: [] };
  return {
    all: [...new Set([...base.all, ...Object.keys(def.properties ?? {})])].sort(),
    required: [...new Set([...base.required, ...(def.required ?? [])])].sort(),
  };
}
function zodFields(name) {
  const shape = zod[name].shape;
  const all = Object.keys(shape).sort();
  return { all, required: all.filter((key) => !shape[key].safeParse(undefined).success) };
}
const unwrap = (schema) => (typeof schema.unwrap === "function" ? unwrap(schema.unwrap()) : schema);

test("every $defs name has a zod export with the same name, and the other way round", () => {
  const missing = Object.keys(defs).filter((name) => !(name in zod));
  assert.deepEqual(missing, []);
  const covered = new Set([...Object.keys(CONTRACT), ...Object.keys(UNIONS), ...NOT_IN_TABLE]);
  assert.deepEqual(Object.keys(defs).filter((name) => !covered.has(name)), [], "a $def is neither in the contract table nor in NOT_IN_TABLE");
  assert.deepEqual([...covered].filter((name) => !(name in defs)), [], "contract names a type the JSON Schema lacks");
});

for (const [name, spec] of Object.entries(CONTRACT)) {
  test(`contract ${name}: JSON Schema and zod have exactly these fields`, () => {
    const expected = parse(spec);
    assert.deepEqual(jsonSchemaFields(name), expected, "JSON Schema");
    assert.deepEqual(zodFields(name), expected, "zod");
  });
}

for (const [name, [discriminator, values]] of Object.entries(UNIONS)) {
  test(`union ${name} on ${discriminator}: same members in JSON Schema and zod`, () => {
    assert.deepEqual(defs[name].properties[discriminator].enum, values);
    assert.deepEqual(zod[name].options.map((option) => option.shape[discriminator].value), values);
  });
}

test("enum values match the contract in JSON Schema and zod", () => {
  for (const [path, values] of Object.entries(ENUMS)) {
    const [type, field] = path.split(".");
    assert.deepEqual(defs[type].properties[field].enum, values, `JSON Schema ${path}`);
    assert.deepEqual(unwrap(zod[type].shape[field]).options, values, `zod ${path}`);
  }
  assert.deepEqual(defs.ColorToken.enum, COLOR_TOKENS);
  assert.deepEqual(zod.ColorToken.options, COLOR_TOKENS);
  assert.deepEqual(defs.SceneColor.enum, SCENE_COLORS);
  assert.deepEqual(zod.SceneColor.options, SCENE_COLORS);
  assert.deepEqual(defs.ArrangeLayout.enum, ARRANGE_LAYOUTS);
  assert.deepEqual(zod.ArrangeLayout.options, ARRANGE_LAYOUTS);
  assert.deepEqual(defs.ThinkingTool.enum, THINKING_TOOLS);
  assert.deepEqual(zod.ThinkingTool.options, THINKING_TOOLS);
});

test("every schema file has a $id and draft 2020-12", () => {
  for (const schema of loadSchemas()) {
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
    assert.match(schema.$id, /^https:\/\/science-kids\.example\/schema\/content\/v1\/[a-z-]+\.schema\.json$/);
  }
});
