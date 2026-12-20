// Parsed markdown (syntax.ts) -> JSON of content schema v1, plus the markdown line of every value
// (locator.ts) and the issues of step 1. Mapping: content/TEMPLATE.md section D.
//
// Key order is the order of the JSON Schema `properties`, as in the hand-made fixtures of
// packages/content-schema, because build hashes pack.json byte for byte (SK-027 decision 6).
// One exception follows the fixtures: a choice option is key, label, correct, image, feedback (the
// schema lists image before correct). test/markdown.test.ts pins every order against the schema.
//
// The machine only adds `kind` and `schema_version`; nothing the markdown leaves out gets a
// default. A field with an empty value counts as absent.
import { randomUUID } from "node:crypto";
import path from "node:path";
import { legacyPlayRefs } from "../images/slots.ts";
import { escapeToken } from "../json-pointer.ts";
import { Locator } from "./locator.ts";
import { didYouMean, NEEDS_CHECK, suggest, type MdIssue } from "./source.ts";
import type { Block, Child, Field, ParsedMd, Section } from "./syntax.ts";

export const QUIZ_FORMATS_MD = ["single_choice", "multi_choice", "true_false", "fill_blank_bank", "order_sequence", "picture_bar_chart", "arrange_board"] as const;
export const LEARN_TYPES = ["explore_groups", "sentence_card", "word_list", "read_passage", "motion_scene"] as const;
/** SK-101: the ### of ## Thí nghiệm and of ## Câu hỏi mở. */
export const EXPERIMENT_TYPES = ["home_experiment"] as const;
export const OPEN_TYPES = ["open_response"] as const;
/** Types a ## Chơi block may have in markdown. build_tray is still read (SK-078) but never written: see LEGACY_PLAY_TYPES. */
export const PLAY_TYPES = ["build_tray", "sort_into_groups", "arrange_board"] as const;
/**
 * SK-078: Chơi types read through (md checks, ids) and then left out of the JSON: the lesson has no
 * `play` key and goes Học → Quiz. The block stays in markdown as material for SK-071 step 2 / SK-079;
 * validate reports it once as play_legacy_tray (validate/age-rules.ts).
 */
export const LEGACY_PLAY_TYPES: readonly string[] = ["build_tray"];
export const DIFFICULTY_KEYS = ["abstraction", "prior_knowledge", "misconception", "vocabulary", "science_skill"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** Fields only a ### (question, block, word, card) has: seeing one inside another block means a deleted heading. */
const BLOCK_MARKERS = new Set(["id", "format", "type", "version", "dok"]);

type Json = Record<string, unknown>;
type Spoken = { en?: string; vi?: string };

/** One `id:` place: ok, empty (`id:` with no value), absent (no `id:` line), invalid. */
export type IdSlot = { value: string; line: number; pointer: string; state: "ok" | "empty" | "absent" | "invalid" };

/** `misconceptionsKnown`: _topic.md has its ## Misconceptions section (else refs are not checked: no cascade). */
export type TopicRef = { id: string; folder: string; misconceptions: Map<string, string>; misconceptionsKnown: boolean };

/** Other topics and lessons under the content root (files.ts). */
export type Lookup = {
  topic(slug: string): { id?: string } | undefined;
  topicSlugs(): string[];
  lesson(topicSlug: string, lessonSlug: string): { id?: string } | undefined;
  lessonRefs(): string[];
};

/** legacyPlay (SK-078): the ## Chơi block read but left out of `data` (a build_tray). */
export type Converted = { doc: ParsedMd; data: Json; loc: Locator; issues: MdIssue[]; ids: IdSlot[]; topicRef?: TopicRef; legacyPlay?: { type: string; block: Json } };

/** `merged`: some place looked like two blocks run together (a deleted heading); later key references and foreign children are then not reported. */
type Ctx = { doc: ParsedMd; loc: Locator; issues: MdIssue[]; ids: IdSlot[]; merged: boolean };
type Owner = { label: string; pointer: string; line: number };

const assemble = (entries: [string, unknown][]): Json => {
  const out: Json = {};
  for (const [key, value] of entries) if (value !== undefined) out[key] = value;
  return out;
};

function newCtx(doc: ParsedMd): Ctx {
  return { doc, loc: new Locator(), issues: [], ids: [], merged: false };
}

function report(ctx: Ctx, line: number, pointer: string, code: string, message: string) {
  ctx.issues.push({ file: ctx.doc.display, line, pointer, code, severity: "error", message });
}

/** Reads the fields of one place (frontmatter, section, ###, ####) by name; finish() flags the rest. */
class Reader {
  private readonly byName = new Map<string, Field[]>();
  private readonly known = new Set<string>();
  private readonly patterns: { pattern: RegExp; example: string }[] = [];
  private readonly pointers = new Map<string, string>();
  /** Names found only by ignoring case ("Format:" for "format:"): reported once, read anyway. */
  private readonly caseHits = new Set<string>();
  private readonly ctx: Ctx;
  readonly owner: Owner;
  readonly fields: Field[];

  constructor(ctx: Ctx, owner: Owner, fields: Field[]) {
    this.ctx = ctx;
    this.owner = owner;
    this.fields = fields;
    for (const field of fields) {
      const list = this.byName.get(field.name) ?? [];
      list.push(field);
      this.byName.set(field.name, list);
    }
  }

  /** The field (first one with a value, else the first empty one); registers the name as known. */
  field(name: string, pointer: string): Field | undefined {
    this.known.add(name);
    if (!this.pointers.has(name)) this.pointers.set(name, pointer);
    let list = this.byName.get(name);
    if (!list) {
      // Same name in other letter case: say so at that line, then read it as if written right.
      const other = [...this.byName.keys()].find((candidate) => candidate !== name && candidate.toLowerCase() === name.toLowerCase());
      if (other === undefined) return undefined;
      list = this.byName.get(other)!;
      if (!this.caseHits.has(other)) {
        this.caseHits.add(other);
        report(this.ctx, list[0]!.line, pointer, "md_unknown_field", `tên trường viết chữ thường: "${name}:", không phải "${other}:"`);
      }
    }
    const field = list.find((entry) => entry.value !== "") ?? list[0]!;
    this.ctx.loc.mark(pointer, field.line, name);
    return field;
  }

  private isKnown(name: string): boolean {
    return this.known.has(name) || this.caseHits.has(name) || this.patterns.some(({ pattern }) => pattern.test(name));
  }

  /** Field names this place takes and does not have yet (suggestions never point at a line already there). */
  private candidates(): string[] {
    return [...this.known, ...this.patterns.map(({ example }) => example)].filter((name) => !this.byName.has(name));
  }

  /** Lines that do not belong here: repeats of a known name, and names unknown at this place. */
  private strays(): { repeats: Field[]; unknown: Field[] } {
    const repeats: Field[] = [];
    const unknown: Field[] = [];
    for (const [name, list] of this.byName) {
      if (!this.isKnown(name)) unknown.push(...list);
      else repeats.push(...list.filter((field) => field.value !== "").slice(1));
    }
    return { repeats, unknown };
  }

  /**
   * Lines of another block that landed here because a ### / #### heading was deleted: reported
   * as one line, and follow-up errors stay quiet. Signals (SK-027 L5): a stray name that only a
   * block has (id, format, type, version, dok); or stray lines that run together, either three or
   * more, or a whole group of repeats (label.en + label.vi of a deleted #### bank). Two typos
   * apart from each other are reported one by one.
   * Valid once every field of this place has been read (before its children).
   */
  get suspectMerged(): boolean {
    const { repeats, unknown } = this.strays();
    const stray = new Set([...repeats, ...unknown]);
    if (new Set([...stray].map((field) => field.name)).size < 2) return false;
    if ([...stray].some((field) => BLOCK_MARKERS.has(field.name))) return true;
    const indexes = this.fields.map((field, i) => (stray.has(field) ? i : -1)).filter((i) => i !== -1);
    const together = indexes.every((index, i) => i === 0 || index === indexes[i - 1]! + 1);
    return together && (stray.size >= 3 || unknown.length === 0);
  }

  private bad(field: Field, pointer: string, message: string) {
    report(this.ctx, field.line, pointer, "md_bad_value", `${field.name}: ${message}`);
  }

  str(name: string, pointer: string): string | undefined {
    const field = this.field(name, pointer);
    return field && field.value !== "" ? field.value : undefined;
  }

  int(name: string, pointer: string): number | undefined {
    const field = this.field(name, pointer);
    if (!field || field.value === "") return undefined;
    if (!/^[+-]?\d+$/.test(field.value)) {
      this.bad(field, pointer, `phải là số nguyên viết bằng chữ số (vd 2), đang là "${field.value}"`);
      return undefined;
    }
    return Number(field.value);
  }

  num(name: string, pointer: string): number | undefined {
    const field = this.field(name, pointer);
    if (!field || field.value === "") return undefined;
    if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(field.value)) {
      this.bad(field, pointer, `phải là số viết bằng chữ số (vd 7 hoặc 2.5), đang là "${field.value}"`);
      return undefined;
    }
    return Number(field.value);
  }

  bool(name: string, pointer: string): boolean | undefined {
    const field = this.field(name, pointer);
    if (!field || field.value === "") return undefined;
    if (field.value !== "true" && field.value !== "false") {
      this.bad(field, pointer, `viết true hoặc false (chữ thường, không ngoặc kép), đang là "${field.value}"`);
      return undefined;
    }
    return field.value === "true";
  }

  /** `a, b, c` -> ["a", "b", "c"]; one key is still a list. */
  keys(name: string, pointer: string): { keys: string[]; field: Field } | undefined {
    const field = this.field(name, pointer);
    if (!field || field.value === "") return undefined;
    const parts = field.value.split(",").map((part) => part.trim());
    if (/[[\];]/.test(field.value) || parts.some((part) => part === "" || /\s/.test(part))) {
      this.bad(field, pointer, `danh sách key viết trên một dòng, cách nhau bằng dấu phẩy, không ngoặc, vd "${name}: ${name === "term_keys" ? "nutrient, protein" : "q2_energy"}"; đang là "${field.value}"`);
      return undefined;
    }
    parts.forEach((_, i) => this.ctx.loc.mark(`${pointer}/${i}`, field.line, name));
    return { keys: parts, field };
  }

  /** `<prefix>.en` + `<prefix>.vi` (or `en` + `vi` when prefix is ""). */
  pair(prefix: string, pointer: string): Spoken | undefined {
    const nameOf = (lang: string) => (prefix ? `${prefix}.${lang}` : lang);
    const en = this.field(nameOf("en"), `${pointer}/en`);
    const vi = this.field(nameOf("vi"), `${pointer}/vi`);
    const present = [en, vi].filter((field): field is Field => field !== undefined);
    const filled = present.filter((field) => field.value !== "");
    if (filled.length === 0) {
      // Lines written but left empty: a "missing" error points at them, not at the heading.
      if (present.length > 0) this.ctx.loc.mark(pointer, Math.min(...present.map((field) => field.line)), prefix);
      return undefined;
    }
    this.ctx.loc.mark(pointer, Math.min(...filled.map((field) => field.line)), prefix);
    return assemble([
      ["en", en?.value || undefined],
      ["vi", vi?.value || undefined],
    ]) as Spoken;
  }

  /** `<prefix>.brief`, `<prefix>.alt.en`, `<prefix>.alt.vi` -> { alt, brief }. */
  image(prefix: string, pointer: string): Json | undefined {
    const brief = this.field(`${prefix}.brief`, `${pointer}/brief`);
    const alt = this.pair(`${prefix}.alt`, `${pointer}/alt`);
    const lines = [brief?.value ? brief.line : undefined, alt ? this.ctx.loc.line(`${pointer}/alt`) : undefined].filter((line): line is number => line !== undefined);
    if (lines.length === 0) return undefined;
    this.ctx.loc.mark(pointer, Math.min(...lines), prefix);
    return assemble([
      ["alt", alt],
      ["brief", brief?.value || undefined],
    ]);
  }

  /** `<prefix>.<n>.en|vi` (or `<n>.en|vi`), n = 1, 2, 3… with no gap -> array. */
  numbered(prefix: string, pointer: string): Spoken[] {
    const pattern = new RegExp(`^${prefix ? `${prefix.replace(/\./g, "\\.")}\\.` : ""}(\\d+)\\.(en|vi)$`);
    this.patterns.push({ pattern, example: `${prefix ? `${prefix}.` : ""}1.en` });
    const numbers = new Map<number, number>();
    for (const field of this.fields) {
      const match = pattern.exec(field.name);
      if (match && !numbers.has(Number(match[1]))) numbers.set(Number(match[1]), field.line);
    }
    const sorted = [...numbers.keys()].sort((a, b) => a - b);
    const gap = sorted.findIndex((n, i) => n !== i + 1);
    if (gap !== -1) {
      const n = sorted[gap]!;
      const field = this.fields.find((entry) => pattern.exec(entry.name)?.[1] !== undefined && Number(pattern.exec(entry.name)![1]) === n)!;
      const what = prefix ? `${prefix}.<n>` : "ý chính";
      this.bad(field, pointer, `${what} đánh số liền từ 1 (1, 2, 3…); đang có ${sorted.join(", ")}`);
    }
    const out: Spoken[] = [];
    for (const n of sorted) {
      const raw = this.fields.find((entry) => Number(pattern.exec(entry.name)?.[1]) === n)!.name.replace(/\.(en|vi)$/, "");
      const spoken = this.pair(raw, `${pointer}/${out.length}`);
      if (spoken) out.push(spoken);
    }
    if (out.length > 0) this.ctx.loc.mark(pointer, Math.min(...[...numbers.values()]), prefix);
    return out;
  }

  /**
   * SK-188: `<prefix>.<n>: a | b | c` lines (n = 1, 2, 3… with no gap), in number order, each as its
   * cells (trimmed, split at "|"). The caller reads the cells; `pointer` of each row is `<pointer>/<index>`.
   */
  rows(prefix: string, pointer: string): { cells: string[]; line: number; pointer: string }[] {
    const pattern = new RegExp(`^${prefix.replace(/\./g, "\\.")}\\.(\\d+)$`);
    this.patterns.push({ pattern, example: `${prefix}.1` });
    const found = this.fields.flatMap((field) => {
      const match = pattern.exec(field.name);
      return match ? [{ n: Number(match[1]), field }] : [];
    });
    found.sort((a, b) => a.n - b.n);
    const gap = found.findIndex((entry, i) => entry.n !== i + 1);
    if (gap !== -1) this.bad(found[gap]!.field, pointer, `${prefix}.<n> đánh số liền từ 1 (1, 2, 3…); đang có ${found.map((entry) => entry.n).join(", ")}`);
    return found.map(({ field }, i) => {
      const at = `${pointer}/${i}`;
      this.ctx.loc.mark(at, field.line, field.name);
      return { cells: field.value.split("|").map((cell) => cell.trim()), line: field.line, pointer: at };
    });
  }

  /** `<prefix>.<key>.en|vi` -> { key: Spoken } in line order. */
  keyed(prefix: string, pointer: string): { value: Record<string, Spoken>; lines: Map<string, number> } | undefined {
    const pattern = new RegExp(`^${prefix.replace(/\./g, "\\.")}\\.([^.]+)\\.(en|vi)$`);
    this.patterns.push({ pattern, example: `${prefix}.<key nhóm>.en` });
    const keys: string[] = [];
    const lines = new Map<string, number>();
    for (const field of this.fields) {
      const key = pattern.exec(field.name)?.[1];
      if (key !== undefined && !keys.includes(key)) {
        keys.push(key);
        lines.set(key, field.line);
      }
    }
    const value: Record<string, Spoken> = {};
    for (const key of keys) {
      const spoken = this.pair(`${prefix}.${key}`, `${pointer}/${escapeToken(key)}`);
      if (spoken) value[key] = spoken;
    }
    if (Object.keys(value).length === 0) return undefined;
    this.ctx.loc.mark(pointer, Math.min(...lines.values()), prefix);
    return { value, lines };
  }

  /** Unknown names, repeated names, [CẦN KIỂM] inside a value. `quiet`: the block's format/type is unknown. */
  finish(quiet = false) {
    const merged = this.suspectMerged;
    if (merged && !quiet) {
      this.ctx.merged = true;
      const { repeats, unknown } = this.strays();
      const lines = [...repeats, ...unknown].sort((a, b) => a.line - b.line);
      const first = lines[0]!;
      const what = repeats.length > 0 && unknown.length > 0 ? "dòng viết lại hoặc không dùng được" : repeats.length > 0 ? "trường viết hai lần" : "trường không dùng được";
      report(this.ctx, first.line, this.owner.pointer, unknown.length > 0 ? "md_unknown_field" : "md_duplicate_field", `${lines.length} ${what} ở ${this.owner.label} (dòng ${lines.map((field) => field.line).join(", ")}); nếu từ dòng ${first.line} là một câu hay khối khác thì thiếu tiêu đề ### (hoặc ####) ngay phía trên`);
    }
    for (const [name, list] of this.byName) {
      if (!this.isKnown(name)) {
        if (quiet || merged) continue;
        const hint = didYouMean(name, this.candidates());
        for (const field of list) {
          report(this.ctx, field.line, this.owner.pointer, "md_unknown_field", `trường "${name}" không dùng được ở ${this.owner.label}.${hint}`);
        }
        continue;
      }
      const filled = list.filter((field) => field.value !== "");
      if (merged) continue;
      for (const extra of filled.slice(1)) {
        report(this.ctx, extra.line, this.pointers.get(name) ?? this.owner.pointer, "md_duplicate_field", `"${name}" viết hai lần ở ${this.owner.label} (lần đầu ở dòng ${filled[0]!.line}); giữ một dòng`);
      }
    }
    for (const field of this.fields) {
      if (field.value.includes(NEEDS_CHECK)) {
        report(this.ctx, field.line, this.pointers.get(field.name) ?? this.owner.pointer, "md_bad_value", `${field.name}: không viết ${NEEDS_CHECK} trong giá trị (trẻ sẽ thấy); chuyển thành dòng "> ${NEEDS_CHECK} …" ngay dưới`);
      }
    }
  }
}

