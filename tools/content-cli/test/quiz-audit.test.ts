// SK-082: `quiz audit` on a 3-lesson fixture (test/fixtures/quiz-audit/explorer/audit-mau) that has
// exactly six findings on purpose, the `[?]` rule, the no-overwrite rule and the CLI.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, describe, test } from "node:test";
import { auditTopic, cellWords, matchCell, readRouteTiers, termIn, type AuditCell, type AuditLesson, type KeyPointRef } from "../src/quiz/audit.ts";
import { auditTopicDir, runQuizAudit } from "../src/quiz/command.ts";
import { CONCLUSION_HEADING, ORDER_HEADING, sectionHasText } from "../src/quiz/render.ts";
import { CLI_ROOT } from "./helpers.ts";

const ROOT = path.join(CLI_ROOT, "test", "fixtures", "quiz-audit");
const TOPIC = path.join(ROOT, "explorer", "audit-mau");
const RULES = path.join(ROOT, "rules.json");
const LESSONS = ["01-cu-va-ong.md", "02-cao-va-soc.md", "03-nhen-va-oc.md"].map((name) => path.join(TOPIC, name));
const quizFormats = () => ["single_choice", "true_false", "order_sequence"];
const shown = (file: string) => path.relative(CLI_ROOT, file);

const temps: string[] = [];
const tempDir = () => {
  const dir = mkdtempSync(path.join(tmpdir(), "quiz-audit-"));
  temps.push(dir);
  return dir;
};
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

/** Runs the command with console.log silenced; returns the exit code. */
function quietRun(options: Parameters<typeof runQuizAudit>[0]): number {
  const log = console.log;
  console.log = () => {};
  try {
    return runQuizAudit(options);
  } finally {
    console.log = log;
  }
}

describe("quiz audit · fixture 3 bài (sáu điều cố ý)", () => {
  const result = auditTopicDir(TOPIC, path.join(TOPIC, "_topic.md"), LESSONS, quizFormats, shown);

  test("đúng sáu cảnh báo, không báo thừa", () => {
    assert.deepEqual(
      result.warnings.map((warning) => [warning.code, warning.key_point ?? warning.word ?? warning.lesson ?? null]),
      [
        ["lp_unasked", "1.3"],
        ["lp_dok1_only", "2.3"],
        ["word_untested", "honey"],
        ["word_not_reviewed", "nut"],
        ["topic_quiz_same_sequence", 2],
        ["topic_play_repeat", 3],
      ],
    );
  });

  test("số đếm", () => {
    const c = result.counts;
    assert.equal(c.lessons, 3);
    assert.equal(c.key_points, 9);
    assert.equal(c.key_points_unasked, 1);
    assert.equal(c.key_points_dok1_only, 1);
    assert.equal(c.key_points_over_asked, 0);
    assert.equal(c.core_words, 6);
    assert.equal(c.core_untested, 1);
    assert.equal(c.core_untested_in_question, 1);
    assert.equal(c.core_not_reviewed, 1);
    assert.equal(c.same_sequence_pairs, 1);
    assert.equal(c.same_play_pairs, 1);
    assert.equal(c.play_types, 1);
    assert.equal(c.warmup_single_format_lessons, 0);
    assert.equal(c.unsure_cells, 0);
    assert.equal(c.tier_trend, "tăng");
    assert.deepEqual(result.template.same_sequence_pairs, [[1, 2]]);
    assert.deepEqual(result.template.same_play_pairs, [[2, 3]]);
    assert.deepEqual(result.template.unused_formats, []);
  });

  test("ghép ô: Khởi động kiến thức nền ngoài chủ đề, recall_from ghi đúng bài, Chơi không đếm", () => {
    const cell = (id: string) => result.cells.find((entry) => entry.cell_id === id)!;
    assert.equal(cell("1·w1").match.status, "outside");
    assert.equal(cell("2·w1").recall_from?.lesson_n, 1);
    assert.equal(cell("2·w1").match.key_point, "1.1");
    assert.equal(cell("3·w1").match.key_point, "2.1");
    assert.equal(cell("2·play").match.key_point, "2.1");
    assert.equal(cell("2·q6").misconception, "foxes_live_in_trees");
    const kp = (id: string) => result.key_points.find((entry) => entry.id === id)!;
    assert.deepEqual(kp("2.1").asked, ["2·q1", "2·q2", "2·q6", "3·w1"]);
    assert.deepEqual(kp("2.1").play, ["2·play"]);
    assert.equal(kp("1.1").max_dok, 2);
  });

  test("từ core: kiểm ở đâu, ôn ở bài nào", () => {
    const word = (term: string) => result.core_words.find((entry) => entry.term === term)!;
    assert.deepEqual(word("owl").tested_in, ["q1", "q2 (câu hỏi)", "q4"]);
    assert.deepEqual(word("honey").tested_in, []);
    assert.deepEqual(word("honey").in_question, ["q3", "q5", "q6"]);
    assert.deepEqual(word("honey").reviewed_in, [{ lesson: 2, cell: "w2" }]);
    assert.deepEqual(word("nut").reviewed_in, []);
    assert.equal(word("spider").last_lesson, true);
    assert.deepEqual(result.extra_words, [{ lesson: 1, key: "hive", term: "hive" }]);
  });
});

