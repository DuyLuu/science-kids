// SK-128: the rubric warnings of `validate` (K1, K5, K6, K14, K16): one failing and one passing case each.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { analyzeLesson, SeenText } from "../src/terms/analyze.ts";
import { loadWordLists } from "../src/terms/words.ts";
import { checkRubric, countedNumbers, definitionShape, givesLengthReason, RUBRIC_CODES } from "../src/validate/rubric.ts";
import { CLI_ROOT } from "./helpers.ts";

const lists = loadWordLists();
const base = ["---", "id: x", "---", "", "## Tiêu đề", "en: A", "vi: B", ""];

type Para = { en: string; vi?: string; note?: string };
function scientist(paras: Para[], opts: { axis?: boolean; vocab?: string[] } = {}): string {
  const lines = [...base, "## Đọc", ...(opts.axis === false ? [] : ["> Câu hỏi trục: Why do stars shine? · Vì sao sao sáng?"]), "", "### read", "type: read_passage"];
  paras.forEach((p, i) => {
    lines.push("", `#### paragraph p${i + 1}`, `text.en: ${p.en}`, `text.vi: ${p.vi ?? "Chữ"}`);
    if (p.note) lines.push(`> ${p.note}`);
  });
  lines.push("", "## Từ vựng");
  for (const term of opts.vocab ?? []) lines.push("", `### ${term.replace(/\s+/g, "_")}`, "tier: core", `term.en: ${term}`, "term.vi: từ");
  return `${lines.join("\n")}\n`;
}
function discoverer(first: string, opts: { axis?: boolean; second?: string; vocab?: string[] } = {}): string {
  const lines = [...base, "## Học", ...(opts.axis === false ? [] : ["> Câu hỏi trục: What is inside? · Bên trong có gì?"]), "", "### explore", "type: explore_groups", "", "#### group g1", "label.en: Crust", "label.vi: Vỏ", `sentence.en: ${first}`, "sentence.vi: Câu", "examples.1.en: rock", "examples.1.vi: đá"];
  if (opts.second) lines.push("", "#### group g2", "label.en: Core", "label.vi: Nhân", `sentence.en: ${opts.second}`, "sentence.vi: Câu");
  lines.push("", "## Từ vựng");
  for (const term of opts.vocab ?? []) lines.push("", `### ${term}`, "tier: core", `term.en: ${term}`, "term.vi: từ");
  return `${lines.join("\n")}\n`;
}
function run(text: string, group: "scientist" | "discoverer" | "explorer", seen = new SeenText()) {
  const doc = parseMarkdown("lesson", "/x/01-a.md", "content/x/01-a.md", text);
  return checkRubric({ doc, group, terms: analyzeLesson(doc, seen, lists) });
}
const codes = (issues: { code: string }[]) => issues.map((issue) => issue.code);

describe("mã rubric: mọi mã là warning", () => {
  test("RUBRIC_CODES chỉ có warning", () => {
    assert.ok(Object.values(RUBRIC_CODES).every((level) => level === "warning"));
    assert.deepEqual(Object.keys(RUBRIC_CODES).sort(), ["rubric_axis_question", "rubric_lead_sentence", "rubric_number_density", "rubric_sentence_length", "rubric_term_ceiling"]);
  });
});

describe("rubric_sentence_length (K6, Scientist)", () => {
  const long = "The Sun has shone this way for a very long time now.";
  const fifteen = "Stars form inside a big cloud of gas and dust that we see at night.";
  test("câu 13–15 từ, không có dòng > dưới đoạn: cảnh báo, kèm số từ và câu", () => {
    const issues = run(scientist([{ en: `Stars shine. ${fifteen}` }]), "scientist").filter((i) => i.code === "rubric_sentence_length");
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /15 từ/);
    assert.ok(issues[0]!.message.includes(fifteen));
    assert.equal(issues[0]!.severity, "warning");
    assert.equal(issues[0]!.line, 16, "dòng text.en của đoạn");
  });
  test("câu ≤ 12 từ: không cảnh báo", () => {
    assert.deepEqual(codes(run(scientist([{ en: `Stars shine. ${long}` }]), "scientist")).filter((c) => c === "rubric_sentence_length"), []);
  });
  test("dòng > dưới đoạn trích câu (3 từ liền) hoặc ghi 14 từ thì đạt", () => {
    const quoted = run(scientist([{ en: fifteen, note: "Giữ câu 'inside a big cloud' vì so sánh." }]), "scientist");
    const counted = run(scientist([{ en: fifteen, note: "Câu 15 từ, giữ vì một ý." }]), "scientist");
    assert.ok(!codes(quoted).includes("rubric_sentence_length"));
    assert.ok(!codes(counted).includes("rubric_sentence_length"));
    assert.equal(givesLengthReason(["Hình: ảnh thật"], fifteen), false);
    // Tester 07/12: a 13/14/15 elsewhere in the note (a size, a year) is not a reason.
    assert.equal(givesLengthReason(["Hình 14 trang 15, năm 2013"], fifteen), false);
    assert.equal(givesLengthReason(["Câu dài 14 từ, giữ vì một ý"], fifteen), true);
    assert.equal(givesLengthReason(["15 words, one idea"], fifteen), true);
    assert.equal(givesLengthReason(["Câu mười lăm từ, một ý"], fifteen), true);
  });
  test("không áp cho Discoverer", () => {
    assert.ok(!codes(run(discoverer("A star is far away and very very hot and very very bright now."), "discoverer")).includes("rubric_sentence_length"));
  });
});

