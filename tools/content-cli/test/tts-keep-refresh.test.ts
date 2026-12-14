// SK-176: `tts` keeps the other language's audio when it overwrites, `tts --cache-only`, and `refresh`.
// Everything runs on temp folders with a FAKE clip cache (bytes are text); the engines are the real descriptors with a
// `load` that throws, so a run that tried to load a model fails loudly. No model, no Whisper, nothing under content/.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, mock, test } from "node:test";
import { CACHE_FORMAT, type ClipEntry } from "../src/cache.ts";
import { runIds, runImport } from "../src/markdown/command.ts";
import { normalizeEn } from "../src/normalize/en.ts";
import { DEFAULT_VI_NUMBER_STYLE } from "../src/normalize/numbers-vi.ts";
import { normalizeVi } from "../src/normalize/vi.ts";
import { collectSpoken, type Lang, type SpokenNode } from "../src/spoken.ts";
import { clipKeyOf, runTts, type TtsOptions } from "../src/tts/command.ts";
import type { EngineSpec } from "../src/tts/engine.ts";
import { kokoroEn } from "../src/tts/kokoro-en.ts";
import { DEFAULT_DTYPE } from "../src/tts/kokoro-model.ts";
import { runRefresh } from "../src/tts/refresh.ts";
import { engineFingerprint, VariantTable } from "../src/tts/variants.ts";
import { vieneuVi } from "../src/tts/vieneu-vi.ts";
import { CLI_ROOT, FIXTURE_DIR, rulesFileWithoutLaterWarnings } from "./helpers.ts";

const sha = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");
const readJson = (file: string) => JSON.parse(readFileSync(file, "utf8"));
const NO_IMAGES = mkdtempSync(path.join(tmpdir(), "sk176-no-images-"));

let loads = 0;
const stub = (engine: EngineSpec): EngineSpec => ({
  ...engine,
  async load() {
    loads++;
    throw new Error("model bị nạp trong test SK-176");
  },
});
const ENGINES: Record<Lang, EngineSpec> = { en: stub(kokoroEn()), vi: stub(vieneuVi()) };

const normalized = (lang: Lang, text: string) => (lang === "en" ? normalizeEn(text).text : normalizeVi(text, { numbers: DEFAULT_VI_NUMBER_STYLE, toneStyle: "new" }).text);
const hasLetters = (lang: Lang, text: string) => (lang === "en" ? /[A-Za-z]/ : /\p{L}/u).test(text);

/** Fake cache: one clip per distinct normalised text and language, key = the real cache key, bytes = a text. */
function makeCache(cacheDir: string, docs: Record<string, any>[], langs: Lang[] = ["en", "vi"]): Map<string, Buffer> {
  const clips: Record<string, ClipEntry> = {};
  const bytesOf = new Map<string, Buffer>();
  const variants = new VariantTable();
  for (const lang of langs) {
    mkdirSync(path.join(cacheDir, lang), { recursive: true });
    const engine = ENGINES[lang];
    for (const doc of docs) {
      for (const { node } of collectSpoken(doc.kind, doc)) {
        const text = normalized(lang, node[lang]);
        if (!hasLetters(lang, text)) continue;
        const variant = lang === "vi" ? (variants.get(engineFingerprint(engine.descriptor), text)?.variant ?? 0) : 0;
        const key = clipKeyOf(lang, engine, text, variant);
        if (clips[key]) continue;
        const bytes = Buffer.from(`fake ${lang} clip: ${text}`);
        writeFileSync(path.join(cacheDir, lang, `${key}.m4a`), bytes);
        bytesOf.set(`${lang}:${text}`, bytes);
        clips[key] = { lang, file: `${lang}/${key}.m4a`, sha256: sha(bytes), bytes: bytes.length, duration_ms: 1000, text, engine: "fake", model: "fake", voice: "fake", speed: 1, created_at: "2026-12-14T00:00:00.000Z" };
      }
    }
  }
  writeFileSync(path.join(cacheDir, "index.json"), `${JSON.stringify({ format: CACHE_FORMAT, clips }, null, 2)}\n`);
  return bytesOf;
}

