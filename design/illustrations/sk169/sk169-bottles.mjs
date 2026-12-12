// SK-169 (designer 12/12): bốn thẻ vuông 1:1 «Thí nghiệm chai» cho Chơi xếp thứ tự của da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon:
//   arrange_ask    hai chai úp ngược (cát vàng · sét nâu xám), bong bóng suy nghĩ trống
//   arrange_guess  như trên, bong bóng có hình một cốc nhỏ với vài giọt nước (không nói của chai nào)
//   arrange_pour   ca đong nghiêng rót vào chai cát; chai sét kề bên đã có nước chảy vào cùng mực, cả hai có cốc hứng
//   arrange_again  hai bộ hai chai đặt thành hai hàng: hàng sau cốc đã có nước, hàng trước cốc còn trống
// Cùng nét bộ q3_bottles/q3_water (chai nhựa cắt úp, nền kem, bóng nhẹ); không người, không chữ, không mũi tên, không vạch số.
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-bottles.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, emit, rng } from "./lib.mjs";
const only = process.argv[2];
const S = 1024;
const C = { bg: "#F5EBD2", glow: "#FBF6EA", plastic: "#E6E4D8", plasticHi: "#F6F4EC", plasticLo: "#CFCDBF", sand: "#D9BF80", sandDot: "#B99B58", clay: "#8A7766", clayDot: "#6E5C4E", water: "#8DB5CC", waterHi: "#BCD8E6", shadow: "#CDB894", bubble: "#FFFFFF", bubbleEdge: "#E8DCC0" };
const base = () => rect(0, 0, S, S, C.bg) + circle(512, 520, 430, C.glow);
// chai nhựa cắt úp: miệng rộng ở trên, cổ hẹp ở dưới, cốc hứng bên dưới cổ
function bottle(cx, top, s, soil, opt = {}) {
  const w = 300 * s, h = 220 * s, neck = 56 * s, nh = 40 * s;
  const y1 = top + h, y2 = y1 + nh;
  let o = ell(cx, y2 + 175 * s + 8, 120 * s, 14 * s, C.shadow);
  // cốc hứng
  const cw = 150 * s, chh = 170 * s, cy0 = y2 + 14 * s;
  o += g(p(poly([[cx - cw / 2, cy0], [cx + cw / 2, cy0], [cx + cw * 0.42, cy0 + chh], [cx - cw * 0.42, cy0 + chh]]), C.plasticHi), "paperFlat");
  if (opt.cupWater) o += g(p(poly([[cx - cw * 0.46, cy0 + chh * (1 - opt.cupWater)], [cx + cw * 0.46, cy0 + chh * (1 - opt.cupWater)], [cx + cw * 0.42, cy0 + chh], [cx - cw * 0.42, cy0 + chh]]), C.water), "paperCut");
  // chai
  const outline = [[cx - w / 2, top], [cx + w / 2, top], [cx + neck / 2, y1], [cx - neck / 2, y1]];
  o += g(p(poly(outline), C.plastic), "paperE");
  // đất đựng trong chai (cát hoặc sét), đầy tới sát miệng
  const f = 0.12; const inner = [[cx - w / 2 * (1 - f), top + 46 * s], [cx + w / 2 * (1 - f), top + 46 * s], [cx + neck / 2 * 0.9, y1 - 2], [cx - neck / 2 * 0.9, y1 - 2]];
  const col = soil === "sand" ? C.sand : C.clay, dot = soil === "sand" ? C.sandDot : C.clayDot;
  o += g(p(poly(inner), col), "paperCut");
  const r = rng(Math.round(cx) + Math.round(top));
  let dots = ""; for (let i = 0; i < 26; i++) { const t = 0.12 + r() * 0.8; const yy = top + 52 * s + t * (h - 60 * s); const half = (w / 2 * (1 - f)) * (1 - t) + (neck / 2) * t * 0.9 - 10; dots += circle(cx + (r() * 2 - 1) * half, yy, (soil === "sand" ? 3 : 4) * s * (0.7 + r() * 0.8), dot); }
  o += g(dots, "paperCut");
  if (opt.wet) o += g(p(poly([[cx - w / 2 * (1 - f), top + 46 * s], [cx + w / 2 * (1 - f), top + 46 * s], [cx + w / 2 * (1 - f) - 8, top + 76 * s], [cx - w / 2 * (1 - f) + 8, top + 76 * s]]), C.water), "paperCut");
  o += g(p(poly([[cx - w / 2 + 14 * s, top + 8 * s], [cx - w / 2 + 40 * s, top + 8 * s], [cx - neck / 2 - 2, y1 - 6], [cx - neck / 2 - 12 * s, y1 - 6]]), C.plasticHi), "paperCut");
  // cổ chai
  o += g(rect(cx - neck / 2, y1 - 2, neck, nh + 6, C.plasticLo), "paperFlat");
  if (opt.drip) o += g(p(poly([[cx - 6 * s, y2 + 6], [cx + 6 * s, y2 + 6], [cx + 3 * s, y2 + 40 * s], [cx - 3 * s, y2 + 40 * s]]), C.water), "paperCut");
  return o;
}
const drop = (x, y, s, col = C.water) => p(`M${x} ${y - s * 1.6} C${x + s * 0.9} ${y - s * 0.4} ${x + s} ${y + s * 0.2} ${x} ${y + s} C${x - s} ${y + s * 0.2} ${x - s * 0.9} ${y - s * 0.4} ${x} ${y - s * 1.6} Z`, col);
function bubble(cx, cy, content) {
  let o = g(p(blob([[cx - 160, cy], [cx - 120, cy - 90], [cx, cy - 120], [cx + 120, cy - 90], [cx + 160, cy], [cx + 110, cy + 80], [cx, cy + 100], [cx - 110, cy + 80]]), C.bubble), "paperLift");
  o += g(circle(cx - 60, cy + 150, 22, C.bubble) + circle(cx - 30, cy + 196, 13, C.bubble), "paperE");
  return o + (content || "");
}
function cupWithDrops(cx, cy) {
  let o = g(p(poly([[cx - 52, cy - 50], [cx + 52, cy - 50], [cx + 42, cy + 56], [cx - 42, cy + 56]]), C.plasticHi), "paperFlat");
  o += g(p(poly([[cx - 49, cy + 4], [cx + 49, cy + 4], [cx + 42, cy + 56], [cx - 42, cy + 56]]), C.water), "paperCut");
  o += g(drop(cx - 100, cy - 10, 14) + drop(cx + 96, cy - 28, 12) + drop(cx + 112, cy + 24, 9), "paperCut");
  return o;
}
const ask = () => svgDoc(S, S, 41, base() + bubble(512, 190, "") + bottle(270, 440, 1, "sand") + bottle(754, 440, 1, "clay"));
const guess = () => svgDoc(S, S, 42, base() + bubble(512, 190, cupWithDrops(512, 190)) + bottle(270, 440, 1, "sand") + bottle(754, 440, 1, "clay"));
function pour() {
  let b = base();
  b += bottle(270, 400, 1, "sand", { wet: true, drip: true, cupWater: 0.3 }) + bottle(754, 400, 1, "clay", { wet: true, drip: true, cupWater: 0.3 });
  // ca đong nhựa trong, nghiêng, nước chảy xuống chai bên trái
  const jug = `<g transform="rotate(-24 430 230)">` + g(p(poly([[330, 130], [500, 130], [488, 300], [342, 300]]), C.plasticHi), "paperE") + g(p(poly([[336, 220], [494, 220], [488, 300], [342, 300]]), C.water), "paperCut") + g(p(poly([[500, 130], [548, 118], [506, 168]]), C.plasticHi), "paperFlat") + g(p(`M335 150 Q290 190 300 250 L342 250 Z`, C.plasticLo), "paperFlat") + `</g>`;
  b += jug;
  b += g(p(ribbon([[330, 250], [304, 320], [272, 380], [270, 408]], 16, 12), C.water), "paperCut") + g(drop(260, 330, 7) + drop(296, 354, 6), "paperCut");
  return svgDoc(S, S, 43, b);
}
function again() {
  let b = base();
  // hàng sau (nhỏ hơn): cốc đã có nước; hàng trước (to hơn): cốc còn trống
  b += bottle(300, 150, 0.62, "sand", { wet: true, drip: true, cupWater: 0.5 }) + bottle(724, 150, 0.62, "clay", { wet: true, drip: true, cupWater: 0.5 });
  b += bottle(260, 520, 0.85, "sand") + bottle(764, 520, 0.85, "clay");
  return svgDoc(S, S, 44, b);
}
const T = "da-va-dat", L = "nuoc-tham-qua-dat-nao-nhanh-hon";
await emit(T, `${L}.arrange.arrange_ask`, ask(), C.bg, only);
await emit(T, `${L}.arrange.arrange_guess`, guess(), C.bg, only);
await emit(T, `${L}.arrange.arrange_pour`, pour(), C.bg, only);
await emit(T, `${L}.arrange.arrange_again`, again(), C.bg, only);
