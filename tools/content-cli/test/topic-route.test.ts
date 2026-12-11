// SK-081: ## Lộ trình of _topic.md (syntax.ts reads it) and the topic-level rules R1–R6
// (src/validate/topic-route.ts). Every code is a warning. Pure tests build a RouteTopic from a
// parsed _topic.md and hand-made lessons; the end tests run checkMarkdown on the markdown fixture.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, describe, test } from "node:test";
import { loadRules } from "../src/build/rules.ts";
import { checkMarkdown } from "../src/markdown/check.ts";
import { auditTopicDir } from "../src/quiz/command.ts";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { DEFAULT_RULES_FILE } from "../src/paths.ts";
import { checkTopicRoute, realPlayForm, THINKING_TOOLS, TOPIC_CODES, type RouteLesson, type RouteTopic, type TopicRules } from "../src/validate/topic-route.ts";
import { CLI_ROOT, rulesFileWithoutRubric } from "./helpers.ts";

const { rules } = loadRules(DEFAULT_RULES_FILE);
const DISCOVERER = rules!.discoverer!.topic as TopicRules;
const EXPLORER = rules!.explorer!.topic as TopicRules;

const SC = "single_choice";
const TF = "true_false";
const FBB = "fill_blank_bank";
const MC = "multi_choice";
const OS = "order_sequence";

type LessonSpec = { key: string; play: string; quiz: string[]; warmup?: string[]; archived?: boolean; playNote?: string; thinkingTool?: string };
type BlockSpec = { key: string; lines: string[] };

/** _topic.md with the given ## Lộ trình body (undefined: no section). */
function topicText(route: string | undefined): string {
  return [
    "---",
    "slug: song",
    "---",
    "",
    "## Tiêu đề",
    "en: Rivers",
    "vi: Sông",
    "",
    "## Câu hỏi lớn",
    "en: Where does a river go?",
    "vi: Sông chảy đi đâu?",
    "",
    "## Misconceptions",
    "",
    ...(route === undefined ? [] : ["## Lộ trình", "", route, ""]),
    "## Ghi chú",
    "Ghi chú tự do, máy không đọc.",
    "",
  ].join("\n");
}

const routeText = (blocks: BlockSpec[]) => blocks.map((block) => [`### ${block.key}`, ...block.lines, "> ghi chú bỏ qua"].join("\n")).join("\n\n");

/** A Discoverer topic whose table and lessons agree and break no rule (0 warnings). */
function baseline(): { lessons: LessonSpec[]; blocks: BlockSpec[] } {
  const lessons: LessonSpec[] = [
    { key: "01-a", play: "arrange_board/row", quiz: [SC, FBB, MC, OS, TF, TF], warmup: [SC, TF, TF] },
    { key: "02-b", play: "sort_into_groups", quiz: [SC, FBB, MC, OS, SC, TF], warmup: [SC, TF] },
    { key: "03-c", play: "arrange_board/stack", quiz: [SC, FBB, MC, OS, FBB, TF], warmup: [TF, SC, TF] },
    { key: "04-d", play: "arrange_board/table", quiz: [SC, FBB, MC, OS, OS, TF], warmup: [] },
  ];
  const tiers = [1, 2, 3, 4];
  const tools = ["sequence", "cluster", "layer", "comparison"];
  const blocks = lessons.map((lesson, i) => ({
    key: lesson.key,
    lines: [`thinking_tool: ${tools[i]}`, `play: ${lesson.play}`, `q5: ${lesson.quiz[4]}`, `q6: ${lesson.quiz[5]}`, `tier: ${tiers[i]}`, ...(i === 3 ? ["capstone: true"] : [])],
  }));
  return { lessons, blocks };
}

