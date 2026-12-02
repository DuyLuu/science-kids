// SK-101 (designer 02/12, lượt 3): mọi hình giấy cắt của Scientist "Hệ Mặt Trời và trọng lực" bài 4
// Vì sao có mùa? (content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md, brief "[hình vẽ]").
// Chạy từ gốc repo:  node design/illustrations/he-mat-troi-va-trong-luc/render.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/he-mat-troi-va-trong-luc/svg/, JPEG vào content/images/own/he-mat-troi-va-trong-luc/
//   không --repo: ghi vào <tmpdir>/sk101-render/{svg,jpg}
// Tên file = vi-sao-co-mua.<khoá hình>.jpg (khoá theo tools/content-cli/src/images/slots.ts; khớp mục own của
// content/images/scientist/he-mat-troi-va-trong-luc/vi-sao-co-mua.json).
// Khung (tỉ lệ khung SK-101 lượt 2 + Discoverer A2, vì Quiz Scientist dùng màn Discoverer):
//   đoạn đọc, Dừng lại nghĩ, Dự đoán/Quan sát 3:2 (1024×683) · bước thí nghiệm 8:5 (1024×640) · câu hỏi mở 5:2 (1024×410)
//   thẻ ráp, thẻ từ q1 1:1 (1024) · lựa chọn 4 trở lên 4:5 (820×1024) · hình câu hỏi 4:3 (1024×768).
// Vùng an toàn: phần chính trong 70 % giữa cả ngang lẫn dọc với khung 3:2 (iPhone cắt trên dưới, iPad ngang cắt hai bên).
// Trái Đất từ vũ trụ: bộ mảnh chung Discoverer #7 (../he-mat-troi/kit.mjs); que trục là dải giấy kem (que màu mực
// không thấy trên nền vũ trụ chàm sẫm). Không chữ, không số, không mũi tên ở mọi hình.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { doc, PAL, g as gD, path as pD, circle as cD } from "../he-mat-troi/lib.mjs";
import { starField, sunArc, sunDisc, orbitBand, earth, nightHalf } from "../he-mat-troi/kit.mjs";
import { C, T, docLight, g, P, circ, ell, rect, r2, rng, at, poly, mix, field, sunSky, beam, patch, leafyTree, bareTree, gridPaper, woodTop, pencilRing, torch, ruler, pencil, tornBand, hedgeRow } from "./scene.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
const L = "vi-sao-co-mua";

const R32 = { W: 1024, H: 683 };
const R85 = { W: 1024, H: 640 };
const R52 = { W: 1024, H: 410 };
const SQ = { W: 1024, H: 1024 };
const P45 = { W: 820, H: 1024 };
const Q43 = { W: 1024, H: 768 };