async function capture<T>(run: () => Promise<T>): Promise<{ result: T; out: string }> {
  const lines: string[] = [];
  const log = mock.method(console, "log", (...args: unknown[]) => void lines.push(args.join(" ")));
  const error = mock.method(console, "error", (...args: unknown[]) => void lines.push(args.join(" ")));
  const stderr = mock.method(process.stderr, "write", (chunk: unknown) => (lines.push(String(chunk)), true));
  try {
    return { result: await run(), out: lines.join("\n") };
  } finally {
    log.mock.restore();
    error.mock.restore();
    stderr.mock.restore();
  }
}

const ttsOptions = (over: Partial<TtsOptions> & Pick<TtsOptions, "files" | "out" | "lang" | "cacheDir">): TtsOptions => ({
  force: false,
  review: false,
  reviewDir: path.join(over.out, "..", "review-unused"),
  dtype: DEFAULT_DTYPE,
  voice: "unused",
  selfCheck: false,
  maxVariants: 0,
  checkPasses: 1,
  recheck: [],
  pinVariants: [],
  checkAll: false,
  viNumbers: DEFAULT_VI_NUMBER_STYLE,
  display: (target) => target,
  cacheOnly: true,
  engine: ENGINES[over.lang],
  ...over,
});

/** Every Spoken of a written file: pointer -> node. */
function spokenOf(file: string): Map<string, SpokenNode> {
  const doc = readJson(file);
  return new Map(collectSpoken(doc.kind, doc).map(({ pointer, node }) => [pointer, node]));
}
function snapshot(dir: string): string {
  return readdirSync(dir)
    .sort()
    .map((name) => `${name}:${statSync(path.join(dir, name)).mtimeMs}:${sha(readFileSync(path.join(dir, name)))}`)
    .join("\n");
}

