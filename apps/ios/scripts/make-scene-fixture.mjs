#!/usr/bin/env node
// SK-188: builds the motion scene test fixture in apps/ios/TestContent (debug only, never in the
// Release bundle; read with -SKContentFolder like fixture-discoverer-noplay).
//
//   node apps/ios/scripts/make-scene-fixture.mjs
//
// 1. `content-cli import` (markdown -> lesson JSON, nothing else: no tts, no build) of the three
//    pilot lessons with a motion scene, into a temporary folder.
// 2. One fixture topic `fixture-discoverer-scene` (discoverer) with those three lessons under
//    fixed ids (…000188 01/02/03), the misconceptions of their topics merged.
// 3. The designer's layer and choice SVGs (design/illustrations/motion-scene/<scene>/svg) are
//    rasterised with sharp (from tools/content-cli/node_modules) to WebP with alpha at 3x their
//    point size, named by their sha256 in TestContent/assets/, and the scene's `image.asset`
//    fields point at them. The other pictures of the lessons stay without asset (stand-in art).
//
// Run it again after the lesson markdown or the designer's SVGs change. It rewrites only
// TestContent/discoverer/fixture-discoverer-scene and the files it made in TestContent/assets.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../../..");
const cli = path.join(repo, "tools/content-cli");
const sharp = createRequire(path.join(cli, "package.json"))("sharp");
const testContent = path.join(repo, "apps/ios/TestContent");
const topicDir = path.join(testContent, "discoverer/fixture-discoverer-scene");
const assetsDir = path.join(testContent, "assets");

// Vòng 2 (kind: label, phiên chính 21/12): the moon scene's two panel names of the artboard
// `Discoverer-Scene` ("From above · Nhìn từ trên", "We see · Bé thấy", at the artboard's <text x y>),
// added on top of the layers while the lesson's markdown has none yet; once content-editor writes
// them in the lesson, the lesson's own are kept and these are not added.
const FIXTURE_LABELS = {
  moon: [
    { key: "lbl_above", kind: "label", label: { en: "From above", vi: "Nhìn từ trên" }, x: 14, y: 24, anchor: "leading", tone: "light" },
    { key: "lbl_we_see", kind: "label", label: { en: "We see", vi: "Bé thấy" }, x: 210, y: 24, anchor: "leading", tone: "light" },
  ],
};

const SCENES = [
  { scene: "moon", topic: "he-mat-troi", lesson: "04-mat-trang-trang-tron-trang-khuyet" },
  { scene: "echo", topic: "am-thanh-quanh-ta", lesson: "07-tieng-vong-trong-hang-va-trong-nui" },
  { scene: "storm", topic: "thoi-tiet-va-thien-tai", lesson: "02-giong-sam-va-set" },
];
const TOPIC_ID = "00000000-0000-4000-8000-0000000188b1";
const lessonID = (n) => `00000000-0000-4000-8000-0000000188${String(n).padStart(2, "0")}`;
/** Pixels per point of the rasterised layers: the frame is drawn at most ~560 pt wide on iPad (1.55x of 360) at @2x. */
const SCALE = 3;

// 1. Import.
const work = mkdtempSync(path.join(tmpdir(), "sk188-import-"));
execFileSync("node", ["src/cli.ts", "import", ...SCENES.map((s) => path.join(repo, "content/discoverer", s.topic)), "--out", work], {
  cwd: cli,
  stdio: ["ignore", "ignore", "inherit"],
});

// 3. Pictures (before 2, so the lessons can point at them).
mkdirSync(assetsDir, { recursive: true });
const made = new Set();
async function rasterise(svgFile) {
  const svg = readFileSync(svgFile);
  const meta = await sharp(svg).metadata();
  // The SVGs are already @2x (width = 2 x viewBox); density 72 * SCALE / 2 gives SCALE x the points.
  const webp = await sharp(svg, { density: (72 * SCALE) / 2 })
    .webp({ quality: 88, alphaQuality: 100, effort: 6 })
    .toBuffer();
  const hash = createHash("sha256").update(webp).digest("hex");
  writeFileSync(path.join(assetsDir, `${hash}.webp`), webp);
  made.add(`${hash}.webp`);
  return { hash, width: meta.width, height: meta.height };
}

