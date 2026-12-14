// `content-cli refresh <thư mục chủ đề hoặc .md>...` (SK-176): import -> tts en -> tts vi in ONE command, per topic.
// The order and the inputs are fixed so nobody can run `tts --lang vi` on the raw import (SK-175: that lost audio.en):
//   import -> <json>/<age_group>/<slug>/            (markdown -> JSON)
//   tts en -> stage/en/<age_group>/<slug>/          (input: the import; the earlier copy in <tts> is read for audio.vi)
//   tts vi -> stage/vi/<age_group>/<slug>/          (input: the EN OUTPUT)
// Only when both steps are done is the staged copy moved into <tts>/<age_group>/<slug>/: a topic that fails at any step
// leaves its earlier files in <tts> untouched, and the next topic still runs. Default is --cache-only (no model is ever
// loaded); --synth lets tts generate new clips (and VI self-check them). `build` is never run: the last lines print it.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { checkMarkdown } from "../markdown/check.ts";
import { runImport } from "../markdown/command.ts";
import type { ViNumberStyle } from "../normalize/numbers-vi.ts";
import { CLI_ROOT, REPO_ROOT } from "../paths.ts";
import type { EngineSpec } from "./engine.ts";
import { DEFAULT_VOICE } from "./kokoro-en.ts";
import type { Dtype } from "./kokoro-model.ts";
import { runTts } from "./command.ts";
import { DEFAULT_VI_VOICE } from "./vieneu-vi.ts";

export type RefreshOptions = {
  /** Topic folders or lesson .md files (one unit each). */
  inputs: string[];
  contentRoot?: string;
  rulesFile: string;
  minAppVersion: string;
  /** Where `import` writes (content/.build/json) and where the finished copies go (content/.build/tts). */
  jsonDir: string;
  ttsDir: string;
  cacheDir: string;
  /** --synth: generate clips that are not in the cache (default false = cache only). */
  synth: boolean;
  selfCheck: boolean;
  maxVariants: number;
  checkPasses: number;
  dtype: Dtype;
  viNumbers: ViNumberStyle;
  cwd: string;
  display: (target: string) => string;
  /** Tests: replace the engines (same descriptor as the real one, `load` that throws). */
  engines?: Partial<Record<"en" | "vi", EngineSpec>>;
};

const JSON_NAME = /^(topic|\d\d-.+)\.json$/;

function jsonFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((name) => JSON_NAME.test(name))
    .sort((a, b) => (a === "topic.json" ? -1 : b === "topic.json" ? 1 : a.localeCompare(b)))
    .map((name) => path.join(dir, name));
}

/** Moves the finished files into `target` (each by rename), then removes import/tts JSON that is no longer part of the topic. */
function commit(stageDir: string, target: string): string[] {
  mkdirSync(target, { recursive: true });
  const names = jsonFiles(stageDir).map((file) => path.basename(file));
  for (const name of names) {
    const partial = path.join(target, `.${name}.part-${process.pid}`);
    writeFileSync(partial, readFileSync(path.join(stageDir, name)));
    renameSync(partial, path.join(target, name));
  }
  for (const name of readdirSync(target)) if (JSON_NAME.test(name) && !names.includes(name)) rmSync(path.join(target, name), { force: true });
  return names.map((name) => path.join(target, name));
}

