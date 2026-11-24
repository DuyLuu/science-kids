// SK-067 đợt 2 (designer 24/11): mọi hình giấy cắt của Discoverer #9 Nước đổi dạng (bài 2–7).
// Chạy từ gốc repo:  node design/illustrations/nuoc-doi-dang/render.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/nuoc-doi-dang/svg/, JPEG vào content/images/own/nuoc-doi-dang/
//   không --repo: ghi vào <tmpdir>/sk067-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục "own" của file chọn ảnh). Khổ: ô Học 1024×1024 (chủ thể trong x 120–904
// để vừa khung dọc 0,8–0,89); thẻ xếp thứ tự 768×1024 (thẻ ~0,72:1, như #8); hình câu hỏi và thẻ từ 1024×768; thẻ lựa chọn
// 5:2 là 1280×512. Hai hình mẫu (nhiệt kế, tảng băng) dựng trong samples.mjs và được chép sang tên thật ở cuối file này.
// Bộ mảnh: ice.mjs (băng, nhiệt kế, cây thông, đá), parts.mjs (vỏ ốc, mạng nhện, đĩa, nồi, núi lửa, đồi khô, núi bên vịnh),
// ../dai-duong/sea.mjs (nước, sóng, người nhìn từ sau), ../he-mat-troi/kit.mjs (Mặt Trời).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, copyFileSync, readFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc, waveSurface, personBack, SHORE } from "../dai-duong/sea.mjs";
import { sunArc, sunDisc } from "../he-mat-troi/kit.mjs";
import { ICE, T, SEA, mix, g, path as P, circle, poly, blob, r2, rng, iceBlock, pine, stone, farHills, roundPoly } from "./ice.mjs";
import { P2, shell, bubbleChain, twig, spiderWeb, dish, cup, boilingPot, volcanoLava, dryHills, bayMountains } from "./parts.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const L2 = "khong-khi-o-quanh-ta";
const L3 = "bang-tan-nuoc-dong-bang";
const L4 = "nong-len-lanh-di";
const L5 = "nuoc-bay-hoi";
const L6 = "suong-may-va-giot-nuoc";
const L7 = "bang-o-hai-cuc-va-tren-nui-cao";

const SQ = 1024;
const CARD = [768, 1024];
const Q43 = [1024, 768];
const WIDE = [1280, 512];
const rect = (W, H, fill) => `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${fill}"/>`;
const frameShadow = `<filter id="frameSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;

/** Hai khung giấy xếp trên dưới trong ảnh vuông (như explore_tide của #8): khung 780×420, x 122–902. */
function twoFramesStacked(drawFrame, seed) {
  const FW = 780, FH = 420, x0 = (SQ - FW) / 2, gap = 36, y0 = (SQ - 2 * FH - gap) / 2;
  let b = `<rect width="${SQ}" height="${SQ}" fill="${T.diep}"/>`;
  for (const i of [0, 1]) {
    const y = y0 + i * (FH + gap);
    b += `<rect x="${x0}" y="${y}" width="${FW}" height="${FH}" rx="8" fill="${T.giay}" filter="url(#frameSh)"/>`;
    b += `<defs><clipPath id="fr${seed}${i}"><rect x="0" y="0" width="${FW}" height="${FH}" rx="8"/></clipPath></defs>`;
    b += `<g transform="translate(${x0} ${y})"><g clip-path="url(#fr${seed}${i})">${drawFrame(i, FW, FH)}</g></g>`;
  }
  return seaDoc(SQ, SQ, b, { seed, bg: T.diep, extraDefs: frameShadow });
}

// ===========================================================================
// Bài 2 · bờ cát, vỏ ốc, nước triều (explore_space, q4, q4_dry, q4_bubbles, q4_full).
// state: "waves" (chưa có vỏ, sóng tràn lên cát), "dry" (vỏ trên cát khô, nước ở xa), "wet" (vỏ trên cát ướt, biển ở xa),
// "bubbles" (nước phủ vỏ, chuỗi bọt khí), "full" (nước phủ vỏ, không bọt, miệng vỏ cùng màu nước).
function beach(W, H, state) {
  const u = Math.min(W, H) / 768;
  const hz = H * (state === "dry" ? 0.22 : 0.26);
  const under = state === "bubbles" || state === "full";
  let b = rect(W, H, mix(T.giay, T.cham, 0.05));
  // biển xa
  b += g(P(poly([[-20, hz], [W + 20, hz], [W + 20, H + 20], [-20, H + 20]]), SEA.water[1]), null);
  b += waveSurface({ x0: -20, x1: W + 20, y: hz + 40 * u, len: 110 * u, amp: 7 * u, back: SEA.surface, front: SEA.water[0], H: hz + 110 * u });
  // cát: ướt sẫm (hay khô sáng) nghiêng nhẹ
  const sandTop = hz + (state === "dry" ? 70 : 110) * u;
  const sandCol = state === "dry" ? SHORE.sandDry : mix(SHORE.sandWet, SHORE.sandDry, 0.35);
  b += g(P(`M-20 ${r2(sandTop + 20 * u)} C${r2(W * 0.3)} ${r2(sandTop)} ${r2(W * 0.7)} ${r2(sandTop + 10 * u)} ${W + 20} ${r2(sandTop - 6 * u)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, sandCol), "paperE");
  b += g(P(`M-20 ${r2(H * 0.86)} C${r2(W * 0.3)} ${r2(H * 0.83)} ${r2(W * 0.7)} ${r2(H * 0.87)} ${W + 20} ${r2(H * 0.84)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(sandCol, T.nau_dat, 0.12)), "paperFlat");
  // vài vỏ sò nhỏ, hạt cát sẫm
  const rs = rng(17);
  let dots = "";
  for (let i = 0; i < 9; i++) dots += circle(W * (0.08 + rs() * 0.84), sandTop + (40 + rs() * (H - sandTop - 80)) * 1, (2.5 + rs() * 2.5) * u, mix(sandCol, T.nau_dat, 0.35));
  b += g(dots, "paperCut");
  const sx = W * 0.5, sy = H * 0.78, ss = Math.min(W * 0.4, H * 0.42);
  if (state === "waves") {
    // lưỡi sóng tràn lên cát: lớp nước nhạt, viền bọt giấy trắng
    const tongue = (dy, col, op) => P(`M-20 ${r2(sandTop - 10 * u)} L-20 ${r2(H * 0.6 + dy)} C${r2(W * 0.18)} ${r2(H * 0.66 + dy)} ${r2(W * 0.32)} ${r2(H * 0.56 + dy)} ${r2(W * 0.5)} ${r2(H * 0.62 + dy)} C${r2(W * 0.66)} ${r2(H * 0.68 + dy)} ${r2(W * 0.82)} ${r2(H * 0.57 + dy)} ${W + 20} ${r2(H * 0.61 + dy)} L${W + 20} ${r2(sandTop - 10 * u)} Z`, col, op ? ` opacity="${op}"` : "");
    b += g(tongue(8 * u, T.giay), "paperFlat");
    b += g(tongue(0, SEA.water[0], 0.88), "paperFlat");
    b += waveSurface({ x0: -20, x1: W + 20, y: sandTop + 18 * u, len: 130 * u, amp: 6 * u, back: SEA.surfaceLight, front: mix(SEA.water[0], T.giay, 0.25), H: sandTop + 70 * u });
    return b;
  }
  if (!under) {
    b += shell({ x: sx, y: sy, s: ss });
    return b;
  }
  // nước triều phủ: cột nước gỉ đồng nhạt từ mặt nước tới đáy cát; cát và vỏ dưới nước ngả màu nước (pha, không trong mờ)
  const surf = H * 0.36;
  const wcol = SEA.water[0];
  b += g(P(poly([[-20, surf], [W + 20, surf], [W + 20, H + 20], [-20, H + 20]]), wcol), "paperFlat");
  const floor = H * 0.64;
  b += g(P(`M-20 ${r2(floor + 14 * u)} C${r2(W * 0.3)} ${r2(floor)} ${r2(W * 0.7)} ${r2(floor + 10 * u)} ${W + 20} ${r2(floor - 4 * u)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(sandCol, wcol, 0.38)), "paperE");
  let dd = "";
  const rd = rng(19);
  for (let i = 0; i < 8; i++) dd += circle(W * (0.08 + rd() * 0.84), floor + 30 * u + rd() * (H - floor - 60 * u), (2.5 + rd() * 2.5) * u, mix(mix(sandCol, wcol, 0.38), T.nau_dat, 0.3));
  b += g(dd, "paperCut");
  b += shell({ x: sx, y: sy, s: ss, tint: wcol, mouth: state === "full" ? mix(wcol, P2.shellMouth, 0.25) : mix(P2.shellMouth, wcol, 0.2) });
  b += waveSurface({ x0: -20, x1: W + 20, y: surf, len: 120 * u, amp: 6 * u, back: SEA.surface, front: mix(wcol, T.giay, 0.2), H: surf + 18 * u });
  if (state === "bubbles") b += bubbleChain({ x0: sx - ss * 0.17, y0: sy - ss * 0.3, y1: surf + 26 * u, n: 8, r0: 6 * u, r1: 17 * u, sway: 16 * u, seed: 4 });
  return b;
}
const spaceSquare = () => twoFramesStacked((i, W, H) => beach(W, H, i === 0 ? "wet" : "bubbles"), 21);
const beachDoc = (W, H, state, seed = 21) => seaDoc(W, H, beach(W, H, state), { seed });

