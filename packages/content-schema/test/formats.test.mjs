// Every quiz format and block type of v1, independent of which ones the sample lesson
// happens to use: one minimal valid case each, plus the typical shape mistakes.
import assert from "node:assert/strict";
import test from "node:test";
import { check, sortBlock, validLesson, validTopic } from "./helpers.mjs";

const s = (en, vi = en) => ({ en, vi });
const uuid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const base = (format) => ({
  id: uuid(100), key: "q1", format, version: 1, dok: 1,
  prompt: s("Prompt"), hint: s("Hint"), explanation_correct: s("Yes"), explanation_wrong: s("No"),
});
const option = (key, correct) => ({ key, label: s(key), correct });

const FORMATS = {
  single_choice: { options: [option("a", true), option("b", false), option("c", false)] },
  multi_choice: { options: [option("a", true), option("b", true), option("c", false)] },
  true_false: { answer: true, statement: s("Fat is food."), speaker: "na", labels: { true: s("Na is right"), false: s("Na is not right") } },
  fill_blank_bank: { sentence: s("We need {1} and {2}.", "Ta cần {1} và {2}."), bank: [{ key: "air", label: s("air") }, { key: "water", label: s("water") }], answers: ["air", "water"] },
  order_sequence: { items: [{ key: "a", label: s("a") }, { key: "b", label: s("b") }, { key: "c", label: s("c") }], answer: ["c", "a", "b"] },
  picture_bar_chart: { chart: { unit: s("children"), bars: [{ key: "bar_x", label: s("x"), value: 0 }, { key: "bar_y", label: s("y"), value: 4.5 }] }, options: [option("x", false), option("y", true)] },
  // SK-080: minimal arrange_board (no picture, no feedback: content-cli asks for them per age group).
  arrange_board: { layout: "row", slots: [{ key: "s1", answer: "c_egg" }, { key: "s2", answer: "c_chick" }, { key: "s3", answer: "c_hen" }], cards: [{ key: "c_egg", label: s("egg") }, { key: "c_chick", label: s("chick") }, { key: "c_hen", label: s("hen") }] },
};

const withQuiz0 = (item) => {
  const lesson = validLesson();
  lesson.quiz[0] = item;
  return lesson;
};
function expectRejected(doc, pointer, { topic = false } = {}) {
  const report = topic ? check([{ file: "t.json", data: doc }], { alone: true }) : check([doc]);
  const result = report.results.at(-1);
  assert.ok(result.ajv.some((e) => e.pointer === pointer), `Ajv should flag ${pointer}: ${JSON.stringify(result.ajv)}`);
  assert.ok(result.zod.some((e) => e.pointer === pointer), `zod should flag ${pointer}: ${JSON.stringify(result.zod)}`);
}

for (const [format, fields] of Object.entries(FORMATS)) {
  test(`quiz format ${format}: minimal item is valid in quiz and (with recall_from) in warmup`, () => {
    assert.deepEqual(check([withQuiz0({ ...base(format), ...fields })]).errors, []);
    const lesson = validLesson();
    lesson.warmup[0] = { ...base(format), key: "w1", id: uuid(101), ...fields, recall_from: { kind: "lesson", lesson_id: uuid(102) } };
    assert.deepEqual(check([lesson]).errors, []);
  });
}

// SK-033 (Duy 9/11): a bank word may carry an image, same Image as a choice option; old content
// without it stays valid (FORMATS.fill_blank_bank above has none).
test("fill_blank_bank: bank word image is optional, same Image type as an option", () => {
  const image = { alt: s("A glass of water", "Một cốc nước"), brief: "Cốc nước trong, ảnh chụp" };
  const bank = [{ key: "air", label: s("air") }, { key: "water", label: s("water"), image }];
  const item = { ...base("fill_blank_bank"), ...FORMATS.fill_blank_bank, bank };
  assert.deepEqual(check([withQuiz0(item)]).errors, []);
  const strict = check([withQuiz0(item)], { requireAssets: true }).errors.map((e) => e.pointer);
  assert.ok(strict.includes("/quiz/0/bank/1/image/asset"), "--require-assets asks for the bank word's asset");
  assert.ok(!strict.some((pointer) => pointer.startsWith("/quiz/0/bank/1/image/alt")), "alt is Text: no audio asked");
  const withAsset = { ...item, bank: [bank[0], { ...bank[1], image: { ...image, asset: "c".repeat(64) } }] };
  assert.ok(!check([withQuiz0(withAsset)], { requireAssets: true }).errors.some((e) => e.pointer.startsWith("/quiz/0/bank/1/image")));

  const cases = [
    [{ ...bank[1], image: { brief: "Cốc nước" } }, "/quiz/0/bank/1/image/alt"],
    [{ ...bank[1], image: { ...image, url: "https://x" } }, "/quiz/0/bank/1/image/url"],
    [{ ...bank[1], image: { ...image, asset: "abc" } }, "/quiz/0/bank/1/image/asset"],
    [{ ...bank[1], image: "water.png" }, "/quiz/0/bank/1/image"],
    [{ ...bank[1], images: [image] }, "/quiz/0/bank/1/images"],
  ];
  for (const [word, pointer] of cases) expectRejected(withQuiz0({ ...item, bank: [bank[0], word] }), pointer);
});