function run(lessons: LessonSpec[], route: string | undefined, options: { playMode?: string; group?: string; rules?: TopicRules | null } = {}) {
  const doc = parseMarkdown("topic", "/x/song/_topic.md", "_topic.md", topicText(route));
  assert.deepEqual(doc.issues, [], "## Lộ trình không gây lỗi markdown");
  const topic: RouteTopic = {
    display: "_topic.md",
    slug: "song",
    group: options.group ?? "discoverer",
    archived: false,
    ...(options.playMode ? { playMode: options.playMode } : {}),
    route: doc.sections.find((section) => section.spec.kind === "route"),
    lessons: lessons.map((lesson): RouteLesson => ({
      key: lesson.key,
      archived: lesson.archived ?? false,
      play: lesson.play,
      ...(lesson.playNote ? { playNote: lesson.playNote } : {}),
      ...(lesson.thinkingTool ? { thinkingTool: lesson.thinkingTool } : {}),
      quiz: lesson.quiz,
      warmup: lesson.warmup ?? [],
      display: `${lesson.key}.md`,
      warmupLine: 30,
    })),
  };
  return checkTopicRoute(topic, options.rules === null ? undefined : (options.rules ?? DISCOVERER));
}

const codes = (result: ReturnType<typeof run>) => result.issues.map((issue) => issue.code);
/** Line of `text` in the _topic.md, searching from the line `from` (a ### heading) when given. */
const lineOf = (route: string, text: string, from?: string) => {
  const lines = topicText(route).split("\n");
  return lines.indexOf(text, from === undefined ? 0 : lines.indexOf(from)) + 1;
};
const edit = (blocks: BlockSpec[], key: string, from: string, to: string | undefined) =>
  blocks.map((block) => (block.key !== key ? block : { key, lines: to === undefined ? block.lines.filter((line) => line !== from) : block.lines.map((line) => (line === from ? to : line)) }));

