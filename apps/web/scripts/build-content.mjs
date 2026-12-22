#!/usr/bin/env node
// The built iOS content → apps/web/.content/ (gitignored), split per topic and per lesson.
// Reads only: content/.build/pack, content/.audio-opus/index.json, content/.build/ui-voice,
// content/syllabus.json. Never runs content-cli.
//
//   node scripts/build-content.mjs             build (files already right are not touched)
//   node scripts/build-content.mjs --verify    check the built folder: every sha has its file
//   options: --content <dir> (default content/)  --out <dir> (default apps/web/.content)
//
// Output (served at NEXT_PUBLIC_CONTENT_BASE_URL; every `path` below is relative to it):
//   v1/index.json  v1/topics/<key>.json  v1/lessons/<id>.json  v1/credits.json  v1/ui-voice/*
//   assets/<sha256 of the file>.<webp|ogg|caf>   hardlinks to the sources, not byte copies
//                                               (Node cannot clone on macOS: FICLONE copies)
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, realpathSync } from 'node:fs';
import { copyFile, link, rm } from 'node:fs/promises';
import { basename, dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { CONTENT_OUT, REPO_DIR, isMain } from './lib/paths.mjs';

export const FORMAT = 'science-kids/web-content@1';
const AGE_GROUPS = ['explorer', 'discoverer', 'scientist'];
/** Order of `Topic.Strand.known` (badges). */
const STRANDS = ['plants_animals', 'living_environment', 'humans_health', 'materials', 'energy_forces', 'earth_sky'];
const SHA_RE = /^[0-9a-f]{64}$/;

export class ContentBuildError extends Error {}

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const hidden = (x) => x.archived === true || x.sensitive === true;
const text = ({ en, vi }) => ({ en, vi });
const size = (path) => statSync(path, { throwIfNoEntry: false })?.size;

/** Every sha256 mentioned anywhere in `value`. */
export function shaRefs(value, out = new Set()) {
  if (typeof value === 'string') {
    if (SHA_RE.test(value)) out.add(value);
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) shaRefs(v, out);
  }
  return out;
}

/** Pictures of the Học part, in order (ContentKit/LessonCovers.swift). */
function coverCandidates(lesson) {
  return lesson.learn.flatMap((block) => {
    if (block.type === 'explore_groups') return block.groups.map((g) => g.image?.asset);
    if (block.type === 'sentence_card') return [block.image?.asset];
    if (block.type === 'read_passage') return block.paragraphs.map((p) => p.image?.asset);
    return [];
  }).filter(Boolean);
}

/** One thumbnail sha (or null) per lesson of a topic, in list order. */
export function lessonCovers(lessons, isPicture = () => true) {
  const taken = new Set();
  return lessons.map((lesson) => {
    const own = lesson.cover_image?.asset;
    const candidates = coverCandidates(lesson).filter(isPicture);
    const pick = (own && isPicture(own) ? own : undefined)
      ?? candidates.find((c) => !taken.has(c)) ?? candidates[0] ?? null;
    if (pick) taken.add(pick);
    return pick;
  });
}

