// SK-027: markdown -> JSON (`validate`, `import`, `ids` of content-cli).
// Fixtures: test/fixtures/markdown/ (valid/ = copy of lesson 1, expected.json = one-error cases).
// These tests depend on content/ only through _topic.md and lesson 1 (SK-028): lessons 2, 3… may be
// added or be mid-edit without turning them red. When _topic.md or lesson 1 changes, regenerate
// (README "Markdown", Fixture): packages/content-schema fixtures by `import`, then
// `node scripts/make-invalid-fixtures.mjs` there, then the copy in test/fixtures/markdown/valid.
// SK-062 (20/11): the topic and lesson 1 are archived in content/ (`archived: true`); the fixtures keep
// `archived: false` (app tests need a lesson that shows), so that one line is the only allowed difference.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, mock, test } from "node:test";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { checkMarkdown, type MdReport } from "../src/markdown/check.ts";
import { runImport, runIds, runMarkdownValidate } from "../src/markdown/command.ts";
import { DIFFICULTY_KEYS, LEARN_TYPES, LEGACY_PLAY_TYPES, PLAY_TYPES, QUIZ_FORMATS_MD } from "../src/markdown/convert.ts";
import { formatMdIssue, MD_CODES, type MdIssue } from "../src/markdown/source.ts";
import { QUIZ_FORMATS } from "../src/validate/format-renderers.ts";
import { CLI_ROOT, LESSON_FILE, rulesFileWithoutLaterWarnings, rulesFileWithoutRubric, TOPIC_FILE } from "./helpers.ts";

const cli = path.join(CLI_ROOT, "src", "cli.ts");
const REPO = path.resolve(CLI_ROOT, "..", "..");
const CONTENT_TOPIC = path.join(REPO, "content", "discoverer", "an-uong-lanh-manh");
const FIXTURES = path.join(CLI_ROOT, "test", "fixtures", "markdown");
const VALID = path.join(FIXTURES, "valid");
const TOPIC_REL = "discoverer/an-uong-lanh-manh";
const LESSON_REL = `${TOPIC_REL}/01-thuc-an-cho-ta-nhung-gi.md`;
const SCHEMA_DIR = path.join(REPO, "packages", "content-schema", "schema");

type Edit = { file: string; replace?: [string, string]; cut?: [string, string]; write?: string; rename?: string };
type Expect = { file: string; line: number; pointer: string; code: string };
type Case = { name: string; description: string; edits: Edit[]; errors?: Expect[]; warnings?: Expect[]; message_includes?: string[] };
const EXPECTED: { cases: Case[]; warning_cases: Case[] } = JSON.parse(readFileSync(path.join(FIXTURES, "expected.json"), "utf8"));

let scratch: string;
before(() => {
  scratch = mkdtempSync(path.join(tmpdir(), "content-cli-md-"));
});
after(() => rmSync(scratch, { recursive: true, force: true }));

/** Copy of valid/ with the edits applied; returns the root (the content root of the run). */
function materialize(name: string, edits: Edit[] = []): string {
  const root = path.join(scratch, name);
  rmSync(root, { recursive: true, force: true });
  cpSync(VALID, root, { recursive: true });
  for (const edit of edits) {
    const file = path.join(root, edit.file);
    if (edit.write !== undefined) {
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, edit.write);
      continue;
    }
    if (edit.rename !== undefined) {
      renameSync(file, path.join(root, edit.rename));
      continue;
    }
    const text = readFileSync(file, "utf8");
    if (edit.replace) {
      const [find, replacement] = edit.replace;
      assert.equal(text.split(find).length - 1, 1, `${name}: "${find.slice(0, 40)}…" phải có đúng một lần trong ${edit.file}`);
      writeFileSync(file, text.replace(find, () => replacement));
    }
    if (edit.cut) {
      const [from, to] = edit.cut;
      const start = text.indexOf(from);
      const end = text.indexOf(to, start);
      assert.ok(start !== -1 && end !== -1, `${name}: không thấy đoạn cần cắt`);
      writeFileSync(file, text.slice(0, start) + text.slice(end));
    }
  }
  return root;
}

const relativeTo = (root: string) => (file: string) => path.relative(root, file);
function check(root: string, inputs: string[] = [TOPIC_REL]): Extract<MdReport, { ok: true }> {
  const report = checkMarkdown({
    inputs: inputs.map((input) => path.join(root, input)),
    contentRoot: root,
    rulesFile: rulesFileWithoutLaterWarnings(),
    minAppVersion: "0.1.0",
    display: relativeTo(root),
    idsCommand: (file) => `ids ${file}`,
  });
  assert.ok(report.ok, JSON.stringify(report));
  return report;
}
const brief = ({ file, line, pointer, code }: MdIssue): Expect => ({ file, line, pointer: pointer === "" ? "/" : pointer, code });
const errorsOf = (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.severity === "error");
const warningsOf = (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.severity === "warning");
/** Runs a command function with console.log / console.error silenced; returns exit code and output. */
function quiet(run: () => number): { status: number; out: string } {
  const lines: string[] = [];
  const log = mock.method(console, "log", (...args: unknown[]) => lines.push(args.join(" ")));
  const error = mock.method(console, "error", (...args: unknown[]) => lines.push(args.join(" ")));
  try {
    return { status: run(), out: lines.join("\n") };
  } finally {
    log.mock.restore();
    error.mock.restore();
  }
}
const mdOptions = (root: string, inputs: string[]) => ({
  inputs: inputs.map((input) => path.join(root, input)),
  contentRoot: root,
  rulesFile: rulesFileWithoutLaterWarnings(),
  minAppVersion: "0.1.0",
  cwd: root,
  display: relativeTo(root),
});
const listAll = (dir: string): string[] =>
  existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name)) : [];
/** A file of content/ as the fixtures hold it: `archived: true` (SK-062) read as `archived: false`. */
const unarchived = (text: string) => text.replace(/^archived: true$/m, "archived: false");
const contentFile = (name: string) => unarchived(readFileSync(path.join(CONTENT_TOPIC, name), "utf8"));

/** _topic.md + lesson 1 of content/, copied alone into <scratch>/<name>/discoverer/an-uong-lanh-manh/ (content root <scratch>/<name>). */
function lesson1FromContent(name: string): string {
  const root = path.join(scratch, name);
  const dir = path.join(root, TOPIC_REL);
  rmSync(root, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const file of ["_topic.md", "01-thuc-an-cho-ta-nhung-gi.md"]) writeFileSync(path.join(dir, file), contentFile(file));
  return root;
}

/** B3: messages use markdown names, never JSON ones. */
const JSON_WORDS = /misconception_id|topic_id|prerequisite_topic_ids|lesson_id|phần tử|\/(options|bank|items|groups|quiz|warmup|learn|vocab)\/\d/;

describe("bài 1: markdown -> JSON khớp fixture (A1, A2)", () => {
  test("content/ bài 1 ra đúng từng byte hai fixture của packages/content-schema (A1; _topic.md và bài 1 chép riêng, bài khác không ảnh hưởng)", () => {
    const root = lesson1FromContent("a1");
    const report = checkMarkdown({
      inputs: [path.join(root, TOPIC_REL)],
      contentRoot: root,
      // SK-166: rubric_* errors off here; the copy of lesson 1 loses `archived` and has no "Câu hỏi trục" line.
      rulesFile: rulesFileWithoutLaterWarnings(),
      minAppVersion: "0.1.0",
      display: (file) => file,
      idsCommand: (file) => file,
    });
    assert.ok(report.ok);
    assert.deepEqual(errorsOf(report), []);
    const [topic] = report.topics;
    assert.equal(topic!.lessons.length, 1);
    assert.equal(`${JSON.stringify(topic!.topic.data, null, 2)}\n`, readFileSync(TOPIC_FILE, "utf8"), "topic.json");
    assert.equal(`${JSON.stringify(topic!.lessons[0]!.data, null, 2)}\n`, readFileSync(LESSON_FILE, "utf8"), "01-thuc-an-cho-ta-nhung-gi.json");
  });

  test("bản chép trong test/fixtures/markdown/valid trùng content/ (sinh lại khi bài 1 đổi; khác duy nhất dòng archived, SK-062)", () => {
    for (const name of ["_topic.md", "01-thuc-an-cho-ta-nhung-gi.md"]) {
      assert.equal(readFileSync(path.join(VALID, TOPIC_REL, name), "utf8"), contentFile(name), name);
    }
  });

  // SK-078: the fixture keeps its ### tray (build_tray): read, dropped from the JSON, one play_legacy_tray.
  test("validate: 0 lỗi; cảnh báo md_needs_check mỗi file một dòng (5 dòng ở bài, 2 ở _topic.md) và một play_legacy_tray", () => {
    const report = check(materialize("valid"));
    assert.deepEqual(errorsOf(report), []);
    assert.deepEqual(warningsOf(report).map(brief), [
      { file: `${TOPIC_REL}/_topic.md`, line: 46, pointer: "/", code: "md_needs_check" },
      { file: LESSON_REL, line: 41, pointer: "/", code: "md_needs_check" },
      { file: LESSON_REL, line: 179, pointer: "/play/type", code: "play_legacy_tray" },
    ]);
    assert.match(warningsOf(report)[0]!.message, /2 dòng \[CẦN KIỂM\] \(dòng 46, 55\)/);
    assert.match(warningsOf(report)[1]!.message, /5 dòng \[CẦN KIỂM\] \(dòng 41, 74, 162, 463, 643\)/);
  });

  test("SK-062: bài lưu kho không có md_needs_check; chủ đề lưu kho thì cả _topic.md và bài; lỗi vẫn báo như cũ", () => {
    const archive = (file: string): Edit => ({ file, replace: ["\narchived: false\n", "\narchived: true\n"] });
    const lessonOnly = check(materialize("archived-lesson", [archive(LESSON_REL)]));
    assert.deepEqual(errorsOf(lessonOnly), []);
    assert.deepEqual(warningsOf(lessonOnly).map(brief), [{ file: `${TOPIC_REL}/_topic.md`, line: 46, pointer: "/", code: "md_needs_check" }]);

    const wholeTopic = check(materialize("archived-topic", [archive(`${TOPIC_REL}/_topic.md`)]));
    assert.deepEqual(errorsOf(wholeTopic), []);
    assert.deepEqual(warningsOf(wholeTopic), []);

    // A broken archived lesson still fails: only the finishing warning is skipped.
    const broken = check(materialize("archived-broken", [archive(LESSON_REL), { file: LESSON_REL, replace: ["### q1\nid: 1462983f-bd03-44ee-a91b-65b4ee731e51\nformat: single_choice\n", "### q1\nid: 1462983f-bd03-44ee-a91b-65b4ee731e51\nformat: single_choise\n"] }]));
    assert.deepEqual(errorsOf(broken).map((issue) => issue.code), ["md_unknown_format"]);
  });

  test("CLI import (spawn): exit 0, ghi <age_group>/<slug>/topic.json + 01-….json trùng fixture, in lệnh tts/build tiếp theo", () => {
    const root = lesson1FromContent("cli-import-src");
    const out = path.join(scratch, "cli-import");
    const result = spawnSync(process.execPath, [cli, "import", path.join(root, TOPIC_REL), "--out", out, "--rules", rulesFileWithoutLaterWarnings()], { cwd: CLI_ROOT, encoding: "utf8", env: { ...process.env, INIT_CWD: CLI_ROOT } });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.deepEqual(readdirSync(path.join(out, "discoverer", "an-uong-lanh-manh")).sort(), ["01-thuc-an-cho-ta-nhung-gi.json", "topic.json"]);
    assert.deepEqual(readFileSync(path.join(out, "discoverer", "an-uong-lanh-manh", "topic.json")), readFileSync(TOPIC_FILE));
    assert.deepEqual(readFileSync(path.join(out, "discoverer", "an-uong-lanh-manh", "01-thuc-an-cho-ta-nhung-gi.json")), readFileSync(LESSON_FILE));
    assert.match(result.stdout, /run tts -- .* --lang en --out /);
    assert.match(result.stdout, /run tts -- .* --lang vi --out /);
    assert.match(result.stdout, /run build -- /);
  });

  test("file BOM + CRLF ra cùng JSON", () => {
    const root = materialize("crlf");
    for (const name of ["_topic.md", "01-thuc-an-cho-ta-nhung-gi.md"]) {
      const file = path.join(root, TOPIC_REL, name);
      writeFileSync(file, `﻿${readFileSync(file, "utf8").replace(/\n/g, "\r\n")}`);
    }
    const report = check(root);
    assert.deepEqual(errorsOf(report), []);
    assert.equal(`${JSON.stringify(report.topics[0]!.lessons[0]!.data, null, 2)}\n`, readFileSync(LESSON_FILE, "utf8"));
  });
});