/** `id:` of the frontmatter or a ###. Empty or absent -> a placeholder id in memory only (md_id_missing). */
function readId(ctx: Ctx, reader: Reader, pointer: string, headingLine: number, tracked = true): string {
  const at = `${pointer}/id`;
  const field = reader.field("id", at);
  if (!field || field.value === "") {
    if (tracked) ctx.ids.push({ value: "", line: field?.line ?? headingLine, pointer: at, state: field ? "empty" : "absent" });
    if (!field) ctx.loc.mark(at, headingLine, "id");
    return randomUUID();
  }
  if (!UUID.test(field.value)) {
    report(ctx, field.line, at, "md_id_invalid", `id "${field.value}" không phải UUID chữ thường dạng 8-4-4-4-12; xoá giá trị (để "id:" trống) rồi chạy ids để máy cấp mã mới`);
    ctx.ids.push({ value: field.value, line: field.line, pointer: at, state: "invalid" });
    return field.value;
  }
  ctx.ids.push({ value: field.value, line: field.line, pointer: at, state: "ok" });
  return field.value;
}

function section(doc: ParsedMd, json: string): Section | undefined {
  return doc.sections.find((entry) => entry.spec.json === json);
}

function blockStart(ctx: Ctx, block: Block | Child): Reader {
  ctx.loc.block(block.pointer, block.line, block.heading);
  ctx.loc.mark(`${block.pointer}/key`, block.line, `key (tên trong "${block.heading}")`);
  return new Reader(ctx, { label: block.heading, pointer: block.pointer, line: block.line }, block.fields);
}

/** `## Tiêu đề` style: en: + vi:. */
function pairSection(ctx: Ctx, doc: ParsedMd, json: string): Spoken | undefined {
  const entry = section(doc, json);
  if (!entry) return undefined;
  const reader = new Reader(ctx, { label: entry.heading, pointer: entry.pointer, line: entry.line }, entry.fields);
  const value = reader.pair("", entry.pointer);
  ctx.loc.block(entry.pointer, entry.line, entry.heading);
  reader.finish();
  return value;
}

type ChildBuilder = (ctx: Ctx, child: Child, reader: Reader) => Json;

/** `#### <type> <key>` children of a block, by allowed type; others are md_unknown_child. */
function readChildren(ctx: Ctx, block: Block, owner: string, allowed: Record<string, ChildBuilder>, quiet = false): Map<string, Json[]> {
  const out = new Map<string, Json[]>(Object.keys(allowed).map((type) => [type, []]));
  const names = Object.keys(allowed);
  for (const child of block.children) {
    const build = allowed[child.type];
    if (!build) {
      if (quiet || ctx.merged) continue;
      const usable = names.length > 0 ? `Dùng được: ${names.map((name) => `#### ${name}`).join(", ")}` : `${owner} không có dòng #### nào bên dưới`;
      report(ctx, child.line, block.pointer, "md_unknown_child", `"#### ${child.type}" không dùng được trong ${owner}.${didYouMean(child.type, names)} ${usable}`);
      continue;
    }
    const reader = blockStart(ctx, child);
    const value = build(ctx, child, reader);
    reader.finish();
    out.get(child.type)!.push(value);
  }
  return out;
}

