#!/usr/bin/env node
// Regenerates test/fixtures/age-rules/ (SK-026): test data for the authoring rules per age group,
// not content for children.
//   valid/explorer/fixture-explorer/{topic.json, 01-fixture-explorer-lesson.json}
//   valid/scientist/fixture-scientist/{topic.json, 01-fixture-scientist-lesson.json}
//   invalid/<name>.json   one lesson = a valid lesson with exactly ONE age-rule error
//   expected.json         per invalid file: its topic (context) and the expected error, by hand
// The Discoverer mutations start from lesson 1 of packages/content-schema/fixtures/valid.
// Every file stays valid content schema v1 (test/age-rules.test.ts checks). Do not edit the
// output by hand; edit this script and run: node scripts/make-age-fixtures.ts
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CLI_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(CLI_ROOT, "test", "fixtures", "age-rules");
const rel = (file: string) => path.relative(CLI_ROOT, file).split(path.sep).join("/");
const DISCOVERER_DIR = path.resolve(CLI_ROOT, "../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh");
const DISCOVERER = { topic: path.join(DISCOVERER_DIR, "topic.json"), lesson: path.join(DISCOVERER_DIR, "01-thuc-an-cho-ta-nhung-gi.json") };

type Json = Record<string, any>;
const uuid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const sp = (en: string, vi: string) => ({ en, vi });
const img = (en: string, vi: string) => ({ alt: { en, vi } });
const option = (key: string, en: string, vi: string, correct: boolean, image = true) => ({ key, label: sp(en, vi), ...(image ? { image: img(`A ${en}`, vi) } : {}), correct });
const card = (key: string, en: string, vi: string) => ({ key, label: sp(en, vi), image: img(`A ${en}`, vi) });
const base = (id: number, key: string, format: string, dok: number, prompt: [string, string], extra: Json = {}) => ({
  id: uuid(id),
  key,
  format,
  version: 1,
  dok,
  prompt: sp(...prompt),
  ...(extra.image ? { image: extra.image } : {}),
  hint: sp("Look at the pictures.", "Em nhìn hình nhé."),
  explanation_correct: sp("Yes, well done.", "Đúng rồi."),
  explanation_wrong: sp("Let us look again.", "Mình xem lại nhé."),
  ...Object.fromEntries(Object.entries(extra).filter(([name]) => name !== "image")),
});
const recall = { recall_from: { kind: "prior_knowledge", note: { en: "Test data", vi: "Dữ liệu test" } } };

function topic(n: number, slug: string, ageGroup: string, misconceptions: [string, string][]): Json {
  return {
    kind: "topic",
    schema_version: 1,
    id: uuid(n),
    slug,
    age_group: ageGroup,
    order: 1,
    title: sp("Test topic", "Chủ đề thử"),
    strand: "plants_animals",
    level: 1,
    difficulty: { abstraction: 1, prior_knowledge: 1, misconception: 1, vocabulary: 1, science_skill: 1 },
    prerequisite_topic_ids: [],
    is_free: true,
    misconceptions: misconceptions.map(([key, en], i) => ({ id: uuid(n + 1 + i), key, statement: { en, vi: en }, correction: { en: "Test data", vi: "Dữ liệu test" } })),
  };
}

/**
 * SK-071: a minimal sort_into_groups block (Explorer Chơi): 2 baskets with pictures unlike any card,
 * 4 cards with picture and feedback. Used by the Explorer lesson and by the play_type_not_allowed mutation.
 */
const sortBlock = (n: number): Json => ({
  id: uuid(n),
  key: "tray",
  type: "sort_into_groups",
  version: 1,
  prompt: sp("Put each animal in its basket.", "Xếp mỗi con vào đúng giỏ."),
  groups: [
    { key: "sort_fly", label: sp("Flies", "Biết bay"), color: "vang_hoe", image: img("A pigeon", "Chim bồ câu") },
    { key: "sort_swim", label: sp("Swims", "Biết bơi"), color: "cham", image: img("A carp", "Cá chép") },
  ],
  items: [
    { key: "sort_bird", label: sp("bird", "con chim"), group: "sort_fly", image: img("A sparrow", "Chim sẻ"), feedback: sp("Does it have wings?", "Nó có cánh không?") },
    { key: "sort_bat", label: sp("bat", "con dơi"), group: "sort_fly", image: img("A bat", "Con dơi"), feedback: sp("Look at its wings.", "Nhìn cánh của nó nhé.") },
    { key: "sort_fish", label: sp("fish", "con cá"), group: "sort_swim", image: img("A goldfish", "Cá vàng"), feedback: sp("Where does it live?", "Nó sống ở đâu?") },
    { key: "sort_duck", label: sp("duck", "con vịt"), group: "sort_swim", image: img("A duck", "Con vịt"), feedback: sp("Look at its feet.", "Nhìn chân của nó nhé.") },
  ],
  messages: { start: sp("Tap an animal.", "Chạm một con vật."), done: sp("Well done.", "Giỏi lắm.") },
});