test("quiz shape mistakes are rejected by both engines", () => {
  const cases = [
    [{ ...base("single_choice"), options: Array.from({ length: 7 }, (_, i) => option(`o${i}`, i === 0)) }, "/quiz/0/options"],
    [{ ...base("single_choice"), options: [option("a", false), option("b", false)] }, "/quiz/0/options"],
    [{ ...base("multi_choice"), options: [option("a", true), option("b", true)] }, "/quiz/0/options"],
    [{ ...base("true_false") }, "/quiz/0/answer"],
    [{ ...base("true_false"), answer: "false" }, "/quiz/0/answer"],
    [{ ...base("true_false"), answer: false, labels: { true: s("yes") } }, "/quiz/0/labels/false"],
    [{ ...base("fill_blank_bank"), ...FORMATS.fill_blank_bank, bank: [{ key: "air", label: s("air") }] }, "/quiz/0/bank"],
    [{ ...base("order_sequence"), ...FORMATS.order_sequence, items: FORMATS.order_sequence.items.slice(0, 2) }, "/quiz/0/items"],
    [{ ...base("order_sequence"), ...FORMATS.order_sequence, answer: ["a", "a", "b"] }, "/quiz/0/answer"],
    [{ ...base("picture_bar_chart"), ...FORMATS.picture_bar_chart, chart: { bars: [{ key: "x", label: s("x"), value: 1 }] } }, "/quiz/0/chart/bars"],
    [{ ...base("picture_bar_chart"), ...FORMATS.picture_bar_chart, chart: { bars: [{ key: "x", label: s("x"), value: -1 }, { key: "y", label: s("y"), value: 1 }] } }, "/quiz/0/chart/bars/0/value"],
    [{ ...base("fill_blank_free"), answers: ["x"] }, "/quiz/0/format"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, dok: 4 }, "/quiz/0/dok"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, p_correct: 1.2 }, "/quiz/0/p_correct"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, answer: true }, "/quiz/0/answer"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, id: uuid(100).toUpperCase().replace("0000-4000", "0000-4ABC") }, "/quiz/0/id"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, key: "Q1" }, "/quiz/0/key"],
    [{ ...base("single_choice"), ...FORMATS.single_choice, prompt: s(" ") }, "/quiz/0/prompt/en"],
  ];
  for (const [item, pointer] of cases) expectRejected(withQuiz0(item), pointer);
});

test("block types: sentence_card in learn is valid; wrong section or shape is rejected", () => {
  const card = { id: uuid(200), key: "card", type: "sentence_card", version: 1, min_app_version: "1.2.0", text: s("Food gives us energy.") };
  const lesson = validLesson();
  lesson.learn.push(card);
  assert.deepEqual(check([lesson]).errors, []);

  const cases = [
    [(l) => l.learn.push({ id: uuid(201), key: "tray2", type: "build_tray", version: 1 }), "/learn/2/type"], // SK-078: no longer a block type
    [(l) => (l.play = { ...structuredClone(l.learn[0]) }), "/play/type"],
    [(l) => (l.learn[0].groups = l.learn[0].groups.slice(0, 1)), "/learn/0/groups"],
    [(l) => (l.learn[0].groups[0].color = "#8A5E3B"), "/learn/0/groups/0/color"],
    [(l) => (l.learn[0].complete_when = "any"), "/learn/0/complete_when"],
    [(l) => (l.learn[0].version = 0), "/learn/0/version"],
    [(l) => (l.learn.push({ ...card, min_app_version: "1.2" })), "/learn/2/min_app_version"],
    [(l) => (l.learn[0].data = {}), "/learn/0/data"],
    [(l) => (l.learn = []), "/learn"],
    [(l) => (l.warmup = [...l.warmup, ...l.warmup.slice(0, 2)]), "/warmup"],
    [(l) => (l.stage = "intro"), "/stage"],
    [(l) => (l.schema_version = 2), "/schema_version"],
    [(l) => (l.reward.badge = {}), "/reward/badge"],
    [(l) => delete l.reward.collectible.image, "/reward/collectible/image"],
    [(l) => (l.vocab[0].tier = "bonus"), "/vocab/0/tier"],
  ];
  for (const [mutate, pointer] of cases) {
    const copy = validLesson();
    mutate(copy);
    expectRejected(copy, pointer);
  }
});