describe("tts: giữ audio của tiếng kia, --cache-only (SK-176)", () => {
  let root: string;
  let inputDir: string;
  let cacheDir: string;
  const files = () => [path.join(inputDir, "topic.json"), path.join(inputDir, path.basename(readdirSync(inputDir).find((name) => /^01-/.test(name))!))];
  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "sk176-tts-"));
    inputDir = path.join(root, "json", "discoverer", "an-uong-lanh-manh");
    cpSync(FIXTURE_DIR, inputDir, { recursive: true });
    cacheDir = path.join(root, "cache");
    makeCache(cacheDir, files().map((file) => readJson(file)));
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  const run = (name: string, lang: Lang, out: string, input = files(), over: Partial<TtsOptions> = {}) => capture(() => runTts(ttsOptions({ files: input, out, lang, cacheDir, ...over })));

  test("tts --lang vi trên JSON gốc (không audio.en) ghi vào out đã có audio.en cùng chữ: audio.en còn y cũ", async () => {
    const out = path.join(root, "t1", "discoverer", "an-uong-lanh-manh");
    assert.equal((await run("t1", "en", out)).result, 0);
    const before = spokenOf(path.join(out, "topic.json"));
    const lessonBefore = spokenOf(path.join(out, "01-thuc-an-cho-ta-nhung-gi.json"));
    const { result, out: log } = await run("t1", "vi", out); // input = JSON gốc, như lần chạy sai của SK-175
    assert.equal(result, 0, log);
    let kept = 0;
    for (const [name, then] of [["topic.json", before], ["01-thuc-an-cho-ta-nhung-gi.json", lessonBefore]] as const) {
      for (const [pointer, node] of spokenOf(path.join(out, name))) {
        assert.equal(node.audio?.en, then.get(pointer)?.audio?.en, `${name}#${pointer} audio.en`);
        if (node.audio?.en) kept++;
        if (hasLetters("vi", normalized("vi", node.vi))) assert.ok(node.audio?.vi, `${name}#${pointer} audio.vi`);
      }
    }
    assert.ok(kept > 50, `giữ ${kept} audio.en`);
    assert.match(log, new RegExp(`Giữ audio\\.en của file cũ.*: giữ ${kept}, bỏ 0`));
    assert.equal(loads, 0);
  });

  test("cùng ca nhưng chữ EN của một Spoken đổi: Spoken đó mất audio.en và có trong danh sách; các Spoken khác giữ", async () => {
    const out = path.join(root, "t2", "discoverer", "an-uong-lanh-manh");
    assert.equal((await run("t2", "en", out)).result, 0);
    const lessonFile = path.join(out, "01-thuc-an-cho-ta-nhung-gi.json");
    const before = spokenOf(lessonFile);
    // Input copy where the EN of the first lesson Spoken with a unique EN text changed.
    const changedDir = path.join(root, "t2-in", "discoverer", "an-uong-lanh-manh");
    cpSync(inputDir, changedDir, { recursive: true });
    const doc = readJson(path.join(changedDir, "01-thuc-an-cho-ta-nhung-gi.json"));
    const refs = collectSpoken("lesson", doc);
    const target = refs.find(({ node }) => refs.filter((other) => other.node.en === node.en).length === 1)!;
    (target.node as SpokenNode).en = `${target.node.en} Extra words.`;
    writeFileSync(path.join(changedDir, "01-thuc-an-cho-ta-nhung-gi.json"), `${JSON.stringify(doc, null, 2)}\n`);
    // The cache needs the VI clips only for this run (they are unchanged), so the same cache serves.
    const { result, out: log } = await run("t2", "vi", out, [path.join(changedDir, "topic.json"), path.join(changedDir, "01-thuc-an-cho-ta-nhung-gi.json")]);
    assert.equal(result, 0, log);
    const after = spokenOf(lessonFile);
    assert.equal(after.get(target.pointer)?.audio?.en, undefined, "Spoken đổi chữ không giữ audio.en");
    assert.ok(after.get(target.pointer)?.audio?.vi);
    assert.match(log, new RegExp(`clip en cũ không còn khớp chữ, cần tts --lang en: .*#${target.pointer.replace(/\//g, "\\/")}`));
    assert.match(log, /: giữ \d+, bỏ 1\b/);
    for (const [pointer, node] of after) if (pointer !== target.pointer) assert.equal(node.audio?.en, before.get(pointer)?.audio?.en, pointer);
  });

  test("chiều ngược lại: tts --lang en ghi đè giữ audio.vi", async () => {
    const out = path.join(root, "t3", "discoverer", "an-uong-lanh-manh");
    assert.equal((await run("t3", "vi", out)).result, 0);
    const lessonFile = path.join(out, "01-thuc-an-cho-ta-nhung-gi.json");
    const before = spokenOf(lessonFile);
    const { result, out: log } = await run("t3", "en", out);
    assert.equal(result, 0, log);
    let kept = 0;
    for (const [pointer, node] of spokenOf(lessonFile)) {
      assert.equal(node.audio?.vi, before.get(pointer)?.audio?.vi, pointer);
      if (node.audio?.vi) {
        kept++;
        assert.deepEqual(Object.keys(node.audio), ["en", "vi"].filter((lang) => node.audio?.[lang as Lang]));
      }
    }
    assert.ok(kept > 20);
    assert.match(log, /Giữ audio\.vi của file cũ.*: giữ \d+, bỏ 0/);
  });

  test("--cache-only đủ cache: exit 0, audio.<lang> = sha256 file clip, model không được nạp", async () => {
    const out = path.join(root, "t4", "discoverer", "an-uong-lanh-manh");
    const { result, out: log } = await run("t4", "en", out);
    assert.equal(result, 0, log);
    const index = readJson(path.join(cacheDir, "index.json")).clips as Record<string, ClipEntry>;
    const byKey = (key: string) => sha(readFileSync(path.join(cacheDir, index[key]!.file)));
    for (const [pointer, node] of spokenOf(path.join(out, "01-thuc-an-cho-ta-nhung-gi.json"))) {
      const key = clipKeyOf("en", ENGINES.en, normalized("en", node.en));
      assert.equal(node.audio?.en, byKey(key), pointer);
    }
    assert.equal(loads, 0);
    assert.doesNotMatch(log, /Báo cáo:/);
    assert.equal(readdirSync(cacheDir).some((name) => name.startsWith("report-")), false, "không ghi báo cáo vào cache");
  });

  test("--cache-only thiếu một clip: exit 1, in pointer + chữ, không ghi file nào, model không được nạp", async () => {
    const out = path.join(root, "t5", "discoverer", "an-uong-lanh-manh");
    assert.equal((await run("t5", "en", out)).result, 0);
    const lessonDoc = readJson(path.join(inputDir, "01-thuc-an-cho-ta-nhung-gi.json"));
    const { pointer, node } = collectSpoken("lesson", lessonDoc).find(({ node }) => hasLetters("en", normalized("en", node.en)))!;
    const key = clipKeyOf("en", ENGINES.en, normalized("en", node.en));
    const index = readJson(path.join(cacheDir, "index.json")).clips as Record<string, ClipEntry>;
    const clipFile = path.join(cacheDir, index[key]!.file);
    const clipBytes = readFileSync(clipFile);
    const indexBefore = readFileSync(path.join(cacheDir, "index.json"), "utf8");
    rmSync(clipFile);
    try {
      const outBefore = snapshot(out);
      const fresh = path.join(root, "t5-fresh", "discoverer", "an-uong-lanh-manh");
      for (const target of [out, fresh]) {
        const loadsBefore = loads;
        const { result, out: log } = await run("t5", "en", target);
        assert.equal(result, 1, log);
        assert.ok(log.includes(`#${pointer}`) && log.includes(JSON.stringify(node.en)), log);
        assert.equal(loads, loadsBefore, "model không được nạp");
      }
      assert.equal(snapshot(out), outBefore, "file --out đã có không bị đụng");
      assert.equal(existsSync(fresh), false, "không tạo thư mục --out");
      assert.equal(readFileSync(path.join(cacheDir, "index.json"), "utf8"), indexBefore);
    } finally {
      writeFileSync(clipFile, clipBytes);
    }
  });

  test("--cache-only không đi cùng --force / --check-all / --recheck / --pin-variant: exit 2", async () => {
    const out = path.join(root, "t6", "discoverer", "an-uong-lanh-manh");
    for (const over of [{ force: true }, { checkAll: true }, { recheck: ["x"] }, { pinVariants: ["x=1"] }] as Partial<TtsOptions>[]) {
      assert.equal((await run("t6", "vi", out, files(), over)).result, 2);
    }
    assert.equal(existsSync(out), false);
  });
});

