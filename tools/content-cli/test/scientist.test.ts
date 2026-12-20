// SK-101: Scientist lesson blocks end to end on a fixture (no model, no real content):
// markdown (## Đọc read_passage with bold vocab words, ## Thí nghiệm, ## Câu hỏi mở) -> JSON,
// the authoring codes of rules.json › scientist (each turned on by one edit), the Spoken strings
// tts reads per paragraph, and build putting the three blocks into the pack.
// Fixture: test/fixtures/scientist/scientist/an-uong-lanh-manh = the Discoverer markdown fixture with
// age_group scientist and the Scientist sections. Its quiz is Discoverer's (3 options, DOK 2·3·1), so
// the rules here are content/rules.json with those two Scientist quiz rules relaxed (sciRules).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { CACHE_FORMAT } from "../src/cache.ts";
import { loadRules, type Rules } from "../src/build/rules.ts";
import { checkMarkdown } from "../src/markdown/check.ts";
import { isTermForm, parseBoldTerms } from "../src/markdown/convert.ts";
import { collectSpoken } from "../src/spoken.ts";
import { checkAgeRules, ISSUE_LEVELS, leadSentence, recapGroups, type AgeDoc, type Issue } from "../src/validate/age-rules.ts";
import { BLOCK_FIRST_APP_VERSION } from "../src/validate/format-renderers.ts";
import { bannedIn } from "../src/validate/scientist-rules.ts";
import { CLI_ROOT } from "./helpers.ts";

const cli = path.join(CLI_ROOT, "src", "cli.ts");
const REPO = path.resolve(CLI_ROOT, "..", "..");
const FIXTURE_ROOT = path.join(CLI_ROOT, "test", "fixtures", "scientist");
const TOPIC_DIR = path.join(FIXTURE_ROOT, "scientist", "an-uong-lanh-manh");
const LESSON_MD = path.join(TOPIC_DIR, "01-thuc-an-cho-ta-nhung-gi.md");
const sha = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");

const NEW_CODES = [
  "lesson_block_age_group", "read_passage_count", "read_paragraph_count", "read_words_total", "read_paragraph_words", "read_paragraph_chars", "read_stop_words", "read_fact_count",
  "experiment_words", "experiment_material_count", "experiment_material_unknown", "experiment_material_label", "experiment_material_banned", "experiment_topic_count",
  "open_response_count", "open_response_words", "open_response_point_words",
] as const;

let scratch: string;
let rulesFile: string;
let rules: Rules;
let topicJson: Record<string, any>;
let lessonJson: Record<string, any>;

function sciRules(): Record<string, any> {
  const copy = JSON.parse(readFileSync(path.join(REPO, "content", "rules.json"), "utf8"));
  copy.scientist.authoring.dok_mix = [2, 3, 1];
  copy.scientist.authoring.option_count.single_choice = [3, 4];
  // SK-166: rubric_* are errors now and the fixture lesson is not written to the rubric; these tests are about the SK-101 codes.
  for (const group of Object.values<any>(copy)) if (group?.authoring) group.authoring.rubric_warnings = false;
  return copy;
}

function check(inputs: string[], file = rulesFile, minAppVersion = "0.4.0") {
  const report = checkMarkdown({ inputs, rulesFile: file, minAppVersion, display: (f) => path.relative(CLI_ROOT, f), idsCommand: () => "ids" });
  assert.ok(report.ok, JSON.stringify(report));
  return report;
}

before(() => {
  scratch = mkdtempSync(path.join(tmpdir(), "content-cli-sk101-"));
  rulesFile = path.join(scratch, "rules.json");
  writeFileSync(rulesFile, JSON.stringify(sciRules(), null, 2));
  const loaded = loadRules(rulesFile);
  assert.deepEqual(loaded.errors, []);
  rules = loaded.rules!;
  const report = check([TOPIC_DIR]);
  if (!report.ok) throw new Error("fixture");
  const errors = report.issues.filter((issue) => issue.severity === "error");
  assert.deepEqual(errors, [], "the fixture has no error");
  topicJson = report.topics[0]!.topic.data as Record<string, any>;
  lessonJson = report.topics[0]!.lessons[0]!.data as Record<string, any>;
});
after(() => rmSync(scratch, { recursive: true, force: true }));