describe("một lỗi, một dòng (B1, B3)", () => {
  test("có đủ 21 ca của tiêu chí B1 (12 và 18 mỗi ca hai biến thể)", () => {
    const numbers = new Set(EXPECTED.cases.map((row) => Number(row.name.slice(0, 2))));
    for (let n = 1; n <= 21; n++) assert.ok(numbers.has(n), `thiếu ca ${n}`);
  });

  for (const row of EXPECTED.cases) {
    test(`${row.name}: ${row.description}`, () => {
      const root = materialize(row.name, row.edits);
      const report = check(root);
      const errors = errorsOf(report);
      assert.deepEqual(errors.map(brief), row.errors, errors.map(formatMdIssue).join("\n"));
      for (const error of errors) {
        assert.doesNotMatch(error.message, JSON_WORDS, formatMdIssue(error));
        for (const part of row.message_includes ?? []) assert.ok(error.message.includes(part), `${part} / ${error.message}`);
      }
      // import on the same files writes nothing and exits 1.
      const out = path.join(scratch, `${row.name}-out`);
      const result = quiet(() => runImport({ ...mdOptions(root, [TOPIC_REL]), out }));
      assert.equal(result.status, 1, result.out);
      assert.deepEqual(listAll(out), []);
    });
  }

  for (const row of EXPECTED.warning_cases) {
    test(`${row.name}: ${row.description}`, () => {
      const report = check(materialize(row.name, row.edits));
      assert.deepEqual(errorsOf(report), []);
      // SK-078: play_legacy_tray of the fixture's ### tray is checked in "validate: 0 lỗi" above.
      const warnings = warningsOf(report).filter((issue) => issue.code !== "md_needs_check" && issue.code !== "play_legacy_tray");
      assert.deepEqual(warnings.map(brief), row.warnings);
    });
  }

  test("lỗi in trước cảnh báo; theo file (topic trước) rồi theo dòng; dòng có dạng <file>:<dòng> <pointer> [<mã>]", () => {
    const root = materialize("order", [
      { file: LESSON_REL, replace: ["#### option q1_orange\ncorrect: true\n", "#### option q1_orange\ncorrect: yes\n"] },
      { file: `${TOPIC_REL}/_topic.md`, replace: ["is_free: true\n", "is_free: yes\n"] },
      { file: LESSON_REL, replace: ["answers: q2_nutrients\n", "answers: [q2_nutrients]\n"] },
    ]);
    const lines = check(root).issues.map(formatMdIssue);
    assert.match(lines[0]!, /^discoverer\/an-uong-lanh-manh\/_topic\.md:15 \/is_free \[md_bad_value\] /);
    assert.match(lines[1]!, /^discoverer\/an-uong-lanh-manh\/01-thuc-an-cho-ta-nhung-gi\.md:306 \/quiz\/0\/options\/0\/correct \[md_bad_value\] /);
    assert.match(lines[2]!, /01-thuc-an-cho-ta-nhung-gi\.md:338 \/quiz\/1\/answers \[md_bad_value\] /);
    assert.match(lines[3]!, /_topic\.md:46 \/ \[md_needs_check\] cảnh báo: /);
    assert.match(lines[4]!, /01-thuc-an-cho-ta-nhung-gi\.md:41 \/ \[md_needs_check\] cảnh báo: /);
  });

  test("bảng mã md_*: mọi mã có mức; mọi mã các ca dùng đều có trong bảng (hoặc schema, age_*)", () => {
    for (const row of [...EXPECTED.cases, ...EXPECTED.warning_cases]) {
      for (const expected of [...(row.errors ?? []), ...(row.warnings ?? [])]) {
        assert.ok(expected.code in MD_CODES || expected.code === "schema" || expected.code.startsWith("age_"), expected.code);
      }
    }
  });
});

describe("id (C1, C2)", () => {
  const LESSON_ID = "id: 4b11eb40-9a47-4e5e-b4b5-bea60264ded3\n";
  const Q3_ID = "id: b06b6e26-f1b1-412e-b110-78e00e3d510f\n";
  const MISCONCEPTION_ID = "id: 93c51bb0-1d45-45df-99c5-a0397967fe10\n";
  const blank: Edit[] = [
    { file: LESSON_REL, replace: [LESSON_ID, "id:\n"] },
    { file: LESSON_REL, replace: [Q3_ID, "id:\n"] },
    { file: `${TOPIC_REL}/_topic.md`, replace: [MISCONCEPTION_ID, "id:\n"] },
  ];

  test("C1: ids điền đúng 3 dòng trống (CRLF giữ CRLF), UUID v4 không trùng; chạy lần hai không đổi gì", () => {
    const root = materialize("ids", blank);
    const lessonFile = path.join(root, LESSON_REL);
    writeFileSync(lessonFile, readFileSync(lessonFile, "utf8").replace(/\n/g, "\r\n"));
    const before = Object.fromEntries(listAll(root).map((file) => [file, readFileSync(file, "utf8")]));
    const first = quiet(() => runIds(mdOptions(root, [TOPIC_REL])));
    assert.equal(first.status, 0, first.out);
    const printed = first.out.split("\n").filter((line) => /:\d+ [0-9a-f-]{36}$/.test(line));
    assert.deepEqual(printed.map((line) => line.replace(/ .*$/, "")), [`${TOPIC_REL}/_topic.md:33`, `${LESSON_REL}:2`, `${LESSON_REL}:375`]);
    const uuids = printed.map((line) => line.split(" ")[1]!);
    for (const uuid of uuids) assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    const allIds = Object.values(before).join("\n").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) ?? [];
    assert.equal(new Set([...uuids, ...allIds]).size, uuids.length + new Set(allIds).size);
    // Exactly the 3 lines changed, nothing else.
    for (const [file, text] of Object.entries(before)) {
      const now = readFileSync(file, "utf8");
      const a = text.split(/(?<=\n)/);
      const b = now.split(/(?<=\n)/);
      assert.equal(a.length, b.length, file);
      const changed = a.flatMap((line, i) => (line === b[i] ? [] : [i + 1]));
      const expected = file.endsWith("_topic.md") ? [33] : file.endsWith("01-thuc-an-cho-ta-nhung-gi.md") ? [2, 375] : [];
      assert.deepEqual(changed, expected, file);
      for (const n of changed) assert.match(b[n - 1]!, file.endsWith(".md") && file === lessonFile ? /^id: [0-9a-f-]{36}\r\n$/ : /^id: [0-9a-f-]{36}\n$/);
    }
    const afterFirst = listAll(root).map((file) => readFileSync(file, "utf8"));
    const second = quiet(() => runIds(mdOptions(root, [TOPIC_REL])));
    assert.match(second.out, /ids: 0 id mới/);
    assert.deepEqual(listAll(root).map((file) => readFileSync(file, "utf8")), afterFirst);
    // And the files validate again.
    assert.deepEqual(errorsOf(check(root)), []);
  });

  test("ids: chỗ không có dòng id: thì thêm ngay dưới ### (và dưới --- mở); bài lẻ thì không đụng _topic.md", () => {
    const root = materialize("ids-absent", [
      { file: LESSON_REL, replace: [LESSON_ID, ""] },
      { file: LESSON_REL, replace: [Q3_ID, ""] },
      { file: `${TOPIC_REL}/_topic.md`, replace: [MISCONCEPTION_ID, "id:\n"] },
    ]);
    const report = check(root);
    assert.deepEqual(errorsOf(report).map(brief), [
      { file: `${TOPIC_REL}/_topic.md`, line: 33, pointer: "/misconceptions/0/id", code: "md_id_missing" },
      { file: LESSON_REL, line: 1, pointer: "/id", code: "md_id_missing" },
    ]);
    const topicBefore = readFileSync(path.join(root, TOPIC_REL, "_topic.md"), "utf8");
    const result = quiet(() => runIds(mdOptions(root, [LESSON_REL])));
    assert.match(result.out, /ids: 2 id mới trong 1 file/);
    assert.equal(readFileSync(path.join(root, TOPIC_REL, "_topic.md"), "utf8"), topicBefore);
    const lines = readFileSync(path.join(root, LESSON_REL), "utf8").split("\n");
    assert.equal(lines[0], "---");
    assert.match(lines[1]!, /^id: [0-9a-f-]{36}$/);
    assert.equal(lines[373], "### q3");
    assert.match(lines[374]!, /^id: [0-9a-f-]{36}$/);
  });

  test("ids không chèn id vào tiêu đề sai cấp hay khối chưa rõ loại; in rõ dòng bỏ qua (nghiệm thu L2)", () => {
    const cases: [string, Edit, RegExp][] = [
      ["ids-extra-hash", { file: LESSON_REL, replace: ["### q2\nid: aeb7debc-28ed-4fd8-a192-8a9e5a581455\n", "#### q2\n"] }, /:329 bỏ qua "#### q2": tiêu đề sai cấp/],
      ["ids-missing-hash", { file: LESSON_REL, replace: ["#### option q1_rice\n", "### option q1_rice\n"] }, /:313 bỏ qua "### option q1_rice": tiêu đề sai cấp/],
      ["ids-unknown-block", { file: LESSON_REL, replace: ["## Từ vựng\n", "### q7\nprompt.en: a\n\n## Từ vựng\n"] }, /:540 bỏ qua "### q7": chưa có dòng "id:"/],
    ];
    for (const [name, edit, note] of cases) {
      const root = materialize(name, [edit]);
      const before = listAll(root).map((file) => readFileSync(file, "utf8"));
      const result = quiet(() => runIds(mdOptions(root, [TOPIC_REL])));
      assert.equal(result.status, 0, result.out);
      assert.match(result.out, note, name);
      assert.match(result.out, /ids: 0 id mới .* bỏ qua 1 khối/, name);
      assert.deepEqual(listAll(root).map((file) => readFileSync(file, "utf8")), before, `${name}: không file nào đổi`);
      // validate: one line for the heading / block, no md_id_missing next to it.
      assert.equal(errorsOf(check(root)).length, 1, name);
    }
  });

  test("C2: id trống ở cả hai file + một lỗi nội dung: mỗi file một dòng md_id_missing, lỗi nội dung vẫn hiện; import exit 1, không ghi", () => {
    const root = materialize("c2", [...blank, { file: LESSON_REL, replace: ["#### option q1_rice\ncorrect: false\nlabel.en: rice\nlabel.vi: cơm\n", "#### option q1_rice\ncorrect: false\nlabel.en: rice\n"] }]);
    const report = check(root);
    assert.deepEqual(errorsOf(report).map(brief), [
      { file: `${TOPIC_REL}/_topic.md`, line: 33, pointer: "/misconceptions/0/id", code: "md_id_missing" },
      { file: LESSON_REL, line: 2, pointer: "/id", code: "md_id_missing" },
      { file: LESSON_REL, line: 315, pointer: "/quiz/0/options/1/label/vi", code: "schema" },
    ]);
    assert.match(errorsOf(report)[1]!.message, /và 1 chỗ nữa ở dòng 374/);
    const out = path.join(scratch, "c2-out");
    const result = quiet(() => runImport({ ...mdOptions(root, [TOPIC_REL]), out }));
    assert.equal(result.status, 1);
    assert.deepEqual(listAll(out), []);
  });
});