export async function runRefresh(options: RefreshOptions): Promise<number> {
  const stageRoot = mkdtempSync(path.join(tmpdir(), "content-cli-refresh-"));
  const done: { label: string; files: string[] }[] = [];
  const failed: { label: string; step: string }[] = [];
  const mode = options.synth ? "--synth (được sinh clip mới)" : "--cache-only (chỉ dùng clip có sẵn trong cache)";
  console.log(`refresh: ${options.inputs.length} đối số · ${mode}`);
  try {
    for (const input of options.inputs) {
      const label = options.display(input);
      const fail = (step: string) => {
        failed.push({ label, step });
        console.log(`refresh ${label}: LỖI ở bước ${step}; giữ nguyên file cũ trong ${options.display(options.ttsDir)}, làm tiếp đối số khác`);
      };
      console.log(`\n== refresh ${label}`);
      // Which <age_group>/<slug> this input is (import writes there).
      const mdOptions = {
        inputs: [input],
        contentRoot: options.contentRoot,
        rulesFile: options.rulesFile,
        minAppVersion: options.minAppVersion,
        cwd: options.cwd,
        display: options.display,
      };
      const report = checkMarkdown({ ...mdOptions, idsCommand: (file: string) => `ids ${file}` });
      if (!report.ok) {
        for (const message of report.messages) console.log(message);
        fail("import");
        continue;
      }
      if (report.topics.length !== 1) {
        console.log(`${label}: có ${report.topics.length} chủ đề; refresh nhận mỗi đối số đúng một chủ đề (thư mục chủ đề hoặc .md trong đó)`);
        fail("import");
        continue;
      }
      const data = report.topics[0]!.topic.data;
      const rel = path.join(String(data.age_group), String(data.slug));
      if (runImport({ ...mdOptions, out: options.jsonDir }) !== 0) {
        fail("import");
        continue;
      }
      const jsonTarget = path.join(options.jsonDir, rel);
      const sources = jsonFiles(jsonTarget);
      if (sources.length === 0) {
        console.log(`${options.display(jsonTarget)}: import không ra file JSON nào`);
        fail("import");
        continue;
      }
      const finalDir = path.join(options.ttsDir, rel);
      const enDir = path.join(stageRoot, "en", rel);
      const viDir = path.join(stageRoot, "vi", rel);
      const common = {
        cacheDir: options.cacheDir,
        reviewDir: path.join(options.ttsDir),
        review: false,
        force: false,
        dtype: options.dtype,
        maxVariants: options.maxVariants,
        checkPasses: options.checkPasses,
        recheck: [],
        pinVariants: [],
        checkAll: false,
        viNumbers: options.viNumbers,
        cacheOnly: !options.synth,
        display: options.display,
        previousDir: finalDir,
      };
      const en = await runTts({ ...common, files: sources, out: enDir, lang: "en", voice: DEFAULT_VOICE, selfCheck: false, engine: options.engines?.en });
      if (en !== 0) {
        fail("tts en");
        continue;
      }
      // The VI step reads the EN OUTPUT (audio.en inside), never the raw import.
      const vi = await runTts({ ...common, files: jsonFiles(enDir), out: viDir, lang: "vi", voice: DEFAULT_VI_VOICE, selfCheck: options.synth && options.selfCheck, engine: options.engines?.vi });
      if (vi !== 0) {
        fail("tts vi");
        continue;
      }
      const files = commit(viDir, finalDir);
      done.push({ label, files });
      console.log(`refresh ${label}: xong, ${files.length} file vào ${options.display(finalDir)} (audio.en và audio.vi)`);
    }
  } finally {
    rmSync(stageRoot, { recursive: true, force: true });
  }

  console.log(`\nrefresh: ${done.length} đối số xong, ${failed.length} lỗi`);
  for (const item of failed) console.log(`  LỖI ${item.label}: bước ${item.step}`);
  if (done.length > 0) {
    const arg = (file: string) => {
      const shown = path.relative(REPO_ROOT, file);
      return /[\s"'$`\\]/.test(shown) ? JSON.stringify(shown) : shown;
    };
    const list = done.flatMap((item) => item.files).map(arg).join(" ");
    const cli = path.relative(REPO_ROOT, path.join(CLI_ROOT, "src", "cli.ts"));
    console.log("\nrefresh không tự build. Build (khi không ai dùng simulator), chạy từ thư mục gốc repo:");
    console.log(`  node ${cli} build ${list} --require-lang en,vi`);
    console.log(`  node ${cli} build ${list} --require-lang en,vi --split --out content/.build/pack-split`);
    console.log("  (muốn gói đủ mọi chủ đề thì đưa thêm file của chủ đề khác, vd content/.build/tts/**/*.json)");
  }
  return failed.length > 0 ? 1 : 0;
}
