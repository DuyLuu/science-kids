// SK-195: đồ dùng chung để vẽ lớp giấy cắt và khai cảnh motion_scene (tách từ scenes.mjs của SK-188, cùng bộ lọc, cùng màu).
// Khung logic 360 × 300 u. (x, y) của lớp = TÂM lớp. Màu: token hoặc pha giữa hai token. Không nét viền, không gradient.
import { mix, rng, blob, poly, at, r2 } from "../he-mat-troi/lib.mjs";
export { mix, rng, blob, poly, at, r2 };
export const W = 360, H = 300;
export const T = {
  diep: "#F0E6CF", giay: "#FBF6EA", giay_lom: "#E2D4B4", giay_lom_deep: "#C9B993", than_tre: "#1E1B18",
  do_son: "#A93A27", do_son_deep: "#6E2216", vang_hoe: "#E2A52A", vang_hoe_deep: "#B97F16", vang_hoe_light: "#F0C873",
  gi_dong: "#3B6E6A", gi_dong_deep: "#2F5B57", la_tre: "#3F7A33", cham: "#2E4A6E", cham_deep: "#24395A", nau_dat: "#8A5E3B", muc_bong: "#5B3B17",
};
export const C = {
  space: "#1A2437", star: "#F6EBC4", night: "#16223A",
  sky: mix(T.cham_deep, T.than_tre, 0.35),
  sea: "#467FA3", seaDeep: "#2F5F80", seaLight: mix("#467FA3", T.giay, 0.35), land: "#6E9A45", landDark: mix("#6E9A45", T.la_tre, 0.6),
  day: mix("#467FA3", T.giay, 0.52), dayLow: mix("#467FA3", T.giay, 0.72), dusk: mix(T.vang_hoe, T.do_son, 0.38), duskLow: T.vang_hoe_light,
  moonDark: mix(T.cham_deep, T.cham, 0.5), moonRed: mix(T.do_son, T.than_tre, 0.35),
  ground: mix("#6E9A45", T.la_tre, 0.35), groundDark: mix(T.la_tre, T.than_tre, 0.25),
  rock: T.nau_dat, rockDark: mix(T.nau_dat, T.than_tre, 0.35), rockDeep: mix(T.nau_dat, T.than_tre, 0.55), rockLight: mix(T.nau_dat, T.giay_lom, 0.3),
  lava: mix(T.do_son, T.vang_hoe, 0.45), lavaHot: T.vang_hoe, ash: mix(T.giay_lom_deep, T.than_tre, 0.45),
  skin: "#D9A877", hair: T.muc_bong,
};
const filt = (id, col, op, y = 1.6) => `<filter id="${id}" x="-12%" y="-12%" width="124%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/><feDropShadow in="d" dx="0" dy="${y}" stdDeviation="1.3" flood-color="${col}" flood-opacity="${op}"/></filter>`;
export const defs = `<defs>${filt("paperE", "#5B3B17", 0.3)}${filt("paperD", "#06080D", 0.5)}<filter id="paperCut" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
export const g = (inner, f = "paperE", attrs = "") => `<g${f ? ` filter="url(#${f})"` : ""}${attrs}>${inner}</g>`;
export const P = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
export const Ci = (cx, cy, r, fill, extra = "") => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${extra}/>`;
export const R = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${rx}" fill="${fill}"${extra}/>`;
export const move = (x, y, inner, s = 1, rot = 0) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${s}) rotate(${rot})">${inner}</g>`;
export const star4 = (x, y, s, fill = C.star) => { const k = 0.18 * s; return P(`M${r2(x)} ${r2(y - s)} Q${r2(x + k)} ${r2(y - k)} ${r2(x + s)} ${r2(y)} Q${r2(x + k)} ${r2(y + k)} ${r2(x)} ${r2(y + s)} Q${r2(x - k)} ${r2(y + k)} ${r2(x - s)} ${r2(y)} Q${r2(x - k)} ${r2(y - k)} ${r2(x)} ${r2(y - s)} Z`, fill); };
export const stars = (list) => g(list.map(([x, y, s]) => star4(x, y, s)).join(""), "paperD");
let clipN = 0;
/** Cắt theo tờ giấy (x, y, w, h). */
export const clipTo = ([x, y, w, h], inner) => { const id = `cl${++clipN}`; return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; };
export const clipCircle = (cx, cy, r, inner) => { const id = `cl${++clipN}`; return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; };

