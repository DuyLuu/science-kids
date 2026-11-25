// SK-068 đợt 2 (designer 24/11): mọi cảnh giấy cắt của Discoverer #10 Sông, hồ và vòng tuần hoàn nước.
// Mỗi hàm trả về phần thân SVG (các lớp giấy, bóng của seaDefs), không chữ, không số, không mũi tên, không nét viền, không gradient.
// Hai cảnh đã duyệt ở đợt 1 (vòng tuần hoàn, lát cắt nước ngầm) chuyển từ samples.mjs sang đây, giữ nguyên hình đã duyệt, chỉ thêm
// tuỳ chọn (hồ nhỏ, vũng nước, bản không dải, nhóm chấm nước sáng, vòng phóng to hạt cát).
import { waveSurface, tree, personBack, SHORE } from "../dai-duong/sea.mjs";
import { sunDisc, sunArc } from "../he-mat-troi/kit.mjs";
import { pine } from "../nuoc-doi-dang/ice.mjs";
import { RV, T, SEA, mix, g, path as P, circle, r2, rng, poly, blob, cycleBand, taperRibbon, cloud, rainCurtain, snowfall, glints, snowMountains, yAt, smoothLine, drop, sampleCurve } from "./river.mjs";

const rect = (W, H, fill, x = 0, y = 0) => `<rect x="${x - 20}" y="${y - 20}" width="${W + 40}" height="${H + 40}" fill="${fill}"/>`;
const ell = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="${fill}"${extra}/>`;
let uid = 0;
const nid = (p) => `${p}${++uid}`;

// ===========================================================================
// Bài 6 · vòng tuần hoàn (đã duyệt 24/11). stage: "all" | 1 bay hơi | 2 mây | 3 mưa, tuyết | 4 sông về biển | "plain" (4:3 câu q4:
// không dải, không mây mưa, mọi chặng nhạt như nhau). Thêm ở đợt 2 theo brief: một hồ nhỏ trên đồng và một vũng nước trên đất
// (cả cảnh), lấp lánh ở khung bay hơi. opts.band = false bỏ dải; opts.muteLand: núi, đồi tô nhạt (ô explore_evaporate).
const BAND = [
  [0.22, 0.735], [0.175, 0.6], [0.21, 0.46], [0.29, 0.395], [0.44, 0.29], [0.6, 0.215], [0.655, 0.245], [0.635, 0.34], [0.655, 0.44],
  [0.64, 0.53], [0.66, 0.6], [0.6, 0.68], [0.5, 0.715], [0.39, 0.695], [0.3, 0.735],
];
const LIT = { 1: [0, 3], 2: [3, 5.5], 3: [5.5, 8], 4: [8, 15] };

export function cycleScene(W, H, stage, opts = {}) {
  const { band = stage !== "plain", muteLand = false, sky: skyFixed = null } = opts;
  const X = (f) => f * W, Y = (f) => f * H;
  const u = Math.min(W, H) / 1024;
  const all = stage === "all";
  const plain = stage === "plain";
  // SK-068 tester vòng 2 lỗi 6: bốn thẻ q4 cùng một màu trời (opts.sky), để không thẻ nào nhận ra được bằng màu nền.
  const sky = skyFixed ?? (stage === 1 ? RV.skySun : stage === 3 ? RV.skyRain : RV.sky);
  let b = rect(W, H, sky);
  if (stage !== 3) {
    const big = stage === 1;
    b += sunDisc({ cx: X(0.235), cy: Y(0.19), r: (big ? 74 : 56) * u, rays: big ? 14 : 12, rayLen: big ? 0.36 : 0.26, gap: 0.1 });
  }
  const mountains = snowMountains({ base: Y(0.7), peaks: [[X(0.92), Y(0.4), X(0.2), 0.3]] }) + snowMountains({ base: Y(0.7), peaks: [[X(0.7), Y(0.33), X(0.3), 0.34]] });
  b += muteLand ? `<g opacity="0.55">${mountains}</g>` : mountains;
  const seaTop = Y(0.655);
  b += g(P(poly([[-20, seaTop], [W + 20, seaTop], [W + 20, H + 20], [-20, H + 20]]), RV.sea), "paperFlat");
  b += g(P(poly([[-20, Y(0.84)], [W + 20, Y(0.84)], [W + 20, H + 20], [-20, H + 20]]), RV.seaDeep), "paperE");
  b += waveSurface({ x0: -20, x1: X(0.5), y: seaTop + 6 * u, len: 70 * u, amp: 4 * u, back: SEA.surface, front: RV.sea, H: seaTop + 30 * u });
  const sparkle = {
    1: [[0.08, 0.71, 64], [0.2, 0.73, 80], [0.32, 0.715, 54], [0.12, 0.79, 70], [0.27, 0.8, 90], [0.4, 0.87, 60], [0.06, 0.88, 56], [0.2, 0.9, 74], [0.34, 0.94, 66], [0.46, 0.96, 40]],
    all: [[0.1, 0.72, 52], [0.25, 0.8, 64], [0.12, 0.9, 50], [0.33, 0.92, 46]],
    plain: [[0.1, 0.72, 52], [0.25, 0.8, 64], [0.12, 0.9, 50], [0.33, 0.92, 46]],
    2: [[0.12, 0.74, 40], [0.3, 0.86, 44]],
    4: [[0.12, 0.74, 40], [0.3, 0.86, 44]],
  }[stage] ?? [];
  b += glints(sparkle.map(([x, y, w]) => [X(x), Y(y), w * u]), stage === 1 ? RV.glint : T.giay, stage === 1 ? 1 : 0.85);
  if (stage === 1) b += glints([[X(0.15), Y(0.76), 30 * u], [X(0.37), Y(0.775), 26 * u], [X(0.27), Y(0.86), 28 * u], [X(0.08), Y(0.83), 24 * u]], T.giay);
  const coast = (dx) => `M${r2(X(0.37) + dx)} ${r2(seaTop - 2)} C${r2(X(0.43) + dx)} ${r2(Y(0.7))} ${r2(X(0.45) + dx)} ${r2(Y(0.8))} ${r2(X(0.52) + dx)} ${r2(Y(0.88))} C${r2(X(0.56) + dx)} ${r2(Y(0.93))} ${r2(X(0.58) + dx)} ${r2(Y(0.98))} ${r2(X(0.6) + dx)} ${H + 20} L${W + 20} ${H + 20} L${W + 20} ${r2(Y(0.64))} C${r2(X(0.8))} ${r2(Y(0.63))} ${r2(X(0.55))} ${r2(Y(0.64))} ${r2(X(0.37) + dx)} ${r2(seaTop - 2)} Z`;
  b += g(P(coast(-16 * u), RV.sand), "paperE");
  b += g(P(coast(0), RV.plain), "paperE");
  const hillD = (cx, cy, w, h) => `M${r2(cx - w / 2)} ${r2(cy)} C${r2(cx - w / 2)} ${r2(cy - h)} ${r2(cx + w / 2)} ${r2(cy - h)} ${r2(cx + w / 2)} ${r2(cy)} Z`;
  const hills = g(P(hillD(X(0.5), Y(0.672), X(0.22), Y(0.07)), RV.grassDeep) + P(hillD(X(0.9), Y(0.665), X(0.26), Y(0.08)), RV.grassDeep), "paperE") + g(P(hillD(X(0.62), Y(0.69), X(0.24), Y(0.06)), RV.grass) + P(hillD(X(0.82), Y(0.69), X(0.22), Y(0.05)), RV.grass), "paperFlat");
  b += muteLand ? `<g opacity="0.7">${hills}</g>` : hills;
  // hồ nhỏ trên đồng và vũng nước trên đất (thêm đợt 2)
  b += g(ell(X(0.8), Y(0.815), X(0.085), Y(0.032), mix(RV.river, T.cham, 0.25)), "paperE") + g(ell(X(0.799), Y(0.811), X(0.081), Y(0.028), RV.river), "paperFlat");
  b += g(ell(X(0.69), Y(0.905), X(0.035), Y(0.011), mix(RV.river, T.cham, 0.2)), "paperFlat") + g(ell(X(0.689), Y(0.903), X(0.032), Y(0.009), RV.river), "paperCut");
  if (stage === 1) b += glints([[X(0.77), Y(0.806), 34 * u], [X(0.83), Y(0.82), 26 * u], [X(0.69), Y(0.902), 20 * u]], RV.glint);
  else if (all || plain) b += glints([[X(0.78), Y(0.808), 28 * u]], T.giay);
  const river = [[X(0.665), Y(0.44)], [X(0.635), Y(0.52)], [X(0.665), Y(0.6)], [X(0.61), Y(0.68)], [X(0.52), Y(0.715)], [X(0.44), Y(0.705)], [X(0.355), Y(0.685)]];
  const riverCol = stage === 4 ? RV.riverBright : RV.river;
  if (stage === 4 || all || plain) {
    const tribs = [
      [[X(0.745), Y(0.43)], [X(0.73), Y(0.5)], [X(0.7), Y(0.56)], [X(0.668), Y(0.6)]],
      [[X(0.6), Y(0.48)], [X(0.615), Y(0.54)], [X(0.64), Y(0.575)]],
    ];
    for (const t of tribs) b += g(P(taperRibbon(t, 5 * u, 11 * u), mix(riverCol, T.cham, 0.25)), "paperE") + g(P(taperRibbon(t, 4 * u, 9 * u), riverCol), "paperFlat");
  }
  const clipId = nid("land");
  b += `<defs><clipPath id="${clipId}"><path d="${coast(-16 * u)}"/><rect x="${r2(X(0.37))}" y="-20" width="${W}" height="${r2(seaTop + 18)}"/></clipPath></defs><g clip-path="url(#${clipId})">`;
  b += g(P(taperRibbon(river, 9 * u, 54 * u), mix(riverCol, T.cham, 0.25)), "paperE");
  b += g(P(taperRibbon(river.map(([x, y]) => [x - 2 * u, y - 3 * u]), 6 * u, 46 * u), riverCol), "paperFlat");
  b += `</g>`;
  if (stage === 4) b += glints([[X(0.625), Y(0.668), 26 * u], [X(0.53), Y(0.708), 30 * u], [X(0.45), Y(0.7), 28 * u], [X(0.657), Y(0.585), 18 * u]], T.giay);
  if (stage === 1) b += glints([[X(0.53), Y(0.708), 30 * u], [X(0.45), Y(0.7), 26 * u]], RV.glint);
  if (all || stage === 2) b += cloud({ cx: X(0.3), cy: Y(0.43), w: X(0.2), seed: 4 });
  if (stage === 2) b += cloud({ cx: X(0.7), cy: Y(0.25), w: X(0.29), seed: 7, puffs: 6 });
  if (plain) b += cloud({ cx: X(0.52), cy: Y(0.22), w: X(0.16), seed: 11, puffs: 4 });
  if (all || stage === 3) {
    b += rainCurtain({ x0: X(0.57), x1: X(0.675), y0: Y(0.285), y1: Y(0.45), n: stage === 3 ? 22 : 16, s: 9 * u, seed: 5 });
    b += snowfall({ x0: X(0.7), x1: X(0.82), y0: Y(0.275), y1: Y(0.33), n: stage === 3 ? 14 : 10, s: 6 * u, seed: 9 });
    b += cloud({ cx: X(0.7), cy: Y(0.25), w: X(stage === 3 ? 0.33 : 0.29), color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 7, puffs: 6 });
  }
  if (stage === 4) b += cloud({ cx: X(0.78), cy: Y(0.16), w: X(0.16), seed: 11, puffs: 4 });
  if (band) b += cycleBand(BAND.map(([x, y]) => [X(x), Y(y)]), { w: 18 * u, lit: all ? null : LIT[stage], opacity: all ? 0.8 : 0.66 });
  return b;
}

// ===========================================================================
// Bài 5 · lát cắt nước ngầm (đã duyệt 24/11), toạ độ khung 1024 vuông. opts:
//   rain: "full" (mây mưa, như mẫu) | "last" (mây nhạt, vài giọt cuối) | "none" (trời quang, có cung Mặt Trời ở góc phải)
//   seep: giọt nước đang thấm trong đất (như mẫu); glintStream: lấp lánh trên suối
//   spot: null | "rain" | "soak" | "deep" | "spring" — nhóm chấm nước sáng gỉ đồng (thẻ q4)
//   zoom: vòng phóng to hạt cát ở góc dưới phải (ô explore_groundwater)
export const GW = {
  S: smoothLine([[-30, 358], [120, 340], [300, 358], [460, 440], [560, 540], [628, 600], [680, 632], [800, 646], [1060, 652]]),
  B: smoothLine([[-30, 770], [200, 758], [420, 724], [560, 680], [650, 648], [710, 676], [820, 720], [1060, 742]]),
};
GW.Wt = smoothLine([[-30, 596], [200, 602], [420, 612], [560, 620], [618, yAt(GW.S, 618) + 6]]);

function spotCluster(pts, s = 11) {
  let halo = "", d = "", hi = "";
  for (const [x, y] of pts) halo += circle(x, y + 2, s * 1.75, T.giay, ` opacity="0.85"`);
  for (const [x, y] of pts) d += drop(x, y, s, T.gi_dong, 0);
  for (const [x, y] of pts) hi += circle(x - s * 0.22, y - s * 0.05, s * 0.2, T.giay);
  return g(halo, "paperCut") + g(d, "paperFlat") + g(hi, "paperCut");
}

export function groundwaterScene(opts = {}) {
  const { rain = "full", seep = true, glintStream = true, spot = null, zoom = false, sunX = 1060 } = opts;
  const W = 1024, H = 1024;
  const { S, B, Wt } = GW;
  let b = rect(W, H, RV.sky);
  const spring = [636, yAt(S, 636)];
  const close = (top, bottom) => poly([...top, ...bottom.slice().reverse()]);
  const below = (line) => [...line, [1060, H + 30], [-30, H + 30]];
  if (rain === "none") b += sunArc({ cx: sunX, cy: -40, r: 150, fromDeg: 100, toDeg: 170, rays: 5, rayLen: 0.28, gap: 0.09 });
  b += g(P(`M-20 460 C120 400 240 370 380 400 C520 430 640 460 760 510 C880 480 980 470 1044 490 L1044 740 L-20 740 Z`, mix(RV.hillFar, RV.sky, 0.45)), "paperFlat");
  b += g(P(poly(below(S)), RV.sandLayer), "paperE");
  const wetZone = poly([...Wt, [656, yAt(S, 656) + 2], [660, yAt(B, 660)], ...B.filter(([x]) => x < 660).reverse()]);
  b += g(P(wetZone, RV.wet), "paperCut");
  const rs = rng(5);
  let dry = "", wet = "";
  for (let i = 0; i < 1400; i++) {
    const x = -10 + rs() * 1050;
    const yTop = yAt(S, x) + 56, yBot = yAt(B, x) - 4;
    if (yBot - yTop < 10) continue;
    const y = yTop + rs() * (yBot - yTop);
    const r = 7 + rs() * 9;
    const pts = [];
    const k = 5 + Math.floor(rs() * 3);
    for (let j = 0; j < k; j++) {
      const a = (Math.PI * 2 * j) / k + rs() * 0.5;
      pts.push([x + Math.cos(a) * r * (0.75 + rs() * 0.35), y + Math.sin(a) * r * (0.6 + rs() * 0.3)]);
    }
    const isWet = x < 656 && y > yAt(Wt, Math.min(x, 618)) + 4;
    if (isWet) wet += P(poly(pts), RV.wetGrain);
    else dry += P(poly(pts), i % 3 ? RV.grain : RV.grainLight);
  }
  b += g(dry, "paperCut") + g(wet, "paperCut");
  b += g(P(poly(below(B)), RV.bedrock), "paperE");
  const rb = rng(8);
  let slabs = "";
  for (let i = 0; i < 16; i++) {
    const x = rb() * 1024, y = yAt(B, x) + 50 + rb() * (H - yAt(B, x) - 60), r = 24 + rb() * 34;
    slabs += P(blob([[x - r, y], [x - r * 0.3, y - r * 0.45], [x + r * 0.6, y - r * 0.4], [x + r, y + r * 0.1], [x + r * 0.2, y + r * 0.45], [x - r * 0.7, y + r * 0.35]]), i % 2 ? RV.bedrockLight : mix(RV.bedrock, RV.bedrockDeep, 0.35));
  }
  b += g(slabs, "paperCut");
  const crack = (pts, w) => P(taperRibbon(pts, w, w * 0.25, 10), RV.wet);
  b += g(crack([[150, 763], [170, 818], [150, 860], [178, 910]], 12) + crack([[360, 730], [345, 790], [372, 842]], 11) + crack([[520, 690], [540, 744], [522, 800], [548, 850]], 10), "paperCut");
  const thick = (x) => (x < 550 ? 56 : x < 605 ? 56 * (1 - (x - 550) / 55) : x < 690 ? 0 : Math.min(40, (x - 690) * 0.8));
  b += g(P(close(S, S.map(([x, y]) => [x, y + thick(x)])), RV.topsoil), "paperE");
  let roots = "";
  for (const x of [40, 110, 190, 270, 350, 430, 760, 860, 960]) {
    const y = yAt(S, x);
    roots += P(taperRibbon([[x, y + 4], [x + 4, y + 22], [x - 3, y + 40]], 5, 1.5, 8), RV.root);
  }
  b += g(roots, "paperCut");
  if (seep) {
    let drops = "";
    const rd = rng(21);
    for (let i = 0; i < 22; i++) {
      const x = 60 + rd() * 360;
      const y0 = yAt(S, x) + 14, y1 = yAt(Wt, x) - 14;
      drops += drop(x, y0 + rd() * (y1 - y0), 7.5, RV.wet, 0);
    }
    b += g(drops, "paperFlat");
  }
  const grassStrip = (x0, x1) => {
    const top = [], bot = [];
    for (let x = x0; x <= x1; x += 14) {
      const y = yAt(S, x);
      top.push([x, y - (Math.round(x / 14) % 2 ? 16 : 5)]);
      bot.push([x, y + 6]);
    }
    return poly([...top, ...bot.reverse()]);
  };
  b += g(P(grassStrip(-20, 596), RV.grassDeep) + P(grassStrip(700, 1050), RV.grassDeep), "paperFlat");
  b += tree({ x: 520, y: yAt(S, 520) + 4, s: 44 }) + tree({ x: 230, y: yAt(S, 230) + 4, s: 34 });
  const [sx] = spring;
  const topE = [], botE = [];
  for (let x = sx - 6; x <= 1050; x += 12) {
    const k = Math.min(1, (x - sx + 6) / 90);
    topE.push([x, yAt(S, x) - 3 - 2 * k]);
    botE.push([x, yAt(S, x) + 8 + 16 * k]);
  }
  const head = [[sx - 18, yAt(S, sx - 18) + 2], [sx - 14, yAt(S, sx - 14) - 8]];
  const outflow = poly([...head.reverse(), ...topE, ...botE.reverse(), [sx - 16, yAt(S, sx - 16) + 12]]);
  b += g(P(outflow, mix(RV.wet, T.cham, 0.22)), "paperE");
  b += g(P(outflow, RV.wet, ` transform="translate(-1 -3)"`), "paperFlat");
  if (glintStream) b += glints([[sx + 110, yAt(S, sx + 110) + 8, 40], [sx + 230, yAt(S, sx + 230) + 9, 52], [sx + 340, yAt(S, sx + 340) + 9, 44]], T.giay);
  for (const [x, y, r] of [[sx - 34, yAt(S, sx - 34) + 2, 15], [sx + 70, yAt(S, sx + 70) - 4, 12], [sx + 170, yAt(S, sx + 170) - 4, 14]]) {
    const pb = (dx, dy) => blob([[x - r + dx, y + dy], [x - r * 0.4 + dx, y - r * 0.7 + dy], [x + r * 0.6 + dx, y - r * 0.6 + dy], [x + r + dx, y + dy], [x + dx, y + r * 0.4 + dy]]);
    b += g(P(pb(1, 4), RV.bedrockDeep), "paperE") + g(P(pb(0, 0), RV.bedrockLight), "paperFlat");
  }
  let fern = "";
  for (const [x, y, s, dir] of [[sx - 58, yAt(S, sx - 58) + 2, 1, -1], [sx + 96, yAt(S, sx + 96) - 2, 0.8, 1]]) {
    for (const [len, ang] of [[40, -110], [46, -80], [36, -55], [34, -135]]) {
      const a = ((ang + (dir > 0 ? 0 : 10)) * Math.PI) / 180;
      fern += P(taperRibbon([[x, y], [x + Math.cos(a) * len * s * 0.5 + dir * 4, y + Math.sin(a) * len * s * 0.5], [x + Math.cos(a) * len * s, y + Math.sin(a) * len * s]], 9 * s, 2, 8), RV.grassDeep);
    }
  }
  b += g(fern, "paperFlat");
  if (rain === "full") {
    b += rainCurtain({ x0: 185, x1: 440, y0: 272, y1: 334, n: 18, s: 9, seed: 13, slant: 0.12 });
    b += cloud({ cx: 305, cy: 262, w: 290, color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 15, puffs: 6 });
  } else if (rain === "last") {
    b += rainCurtain({ x0: 220, x1: 400, y0: 262, y1: 320, n: 5, s: 8, seed: 17, slant: 0.12 });
    b += cloud({ cx: 305, cy: 252, w: 250, color: mix(RV.rainCloud, T.giay, 0.45), deep: mix(RV.rainCloudDeep, T.giay, 0.4), seed: 15, puffs: 6 });
  }
  // nhóm chấm nước sáng (thẻ q4): cùng một nhóm, đổi chỗ theo thẻ
  const on = (xs, dys) => xs.map((x, i) => [x, yAt(S, x) + dys[i]]);
  const spots = {
    rain: on([305, 340, 375, 410, 322, 392], [-14, -12, -10, -8, -34, -30]),
    soak: on([305, 340, 375, 410, 322, 392], [20, 22, 24, 26, 40, 42]),
    deep: [[190, 660], [228, 672], [266, 662], [304, 676], [212, 700], [252, 706], [292, 702]],
    spring: [[628, 594], [648, 606], [668, 616], [690, 628], [712, 640], [646, 584]],
  }[spot];
  // SK-068 tester vòng 2: giọt to hơn, quầng sáng đậm hơn để đọc được ở ô 101 px (nhóm giãn ra quanh tâm cũ).
  if (spots) {
    const cx = spots.reduce((a, [x]) => a + x, 0) / spots.length, cy = spots.reduce((a, [, y]) => a + y, 0) / spots.length;
    let pts = spots.map(([x, y]) => [cx + (x - cx) * 1.45, cy + (y - cy) * 1.45]);
    const over = Math.max(...pts.map(([x]) => x)) + 21 * 1.75 + 8 - 768; // thẻ dọc chỉ lấy x 0–768 của cảnh 1024
    if (over > 0) pts = pts.map(([x, y]) => [x - over, y - over * 0.45]);
    b += spotCluster(pts, 21);
  }
  if (zoom) {
    // vòng phóng to: đĩa giấy nổi (bóng nhấc), trong là vài hạt cát tròn sát nhau, nước gỉ đồng lấp khe giữa các hạt; một đĩa
    // giấy mờ nhỏ đánh dấu chỗ được phóng to trong lớp cát ngấm nước. Mép là mép giấy, không nét.
    const [cx, cy, R] = [712, 792, 128];
    b += g(circle(330, 668, 34, T.giay, ` opacity="0.45"`), "paperFlat");
    const id = nid("zoom");
    b += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R - 10}"/></clipPath></defs>`;
    b += g(circle(cx, cy, R, T.giay), "paperLift");
    let inner = circle(cx, cy, R - 10, RV.wet);
    const rz = rng(31);
    const grains = [];
    for (let i = 0; i < 400 && grains.length < 22; i++) {
      const x = cx - R + rz() * 2 * R, y = cy - R + rz() * 2 * R, r = 26 + rz() * 14;
      if (grains.some(([gx, gy, gr]) => Math.hypot(gx - x, gy - y) < (gr + r) * 0.97)) continue;
      grains.push([x, y, r]);
    }
    let gs = "", ghi = "";
    for (const [x, y, r] of grains) {
      gs += P(blob([[x - r, y], [x - r * 0.5, y - r * 0.85], [x + r * 0.5, y - r * 0.9], [x + r, y - r * 0.05], [x + r * 0.45, y + r * 0.88], [x - r * 0.55, y + r * 0.82]]), RV.wetGrain);
      ghi += circle(x - r * 0.3, y - r * 0.35, r * 0.18, mix(RV.wetGrain, T.giay, 0.45));
    }
    inner += g(gs, "paperFlat") + g(ghi, "paperCut");
    b += `<g clip-path="url(#${id})">${inner}</g>`;
  }
  return b;
}

