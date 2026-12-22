// SK-191: the quiz lint warnings of the whole content tree as one markdown report. Reads only.
// From the repo root:
//   node tools/content-cli/scripts/quiz-lint-report.ts [--out docs/quiz-lint-2026-12-22.md]
// Same input -> same bytes (no date inside the file).
import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { checkMarkdown } from "../src/markdown/check.ts";
import { AGE_GROUPS } from "../src/build/rules.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { QUIZ_LINT_CODES, type QuizLintCode } from "../src/validate/quiz-lint.ts";

const REPO = path.resolve(import.meta.dirname, "../../..");
const outArg = process.argv.indexOf("--out");
const out = path.resolve(REPO, outArg >= 0 ? process.argv[outArg + 1]! : "docs/quiz-lint-2026-12-22.md");

const relative = (file: string) => path.relative(REPO, file).split(path.sep).join("/");
const inputs = AGE_GROUPS.map((group) => path.join(REPO, "content", group)).flatMap((dir) =>
  readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => path.join(dir, entry.name)).sort(),
);
const report = checkMarkdown({ inputs, rulesFile: DEFAULT_RULES_FILE, minAppVersion: "0.1.0", display: relative, idsCommand: relative });
if (!report.ok) {
  for (const message of report.messages) console.error(message);
  process.exit(report.exit);
}
const broken = report.topics.filter((topic) => topic.stepReached < 3);
if (broken.length > 0) {
  console.error(`Chủ đề có lỗi, luật quiz chưa chạy: ${broken.map((topic) => relative(topic.dir)).join(", ")}; chạy validate để sửa trước.`);
  process.exit(1);
}

type Question = { id: string; lesson: unknown; data: Record<string, unknown> };
/** File -> its data and age group. */
const files = new Map<string, { group: string; topic: string; data: Record<string, unknown>; line: (pointer: string) => number }>();
for (const result of report.topics) {
  const group = String(result.topic.data.age_group);
  const topic = `${group}/${result.topic.data.slug as string}`;
  for (const conv of [result.topic, ...result.lessons]) files.set(conv.doc.display, { group, topic, data: conv.data as Record<string, unknown>, line: (pointer) => conv.loc.line(pointer) });
}

type Item = { key?: string; prompt?: { en?: string }; sentence?: { en?: string }; statement?: { en?: string } };
/** The question behind a pointer ("/quiz/4/statement" -> quiz item 4), undefined for a whole-quiz line. */
function question(file: string, pointer: string): (Question & { line: number; text: string }) | undefined {
  const match = /^\/(warmup|quiz)\/(\d+)/.exec(pointer);
  const entry = files.get(file)!;
  const item = match ? (entry.data[match[1]!] as Item[])[Number(match[2])] : undefined;
  if (!item) return undefined;
  const asked = item.statement?.en ?? (item.sentence?.en ? item.sentence.en : (item.prompt?.en ?? ""));
  return { id: `${file}${match![0]}`, lesson: file, data: entry.data, line: entry.line(match![0]), text: asked };
}

type Row = { code: QuizLintCode; group: string; topic: string; file: string; line: number; key: string; text: string };
const issues = report.issues.filter((issue) => (QUIZ_LINT_CODES as readonly string[]).includes(issue.code));
/** One row per question and rule; a whole-quiz line (quiz_true_false_count) is one row of its lesson. */
const rows: Row[] = [];
for (const issue of issues) {
  const { group, topic } = files.get(issue.file)!;
  const code = issue.code as QuizLintCode;
  if (issue.related) {
    for (const entry of issue.related) {
      const asked = question(entry.file, entry.pointer)!;
      rows.push({ code, group, topic, file: entry.file, line: asked.line, key: asked.id.split("/").slice(-2).join(" "), text: asked.text });
    }
    continue;
  }
  const asked = question(issue.file, issue.pointer);
  if (asked) {
    rows.push({ code, group, topic, file: issue.file, line: asked.line, key: asked.id.split("/").slice(-2).join(" "), text: asked.text });
    continue;
  }
  const quiz = files.get(issue.file)!.data.quiz as Item[];
  const trueFalse = (quiz as (Item & { format?: string })[]).filter((item) => item.format === "true_false").length;
  rows.push({ code, group, topic, file: issue.file, line: issue.line, key: "quiz", text: `${trueFalse} câu đúng/sai trong Quiz` });
}

const table = (head: string[], body: (string | number)[][]) => [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...body.map((cells) => `| ${cells.join(" | ")} |`)];
const cell = (text: string) => text.replace(/\|/g, "\\|");
const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
/** Lesson number of a "quiz 4" key for people: items count from 1. */
const keyName = (key: string) => {
  const [section, index] = key.split(" ");
  return index === undefined ? "cả Quiz" : `${section === "warmup" ? "w" : "q"}${Number(index) + 1}`;
};
const TOPIC_LEVEL = new Set<string>(["topic_na_balance", "topic_longest_answer"]);

const summary = QUIZ_LINT_CODES.map((code) => {
  const per = AGE_GROUPS.map((group) => {
    const warnings = issues.filter((issue) => issue.code === code && files.get(issue.file)!.group === group).length;
    const questions = rows.filter((row) => row.code === code && row.group === group).length;
    return TOPIC_LEVEL.has(code) ? `${warnings} chủ đề (${questions} câu)` : code === "quiz_true_false_count" ? `${warnings} bài` : `${warnings} câu`;
  });
  return [`\`${code}\``, ...per];
});

const topics = [...new Set(rows.map((row) => row.topic))]
  .map((topic) => ({ topic, rows: rows.filter((row) => row.topic === topic) }))
  .sort((a, b) => b.rows.length - a.rows.length || compare(a.topic, b.topic));

const lines = [
  "# Rà quiz bằng máy (SK-191)",
  "",
  "File do script sinh, không sửa tay: `node tools/content-cli/scripts/quiz-lint-report.ts`. Ý nghĩa từng mã và ngưỡng: `tools/content-cli/README.md`, `content/rules.json` khoá `quiz_lint`. Tất cả là cảnh báo; bài lưu kho không tính.",
  "",
  "## 1. Tổng theo luật và nhóm tuổi",
  "",
  ...table(["Luật", ...AGE_GROUPS], summary),
  "",
  "## 2. Theo chủ đề, nhiều dòng nhất trước",
  "",
  "Số là số dòng ở mục 3 (một câu hai luật là hai dòng; `quiz_true_false_count` một dòng mỗi bài).",
  "",
  ...table(
    ["Chủ đề", "Dòng", ...QUIZ_LINT_CODES.map((code) => `\`${code}\``)],
    topics.map(({ topic, rows: own }) => [topic, own.length, ...QUIZ_LINT_CODES.map((code) => own.filter((row) => row.code === code).length || "")]),
  ),
  "",
  "## 3. Danh sách câu",
  ...topics.flatMap(({ topic, rows: own }) => [
    "",
    `### ${topic}`,
    "",
    ...table(
      ["File:dòng", "Câu", "Chữ", "Luật"],
      [...own]
        .sort((a, b) => compare(a.file, b.file) || a.line - b.line || QUIZ_LINT_CODES.indexOf(a.code) - QUIZ_LINT_CODES.indexOf(b.code))
        .map((row) => [`\`${row.file}:${row.line}\``, keyName(row.key), cell(row.text), `\`${row.code}\``]),
    ),
  ]),
  "",
];
writeFileSync(out, lines.join("\n"));
console.log(`${relative(out)}: ${rows.length} dòng, ${topics.length} chủ đề, ${issues.length} cảnh báo quiz`);
