// SK-185 (C1): report-index.json, the lookup the parent report uses to turn ids from get_parent_report into words.
// The server has no lesson catalogue (technical-plan B8.0) and a child may have studied a lesson of a topic this device has
// not downloaded (SK-121), so every authored lesson gets its objective, vocabulary and quiz items here, in one small file.
// Pure functions (no I/O): the build writes the file, `validate report-index.json` and the tests call the checker.
//
// Shape (schema_version 1, keys sorted by lesson id so the bytes are stable; no timestamp):
//   { "schema_version": 1,
//     "lessons": { "<lesson_id>": {
//        "topic": "<topic_id>",
//        "objective": { "en", "vi" },                          // lesson.objective ("I can ...")
//        "vocab": [ { "en", "vi" } ],                          // lesson.vocab[].term, in lesson order
//        "items": { "<quiz item id>": {                        // lesson.quiz[], the ids the app sends as item_id (slot quiz)
//            "dok": 1 | 2 | 3,
//            "prompt": { "en", "vi" },                     // what the parent reads: item.prompt; fill_blank_bank: item.sentence with each {n} as "…"
//            "misconception": { "wrong": { "en", "vi" }, "right": { "en", "vi" } } | null } } } } }
// misconception: the quiz item's misconception_id looked up in topic.misconceptions[]; wrong = statement, right = correction.
// Archived lessons are left out (they are not in the app). Warm-up items are left out (the report only reads the quiz slot).

export const REPORT_INDEX_PATH = "catalog/v1/report-index.json";
export const REPORT_INDEX_SCHEMA_VERSION = 1;

export type Bilingual = { en: string; vi: string };
export type ReportIndexItem = { dok: 1 | 2 | 3; prompt: Bilingual; misconception: { wrong: Bilingual; right: Bilingual } | null };
export type ReportIndexLesson = { topic: string; objective: Bilingual; vocab: Bilingual[]; items: Record<string, ReportIndexItem> };
export type ReportIndex = { schema_version: typeof REPORT_INDEX_SCHEMA_VERSION; lessons: Record<string, ReportIndexLesson> };
export type ReportIndexIssue = { pointer: string; message: string };

type Doc = Record<string, any>;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const pick = (node: Doc | undefined): Bilingual => ({ en: String(node?.en ?? ""), vi: String(node?.vi ?? "") });
/** The text a parent can understand: a fill-in-the-blank item's prompt is only "Pick the missing word", so use its sentence (editor's advice, SK-185 Thảo luận). */
const questionOf = (item: Doc): Bilingual => {
  if (item.format !== "fill_blank_bank" || !item.sentence) return pick(item.prompt);
  const sentence = pick(item.sentence);
  return { en: sentence.en.replace(/\{\d+\}/g, "…"), vi: sentence.vi.replace(/\{\d+\}/g, "…") };
};

/** Index of every lesson that is not archived. Throws nothing: a missing field becomes "" and checkReportIndex reports it. */
export function buildReportIndex(topics: Doc[], lessons: Doc[]): ReportIndex {
  const misconceptions = new Map<string, Doc>();
  for (const topic of topics) for (const m of (topic.misconceptions ?? []) as Doc[]) misconceptions.set(`${topic.id}/${m.id}`, m);
  const out: Record<string, ReportIndexLesson> = {};
  for (const lesson of [...lessons].filter((entry) => entry.archived !== true).sort((a, b) => String(a.id).localeCompare(String(b.id)))) {
    const items: Record<string, ReportIndexItem> = {};
    for (const item of (lesson.quiz ?? []) as Doc[]) {
      const m = item.misconception_id === undefined ? undefined : misconceptions.get(`${lesson.topic_id}/${item.misconception_id}`);
      items[String(item.id)] = {
        dok: item.dok,
        prompt: questionOf(item),
        misconception: m ? { wrong: pick(m.statement), right: pick(m.correction) } : null,
      };
    }
    out[String(lesson.id)] = {
      topic: String(lesson.topic_id),
      objective: pick(lesson.objective),
      vocab: ((lesson.vocab ?? []) as Doc[]).map((entry) => pick(entry.term)),
      items,
    };
  }
  return { schema_version: REPORT_INDEX_SCHEMA_VERSION, lessons: out };
}