/**
 * Everything a lesson needs besides warmup and quiz, kept small and short (≤ 8 words a sentence).
 * SK-078: Chơi is optional (no `play` key = no Chơi step); `play` is put after learn when given.
 */
function lesson(n: number, topicId: string, slug: string, warmup: Json[], quiz: Json[], play?: Json): Json {
  return {
    kind: "lesson",
    schema_version: 1,
    id: uuid(n),
    topic_id: topicId,
    slug,
    order: 1,
    stage: "opener",
    title: sp("Test lesson", "Bài thử"),
    objective: sp("I can name animals.", "Em gọi tên được con vật."),
    key_points: [sp("Animals move.", "Con vật di chuyển."), sp("Animals eat.", "Con vật ăn."), sp("Animals grow.", "Con vật lớn lên.")],
    est_minutes: 5,
    warmup,
    learn: [{ id: uuid(n + 1), key: "card", type: "sentence_card", version: 1, text: sp("A hen has feathers.", "Gà mái có lông vũ.") }],
    ...(play ? { play } : {}),
    quiz,
    vocab: ["bird", "fish", "cow", "hen"].map((word, i) => ({
      id: uuid(n + 3 + i),
      key: word,
      term: sp(word, word),
      example: sp(`I can see a ${word}.`, `Em thấy con ${word}.`),
    })),
    reward: {},
  };
}

// Explorer: DOK 3·3·0, q1 DOK 1, 1 misconception (q6), 3 formats, a picture on every option, card
// and true_false item, single_choice 2–3 options, order_sequence 3 cards.
const explorerTopic = topic(100, "fixture-explorer", "explorer", [["bats_are_birds", "Bats are birds."]]);
const explorerLesson = lesson(110, explorerTopic.id, "fixture-explorer-lesson", [
  base(120, "w1", "single_choice", 1, ["Which one can fly?", "Con nào biết bay?"], { ...recall, options: [option("w1_bird", "bird", "con chim", true), option("w1_cat", "cat", "con mèo", false)] }),
  base(121, "w2", "true_false", 1, ["A fish can swim.", "Cá biết bơi."], { image: img("A fish", "Con cá"), ...recall, answer: true }),
], [
  base(130, "q1", "single_choice", 1, ["Which animal can fly?", "Con nào biết bay?"], { options: [option("q1_bird", "bird", "con chim", true), option("q1_cow", "cow", "con bò", false), option("q1_fish", "fish", "con cá", false)] }),
  base(131, "q2", "true_false", 1, ["A cow can fly.", "Con bò biết bay."], { image: img("A cow", "Con bò"), answer: false }),
  base(132, "q3", "single_choice", 1, ["Which one lives in water?", "Con nào sống dưới nước?"], { options: [option("q3_fish", "fish", "con cá", true), option("q3_cat", "cat", "con mèo", false)] }),
  base(133, "q4", "order_sequence", 2, ["Put them in order.", "Xếp theo thứ tự."], { items: [card("q4_egg", "egg", "quả trứng"), card("q4_chick", "chick", "gà con"), card("q4_hen", "hen", "gà mái")], answer: ["q4_egg", "q4_chick", "q4_hen"] }),
  base(134, "q5", "single_choice", 2, ["What does a cow eat?", "Con bò ăn gì?"], { options: [option("q5_grass", "grass", "cỏ", true), option("q5_fish", "fish", "cá", false), option("q5_meat", "meat", "thịt", false)] }),
  base(135, "q6", "true_false", 2, ["A bat is a bird.", "Con dơi là chim."], { image: img("A bat", "Con dơi"), misconception_id: explorerTopic.misconceptions[0].id, answer: false }),
], sortBlock(112));