const choiceOption: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const correct = reader.bool("correct", `${p}/correct`);
  const image = reader.image("image", `${p}/image`);
  // SK-044: why this wrong option is not right (content-schema refs: wrong options only).
  const feedback = reader.pair("feedback", `${p}/feedback`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["correct", correct],
    ["image", image],
    ["feedback", feedback],
  ]);
};

const bankWord: ChildBuilder = (_ctx, child, reader) => {
  const label = reader.pair("label", `${child.pointer}/label`);
  const image = reader.image("image", `${child.pointer}/image`);
  // SK-044: only on a word that is not in answers (content-schema refs).
  const feedback = reader.pair("feedback", `${child.pointer}/feedback`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["image", image],
    ["feedback", feedback],
  ]);
};

const sequenceItem: ChildBuilder = (_ctx, child, reader) => {
  const label = reader.pair("label", `${child.pointer}/label`);
  const image = reader.image("image", `${child.pointer}/image`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["image", image],
  ]);
};

const bar: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const image = reader.image("image", `${p}/image`);
  const value = reader.num("value", `${p}/value`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["image", image],
    ["value", value],
  ]);
};

const exploreGroup: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const color = reader.str("color", `${p}/color`);
  const sentence = reader.pair("sentence", `${p}/sentence`);
  const image = reader.image("image", `${p}/image`);
  const examples = reader.numbered("examples", `${p}/examples`);
  // SK-070: "Bé có biết?" (Explorer); optional. age-rules checks length, repeats and age group.
  const fact = reader.pair("fact", `${p}/fact`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["color", color],
    ["sentence", sentence],
    ["image", image],
    ["examples", examples],
    ["fact", fact],
  ]);
};

const trayGroup: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const color = reader.str("color", `${p}/color`);
  const role = reader.str("role", `${p}/role`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["color", color],
    ["role", role],
  ]);
};

/** Tray items: `group:` is checked against the tray's groups after all children are read. */
const trayItem: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const groupField = reader.field("group", `${p}/group`);
  const group = groupField?.value || undefined;
  const image = reader.image("image", `${p}/image`);
  const item = assemble([
    ["key", child.key],
    ["label", label],
    ["group", group],
    ["image", image],
  ]);
  if (groupField && group) (item as Json & { [GROUP_LINE]?: number })[GROUP_LINE] = groupField.line;
  return item;
};
const GROUP_LINE = Symbol("group line");

/** SK-071: a basket of sort_into_groups. */
const sortGroup: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const color = reader.str("color", `${p}/color`);
  const image = reader.image("image", `${p}/image`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["color", color],
    ["image", image],
  ]);
};

/** SK-071: a card of sort_into_groups; `group:` is checked against the baskets like a tray item. */
const sortItem: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const groupField = reader.field("group", `${p}/group`);
  const group = groupField?.value || undefined;
  const image = reader.image("image", `${p}/image`);
  const feedback = reader.pair("feedback", `${p}/feedback`);
  const item = assemble([
    ["key", child.key],
    ["label", label],
    ["group", group],
    ["image", image],
    ["feedback", feedback],
  ]);
  if (groupField && group) (item as Json & { [GROUP_LINE]?: number })[GROUP_LINE] = groupField.line;
  return item;
};

/**
 * SK-101: bold vocab words of a read_passage paragraph. `**word**` names the vocab term whose term.en
 * matches the word (case aside; -s, -es, -ies, -d, -ed, -ing forms); `**word**{key}` names the term
 * by key. Returns the text without the marks and where each word sits (UTF-16 units, the indexes of
 * JS strings and of NSRange in Swift). `error`: a `**` left open.
 */
export type BoldMark = { word: string; key?: string; start: number; length: number };
export function parseBoldTerms(text: string): { text: string; marks: BoldMark[]; error?: string } {
  const marks: BoldMark[] = [];
  let out = "";
  let last = 0;
  for (const match of text.matchAll(/\*\*([^*]+?)\*\*(?:\{([^}]*)\})?/g)) {
    out += text.slice(last, match.index);
    const word = match[1]!;
    marks.push({ word, ...(match[2] !== undefined ? { key: match[2].trim() } : {}), start: out.length, length: word.length });
    out += word;
    last = match.index! + match[0].length;
  }
  out += text.slice(last);
  if (out.includes("**")) return { text: out, marks, error: "dấu ** chưa đóng: viết **từ** (hai dấu sao mỗi bên)" };
  return { text: out, marks };
}

/** Whether a bold word is a form of the vocab term (both lower case). */
export function isTermForm(word: string, term: string): boolean {
  if (word === term) return true;
  const forms = [`${term}s`, `${term}es`, `${term}d`, `${term}ed`, `${term}ing`];
  if (term.endsWith("y")) forms.push(`${term.slice(0, -1)}ies`, `${term.slice(0, -1)}ied`);
  if (term.endsWith("e")) forms.push(`${term.slice(0, -1)}ing`);
  return forms.includes(word);
}

const BOLD = Symbol("bold marks");
type WithBold = Json & { [BOLD]?: { marks: BoldMark[]; line: number } };

/** SK-101: a paragraph of read_passage; bold words are resolved against ## Từ vựng later (resolveBold). */
const readParagraph: ChildBuilder = (ctx, child, reader) => {
  const p = child.pointer;
  const text = reader.pair("text", `${p}/text`);
  const image = reader.image("image", `${p}/image`);
  const fact = reader.pair("fact", `${p}/fact`);
  let marks: BoldMark[] = [];
  if (text?.en !== undefined) {
    const parsed = parseBoldTerms(text.en);
    const line = ctx.loc.line(`${p}/text/en`);
    if (parsed.error) report(ctx, line, `${p}/text/en`, "md_bad_value", `text.en: ${parsed.error}`);
    text.en = parsed.text;
    marks = parsed.marks;
  }
  if (text?.vi?.includes("**")) {
    report(ctx, ctx.loc.line(`${p}/text/vi`), `${p}/text/vi`, "md_bad_value", "text.vi: chỉ in đậm từ vựng ở text.en (phụ đề tiếng Việt không có từ chạm được); bỏ dấu **");
  }
  const paragraph: WithBold = assemble([
    ["key", child.key],
    ["text", text],
    ["image", image],
    ["fact", fact],
  ]);
  if (marks.length > 0) paragraph[BOLD] = { marks, line: ctx.loc.line(`${p}/text/en`) };
  return paragraph;
};

/** Fills `terms` of each paragraph from its bold words (md_ref_unknown for a word with no term); keeps the key order of the schema. */
function resolveBold(ctx: Ctx, p: string, paragraphs: Json[], vocab: Json[]) {
  paragraphs.forEach((paragraph, i) => {
    const bold = (paragraph as WithBold)[BOLD];
    delete (paragraph as WithBold)[BOLD];
    if (!bold) return;
    const terms: Json[] = [];
    const keys = vocab.map((term) => String(term.key));
    for (const mark of bold.marks) {
      let key: string | undefined;
      if (mark.key !== undefined) {
        if (keys.includes(mark.key)) key = mark.key;
        else report(ctx, bold.line, `${p}/paragraphs/${i}/text/en`, "md_ref_unknown", `text.en: **${mark.word}**{${mark.key}}: không có từ nào ở ## Từ vựng có key "${mark.key}".${didYouMean(mark.key, keys)} Đang có: ${keys.join(", ") || "(chưa có)"}`);
      } else {
        const word = mark.word.toLowerCase();
        key = vocab.find((term) => typeof (term.term as Spoken | undefined)?.en === "string" && isTermForm(word, (term.term as Spoken).en!.toLowerCase()))?.key as string | undefined;
        if (key === undefined) report(ctx, bold.line, `${p}/paragraphs/${i}/text/en`, "md_ref_unknown", `text.en: **${mark.word}** không trùng term.en của từ nào ở ## Từ vựng; khác dạng thì ghi key ngay sau: **${mark.word}**{<key>}. Đang có: ${keys.join(", ") || "(chưa có)"}`);
      }
      if (key !== undefined) terms.push({ term_key: key, start: mark.start, length: mark.length });
    }
    if (terms.length === 0) return;
    const out: Json = {};
    for (const [field, value] of Object.entries(paragraph)) {
      out[field] = value;
      if (field === "text") out.terms = terms;
    }
    for (const field of Object.keys(paragraph)) delete paragraph[field];
    Object.assign(paragraph, out);
  });
}

/** SK-101: a choice that is never scored (#### think, #### predict, #### observe): label and picture, no correct. */
const pictureChoice: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const label = reader.pair("label", `${p}/label`);
  const image = reader.image("image", `${p}/image`);
  return assemble([
    ["key", child.key],
    ["label", label],
    ["image", image],
  ]);
};

/** SK-101: an item of the shared icon library (no picture of its own). */
const material: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const materialId = reader.str("material_id", `${p}/material_id`);
  const label = reader.pair("label", `${p}/label`);
  return assemble([
    ["key", child.key],
    ["material_id", materialId],
    ["label", label],
  ]);
};

const experimentStep: ChildBuilder = (_ctx, child, reader) => {
  const p = child.pointer;
  const text = reader.pair("text", `${p}/text`);
  const adult = reader.pair("adult", `${p}/adult`);
  const image = reader.image("image", `${p}/image`);
  return assemble([
    ["key", child.key],
    ["text", text],
    ["adult", adult],
    ["image", image],
  ]);
};

const openPoint: ChildBuilder = (_ctx, child, reader) => {
  const text = reader.pair("text", `${child.pointer}/text`);
  return assemble([
    ["key", child.key],
    ["text", text],
  ]);
};

/** `{ question, options }` of a stop-and-think page or of Dự đoán / Quan sát; undefined when nothing is written. Marks the pointer. */
function choicePrompt(ctx: Ctx, pointer: string, question: Spoken | undefined, options: Json[], extra: [string, unknown][] = []): Json | undefined {
  if (question === undefined && options.length === 0 && extra.every(([, value]) => value === undefined)) return undefined;
  const lines = [...extra.map(([name]) => `${pointer}/${name}`), `${pointer}/question`, `${pointer}/options/0`].filter((at) => ctx.loc.has(at)).map((at) => ctx.loc.line(at));
  if (lines.length > 0) ctx.loc.mark(pointer, Math.min(...lines), pointer.slice(pointer.lastIndexOf("/") + 1));
  return assemble([...extra, ["question", question], ["options", options.length > 0 ? options : undefined]]);
}