test("topic fields: level, difficulty, strand, flags", () => {
  const cases = [
    [(t) => (t.level = 6), "/level"],
    [(t) => (t.difficulty.abstraction = 4), "/difficulty/abstraction"],
    [(t) => delete t.difficulty.science_skill, "/difficulty/science_skill"],
    [(t) => (t.strand = "biology"), "/strand"],
    [(t) => (t.age_group = "toddler"), "/age_group"],
    [(t) => (t.is_free = "yes"), "/is_free"],
    [(t) => (t.slug = "An Uong"), "/slug"],
    [(t) => (t.prerequisite_topic_ids = [uuid(1), uuid(1)]), "/prerequisite_topic_ids"],
    [(t) => (t.misconceptions[0].statement.audio = {}), "/misconceptions/0/statement/audio"],
  ];
  for (const [mutate, pointer] of cases) {
    const topic = validTopic();
    mutate(topic);
    expectRejected(topic, pointer, { topic: true });
  }
  const minimal = validTopic();
  for (const key of ["question", "sensitive", "archived", "ai_draft"]) delete minimal[key];
  assert.equal(check([{ file: "t.json", data: minimal }], { alone: true }).ok, true, "optional topic fields may be left out");
});

// SK-071: sort_into_groups in lesson.play (Explorer). 2–3 baskets, no capacity, no role. Cards 4–8 since
// SK-079 (Discoverer); Explorer stays 4–6 through content-cli (rules.json sort_item_count, sort_count).
const withSort = (mutate = () => {}) => {
  const lesson = validLesson();
  lesson.play = sortBlock();
  mutate(lesson.play);
  return lesson;
};

test("sort_into_groups (SK-071): minimal block is valid in play, also without image and feedback (validate asks for them per age group)", () => {
  assert.deepEqual(check([withSort()]).errors, []);
  const bare = withSort((b) => {
    for (const group of b.groups) delete group.image;
    for (const item of b.items) (delete item.image, delete item.feedback);
  });
  assert.deepEqual(check([bare]).errors, []);
  const six = withSort((b) => b.items.push({ key: "sort_horse", label: s("Horse"), group: "sort_walk" }, { key: "sort_duck", label: s("Duck"), group: "sort_swim" }));
  assert.deepEqual(check([six]).errors, []);
  // SK-079: up to 8 cards (Discoverer).
  const eight = withSort((b) => b.items.push(...["horse", "duck", "goat", "swan"].map((name, i) => ({ key: `sort_${name}`, label: s(name), group: i % 2 === 0 ? "sort_walk" : "sort_swim" }))));
  assert.equal(eight.play.items.length, 8);
  assert.deepEqual(check([eight]).errors, []);
  const two = withSort((b) => {
    b.groups.splice(2, 1);
    b.items[3].group = "sort_fly";
  });
  assert.deepEqual(check([two]).errors, []);
});

test("sort_into_groups (SK-071, SK-079): 1 or 4 baskets, 3 or 9 cards, tray-only fields, missing done are rejected by both engines", () => {
  const cases = [
    [(b) => b.groups.splice(1), "/play/groups"],
    [(b) => b.groups.push({ key: "sort_crawl", label: s("Crawls"), color: "nau_dat" }), "/play/groups"],
    [(b) => b.items.splice(3), "/play/items"],
    [(b) => b.items.push(...[1, 2, 3, 4, 5].map((n) => ({ key: `sort_x${n}`, label: s("x"), group: "sort_walk" }))), "/play/items"], // 9 cards (SK-079: max 8)
    [(b) => (b.capacity = 3), "/play/capacity"],
    [(b) => (b.success_when = "fill_no_limit"), "/play/success_when"],
    [(b) => (b.groups[0].role = "required"), "/play/groups/0/role"],
    [(b) => (b.groups[0].color = "#8A5E3B"), "/play/groups/0/color"],
    [(b) => delete b.groups[1].label, "/play/groups/1/label"],
    [(b) => delete b.items[0].group, "/play/items/0/group"],
    [(b) => (b.items[0].feedback = { en: "Look again." }), "/play/items/0/feedback/vi"],
    [(b) => delete b.messages.done, "/play/messages/done"],
    [(b) => (b.messages.full = s("Full")), "/play/messages/full"],
  ];
  for (const [mutate, pointer] of cases) expectRejected(withSort(mutate), pointer);
  // sort_into_groups is a Play block only.
  const inLearn = validLesson();
  inLearn.learn.push(sortBlock());
  expectRejected(inLearn, "/learn/2/type");
});