// Scientist: DOK 1·3·2, 2 misconceptions (the upper bound: valid), 4 formats, single_choice 4 options.
const scientistTopic = topic(200, "fixture-scientist", "scientist", [["heavy_falls_faster", "Heavy things fall faster."], ["food_from_soil", "Plants get food from soil."]]);
const four = (key: string) => [option(`${key}_a`, "leaf", "lá", true, false), option(`${key}_b`, "root", "rễ", false, false), option(`${key}_c`, "stem", "thân", false, false), option(`${key}_d`, "flower", "hoa", false, false)];
const scientistLesson = lesson(210, scientistTopic.id, "fixture-scientist-lesson", [
  base(220, "w1", "single_choice", 1, ["Which part of a plant makes food?", "Bộ phận nào của cây làm ra thức ăn?"], { ...recall, options: four("w1") }),
  base(221, "w2", "true_false", 1, ["Plants need light to grow.", "Cây cần ánh sáng để lớn."], { ...recall, answer: true }),
], [
  base(230, "q1", "single_choice", 1, ["Which part of a plant makes food?", "Bộ phận nào của cây làm ra thức ăn?"], { options: four("q1") }),
  base(231, "q2", "multi_choice", 2, ["Which things does a plant need?", "Cây cần những gì?"], { options: [option("q2_light", "light", "ánh sáng", true, false), option("q2_water", "water", "nước", true, false), option("q2_sweets", "sweets", "kẹo", false, false), option("q2_music", "music", "âm nhạc", false, false)] }),
  base(232, "q3", "true_false", 2, ["A heavy ball falls faster than a light one.", "Quả bóng nặng rơi nhanh hơn quả bóng nhẹ."], { misconception_id: scientistTopic.misconceptions[0].id, answer: false }),
  // SK-047: a quiz fill_blank_bank puts a word of the lesson's vocab in the blank (vocab_item_uses_lesson_word).
  base(233, "q4", "fill_blank_bank", 2, ["Fill in the gap.", "Điền vào chỗ trống."], { sentence: sp("A {1} lives in water.", "{1} sống dưới nước."), bank: [{ key: "q4_fish", label: sp("fish", "con cá") }, { key: "q4_cow", label: sp("cow", "con bò") }, { key: "q4_hen", label: sp("hen", "gà mái") }], answers: ["q4_fish"] }),
  base(234, "q5", "single_choice", 3, ["Where does a plant get its food from?", "Cây lấy thức ăn từ đâu?"], { misconception_id: scientistTopic.misconceptions[1].id, options: four("q5") }),
  base(235, "q6", "true_false", 3, ["A plant in a dark box will stay green for months.", "Cây trong hộp tối sẽ xanh tốt nhiều tháng."], { answer: false }),
]);

// SK-101: a Scientist lesson reads (read_passage first in learn: 3 paragraphs of 50 EN words, 150 in
// all, the lower bound), has a home experiment (the topic needs at least one) and one open question.
const sentence = "Green leaves catch light and help the plant make food.";
const paragraph = (key: string) => ({ key, text: sp(Array.from({ length: 5 }, () => sentence).join(" "), "Lá xanh hứng ánh sáng giúp cây làm ra thức ăn."), image: img("A green leaf", "Chiếc lá xanh") });
const pick = (key: string, en: string, vi: string) => ({ key, label: sp(en, vi), image: img(en, vi) });
scientistLesson.learn.unshift({ id: uuid(240), key: "read", type: "read_passage", version: 1, paragraphs: [paragraph("read_p1"), paragraph("read_p2"), paragraph("read_p3")] });
const withScientistBlocks: Json = {};
for (const [field, value] of Object.entries(scientistLesson)) {
  withScientistBlocks[field] = value;
  if (field === "learn") {
    withScientistBlocks.experiment = {
      id: uuid(241), key: "exp", type: "home_experiment", version: 1, minutes: 10,
      title: sp("Leaves in the dark", "Lá trong bóng tối"),
      goal: sp("See what a leaf needs.", "Xem lá cần gì."),
      safety: sp("Ask a grown-up first.", "Hỏi người lớn trước nhé."),
      materials: [{ key: "exp_leaf", material_id: "leaf", label: sp("two leaves", "hai chiếc lá") }, { key: "exp_paper", material_id: "paper", label: sp("paper", "giấy") }],
      predict: { question: sp("What will the dark leaf look like?", "Lá trong tối sẽ thế nào?"), options: [pick("exp_pred_pale", "Pale", "Nhạt màu"), pick("exp_pred_green", "Green", "Xanh")] },
      steps: [
        { key: "exp_s1", text: sp("Cover one leaf with paper.", "Che một lá bằng giấy."), image: img("A covered leaf", "Lá bị che") },
        { key: "exp_s2", text: sp("Wait for one week.", "Chờ một tuần."), image: img("A calendar", "Tờ lịch") },
        { key: "exp_s3", text: sp("Take the paper off.", "Bỏ giấy ra."), image: img("A pale leaf", "Lá nhạt màu") },
      ],
      observe: { question: sp("What did you see?", "Em thấy gì?"), options: [pick("exp_obs_pale", "Pale", "Nhạt màu"), pick("exp_obs_green", "Green", "Xanh")] },
      explanation: sp("Leaves need light to stay green.", "Lá cần ánh sáng để xanh."),
    };
  }
  if (field === "quiz") {
    withScientistBlocks.open_response = {
      id: uuid(242), key: "open", type: "open_response", version: 1, dok: 3,
      prompt: sp("What would happen to a plant in a dark box?", "Cây trong hộp tối sẽ thế nào?"),
      image: img("A box", "Cái hộp"),
      hints: [sp("Think about what leaves need.", "Em nghĩ xem lá cần gì.")],
      sample_answer: sp("It could not make food, so it would grow weak.", "Cây không làm được thức ăn nên yếu đi."),
      points: [{ key: "open_food", text: sp("No food made", "Không làm được thức ăn") }, { key: "open_weak", text: sp("It grows weak", "Cây yếu đi") }],
    };
  }
}
for (const field of Object.keys(scientistLesson)) delete scientistLesson[field];
Object.assign(scientistLesson, withScientistBlocks);