// ---- vật dùng lại ----
/** Mặt Trời tròn, tia tam giác; không mặt. */
export function sun(r, rays = 12) { let s = ""; for (let i = 0; i < rays; i++) { const d = (360 / rays) * i; s += P(poly([at(0, 0, r * 1.06, d - 9), at(0, 0, r * 1.42, d), at(0, 0, r * 1.06, d + 9)]), T.vang_hoe); } return g(s, "paperE") + g(Ci(0, 0, r, T.vang_hoe)) + g(Ci(-r * 0.03, -r * 0.03, r * 0.84, T.vang_hoe_light)) + g(Ci(-r * 0.05, -r * 0.05, r * 0.62, "#F7DD94")); }
/** Mặt Trời là cung lớn ở mép trái của tờ (x, y, w, h), như cảnh tuần trăng. */
export function sunArc(sheet, cy, sr = 84, sx = -62) { let rays = ""; for (let i = 0; i < 7; i++) { const d = -34 + i * (68 / 6); rays += P(poly([at(sx, cy, sr * 1.035, d - 5.5), at(sx, cy, sr * 1.2, d), at(sx, cy, sr * 1.035, d + 5.5)]), T.vang_hoe); } return clipTo(sheet, g(rays) + g(Ci(sx, cy, sr, T.vang_hoe)) + g(Ci(sx - 2, cy - 1, sr * 0.9, T.vang_hoe_light)) + g(Ci(sx - 3, cy - 2, sr * 0.78, "#F7DD94"))); }
/** Trái Đất nhìn từ trên (phía bắc), tâm (0,0); chưa có nửa tối. Mảng đất không giống châu lục nào. */
export function earthTop(r, seedShift = 0) {
  const lands = [[200, 0.55, 0.34, 9, 5], [325, 0.58, 0.28, 8, 9], [95, 0.52, 0.25, 8, 13], [20, 0.62, 0.18, 7, 17]].map(([deg, dist, size, n, seed]) => { const rr = rng(seed + seedShift); const [px, py] = at(0, 0, r * dist, deg); const pts = []; for (let i = 0; i < n; i++) pts.push(at(px, py, r * size * (0.72 + rr() * 0.5), (360 / n) * i + rr() * 18)); return P(blob(pts), C.land); }).join("");
  return g(Ci(0, 0, r, C.seaDeep), "paperD") + g(Ci(-0.02 * r, -0.03 * r, r * 0.955, C.sea)) + clipCircle(0, 0, r2(r * 0.955), g(lands) + g(P(blob(Array.from({ length: 10 }, (_, i) => at(0, 0, r * (0.17 + (i % 3) * 0.025), i * 36))), T.giay)));
}
/** Nửa tối (quay ra xa Mặt Trời ở bên trái), tâm (0,0). */
export const nightHalf = (r, op = 0.76) => P(`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} Z`, C.night, ` opacity="${op}"`);
export function moonTop(r = 10) { return g(Ci(0, 0, r, C.moonDark), "paperD") + g(P(`M0 ${-r} A${r} ${r} 0 0 0 0 ${r} Z`, T.giay)) + g(Ci(-r * 0.42, -r * 0.3, r * 0.22, T.giay_lom) + Ci(-r * 0.3, r * 0.45, r * 0.13, T.giay_lom), "paperCut"); }
export const moonFace = (r, base, mark) => g(Ci(0, 0, r, base), "paperD") + g(P(blob([[-14, -18], [-4, -22], [6, -16], [8, -6], [-2, 0], [-12, -6]].map(([x, y]) => [x * r / 48, y * r / 48])), mark) + Ci(r * 0.33, r * 0.38, r * 0.1, mark) + Ci(-r * 0.42, r * 0.3, r * 0.07, mark), "paperCut", ` opacity="0.6"`);
export function kidBack(shirt = T.do_son) { const leg = mix(T.cham, T.than_tre, 0.3); return g(R(-7, 6, 5.4, 13, leg, 1.5) + R(1.6, 6, 5.4, 13, leg, 1.5), "paperD") + g(P(`M-9.5 8 C-9.5 -2 -7 -7 0 -7 C7 -7 9.5 -2 9.5 8 Z`, shirt)) + g(R(-14, -4, 4.6, 9, C.skin, 2) + R(9.4, -4, 4.6, 9, C.skin, 2)) + g(Ci(0, -13.5, 7, C.skin)) + g(P(`M-7.4 -14 C-7 -22 7 -22 7.4 -14 C4 -17 -4 -17 -7.4 -14 Z`, C.hair)); }
export const cloudShape = (w, h, fill, dark) => g(P(`M${-w * 0.5} ${h * 0.35} C${-w * 0.56} ${-h * 0.05} ${-w * 0.36} ${-h * 0.2} ${-w * 0.27} ${-h * 0.12} C${-w * 0.24} ${-h * 0.55} ${w * 0.06} ${-h * 0.62} ${w * 0.12} ${-h * 0.24} C${w * 0.24} ${-h * 0.42} ${w * 0.42} ${-h * 0.2} ${w * 0.38} ${h * 0.02} C${w * 0.52} ${-h * 0.02} ${w * 0.55} ${h * 0.3} ${w * 0.47} ${h * 0.35} Z`, fill)) + (dark ? g(P(`M${-w * 0.44} ${h * 0.35} Q${-w * 0.2} ${h * 0.12} 0 ${h * 0.24} T${w * 0.43} ${h * 0.35} Z`, dark), "paperCut") : "");
export const drop = (s, fill = C.sea, hi = C.seaLight) => g(P(`M0 ${-s} C${s * 0.35} ${-s * 0.35} ${s * 0.7} ${s * 0.05} ${s * 0.7} ${s * 0.38} A${s * 0.7} ${s * 0.66} 0 0 1 ${-s * 0.7} ${s * 0.38} C${-s * 0.7} ${s * 0.05} ${-s * 0.35} ${-s * 0.35} 0 ${-s} Z`, fill)) + g(P(`M${-s * 0.42} ${s * 0.3} A${s * 0.44} ${s * 0.42} 0 0 0 ${-s * 0.05} ${s * 0.78} L${-s * 0.1} ${s * 0.62} A${s * 0.3} ${s * 0.3} 0 0 1 ${-s * 0.26} ${s * 0.3} Z`, hi), "paperCut");
export function cake(candles) { let c = ""; for (let i = 0; i < candles; i++) { const x = (i - (candles - 1) / 2) * 11; c += R(x - 1.6, -27, 3.2, 13, T.giay, 1) + P(`M${x} -35 q4 5 0 8.5 q-4 -3.5 0 -8.5 Z`, T.vang_hoe); } return g(R(-26, 16, 52, 4, T.giay_lom_deep, 2)) + g(R(-20, -14, 40, 31, mix(T.do_son, T.giay, 0.35), 3)) + g(P(`M-20.5 -11 Q-20.5 -15 -16 -15 L16 -15 Q20.5 -15 20.5 -11 L20.5 -4 Q15 3 10 -4 Q5 3 0 -4 Q-5 3 -10 -4 Q-15 3 -20.5 -4 Z`, T.giay)) + g(c); }
export function tree(h = 62, crown = C.landDark) { return g(P(`M-3.6 0 L-2.4 ${-h * 0.55} L2.4 ${-h * 0.55} L3.6 0 Z`, C.rock)) + g(P(blob([[-20, -h * 0.5], [-24, -h * 0.68], [-13, -h * 0.88], [0, -h], [14, -h * 0.87], [24, -h * 0.66], [19, -h * 0.48], [0, -h * 0.42]]), crown)) + g(P(blob([[-12, -h * 0.62], [-10, -h * 0.78], [0, -h * 0.88], [8, -h * 0.76], [4, -h * 0.62]]), C.land), "paperCut"); }