const doc = (data: Record<string, any>, display = "lesson.json"): AgeDoc => ({ display, data: data as AgeDoc["data"] });
function ageIssues(lessons: Record<string, any>[], opts: { minAppVersion?: string; mode?: "build" | "validate"; topic?: Record<string, any>; rules?: Rules } = {}): Issue[] {
  const topic = opts.topic ?? topicJson;
  return checkAgeRules([doc(topic, "topic.json"), ...lessons.map((lesson, i) => doc(lesson, `lesson${i + 1}.json`))], opts.rules ?? rules, { minAppVersion: opts.minAppVersion ?? "0.4.0", mode: opts.mode ?? "validate", rulesDisplay: "rules.json" });
}
const codes = (issues: Issue[]) => issues.filter((issue) => (NEW_CODES as readonly string[]).includes(issue.code)).map((issue) => `${issue.code} ${issue.severity} ${issue.pointer}`);
const edit = (change: (lesson: Record<string, any>) => void) => {
  const copy = structuredClone(lessonJson);
  change(copy);
  return copy;
};

describe("markdown → JSON (SK-101 hợp đồng)", () => {
  test("## Đọc là tên khác của ## Học: learn = [read_passage, word_list]; experiment sau learn, open_response sau quiz (thứ tự khoá của schema)", () => {
    assert.deepEqual(lessonJson.learn.map((block: { type: string }) => block.type), ["read_passage", "word_list"]);
    const keys = Object.keys(lessonJson);
    assert.deepEqual(keys.slice(keys.indexOf("learn")), ["learn", "experiment", "quiz", "open_response", "vocab", "reward"]);
    assert.deepEqual(Object.keys(lessonJson.experiment), ["id", "key", "type", "version", "minutes", "title", "goal", "safety", "materials", "predict", "steps", "observe", "explanation"]);
    assert.deepEqual(Object.keys(lessonJson.open_response), ["id", "key", "type", "version", "dok", "prompt", "image", "hints", "sample_answer", "points"]);
    assert.equal(lessonJson.open_response.hints.length, 2);
    assert.deepEqual(lessonJson.experiment.steps[1].adult, { en: "A grown-up cuts the apple.", vi: "Người lớn cắt táo." });
  });

  test("đoạn đọc: bỏ dấu **, terms trỏ key từ vựng (dạng số nhiều), start/length theo UTF-16 của text.en; Dừng lại nghĩ sau đoạn 2", () => {
    const read = lessonJson.learn[0];
    assert.deepEqual(Object.keys(read), ["id", "key", "type", "version", "paragraphs", "stop_and_think"]);
    assert.equal(read.paragraphs.length, 4);
    for (const paragraph of read.paragraphs) assert.doesNotMatch(paragraph.text.en, /\*\*/);
    const p1 = read.paragraphs[0];
    assert.deepEqual(Object.keys(p1), ["key", "text", "terms", "image"]);
    assert.deepEqual(p1.terms.map((term: any) => [term.term_key, p1.text.en.slice(term.start, term.start + term.length)]), [["nutrient", "nutrients"], ["energy", "energy"], ["healthy", "healthy"]]);
    assert.deepEqual(read.stop_and_think.after_paragraph, 2);
    assert.deepEqual(read.stop_and_think.options.map((option: any) => option.key), ["read_think_rice", "read_think_water"]);
    assert.ok(read.paragraphs[2].fact, "Did you know? ở đoạn 3");
  });

  test("parseBoldTerms, isTermForm: key ghi rõ, dấu chưa đóng, các dạng từ", () => {
    assert.deepEqual(parseBoldTerms("The axis is **tilted**{tilt}, so it leans."), { text: "The axis is tilted, so it leans.", marks: [{ word: "tilted", key: "tilt", start: 12, length: 6 }] });
    assert.equal(parseBoldTerms("Earth **spins on its axis.").error !== undefined, true);
    assert.deepEqual(parseBoldTerms("Mùa hè ở Bắc **bán cầu**.").marks[0], { word: "bán cầu", start: 13, length: 7 });
    for (const [word, term] of [["seasons", "season"], ["boxes", "box"], ["tilted", "tilt"], ["rotated", "rotate"], ["rotating", "rotate"], ["batteries", "battery"], ["axis", "axis"]]) assert.ok(isTermForm(word!, term!), `${word} ← ${term}`);
    assert.equal(isTermForm("tilt", "tilted"), false);
  });

  test("lỗi markdown: từ in đậm không có trong ## Từ vựng, key ghi rõ sai (md_ref_unknown); ** ở text.vi và dấu chưa đóng (md_bad_value)", () => {
    const root = path.join(scratch, "md-errors");
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, path.relative(FIXTURE_ROOT, LESSON_MD));
    let text = readFileSync(file, "utf8");
    text = text.replace("stay **healthy**.", "stay **calories**.").replace("are full of **carbohydrates**.", "are full of **carbs**{carbo}.");
    text = text.replace("Rau và quả cho ta vitamin", "Rau và quả cho ta **vitamin**").replace("give us **fat**.", "give us **fat.");
    writeFileSync(file, text);
    const report = check([path.dirname(file)]);
    if (!report.ok) return;
    const got = report.issues.filter((issue) => issue.severity === "error").map((issue) => `${issue.code} ${issue.line} ${issue.pointer}`);
    const lineOf = (needle: string) => text.split("\n").findIndex((line) => line.includes(needle)) + 1;
    assert.deepEqual(got.sort(), [
      `md_bad_value ${lineOf("give us **fat.")} /learn/0/paragraphs/2/text/en`,
      `md_bad_value ${lineOf("Rau và quả cho ta **vitamin**")} /learn/0/paragraphs/3/text/vi`,
      `md_ref_unknown ${lineOf("**calories**")} /learn/0/paragraphs/0/text/en`,
      `md_ref_unknown ${lineOf("**carbs**{carbo}")} /learn/0/paragraphs/1/text/en`,
    ].sort());
  });

  test("ids điền id cho ### read, ### exp, ### open còn trống (mục Đọc, Thí nghiệm, Câu hỏi mở được nhận ra)", () => {
    const root = path.join(scratch, "ids");
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, path.relative(FIXTURE_ROOT, LESSON_MD));
    writeFileSync(file, readFileSync(file, "utf8").replace(/^id: 5c1e0101-0000-4000-8000-0000000000(10|20|30)$/gm, "id:"));
    const run = spawnSync(process.execPath, [cli, "ids", file], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
    assert.match(run.stdout, /3 id mới trong 1 file/);
    assert.doesNotMatch(readFileSync(file, "utf8"), /^id:\s*$/m);
  });

  test("#### lạ trong block mới (correct ở lựa chọn Dừng lại nghĩ) là md_unknown_field; hai ### ở ## Câu hỏi mở là md_block_count", () => {
    const root = path.join(scratch, "md-shape");
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, path.relative(FIXTURE_ROOT, LESSON_MD));
    let text = readFileSync(file, "utf8");
    text = text.replace("#### think read_think_rice\n", "#### think read_think_rice\ncorrect: true\n");
    text = text.replace("## Từ vựng\n", "### open_two\nid: 5c1e0101-0000-4000-8000-000000000031\ntype: open_response\nversion: 1\n\n## Từ vựng\n");
    writeFileSync(file, text);
    const report = check([path.dirname(file)]);
    if (!report.ok) return;
    const got = report.issues.filter((issue) => issue.severity === "error").map((issue) => issue.code).sort();
    assert.deepEqual(got, ["md_block_count", "md_unknown_field"]);
  });
});