type Expected = { pointer: string; code: string };
type Mutation = { name: string; description: string; group: "explorer" | "discoverer" | "scientist"; mutate: (lesson: Json) => Expected };
const err = (pointer: string, code: string): Expected => ({ pointer, code });

const MUTATIONS: Mutation[] = [
  // SK-026 "Tiêu chí nghiệm thu › GĐ 0 › Fixture một lỗi", in that order, then extra cases.
  { name: "explorer-option-no-image", description: "Explorer single_choice bỏ image của lựa chọn 2", group: "explorer", mutate: (l) => (delete l.quiz[0].options[1].image, err("/quiz/0/options/1", "age_image_required")) },
  { name: "explorer-single-choice-4-options", description: "Explorer single_choice có 4 lựa chọn", group: "explorer", mutate: (l) => (l.quiz[0].options.push(option("q1_duck", "duck", "con vịt", false)), err("/quiz/0/options", "age_option_count")) },
  {
    name: "explorer-fill-blank-bank",
    description: "Explorer có một câu fill_blank_bank (thay q3, cùng DOK 1)",
    group: "explorer",
    mutate: (l) => {
      l.quiz[2] = base(132, "q3", "fill_blank_bank", 1, ["Fill in the gap.", "Điền vào chỗ trống."], { sentence: sp("A fish lives in {1}.", "Cá sống ở {1}."), bank: [{ key: "q3_water", label: sp("water", "nước") }, { key: "q3_sand", label: sp("sand", "cát") }], answers: ["q3_water"] });
      return err("/quiz/2/format", "age_format_not_allowed");
    },
  },
  { name: "explorer-true-false-no-image", description: "Explorer true_false bỏ image", group: "explorer", mutate: (l) => (delete l.quiz[1].image, err("/quiz/1", "age_image_required")) },
  { name: "discoverer-single-choice-2-options", description: "Discoverer single_choice còn 2 lựa chọn", group: "discoverer", mutate: (l) => (l.quiz[0].options.splice(l.quiz[0].options.findIndex((o: Json) => !o.correct), 1), err("/quiz/0/options", "age_option_count")) },
  { name: "scientist-single-choice-3-options", description: "Scientist single_choice còn 3 lựa chọn", group: "scientist", mutate: (l) => (l.quiz[0].options.pop(), err("/quiz/0/options", "age_option_count")) },
  { name: "discoverer-first-item-dok", description: "Discoverer đổi chỗ q1 (DOK 1) với q3 (DOK 2)", group: "discoverer", mutate: (l) => ([l.quiz[0], l.quiz[2]] = [l.quiz[2], l.quiz[0]], err("/quiz/0/dok", "age_first_item_dok")) },
  { name: "discoverer-no-misconception", description: "Discoverer không câu nào có misconception_id", group: "discoverer", mutate: (l) => (delete l.quiz[5].misconception_id, err("/quiz", "age_misconception_count")) },
  { name: "scientist-3-misconceptions", description: "Scientist có 3 câu misconception (thêm ở q1)", group: "scientist", mutate: (l) => ((l.quiz[0].misconception_id = scientistTopic.misconceptions[0].id), err("/quiz", "age_misconception_count")) },
  {
    name: "discoverer-2-formats",
    description: "Discoverer chỉ dùng 2 format (q2 fill_blank_bank và q5 multi_choice đổi thành single_choice, giữ DOK)",
    group: "discoverer",
    mutate: (l) => {
      const toSingle = (i: number, prefix: string) => {
        const { id, key, version, dok, prompt, hint, explanation_correct, explanation_wrong } = l.quiz[i];
        l.quiz[i] = { id, key, format: "single_choice", version, dok, prompt, hint, explanation_correct, explanation_wrong, options: [option(`${prefix}_a`, "rice", "cơm", true, false), option(`${prefix}_b`, "fish", "cá", false, false), option(`${prefix}_c`, "oil", "dầu", false, false)] };
      };
      toSingle(1, "q2_sc");
      toSingle(4, "q5_sc");
      return err("/quiz", "age_format_variety");
    },
  },
  // Extra: warmup scope (option count and pictures apply to Khởi động too), order_sequence, DOK mix.
  { name: "explorer-warmup-multi-choice", description: "Explorer Khởi động dùng multi_choice", group: "explorer", mutate: (l) => ((l.warmup[0].format = "multi_choice"), err("/warmup/0/format", "age_format_not_allowed")) },
  { name: "explorer-warmup-option-no-image", description: "Explorer Khởi động: lựa chọn 1 thiếu image", group: "explorer", mutate: (l) => (delete l.warmup[0].options[0].image, err("/warmup/0/options/0", "age_image_required")) },
  { name: "explorer-sequence-item-no-image", description: "Explorer order_sequence: thẻ 2 thiếu image", group: "explorer", mutate: (l) => (delete l.quiz[3].items[1].image, err("/quiz/3/items/1", "age_image_required")) },
  {
    name: "explorer-order-sequence-4-items",
    description: "Explorer order_sequence có 4 thẻ",
    group: "explorer",
    mutate: (l) => (l.quiz[3].items.push(card("q4_rooster", "rooster", "gà trống")), l.quiz[3].answer.push("q4_rooster"), err("/quiz/3/items", "age_option_count")),
  },
  { name: "explorer-dok-mix", description: "Explorer q6 thành DOK 3 (phân bổ 3·2·1)", group: "explorer", mutate: (l) => ((l.quiz[5].dok = 3), err("/quiz", "age_dok_mix")) },
  // SK-078: Scientist (and Discoverer) have no Chơi type until SK-079 / SK-080 (play_types []).
  {
    name: "scientist-play-sort-into-groups",
    description: "Scientist có Chơi sort_into_groups (play_types của Scientist rỗng từ SK-078)",
    group: "scientist",
    mutate: (l) => {
      const out: Json = {};
      for (const [field, value] of Object.entries(l)) {
        if (field === "play") continue;
        out[field] = value;
        if (field === "learn") out.play = sortBlock(250);
      }
      for (const field of Object.keys(l)) delete l[field];
      Object.assign(l, out);
      return err("/play/type", "play_type_not_allowed");
    },
  },
  { name: "explorer-2-misconceptions", description: "Explorer có 2 câu misconception", group: "explorer", mutate: (l) => ((l.quiz[4].misconception_id = explorerTopic.misconceptions[0].id), err("/quiz", "age_misconception_count")) },
];