// ---------------------------------------------------------------------------
// Trái Đất nhìn từ vũ trụ có que trục. tilt: độ nghiêng que (dương = đầu trên ngả sang phải).
// light: "day" (nửa quay về Mặt Trời sáng, theo sunDeg) | "hemi" (bán cầu trên theo trục sáng, bán cầu dưới phủ
// chàm trong mờ) | "none" (sáng cả quả cầu).
function earthAxis({ cx, cy, R, tilt = 23, rod = true, light = "day", sunDeg = 180, clouds = true }) {
  let s = "";
  const rodLen = R * 1.36, rw = Math.max(7, R * 0.075);
  const tf = ` transform="rotate(${r2(tilt)} ${r2(cx)} ${r2(cy)})"`;
  const rodBack = `<g${tf}>${pD(`M${r2(cx - rw / 2)} ${r2(cy - rodLen)} L${r2(cx + rw / 2)} ${r2(cy - rodLen)} L${r2(cx + rw / 2)} ${r2(cy + rodLen)} L${r2(cx - rw / 2)} ${r2(cy + rodLen)} Z`, T.giay_lom)}${cD(cx, cy - rodLen, rw * 0.75, T.giay)}${cD(cx, cy + rodLen, rw * 0.75, T.giay)}</g>`;
  if (rod) s += gD(rodBack);
  s += earth({ cx, cy, R, night: light === "day", sunDeg, clouds });
  if (light === "hemi") s += nightHalf({ cx, cy, r: R, sunDeg: -90 + tilt });
  if (rod) {
    // phần que nằm trên mặt quả cầu: giấy kem trong mờ, để thấy que xuyên qua hai cực
    s += gD(`<g${tf} opacity="0.7">${pD(`M${r2(cx - rw * 0.4)} ${r2(cy - R * 0.98)} L${r2(cx + rw * 0.4)} ${r2(cy - R * 0.98)} L${r2(cx + rw * 0.4)} ${r2(cy + R * 0.98)} L${r2(cx - rw * 0.4)} ${r2(cy + R * 0.98)} Z`, T.giay)}</g>`, "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Đoạn 1: cùng cây, cùng đồi, hè (trái) và đông (phải), hai khung cạnh nhau trên giấy điệp.
function seasonPanel(kind, w, h) {
  const summer = kind === "summer";
  let s = rect(0, 0, w, h, summer ? C.sky : C.skyWinter);
  // Mặt Trời: hè ở cao, đông nhỏ và thấp sát chân trời
  if (summer) s += sunSky(w * 0.76, h * 0.22, 44, { rays: 12 });
  else s += sunSky(w * 0.27, h * 0.63, 28, { rays: 10, rayLen: 0.35 });
  // đồi xa
  s += g(P(`M-10 ${r2(h * 0.74)} Q${r2(w * 0.3)} ${r2(h * 0.6)} ${r2(w * 0.62)} ${r2(h * 0.7)} T${r2(w + 10)} ${r2(h * 0.66)} L${r2(w + 10)} ${r2(h + 10)} L-10 ${r2(h + 10)} Z`, summer ? C.hedge : C.snowShade), "paperFlat");
  // đồi chính
  const hill = `M-10 ${r2(h * 0.86)} Q${r2(w * 0.28)} ${r2(h * 0.64)} ${r2(w * 0.55)} ${r2(h * 0.7)} Q${r2(w * 0.82)} ${r2(h * 0.76)} ${r2(w + 10)} ${r2(h * 0.84)} L${r2(w + 10)} ${r2(h + 10)} L-10 ${r2(h + 10)} Z`;
  s += g(P(hill, summer ? C.grass : C.snow));
  s += g(P(tornBand(-10, w + 10, h * 0.9, h + 10, 6, summer ? 31 : 32, 60), summer ? C.grassDeep : C.snowShade), "paperFlat");
  const tx = w * (summer ? 0.36 : 0.62), ty = h * 0.7, th = h * 0.55;
  s += summer ? leafyTree(tx, ty, th, 5) : bareTree(tx, ty, th, 6);
  return s;
}
function readP1() {
  const { W, H } = R32;
  const gap = 18, m = 22;
  const pw = (W - 2 * m - gap) / 2, ph = H - 2 * m;
  const shadow = `<filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  let body = "";
  [["summer", m], ["winter", m + pw + gap]].forEach(([k, x]) => {
    body += `<rect x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" rx="6" fill="${C.lom}" filter="url(#sh)"/>`;
    body += `<svg x="${r2(x)}" y="${m}" width="${r2(pw)}" height="${r2(ph)}" viewBox="0 0 ${r2(pw)} ${r2(ph)}">${seasonPanel(k, pw, ph)}</svg>`;
  });
  return docLight(W, H, `<defs>${shadow}</defs>${body}`);
}

// ---------------------------------------------------------------------------
// Đoạn 2: Trái Đất hai bên Mặt Trời, trục nghiêng cùng một phía (sang phải).
const STARS_32 = [
  [120, 110, 13, "star"], [900, 120, 12, "star"], [930, 560, 14, "star"], [110, 560, 11, "star"],
  [380, 80, 4.5, "dot"], [640, 70, 5, "dot"], [980, 340, 4, "dot"], [40, 330, 4, "dot"], [520, 620, 4.5, "dot"], [300, 600, 4, "dot"], [760, 610, 4, "dot"],
];
function readP2() {
  const { W, H } = R32;
  const cy = 342, sx = 512, ex = 262;
  const body = starField({ W, H, stars: STARS_32 }) + orbitBand({ cx: sx, cy, r: ex, ry: 74, w: 8 }) + sunDisc({ cx: sx, cy, r: 66, rays: 14 }) +
    earthAxis({ cx: sx - ex, cy, R: 90, tilt: 23, sunDeg: 0 }) + earthAxis({ cx: sx + ex, cy, R: 90, tilt: 23, sunDeg: 180 });
  return doc(W, H, body, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Đoạn 3, 4: cùng cánh đồng (mặt cắt), cùng bề rộng chùm nắng; hè Mặt Trời cao chiếu thẳng, đông thấp chiếu xiên.
const FG = 440, FTOP = 52, BEAM_W = 118, TARGET_X = 600;
function fieldBeam(kind) {
  const { W, H } = R32;
  const high = kind === "high";
  const f = field({ W, H, G: FG, top: FTOP, sky: high ? C.sky : C.skyWinter, seed: 7 });
  const gy = FG + FTOP / 2;
  const S = high ? [TARGET_X, 150] : [196, 288];
  const sun = high ? sunSky(S[0], S[1], 50, { rays: 12 }) : sunSky(S[0], S[1], 36, { rays: 10, rayLen: 0.35 });
  const b = beam({ S, D: [TARGET_X, gy], w: BEAM_W, gy, start: high ? 70 : 52 });
  const p = high ? patch(b.x0, b.x1, gy, 15, C.patchHot, 1, mix(C.patchHot, C.sunCore, 0.5)) : patch(b.x0, b.x1, gy, 15, C.patchPale, 0.95);
  return docLight(W, H, f.back + sun + b.beam + f.ground + p + b.beam.replace('opacity="0.62"', 'opacity="0.28"'));
}

// Dừng lại nghĩ (và thẻ ráp arrange_warm bản vuông): cùng cánh đồng, không Mặt Trời.
function heatRibbon(x, y0, y1, amp, wid, seed) {
  const rand = rng(seed);
  const n = 18, left = [], right = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, y = y0 + (y1 - y0) * t;
    const off = Math.sin(t * Math.PI * 3.2 + rand() * 0.6) * amp;
    const ww = wid * (1 - t * 0.55);
    left.push([x + off - ww / 2, y]);
    right.push([x + off + ww / 2, y]);
  }
  const pts = left.concat(right.reverse());
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) d += ` L${r2(pts[i][0])} ${r2(pts[i][1])}`;
  return P(d + " Z", C.heat, ' opacity="0.5"');
}
function thinkField(kind, { W, H }, G) {
  const warm = kind === "faster";
  const f = field({ W, H, G, top: FTOP, sky: warm ? C.sky : C.skyWinter, grass: warm ? C.warmGround : C.frostGround, grassFront: warm ? mix(C.warmGround, C.soil, 0.45) : mix(C.frostGround, C.grassDeep, 0.25), seed: 7 });
  let extra = "";
  if (warm) {
    const xs = [0.14, 0.32, 0.5, 0.68, 0.86];
    let rib = "";
    xs.forEach((t, i) => (rib += heatRibbon(W * t, G + 14, G - H * 0.34, 18, 42, 40 + i) + heatRibbon(W * (t + 0.08), G + 14, G - H * 0.22, 12, 28, 60 + i)));
    extra += g(rib, "paperCut");
  } else {
    const rand = rng(52);
    let fr = "";
    for (let i = 0; i < 160; i++) {
      const x = rand() * W, y = G + 4 + rand() * (FTOP + 40);
      fr += circ(x, y, 2.5 + rand() * 3.5, C.snow);
    }
    extra += g(P(tornBand(-10, W + 10, G + 2, G + 16, 3, 53, 50), C.snow, ' opacity="0.8"'), "paperCut") + g(fr, "paperCut");
  }
  return docLight(W, H, f.back + f.ground + extra);
}

// ---------------------------------------------------------------------------
// Thẻ ráp (vuông)
const STARS_SQ = [
  [140, 130, 15, "star"], [880, 140, 13, "star"], [900, 880, 16, "star"], [150, 880, 12, "star"],
  [520, 60, 5, "dot"], [720, 90, 5, "dot"], [980, 520, 4.5, "dot"], [60, 520, 4, "dot"], [640, 970, 5, "dot"], [960, 300, 4, "dot"], [300, 960, 4, "dot"],
];
const SUN_SQ = { cx: -330, cy: 512, r: 470, fromDeg: -48, toDeg: 48, rays: 9 };
const arrangeTilt = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ }) + earthAxis({ cx: 512, cy: 512, R: 250, tilt: 23, light: "none" }), { seed: 3 });
const arrangeLean = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ.filter(([x]) => x > 260) }) + sunArc(SUN_SQ) + earthAxis({ cx: 610, cy: 512, R: 235, tilt: -23, light: "hemi" }), { seed: 3 });
function arrangeHigh() {
  const { W, H } = SQ;
  const f = field({ W, H, G: 850, top: 40, seed: 11 });
  return docLight(W, H, f.back + sunSky(512, 250, 96, { rays: 14 }) + f.ground);
}
function arrangePacked() {
  const { W, H } = SQ;
  const G = 600, top = 70;
  const f = field({ W, H, G, top, seed: 12 });
  const gy = G + top / 2;
  const b = beam({ S: [512, -40], D: [512, gy], w: 150, gy });
  return docLight(W, H, f.back + b.beam + f.ground + patch(b.x0, b.x1, gy, 24, C.patchHot, 1, mix(C.patchHot, C.sunCore, 0.5)) + b.beam.replace('opacity="0.62"', 'opacity="0.28"'));
}
function arrangeSummer() {
  const { W, H } = SQ;
  let s = rect(0, 0, W, H, C.skyHigh);
  s += g(P(`M-10 640 Q300 560 620 600 T1034 580 L1034 1034 L-10 1034 Z`, C.hedge), "paperFlat");
  s += leafyTree(250, 690, 470, 21) + leafyTree(560, 650, 400, 22, { leaf: mix(C.leaf, C.grassDeep, 0.2), deep: C.leafDeep, light: C.leafLight }) + leafyTree(830, 690, 480, 23);
  s += g(P(`M-10 700 Q260 650 520 690 T1034 680 L1034 1034 L-10 1034 Z`, C.grass));
  s += g(P(tornBand(-10, W + 10, 820, H + 10, 8, 24, 70), C.grassTop), "paperFlat");
  // hoa dại: năm cánh tròn quanh nhuỵ
  const rand = rng(25);
  let fl = "";
  for (let i = 0; i < 26; i++) {
    const x = 40 + rand() * 944, y = 840 + rand() * 160, r = 11 + rand() * 6;
    const col = [C.flowerWhite, C.flowerPink, C.flowerYellow][i % 3];
    for (let k = 0; k < 5; k++) {
      const [px, py] = at(x, y, r * 0.9, k * 72 - 90);
      fl += circ(px, py, r * 0.62, col);
    }
    fl += circ(x, y, r * 0.42, col === C.flowerYellow ? T.vang_hoe_deep : C.flowerYellow);
  }
  s += g(fl, "paperFlat");
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
// Thí nghiệm. Dự đoán / Quan sát (3:2): giấy kẻ ô trên bàn gỗ nhìn từ trên xuống, chỉ khác vệt sáng.
function topDownPaper({ W, H }, inner) {
  const pw = 700, ph = 470;
  const x = (W - pw) / 2, y = (H - ph) / 2;
  const gp = gridPaper({ x, y, w: pw, h: ph, rot: -2.5, cell: 42 });
  return docLight(W, H, woodTop(W, H) + gp.sheet + `<g${gp.tf}>${inner(x + pw / 2, y + ph / 2)}</g>`);
}
const lightPatch = (kind) => (cx, cy) => {
  if (kind === "bigger") return g(ell(cx, cy, 250, 150, C.patchPale, ' opacity="0.85"'), "paperCut");
  if (kind === "smaller") return g(circ(cx, cy, 40, C.patchHot), "paperCut") + g(circ(cx - 3, cy - 3, 24, mix(C.patchHot, C.sunCore, 0.55)), "paperCut");
  return g(circ(cx, cy, 98, mix(C.patchPale, C.patchHot, 0.5), ' opacity="0.95"'), "paperCut");
};

// Bước (8:5). Bàn nhìn chếch: mặt giấy là hình thang (mép xa hẹp), lưới kẻ theo phối cảnh.
function quadLerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function perspectivePaper(fl, fr, nr, nl, cells = 14, rows = 8, paperFill = C.paper, gridFill = C.grid) {
  let s = g(P(poly([[fl[0] + 6, fl[1] + 8], [fr[0] + 6, fr[1] + 8], [nr[0] + 6, nr[1] + 10], [nl[0] + 6, nl[1] + 10]]), C.paperShade), "paperFlat");
  s += g(P(poly([fl, fr, nr, nl]), paperFill));
  let lines = "";
  const t = 1.3;
  for (let i = 1; i < cells; i++) {
    const u = i / cells;
    const a = quadLerp(fl, fr, u), b = quadLerp(nl, nr, u);
    lines += P(poly([[a[0] - t * 0.8, a[1] + 3], [a[0] + t * 0.8, a[1] + 3], [b[0] + t, b[1] - 3], [b[0] - t, b[1] - 3]]), gridFill);
  }
  for (let j = 1; j < rows; j++) {
    // khoảng cách hàng dày dần về phía gần (phối cảnh đơn giản)
    const v = Math.pow(j / rows, 0.82);
    const a = quadLerp(fl, nl, v), b = quadLerp(fr, nr, v);
    const tt = t * (0.8 + v * 0.5);
    lines += P(poly([[a[0] + 3, a[1] - tt], [b[0] - 3, b[1] - tt], [b[0] - 3, b[1] + tt], [a[0] + 3, a[1] + tt]]), gridFill);
  }
  return s + g(lines, "paperCut");
}
// toạ độ dùng chung cho bước 2, 3
const ST = { W: 1024, H: 640, tableY: 250, fl: [262, 330], fr: [862, 330], nr: [944, 600], nl: [180, 600] };
function stepTable({ dark = false } = {}) {
  const { W, H, tableY } = ST;
  const wall = dark ? C.wallDark : mix(C.wall, C.wallDark, 0.35);
  const wood = dark ? mix(C.wood, C.ink, 0.28) : C.wood;
  let s = rect(0, 0, W, H, wall);
  // mép bàn (mặt bàn nhìn chếch) + cạnh trước
  s += g(P(poly([[-20, tableY], [W + 20, tableY], [W + 20, H + 20], [-20, H + 20]]), wood));
  s += g(P(tornBand(-20, W + 20, tableY + 2, tableY + 22, 2, 61, 120), mix(wood, C.woodDeep, 0.5)), "paperCut");
  return s;
}
function step1() {
  const { W, H } = ST;
  let s = stepTable({ dark: true });
  // cửa sổ, rèm khép: hai tấm rèm chàm dịu, khe sáng hẹp ở giữa
  const wx = 360, wy = 30, ww = 300, wh = 190;
  s += g(rect(wx, wy, ww, wh, mix(C.skyWinter, C.wallDark, 0.35)));
  s += g(rect(wx + ww / 2 - 7, wy + 4, 14, wh - 8, mix(C.sky, C.giay, 0.3)), "paperCut");
  const fold = (x0, w, seed) => {
    let d = rect(x0, wy - 14, w, wh + 34, C.curtain);
    for (let k = 1; k < 4; k++) d += rect(x0 + (w / 4) * k - 5, wy - 10, 10, wh + 28, C.curtainDeep);
    return d;
  };
  s += g(fold(wx - 30, ww / 2 + 24, 1) + fold(wx + ww / 2 + 6, ww / 2 + 24, 2));
  s += g(rect(wx - 60, wy - 26, ww + 120, 14, C.woodDeep, ' rx="7"'), "paperFlat");
  const dim = mix(C.paper, C.wallDark, 0.18);
  s += perspectivePaper([300, 330], [760, 330], [820, 590], [240, 590], 14, 8, dim, mix(C.grid, C.wallDark, 0.2));
  s += pencil(830, 410, 150, 18, 62);
  s += ruler(120, 560, 300, 40, -78, 30);
  return docLight(W, H, s);
}
function step23(kind) {
  const { W, H, fl, fr, nr, nl } = ST;
  let s = stepTable();
  s += perspectivePaper(fl, fr, nr, nl, 15, 8);
  const pc = [560, 470]; // tâm vệt thẳng trên giấy
  const headY = 210; // đầu đèn khi chiếu thẳng (khoảng ba mươi xăng-ti-mét theo thước dựng)
  // thước dựng đứng cạnh giấy, từ mặt giấy lên tới ngang đầu đèn
  s += ruler(318, 470, 470 - headY + 26, 44, -90, 20);
  if (kind === "straight") {
    const hw = 46; // nửa bề rộng chùm ở đầu đèn
    const rx = 92, ry = 36;
    s += g(P(poly([[pc[0] - hw, headY], [pc[0] + hw, headY], [pc[0] + rx, pc[1]], [pc[0] - rx, pc[1]]]), C.beam, ` opacity="${C.beamOpacity}"`), "paperCut");
    s += g(ell(pc[0], pc[1], rx, ry, C.patchHot, ' opacity="0.9"'), "paperCut");
    s += g(pencilRing(pc[0], pc[1], rx + 4, ry + 3, 5));
    s += torch(pc[0], headY, 190, 0);
  } else {
    // đèn nghiêng nửa góc vuông, vẫn cách mặt giấy chừng ấy; vệt bầu dục dài lệch sang phải
    const H0 = [470, 250];
    const ang = 45, rad = (ang * Math.PI) / 180;
    const d = [Math.sin(rad), Math.cos(rad)]; // hướng chiếu: xuống, sang phải
    const n = [d[1], -d[0]];
    const hw = 46;
    const a = [H0[0] + n[0] * hw, H0[1] + n[1] * hw], b = [H0[0] - n[0] * hw, H0[1] - n[1] * hw];
    const hitY = (p, y) => [p[0] + (d[0] * (y - p[1])) / d[1], y];
    // vệt xiên trên giấy: từ chỗ chùm chạm mép gần tới mép xa (mặt giấy chếch nên vệt dài theo bề ngang)
    const e0 = hitY(a, 500), e1 = hitY(b, 440);
    const cx = (e0[0] + e1[0]) / 2 + 30, cy = 468, rx = 200, ry = 46;
    // vệt tròn bước 2 còn viền chì mờ
    s += g(pencilRing(pc[0] - 170, pc[1] + 4, 96, 39, 5, C.graphite, 0.45));
    s += g(P(poly([a, b, [cx + rx * 0.98, cy + 6], [cx - rx * 0.95, cy + 10]]), C.beam, ` opacity="${C.beamOpacity}"`), "paperCut");
    s += g(ell(cx, cy, rx, ry, C.patchPale, ' opacity="0.95"'), "paperCut");
    s += g(pencilRing(cx, cy, rx + 4, ry + 3, 5));
    s += torch(H0[0], H0[1], 190, -ang);
  }
  return docLight(W, H, s);
}
function step4() {
  const { W, H } = R85;
  const pw = 760, ph = 500;
  const x = (W - pw) / 2, y = (H - ph) / 2;
  const cell = 40;
  const gp = gridPaper({ x, y, w: pw, h: ph, rot: -2, cell });
  // vòng nhỏ và bầu dục dài, chấm trong vài ô bên trong
  const c1 = [x + 220, y + 250], c2 = [x + 520, y + 250];
  let inner = g(pencilRing(c1[0], c1[1], 62, 62, 5) + pencilRing(c2[0], c2[1], 190, 82, 5));
  let dots = "";
  const inside = (px, py, c, rx, ry) => ((px - c[0]) / rx) ** 2 + ((py - c[1]) / ry) ** 2 < 0.8;
  for (let gx = x + cell / 2; gx < x + pw; gx += cell)
    for (let gy = y + cell / 2; gy < y + ph; gy += cell) {
      if (inside(gx, gy, c1, 62, 62) || inside(gx, gy, c2, 190, 82)) dots += circ(gx, gy, 5.5, C.graphite);
    }
  inner += g(dots, "paperCut");
  return docLight(W, H, woodTop(W, H) + gp.sheet + `<g${gp.tf}>${inner}</g>`);
}

// ---------------------------------------------------------------------------
// Quiz q1: con quay gỗ hơi nghiêng trên bàn (4:3).
function spinningTop() {
  const { W, H } = Q43;
  let s = rect(0, 0, W, H, C.wall);
  s += g(P(poly([[-20, 440], [W + 20, 440], [W + 20, H + 20], [-20, H + 20]]), C.wood));
  s += g(P(tornBand(-20, W + 20, 442, 462, 2, 71, 120), C.woodDeep), "paperCut");
  const cx = 512, tipY = 650, tilt = 13, k = 1.3;
  s += g(ell(cx + 34, tipY + 6, 190, 26, mix(C.wood, C.ink, 0.3), ' opacity="0.5"'), "paperCut");
  const tf = ` transform="rotate(${tilt} ${cx} ${tipY})"`;
  const X = (v) => r2(cx + v * k), Y = (v) => r2(tipY - v * k);
  // thân: nón từ mũi nhọn lên vai, vai tròn, mặt trên elip; cán gỗ; dải sơn đỏ son quanh vai
  const cone = `M${X(0)} ${Y(0)} L${X(-150)} ${Y(140)} Q${X(-168)} ${Y(175)} ${X(-140)} ${Y(196)} L${X(140)} ${Y(196)} Q${X(168)} ${Y(175)} ${X(150)} ${Y(140)} Z`;
  const shade = `M${X(0)} ${Y(0)} L${X(40)} ${Y(140)} Q${X(60)} ${Y(178)} ${X(40)} ${Y(196)} L${X(140)} ${Y(196)} Q${X(168)} ${Y(175)} ${X(150)} ${Y(140)} Z`;
  const band = `M${X(-158)} ${Y(158)} L${X(158)} ${Y(158)} L${X(152)} ${Y(128)} L${X(-146)} ${Y(128)} Z`;
  const tip = `M${X(0)} ${Y(-6)} L${X(-16)} ${Y(30)} L${X(16)} ${Y(30)} Z`;
  const topFace = ell(cx, tipY - 196 * k, 140 * k, 30 * k, mix(C.woodLight, C.giay, 0.25));
  const stem = rect(cx - 14 * k, tipY - 290 * k, 28 * k, 100 * k, C.woodDeep, ' rx="12"');
  s += g(`<g${tf}>${P(tip, C.barkDeep)}${P(cone, C.woodLight)}</g>`) + g(`<g${tf}>${P(shade, mix(C.woodLight, C.woodDeep, 0.45))}</g>`, "paperCut") + g(`<g${tf}>${P(band, T.do_son)}${topFace}</g>`, "paperFlat") + g(`<g${tf}>${stem}</g>`);
  // vệt quay: ba mảnh giấy cong mảnh ôm quanh thân (trong mờ), không mũi tên
  let swish = "";
  for (const [dy, w0, bend] of [[170 * k, 250, 30], [120 * k, 275, 26], [60 * k, 200, 20]]) {
    const y0 = tipY - dy;
    swish += P(`M${r2(cx - w0)} ${r2(y0)} Q${r2(cx)} ${r2(y0 + bend * 1.9)} ${r2(cx + w0)} ${r2(y0)} Q${r2(cx)} ${r2(y0 + bend)} ${r2(cx - w0)} ${r2(y0)} Z`, mix(C.giay, C.woodDeep, 0.15), ' opacity="0.85"');
  }
  s += g(swish, "paperFlat");
  return docLight(W, H, s);
}

// q1 thẻ từ (vuông), nền vũ trụ
const bankAxis = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ }) + earthAxis({ cx: 512, cy: 512, R: 270, tilt: 18, light: "none" }), { seed: 3 });
const bankOrbit = () => {
  const E = at(512, 512, 330, -35);
  return doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ }) + orbitBand({ cx: 512, cy: 512, r: 330, w: 12, opacity: 0.4 }) + sunDisc({ cx: 512, cy: 512, r: 120, rays: 16 }) + earth({ cx: E[0], cy: E[1], R: 66, night: false }), { seed: 3 });
};
function bankEquator() {
  const cx = 512, cy = 512, R = 300;
  const id = "clipEq";
  const band = `M${cx - R} ${cy - 18} Q${cx} ${cy + 60} ${cx + R} ${cy - 18} L${cx + R} ${cy + 22} Q${cx} ${cy + 100} ${cx - R} ${cy + 22} Z`;
  const body = starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ }) + earth({ cx, cy, R, night: false }) +
    `<defs><clipPath id="${id}"><circle cx="${cx - R * 0.025}" cy="${cy - R * 0.03}" r="${R * 0.955}"/></clipPath></defs><g clip-path="url(#${id})">${gD(pD(band, T.giay))}</g>`;
  return doc(SQ.W, SQ.H, body, { seed: 3 });
}
const bankHemisphere = () => doc(SQ.W, SQ.H, starField({ W: SQ.W, H: SQ.H, stars: STARS_SQ }) + earth({ cx: 512, cy: 512, R: 300, night: false }) + nightHalf({ cx: 512, cy: 512, r: 300, sunDeg: -90, opacity: 0.66 }), { seed: 3 });