// SK-080: arrange_board, Chơi block and quiz item. Layout row, cycle, axis, stack (wave 1). Cross
// checks (refs.mjs) carry the code at the start of the message: cycle_needs_fixed, arrange_*.
const arrangeBlock = () => ({
  id: uuid(400), key: "arrange", type: "arrange_board", version: 1,
  prompt: s("Put the life cycle in order."),
  layout: "cycle",
  slots: [{ key: "ab_s1", answer: "ab_egg" }, { key: "ab_s2", answer: "ab_tadpole" }, { key: "ab_s3", answer: "ab_froglet" }, { key: "ab_s4", answer: "ab_frog" }],
  cards: [
    { key: "ab_egg", label: s("Eggs"), image: { alt: s("Frog eggs") } },
    { key: "ab_tadpole", label: s("Tadpole"), image: { alt: s("A tadpole") }, feedback: s("Look at the tail.") },
    { key: "ab_froglet", label: s("Froglet"), image: { alt: s("A froglet") }, feedback: s("It has legs now.") },
    { key: "ab_frog", label: s("Frog"), image: { alt: s("A frog") }, feedback: s("Which one is grown up?") },
  ],
  fixed: ["ab_s1"],
  arrows: [{ from: "ab_s4", to: "ab_s1", label: s("lays eggs") }],
  background_image: { alt: s("A pond"), brief: "Ao giấy cắt" },
  messages: { start: s("Tap a picture."), done: s("Well done!") },
});
const withArrange = (mutate = () => {}) => {
  const lesson = validLesson();
  lesson.play = arrangeBlock();
  mutate(lesson.play);
  return lesson;
};
const refsPointers = (lesson) => check([lesson]).errors.map((error) => error.pointer);
const refsMessages = (lesson) => check([lesson]).errors.map((error) => error.message);

test("arrange_board (SK-080): cycle with a fixed slot, labelled arrow last -> first and a background is valid; every wave-1 layout passes", () => {
  assert.deepEqual(check([withArrange()]).errors, []);
  const stack = withArrange((b) => ((b.layout = "stack"), delete b.arrows, (b.slots[0].label = s("Surface"))));
  assert.deepEqual(check([stack]).errors, []);
  const row = withArrange((b) => ((b.layout = "row"), delete b.background_image, delete b.fixed, (b.arrows = [{ from: "ab_s1", to: "ab_s2", label: s("hatches") }])));
  assert.deepEqual(check([row]).errors, []);
  const axis = withArrange((b) => ((b.layout = "axis"), delete b.arrows, delete b.background_image, (b.axis = { ends: { low: s("small"), high: s("big") }, ticks: [{ slot: "ab_s2", label: s("1 cm") }] })));
  assert.deepEqual(check([axis]).errors, []);
});

test("arrange_board (SK-080): shape mistakes are rejected by both engines", () => {
  const cases = [
    [(b) => (b.layout = "tree"), "/play/layout"],
    [(b) => (b.layout = "groups"), "/play/layout"],
    [(b) => (b.slots = b.slots.slice(0, 1)), "/play/slots"],
    [(b) => delete b.slots[0].answer, "/play/slots/0/answer"],
    [(b) => delete b.cards[1].label, "/play/cards/1/label"],
    [(b) => (b.cards[1].group = "x"), "/play/cards/1/group"],
    [(b) => (b.fixed = []), "/play/fixed"],
    [(b) => (b.fixed = ["ab_s1", "ab_s1"]), "/play/fixed"],
    [(b) => delete b.arrows[0].label, "/play/arrows/0/label"],
    [(b) => (b.arrows = []), "/play/arrows"],
    [(b) => (b.axis = { ticks: [] }), "/play/axis/ends"],
    [(b) => delete b.messages, "/play/messages"],
    [(b) => (b.held = null), "/play/held"],
  ];
  for (const [mutate, pointer] of cases) expectRejected(withArrange(mutate), pointer);
  const inLearn = validLesson();
  inLearn.learn.push(arrangeBlock());
  expectRejected(inLearn, "/learn/2/type");
});