/** `group:` of each item names a #### group of the block (tray items, sort cards); drops the line marker. */
function checkItemGroups(ctx: Ctx, block: Block, p: string, groups: Json[], items: Json[]): string[] {
  const groupKeys = groups.map((group) => String(group.key));
  items.forEach((item, i) => {
    const key = item.group as string | undefined;
    const line = (item as Json & { [GROUP_LINE]?: number })[GROUP_LINE];
    delete (item as Json & { [GROUP_LINE]?: number })[GROUP_LINE];
    if (key !== undefined && line !== undefined && !groupKeys.includes(key)) {
      report(ctx, line, `${p}/items/${i}/group`, "md_ref_unknown", `group: không có #### group "${key}" trong ${block.heading}.${didYouMean(key, groupKeys)} Đang có: ${groupKeys.join(", ") || "(chưa có)"}`);
    }
  });
  return groupKeys;
}

/**
 * SK-080: the board of an arrange_board (Chơi block or quiz item). Block lines: `layout:`, `fixed:`
 * (keys of #### slot, comma list), `axis.low.*` / `axis.high.*` (axis), `background_image.*` (stack,
 * cycle). `#### slot <key>`: `answer:` (key of a #### card), `label.*`, `arrow.*` (label of the arrow
 * that comes into this slot from the slot before; cycle: into the first slot from the last), `tick.*`
 * (axis: measure under the slot). `#### card <key>`: `label.*`, `image.*`, `feedback.*`. Slots in
 * file order are the board order (row, axis: left to right; stack: top down; cycle: arrow order).
 * Returns the JSON fields in schema order: layout, slots, cards, fixed, axis, arrows, background_image.
 */
function arrangeBoard(ctx: Ctx, block: Block, reader: Reader, owner: string): [string, unknown][] {
  const p = block.pointer;
  const layoutField = reader.field("layout", `${p}/layout`);
  const layout = layoutField?.value || undefined;
  const fixed = reader.keys("fixed", `${p}/fixed`);
  const low = reader.pair("axis.low", `${p}/axis/ends/low`);
  const high = reader.pair("axis.high", `${p}/axis/ends/high`);
  const background = reader.image("background_image", `${p}/background_image`);
  type Extra = { answerLine?: number; arrow?: { label: Spoken; line: number }; tick?: { label: Spoken; line: number } };
  const extras: Extra[] = [];
  const slotBuilder: ChildBuilder = (_ctx, child, slotReader) => {
    const cp = child.pointer;
    const label = slotReader.pair("label", `${cp}/label`);
    const answerField = slotReader.field("answer", `${cp}/answer`);
    // Read here so the field is known (no md_unknown_field); their pointers are set below, once the
    // index of the arrow or tick in its own array is known.
    const arrow = slotReader.pair("arrow", `${cp}/arrow`);
    const tick = slotReader.pair("tick", `${cp}/tick`);
    extras.push({
      answerLine: answerField?.value ? answerField.line : undefined,
      arrow: arrow ? { label: arrow, line: ctx.loc.line(`${cp}/arrow`) } : undefined,
      tick: tick ? { label: tick, line: ctx.loc.line(`${cp}/tick`) } : undefined,
    });
    return assemble([
      ["key", child.key],
      ["label", label],
      ["answer", answerField?.value || undefined],
    ]);
  };
  const cardBuilder: ChildBuilder = (_ctx, child, cardReader) => {
    const cp = child.pointer;
    const label = cardReader.pair("label", `${cp}/label`);
    const image = cardReader.image("image", `${cp}/image`);
    const feedback = cardReader.pair("feedback", `${cp}/feedback`);
    return assemble([
      ["key", child.key],
      ["label", label],
      ["image", image],
      ["feedback", feedback],
    ]);
  };
  const children = readChildren(ctx, block, owner, { slot: slotBuilder, card: cardBuilder }, reader.suspectMerged);
  const slots = children.get("slot")!;
  const cards = children.get("card")!;
  // Tester 29/11: /slots and /cards (arrange_card_count, arrange_card_slot_count…) point at the first
  // #### slot / #### card, not at the block heading.
  for (const type of ["slot", "card"] as const) {
    const first = block.children.find((child) => child.type === type);
    if (first) ctx.loc.mark(`${p}/${type}s`, first.line);
  }
  const slotKeys = slots.map((slot) => String(slot.key));
  const cardKeys = cards.map((card) => String(card.key));
  slots.forEach((slot, i) => {
    const line = extras[i]?.answerLine;
    const answer = slot.answer as string | undefined;
    if (answer !== undefined && line !== undefined && !cardKeys.includes(answer)) {
      report(ctx, line, `${p}/slots/${i}/answer`, "md_ref_unknown", `answer: không có #### card "${answer}" trong ${block.heading}.${didYouMean(answer, cardKeys)} Đang có: ${cardKeys.join(", ") || "(chưa có)"}`);
    }
  });
  checkKeys(ctx, fixed, `${p}/fixed`, slotKeys, "#### slot");

  const arrows: Json[] = [];
  extras.forEach((extra, i) => {
    if (!extra.arrow) return;
    const from = i > 0 ? slotKeys[i - 1] : layout === "cycle" ? slotKeys[slotKeys.length - 1] : undefined;
    if (from === undefined || slotKeys.length < 2) {
      report(ctx, extra.arrow.line, `${p}/slots/${i}`, "md_bad_value", `arrow: ô đầu tiên không có mũi tên đi vào (chỉ layout cycle mới có mũi tên từ ô cuối về ô đầu); arrow.* ghi ở ô mà mũi tên chỉ tới`);
      return;
    }
    const at = `${p}/arrows/${arrows.length}`;
    ctx.loc.mark(at, extra.arrow.line, "arrow");
    ctx.loc.mark(`${at}/label`, extra.arrow.line, "arrow");
    arrows.push({ from, to: slotKeys[i], label: extra.arrow.label });
  });
  if (arrows.length > 0) ctx.loc.mark(`${p}/arrows`, ctx.loc.line(`${p}/arrows/0`), "arrow");
  const ticks: Json[] = [];
  extras.forEach((extra, i) => {
    if (!extra.tick) return;
    const at = `${p}/axis/ticks/${ticks.length}`;
    ctx.loc.mark(at, extra.tick.line, "tick");
    ctx.loc.mark(`${at}/label`, extra.tick.line, "tick");
    ticks.push({ slot: slotKeys[i], label: extra.tick.label });
  });
  let axis: Json | undefined;
  if (low || high || ticks.length > 0) {
    const lines = [low && ctx.loc.line(`${p}/axis/ends/low`), high && ctx.loc.line(`${p}/axis/ends/high`), ticks.length > 0 && ctx.loc.line(`${p}/axis/ticks/0`)].filter((line): line is number => typeof line === "number");
    ctx.loc.mark(`${p}/axis`, Math.min(...lines), "axis");
    if (low || high) ctx.loc.mark(`${p}/axis/ends`, Math.min(...lines), "axis");
    axis = assemble([
      ["ends", low || high ? assemble([["low", low], ["high", high]]) : undefined],
      ["ticks", ticks.length > 0 ? ticks : undefined],
    ]);
  }
  return [
    ["layout", layout],
    ["slots", slots],
    ["cards", cards],
    ["fixed", fixed?.keys],
    ["axis", axis],
    ["arrows", arrows.length > 0 ? arrows : undefined],
    ["background_image", background],
  ];
}

/** messages object from its entries; marks /messages at its first line. undefined when none is written. */
function messagesOf(ctx: Ctx, p: string, entries: [string, unknown][]): Json | undefined {
  const object = entries.some(([, value]) => value !== undefined) ? assemble(entries) : undefined;
  if (object) {
    const lines = entries.flatMap(([name, value]) => (value !== undefined ? [ctx.loc.line(`${p}/messages/${name}`)] : []));
    ctx.loc.mark(`${p}/messages`, Math.min(...lines), "messages");
  }
  return object;
}

function checkKeys(ctx: Ctx, used: { keys: string[]; field: Field } | undefined, pointer: string, targets: string[], what: string) {
  if (!used) return;
  used.keys.forEach((key, i) => {
    if (targets.includes(key)) return;
    report(ctx, used.field.line, `${pointer}/${i}`, "md_ref_unknown", `${used.field.name}: không có ${what} "${key}".${didYouMean(key, targets)} Đang có: ${targets.join(", ") || "(chưa có)"}`);
  });
}