// q2: cùng cánh đồng, bốn độ cao Mặt Trời (4:5), chùm nắng không có vệt trên đất; hình câu hỏi 4:3 trời trống.
function q2Question() {
  const { W, H } = Q43;
  const f = field({ W, H, G: 520, top: 50, seed: 81 });
  return docLight(W, H, f.back + f.ground);
}
function q2Option(kind) {
  const { W, H } = P45;
  const G = 760, top = 50;
  const sky = kind === "rising" ? C.skyRise : kind === "low" ? mix(C.sky, C.skyRise, 0.25) : C.sky;
  const f = field({ W, H, G, top, sky, seed: 81 });
  const gy = G + top / 2;
  const T0 = [470, gy];
  let S, r = 66, half = false;
  if (kind === "overhead") S = [470, 150];
  else if (kind === "halfway") S = [T0[0] - 520 * Math.cos(Math.PI / 3.6), T0[1] - 520 * Math.sin(Math.PI / 3.6)];
  else if (kind === "low") S = [T0[0] - 400 * Math.cos((22 * Math.PI) / 180), T0[1] - 400 * Math.sin((22 * Math.PI) / 180)];
  else { S = [120, G + 4]; half = true; r = 74; }
  const sun = sunSky(S[0], S[1], r, { rays: 12, half });
  const D = kind === "rising" ? [W + 200, gy] : T0;
  const b = beam({ S: kind === "rising" ? [S[0], S[1] - 40] : S, D: kind === "rising" ? [W + 200, G + 30] : D, w: 120, gy: kind === "rising" ? G + 30 : gy, start: r + 22, ...(kind === "rising" ? { color: C.giay, opacity: 0.72 } : {}) });
  return docLight(W, H, f.back + (half ? "" : sun) + b.beam + (half ? sun : "") + f.ground);
}

