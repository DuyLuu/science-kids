// Cross checks that JSON Schema cannot express: uniqueness, references by key inside a
// file, references by UUID across files, and counts that tie two fields together.
// Runs only on files that passed both Ajv and zod, so the shapes below can be trusted.
import path from "node:path";
import { join } from "./pointer.mjs";

/**
 * @param {{file: string, kind: string, data: any, schemaOk: boolean}[]} docs
 * @returns {{file: string, pointer: string, message: string}[]}
 */
export function checkRefs(docs) {
  const errors = [];
  const report = (file, pointer, message) => errors.push({ file, pointer, message });

  // Topics are reference targets even when they failed the schema, so one broken topic
  // does not also flag every lesson of that topic.
  const topics = new Map();
  for (const doc of docs) {
    if (doc.kind === "topic" && typeof doc.data?.id === "string" && !topics.has(doc.data.id)) topics.set(doc.data.id, doc);
  }

  const checked = docs.filter((doc) => doc.schemaOk);
  checkUniqueIds(checked, report);
  for (const doc of checked) {
    checkKeyLists(doc, report);
    if (doc.kind === "topic") checkTopic(doc, report);
    if (doc.kind === "lesson") checkLesson(doc, topics, report);
  }
  return errors;
}

// Every `id` (all of them are UUIDs of entities) is unique across all files checked.
function checkUniqueIds(docs, report) {
  const seen = new Map();
  for (const doc of docs) {
    walk(doc.data, "", (value, pointer) => {
      if (!isObject(value) || typeof value.id !== "string") return;
      const at = join(pointer, "id");
      const first = seen.get(value.id);
      if (first) {
        const where = first.file === doc.file ? first.pointer : `${first.file} ${first.pointer}`;
        report(doc.file, at, `UUID ${value.id} trùng với ${where}`);
      } else {
        seen.set(value.id, { file: doc.file, pointer: at });
      }
    });
  }
}

// Every `key` that names something (an object's `key` field) is unique in its file: in a
// lesson that includes child keys (options, groups, items, bank, bars), as in the contract
// ("duy nhất trong bài") and the SK-002 template (q5_egg, tray_egg); in a topic, misconceptions.
// References by key (term_keys, answers, group, messages.missing) are checked elsewhere.
function checkKeyLists(doc, report) {
  const scope = doc.kind === "lesson" ? "trong bài" : "trong chủ đề";
  const seen = new Map();
  walk(doc.data, "", (value, pointer) => {
    if (!isObject(value) || typeof value.key !== "string") return;
    const at = join(pointer, "key");
    const first = seen.get(value.key);
    if (first !== undefined) report(doc.file, at, `key "${value.key}" trùng ${scope} (đã có ở ${first})`);
    else seen.set(value.key, at);
  });
}

function checkTopic({ file, data }, report) {
  if (path.basename(file) === "topic.json") {
    const folder = path.basename(path.dirname(path.resolve(file)));
    if (data.slug !== folder) report(file, "/slug", `slug "${data.slug}" phải trùng tên thư mục "${folder}"`);
  }
  data.prerequisite_topic_ids.forEach((id, index) => {
    if (id === data.id) report(file, `/prerequisite_topic_ids/${index}`, "chủ đề không thể là điều kiện của chính nó");
  });
}

function checkLesson({ file, data }, topics, report) {
  const topic = topics.get(data.topic_id)?.data;
  if (!topic) {
    report(file, "/topic_id", `không có topic nào có id ${data.topic_id} trong các file đang kiểm (đưa kèm topic.json của chủ đề)`);
  }
  const misconceptionIds = new Set((Array.isArray(topic?.misconceptions) ? topic.misconceptions : []).map((m) => m?.id));
  const vocabKeys = new Set(data.vocab.map((term) => term.key));

  const items = [
    ...data.warmup.map((item, index) => [item, `/warmup/${index}`]),
    ...data.quiz.map((item, index) => [item, `/quiz/${index}`]),
  ];
  for (const [item, pointer] of items) {
    if (item.misconception_id !== undefined && topic && !misconceptionIds.has(item.misconception_id)) {
      report(file, `${pointer}/misconception_id`, `misconception_id ${item.misconception_id} không có trong misconceptions của topic "${topic.slug}"`);
    }
    if (item.recall_from?.kind === "lesson" && item.recall_from.lesson_id === data.id) {
      report(file, `${pointer}/recall_from/lesson_id`, "câu khởi động không thể nhớ lại từ chính bài này");
    }
    if (item.format === "fill_blank_bank") checkFillBlank(item, pointer, file, report);
    if (item.format === "order_sequence") checkOrderSequence(item, pointer, file, report);
    if (item.format === "picture_bar_chart") checkBarChart(item, pointer, file, report);
    checkFeedback(item, pointer, file, report);
  }

  data.learn.forEach((block, index) => {
    if (block.type !== "word_list") return;
    block.term_keys.forEach((key, i) => {
      if (!vocabKeys.has(key)) report(file, `/learn/${index}/term_keys/${i}`, `không có từ nào trong vocab có key "${key}"`);
    });
  });

  if (data.play.type === "build_tray") checkBuildTray(data.play, "/play", file, report);
  if (data.play.type === "sort_into_groups") checkSortIntoGroups(data.play, "/play", file, report);
}