describe("gọi lệnh (D2) và không nạp tts (D1)", () => {
  const run = (args: string[], options: { cwd?: string; preload?: string } = {}) => {
    const result = spawnSync(process.execPath, [...(options.preload ? ["--import", options.preload] : []), cli, ...args], {
      cwd: options.cwd ?? CLI_ROOT,
      encoding: "utf8",
      env: { ...process.env, INIT_CWD: options.cwd ?? CLI_ROOT },
    });
    return { status: result.status, out: result.stdout, err: result.stderr };
  };

  test("trộn .md với .json: exit 2; import/ids nhận .json: exit 2", () => {
    const result = run(["validate", path.join(VALID, LESSON_REL), TOPIC_FILE]);
    assert.equal(result.status, 2, result.out + result.err);
    assert.match(result.err, /Không trộn file \.json/);
    assert.equal(run(["import", TOPIC_FILE]).status, 2);
    assert.equal(run(["ids", TOPIC_FILE]).status, 2);
  });

  test("thư mục không có _topic.md: exit 2 (có .json thì nhắc đưa từng file); đường dẫn không có: exit 1 như validate JSON", () => {
    const result = run(["validate", path.dirname(TOPIC_FILE)]);
    assert.equal(result.status, 2);
    assert.match(result.err, /không có thư mục chủ đề nào .*đưa từng file \.json/);
    const missing = run(["validate", path.join(scratch, "khong-co.md")]);
    assert.equal(missing.status, 1);
    assert.match(missing.out, /khong-co\.md \/ không tìm thấy file/);
    const lonely = path.join(scratch, "lonely");
    mkdirSync(lonely, { recursive: true });
    writeFileSync(path.join(lonely, "01-bai.md"), "---\n---\n");
    assert.equal(run(["validate", path.join(lonely, "01-bai.md")]).status, 2);
  });

  test("validate JSON giữ nguyên hành vi (exit 0, không có dòng nào có [)", () => {
    const result = run(["validate", TOPIC_FILE, LESSON_FILE, "--rules", rulesFileWithoutLaterWarnings()]);
    assert.equal(result.status, 0);
    assert.match(result.out, /nhóm discoverer · 0 lỗi · 0 cảnh báo/);
  });

  test("validate, import, ids không nạp module nào của src/tts; tts --help thì có", () => {
    const hook = `data:text/javascript,${encodeURIComponent(
      'import { registerHooks } from "node:module"; registerHooks({ resolve(specifier, context, next) { const result = next(specifier, context); if (result.url.includes("/src/tts/") || result.url.includes("kokoro") || result.url.includes("transformers")) process.stderr.write("LOADED " + result.url + "\\n"); return result; } });',
    )}`;
    const root = materialize("d1");
    const out = path.join(scratch, "d1-out");
    for (const args of [["validate", path.join(root, TOPIC_REL), "--rules", rulesFileWithoutLaterWarnings()], ["import", path.join(root, TOPIC_REL), "--out", out, "--rules", rulesFileWithoutLaterWarnings()], ["ids", path.join(root, TOPIC_REL)]]) {
      const result = run(args, { preload: hook });
      assert.equal(result.status, 0, result.out + result.err);
      assert.doesNotMatch(result.err, /LOADED/, `${args[0]}: ${result.err}`);
    }
    assert.match(run(["tts", "--help"], { preload: hook }).err, /LOADED .*\/src\/tts\//);
  });

  test("README: lệnh cho biên tập chạy từ gốc repo với đường dẫn tương đối", () => {
    // Lesson 1 only (its _topic.md comes along): other lessons of content/ do not decide this test.
    const result = run(["validate", path.relative(REPO, path.join(CONTENT_TOPIC, "01-thuc-an-cho-ta-nhung-gi.md"))], { cwd: REPO });
    assert.equal(result.status, 0, result.out + result.err);
    // SK-062: this lesson is archived, so its [CẦN KIỂM] lines are no longer reported (md_needs_check);
    // the summary line still shows the paths relative to the repo root.
    assert.match(result.out, /^validate: 2 file markdown \(1 topic, 1 bài\) · nhóm discoverer · 0 lỗi · .* · gốc nội dung content · /m);
    assert.ok(!result.out.includes(REPO), result.out);
    const readme = readFileSync(path.join(CLI_ROOT, "README.md"), "utf8");
    assert.ok(readme.includes("npm --prefix tools/content-cli run validate -- content/discoverer/an-uong-lanh-manh"));
    for (const code of Object.keys(MD_CODES)) assert.ok(readme.includes(`\`${code}\``), `README thiếu ${code}`);
  });

  // Ceiling 8 s (SK-166 11/12: content/ is now 273 files, the run took 4,1 s with only 0,9 s to spare, and the machine is often busy with builds or TTS; the test only catches a large slowdown). Was 5 s (tester, SK-123 06/12: content/ grew; the parallel suite measured 3,2-3,45 s, alone 2,95 s). Before: 3 s, not 2 s (SK-069: PM decided ahead, red twice on 27/11 at 2,08 s and 2,38 s with ~130 lessons).
  test("validate cả thư mục content/: chạy hết, dưới 8 giây (D5)", () => {
    const started = performance.now();
    const result = run(["validate", path.join(REPO, "content")]);
    const took = performance.now() - started;
    // A lesson being written may still have errors (exit 1); this test only times the run.
    assert.ok(result.status === 0 || result.status === 1, result.out + result.err);
    assert.match(result.out, /^validate: \d+ file markdown/m);
    assert.ok(took < 8000, `${took} ms`);
  });
});

describe("thứ tự khoá theo JSON Schema (quyết định 6)", () => {
  const schemas = Object.fromEntries(
    readdirSync(SCHEMA_DIR).filter((name) => name.endsWith(".schema.json")).map((name) => [name, JSON.parse(readFileSync(path.join(SCHEMA_DIR, name), "utf8"))]),
  );
  const props = (file: string, def: string) => Object.keys(schemas[file].$defs[def].properties);
  const merged = (file: string, base: string, def: string) => [...new Set([...props(file, base), ...props(file, def)])];
  const keysIn = (value: unknown) => Object.keys(value as object);
  const ordered = (keys: string[], order: string[]) => assert.deepEqual(keys, order.filter((key) => keys.includes(key)), `${keys.join(",")} theo ${order.join(",")}`);

  test("format và type của convert.ts đúng enum của content-schema", () => {
    assert.deepEqual([...QUIZ_FORMATS_MD].sort(), [...QUIZ_FORMATS].sort());
    assert.deepEqual([...LEARN_TYPES], schemas["block.schema.json"].$defs.LearnBlock.properties.type.enum);
    // SK-078: build_tray is still read in markdown but no longer a schema type (never written to JSON).
    assert.deepEqual([...LEGACY_PLAY_TYPES], ["build_tray"]);
    assert.deepEqual([...PLAY_TYPES].filter((type) => !LEGACY_PLAY_TYPES.includes(type)), schemas["block.schema.json"].$defs.PlayBlock.properties.type.enum);
    assert.deepEqual([...DIFFICULTY_KEYS], props("topic.schema.json", "Difficulty"));
  });

  test("bài có order_sequence, picture_bar_chart, sentence_card và hình thẻ từ: khoá theo properties (option: key, label, correct, image như fixture)", () => {
    const q2 = /### q2\n[\s\S]*?(?=### q3\n)/;
    const q4 = /### q4\n[\s\S]*?(?=### q5\n)/;
    const root = materialize("orders");
    const file = path.join(root, LESSON_REL);
    let text = readFileSync(file, "utf8");
    text = text.replace(q2, `### q2\nid: aeb7debc-28ed-4fd8-a192-8a9e5a581455\nformat: order_sequence\nversion: 1\ndok: 1\nprompt.en: Put them in order\nprompt.vi: Xếp theo thứ tự\nhint.en: Start small.\nhint.vi: Bắt đầu từ nhỏ.\nexplanation_correct.en: Yes.\nexplanation_correct.vi: Đúng.\nexplanation_wrong.en: No.\nexplanation_wrong.vi: Chưa đúng.\nanswer: q2_seed, q2_sprout, q2_plant\n\n#### item q2_seed\nlabel.en: seed\nlabel.vi: hạt\nimage.brief: Hạt\nimage.alt.en: A seed\nimage.alt.vi: Hạt\n\n#### item q2_sprout\nlabel.en: sprout\nlabel.vi: mầm\n\n#### item q2_plant\nlabel.en: plant\nlabel.vi: cây\n\n`);
    text = text.replace(q4, `### q4\nid: 00bb56f5-6adc-4d54-b48a-5bbbbae20eab\nformat: picture_bar_chart\nversion: 1\ndok: 2\nprompt.en: Which fruit do most children like?\nprompt.vi: Quả nào nhiều bạn thích nhất?\nhint.en: Find the tallest bar.\nhint.vi: Tìm cột cao nhất.\nexplanation_correct.en: Mango.\nexplanation_correct.vi: Xoài.\nexplanation_wrong.en: It is mango.\nexplanation_wrong.vi: Là xoài.\nchart.title.en: Fruit we like\nchart.title.vi: Quả chúng mình thích\nchart.unit.en: children\nchart.unit.vi: bạn\n\n#### bar q4_bar_mango\nlabel.en: mango\nlabel.vi: xoài\nimage.brief: Quả xoài\nimage.alt.en: A mango\nimage.alt.vi: Quả xoài\nvalue: 7\n\n#### bar q4_bar_banana\nlabel.en: banana\nlabel.vi: chuối\nvalue: 3\n\n#### bar q4_bar_lime\nlabel.en: lime\nlabel.vi: chanh\nvalue: 1\n\n#### option q4_mango\ncorrect: true\nlabel.en: mango\nlabel.vi: xoài\n\n#### option q4_banana\ncorrect: false\nlabel.en: banana\nlabel.vi: chuối\n\n#### option q4_lime\ncorrect: false\nlabel.en: lime\nlabel.vi: chanh\n\n`);
    text = text.replace("#### bank w1_air\nlabel.en: air\nlabel.vi: không khí\n", "#### bank w1_air\nlabel.en: air\nlabel.vi: không khí\nimage.brief: Bọt khí trong cốc nước\nimage.alt.en: Air bubbles in water\nimage.alt.vi: Bọt khí trong nước\n");
    text = text.replace("\n## Chơi\n", "\n### bridge\nid: 0d6a1c55-8a7e-4c1f-9b55-1f2e3d4c5b6a\ntype: sentence_card\nversion: 1\nmin_app_version: 0.1.0\ntext.en: Vegetables give us vitamins.\ntext.vi: Rau cho ta vitamin.\nimage.brief: Rổ rau\nimage.alt.en: A basket of vegetables\nimage.alt.vi: Rổ rau\n\n## Chơi\n");
    writeFileSync(file, text);
    const report = check(root);
    assert.deepEqual(errorsOf(report).filter((issue) => issue.code !== "format_not_rendered"), []);
    const lesson = report.topics[0]!.lessons[0]!.data as any;
    const quizItem = (format: string) => merged("quiz-item.schema.json", "QuizBase", format);
    ordered(keysIn(lesson.quiz[1]), quizItem("OrderSequence"));
    ordered(keysIn(lesson.quiz[1].items[0]), props("quiz-item.schema.json", "SequenceItem"));
    ordered(keysIn(lesson.quiz[3]), quizItem("PictureBarChart"));
    ordered(keysIn(lesson.quiz[3].chart), props("quiz-item.schema.json", "BarChart"));
    ordered(keysIn(lesson.quiz[3].chart.bars[0]), props("quiz-item.schema.json", "Bar"));
    ordered(keysIn(lesson.quiz[3].chart.bars[0].image), props("common.schema.json", "Image"));
    ordered(keysIn(lesson.quiz[3].options[0]), ["key", "label", "correct", "image", "feedback"]);
    ordered(keysIn(lesson.learn[2]), merged("block.schema.json", "BlockBase", "SentenceCard"));
    ordered(keysIn(lesson.quiz[5]), quizItem("TrueFalse"));
    ordered(keysIn(lesson.quiz[5].labels), props("quiz-item.schema.json", "TrueFalseLabels"));
    ordered(keysIn(lesson.warmup[0]), quizItem("FillBlankBank"));
    ordered(keysIn(lesson.warmup[0].recall_from), props("quiz-item.schema.json", "RecallFromPriorKnowledge"));
    // SK-033: a bank word may carry an image, read like an option's image.
    ordered(keysIn(lesson.warmup[0].bank[0]), props("quiz-item.schema.json", "BankWord"));
    assert.deepEqual(lesson.warmup[0].bank[0].image, { alt: { en: "Air bubbles in water", vi: "Bọt khí trong nước" }, brief: "Bọt khí trong cốc nước" });
    assert.deepEqual(keysIn(lesson.warmup[0].bank[0]), ["key", "label", "image"]);
    assert.equal(lesson.warmup[0].bank[1].image, undefined);
    // SK-078: the fixture's ### tray is build_tray, read and dropped (key order of sort_into_groups: SK-071 tests).
    assert.equal(lesson.play, undefined);
    ordered(keysIn(lesson.learn[0]), merged("block.schema.json", "BlockBase", "ExploreGroups"));
    ordered(keysIn(lesson.learn[0].groups[0]), props("block.schema.json", "ExploreGroup"));
    ordered(keysIn(lesson.vocab[0]), props("vocab-term.schema.json", "VocabTerm"));
    ordered(keysIn(lesson.reward.collectible), props("collectible.schema.json", "Collectible"));
    ordered(keysIn(lesson), props("lesson.schema.json", "Lesson"));
    const topic = report.topics[0]!.topic.data as any;
    ordered(keysIn(topic), props("topic.schema.json", "Topic"));
    ordered(keysIn(topic.misconceptions[0]), props("topic.schema.json", "Misconception"));
    // The one exception: the schema lists image before correct.
    assert.deepEqual(props("quiz-item.schema.json", "ChoiceOption"), ["key", "label", "image", "correct", "feedback"]);
  });

  // SK-043 (dev 14/11): #### option i goes with #### bar i (content-schema refs.mjs), reported on the option's own lines.
  test("picture_bar_chart: #### option viết khác thứ tự #### bar, hoặc có hình → lỗi schema ở dòng của lựa chọn", () => {
    const q4 = /### q4\n[\s\S]*?(?=### q5\n)/;
    const root = materialize("bar-order");
    const file = path.join(root, LESSON_REL);
    const head = `### q4\nid: 00bb56f5-6adc-4d54-b48a-5bbbbae20eab\nformat: picture_bar_chart\nversion: 1\ndok: 2\nprompt.en: Which fruit do most children like?\nprompt.vi: Quả nào nhiều bạn thích nhất?\nhint.en: Find the tallest bar.\nhint.vi: Tìm cột cao nhất.\nexplanation_correct.en: Mango.\nexplanation_correct.vi: Xoài.\nexplanation_wrong.en: It is mango.\nexplanation_wrong.vi: Là xoài.\n\n`;
    const bars = `#### bar q4_bar_mango\nlabel.en: mango\nlabel.vi: xoài\nvalue: 7\n\n#### bar q4_bar_banana\nlabel.en: banana\nlabel.vi: chuối\nvalue: 3\n\n#### bar q4_bar_lime\nlabel.en: lime\nlabel.vi: chanh\nvalue: 1\n\n`;
    // Options in another order than bars; the right answer carries a picture.
    const options = `#### option q4_banana\ncorrect: false\nlabel.en: banana\nlabel.vi: chuối\n\n#### option q4_mango\ncorrect: true\nlabel.en: mango\nlabel.vi: xoài\nimage.brief: Quả xoài\nimage.alt.en: A mango\nimage.alt.vi: Quả xoài\n\n#### option q4_lime\ncorrect: false\nlabel.en: lime\nlabel.vi: chanh\n\n`;
    writeFileSync(file, readFileSync(file, "utf8").replace(q4, head + bars + options));
    const issues = errorsOf(check(root)).filter((issue) => issue.code !== "format_not_rendered");
    assert.deepEqual(
      issues.map((issue) => [issue.pointer, issue.code]),
      [
        ["/quiz/3/options/0/label/en", "schema"],
        ["/quiz/3/options/0/label/vi", "schema"],
        ["/quiz/3/options/1/label/en", "schema"],
        ["/quiz/3/options/1/label/vi", "schema"],
        ["/quiz/3/options/1/image", "schema"],
      ],
    );
    const lines = readFileSync(file, "utf8").split("\n");
    const lineOf = (text: string, after = 0) => lines.findIndex((line, i) => i >= after && line === text) + 1;
    const optionsStart = lineOf("#### option q4_banana");
    assert.equal(issues[0]!.line, lineOf("label.en: banana", optionsStart - 1));
    assert.match(issues[0]!.message, /cột 1 "q4_bar_mango"/);
  });

  test("validate (CLI) trên markdown in đúng dòng của runMarkdownValidate", () => {
    const root = materialize("cli-validate");
    const result = quiet(() => runMarkdownValidate(mdOptions(root, [TOPIC_REL])));
    assert.equal(result.status, 0, result.out);
    assert.match(result.out, /validate: 2 file markdown \(1 topic, 1 bài\) · nhóm discoverer · 0 lỗi · 3 cảnh báo/);
  });
});

// SK-044: `feedback.en/.vi` under a wrong #### option / #### bank, `feedback_true` / `feedback_false`
// on a true_false question (only the side the child can get wrong). Error cases: expected.json 36–39.
describe("SK-044 feedback cho lựa chọn sai", () => {
  const LESSON = LESSON_REL;
  const edits: Edit[] = [
    { file: LESSON, replace: ["#### option q1_rice\ncorrect: false\n", "#### option q1_rice\ncorrect: false\nfeedback.en: Rice gives us energy.\nfeedback.vi: Cơm cho ta năng lượng.\n"] },
    // #### bank q2_air already has feedback in lesson 1 since SK-047 (15/11): no edit needed for it.
    { file: LESSON, replace: ["answer: false\nhint.en: Think about what fat", "answer: false\nfeedback_true.en: A little fat keeps us warm.\nfeedback_true.vi: Một ít chất béo giữ ấm cơ thể.\nhint.en: Think about what fat"] },
  ];

  test("đọc thành Spoken ở đúng chỗ, khoá theo schema, không lỗi; câu không có feedback giữ nguyên", () => {
    const report = check(materialize("feedback-ok", edits));
    assert.deepEqual(errorsOf(report).map(brief), []);
    const lesson = report.topics[0]!.lessons[0]!.data as any;
    assert.deepEqual(lesson.quiz[0].options[1].feedback, { en: "Rice gives us energy.", vi: "Cơm cho ta năng lượng." });
    assert.deepEqual(Object.keys(lesson.quiz[0].options[1]), ["key", "label", "correct", "image", "feedback"]);
    assert.equal(lesson.quiz[0].options[0].feedback, undefined);
    assert.equal(lesson.quiz[0].options[2].feedback, undefined);
    assert.deepEqual(lesson.quiz[1].bank[1].feedback, { en: "We breathe in air; it does not come from food.", vi: "Mình hít không khí vào, không phải từ thức ăn." });
    // Schema order: feedback after image, though the markdown writes it before.
    assert.deepEqual(Object.keys(lesson.quiz[1].bank[1]), ["key", "label", "image", "feedback"]);
    assert.equal(lesson.quiz[1].bank[0].feedback, undefined, "q2_nutrients is the answer: no feedback");
    assert.deepEqual(lesson.quiz[5].feedback_true, { en: "A little fat keeps us warm.", vi: "Một ít chất béo giữ ấm cơ thể." });
    assert.equal(lesson.quiz[5].feedback_false, undefined);
    const order = Object.keys(lesson.quiz[5]);
    assert.ok(order.indexOf("feedback_true") === order.indexOf("labels") + 1, order.join(","));
  });

  test("feedback dài hơn luật tuổi: cảnh báo age_words_en ở dòng feedback.en (Discoverer tối đa 10 từ mỗi câu)", () => {
    const long = { file: LESSON, replace: ["#### option q1_sweets\ncorrect: false\n", "#### option q1_sweets\ncorrect: false\nfeedback.en: Sweets have lots of sugar and only a few vitamins inside.\nfeedback.vi: Kẹo có nhiều đường và rất ít vitamin.\n"] } as Edit;
    const report = check(materialize("feedback-long", [...edits, long]));
    assert.deepEqual(errorsOf(report).map(brief), []);
    const words = warningsOf(report).filter((issue) => issue.code === "age_words_en");
    assert.deepEqual(words.map((issue) => issue.pointer), ["/quiz/0/options/2/feedback/en"]);
  });

  test("feedback ở cấp câu single_choice (không dưới #### option): trường không dùng được", () => {
    const report = check(materialize("feedback-misplaced", [{ file: LESSON, replace: ["explanation_wrong.vi: Đáp án là quả cam. Hoa quả cho ta vitamin.\n", "explanation_wrong.vi: Đáp án là quả cam. Hoa quả cho ta vitamin.\nfeedback.en: Look again.\nfeedback.vi: Em xem lại nhé.\n"] }]));
    const codes = errorsOf(report).map((issue) => [issue.pointer, issue.code]);
    assert.ok(codes.some(([pointer, code]) => pointer === "/quiz/0" && code === "md_unknown_field"), JSON.stringify(codes));
  });
});

// SK-070: `fact.en` / `fact.vi` under a #### group of explore_groups ("Bé có biết?", Explorer).
// The fixture is Discoverer; the Explorer cases switch _topic.md to age_group: explorer, which adds
// unrelated age_* lines (Discoverer quiz under Explorer rules), so they look at fact_* codes only.
describe("SK-070 fact của #### group explore_groups", () => {
  const LESSON = LESSON_REL;
  const TOPIC = `${TOPIC_REL}/_topic.md`;
  const factAfter = (examples3vi: string, en: string, vi?: string): Edit => ({
    file: LESSON,
    replace: [`examples.3.vi: ${examples3vi}\n`, `examples.3.vi: ${examples3vi}\nfact.en: ${en}\n${vi === undefined ? "" : `fact.vi: ${vi}\n`}`],
  });
  const explorer: Edit = { file: TOPIC, replace: ["age_group: discoverer\n", "age_group: explorer\n"] };
  const scientist: Edit = { file: TOPIC, replace: ["age_group: discoverer\n", "age_group: scientist\n"] };
  const ok = factAfter("khoai lang", "Rice and bread give us energy to play.", "Cơm và bánh mì cho ta sức để chơi.");
  /** Line of `fact.en:` of the group whose examples.3.vi is `examples3vi`, in the materialized lesson. */
  const factLine = (root: string, examples3vi: string) => {
    const lines = readFileSync(path.join(root, LESSON), "utf8").split("\n");
    const at = lines.indexOf(`examples.3.vi: ${examples3vi}`);
    assert.ok(at !== -1 && lines[at + 1]!.startsWith("fact.en: "));
    return at + 2;
  };
  const factIssues = (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.code.startsWith("fact_") || issue.pointer.includes("/fact"));

  test("import đọc fact thành Spoken sau examples; group không có fact thì không có khoá fact", () => {
    const report = check(materialize("fact-ok", [ok]));
    assert.deepEqual(errorsOf(report).map(brief), []);
    const lesson = report.topics[0]!.lessons[0]!.data as any;
    const groups = lesson.learn[0].groups;
    assert.deepEqual(groups[0].fact, { en: "Rice and bread give us energy to play.", vi: "Cơm và bánh mì cho ta sức để chơi." });
    assert.deepEqual(Object.keys(groups[0]), ["key", "label", "color", "sentence", "image", "examples", "fact"]);
    for (const group of groups.slice(1)) assert.equal(group.fact, undefined);
  });

  test("Scientist có fact: chỉ cảnh báo fact_age_group ở dòng fact.en (SK-076)", () => {
    const root = materialize("fact-scientist", [scientist, ok]);
    const report = check(root);
    assert.deepEqual(factIssues(report).map(brief), [{ file: LESSON, line: factLine(root, "khoai lang"), pointer: "/learn/0/groups/0/fact", code: "fact_age_group" }]);
    assert.equal(factIssues(report)[0]!.severity, "warning");
  });

  test("Discoverer: fact EN 10 từ không có dòng fact_* nào (SK-076)", () => {
    const ten = factAfter("khoai lang", "Rice and bread give us lots of energy to play.", "Cơm và bánh mì cho ta nhiều sức để chơi.");
    const root = materialize("fact-discoverer-10", [ten]);
    const report = check(root);
    assert.deepEqual(errorsOf(report).map(brief), []);
    assert.deepEqual(factIssues(report).map(brief), []);
    assert.equal(quiet(() => runMarkdownValidate(mdOptions(root, [TOPIC_REL]))).status, 0);
  });

  test("Discoverer: fact EN 11 từ là lỗi fact_words_en đúng dòng fact.en, nhóm discoverer tối đa 10 (SK-076)", () => {
    const eleven = factAfter("khoai lang", "Rice and bread give us lots of energy to run, play.", "Cơm và bánh mì cho ta nhiều sức để chạy và chơi.");
    const root = materialize("fact-discoverer-11", [eleven]);
    const issues = factIssues(check(root));
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: factLine(root, "khoai lang"), pointer: "/learn/0/groups/0/fact/en", code: "fact_words_en" }]);
    assert.equal(issues[0]!.severity, "error");
    assert.match(issues[0]!.message, /11 từ, nhóm discoverer tối đa 10/);
  });

  test("Discoverer: hai con số, số lớn bài chưa dạy, đơn vị tấn, độ bằng chữ số: cảnh báo fact_numbers ở dòng fact.en; một số ≤ 100, 'one by one', 'zero degrees' thì không (SK-076)", () => {
    const cases: [string, string, RegExp | undefined][] = [
      ["khoai lang", "A sweet potato has two ends and ten roots.", /2 con số \("two", "ten"\), nhóm discoverer tối đa 1/],
      ["đậu phụ", "Tofu was first made over two thousand years ago.", /số "two thousand" \(> 100\) mà bài chưa dạy số này/],
      ["quả bơ", "One avocado tree can carry a ton of fruit.", /đơn vị ton/],
      ["sữa", "Milk freezes at 0 degrees.", /chỉ dùng hai mốc đó/],
    ];
    const fine: [string, string][] = [
      ["khoai lang", "Some sweet potatoes weigh more than eighty grams."],
      ["đậu phụ", "Farmers pick soybeans one by one in some places."],
      ["sữa", "Milk freezes when it is zero degrees outside."],
    ];
    const root = materialize("fact-discoverer-numbers", cases.map(([at, en]) => factAfter(at, en, "Câu tiếng Việt.")));
    const issues = factIssues(check(root)).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(issues.map(brief), cases.map(([at], g) => ({ file: LESSON, line: factLine(root, at), pointer: `/learn/0/groups/${g}/fact/en`, code: "fact_numbers" })));
    cases.forEach(([, , pattern], i) => assert.match(issues[i]!.message, pattern!));
    assert.ok(issues.every((issue) => issue.severity === "warning"));
    const rootFine = materialize("fact-discoverer-numbers-ok", fine.map(([at, en]) => factAfter(at, en, "Câu tiếng Việt.")));
    assert.deepEqual(factIssues(check(rootFine)).map(brief), []);
  });

  test("Explorer: số > 10 là cảnh báo fact_numbers, kể cả khi bài đã dạy số đó (câu chính có 'twelve'): không có ngoại lệ (SK-070 luật 12, SK-076 Quyết định 9)", () => {
    const big = factAfter("khoai lang", "Rice plants can grow twelve leaves.", "Cây lúa có thể có mười hai lá.");
    const root = materialize("fact-explorer-big", [explorer, big]);
    const issues = factIssues(check(root)).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: factLine(root, "khoai lang"), pointer: "/learn/0/groups/0/fact/en", code: "fact_numbers" }]);
    assert.match(issues[0]!.message, /"twelve" \(> 10\)/);
    const taught: Edit = { file: LESSON, replace: ["sentence.en: Protein helps our body grow and repair.\n", "sentence.en: Protein helps twelve parts of us grow.\n"] };
    const rootTaught = materialize("fact-explorer-big-taught", [explorer, big, taught]);
    const taughtIssues = factIssues(check(rootTaught)).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(taughtIssues.map(brief), [{ file: LESSON, line: factLine(rootTaught, "khoai lang"), pointer: "/learn/0/groups/0/fact/en", code: "fact_numbers" }]);
    assert.match(taughtIssues[0]!.message, /"twelve" \(> 10\) \(nhóm explorer không dùng số lớn hơn 10, kể cả số bài đã dạy\)/);
  });

  test("Discoverer: số 300 mà câu chính của bài đã có '300' thì không báo; chưa có thì báo (SK-076 Quyết định 4)", () => {
    const big = factAfter("khoai lang", "Some rice fields are 300 years old.", "Có ruộng lúa đã 300 năm tuổi.");
    assert.equal(factIssues(check(materialize("fact-discoverer-300", [big]))).filter((issue) => issue.code === "fact_numbers").length, 1);
    const taught: Edit = { file: LESSON, replace: ["sentence.en: Protein helps our body grow and repair.\n", "sentence.en: Protein helps 300 parts of us grow.\n"] };
    assert.deepEqual(factIssues(check(materialize("fact-discoverer-300-taught", [big, taught]))).filter((issue) => issue.code === "fact_numbers").map(brief), []);
  });

  test("Discoverer: km, kilometres, kilometer, miles ở fact.en và ki-lô-mét, dặm, km ở fact.vi là cảnh báo fact_numbers; km/h chỉ một dòng (SK-076 Quyết định 9)", () => {
    const cases: [string, string, string, string, RegExp][] = [
      ["khoai lang", "Sweet potato roots can spread for one km.", "Câu tiếng Việt.", "en", /đơn vị km,/],
      ["đậu phụ", "Soybeans travel many kilometres by ship.", "Câu tiếng Việt.", "en", /đơn vị kilometre,/],
      ["quả bơ", "Avocados can ride a kilometer on a truck.", "Câu tiếng Việt.", "en", /đơn vị kilometer,/],
      ["sữa", "Milk trucks drive many miles each day.", "Câu tiếng Việt.", "en", /đơn vị mile,/],
    ];
    const vi: [string, string, string, string, RegExp][] = [
      ["khoai lang", "Sweet potato roots spread far.", "Rễ khoai lang lan xa cả ki-lô-mét.", "vi", /fact VI dùng đơn vị ki-lô-mét/],
      ["đậu phụ", "Soybeans travel far by ship.", "Đậu nành đi hàng nghìn dặm bằng tàu.", "vi", /fact VI dùng đơn vị dặm/],
      ["quả bơ", "Avocados ride far on a truck.", "Quả bơ đi xe tải vài km.", "vi", /fact VI dùng đơn vị km/],
      ["sữa", "Milk trucks drive fast.", "Xe sữa chạy 60 km/giờ.", "vi", /fact VI dùng đơn vị km/],
    ];
    for (const [name, list] of [["en", cases], ["vi", vi]] as const) {
      const root = materialize(`fact-discoverer-units-${name}`, list.map(([at, en, text]) => factAfter(at, en, text)));
      const issues = factIssues(check(root)).filter((issue) => issue.code === "fact_numbers");
      // fact.vi is the line after fact.en.
      assert.deepEqual(issues.map(brief), list.map(([at, , , lang], g) => ({ file: LESSON, line: factLine(root, at) + (lang === "vi" ? 1 : 0), pointer: `/learn/0/groups/${g}/fact/${lang}`, code: "fact_numbers" })));
      list.forEach(([, , , , pattern], i) => assert.match(issues[i]!.message, pattern));
    }
    // Unit against its number (tester dev round 2): "300km" warns like "300 km" (big number and unit), VI too.
    const glued = factAfter("khoai lang", "The river runs 300km to the sea.", "Sông dài 300km ra biển.");
    const gluedRoot = materialize("fact-discoverer-glued", [glued]);
    const gluedIssues = factIssues(check(gluedRoot)).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(gluedIssues.map((issue) => [issue.pointer, issue.message.match(/số "([^"]+)"|đơn vị ([^,]+),/)?.slice(1).find(Boolean)]), [
      ["/learn/0/groups/0/fact/en", "300"],
      ["/learn/0/groups/0/fact/en", "km"],
      ["/learn/0/groups/0/fact/vi", "km"],
    ]);
    const gluedKmh = factAfter("khoai lang", "Storm winds can reach 100km/h.", "Gió bão có thể thổi 100km/giờ.");
    const gluedKmhIssues = factIssues(check(materialize("fact-discoverer-glued-kmh", [gluedKmh]))).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(gluedKmhIssues.map((issue) => [issue.pointer, issue.message.match(/đơn vị ([^,]+),/)?.[1]]), [
      ["/learn/0/groups/0/fact/en", "km/h"],
      // tester dev round 3: km/giờ is one unit, as km/h (not "km, km/giờ").
      ["/learn/0/groups/0/fact/vi", "km/giờ"],
    ]);
    const kmh = factAfter("khoai lang", "Farm trucks drive at sixty km/h.", "Câu tiếng Việt.");
    const kmhIssues = factIssues(check(materialize("fact-discoverer-kmh", [kmh]))).filter((issue) => issue.code === "fact_numbers");
    assert.deepEqual(kmhIssues.map((issue) => issue.message.match(/đơn vị ([^,]+),/)?.[1]), ["km/h"]);
  });

  test("Discoverer: 'Water freezes at zero and boils at one hundred.' không báo (hai mốc 0 và 100 viết bằng chữ tính là một số); '0 and 100' bằng chữ số vẫn báo (SK-076 Quyết định 4)", () => {
    const marks = factAfter("khoai lang", "Water freezes at zero and boils at one hundred.", "Nước đóng băng ở không độ và sôi ở một trăm độ.");
    assert.deepEqual(factIssues(check(materialize("fact-discoverer-marks", [marks]))).map(brief), []);
    const degrees = factAfter("khoai lang", "Water freezes at zero degrees and boils at one hundred degrees.", "Câu tiếng Việt.");
    assert.deepEqual(factIssues(check(materialize("fact-discoverer-marks-degrees", [degrees]))).filter((issue) => issue.code === "fact_numbers").map(brief), []);
    const digits = factAfter("khoai lang", "Water freezes at 0 and boils at 100.", "Câu tiếng Việt.");
    const issues = factIssues(check(materialize("fact-discoverer-marks-digits", [digits]))).filter((issue) => issue.code === "fact_numbers");
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /2 con số/);
    const three = factAfter("khoai lang", "Water freezes at zero and boils at one hundred in two pots.", "Câu tiếng Việt.");
    const threeIssues = factIssues(check(materialize("fact-discoverer-marks-three", [three]))).filter((issue) => issue.code === "fact_numbers");
    assert.equal(threeIssues.length, 1);
    assert.match(threeIssues[0]!.message, /3 con số/);
  });

  test("fact.vi: tấn, độ sau một con số, cây số, dặm/giờ là cảnh báo fact_numbers ở dòng fact.vi; 'tấn công', 'nhiệt độ' thì không (SK-076 tester dev lượt 3)", () => {
    const viCases = (group: string, list: [string, string, RegExp][]) => {
      const root = materialize(`fact-vi-units-${group}`, [...(group === "explorer" ? [explorer] : []), ...list.map(([at, vi]) => factAfter(at, "Some animals are very big.", vi))]);
      const issues = factIssues(check(root)).filter((issue) => issue.code === "fact_numbers");
      assert.deepEqual(issues.map(brief), list.map(([at], g) => ({ file: LESSON, line: factLine(root, at) + 1, pointer: `/learn/0/groups/${g}/fact/vi`, code: "fact_numbers" })));
      list.forEach(([, , pattern], i) => assert.match(issues[i]!.message, pattern));
    };
    viCases("explorer", [
      ["khoai lang", "Con voi nặng 5 tấn.", /fact VI dùng đơn vị tấn, nhóm explorer/],
      ["đậu phụ", "Nước sôi ở một trăm độ.", /fact VI nói nhiệt độ bằng độ \("một trăm độ"\), nhóm explorer không dùng/],
      ["quả bơ", "Nhà bà cách đây ba cây số.", /đơn vị cây số,/],
      ["sữa", "Tàu chạy 30 dặm/giờ.", /đơn vị dặm\/giờ,/],
    ]);
    viCases("discoverer", [
      ["khoai lang", "Nước sôi ở 100 độ.", /fact VI nói độ khác "không độ" \/ "một trăm độ" viết bằng chữ; nhóm discoverer/],
      ["đậu phụ", "Cá voi nặng hàng trăm tấn.", /đơn vị tấn,/],
    ]);
    // Everyday words with "tấn" / "độ", and the two marks in words for Discoverer: nothing.
    const fine = [
      factAfter("khoai lang", "Some animals are very big.", "Sư tử tấn công con mồi rất nhanh."),
      factAfter("đậu phụ", "Some animals are very big.", "Nhiệt độ và tốc độ gió thay đổi mỗi ngày."),
      factAfter("quả bơ", "Some animals are very big.", "Mỗi năm độ ẩm lại tăng."),
      factAfter("sữa", "Some animals are very big.", "Nước đóng băng ở không độ và sôi ở một trăm độ."),
    ];
    assert.deepEqual(factIssues(check(materialize("fact-vi-units-fine", fine))).map(brief), []);
  });

  test("Explorer: fact đủ 8 từ không có dòng fact_*; không cảnh báo fact_not_explorer", () => {
    const eight = factAfter("khoai lang", "Rice and bread give us lots of energy.", "Cơm và bánh mì cho ta nhiều năng lượng.");
    const report = check(materialize("fact-explorer-8", [explorer, eight]));
    assert.deepEqual(factIssues(report).map(brief), []);
  });

  test("Explorer: fact EN 9 từ là lỗi fact_words_en đúng dòng fact.en; không có thêm dòng age_words_en cho fact", () => {
    const nine = factAfter("khoai lang", "Rice and bread give us lots of good energy.", "Cơm và bánh mì cho ta nhiều năng lượng.");
    const root = materialize("fact-explorer-9", [explorer, nine]);
    const report = check(root);
    const issues = factIssues(report);
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: factLine(root, "khoai lang"), pointer: "/learn/0/groups/0/fact/en", code: "fact_words_en" }]);
    assert.equal(issues[0]!.severity, "error");
    assert.match(issues[0]!.message, /9 từ, nhóm explorer tối đa 8/);
  });

  test("thiếu fact.vi: lỗi schema ở dòng fact.en (bước 2 dừng)", () => {
    const root = materialize("fact-missing-vi", [explorer, factAfter("khoai lang", "Rice and bread give us energy to play.")]);
    const report = check(root);
    const errors = errorsOf(report);
    assert.deepEqual(errors.map(brief), [{ file: LESSON, line: factLine(root, "khoai lang"), pointer: "/learn/0/groups/0/fact/vi", code: "schema" }]);
    assert.match(errors[0]!.message, /fact\.vi/);
  });

  test("thiếu fact.en: lỗi schema ở dòng fact.vi", () => {
    const root = materialize("fact-missing-en", [{ file: LESSON, replace: ["examples.3.vi: khoai lang\n", "examples.3.vi: khoai lang\nfact.vi: Cơm cho ta sức để chơi.\n"] }]);
    const report = check(root);
    const lines = readFileSync(path.join(root, LESSON), "utf8").split("\n");
    assert.deepEqual(errorsOf(report).map(brief), [{ file: LESSON, line: lines.indexOf("fact.vi: Cơm cho ta sức để chơi.") + 1, pointer: "/learn/0/groups/0/fact/en", code: "schema" }]);
  });

  test("khoá lạ (fact.source) dưới #### group: md_unknown_field", () => {
    const odd: Edit = { file: LESSON, replace: ["examples.3.vi: khoai lang\n", "examples.3.vi: khoai lang\nfact.en: Rice gives us energy to play.\nfact.vi: Cơm cho ta sức để chơi.\nfact.source: https://example.org\n"] };
    const report = check(materialize("fact-unknown-key", [odd]));
    assert.ok(errorsOf(report).some((issue) => issue.code === "md_unknown_field" && issue.message.includes("fact.source")), JSON.stringify(errorsOf(report)));
  });

  test("fact trùng sentence (EN hoặc VI, không kể hoa thường và dấu câu): lỗi fact_same_as_sentence; trùng sentence của group khác cũng là lỗi", () => {
    const sameOwn = factAfter("đậu phụ", "protein helps our body grow and repair", "Chất đạm giúp ta lớn.");
    const sameOther = factAfter("quả bơ", "Đậu phụ có đạm.", "Chất bột đường cho ta năng lượng!");
    const root = materialize("fact-same-sentence", [explorer, sameOwn, sameOther]);
    const report = check(root);
    const issues = factIssues(report).filter((issue) => issue.code === "fact_same_as_sentence");
    assert.deepEqual(issues.map(brief), [
      { file: LESSON, line: factLine(root, "đậu phụ"), pointer: "/learn/0/groups/1/fact/en", code: "fact_same_as_sentence" },
      { file: LESSON, line: factLine(root, "quả bơ") + 1, pointer: "/learn/0/groups/2/fact/vi", code: "fact_same_as_sentence" },
    ]);
    assert.ok(issues.every((issue) => issue.severity === "error"));
    assert.match(issues[1]!.message, /group explore_carb/);
  });

  test("fact trùng fact của thẻ thưởng: chỉ cảnh báo fact_same_as_reward, validate vẫn exit 0", () => {
    const reward = factAfter("sữa", "Water spinach has vitamins and fibre.", "Rau muống có vitamin.");
    const root = materialize("fact-same-reward", [reward]);
    const report = check(root);
    assert.deepEqual(errorsOf(report).map(brief), []);
    const issues = factIssues(report).filter((issue) => issue.code === "fact_same_as_reward");
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: factLine(root, "sữa"), pointer: "/learn/0/groups/3/fact/en", code: "fact_same_as_reward" }]);
    assert.equal(issues[0]!.severity, "warning");
    assert.equal(quiet(() => runMarkdownValidate(mdOptions(root, [TOPIC_REL]))).status, 0);
  });
});