// q3 (4:5; q3_slant vuông vì dùng lại ở thẻ từ 4:3)
function q3High() {
  const { W, H } = P45;
  const f = field({ W, H, G: 880, top: 40, seed: 91 });
  const cx = W / 2, cy = 880, rx = 360, ry = 700, bw = 9;
  let outer = [], inner = [];
  for (let i = 0; i <= 48; i++) {
    const a = Math.PI + (Math.PI * i) / 48;
    outer.push([cx + (rx + bw) * Math.cos(a), cy + (ry + bw) * Math.sin(a)]);
    inner.push([cx + (rx - bw) * Math.cos(a), cy + (ry - bw) * Math.sin(a)]);
  }
  const arc = P(poly(outer.concat(inner.reverse())), C.giay, ' opacity="0.85"');
  return docLight(W, H, f.back + g(arc, "paperFlat") + sunSky(cx, cy - ry, 70, { rays: 12 }) + f.ground);
}
function dayNightColumns(kind) {
  const { W, H } = P45;
  const G = 800;
  const cols = kind === "days" ? [[0, 0.15, "n"], [0.15, 0.85, "d"], [0.85, 1, "n"]] : [[0, 0.42, "n"], [0.42, 0.58, "d"], [0.58, 1, "n"]];
  let s = rect(0, 0, W, H, C.diep);
  const gap = 10;
  cols.forEach(([a, b, k], i) => {
    const x0 = a * W + (i ? gap / 2 : 0), x1 = b * W - (i < cols.length - 1 ? gap / 2 : 0);
    s += g(rect(x0, 0, x1 - x0, H, k === "d" ? C.sky : "#22324F"));
    if (k === "n") {
      const rand = rng(100 + i);
      let st = "";
      const n = Math.max(2, Math.round(((x1 - x0) / W) * 9));
      for (let j = 0; j < n; j++) {
        const sx = x0 + 18 + rand() * (x1 - x0 - 36), sy = 70 + rand() * (G - 160);
        st += j % 2 ? circ(sx, sy, 5, PAL.starLo) : pD(`M${r2(sx)} ${r2(sy - 14)} Q${r2(sx + 2.5)} ${r2(sy - 2.5)} ${r2(sx + 14)} ${r2(sy)} Q${r2(sx + 2.5)} ${r2(sy + 2.5)} ${r2(sx)} ${r2(sy + 14)} Q${r2(sx - 2.5)} ${r2(sy + 2.5)} ${r2(sx - 14)} ${r2(sy)} Q${r2(sx - 2.5)} ${r2(sy - 2.5)} ${r2(sx)} ${r2(sy - 14)} Z`, PAL.starHi);
      }
      s += g(st, "paperFlat");
    }
    // mặt đất dưới từng khoảng: ban ngày cỏ, ban đêm cỏ phủ chàm
    s += g(P(tornBand(x0, x1, G, H + 10, 4, 110 + i, 40), k === "d" ? C.grass : mix(C.grassDeep, "#22324F", 0.55)), "paperFlat");
  });
  return docLight(W, H, s);
}
function q3Slant() {
  const { W, H } = SQ;
  const G = 640, top = 60;
  const f = field({ W, H, G, top, seed: 93 });
  const gy = G + top / 2;
  const b = beam({ S: [-420, 360], D: [610, gy], w: 120, gy });
  return docLight(W, H, f.back + b.beam + f.ground + patch(b.x0, b.x1, gy, 18, C.patchPale, 0.95) + b.beam.replace('opacity="0.62"', 'opacity="0.28"'));
}
const STARS_45 = [
  [600, 120, 14, "star"], [720, 860, 15, "star"], [470, 930, 11, "star"], [760, 420, 4.5, "dot"], [520, 60, 4, "dot"], [640, 980, 4, "dot"], [430, 300, 4, "dot"], [700, 640, 5, "dot"], [520, 760, 4, "dot"],
];
const SUN_45 = { cx: -360, cy: 512, r: 520, fromDeg: -46, toDeg: 46, rays: 9 };
const q3Closer = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: STARS_45 }) + sunArc({ cx: -250, cy: 512, r: 520, fromDeg: -60, toDeg: 60, rays: 11 }) + earth({ cx: 410, cy: 512, R: 70, sunDeg: 180 }), { seed: 4 });