// ===========================================================================
// Bài 3 · tảng đá phẳng dưới nắng, viên băng tan dần (q4, q4_block, q4_smaller, q4_puddle). state: none | block | smaller | puddle.
function rockSun(W, H, state) {
  const u = Math.min(W, H) / 768;
  let b = rect(W, H, mix(T.giay, T.cham, 0.06));
  b += sunArc({ cx: W + 30 * u, cy: -40 * u, r: 150 * u, fromDeg: 100, toDeg: 170, rays: 5, rayLen: 0.28, gap: 0.09 });
  b += farHills({ W, y: H * 0.46, color: ICE.hillFar, deep: ICE.grassDeep, bumps: [[W * 0.15, W * 0.25, 46 * u], [W * 0.55, W * 0.3, 70 * u], [W * 0.92, W * 0.2, 40 * u]] });
  b += g(P(`M-20 ${r2(H * 0.5)} C${r2(W * 0.35)} ${r2(H * 0.48)} ${r2(W * 0.65)} ${r2(H * 0.52)} ${W + 20} ${r2(H * 0.49)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.grass), "paperE");
  // tảng đá phẳng: mặt trên sáng (mép gồ ghề), thân đá dày sẫm hơn phía trước, vài mảng mặt khuất
  const cx = W * 0.5, top = H * 0.64, rw = Math.min(W * 0.4, 330 * u), rh = 70 * u;
  const topFace = blob([[cx - rw, top + 6 * u], [cx - rw * 0.78, top - rh * 0.32], [cx - rw * 0.3, top - rh * 0.6], [cx + rw * 0.2, top - rh * 0.55], [cx + rw * 0.72, top - rh * 0.4], [cx + rw, top + 2 * u], [cx + rw * 0.55, top + rh * 0.4], [cx, top + rh * 0.5], [cx - rw * 0.6, top + rh * 0.42]]);
  const bodyD = `M${r2(cx - rw)} ${r2(top + 6 * u)} L${r2(cx - rw * 1.04)} ${r2(top + rh * 1.2)} C${r2(cx - rw * 0.6)} ${r2(top + rh * 1.9)} ${r2(cx + rw * 0.6)} ${r2(top + rh * 1.85)} ${r2(cx + rw * 1.04)} ${r2(top + rh * 1.1)} L${r2(cx + rw)} ${r2(top + 2 * u)} Z`;
  b += g(P(bodyD, mix(SHORE.rock, SHORE.rockDeep, 0.35)), "paperE");
  b += g(P(poly([[cx + rw * 0.3, top + rh * 0.4], [cx + rw * 1.02, top + rh * 0.1], [cx + rw * 1.03, top + rh * 1.1], [cx + rw * 0.5, top + rh * 1.6]]), SHORE.rockDeep, ` opacity="0.6"`), "paperCut");
  b += g(P(topFace, mix(SHORE.rock, T.giay_lom, 0.4)), "paperFlat");
  b += g(P(blob([[cx - rw * 0.7, top - rh * 0.05], [cx - rw * 0.3, top - rh * 0.4], [cx + rw * 0.1, top - rh * 0.3], [cx - rw * 0.2, top + rh * 0.1]]), mix(SHORE.rock, T.giay_lom, 0.6)), "paperCut");
  const puddle = (rx, ry) => g(`<ellipse cx="${r2(cx)}" cy="${r2(top + 4 * u)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${SEA.water[0]}"/>`, "paperCut") + g(P(`M${r2(cx - rx * 0.6)} ${r2(top - ry * 0.1)} Q${r2(cx - rx * 0.1)} ${r2(top - ry * 0.45)} ${r2(cx + rx * 0.3)} ${r2(top - ry * 0.2)} Q${r2(cx - rx * 0.1)} ${r2(top - ry * 0.25)} ${r2(cx - rx * 0.6)} ${r2(top - ry * 0.1)} Z`, SEA.surfaceLight), "paperCut");
  if (state === "block") b += iceBlock({ x: cx - 20 * u, y: top + 14 * u, s: 170 * u, round: 0.04 });
  if (state === "smaller") {
    b += puddle(rw * 0.5, rh * 0.42);
    b += iceBlock({ x: cx - 12 * u, y: top + 12 * u, s: 104 * u, round: 0.3 });
  }
  if (state === "puddle") b += puddle(rw * 0.78, rh * 0.62);
  return b;
}
const rockDoc = (W, H, state) => seaDoc(W, H, rockSun(W, H, state), { seed: 31 });

// ===========================================================================
// Bài 4 · ba thẻ q4 (cùng bộ mảnh với nhiệt kế: đồi, hồ, thông), hình câu q6, ô Cùng người lớn, ô Nước sôi.
function landCard(W, H, kind) {
  const u = Math.min(W, H) / 768;
  let b = "";
  if (kind === "lava") {
    b += rect(W, H, mix(T.giay, T.vang_hoe_light, 0.3));
    b += volcanoLava({ W, H, peakX: W * 0.52, peakY: H * 0.24, baseY: H * 0.7 });
    return b;
  }
  const cold = kind === "icy";
  b += rect(W, H, cold ? ICE.coldSky : ICE.warmSky);
  if (!cold) b += sunDisc({ cx: W * 0.7, cy: H * 0.17, r: 70 * u, rays: 12, rayLen: 0.3, gap: 0.1 });
  b += farHills({ W, y: H * 0.5, color: cold ? ICE.hillFarWinter : ICE.hillFar, deep: cold ? ICE.snowDeep : ICE.grassDeep, bumps: [[W * 0.1, W * 0.3, 60 * u], [W * 0.55, W * 0.34, 90 * u], [W * 0.95, W * 0.25, 54 * u]] });
  if (cold) {
    b += g(P(`M-20 ${r2(H * 0.56)} C${r2(W * 0.3)} ${r2(H * 0.54)} ${r2(W * 0.7)} ${r2(H * 0.55)} ${W + 20} ${r2(H * 0.57)} L${W + 20} ${r2(H * 0.8)} C${r2(W * 0.6)} ${r2(H * 0.82)} ${r2(W * 0.3)} ${r2(H * 0.8)} -20 ${r2(H * 0.82)} Z`, ICE.frozenLake), "paperFlat");
    let sh = "";
    for (const [x, y, w] of [[0.1, 0.62, 0.3], [0.5, 0.67, 0.34], [0.25, 0.74, 0.22]]) sh += P(`M${r2(W * x)} ${r2(H * y)} Q${r2(W * (x + w / 2))} ${r2(H * y - 8 * u)} ${r2(W * (x + w))} ${r2(H * y)} Q${r2(W * (x + w / 2))} ${r2(H * y + 5 * u)} ${r2(W * x)} ${r2(H * y)} Z`, ICE.frozenLakeLight);
    b += g(sh, "paperCut");
    b += g(P(`M-20 ${r2(H * 0.8)} C${r2(W * 0.4)} ${r2(H * 0.78)} ${r2(W * 0.7)} ${r2(H * 0.82)} ${W + 20} ${r2(H * 0.79)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.snow), "paperE");
    b += pine({ x: W * 0.16, y: H * 0.6, h: 260 * u, snow: true }) + pine({ x: W * 0.84, y: H * 0.62, h: 210 * u, snow: true }) + pine({ x: W * 0.72, y: H * 0.58, h: 150 * u, snow: true });
    return b;
  }
  b += g(P(`M-20 ${r2(H * 0.58)} C${r2(W * 0.3)} ${r2(H * 0.56)} ${r2(W * 0.7)} ${r2(H * 0.6)} ${W + 20} ${r2(H * 0.57)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.grassDeep), "paperE");
  b += g(P(`M-20 ${r2(H * 0.64)} C${r2(W * 0.3)} ${r2(H * 0.62)} ${r2(W * 0.7)} ${r2(H * 0.66)} ${W + 20} ${r2(H * 0.63)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.grass), "paperFlat");
  // cỏ, hoa vàng rải trên đồng
  const rs = rng(23);
  let fl = "";
  for (let i = 0; i < 16; i++) {
    const x = W * (0.06 + rs() * 0.88), y = H * (0.7 + rs() * 0.25), r = (6 + rs() * 4) * u;
    fl += circle(x, y, r, i % 3 ? ICE.flower : T.giay) + circle(x, y, r * 0.4, T.vang_hoe_deep);
  }
  b += g(fl, "paperFlat");
  return b;
}
const landDoc = (W, H, kind) => seaDoc(W, H, landCard(W, H, kind), { seed: 41 });

// q6 (4:3, chia đôi): trái viên băng nhỏ trên đá dưới Mặt Trời; phải khối băng to trên đá trong bóng râm của cây.
function sunShade43() {
  const [W, H] = Q43;
  let b = rect(W, H, ICE.warmSky);
  b += sunArc({ cx: -30, cy: -40, r: 150, fromDeg: 10, toDeg: 80, rays: 5, rayLen: 0.28, gap: 0.09 });
  b += farHills({ W, y: H * 0.5, color: ICE.hillFar, deep: ICE.grassDeep, bumps: [[W * 0.2, W * 0.24, 40], [W * 0.62, W * 0.3, 60]] });
  b += g(P(`M-20 ${r2(H * 0.55)} C${r2(W * 0.35)} ${r2(H * 0.53)} ${r2(W * 0.65)} ${r2(H * 0.56)} ${W + 20} ${r2(H * 0.54)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.grass), "paperE");
  // bóng râm: tờ giấy chàm trong mờ phủ nửa phải mặt đất, dưới tán cây
  b += g(P(`M${r2(W * 0.52)} ${r2(H * 0.6)} C${r2(W * 0.62)} ${r2(H * 0.56)} ${r2(W * 0.9)} ${r2(H * 0.56)} ${W + 20} ${r2(H * 0.58)} L${W + 20} ${H + 20} L${r2(W * 0.5)} ${H + 20} Z`, mix(ICE.grassDeep, T.cham, 0.4), ` opacity="0.55"`), "paperCut");
  // cây lớn bên phải (thân, tán ba lớp)
  b += g(P(poly([[W * 0.86 - 16, H * 0.62], [W * 0.86 + 16, H * 0.62], [W * 0.86 + 10, H * 0.2], [W * 0.86 - 10, H * 0.2]]), ICE.trunk), "paperE");
  b += g(circle(W * 0.8, H * 0.2, 120, ICE.pineDeep) + circle(W * 0.95, H * 0.14, 100, ICE.pineDeep), "paperE");
  b += g(circle(W * 0.78, H * 0.16, 100, ICE.grassDeep) + circle(W * 0.93, H * 0.09, 84, ICE.grassDeep), "paperFlat");
  // hai tảng đá, hai khối băng
  b += stone({ x: W * 0.27, y: H * 0.8, r: 120, seed: 3 }) + stone({ x: W * 0.69, y: H * 0.8, r: 130, seed: 8 });
  b += iceBlock({ x: W * 0.26, y: H * 0.74, s: 64, round: 0.22 });
  b += iceBlock({ x: W * 0.67, y: H * 0.76, s: 150, round: 0.12 });
  return seaDoc(W, H, b, { seed: 43 });
}

// Ô Cùng người lớn: góc bếp, người lớn (áo gỉ đồng) đứng trước bếp có ấm nước, bạn nhỏ (áo đỏ son) đứng xa ở tiền cảnh trái,
// cạnh khung cửa, cả hai vẽ từ phía sau. Không lửa to, không làn hơi dày, không nhãn hiệu.
function kitchenSquare() {
  const W = SQ, H = SQ;
  let b = rect(W, H, mix(T.giay_lom, T.giay, 0.45));
  // tường: hai mảng, cửa sổ
  b += g(P(poly([[-20, -20], [W + 20, -20], [W + 20, 600], [-20, 600]]), mix(T.giay_lom, T.giay, 0.3)), null);
  b += g(P(roundPoly([[560, 150], [820, 150], [820, 360], [560, 360]], 10), mix(T.cham, T.giay, 0.72)), "paperE");
  b += g(P(poly([[684, 150], [696, 150], [696, 360], [684, 360]]), mix(T.giay_lom, T.giay, 0.3)) + P(poly([[560, 250], [820, 250], [820, 260], [560, 260]]), mix(T.giay_lom, T.giay, 0.3)), "paperFlat");
  // sàn
  b += g(P(poly([[-20, 600], [W + 20, 600], [W + 20, H + 20], [-20, H + 20]]), mix(T.giay_lom_deep, T.nau_dat, 0.25)), "paperE");
  // tủ bếp, mặt bếp, ấm nước
  b += g(P(poly([[470, 470], [940, 470], [940, 640], [470, 640]]), mix(T.nau_dat, T.giay_lom, 0.35)), "paperE");
  b += g(P(poly([[455, 450], [955, 450], [955, 478], [455, 478]]), mix(T.chu_phu, T.giay_lom, 0.5)), "paperFlat");
  b += g(P(poly([[520, 500], [600, 500], [600, 610], [520, 610]]), mix(T.nau_dat, T.giay_lom, 0.5)) + P(poly([[810, 500], [890, 500], [890, 610], [810, 610]]), mix(T.nau_dat, T.giay_lom, 0.5)), "paperCut");
  // bếp: tấm bếp trơn trên mặt tủ, một vòng nấu sẫm (không lửa)
  b += g(P(roundPoly([[640, 432], [800, 432], [800, 452], [640, 452]], 6), T.than_tre), "paperFlat");
  // ấm nước: thân tròn, vòi, quai, nắp; một làn trắng rất mỏng ở vòi
  const kx = 720, ky = 432;
  b += g(P(blob([[kx - 62, ky], [kx - 66, ky - 50], [kx - 40, ky - 92], [kx, ky - 100], [kx + 40, ky - 92], [kx + 66, ky - 50], [kx + 62, ky]]), mix(T.do_son, T.nau_dat, 0.25)), "paperE");
  b += g(P(poly([[kx - 60, ky - 60], [kx - 108, ky - 98], [kx - 100, ky - 108], [kx - 50, ky - 78]]), mix(T.do_son, T.nau_dat, 0.25)), "paperFlat");
  b += g(P(`M${kx - 40} ${ky - 96} C${kx - 36} ${ky - 150} ${kx + 36} ${ky - 150} ${kx + 40} ${ky - 96} L${kx + 28} ${ky - 96} C${kx + 24} ${ky - 132} ${kx - 24} ${ky - 132} ${kx - 28} ${ky - 96} Z`, T.than_tre), "paperFlat");
  b += g(circle(kx, ky - 100, 12, T.than_tre), "paperCut");
  b += g(P(blob([[kx - 116, ky - 112], [kx - 128, ky - 140], [kx - 112, ky - 160], [kx - 96, ky - 136]]), T.giay, ` opacity="0.6"`), "paperFlat");
  // người lớn trước bếp (từ phía sau), hơi lệch trái ấm
  b += personBack({ x: 540, y: 760, h: 470, shirt: T.gi_dong, pants: SHORE.pantsA, skin: SHORE.skinA });
  // khung cửa trái tiền cảnh, bạn nhỏ đứng ở ngưỡng cửa, xa bếp
  b += g(P(poly([[-20, -20], [150, -20], [150, H + 20], [-20, H + 20]]), mix(T.nau_dat, T.giay_lom, 0.2)), "paperE");
  b += g(P(poly([[150, -20], [176, -20], [176, H + 20], [150, H + 20]]), mix(T.nau_dat, T.muc_bong, 0.25)), "paperFlat");
  b += personBack({ x: 300, y: 950, h: 360, shirt: T.do_son, pants: SHORE.pantsC, skin: SHORE.skinC, kid: true });
  return seaDoc(W, H, b, { seed: 45 });
}

// Ô Nước sôi (phiên chính 24/11, thay ảnh suối nước nóng): nồi thuỷ tinh trên mặt bếp trơn, bọt to, làn trắng mỏng. Không thang số.
// Chủ thể nằm trong dải y 150–880 để thẻ từ 4:3 (vocab.boil dùng lại, cắt y 128–896) vẫn đủ.
function boilSquare() {
  const W = SQ, H = SQ;
  let b = rect(W, H, mix(T.giay, T.giay_lom, 0.35));
  b += g(P(poly([[-20, 700], [W + 20, 700], [W + 20, H + 20], [-20, H + 20]]), mix(T.chu_phu, T.giay_lom, 0.5)), "paperE");
  b += g(P(poly([[-20, 700], [W + 20, 700], [W + 20, 722], [-20, 722]]), mix(T.chu_phu, T.giay_lom, 0.3)), "paperFlat");
  b += g(P(roundPoly([[300, 682], [724, 682], [724, 708], [300, 708]], 8), T.than_tre), "paperE");
  b += boilingPot({ x: 512, yBase: 684, w: 420, h: 330 });
  return seaDoc(W, H, b, { seed: 47 });
}

// ===========================================================================
// Bài 5 · đồi khô và hồ cạn dần (q4, q4_lake, q4_shrink, q4_salt); sân nửa nắng nửa râm (q5); đĩa, cốc (q5_*).
function dryBasin(W, H, state) {
  const u = Math.min(W, H) / 768;
  let b = rect(W, H, mix(T.giay, T.cham, 0.08));
  b += sunDisc({ cx: W * 0.26, cy: H * 0.15, r: 66 * u, rays: 12, rayLen: 0.3, gap: 0.1 });
  b += dryHills({ W, H, yHills: H * 0.3, yFlat: H * 0.58 });
  const cx = W * 0.5, cy = H * 0.76, rx = W * 0.42, ry = H * 0.12;
  const ell = (k, col, f, extra = "") => g(`<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx * k)}" ry="${r2(ry * k)}" fill="${col}"${extra}/>`, f);
  if (state === "lake") {
    b += ell(1, SEA.water[1], "paperCut");
    b += g(P(`M${r2(cx - rx * 0.5)} ${r2(cy - ry * 0.3)} Q${r2(cx)} ${r2(cy - ry * 0.5)} ${r2(cx + rx * 0.3)} ${r2(cy - ry * 0.35)} Q${r2(cx)} ${r2(cy - ry * 0.38)} ${r2(cx - rx * 0.5)} ${r2(cy - ry * 0.3)} Z`, SEA.surfaceLight), "paperCut");
  }
  if (state === "shrink") {
    b += ell(1, P2.salt, "paperCut") + ell(0.52, SEA.water[1], "paperCut");
  }
  if (state === "salt") {
    b += ell(1, P2.salt, "paperCut");
    // vài đường nứt nhạt: dải mảnh tô kín
    let cr = "";
    const lines = [[[-0.6, -0.2], [-0.2, 0.1], [0.1, -0.3]], [[-0.2, 0.1], [0, 0.6]], [[0.1, -0.3], [0.5, -0.05], [0.7, 0.3]], [[0.5, -0.05], [0.3, 0.5]], [[-0.6, -0.2], [-0.75, 0.3]]];
    for (const ln of lines) for (let i = 0; i + 1 < ln.length; i++) {
      const a = [cx + ln[i][0] * rx, cy + ln[i][1] * ry], c = [cx + ln[i + 1][0] * rx, cy + ln[i + 1][1] * ry];
      const dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy), nx = (-dy / L) * 2.2 * u, ny = (dx / L) * 2.2 * u;
      cr += P(poly([[a[0] + nx, a[1] + ny], [c[0] + nx, c[1] + ny], [c[0] - nx, c[1] - ny], [a[0] - nx, a[1] - ny]]), P2.saltCrack);
    }
    b += g(cr, "paperCut");
  }
  return b;
}
const basinDoc = (W, H, state) => seaDoc(W, H, dryBasin(W, H, state), { seed: 51 });

