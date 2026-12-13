// SK-172: `content-cli asr-flags`: class the VI self-check flags of reports or logs that already exist
// (k technical / q known miss / m listen) without generating audio, without Python, without network.
// Inputs: content/.audio/report-*-vi.json (clips[].check) and `tts` logs (lines "  ⚑ "text": flags · máy nghe: "a" / "b"").
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { ARROW, classifyClip, flagCodesFromLabels, loadMissTable, type Classification, type MissTable } from "./known-asr-misses.ts";
import { FLAG_LABELS } from "./self-check.ts";

export type FlagRecord = { text: string; flags: string[]; hyp: string[]; topics: string[] };

const topicFromLog = (file: string) => path.basename(file).replace(/^tts-vi-/, "").replace(/\.log$/, "").replace(/^(explorer|discoverer|scientist)-/, "");

/** One report json -> one record per flagged clip. */
export function recordsFromReport(file: string, json: any): FlagRecord[] {
  const topicFile: string | undefined = (json.inputs ?? []).find((input: any) => input.kind === "topic")?.file;
  const topic = topicFile ? path.basename(path.dirname(topicFile)) : path.basename(file).replace(/^report-/, "").replace(/-vi\.json$/, "");
  const out: FlagRecord[] = [];
  for (const clip of json.clips ?? []) {
    const check = clip.check;
    if (!check || !Array.isArray(check.flags) || check.flags.length === 0) continue;
    out.push({ text: String(clip.text), flags: check.flags, hyp: check.heard ?? [], topics: [topic] });
  }
  return out;
}

/** One `tts` log -> one record per ⚑ line. */
export function recordsFromLog(file: string, text: string): FlagRecord[] {
  const out: FlagRecord[] = [];
  const topic = topicFromLog(file);
  for (const line of text.split("\n")) {
    const at = line.indexOf("⚑ ");
    if (at < 0) continue;
    const rest = line.slice(at + 2);
    if (!rest.startsWith('"')) continue;
    // "text": labels · máy nghe: "a" / "b"  (strings written by JSON.stringify)
    const quoted = /^("(?:[^"\\]|\\.)*"): (.*?) · máy nghe: (.*)$/.exec(rest.trimEnd());
    if (!quoted) continue;
    let heard: string[];
    try {
      const body = quoted[3]!;
      heard = [];
      const re = /"(?:[^"\\]|\\.)*"/g;
      for (let match = re.exec(body); match; match = re.exec(body)) heard.push(JSON.parse(match[0]));
      out.push({ text: JSON.parse(quoted[1]!), flags: flagCodesFromLabels(quoted[2]!), hyp: heard, topics: [topic] });
    } catch {
      continue;
    }
  }
  return out;
}

export function readRecords(file: string): FlagRecord[] {
  const raw = readFileSync(file, "utf8");
  return file.endsWith(".json") ? recordsFromReport(file, JSON.parse(raw)) : recordsFromLog(file, raw);
}

export type MergedClip = { text: string; flags: string[]; hyp: string[]; topics: string[]; result: Classification };

/** Same text -> one clip (as SK-170): flags, heard strings and topics are merged; every heard string is a pass. */
export function mergeRecords(records: FlagRecord[]): Map<string, FlagRecord> {
  const merged = new Map<string, FlagRecord>();
  for (const record of records) {
    const entry = merged.get(record.text) ?? { text: record.text, flags: [], hyp: [], topics: [] };
    for (const flag of record.flags) if (!entry.flags.includes(flag)) entry.flags.push(flag);
    for (const h of record.hyp) if (!entry.hyp.includes(h)) entry.hyp.push(h);
    for (const topic of record.topics) if (!entry.topics.includes(topic)) entry.topics.push(topic);
    merged.set(record.text, entry);
  }
  return merged;
}

export type AsrFlagsReport = { clips: MergedClip[]; k: MergedClip[]; q: MergedClip[]; m: MergedClip[]; rawRecords: number };

export function classifyRecords(records: FlagRecord[], table: MissTable): AsrFlagsReport {
  const clips: MergedClip[] = [];
  for (const record of mergeRecords(records).values()) {
    const result = classifyClip(record.text, record, table);
    if (result) clips.push({ ...record, topics: [...record.topics].sort(), result });
  }
  return { clips, k: clips.filter((c) => c.result.class === "k"), q: clips.filter((c) => c.result.class === "q"), m: clips.filter((c) => c.result.class === "m"), rawRecords: records.length };
}