// q5 (4:5)
const q5Lean = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: STARS_45 }) + sunArc(SUN_45) + earthAxis({ cx: 500, cy: 512, R: 200, tilt: -23, light: "hemi" }), { seed: 4 });
const q5Farther = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: [[330, 200, 13, "star"], [470, 760, 12, "star"], [560, 330, 4.5, "dot"], [400, 520, 5, "dot"], [620, 620, 4, "dot"], [300, 880, 4, "dot"], [700, 140, 4, "dot"], [520, 960, 4, "dot"]] }) + sunArc({ cx: -420, cy: 512, r: 520, fromDeg: -40, toDeg: 40, rays: 7 }) + earth({ cx: 735, cy: 512, R: 34, sunDeg: 180 }), { seed: 4 });
function q5Cloudy() {
  const cx = 410, cy = 512, R = 270;
  const id = "clipCloud";
  const rand = rng(57);
  let back = "", mid = "", front = "";
  for (let i = 0; i < 26; i++) {
    const x = cx - R + rand() * 2 * R, y = cy + 40 + rand() * R * 0.9, r = 38 + rand() * 46;
    back += cD(x + 8, y + 10, r * 1.05, "#BFC3C8");
    mid += cD(x, y, r, i % 3 ? "#E9E6DF" : "#D5D5D3");
    if (i % 2) front += cD(x - 10, y - 12, r * 0.6, T.giay);
  }
  const body = starField({ W: P45.W, H: P45.H, stars: STARS_45 }) + earth({ cx, cy, R, night: false }) +
    `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R + 6}"/></clipPath></defs><g clip-path="url(#${id})">${gD(back, "paperFlat")}${gD(mid, "paperFlat")}${gD(front, "paperFlat")}</g>`;
  return doc(P45.W, P45.H, body, { seed: 4 });
}
const q5Dim = () => doc(P45.W, P45.H, starField({ W: P45.W, H: P45.H, stars: [[140, 160, 13, "star"], [680, 140, 12, "star"], [700, 860, 14, "star"], [130, 850, 11, "star"], [420, 80, 4, "dot"], [760, 500, 4, "dot"], [60, 500, 4, "dot"], [400, 960, 4, "dot"]] }) +
  sunSky(410, 512, 92, { rays: 12, rayLen: 0.3, pale: true }), { seed: 4 }); // Mặt Trời nhỏ, nhạt màu, tia ngắn, không quầng