describe("SK-081 luật cấp chủ đề (topic-route.ts)", () => {
  test("bảng mẫu khớp bài, không luật nào bật: 0 cảnh báo; mọi mã là cảnh báo", () => {
    const { lessons, blocks } = baseline();
    assert.deepEqual(codes(run(lessons, routeText(blocks))), []);
    for (const level of Object.values(TOPIC_CODES)) assert.equal(level, "warning");
    assert.deepEqual(Object.keys(TOPIC_CODES).sort(), [
      "topic_curve_drop",
      "topic_format_unused",
      "topic_last_not_capstone",
      "topic_play_repeat",
      "topic_play_variety",
      "topic_quiz_same_sequence",
      "topic_route_invalid",
      "topic_route_mismatch",
      "topic_route_missing",
      "topic_route_unknown_lesson",
      "warmup_same_format",
    ]);
  });

  test("topic_curve_drop (R1): bậc bài 3 thấp hơn bài 2, đúng dòng tier", () => {
    const { lessons, blocks } = baseline();
    const route = routeText(edit(blocks, "03-c", "tier: 3", "tier: 1"));
    const result = run(lessons, route);
    assert.deepEqual(codes(result), ["topic_curve_drop"]);
    assert.equal(result.issues[0]!.line, lineOf(route, "tier: 1", "### 03-c"));
    assert.match(result.issues[0]!.message, /"03-c" bậc 1 thấp hơn bậc 2 của "02-b"/);
  });

  test("topic_play_repeat (R2): hai bài liền nhau cùng dạng Chơi", () => {
    const { lessons, blocks } = baseline();
    lessons[1]!.play = "arrange_board/row";
    const result = run(lessons, routeText(edit(blocks, "02-b", "play: sort_into_groups", "play: arrange_board/row")));
    assert.deepEqual(codes(result), ["topic_play_repeat"]);
    assert.match(result.issues[0]!.message, /"02-b" và "01-a" liền nhau cùng dạng Chơi arrange_board\/row/);
  });

  test("topic_play_variety (R2): 2 dạng Chơi (none không tính), cần 3", () => {
    const { lessons, blocks } = baseline();
    lessons[2]!.play = "none";
    lessons[3]!.play = "sort_into_groups";
    let changed = edit(blocks, "03-c", "play: arrange_board/stack", "play: none");
    changed = edit(changed, "04-d", "play: arrange_board/table", "play: sort_into_groups");
    const result = run(lessons, routeText(changed));
    assert.deepEqual(codes(result), ["topic_play_variety"]);
    assert.match(result.issues[0]!.message, /2 dạng Chơi khác nhau \(arrange_board\/row, sort_into_groups\), cần ít nhất 3/);
  });

  test("topic_quiz_same_sequence (R3): câu 1–4 trong bài + câu 5–6 theo lộ trình trùng bài trước", () => {
    const { lessons, blocks } = baseline();
    lessons[1]!.quiz = [SC, FBB, MC, OS, TF, TF];
    const result = run(lessons, routeText(edit(blocks, "02-b", "q5: single_choice", "q5: true_false")));
    assert.deepEqual(codes(result), ["topic_quiz_same_sequence"]);
    assert.equal(result.summary.sameTargetPairs, 1);
    assert.equal(result.summary.sameRealPairs, 1);
  });

  test("topic_quiz_same_sequence tắt khi lộ trình đổi câu 5 dù bài thật còn trùng (tính theo đích)", () => {
    const { lessons, blocks } = baseline();
    lessons[1]!.quiz = [SC, FBB, MC, OS, TF, TF];
    const result = run(lessons, routeText(blocks));
    assert.deepEqual(codes(result), ["topic_route_mismatch"]);
    assert.equal(result.summary.sameRealPairs, 1);
    assert.equal(result.summary.sameTargetPairs, 0);
  });

  test("topic_format_unused (R3): cả chủ đề không có order_sequence", () => {
    const { lessons, blocks } = baseline();
    for (const lesson of lessons) lesson.quiz[3] = MC;
    lessons[3]!.quiz[4] = "picture_bar_chart";
    const result = run(lessons, routeText(edit(blocks, "04-d", "q5: order_sequence", "q5: picture_bar_chart")));
    assert.deepEqual(codes(result), ["topic_format_unused"]);
    assert.match(result.issues[0]!.message, /chưa có câu Quiz nào dạng order_sequence/);
  });

  test("topic_last_not_capstone (R4): bài cuối thiếu capstone: true; bậc 3 cũng báo", () => {
    const { lessons, blocks } = baseline();
    const noCapstone = run(lessons, routeText(edit(blocks, "04-d", "capstone: true", undefined)));
    assert.deepEqual(codes(noCapstone), ["topic_last_not_capstone"]);
    assert.match(noCapstone.issues[0]!.message, /chưa có capstone: true/);
    const lowTier = run(lessons, routeText(edit(blocks, "04-d", "tier: 4", "tier: 3")));
    assert.deepEqual(codes(lowTier), ["topic_last_not_capstone"]);
    assert.match(lowTier.issues[0]!.message, /bậc 3/);
  });

  test("warmup_same_format (R5): 3 câu Khởi động cùng dạng, báo ở file bài; 2 câu cùng dạng thì không", () => {
    const { lessons, blocks } = baseline();
    lessons[0]!.warmup = [TF, TF, TF];
    lessons[1]!.warmup = [TF, TF];
    const result = run(lessons, routeText(blocks));
    assert.deepEqual(codes(result), ["warmup_same_format"]);
    assert.deepEqual([result.issues[0]!.file, result.issues[0]!.line], ["01-a.md", 30]);
  });

  test("topic_route_missing: không có ## Lộ trình thì chỉ một dòng, luật khác không chạy", () => {
    const { lessons } = baseline();
    lessons[0]!.warmup = [TF, TF, TF];
    const result = run(lessons, undefined);
    assert.deepEqual(codes(result), ["topic_route_missing"]);
    assert.equal(result.issues[0]!.line, 1);
    assert.equal(result.summary.hasRoute, false);
  });

  test("topic_route_missing: bảng thiếu khối một bài, một dòng nêu tên bài", () => {
    const { lessons, blocks } = baseline();
    const route = routeText(blocks.filter((block) => block.key !== "02-b"));
    const result = run(lessons, route);
    assert.deepEqual(codes(result), ["topic_route_missing"]);
    assert.equal(result.issues[0]!.line, lineOf(route, "## Lộ trình"));
    assert.match(result.issues[0]!.message, /thiếu khối của 1 bài: 02-b/);
  });

  test("topic_route_unknown_lesson: khoá khối không phải tên file bài, gợi ý tên gần đúng", () => {
    const { lessons, blocks } = baseline();
    const result = run(lessons, routeText([...blocks, { key: "04-dd", lines: ["thinking_tool: cluster", "play: none", "q5: true_false", "q6: true_false", "tier: 4"] }]));
    assert.deepEqual(codes(result), ["topic_route_unknown_lesson"]);
    assert.match(result.issues[0]!.message, /không có bài nào tên "04-dd\.md"; có phải "04-d"\?/);
  });

  test("topic_route_mismatch (R6): bài còn khay cũ (none) trong khi bảng ghi arrange_board/stack; một dòng mỗi bài", () => {
    const { lessons, blocks } = baseline();
    lessons[2]!.play = "none";
    lessons[2]!.playNote = "khay cũ build_tray";
    lessons[2]!.quiz[5] = SC;
    const route = routeText(blocks);
    const result = run(lessons, route);
    assert.deepEqual(codes(result), ["topic_route_mismatch"]);
    assert.equal(result.issues[0]!.line, lineOf(route, "### 03-c"));
    assert.match(result.issues[0]!.message, /Chơi khai báo arrange_board\/stack, bài là none \(khay cũ build_tray, bỏ từ SK-078\); câu 6 khai báo true_false, bài là single_choice/);
  });

  test("topic_route_invalid: khoá lạ, tier ngoài 1–4, layout lạ, format lạ, thiếu dòng, capstone ở bài không cuối", () => {
    const { lessons, blocks } = baseline();
    let changed = edit(blocks, "01-a", "tier: 1", "tier: 5");
    changed = edit(changed, "02-b", "q5: single_choice", "q5: single_choise");
    changed = edit(changed, "03-c", "play: arrange_board/stack", "play: arrange_board/ladder");
    changed = edit(changed, "03-c", "thinking_tool: layer", "thinking_tol: layer");
    changed = [...changed.slice(0, 1), { key: "02-b", lines: [...changed[1]!.lines, "capstone: true"] }, ...changed.slice(2)];
    const result = run(lessons, routeText(changed));
    const invalid = result.issues.filter((issue) => issue.code === "topic_route_invalid").map((issue) => issue.message);
    assert.equal(invalid.length, 6, invalid.join("\n"));
    assert.ok(invalid.some((message) => /"tier: 5" phải là 1, 2, 3 hoặc 4/.test(message)));
    assert.ok(invalid.some((message) => /format "single_choise" không có \(có phải "single_choice"\?\)/.test(message)));
    assert.ok(invalid.some((message) => /layout "ladder" không có/.test(message)));
    assert.ok(invalid.some((message) => /dòng "thinking_tol:" không có trong ## Lộ trình \(có phải "thinking_tool"\?\)/.test(message)));
    assert.ok(invalid.some((message) => /thiếu dòng "thinking_tool:"/.test(message)));
    assert.ok(invalid.some((message) => /capstone: true chỉ ở bài cuối "04-d"/.test(message)));
  });

  test("R2 như R1: bài thiếu khối bỏ qua, hai bài kẹp nó tính là liền nhau; play: none ngắt chuỗi", () => {
    const { lessons, blocks } = baseline();
    lessons[3]!.play = "sort_into_groups";
    const changed = edit(blocks, "04-d", "play: arrange_board/table", "play: sort_into_groups").filter((block) => block.key !== "03-c");
    const result = run(lessons, routeText(changed));
    assert.deepEqual(codes(result).sort(), ["topic_play_repeat", "topic_play_variety", "topic_route_missing"]);
    assert.match(result.issues.find((issue) => issue.code === "topic_play_repeat")!.message, /"04-d" và "02-b" liền nhau/);
    // 03-c declared play: none sits between the two baskets: no repeat.
    lessons[2]!.play = "none";
    const withNone = edit(edit(blocks, "04-d", "play: arrange_board/table", "play: sort_into_groups"), "03-c", "play: arrange_board/stack", "play: none");
    assert.ok(!codes(run(lessons, routeText(withNone))).includes("topic_play_repeat"));
  });

  test("SK-080: R6 so thinking_tool của bảng với frontmatter bài (bài chưa ghi thì không so); danh sách 12 hình lấy từ content-schema", () => {
    const { lessons, blocks } = baseline();
    lessons[0]!.thinkingTool = "sequence";
    assert.deepEqual(codes(run(lessons, routeText(blocks))), []);
    lessons[0]!.thinkingTool = "causal_chain";
    const result = run(lessons, routeText(blocks));
    assert.deepEqual(codes(result), ["topic_route_mismatch"]);
    assert.match(result.issues[0]!.message, /hình tư duy khai báo sequence, frontmatter bài ghi thinking_tool: causal_chain/);
    assert.equal(THINKING_TOOLS.length, 12);
  });

  test("khối không khớp bài nào: chỉ một dòng topic_route_unknown_lesson, các dòng sai trong khối không báo", () => {
    const { lessons, blocks } = baseline();
    const extra = { key: "05-khong-co", lines: ["thinking_tol: layer", "play: arrange_board/ladder", "tier: 9"] };
    const result = run(lessons, routeText([...blocks, extra]));
    assert.deepEqual(codes(result), ["topic_route_unknown_lesson"]);
  });

  test("bài lưu kho bỏ qua: không cần khối, bài trước và sau nó tính là liền nhau", () => {
    const { lessons, blocks } = baseline();
    lessons[2]!.archived = true;
    const without = blocks.filter((block) => block.key !== "03-c");
    assert.deepEqual(codes(run(lessons, routeText(without))), []);
    lessons[3]!.play = "sort_into_groups";
    const result = run(lessons, routeText(edit(without, "04-d", "play: arrange_board/table", "play: sort_into_groups")));
    assert.deepEqual(codes(result), ["topic_play_repeat", "topic_play_variety"]);
    assert.match(result.issues[0]!.message, /"04-d" và "02-b" liền nhau/);
  });

  test("Explorer (play_mode one_group_at_a_time): sort_into_groups và sort_into_groups/one_group là một dạng; Discoverer ghi /one_group thì invalid", () => {
    assert.equal(realPlayForm({ type: "sort_into_groups" }, false, "one_group_at_a_time"), "sort_into_groups/one_group");
    assert.equal(realPlayForm({ type: "sort_into_groups" }, false, undefined), "sort_into_groups");
    assert.equal(realPlayForm({ type: "sort_into_groups" }, true, undefined), "none");
    assert.equal(realPlayForm(undefined, false, undefined), "none");
    assert.equal(realPlayForm({ type: "arrange_board", layout: "cycle" }, false, undefined), "arrange_board/cycle");

    const lessons: LessonSpec[] = [
      { key: "01-a", play: "sort_into_groups/one_group", quiz: [SC, TF, SC, SC, SC, SC] },
      { key: "02-b", play: "arrange_board/axis", quiz: [SC, TF, SC, SC, TF, TF] },
      { key: "03-c", play: "sort_into_groups/one_group", quiz: [SC, TF, SC, SC, SC, TF] },
      { key: "04-d", play: "arrange_board/cycle", quiz: [SC, TF, SC, SC, TF, SC] },
    ];
    const blocks = lessons.map((lesson, i) => ({
      key: lesson.key,
      lines: ["thinking_tool: cluster", `play: ${i === 0 ? "sort_into_groups" : lesson.play}`, `q5: ${lesson.quiz[4]}`, `q6: ${lesson.quiz[5]}`, `tier: ${i + 1}`, ...(i === 3 ? ["capstone: true"] : [])],
    }));
    assert.deepEqual(codes(run(lessons, routeText(blocks), { playMode: "one_group_at_a_time", group: "explorer", rules: EXPLORER })), []);
    const discoverer = run(lessons, routeText(blocks), { rules: DISCOVERER });
    assert.ok(codes(discoverer).includes("topic_route_invalid"));
    assert.ok(discoverer.issues.some((issue) => /mở mọi giỏ cùng lúc/.test(issue.message)));
  });

  test("nhóm không có rules.<nhóm>.topic: không kiểm gì", () => {
    const { lessons } = baseline();
    assert.deepEqual(codes(run(lessons, undefined, { rules: null })), []);
  });
});

describe("SK-081 trên markdown (check.ts)", () => {
  const VALID = path.join(CLI_ROOT, "test", "fixtures", "markdown", "valid");
  const TOPIC_REL = "discoverer/an-uong-lanh-manh";
  const scratch = mkdtempSync(path.join(tmpdir(), "content-cli-topic-route-"));
  after(() => rmSync(scratch, { recursive: true, force: true }));
  const copy = (name: string, route?: string) => {
    const root = path.join(scratch, name);
    cpSync(VALID, root, { recursive: true });
    if (route !== undefined) {
      const file = path.join(root, TOPIC_REL, "_topic.md");
      writeFileSync(file, readFileSync(file, "utf8").replace("\n## Ghi chú", `\n## Lộ trình\n\n${route}\n\n## Ghi chú`));
    }
    return root;
  };
  const check = (root: string, topicRules?: boolean, inputs = [TOPIC_REL]) => {
    const report = checkMarkdown({
      inputs: inputs.map((input) => path.join(root, input)),
      contentRoot: root,
      rulesFile: rulesFileWithoutRubric(),
      minAppVersion: "0.1.0",
      display: (file) => path.relative(root, file),
      idsCommand: (file) => file,
      ...(topicRules === undefined ? {} : { topicRules }),
    });
    assert.ok(report.ok);
    return report;
  };
  const topicCodes = (report: ReturnType<typeof check>) => report.issues.filter((issue) => issue.code in TOPIC_CODES).map((issue) => issue.code);

  test("chủ đề chưa có ## Lộ trình: đúng một topic_route_missing ở _topic.md:1, mức cảnh báo; --topic-rules=off tắt", () => {
    const report = check(copy("missing"));
    const found = report.issues.filter((issue) => issue.code in TOPIC_CODES);
    assert.deepEqual(found.map((issue) => [issue.file, issue.line, issue.code, issue.severity]), [[`${TOPIC_REL}/_topic.md`, 1, "topic_route_missing", "warning"]]);
    assert.equal(report.topicSummaries.length, 1);
    const off = check(copy("missing-off"), false);
    assert.deepEqual(topicCodes(off), []);
    assert.deepEqual(off.topicSummaries, []);
  });

  test("## Lộ trình đọc được (không md_unknown_section), JSON topic không đổi; bài còn khay cũ → topic_route_mismatch và luật bài cuối", () => {
    const route = ["### 01-thuc-an-cho-ta-nhung-gi", "thinking_tool: cluster", "play: sort_into_groups", "q5: multi_choice", "q6: true_false", "tier: 1", "> bài lẻ của fixture"].join("\n");
    const root = copy("route", route);
    const report = check(root);
    assert.deepEqual(report.issues.filter((issue) => issue.severity === "error"), []);
    assert.deepEqual(topicCodes(report).sort(), ["topic_format_unused", "topic_last_not_capstone", "topic_route_mismatch"]);
    const mismatch = report.issues.find((issue) => issue.code === "topic_route_mismatch")!;
    assert.match(mismatch.message, /Chơi khai báo sort_into_groups, bài là none \(khay cũ build_tray/);
    const plain = check(copy("plain"));
    assert.deepEqual(report.topics[0]!.topic.data, plain.topics[0]!.topic.data, "## Lộ trình không vào topic.json");
  });

  test("lần gọi chỉ có một bài lẻ của chủ đề nhiều bài: không chạy luật cấp chủ đề", () => {
    const root = copy("partial");
    const dir = path.join(root, TOPIC_REL);
    const lesson = readFileSync(path.join(dir, "01-thuc-an-cho-ta-nhung-gi.md"), "utf8");
    // A second lesson file with fresh ids (it is not read, but the ids of the root must stay unique so
    // the topic reaches step 3, where the topic-level rules would run).
    writeFileSync(path.join(dir, "02-bai-khac.md"), lesson.replace(/^(id: [0-9a-f-]{32})[0-9a-f]{4}$/gm, "$1beef"));
    const report = check(root, undefined, [`${TOPIC_REL}/01-thuc-an-cho-ta-nhung-gi.md`]);
    assert.deepEqual(topicCodes(report), []);
    assert.deepEqual(report.topicSummaries, []);
    assert.deepEqual(report.topicSkipped, [`${TOPIC_REL}/_topic.md`]);
    // --topic-summary says the rules did not run instead of "Tổng: 0 cảnh báo cấp chủ đề".
    const cli = path.join(CLI_ROOT, "src", "cli.ts");
    const out = spawnSync(process.execPath, [cli, "validate", path.join(dir, "01-thuc-an-cho-ta-nhung-gi.md"), "--content-root", root, "--topic-summary"], { cwd: CLI_ROOT, encoding: "utf8", env: { ...process.env, INIT_CWD: CLI_ROOT } });
    assert.match(out.stdout, /--topic-summary: .*_topic\.md: lần gọi không đủ bài của chủ đề, luật cấp chủ đề không chạy/);
    assert.doesNotMatch(out.stdout, /Tổng: /);
  });

  test("CLI: --topic-summary in bảng tóm tắt; --topic-rules=off tắt mã topic_*; giá trị khác on/off thì exit 2", () => {
    const root = copy("cli");
    const cli = path.join(CLI_ROOT, "src", "cli.ts");
    const spawn = (...args: string[]) => spawnSync(process.execPath, [cli, "validate", path.join(root, TOPIC_REL), "--content-root", root, "--rules", rulesFileWithoutRubric(), ...args], { cwd: CLI_ROOT, encoding: "utf8", env: { ...process.env, INIT_CWD: CLI_ROOT } });
    const summary = spawn("--topic-summary");
    assert.equal(summary.status, 0, summary.stdout + summary.stderr);
    assert.match(summary.stdout, /\[topic_route_missing\] cảnh báo: /);
    assert.match(summary.stdout, /Lộ trình theo chủ đề \(validate --topic-summary, SK-081\):\ndiscoverer\/an-uong-lanh-manh · 1 bài · lộ trình: chưa có\n  Chơi trong bài: none → 0 dạng/);
    const off = spawn("--topic-rules=off");
    assert.equal(off.status, 0);
    assert.doesNotMatch(off.stdout, /\[topic_|\[warmup_same_format\]/);
    const bad = spawn("--topic-rules=no");
    assert.equal(bad.status, 2);
    assert.match(bad.stderr, /--topic-rules no không hợp lệ: on hoặc off/);
  });

  test("quiz audit (SK-082) đọc bậc từ ## Lộ trình (khoá khối là tên file bài)", () => {
    const route = ["### 01-thuc-an-cho-ta-nhung-gi", "thinking_tool: cluster", "play: sort_into_groups", "q5: multi_choice", "q6: true_false", "tier: 3"].join("\n");
    const dir = path.join(copy("audit", route), TOPIC_REL);
    const result = auditTopicDir(dir, path.join(dir, "_topic.md"), [path.join(dir, "01-thuc-an-cho-ta-nhung-gi.md")], () => [SC, MC, TF, FBB, OS], (file) => file);
    const lesson = (result as unknown as { template: { lessons: { tier: number | null; tier_source: string | null }[] } }).template.lessons[0]!;
    assert.deepEqual([lesson.tier, lesson.tier_source], [3, "_topic.md"]);
  });
});