const byTopic = (list: MergedClip[]) => {
  const map = new Map<string, MergedClip[]>();
  for (const clip of list) for (const topic of clip.topics) map.set(topic, [...(map.get(topic) ?? []), clip]);
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
};
const flagText = (clip: MergedClip) => clip.flags.map((f) => FLAG_LABELS[f] ?? f).join("; ");
const heardText = (clip: MergedClip) => clip.hyp.map((h) => JSON.stringify(h)).join(" / ");

/** Markdown: k and m by topic (to listen to or regenerate), q by pair with a clip count, then q clip by clip. */
export function renderAsrFlags(report: AsrFlagsReport, sources: string[]): string {
  const { k, q, m } = report;
  const lines = [
    "# Cờ ASR VI, phân loại tự động (SK-172)",
    "",
    `Nguồn: ${sources.length <= 4 ? sources.join(", ") : `${sources.length} file (${[...new Set(sources.map((file) => path.dirname(file)))].join(", ")})`} · ${report.rawRecords} dòng cờ, gom theo chữ còn **${report.clips.length}** clip.`,
    "",
    "| Nhóm | Số clip | Ý nghĩa |",
    "| --- | --- | --- |",
    `| (k) kỹ thuật | ${k.length} | cờ khác asr, máy nghe rỗng hoặc độ dài lệch quá nửa/gấp đôi: sinh lại hoặc nghe |`,
    `| (q) nhầm quen | ${q.length} | chỉ cờ asr, mọi chỗ lệch ở mọi lượt đều là cặp trong tts-vi/known-asr-misses.txt: lấy mẫu nghe là đủ |`,
    `| (m) cần nghe | ${m.length} | có ít nhất một chỗ lệch chưa có trong bảng |`,
    "",
    "## (k) Kỹ thuật, sinh lại hoặc nghe",
    "",
  ];
  if (k.length === 0) lines.push("(không có)", "");
  for (const [topic, list] of byTopic(k)) {
    lines.push(`### ${topic} (${list.length})`, "");
    for (const clip of list) lines.push(`- ${JSON.stringify(clip.text)} · ${clip.result.reasons.join(", ")} · ${flagText(clip)} · máy nghe: ${heardText(clip)}`);
    lines.push("");
  }
  lines.push("## (m) Cần người nghe", "");
  if (m.length === 0) lines.push("(không có)", "");
  for (const [topic, list] of byTopic(m)) {
    lines.push(`### ${topic} (${list.length})`, "");
    for (const clip of list) {
      const unknown = clip.result.unknown_pairs.length ? `lệch: ${clip.result.unknown_pairs.join("; ")}` : `không tìm ra chữ lệch · máy nghe: ${heardText(clip)}`;
      lines.push(`- ${JSON.stringify(clip.text)} · ${unknown}`);
    }
    lines.push("");
  }
  const pairs = new Map<string, number>();
  for (const clip of q) for (const pair of clip.result.known_pairs) pairs.set(pair, (pairs.get(pair) ?? 0) + 1);
  lines.push("## (q) Cờ quen, gom theo cặp", "", "| Chữ | Máy nghe | Số clip |", "| --- | --- | --- |");
  for (const [pair, n] of [...pairs.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    const [x, y] = pair.split(ARROW);
    lines.push(`| ${x} | ${y} | ${n} |`);
  }
  lines.push("", "### (q) Từng clip", "");
  for (const [topic, list] of byTopic(q)) {
    lines.push(`#### ${topic} (${list.length})`, "");
    for (const clip of list) lines.push(`- ${JSON.stringify(clip.text)} · ${clip.result.known_pairs.join("; ")}`);
    lines.push("");
  }
  return lines.join("\n");
}

export type AsrFlagsOptions = { inputs: string[]; out?: string; table?: string; display: (target: string) => string };

export function runAsrFlags(options: AsrFlagsOptions): number {
  const table = loadMissTable(options.table);
  for (const warning of table.warnings) console.error(`known-asr-misses dòng ${warning.line}: ${warning.message}`);
  const records = options.inputs.flatMap((file) => readRecords(file));
  const report = classifyRecords(records, table);
  console.log(`Cờ VI: ${records.length} dòng cờ, ${report.clips.length} clip khác nhau · (k) kỹ thuật ${report.k.length} · (q) nhầm quen ${report.q.length} · (m) cần nghe ${report.m.length} (bảng ${table.pairs.size} cặp)`);
  if (options.out) {
    mkdirSync(path.dirname(options.out), { recursive: true });
    writeFileSync(options.out, renderAsrFlags(report, options.inputs.map((file) => options.display(file))));
    console.log(`Danh sách: ${options.display(options.out)}`);
  }
  return 0;
}
