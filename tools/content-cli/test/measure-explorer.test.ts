// SK-161 (D0.5): scripts/measure-explorer.ts: words per Học screen, words per question screen, page voice seconds, longest field.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, test } from "node:test";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { measureLesson } from "../scripts/measure-explorer.ts";
import { CLI_ROOT } from "./helpers.ts";

function lesson(opts: { sentence: string; fact?: string; examples?: string[]; sentenceVi?: string; prompt?: string; statement?: string; instruction?: string }): string {
  const lines = ["---", "id: x", "---", "", "## Tiêu đề", "en: A", "vi: B", "", "## Quiz", "", "### q1", "type: true_false", `prompt.en: ${opts.prompt ?? "Is it true?"}`, "prompt.vi: Đúng không?"];
  if (opts.statement) lines.push(`statement.en: ${opts.statement}`, "statement.vi: Câu");
  if (opts.instruction) lines.push(`instruction.en: ${opts.instruction}`, "instruction.vi: Chỉ");
  lines.push("", "## Học", "> Câu hỏi trục: What? · Gì?", "", "### explore", "type: explore_groups", "", "#### group g1", "label.en: Feathers", "label.vi: Lông vũ", `sentence.en: ${opts.sentence}`, `sentence.vi: ${opts.sentenceVi ?? "Câu"}`);
  if (opts.fact) lines.push(`fact.en: ${opts.fact}`, "fact.vi: Chuyện");
  (opts.examples ?? []).forEach((example, i) => lines.push(`examples.${i + 1}.en: ${example}`, `examples.${i + 1}.vi: ví dụ`));
  return `${lines.join("\n")}\n`;
}
const measure = (text: string, all = false) => measureLesson(parseMarkdown("lesson", "/x/01-a.md", "content/explorer/t/01-a.md", text), "content/explorer/t/01-a.md", all);

describe("measure-explorer", () => {
  test("ô Học: câu chính + fact không tính tên ô; đủ 14 từ đạt, 18 từ báo kèm file:dòng", () => {
    const ok = measure(lesson({ sentence: "A hen has soft brown feathers on her back.", fact: "Her chicks hide under her wings." }));
    assert.equal(ok.findings.filter((f) => f.code === "học_quá_15").length, 0, "9 + 6 từ");
    const long = measure(lesson({ sentence: "A hen has soft brown feathers on her back.", fact: "Her chicks hide under her wings at night, safe." }));
    const [finding] = long.findings.filter((f) => f.code === "học_quá_15");
    assert.ok(finding);
    assert.equal(finding.file, "content/explorer/t/01-a.md");
    assert.equal(finding.line, 22, "dòng `#### group`");
    assert.match(finding.detail, /18 từ/);
  });
  test("ô không có fact: ví dụ tính vì app đọc; có fact thì ví dụ không tính", () => {
    const noFact = measure(lesson({ sentence: "A hen has soft brown feathers.", examples: ["a hen with chicks in the yard", "a hen on a nest"] }));
    assert.equal(noFact.findings.filter((f) => f.code === "học_quá_15").length, 1);
    const withFact = measure(lesson({ sentence: "A hen has soft brown feathers.", fact: "Chicks hide under wings.", examples: ["a hen with chicks in the yard", "a hen on a nest"] }));
    assert.equal(withFact.findings.filter((f) => f.code === "học_quá_15").length, 0);
  });
  test("màn Quiz: prompt + instruction + statement; 16 từ báo", () => {
    const ok = measure(lesson({ sentence: "Hens peck.", prompt: "Is it true?", statement: "Every bird can fly." }));
    assert.equal(ok.findings.filter((f) => f.code === "màn_quá_15").length, 0);
    const long = measure(lesson({ sentence: "Hens peck.", prompt: "Look at the big picture. Is it true?", instruction: "Tap the picture of the hen that is sitting.", statement: "Every bird can fly very high." }));
    assert.equal(long.findings.filter((f) => f.code === "màn_quá_15").length, 1);
  });
  test("giọng đầu trang: EN 0,4 s mỗi từ, VI 0,27 s mỗi âm tiết (gạch nối tách), cộng 0,4 s mỗi đoạn; trên 12 s báo", () => {
    const vi = Array.from({ length: 40 }, () => "gà").join(" ");
    const result = measure(lesson({ sentence: "Hens peck.", sentenceVi: vi, fact: "Hens peck." }));
    const voice = result.findings.find((f) => f.code === "giọng_quá_12s");
    assert.ok(voice, "VI: nhãn 2 + câu 40 + fact 1 âm tiết = 43 × 0,27 + 3 × 0,4 = 12,8 s");
    assert.match(voice.detail, /VI 12\.8 s/);
    const short = measure(lesson({ sentence: "Hens peck.", fact: "Hens peck." }));
    assert.equal(short.findings.filter((f) => f.code === "giọng_quá_12s").length, 0);
    assert.equal(short.stats.voiceEn.seconds.toFixed(1), (5 * 0.4 + 3 * 0.4).toFixed(1), "nhãn 1 + câu 2 + fact 2 = 5 từ, 3 đoạn");
  });
  test("ký tự dài nhất EN và VI của ô Học", () => {
    const result = measure(lesson({ sentence: "Hens peck seeds.", sentenceVi: "Gà mổ hạt rất nhanh." }));
    assert.equal(result.stats.longest.en.chars, "Hens peck seeds.".length);
    assert.equal(result.stats.longest.vi.chars, "Gà mổ hạt rất nhanh.".length);
  });
  test("CLI: in file:dòng và tổng kết, exit 0; --fail exit 1 khi có vượt; thiếu đối số exit 2", () => {
    const root = mkdtempSync(path.join(tmpdir(), "measure-"));
    try {
      const dir = path.join(root, "explorer", "t");
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, "_topic.md"), "---\nslug: t\nage_group: explorer\norder: 1\narchived: false\n---\n");
      writeFileSync(path.join(dir, "01-a.md"), lesson({ sentence: "A hen has soft brown feathers on her back.", fact: "Her chicks hide under her wings at night, safe." }));
      const run = (...args: string[]) => spawnSync("node", ["scripts/measure-explorer.ts", ...args], { cwd: CLI_ROOT, encoding: "utf8" });
      const done = run(dir);
      assert.equal(done.status, 0, done.stderr);
      assert.match(done.stdout, /01-a\.md:\d+ học_quá_15/);
      assert.match(done.stdout, /measure-explorer: 1 bài · 1 ô Học · 1 màn Khởi động\/Quiz · 1 vượt/);
      assert.equal(run(dir, "--fail").status, 1);
      assert.equal(run().status, 2);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