// ===========================================================================
// Bài 1 · đường đi của dòng sông (q4 4:3 và bốn thẻ dọc). Cùng bộ màu, cùng dãy núi tuyết (to ở thẻ nguồn, nhỏ dần, mờ ở đồng bằng),
// dòng nước gỉ đồng. kind: "peak" | "source" | "streams" | "plain" | "mouth".
export function riverJourney(W, H, kind) {
  const u = Math.min(W, H) / 768;
  const X = (f) => f * W, Y = (f) => f * H;
  let b = rect(W, H, RV.sky);
  const water = RV.river, waterDeep = mix(RV.river, T.cham, 0.25);
  const stream = (pts, w0, w1) => g(P(taperRibbon(pts, w0 * 1.25, w1 * 1.15), waterDeep), "paperE") + g(P(taperRibbon(pts.map(([x, y]) => [x - 1.5 * u, y - 2.5 * u]), w0, w1), water), "paperFlat");
  if (kind === "peak") {
    b += cloud({ cx: X(0.2), cy: Y(0.24), w: X(0.2), seed: 3, puffs: 4 }) + cloud({ cx: X(0.84), cy: Y(0.3), w: X(0.17), seed: 5, puffs: 4 });
    b += snowMountains({ base: Y(1.02), peaks: [[X(0.2), Y(0.58), X(0.28), 0.32], [X(0.86), Y(0.55), X(0.26), 0.33]] });
    b += snowMountains({ base: Y(1.04), peaks: [[X(0.52), Y(0.2), X(0.42), 0.42]] });
    b += cloud({ cx: X(0.66), cy: Y(0.5), w: X(0.22), seed: 9, puffs: 5 });
    return b;
  }
  if (kind === "source") {
    // sườn núi gần: bãi tuyết trên, sườn đá xám dưới; suối mảnh bắt đầu từ chân bãi tuyết, len giữa đá
    b += snowMountains({ base: Y(0.62), peaks: [[X(0.5), Y(0.1), X(0.62), 0.5]] });
    b += g(P(`M-20 ${r2(Y(0.42))} C${r2(X(0.3))} ${r2(Y(0.4))} ${r2(X(0.7))} ${r2(Y(0.44))} ${W + 20} ${r2(Y(0.41))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.snow), "paperE");
    b += g(P(`M-20 ${r2(Y(0.47))} C${r2(X(0.25))} ${r2(Y(0.5))} ${r2(X(0.35))} ${r2(Y(0.47))} ${r2(X(0.5))} ${r2(Y(0.5))} C${r2(X(0.62))} ${r2(Y(0.53))} ${r2(X(0.8))} ${r2(Y(0.48))} ${W + 20} ${r2(Y(0.5))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.snowShade), "paperFlat");
    b += g(P(`M-20 ${r2(Y(0.54))} C${r2(X(0.2))} ${r2(Y(0.52))} ${r2(X(0.38))} ${r2(Y(0.56))} ${r2(X(0.5))} ${r2(Y(0.54))} C${r2(X(0.66))} ${r2(Y(0.52))} ${r2(X(0.84))} ${r2(Y(0.57))} ${W + 20} ${r2(Y(0.55))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(SHORE.rock, T.giay_lom, 0.35)), "paperE");
    b += g(P(`M-20 ${r2(Y(0.8))} C${r2(X(0.3))} ${r2(Y(0.78))} ${r2(X(0.7))} ${r2(Y(0.82))} ${W + 20} ${r2(Y(0.79))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(SHORE.rock, T.giay_lom, 0.15)), "paperFlat");
    b += stream([[X(0.5), Y(0.545)], [X(0.47), Y(0.62)], [X(0.54), Y(0.7)], [X(0.46), Y(0.8)], [X(0.52), Y(0.9)], [X(0.48), Y(1.02)]], 5 * u, 22 * u);
    const rs = rng(4);
    let rocks = "", rocksHi = "";
    for (let i = 0; i < 14; i++) {
      const x = X(0.06 + rs() * 0.88), y = Y(0.6 + rs() * 0.38), r = (14 + rs() * 22) * u;
      if (Math.abs(x - X(0.5)) < 60 * u) continue;
      const pb = (dx, dy) => blob([[x - r + dx, y + dy], [x - r * 0.4 + dx, y - r * 0.7 + dy], [x + r * 0.6 + dx, y - r * 0.6 + dy], [x + r + dx, y + dy], [x + dx, y + r * 0.4 + dy]]);
      rocks += P(pb(1, 5 * u), SHORE.rockDeep);
      rocksHi += P(pb(0, 0), mix(SHORE.rock, T.giay_lom, 0.25));
    }
    b += g(rocks, "paperE") + g(rocksHi, "paperFlat");
    return b;
  }
  if (kind === "streams") {
    // chân núi có rừng: hai suối từ hai bên chảy xuống, gặp nhau thành một dòng to hơn
    b += snowMountains({ base: Y(0.36), peaks: [[X(0.3), Y(0.08), X(0.36), 0.34], [X(0.8), Y(0.13), X(0.3), 0.32]] });
    b += g(P(`M-20 ${r2(Y(0.33))} C${r2(X(0.3))} ${r2(Y(0.3))} ${r2(X(0.7))} ${r2(Y(0.34))} ${W + 20} ${r2(Y(0.31))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grassDeep), "paperE");
    b += g(P(`M-20 ${r2(Y(0.5))} C${r2(X(0.3))} ${r2(Y(0.47))} ${r2(X(0.7))} ${r2(Y(0.52))} ${W + 20} ${r2(Y(0.49))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grass), "paperE");
    b += stream([[X(0.08), Y(0.34)], [X(0.2), Y(0.44)], [X(0.3), Y(0.52)], [X(0.4), Y(0.62)], [X(0.5), Y(0.68)]], 5 * u, 16 * u);
    b += stream([[X(0.92), Y(0.33)], [X(0.82), Y(0.42)], [X(0.72), Y(0.5)], [X(0.62), Y(0.6)], [X(0.52), Y(0.68)]], 5 * u, 16 * u);
    b += stream([[X(0.5), Y(0.67)], [X(0.47), Y(0.78)], [X(0.53), Y(0.9)], [X(0.49), Y(1.03)]], 26 * u, 40 * u);
    const rs = rng(7);
    let trees = "";
    const spots = [];
    for (let i = 0; i < 60 && spots.length < 16; i++) {
      const x = X(0.04 + rs() * 0.92), y = Y(0.36 + rs() * 0.6);
      if (Math.abs(x - X(0.5)) < 50 * u && y > Y(0.64)) continue;
      const d1 = Math.abs((y - Y(0.34)) - (x - X(0.08)) * (Y(0.34) / X(0.42))), d2 = Math.abs((y - Y(0.33)) + (x - X(0.92)) * (Y(0.35) / X(0.4)));
      if (d1 < 50 * u || d2 < 50 * u) continue;
      spots.push([x, y]);
    }
    spots.sort((a, c) => a[1] - c[1]);
    for (const [x, y] of spots) trees += pine({ x, y, h: (80 + (y / H) * 110) * u });
    b += trees;
    return b;
  }
  if (kind === "plain") {
    b += g(P(`M-20 ${r2(Y(0.2))} L${r2(X(0.15))} ${r2(Y(0.12))} L${r2(X(0.3))} ${r2(Y(0.18))} L${r2(X(0.48))} ${r2(Y(0.09))} L${r2(X(0.66))} ${r2(Y(0.17))} L${r2(X(0.82))} ${r2(Y(0.11))} L${W + 20} ${r2(Y(0.19))} L${W + 20} ${r2(Y(0.3))} L-20 ${r2(Y(0.3))} Z`, mix(RV.mountain, RV.sky, 0.6)), "paperFlat");
    b += g(P(`M-20 ${r2(Y(0.24))} C${r2(X(0.3))} ${r2(Y(0.22))} ${r2(X(0.7))} ${r2(Y(0.25))} ${W + 20} ${r2(Y(0.23))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(RV.plain, RV.sky, 0.25)), "paperE");
    b += g(P(`M-20 ${r2(Y(0.4))} C${r2(X(0.3))} ${r2(Y(0.38))} ${r2(X(0.7))} ${r2(Y(0.41))} ${W + 20} ${r2(Y(0.39))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.plain), "paperFlat");
    b += stream([[X(0.52), Y(0.24)], [X(0.4), Y(0.3)], [X(0.62), Y(0.38)], [X(0.3), Y(0.5)], [X(0.72), Y(0.68)], [X(0.4), Y(0.86)], [X(0.55), Y(1.04)]], 10 * u, 92 * u);
    let tr = "";
    for (const [x, y, s] of [[0.12, 0.44, 22], [0.86, 0.5, 24], [0.9, 0.78, 30], [0.14, 0.72, 28], [0.2, 0.33, 16], [0.82, 0.32, 16]]) tr += tree({ x: X(x), y: Y(y), s: s * u });
    b += tr;
    return b;
  }
  // mouth: sông nâu đổ ra biển chàm, chỗ hai màu nước gặp nhau loang ra (các lớp giấy trong mờ), bờ cát hai bên
  b += g(P(poly([[-20, Y(0.5)], [W + 20, Y(0.5)], [W + 20, H + 20], [-20, H + 20]]), mix(T.cham, T.giay, 0.3)), "paperFlat");
  b += g(P(poly([[-20, Y(0.74)], [W + 20, Y(0.74)], [W + 20, H + 20], [-20, H + 20]]), mix(T.cham, T.giay, 0.12)), "paperE");
  b += waveSurface({ x0: -20, x1: W + 20, y: Y(0.5) + 4 * u, len: 70 * u, amp: 4 * u, back: SEA.surface, front: mix(T.cham, T.giay, 0.3), H: Y(0.5) + 26 * u });
  const brown = mix(T.nau_dat, T.giay_lom, 0.3), brownDeep = mix(T.nau_dat, T.muc_bong, 0.15);
  // vệt nước nâu loang ra biển: ba lớp trong mờ, nhạt dần ra xa
  b += g(P(blob([[X(0.5), Y(0.5)], [X(0.8), Y(0.6)], [X(0.85), Y(0.78)], [X(0.5), Y(0.86)], [X(0.15), Y(0.78)], [X(0.2), Y(0.6)]]), brown, ` opacity="0.32"`), "paperCut");
  b += g(P(blob([[X(0.5), Y(0.5)], [X(0.7), Y(0.57)], [X(0.72), Y(0.69)], [X(0.5), Y(0.74)], [X(0.28), Y(0.69)], [X(0.3), Y(0.57)]]), brown, ` opacity="0.5"`), "paperCut");
  b += g(P(blob([[X(0.5), Y(0.5)], [X(0.61), Y(0.54)], [X(0.6), Y(0.61)], [X(0.5), Y(0.64)], [X(0.4), Y(0.61)], [X(0.39), Y(0.54)]]), brown, ` opacity="0.75"`), "paperCut");
  // đất liền phía trên (một mảnh), bờ cát dọc mép biển
  const shore = (dy) => `M-20 -20 L${W + 20} -20 L${W + 20} ${r2(Y(0.5) + dy)} C${r2(X(0.75))} ${r2(Y(0.53) + dy)} ${r2(X(0.62))} ${r2(Y(0.52) + dy)} ${r2(X(0.5))} ${r2(Y(0.52) + dy)} C${r2(X(0.38))} ${r2(Y(0.52) + dy)} ${r2(X(0.22))} ${r2(Y(0.53) + dy)} -20 ${r2(Y(0.5) + dy)} Z`;
  b += g(P(shore(12 * u), RV.sand), "paperE");
  b += g(P(shore(0), RV.grass), "paperE");
  const rv = [[X(0.56), -20], [X(0.42), Y(0.14)], [X(0.58), Y(0.32)], [X(0.5), Y(0.53)]];
  b += g(P(taperRibbon(rv, 70 * u, 210 * u), brownDeep), "paperE");
  b += g(P(taperRibbon(rv.map(([x, y]) => [x, y - 3 * u]), 62 * u, 198 * u), brown), "paperFlat");
  b += glints([[X(0.45), Y(0.14), 40 * u], [X(0.56), Y(0.3), 50 * u], [X(0.5), Y(0.45), 60 * u]], mix(brown, T.giay, 0.45));
  let tr = "";
  for (const [x, y, s] of [[0.12, 0.2, 26], [0.25, 0.36, 22], [0.84, 0.18, 26], [0.76, 0.38, 22], [0.1, 0.42, 18]]) tr += tree({ x: X(x), y: Y(y), s: s * u });
  b += tr;
  return b;
}

// ===========================================================================
// Bài 2 · lát cắt thác (explore_steps): đá cứng sẫm nằm trên, mép nhô ra như mái hiên; đá mềm nhạt bên dưới bị khoét lõm; nước
// gỉ đồng đổ từ mép đá cứng xuống hõm nước chàm sâu; vài hòn đá vỡ dưới hõm. Khung 1024 vuông.
export function waterfallSteps() {
  const W = 1024, H = 1024;
  let b = rect(W, H, RV.sky);
  b += g(P(`M-20 300 C160 250 300 270 420 290 C560 250 760 240 1044 280 L1044 600 L-20 600 Z`, mix(RV.hillFar, RV.sky, 0.4)), "paperFlat");
  const hard = mix(T.nau_dat, T.muc_bong, 0.35), hardTop = mix(T.nau_dat, T.muc_bong, 0.15);
  const soft = mix(T.giay_lom, T.vang_hoe_light, 0.25), softDeep = mix(T.giay_lom_deep, T.vang_hoe_light, 0.2);
  const lip = 560; // mép đá cứng (x)
  // tầng dưới hạ lưu: bờ đất phải, lòng suối thấp
  b += g(P(`M${lip - 40} 760 L1044 740 L1044 1044 L${lip - 40} 1044 Z`, mix(SHORE.rock, T.giay_lom, 0.3)), "paperE");
  // đá mềm: khối nhạt bên trái, mặt phải bị khoét lõm vào dưới mái đá cứng
  b += g(P(`M-20 470 L${lip - 70} 470 C${lip - 150} 560 ${lip - 175} 660 ${lip - 120} 780 L${lip - 90} 860 L-20 880 Z`, soft), "paperE");
  // vân đá mềm (lớp mỏng)
  let bands = "";
  for (const [y, c] of [[540, softDeep], [610, mix(soft, T.giay, 0.3)], [690, softDeep], [770, mix(soft, T.giay, 0.3)]]) bands += P(`M-20 ${y} C120 ${y - 6} 240 ${y + 6} ${lip - 140 - (y - 470) * 0.05} ${y} L${lip - 140 - (y - 470) * 0.05} ${y + 14} C240 ${y + 20} 120 ${y + 8} -20 ${y + 14} Z`, c, ` opacity="0.7"`);
  b += g(bands, "paperCut");
  // hốc tối dưới mái đá cứng (chỗ đá mềm bị khoét), sau màn thác
  b += g(P(`M${lip - 70} 470 C${lip - 150} 560 ${lip - 175} 660 ${lip - 120} 780 L${lip + 80} 792 L${lip + 60} 520 L${lip + 10} 470 Z`, mix(SHORE.rockDeep, T.muc_bong, 0.35)), "paperFlat");
  // đá dưới cùng (nền) dưới hõm
  b += g(P(`M-20 860 L${lip - 90} 850 C${lip + 40} 900 ${lip + 220} 900 ${lip + 300} 860 L1044 860 L1044 1044 L-20 1044 Z`, mix(SHORE.rock, T.giay_lom, 0.2)), "paperE");
  // hõm nước chàm sâu dưới chân thác
  b += g(P(`M${lip - 120} 790 C${lip - 80} 900 ${lip + 200} 920 ${lip + 300} 800 L${lip + 300} 790 Z`, T.cham), "paperDeep");
  b += g(P(`M${lip - 120} 790 L${lip + 300} 790 L${lip + 300} 812 L${lip - 120} 812 Z`, mix(T.cham, T.gi_dong, 0.5)), "paperCut");
  // đá vỡ dưới hõm
  for (const [x, y, r] of [[lip + 40, 870, 30], [lip + 120, 878, 24], [lip - 40, 866, 22]]) b += g(P(blob([[x - r, y], [x - r * 0.4, y - r * 0.7], [x + r * 0.6, y - r * 0.6], [x + r, y], [x, y + r * 0.4]]), hard), "paperDeep");
  // dòng suối hạ lưu chảy sang phải
  b += g(P(`M${lip + 300} 786 L1044 774 L1044 800 L${lip + 300} 812 Z`, RV.river), "paperFlat");
  // đá cứng: khối sẫm trên, mép nhô ra quá mặt đá mềm
  b += g(P(`M-20 360 L${lip} 370 L${lip + 6} 400 L${lip - 20} 470 L-20 480 Z`, hard), "paperE");
  b += g(P(`M-20 360 L${lip} 370 L${lip + 4} 384 L-20 376 Z`, hardTop), "paperFlat");
  // sông trên mặt đá cứng, cỏ hai bên mép trên
  b += g(P(`M-20 350 L${lip + 2} 358 L${lip + 6} 372 L-20 366 Z`, RV.river), "paperFlat");
  b += g(P(`M-20 340 C100 330 200 344 300 338 L300 352 L-20 352 Z`, RV.grassDeep), "paperFlat");
  // màn thác: dải nước gỉ đồng từ mép đá cứng xuống mặt hõm, vài vệt sáng, bọt ở chân
  b += g(P(`M${lip - 6} 362 C${lip + 30} 380 ${lip + 46} 440 ${lip + 56} 520 L${lip + 70} 790 L${lip + 150} 790 L${lip + 120} 520 C${lip + 104} 430 ${lip + 70} 372 ${lip + 6} 360 Z`, RV.river, ` opacity="0.92"`), "paperFlat");
  let streaks = "";
  for (const [x0, x1] of [[lip + 20, lip + 80], [lip + 40, lip + 104], [lip + 56, lip + 124]]) streaks += P(taperRibbon([[x0, 380], [x0 + 20, 500], [x1, 780]], 3, 7, 10), T.giay, ` opacity="0.8"`);
  b += g(streaks, "paperCut");
  let foam = "";
  const rf = rng(3);
  for (let i = 0; i < 14; i++) foam += circle(lip + 60 + rf() * 110, 786 + rf() * 16, 8 + rf() * 10, T.giay);
  b += g(foam, "paperFlat");
  return b;
}

// Người lớn và bạn nhỏ nắm tay, đứng từ phía sau (bài 2 thác, bài 4 hồ).
function grownUpPair(x, y, s = 1) {
  const A = { x, y, h: 360 * s }, C = { x: x + 170 * s, y: y + 8 * s, h: 250 * s };
  const hand = [x + 84 * s, y - 168 * s];
  return personBack({ ...A, shirt: T.gi_dong, pants: SHORE.pantsA, skin: SHORE.skinA, reach: hand, reachSide: 1 }) + personBack({ ...C, shirt: T.do_son, pants: SHORE.pantsC, skin: SHORE.skinC, kid: true, reach: [hand[0] + 6, hand[1] + 4], reachSide: -1 });
}

export function waterfallGrownUp() {
  const W = 1024, H = 1024;
  let b = rect(W, H, RV.sky);
  b += g(P(`M-20 300 C200 250 400 290 600 260 C800 230 900 270 1044 260 L1044 700 L-20 700 Z`, mix(RV.hillFar, RV.sky, 0.3)), "paperFlat");
  // vách đá tự nhiên ở xa: mép trên gồ ghề có rừng, mặt vách có gờ và khe; sông chảy tới mép vách rồi đổ xuống thành thác, hõm nước dưới chân
  const cliff = mix(SHORE.rock, T.nau_dat, 0.25), cliffDeep = mix(SHORE.rockDeep, T.nau_dat, 0.2);
  const topEdge = [[-20, 300], [80, 290], [170, 316], [240, 302], [320, 330], [400, 318], [470, 340], [560, 340], [620, 352], [700, 366], [780, 356], [860, 380], [940, 372], [1044, 396]];
  b += g(P(poly([...topEdge, [1044, 640], [-20, 640]]), cliff), "paperE");
  let ledges = "";
  for (const [x, y, w] of [[200, 430, 120], [330, 470, 90], [660, 420, 110], [760, 480, 120], [250, 520, 80], [700, 540, 90]]) ledges += P(poly([[x - w / 2, y], [x + w / 2, y - 6], [x + w / 2 + 6, y + 12], [x - w / 2 - 4, y + 14]]), cliffDeep, ` opacity="0.7"`);
  for (const [x, y0, y1] of [[260, 380, 560], [390, 370, 590], [690, 360, 580], [840, 380, 570]]) ledges += P(taperRibbon([[x, y0], [x + 8, (y0 + y1) / 2], [x - 4, y1]], 8, 3, 8), cliffDeep, ` opacity="0.6"`);
  b += g(ledges, "paperCut");
  // rừng trên mép vách
  let crown = "", crownHi = "";
  const rc = rng(41);
  for (let x = -10; x <= 1050; x += 30 + rc() * 40) {
    if (x > 445 && x < 590) continue;
    const r = 18 + rc() * 26, y = yAt(topEdge, x) - r * 0.3 - rc() * 10;
    crown += circle(x, y, r, RV.grassDeep);
    crownHi += circle(x - r * 0.2, y - r * 0.2, r * 0.72, RV.grass);
  }
  b += g(crown, "paperE") + g(crownHi, "paperFlat");
  // sông trên đỉnh vách, thác đổ xuống
  b += g(P(poly([[490, 300], [550, 300], [566, 342], [474, 342]]), RV.river), "paperFlat");
  b += g(P(`M476 340 L564 340 C572 420 586 500 594 580 L446 580 C456 500 466 420 476 340 Z`, RV.river, ` opacity="0.95"`), "paperFlat");
  let streaks = "";
  for (const x of [488, 508, 530, 552]) streaks += P(taperRibbon([[x, 348], [x - 2, 460], [x - 4 + (x - 520) * 0.4, 576]], 3, 5, 8), T.giay, ` opacity="0.8"`);
  b += g(streaks, "paperCut");
  b += g(ell(520, 606, 210, 38, T.cham), "paperDeep") + g(ell(520, 600, 200, 28, mix(T.cham, T.gi_dong, 0.45)), "paperCut");
  let foam = "";
  for (const [x, w] of [[470, 30], [520, 38], [570, 30]]) foam += ell(x, 584, w, 10, T.giay);
  b += g(foam, "paperFlat");
  for (const [x, y, r] of [[300, 610, 26], [740, 612, 30], [360, 626, 18]]) b += g(P(blob([[x - r, y], [x - r * 0.4, y - r * 0.7], [x + r * 0.6, y - r * 0.6], [x + r, y], [x, y + r * 0.4]]), cliffDeep), "paperE");
  // bãi cỏ và rừng hai bên, lối đi đất ở tiền cảnh, xa mép nước
  b += g(P(`M-20 640 C200 620 800 650 1044 630 L1044 1044 L-20 1044 Z`, RV.grass), "paperE");
  for (const [x, y, s] of [[70, 660, 46], [170, 650, 38], [880, 660, 44], [970, 670, 40], [110, 740, 36], [930, 760, 34]]) b += tree({ x, y, s });
  b += g(P(`M250 1044 C320 910 420 820 470 740 L560 740 C600 820 720 910 820 1044 Z`, mix(T.giay_lom, T.nau_dat, 0.25)), "paperE");
  b += grownUpPair(460, 960, 0.95);
  return b;
}

// Bài 2 · vách đá nhiều lớp (q4 4:3) và hẻm núi sâu dần (ba thẻ dọc).
const STRATA = [mix(T.nau_dat, T.vang_hoe_light, 0.35), mix(T.do_son, T.giay_lom, 0.55), mix(T.vang_hoe, T.giay_lom, 0.45), mix(T.nau_dat, T.giay_lom, 0.2), mix(T.do_son, T.nau_dat, 0.45), mix(T.giay_lom_deep, T.vang_hoe_light, 0.3), mix(T.nau_dat, T.muc_bong, 0.2)];

export function layeredWall(W, H) {
  let b = rect(W, H, RV.sky);
  const n = STRATA.length;
  const top = H * 0.12;
  const rs = rng(12);
  for (let i = 0; i < n; i++) {
    const y = top + ((H - top) * i) / n;
    let d = `M-20 ${r2(y)}`;
    for (let x = 0; x <= W + 40; x += 64) d += ` L${x} ${r2(y + (rs() - 0.5) * 14)}`;
    d += ` L${W + 20} ${H + 20} L-20 ${H + 20} Z`;
    b += g(P(d, STRATA[i]), i === 0 ? "paperE" : "paperE");
  }
  // mặt cỏ trên đỉnh vách, vài khe nứt dọc (mảnh giấy hẹp sẫm), vài mỏm đá
  b += g(P(`M-20 ${r2(top - 10)} C${r2(W * 0.3)} ${r2(top - 24)} ${r2(W * 0.7)} ${r2(top + 4)} ${W + 20} ${r2(top - 14)} L${W + 20} ${r2(top + 12)} L-20 ${r2(top + 12)} Z`, RV.grassDeep), "paperFlat");
  let cr = "";
  for (const [x, y0, y1] of [[0.22, 0.3, 0.62], [0.58, 0.45, 0.85], [0.8, 0.2, 0.5], [0.4, 0.66, 0.98]]) cr += P(taperRibbon([[W * x, H * y0], [W * x + 10, H * (y0 + y1) / 2], [W * x - 6, H * y1]], 7, 2, 8), mix(T.muc_bong, T.nau_dat, 0.3), ` opacity="0.6"`);
  b += g(cr, "paperCut");
  return b;
}

export function canyonCard(W, H, depth) {
  // depth: 0 nông (sông trên mặt cao nguyên), 1 thung lũng (2–3 lớp lộ ra), 2 hẻm rất sâu (nhiều lớp)
  let b = rect(W, H, RV.sky);
  b += cloud({ cx: W * 0.26, cy: H * 0.14, w: W * 0.26, seed: 3, puffs: 4 });
  const top = H * 0.34, bottom = H * 1.02;
  const n = STRATA.length;
  const floorY = [top + 24, top + (bottom - top) * 0.36, top + (bottom - top) * 0.82][depth];
  const halfTop = [W * 0.1, W * 0.24, W * 0.34][depth], halfBot = [W * 0.08, W * 0.1, W * 0.06][depth];
  const cx = W * 0.5;
  // cao nguyên: các lớp đá nằm ngang, mặt trên cỏ khô
  for (let i = 0; i < n; i++) {
    const y = top + ((bottom - top) * i) / n;
    b += g(P(poly([[-20, y], [W + 20, y], [W + 20, H + 20], [-20, H + 20]]), STRATA[i]), "paperE");
  }
  b += g(P(poly([[-20, top - 14], [W + 20, top - 14], [W + 20, top + 6], [-20, top + 6]]), mix(RV.plain, T.vang_hoe_light, 0.3)), "paperFlat");
  // rãnh hẻm: khoét theo hình chữ V bậc thang; bên trong là "vách phía sau" (các lớp tối hơn) và sông dưới đáy
  const steps = 6;
  const left = [], right = [];
  for (let k = 0; k <= steps; k++) {
    const t = k / steps, y = top + (floorY - top) * t;
    const hw = halfTop + (halfBot - halfTop) * Math.pow(t, 0.8);
    left.push([cx - hw - (k % 2) * 6, y], [cx - hw, y + (floorY - top) / steps * 0.6]);
    right.push([cx + hw + (k % 2) * 6, y], [cx + hw, y + (floorY - top) / steps * 0.6]);
  }
  const notch = poly([[cx - halfTop, top - 16], ...left, [cx, floorY + 10], ...right.reverse(), [cx + halfTop, top - 16]]);
  const clipId = nid("notch");
  b += `<defs><clipPath id="${clipId}"><path d="${notch}"/></clipPath></defs>`;
  let inner = rect(W, H, RV.sky);
  for (let i = 0; i < n; i++) {
    const y = top + ((bottom - top) * i) / n;
    inner += g(P(poly([[-20, y], [W + 20, y], [W + 20, H + 20], [-20, H + 20]]), mix(STRATA[i], T.muc_bong, 0.28)), "paperFlat");
  }
  inner += g(P(`M-20 ${r2(top - 60)} L${r2(W * 0.25)} ${r2(top - 90)} L${r2(W * 0.55)} ${r2(top - 70)} L${r2(W * 0.8)} ${r2(top - 95)} L${W + 20} ${r2(top - 70)} L${W + 20} ${r2(top)} L-20 ${r2(top)} Z`, mix(RV.hillFar, RV.sky, 0.5)), "paperFlat");
  b += `<g clip-path="url(#${clipId})">${inner}</g>`;
  // sông gỉ đồng ở đáy (nông: rộng trên mặt cao nguyên)
  const rw = [W * 0.17, W * 0.12, W * 0.06][depth];
  b += g(P(poly([[cx - rw / 2, floorY - 4], [cx + rw / 2, floorY - 4], [cx + rw / 2 + 6, floorY + 14], [cx - rw / 2 - 6, floorY + 14]]), RV.river), "paperFlat");
  b += glints([[cx - rw * 0.15, floorY + 4, rw * 0.4]], T.giay);
  return b;
}

// ===========================================================================
// Bài 3 · khúc sông nước nâu (q4 4:3) và lọ nước bùn lắng dần (ba thẻ dọc; bản 4:3 cho từ settle).
const BROWN = mix(T.nau_dat, T.giay_lom, 0.35), BROWN_DEEP = mix(T.nau_dat, T.muc_bong, 0.15);
export function muddyRiver(W, H) {
  // khúc sông nước nâu đục nhìn từ bờ: bờ xa có rừng, dải nước nâu ngang khung có gợn sáng, bờ gần là cỏ và đá
  const u = Math.min(W, H) / 768;
  let b = rect(W, H, RV.sky);
  b += g(P(`M-20 ${r2(H * 0.3)} C${r2(W * 0.3)} ${r2(H * 0.22)} ${r2(W * 0.6)} ${r2(H * 0.3)} ${W + 20} ${r2(H * 0.24)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.hillFar), "paperFlat");
  let far = "", farHi = "";
  const rc = rng(9);
  for (let x = -10; x < W + 30; x += 30 + rc() * 30) { const r = (20 + rc() * 18) * u; far += circle(x, H * 0.4 - rc() * 10, r, RV.grassDeep); farHi += circle(x - r * 0.2, H * 0.4 - r * 0.3, r * 0.7, RV.grass); }
  b += g(far, "paperE") + g(farHi, "paperFlat");
  b += g(P(poly([[-20, H * 0.42], [W + 20, H * 0.42], [W + 20, H * 0.46], [-20, H * 0.46]]), RV.grassDeep), "paperFlat");
  b += g(P(`M-20 ${r2(H * 0.45)} L${W + 20} ${r2(H * 0.45)} L${W + 20} ${r2(H * 0.8)} C${r2(W * 0.7)} ${r2(H * 0.78)} ${r2(W * 0.3)} ${r2(H * 0.82)} -20 ${r2(H * 0.79)} Z`, BROWN), "paperFlat");
  b += g(P(poly([[-20, H * 0.45], [W + 20, H * 0.45], [W + 20, H * 0.5], [-20, H * 0.5]]), mix(BROWN, T.chu_phu, 0.2), ` opacity="0.6"`), "paperCut");
  b += glints([[W * 0.12, H * 0.56, 70 * u], [W * 0.4, H * 0.6, 90 * u], [W * 0.7, H * 0.55, 80 * u], [W * 0.88, H * 0.66, 60 * u], [W * 0.26, H * 0.7, 80 * u], [W * 0.58, H * 0.72, 70 * u]], mix(BROWN, T.giay, 0.45));
  b += g(P(`M-20 ${r2(H * 0.79)} C${r2(W * 0.3)} ${r2(H * 0.82)} ${r2(W * 0.7)} ${r2(H * 0.78)} ${W + 20} ${r2(H * 0.8)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grass), "paperE");
  for (const [x, y, r] of [[0.16, 0.86, 34], [0.8, 0.84, 30], [0.88, 0.92, 22], [0.5, 0.9, 20]]) {
    const X = W * x, Y = H * y, R = r * u;
    const pb = (dx, dy) => blob([[X - R + dx, Y + dy], [X - R * 0.4 + dx, Y - R * 0.7 + dy], [X + R * 0.6 + dx, Y - R * 0.6 + dy], [X + R + dx, Y + dy], [X + dx, Y + R * 0.4 + dy]]);
    b += g(P(pb(1, 5 * u), SHORE.rockDeep), "paperE") + g(P(pb(0, 0), mix(SHORE.rock, T.giay_lom, 0.3)), "paperFlat");
  }
  return b;
}

export function jarScene(W, H, state) {
  // state: "cloudy" | "settling" | "clear". Lọ thuỷ tinh không nắp, không nhãn, trên tảng đá phẳng bên bờ sông.
  const u = Math.min(W, H) / 768;
  let b = rect(W, H, RV.sky);
  b += g(P(`M-20 ${r2(H * 0.34)} C${r2(W * 0.3)} ${r2(H * 0.3)} ${r2(W * 0.7)} ${r2(H * 0.36)} ${W + 20} ${r2(H * 0.32)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grassDeep), "paperE");
  b += g(P(`M-20 ${r2(H * 0.42)} C${r2(W * 0.3)} ${r2(H * 0.4)} ${r2(W * 0.7)} ${r2(H * 0.44)} ${W + 20} ${r2(H * 0.41)} L${W + 20} ${r2(H * 0.56)} L-20 ${r2(H * 0.58)} Z`, BROWN), "paperFlat");
  b += glints([[W * 0.2, H * 0.48, 60 * u], [W * 0.7, H * 0.5, 70 * u]], mix(BROWN, T.giay, 0.45));
  b += g(P(`M-20 ${r2(H * 0.56)} C${r2(W * 0.3)} ${r2(H * 0.54)} ${r2(W * 0.7)} ${r2(H * 0.58)} ${W + 20} ${r2(H * 0.55)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grass), "paperE");
  // tảng đá phẳng
  const cx = W * 0.5, rockTop = H * 0.8;
  const rw = Math.min(W * 0.42, 300 * u);
  b += g(P(`M${r2(cx - rw)} ${r2(rockTop)} C${r2(cx - rw * 1.05)} ${r2(rockTop + 60 * u)} ${r2(cx + rw * 1.05)} ${r2(rockTop + 64 * u)} ${r2(cx + rw)} ${r2(rockTop)} Z`, SHORE.rockDeep), "paperE");
  b += g(ell(cx, rockTop, rw, 26 * u, mix(SHORE.rock, T.giay_lom, 0.35)), "paperFlat");
  // lọ: thân bo tròn, cổ hơi hẹp, miệng có gờ; thuỷ tinh = giấy sáng trong mờ; nước bên trong
  const jw = 150 * u, jh = 300 * u, base = rockTop + 6 * u;
  const L = cx - jw / 2, R = cx + jw / 2, Tp = base - jh;
  const body = `M${r2(L + 18 * u)} ${r2(base)} Q${r2(L)} ${r2(base)} ${r2(L)} ${r2(base - 22 * u)} L${r2(L)} ${r2(Tp + 60 * u)} Q${r2(L)} ${r2(Tp + 34 * u)} ${r2(L + 20 * u)} ${r2(Tp + 24 * u)} L${r2(L + 20 * u)} ${r2(Tp)} L${r2(R - 20 * u)} ${r2(Tp)} L${r2(R - 20 * u)} ${r2(Tp + 24 * u)} Q${r2(R)} ${r2(Tp + 34 * u)} ${r2(R)} ${r2(Tp + 60 * u)} L${r2(R)} ${r2(base - 22 * u)} Q${r2(R)} ${r2(base)} ${r2(R - 18 * u)} ${r2(base)} Z`;
  const id = nid("jar");
  b += `<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>`;
  b += g(P(body, mix(T.giay, T.gi_dong, 0.12), ` opacity="0.55"`), "paperE");
  const wTop = Tp + 70 * u; // mặt nước
  let inside = "";
  const muddy = mix(T.nau_dat, T.giay_lom, 0.25);
  if (state === "cloudy") {
    inside += P(poly([[L - 5, wTop], [R + 5, wTop], [R + 5, base + 5], [L - 5, base + 5]]), muddy);
    const rs = rng(8);
    for (let i = 0; i < 18; i++) inside += circle(L + 20 * u + rs() * (jw - 40 * u), wTop + 20 * u + rs() * (base - wTop - 40 * u), (3 + rs() * 3) * u, mix(T.nau_dat, T.muc_bong, 0.2));
  } else if (state === "settling") {
    // SK-068 tester vòng 2: khác hẳn lọ "trong": nửa trên vẫn đục nâu nhạt, còn nhiều hạt bùn đang chìm; nửa dưới nâu đặc.
    inside += P(poly([[L - 5, wTop], [R + 5, wTop], [R + 5, base + 5], [L - 5, base + 5]]), mix(muddy, T.giay, 0.3));
    const mid = wTop + (base - wTop) * 0.52;
    inside += P(poly([[L - 5, mid], [R + 5, mid], [R + 5, base + 5], [L - 5, base + 5]]), mix(muddy, T.nau_dat, 0.35));
    const rs = rng(11);
    for (let i = 0; i < 14; i++) inside += circle(L + 20 * u + rs() * (jw - 40 * u), wTop + 16 * u + rs() * (mid - wTop - 24 * u), (3 + rs() * 2.5) * u, mix(T.nau_dat, T.muc_bong, 0.2));
  } else {
    // nước trong ngả xanh, đáy hai lớp rõ: cát vàng dưới cùng, bùn nâu sẫm trên
    inside += P(poly([[L - 5, wTop], [R + 5, wTop], [R + 5, base + 5], [L - 5, base + 5]]), mix(T.giay, T.gi_dong, 0.12));
    inside += P(poly([[L - 5, base - 56 * u], [R + 5, base - 56 * u], [R + 5, base + 5], [L - 5, base + 5]]), mix(T.nau_dat, T.muc_bong, 0.25));
    inside += P(poly([[L - 5, base - 28 * u], [R + 5, base - 28 * u], [R + 5, base + 5], [L - 5, base + 5]]), mix(T.vang_hoe_light, T.giay_lom_deep, 0.5));
  }
  b += `<g clip-path="url(#${id})">${g(inside, "paperCut")}</g>`;
  // mặt nước sáng, vệt sáng thuỷ tinh hai bên, gờ miệng
  b += g(P(poly([[L + 2, wTop - 3 * u], [R - 2, wTop - 3 * u], [R - 2, wTop + 4 * u], [L + 2, wTop + 4 * u]]), T.giay, ` opacity="0.7"`), "paperCut");
  b += g(P(taperRibbon([[L + 16 * u, Tp + 70 * u], [L + 12 * u, base - 40 * u]], 10 * u, 6 * u), T.giay, ` opacity="0.75"`) + P(taperRibbon([[R - 18 * u, Tp + 90 * u], [R - 16 * u, Tp + 170 * u]], 7 * u, 4 * u), T.giay, ` opacity="0.6"`), "paperCut");
  b += g(P(poly([[L + 14 * u, Tp - 6 * u], [R - 14 * u, Tp - 6 * u], [R - 14 * u, Tp + 10 * u], [L + 14 * u, Tp + 10 * u]]), mix(T.giay, T.gi_dong, 0.2)), "paperFlat");
  return b;
}

// ===========================================================================
// Bài 4 · bờ hồ có lau sậy (ô Cùng người lớn) và vùng ngập nước qua mùa (q4 4:3 nhìn xa, ba thẻ dọc).
export function reedClump(x, y, h, seed = 1, n = 7) {
  const rs = rng(seed);
  let blades = "", heads = "";
  for (let i = 0; i < n; i++) {
    const dx = (rs() - 0.5) * h * 0.4, hh = h * (0.7 + rs() * 0.4), lean = (rs() - 0.5) * h * 0.3;
    blades += P(taperRibbon([[x + dx, y], [x + dx + lean * 0.4, y - hh * 0.5], [x + dx + lean, y - hh]], h * 0.05, h * 0.012, 8), i % 2 ? RV.grassDeep : mix(RV.grassDeep, T.vang_hoe_deep, 0.3));
    if (i % 3 === 0) heads += P(taperRibbon([[x + dx + lean * 0.9, y - hh * 0.92], [x + dx + lean, y - hh * 1.08]], h * 0.05, h * 0.045, 4), mix(T.nau_dat, T.muc_bong, 0.2));
  }
  return g(blades, "paperFlat") + g(heads, "paperFlat");
}

function egret(x, y, s = 1, dir = 1) {
  const k = dir;
  let b = "";
  b += g(P(poly([[x - 4 * s, y - 40 * s], [x - 1 * s, y - 40 * s], [x - 3 * s, y], [x - 6 * s, y]]), T.than_tre) + P(poly([[x + 6 * s, y - 40 * s], [x + 9 * s, y - 40 * s], [x + 9 * s, y], [x + 6 * s, y]]), T.than_tre), "paperCut");
  b += g(ell(x, y - 54 * s, 30 * s, 16 * s, T.giay, ` transform="rotate(${-18 * k} ${r2(x)} ${r2(y - 54 * s)})"`), "paperFlat");
  b += g(P(taperRibbon([[x + k * 20 * s, y - 62 * s], [x + k * 30 * s, y - 84 * s], [x + k * 22 * s, y - 100 * s], [x + k * 30 * s, y - 112 * s]], 8 * s, 5 * s, 10), T.giay), "paperFlat");
  b += g(circle(x + k * 32 * s, y - 114 * s, 7 * s, T.giay), "paperFlat");
  b += g(P(poly([[x + k * 36 * s, y - 117 * s], [x + k * 58 * s, y - 113 * s], [x + k * 36 * s, y - 110 * s]]), T.vang_hoe), "paperCut");
  return b;
}

function duck(x, y, s = 1) {
  return g(ell(x, y, 16 * s, 7 * s, mix(T.chu_phu, T.giay, 0.3)) + circle(x + 13 * s, y - 8 * s, 6 * s, mix(T.chu_phu, T.gi_dong, 0.3)), "paperFlat");
}

export function lakeGrownUp() {
  const W = 1024, H = 1024;
  let b = rect(W, H, RV.sky);
  b += g(P(`M-20 380 C200 320 420 360 600 330 C800 300 900 340 1044 330 L1044 600 L-20 600 Z`, RV.hillFar), "paperFlat");
  b += g(P(poly([[-20, 470], [W + 20, 470], [W + 20, 760], [-20, 760]]), RV.river), "paperFlat");
  b += glints([[200, 520, 70], [520, 560, 90], [800, 510, 60], [380, 640, 70], [700, 680, 80]], T.giay);
  b += duck(620, 540, 1.1) + duck(680, 556, 1) + duck(300, 590, 0.9);
  // bờ có lau sậy, rồi bãi cỏ khô và lối đi xa mép nước
  b += g(P(`M-20 700 C200 680 600 720 1044 690 L1044 1044 L-20 1044 Z`, mix(T.nau_dat, T.giay_lom, 0.55)), "paperE");
  for (const [x, y, h, s] of [[60, 720, 150, 1], [180, 712, 130, 2], [300, 720, 140, 3], [740, 704, 150, 4], [860, 700, 140, 5], [980, 696, 150, 6], [560, 716, 110, 7]]) b += reedClump(x, y, h, s);
  b += g(P(`M-20 760 C200 740 600 780 1044 750 L1044 1044 L-20 1044 Z`, RV.grass), "paperE");
  b += g(P(`M-20 870 C240 840 700 880 1044 850 L1044 1000 C700 1020 300 990 -20 1010 Z`, mix(T.giay_lom, T.nau_dat, 0.25)), "paperE");
  b += grownUpPair(430, 960, 0.85);
  return b;
}

export function wetlandScene(W, H, state) {
  // state: "mid" (q4 4:3) | "full" (mưa, nước đầy) | "lower" (nắng, nước thấp, lộ bùn) | "pools" (nắng gắt, còn vài vũng, suối mảnh)
  const u = Math.min(W, H) / 768;
  // SK-068 tester vòng 2 lỗi 6: mọi khung cùng một màu trời; thời tiết chỉ đọc qua mây mưa, Mặt Trời, mặt nước.
  let b = rect(W, H, RV.sky);
  if (state === "lower") b += sunDisc({ cx: W * 0.8, cy: H * 0.16, r: 44 * u, rays: 12, rayLen: 0.26, gap: 0.1 });
  if (state === "pools") b += sunDisc({ cx: W * 0.7, cy: H * 0.1, r: 54 * u, rays: 14, rayLen: 0.32, gap: 0.1 });
  if (state === "mid") b += cloud({ cx: W * 0.25, cy: H * 0.18, w: W * 0.2, seed: 3, puffs: 4 });
  b += g(P(`M-20 ${r2(H * 0.34)} C${r2(W * 0.3)} ${r2(H * 0.28)} ${r2(W * 0.6)} ${r2(H * 0.34)} ${W + 20} ${r2(H * 0.3)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.hillFar), "paperFlat");
  // nền bùn (lộ ra khi nước rút), mặt nước theo mùa
  const mud = state === "pools" ? mix(T.giay_lom, T.nau_dat, 0.25) : mix(T.nau_dat, T.giay_lom, 0.45);
  b += g(P(`M-20 ${r2(H * 0.4)} C${r2(W * 0.3)} ${r2(H * 0.38)} ${r2(W * 0.7)} ${r2(H * 0.42)} ${W + 20} ${r2(H * 0.39)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mud), "paperE");
  const pools = {
    full: [[0.5, 0.68, 0.62, 0.3]],
    mid: [[0.42, 0.62, 0.34, 0.14], [0.72, 0.78, 0.24, 0.12], [0.2, 0.84, 0.18, 0.08]],
    lower: [[0.42, 0.64, 0.26, 0.1], [0.72, 0.8, 0.16, 0.07], [0.2, 0.86, 0.12, 0.05]],
    pools: [[0.4, 0.66, 0.1, 0.04], [0.76, 0.8, 0.07, 0.03], [0.24, 0.86, 0.07, 0.03]],
  }[state];
  for (const [x, y, rx, ry] of pools) {
    b += g(P(blob([[W * (x - rx), H * y], [W * (x - rx * 0.4), H * (y - ry)], [W * (x + rx * 0.5), H * (y - ry * 0.9)], [W * (x + rx), H * (y + ry * 0.05)], [W * (x + rx * 0.4), H * (y + ry)], [W * (x - rx * 0.6), H * (y + ry * 0.85)]]), RV.river), "paperFlat");
    b += glints([[W * x, H * (y - ry * 0.2), W * rx * 0.5]], T.giay);
  }
  if (state === "pools") {
    // đất nứt khô ở rìa (mảnh giấy hẹp sẫm)
    let cr = "";
    for (const [x, y] of [[0.12, 0.6], [0.85, 0.62], [0.55, 0.92], [0.1, 0.95], [0.86, 0.94]]) cr += P(taperRibbon([[W * x, H * y], [W * x + 20 * u, H * y + 10 * u], [W * x + 34 * u, H * y + 4 * u]], 4 * u, 1.5 * u, 6), mix(T.nau_dat, T.muc_bong, 0.2), ` opacity="0.6"`);
    b += g(cr, "paperCut");
  }
  // suối chảy ra ở mép phải: đầy khi mưa, mảnh khi khô (nhưng vẫn chảy)
  const sw = { full: 60, mid: 34, lower: 26, pools: 12 }[state] * u;
  const outPts = [[W * 0.8, H * 0.79], [W * 0.88, H * 0.82], [W * 0.95, H * 0.88], [W * 1.05, H * 0.92]];
  b += g(P(taperRibbon(outPts, sw * 0.9, sw), mix(RV.river, T.cham, 0.2)), "paperE");
  b += g(P(taperRibbon(outPts, sw * 0.78, sw * 0.88), RV.river), "paperFlat");
  // lau sậy (khi nước đầy, phủ quá chân)
  const clumps = [[0.1, 0.6, 170], [0.3, 0.56, 150], [0.62, 0.55, 160], [0.86, 0.52, 140], [0.18, 0.76, 180], [0.52, 0.86, 190], [0.8, 0.94, 200], [0.06, 0.98, 210]];
  for (const [i, [x, y, h]] of clumps.entries()) b += reedClump(W * x, H * y, h * u, i + 1);
  if (state === "full") {
    // nước phủ chân lau sậy: dải nước trong mờ đè lên gốc các khóm
    for (const [x, y, h] of clumps) b += g(ell(W * x, H * y + 2, h * u * 0.32, 10 * u, RV.river, ` opacity="0.85"`), "paperCut");
    b += cloud({ cx: W * 0.32, cy: H * 0.17, w: W * 0.36, color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 5, puffs: 5 });
    b += cloud({ cx: W * 0.76, cy: H * 0.13, w: W * 0.3, color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 9, puffs: 5 });
    b += rainCurtain({ x0: W * 0.12, x1: W * 0.92, y0: H * 0.2, y1: H * 0.5, n: 40, s: 8 * u, seed: 7 });
  }
  if (state === "mid") b += egret(W * 0.44, H * 0.68, 1.2 * u, -1);
  return b;
}

// ===========================================================================
// Bài 5 · thẻ từ well: nhìn từ trên miệng một giếng đá tròn cũ xuống, thấy mặt nước tối trong lòng giếng (giấy cắt thay ảnh
// chụp: ảnh giếng có giấy phép nhận được đều có nhà, rào, bơm, chữ). Vòng đá xếp, rêu, lòng giếng tối dần, mặt nước phản chiếu
// một mảng trời. Không người, tay, gầu, ống, chữ.
export function wellTop(W, H) {
  const cx = W / 2, cy = H / 2 + 10, R = Math.min(W, H) * 0.44;
  let b = rect(W, H, mix(RV.grass, RV.grassDeep, 0.3));
  // cỏ quanh giếng
  const rs = rng(19);
  let tufts = "";
  for (let i = 0; i < 40; i++) {
    const a = rs() * Math.PI * 2, d = R * (1.05 + rs() * 0.5);
    const x = cx + Math.cos(a) * d * 1.25, y = cy + Math.sin(a) * d;
    tufts += P(taperRibbon([[x, y], [x + (rs() - 0.5) * 10, y - 22]], 6, 1.5, 6), i % 2 ? RV.grassDeep : RV.grass);
  }
  b += g(tufts, "paperCut");
  // vành đá: các viên đá xếp thành vòng
  const n = 18;
  let stones = "", stonesHi = "";
  for (let i = 0; i < n; i++) {
    const a0 = (Math.PI * 2 * i) / n + 0.03, a1 = (Math.PI * 2 * (i + 1)) / n - 0.03;
    const r0 = R * 0.7, r1 = R;
    const pts = [];
    for (let k = 0; k <= 4; k++) { const a = a0 + ((a1 - a0) * k) / 4; pts.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); }
    for (let k = 4; k >= 0; k--) { const a = a0 + ((a1 - a0) * k) / 4; pts.push([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]); }
    const tone = i % 3 === 0 ? SHORE.rockDry : i % 3 === 1 ? mix(SHORE.rock, T.giay_lom, 0.35) : SHORE.rockDryDeep;
    stones += P(poly(pts.map(([x, y]) => [x + 2, y + 5])), SHORE.rockDeep);
    stonesHi += P(poly(pts), tone);
  }
  b += g(stones, "paperE") + g(stonesHi, "paperFlat");
  // rêu trên vài viên
  let moss = "";
  for (const a of [0.4, 1.9, 3.3, 4.6, 5.6]) moss += ell(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86, R * 0.09, R * 0.05, mix(RV.grass, T.vang_hoe_deep, 0.2), ` transform="rotate(${r2((a * 180) / Math.PI + 90)} ${r2(cx + Math.cos(a) * R * 0.86)} ${r2(cy + Math.sin(a) * R * 0.86)})"`);
  b += g(moss, "paperCut");
  // lòng giếng: ba vòng tối dần, mặt nước tối có mảng trời phản chiếu
  b += g(circle(cx, cy, R * 0.7, mix(SHORE.rockDeep, T.muc_bong, 0.3)), "paperDeep");
  b += g(circle(cx + 4, cy + 8, R * 0.56, mix(SHORE.rockDeep, T.than_tre, 0.45)), "paperDeep");
  b += g(circle(cx + 8, cy + 14, R * 0.42, mix(T.cham_deep, T.than_tre, 0.35)), "paperDeep");
  b += g(ell(cx + 2, cy + 6, R * 0.2, R * 0.14, mix(RV.sky, T.cham, 0.35), ` opacity="0.8"`), "paperCut");
  b += glints([[cx - R * 0.08, cy + R * 0.12, R * 0.18]], mix(RV.sky, T.giay, 0.4));
  return b;
}

// ===========================================================================
// SK-068 tester vòng 2 (25/11) · Bài 1 thẻ q4: bốn thẻ CÙNG MỘT PHONG CẢNH (cùng trời, cùng núi tuyết, cùng rừng, đồng bằng,
// biển), chỉ khác dòng nước đã đi tới đâu: "source" suối mảnh vừa chảy ra dưới bãi tuyết; "streams" hai suối gặp nhau ở chân núi;
// "plain" sông uốn khúc qua đồng bằng; "mouth" sông đổ ra biển, nước sông loang ra biển. Nước cùng một màu gỉ đồng ở mọi thẻ.
// Không mũi tên, chữ, số. Khung thẻ dọc 768×1024.
export function riverPath(W, H, stage) {
  const X = (f) => f * W, Y = (f) => f * H;
  const u = Math.min(W, H) / 768;
  const order = { source: 1, streams: 2, plain: 3, mouth: 4 }[stage];
  let b = rect(W, H, RV.sky);
  b += cloud({ cx: X(0.8), cy: Y(0.07), w: X(0.22), seed: 5, puffs: 4 });
  // núi: hai núi xa hai bên, núi chính ở giữa (bãi tuyết lớn)
  b += snowMountains({ base: Y(0.36), peaks: [[X(0.14), Y(0.13), X(0.22), 0.36], [X(0.86), Y(0.11), X(0.24), 0.36]] });
  b += snowMountains({ base: Y(0.38), peaks: [[X(0.47), Y(0.05), X(0.36), 0.42]] });
  // sườn rừng, đồng bằng, bờ cát, biển
  b += g(P(`M-20 ${r2(Y(0.34))} C${r2(X(0.3))} ${r2(Y(0.31))} ${r2(X(0.7))} ${r2(Y(0.35))} ${W + 20} ${r2(Y(0.32))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.grassDeep), "paperE");
  b += g(P(`M-20 ${r2(Y(0.55))} C${r2(X(0.3))} ${r2(Y(0.52))} ${r2(X(0.7))} ${r2(Y(0.56))} ${W + 20} ${r2(Y(0.53))} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.plain), "paperE");
  const seaTop = Y(0.875);
  b += g(P(`M-20 ${r2(seaTop - 16 * u)} C${r2(X(0.3))} ${r2(seaTop - 22 * u)} ${r2(X(0.7))} ${r2(seaTop - 12 * u)} ${W + 20} ${r2(seaTop - 18 * u)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, RV.sand), "paperE");
  b += g(P(poly([[-20, seaTop], [W + 20, seaTop], [W + 20, H + 20], [-20, H + 20]]), RV.sea), "paperFlat");
  b += g(P(poly([[-20, Y(0.95)], [W + 20, Y(0.95)], [W + 20, H + 20], [-20, H + 20]]), RV.seaDeep), "paperE");
  b += waveSurface({ x0: -20, x1: W + 20, y: seaTop + 4 * u, len: 60 * u, amp: 3 * u, back: SEA.surface, front: RV.sea, H: seaTop + 22 * u });
  // đường đi của nước (đủ), cắt theo chặng
  const tribA = [[X(0.46), Y(0.175)], [X(0.43), Y(0.23)], [X(0.47), Y(0.29)], [X(0.43), Y(0.35)], [X(0.47), Y(0.42)], [X(0.5), Y(0.47)]];
  const tribB = [[X(0.8), Y(0.2)], [X(0.76), Y(0.27)], [X(0.68), Y(0.33)], [X(0.6), Y(0.4)], [X(0.5), Y(0.47)]];
  const main = [[X(0.5), Y(0.47)], [X(0.44), Y(0.52)], [X(0.28), Y(0.57)], [X(0.34), Y(0.63)], [X(0.68), Y(0.66)], [X(0.72), Y(0.72)], [X(0.36), Y(0.76)], [X(0.3), Y(0.81)], [X(0.46), Y(0.86)], [X(0.5), Y(0.893)]];
  const water = RV.river, waterDeep = mix(RV.river, T.cham, 0.28);
  const part = (pts, f) => {
    const s = sampleCurve(pts, { per: 16 });
    return s.slice(0, Math.max(2, Math.round((s.length - 1) * f) + 1));
  };
  const ribbon = (pts, f, w0, w1) => {
    const s = part(pts, f);
    const wEnd = w0 + (w1 - w0) * Math.pow(f, 0.9);
    return g(P(taperRibbon(s, w0 * 1.3, wEnd * 1.15, 1), waterDeep), "paperE") + g(P(taperRibbon(s.map(([x, y]) => [x - 1.5 * u, y - 2.5 * u]), w0, wEnd, 1), water), "paperFlat");
  };
  // rừng thông trên sườn, cây tròn trên đồng (đặt trước sông để sông nằm trên)
  const rs = rng(12);
  const pines = [];
  for (let i = 0; i < 120 && pines.length < 14; i++) {
    const x = X(0.04 + rs() * 0.92), y = Y(0.37 + rs() * 0.16);
    const near = (pts) => sampleCurve(pts, { per: 8 }).some(([px, py]) => Math.hypot(px - x, py - y) < 46 * u);
    if (near(tribA) || near(tribB) || near(main)) continue;
    if (pines.some(([px, py]) => Math.hypot(px - x, py - y) < 52 * u)) continue;
    pines.push([x, y]);
  }
  pines.sort((a, c) => a[1] - c[1]);
  for (const [x, y] of pines) b += pine({ x, y, h: 78 * u });
  let tr = "";
  for (const [x, y, s] of [[0.1, 0.62, 24], [0.86, 0.6, 26], [0.9, 0.8, 28], [0.1, 0.78, 26], [0.58, 0.58, 20], [0.56, 0.8, 22]]) tr += tree({ x: X(x), y: Y(y), s: s * u });
  b += tr;
  // nước tan ra ở chân bãi tuyết (mọi thẻ đều có, vì tuyết luôn tan một ít)
  b += glints([[X(0.45), Y(0.17), 34 * u], [X(0.5), Y(0.165), 22 * u]], RV.riverBright);
  if (order === 1) b += ribbon(tribA, 0.42, 3 * u, 9 * u);
  if (order >= 2) b += ribbon(tribA, 1, 3 * u, 12 * u) + ribbon(tribB, 1, 3 * u, 12 * u);
  if (order === 2) b += ribbon(main, 0.12, 20 * u, 24 * u);
  if (order === 3) b += ribbon(main, 0.8, 20 * u, 42 * u);
  if (order === 4) {
    // nước sông loang ra biển: ba lớp trong mờ cùng màu sông, nhạt dần ra xa
    for (const [k, op] of [[1, 0.45], [0.7, 0.65], [0.45, 0.9]]) b += g(P(blob([[X(0.5 - 0.3 * k), seaTop + 8 * u], [X(0.5), seaTop + 2 * u], [X(0.5 + 0.3 * k), seaTop + 8 * u], [X(0.5 + 0.22 * k), seaTop + Y(0.09) * k], [X(0.5 - 0.22 * k), seaTop + Y(0.09) * k]]), RV.riverBright, ` opacity="${op}"`), "paperCut");
    b += ribbon(main, 1, 20 * u, 52 * u);
  }
  if (order >= 3) b += glints([[X(0.33), Y(0.57), 36 * u], [X(0.6), Y(0.66), 40 * u], [X(0.42), Y(0.76), 40 * u]], T.giay);
  return b;
}

// ===========================================================================
// SK-068 tester vòng 2 (25/11) · Bài 3 câu w2 (khung 4:3): ruộng đất đỏ vừa cày, luống chạy về phía xa, vài mầm xanh thưa; xa là
// một ngọn núi lửa cũ thấp, tròn, phủ cỏ (đỉnh hơi lõm), đồi xa. Thay ảnh đất đỏ mượn (499×228). Không người, máy, rào, cột điện.
export function redSoilField(W, H) {
  const X = (f) => f * W, Y = (f) => f * H;
  const u = Math.min(W, H) / 768;
  const red = mix(T.do_son, T.nau_dat, 0.5), redLight = mix(red, T.vang_hoe_light, 0.22), redDeep = mix(red, T.muc_bong, 0.3);
  let b = rect(W, H, RV.sky);
  b += cloud({ cx: X(0.18), cy: Y(0.2), w: X(0.17), seed: 3, puffs: 4 });
  // đồi xa, núi lửa cũ (chóp cụt, miệng lõm nông), đồi gần
  b += g(P(`M-20 ${r2(Y(0.44))} C${r2(X(0.2))} ${r2(Y(0.36))} ${r2(X(0.35))} ${r2(Y(0.4))} ${r2(X(0.45))} ${r2(Y(0.42))} L${W + 20} ${r2(Y(0.42))} L${W + 20} ${r2(Y(0.5))} L-20 ${r2(Y(0.5))} Z`, mix(RV.hillFar, RV.sky, 0.45)), "paperFlat");
  const cone = (dx, dy) => `M${r2(X(0.36) + dx)} ${r2(Y(0.47) + dy)} C${r2(X(0.48) + dx)} ${r2(Y(0.42) + dy)} ${r2(X(0.54) + dx)} ${r2(Y(0.25) + dy)} ${r2(X(0.58) + dx)} ${r2(Y(0.24) + dy)} Q${r2(X(0.63) + dx)} ${r2(Y(0.265) + dy)} ${r2(X(0.68) + dx)} ${r2(Y(0.235) + dy)} C${r2(X(0.73) + dx)} ${r2(Y(0.26) + dy)} ${r2(X(0.8) + dx)} ${r2(Y(0.42) + dy)} ${r2(X(0.94) + dx)} ${r2(Y(0.47) + dy)} Z`;
  b += g(P(cone(6 * u, 4 * u), mix(RV.hillFar, T.cham, 0.25)), "paperE") + g(P(cone(0, 0), RV.hillFar), "paperFlat");
  b += g(P(`M${r2(X(0.58))} ${r2(Y(0.243))} Q${r2(X(0.63))} ${r2(Y(0.275))} ${r2(X(0.68))} ${r2(Y(0.24))} Q${r2(X(0.63))} ${r2(Y(0.258))} ${r2(X(0.58))} ${r2(Y(0.243))} Z`, mix(RV.hillFar, T.muc_bong, 0.25)), "paperCut");
  // bờ cỏ cuối ruộng
  b += g(P(`M-20 ${r2(Y(0.47))} C${r2(X(0.3))} ${r2(Y(0.45))} ${r2(X(0.7))} ${r2(Y(0.48))} ${W + 20} ${r2(Y(0.46))} L${W + 20} ${r2(Y(0.53))} L-20 ${r2(Y(0.53))} Z`, RV.grassDeep), "paperE");
  for (const [x, s] of [[0.07, 26], [0.2, 20], [0.86, 24], [0.95, 18]]) b += tree({ x: X(x), y: Y(0.485), s: s * u });
  // ruộng: luống đất đỏ chạy về điểm tụ xa (hai sắc xen kẽ), mầm xanh thưa
  const horizon = Y(0.505), vx = X(0.52), vy = Y(0.3);
  b += g(P(poly([[-20, horizon], [W + 20, horizon], [W + 20, H + 20], [-20, H + 20]]), red), "paperE");
  const n = 22;
  let rows = "";
  const xb = (i) => -X(1.2) + (i / n) * X(3.4); // chân luống ở mép dưới
  const atY = (xBottom, y) => vx + (xBottom - vx) * ((y - vy) / (H + 20 - vy));
  for (let i = 0; i < n; i += 2) {
    const a = xb(i), c = xb(i + 1);
    rows += P(poly([[atY(a, horizon), horizon], [atY(c, horizon), horizon], [atY(c, H + 20), H + 20], [atY(a, H + 20), H + 20]]), redDeep);
  }
  b += g(rows, "paperCut");
  let lit = "";
  for (let i = 1; i < n; i += 4) {
    const a = xb(i) + X(0.02), c = xb(i) + X(0.06);
    lit += P(poly([[atY(a, horizon), horizon], [atY(c, horizon), horizon], [atY(c, H + 20), H + 20], [atY(a, H + 20), H + 20]]), redLight, ` opacity="0.7"`);
  }
  b += g(lit, "paperCut");
  const rsp = rng(19);
  let sprouts = "";
  for (let i = 0; i < 26; i++) {
    const y = horizon + 20 * u + Math.pow(rsp(), 0.8) * (H - horizon - 30 * u);
    const k = (y - vy) / (H - vy);
    const x = X(0.02 + rsp() * 0.96);
    const s = (5 + 16 * k) * u;
    sprouts += P(blob([[x, y], [x - s * 1.1, y - s * 0.7], [x - s * 0.2, y - s * 0.35]]), RV.grass) + P(blob([[x, y], [x + s * 1.1, y - s * 0.8], [x + s * 0.25, y - s * 0.3]]), RV.grassDeep);
  }
  b += g(sprouts, "paperFlat");
  return b;
}