// SK-078: ## Chơi is optional; a ### tray with type: build_tray is read (md checks, ids) and dropped:
// no `play` in the JSON, one play_legacy_tray warning (every age group), none on archived lessons.
describe("SK-078 ### tray build_tray: đọc qua, không xuất, cảnh báo play_legacy_tray", () => {
  const LESSON = LESSON_REL;
  const TOPIC = `${TOPIC_REL}/_topic.md`;
  const explorer: Edit = { file: TOPIC, replace: ["age_group: discoverer\n", "age_group: explorer\n"] };
  const lineOf = (root: string, start: string) => readFileSync(path.join(root, LESSON), "utf8").split("\n").findIndex((line) => line.startsWith(start)) + 1;
  const playIssues = (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.pointer.startsWith("/play"));
  const lessonData = (report: Extract<MdReport, { ok: true }>) => report.topics[0]!.lessons[0]!.data as Record<string, unknown>;

  test("Discoverer: JSON không có khoá play, trùng fixture bài 1; một cảnh báo play_legacy_tray ở dòng type, không lỗi", () => {
    const root = materialize("legacy-discoverer");
    const report = check(root);
    assert.deepEqual(errorsOf(report), []);
    assert.equal("play" in lessonData(report), false);
    // T1: the image keys of the dropped tray go into the JSON (authoring only; build removes them).
    assert.deepEqual(lessonData(report).legacy_tray_images, ["tray_rice", "tray_bread", "tray_fish", "tray_egg", "tray_greens", "tray_banana", "tray_candy", "tray_soda"].map((key) => `tray.${key}`));
    assert.equal(`${JSON.stringify(lessonData(report), null, 2)}\n`, readFileSync(LESSON_FILE, "utf8"));
    const issues = playIssues(report);
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: lineOf(root, "type: build_tray"), pointer: "/play/type", code: "play_legacy_tray" }]);
    assert.equal(issues[0]!.severity, "warning");
  });

  test("Explorer: cũng chỉ play_legacy_tray (không explorer_tray_rule, không play_type_not_allowed), kể cả khi luật khay cũ sai", () => {
    const root = materialize("legacy-explorer", [explorer]);
    const report = check(root);
    assert.deepEqual(errorsOf(report).filter((issue) => issue.pointer.startsWith("/play")).map(brief), []);
    assert.deepEqual(playIssues(report).map(({ pointer, code }) => ({ pointer, code })), [{ pointer: "/play/type", code: "play_legacy_tray" }]);
    assert.equal("play" in lessonData(report), false);
  });

  test("bài lưu kho: không báo play_legacy_tray (ARCHIVED_SKIPS)", () => {
    const report = check(materialize("legacy-archived", [{ file: LESSON, replace: ["\narchived: false\n", "\narchived: true\n"] }]));
    assert.deepEqual(errorsOf(report), []);
    assert.deepEqual(playIssues(report), []);
  });

  test("khay vẫn được đọc: lỗi markdown trong khay (group trỏ sai) vẫn là lỗi", () => {
    const report = check(materialize("legacy-broken", [{ file: LESSON, replace: ["label.vi: Cơm\ngroup: tray_carb\n", "label.vi: Cơm\ngroup: tray_carbs\n"] }]));
    assert.deepEqual(errorsOf(report).map(({ pointer, code }) => ({ pointer, code })), [{ pointer: "/play/items/0/group", code: "md_ref_unknown" }]);
  });

  test("bài không có ## Chơi: hợp lệ, không có khoá play, không dòng nào ở /play", () => {
    const root = materialize("no-play", [{ file: LESSON, cut: ["## Chơi\n", "## Quiz\n"] }]);
    const report = check(root);
    assert.deepEqual(errorsOf(report), []);
    assert.equal("play" in lessonData(report), false);
    assert.deepEqual(playIssues(report), []);
  });
});

