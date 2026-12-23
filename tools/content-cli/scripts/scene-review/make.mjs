// Dựng một file HTML tự chứa để review các cảnh motion_scene trong gói đã build (ảnh, lời đọc nhúng sẵn).
// Chạy từ gốc repo sau `content-cli build`:  node tools/content-cli/scripts/scene-review/make.mjs "$PWD" content/.build/scene-review.html
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import os from "node:os";

const repo = process.argv[2];
const out = process.argv[3];
const pack = path.join(repo, "content/.build/pack");
const assetsDir = path.join(pack, "assets");
const tokens = JSON.parse(readFileSync(path.join(repo, "packages/design-tokens/tokens.json"), "utf8"));
const palette = Object.fromEntries(Object.entries(tokens.color.palette).map(([k, v]) => [k, v.$value]));

const scenes = [];
const topicsDir = path.join(pack, "topics");
for (const topic of readdirSync(topicsDir)) {
  for (const ver of readdirSync(path.join(topicsDir, topic))) {
    const f = path.join(topicsDir, topic, ver, "pack.json");
    if (!existsSync(f)) continue;
    const p = JSON.parse(readFileSync(f, "utf8"));
    for (const lesson of p.lessons || []) {
      for (const block of lesson.learn || []) {
        if (block.type === "motion_scene") {
          scenes.push({ topic: p.topic?.title, lesson: lesson.title, order: lesson.order, slug: lesson.slug, scene: block });
        }
      }
    }
  }
}

const tmp = mkdtempSync(path.join(os.tmpdir(), "scene-review-"));
const media = {};
const files = readdirSync(assetsDir);
function asset(hash) {
  if (!hash || media[hash]) return;
  const name = files.find((n) => n.startsWith(hash + "."));
  if (!name) { console.warn("thiếu asset", hash); return; }
  const full = path.join(assetsDir, name);
  if (name.endsWith(".webp")) media[hash] = "data:image/webp;base64," + readFileSync(full).toString("base64");
  else if (name.endsWith(".svg")) media[hash] = "data:image/svg+xml;base64," + readFileSync(full).toString("base64");
  else if (name.endsWith(".png")) media[hash] = "data:image/png;base64," + readFileSync(full).toString("base64");
  else if (name.endsWith(".caf")) {
    const o = path.join(tmp, hash + ".m4a");
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", full, "-c:a", "aac", "-b:a", "48k", o]);
    media[hash] = "data:audio/mp4;base64," + readFileSync(o).toString("base64");
  }
}
function collect(o) {
  if (Array.isArray(o)) return o.forEach(collect);
  if (!o || typeof o !== "object") return;
  if (typeof o.asset === "string") asset(o.asset);
  if (o.audio && typeof o.audio === "object") { asset(o.audio.en); asset(o.audio.vi); }
  for (const k in o) collect(o[k]);
}
scenes.forEach((s) => collect(s.scene));
scenes.sort((a, b) => String(a.topic?.vi ?? "").localeCompare(String(b.topic?.vi ?? "")));
console.log("cảnh", scenes.length, "media", Object.keys(media).length);

const html = readFileSync(new URL("./template.html", import.meta.url), "utf8")
  .replace("/*DATA*/", `const DRAFT=null;const SCENES=${JSON.stringify(scenes)};const MEDIA=${JSON.stringify(media)};const PALETTE=${JSON.stringify(palette)};const BUILT=${JSON.stringify(new Date().toISOString().slice(0, 16).replace("T", " "))};`);
writeFileSync(out, html);
console.log("ghi", out, (html.length / 1024 / 1024).toFixed(2), "MB");