const write = (file: string, data: unknown) => {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
};
const read = (file: string): Json => JSON.parse(readFileSync(file, "utf8"));

rmSync(OUT, { recursive: true, force: true });
const VALID = {
  explorer: { topic: path.join(OUT, "valid/explorer/fixture-explorer/topic.json"), lesson: path.join(OUT, "valid/explorer/fixture-explorer/01-fixture-explorer-lesson.json") },
  scientist: { topic: path.join(OUT, "valid/scientist/fixture-scientist/topic.json"), lesson: path.join(OUT, "valid/scientist/fixture-scientist/01-fixture-scientist-lesson.json") },
  discoverer: DISCOVERER,
};
write(VALID.explorer.topic, explorerTopic);
write(VALID.explorer.lesson, explorerLesson);
write(VALID.scientist.topic, scientistTopic);
write(VALID.scientist.lesson, scientistLesson);

const table = MUTATIONS.map(({ name, description, group, mutate }) => {
  const doc = read(VALID[group].lesson);
  const expected = mutate(doc);
  const file = path.join(OUT, "invalid", `${name}.json`);
  write(file, doc);
  return { file: rel(file), description, group, context: [rel(VALID[group].topic)], errors: [expected] };
});
write(path.join(OUT, "expected.json"), {
  valid: (["explorer", "discoverer", "scientist"] as const).map((group) => ({ group, files: [rel(VALID[group].topic), rel(VALID[group].lesson)] })),
  invalid: table,
});
console.log(`${table.length} file trong ${rel(path.join(OUT, "invalid"))}/, 2 bài hợp lệ (explorer, scientist), bảng mong đợi ở ${rel(path.join(OUT, "expected.json"))}`);
