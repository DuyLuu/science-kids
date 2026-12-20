// SK-188 (designer, 20/12): 9 hình lựa chọn câu đoán, thẻ vuông 200 × 200 u (xuất 400 px), giấy cắt, không nét viền, không gradient.
// Chạy từ gốc repo:  node design/illustrations/motion-scene/guess.mjs [--preview <thư mục>]
//   ghi <cảnh>/svg/guess_*.svg và chép vào content/images/own/<chủ đề>/<slug>.learn.scene.guess_*.svg
// Hình nền phủ kín thẻ (thẻ là một tờ giấy vuông, không alpha cần thiết). Màu: token hoặc pha giữa hai token.
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { mix, rng, blob, poly, at, r2 } from "../he-mat-troi/lib.mjs";

const OUT = path.resolve("design/illustrations/motion-scene");
const CONTENT = path.resolve("content/images/own");
const T = { diep: "#F0E6CF", giay: "#FBF6EA", giay_lom: "#E2D4B4", giay_lom_deep: "#C9B993", than_tre: "#1E1B18", do_son: "#A93A27", do_son_deep: "#6E2216", vang_hoe: "#E2A52A", vang_hoe_deep: "#B97F16", vang_hoe_light: "#F0C873", la_tre: "#3F7A33", cham: "#2E4A6E", cham_deep: "#24395A", nau_dat: "#8A5E3B", muc_bong: "#5B3B17" };
const C = {
  space: "#1A2437", moonDark: mix(T.cham_deep, T.cham, 0.5), sea: "#467FA3", seaDeep: "#2F5F80", land: "#6E9A45", skin: "#D9A877",
  duskTop: mix(T.cham, T.do_son, 0.3), duskLow: mix(T.vang_hoe, T.do_son, 0.45), rock: T.nau_dat, rockDark: mix(T.nau_dat, T.than_tre, 0.35),
  rockHaze: mix(T.nau_dat, T.cham, 0.5), hazeHill: mix(T.cham, T.giay_lom, 0.35), ground: mix(T.nau_dat, T.than_tre, 0.45),
  stormSky: mix(T.cham_deep, "#4E4336", 0.25), cloudLight: mix(T.giay_lom, T.cham, 0.55), cloudMid: mix(T.cham, T.giay_lom_deep, 0.35), cloudDark: mix(T.cham_deep, T.than_tre, 0.45),
  echo: mix(T.cham, T.giay, 0.5), grey: "#9FB0C2", rain: mix(T.cham, T.giay, 0.55),
};
const defs = `<defs>
<filter id="paperE" x="-12%" y="-12%" width="124%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="2" stdDeviation="1.6" flood-color="#5B3B17" flood-opacity="0.3"/></filter>
<filter id="paperD" x="-12%" y="-12%" width="124%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="2" stdDeviation="1.6" flood-color="#06080D" flood-opacity="0.5"/></filter>
<filter id="paperCut" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs>`;
const g = (inner, f = "paperE", a = "") => `<g${f ? ` filter="url(#${f})"` : ""}${a}>${inner}</g>`;
const P = (d, fill, x = "") => `<path d="${d}" fill="${fill}"${x}/>`;
const Ci = (cx, cy, r, fill, x = "") => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${x}/>`;
const R = (x, y, w, h, fill, rx = 0, e = "") => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}" fill="${fill}"${e}/>`;
const star4 = (x, y, s, fill) => { const k = 0.18 * s; return P(`M${x} ${y - s} Q${x + k} ${y - k} ${x + s} ${y} Q${x + k} ${y + k} ${x} ${y + s} Q${x - k} ${y + k} ${x - s} ${y} Q${x - k} ${y - k} ${x} ${y - s} Z`, fill); };
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200">${defs}${body}</svg>`;
const card = (fill) => R(0, 0, 200, 200, fill);
const night = (stars) => g(card(C.space), null) + g(stars.map(([x, y, s]) => star4(x, y, s, "#F6EBC4")).join(""), "paperD");

// cung sóng: hai dải, hướng dir (độ, 0 = phải, ngược chiều kim đồng hồ), ±16°, như hình nguyên thuỷ wave_ring
function arcs(cx, cy, radius, dir, color, th = 5, op = 1, n = 2) {
  let d = "";
  for (let k = 0; k < n; k++) {
    const ro = radius - k * 9, ri = ro - th, a1 = ((dir - 16) * Math.PI) / 180, a2 = ((dir + 16) * Math.PI) / 180;
    const p = (r, a) => `${r2(cx + r * Math.cos(a))} ${r2(cy - r * Math.sin(a))}`;
    d += `M${p(ro, a1)} A${ro} ${ro} 0 0 0 ${p(ro, a2)} L${p(ri, a2)} A${ri} ${ri} 0 0 1 ${p(ri, a1)} Z `;
  }
  return g(P(d, color, ` opacity="${op}"`), "paperE");
}