// SK-071: ### tray with type: sort_into_groups (Explorer Play): baskets (#### group) and cards
// (#### item), no capacity, role or success_when. The fixture is Discoverer; most cases switch it
// to Explorer. Rules: the real content/rules.json (Explorer play_types default: sort_into_groups).
describe("SK-071 ### tray type sort_into_groups", () => {
  const LESSON = LESSON_REL;
  const TOPIC = `${TOPIC_REL}/_topic.md`;
  const explorer: Edit = { file: TOPIC, replace: ["age_group: discoverer\n", "age_group: explorer\n"] };
  const picture = (alt: string, brief = `[ảnh] ${alt}. Từ khoá tìm ảnh (EN): ${alt}`) => `image.brief: ${brief}\nimage.alt.en: ${alt}\nimage.alt.vi: ${alt} (vi)\n`;
  const basket = (key: string, en: string, color: string, alt: string, brief?: string) => `#### group ${key}\nlabel.en: ${en}\nlabel.vi: ${en} (vi)\ncolor: ${color}\n${picture(alt, brief)}\n`;
  const card = (key: string, en: string, group: string, alt: string, feedback = "Look at it again.") =>
    `#### item ${key}\nlabel.en: ${en}\nlabel.vi: ${en} (vi)\ngroup: ${group}\n${picture(alt)}${feedback ? `feedback.en: ${feedback}\nfeedback.vi: Em nhìn lại nhé.\n` : ""}\n`;
  const sortMd = (parts: { baskets?: string; cards?: string } = {}) =>
    "### tray\nid: bd0706ad-2c42-4e59-a6ee-66c1feac9ff7\ntype: sort_into_groups\nversion: 1\n" +
    "prompt.en: Put each food in its basket.\nprompt.vi: Xếp mỗi món vào đúng giỏ.\n" +
    "messages.start.en: Tap a food, then its basket.\nmessages.start.vi: Em chạm một món, rồi chạm giỏ của nó.\n" +
    "messages.done.en: Well done!\nmessages.done.vi: Giỏi quá!\n\n" +
    (parts.baskets ?? basket("tray_carb", "Carbs", "vang_hoe", "A loaf of bread") + basket("tray_protein", "Protein", "do_son", "A boiled egg") + basket("tray_veg", "Vegetables", "cham", "A bunch of spinach")) +
    (parts.cards ??
      card("tray_rice", "Rice", "tray_carb", "A bowl of rice") +
        card("tray_noodles", "Noodles", "tray_carb", "A bowl of noodles") +
        card("tray_fish", "Fish", "tray_protein", "A cooked fish") +
        card("tray_greens", "Greens", "tray_veg", "Green vegetables"));
  /** Replaces the fixture's ### tray (build_tray) with `md`. */
  const playIs = (md: string): Edit[] => [
    { file: LESSON, cut: ["### tray\n", "\n## Quiz\n"] },
    { file: LESSON, replace: ["\n## Quiz\n", `${md}\n## Quiz\n`] },
  ];
  const checkReal = (root: string) => {
    const report = checkMarkdown({ inputs: [path.join(root, TOPIC_REL)], contentRoot: root, rulesFile: DEFAULT_RULES_FILE, minAppVersion: "0.1.0", display: relativeTo(root), idsCommand: (file) => `ids ${file}` });
    assert.ok(report.ok, JSON.stringify(report));
    return report;
  };
  const playIssues = (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.pointer.startsWith("/play"));
  const lineOf = (root: string, start: string) => readFileSync(path.join(root, LESSON), "utf8").split("\n").findIndex((line) => line.startsWith(start)) + 1;

  test("import: JSON đúng schema (giỏ có ảnh, thẻ có ảnh và feedback, messages start/done), không dòng nào ở /play", () => {
    const root = materialize("sort-ok", [explorer, ...playIs(sortMd())]);
    const report = checkReal(root);
    assert.deepEqual(playIssues(report).map(brief), []);
    assert.deepEqual(errorsOf(report).filter((issue) => issue.code === "schema" || issue.code.startsWith("md_")).map(brief), []);
    const play = (report.topics[0]!.lessons[0]!.data as any).play;
    assert.deepEqual(Object.keys(play), ["id", "key", "type", "version", "prompt", "groups", "items", "messages"]);
    assert.equal(play.type, "sort_into_groups");
    assert.deepEqual(play.groups.map((group: any) => Object.keys(group)), Array(3).fill(["key", "label", "color", "image"]));
    assert.deepEqual(Object.keys(play.items[0]), ["key", "label", "group", "image", "feedback"]);
    assert.deepEqual(play.items[0].feedback, { en: "Look at it again.", vi: "Em nhìn lại nhé." });
    assert.deepEqual(play.messages, { start: { en: "Tap a food, then its basket.", vi: "Em chạm một món, rồi chạm giỏ của nó." }, done: { en: "Well done!", vi: "Giỏi quá!" } });
  });

  test("Explorer còn build_tray: chỉ cảnh báo play_legacy_tray (SK-078, thay explorer_play_legacy) ở dòng type, validate exit 0", () => {
    const root = materialize("sort-legacy", [explorer, { file: LESSON, replace: ["success_when: all_required_and_no_limit\n", "success_when: fill_no_limit\n"] }, { file: LESSON, cut: ["messages.full.en:", "messages.balanced.en:"] }, { file: LESSON, cut: ["messages.missing.tray_protein.en:", "\n#### group tray_protein"] }]);
    const report = checkReal(root);
    const legacy = report.issues.filter((issue) => issue.code === "play_legacy_tray");
    assert.deepEqual(legacy.map(brief), [{ file: LESSON, line: lineOf(root, "type: build_tray"), pointer: "/play/type", code: "play_legacy_tray" }]);
    assert.equal(legacy[0]!.severity, "warning");
    assert.deepEqual(errorsOf(report).filter((issue) => issue.pointer.startsWith("/play")).map(brief), []);
  });

  test("Discoverer dùng sort_into_groups (SK-079): không dòng nào ở /play", () => {
    const root = materialize("sort-discoverer", playIs(sortMd()));
    assert.deepEqual(playIssues(checkReal(root)).map(brief), []);
  });

  test("Discoverer (SK-079, ca tester D): thẻ thiếu feedback, ảnh giỏ trùng ảnh thẻ: sort_feedback_required, sort_image_reused đúng dòng; 4 giỏ, 9 thẻ: lỗi schema", () => {
    const baskets = basket("tray_carb", "Carbs", "vang_hoe", "Rice again", "Dùng lại hình `tray_rice`.") + basket("tray_protein", "Protein", "do_son", "A boiled egg") + basket("tray_veg", "Vegetables", "cham", "A bunch of spinach");
    const cards = card("tray_rice", "Rice", "tray_carb", "A bowl of rice") + card("tray_noodles", "Noodles", "tray_carb", "A bowl of noodles", "") + card("tray_fish", "Fish", "tray_protein", "A cooked fish") + card("tray_greens", "Greens", "tray_veg", "Green vegetables");
    const root = materialize("sort-discoverer-bad", playIs(sortMd({ baskets, cards })));
    const issues = playIssues(checkReal(root)).filter((issue) => issue.code.startsWith("sort_"));
    assert.deepEqual(issues.map(brief), [
      { file: LESSON, line: lineOf(root, "image.brief: Dùng lại hình `tray_rice`"), pointer: "/play/groups/0/image", code: "sort_image_reused" },
      { file: LESSON, line: lineOf(root, "#### item tray_noodles"), pointer: "/play/items/1", code: "sort_feedback_required" },
    ]);
    const four = sortMd().replace("#### item tray_rice", `${basket("tray_fat", "Fats", "nau_dat", "A bottle of oil")}#### item tray_rice`) + card("tray_oil", "Oil", "tray_fat", "A bottle of olive oil");
    const fourRoot = materialize("sort-discoverer-four", playIs(four));
    assert.ok(errorsOf(checkReal(fourRoot)).some((issue) => issue.code === "schema" && issue.pointer === "/play/groups"));
    const nine = sortMd() + ["a", "b", "c", "d", "e"].map((x) => card(`tray_${x}`, x.toUpperCase(), "tray_veg", `Picture ${x}`)).join("");
    const nineRoot = materialize("sort-discoverer-nine", playIs(nine));
    assert.ok(errorsOf(checkReal(nineRoot)).some((issue) => issue.code === "schema" && issue.pointer === "/play/items"));
  });

  test("thẻ thiếu feedback: lỗi sort_feedback_required; thẻ và giỏ thiếu ảnh: sort_image_required, mỗi chỗ một dòng", () => {
    const noFeedback = card("tray_fish", "Fish", "tray_protein", "A cooked fish", "");
    const cards = card("tray_rice", "Rice", "tray_carb", "A bowl of rice") + card("tray_noodles", "Noodles", "tray_carb", "A bowl of noodles") + noFeedback + "#### item tray_greens\nlabel.en: Greens\nlabel.vi: Rau\ngroup: tray_veg\nfeedback.en: Is it green?\nfeedback.vi: Có màu xanh không?\n\n";
    const baskets = "#### group tray_carb\nlabel.en: Carbs\nlabel.vi: Bột đường\ncolor: vang_hoe\n\n" + basket("tray_protein", "Protein", "do_son", "A boiled egg") + basket("tray_veg", "Vegetables", "cham", "A bunch of spinach");
    const root = materialize("sort-missing", [explorer, ...playIs(sortMd({ baskets, cards }))]);
    const issues = playIssues(checkReal(root)).filter((issue) => issue.code.startsWith("sort_"));
    assert.deepEqual(issues.map(({ pointer, code }) => ({ pointer, code })), [
      { pointer: "/play/groups/0", code: "sort_image_required" },
      { pointer: "/play/items/2", code: "sort_feedback_required" },
      { pointer: "/play/items/3", code: "sort_image_required" },
    ]);
    assert.ok(issues.every((issue) => issue.severity === "error"));
    assert.equal(issues[1]!.line, lineOf(root, "#### item tray_fish"));
  });

  test("ảnh giỏ trùng ảnh thẻ (Dùng lại hình của thẻ, cùng dùng lại một hình, cùng alt.en): lỗi sort_image_reused ở ảnh giỏ", () => {
    const baskets =
      basket("tray_carb", "Carbs", "vang_hoe", "Rice again", "Dùng lại hình `tray_rice`.") +
      basket("tray_protein", "Protein", "do_son", "A fish", "Dùng lại hình `explore_protein`.") +
      basket("tray_veg", "Vegetables", "cham", "Green vegetables");
    const cards =
      card("tray_rice", "Rice", "tray_carb", "A bowl of rice") +
      card("tray_noodles", "Noodles", "tray_carb", "A bowl of noodles") +
      "#### item tray_fish\nlabel.en: Fish\nlabel.vi: Cá\ngroup: tray_protein\nimage.brief: Dùng lại hình `explore_protein`.\nimage.alt.en: A cooked fish\nimage.alt.vi: Cá kho\nfeedback.en: Where does it swim?\nfeedback.vi: Nó bơi ở đâu?\n\n" +
      card("tray_greens", "Greens", "tray_veg", "Green vegetables");
    const root = materialize("sort-reused", [explorer, ...playIs(sortMd({ baskets, cards }))]);
    const issues = playIssues(checkReal(root)).filter((issue) => issue.code === "sort_image_reused");
    assert.deepEqual(issues.map(({ pointer }) => pointer), ["/play/groups/0/image", "/play/groups/1/image", "/play/groups/2/image"]);
    assert.match(issues[0]!.message, /trùng ảnh thẻ tray_rice/);
    assert.match(issues[1]!.message, /trùng ảnh thẻ tray_fish/);
    assert.match(issues[2]!.message, /cùng alt\.en/);
  });

  test("group: trỏ giỏ không có: md_ref_unknown ở dòng group; 4 giỏ hoặc 9 thẻ: lỗi schema; Explorer 7 thẻ: sort_count (SK-079)", () => {
    const wrong = card("tray_rice", "Rice", "tray_bread", "A bowl of rice") + card("tray_noodles", "Noodles", "tray_carb", "A bowl of noodles") + card("tray_fish", "Fish", "tray_protein", "A cooked fish") + card("tray_greens", "Greens", "tray_veg", "Green vegetables");
    const root = materialize("sort-unknown-group", [explorer, ...playIs(sortMd({ cards: wrong }))]);
    assert.deepEqual(errorsOf(checkReal(root)).filter((issue) => issue.pointer.startsWith("/play")).map(brief), [{ file: LESSON, line: lineOf(root, "group: tray_bread"), pointer: "/play/items/0/group", code: "md_ref_unknown" }]);

    const four = sortMd().replace("#### item tray_rice", `${basket("tray_fat", "Fats", "nau_dat", "A bottle of oil")}#### item tray_rice`);
    const fourRoot = materialize("sort-four", [explorer, ...playIs(four.replace("#### item tray_greens", "#### item tray_oil\nlabel.en: Oil\nlabel.vi: Dầu\ngroup: tray_fat\nimage.brief: Dầu. Từ khoá tìm ảnh (EN): oil\nimage.alt.en: Oil\nimage.alt.vi: Dầu\nfeedback.en: Is it oily?\nfeedback.vi: Có béo không?\n\n#### item tray_greens"))]);
    assert.ok(errorsOf(checkReal(fourRoot)).some((issue) => issue.code === "schema" && issue.pointer === "/play/groups"));
    // SK-079 mục B: content schema allows 4–8 cards; Explorer stays 4–6 through rules.json (sort_count).
    const extra = (names: string[]) => sortMd() + names.map((x) => card(`tray_${x}`, x.toUpperCase(), "tray_veg", `Picture ${x}`)).join("");
    const sevenRoot = materialize("sort-seven", [explorer, ...playIs(extra(["a", "b", "c"]))]);
    const sevenErrors = errorsOf(checkReal(sevenRoot)).filter((issue) => issue.pointer === "/play/items");
    assert.deepEqual(sevenErrors.map((issue) => issue.code), ["sort_count"]);
    const nineRoot = materialize("sort-nine", [explorer, ...playIs(extra(["a", "b", "c", "d", "e"]))]);
    assert.ok(errorsOf(checkReal(nineRoot)).some((issue) => issue.code === "schema" && issue.pointer === "/play/items"));
  });
});

