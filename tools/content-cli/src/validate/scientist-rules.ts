// SK-101 (pm chốt 02/12, D1–D7): authoring rules of the Scientist lesson blocks, read from
// rules.<age_group>.authoring.read_passage / .home_experiment / .open_response of content/rules.json.
//   Đọc (read_passage, in lesson.learn): exactly one per lesson; 3–5 paragraphs, 150–250 EN words,
//     ≤ 55 per paragraph (≤ 300 EN / 280 VI characters, a warning); stop-and-think question and choices short; at most one "Did you know?".
//   Thí nghiệm (lesson.experiment): short goal, steps, explanation; few materials from the shared icon
//     library; nothing on the banned list (fire, knives, mains electricity, chemicals…); per topic at
//     least one lesson has one and at most half of them.
//   Câu hỏi mở (lesson.open_response): exactly one per lesson; short prompt, sample answer and points.
//   Pictures: image_required / image_expected slots read_paragraph, read_choice, experiment_choice,
//     experiment_step, open_question (age_image_required / image_missing, like the quiz pictures).
// A group without the key does not check it; a lesson of that group that has the block gets one
// lesson_block_age_group warning. Words are counted like age_words_en (countWords). Pure: no I/O.
import type { Authoring, BilingualWords, HomeExperimentRules } from "../build/rules.ts";
import { countWords, reportMissing, type AgeDoc, type Missing, type Push } from "./age-rules.ts";

type Spoken = { en: string; vi: string };
type Choice = { key: string; label: Spoken; image?: unknown };
type ReadPassage = {
  type: "read_passage";
  paragraphs: { key: string; text: Spoken; image?: unknown; fact?: Spoken }[];
  stop_and_think?: { question: Spoken; options: Choice[] };
};
type Experiment = {
  goal: Spoken;
  explanation: Spoken;
  materials: { key: string; material_id: string; label: Spoken }[];
  predict: { question: Spoken; options: Choice[] };
  steps: { key: string; text: Spoken; adult?: Spoken; image?: unknown }[];
  observe: { question: Spoken; options: Choice[] };
};
type OpenResponse = { key: string; prompt: Spoken; image?: unknown; sample_answer: Spoken; points: { key: string; text: Spoken }[] };

/** Words of an EN text, all sentences together (countWords per sentence, summed). */
export function wordsOf(text: string): number {
  return countWords(text);
}

/**
 * Characters of a paragraph as the reader sees it (read_paragraph_chars): Unicode code points after
 * NFC, spaces and punctuation included, without the bold marks of the markdown (`**word**{key}`).
 * The JSON text has no marks (they become terms[]); stripping them again keeps the count right
 * for any text that still has them.
 */
export function charsOf(text: string): number {
  const plain = text.replace(/\*\*([^*]+)\*\*(\{[a-z0-9_]+\})?/g, "$1").replace(/\*\*/g, "");
  return [...plain.normalize("NFC")].length;
}

/** The SK-101 blocks of a lesson with their pointers (for format_not_rendered and the checks below). */
export function scientistBlocks(lesson: Record<string, unknown>): { pointer: string; type: string }[] {
  const out: { pointer: string; type: string }[] = [];
  ((lesson.learn ?? []) as { type?: string }[]).forEach((block, i) => {
    if (block.type === "read_passage") out.push({ pointer: `/learn/${i}`, type: block.type });
  });
  const experiment = lesson.experiment as { type?: string } | undefined;
  if (experiment?.type) out.push({ pointer: "/experiment", type: experiment.type });
  const open = lesson.open_response as { type?: string } | undefined;
  if (open?.type) out.push({ pointer: "/open_response", type: open.type });
  return out;
}

const fold = (text: string) => text.normalize("NFC").toLowerCase();
/**
 * Banned words found in `text` (whole words, case aside), after removing the harmless phrases.
 * A hyphen joins a word (dev lượt 2, 02/12): "xăng-ti-mét" (centimetre) is not "xăng" (petrol),
 * "a-xít" stays one listed word.
 */