function quizItem(ctx: Ctx, block: Block, topic: TopicRef, lookup: Lookup): Json {
  const p = block.pointer;
  const reader = blockStart(ctx, block);
  const formatField = reader.field("format", `${p}/format`);
  const format = formatField?.value || undefined;
  const known = format !== undefined && (QUIZ_FORMATS_MD as readonly string[]).includes(format);
  // A block that is not a recognisable question (no known format, wrong heading level) gets no md_id_missing.
  const id = readId(ctx, reader, p, block.line, known && !block.levelError);
  if (known) reader.owner.label = `${block.heading} (câu ${format})`;
  if (!format) {
    report(ctx, formatField?.line ?? block.line, `${p}/format`, "md_unknown_format", `${block.heading} thiếu "format:"; dùng được: ${QUIZ_FORMATS_MD.join(", ")}`);
  } else if (!known) {
    report(ctx, formatField!.line, `${p}/format`, "md_unknown_format", `format "${format}" không có.${didYouMean(format, QUIZ_FORMATS_MD)} Dùng được: ${QUIZ_FORMATS_MD.join(", ")}`);
  }
  const version = reader.int("version", `${p}/version`);
  const dok = reader.int("dok", `${p}/dok`);
  const prompt = reader.pair("prompt", `${p}/prompt`);
  const instruction = reader.pair("instruction", `${p}/instruction`);
  const image = reader.image("image", `${p}/image`);
  const hint = reader.pair("hint", `${p}/hint`);
  const explanationCorrect = reader.pair("explanation_correct", `${p}/explanation_correct`);
  const explanationWrong = reader.pair("explanation_wrong", `${p}/explanation_wrong`);

  const misconceptionField = reader.field("misconception", `${p}/misconception_id`);
  let misconceptionId: string | undefined;
  if (misconceptionField?.value) {
    misconceptionId = topic.misconceptions.get(misconceptionField.value);
    if (misconceptionId === undefined && topic.misconceptionsKnown) {
      const keys = [...topic.misconceptions.keys()];
      report(ctx, misconceptionField.line, `${p}/misconception_id`, "md_ref_unknown", `misconception: "${misconceptionField.value}" không có trong ## Misconceptions của _topic.md.${didYouMean(misconceptionField.value, keys)} Đang có: ${keys.join(", ") || "(chưa có)"}`);
    }
  }

  const kind = reader.str("recall_from.kind", `${p}/recall_from/kind`);
  const note = reader.pair("recall_from.note", `${p}/recall_from/note`);
  const lessonField = reader.field("recall_from.lesson", `${p}/recall_from/lesson_id`);
  let lessonId: string | undefined;
  if (lessonField?.value) {
    const [topicSlug, lessonSlug, ...more] = lessonField.value.split("/");
    if (!topicSlug || !lessonSlug || more.length > 0) {
      report(ctx, lessonField.line, `${p}/recall_from/lesson_id`, "md_bad_value", `recall_from.lesson: viết <slug chủ đề>/<slug bài>, vd an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi; đang là "${lessonField.value}"`);
    } else {
      const found = lookup.lesson(topicSlug, lessonSlug);
      if (!found) {
        report(ctx, lessonField.line, `${p}/recall_from/lesson_id`, "md_ref_unknown", `recall_from.lesson: không có bài "${lessonField.value}" trong gốc nội dung.${didYouMean(lessonField.value, lookup.lessonRefs())}`);
      } else if (!found.id) {
        report(ctx, lessonField.line, `${p}/recall_from/lesson_id`, "md_ref_unknown", `recall_from.lesson: bài "${lessonField.value}" chưa có id; chạy ids cho bài đó trước`);
      } else lessonId = found.id;
    }
  }
  let recallFrom: Json | undefined;
  if (kind !== undefined || note !== undefined || lessonField?.value) {
    recallFrom = assemble([
      ["kind", kind],
      ["note", note],
      ["lesson_id", lessonId ?? (lessonField?.value ? lessonField.value : undefined)],
    ]);
  }

  const base: [string, unknown][] = [
    ["id", id],
    ["key", block.key],
    ["format", format],
    ["version", version],
    ["dok", dok],
    ["prompt", prompt],
    ["instruction", instruction],
    ["image", image],
    ["hint", hint],
    ["explanation_correct", explanationCorrect],
    ["explanation_wrong", explanationWrong],
    ["misconception_id", misconceptionId],
    ["recall_from", recallFrom],
  ];
  const owner = `${block.heading} (câu ${format ?? "?"})`;
  if (!known) {
    // Unknown format: no per-format fields, no children, no "unknown field" noise (one error only).
    reader.finish(true);
    return assemble(base);
  }
  let extra: [string, unknown][] = [];
  if (format === "single_choice" || format === "multi_choice") {
    const children = readChildren(ctx, block, owner, { option: choiceOption }, reader.suspectMerged);
    extra = [["options", children.get("option")]];
  } else if (format === "true_false") {
    const answer = reader.bool("answer", `${p}/answer`);
    const statement = reader.pair("statement", `${p}/statement`);
    const speaker = reader.str("speaker", `${p}/speaker`);
    const labelTrue = reader.pair("labels.true", `${p}/labels/true`);
    const labelFalse = reader.pair("labels.false", `${p}/labels/false`);
    let labels: Json | undefined;
    if (labelTrue || labelFalse) {
      labels = assemble([
        ["true", labelTrue],
        ["false", labelFalse],
      ]);
      const lines = [labelTrue && ctx.loc.line(`${p}/labels/true`), labelFalse && ctx.loc.line(`${p}/labels/false`)].filter((line): line is number => typeof line === "number");
      ctx.loc.mark(`${p}/labels`, Math.min(...lines), "labels");
    }
    // SK-044: what the app says when the child taps the wrong side (only that side; content-schema refs).
    const feedbackTrue = reader.pair("feedback_true", `${p}/feedback_true`);
    const feedbackFalse = reader.pair("feedback_false", `${p}/feedback_false`);
    readChildren(ctx, block, owner, {}, reader.suspectMerged);
    extra = [
      ["answer", answer],
      ["statement", statement],
      ["speaker", speaker],
      ["labels", labels],
      ["feedback_true", feedbackTrue],
      ["feedback_false", feedbackFalse],
    ];
  } else if (format === "fill_blank_bank") {
    const sentence = reader.pair("sentence", `${p}/sentence`);
    const answers = reader.keys("answers", `${p}/answers`);
    const children = readChildren(ctx, block, owner, { bank: bankWord }, reader.suspectMerged);
    const bank = children.get("bank")!;
    checkKeys(ctx, answers, `${p}/answers`, bank.map((word) => String(word.key)), "#### bank");
    extra = [
      ["sentence", sentence],
      ["bank", bank],
      ["answers", answers?.keys],
    ];
  } else if (format === "order_sequence") {
    const answer = reader.keys("answer", `${p}/answer`);
    const children = readChildren(ctx, block, owner, { item: sequenceItem }, reader.suspectMerged);
    const items = children.get("item")!;
    checkKeys(ctx, answer, `${p}/answer`, items.map((item) => String(item.key)), "#### item");
    extra = [
      ["items", items],
      ["answer", answer?.keys],
    ];
  } else if (format === "picture_bar_chart") {
    const title = reader.pair("chart.title", `${p}/chart/title`);
    const unit = reader.pair("chart.unit", `${p}/chart/unit`);
    const children = readChildren(ctx, block, owner, { bar, option: choiceOption }, reader.suspectMerged);
    extra = [
      [
        "chart",
        assemble([
          ["title", title],
          ["unit", unit],
          ["bars", children.get("bar")],
        ]),
      ],
      ["options", children.get("option")],
    ];
  } else if (format === "arrange_board") {
    // SK-080: #### slot / #### card, same lines as the Chơi block (arrangeBoard) without prompt and messages.
    extra = arrangeBoard(ctx, block, reader, owner);
  }
  reader.finish();
  return assemble([...base, ...extra]);
}

type VocabCheck = (vocabKeys: () => string[], vocab: () => Json[]) => void;

/** SK-188: both languages of a scene text, or scene_lang_missing when only one is written (the schema alone says "thiếu trường bắt buộc"). */
function sceneText(ctx: Ctx, reader: Reader, prefix: string, pointer: string, code = "scene_lang_missing"): Spoken | undefined {
  const value = reader.pair(prefix, pointer);
  if (value === undefined) return undefined;
  const missing = (["en", "vi"] as const).filter((lang) => !value[lang]);
  if (missing.length > 0) report(ctx, ctx.loc.line(pointer), pointer, code, `${prefix}: thiếu ${missing.map((lang) => `${prefix}.${lang}`).join(" và ")}; mọi chữ trong cảnh có cả EN và VI`);
  return value;
}

/** Marks `pointer` (an object made of several lines) at the first line of the given child pointers. */
function markFirst(ctx: Ctx, pointer: string, children: string[], name: string) {
  const lines = children.filter((at) => ctx.loc.has(at)).map((at) => ctx.loc.line(at));
  if (lines.length > 0) ctx.loc.mark(pointer, Math.min(...lines), name);
}

const SCENE_NUMBER = /^[+-]?(\d+(\.\d+)?|\.\d+)$/;

/** SK-188: `#### layer <key>`: `shape:` (primitive) or `image.*` (image layer), colours, position and size, start values, `orbit.*`. */
const sceneLayer: ChildBuilder = (ctx, child, reader) => {
  const p = child.pointer;
  const kindLine = reader.str("kind", `${p}/kind`);
  if (kindLine === "label") {
    // SK-188 (nhãn): `kind: label`, `label.en|vi`, `x`, `y`, `anchor`, `tone`, `opacity` (optional); no image/shape/size.
    // Fields a label cannot have are still read (so no md_unknown_field) and left to the schema, which rejects them.
    const label = sceneText(ctx, reader, "label", `${p}/label`, "scene_label_lang_missing");
    const num = (name: string) => reader.num(name, `${p}/${name}`);
    const [x, y, opacity] = ["x", "y", "opacity"].map(num);
    const anchor = reader.str("anchor", `${p}/anchor`);
    const tone = reader.str("tone", `${p}/tone`);
    const extras = Object.fromEntries(["w", "h", "rotation", "scale"].map((name) => [name, num(name)]));
    const shape = reader.str("shape", `${p}/shape`);
    const image = reader.image("image", `${p}/image`);
    return assemble([["key", child.key], ["kind", "label"], ["image", image], ["shape", shape], ["label", label], ["x", x], ["y", y], ["w", extras.w], ["h", extras.h], ["rotation", extras.rotation], ["scale", extras.scale], ["anchor", anchor], ["tone", tone], ["opacity", opacity]]);
  }
  const shape = reader.str("shape", `${p}/shape`);
  const image = reader.image("image", `${p}/image`);
  ctx.loc.mark(`${p}/kind`, child.line, "kind");
  const color = reader.str("color", `${p}/color`);
  const darkColor = reader.str("dark_color", `${p}/dark_color`);
  const num = (name: string) => reader.num(name, `${p}/${name}`);
  const [x, y, w, h, rotation, opacity, scale, angle, radius, fill] = ["x", "y", "w", "h", "rotation", "opacity", "scale", "angle", "radius", "fill"].map(num);
  const orbitParts = ["cx", "cy", "radius"].map((name) => reader.num(`orbit.${name}`, `${p}/orbit/${name}`));
  markFirst(ctx, `${p}/orbit`, ["cx", "cy", "radius"].map((name) => `${p}/orbit/${name}`), "orbit");
  const orbit = orbitParts.some((part) => part !== undefined) ? assemble([["cx", orbitParts[0]], ["cy", orbitParts[1]], ["radius", orbitParts[2]]]) : undefined;
  const orbitAngle = num("orbit_angle");
  const thickness = num("thickness");
  const dots = reader.int("dots", `${p}/dots`);
  const dotSize = num("dot_size");
  return assemble([
    ["key", child.key],
    ["kind", kindLine ?? (shape !== undefined ? "primitive" : "image")],
    ["image", image],
    ["shape", shape],
    ["color", color],
    ["dark_color", darkColor],
    ["x", x], ["y", y], ["w", w], ["h", h],
    ["rotation", rotation], ["opacity", opacity], ["scale", scale], ["angle", angle], ["radius", radius], ["fill", fill],
    ["orbit", orbit],
    ["orbit_angle", orbitAngle],
    ["thickness", thickness],
    ["dots", dots],
    ["dot_size", dotSize],
  ]);
};