// SK-069 mục 3 và 7: alt_words_en, key_point_picture (reasons no_shared_words, same_best_group,
// declared_mismatch) with the real rules (both on by default), and validate --key-points.
describe("SK-069 alt_words_en, key_point_picture, --key-points", () => {
  const LESSON = LESSON_REL;
  const checkReal = (root: string) => {
    const report = checkMarkdown({ inputs: [path.join(root, TOPIC_REL)], contentRoot: root, rulesFile: DEFAULT_RULES_FILE, minAppVersion: "0.1.0", display: relativeTo(root), idsCommand: (file) => `ids ${file}` });
    assert.ok(report.ok, JSON.stringify(report));
    return report;
  };
  const codeIs = (code: string) => (report: { issues: MdIssue[] }) => report.issues.filter((issue) => issue.code === code);
  const keyPointIssues = codeIs("key_point_picture");
  const lineOf = (root: string, start: string) => readFileSync(path.join(root, LESSON), "utf8").split("\n").findIndex((line) => line.startsWith(start)) + 1;
  const keyPoints = (one: string, two: string): Edit => ({
    file: LESSON,
    replace: [
      "1.en: Food has nutrients that our body needs.\n1.vi: Thức ăn có chất dinh dưỡng mà cơ thể cần.\n2.en: Different foods give us different nutrients.\n",
      `1.en: ${one}\n1.vi: Thức ăn có chất dinh dưỡng mà cơ thể cần.\n2.en: ${two}\n`,
    ],
  });
  const three = (text: string): Edit => ({ file: LESSON, replace: ["3.en: Each nutrient does a different job in our body.\n", `3.en: ${text}\n`] });
  const good = [keyPoints("Carbohydrates give us energy to play.", "Protein helps our body grow."), three("Fats keep us warm.")];

  test("bài mẫu: ba ý chính không chung đủ hai từ với ô nào: no_shared_words ở đúng dòng từng ý", () => {
    const root = materialize("kp-sample");
    const issues = keyPointIssues(checkReal(root));
    assert.deepEqual(issues.map(brief), [1, 2, 3].map((n, i) => ({ file: LESSON, line: lineOf(root, `${n}.en:`), pointer: `/key_points/${i}/en`, code: "key_point_picture" })));
    assert.ok(issues.every((issue) => issue.severity === "warning" && issue.message.startsWith("no_shared_words:")));
  });

  test("ý chính chung đủ từ: không cảnh báo; sửa ý một cho không còn chung từ nào thì báo no_shared_words ở ý một", () => {
    assert.deepEqual(keyPointIssues(checkReal(materialize("kp-good", good))).map(brief), []);
    const broken = [keyPoints("Plants need sunlight.", "Protein helps our body grow."), three("Fats keep us warm.")];
    const root = materialize("kp-broken", broken);
    const issues = keyPointIssues(checkReal(root));
    assert.deepEqual(issues.map((issue) => [issue.pointer, issue.message.split(":")[0]]), [["/key_points/0/en", "no_shared_words"]]);
    assert.match(issues[0]!.message, /app vẫn lấy ảnh ô 1 "Carbohydrates"/);
  });

  test("hai ý cùng nhắm một ô: same_best_group một dòng, ở ý đầu", () => {
    const root = materialize("kp-same", [keyPoints("Carbohydrates give us energy to play.", "Fats keep us warm in winter."), three("Fats keep us warm.")]);
    const issues = keyPointIssues(checkReal(root));
    assert.deepEqual(issues.map((issue) => [issue.pointer, issue.message.split(":")[0]]), [["/key_points/1/en", "same_best_group"]]);
    assert.match(issues[0]!.message, /ý chính 2 và 3 cùng nhắm ô 3 "Fats"/);
  });

  test("dòng > \"Ghép ý chính\" ghi khác app: declared_mismatch; ghi đúng thì không", () => {
    const note = (text: string): Edit => ({ file: LESSON, replace: ["### explore\n", `> ${text}\n\n### explore\n`] });
    const wrong = materialize("kp-declared-wrong", [...good, note("Ghép ý chính với ô (tính tay): ý một ghép ô Protein (hai từ), ý hai ghép ô Protein (ba từ), ý ba ghép ô Fats (ba từ).")]);
    const issues = keyPointIssues(checkReal(wrong));
    assert.deepEqual(issues.map((issue) => [issue.pointer, issue.message.split(":")[0]]), [["/key_points/0/en", "declared_mismatch"]]);
    assert.match(issues[0]!.message, /ghi ý 1 ghép ô 2 "Protein", app ghép ô 1 "Carbohydrates"/);
    const right = materialize("kp-declared-right", [...good, note("Ghép ý chính với ô: ý một ghép ô Carbohydrates (bốn từ), ý hai ghép ô Protein, ý ba ghép ô Fats.")]);
    assert.deepEqual(keyPointIssues(checkReal(right)), []);
  });

  test("alt_words_en: alt.en 11 từ (từ gạch nối tính hai) thì cảnh báo ở dòng image.alt.en; 10 từ thì không", () => {
    const eleven: Edit = { file: LESSON, replace: ["image.alt.en: A young plant in the sunlight\n", "image.alt.en: A young plant in a pot by the sun-lit window\n"] };
    const root = materialize("alt-11", [eleven]);
    const issues = codeIs("alt_words_en")(checkReal(root));
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: lineOf(root, "image.alt.en: A young plant in a pot"), pointer: "/warmup/1/image/alt/en", code: "alt_words_en" }]);
    assert.match(issues[0]!.message, /11 từ/);
    const ten: Edit = { file: LESSON, replace: ["image.alt.en: A young plant in the sunlight\n", "image.alt.en: A young plant in a pot by a sunlit window\n"] };
    assert.deepEqual(codeIs("alt_words_en")(checkReal(materialize("alt-10", [ten]))), []);
  });

  test("validate --key-points in bảng ghép của mỗi bài: ô, từ chung, điểm theo ô", () => {
    const root = materialize("kp-table", good);
    const { status, out } = quiet(() => runMarkdownValidate({ ...mdOptions(root, [TOPIC_REL]), rulesFile: rulesFileWithoutRubric(), keyPoints: true }));
    assert.equal(status, 0, out);
    assert.match(out, /Ghép ý chính với ô Học \(KeyPointPictures\.match, validate --key-points\):/);
    assert.match(out, /  ô: 1 "Carbohydrates" · 2 "Protein" · 3 "Fats" · 4 "Vitamins, minerals"/);
    assert.match(out, /  ý 1 → ô 1 "Carbohydrates" · 3 từ chung \(carbohydrat, giv, energy\) · điểm theo ô \[3, 0, 2, 0\]/);
    assert.match(out, /  ý 3 → ô 3 "Fats" · 3 từ chung \(fat, keep, warm\)/);
    const plain = quiet(() => runMarkdownValidate({ ...mdOptions(root, [TOPIC_REL]), rulesFile: rulesFileWithoutRubric() }));
    assert.doesNotMatch(plain.out, /Ghép ý chính với ô Học/);
  });
});