/** Everything the output holds, computed from the sources without writing anything. */
export function planContent(contentDir, log = () => {}) {
  const packDir = join(contentDir, '.build/pack');
  const manifest = readJson(join(packDir, 'catalog/v1/manifest.json'));
  const syllabus = readJson(join(contentDir, 'syllabus.json'));
  const audioIndex = readJson(join(contentDir, '.audio-opus/index.json'));
  const voiceDir = join(contentDir, '.build/ui-voice');
  const voice = readJson(join(voiceDir, 'manifest.json'));

  const packAssets = new Map(manifest.assets.map((a) => [a.sha256, a]));
  const clipByCaf = new Map(Object.values(audioIndex.clips).map((c) => [c.caf_sha256, c]));
  const topicEntries = new Map(manifest.topics.map((t) => [t.id, t]));

  const missing = [];
  const files = new Map(); // output path → { src, bytes }
  const refs = new Map(); // sha → asset table entry, or null when a file is missing

  /** The asset table entry of `sha`; registers its file(s). */
  const asset = (sha, where) => {
    if (refs.has(sha)) return refs.get(sha);
    const meta = packAssets.get(sha);
    let entry = null;
    if (!meta) missing.push(`${where}: ${sha} không có trong manifest`);
    else if (meta.kind === 'image') {
      const src = join(packDir, meta.path);
      const path = `assets/${sha}${extname(meta.path)}`;
      if (size(src) !== meta.size) missing.push(`${where}: thiếu ảnh ${meta.path}`);
      else {
        files.set(path, { src, bytes: meta.size });
        entry = { kind: 'image', w: meta.width, h: meta.height, path };
      }
    } else {
      const clip = clipByCaf.get(sha);
      if (!clip) missing.push(`${where}: clip ${sha} không có bản Opus trong .audio-opus/index.json`);
      else {
        const made = ['ogg', 'caf'].map((ext) => {
          const src = join(contentDir, '.audio-opus', clip[ext]);
          const path = `assets/${clip[`${ext}_sha256`]}.${ext}`;
          if (size(src) !== clip[`${ext}_bytes`]) {
            missing.push(`${where}: thiếu clip ${clip[ext]}`);
            return null;
          }
          files.set(path, { src, bytes: clip[`${ext}_bytes`] });
          return path;
        });
        if (made.every(Boolean)) entry = { kind: 'audio', ms: clip.duration_ms, ogg: made[0], caf: made[1] };
      }
    }
    refs.set(sha, entry);
    return entry;
  };

  const assetTable = (value, where) =>
    Object.fromEntries([...shaRefs(value)].sort().map((sha) => [sha, asset(sha, where)]));
  const isPicture = (sha) => packAssets.get(sha)?.kind === 'image';

  const json = new Map(); // output path → value
  const groups = [];
  const counts = {};
  const imagesUsed = new Set();

  for (const age_group of AGE_GROUPS) {
    const group = syllabus.groups.find((g) => g.age_group === age_group);
    const topics = [];
    for (const listed of [...(group?.topics ?? [])].sort((a, b) => a.number - b.number)) {
      const entry = topicEntries.get(listed.topic_id);
      if (!entry) {
        log(`bỏ qua chủ đề ${listed.key}: gói không có`);
        continue;
      }
      const bytes = readFileSync(join(packDir, entry.path));
      if (createHash('sha256').update(bytes).digest('hex') !== entry.sha256) {
        throw new ContentBuildError(`${entry.path}: sha256 khác manifest (gói đang được build lại? chạy lại sau)`);
      }
      const pack = JSON.parse(bytes.toString('utf8'));
      const topic = pack.topic;
      if (hidden(topic)) {
        log(`bỏ qua chủ đề ${listed.key}: ${topic.archived ? 'archived' : 'sensitive'}`);
        continue;
      }
      // Syllabus order by `number`, then written lessons the syllabus does not list (Journey.swift).
      const byId = new Map(pack.lessons.map((l) => [l.id, l]));
      const numbered = [...listed.lessons].sort((a, b) => a.number - b.number)
        .filter((l) => byId.has(l.lesson_id))
        .map((l) => ({ number: l.number, lesson: byId.get(l.lesson_id) }));
      const used = new Set(numbered.map((n) => n.lesson.id));
      let next = Math.max(0, ...listed.lessons.map((l) => l.number));
      for (const lesson of pack.lessons.filter((l) => !used.has(l.id)).sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))) {
        numbered.push({ number: ++next, lesson });
      }
      const lessons = numbered.filter((n) => !hidden(n.lesson));
      if (!lessons.length) {
        log(`bỏ qua chủ đề ${listed.key}: không có bài nào hiện được`);
        continue;
      }
      const covers = lessonCovers(lessons.map((l) => l.lesson), isPicture);
      const summary = {
        id: topic.id, key: listed.key, slug: topic.slug, age_group, number: listed.number,
        title: topic.title, strand: topic.strand,
      };
      const listedLessons = lessons.map(({ number, lesson }, i) => ({
        id: lesson.id, number, order: lesson.order, title: lesson.title, objective: lesson.objective,
        est_minutes: lesson.est_minutes, cover: covers[i],
        vocab: lesson.vocab, collectible: lesson.reward.collectible ?? null,
      }));
      const topicFile = { key: listed.key, number: listed.number, topic, lessons: listedLessons };
      json.set(`v1/topics/${listed.key}.json`, { ...topicFile, assets: assetTable(topicFile, listed.key) });

      lessons.forEach(({ lesson }) => {
        const lessonFile = { lesson, topic: summary };
        const assets = assetTable(lessonFile, `${listed.key}/${lesson.slug}`);
        for (const [sha, a] of Object.entries(assets)) if (a?.kind === 'image') imagesUsed.add(sha);
        json.set(`v1/lessons/${lesson.id}.json`, { ...lessonFile, assets });
      });
      for (const sha of shaRefs(topic)) if (isPicture(sha)) imagesUsed.add(sha);

      topics.push({
        key: listed.key, id: topic.id, number: listed.number, title: text(topic.title),
        strand: topic.strand, level: topic.level,
        lessons: listedLessons.map((l) => ({
          id: l.id, number: l.number, title: text(l.title), minutes: l.est_minutes,
          cover: l.cover ? (refs.get(l.cover)?.path ?? null) : null,
        })),
      });
      counts[age_group] = (counts[age_group] ?? 0) + lessons.length;
    }
    groups.push({ age_group, topics });
  }

  const ui_voice = {};
  for (const [key, langs] of Object.entries(voice.clips)) {
    ui_voice[key] = {};
    for (const [lang, clip] of Object.entries(langs)) {
      const src = join(voiceDir, clip.file);
      const path = `v1/ui-voice/${clip.file}`;
      if (size(src) !== clip.bytes) missing.push(`ui-voice: thiếu ${clip.file}`);
      else files.set(path, { src, bytes: clip.bytes, sha256: clip.sha256 });
      ui_voice[key][lang] = { path, ms: clip.duration_ms, text: clip.text, sha: clip.sha256 };
    }
  }

  json.set('v1/index.json', {
    format: FORMAT, content_version: manifest.content_version, rules: manifest.rules,
    strands: STRANDS, ui_voice, groups,
  });
  const credits = [...imagesUsed]
    .filter((sha) => refs.get(sha) && packAssets.get(sha).credit)
    .map((sha) => ({ sha, path: refs.get(sha).path, w: refs.get(sha).w, h: refs.get(sha).h, credit: packAssets.get(sha).credit }))
    .sort((a, b) => `${a.credit.title ?? ''}\u0000${a.credit.author ?? ''}\u0000${a.sha}`
      .localeCompare(`${b.credit.title ?? ''}\u0000${b.credit.author ?? ''}\u0000${b.sha}`, 'en'));
  json.set('v1/credits.json', { content_version: manifest.content_version, credits });

  if (missing.length) {
    throw new ContentBuildError(`thiếu ${missing.length} file hoặc mục:\n  ${missing.join('\n  ')}`);
  }
  return { json, files, counts, topicCount: groups.reduce((n, g) => n + g.topics.length, 0) };
}