/** SK-188: `#### track <key>`: `layer:`, `prop:`, `kf.<n>: <t> | <value> | <ease>` (ease optional, default linear). */
const sceneTrack: ChildBuilder = (ctx, child, reader) => {
  const p = child.pointer;
  const layer = reader.str("layer", `${p}/layer`);
  const prop = reader.str("prop", `${p}/prop`);
  const frames = reader.rows("kf", `${p}/frames`).map((row) => {
    const [t, v, ease] = row.cells;
    const bad = (why: string) => report(ctx, row.line, row.pointer, "md_bad_value", `kf: ${why}; viết "kf.<n>: <t> | <giá trị> | <easing>" (easing có thể bỏ), số viết bằng dấu chấm, vd "kf.2: 29.5 | 360 | ease_in_out"; đang là "${row.cells.join(" | ")}"`);
    if (row.cells.length < 2 || row.cells.length > 3 || !SCENE_NUMBER.test(t ?? "") || !SCENE_NUMBER.test(v ?? "") || (row.cells.length === 3 && !ease)) {
      bad("mỗi mốc có 2 hoặc 3 ô (t, giá trị, easing), t và giá trị là số");
      return undefined;
    }
    ctx.loc.mark(`${row.pointer}/t`, row.line, "kf");
    ctx.loc.mark(`${row.pointer}/v`, row.line, "kf");
    if (ease !== undefined) ctx.loc.mark(`${row.pointer}/ease`, row.line, "kf");
    return assemble([["t", Number(t)], ["v", Number(v)], ["ease", ease]]);
  });
  return assemble([
    ["key", child.key],
    ["layer", layer],
    ["prop", prop],
    ["frames", frames.length > 0 ? frames.filter((frame) => frame !== undefined) : undefined],
  ]);
};

/** SK-188: `#### cue <key>`: `t:`, `run_seconds:` (optional), `say.en|vi` (subtitle and clip), `alt.en|vi` (VoiceOver). */
const sceneCue: ChildBuilder = (ctx, child, reader) => {
  const p = child.pointer;
  const t = reader.num("t", `${p}/t`);
  const runSeconds = reader.num("run_seconds", `${p}/run_seconds`);
  const say = sceneText(ctx, reader, "say", `${p}/say`);
  const alt = sceneText(ctx, reader, "alt", `${p}/alt`);
  return assemble([["key", child.key], ["t", t], ["run_seconds", runSeconds], ["say", say], ["alt", alt]]);
};

/** SK-188: `#### predict <key>` (an option of the guess): `label.*`, `image.*`, `correct: true` on the right one. */
const sceneOption: ChildBuilder = (ctx, child, reader) => {
  const p = child.pointer;
  const label = sceneText(ctx, reader, "label", `${p}/label`);
  const image = reader.image("image", `${p}/image`);
  const correct = reader.bool("correct", `${p}/correct`);
  return assemble([["key", child.key], ["label", label], ["image", image], ["correct", correct]]);
};

function lessonBlock(ctx: Ctx, block: Block, allowedTypes: readonly string[], sectionName: string, later: (check: VocabCheck) => void): Json {
  const p = block.pointer;
  const reader = blockStart(ctx, block);
  const typeField = reader.field("type", `${p}/type`);
  const type = typeField?.value || undefined;
  const id = readId(ctx, reader, p, block.line, type !== undefined && allowedTypes.includes(type) && !block.levelError);
  const version = reader.int("version", `${p}/version`);
  const minAppVersion = reader.str("min_app_version", `${p}/min_app_version`);
  const base: [string, unknown][] = [
    ["id", id],
    ["key", block.key],
    ["type", type],
    ["version", version],
    ["min_app_version", minAppVersion],
  ];
  const all = [...LEARN_TYPES, ...PLAY_TYPES, ...EXPERIMENT_TYPES, ...OPEN_TYPES] as readonly string[];
  if (type && allowedTypes.includes(type)) reader.owner.label = `${block.heading} (${type})`;
  if (!type || !allowedTypes.includes(type)) {
    if (!type) {
      report(ctx, typeField?.line ?? block.line, `${p}/type`, "md_unknown_type", `${block.heading} thiếu "type:"; ở ## ${sectionName} dùng được: ${allowedTypes.join(", ")}`);
    } else if (all.includes(type)) {
      report(ctx, typeField!.line, `${p}/type`, "md_unknown_type", `type "${type}" không dùng ở ## ${sectionName}; ở mục này dùng được: ${allowedTypes.join(", ")}`);
    } else {
      report(ctx, typeField!.line, `${p}/type`, "md_unknown_type", `type "${type}" không có.${didYouMean(type, allowedTypes)} Ở ## ${sectionName} dùng được: ${allowedTypes.join(", ")}`);
    }
    reader.finish(true);
    return assemble(base);
  }
  const owner = `${block.heading} (${type})`;
  let extra: [string, unknown][] = [];
  if (type === "explore_groups") {
    const prompt = reader.pair("prompt", `${p}/prompt`);
    const completeWhen = reader.str("complete_when", `${p}/complete_when`);
    const groups = readChildren(ctx, block, owner, { group: exploreGroup }, reader.suspectMerged).get("group");
    extra = [
      ["prompt", prompt],
      ["groups", groups],
      ["complete_when", completeWhen],
    ];
  } else if (type === "sentence_card") {
    const text = reader.pair("text", `${p}/text`);
    const image = reader.image("image", `${p}/image`);
    readChildren(ctx, block, owner, {}, reader.suspectMerged);
    extra = [
      ["text", text],
      ["image", image],
    ];
  } else if (type === "word_list") {
    const title = reader.pair("title", `${p}/title`);
    const termKeys = reader.keys("term_keys", `${p}/term_keys`);
    readChildren(ctx, block, owner, {}, reader.suspectMerged);
    later((vocabKeys) => checkKeys(ctx, termKeys, `${p}/term_keys`, vocabKeys(), "từ nào ở ## Từ vựng có key"));
    extra = [
      ["title", title],
      ["term_keys", termKeys?.keys],
    ];
  } else if (type === "build_tray") {
    const prompt = reader.pair("prompt", `${p}/prompt`);
    const capacity = reader.int("capacity", `${p}/capacity`);
    const messages: [string, unknown][] = ["start", "full", "balanced", "has_limited"].map((name) => [name, reader.pair(`messages.${name}`, `${p}/messages/${name}`)]);
    const missing = reader.keyed("messages.missing", `${p}/messages/missing`);
    const successWhen = reader.str("success_when", `${p}/success_when`);
    const children = readChildren(ctx, block, owner, { group: trayGroup, item: trayItem }, reader.suspectMerged);
    const groups = children.get("group")!;
    const items = children.get("item")!;
    const groupKeys = checkItemGroups(ctx, block, p, groups, items);
    if (missing) {
      for (const [key, line] of missing.lines) {
        if (!groupKeys.includes(key)) {
          report(ctx, line, `${p}/messages/missing/${escapeToken(key)}`, "md_ref_unknown", `messages.missing.${key}: không có #### group "${key}" trong ${block.heading}.${didYouMean(key, groupKeys)} Đang có: ${groupKeys.join(", ") || "(chưa có)"}`);
        }
      }
    }
    const messageObject = messagesOf(ctx, p, [...messages, ["missing", missing?.value]] as [string, unknown][]);
    extra = [
      ["prompt", prompt],
      ["capacity", capacity],
      ["groups", groups],
      ["items", items],
      ["messages", messageObject],
      ["success_when", successWhen],
    ];
  } else if (type === "sort_into_groups") {
    // SK-071: baskets (#### group) and cards (#### item); no capacity, role or success_when.
    const prompt = reader.pair("prompt", `${p}/prompt`);
    const messages: [string, unknown][] = ["start", "done"].map((name) => [name, reader.pair(`messages.${name}`, `${p}/messages/${name}`)]);
    const children = readChildren(ctx, block, owner, { group: sortGroup, item: sortItem }, reader.suspectMerged);
    const groups = children.get("group")!;
    const items = children.get("item")!;
    checkItemGroups(ctx, block, p, groups, items);
    extra = [
      ["prompt", prompt],
      ["groups", groups],
      ["items", items],
      ["messages", messagesOf(ctx, p, messages)],
    ];
  } else if (type === "arrange_board") {
    // SK-080: the board (arrangeBoard) between prompt and messages, the key order of the schema.
    const prompt = reader.pair("prompt", `${p}/prompt`);
    const messages: [string, unknown][] = ["start", "done"].map((name) => [name, reader.pair(`messages.${name}`, `${p}/messages/${name}`)]);
    const board = arrangeBoard(ctx, block, reader, owner);
    extra = [["prompt", prompt], ...board, ["messages", messagesOf(ctx, p, messages)]];
  } else if (type === "read_passage") {
    // SK-101: #### paragraph (text, bold vocab words, image, fact) and the stop-and-think page
    // (stop.after, stop.question.*, #### think choices).
    const after = reader.int("stop.after", `${p}/stop_and_think/after_paragraph`);
    const question = reader.pair("stop.question", `${p}/stop_and_think/question`);
    const children = readChildren(ctx, block, owner, { paragraph: readParagraph, think: pictureChoice }, reader.suspectMerged);
    const paragraphs = children.get("paragraph")!;
    later((_keys, vocab) => resolveBold(ctx, p, paragraphs, vocab()));
    extra = [
      ["paragraphs", paragraphs],
      ["stop_and_think", choicePrompt(ctx, `${p}/stop_and_think`, question, children.get("think")!, [["after_paragraph", after]])],
    ];
  } else if (type === "motion_scene") {
    // SK-188: after_group, title, frame.*, axis.*, predict.*; children #### layer, track, cue, predict.
    const afterGroup = reader.str("after_group", `${p}/after_group`);
    const title = sceneText(ctx, reader, "title", `${p}/title`);
    const width = reader.int("frame.width", `${p}/frame/width`);
    const height = reader.int("frame.height", `${p}/frame/height`);
    markFirst(ctx, `${p}/frame`, [`${p}/frame/width`, `${p}/frame/height`], "frame");
    const unit = reader.str("axis.unit", `${p}/axis/unit`);
    const min = reader.num("axis.min", `${p}/axis/min`);
    const max = reader.num("axis.max", `${p}/axis/max`);
    const axisLabel = sceneText(ctx, reader, "axis.label", `${p}/axis/label`);
    markFirst(ctx, `${p}/axis`, ["unit", "min", "max", "label"].map((name) => `${p}/axis/${name}`), "axis");
    const question = sceneText(ctx, reader, "predict.question", `${p}/predict/question`);
    const explanationCorrect = sceneText(ctx, reader, "predict.explanation_correct", `${p}/predict/explanation_correct`);
    const explanationWrong = sceneText(ctx, reader, "predict.explanation_wrong", `${p}/predict/explanation_wrong`);
    const children = readChildren(ctx, block, owner, { layer: sceneLayer, track: sceneTrack, cue: sceneCue, predict: sceneOption }, reader.suspectMerged);
    markFirst(ctx, `${p}/predict`, ["question", "explanation_correct", "explanation_wrong"].map((name) => `${p}/predict/${name}`), "predict");
    const options = children.get("predict")!;
    const predict = question === undefined && explanationCorrect === undefined && explanationWrong === undefined && options.length === 0 ? undefined : assemble([["question", question], ["options", options.length > 0 ? options : undefined], ["explanation_correct", explanationCorrect], ["explanation_wrong", explanationWrong]]);
    const nonEmpty = (list: Json[]) => (list.length > 0 ? list : undefined);
    extra = [
      ["after_group", afterGroup],
      ["title", title],
      ["frame", width === undefined && height === undefined ? undefined : assemble([["width", width], ["height", height]])],
      ["axis", unit === undefined && min === undefined && max === undefined && axisLabel === undefined ? undefined : assemble([["unit", unit], ["min", min], ["max", max], ["label", axisLabel]])],
      ["layers", nonEmpty(children.get("layer")!)],
      ["tracks", nonEmpty(children.get("track")!)],
      ["cues", nonEmpty(children.get("cue")!)],
      ["predict", predict],
    ];
  } else if (type === "home_experiment") {
    // SK-101: Chuẩn bị (minutes, title, goal, safety, #### material), Dự đoán (predict.question, #### predict),
    // Làm (#### step), Quan sát (observe.question, #### observe), explanation.
    const minutes = reader.int("minutes", `${p}/minutes`);
    const title = reader.pair("title", `${p}/title`);
    const goal = reader.pair("goal", `${p}/goal`);
    const safety = reader.pair("safety", `${p}/safety`);
    const predictQuestion = reader.pair("predict.question", `${p}/predict/question`);
    const observeQuestion = reader.pair("observe.question", `${p}/observe/question`);
    const explanation = reader.pair("explanation", `${p}/explanation`);
    const children = readChildren(ctx, block, owner, { material, predict: pictureChoice, step: experimentStep, observe: pictureChoice }, reader.suspectMerged);
    extra = [
      ["minutes", minutes],
      ["title", title],
      ["goal", goal],
      ["safety", safety],
      ["materials", children.get("material")],
      ["predict", choicePrompt(ctx, `${p}/predict`, predictQuestion, children.get("predict")!)],
      ["steps", children.get("step")],
      ["observe", choicePrompt(ctx, `${p}/observe`, observeQuestion, children.get("observe")!)],
      ["explanation", explanation],
    ];
  } else if (type === "open_response") {
    // SK-101: câu hỏi mở: prompt, picture, hints.<n>.*, sample.*, #### point.
    const dok = reader.int("dok", `${p}/dok`);
    const prompt = reader.pair("prompt", `${p}/prompt`);
    const image = reader.image("image", `${p}/image`);
    const hints = reader.numbered("hints", `${p}/hints`);
    const sample = reader.pair("sample", `${p}/sample_answer`);
    const children = readChildren(ctx, block, owner, { point: openPoint }, reader.suspectMerged);
    extra = [
      ["dok", dok],
      ["prompt", prompt],
      ["image", image],
      ["hints", hints.length > 0 ? hints : undefined],
      ["sample_answer", sample],
      ["points", children.get("point")],
    ];
  }
  reader.finish();
  return assemble([...base, ...extra]);
}