function yard43() {
  const [W, H] = Q43;
  let b = rect(W, H, mix(T.giay, T.cham, 0.06));
  b += g(P(poly([[-20, H * 0.3], [W + 20, H * 0.3], [W + 20, H + 20], [-20, H + 20]]), mix(T.vang_hoe_light, T.nau_dat, 0.3)), "paperE");
  b += g(P(`M-20 ${r2(H * 0.3)} L${W + 20} ${r2(H * 0.3)} L${W + 20} ${r2(H * 0.36)} C${r2(W * 0.6)} ${r2(H * 0.34)} ${r2(W * 0.3)} ${r2(H * 0.37)} -20 ${r2(H * 0.35)} Z`, ICE.grassDeep), "paperFlat");
  // vài viên sỏi trên sân
  const rs = rng(5);
  let pb = "";
  for (let i = 0; i < 12; i++) pb += `<ellipse cx="${r2(W * (0.05 + rs() * 0.9))}" cy="${r2(H * (0.45 + rs() * 0.5))}" rx="${r2(6 + rs() * 6)}" ry="${r2(4 + rs() * 3)}" fill="${mix(T.giay_lom_deep, T.nau_dat, 0.3)}"/>`;
  b += g(pb, "paperCut");
  // bóng râm của cây phủ nửa phải
  b += g(P(`M${r2(W * 0.5)} ${r2(H * 0.34)} C${r2(W * 0.56)} ${r2(H * 0.6)} ${r2(W * 0.46)} ${r2(H * 0.8)} ${r2(W * 0.52)} ${H + 20} L${W + 20} ${H + 20} L${W + 20} ${r2(H * 0.34)} Z`, mix(T.nau_dat, T.cham, 0.5), ` opacity="0.5"`), "paperCut");
  // cây (thân, tán) ở mép phải phía sau
  b += g(P(poly([[W * 0.84 - 14, H * 0.4], [W * 0.84 + 14, H * 0.4], [W * 0.84 + 9, H * 0.16], [W * 0.84 - 9, H * 0.16]]), ICE.trunk), "paperE");
  b += g(circle(W * 0.78, H * 0.2, 96, ICE.pineDeep) + circle(W * 0.92, H * 0.17, 90, ICE.pineDeep), "paperE");
  b += g(circle(W * 0.77, H * 0.17, 80, ICE.grassDeep) + circle(W * 0.91, H * 0.14, 74, ICE.grassDeep), "paperFlat");
  return seaDoc(W, H, b, { seed: 53 });
}

