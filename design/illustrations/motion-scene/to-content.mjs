// SK-195, SK-217: chép cảnh trong batch<N>.mjs vào bài học: mục `### scene` (trước `### new_words`), SVG vào content/images/own/, mục ảnh `learn.scene.*` vào file chọn ảnh của bài.
// Chạy từ gốc repo:  node design/illustrations/motion-scene/to-content.mjs [batch1.mjs]     Chạy lại được: mục cũ bị thay, giữ nguyên id.
// Từ khi có script này, sửa cảnh thì sửa ở batch<N>.mjs rồi chạy lại, không sửa tay trong bài.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { svgFull, svgSprite } from "./kit.mjs";
const { SCENES } = await import("./" + (process.argv[2] ?? "batch1.mjs"));

const TICKET = (process.argv[2] ?? "batch1.mjs") === "batch1.mjs" ? "SK-195" : "SK-217";

for (const s of SCENES) {
  const [topic] = s.path.split("/"), md = `content/discoverer/${s.path}.md`, b = s.block, slug = s.path.split("/")[1].replace(/^\d+-/, "");
  const altOf = (name) => { const o = b.predict.options.find((o) => o.image.image === name); const a = o ? o.image.alt : s.alts?.[name]; if (!a) throw new Error(`${s.id}: thiếu alt cho ${name}`); return Array.isArray(a) ? { en: a[0], vi: a[1] } : a; };
  // ảnh
  const dir = `content/images/own/${topic}`, sel = `content/images/discoverer/${topic}/${slug}.json`; mkdirSync(dir, { recursive: true });
  const json = JSON.parse(readFileSync(sel, "utf8"), (k, v, c) => (typeof v === "number" ? JSON.rawJSON(c.source) : v)) /* giữ nguyên cách viết số */;
  for (const k of Object.keys(json.images)) if (k.startsWith("learn.scene.")) delete json.images[k];
  for (const [name, im] of Object.entries(s.images)) {
    const file = `${dir}/${slug}.learn.scene.${name}.svg`;
    writeFileSync(file, (im.w ? svgSprite(im.w, im.h, im.body) : svgFull(im.body)) + "\n");
    // Khoá ảnh là khoá lớp: một hình dùng cho nhiều lớp thì mỗi lớp một mục, cùng một file.
    const keys = b.layers.filter((l) => l.image === name).map((l) => l.key);
    for (const key of keys.length ? keys : [name]) json.images[`learn.scene.${key}`] = { own: { file, method: "drawn" }, title: altOf(name).en, note: `${TICKET}. ${name.startsWith("guess_") ? "Hình lựa chọn câu đoán" : "Lớp cảnh động có alpha"}, ${im.w ? `${im.w} × ${im.h} u` : "đầy khung 360 × 300 u"}, nguồn design/illustrations/motion-scene/${process.argv[2] ?? "batch1.mjs"}.` };
  }
  writeFileSync(sel, JSON.stringify(json, null, 2) + "\n");
  // markdown
  let text = readFileSync(md, "utf8");
  const start = text.indexOf("\n### scene\n"), end = text.indexOf("\n### new_words");
  if (end < 0) throw new Error(`${md}: không có ### new_words`);
  const old = start >= 0 && start < end ? text.slice(start, end) : "", id = old.match(/^id: (\S+)/m)?.[1] ?? randomUUID();
  const L = [], put = (k, v) => { if (v !== undefined) L.push(`${k}: ${v}`); }, two = (k, v) => { put(`${k}.en`, v.en); put(`${k}.vi`, v.vi); };
  L.push("### scene"); put("id", id); put("type", b.type); put("version", b.version); put("min_app_version", b.min_app_version); put("after_group", b.after_group); two("title", b.title);
  put("frame.width", b.frame.width); put("frame.height", b.frame.height); put("axis.unit", b.axis.unit); put("axis.min", b.axis.min); put("axis.max", b.axis.max); two("axis.label", b.axis.label);
  two("predict.question", b.predict.question); two("predict.explanation_correct", b.predict.explanation_correct); two("predict.explanation_wrong", b.predict.explanation_wrong);
  for (const n of s.notes) L.push(`> ${n}`);
  for (const o of b.predict.options) { L.push("", `#### predict ${o.image.image}`); two("label", o.label); put("image.brief", `[hình vẽ] Giấy cắt style E, thẻ vuông 1:1, hình "${o.image.image}" trong script cảnh.`); two("image.alt", o.image.alt); if (o.correct) put("correct", "true"); }
  for (const l of b.layers) {
    L.push("", `#### layer ${l.key}`);
    if (l.kind === "label") { put("kind", "label"); two("label", l.label); for (const k of ["x", "y", "anchor", "tone", "opacity"]) put(k, l[k]); continue; }
    put("image.brief", `[hình vẽ] Giấy cắt style E, lớp nền trong suốt, hình "${l.image}" trong script cảnh.`); two("image.alt", altOf(l.image));
    for (const k of ["x", "y", "w", "h", "rotation", "opacity", "scale"]) put(k, l[k]);
    if (l.orbit) { put("orbit.cx", l.orbit.cx); put("orbit.cy", l.orbit.cy); put("orbit.radius", l.orbit.radius); put("orbit_angle", l.orbit_angle); }
  }
  for (const t of b.tracks) { L.push("", `#### track ${t.key}`); put("layer", t.layer); put("prop", t.prop); t.frames.forEach((f, i) => put(`kf.${i + 1}`, [f.t, f.v, ...(f.ease ? [f.ease] : [])].join(" | "))); }
  for (const c of b.cues) { L.push("", `#### cue c_${c.key}`); put("t", c.t); put("run_seconds", c.run_seconds); two("say", c.say); two("alt", c.alt); }
  const head = (old ? text.slice(0, start) : text.slice(0, end)).replace(/\n+$/, "\n");
  writeFileSync(md, `${head}\n${L.join("\n")}\n${text.slice(end)}`);
  console.log(s.id, md, Object.keys(s.images).length, "hình");
}
