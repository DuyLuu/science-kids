#!/usr/bin/env node
// SK-161 (D0.5): measures what an Explorer child hears and sees per screen; read only, writes nothing.
// Rules: docs/learning-philosophy.md section 6 (Explorer table, K6) and content/TEMPLATE.md (fact rule 8, rule 3).
//   LEARN   a Học group: main sentence + fact (not the label), EN words; over 15 = "học_quá_15"
//           (a group without fact: the examples are read, so they count; the label does not)
//   SCREEN  a Khởi động / Quiz question: prompt + instruction + statement, EN words; over 15 = "màn_quá_15"
//   VOICE   the page voice of a Học group: label + main sentence + fact, in seconds,
//           EN 0.4 s per word, VI 0.27 s per syllable (a Vietnamese syllable = a space-separated word, a hyphen splits),
//           plus 0.4 s of pause per part read; over 12 s = "giọng_quá_12s" (EN and VI each)
//   LONGEST the longest EN and VI characters of a Học field (label, sentence, fact), for the tester
// Prints one line per finding as <file>:<line> <code> <numbers>, then a summary. Exit 0 always; a finding is a warning,
// not a build error. With --fail, exit 1 when there is any finding (for a gate).
// Usage (from the repo root):
//   node tools/content-cli/scripts/measure-explorer.ts content/explorer/goi-ten-va-nhom-dong-vat content/explorer/chuoi-thuc-an
//   node tools/content-cli/scripts/measure-explorer.ts content/explorer            (the whole group)
//   options: --all (also print the lines that pass), --fail
import path from "node:path";
import { discover, readParsed } from "../src/markdown/files.ts";
import { plainText } from "../src/terms/collect.ts";
import type { Child, Field, ParsedMd } from "../src/markdown/syntax.ts";
import { display } from "../src/paths.ts";

export const LEARN_MAX_WORDS = 15;
export const SCREEN_MAX_WORDS = 15;
export const VOICE_MAX_SECONDS = 12;
export const EN_SECONDS_PER_WORD = 0.4;
export const VI_SECONDS_PER_SYLLABLE = 0.27;
export const PAUSE_SECONDS = 0.4;