/** Same bytes every time for the same content (2 spaces, final newline), like the other JSON files of a pack. */
export const reportIndexText = (index: ReportIndex): string => `${JSON.stringify(index, null, 2)}\n`;

/**
 * Structure check. `expectedLessonIds` (the lessons the build read, not archived): a lesson missing from the index, or an
 * index entry that is not one of them, is an error. Without it only the structure is checked (validate on a lone file).
 */
export function checkReportIndex(index: unknown, expectedLessonIds?: Iterable<string>): ReportIndexIssue[] {
  const issues: ReportIndexIssue[] = [];
  const bad = (pointer: string, message: string) => issues.push({ pointer, message });
  const isObject = (value: unknown): value is Doc => typeof value === "object" && value !== null && !Array.isArray(value);
  const bilingual = (pointer: string, value: unknown) => {
    if (!isObject(value)) return bad(pointer, "cần { en, vi }");
    for (const lang of ["en", "vi"]) if (typeof value[lang] !== "string" || value[lang].trim() === "") bad(`${pointer}/${lang}`, "chuỗi rỗng hoặc thiếu");
  };
  if (!isObject(index)) return [{ pointer: "", message: "report-index.json phải là một object" }];
  if (index.schema_version !== REPORT_INDEX_SCHEMA_VERSION) bad("/schema_version", `cần ${REPORT_INDEX_SCHEMA_VERSION}`);
  if (!isObject(index.lessons)) {
    bad("/lessons", "cần object lesson_id -> bài");
    return issues;
  }
  for (const [id, lesson] of Object.entries(index.lessons)) {
    const at = `/lessons/${id}`;
    if (!UUID.test(id)) bad(at, "khoá không phải UUID");
    if (!isObject(lesson)) {
      bad(at, "cần object");
      continue;
    }
    if (typeof lesson.topic !== "string" || !UUID.test(lesson.topic)) bad(`${at}/topic`, "cần topic id (UUID)");
    bilingual(`${at}/objective`, lesson.objective);
    if (!Array.isArray(lesson.vocab)) bad(`${at}/vocab`, "cần mảng { en, vi }");
    else lesson.vocab.forEach((term: unknown, i: number) => bilingual(`${at}/vocab/${i}`, term));
    if (!isObject(lesson.items)) {
      bad(`${at}/items`, "cần object item_id -> câu");
      continue;
    }
    if (Object.keys(lesson.items).length === 0) bad(`${at}/items`, "bài không có câu quiz nào");
    for (const [itemId, item] of Object.entries(lesson.items)) {
      const here = `${at}/items/${itemId}`;
      if (!UUID.test(itemId)) bad(here, "khoá không phải UUID");
      if (!isObject(item)) {
        bad(here, "cần object");
        continue;
      }
      if (![1, 2, 3].includes(item.dok)) bad(`${here}/dok`, "cần 1, 2 hoặc 3");
      bilingual(`${here}/prompt`, item.prompt);
      if (item.misconception === undefined) bad(`${here}/misconception`, "thiếu (null nếu câu không gắn ý nhầm)");
      else if (item.misconception !== null) {
        if (!isObject(item.misconception)) bad(`${here}/misconception`, "cần null hoặc { wrong, right }");
        else {
          bilingual(`${here}/misconception/wrong`, item.misconception.wrong);
          bilingual(`${here}/misconception/right`, item.misconception.right);
        }
      }
    }
  }
  if (expectedLessonIds) {
    const want = new Set(expectedLessonIds);
    for (const id of want) if (!(id in index.lessons)) bad(`/lessons/${id}`, "bài đã soạn mà không có trong chỉ mục");
    for (const id of Object.keys(index.lessons)) if (!want.has(id)) bad(`/lessons/${id}`, "bài không có trong input của build (hoặc đã archived)");
  }
  return issues;
}

export const issueLine = (file: string, issue: ReportIndexIssue): string => `${file} ${issue.pointer || "/"} ${issue.message}`;