// ---- khai lớp, track ----
export const FULL = [W / 2, H / 2, W, H];
export const IMG = (key, x, y, w, h, extra = {}) => ({ key, kind: "image", image: key, x: r2(x), y: r2(y), w, h, ...extra });
export const PRIM = (key, shape, x, y, w, h, extra = {}) => ({ key, kind: "primitive", shape, x, y, w, h, ...extra });
export const LBL = (key, x, y, en, vi, extra = {}) => ({ key, kind: "label", x, y, label: { en, vi }, tone: "light", anchor: "leading", ...extra });
export const TRK = (layer, prop, frames) => ({ key: `${layer}_${prop}`, layer, prop, frames: frames.map(([t, v, ease]) => (ease ? { t: r2(t), v: r2(v), ease } : { t: r2(t), v: r2(v) })) });
export const sampled = (layer, prop, t0, t1, f, n = 24) => TRK(layer, prop, Array.from({ length: n }, (_, i) => { const t = t0 + ((t1 - t0) * i) / (n - 1); return [t, f(t)]; }));
export const svgFull = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
export const svgSprite = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}">${defs}${body}</svg>`;

// ---- lời, mốc, câu đoán (dùng chung cho mọi đợt) ----
export const tx = (en, vi) => ({ en, vi });
export const cue = (key, t, en, vi, altEn, altVi, run_seconds) => ({ key, t: r2(t), ...(run_seconds ? { run_seconds } : {}), say: tx(en, vi), alt: tx(altEn, altVi) });
export const opt = (key, en, vi, altEn, altVi, correct) => ({ key, label: tx(en, vi), image: { image: `guess_${key}`, alt: tx(altEn, altVi) }, ...(correct ? { correct: true } : {}) });
export const rad = Math.PI / 180;
/** Thẻ câu đoán 100 × 100, tâm (0,0). */
export const card = (bg, inner) => ({ w: 100, h: 100, body: g(R(-46, -46, 92, 92, bg, 6), "paperE") + clipTo([-46, -46, 92, 92], inner) });
export const full = (body) => ({ body });
export const spr = (w, h, body) => ({ w, h, body });