const words = (text: string): number => plainText(text).split(/[\s]+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
/** Vietnamese syllables: space-separated words, and the parts of a hyphenated loanword ("mác-ma" = 2). */
const syllables = (text: string): number => plainText(text).split(/[\s-]+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
const field = (fields: readonly Field[], name: string): Field | undefined => fields.find((entry) => entry.name === name && entry.value !== "");

export type Finding = { file: string; line: number; code: "học_quá_15" | "màn_quá_15" | "giọng_quá_12s"; detail: string };
export type Longest = { en: { chars: number; where: string }; vi: { chars: number; where: string } };
export type Measure = { findings: Finding[]; learn: number; screens: number; voiceEn: { seconds: number; where: string }; voiceVi: { seconds: number; where: string }; longest: Longest; learnMax: { words: number; where: string }; screenMax: { words: number; where: string } };

/** Measures one parsed Explorer lesson. `shown`: how the file is printed (path of the repo). */
export function measureLesson(doc: ParsedMd, shown: string, all: boolean): { findings: Finding[]; rows: string[]; stats: Omit<Measure, "findings"> } {
  const findings: Finding[] = [];
  const rows: string[] = [];
  const stats = { learn: 0, screens: 0, voiceEn: { seconds: 0, where: "" }, voiceVi: { seconds: 0, where: "" }, longest: { en: { chars: 0, where: "" }, vi: { chars: 0, where: "" } }, learnMax: { words: 0, where: "" }, screenMax: { words: 0, where: "" } };
  const add = (finding: Finding, pass: boolean) => {
    if (!pass) findings.push(finding);
    if (!pass || all) rows.push(`${finding.file}:${finding.line} ${pass ? "đạt" : finding.code} ${finding.detail}`);
  };
  for (const section of doc.sections) {
    if (section.spec.kind === "learn") {
      for (const block of section.blocks) {
        for (const child of block.children.filter((entry: Child) => entry.fields.some((f) => f.name === "sentence.en"))) {
          stats.learn++;
          const where = `${shown}:${child.line}`;
          const label = field(child.fields, "label.en");
          const sentence = field(child.fields, "sentence.en");
          const fact = field(child.fields, "fact.en");
          const examples = child.fields.filter((entry) => /^examples\.\d+\.en$/.test(entry.name));
          const labelVi = field(child.fields, "label.vi");
          const sentenceVi = field(child.fields, "sentence.vi");
          const factVi = field(child.fields, "fact.vi");
          // 1. words of the screen: main sentence + fact; a group without fact is read with its examples (the label is not counted)
          const spoken = [sentence, fact ?? undefined, ...(fact ? [] : examples)].filter((entry): entry is Field => entry !== undefined);
          const n = spoken.reduce((sum, entry) => sum + words(entry.value), 0);
          if (n > stats.learnMax.words) stats.learnMax = { words: n, where };
          add({ file: shown, line: child.line, code: "học_quá_15", detail: `${child.key} ${n} từ EN (câu chính ${sentence ? words(sentence.value) : 0} + fact ${fact ? words(fact.value) : 0}${fact ? "" : ` + ví dụ ${examples.reduce((sum, entry) => sum + words(entry.value), 0)}`}), tối đa ${LEARN_MAX_WORDS}` }, n <= LEARN_MAX_WORDS);
          // 2. page voice, EN and VI: label + sentence + fact (examples are read only when there is no fact)
          const partsEn = [label, sentence, fact, ...(fact ? [] : examples)].filter((entry): entry is Field => entry !== undefined);
          const partsVi = [labelVi, sentenceVi, factVi, ...(fact ? [] : child.fields.filter((entry) => /^examples\.\d+\.vi$/.test(entry.name)))].filter((entry): entry is Field => entry !== undefined);
          const secondsEn = partsEn.reduce((sum, entry) => sum + words(entry.value) * EN_SECONDS_PER_WORD + PAUSE_SECONDS, 0);
          const secondsVi = partsVi.reduce((sum, entry) => sum + syllables(entry.value) * VI_SECONDS_PER_SYLLABLE + PAUSE_SECONDS, 0);
          if (secondsEn > stats.voiceEn.seconds) stats.voiceEn = { seconds: secondsEn, where };
          if (secondsVi > stats.voiceVi.seconds) stats.voiceVi = { seconds: secondsVi, where };
          add({ file: shown, line: child.line, code: "giọng_quá_12s", detail: `${child.key} EN ${secondsEn.toFixed(1)} s · VI ${secondsVi.toFixed(1)} s, tối đa ${VOICE_MAX_SECONDS}` }, secondsEn <= VOICE_MAX_SECONDS && secondsVi <= VOICE_MAX_SECONDS);
          // 3. longest field (characters)
          for (const entry of [label, sentence, fact]) if (entry && plainText(entry.value).length > stats.longest.en.chars) stats.longest.en = { chars: plainText(entry.value).length, where: `${shown}:${entry.line}` };
          for (const entry of [labelVi, sentenceVi, factVi]) if (entry && plainText(entry.value).length > stats.longest.vi.chars) stats.longest.vi = { chars: plainText(entry.value).length, where: `${shown}:${entry.line}` };
        }
      }
    } else if (section.spec.kind === "quiz") {
      for (const block of section.blocks) {
        const parts = ["prompt.en", "instruction.en", "statement.en"].map((name) => field(block.fields, name)).filter((entry): entry is Field => entry !== undefined);
        if (parts.length === 0) continue;
        stats.screens++;
        const n = parts.reduce((sum, entry) => sum + words(entry.value), 0);
        if (n > stats.screenMax.words) stats.screenMax = { words: n, where: `${shown}:${block.line}` };
        add({ file: shown, line: block.line, code: "màn_quá_15", detail: `${section.spec.name} ${block.key} ${n} từ EN (${parts.map((entry) => `${entry.name.split(".")[0]} ${words(entry.value)}`).join(" + ")}), tối đa ${SCREEN_MAX_WORDS}` }, n <= SCREEN_MAX_WORDS);
      }
    }
  }
  return { findings, rows, stats };
}

function main(argv: string[]): number {
  const flags = new Set(argv.filter((arg) => arg.startsWith("--")));
  const inputs = argv.filter((arg) => !arg.startsWith("--")).map((arg) => path.resolve(arg));
  if (inputs.length === 0) {
    console.error("Cách dùng: node tools/content-cli/scripts/measure-explorer.ts <thư mục chủ đề, thư mục nhóm hoặc file bài .md>... [--all] [--fail]");
    return 2;
  }
  const found = discover(inputs, display);
  if (!found.ok) {
    for (const message of found.messages) console.error(message);
    return found.exit;
  }
  let lessons = 0;
  let findings = 0;
  const total = { learn: 0, screens: 0, voiceEn: { seconds: 0, where: "" }, voiceVi: { seconds: 0, where: "" }, longest: { en: { chars: 0, where: "" }, vi: { chars: 0, where: "" } }, learnMax: { words: 0, where: "" }, screenMax: { words: 0, where: "" } };
  const byCode = new Map<string, number>();
  for (const topic of found.topics) {
    for (const file of topic.lessons) {
      const doc = readParsed(file, display);
      const result = measureLesson(doc, display(file), flags.has("--all"));
      lessons++;
      for (const row of result.rows) console.log(row);
      for (const finding of result.findings) byCode.set(finding.code, (byCode.get(finding.code) ?? 0) + 1);
      findings += result.findings.length;
      total.learn += result.stats.learn;
      total.screens += result.stats.screens;
      if (result.stats.voiceEn.seconds > total.voiceEn.seconds) total.voiceEn = result.stats.voiceEn;
      if (result.stats.voiceVi.seconds > total.voiceVi.seconds) total.voiceVi = result.stats.voiceVi;
      if (result.stats.longest.en.chars > total.longest.en.chars) total.longest.en = result.stats.longest.en;
      if (result.stats.longest.vi.chars > total.longest.vi.chars) total.longest.vi = result.stats.longest.vi;
      if (result.stats.learnMax.words > total.learnMax.words) total.learnMax = result.stats.learnMax;
      if (result.stats.screenMax.words > total.screenMax.words) total.screenMax = result.stats.screenMax;
    }
  }
  console.log("");
  console.log(`measure-explorer: ${lessons} bài · ${total.learn} ô Học · ${total.screens} màn Khởi động/Quiz · ${findings} vượt (${[...byCode].map(([code, n]) => `${code} ${n}`).join(", ") || "không"})`);
  console.log(`  ô Học dài nhất (câu chính + fact): ${total.learnMax.words} từ EN, ${total.learnMax.where}`);
  console.log(`  màn Khởi động/Quiz dài nhất: ${total.screenMax.words} từ EN, ${total.screenMax.where}`);
  console.log(`  giọng đầu trang dài nhất: EN ${total.voiceEn.seconds.toFixed(1)} s ${total.voiceEn.where} · VI ${total.voiceVi.seconds.toFixed(1)} s ${total.voiceVi.where} (tối đa ${VOICE_MAX_SECONDS} s)`);
  console.log(`  ký tự dài nhất ô Học: EN ${total.longest.en.chars} ${total.longest.en.where} · VI ${total.longest.vi.chars} ${total.longest.vi.where}`);
  return flags.has("--fail") && findings > 0 ? 1 : 0;
}

if (import.meta.url === `file://${process.argv[1]}`) process.exit(main(process.argv.slice(2)));
