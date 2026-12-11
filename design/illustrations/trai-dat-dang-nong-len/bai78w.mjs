// SK-110 (designer, 06/12, lượt 10): tám hình lựa chọn Khởi động đổi sang single_choice, khung 4:5 (opt), không chữ/số/mũi tên.
//  - bài 7 w3 "What makes wind form?": mẫu windCause, cùng cánh đồng ven hồ, bốn lựa chọn (nắng sưởi không đều · hàng cây · trăng đêm · mây).
//  - bài 8 w1 "How has CO2 changed since 1800?": mẫu airJars, cùng hộp, cùng nền ửng cam, chỉ khác số bóng (3 · 1 · 2 · 0).
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai78w.mjs [--repo] [lọc]
import {
  K, T, G, gD, pD, cD, rect, ell, rng, stem, canopyBlob, opt, band, lit, sun, cloudW, air, fullMoon, c3, run,
} from "./kit58.mjs";
import { airJar } from "./kit14.mjs";

const L7 = "nang-luong-tu-dong-nuoc", L8 = "rung-va-bien-giu-carbon";

// ---------------------------------------------------------------------------
// Bài 7: cánh đồng ven hồ (trái: đồng; phải: hồ), cùng bố cục cho cả bốn lựa chọn
const NIGHT = {
  sky: K.night, field: c3("#44604A", "#324A38", "#5C7C60"), lake: c3("#2A4F70", "#1F3C58", "#3E6E8E"),
};
function lakeScene(x, y, w, h, { night = false } = {}) {
  let s = rect(x - 5, y - 5, w + 10, h + 10, night ? NIGHT.sky : "#DCE8EA");
  s += band(x - 20, x + w + 20, y + h * 0.5, y + h + 20, night ? NIGHT.field : K.meadow, 4, 6);
  const lc = night ? NIGHT.lake : K.lake;
  const lx = x + w * 0.74, ly = y + h * 0.76, rx = w * 0.3, ry = h * 0.15;
  s += gD(ell(lx + 3, ly + 5, rx, ry, lc.deep), "paperE") + gD(ell(lx, ly, rx * 0.97, ry * 0.95, lc.face), "paperCut");
  s += gD(ell(lx - rx * 0.2, ly - ry * 0.3, rx * 0.4, ry * 0.12, lc.light, ' opacity="0.8"'), "paperCut");
  // vài cụm cỏ nhỏ bên đồng, để cánh đồng nhận ra được
  const rand = rng(11);
  let gr = "";
  for (let i = 0; i < 9; i++) gr += ell(x + w * (0.06 + rand() * 0.4), y + h * (0.62 + rand() * 0.3), 14, 4, night ? "#5C7C60" : K.meadow.light, ' opacity="0.9"');
  return s + gD(gr, "paperCut");
}
const windSun = () => opt((x, y, w, h) => {
  let s = lakeScene(x, y, w, h);
  s += sun(x + w * 0.3, y + h * 0.17, w * 0.08);
  // nắng rọi đồng: làn khí ấm bốc lên (bản mờ sau chỉ chiều), không có trên hồ
  for (const [kx, kb] of [[0.12, 0.74], [0.3, 0.78], [0.48, 0.72]]) s += air([x + w * kx, y + h * kb], [x + w * (kx + 0.03), y + h * 0.32], "warm", { w: 26, bend: 34, ghosts: 2, op: 0.6 });
  // mây che mặt hồ cho mát
  s += cloudW(x + w * 0.76, y + h * 0.3, w * 0.34, 3);
  return s;
});
function tree(x, gy, hh, lean, seed) {
  let s = stem([[x, gy], [x + lean * 0.4, gy - hh * 0.5], [x + lean, gy - hh]], 12, 6, K.bark.face);
  s += canopyBlob(x + lean * 1.1, gy - hh - 14, hh * 0.3, hh * 0.24, G.canopy, { seed });
  s += canopyBlob(x + lean * 1.5 + hh * 0.2, gy - hh * 0.78, hh * 0.18, hh * 0.15, G.canopy, { seed: seed + 3 });
  return s;
}
const windTrees = () => opt(lit((x, y, w, h) => lakeScene(x, y, w, h), (x, y, w, h) => {
  let s = "";
  for (const [kx, ky, hh, sd] of [[0.1, 0.78, 190, 3], [0.3, 0.84, 220, 5], [0.5, 0.78, 190, 8]]) s += tree(x + w * kx, y + h * ky, hh, 34, sd);
  return s;
}));
const windMoon = () => opt((x, y, w, h) => {
  let s = lakeScene(x, y, w, h, { night: true });
  s += fullMoon(x + w * 0.3, y + h * 0.2, w * 0.1);
  // ánh trăng trên hồ: vài vệt sáng
  s += gD([[0.7, 0.72, 0.16], [0.76, 0.78, 0.1], [0.72, 0.84, 0.13]].map(([kx, ky, k]) => ell(x + w * kx, y + h * ky, w * k, 5, "#E8E4C8", ' opacity="0.85"')).join(""), "paperCut");
  return s;
});
const windClouds = () => opt(lit((x, y, w, h) => lakeScene(x, y, w, h), (x, y, w, h) =>
  cloudW(x + w * 0.3, y + h * 0.2, w * 0.5, 3) + cloudW(x + w * 0.72, y + h * 0.33, w * 0.42, 6)));

// ---------------------------------------------------------------------------
// Bài 8: hộp trong suốt, nền sau ửng cam nhạt, chỉ khác số bóng
const jarCard = (balls) => opt((x, y, w, h) => {
  let s = rect(x - 5, y - 5, w + 10, h + 10, "#F6E2C4");
  s += airJar(x + w / 2, y + h * 0.9, w * 0.62, h * 0.72, balls, { r: w * 0.068 });
  return s;
});
// SK-167 (11/12): khớp `read_p4` bài 2 (4 → 6): nay nhiều hơn = 6, vẫn như cũ = 4, ít hơn = 2, hết = 0
const B6 = [[-0.19, 0.17], [0.2, 0.19], [-0.1, 0.4], [0.17, 0.43], [-0.2, 0.64], [0.11, 0.67]];
const B4 = B6.slice(0, 4);
const B2 = B6.slice(0, 2);

const N7 = (k) => `${L7}.${k}`, N8 = (k) => `${L8}.${k}`;
await run([
  [N7("w3.w3_sun"), windSun],
  [N7("w3.w3_trees"), windTrees],
  [N7("w3.w3_moon"), windMoon],
  [N7("w3.w3_clouds"), windClouds],
  [N8("w1.w1_more"), () => jarCard(B6)],
  [N8("w1.w1_less"), () => jarCard(B2)],
  [N8("w1.w1_same"), () => jarCard(B4)],
  [N8("w1.w1_gone"), () => jarCard([])],
], "sk110w");