function dishes(kind) {
  const [W, H] = WIDE;
  let b = rect(W, H, T.giay);
  if (kind === "same") b += dish({ x: 430, y: 250, w: 380, level: 0.9 }) + dish({ x: 850, y: 250, w: 380, level: 0.9 });
  if (kind === "amounts") b += dish({ x: 430, y: 250, w: 380, level: 1 }) + dish({ x: 850, y: 250, w: 380, level: 0.3 });
  if (kind === "sizes") b += dish({ x: 470, y: 270, w: 440, level: 0.9 }) + cup({ x: 880, yTop: 120, w: 150, h: 250 });
  return seaDoc(W, H, b, { seed: 55, bg: T.giay });
}

// ===========================================================================
// Bài 6 · mạng nhện giữa hai cành (q4 nền kem trơn; q4_dawn, q4_morning, q4_noon có trời và Mặt Trời).
function webScene(W, H, state) {
  const u = Math.min(W, H) / 768;
  const skies = { none: T.giay, dawn: mix(T.giay, T.do_son, 0.14), morning: mix(T.giay, T.vang_hoe_light, 0.45), noon: mix(T.giay, T.vang_hoe_light, 0.14) }; // trưa: nền sáng, ấm (vòng 3: bản đầu xám; phiên chính chốt nền sáng ấm)
  let b = rect(W, H, skies[state]);
  if (state === "dawn") b += sunDisc({ cx: W * 0.5, cy: H + 20 * u, r: 90 * u, rays: 14, rayLen: 0.25, gap: 0.08 });
  if (state === "morning") b += sunDisc({ cx: W * 0.88, cy: H * 0.48, r: 56 * u, rays: 12, rayLen: 0.3, gap: 0.1 });
  if (state === "noon") b += sunDisc({ cx: W * 0.5, cy: H * 0.1, r: 54 * u, rays: 12, rayLen: 0.3, gap: 0.1 });
  const cx = W * 0.5, cy = H * 0.5, rx = Math.min(W * 0.3, 260 * u), ry = Math.min(H * 0.3, 260 * u) * (W < H ? 1.05 : 1);
  b += twig({ x0: -20, y0: cy - ry * 1.15, x1: cx - rx * 0.2, y1: cy - ry * 1.25, w: 18 * u, side: 1 });
  b += twig({ x0: W + 20, y0: cy + ry * 1.2, x1: cx + rx * 0.4, y1: cy + ry * 1.3, w: 18 * u, side: -1 });
  const anchors = [[cx - rx * 0.55, cy - ry * 1.18, 15], [cx - rx * 0.05, cy - ry * 1.24, 0], [cx + rx * 0.5, cy + ry * 1.28, 6], [cx + rx * 1.15, cy + ry * 1.24, 5], [cx - rx * 1.2, cy - ry * 1.1, 13]];
  b += spiderWeb({ cx, cy, rx, ry, spokes: 16, rings: 8, anchors, drops: state === "dawn" ? "full" : state === "morning" ? "few" : "none", seed: 9, w: 3.4 * u });
  return b;
}
const webDoc = (W, H, state) => seaDoc(W, H, webScene(W, H, state), { seed: 61, bg: T.giay });