test("arrange_board (SK-080): cross checks with their code (cycle_needs_fixed, answer, counts, layout-only fields, arrows next to each other)", () => {
  const cases = [
    [(b) => delete b.fixed, "/play/layout", /^cycle_needs_fixed: /],
    [(b) => (b.slots[1].answer = "ab_toad"), "/play/slots/1/answer", /^arrange_answer_unknown: /],
    [(b) => (b.slots[1].answer = "ab_egg"), "/play/slots/1/answer", /^arrange_answer_twice: /],
    [(b) => b.cards.push({ key: "ab_toad", label: s("Toad") }), "/play/cards", /^arrange_card_slot_count: /],
    [(b) => (b.fixed = ["ab_s9"]), "/play/fixed/0", /^arrange_fixed_unknown: /],
    [(b) => (b.fixed = ["ab_s1", "ab_s2", "ab_s3", "ab_s4"]), "/play/fixed", /^arrange_all_fixed: /],
    [(b) => (b.axis = { ends: { low: s("a"), high: s("b") } }), "/play/axis", /^arrange_field_layout: axis/],
    [(b) => ((b.layout = "stack"), (b.arrows = [{ from: "ab_s1", to: "ab_s2", label: s("x") }])), "/play/arrows", /^arrange_field_layout: arrows/],
    [(b) => ((b.layout = "axis"), delete b.arrows), "/play/background_image", /^arrange_field_layout: background_image/],
    [(b) => (b.arrows = [{ from: "ab_s1", to: "ab_s3", label: s("x") }]), "/play/arrows/0", /^arrange_arrow_not_next: /],
    [(b) => (b.arrows = [{ from: "ab_s1", to: "ab_x", label: s("x") }]), "/play/arrows/0", /^arrange_arrow_unknown: /],
    [(b) => (b.arrows = [b.arrows[0], structuredClone(b.arrows[0])]), "/play/arrows/1", /^arrange_arrow_twice: /],
    [(b) => ((b.layout = "row"), delete b.background_image), "/play/arrows/0", /^arrange_arrow_not_next: /], // row: last -> first is not next
    [(b) => ((b.layout = "axis"), delete b.arrows, delete b.background_image, (b.axis = { ends: { low: s("a"), high: s("b") }, ticks: [{ slot: "ab_x", label: s("1") }] })), "/play/axis/ticks/0/slot", /^arrange_tick_unknown: /],
  ];
  for (const [mutate, pointer, message] of cases) {
    const lesson = withArrange(mutate);
    assert.deepEqual(refsPointers(lesson), [pointer], JSON.stringify(refsMessages(lesson)));
    assert.match(refsMessages(lesson)[0], message);
  }
  // Same checks on a quiz item.
  const lesson = validLesson();
  lesson.quiz[4] = { ...base("arrange_board"), key: "q5", id: uuid(150), layout: "cycle", slots: FORMATS.arrange_board.slots, cards: FORMATS.arrange_board.cards };
  assert.deepEqual(refsPointers(lesson), ["/quiz/4/layout"]);
  lesson.quiz[4].fixed = ["s1"];
  assert.deepEqual(check([lesson]).errors, []);
});

test("thinking_tool (SK-080): optional, one of 12 values", () => {
  const lesson = validLesson();
  lesson.thinking_tool = "feedback_loop";
  assert.deepEqual(check([lesson]).errors, []);
  lesson.thinking_tool = "mind_map";
  expectRejected(lesson, "/thinking_tool");
  assert.equal(validLesson().schema_version, 1, "schema_version stays 1");
});

test("cover_image (topic list thumbnail): optional { image_key, asset? }", () => {
  const lesson = validLesson();
  lesson.cover_image = { image_key: "learn.explore.explore_water" };
  assert.deepEqual(check([lesson]).errors, []);
  lesson.cover_image = { image_key: "q3", asset: "a".repeat(64) };
  assert.deepEqual(check([lesson]).errors, []);
  lesson.cover_image = { image_key: "Q3.river" };
  expectRejected(lesson, "/cover_image/image_key");
  lesson.cover_image = "q3";
  expectRejected(lesson, "/cover_image");
  lesson.cover_image = { image_key: "q3", alt: s("x") };
  assert.ok(check([lesson]).errors.length > 0, "unknown field in cover_image");
});
