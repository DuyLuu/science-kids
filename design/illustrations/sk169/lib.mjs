// SK-169 (designer 12/12): bộ hàm giấy cắt dùng chung cho các hình vẽ mới của lô SK-169.
// Chép từ design/illustrations/thoi-tiet-va-thien-tai/sk117-lo5.mjs, thêm kích thước W×H tuỳ hình. Không nét viền, không gradient,
// bóng paperE nướng sẵn vào JPEG (filter chỉ chạy lúc xuất ảnh, không chạy trên máy trẻ).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
const require = createRequire(path.resolve("tools/content-cli/package.json"));
export const sharp = require("sharp");
export const r2 = (v) => Math.round(v * 100) / 100;
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const disp = (seed) => `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
export const defs = (seed) => `<defs>
<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%">${disp(seed)}<feDropShadow in="d" dx="0" dy="5" stdDeviation="4" flood-color="#2A1A08" flood-opacity="0.30"/></filter>
<filter id="paperLift" x="-10%" y="-10%" width="120%" height="140%">${disp(seed)}<feDropShadow in="d" dx="0" dy="9" stdDeviation="8" flood-color="#2A1A08" flood-opacity="0.38"/></filter>
<filter id="paperFlat" x="-10%" y="-10%" width="120%" height="135%">${disp(seed)}<feDropShadow in="d" dx="0" dy="3" stdDeviation="2.5" flood-color="#2A1A08" flood-opacity="0.22"/></filter>
<filter id="paperCut" x="-10%" y="-10%" width="120%" height="120%">${disp(seed)}</filter>
</defs>`;
export const g = (inner, f = "paperE") => `<g filter="url(#${f})">${inner}</g>`;
export const p = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
export const circle = (cx, cy, r, fill) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"/>`;
export const ell = (cx, cy, rx, ry, fill, rot = 0) => `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"` : ""}/>`;
export const rect = (x, y, w, h, fill, rx = 0) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}" fill="${fill}"/>`;
export const poly = (pts) => "M" + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join(" L") + " Z";
export function blob(pts) {
  const n = pts.length; let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d + " Z";
}
export function ribbon(pts, w0, w1) {
  const dense = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let t = 0; t < 1; t += 0.1) { const t2 = t * t, t3 = t2 * t; dense.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3))); }
  }
  dense.push(pts[pts.length - 1]);
  const L = [], R = [];
  dense.forEach((pt, i) => {
    const a = dense[Math.max(0, i - 1)], b = dense[Math.min(dense.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    const w = (w0 + (w1 - w0) * (i / (dense.length - 1))) / 2;
    L.push([pt[0] - dy * w, pt[1] + dx * w]); R.push([pt[0] + dy * w, pt[1] - dx * w]);
  });
  return poly([...L, ...R.reverse()]);
}
// dải đất/cỏ gợn nhẹ từ y xuống đáy
export function wave(y, amp, seed, W, H, n = 6) {
  const rand = rng(seed); const pts = [[-20, H + 20]];
  for (let i = 0; i <= n; i++) pts.push([-20 + ((W + 40) * i) / n, y + (rand() - 0.5) * amp]);
  pts.push([W + 20, H + 20]); return poly(pts);
}
export function tree(x, y, h, dark, light, trunk = "#6B4A2B") {
  const r = h * 0.34, tw = h * 0.07;
  return g(p(poly([[x - tw, y], [x - tw * 0.7, y - h * 0.5], [x + tw * 0.7, y - h * 0.5], [x + tw, y]]), trunk), "paperFlat") +
    g(circle(x - r * 0.45, y - h * 0.62, r * 0.78, dark) + circle(x + r * 0.5, y - h * 0.6, r * 0.82, dark) + circle(x, y - h * 0.82, r, dark), "paperE") +
    g(circle(x - r * 0.2, y - h * 0.88, r * 0.55, light) + circle(x + r * 0.45, y - h * 0.68, r * 0.4, light), "paperCut");
}
export const rock = (x, y, s, fill) => p(poly([[x - s, y + s * 0.3], [x - s * 0.6, y - s * 0.6], [x + s * 0.2, y - s * 0.8], [x + s, y - s * 0.1], [x + s * 0.7, y + s * 0.5]]), fill);
// khối đá nhiều cạnh (không đều), dùng cho đá vụn
export function chunk(x, y, s, seed, fill, hi) {
  const r = rng(seed); const n = 6 + Math.floor(r() * 2); const pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + r() * 0.4; const k = s * (0.65 + r() * 0.45); pts.push([x + Math.cos(a) * k * 1.15, y + Math.sin(a) * k * 0.8]); }
  return g(p(poly(pts), fill), "paperFlat") + (hi ? g(p(poly(pts.slice(0, 3).map(([a, b]) => [x + (a - x) * 0.6, y + (b - y) * 0.6 - s * 0.1])), hi), "paperCut") : "");
}
export function svgDoc(W, H, seed, body) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(seed)}${body}</svg>`; }
// Ghi SVG vào design/illustrations/<topic>/ và JPEG vào content/images/own/<topic>/ (chạy từ gốc repo)
export async function emit(topic, name, svg, bg, only) {
  if (only && !name.includes(only)) return;
  const sd = path.join("design/illustrations", topic), jd = path.join("content/images/own", topic);
  mkdirSync(sd, { recursive: true }); mkdirSync(jd, { recursive: true });
  writeFileSync(path.join(sd, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: bg }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jd, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