// ---- TRĂNG ----
const moonStars = [[22, 24, 6], [176, 30, 5], [30, 176, 5], [170, 170, 6], [100, 14, 4]];
const moonMarks = (cx, cy, k = 1) => g(P(blob([[cx - 15 * k, cy - 19 * k], [cx - 4 * k, cy - 23 * k], [cx + 6 * k, cy - 17 * k], [cx + 8 * k, cy - 6 * k], [cx - 2 * k, cy], [cx - 13 * k, cy - 6 * k]]), T.giay_lom, ` opacity="0.6"`) + Ci(cx + 17 * k, cy + 19 * k, 5 * k, T.giay_lom, ` opacity="0.6"`), "paperCut");
function guessShadow() {
  // Ý ĐOÁN (sai): Trái Đất bên trái, dải bóng chàm phủ lên Mặt Trăng bên phải. Không có Mặt Trời trong hình.
  const ex = 40, ey = 100, mx = 142, my = 100, mr = 46;
  const lands = [[200, 0.5, 0.32, 9, 5], [325, 0.56, 0.26, 8, 9]].map(([deg, dist, size, n, seed]) => { const rr = rng(seed); const [px, py] = at(ex, ey, 26 * dist, deg); const pts = []; for (let i = 0; i < n; i++) pts.push(at(px, py, 26 * size * (0.72 + rr() * 0.5), (360 / n) * i + rr() * 18)); return P(blob(pts), C.land); }).join("");
  return svg(night(moonStars) +
    g(P(`M${ex + 8} ${ey - 24} L${mx} ${my - 40} L${mx} ${my + 40} L${ex + 8} ${ey + 24} Z`, T.cham, ` opacity="0.5"`), "paperE") +
    g(Ci(mx, my, mr, T.giay)) + moonMarks(mx, my) +
    `<defs><clipPath id="m"><circle cx="${mx}" cy="${my}" r="${mr}"/></clipPath></defs><g clip-path="url(#m)">` + g(Ci(mx - 52, my, 62, T.cham_deep, ` opacity="0.92"`), "paperE") + `</g>` +
    `<defs><clipPath id="e"><circle cx="${ex}" cy="${ey}" r="25"/></clipPath></defs>` +
    g(Ci(ex, ey, 26, C.seaDeep), "paperD") + g(Ci(ex - 0.6, ey - 0.6, 25, C.sea), "paperE") + `<g clip-path="url(#e)">${g(lands, "paperE")}</g>`);
}
function guessLit() {
  // Ý ĐÚNG: Mặt Trăng một nửa sáng, một nửa tối
  const cx = 100, cy = 100, r = 54;
  return svg(night(moonStars) + g(Ci(cx, cy, r, C.moonDark), "paperD") + g(`<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z" fill="${T.giay}"/>`) + moonMarks(cx + 14, cy + 4, 1.1));
}
function guessCloud() {
  const cx = 100, cy = 92, r = 50;
  const cloud = (dx, dy, k, col) => Ci(dx - 30 * k, dy + 6 * k, 22 * k, col) + Ci(dx, dy - 4 * k, 30 * k, col) + Ci(dx + 32 * k, dy + 4 * k, 24 * k, col) + R(dx - 50 * k, dy + 8 * k, 104 * k, 20 * k, col, 10 * k);
  return svg(night(moonStars) + g(Ci(cx, cy, r, T.giay)) + moonMarks(cx - 6, cy - 12, 1.1) + g(cloud(112, 140, 0.86, C.grey)) + g(cloud(92, 150, 0.7, mix(C.grey, T.giay, 0.35))));
}