function vocabTerm(ctx: Ctx, block: Block): Json {
  const p = block.pointer;
  const reader = blockStart(ctx, block);
  const id = readId(ctx, reader, p, block.line, !block.levelError);
  const term = reader.pair("term", `${p}/term`);
  const example = reader.pair("example", `${p}/example`);
  const image = reader.image("image", `${p}/image`);
  const tier = reader.str("tier", `${p}/tier`);
  readChildren(ctx, block, block.heading, {}, reader.suspectMerged);
  reader.finish();
  return assemble([
    ["id", id],
    ["key", block.key],
    ["term", term],
    ["example", example],
    ["image", image],
    ["tier", tier],
  ]);
}

function collectible(ctx: Ctx, block: Block): Json {
  const p = block.pointer;
  const reader = blockStart(ctx, block);
  const id = readId(ctx, reader, p, block.line, !block.levelError);
  const set = reader.str("set", `${p}/set`);
  const name = reader.pair("name", `${p}/name`);
  const tag = reader.pair("tag", `${p}/tag`);
  const image = reader.image("image", `${p}/image`);
  const fact = reader.pair("fact", `${p}/fact`);
  const rarity = reader.str("rarity", `${p}/rarity`);
  readChildren(ctx, block, block.heading, {}, reader.suspectMerged);
  reader.finish();
  return assemble([
    ["id", id],
    ["key", block.key],
    ["set", set],
    ["name", name],
    ["tag", tag],
    ["image", image],
    ["fact", fact],
    ["rarity", rarity],
  ]);
}

function misconception(ctx: Ctx, block: Block): Json {
  const p = block.pointer;
  const reader = blockStart(ctx, block);
  const id = readId(ctx, reader, p, block.line, !block.levelError);
  const statement = reader.pair("statement", `${p}/statement`);
  const correction = reader.pair("correction", `${p}/correction`);
  const note = reader.str("note", `${p}/note`);
  readChildren(ctx, block, block.heading, {}, reader.suspectMerged);
  reader.finish();
  return assemble([
    ["id", id],
    ["key", block.key],
    ["statement", statement],
    ["correction", correction],
    ["note", note],
  ]);
}

function blocksOf(doc: ParsedMd, json: string): { entry?: Section; blocks: Block[] } {
  const entry = section(doc, json);
  return { entry, blocks: entry?.blocks ?? [] };
}

function markSection(ctx: Ctx, entry: Section | undefined) {
  if (entry) ctx.loc.block(entry.pointer, entry.line, entry.heading);
}

/** Frontmatter keys every file must have (the schema `required` list, in markdown names). */
const REQUIRED_FRONTMATTER = {
  topic: ["slug", "age_group", "order", "strand", "level", "difficulty", "prerequisites", "is_free"],
  lesson: ["topic", "slug", "order", "stage", "est_minutes"],
} as const;

function requireFrontmatter(ctx: Ctx, doc: ParsedMd, reader: Reader, names: readonly string[]) {
  if (!doc.frontmatter) return;
  for (const name of names) {
    const fields = reader.fields.filter((field) => field.name.toLowerCase() === name || field.name.toLowerCase().startsWith(`${name}.`));
    if (fields.some((field) => field.value !== "") || (name === "difficulty" && fields.length > 0)) continue;
    const pointer = name === "topic" ? "/topic_id" : name === "prerequisites" ? "/prerequisite_topic_ids" : `/${name}`;
    const hint = name === "prerequisites" ? '; chủ đề không có điều kiện thì viết "prerequisites: []"' : "";
    if (fields.length > 0) report(ctx, fields[0]!.line, pointer, "md_frontmatter", `"${name}:" đang trống${hint}`);
    else report(ctx, 1, pointer, "md_frontmatter", `frontmatter thiếu dòng "${name}:"${hint}`);
  }
}

export function convertTopic(doc: ParsedMd, lookup: Lookup): Converted {
  const ctx = newCtx(doc);
  ctx.loc.block("", 1, "frontmatter");
  const fm = new Reader(ctx, { label: "frontmatter", pointer: "", line: 1 }, doc.frontmatter?.fields ?? []);
  const id = readId(ctx, fm, "", 1, doc.frontmatter !== undefined);
  const slug = fm.str("slug", "/slug");
  const ageGroup = fm.str("age_group", "/age_group");
  const order = fm.int("order", "/order");
  const strand = fm.str("strand", "/strand");
  const level = fm.int("level", "/level");
  const difficultyLine = fm.field("difficulty", "/difficulty");
  const scores = DIFFICULTY_KEYS.map((key) => [key, fm.int(`difficulty.${key}`, `/difficulty/${key}`)] as [string, number | undefined]);
  const difficulty = difficultyLine || scores.some(([, value]) => value !== undefined) ? assemble(scores) : undefined;

  const prerequisitesField = fm.field("prerequisites", "/prerequisite_topic_ids");
  let prerequisites: string[] | undefined;
  if (prerequisitesField?.value) {
    const match = /^\[(.*)\]$/.exec(prerequisitesField.value);
    const slugs = match ? match[1]!.split(",").map((part) => part.trim()).filter((part, i, all) => part !== "" || all.length > 1) : undefined;
    if (!slugs || slugs.some((part) => part === "" || /\s/.test(part))) {
      report(ctx, prerequisitesField.line, "/prerequisite_topic_ids", "md_bad_value", `prerequisites: viết "prerequisites: []" hoặc "prerequisites: [slug-chu-de-a, slug-chu-de-b]"; đang là "${prerequisitesField.value}"`);
    } else {
      prerequisites = [];
      for (const [i, prerequisite] of slugs.entries()) {
        ctx.loc.mark(`/prerequisite_topic_ids/${i}`, prerequisitesField.line, "prerequisites");
        const found = lookup.topic(prerequisite);
        if (!found) {
          report(ctx, prerequisitesField.line, `/prerequisite_topic_ids/${i}`, "md_ref_unknown", `prerequisites: không có chủ đề "${prerequisite}" (thư mục có _topic.md) trong gốc nội dung.${didYouMean(prerequisite, lookup.topicSlugs())}`);
        } else if (!found.id) {
          report(ctx, prerequisitesField.line, `/prerequisite_topic_ids/${i}`, "md_ref_unknown", `prerequisites: chủ đề "${prerequisite}" chưa có id; chạy ids cho chủ đề đó trước`);
        } else prerequisites.push(found.id);
      }
    }
  }
  const isFree = fm.bool("is_free", "/is_free");
  const oak = fm.str("oak_unit_ref", "/oak_unit_ref");
  const sensitive = fm.bool("sensitive", "/sensitive");
  const archived = fm.bool("archived", "/archived");
  const aiDraft = fm.bool("ai_draft", "/ai_draft");
  fm.finish();
  requireFrontmatter(ctx, doc, fm, REQUIRED_FRONTMATTER.topic);

  const title = pairSection(ctx, doc, "title");
  const question = pairSection(ctx, doc, "question");
  const { entry, blocks } = blocksOf(doc, "misconceptions");
  markSection(ctx, entry);
  const misconceptions = blocks.map((block) => misconception(ctx, block));

  const folder = folderOf(doc.path);
  const slugField = fm.fields.find((field) => field.name === "slug" && field.value !== "");
  if (slug !== undefined && slug !== folder) {
    report(ctx, slugField!.line, "/slug", "md_filename", `slug: "${slug}" phải trùng tên thư mục chủ đề "${folder}"`);
  }
  const data = assemble([
    ["kind", "topic"],
    ["schema_version", 1],
    ["id", id],
    ["slug", slug],
    ["age_group", ageGroup],
    ["order", order],
    ["title", title],
    ["question", question],
    ["strand", strand],
    ["level", level],
    ["difficulty", difficulty],
    ["prerequisite_topic_ids", prerequisites],
    ["is_free", isFree],
    ["oak_unit_ref", oak],
    ["sensitive", sensitive],
    ["archived", archived],
    ["ai_draft", aiDraft],
    ["misconceptions", misconceptions],
  ]);
  const topicRef: TopicRef = {
    id,
    folder,
    misconceptions: new Map(misconceptions.map((entry) => [String(entry.key), String(entry.id)])),
    misconceptionsKnown: entry !== undefined,
  };
  return { doc, data, loc: ctx.loc, issues: ctx.issues, ids: ctx.ids, topicRef };
}