describe("refresh (SK-176)", () => {
  let root: string;
  let md: string;
  let cacheDir: string;
  const TOPIC_REL = "discoverer/an-uong-lanh-manh";
  before(async () => {
    root = mkdtempSync(path.join(tmpdir(), "sk176-refresh-"));
    md = path.join(root, "md");
    cpSync(path.join(CLI_ROOT, "test", "fixtures", "markdown", "valid"), md, { recursive: true });
    cacheDir = path.join(root, "cache");
    // Fake clips for what the markdown imports to (imported once into a side folder just to read the Spoken).
    const side = path.join(root, "side");
    assert.equal((await capture(async () => runImport({ inputs: [path.join(md, TOPIC_REL)], contentRoot: md, rulesFile: rulesFileWithoutLaterWarnings(), minAppVersion: "0.1.0", cwd: md, display: (f) => f, out: side }))).result, 0);
    const dir = path.join(side, TOPIC_REL);
    makeCache(cacheDir, readdirSync(dir).map((name) => readJson(path.join(dir, name))));
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  const options = (inputs: string[], tag: string, over: Partial<Parameters<typeof runRefresh>[0]> = {}): Parameters<typeof runRefresh>[0] => ({
    inputs,
    contentRoot: md,
    rulesFile: rulesFileWithoutLaterWarnings(),
    minAppVersion: "0.1.0",
    jsonDir: path.join(root, tag, "json"),
    ttsDir: path.join(root, tag, "tts"),
    cacheDir,
    synth: false,
    selfCheck: false,
    maxVariants: 0,
    checkPasses: 1,
    dtype: DEFAULT_DTYPE,
    viNumbers: DEFAULT_VI_NUMBER_STYLE,
    cwd: md,
    display: (target) => target,
    engines: ENGINES,
    ...over,
  });

  test("một chủ đề fixture: JSON ra có audio.en và audio.vi cho mọi Spoken; build từ đầu ra này exit 0 (không báo thiếu audio)", async () => {
    const opts = options([path.join(md, TOPIC_REL)], "ok");
    const { result, out } = await capture(() => runRefresh(opts));
    assert.equal(result, 0, out);
    assert.equal(loads, 0);
    const dir = path.join(opts.ttsDir, TOPIC_REL);
    const names = readdirSync(dir).filter((name) => name.endsWith(".json"));
    assert.deepEqual(names.sort(), ["01-thuc-an-cho-ta-nhung-gi.json", "topic.json"]);
    let spoken = 0;
    for (const name of names) {
      for (const [pointer, node] of spokenOf(path.join(dir, name))) {
        spoken++;
        for (const lang of ["en", "vi"] as const) if (hasLetters(lang, normalized(lang, node[lang]))) assert.match(node.audio?.[lang] ?? "", /^[0-9a-f]{64}$/, `${name}#${pointer} audio.${lang}`);
      }
    }
    assert.ok(spoken > 50);
    assert.match(out, /refresh không tự build/);
    assert.match(out, /build .* --require-lang en,vi --split/);
    const pack = path.join(root, "ok", "pack");
    const built = spawnSync(
      process.execPath,
      [path.join(CLI_ROOT, "src", "cli.ts"), "build", path.join(dir, "topic.json"), ...names.filter((name) => name !== "topic.json").map((name) => path.join(dir, name)), "--require-lang", "en,vi", "--cache", cacheDir, "--out", pack, "--audio-format", "m4a", "--image-format", "jpeg", "--images", NO_IMAGES, "--image-cache", NO_IMAGES],
      { encoding: "utf8" },
    );
    assert.equal(built.status, 0, built.stdout + built.stderr);
    assert.doesNotMatch(built.stdout + built.stderr, /thiếu audio/);
  });

  test("một chủ đề thiếu cache: giữ file cũ, chủ đề kia vẫn cập nhật, exit khác 0", async () => {
    // Second topic = a copy of the fixture under another slug (ids blanked and refilled by `ids`) whose title has no clip in the cache.
    const other = path.join(md, "discoverer", "bai-khong-co-clip");
    cpSync(path.join(md, TOPIC_REL), other, { recursive: true });
    const edit = (file: string, change: (text: string) => string) => writeFileSync(file, change(readFileSync(file, "utf8")).replace(/^(\s*id:) [0-9a-f-]{36}\s*$/gm, "$1"));
    edit(path.join(other, "_topic.md"), (text) => text.replace("slug: an-uong-lanh-manh", "slug: bai-khong-co-clip").replace("order: 1", "order: 2").replace("en: Healthy eating", "en: A topic without any clip in the cache"));
    edit(path.join(other, "01-thuc-an-cho-ta-nhung-gi.md"), (text) => text.replace("topic: an-uong-lanh-manh", "topic: bai-khong-co-clip"));
    const ids = await capture(async () => runIds({ inputs: [other], contentRoot: md, rulesFile: rulesFileWithoutLaterWarnings(), minAppVersion: "0.1.0", cwd: md, display: (f) => f }));
    assert.equal(ids.result, 0, ids.out);
    const opts = options([path.join(md, "discoverer", "bai-khong-co-clip"), path.join(md, TOPIC_REL)], "mixed");
    // An earlier copy of the broken topic that must survive.
    const oldDir = path.join(opts.ttsDir, "discoverer", "bai-khong-co-clip");
    mkdirSync(oldDir, { recursive: true });
    writeFileSync(path.join(oldDir, "topic.json"), '{"old":true}\n');
    const { result, out } = await capture(() => runRefresh(opts));
    assert.equal(result, 1, out);
    assert.match(out, /bai-khong-co-clip: LỖI ở bước tts en/);
    assert.match(out, /thiếu clip en .*#\/title/);
    assert.equal(readFileSync(path.join(oldDir, "topic.json"), "utf8"), '{"old":true}\n');
    assert.deepEqual(readdirSync(oldDir), ["topic.json"]);
    assert.ok(existsSync(path.join(opts.ttsDir, TOPIC_REL, "topic.json")), "chủ đề đủ clip vẫn được cập nhật");
    assert.ok(spokenOf(path.join(opts.ttsDir, TOPIC_REL, "topic.json")).size > 0);
    assert.equal(loads, 0);
  });
});