// SK-071 (tester 29/11): image_reuse_target_missing on markdown. The target lesson may be in the call
// or only under the content root (validate of one lesson file reads lesson 1 from disk); a dropped
// markdown tray (build_tray, SK-078) still offers its keys.
describe("image_reuse_target_missing trên markdown", () => {
  const LESSON2 = `${TOPIC_REL}/02-bai-hai.md`;
  /** valid/ + lesson 2 = lesson 1 without ids (md_id_missing only), other slug and order, warm-up w2 brief = `brief`. */
  const rootWith = (name: string, brief: string) => {
    const root = materialize(name);
    const text = readFileSync(path.join(root, LESSON_REL), "utf8")
      .replace(/^id: .*\n/gm, "")
      .replace("slug: thuc-an-cho-ta-nhung-gi", "slug: bai-hai")
      .replace(/^order: 1$/m, "order: 2")
      .replace(/^image\.brief: Cây non hai lá.*$/m, `image.brief: ${brief}`);
    writeFileSync(path.join(root, LESSON2), text);
    return root;
  };
  const reuseOf = (root: string, inputs: string[]) =>
    checkMarkdown({ inputs: inputs.map((input) => path.join(root, input)), contentRoot: root, rulesFile: DEFAULT_RULES_FILE, minAppVersion: "0.1.0", display: relativeTo(root), idsCommand: (file) => `ids ${file}` });
  // Only the brief under test: the fixture's own briefs point to topics outside this temporary root.
  const codes = (report: MdReport) => (report.ok ? report.issues.filter((issue) => issue.code === "image_reuse_target_missing" && issue.pointer === "/warmup/1/image/brief").map(({ file, pointer, message }) => ({ file, pointer, message })) : assert.fail(JSON.stringify(report)));

  test("khoá còn ở bài một (ô Học, khay cũ build_tray): không cảnh báo, cả khi chỉ validate bài hai", () => {
    for (const key of ["explore_carb", "tray_rice"]) {
      const root = rootWith(`reuse-ok-${key}`, `Dùng lại hình \`${key}\` ở bài \`an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi\`.`);
      assert.deepEqual(codes(reuseOf(root, [TOPIC_REL])), [], key);
      assert.deepEqual(codes(reuseOf(root, [LESSON2])), [], key);
    }
  });

  test("khoá không có ở bài một: cảnh báo ở dòng brief, cả khi validate thư mục chủ đề lẫn chỉ bài hai (bài một đọc từ gốc)", () => {
    const root = rootWith("reuse-gone", "Dùng lại hình `tray_gone` ở bài `an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi`.");
    for (const inputs of [[TOPIC_REL], [LESSON2], ["."]]) {
      const issues = codes(reuseOf(root, inputs));
      assert.equal(issues.length, 1, inputs.join(" "));
      assert.equal(issues[0]!.file, LESSON2);
      assert.equal(issues[0]!.pointer, "/warmup/1/image/brief");
      assert.match(issues[0]!.message, /`tray_gone`/);
    }
  });

  test("bài đích không có dưới gốc nội dung: cảnh báo không có bài đó", () => {
    const root = rootWith("reuse-no-lesson", "Dùng lại hình `tray_sea` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`.");
    const issues = codes(reuseOf(root, [LESSON2]));
    assert.equal(issues.length, 1);
    assert.match(issues[0]!.message, /nhưng không có bài đó/);
  });
});