// ===========================================================================
// Bài 7 · vịnh biển lạnh dưới dãy núi (q4, q4_snow, q4_glacier, q4_iceberg).
function bay(W, H, state) {
  const u = Math.min(W, H) / 768;
  const ySea = H * 0.62;
  let b = rect(W, H, mix(T.giay, T.cham, 0.05));
  const peaks = W < H ? [[W * 0.22, H * 0.16, W * 0.44], [W * 0.8, H * 0.22, W * 0.42]] : [[W * 0.26, H * 0.12, W * 0.32], [W * 0.72, H * 0.18, W * 0.32]];
  const fade = state === "iceberg";
  let m = bayMountains({ W, H, ySea, peaks, snow: state !== "none" });
  if (state === "glacier" || state === "iceberg") {
    // dòng băng lấp thung lũng giữa hai núi: bắt đầu từ khe giữa hai đỉnh, toả rộng, mép cong lõm, chạm biển thành vách băng
    const vx = (peaks[0][0] + peaks[1][0]) / 2, top = H * 0.34, wB = 200 * u, wT = 58 * u;
    const tongue = `M${r2(vx - wT)} ${r2(top)} C${r2(vx - wT * 1.1)} ${r2(top + (ySea - top) * 0.45)} ${r2(vx - wB * 0.8)} ${r2(ySea - 50 * u)} ${r2(vx - wB)} ${r2(ySea + 6)} L${r2(vx + wB)} ${r2(ySea + 6)} C${r2(vx + wB * 0.8)} ${r2(ySea - 50 * u)} ${r2(vx + wT * 1.1)} ${r2(top + (ySea - top) * 0.45)} ${r2(vx + wT)} ${r2(top)} Q${r2(vx)} ${r2(top - 30 * u)} ${r2(vx - wT)} ${r2(top)} Z`;
    m += g(P(tongue, ICE.blockTop), "paperE");
    let streaks = "";
    for (const k of [-0.55, -0.15, 0.25, 0.6]) streaks += P(`M${r2(vx + k * 22 * u)} ${r2(top + 24 * u)} C${r2(vx + k * 40 * u)} ${r2(top + (ySea - top) * 0.5)} ${r2(vx + k * wB * 0.7)} ${r2(ySea - 40 * u)} ${r2(vx + k * wB * 0.9)} ${r2(ySea - 18 * u)} L${r2(vx + k * wB * 0.9 + 8 * u)} ${r2(ySea - 18 * u)} C${r2(vx + k * wB * 0.7 + 7 * u)} ${r2(ySea - 40 * u)} ${r2(vx + k * 40 * u + 6 * u)} ${r2(top + (ySea - top) * 0.5)} ${r2(vx + k * 22 * u + 4 * u)} ${r2(top + 24 * u)} Z`, ICE.blockFront);
    m += g(streaks, "paperCut");
    m += g(P(poly([[vx - wB, ySea - 16 * u], [vx + wB, ySea - 16 * u], [vx + wB, ySea + 6], [vx - wB, ySea + 6]]), ICE.blockSide), "paperCut");
    // hai vách thung lũng (sườn đá) đè lên mép dòng băng, để băng nằm gọn giữa hai sườn núi
    const wall = (k) => P(`M${r2(vx + k * (wT - 14 * u))} ${r2(top + 18 * u)} C${r2(vx + k * (wT * 1.1 - 6 * u))} ${r2(top + (ySea - top) * 0.45)} ${r2(vx + k * (wB * 0.8 - 30 * u))} ${r2(ySea - 50 * u)} ${r2(vx + k * (wB - 34 * u))} ${r2(ySea + 6)} L${r2(vx + k * (wB + 60 * u))} ${r2(ySea + 6)} C${r2(vx + k * (wB * 0.8 + 50 * u))} ${r2(ySea - 80 * u)} ${r2(vx + k * (wT * 1.3 + 40 * u))} ${r2(top + (ySea - top) * 0.3)} ${r2(vx + k * (wT + 30 * u))} ${r2(top - 10 * u)} Z`, k < 0 ? P2.mountain : mix(P2.mountain, P2.mountainDeep, 0.5));
    m += g(wall(-1) + wall(1), "paperE");
  }
  b += fade ? `<g opacity="0.55">${m}</g>` : m;
  // biển chàm
  b += g(P(poly([[-20, ySea], [W + 20, ySea], [W + 20, H + 20], [-20, H + 20]]), P2.coldSea), "paperE");
  b += g(P(poly([[-20, ySea + (H - ySea) * 0.5], [W + 20, ySea + (H - ySea) * 0.5], [W + 20, H + 20], [-20, H + 20]]), mix(P2.coldSea, P2.coldSeaDeep, 0.6)), "paperDeep");
  let rip = "";
  for (const [x, y, w] of [[0.08, 0.7, 0.14], [0.6, 0.74, 0.16], [0.3, 0.84, 0.12], [0.78, 0.9, 0.12]]) rip += P(`M${r2(W * x)} ${r2(H * y)} Q${r2(W * (x + w / 2))} ${r2(H * y - 5 * u)} ${r2(W * (x + w))} ${r2(H * y)} Q${r2(W * (x + w / 2))} ${r2(H * y + 3 * u)} ${r2(W * x)} ${r2(H * y)} Z`, mix(P2.coldSea, T.giay, 0.4));
  b += g(rip, "paperCut");
  if (state === "snow") {
    const rs = rng(71);
    let fl = "";
    for (let i = 0; i < 26; i++) fl += circle(W * (0.04 + rs() * 0.92), H * (0.04 + rs() * 0.5), (4 + rs() * 4) * u, T.giay);
    b += g(fl, "paperFlat");
  }
  if (state === "iceberg") {
    const ix = W * 0.5, iy = ySea + (H - ySea) * 0.42, s = Math.min(W, H) * 0.34;
    const tip = [[ix - s * 0.6, iy], [ix - s * 0.44, iy - s * 0.3], [ix - s * 0.2, iy - s * 0.42], [ix - s * 0.05, iy - s * 0.72], [ix + s * 0.12, iy - s * 0.48], [ix + s * 0.34, iy - s * 0.56], [ix + s * 0.62, iy]];
    b += g(P(poly(tip), ICE.ice), "paperE");
    b += g(P(poly([[ix + s * 0.12, iy - s * 0.48], [ix + s * 0.34, iy - s * 0.56], [ix + s * 0.62, iy], [ix + s * 0.2, iy]]), ICE.iceShade), "paperCut");
    b += g(P(`M${r2(ix - s * 0.7)} ${r2(iy + 2)} Q${r2(ix)} ${r2(iy + s * 0.1)} ${r2(ix + s * 0.72)} ${r2(iy + 2)} Q${r2(ix)} ${r2(iy + s * 0.04)} ${r2(ix - s * 0.7)} ${r2(iy + 2)} Z`, mix(P2.coldSea, T.giay, 0.35)), "paperCut");
  }
  return b;
}
const bayDoc = (W, H, state) => seaDoc(W, H, bay(W, H, state), { seed: 73 });