describe("quiz audit · [?]", () => {
  const keyPoints: KeyPointRef[] = [
    { id: "1.1", lesson: 1, index: 1, en: "Owls hunt mice at night." },
    { id: "1.2", lesson: 1, index: 2, en: "Bees make honey in hives." },
    { id: "2.1", lesson: 2, index: 1, en: "Owls hunt at night in forests." },
  ];
  const cell = (question: string, answer: string[], lesson = 1, extra: Partial<AuditCell> = {}): AuditCell => ({
    lesson, cell: "q1", kind: "quiz", format: "single_choice", dok: 1, recall_from: null, misconception: null,
    question_en: question, answer_en: answer, labels_en: answer, explanation_en: "", choice_count: 2, group_count: null, ...extra,
  });

  test("câu không chung đủ 2 từ với ý nào → [?] kèm lý do", () => {
    const match = matchCell(cell("Which one is red?", ["apple"]), keyPoints);
    assert.equal(match.status, "unsure");
    assert.equal(match.key_point, null);
    const one = matchCell(cell("Which one hunts?", ["cat"]), keyPoints);
    assert.equal(one.status, "unsure");
    assert.equal(one.score, 2); // 1 shared word + 1 for the cell's own lesson
    assert.deepEqual(one.shared, ["hunt"]);
    assert.match(one.reason ?? "", /dưới 2 từ chung/);
  });

  test("hoà điểm hoặc dẫn dưới 2 điểm → [?]; ý của bài hiện tại được cộng 1", () => {
    const keyPointsTie: KeyPointRef[] = [...keyPoints, { id: "1.3", lesson: 1, index: 3, en: "Owls hunt quietly." }];
    const tie = matchCell(cell("Owls hunt.", []), keyPointsTie);
    assert.equal(tie.status, "unsure");
    assert.match(tie.reason ?? "", /hoà điểm: 1\.1, 1\.3/);
    // 1.1 shares owl, hunt, night (3 words); 2.1 shares the same 3 + bonus = 4: leads by 1 only.
    const close = matchCell(cell("Owls hunt at night.", [], 2), keyPoints);
    assert.equal(close.status, "unsure");
    assert.equal(close.key_point, "2.1");
    assert.deepEqual(close.candidates, [{ key_point: "2.1", score: 4 }, { key_point: "1.1", score: 3 }]);
    assert.match(close.reason ?? "", /cách ý kế dưới 2 điểm: 2\.1, 1\.1/);
    const priority = matchCell(cell("Owls hunt in forests.", [], 2), keyPoints);
    assert.equal(priority.status, "ok");
    assert.equal(priority.key_point, "2.1");
  });

  test("lượt 2 · lỗi 1: câu bài sau chung 2 từ với ý bài trước và 1 từ với ý bài mình → [?], không ghép chắc vào bài trước", () => {
    const points: KeyPointRef[] = [
      { id: "1.1", lesson: 1, index: 1, en: "Rivers flow into lakes and the sea." },
      { id: "4.1", lesson: 4, index: 1, en: "Glaciers and volcanoes made most lakes." },
      { id: "4.2", lesson: 4, index: 2, en: "Wetlands soak up rain." },
    ];
    // Like D 4·q6 "people dug every lake": before lượt 2 it was matched for sure to 1.1 (river, lake = 2 words)
    // over 4.1 (lake = 1 word). Now 4.1 gets the bonus (1 + 1): a tie, so `[?]` with both candidates.
    const later = matchCell(cell("Did a river fill this lake? No, people dug it.", [], 4), points);
    assert.equal(later.status, "unsure");
    assert.equal(later.key_point, "4.1"); // best guess on a tie: the cell's own lesson
    assert.deepEqual(later.candidates.map((entry) => entry.key_point), ["4.1", "1.1"]);
    // Own key point wins for sure when it really leads.
    const own = matchCell(cell("Did a glacier or a volcano make this lake?", [], 4), points);
    assert.equal(own.status, "ok");
    assert.equal(own.key_point, "4.1");
    // Khởi động: recall_from lesson gets the bonus too (E 7·w3), and its own lesson is not a candidate (before Học).
    const recall = { kind: "lesson", lesson: "t/b4", same_topic: true, lesson_n: 4 };
    const warm = matchCell(cell("River water fills a lake.", [], 5, { kind: "warmup", cell: "w1", recall_from: recall }), points);
    assert.equal(warm.status, "unsure");
    const own5: KeyPointRef[] = [...points, { id: "5.1", lesson: 5, index: 1, en: "Rivers flow into lakes and the sea." }];
    const warmOwn = matchCell(cell("Rivers flow into the sea.", [], 5, { kind: "warmup", cell: "w2" }), own5);
    assert.equal(warmOwn.key_point, "1.1");
  });

  test("câu có statement/sentence: bỏ prompt khuôn mẫu khỏi phép so", () => {
    const fb = cell("Pick the missing word The place where a river begins is its ___.", ["source"], 1, { question_match_en: "The place where a river begins is its ___." });
    const words = cellWords(fb);
    assert.ok(words.has("river"));
    assert.ok(!words.has("pick") && !words.has("missing"));
  });

  test("ý của bài sau không được ghép; lời giải chỉ là gợi ý cho ô [?]", () => {
    const early = matchCell(cell("Owls hunt in forests.", [], 1, { explanation_en: "Owls hunt mice at night." }), keyPoints);
    assert.equal(early.key_point, "1.1");
    const unsure = matchCell(cell("Which one hunts?", ["owl"], 1, { explanation_en: "Owls hunt mice at night." }), keyPoints);
    assert.equal(unsure.status, "ok");
    const hinted = matchCell(cell("Which one is quiet?", ["owl"], 1, { explanation_en: "Owls hunt mice at night." }), keyPoints);
    assert.equal(hinted.status, "unsure");
    assert.deepEqual(hinted.hint, { key_point: "1.1", score: 5, sure: true });
  });

  test("lượt 2 · lỗi 2: ý chỉ là ứng viên thứ hai của ô [?] vẫn có trong cột \"[?] có thể\" và cảnh báo lp_unasked", () => {
    const quiz = (lesson: number, key: string, question: string, answer: string[]): AuditCell => ({ ...cell(question, answer, lesson), cell: key });
    const lesson = (n: number, points: string[], cells: AuditCell[]): AuditLesson => ({ n, file: `0${n}-b.md`, slug: `b${n}`, title_en: "", key_points: points, warmup: [], play: null, quiz: cells, vocab: [] });
    const result = auditTopic(
      {
        slug: "t", dir: "t", file: "t/_topic.md", title_en: "", age_group: "explorer", archived: false, skipped: [], route_tiers: null,
        lessons: [
          lesson(1, ["Mammals have hair or fur.", "Mammal babies drink milk.", "People are mammals, too."], [
            // 1.1: hair, mammal (2+1); 1.3: mammal (1+1): lead 1 → [?], best guess 1.1, second candidate 1.3 (like E 2·q6).
            quiz(1, "q6", "You have hair, so you are a mammal.", []),
            quiz(1, "q1", "Which baby drinks milk from its mum?", ["kitten"]),
          ]),
        ],
      },
      { quizFormats: [] },
    );
    const q6 = result.cells.find((entry) => entry.cell_id === "1·q6")!;
    assert.equal(q6.match.status, "unsure");
    assert.equal(q6.match.key_point, "1.1");
    const row = result.key_points.find((entry) => entry.id === "1.3")!;
    assert.equal(row.asked_count, 0);
    assert.deepEqual(row.maybe, ["1·q6"]);
    const warning = result.warnings.find((entry) => entry.code === "lp_unasked" && entry.key_point === "1.3")!;
    assert.match(warning.message, /có thể: 1·q6 \[\?\]/);
    // lp_dok1_only also names the [?] cells that may ask the key point (D 5.2 before lượt 2):
    // 1·q1 (DOK 1) asks 1.2 for sure; 1·q6 has 1.2 as a candidate.
    const dok1 = result.warnings.find((entry) => entry.code === "lp_dok1_only" && entry.key_point === "1.2")!;
    assert.match(dok1.message, /\(1·q1\) \(có thể thêm: 1·q6 \[\?\]\)/);

  });

  test("termIn: cắt đuôi, từ ghép viết rời", () => {
    assert.ok(termIn("feathers", "Which one has feather?"));
    assert.ok(termIn("freshwater", "Which places have fresh water?"));
    assert.ok(termIn("wear away", "Water wears away rock."));
    assert.ok(!termIn("nut", "A peanut."));
  });

  test("bảng lộ trình ở _topic.md (SK-081)", () => {
    const tiers = readRouteTiers("## Ghi chú\n\n| Bài | Chơi | Câu 5 | Bậc |\n| --- | --- | --- | --- |\n| 1 Những con vật | giỏ | SC | 1 |\n| 2 Thú | axis | TF | 2 |\n");
    assert.deepEqual([...tiers!.entries()], [[1, 1], [2, 2]]);
    assert.equal(readRouteTiers("| Bài | Tên |\n| --- | --- |\n| 1 | x |\n"), null);
  });
});