// SK-080: ### arrange with type: arrange_board (Chơi) and a quiz item format: arrange_board. Slots
// (#### slot, board order), cards (#### card), fixed:, layout:, arrow.* on the slot an arrow points
// to, axis.low/high.* and tick.* (axis), background_image.* (stack, cycle); thinking_tool: in the
// frontmatter. Rules: the real content/rules.json (Discoverer: arrange_board in play_types and quiz_formats).
describe("SK-080 ### arrange (arrange_board) và câu arrange_board", () => {
  const LESSON = LESSON_REL;
  const picture = (alt: string) => `image.brief: [ảnh] ${alt}. Từ khoá tìm ảnh (EN): ${alt}\nimage.alt.en: ${alt}\nimage.alt.vi: ${alt} (vi)\n`;
  const slot = (key: string, answer: string, extra = "") => `#### slot ${key}\nanswer: ${answer}\n${extra}\n`;
  const card = (key: string, en: string, feedback = true) => `#### card ${key}\nlabel.en: ${en}\nlabel.vi: ${en} (vi)\n${picture(en)}${feedback ? "feedback.en: Look at it again.\nfeedback.vi: Em nhìn lại nhé.\n" : ""}\n`;
  const arrangeMd = (opts: { layout?: string; lines?: string; slots?: string; cards?: string } = {}) =>
    `### arrange\nid: 00000000-0000-4000-8000-000000000080\ntype: arrange_board\nversion: 1\nlayout: ${opts.layout ?? "cycle"}\n` +
    "prompt.en: Put the water cycle in order.\nprompt.vi: Em xếp vòng tuần hoàn của nước.\n" +
    (opts.lines ?? "fixed: wc_s1\nbackground_image.brief: [hình vẽ] Vòng tuần hoàn nước, giấy cắt\nbackground_image.alt.en: The water cycle\nbackground_image.alt.vi: Vòng tuần hoàn của nước\n") +
    "messages.start.en: Tap a card.\nmessages.start.vi: Em chạm một thẻ.\nmessages.done.en: Well done!\nmessages.done.vi: Giỏi quá!\n\n" +
    (opts.slots ?? slot("wc_s1", "wc_sea", "arrow.en: rain flows back\narrow.vi: mưa chảy về\n") + slot("wc_s2", "wc_vapour", "arrow.en: heats up\narrow.vi: nóng lên\n") + slot("wc_s3", "wc_cloud") + slot("wc_s4", "wc_rain")) +
    (opts.cards ?? card("wc_sea", "Sea", false) + card("wc_vapour", "Vapour") + card("wc_cloud", "Cloud") + card("wc_rain", "Rain"));
  const playIs = (md: string): Edit[] => [
    { file: LESSON, cut: ["### tray\n", "\n## Quiz\n"] },
    { file: LESSON, replace: ["\n## Quiz\n", `${md}\n## Quiz\n`] },
  ];
  const quizMd =
    "### q5\nid: 59dd3f4a-3967-436a-aec9-4048d8bb501c\nformat: arrange_board\nversion: 1\ndok: 2\nlayout: axis\n" +
    "prompt.en: Put the drinks from little to lots of sugar.\nprompt.vi: Em xếp đồ uống từ ít tới nhiều đường.\n" +
    "hint.en: Which one tastes the sweetest?\nhint.vi: Thứ nào ngọt nhất?\n" +
    "explanation_correct.en: Yes. Soda has the most sugar.\nexplanation_correct.vi: Đúng. Nước ngọt nhiều đường nhất.\n" +
    "explanation_wrong.en: Water has no sugar.\nexplanation_wrong.vi: Nước lọc không có đường.\n" +
    "axis.low.en: Little sugar\naxis.low.vi: Ít đường\naxis.high.en: Lots of sugar\naxis.high.vi: Nhiều đường\n\n" +
    slot("q5_s1", "q5_water") + slot("q5_s2", "q5_milk", "tick.en: 5 g\ntick.vi: 5 g\n") + slot("q5_s3", "q5_soda") +
    card("q5_water", "Water", false) + card("q5_milk", "Milk", false) + card("q5_soda", "Soda", false);
  const quizIs = (md: string): Edit[] => [
    { file: LESSON, cut: ["### q5\n", "\n### q6\n"] },
    { file: LESSON, replace: ["\n### q6\n", `\n${md}\n### q6\n`] },
  ];
  const thinking = (tool: string): Edit => ({ file: LESSON, replace: ["ai_draft: true\n---", `ai_draft: true\nthinking_tool: ${tool}\n---`] });
  const checkReal = (root: string) => {
    const report = checkMarkdown({ inputs: [path.join(root, TOPIC_REL)], contentRoot: root, rulesFile: DEFAULT_RULES_FILE, minAppVersion: "0.1.0", display: relativeTo(root), idsCommand: (file) => `ids ${file}` });
    assert.ok(report.ok, JSON.stringify(report));
    return report;
  };
  const lineOf = (root: string, start: string, from = 0) => readFileSync(path.join(root, LESSON), "utf8").split("\n").findIndex((line, i) => i >= from && line.startsWith(start)) + 1;
  const hard = (report: { issues: MdIssue[] }) => errorsOf(report).filter((issue) => issue.code === "schema" || issue.code.startsWith("md_") || issue.code.startsWith("arrange_") || issue.code === "age_image_required");

  test("Chơi cycle: JSON theo thứ tự khoá của schema (prompt, layout, slots, cards, fixed, arrows, background_image, messages); mũi tên vào ô đầu đi từ ô cuối; thinking_tool vào JSON", () => {
    const root = materialize("arrange-cycle", [thinking("feedback_loop"), ...playIs(arrangeMd())]);
    const report = checkReal(root);
    assert.deepEqual(hard(report).map(brief), []);
    const data = report.topics[0]!.lessons[0]!.data as any;
    assert.equal(data.thinking_tool, "feedback_loop");
    assert.deepEqual(Object.keys(data).slice(Object.keys(data).indexOf("ai_draft"), Object.keys(data).indexOf("ai_draft") + 3), ["ai_draft", "thinking_tool", "warmup"]);
    const play = data.play;
    assert.deepEqual(Object.keys(play), ["id", "key", "type", "version", "prompt", "layout", "slots", "cards", "fixed", "arrows", "background_image", "messages"]);
    assert.deepEqual(play.slots.map((s: any) => [s.key, s.answer]), [["wc_s1", "wc_sea"], ["wc_s2", "wc_vapour"], ["wc_s3", "wc_cloud"], ["wc_s4", "wc_rain"]]);
    assert.deepEqual(Object.keys(play.cards[1]), ["key", "label", "image", "feedback"]);
    assert.deepEqual(play.fixed, ["wc_s1"]);
    assert.deepEqual(play.arrows, [
      { from: "wc_s4", to: "wc_s1", label: { en: "rain flows back", vi: "mưa chảy về" } },
      { from: "wc_s1", to: "wc_s2", label: { en: "heats up", vi: "nóng lên" } },
    ]);
    assert.deepEqual(play.background_image.alt, { en: "The water cycle", vi: "Vòng tuần hoàn của nước" });
    // Only the renderer warning (no app draws arrange_board yet) at /play.
    assert.deepEqual(report.issues.filter((issue) => issue.pointer.startsWith("/play")).map(({ code, severity }) => [code, severity]), [["format_not_rendered", "warning"]]);
  });

  test("câu arrange_board axis: axis.ends, tick dưới ô; không cần feedback thẻ, không cần hình câu", () => {
    const root = materialize("arrange-quiz", quizIs(quizMd));
    const report = checkReal(root);
    assert.deepEqual(hard(report).map(brief), []);
    const q5 = (report.topics[0]!.lessons[0]!.data as any).quiz[4];
    assert.deepEqual(Object.keys(q5), ["id", "key", "format", "version", "dok", "prompt", "hint", "explanation_correct", "explanation_wrong", "layout", "slots", "cards", "axis"]);
    assert.deepEqual(q5.axis, { ends: { low: { en: "Little sugar", vi: "Ít đường" }, high: { en: "Lots of sugar", vi: "Nhiều đường" } }, ticks: [{ slot: "q5_s2", label: { en: "5 g", vi: "5 g" } }] });
    assert.deepEqual(report.issues.filter((issue) => issue.pointer.startsWith("/quiz/4")).map(({ code }) => code), ["format_not_rendered"]);
  });

  test("lỗi đúng dòng: answer trỏ thẻ không có (md_ref_unknown), fixed trỏ ô không có, cycle không ô mốc (cycle_needs_fixed), mũi tên ở ô đầu của row", () => {
    const badAnswer = materialize("arrange-bad-answer", playIs(arrangeMd({ slots: slot("wc_s1", "wc_sea") + slot("wc_s2", "wc_steam") + slot("wc_s3", "wc_cloud") + slot("wc_s4", "wc_rain") })));
    assert.deepEqual(hard(checkReal(badAnswer)).map(brief), [{ file: LESSON, line: lineOf(badAnswer, "answer: wc_steam"), pointer: "/play/slots/1/answer", code: "md_ref_unknown" }]);

    const badFixed = materialize("arrange-bad-fixed", playIs(arrangeMd({ lines: "fixed: wc_s9\n" })));
    assert.deepEqual(hard(checkReal(badFixed)).map(brief), [{ file: LESSON, line: lineOf(badFixed, "fixed: wc_s9"), pointer: "/play/fixed/0", code: "md_ref_unknown" }]);

    const noFixed = materialize("arrange-no-fixed", playIs(arrangeMd({ lines: "" })));
    const issues = hard(checkReal(noFixed));
    assert.deepEqual(issues.map(brief), [{ file: LESSON, line: lineOf(noFixed, "layout: cycle"), pointer: "/play/layout", code: "schema" }]);
    assert.match(issues[0]!.message, /cycle_needs_fixed/);

    const rowFirstArrow = materialize("arrange-row-arrow", playIs(arrangeMd({ layout: "row", lines: "" })));
    assert.deepEqual(hard(checkReal(rowFirstArrow)).map(brief), [{ file: LESSON, line: lineOf(rowFirstArrow, "arrow.en: rain flows back"), pointer: "/play/slots/0", code: "md_bad_value" }]);
  });

  test("dòng của /play/cards: arrange_card_count và arrange_card_slot_count trỏ #### card đầu, không trỏ ## Chơi (tester 29/11)", () => {
    const twoFixed = materialize("arrange-two-fixed", playIs(arrangeMd({ lines: "fixed: wc_s1, wc_s2\n" })));
    assert.deepEqual(
      errorsOf(checkReal(twoFixed)).filter((issue) => issue.code === "arrange_card_count").map(brief),
      [{ file: LESSON, line: lineOf(twoFixed, "#### card wc_sea"), pointer: "/play/cards", code: "arrange_card_count" }],
    );
    const fiveCards = materialize("arrange-five-cards", playIs(arrangeMd({ lines: "fixed: wc_s1\n", cards: card("wc_sea", "Sea", false) + card("wc_vapour", "Vapour") + card("wc_cloud", "Cloud") + card("wc_rain", "Rain") + card("wc_snow", "Snow") })));
    const slotCount = errorsOf(checkReal(fiveCards)).filter((issue) => issue.pointer === "/play/cards");
    assert.deepEqual(slotCount.map(brief), [{ file: LESSON, line: lineOf(fiveCards, "#### card wc_sea"), pointer: "/play/cards", code: "schema" }]);
    assert.match(slotCount[0]!.message, /arrange_card_slot_count/);
  });

  test("luật theo tuổi trên markdown: thẻ thiếu ảnh (age_image_required), thẻ Chơi thiếu feedback (arrange_feedback_required), lệch thinking_tool (arrange_layout_mismatch ở dòng layout)", () => {
    const cards = "#### card wc_sea\nlabel.en: Sea\nlabel.vi: Biển\n\n" + card("wc_vapour", "Vapour", false) + card("wc_cloud", "Cloud") + card("wc_rain", "Rain");
    const root = materialize("arrange-rules", [thinking("layer"), ...playIs(arrangeMd({ cards }))]);
    const report = checkReal(root);
    assert.deepEqual(report.issues.filter((issue) => ["age_image_required", "arrange_feedback_required", "arrange_layout_mismatch"].includes(issue.code)).map(brief), [
      { file: LESSON, line: lineOf(root, "layout: cycle"), pointer: "/play/layout", code: "arrange_layout_mismatch" },
      { file: LESSON, line: lineOf(root, "#### card wc_sea"), pointer: "/play/cards/0", code: "age_image_required" },
      { file: LESSON, line: lineOf(root, "#### card wc_vapour"), pointer: "/play/cards/1", code: "arrange_feedback_required" },
    ].sort((a, b) => Number(b.code !== "arrange_layout_mismatch") - Number(a.code !== "arrange_layout_mismatch") || a.line - b.line));
    // wc_sea is the card of the fixed slot: no feedback needed.
    assert.equal(report.issues.some((issue) => issue.code === "arrange_feedback_required" && issue.pointer === "/play/cards/0"), false);
  });

  test("thinking_tool lạ: lỗi schema ở dòng frontmatter; #### lạ trong ### arrange: md_unknown_child", () => {
    const root = materialize("arrange-tool", [thinking("mind_map")]);
    assert.deepEqual(hard(checkReal(root)).map(brief), [{ file: LESSON, line: lineOf(root, "thinking_tool:"), pointer: "/thinking_tool", code: "schema" }]);
    const child = materialize("arrange-child", playIs(arrangeMd() + "#### item wc_x\nlabel.en: X\nlabel.vi: X\n\n"));
    assert.deepEqual(hard(checkReal(child)).map(({ code }) => code), ["md_unknown_child"]);
  });
});

// Topic list thumbnails (design/play-ui/topic-lessons-spec.md 2.4-2.5): frontmatter cover_image: <image key>.
describe("frontmatter cover_image", () => {
  const LESSON = LESSON_REL;
  const cover = (key: string): Edit => ({ file: LESSON, replace: ["ai_draft: true\n---", `ai_draft: true\ncover_image: ${key}\n---`] });
  const lineOf = (root: string, start: string) => readFileSync(path.join(root, LESSON), "utf8").split("\n").findIndex((line) => line.startsWith(start)) + 1;

  test("khoá hình có trong bài: JSON cover_image { image_key } sau ai_draft; không có khoá thì JSON không có cover_image", () => {
    const report = check(materialize("cover-ok", [cover("learn.explore.explore_carb")]));
    assert.deepEqual(errorsOf(report).map(brief), []);
    const data = report.topics[0]!.lessons[0]!.data as any;
    assert.deepEqual(data.cover_image, { image_key: "learn.explore.explore_carb" });
    const keys = Object.keys(data);
    assert.equal(keys[keys.indexOf("ai_draft") + 1], "cover_image");
    assert.equal("cover_image" in (check(materialize("cover-none")).topics[0]!.lessons[0]!.data as any), false);
  });

  test("khoá lạ: cover_image_unknown ở dòng cover_image:; khoá sai dạng: lỗi schema cùng dòng", () => {
    const root = materialize("cover-unknown", [cover("explore_carb")]);
    const errors = errorsOf(check(root));
    assert.deepEqual(errors.map(brief), [{ file: LESSON, line: lineOf(root, "cover_image:"), pointer: "/cover_image", code: "cover_image_unknown" }]);
    assert.match(errors[0]!.message, /có phải learn\.explore\.explore_carb\?/);
    const bad = materialize("cover-bad", [cover("Learn Explore")]);
    assert.deepEqual(errorsOf(check(bad)).map(brief), [{ file: LESSON, line: lineOf(bad, "cover_image:"), pointer: "/cover_image/image_key", code: "schema" }]);
  });
});