export function bannedIn(text: string, banned: BilingualWords, exceptions: BilingualWords, lang: "en" | "vi"): string[] {
  let folded = fold(text);
  for (const phrase of exceptions[lang]) folded = folded.split(fold(phrase)).join(" ");
  return banned[lang].filter((word) => new RegExp(`(?<![\\p{L}\\p{N}-])${escapeRegExp(fold(word))}(?![\\p{L}\\p{N}-])`, "u").test(folded));
}
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function checkScientistLesson(lesson: AgeDoc, authoring: Authoring | undefined, group: string, push: Push): void {
  const data = lesson.data;
  const learn = (data.learn ?? []) as { type?: string }[];
  const passages = learn.map((block, i) => ({ block, i })).filter(({ block }) => block.type === "read_passage") as { block: ReadPassage; i: number }[];
  const experiment = data.experiment as Experiment | undefined;
  const open = data.open_response as OpenResponse | undefined;
  const missing: Missing[] = [];

  // Đọc.
  const read = authoring?.read_passage;
  if (!read) {
    for (const { i } of passages) push(lesson, `/learn/${i}/type`, "lesson_block_age_group", `read_passage là Đọc của Scientist; nhóm ${group} chưa có luật authoring.read_passage (dùng ## Học với explore_groups)`);
  } else {
    if (passages.length !== 1) {
      push(lesson, "/learn", "read_passage_count", `bài nhóm ${group} cần đúng một ### với type: read_passage ở ## Đọc; đang có ${passages.length}`);
    }
    for (const { block, i } of passages) {
      let facts = 0;
      const p = `/learn/${i}`;
      const n = block.paragraphs.length;
      const [minP, maxP] = read.paragraph_count;
      if (n < minP || n > maxP) push(lesson, `${p}/paragraphs`, "read_paragraph_count", `bài đọc có ${n} đoạn; nhóm ${group} cần ${minP}–${maxP} đoạn`);
      let total = 0;
      block.paragraphs.forEach((paragraph, j) => {
        const words = wordsOf(paragraph.text.en);
        total += words;
        if (words > read.paragraph_max_words) {
          push(lesson, `${p}/paragraphs/${j}/text/en`, "read_paragraph_words", `đoạn ${paragraph.key} có ${words} từ EN; tối đa ${read.paragraph_max_words} để vừa màn iPhone khi bật phụ đề VI (tách đoạn hoặc rút câu)`);
        }
        const maxChars = read.paragraph_max_chars;
        if (maxChars) {
          for (const lang of ["en", "vi"] as const) {
            const chars = charsOf(paragraph.text[lang]);
            if (chars > maxChars[lang]) {
              push(lesson, `${p}/paragraphs/${j}/text/${lang}`, "read_paragraph_chars", `đoạn ${paragraph.key} có ${chars} ký tự ${lang.toUpperCase()}; tối đa ${maxChars[lang]} để vừa màn iPhone khi bật phụ đề VI (rút một mệnh đề phụ)`);
            }
          }
        }
        if (paragraph.fact) {
          facts += 1;
          if (facts > read.max_facts) push(lesson, `${p}/paragraphs/${j}/fact`, "read_fact_count", `bài đọc có hơn ${read.max_facts} câu Did you know? (fact); giữ ${read.max_facts}, bỏ ở đoạn ${paragraph.key}`);
        }
        if (paragraph.image === undefined) missing.push({ pointer: `${p}/paragraphs/${j}`, slot: "read_paragraph", key: paragraph.key });
      });
      const [minW, maxW] = read.words_total;
      if (total < minW || total > maxW) push(lesson, `${p}/paragraphs`, "read_words_total", `bài đọc có ${total} từ EN; nhóm ${group} cần ${minW}–${maxW} từ`);
      const stop = block.stop_and_think;
      if (stop) {
        const words = wordsOf(stop.question.en);
        if (words > read.stop_question_max_words) push(lesson, `${p}/stop_and_think/question/en`, "read_stop_words", `câu Dừng lại nghĩ có ${words} từ EN; tối đa ${read.stop_question_max_words}`);
        stop.options.forEach((option, k) => {
          const optionWords = wordsOf(option.label.en);
          if (optionWords > read.stop_option_max_words) push(lesson, `${p}/stop_and_think/options/${k}/label/en`, "read_stop_words", `lựa chọn ${option.key} có ${optionWords} từ EN; tối đa ${read.stop_option_max_words}`);
          if (option.image === undefined) missing.push({ pointer: `${p}/stop_and_think/options/${k}`, slot: "read_choice", key: option.key });
        });
      }
    }
  }

  // Thí nghiệm.
  const rules = authoring?.home_experiment;
  if (experiment && !rules) {
    push(lesson, "/experiment/type", "lesson_block_age_group", `home_experiment (## Thí nghiệm) là của Scientist; nhóm ${group} chưa có luật authoring.home_experiment`);
  } else if (experiment && rules) {
    checkExperiment(lesson, experiment, rules, missing, push);
  }

  // Câu hỏi mở.
  const openRules = authoring?.open_response;
  if (open && !openRules) {
    push(lesson, "/open_response/type", "lesson_block_age_group", `open_response (## Câu hỏi mở) là của Scientist; nhóm ${group} chưa có luật authoring.open_response`);
  } else if (openRules && !open) {
    push(lesson, "/open_response", "open_response_count", `bài nhóm ${group} cần đúng một câu hỏi mở: mục ## Câu hỏi mở với một ### type: open_response, sau ## Quiz`);
  } else if (open && openRules) {
    const prompt = wordsOf(open.prompt.en);
    if (prompt > openRules.prompt_max_words) push(lesson, "/open_response/prompt/en", "open_response_words", `câu hỏi mở có ${prompt} từ EN; tối đa ${openRules.prompt_max_words}`);
    const sample = wordsOf(open.sample_answer.en);
    if (sample > openRules.sample_max_words) push(lesson, "/open_response/sample_answer/en", "open_response_words", `câu trả lời mẫu có ${sample} từ EN; tối đa ${openRules.sample_max_words}`);
    open.points.forEach((point, k) => {
      const words = wordsOf(point.text.en);
      if (words > openRules.point_max_words) push(lesson, `/open_response/points/${k}/text/en`, "open_response_point_words", `ý ${point.key} có ${words} từ EN; tối đa ${openRules.point_max_words} (ý chấm là nhãn ngắn, bé tự đánh dấu)`);
    });
    if (open.image === undefined) missing.push({ pointer: "/open_response", slot: "open_question", key: open.key });
  }

  if (authoring && missing.length > 0) reportMissing(lesson, missing, authoring, group, push);
}