const lessons = [];
const misconceptions = new Map();
for (const [index, entry] of SCENES.entries()) {
  const lesson = JSON.parse(readFileSync(path.join(work, "discoverer", entry.topic, `${entry.lesson}.json`), "utf8"));
  const topic = JSON.parse(readFileSync(path.join(work, "discoverer", entry.topic, "topic.json"), "utf8"));
  for (const m of topic.misconceptions ?? []) misconceptions.set(m.id, m);

  const spec = JSON.parse(readFileSync(path.join(repo, "design/illustrations/motion-scene", entry.scene, "spec.json"), "utf8"));
  const svgDir = path.join(repo, "design/illustrations/motion-scene", entry.scene, "svg");
  const imageOfLayer = new Map(spec.layers.filter((l) => l.kind === "image").map((l) => [l.key, l.image]));
  const scene = lesson.learn.find((b) => b.type === "motion_scene");
  if (!scene) throw new Error(`${entry.lesson}: no motion_scene`);
  for (const layer of scene.layers) {
    if (layer.kind !== "image") continue;
    const name = imageOfLayer.get(layer.key) ?? layer.key;
    const file = path.join(svgDir, `${name}.svg`);
    if (!existsSync(file)) {
      console.warn(`${entry.scene}: no SVG for layer ${layer.key} (${name}.svg); the app leaves it out`);
      continue;
    }
    layer.image.asset = (await rasterise(file)).hash;
  }
  if (FIXTURE_LABELS[entry.scene] && !scene.layers.some((l) => l.kind === "label")) {
    scene.layers.push(...FIXTURE_LABELS[entry.scene]);
  }
  for (const option of scene.predict.options) {
    const file = path.join(svgDir, `${option.key}.svg`);
    if (option.image && existsSync(file)) option.image.asset = (await rasterise(file)).hash;
  }

  // 2. The fixture lesson.
  lesson.id = lessonID(index + 1);
  lesson.topic_id = TOPIC_ID;
  lesson.slug = `fixture-discoverer-scene-${entry.scene}`;
  lesson.order = index + 1;
  lesson.min_app_version = "0.5.0";
  lessons.push(lesson);
}

const topic = {
  kind: "topic",
  schema_version: 1,
  id: TOPIC_ID,
  slug: "fixture-discoverer-scene",
  age_group: "discoverer",
  order: 93,
  title: { en: "Motion scene test", vi: "Thử cảnh chuyển động" },
  strand: "earth_sky",
  level: 1,
  difficulty: { abstraction: 1, prior_knowledge: 1, misconception: 1, vocabulary: 1, science_skill: 1 },
  prerequisite_topic_ids: [],
  is_free: true,
  misconceptions: [...misconceptions.values()],
};

rmSync(topicDir, { recursive: true, force: true });
mkdirSync(topicDir, { recursive: true });
writeFileSync(path.join(topicDir, "topic.json"), JSON.stringify(topic, null, 2) + "\n");
for (const [index, lesson] of lessons.entries()) {
  writeFileSync(path.join(topicDir, `${String(index + 1).padStart(2, "0")}-${lesson.slug}.json`), JSON.stringify(lesson, null, 2) + "\n");
}
// Old pictures of this script that no lesson uses any more.
for (const name of readdirSync(assetsDir)) {
  if (name.endsWith(".webp") && !made.has(name)) rmSync(path.join(assetsDir, name));
}
rmSync(work, { recursive: true, force: true });
console.log(`fixture-discoverer-scene: ${lessons.length} lessons, ${made.size} pictures in ${path.relative(repo, assetsDir)}`);