// ---- TIẾNG VỌNG ---- (bạn nhỏ cùng nhân vật với cảnh: áo đỏ son, tóc nâu)
function kid(x, y, k, mode, face = 1) {
  // chân chạm y; tâm thân cao ~48 k; mặt quay về phía +x khi face = 1
  const body = g(R(-6, 4, 5, 14, mix(T.cham, T.than_tre, 0.3), 1.5) + R(1, 4, 5, 14, mix(T.cham, T.than_tre, 0.3), 1.5), "paperD") + g(P(`M-8.5 6 C-8.5 -4 -6 -9 0 -9 C6 -9 8.5 -4 8.5 6 Z`, T.do_son));
  const head = g(Ci(0, -15.5, 6.8, C.skin)) + g(P(`M-7 -16 C-6 -24 6.5 -24 7 -16 C4 -19 -4 -19 -7 -16 Z`, T.muc_bong));
  const arms = mode === "hear" ? g(R(2, -9, 4.4, 10, C.skin, 2, ` transform="rotate(-20 4 -9)"`) + R(-9, -3, 4.4, 9, C.skin, 2)) + g(Ci(-1, -15, 1.6, "#C08E5E"), "paperCut")
    : g(R(-9, -3, 4.4, 9, C.skin, 2)) + g(R(2, -4.6, 9.5, 4.4, C.skin, 2, ` transform="rotate(8 2 -2.4)"`) + Ci(12.6, -1.6, 3.1, C.skin) + R(2, -8.6, 9.5, 4.4, C.skin, 2, ` transform="rotate(-8 2 -6.4)"`) + Ci(12.8, -6.4, 3.1, "#C9966A"));
  return `<g transform="translate(${x} ${y - 22 * k}) scale(${face * k} ${k})">${body}${arms}${head}</g>`;
}
const duskCard = (ground) => g(card(C.duskTop), null) + g(R(0, ground - 52, 200, 56, C.duskLow, 0, ` opacity="0.55"`), null);
const groundBar = (y) => g(P(blob([[-10, y], [50, y - 7], [110, y - 2], [170, y - 8], [210, y - 2], [210, 210], [-10, 210]]), C.ground), "paperD");
const wall = (x, top, col, dark) => g(P(blob([[x + 6, top + 4], [x - 2, top + 30], [x + 3, top + 60], [x - 1, 190], [210, 190], [210, top]]), col)) + g(P(blob([[x + 10, top + 40], [x + 6, top + 50], [210, top + 56], [210, top + 44]]), dark, ` opacity="0.8"`), "paperCut");
function guessNear() {
  return svg(duskCard(160) + wall(132, 36, C.rock, C.rockDark) + groundBar(168) + arcs(78, 128, 36, 0, T.vang_hoe, 5, 0.95, 2) + arcs(78, 128, 36, 0, T.vang_hoe, 5, 0, 0) + kid(42, 170, 1.15, "clap"));
}
function guessFar() {
  const hill = g(P(blob([[40, 168], [76, 126], [120, 120], [168, 132], [210, 142], [210, 176], [40, 176]]), C.hazeHill), "paperE");
  return svg(duskCard(160) + hill + wall(182, 56, C.rockHaze, mix(C.rockHaze, T.than_tre, 0.35)) + groundBar(170) + arcs(70, 128, 30, 0, T.vang_hoe, 4, 0.95, 2) + arcs(112, 128, 28, 0, T.vang_hoe, 4, 0.55, 2) + kid(34, 172, 1.0, "clap"));
}
function guessSame() {
  // hai làn, hai bạn cùng đưa tay lên tai, hai vòng cung chàm chạm tai cùng lúc
  const lane = (y0, wallX, col, dark) => `<defs><clipPath id="l${y0}"><rect x="0" y="${y0}" width="200" height="96"/></clipPath></defs><g clip-path="url(#l${y0})">` + g(R(0, y0, 200, 96, C.duskTop), null) + g(R(0, y0 + 40, 200, 56, C.duskLow, 0, ` opacity="0.55"`), null) + wall(wallX, y0 + 14, col, dark) + groundBar(y0 + 78) + `</g>`;
  return svg(g(card(T.diep), null) + lane(2, 142, C.rock, C.rockDark) + lane(102, 168, C.rockHaze, mix(C.rockHaze, T.than_tre, 0.35)) +
    arcs(92, 50, 34, 180, C.echo, 5, 1, 2) + kid(40, 82, 0.9, "hear") + arcs(92, 150, 34, 180, C.echo, 5, 1, 2) + kid(40, 182, 0.9, "hear"));
}