function blanks(text) {
  return [...text.matchAll(/\{(\d+)\}/g)].map((match) => Number(match[1]));
}

function checkFillBlank(item, pointer, file, report) {
  const numbers = blanks(item.sentence.en);
  const n = numbers.length;
  const expected = Array.from({ length: n }, (_, i) => i + 1);
  if (n === 0) {
    report(file, `${pointer}/sentence/en`, "câu cần ít nhất một ô trống {1}");
    return;
  }
  if ([...numbers].sort((a, b) => a - b).join() !== expected.join()) {
    report(file, `${pointer}/sentence/en`, `ô trống phải đánh số {1}…{${n}}, mỗi số một lần; đang có ${numbers.map((x) => `{${x}}`).join(" ")}`);
  }
  for (const x of blanks(item.sentence.vi)) {
    if (x < 1 || x > n) report(file, `${pointer}/sentence/vi`, `ô {${x}} không có trong câu en`);
  }
  if (item.answers.length !== n) {
    report(file, `${pointer}/answers`, `câu có ${n} ô trống nhưng answers có ${item.answers.length} đáp án`);
  }
  const bank = new Set(item.bank.map((word) => word.key));
  item.answers.forEach((key, i) => {
    if (!bank.has(key)) report(file, `${pointer}/answers/${i}`, `không có từ nào trong bank có key "${key}"`);
  });
}

// SK-044: `feedback` says why a WRONG choice is not right (the app reads it, then `hint`, when
// the child still has a try). A right choice is answered by explanation_correct instead.
function checkFeedback(item, pointer, file, report) {
  if (Array.isArray(item.options)) {
    item.options.forEach((option, j) => {
      if (option.correct && option.feedback !== undefined) {
        report(file, `${pointer}/options/${j}/feedback`, `lựa chọn đúng "${option.key}" không có feedback (chỉ lựa chọn sai có; chọn đúng thì app đọc explanation_correct)`);
      }
    });
  }
  if (item.format === "fill_blank_bank") {
    const answers = new Set(item.answers);
    item.bank.forEach((word, j) => {
      if (answers.has(word.key) && word.feedback !== undefined) {
        report(file, `${pointer}/bank/${j}/feedback`, `thẻ từ "${word.key}" là đáp án (có trong answers) nên không có feedback (chỉ thẻ sai có)`);
      }
    });
  }
  if (item.format === "true_false") {
    const right = item.answer ? "feedback_true" : "feedback_false";
    if (item[right] !== undefined) {
      const other = item.answer ? "feedback_false" : "feedback_true";
      report(file, `${pointer}/${right}`, `answer là ${item.answer} nên bé chạm ${item.answer ? "Đúng" : "Sai"} là chọn đúng, không có ${right}; lời cho phía bé chọn nhầm viết ở ${other}`);
    }
  }
}

function checkOrderSequence(item, pointer, file, report) {
  const keys = new Set(item.items.map((entry) => entry.key));
  item.answer.forEach((key, i) => {
    if (!keys.has(key)) report(file, `${pointer}/answer/${i}`, `không có mục nào trong items có key "${key}"`);
  });
  if (item.answer.length !== item.items.length) {
    report(file, `${pointer}/answer`, `answer phải xếp đủ ${item.items.length} mục của items, đang có ${item.answer.length}`);
  }
}

