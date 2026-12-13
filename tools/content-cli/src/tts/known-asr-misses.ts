// SK-172: table of "known ASR misses" for the VI self-check. Whisper often hears a different tone or
// spelling for the same spoken word ("ong" -> "ông"); those flags are noise, not clips to re-listen to.
// Pure module (no I/O except loadMissTable): parse the table, align the reference words with what the
// machine heard, and class a flagged clip as k (technical) / q (known miss) / m (listen).
//
// Alignment rule (word level, decided in SK-172): LCS over canonical words (equal = same letters and same
// tone, whatever the position of the tone mark: hoá = hóa, loé = lóe). Each maximal run of words that
// does not match (a "hunk": x words of the reference, y words heard) is known when it can be cut into
// consecutive segments and every segment (x words -> y words) is a row of the table. A hunk with an
// empty side (a word dropped or invented) is never known. The table is one-way: x -> y.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { TTS_VI_DIR } from "./vieneu-vi.ts";
import { FLAG_LABELS } from "./self-check.ts";

export const KNOWN_MISSES_FILE = path.join(TTS_VI_DIR, "known-asr-misses.txt");
export const ARROW = "→";

const TONES = new Set(["̀", "́", "̃", "̉", "̣"]);

/** Reference or heard text -> lower-case NFC words: no punctuation, hyphen = space. */
export function words(text: string): string[] {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[-‐-―]/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean);
}

/** One word -> key that ignores where the tone mark sits (old/new style) but keeps the tone itself. */
export function canonWord(word: string): string {
  let tone = "";
  let rest = "";
  for (const ch of word.normalize("NFD")) {
    if (TONES.has(ch)) tone = ch;
    else rest += ch;
  }
  return rest + tone;
}

const canonKey = (list: string[]) => list.map(canonWord).join(" ");
const pairKey = (x: string[], y: string[]) => `${canonKey(x)}${ARROW}${canonKey(y)}`;

export type MissPair = { x: string[]; y: string[]; line: number; source?: string };
export type MissTable = {
  pairs: Map<string, MissPair>;
  maxX: number;
  maxY: number;
  errors: { line: number; message: string }[];
  warnings: { line: number; message: string }[];
};

/** Parse the table text. A bad line is an error with its line number; a repeated pair is a warning (first one wins). */
export function parseMissTable(text: string): MissTable {
  const table: MissTable = { pairs: new Map(), maxX: 1, maxY: 1, errors: [], warnings: [] };
  text.split(/\r?\n/).forEach((raw, index) => {
    const line = index + 1;
    const hash = raw.indexOf("#");
    const code = (hash >= 0 ? raw.slice(0, hash) : raw).trim();
    const source = hash >= 0 ? raw.slice(hash + 1).trim() : undefined;
    if (!code) return;
    const at = code.indexOf(ARROW);
    if (at < 0) {
      table.errors.push({ line, message: `thiếu "${ARROW}": ${JSON.stringify(code)}` });
      return;
    }
    if (code.indexOf(ARROW, at + 1) >= 0) {
      table.errors.push({ line, message: `nhiều hơn một "${ARROW}": ${JSON.stringify(code)}` });
      return;
    }
    const x = words(code.slice(0, at));
    const y = words(code.slice(at + 1));
    if (x.length === 0) return void table.errors.push({ line, message: `vế trái rỗng: ${JSON.stringify(code)}` });
    if (y.length === 0) return void table.errors.push({ line, message: `vế phải rỗng (máy bỏ mất chữ là dấu hiệu nên nghe, không nhận vào bảng): ${JSON.stringify(code)}` });
    const key = pairKey(x, y);
    const before = table.pairs.get(key);
    if (before) {
      table.warnings.push({ line, message: `cặp trùng với dòng ${before.line}: ${x.join(" ")} ${ARROW} ${y.join(" ")}` });
      return;
    }
    table.pairs.set(key, { x, y, line, source });
    table.maxX = Math.max(table.maxX, x.length);
    table.maxY = Math.max(table.maxY, y.length);
  });
  return table;
}

/** Read the table in git (tts-vi/known-asr-misses.txt); a syntax error stops the run with the line numbers. */
export function loadMissTable(file = KNOWN_MISSES_FILE): MissTable {
  if (!existsSync(file)) throw new Error(`không thấy bảng cặp nhầm quen: ${file}`);
  const table = parseMissTable(readFileSync(file, "utf8"));
  if (table.errors.length > 0) throw new Error(`${file}:\n${table.errors.map((e) => `  dòng ${e.line}: ${e.message}`).join("\n")}`);
  return table;
}

export type Hunk = { x: string[]; y: string[] };

/** LCS alignment of two word lists (compared canonically); returns the runs that do not match. */
export function diffWords(ref: string[], heard: string[]): Hunk[] {
  const a = ref.map(canonWord);
  const b = heard.map(canonWord);
  const n = a.length;
  const m = b.length;
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i]![j] = a[i] === b[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
    }
  }
  const hunks: Hunk[] = [];
  let i = 0;
  let j = 0;
  let open: Hunk | undefined;
  const close = () => {
    if (open) hunks.push(open);
    open = undefined;
  };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      close();
      i++;
      j++;
    } else if (j >= m || (i < n && lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) {
      (open ??= { x: [], y: [] }).x.push(ref[i]!);
      i++;
    } else {
      (open ??= { x: [], y: [] }).y.push(heard[j]!);
      j++;
    }
  }
  close();
  return hunks;
}

