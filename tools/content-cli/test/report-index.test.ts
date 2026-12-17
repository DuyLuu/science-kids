// SK-185 (C1): report-index.json, built from topic + lesson JSON and checked by checkReportIndex.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { buildReportIndex, checkReportIndex, reportIndexText, type ReportIndex } from "../src/build/report-index.ts";
import { LESSON_FILE, readJson, TOPIC_FILE } from "./helpers.ts";

const topic = () => readJson(TOPIC_FILE) as Record<string, any>;
const lesson = () => readJson(LESSON_FILE) as Record<string, any>;
const indexOf = (): ReportIndex => buildReportIndex([topic()], [lesson()]);
const lessonId = () => lesson().id as string;

describe("buildReportIndex", () => {
  test("một bài: topic, objective, vocab theo thứ tự bài, items theo câu quiz kèm dok và prompt", () => {
    const l = lesson();
    const index = indexOf();
    assert.equal(index.schema_version, 1);
    assert.deepEqual(Object.keys(index.lessons), [l.id]);
    const entry = index.lessons[l.id]!;
    assert.equal(entry.topic, l.topic_id);
    assert.deepEqual(entry.objective, { en: l.objective.en, vi: l.objective.vi });
    assert.deepEqual(entry.vocab, l.vocab.map((v: any) => ({ en: v.term.en, vi: v.term.vi })));
    assert.deepEqual(Object.keys(entry.items), l.quiz.map((q: any) => q.id));
    for (const q of l.quiz) {
      assert.equal(entry.items[q.id]!.dok, q.dok);
      if (q.format !== "fill_blank_bank") assert.deepEqual(entry.items[q.id]!.prompt, { en: q.prompt.en, vi: q.prompt.vi });
    }
    // Quiz only: warm-up ids are not in the index (the report reads slot = quiz).
    for (const w of l.warmup) assert.equal(w.id in entry.items, false);
  });

  test("câu điền chỗ trống: prompt là câu có {n} thay bằng …; các dạng khác giữ prompt", () => {
    const l = lesson();
    const blank = l.quiz.find((q: any) => q.format === "fill_blank_bank");
    const other = l.quiz.find((q: any) => q.format !== "fill_blank_bank");
    assert.ok(blank && other, "fixture needs both kinds");
    const items = buildReportIndex([topic()], [l]).lessons[l.id]!.items;
    assert.equal(items[blank.id]!.prompt.en, blank.sentence.en.replace(/\{\d+\}/g, "…"));
    assert.equal(items[blank.id]!.prompt.vi, blank.sentence.vi.replace(/\{\d+\}/g, "…"));
    assert.doesNotMatch(items[blank.id]!.prompt.en, /\{/);
    assert.equal(items[other.id]!.prompt.en, other.prompt.en);
  });

  test("misconception_id của câu -> statement (ý sai) và correction (ý đúng) của chủ đề; câu không gắn thì null", () => {
    const t = topic();
    const l = lesson();
    const m = t.misconceptions[0];
    l.quiz[0].misconception_id = m.id;
    delete l.quiz[1].misconception_id;
    const index = buildReportIndex([t], [l]);
    const items = index.lessons[l.id]!.items;
    assert.deepEqual(items[l.quiz[0].id]!.misconception, { wrong: { en: m.statement.en, vi: m.statement.vi }, right: { en: m.correction.en, vi: m.correction.vi } });
    assert.equal(items[l.quiz[1].id]!.misconception, null);
  });

  test("bài archived không vào chỉ mục; khoá bài xếp theo id nên cùng nội dung thì cùng byte", () => {
    const a = lesson();
    const b = structuredClone(a);
    b.id = "00000000-0000-4000-8000-000000000001";
    b.archived = true;
    const c = structuredClone(a);
    c.id = "ffffffff-0000-4000-8000-000000000001";
    const forward = buildReportIndex([topic()], [a, b, c]);
    assert.deepEqual(Object.keys(forward.lessons), [a.id, c.id].sort());
    assert.equal(reportIndexText(forward), reportIndexText(buildReportIndex([topic()], [c, b, a])));
    assert.ok(reportIndexText(forward).endsWith("}\n"));
  });
});

describe("checkReportIndex", () => {
  test("chỉ mục dựng từ bài hợp lệ: 0 lỗi, kể cả khi đối chiếu tập bài", () => {
    assert.deepEqual(checkReportIndex(indexOf()), []);
    assert.deepEqual(checkReportIndex(indexOf(), [lessonId()]), []);
  });

  test("thiếu bài đã soạn, hoặc thừa bài không có trong input -> lỗi", () => {
    const missing = checkReportIndex(indexOf(), [lessonId(), "11111111-1111-4111-8111-111111111111"]);
    assert.equal(missing.length, 1);
    assert.match(missing[0]!.message, /không có trong chỉ mục/);
    const extra = checkReportIndex(indexOf(), []);
    assert.equal(extra.length, 1);
    assert.match(extra[0]!.message, /không có trong input/);
  });

  const broken = (edit: (entry: any, itemId: string) => void) => {
    const index = indexOf();
    const entry = index.lessons[lessonId()] as any;
    edit(entry, Object.keys(entry.items)[0]!);
    return checkReportIndex(index);
  };

  test("sai cấu trúc: objective thiếu vi, vocab sai, bài không có câu, dok ngoài 1-3, prompt rỗng, misconception thiếu hoặc thiếu nửa", () => {
    assert.match(broken((e) => (e.objective.vi = ""))[0]!.pointer, /objective\/vi$/);
    assert.match(broken((e) => delete e.objective)[0]!.message, /en, vi/);
    assert.match(broken((e) => (e.vocab = [{ en: "a", vi: "" }]))[0]!.pointer, /vocab\/0\/vi$/);
    assert.match(broken((e) => (e.vocab = "x"))[0]!.message, /mảng/);
    assert.match(broken((e) => (e.items = {}))[0]!.message, /không có câu quiz/);
    assert.match(broken((e, id) => (e.items[id].dok = 4))[0]!.pointer, /dok$/);
    assert.match(broken((e, id) => (e.items[id].prompt.en = " "))[0]!.pointer, /prompt\/en$/);
    assert.match(broken((e, id) => delete e.items[id].misconception)[0]!.message, /thiếu/);
    assert.match(broken((e, id) => (e.items[id].misconception = { wrong: { en: "a", vi: "b" } }))[0]!.pointer, /misconception\/right$/);
    assert.match(broken((e) => (e.topic = "not-a-uuid"))[0]!.pointer, /topic$/);
  });

  test("không phải object, sai schema_version, lessons không phải object", () => {
    assert.equal(checkReportIndex(null).length, 1);
    assert.equal(checkReportIndex([]).length, 1);
    assert.equal(checkReportIndex({ schema_version: 2, lessons: {} }).length, 1);
    assert.equal(checkReportIndex({ schema_version: 1, lessons: [] }).length, 1);
  });
});