// SK-043 (dev 14/11): in picture_bar_chart the bars are the answer buttons. options[i] is the
// answer of bars[i] (same index, same count, same label): the app draws bars[i] left to right and
// a tap on it selects options[i], scored like single_choice on the option key. The picture of a
// bar is bars[i].image; options carry none. At least one value > 0, or no bar can be drawn.
function checkBarChart(item, pointer, file, report) {
  const bars = item.chart.bars;
  if (item.options.length !== bars.length) {
    report(file, `${pointer}/options`, `picture_bar_chart: options[i] là đáp án của cột chart.bars[i], nên cần đúng ${bars.length} lựa chọn (bằng số cột), đang có ${item.options.length}`);
  }
  item.options.forEach((option, i) => {
    const bar = bars[i];
    if (!bar) return;
    for (const lang of ["en", "vi"]) {
      if (option.label[lang] !== bar.label[lang]) {
        report(file, `${pointer}/options/${i}/label/${lang}`, `picture_bar_chart: lựa chọn ${i + 1} "${option.key}" ứng với cột ${i + 1} "${bar.key}", label.${lang} phải trùng label.${lang} của cột ("${bar.label[lang]}"); kiểm thứ tự #### bar và #### option`);
      }
    }
    if (option.image !== undefined) {
      report(file, `${pointer}/options/${i}/image`, `picture_bar_chart: lựa chọn không có hình (bé chạm vào cột); hình đặt ở cột chart.bars[${i}].image`);
    }
  });
  if (!bars.some((bar) => bar.value > 0)) {
    report(file, `${pointer}/chart/bars`, "picture_bar_chart: mọi cột đều bằng 0, app không vẽ được cột nào");
  }
}

// SK-072: capacity vs required groups and a missing message per required group only matter for
// all_required_and_no_limit. fill_no_limit (Explorer) never says missing.*; if the lesson still has
// messages.missing, its keys must still name required groups (content-cli warns tray_message_unused).
function checkBuildTray(block, pointer, file, report) {
  const groups = new Map(block.groups.map((group) => [group.key, group]));
  const required = block.groups.filter((group) => group.role === "required");
  const everyGroup = block.success_when === "all_required_and_no_limit";
  if (required.length === 0) report(file, `${pointer}/groups`, 'cần ít nhất một nhóm role "required"');
  if (everyGroup && block.capacity < required.length) {
    report(file, `${pointer}/capacity`, `capacity ${block.capacity} nhỏ hơn số nhóm required (${required.length}), mâm không bao giờ đạt`);
  }
  block.items.forEach((item, index) => {
    if (!groups.has(item.group)) report(file, `${pointer}/items/${index}/group`, `không có nhóm nào có key "${item.group}"`);
  });
  const missing = block.messages.missing ?? {};
  for (const key of Object.keys(missing)) {
    if (groups.get(key)?.role !== "required") {
      report(file, join(`${pointer}/messages/missing`, key), `"${key}" không phải key của một nhóm role "required"`);
    }
  }
  if (!everyGroup) return;
  for (const group of required) {
    if (!(group.key in missing)) {
      report(file, `${pointer}/messages/missing`, `thiếu lời nhắc cho nhóm required "${group.key}"`);
    }
  }
}

// SK-071 (decision 14): keys are unique (the lesson-wide key check), every card names a basket of
// the block, and every basket gets at least one card (else the child sees a basket nothing fits).
function checkSortIntoGroups(block, pointer, file, report) {
  const baskets = new Set(block.groups.map((group) => group.key));
  block.items.forEach((item, index) => {
    if (!baskets.has(item.group)) report(file, `${pointer}/items/${index}/group`, `không có giỏ nào có key "${item.group}"`);
  });
  block.groups.forEach((group, index) => {
    if (!block.items.some((item) => item.group === group.key)) report(file, `${pointer}/groups/${index}`, `giỏ "${group.key}" không có thẻ nào`);
  });
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

// Depth-first, document order; visit(value, pointer) for every node.
function walk(value, pointer, visit) {
  visit(value, pointer);
  if (Array.isArray(value)) value.forEach((item, index) => walk(item, join(pointer, index), visit));
  else if (isObject(value)) for (const [key, item] of Object.entries(value)) walk(item, join(pointer, key), visit);
}