export function convertLesson(doc: ParsedMd, topic: TopicRef, lookup: Lookup): Converted {
  const ctx = newCtx(doc);
  ctx.loc.block("", 1, "frontmatter");
  const fm = new Reader(ctx, { label: "frontmatter", pointer: "", line: 1 }, doc.frontmatter?.fields ?? []);
  const id = readId(ctx, fm, "", 1, doc.frontmatter !== undefined);
  const topicField = fm.field("topic", "/topic_id");
  if (topicField?.value && topicField.value !== topic.folder) {
    report(ctx, topicField.line, "/topic_id", "md_filename", `topic: "${topicField.value}" phải trùng tên thư mục chủ đề "${topic.folder}"`);
  }
  const slug = fm.str("slug", "/slug");
  const order = fm.int("order", "/order");
  const stage = fm.str("stage", "/stage");
  const estMinutes = fm.int("est_minutes", "/est_minutes");
  const sensitive = fm.bool("sensitive", "/sensitive");
  const archived = fm.bool("archived", "/archived");
  const aiDraft = fm.bool("ai_draft", "/ai_draft");
  // SK-080: optional thinking tool of the lesson (content-schema checks the 12 values).
  const thinkingTool = fm.str("thinking_tool", "/thinking_tool");
  // Topic list thumbnail: an image key of this lesson (validate: cover_image_unknown; build fills the asset).
  const coverImage = fm.str("cover_image", "/cover_image");
  fm.finish();
  requireFrontmatter(ctx, doc, fm, REQUIRED_FRONTMATTER.lesson);

  const title = pairSection(ctx, doc, "title");
  const objective = pairSection(ctx, doc, "objective");
  const pointsSection = section(doc, "key_points");
  let keyPoints: Spoken[] = [];
  if (pointsSection) {
    markSection(ctx, pointsSection);
    const reader = new Reader(ctx, { label: pointsSection.heading, pointer: pointsSection.pointer, line: pointsSection.line }, pointsSection.fields);
    keyPoints = reader.numbered("", pointsSection.pointer);
    reader.finish();
  }

  const quizSection = (json: "warmup" | "quiz") => {
    const { entry, blocks } = blocksOf(doc, json);
    markSection(ctx, entry);
    return blocks.map((block) => quizItem(ctx, block, topic, lookup));
  };
  const later: VocabCheck[] = [];
  const warmup = quizSection("warmup");

  const learnSection = blocksOf(doc, "learn");
  markSection(ctx, learnSection.entry);
  const learn = learnSection.blocks.map((block) => lessonBlock(ctx, block, LEARN_TYPES, "Học", (check) => later.push(check)));

  const playSection = blocksOf(doc, "play");
  markSection(ctx, playSection.entry);
  // SK-078: ## Chơi is optional (no section = no `play` key). A build_tray block is read like any
  // block (md errors, ids) and then dropped: legacyPlay tells validate to warn play_legacy_tray.
  let play: Json | undefined;
  let legacyPlay: { type: string; block: Json } | undefined;
  if (playSection.entry && playSection.blocks.length === 0 && playSection.entry.orphan === undefined) {
    report(ctx, playSection.entry.line, "/play", "md_block_count", `## Chơi cần đúng một ### (block chơi, vd "### tray" với "type: sort_into_groups"); đang trống. Bài không có Chơi thì bỏ cả dòng "## Chơi"`);
  }
  playSection.blocks.forEach((block, i) => {
    if (i === 0) {
      const read = lessonBlock(ctx, block, PLAY_TYPES, "Chơi", (check) => later.push(check));
      if (typeof read.type === "string" && LEGACY_PLAY_TYPES.includes(read.type)) legacyPlay = { type: read.type, block: read };
      else play = read;
    } else report(ctx, block.line, "/play", "md_block_count", `## Chơi chỉ có một ### (block chơi); "${block.heading}" là ### thứ ${i + 1}`);
  });

  // SK-101: ## Thí nghiệm (0–1 home_experiment) and ## Câu hỏi mở (one open_response), single blocks like ## Chơi.
  const single = (json: "experiment" | "open_response", allowed: readonly string[], name: string, example: string): Json | undefined => {
    const { entry, blocks } = blocksOf(doc, json);
    markSection(ctx, entry);
    if (entry && blocks.length === 0 && entry.orphan === undefined) {
      report(ctx, entry.line, `/${json}`, "md_block_count", `## ${name} cần đúng một ### (${example}); đang trống. Bài không có thì bỏ cả dòng "## ${name}"`);
    }
    let value: Json | undefined;
    blocks.forEach((block, i) => {
      if (i === 0) value = lessonBlock(ctx, block, allowed, name, (check) => later.push(check));
      else report(ctx, block.line, `/${json}`, "md_block_count", `## ${name} chỉ có một ###; "${block.heading}" là ### thứ ${i + 1}`);
    });
    return value;
  };
  const experiment = single("experiment", EXPERIMENT_TYPES, "Thí nghiệm", '"### exp" với "type: home_experiment"');

  const quiz = quizSection("quiz");
  const openResponse = single("open_response", OPEN_TYPES, "Câu hỏi mở", '"### open" với "type: open_response"');

  const vocabSection = blocksOf(doc, "vocab");
  markSection(ctx, vocabSection.entry);
  const vocab = vocabSection.blocks.map((block) => vocabTerm(ctx, block));

  const rewardSection = blocksOf(doc, "reward");
  markSection(ctx, rewardSection.entry);
  let reward: Json = {};
  rewardSection.blocks.forEach((block, i) => {
    if (i === 0) reward = { collectible: collectible(ctx, block) };
    else report(ctx, block.line, "/reward", "md_block_count", `## Thưởng có tối đa một ### (một thẻ); "${block.heading}" là ### thứ ${i + 1}`);
  });

  // term_keys point into ## Từ vựng; when that section is missing (already an error) skip them.
  const vocabKeys = () => vocab.map((term) => String(term.key));
  if (vocabSection.entry && !ctx.merged) for (const check of later) check(vocabKeys, () => vocab);

  // File name <nn>-<slug>.md (TEMPLATE section A): nn = order on two digits, the rest = slug.
  const name = basename(doc.path);
  const match = /^(\d{2})-(.+)\.md$/.exec(name);
  if (match) {
    const orderField = fm.fields.find((field) => field.name === "order" && field.value !== "");
    if (order !== undefined && orderField && String(order).padStart(2, "0") !== match[1]) {
      report(ctx, orderField.line, "/order", "md_filename", `tên file bắt đầu bằng ${match[1]} nhưng order: ${order}; đổi tên file thành ${String(order).padStart(2, "0")}-${match[2]}.md hoặc sửa order`);
    }
    const slugField = fm.fields.find((field) => field.name === "slug" && field.value !== "");
    if (slug !== undefined && slugField && slug !== match[2]) {
      report(ctx, slugField.line, "/slug", "md_filename", `tên file là ${name} nhưng slug: ${slug}; phần sau "${match[1]}-" phải trùng slug`);
    }
  }

  const data = assemble([
    ["kind", "lesson"],
    ["schema_version", 1],
    ["id", id],
    ["topic_id", topic.id],
    ["slug", slug],
    ["order", order],
    ["stage", stage],
    ["title", title],
    ["objective", objective],
    ["key_points", keyPoints],
    ["est_minutes", estMinutes],
    ["sensitive", sensitive],
    ["archived", archived],
    ["ai_draft", aiDraft],
    ["thinking_tool", thinkingTool],
    ["cover_image", coverImage !== undefined ? { image_key: coverImage } : undefined],
    ["warmup", warmup],
    ["learn", learn],
    ["play", play],
    ["experiment", experiment],
    ["legacy_tray_images", legacyPlay ? legacyTrayImages(legacyPlay.block) : undefined],
    ["quiz", quiz],
    ["open_response", openResponse],
    ["vocab", vocab],
    ["reward", reward],
  ]);
  return { doc, data, loc: ctx.loc, issues: ctx.issues, ids: ctx.ids, ...(legacyPlay ? { legacyPlay } : {}) };
}

/**
 * SK-078: image keys of the dropped build_tray (selection-file keys, "tray.tray_sea"), written into
 * the JSON as legacy_tray_images so the JSON path (validate on .build/json, tts, build) knows them
 * too: reuse briefs naming a tray picture resolve, build skips exactly these selection keys. build
 * removes the field from the pack. Undefined when the block has no well-formed item picture.
 */
const LEGACY_IMAGE_KEY = /^[a-z][a-z0-9_]{0,39}(\.[a-z][a-z0-9_]{0,39})+$/;
function legacyTrayImages(block: Json): string[] | undefined {
  const keys = [...new Set(legacyPlayRefs({}, block).map((ref) => ref.key))].filter((key) => LEGACY_IMAGE_KEY.test(key));
  return keys.length > 0 ? keys : undefined;
}

function basename(file: string): string {
  return path.basename(file);
}

function folderOf(file: string): string {
  return path.basename(path.dirname(file));
}