describe("rubric_term_ceiling (K14)", () => {
  const five = scientist([{ en: "A **nebula** is a cloud. A **comet** has a tail." }, { en: "A **quasar** is far. A **pulsar** spins. A **magnetar** is rare." }], { vocab: ["nebula", "comet", "quasar", "pulsar", "magnetar"] });
  test("5 thuật ngữ mới ở nhóm Scientist (trần 4): một cảnh báo liệt kê từ, đặt ở từ thứ 5", () => {
    const issues = run(five, "scientist").filter((i) => i.code === "rubric_term_ceiling");
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /5 thuật ngữ mới.*tối đa 4/);
    for (const word of ["nebula", "comet", "quasar", "pulsar", "magnetar"]) assert.ok(issues[0]!.message.includes(word), word);
  });
  test("đủ 4: không cảnh báo; từ đã học ở bài trước không tính nên 5 từ mà 1 từ đã học cũng đạt", () => {
    const seen = new SeenText();
    seen.add(analyzeLesson(parseMarkdown("lesson", "/x/00.md", "00.md", scientist([{ en: "A nebula is a cloud." }])), new SeenText(), lists).items);
    assert.ok(!codes(run(five, "scientist", seen)).includes("rubric_term_ceiling"));
  });
  test("trần theo nhóm: Discoverer 3, Explorer 2", () => {
    const four = discoverer("A cell is small.", { vocab: ["crust", "nucleus", "membrane", "cytoplasm"] });
    assert.ok(codes(run(four, "discoverer")).includes("rubric_term_ceiling"));
    const three = discoverer("A cell is small.", { vocab: ["crust", "nucleus", "membrane"] });
    assert.ok(!codes(run(three, "discoverer")).includes("rubric_term_ceiling"));
    assert.ok(codes(run(three, "explorer")).includes("rubric_term_ceiling"));
  });
});

describe("rubric_lead_sentence (K1, K3)", () => {
  test("Scientist: câu đầu đoạn có từ in đậm, hoặc thuật ngữ mới, hoặc dạng định nghĩa: cảnh báo", () => {
    const bold = run(scientist([{ en: "A star shines by **fusion**. It is hot." }], { vocab: ["fusion"] }), "scientist").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(bold.length, 1);
    assert.match(bold[0]!.message, /từ in đậm \(fusion\)/);
    assert.match(bold[0]!.message, /thuật ngữ mới của bài \(fusion\)/);
    const def = run(scientist([{ en: "A comet is a ball of ice. It has a tail." }]), "scientist").filter((i) => i.code === "rubric_lead_sentence");
    assert.match(def[0]!.message, /dạng định nghĩa/);
    const called = run(scientist([{ en: "Space has clouds. Each one is called a nebula.", vi: "Vũ trụ có các đám mây. Mỗi đám gọi là tinh vân." }]), "scientist").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(called.length, 0, "câu đặt tên ở câu sau thì đạt");
    const viDef = run(scientist([{ en: "Space has big clouds.", vi: "Đám mây lớn gọi là tinh vân." }]), "scientist").filter((i) => i.code === "rubric_lead_sentence");
    assert.match(viDef[0]!.message, /gọi là/);
  });
  test("Scientist: câu đầu là điều bé biết: không cảnh báo; từ mới ở câu sau cũng không", () => {
    const ok = run(scientist([{ en: "Lava glows because it is very hot. Stars glow too, like a **nebula**'s clump.", vi: "Dung nham sáng vì nóng." }], { vocab: ["nebula"] }), "scientist");
    assert.ok(!codes(ok).includes("rubric_lead_sentence"));
  });
  test("Discoverer: chỉ câu chính của ô đầu; câu chứa thuật ngữ mới của bài là cảnh báo", () => {
    const bad = run(discoverer("We live on the crust, Earth's outside layer.", { vocab: ["crust"], second: "Under it is the mantle, very hot rock." }), "discoverer").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(bad.length, 1);
    assert.match(bad[0]!.message, /ô đầu \(g1\).*crust/);
    const ok = run(discoverer("We walk on the ground every day.", { vocab: ["crust"], second: "The crust is a layer." }), "discoverer");
    assert.ok(!codes(ok).includes("rubric_lead_sentence"));
  });
  test("definitionShape", () => {
    assert.ok(definitionShape("A volcano is a mountain that erupts."));
    assert.ok(definitionShape("This is called lava."));
    assert.equal(definitionShape("We walk on the ground."), undefined);
  });
});