describe("luật rules.json › scientist (mỗi mã bật bằng một chỗ sửa)", () => {
  test("rules.json: scientist có read_passage, home_experiment, open_response theo D3 (pm chốt 02/12), xp_open_response 10; nhóm khác không có", () => {
    const real = loadRules(path.join(REPO, "content", "rules.json")).rules!;
    const authoring = real.scientist!.authoring as Record<string, any>;
    assert.deepEqual(authoring.read_passage, { paragraph_count: [3, 5], words_total: [150, 250], paragraph_max_words: 55, stop_question_max_words: 15, stop_option_max_words: 6, max_facts: 1, paragraph_max_chars: { en: 270, vi: 265 } });
    assert.deepEqual(authoring.open_response, { prompt_max_words: 15, sample_max_words: 40, point_max_words: 6 });
    const experiment = authoring.home_experiment;
    assert.deepEqual([experiment.goal_max_words, experiment.step_max_words, experiment.explanation_max_words, experiment.material_count_ok, experiment.per_topic_min, experiment.per_topic_max_share], [12, 22, 45, 4, 1, 0.5]);
    for (const word of ["lửa", "dao", "điện lưới", "hoá chất", "nến", "nước sôi"]) assert.ok(experiment.banned.vi.includes(word), word);
    for (const word of ["fire", "candle", "knife", "bleach", "socket", "boiling"]) assert.ok(experiment.banned.en.includes(word), word);
    assert.equal(real.scientist!.xp_open_response, 10);
    // pm Q2 + chốt lượt 2 (02/12): XP thí nghiệm 10; scissors vào thư viện (kéo trẻ em đầu tròn), peanut ra (dị ứng); lọ ghi "nhựa".
    assert.equal(real.scientist!.xp_experiment, 10);
    assert.ok(experiment.material_ids.includes("scissors"));
    assert.equal(experiment.material_ids.includes("peanut"), false);
    assert.deepEqual(experiment.material_label_requires, { glass_jar: { en: ["plastic"], vi: ["nhựa"] } });
    for (const word of ["kéo", "scissors"]) assert.equal([...experiment.banned.vi, ...experiment.banned.en].includes(word), false, word);
    for (const group of ["explorer", "discoverer"] as const) {
      const own = real[group]!.authoring as Record<string, unknown>;
      assert.equal("read_passage" in own || "home_experiment" in own || "open_response" in own, false, group);
      assert.equal("xp_open_response" in real[group]! || "xp_experiment" in real[group]!, false, group);
    }
  });

  test("mức lỗi theo D3: đoạn, câu mẫu, câu hỏi mở là error; còn lại warning; banned là error", () => {
    const levels = Object.fromEntries(NEW_CODES.map((code) => [code, ISSUE_LEVELS[code]]));
    assert.deepEqual(levels, {
      lesson_block_age_group: "warning", read_passage_count: "error", read_paragraph_count: "error", read_words_total: "error", read_paragraph_words: "error", read_paragraph_chars: "warning", read_stop_words: "warning", read_fact_count: "warning",
      experiment_words: "warning", experiment_material_count: "warning", experiment_material_unknown: "warning", experiment_material_label: "warning", experiment_material_banned: "error", experiment_topic_count: "warning",
      open_response_count: "error", open_response_words: "error", open_response_point_words: "warning",
    });
  });

  test("bài mẫu sạch: không mã SK-101 nào, không format_not_rendered ở app 0.4.0", () => {
    const issues = ageIssues([lessonJson]);
    assert.deepEqual(codes(issues), []);
    assert.deepEqual(issues.filter((issue) => issue.code === "format_not_rendered"), []);
  });

  test("format_not_rendered: app 0.3.0 chưa vẽ ba block (build: lỗi; validate: cảnh báo)", () => {
    assert.deepEqual(BLOCK_FIRST_APP_VERSION, { read_passage: "0.4.0", home_experiment: "0.4.0", open_response: "0.4.0", motion_scene: "0.5.0" }); // SK-188: motion_scene
    const build = ageIssues([lessonJson], { minAppVersion: "0.3.0", mode: "build" }).filter((issue) => issue.code === "format_not_rendered");
    assert.deepEqual(build.map((issue) => `${issue.severity} ${issue.pointer}`), ["error /learn/0/type", "error /experiment/type", "error /open_response/type"]);
    const validate = ageIssues([lessonJson], { minAppVersion: "0.3.0" }).filter((issue) => issue.code === "format_not_rendered");
    assert.ok(validate.every((issue) => issue.severity === "warning") && validate.length === 3);
  });

  const words = (n: number, word = "sun") => Array.from({ length: n }, () => word).join(" ");
  const cases: [string, (lesson: Record<string, any>) => void, string[]][] = [
    ["thiếu read_passage", (l) => l.learn.shift(), ["read_passage_count error /learn"]],
    ["hai read_passage", (l) => l.learn.push({ ...structuredClone(l.learn[0]), id: "5c1e0101-0000-4000-8000-000000000099", key: "read_two" }), ["read_passage_count error /learn"]],
    ["2 đoạn (từ 3–5) và tổng 95 từ (từ 150–250)", (l) => l.learn[0].paragraphs.splice(2, 2), ["read_paragraph_count error /learn/0/paragraphs", "read_words_total error /learn/0/paragraphs"]],
    ["tổng 264 từ", (l) => (l.learn[0].paragraphs[3].text.en += ` ${words(79 - 45 - 0)}. ${words(45)}.`), ["read_paragraph_words error /learn/0/paragraphs/3/text/en", "read_paragraph_chars warning /learn/0/paragraphs/3/text/en", "read_words_total error /learn/0/paragraphs"]],
    ["đoạn 56 từ (chữ ngắn, dưới trần ký tự)", (l) => (l.learn[0].paragraphs[0].text.en = `${words(56, "a")}.`), ["read_paragraph_words error /learn/0/paragraphs/0/text/en"]],
    // Designer lượt 3 (02/12): ≤ 270 EN / 265 VI characters (SK-129 đo lại: trước 300/280) (words stay ≤ 55: long words, not many).
    ["đoạn 271 ký tự EN, 266 ký tự VI (dưới 55 từ)", (l) => {
      const p = l.learn[0].paragraphs[1].text;
      p.en = `${p.en} ${words(1, "x".repeat(269 - p.en.length))}.`;
      p.vi = `${p.vi} ${"ă".repeat(264 - [...p.vi].length)}.`;
    }, ["read_paragraph_chars warning /learn/0/paragraphs/1/text/en", "read_paragraph_chars warning /learn/0/paragraphs/1/text/vi"]],
    ["đúng 270 / 265 ký tự (dấu ** và {key} không đếm): sạch", (l) => {
      const p = l.learn[0].paragraphs[1].text;
      p.en = `${p.en} **${"x".repeat(268 - p.en.length)}**{energy}.`;
      p.vi = `${p.vi} ${"ă".repeat(263 - [...p.vi].length)}.`;
    }, []],
    ["câu Dừng lại nghĩ 16 từ, lựa chọn 7 từ", (l) => {
      l.learn[0].stop_and_think.question.en = `${words(15)} why?`;
      l.learn[0].stop_and_think.options[1].label.en = words(7);
    }, ["read_stop_words warning /learn/0/stop_and_think/question/en", "read_stop_words warning /learn/0/stop_and_think/options/1/label/en"]],
    ["hai Did you know?", (l) => (l.learn[0].paragraphs[0].fact = { en: "Honey never goes bad.", vi: "Mật ong không hỏng." }), ["read_fact_count warning /learn/0/paragraphs/2/fact"]],
    ["mục tiêu 13 từ, bước 23 từ, việc người lớn 23 từ, giải thích 46 từ", (l) => {
      l.experiment.goal.en = words(13);
      l.experiment.steps[0].text.en = words(23);
      l.experiment.steps[1].adult.en = words(23);
      l.experiment.explanation.en = words(46);
    }, ["experiment_words warning /experiment/goal/en", "experiment_words warning /experiment/explanation/en", "experiment_words warning /experiment/steps/0/text/en", "experiment_words warning /experiment/steps/1/adult/en"]],
    ["5 đồ dùng, một id ngoài thư viện", (l) => l.experiment.materials.push({ key: "exp_glow", material_id: "glow_stick", label: { en: "a glow stick", vi: "que phát sáng" } }), ["experiment_material_count warning /experiment/materials", "experiment_material_unknown warning /experiment/materials/4/material_id"]],
    ["nến (VI), candle (EN), knife ở bước, dao ở bước VI", (l) => {
      l.experiment.materials[0].label = { en: "a candle", vi: "cây nến" };
      l.experiment.steps[1].text = { en: "Cut the apple with a knife.", vi: "Cắt táo bằng dao." };
    }, ["experiment_material_banned error /experiment/materials/0/label/en", "experiment_material_banned error /experiment/materials/0/label/vi", "experiment_material_banned error /experiment/steps/1/text/en", "experiment_material_banned error /experiment/steps/1/text/vi"]],
    ["material_id cấm (candle)", (l) => (l.experiment.materials[1].material_id = "candle"), ["experiment_material_unknown warning /experiment/materials/1/material_id", "experiment_material_banned error /experiment/materials/1/material_id"]],
    ["lọ thuỷ tinh không ghi nhựa (glass_jar, pm 02/12)", (l) => (l.experiment.materials[1] = { key: "exp_jar", material_id: "glass_jar", label: { en: "a glass jar", vi: "lọ thuỷ tinh" } }), ["experiment_material_label warning /experiment/materials/1/label/en", "experiment_material_label warning /experiment/materials/1/label/vi"]],
    ["lọ ghi nhựa hoặc thuỷ tinh, kéo trẻ em: sạch", (l) => {
      l.experiment.materials[1] = { key: "exp_jar", material_id: "glass_jar", label: { en: "a jar (plastic or glass)", vi: "lọ (nhựa hoặc thuỷ tinh)" } };
      l.experiment.materials[2] = { key: "exp_scissors", material_id: "scissors", label: { en: "round-tip children's scissors", vi: "kéo trẻ em đầu tròn" } };
    }, []],
    ["xăng-ti-mét không phải xăng (gạch nối nối từ)", (l) => (l.experiment.steps[1].text = { en: "Hold the torch thirty centimetres above the paper.", vi: "Cầm đèn cách tờ giấy ba mươi xăng-ti-mét." }), []],
    ["thiếu câu hỏi mở", (l) => delete l.open_response, ["open_response_count error /open_response"]],
    ["câu hỏi mở 16 từ, câu mẫu 41 từ, ý 7 từ", (l) => {
      l.open_response.prompt.en = `${words(15)} why?`;
      l.open_response.sample_answer.en = words(41);
      l.open_response.points[0].text.en = words(7);
    }, ["open_response_words error /open_response/prompt/en", "open_response_words error /open_response/sample_answer/en", "open_response_point_words warning /open_response/points/0/text/en"]],
  ];
  for (const [name, change, expected] of cases) {
    test(name, () => assert.deepEqual(codes(ageIssues([edit(change)])), expected));
  }

  test("Tổng kết (pm chốt lượt 2 (f)): bài không có explore_groups ghép ý chính với câu đầu mỗi đoạn đọc", () => {
    assert.equal(leadSentence("  Earth spins around its axis. It goes through the Poles. "), "Earth spins around its axis.");
    assert.equal(leadSentence("Wow! The Sun is a star."), "Wow!");
    assert.equal(leadSentence("Is it 2.5 times bigger? Yes."), "Is it 2.5 times bigger?");
    assert.equal(leadSentence("No full stop here"), "No full stop here");
    const groups = recapGroups(lessonJson as AgeDoc["data"]);
    const paragraphs = lessonJson.learn[0].paragraphs as { key: string; text: { en: string } }[];
    assert.deepEqual(groups.map((entry) => entry.key), paragraphs.map((p) => p.key));
    assert.deepEqual(groups.map((entry) => entry.group), paragraphs.map((p) => ({ label: "", sentence: leadSentence(p.text.en) })));
  });

  test("chữ cấm so cả từ: núi lửa, cồn cát, đèn pin, dao động không phải chữ cấm; lửa, bật lửa, fire là chữ cấm", () => {
    const banned = { en: ["fire", "candle"], vi: ["lửa", "dao", "cồn", "bật lửa"] };
    const exceptions = { en: [], vi: ["núi lửa", "cồn cát", "dao động"] };
    assert.deepEqual(bannedIn("Mô hình núi lửa trên cồn cát, đèn pin, dao động", banned, exceptions, "vi"), []);
    assert.deepEqual(bannedIn("Không dùng bật lửa", banned, exceptions, "vi"), ["lửa", "bật lửa"]);
    assert.deepEqual(bannedIn("A campfire, then a FIRE drill", banned, exceptions, "en"), ["fire"]);
    // dev lượt 2 (02/12): gạch nối nối từ, "xăng-ti-mét" không phải "xăng"; chữ cấm đứng riêng vẫn bắt.
    assert.deepEqual(bannedIn("ba mươi xăng-ti-mét", { en: [], vi: ["xăng"] }, exceptions, "vi"), []);
    assert.deepEqual(bannedIn("đổ xăng - nguy hiểm", { en: [], vi: ["xăng"] }, exceptions, "vi"), ["xăng"]);
  });

  test("hình: thiếu hình đoạn, lựa chọn, bước, câu hỏi mở là image_missing (cảnh báo); có trong image_required thì age_image_required (lỗi)", () => {
    const bare = edit((l) => {
      delete l.learn[0].paragraphs[1].image;
      delete l.learn[0].stop_and_think.options[0].image;
      delete l.experiment.predict.options[1].image;
      delete l.experiment.steps[2].image;
      delete l.open_response.image;
    });
    const missing = (issues: Issue[]) => issues.filter((issue) => issue.code === "image_missing" || issue.code === "age_image_required").map((issue) => `${issue.code} ${issue.pointer}`);
    const expected = ["/learn/0/paragraphs/1", "/learn/0/stop_and_think/options/0", "/experiment/steps/2", "/experiment/predict/options/1", "/open_response"];
    assert.deepEqual(missing(ageIssues([bare])).filter((line) => !/ \/(warmup|quiz)\//.test(line)), expected.map((pointer) => `image_missing ${pointer}`));
    const strict = structuredClone(rules) as Record<string, any>;
    strict.scientist.authoring.image_required = ["read_paragraph", "read_choice", "experiment_choice", "experiment_step", "open_question"];
    assert.deepEqual(missing(ageIssues([bare], { rules: strict as Rules })).filter((line) => !/ \/(warmup|quiz)\//.test(line)), expected.map((pointer) => `age_image_required ${pointer}`));
  });

  test("experiment_topic_count: 0 trên 3 bài, 3 trên 3 bài (tối đa 1); 1 trên 3 bài thì sạch", () => {
    const lesson = (n: number, withExperiment: boolean) => {
      const copy = structuredClone(lessonJson);
      copy.id = `5c1e0101-0000-4000-8000-00000000010${n}`;
      copy.order = n;
      copy.slug = `bai-${n}`;
      if (!withExperiment) delete copy.experiment;
      return copy;
    };
    const topicCodes = (flags: boolean[]) => ageIssues(flags.map((flag, i) => lesson(i + 1, flag))).filter((issue) => issue.code === "experiment_topic_count").map((issue) => issue.message);
    assert.match(topicCodes([false, false, false])[0]!, /có 0 bài có ## Thí nghiệm trên 3 bài; nhóm scientist cần ít nhất 1/);
    assert.match(topicCodes([true, true, true])[0]!, /có 3 bài .* tối đa 1/);
    assert.deepEqual(topicCodes([true, false, false]), []);
    assert.deepEqual(topicCodes([true, true, false, false]), [], "4 bài: tối đa 2");
  });

  test("lesson_block_age_group: ba block trong chủ đề Discoverer là cảnh báo, không kiểm luật Scientist", () => {
    const topic = { ...topicJson, age_group: "discoverer" };
    assert.deepEqual(codes(ageIssues([lessonJson], { topic })), [
      "lesson_block_age_group warning /learn/0/type",
      "lesson_block_age_group warning /experiment/type",
      "lesson_block_age_group warning /open_response/type",
    ]);
  });
});

describe("tts theo đoạn, build xuất block mới (cache giả)", () => {
  test("Spoken của bài có từng đoạn (EN + VI), câu Dừng lại nghĩ, mục tiêu, bước, việc người lớn, câu hỏi mở, gợi ý, câu mẫu, ý chấm: tts làm một clip mỗi chuỗi", () => {
    const pointers = collectSpoken("lesson", lessonJson).map((ref) => ref.pointer);
    for (const pointer of [
      "/learn/0/paragraphs/0/text", "/learn/0/paragraphs/3/text", "/learn/0/paragraphs/2/fact", "/learn/0/stop_and_think/question", "/learn/0/stop_and_think/options/0/label",
      "/experiment/title", "/experiment/goal", "/experiment/safety", "/experiment/materials/0/label", "/experiment/predict/question", "/experiment/predict/options/1/label",
      "/experiment/steps/0/text", "/experiment/steps/1/adult", "/experiment/observe/question", "/experiment/explanation",
      "/open_response/prompt", "/open_response/hints/0", "/open_response/hints/1", "/open_response/sample_answer", "/open_response/points/2/text",
    ]) assert.ok(pointers.includes(pointer), pointer);
    // Text is read without the bold marks.
    for (const ref of collectSpoken("lesson", lessonJson)) assert.doesNotMatch(ref.node.en, /\*\*|\{[a-z_]+\}/, ref.pointer);
  });

  test("build: --min-app-version 0.4.0 ra gói có read_passage, experiment, open_response (không brief); 0.3.0 thì dừng ở format_not_rendered", () => {
    const root = path.join(scratch, "build");
    const inDir = path.join(root, "in", "an-uong-lanh-manh");
    const cacheDir = path.join(root, "cache");
    const noImages = path.join(root, "no-images");
    mkdirSync(inDir, { recursive: true });
    mkdirSync(path.join(cacheDir, "en"), { recursive: true });
    mkdirSync(path.join(cacheDir, "vi"), { recursive: true });
    mkdirSync(noImages, { recursive: true });
    const clips: Record<string, object> = {};
    const files: string[] = [];
    for (const [name, data] of [["topic.json", topicJson], ["01-thuc-an-cho-ta-nhung-gi.json", lessonJson]] as const) {
      const copy = structuredClone(data);
      for (const { node } of collectSpoken(copy.kind, copy)) {
        node.audio = {};
        for (const lang of ["en", "vi"] as const) {
          const bytes = Buffer.from(`fake m4a ${lang}: ${node[lang]}`);
          const key = sha(`key ${lang}: ${node[lang]}`);
          writeFileSync(path.join(cacheDir, lang, `${key}.m4a`), bytes);
          clips[key] = { lang, file: `${lang}/${key}.m4a`, sha256: sha(bytes), bytes: bytes.length, duration_ms: 1000, text: node[lang], engine: "fake", model: "fake", voice: "fake", speed: 1, created_at: "2026-12-02T00:00:00.000Z" };
          node.audio[lang] = sha(bytes);
        }
      }
      const file = path.join(inDir, name);
      writeFileSync(file, `${JSON.stringify(copy, null, 2)}\n`);
      files.push(file);
    }
    writeFileSync(path.join(cacheDir, "index.json"), `${JSON.stringify({ format: CACHE_FORMAT, clips }, null, 2)}\n`);
    const build = (out: string, version: string) =>
      spawnSync(process.execPath, [cli, "build", ...files, "--out", out, "--cache", cacheDir, "--rules", rulesFile, "--min-app-version", version, "--images", noImages, "--image-cache", noImages, "--audio-format", "m4a"], { encoding: "utf8" });

    const old = build(path.join(root, "pack-old"), "0.3.0");
    assert.equal(old.status, 1, old.stdout);
    assert.match(old.stderr, /\/learn\/0\/type \[format_not_rendered\] read_passage chưa hiện được ở app 0\.3\.0/);
    assert.match(old.stderr, /\/experiment\/type \[format_not_rendered\]/);
    assert.match(old.stderr, /\/open_response\/type \[format_not_rendered\]/);

    const out = path.join(root, "pack");
    const run = build(out, "0.4.0");
    assert.equal(run.status, 0, run.stderr);
    const manifest = JSON.parse(readFileSync(path.join(out, "catalog/v1/manifest.json"), "utf8"));
    assert.equal(manifest.topics[0].min_app_version, "0.4.0");
    assert.equal(manifest.rules.scientist.xp_open_response, 10);
    const packText = readFileSync(path.join(out, manifest.topics[0].path), "utf8");
    assert.doesNotMatch(packText, /"brief"/);
    const lesson = JSON.parse(packText).lessons[0];
    assert.equal(lesson.learn[0].type, "read_passage");
    assert.deepEqual(lesson.learn[0].paragraphs[0].terms, lessonJson.learn[0].paragraphs[0].terms);
    assert.ok(lesson.learn[0].paragraphs[0].text.audio.en && lesson.learn[0].paragraphs[0].text.audio.vi, "clip EN + VI theo đoạn");
    assert.equal(lesson.experiment.type, "home_experiment");
    assert.equal(lesson.open_response.type, "open_response");
    assert.equal(lesson.open_response.dok, 3);
  });
});