function walk(dir, prefix = '') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`]);
}

async function pool(items, width, work) {
  let next = 0;
  await Promise.all(Array.from({ length: width }, async () => {
    while (next < items.length) await work(items[next++]);
  }));
}

/** Real path of `path`, or of its nearest existing parent plus the rest. */
function real(path) {
  const full = resolve(path);
  if (existsSync(full)) return realpathSync.native(full);
  return dirname(full) === full ? full : join(real(dirname(full)), basename(full));
}

/**
 * The output holds hard links to the sources and removes what it does not know: inside a source
 * folder that would delete or overwrite originals.
 */
export function assertSafeOut(outDir, contentDir) {
  const out = real(outDir);
  for (const source of [contentDir, join(REPO_DIR, 'content'), join(REPO_DIR, 'tools'), join(REPO_DIR, 'apps/ios')]) {
    const from = relative(real(source), out);
    if (from === '' || (!from.startsWith('..') && !isAbsolute(from))) {
      throw new ContentBuildError(`--out ${outDir} nằm trong ${source}: asset là hardlink tới file gốc, chọn thư mục khác`);
    }
  }
}

export async function buildContent({ contentDir, outDir, log = () => {} }) {
  assertSafeOut(outDir, contentDir);
  const plan = planContent(contentDir, log);
  let copied = 0;
  let written = 0;
  let removed = 0;

  for (const dir of new Set([...plan.files.keys(), ...plan.json.keys()].map((p) => dirname(p)))) {
    mkdirSync(join(outDir, dir), { recursive: true });
  }
  await pool([...plan.files], 32, async ([path, { src, bytes, sha256 }]) => {
    const to = join(outDir, path);
    // assets/ is named by content, so the size is enough to catch a cut-off copy; ui-voice keeps
    // its names across rebuilds and is compared by hash.
    if (size(to) === bytes && (!sha256 || createHash('sha256').update(readFileSync(to)).digest('hex') === sha256)) return;
    await rm(to, { force: true });
    // Another volume or a file system without hard links: copy.
    await link(src, to).catch(() => copyFile(src, to));
    copied++;
  });
  // JSON last, so an interrupted run never names a file that is not there yet.
  const order = [...plan.json.keys()].sort((a, b) => Number(a === 'v1/index.json') - Number(b === 'v1/index.json'));
  for (const path of order) {
    const to = join(outDir, path);
    const body = JSON.stringify(plan.json.get(path));
    if (existsSync(to) && readFileSync(to, 'utf8') === body) continue;
    writeFileSync(to, body);
    written++;
  }
  for (const root of ['assets', 'v1']) {
    for (const rel of walk(join(outDir, root))) {
      const path = `${root}/${rel}`;
      if (!plan.files.has(path) && !plan.json.has(path)) {
        rmSync(join(outDir, path));
        removed++;
      }
    }
  }
  return { ...plan, copied, written, removed };
}

/** Reads the built folder back: every sha a lesson or topic names has its table entry and files. */
export function verifyContent(outDir) {
  const problems = [];
  const have = new Set(walk(join(outDir, 'assets')).map((f) => `assets/${f}`));
  const index = readJson(join(outDir, 'v1/index.json'));
  let lessons = 0;
  const check = (name) => {
    const { assets, ...rest } = readJson(join(outDir, name));
    for (const sha of shaRefs(rest)) {
      const a = assets[sha];
      if (!a) problems.push(`${name}: ${sha} không có trong bảng assets`);
      else for (const path of a.kind === 'image' ? [a.path] : [a.ogg, a.caf]) {
        if (!have.has(path)) problems.push(`${name}: thiếu ${path}`);
      }
    }
  };
  for (const group of index.groups) {
    for (const topic of group.topics) {
      check(`v1/topics/${topic.key}.json`);
      for (const lesson of topic.lessons) {
        check(`v1/lessons/${lesson.id}.json`);
        if (lesson.cover && !have.has(lesson.cover)) problems.push(`index: thiếu ${lesson.cover}`);
        lessons++;
      }
    }
  }
  for (const langs of Object.values(index.ui_voice)) {
    for (const clip of Object.values(langs)) if (!existsSync(join(outDir, clip.path))) problems.push(`thiếu ${clip.path}`);
  }
  return { lessons, assets: have.size, problems };
}

async function main(argv) {
  const option = (name, fallback) => {
    const i = argv.indexOf(name);
    return i < 0 ? fallback : resolve(argv[i + 1]);
  };
  const contentDir = option('--content', join(REPO_DIR, 'content'));
  const outDir = option('--out', CONTENT_OUT);
  if (argv.includes('--verify')) {
    const { lessons, assets, problems } = verifyContent(outDir);
    console.log(`verify: ${lessons} bài, ${assets} file trong assets/, ${problems.length} thiếu`);
    for (const p of problems.slice(0, 50)) console.error(`  ${p}`);
    return problems.length ? 1 : 0;
  }
  const started = Date.now();
  const r = await buildContent({ contentDir, outDir, log: (m) => console.log(`content: ${m}`) });
  const lessons = AGE_GROUPS.map((a) => r.counts[a] ?? 0);
  console.log(`content: ${r.topicCount} chủ đề, ${lessons.reduce((a, b) => a + b, 0)} bài (${lessons.join(' / ')}), ${r.files.size} file asset`);
  console.log(`content: liên kết ${r.copied}, ghi ${r.written} JSON, xoá ${r.removed} · ${((Date.now() - started) / 1000).toFixed(1)} s`);
  return 0;
}

if (isMain(import.meta.url)) {
  try {
    process.exitCode = await main(process.argv.slice(2));
  } catch (error) {
    if (!(error instanceof ContentBuildError)) throw error;
    console.error(`content: ${error.message}`);
    process.exitCode = 1;
  }
}