// ---- SÉT ---- (không tia sét ở bất kỳ hình nào)
const stormStars = () => g(card(C.stormSky), null);
function stormCloud(cx, cy, k = 1) {
  return g(Ci(cx - 40 * k, cy + 6 * k, 26 * k, C.cloudDark) + Ci(cx + 6 * k, cy - 8 * k, 38 * k, C.cloudDark) + Ci(cx + 44 * k, cy + 6 * k, 28 * k, C.cloudDark) + R(cx - 66 * k, cy + 4 * k, 138 * k, 30 * k, C.cloudDark, 14 * k), "paperD") +
    g(Ci(cx - 36 * k, cy - 2 * k, 20 * k, C.cloudMid) + Ci(cx + 8 * k, cy - 16 * k, 30 * k, C.cloudMid) + Ci(cx + 42 * k, cy - 2 * k, 21 * k, C.cloudMid) + R(cx - 56 * k, cy - 2 * k, 116 * k, 20 * k, C.cloudMid, 10 * k), "paperE") +
    g(Ci(cx + 2 * k, cy - 26 * k, 17 * k, C.cloudLight), "paperE");
}
function flame(cx, base, k) {
  const f = (s, col, dy = 0) => P(`M${cx} ${base - 62 * s - dy} C${cx + 8 * s} ${base - 44 * s - dy} ${cx + 28 * s} ${base - 34 * s - dy} ${cx + 28 * s} ${base - 14 * s - dy} C${cx + 28 * s} ${base - 2 * s - dy} ${cx + 14 * s} ${base + 6 * s - dy} ${cx} ${base + 6 * s - dy} C${cx - 14 * s} ${base + 6 * s - dy} ${cx - 28 * s} ${base - 2 * s - dy} ${cx - 28 * s} ${base - 14 * s - dy} C${cx - 28 * s} ${base - 30 * s - dy} ${cx - 8 * s} ${base - 36 * s - dy} ${cx - 4 * s} ${base - 50 * s - dy} C${cx - 2 * s} ${base - 56 * s - dy} ${cx - 1 * s} ${base - 58 * s - dy} ${cx} ${base - 62 * s - dy} Z`, col);
  return g(f(k, T.do_son)) + g(f(k * 0.72, T.vang_hoe, -2 * k), "paperE") + g(f(k * 0.42, T.vang_hoe_light, -4 * k), "paperE");
}
function guessFire() { return svg(stormStars() + stormCloud(100, 70, 0.95) + flame(100, 176, 1.0)); }
function ice(x, y, s, col) { return P(poly([[x, y - 13 * s], [x + 8 * s, y], [x, y + 13 * s], [x - 8 * s, y]]), col); }
function guessIce() {
  const A = [[62, 112, 1.1], [80, 140, 0.9], [48, 150, 0.8], [76, 92, 0.7]], B = [[138, 112, 1.1], [120, 142, 0.9], [152, 150, 0.8], [124, 92, 0.7]];
  const dots = [[100, 108], [92, 122], [108, 122], [100, 136], [100, 94]];
  return svg(stormStars() + stormCloud(100, 54, 0.8) + g(A.map(([x, y, s]) => ice(x, y, s * 1.4, T.giay)).join("") + B.map(([x, y, s]) => ice(x, y, s * 1.4, T.giay_lom)).join("")) +
    g(dots.map(([x, y]) => Ci(x, y, 5, T.vang_hoe_light)).join("") + dots.slice(0, 3).map(([x, y]) => Ci(x, y, 2.6, T.vang_hoe)).join(""), "paperE"));
}
function guessRain() {
  const drops = []; const r = rng(31);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) drops.push([30 + i * 28 + row * 9 + (r() - 0.5) * 6, 112 + row * 24 + (r() - 0.5) * 5]);
  return svg(stormStars() + stormCloud(100, 62, 0.95) + g(drops.map(([x, y]) => R(x - 2, y - 9, 4, 18, C.rain, 2, ` transform="rotate(14 ${x} ${y})"`)).join("")));
}

const SETS = {
  moon: { dir: "he-mat-troi", slug: "mat-trang-trang-tron-trang-khuyet", imgs: { guess_shadow: guessShadow, guess_lit: guessLit, guess_cloud: guessCloud } },
  echo: { dir: "am-thanh-quanh-ta", slug: "tieng-vong-trong-hang-va-trong-nui", imgs: { guess_near: guessNear, guess_far: guessFar, guess_same: guessSame } },
  storm: { dir: "thoi-tiet-va-thien-tai", slug: "giong-sam-va-set", imgs: { guess_fire: guessFire, guess_ice: guessIce, guess_rain: guessRain } },
};
const i = process.argv.indexOf("--preview"); const prev = i > 0 ? process.argv[i + 1] : null;
let sharp = null; if (prev) { sharp = createRequire(path.resolve("tools/content-cli/package.json"))("sharp"); mkdirSync(prev, { recursive: true }); }
for (const [scene, S] of Object.entries(SETS)) {
  mkdirSync(path.join(OUT, scene, "svg"), { recursive: true });
  for (const [name, fn] of Object.entries(S.imgs)) {
    const s = fn(), f = path.join(OUT, scene, "svg", `${name}.svg`);
    writeFileSync(f, s);
    copyFileSync(f, path.join(CONTENT, S.dir, `${S.slug}.learn.scene.${name}.svg`));
    if (sharp) await sharp(Buffer.from(s)).png().toFile(path.join(prev, `${name}.png`));
    console.log(scene, name);
  }
}