describe("quiz audit · ghi file", () => {
  test("--all: 1 cặp file + quiz-summary.md; chạy lại không ghi đè .md đã có kết luận, .json ghi lại; --force ghi đè", () => {
    const out = tempDir();
    const options = { inputs: [], all: true, contentRoot: ROOT, rulesFile: RULES, out, force: false, display: shown, command: "quiz audit --all", now: () => "2026-11-29 01:00" };
    assert.equal(quietRun(options), 0);
    const md = path.join(out, "quiz-audit-mau.md");
    const json = path.join(out, "quiz-audit-mau.json");
    const summary = path.join(out, "quiz-summary.md");
    for (const file of [md, json, summary]) assert.ok(existsSync(file), file);
    const text = readFileSync(md, "utf8");
    for (const heading of ["## (a)", "## (b)", "## (c)", "## (d)", "## (e)", CONCLUSION_HEADING]) assert.ok(text.includes(heading), heading);
    assert.equal(sectionHasText(text, CONCLUSION_HEADING), false);
    const data = JSON.parse(readFileSync(json, "utf8"));
    assert.equal(data.format, "quiz-audit/1");
    assert.equal(data.topic.slug, "audit-mau");
    assert.ok(readFileSync(summary, "utf8").includes("[audit-mau](quiz-audit-mau.md)"));

    // content-editor writes a conclusion; PM writes the order.
    const concluded = text.replace(/<!-- content-editor:[^]*?-->/, "Thiếu ý 1.3; sửa bài 1 q3.");
    writeFileSync(md, concluded);
    writeFileSync(summary, readFileSync(summary, "utf8").replace(/<!-- PM:[^]*?-->/, "audit-mau: SK-071 bước 2."));
    assert.ok(sectionHasText(readFileSync(summary, "utf8"), ORDER_HEADING));
    writeFileSync(json, "{}");
    assert.equal(quietRun({ ...options, now: () => "2026-11-29 02:00" }), 0);
    assert.equal(readFileSync(md, "utf8"), concluded);
    assert.ok(readFileSync(summary, "utf8").includes("audit-mau: SK-071 bước 2."));
    assert.equal(JSON.parse(readFileSync(json, "utf8")).generated_at, "2026-11-29 02:00");

    assert.equal(quietRun({ ...options, force: true }), 0);
    assert.equal(sectionHasText(readFileSync(md, "utf8"), CONCLUSION_HEADING), false);
  });

  test("CLI: exit 0 trên fixture, exit 2 khi thiếu thư mục hoặc trộn --all với thư mục", () => {
    const out = tempDir();
    const cli = path.join(CLI_ROOT, "src", "cli.ts");
    const ok = spawnSync(process.execPath, [cli, "quiz", "audit", TOPIC, "--rules", RULES, "--out", out], { encoding: "utf8" });
    assert.equal(ok.status, 0, ok.stderr + ok.stdout);
    assert.match(ok.stdout, /audit-mau: 3 bài/);
    assert.ok(existsSync(path.join(out, "quiz-audit-mau.md")));
    assert.ok(!existsSync(path.join(out, "quiz-summary.md")));
    assert.equal(spawnSync(process.execPath, [cli, "quiz", "audit"], { encoding: "utf8" }).status, 2);
    assert.equal(spawnSync(process.execPath, [cli, "quiz", "audit", "--all", TOPIC], { encoding: "utf8" }).status, 2);
    assert.equal(spawnSync(process.execPath, [cli, "quiz", "plan"], { encoding: "utf8" }).status, 2);
  });
});