/** Can the hunk be cut into consecutive (x words -> y words) segments that are all rows of the table? Returns the segments, or null. */
export function explainHunk(hunk: Hunk, table: MissTable): Hunk[] | null {
  const { x, y } = hunk;
  if (x.length === 0 || y.length === 0) return null;
  // best[i][j] = segments that cover x[0..i) and y[0..j), fewest first; undefined = unreachable
  const best: (Hunk[] | undefined)[][] = Array.from({ length: x.length + 1 }, () => new Array<Hunk[] | undefined>(y.length + 1).fill(undefined));
  best[0]![0] = [];
  for (let i = 0; i <= x.length; i++) {
    for (let j = 0; j <= y.length; j++) {
      const here = best[i]![j];
      if (!here) continue;
      for (let di = 1; di <= table.maxX && i + di <= x.length; di++) {
        for (let dj = 1; dj <= table.maxY && j + dj <= y.length; dj++) {
          const sx = x.slice(i, i + di);
          const sy = y.slice(j, j + dj);
          if (!table.pairs.has(pairKey(sx, sy))) continue;
          const next = best[i + di]![j + dj];
          if (!next || next.length > here.length + 1) best[i + di]![j + dj] = [...here, { x: sx, y: sy }];
        }
      }
    }
  }
  return best[x.length]![y.length] ?? null;
}

export type AsrClass = "k" | "q" | "m";
export type Classification = {
  class: AsrClass;
  /** k only: why (flag code, "asr_empty", "length"). */
  reasons: string[];
  /** "x→y" for every mismatch found in the table (q, and the known part of m). */
  known_pairs: string[];
  /** "x→y" for every mismatch not in the table (m). */
  unknown_pairs: string[];
};
export type CheckLike = { flags: string[]; hyp: string[] };

const show = (h: Hunk) => `${h.x.join(" ")}${ARROW}${h.y.join(" ")}`;

/**
 * Class one flagged clip (null when it has no flag).
 * k: any flag other than asr, or a pass with nothing heard, or heard length under half / over twice the reference words.
 *    k is final: a known pair never lowers it to q.
 * q: only the asr flag and every mismatch of every pass is in the table (or is a spelling variant).
 * m: everything else (also: asr flag but no mismatch to explain it, which needs a listen).
 */
export function classifyClip(ref: string, check: CheckLike, table: MissTable): Classification | null {
  if (check.flags.length === 0) return null;
  const a = words(ref);
  const reasons: string[] = [];
  for (const flag of check.flags) if (flag !== "asr") reasons.push(flag);
  const heard = check.hyp.map(words);
  if (heard.length === 0 || heard.some((h) => h.length === 0)) reasons.push("asr_empty");
  else if (heard.some((h) => h.length < a.length / 2 || h.length > a.length * 2)) reasons.push("length");
  if (reasons.length > 0) return { class: "k", reasons, known_pairs: [], unknown_pairs: [] };

  const known: string[] = [];
  const unknown: string[] = [];
  const add = (list: string[], item: string) => {
    if (!list.includes(item)) list.push(item);
  };
  for (const h of heard) {
    for (const hunk of diffWords(a, h)) {
      const segments = explainHunk(hunk, table);
      if (segments) {
        for (const segment of segments) add(known, show(segment));
      } else if (hunk.x.length === hunk.y.length) {
        // same number of words: judge word by word so the report says which one is new
        hunk.x.forEach((word, k) => {
          const one = { x: [word], y: [hunk.y[k]!] };
          if (table.pairs.has(pairKey(one.x, one.y))) add(known, show(one));
          else add(unknown, show(one));
        });
      } else add(unknown, show(hunk));
    }
  }
  const noDiff = known.length === 0 && unknown.length === 0;
  return { class: unknown.length > 0 || noDiff ? "m" : "q", reasons: noDiff ? ["no_text_diff"] : [], known_pairs: known, unknown_pairs: unknown };
}

/** Flag codes in a tts log line ("máy nghe ra sai chữ hoặc sai thanh; ngắt quá 0,8 s") back to codes. */
export function flagCodesFromLabels(labels: string): string[] {
  const byLabel = new Map(Object.entries(FLAG_LABELS).map(([code, label]) => [label, code]));
  return labels
    .split("; ")
    .map((label) => label.trim())
    .filter(Boolean)
    .map((label) => byLabel.get(label) ?? label);
}

/** tts report: label every still-flagged clip. Used by `tts` (vi) and tested with fake CheckResult values. */
export function labelClips<T extends { text: string; check?: CheckLike }>(clips: T[], table: MissTable): { labels: Map<T, Classification>; k: number; q: number; m: number } {
  const labels = new Map<T, Classification>();
  const count = { k: 0, q: 0, m: 0 };
  for (const clip of clips) {
    if (!clip.check) continue;
    const result = classifyClip(clip.text, clip.check, table);
    if (!result) continue;
    labels.set(clip, result);
    count[result.class]++;
  }
  return { labels, ...count };
}
