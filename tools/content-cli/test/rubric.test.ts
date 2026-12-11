// SK-128: the rubric warnings of `validate` (K1, K5, K6, K14, K16): one failing and one passing case each.
// SK-161: Explorer runs K1, K5, K8, K16 too, and rubric_basis_missing (K10) is Explorer only.
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { analyzeLesson, SeenText } from "../src/terms/analyze.ts";
import { loadWordLists, phraseKeys } from "../src/terms/words.ts";
import { bareTermPredicate, checkRubric, countedNumbers, definitionShape, exemptedBy, givesLengthReason, keyPointNamesOnly, RUBRIC_CODES } from "../src/validate/rubric.ts";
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
function discoverer(first: string, opts: { axis?: boolean; second?: string; vocab?: string[]; firstNote?: string; secondNote?: string } = {}): string {
  const lines = [...base, "## Học", ...(opts.axis === false ? [] : ["> Câu hỏi trục: What is inside? · Bên trong có gì?"]), "", "### explore", "type: explore_groups", "", "#### group g1", "label.en: Crust", "label.vi: Vỏ", `sentence.en: ${first}`, "sentence.vi: Câu", "examples.1.en: rock", "examples.1.vi: đá"];
  if (opts.firstNote) lines.push(`> ${opts.firstNote}`);
  if (opts.second) lines.push("", "#### group g2", "label.en: Core", "label.vi: Nhân", `sentence.en: ${opts.second}`, "sentence.vi: Câu");
  if (opts.secondNote) lines.push(`> ${opts.secondNote}`);
  lines.push("", "## Từ vựng");
  for (const term of opts.vocab ?? []) lines.push("", `### ${term}`, "tier: core", `term.en: ${term}`, "term.vi: từ");
  return `${lines.join("\n")}\n`;
}
function run(text: string, group: "scientist" | "discoverer" | "explorer", seen = new SeenText(), exempt?: (code: string, line: number) => void) {
  const doc = parseMarkdown("lesson", "/x/01-a.md", "content/x/01-a.md", text);
  const forGroup = group === "explorer" ? { ...lists, pictureNames: lists.explorerPictureNames } : lists; // as analyzeGroup does (SK-161)
  return checkRubric({ doc, group, terms: analyzeLesson(doc, seen, forGroup), ...(exempt ? { exempt } : {}) });
}
/** A lesson text with a `## Ý chính` section (points as [en, vi]) and optional `>` lines under it, before ## Đọc / ## Học. */
function withPoints(text: string, points: [string, string][], notes: string[] = []): string {
  const section = ["## Ý chính", ...points.flatMap(([en, vi], i) => [`${i + 1}.en: ${en}`, `${i + 1}.vi: ${vi}`]), ...notes.map((note) => `> ${note}`), ""];
  return text.replace(/^## (Đọc|Học)$/m, `${section.join("\n")}\n## $1`);
}
const codes = (issues: { code: string }[]) => issues.map((issue) => issue.code);

describe("mã rubric: mức của từng mã", () => {
  test("SK-166: năm mã 0 toàn kho là error, hai mã còn dòng là warning", () => {
    assert.deepEqual(RUBRIC_CODES, {
      rubric_sentence_length: "error",
      rubric_term_ceiling: "warning",
      rubric_lead_sentence: "warning",
      rubric_axis_question: "error",
      rubric_number_density: "error",
      rubric_key_point_name: "error",
      rubric_basis_missing: "error",
    });
    assert.deepEqual(Object.keys(RUBRIC_CODES).sort(), ["rubric_axis_question", "rubric_basis_missing", "rubric_key_point_name", "rubric_lead_sentence", "rubric_number_density", "rubric_sentence_length", "rubric_term_ceiling"]);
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
    assert.equal(issues[0]!.severity, "error");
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
  test("definitionShape (SK-162 D0.2): 'is the place where …' và 'is where …' là dạng định nghĩa; 'live where' thì không", () => {
    assert.match(definitionShape("A swamp is the place where the water stays.") ?? "", /dạng định nghĩa/);
    assert.match(definitionShape("An oasis is where a spring comes out of the sand.") ?? "", /is where/);
    assert.match(definitionShape("Swamps are the place where frogs live.") ?? "", /dạng định nghĩa/);
    assert.equal(definitionShape("Camels live where it is dry."), undefined, "đạt: không có 'is where'");
    assert.equal(definitionShape("Where is the kitten? It is here."), undefined, "đạt: 'Where is' đảo thứ tự");
    assert.equal(definitionShape("We walk to the place where we eat."), undefined, "đạt: không 'is/are' trước 'the place where'");
    for (const scene of ["Here is the place where we play.", "This is where I sleep.", "Look, here is where we start.", "It is where bears walk."]) assert.equal(definitionShape(scene), undefined, `đạt (chủ ngữ here/this/it, cảnh bé thấy): ${scene}`);
    assert.ok(definitionShape("Snow is the place where polar bears walk."), "vẫn trượt khi chủ ngữ là danh từ");
  });
  test("Explorer K1 (SK-162 D0.2): câu chính ô đầu 'is the place where' / 'is where' báo; câu tả cảnh bé thấy thì không", () => {
    const lead = (first: string) => run(explorer({ first }), "explorer").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(lead("A swamp is the place where the water stays.").length, 1, "trượt: is the place where");
    assert.equal(lead("The desert is where camels live.").length, 1, "trượt: is where");
    assert.equal(lead("Camels live where it is dry.").length, 0, "đạt");
    assert.equal(lead("We see sand and a hot sun.").length, 0, "đạt");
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
  test("có dòng (không phân biệt hoa thường, dấu): đạt", () => {
    assert.ok(!codes(run(scientist([{ en: "Stars shine." }]), "scientist")).includes("rubric_axis_question"));
    assert.ok(!codes(run(discoverer("We walk."), "discoverer")).includes("rubric_axis_question"));
    assert.ok(!codes(run(discoverer("We walk."), "explorer")).includes("rubric_axis_question"));
  });
  test("SK-161: Explorer cũng bị báo khi thiếu dòng (trước đây không áp, số 0 là giả)", () => {
    assert.equal(run(discoverer("We walk.", { axis: false }), "explorer").filter((i) => i.code === "rubric_axis_question").length, 1);
  });
});

describe("rubric_number_density (K16)", () => {
  test("hơn một con số trong đoạn: cảnh báo; một số: đạt; số nhỏ đếm thường (two, three) không tính; số lặp là một", () => {
    const two = run(scientist([{ en: "Stars live for about 10 billion years. Some live only 3 million years." }]), "scientist").filter((i) => i.code === "rubric_number_density");
    assert.equal(two.length, 1);
    assert.equal(two[0]!.severity, "error"); // SK-166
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

describe("SK-135 miễn bằng dòng > (K1, K3, K16)", () => {
  const boldLead = "A star shines by **fusion**. It is hot.";
  const lead = (text: string, group: "scientist" | "discoverer" = "scientist") => {
    const exempted: string[] = [];
    const issues = run(text, group, new SeenText(), (code) => exempted.push(code)).filter((i) => i.code === "rubric_lead_sentence");
    return { issues, exempted };
  };
  test("Scientist, lead: dòng '> K1:' hoặc '> K3:' hoặc tên mã trong khối đoạn thì miễn, không in, có đếm", () => {
    for (const note of ["K1: câu đầu là cảnh quen, fusion đã có ở ý chính.", "K3: tên đứng sau lời tả.", "K1, K3: cả hai.", "SK-130 vòng 2, `rubric_lead_sentence`: giữ vì quen."]) {
      const { issues, exempted } = lead(scientist([{ en: boldLead, note }], { vocab: ["fusion"] }));
      assert.equal(issues.length, 0, note);
      assert.deepEqual(exempted, ["rubric_lead_sentence"], note);
    }
  });
  test("Scientist, lead: không miễn khi dòng > ở khối đoạn khác, là dòng tự chấm K1–K16, hoặc là K16/K8", () => {
    const other = lead(scientist([{ en: boldLead }, { en: "Stars are far.", note: "K1: chỉ cho đoạn hai." }], { vocab: ["fusion"] }));
    assert.equal(other.issues.length, 1, "dòng ở đoạn p2 không miễn đoạn p1");
    assert.equal(other.exempted.length, 0);
    for (const note of ["K1–K16 (SK-130): trượt 0/16, K1 và K3 đạt.", "K16: chỉ một con số.", "K8: tên sau.", "Câu đầu là cảnh quen (K1)."]) {
      assert.equal(lead(scientist([{ en: boldLead, note }], { vocab: ["fusion"] })).issues.length, 1, note);
    }
  });
  test("Discoverer, lead: dòng > trong khối ô đầu miễn; ở khối ô sau thì không", () => {
    const inFirst = lead(discoverer("We live on the crust, Earth's outside layer.", { vocab: ["crust"], second: "Under it is the mantle.", firstNote: "K3: giữ câu, tên crust đứng cuối." }), "discoverer");
    assert.equal(inFirst.issues.length, 0);
    assert.deepEqual(inFirst.exempted, ["rubric_lead_sentence"]);
    const inSecond = lead(discoverer("We live on the crust, Earth's outside layer.", { vocab: ["crust"], second: "Under it is the mantle.", secondNote: "K3: giữ câu." }), "discoverer");
    assert.equal(inSecond.issues.length, 1);
  });
  test("K16: '> K16:' hoặc tên mã miễn (Scientist theo đoạn, Discoverer theo ô); tự chấm K1–K16 không miễn", () => {
    const two = "Stars live for about 10 billion years. Some live only 3 million years.";
    const count = (text: string, group: "scientist" | "discoverer") => {
      const exempted: string[] = [];
      const issues = run(text, group, new SeenText(), (code) => exempted.push(code)).filter((i) => i.code === "rubric_number_density");
      return { issues: issues.length, exempted: exempted.filter((code) => code === "rubric_number_density").length };
    };
    assert.deepEqual(count(scientist([{ en: two, note: "K16: hai số, cả hai đều có mốc." }]), "scientist"), { issues: 0, exempted: 1 });
    assert.deepEqual(count(scientist([{ en: two, note: "rubric_number_density: một số thật." }]), "scientist"), { issues: 0, exempted: 1 });
    assert.deepEqual(count(scientist([{ en: two, note: "K1–K16 (SK-130): K16 đạt." }]), "scientist"), { issues: 1, exempted: 0 });
    assert.deepEqual(count(scientist([{ en: two }, { en: "Stars glow.", note: "K16: ở đoạn khác." }]), "scientist"), { issues: 1, exempted: 0 });
    const days = "A week has 7 days, a decade 10 years and a century 100 years.";
    assert.deepEqual(count(discoverer("A year has 365 days.", { second: days, secondNote: "K16: ba mốc thời gian quen." }), "discoverer"), { issues: 0, exempted: 1 });
    assert.deepEqual(count(discoverer("A year has 365 days.", { second: days, firstNote: "K16: ở ô khác." }), "discoverer"), { issues: 1, exempted: 0 });
  });
  test("exemptedBy: cú pháp", () => {
    assert.equal(exemptedBy(["K1: x"], ["K1", "K3"], "rubric_lead_sentence"), true);
    assert.equal(exemptedBy(["k3: x"], ["K1", "K3"], "rubric_lead_sentence"), true);
    assert.equal(exemptedBy(["K13: x"], ["K1", "K3"], "rubric_lead_sentence"), false, "K13 không phải K1");
    assert.equal(exemptedBy(["K1–K16 (x): y"], ["K1", "K16"], "rubric_number_density"), false);
    assert.equal(exemptedBy(["K1 là cảnh quen"], ["K1"], "rubric_lead_sentence"), false, "không có dấu hai chấm");
  });
});

describe("rubric_key_point_name (K8)", () => {
  const oldEn = "Under the ground, the same rock is called magma.";
  const oldVi = "Dưới lòng đất, loại đá ấy gọi là mác-ma.";
  const newEn = "Deep under the ground, hot melted rock waits. We call it magma.";
  const newVi = "Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma.";
  test("keyPointNamesOnly: bản cũ (be-mat-trai-dat/04 ý 2) bị bắt, bản mới không", () => {
    assert.match(keyPointNamesOnly(oldEn) ?? "", /đặt tên.*chỉ còn 2 từ mô tả/);
    assert.equal(keyPointNamesOnly(newEn), undefined);
  });
  test("keyPointNamesOnly: câu tả đủ rồi mới đặt tên, hay không có dạng đặt tên: không bắt; 'X is a Y' quá ngắn thì bắt", () => {
    assert.equal(keyPointNamesOnly("Very big areas of land are called continents."), undefined);
    assert.equal(keyPointNamesOnly("Hot melted rock, lava, flows out of a volcano."), undefined);
    assert.equal(keyPointNamesOnly("A drought is a long time with too little rain."), undefined);
    assert.equal(keyPointNamesOnly("Every sound starts with something shaking. We call it vibration."), undefined);
    assert.ok(keyPointNamesOnly("A volcano is a mountain."));
    assert.ok(keyPointNamesOnly("This is called reflection."));
    assert.ok(keyPointNamesOnly("Rocks are known as **minerals**."));
  });
  const doc = (en: string, vi: string, notes: string[] = []) => withPoints(discoverer("A crust is a layer.", { axis: true }), [[en, vi], ["Plates move slowly under us.", "Các mảng chuyển động chậm."]], notes);
  test("validate Discoverer/Scientist: bản cũ có cảnh báo kèm số ý và dòng, bản mới không", () => {
    for (const group of ["discoverer", "scientist"] as const) {
      const text = group === "discoverer" ? doc(oldEn, oldVi) : withPoints(scientist([{ en: "Stars shine." }]), [[oldEn, oldVi]]);
      const bad = run(text, group).filter((i) => i.code === "rubric_key_point_name");
      assert.equal(bad.length, 1, group);
      assert.equal(bad[0]!.severity, "error");
      assert.match(bad[0]!.message, /^ý 1:/);
      assert.equal(bad[0]!.line, text.split("\n").findIndex((line) => line.startsWith("1.en:")) + 1);
      const good = group === "discoverer" ? doc(newEn, newVi) : withPoints(scientist([{ en: "Stars shine." }]), [[newEn, newVi]]);
      assert.equal(run(good, group).filter((i) => i.code === "rubric_key_point_name").length, 0, group);
    }
  });
  test("miễn bằng '> K8:' hoặc tên mã dưới ## Ý chính, có đếm; dòng tự chấm K1–K16 không miễn; Explorer áp như Discoverer (SK-161)", () => {
    const exempted: string[] = [];
    assert.equal(run(doc(oldEn, oldVi, ["K8: tên là chính ý này, bé cần nghe tên."]), "discoverer", new SeenText(), (code) => exempted.push(code)).filter((i) => i.code === "rubric_key_point_name").length, 0);
    assert.deepEqual(exempted, ["rubric_key_point_name"]);
    assert.equal(run(doc(oldEn, oldVi, ["rubric_key_point_name: giữ."]), "discoverer").filter((i) => i.code === "rubric_key_point_name").length, 0);
    assert.equal(run(doc(oldEn, oldVi, ["K1–K16 (SK-131): K8 đạt."]), "discoverer").filter((i) => i.code === "rubric_key_point_name").length, 1);
    assert.equal(run(doc(oldEn, oldVi), "explorer").filter((i) => i.code === "rubric_key_point_name").length, 1);
    assert.equal(run(doc(newEn, newVi), "explorer").filter((i) => i.code === "rubric_key_point_name").length, 0);
  });
});

/** SK-161: an Explorer lesson: ## Học with explore_groups (sentence, optional fact), ## Khởi động and ## Quiz blocks with optional basis lines. */
function explorer(opts: { first?: string; fact?: string; examples?: string[]; axis?: boolean; warmup?: (string | undefined)[]; quiz?: (string | undefined)[]; vocab?: string[]; label?: string } = {}): string {
  const lines = [...base, "## Khởi động"];
  (opts.warmup ?? ["> ôn bài gn-01, ô Hen"]).forEach((note, i) => lines.push("", `### w${i + 1}`, "type: single_choice", `prompt.en: Which one?`, "prompt.vi: Cái nào?", ...(note ? [note] : []), "", "#### option a", "label.en: Hen", "label.vi: Gà", "correct: true"));
  lines.push("", "## Học", ...(opts.axis === false ? [] : ["> Câu hỏi trục: What has feathers? · Con gì có lông vũ?"]), "", "### explore", "type: explore_groups", "", "#### group g1", `label.en: ${opts.label ?? "Feathers"}`, "label.vi: Gà", `sentence.en: ${opts.first ?? "A hen has soft feathers."}`, "sentence.vi: Câu");
  if (opts.fact) lines.push(`fact.en: ${opts.fact}`, "fact.vi: Chuyện");
  (opts.examples ?? []).forEach((example, i) => lines.push(`examples.${i + 1}.en: ${example}`, `examples.${i + 1}.vi: ví dụ`));
  lines.push("", "## Quiz");
  (opts.quiz ?? ["> dựa trên ô Hen"]).forEach((note, i) => lines.push("", `### q${i + 1}`, "type: single_choice", "prompt.en: Which one?", "prompt.vi: Cái nào?", "", "#### option a", "label.en: Hen", "label.vi: Gà", "correct: true", ...(note ? ["", note] : [])));
  lines.push("", "## Từ vựng");
  for (const term of opts.vocab ?? []) lines.push("", `### ${term}`, "tier: core", `term.en: ${term}`, "term.vi: từ");
  return `${lines.join("\n")}\n`;
}

describe("SK-161 Explorer: rubric_basis_missing (K10)", () => {
  const basis = (text: string) => run(text, "explorer").filter((i) => i.code === "rubric_basis_missing");
  test("mỗi câu Khởi động và Quiz có dòng '> ôn bài …' / '> dựa trên ô …' (dòng đặt sau tiêu đề hay sau lựa chọn): đạt", () => {
    assert.equal(basis(explorer()).length, 0);
    assert.equal(basis(explorer({ warmup: ["> ôn bài gn-01, ô Hen", "> ôn bài gn-01, ô Hen"], quiz: ["> dựa trên ô Hen", "> dựa trên ô Hen", "> dựa trên ô Hen"] })).length, 0);
    assert.equal(basis(explorer({ warmup: ["> Ôn bài gn-01, ô Hen"], quiz: ["> Dựa trên ô Hen"] })).length, 0, "không phân biệt hoa thường");
  });
  test("câu thiếu dòng: một cảnh báo ở dòng `###` của câu, nêu khuôn dòng theo mục", () => {
    const text = explorer({ warmup: [undefined, "> ôn bài gn-01, ô Hen"], quiz: ["> dựa trên ô Hen", undefined, "> K10: không phải dòng cơ sở"] });
    const issues = basis(text);
    assert.deepEqual(issues.map((i) => text.split("\n")[i.line - 1]), ["### w1", "### q2", "### q3"]);
    assert.match(issues[0]!.message, /> ôn bài <slug>, ô <nhãn>/);
    assert.match(issues[1]!.message, /> dựa trên ô <nhãn>/);
    assert.equal(issues[0]!.severity, "error");
  });
  test("ghi chú văn xuôi mở đầu 'Ôn bài bảy của chủ đề…' không phải dòng cơ sở (cần ', ô <nhãn>'); bài mở đầu nhóm ghi 'ôn bài kiến thức nền …, ô <nhãn>' được", () => {
    assert.equal(basis(explorer({ warmup: ["> Ôn bài bảy của chủ đề số một, côn trùng sáu chân."] })).length, 1);
    assert.equal(basis(explorer({ warmup: ["> ôn bài gn-07, ô Six legs"] })).length, 0);
    assert.equal(basis(explorer({ warmup: ["> ôn bài kiến thức nền (bài mở đầu, không có bài trước), ô Animals ở bài này."] })).length, 0);
  });
  test("dòng ở khối câu kế không tính; dòng rỗng sau tiền tố không tính", () => {
    assert.equal(basis(explorer({ quiz: [undefined, "> dựa trên ô Hen"] })).length, 1, "q1 trống, dòng của q2 không cứu q1");
    assert.equal(basis(explorer({ quiz: ["> dựa trên ô"] })).length, 1);
  });
  test("chỉ Explorer: Discoverer, Scientist không có mã này", () => {
    for (const group of ["discoverer", "scientist"] as const) assert.equal(run(explorer({ warmup: [undefined], quiz: [undefined] }), group).filter((i) => i.code === "rubric_basis_missing").length, 0, group);
  });
});

describe("SK-161 Explorer: K1, K3 (câu chính ô đầu) và K16 (ô có fact)", () => {
  test("K1: câu chính ô đầu là định nghĩa thì báo; câu tả bé thấy thì không; '> K1, K3:' miễn và có đếm", () => {
    const def = run(explorer({ first: "A habitat is a place where it lives." }), "explorer").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(def.length, 1);
    assert.match(def[0]!.message, /dạng định nghĩa/);
    assert.equal(run(explorer(), "explorer").filter((i) => i.code === "rubric_lead_sentence").length, 0);
    const exempted: string[] = [];
    const text = explorer({ first: "A habitat is a place where it lives." }).replace("sentence.vi: Câu", "sentence.vi: Câu\n> K1, K3: q1_nest cho thấy ổ và con chim.");
    assert.equal(run(text, "explorer", new SeenText(), (code) => exempted.push(code)).filter((i) => i.code === "rubric_lead_sentence").length, 0);
    assert.deepEqual(exempted, ["rubric_lead_sentence"]);
  });
  test("K1: tên thấy được (danh sách Explorer) không là thuật ngữ mới của bài; cùng chữ in đậm vẫn bị báo (từ in đậm)", () => {
    const plain = run(explorer({ first: "A kitten has soft fur.", vocab: ["kitten", "fur"] }), "explorer").filter((i) => i.code === "rubric_lead_sentence");
    assert.equal(plain.length, 0);
  });
  test("K16: ô có fact đếm câu chính + fact, không đếm ví dụ (app không đọc); ô không fact đếm cả ví dụ", () => {
    const count = (text: string) => run(text, "explorer").filter((i) => i.code === "rubric_number_density").length;
    assert.equal(count(explorer({ first: "A crab has ten legs.", examples: ["A snail has 100 teeth."] })), 1, "không fact: ví dụ đếm (10 và 100)");
    assert.equal(count(explorer({ first: "A crab has ten legs.", fact: "A crab hides in the sand.", examples: ["A snail has 100 teeth."] })), 0, "có fact: ví dụ bỏ qua");
    assert.equal(count(explorer({ first: "A crab has ten legs.", fact: "A big crab can live 20 years." })), 1, "fact đếm");
  });
});

describe("validate trên markdown: rubric_axis_question là lỗi (SK-166), exit 1", () => {
  test("bản chép chủ đề Discoverer bỏ mọi dòng 'Câu hỏi trục': mỗi bài một lỗi rubric_axis_question, exit 1", () => {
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
      assert.ok(lines.every((line) => !line.includes("cảnh báo:")), lines.join("\n"));
      const errors = /· (\d+) lỗi ·/.exec(first.stdout);
      const baseline = spawnSync("node", ["src/cli.ts", "validate", source], { cwd: CLI_ROOT, encoding: "utf8" });
      assert.equal(Number(errors?.[1]), Number(/· (\d+) lỗi ·/.exec(baseline.stdout)?.[1]) + lessons, "thêm đúng một lỗi mỗi bài");
      assert.equal(baseline.status, 0);
      assert.equal(first.status, 1);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("rubric_key_point_name (K8, SK-141): X is/are <thuật ngữ> không mạo từ", () => {
  const keys = (...phrases: string[]) => phrases.map((phrase) => phraseKeys(phrase));
  const clue = keys("clue");
  const withTerm = (en: string, vocab: string[]) => withPoints(discoverer("A crust is a layer.", { axis: true, vocab }), [[en, "Ý."], ["Plates move slowly under us.", "Các mảng."]]);
  const hits = (text: string, group: "discoverer" | "scientist" = "discoverer") => run(text, group).filter((i) => i.code === "rubric_key_point_name");
  test("bareTermPredicate: bắt số nhiều, số ít, cụm hai từ; không bắt mạo từ, tính từ, động từ, thuật ngữ ở cuối câu", () => {
    assert.ok(bareTermPredicate("Teeth and footprints are clues to how they lived.", clue));
    assert.ok(bareTermPredicate("Hot melted rock under us is magma.", keys("magma")));
    assert.ok(bareTermPredicate("The big old stars are red giants in space.", keys("red giant")), "cụm hai từ");
    assert.equal(bareTermPredicate("Teeth are a clue to how they lived.", clue), undefined, "có mạo từ");
    assert.equal(bareTermPredicate("Fossils are found in rock.", keys("fossil", "rock")), undefined);
    assert.equal(bareTermPredicate("Very old bones and teeth are found in rock. We call them fossils.", keys("fossil", "rock")), undefined);
    assert.equal(bareTermPredicate("Rocks are hard or soft.", keys("rock")), undefined);
    assert.equal(bareTermPredicate("Lava is hot rock.", keys("rock", "lava")), undefined, "tính từ đứng trước");
    assert.equal(bareTermPredicate("Teeth and footprints are clues.", []), undefined, "không có thuật ngữ");
    assert.equal(bareTermPredicate("They are producers.", keys("producer")), undefined, "chủ ngữ đại từ");
    assert.equal(bareTermPredicate("Birds are warm-blooded: their bodies stay warm.", keys("warm-blooded")), undefined, "sau thuật ngữ là lời tả");
    assert.equal(bareTermPredicate("Most animals have no backbone: they are invertebrates.", keys("invertebrate")), undefined, "đại từ sau dấu hai chấm");
    assert.equal(bareTermPredicate("At the bottom is bedrock, solid rock in one piece.", keys("bedrock")), undefined, "đồng vị tả ngay sau");
  });
  test("validate: bắt khi clue là từ vựng hay in đậm; không bắt khi không là thuật ngữ; các ca không bắt của ticket", () => {
    const bad = hits(withTerm("Teeth and footprints are clues to how they lived.", ["clue"]));
    assert.equal(bad.length, 1);
    assert.match(bad[0]!.message, /^ý 1: ý chính dạng "X is\/are <thuật ngữ>" không mạo từ/);
    assert.equal(hits(withTerm("Teeth and footprints are clues to how they lived.", ["bone"])).length, 0, "clue không phải thuật ngữ của bài");
    assert.equal(hits(withTerm("Teeth and footprints are **clues** to how they lived.", [])).length, 1, "in đậm cũng là thuật ngữ");
    assert.equal(hits(withTerm("Very old bones and teeth are found in rock. We call them fossils.", ["fossil", "rock"])).length, 0);
    assert.equal(hits(withTerm("Deep under the ground, hot melted rock waits. We call it magma.", ["magma"])).length, 0);
    assert.equal(hits(withTerm("Air has a part your body needs. We call it oxygen.", ["oxygen", "air"])).length, 0);
    assert.equal(hits(withTerm("Rocks are hard or soft.", ["rock"])).length, 0);
    assert.equal(hits(withTerm("Plants make their own food. They are producers.", ["producer"])).length, 0, "tả trước, tên sau là đúng K8");
    assert.equal(hits(withTerm("Many animals have a backbone. Most fish are vertebrates.", ["vertebrate"])).length, 0, "chỉ đọc câu đầu của ý");
  });
  test("Scientist áp dụng; miễn bằng '> K8:' như cũ; Explorer áp (SK-161)", () => {
    const sci = (notes: string[] = []) => withPoints(scientist([{ en: "Stars shine." }], { vocab: ["clue"] }), [["Teeth and footprints are clues to how they lived.", "Ý."]], notes);
    assert.equal(hits(sci(), "scientist").length, 1);
    assert.equal(hits(sci(["K8: tên là chính ý này."]), "scientist").length, 0);
    assert.equal(run(sci(), "explorer").filter((i) => i.code === "rubric_key_point_name").length, 1);
  });
});