function checkExperiment(lesson: AgeDoc, experiment: Experiment, rules: HomeExperimentRules, missing: Missing[], push: Push): void {
  const limit = (pointer: string, text: string, max: number, what: string) => {
    const words = wordsOf(text);
    if (words > max) push(lesson, pointer, "experiment_words", `${what} có ${words} từ EN; tối đa ${max}`);
  };
  limit("/experiment/goal/en", experiment.goal.en, rules.goal_max_words, "mục tiêu thí nghiệm");
  limit("/experiment/explanation/en", experiment.explanation.en, rules.explanation_max_words, "phần giải thích");
  const banned = (pointer: string, text: string, lang: "en" | "vi", what: string) => {
    const found = bannedIn(text, rules.banned, rules.banned_exceptions, lang);
    if (found.length > 0) {
      push(lesson, pointer, "experiment_material_banned", `${what} có "${found.join('", "')}": thí nghiệm tại nhà không dùng lửa, dao, điện lưới, hoá chất, nước sôi (SK-101); đổi sang đồ nhà bếp, học tập an toàn`);
    }
  };
  const n = experiment.materials.length;
  if (n > rules.material_count_ok) push(lesson, "/experiment/materials", "experiment_material_count", `thí nghiệm có ${n} món đồ dùng; nên tối đa ${rules.material_count_ok} (iPhone xếp một hàng), ${n} món thì thành hai hàng`);
  experiment.materials.forEach((item, i) => {
    const p = `/experiment/materials/${i}`;
    if (!rules.material_ids.includes(item.material_id)) {
      push(lesson, `${p}/material_id`, "experiment_material_unknown", `material_id "${item.material_id}" chưa có trong thư viện icon đồ dùng (rules.json › home_experiment.material_ids); dùng id có sẵn hoặc nhờ designer vẽ thêm icon rồi thêm id`);
    }
    const requires = rules.material_label_requires?.[item.material_id];
    for (const lang of ["en", "vi"] as const) {
      const words = requires?.[lang] ?? [];
      if (words.length > 0 && bannedIn(item.label[lang], { en: words, vi: words }, { en: [], vi: [] }, lang).length === 0) {
        push(lesson, `${p}/label/${lang}`, "experiment_material_label", `đồ dùng ${item.key} (${item.material_id}): label.${lang} nên có "${words.join('" hoặc "')}" (pm 02/12: lọ ghi "nhựa hoặc thuỷ tinh", ưu tiên nhựa)`);
      }
    }
    banned(`${p}/material_id`, item.material_id.replace(/_/g, " "), "en", `material_id ${item.material_id}`);
    banned(`${p}/label/en`, item.label.en, "en", `đồ dùng ${item.key} (label.en)`);
    banned(`${p}/label/vi`, item.label.vi, "vi", `đồ dùng ${item.key} (label.vi)`);
  });
  experiment.steps.forEach((step, i) => {
    const p = `/experiment/steps/${i}`;
    limit(`${p}/text/en`, step.text.en, rules.step_max_words, `bước ${step.key}`);
    if (step.adult) limit(`${p}/adult/en`, step.adult.en, rules.step_max_words, `việc người lớn của bước ${step.key}`);
    banned(`${p}/text/en`, step.text.en, "en", `bước ${step.key} (text.en)`);
    banned(`${p}/text/vi`, step.text.vi, "vi", `bước ${step.key} (text.vi)`);
    if (step.image === undefined) missing.push({ pointer: p, slot: "experiment_step", key: step.key });
  });
  for (const part of ["predict", "observe"] as const) {
    experiment[part].options.forEach((option, k) => {
      if (option.image === undefined) missing.push({ pointer: `/experiment/${part}/options/${k}`, slot: "experiment_choice", key: option.key });
    });
  }
}

/** experiment_topic_count: at least per_topic_min live lessons with a home experiment, at most max(per_topic_min, floor(share × lessons)). */
export function checkExperimentTopic(topic: AgeDoc, live: AgeDoc[], rules: HomeExperimentRules, group: string, push: Push): void {
  if (live.length === 0) return;
  const count = live.filter((lesson) => lesson.data.experiment !== undefined).length;
  const max = Math.max(rules.per_topic_min, Math.floor(rules.per_topic_max_share * live.length));
  if (count < rules.per_topic_min) {
    push(topic, "", "experiment_topic_count", `chủ đề có ${count} bài có ## Thí nghiệm trên ${live.length} bài; nhóm ${group} cần ít nhất ${rules.per_topic_min}`);
  } else if (count > max) {
    push(topic, "", "experiment_topic_count", `chủ đề có ${count} bài có ## Thí nghiệm trên ${live.length} bài; tối đa ${max} (một nửa số bài)`);
  }
}