describe("rubric_axis_question (K5)", () => {
  test("bài Discoverer, Scientist thiếu dòng '> Câu hỏi trục:' dưới ## Học / ## Đọc: cảnh báo ở dòng tiêu đề mục", () => {
    const sci = run(scientist([{ en: "Stars shine." }], { axis: false }), "scientist").filter((i) => i.code === "rubric_axis_question");
    assert.equal(sci.length, 1);
    assert.equal(sci[0]!.line, 9);
    assert.match(sci[0]!.message, /## Đọc/);
    assert.equal(run(discoverer("We walk.", { axis: false }), "discoverer").filter((i) => i.code === "rubric_axis_question").length, 1);
  });
  test("có dòng (không phân biệt hoa thường, dấu): đạt; Explorer không áp", () => {
    assert.ok(!codes(run(scientist([{ en: "Stars shine." }]), "scientist")).includes("rubric_axis_question"));
    assert.ok(!codes(run(discoverer("We walk."), "discoverer")).includes("rubric_axis_question"));
    assert.ok(!codes(run(discoverer("We walk.", { axis: false }), "explorer")).includes("rubric_axis_question"));
  });
});

describe("rubric_number_density (K16)", () => {
  test("hơn một con số trong đoạn: cảnh báo; một số: đạt; số nhỏ đếm thường (two, three) không tính; số lặp là một", () => {
    const two = run(scientist([{ en: "Stars live for about 10 billion years. Some live only 3 million years." }]), "scientist").filter((i) => i.code === "rubric_number_density");
    assert.equal(two.length, 1);
    assert.match(two[0]!.message, /2 con số/);
    assert.ok(!codes(run(scientist([{ en: "Stars live for about 10 billion years." }]), "scientist")).includes("rubric_number_density"));
    assert.deepEqual(countedNumbers("There are two ways and three kinds.").length, 0);
    assert.equal(countedNumbers("It took sixty six million years. Sixty six million years is long.").length, 1);
  });
  test("Discoverer: câu chính cộng ví dụ của một ô", () => {
    const issues = run(discoverer("A year has 365 days.", { second: "A week has 7 days, a decade 10 years and a century 100 years." }), "discoverer").filter((i) => i.code === "rubric_number_density");
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /g2/);
  });
});

describe("validate trên markdown: rubric ở mức cảnh báo, exit 0", () => {
  test("bản chép chủ đề Discoverer bỏ mọi dòng 'Câu hỏi trục': mỗi bài một cảnh báo rubric_axis_question, 0 lỗi mới, exit 0", () => {
    const root = mkdtempSync(path.join(tmpdir(), "rubric-validate-"));
    try {
      // The topic points at others (prerequisites, recall_from): copy every markdown file of content/, no pictures.
      const content = path.resolve(CLI_ROOT, "../../content");
      cpSync(content, root, { recursive: true, filter: (from) => !/\.(?!md$)[a-z0-9]+$/i.test(path.basename(from)) && !["images", ".build", ".audio", "tts-vi", "ui-voice"].includes(path.basename(from)) });
      const source = path.join(content, "discoverer", "dai-duong");
      const target = path.join(root, "discoverer", "dai-duong");
      for (const name of readdirSync(target).filter((file) => file.endsWith(".md"))) {
        const file = path.join(target, name);
        writeFileSync(file, readFileSync(file, "utf8").split("\n").filter((line) => !/^>\s*Câu hỏi trục/i.test(line)).join("\n"));
      }
      const first = spawnSync("node", ["src/cli.ts", "validate", target, "--content-root", root], { cwd: CLI_ROOT, encoding: "utf8" });
      const live = (file: string) => /^\d\d-.*\.md$/.test(file) && !/^archived: true$/m.test(readFileSync(path.join(target, file), "utf8"));
      const lessons = readdirSync(target).filter(live).length;
      assert.ok(lessons >= 3, "chủ đề mẫu còn bài chưa lưu kho");
      const lines = first.stdout.split("\n").filter((line) => line.includes("[rubric_axis_question]"));
      assert.equal(lines.length, lessons, first.stdout.slice(-1500));
      assert.ok(lines.every((line) => line.includes("cảnh báo:")));
      const errors = /· (\d+) lỗi ·/.exec(first.stdout);
      const baseline = spawnSync("node", ["src/cli.ts", "validate", source], { cwd: CLI_ROOT, encoding: "utf8" });
      assert.equal(errors?.[1], /· (\d+) lỗi ·/.exec(baseline.stdout)?.[1], "số lỗi không đổi vì rubric");
      assert.equal(first.status, baseline.status);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