// Câu hỏi mở (5:2): Mặt Trời mép trái, Trái Đất trục thẳng đứng.
const STARS_W = [[250, 60, 11, "star"], [900, 70, 12, "star"], [960, 330, 10, "star"], [330, 350, 4, "dot"], [420, 40, 4, "dot"], [820, 360, 4, "dot"], [990, 200, 4, "dot"], [470, 300, 4, "dot"]];
const openQ = () => doc(R52.W, R52.H, starField({ W: R52.W, H: R52.H, stars: STARS_W }) + sunArc({ cx: -300, cy: 205, r: 420, fromDeg: -30, toDeg: 30, rays: 5 }) + earthAxis({ cx: 650, cy: 205, R: 100, tilt: 0, sunDeg: 180 }), { seed: 5 });

// ---------------------------------------------------------------------------
const jobs = [
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p3`, () => fieldBeam("high")],
  [`${L}.learn.read.read_p4`, () => fieldBeam("low")],
  [`${L}.learn.read.read_think_faster`, () => thinkField("faster", R32, FG)],
  [`${L}.learn.read.read_think_slower`, () => thinkField("slower", R32, FG)],
  [`${L}.arrange.arrange_tilt`, arrangeTilt],
  [`${L}.arrange.arrange_lean`, arrangeLean],
  [`${L}.arrange.arrange_high`, arrangeHigh],
  [`${L}.arrange.arrange_packed`, arrangePacked],
  [`${L}.arrange.arrange_warm`, () => thinkField("faster", SQ, 620)],
  [`${L}.arrange.arrange_summer`, arrangeSummer],
  [`${L}.experiment.exp.exp_pred_bigger`, () => topDownPaper(R32, lightPatch("bigger"))],
  [`${L}.experiment.exp.exp_pred_smaller`, () => topDownPaper(R32, lightPatch("smaller"))],
  [`${L}.experiment.exp.exp_pred_same`, () => topDownPaper(R32, lightPatch("same"))],
  [`${L}.experiment.exp.exp_s1`, step1],
  [`${L}.experiment.exp.exp_s2`, () => step23("straight")],
  [`${L}.experiment.exp.exp_s3`, () => step23("tilted")],
  [`${L}.experiment.exp.exp_s4`, step4],
  [`${L}.q1`, spinningTop],
  [`${L}.q1.q1_axis`, bankAxis],
  [`${L}.q1.q1_orbit`, bankOrbit],
  [`${L}.q1.q1_equator`, bankEquator],
  [`${L}.q1.q1_hemisphere`, bankHemisphere],
  [`${L}.q2`, q2Question],
  [`${L}.q2.q2_overhead`, () => q2Option("overhead")],
  [`${L}.q2.q2_halfway`, () => q2Option("halfway")],
  [`${L}.q2.q2_low`, () => q2Option("low")],
  [`${L}.q2.q2_rising`, () => q2Option("rising")],
  [`${L}.q3.q3_high`, q3High],
  [`${L}.q3.q3_long_days`, () => dayNightColumns("days")],
  [`${L}.q3.q3_slant`, q3Slant],
  [`${L}.q3.q3_closer`, q3Closer],
  [`${L}.q3.q3_long_nights`, () => dayNightColumns("nights")],
  [`${L}.q5.q5_lean`, q5Lean],
  [`${L}.q5.q5_farther`, q5Farther],
  [`${L}.q5.q5_cloudy`, q5Cloudy],
  [`${L}.q5.q5_dim`, q5Dim],
  [`${L}.open_response.open`, openQ],
];

const OUTBASE = path.join(os.tmpdir(), "sk101-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/he-mat-troi-va-trong-luc/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/he-mat-troi-va-trong-luc") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = await make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