// ===========================================================================
// Bài 2 · hình câu q6 (vòng 4, phiên chính 24/11: ảnh chai có nhãn chữ): chai thuỷ tinh trong suốt, rỗng, không nắp, không
// nhãn, đứng trên phiến đá phẳng ngoài trời; cỏ, đồi xa, trời sáng. Thân chai là giấy xanh nhạt trong mờ, thấy nền phía sau.
function bottle43() {
  const [W, H] = Q43;
  let b = rect(W, H, mix(T.giay, T.cham, 0.07));
  b += farHills({ W, y: H * 0.5, color: ICE.hillFar, deep: ICE.grassDeep, bumps: [[W * 0.18, W * 0.26, 46], [W * 0.62, W * 0.3, 66], [W * 0.98, W * 0.2, 36]] });
  b += g(P(`M-20 ${r2(H * 0.56)} C${r2(W * 0.35)} ${r2(H * 0.54)} ${r2(W * 0.65)} ${r2(H * 0.57)} ${W + 20} ${r2(H * 0.55)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, ICE.grass), "paperE");
  // phiến đá phẳng
  const cx = W * 0.5, top = H * 0.8, rw = 300, rh = 54;
  b += g(P(`M${cx - rw} ${top} L${cx - rw * 1.04} ${top + rh * 1.2} C${cx - rw * 0.6} ${top + rh * 2} ${cx + rw * 0.6} ${top + rh * 1.9} ${cx + rw * 1.04} ${top + rh * 1.1} L${cx + rw} ${top} Z`, mix(SHORE.rock, SHORE.rockDeep, 0.35)), "paperE");
  b += g(P(poly([[cx + rw * 0.3, top + rh * 0.4], [cx + rw * 1.02, top + rh * 0.1], [cx + rw * 1.03, top + rh * 1.1], [cx + rw * 0.5, top + rh * 1.7]]), SHORE.rockDeep, ` opacity="0.6"`), "paperCut");
  b += g(P(blob([[cx - rw, top + 4], [cx - rw * 0.6, top - rh * 0.5], [cx, top - rh * 0.62], [cx + rw * 0.6, top - rh * 0.5], [cx + rw, top + 2], [cx + rw * 0.5, top + rh * 0.42], [cx - rw * 0.5, top + rh * 0.44]]), mix(SHORE.rock, T.giay_lom, 0.4)), "paperFlat");
  // chai: thân tròn vai, cổ dài, miệng có gờ; giấy trong mờ hai lớp, vệt sáng dọc
  const bx = cx, by = top - 6, bw = 150, bh = 300, nw = 50, nh = 150;
  const body = `M${bx - bw / 2} ${by - 20} L${bx - bw / 2} ${by - bh + 60} C${bx - bw / 2} ${by - bh + 10} ${bx - nw / 2} ${by - bh} ${bx - nw / 2} ${by - bh - 20} L${bx - nw / 2} ${by - bh - nh} L${bx + nw / 2} ${by - bh - nh} L${bx + nw / 2} ${by - bh - 20} C${bx + nw / 2} ${by - bh} ${bx + bw / 2} ${by - bh + 10} ${bx + bw / 2} ${by - bh + 60} L${bx + bw / 2} ${by - 20} Q${bx + bw / 2} ${by} ${bx + bw / 2 - 20} ${by} L${bx - bw / 2 + 20} ${by} Q${bx - bw / 2} ${by} ${bx - bw / 2} ${by - 20} Z`;
  b += g(P(body, mix(T.giay, T.gi_dong, 0.25), ` opacity="0.55"`), "paperE");
  b += g(P(body, mix(T.giay, T.cham, 0.12), ` opacity="0.35" transform="translate(${r2(bx * 0.06)} 0) scale(0.94 1)"`), "paperCut");
  b += g(P(roundPoly([[bx - nw / 2 - 8, by - bh - nh - 14], [bx + nw / 2 + 8, by - bh - nh - 14], [bx + nw / 2 + 8, by - bh - nh + 8], [bx - nw / 2 - 8, by - bh - nh + 8]], 6), mix(T.giay, T.gi_dong, 0.35), ` opacity="0.8"`), "paperFlat");
  b += g(P(roundPoly([[bx - bw / 2 + 18, by - bh + 70], [bx - bw / 2 + 34, by - bh + 70], [bx - bw / 2 + 34, by - 40], [bx - bw / 2 + 18, by - 40]], 8), T.giay, ` opacity="0.75"`) + P(roundPoly([[bx - nw / 2 + 8, by - bh - nh + 16], [bx - nw / 2 + 16, by - bh - nh + 16], [bx - nw / 2 + 16, by - bh - 30], [bx - nw / 2 + 8, by - bh - 30]], 4), T.giay, ` opacity="0.7"`), "paperCut");
  // đáy chai dày hơn (giấy sẫm hơn một chút)
  b += g(P(`M${bx - bw / 2 + 6} ${by - 18} L${bx + bw / 2 - 6} ${by - 18} L${bx + bw / 2 - 14} ${by - 4} L${bx - bw / 2 + 14} ${by - 4} Z`, mix(T.giay, T.gi_dong, 0.45), ` opacity="0.6"`), "paperCut");
  return seaDoc(W, H, b, { seed: 81 });
}

// ===========================================================================
// Bài 2 · thẻ thưởng air_bubbles_card (dự phòng giấy cắt, vòng 3): chùm bọt khí tròn nổi lên trong nước trong, nắng từ trên.
function bubblesCard() {
  const W = SQ, H = SQ;
  const bands = [[-20, SEA.water[0]], [300, SEA.water[1]], [560, SEA.water[2]], [800, mix(T.gi_dong, T.cham, 0.45)]];
  let b = "";
  bands.forEach(([y, c], i) => { b += g(P(poly([[-20, y], [W + 20, y], [W + 20, H + 20], [-20, H + 20]]), c), i ? "paperE" : null); });
  // vệt nắng mờ từ trên
  let rays = "";
  for (const [x, w] of [[300, 60], [470, 44], [640, 70], [800, 40]]) rays += P(poly([[x - w / 2, -20], [x + w / 2, -20], [x + w * 0.9 - 80, 760], [x - w * 0.9 - 80, 760]]), T.giay, ` opacity="0.16"`);
  b += g(rays, "paperCut");
  // chùm bọt: nhỏ dưới đáy, to dần khi lên, rải theo cột hơi lệch
  const rs = rng(77);
  let bub = "";
  const list = [];
  for (let i = 0; i < 120; i++) {
    const t = Math.pow(rs(), 0.9);
    const y = 930 - t * 820;
    const x = 512 + Math.sin(t * 4) * 50 + (rs() - 0.5) * 300 * (0.35 + t);
    const r = 8 + t * 46 + rs() * 10;
    if (list.some(([px, py, pr]) => Math.hypot(px - x, py - y) < (pr + r) * 0.9)) continue;
    list.push([x, y, r]);
  }
  for (const [x, y, r] of list) {
    bub += circle(x + r * 0.08, y + r * 0.1, r, mix(SEA.water[2], T.cham, 0.3), ` opacity="0.55"`);
    bub += circle(x, y, r, mix(T.giay, SEA.water[0], 0.25), ` opacity="0.92"`);
    bub += circle(x + r * 0.08, y + r * 0.1, r * 0.72, mix(SEA.water[0], T.giay, 0.35), ` opacity="0.85"`);
    bub += circle(x - r * 0.38, y - r * 0.38, r * 0.22, T.giay);
  }
  b += g(bub, "paperFlat");
  return seaDoc(W, H, b, { seed: 79 });
}

// ===========================================================================
const jobs = [
  [`${L2}.learn.explore.explore_space`, spaceSquare],
  [`${L2}.q4`, () => beachDoc(...Q43, "waves")],
  [`${L2}.reward.air_bubbles_card`, bubblesCard],
  [`${L2}.q6`, bottle43],
  [`${L2}.q4.q4_dry`, () => beachDoc(...CARD, "dry")],
  [`${L2}.q4.q4_bubbles`, () => beachDoc(...CARD, "bubbles")],
  [`${L2}.q4.q4_full`, () => beachDoc(...CARD, "full")],
  [`${L3}.q4`, () => rockDoc(...Q43, "none")],
  [`${L3}.q4.q4_block`, () => rockDoc(...CARD, "block")],
  [`${L3}.q4.q4_smaller`, () => rockDoc(...CARD, "smaller")],
  [`${L3}.q4.q4_puddle`, () => rockDoc(...CARD, "puddle")],
  [`${L4}.learn.explore.explore_grown_up`, kitchenSquare],
  [`${L4}.learn.explore.explore_boil`, boilSquare],
  [`${L4}.q4.q4_icy`, () => landDoc(...CARD, "icy")],
  [`${L4}.q4.q4_sunny`, () => landDoc(...CARD, "sunny")],
  [`${L4}.q4.q4_lava`, () => landDoc(...CARD, "lava")],
  [`${L4}.q6`, sunShade43],
  [`${L5}.q4`, () => basinDoc(...Q43, "none")],
  [`${L5}.q4.q4_lake`, () => basinDoc(...CARD, "lake")],
  [`${L5}.q4.q4_shrink`, () => basinDoc(...CARD, "shrink")],
  [`${L5}.q4.q4_salt`, () => basinDoc(...CARD, "salt")],
  [`${L5}.q5`, yard43],
  [`${L5}.q5.q5_same`, () => dishes("same")],
  [`${L5}.q5.q5_sizes`, () => dishes("sizes")],
  [`${L5}.q5.q5_amounts`, () => dishes("amounts")],
  [`${L6}.q4`, () => webDoc(...Q43, "none")],
  [`${L6}.q4.q4_dawn`, () => webDoc(...CARD, "dawn")],
  [`${L6}.q4.q4_morning`, () => webDoc(...CARD, "morning")],
  [`${L6}.q4.q4_noon`, () => webDoc(...CARD, "noon")],
  [`${L7}.q4`, () => bayDoc(...Q43, "none")],
  [`${L7}.q4.q4_snow`, () => bayDoc(...CARD, "snow")],
  [`${L7}.q4.q4_glacier`, () => bayDoc(...CARD, "glacier")],
  [`${L7}.q4.q4_iceberg`, () => bayDoc(...CARD, "iceberg")],
];

const OUTBASE = path.join(os.tmpdir(), "sk067-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/nuoc-doi-dang/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/nuoc-doi-dang") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
// Hai mẫu đã duyệt (samples.mjs, phiên chính 24/11): chép sang tên thật (SVG và JPEG).
if (toRepo && !filter) {
  const ownDir = path.join(REPO, "content/images/own/nuoc-doi-dang");
  for (const [from, to] of [["mau.nhiet-ke", `${L4}.learn.explore.explore_thermometer`], ["mau.nhiet-ke-43", `${L4}.vocab.thermometer`], ["mau.tang-bang-troi", `${L7}.learn.explore.explore_iceberg`]]) {
    copyFileSync(path.join(ownDir, `${from}.jpg`), path.join(ownDir, `${to}.jpg`));
    copyFileSync(path.join(svgDir, `${from}.svg`), path.join(svgDir, `${to}.svg`));
    console.log(from, "->", to);
  }
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
