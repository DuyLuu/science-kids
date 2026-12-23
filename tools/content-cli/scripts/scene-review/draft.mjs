// SK-195: dựng HTML duyệt cho cảnh còn nháp (chưa vào content/, chưa có TTS), từ design/illustrations/motion-scene/<đợt>.mjs.
// Chạy từ gốc repo:  node tools/content-cli/scripts/scene-review/draft.mjs [design/illustrations/motion-scene/batch1.mjs] [content/.build/scene-draft.html]
// Kiểm luôn trần của hợp đồng motion_scene (số lớp, nhãn, mốc, độ dài lời); vượt trần thì thoát 1.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

const src = process.argv[2] ?? "design/illustrations/motion-scene/batch1.mjs", out = process.argv[3] ?? "content/.build/scene-draft.html";
const sharp = createRequire(path.resolve("tools/content-cli/package.json"))("sharp");
const { SCENES } = await import(pathToFileURL(path.resolve(src)).href);
const { svgFull, svgSprite } = await import(pathToFileURL(path.resolve("design/illustrations/motion-scene/kit.mjs")).href);
const tokens = JSON.parse(readFileSync("packages/design-tokens/tokens.json", "utf8"));
const palette = Object.fromEntries(Object.entries(tokens.color.palette).map(([k, v]) => [k, v.$value]));
const rule = JSON.parse(readFileSync("content/rules.json", "utf8")).discoverer;
const lim = (function find(o) { if (!o || typeof o !== "object") return null; if (o.scene?.cue_count) return o.scene; for (const k in o) { const f = find(o[k]); if (f) return f; } return null; })(rule) ?? { cue_count: [3, 6], say_max_chars: { en: 60, vi: 70 }, say_max_words_en: 10 };

const media = {}, errs = [], scenes = [];
for (const s of SCENES) {
  const b = s.block, bad = (m) => errs.push(`${s.id}: ${m}`);
  const keys = {};
  await Promise.all(Object.entries(s.images).map(async ([name, im]) => {
    const svg = im.w ? svgSprite(im.w, im.h, im.body) : svgFull(im.body);
    const buf = await sharp(Buffer.from(svg), { density: im.w ? 108 : 72 }).webp({ quality: 88, alphaQuality: 92 }).toBuffer();
    const h = createHash("sha256").update(s.id + name).update(buf).digest("hex");
    keys[name] = h; media[h] = "data:image/webp;base64," + buf.toString("base64");
  }));
  const use = (name) => { if (!keys[name]) bad(`thiếu hình ${name}`); return keys[name]; };
  const labels = b.layers.filter((l) => l.kind === "label");
  if (labels.length > 4) bad(`${labels.length} nhãn`);
  if (b.layers.length - labels.length > 12) bad(`${b.layers.length - labels.length} lớp hình`);
  for (const l of labels) if (l.label.en.length > 16 || l.label.vi.length > 20 || l.label.en.split(" ").length > 3) bad(`nhãn dài ${l.key}`);
  if (b.cues.length < lim.cue_count[0] || b.cues.length > lim.cue_count[1]) bad(`${b.cues.length} mốc`);
  b.cues.forEach((c, i) => {
    if (c.say.en.length > lim.say_max_chars.en || c.say.en.split(/\s+/).length > lim.say_max_words_en) bad(`${c.key} EN ${c.say.en.length} ký tự, ${c.say.en.split(/\s+/).length} từ`);
    if (c.say.vi.length > lim.say_max_chars.vi) bad(`${c.key} VI ${c.say.vi.length} ký tự`);
    if (i && c.t <= b.cues[i - 1].t) bad(`${c.key} mốc lùi`);
  });
  const seen = new Set();
  for (const k of b.tracks) {
    if (!b.layers.some((l) => l.key === k.layer)) bad(`track trỏ lớp không có ${k.layer}`);
    if (seen.has(k.key)) bad(`track trùng ${k.key}`); seen.add(k.key);
    if (k.frames.length > 48) bad(`${k.key} ${k.frames.length} keyframe`);
    k.frames.forEach((f, i) => { if (i && f.t <= k.frames[i - 1].t) bad(`${k.key} keyframe lùi ở ${f.t}`); if (f.t < b.axis.min || f.t > b.axis.max) bad(`${k.key} t=${f.t} ngoài trục`); });
  }
  if (b.tracks.length > 24) bad(`${b.tracks.length} track`);
  if (b.predict.options.filter((o) => o.correct).length !== 1) bad("câu đoán phải có đúng một đáp án");
  const block = { ...b, layers: b.layers.map((l) => (l.kind === "image" ? { ...l, image: { asset: use(l.image) } } : l)), predict: { ...b.predict, options: b.predict.options.map((o) => ({ ...o, image: { asset: use(o.image.image), alt: o.image.alt } })) } };
  scenes.push({ topic: s.topic, lesson: s.lesson, order: s.order, slug: s.path, scene: block });
  console.log(`${s.id}: ${b.layers.length - labels.length} lớp hình, ${labels.length} nhãn, ${b.tracks.length} track, ${b.cues.length} mốc`);
}
if (errs.length) { console.error("LỖI\n" + errs.join("\n")); process.exitCode = 1; }
const note = `${scenes.length} cảnh nháp · chờ Duy duyệt · chưa vào app hay web · giọng đọc tạm của trình duyệt`;
const html = readFileSync(new URL("./template.html", import.meta.url), "utf8")
  .replace("/*DATA*/", () => `const DRAFT=${JSON.stringify(note)};const SCENES=${JSON.stringify(scenes)};const MEDIA=${JSON.stringify(media)};const PALETTE=${JSON.stringify(palette)};const BUILT="";`);
writeFileSync(out, html);
console.log("ghi", out, (html.length / 1048576).toFixed(2), "MB");
