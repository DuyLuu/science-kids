// SK-068 đợt 1 (designer 24/11): hai mẫu giấy cắt của Discoverer #10 Sông, hồ và vòng tuần hoàn nước (ticket mục E "Xem mẫu trước"):
//   bài 6 · vòng tuần hoàn của nước, không mũi tên: cảnh toàn (biển, núi tuyết, mây, mưa và tuyết, sông về biển, dải giấy khép kín)
//           và chuỗi bốn khung cùng cảnh, mỗi khung sáng một chặng (bay hơi → mây → mưa, tuyết → sông về biển);
//   bài 5 · lát cắt nước ngầm: cỏ, đất mặt, lớp cát sỏi (nước nằm trong chỗ trống giữa hạt), đá gốc có khe nước,
//           mạch nước tự trồi ra ở chân đồi thành suối. Không giếng, không người.
// Chạy từ gốc repo:  node design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/samples.mjs [--sheet <thư mục tờ kiểm khung>]
//   SVG → design/illustrations/song-ho-va-vong-tuan-hoan-nuoc/svg/, JPEG → content/images/own/song-ho-va-vong-tuan-hoan-nuoc/
//   (tên tạm mau.<tên>.jpg, chờ key bài). Tờ kiểm khung ghi ngoài repo (mặc định <tmpdir>/sk068-samples).
// Khổ: ô Học 1024×1024 (chủ thể trong x 157–867, vừa khung dọc 0,8 và 0,89, và trong y 128–896 cho khung 4:3);
//      thẻ xếp thứ tự 768×1024 (thẻ dọc ~0,72:1, như #8, #9).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc, waveSurface, tree } from "../dai-duong/sea.mjs";
import { sunDisc } from "../he-mat-troi/kit.mjs";
import { RV, T, SEA, mix, g, path as P, circle, r2, rng, poly, blob, cycleBand, taperRibbon, cloud, rainCurtain, snowfall, glints, snowMountains, yAt, smoothLine, drop } from "./river.mjs";

const REPO = process.cwd();
const require = createRequire(path.resolve(REPO, "tools/content-cli/package.json"));
const sharp = require("sharp");
const sheetArg = process.argv.indexOf("--sheet");
const SHEET = sheetArg > 0 ? path.resolve(process.argv[sheetArg + 1]) : path.join(os.tmpdir(), "sk068-samples");

const SQ = 1024;
const CARD = [768, 1024];

// ===========================================================================
// Bài 6 · vòng tuần hoàn. Một cảnh dùng cho cả ô Học (vuông) và bốn thẻ (dọc): toạ độ theo phần của khung (fx · W, fy · H).
// stage: "all" (cảnh toàn, dải giấy nhạt, không chặng nào sáng) | 1 bay hơi | 2 mây | 3 mưa, tuyết | 4 sông về biển.
// Bay hơi không vẽ làn khói (hơi nước không nhìn thấy): khung 1 chỉ có Mặt Trời to và mặt biển lấp lánh, trời không mây.
// Dải giấy khép kín (không đầu, không mũi tên) đi qua biển → trời → mây → sườn núi → sông → biển; mỗi thẻ phủ giấy vàng hoè
// lên đúng một chặng của dải (vàng hoè = bước hiện tại, như luật màu style E).
// Sửa 24/11 (phiên chính): dải đi đúng hành trình, chạm từng chặng: mặt biển dưới Mặt Trời → lên trời qua đám mây trắng →
// sang đám mây xám trên núi → xuống theo mưa trên sườn núi → theo dòng sông → cửa sông → về biển. Dải vẽ đè lên mây (trong mờ).
const BAND = [
  [0.22, 0.735], // 0 mặt biển dưới Mặt Trời
  [0.175, 0.6],
  [0.21, 0.46],
  [0.29, 0.395], // 3 đám mây trắng
  [0.44, 0.29],
  [0.6, 0.215], // 5 đám mây xám trên núi
  [0.655, 0.245], // 6 vòng trong mây (tránh góc gắt)
  [0.635, 0.34], // 7 mưa
  [0.655, 0.44], // 8 sườn núi, nguồn sông
  [0.64, 0.53],
  [0.66, 0.6],
  [0.6, 0.68],
  [0.5, 0.715],
  [0.39, 0.695], // 13 cửa sông
  [0.3, 0.735],
];
const LIT = { 1: [0, 3], 2: [3, 5.5], 3: [5.5, 8], 4: [8, 15] };

function cycleScene(W, H, stage) {
  const X = (f) => f * W, Y = (f) => f * H;
  const u = Math.min(W, H) / 1024;
  const all = stage === "all";
  let b = `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${stage === 1 ? RV.skySun : stage === 3 ? RV.skyRain : RV.sky}"/>`;
  // Mặt Trời: khung 1 to và nhiều tia; khung 3 bị mây che (không vẽ)
  if (stage !== 3) {
    const big = stage === 1;
    b += sunDisc({ cx: X(0.235), cy: Y(0.19), r: (big ? 74 : 56) * u, rays: big ? 14 : 12, rayLen: big ? 0.36 : 0.26, gap: 0.1 });
  }
  // núi: núi sau (phải), núi chính có mũ tuyết
  b += snowMountains({ base: Y(0.7), peaks: [[X(0.92), Y(0.4), X(0.2), 0.3]] });
  b += snowMountains({ base: Y(0.7), peaks: [[X(0.7), Y(0.33), X(0.3), 0.34]] });
  // biển (trái, dưới): hai lớp nước, hàng sóng giấy ở mặt; lấp lánh nắng. Đất liền đè lên sau, nên sóng không thò qua bờ.
  const seaTop = Y(0.655);
  b += g(P(poly([[-20, seaTop], [W + 20, seaTop], [W + 20, H + 20], [-20, H + 20]]), RV.sea), "paperFlat");
  b += g(P(poly([[-20, Y(0.84)], [W + 20, Y(0.84)], [W + 20, H + 20], [-20, H + 20]]), RV.seaDeep), "paperE");
  b += waveSurface({ x0: -20, x1: X(0.5), y: seaTop + 6 * u, len: 70 * u, amp: 4 * u, back: SEA.surface, front: RV.sea, H: seaTop + 30 * u });
  const sparkle = {
    1: [[0.08, 0.71, 64], [0.2, 0.73, 80], [0.32, 0.715, 54], [0.12, 0.79, 70], [0.27, 0.8, 90], [0.4, 0.87, 60], [0.06, 0.88, 56], [0.2, 0.9, 74], [0.34, 0.94, 66], [0.46, 0.96, 40]],
    all: [[0.1, 0.72, 52], [0.25, 0.8, 64], [0.12, 0.9, 50], [0.33, 0.92, 46]],
    2: [[0.12, 0.74, 40], [0.3, 0.86, 44]],
    4: [[0.12, 0.74, 40], [0.3, 0.86, 44]],
  }[stage] ?? [];
  b += glints(sparkle.map(([x, y, w]) => [X(x), Y(y), w * u]), stage === 1 ? RV.glint : T.giay, stage === 1 ? 1 : 0.85);
  if (stage === 1) b += glints([[X(0.15), Y(0.76), 30 * u], [X(0.37), Y(0.775), 26 * u], [X(0.27), Y(0.86), 28 * u], [X(0.08), Y(0.83), 24 * u]], T.giay);
  // đất liền (phải) có bờ cát
  const coast = (dx) => `M${r2(X(0.37) + dx)} ${r2(seaTop - 2)} C${r2(X(0.43) + dx)} ${r2(Y(0.7))} ${r2(X(0.45) + dx)} ${r2(Y(0.8))} ${r2(X(0.52) + dx)} ${r2(Y(0.88))} C${r2(X(0.56) + dx)} ${r2(Y(0.93))} ${r2(X(0.58) + dx)} ${r2(Y(0.98))} ${r2(X(0.6) + dx)} ${H + 20} L${W + 20} ${H + 20} L${W + 20} ${r2(Y(0.64))} C${r2(X(0.8))} ${r2(Y(0.63))} ${r2(X(0.55))} ${r2(Y(0.64))} ${r2(X(0.37) + dx)} ${r2(seaTop - 2)} Z`;
  b += g(P(coast(-16 * u), RV.sand), "paperE");
  b += g(P(coast(0), RV.plain), "paperE");
  // đồi chân núi
  const hillD = (cx, cy, w, h) => `M${r2(cx - w / 2)} ${r2(cy)} C${r2(cx - w / 2)} ${r2(cy - h)} ${r2(cx + w / 2)} ${r2(cy - h)} ${r2(cx + w / 2)} ${r2(cy)} Z`;
  b += g(P(hillD(X(0.5), Y(0.672), X(0.22), Y(0.07)), RV.grassDeep) + P(hillD(X(0.9), Y(0.665), X(0.26), Y(0.08)), RV.grassDeep), "paperE");
  b += g(P(hillD(X(0.62), Y(0.69), X(0.24), Y(0.06)), RV.grass) + P(hillD(X(0.82), Y(0.69), X(0.22), Y(0.05)), RV.grass), "paperFlat");
  // sông: từ dưới mũ tuyết, vòng qua sườn và đồng bằng, rộng dần, đổ ra biển (đầu sông chồm lên mặt biển ở cửa sông)
  const river = [[X(0.665), Y(0.44)], [X(0.635), Y(0.52)], [X(0.665), Y(0.6)], [X(0.61), Y(0.68)], [X(0.52), Y(0.715)], [X(0.44), Y(0.705)], [X(0.355), Y(0.685)]];
  const riverCol = stage === 4 ? RV.riverBright : RV.river;
  if (stage === 4 || all) {
    // suối nhỏ từ tuyết tan đổ vào sông
    const tribs = [
      [[X(0.745), Y(0.43)], [X(0.73), Y(0.5)], [X(0.7), Y(0.56)], [X(0.668), Y(0.6)]],
      [[X(0.6), Y(0.48)], [X(0.615), Y(0.54)], [X(0.64), Y(0.575)]],
    ];
    for (const t of tribs) b += g(P(taperRibbon(t, 5 * u, 11 * u), mix(riverCol, T.cham, 0.25)), "paperE") + g(P(taperRibbon(t, 4 * u, 9 * u), riverCol), "paperFlat");
  }
  // sông cắt theo bờ (clipPath đất liền) để cửa sông dừng đúng ở mép nước, không thò ra biển như một cái ống
  const clipId = `land${W}x${H}${stage}`;
  b += `<defs><clipPath id="${clipId}"><path d="${coast(-16 * u)}"/><rect x="${r2(X(0.37))}" y="-20" width="${W}" height="${r2(seaTop + 18)}"/></clipPath></defs><g clip-path="url(#${clipId})">`;
  b += g(P(taperRibbon(river, 9 * u, 54 * u), mix(riverCol, T.cham, 0.25)), "paperE");
  b += g(P(taperRibbon(river.map(([x, y]) => [x - 2 * u, y - 3 * u]), 6 * u, 46 * u), riverCol), "paperFlat");
  b += `</g>`;
  if (stage === 4) b += glints([[X(0.625), Y(0.668), 26 * u], [X(0.53), Y(0.708), 30 * u], [X(0.45), Y(0.7), 28 * u], [X(0.657), Y(0.585), 18 * u]], T.giay);
  // mây, mưa, tuyết theo chặng
  if (all || stage === 2) b += cloud({ cx: X(0.3), cy: Y(0.43), w: X(0.2), seed: 4 });
  if (stage === 2) b += cloud({ cx: X(0.7), cy: Y(0.25), w: X(0.29), seed: 7, puffs: 6 });
  if (all || stage === 3) {
    b += rainCurtain({ x0: X(0.57), x1: X(0.675), y0: Y(0.285), y1: Y(0.45), n: stage === 3 ? 22 : 16, s: 9 * u, seed: 5 });
    b += snowfall({ x0: X(0.7), x1: X(0.82), y0: Y(0.275), y1: Y(0.33), n: stage === 3 ? 14 : 10, s: 6 * u, seed: 9 });
    b += cloud({ cx: X(0.7), cy: Y(0.25), w: X(stage === 3 ? 0.33 : 0.29), color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 7, puffs: 6 });
  }
  if (stage === 4) b += cloud({ cx: X(0.78), cy: Y(0.16), w: X(0.16), seed: 11, puffs: 4 });
  // dải giấy vòng nước: vẽ sau cùng, đè lên mây và mưa (giấy trong mờ), để thấy dải chạm từng chặng
  b += cycleBand(BAND.map(([x, y]) => [X(x), Y(y)]), { w: 18 * u, lit: all ? null : LIT[stage], opacity: all ? 0.8 : 0.66 });
  return b;
}
const cycleDoc = (W, H, stage) => seaDoc(W, H, cycleScene(W, H, stage), { seed: 61 });

// Bốn khung trong một ảnh vuông (lưới 2 × 2, đọc trái sang phải, trên xuống dưới), cho ô Học thứ hai nếu biên tập cần.
const frameShadow = `<filter id="frameSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
function fourFrames() {
  const FW = 340, FH = 400, gap = 30, x0 = (SQ - 2 * FW - gap) / 2, y0 = (SQ - 2 * FH - gap) / 2;
  let b = "";
  for (let i = 0; i < 4; i++) {
    const x = x0 + (i % 2) * (FW + gap), y = y0 + Math.floor(i / 2) * (FH + gap);
    b += `<rect x="${x}" y="${y}" width="${FW}" height="${FH}" rx="8" fill="${T.giay}" filter="url(#frameSh)"/>`;
    b += `<defs><clipPath id="ff${i}"><rect x="0" y="0" width="${FW}" height="${FH}" rx="8"/></clipPath></defs>`;
    b += `<g transform="translate(${x} ${y})"><g clip-path="url(#ff${i})">${cycleScene(FW, FH, i + 1)}</g></g>`;
  }
  return seaDoc(SQ, SQ, b, { seed: 62, bg: T.diep, extraDefs: frameShadow });
}

// ===========================================================================
// Bài 5 · lát cắt nước ngầm ở sườn đồi. Từ trên xuống: trời, mây mưa trên đỉnh đồi; cỏ; đất mặt nâu có rễ và giọt nước đang
// thấm; lớp cát sỏi (phần trên khô: hạt trên nền cát; phần dưới ngấm nước: hạt trên nền nước gỉ đồng, tức nước nằm trong chỗ
// trống giữa hạt, không phải hồ); đá gốc xám có vài khe đọng nước. Ở chân đồi, lớp cát ngấm nước chạm mặt đất trên một gờ đá:
// nước tự trồi ra thành mạch nước, đọng thành vũng rồi chảy thành suối sang phải. Không giếng, không ống, không người.
function groundwater() {
  const W = SQ, H = SQ;
  let b = `<rect width="${W}" height="${H}" fill="${RV.sky}"/>`;
  // mặt đất: đỉnh đồi trái, sườn xuống, chân đồi (mạch nước), thung lũng phải
  const S = smoothLine([[-30, 358], [120, 340], [300, 358], [460, 440], [560, 540], [628, 600], [680, 632], [800, 646], [1060, 652]]);
  const B = smoothLine([[-30, 770], [200, 758], [420, 724], [560, 680], [650, 648], [710, 676], [820, 720], [1060, 742]]); // mặt đá gốc, gờ đá ở chân đồi
  const Wt = smoothLine([[-30, 596], [200, 602], [420, 612], [560, 620], [618, yAt(S, 618) + 6]]); // mặt trên phần cát ngấm nước: chạm mặt đất ở chân đồi
  const spring = [636, yAt(S, 636)];
  const close = (top, bottom) => poly([...top, ...bottom.slice().reverse()]);
  const below = (line, dy = 0) => [...line.map(([x, y]) => [x, y + dy]), [1060, H + 30], [-30, H + 30]];
  // đồi xa, cây, mây mưa
  b += g(P(`M-20 460 C120 400 240 370 380 400 C520 430 640 460 760 510 C880 480 980 470 1044 490 L1044 740 L-20 740 Z`, mix(RV.hillFar, RV.sky, 0.45)), "paperFlat");
  // khối đất (nền lớp cát khô), đá gốc, phần cát ngấm nước
  b += g(P(poly(below(S)), RV.sandLayer), "paperE");
  const wetZone = poly([...Wt, [656, yAt(S, 656) + 2], [660, yAt(B, 660)], ...B.filter(([x]) => x < 660).reverse()]);
  b += g(P(wetZone, RV.wet), "paperCut");
  // hạt cát sỏi: rải đều trong lớp cát (giữa đáy đất mặt và mặt đá), hạt trong phần ngấm nước ngả màu nước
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
  // giữ hạt không trùm hết: chỉ lấy hạt không quá dày (vẽ tất, nền vẫn lộ vì hạt nhỏ, mật độ vừa)
  b += g(dry, "paperCut") + g(wet, "paperCut");
  // đá gốc: khối xám, vài tảng sáng, khe đọng nước
  b += g(P(poly(below(B)), RV.bedrock), "paperE");
  const rb = rng(8);
  let slabs = "";
  for (let i = 0; i < 16; i++) {
    const x = rb() * 1024, y = yAt(B, x) + 50 + rb() * (H - yAt(B, x) - 60), r = 24 + rb() * 34;
    slabs += P(blob([[x - r, y], [x - r * 0.3, y - r * 0.45], [x + r * 0.6, y - r * 0.4], [x + r, y + r * 0.1], [x + r * 0.2, y + r * 0.45], [x - r * 0.7, y + r * 0.35]]), i % 2 ? RV.bedrockLight : mix(RV.bedrock, RV.bedrockDeep, 0.35));
  }
  b += g(slabs, "paperCut");
  // khe đá (mảnh giấy hẹp tô màu nước, nối từ mặt đá xuống)
  const crack = (pts, w) => P(taperRibbon(pts, w, w * 0.25, 10), RV.wet);
  b += g(crack([[150, 763], [170, 818], [150, 860], [178, 910]], 12) + crack([[360, 730], [345, 790], [372, 842]], 11) + crack([[520, 690], [540, 744], [522, 800], [548, 850]], 10), "paperCut");
  // đất mặt: dải nâu dày theo mặt đất, mỏng dần rồi hết ở chỗ mạch nước (lớp cát ngấm nước lộ ra ở đó)
  const thick = (x) => (x < 550 ? 56 : x < 605 ? 56 * (1 - (x - 550) / 55) : x < 690 ? 0 : Math.min(40, (x - 690) * 0.8));
  const soilBottom = S.map(([x, y]) => [x, y + thick(x)]);
  b += g(P(close(S, soilBottom), RV.topsoil), "paperE");
  // rễ cỏ (mảnh giấy mảnh), giọt nước đang thấm dưới chỗ mưa
  let roots = "";
  for (const x of [40, 110, 190, 270, 350, 430, 760, 860, 960]) {
    const y = yAt(S, x);
    roots += P(taperRibbon([[x, y + 4], [x + 4, y + 22], [x - 3, y + 40]], 5, 1.5, 8), RV.root);
  }
  b += g(roots, "paperCut");
  let drops = "";
  const rd = rng(21);
  for (let i = 0; i < 22; i++) {
    const x = 60 + rd() * 360;
    const y0 = yAt(S, x) + 14, y1 = yAt(Wt, x) - 14;
    const y = y0 + rd() * (y1 - y0);
    drops += drop(x, y, 7.5, RV.wet, 0);
  }
  b += g(drops, "paperFlat");
  // cỏ trên mặt đất (răng cưa giấy xanh), đứt ở chỗ mạch nước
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
  // cây trên đỉnh đồi
  b += tree({ x: 520, y: yAt(S, 520) + 4, s: 44 }) + tree({ x: 230, y: yAt(S, 230) + 4, s: 34 });
  // mạch nước: nước trồi ra ở chân đồi, chảy qua gờ đá, đọng vũng rồi thành suối chạy sang phải trên mặt thung lũng
  const [sx, sy] = spring;
  // dòng nước nằm sát mặt đất (mép trên hơi dưới mặt đất, mép dưới khoét vào đất mặt), đầu dòng tròn ở chỗ nước trồi ra
  const topE = [], botE = [];
  for (let x = sx - 6; x <= 1050; x += 12) {
    const k = Math.min(1, (x - sx + 6) / 90); // dòng to dần từ mạch nước
    topE.push([x, yAt(S, x) - 3 - 2 * k]);
    botE.push([x, yAt(S, x) + 8 + 16 * k]);
  }
  const head = [[sx - 18, yAt(S, sx - 18) + 2], [sx - 14, yAt(S, sx - 14) - 8]];
  const outflow = poly([...head.reverse(), ...topE, ...botE.reverse(), [sx - 16, yAt(S, sx - 16) + 12]]);
  b += g(P(outflow, mix(RV.wet, T.cham, 0.22)), "paperE");
  b += g(P(outflow, RV.wet, ` transform="translate(-1 -3)"`), "paperFlat");
  b += glints([[sx + 110, yAt(S, sx + 110) + 8, 40], [sx + 230, yAt(S, sx + 230) + 9, 52], [sx + 340, yAt(S, sx + 340) + 9, 44]], T.giay);
  // đá cuội ở miệng mạch nước, dương xỉ hai bên
  for (const [x, y, r] of [[sx - 34, yAt(S, sx - 34) + 2, 15], [sx + 70, yAt(S, sx + 70) - 4, 12], [sx + 170, yAt(S, sx + 170) - 4, 14]]) {
    // đá cuội: lớp sẫm cùng hình, lệch xuống dưới (mép dày của mảnh giấy), lớp sáng đè lên; không lộ viền quanh
    const pb = (dx, dy) => blob([[x - r + dx, y + dy], [x - r * 0.4 + dx, y - r * 0.7 + dy], [x + r * 0.6 + dx, y - r * 0.6 + dy], [x + r + dx, y + dy], [x + dx, y + r * 0.4 + dy]]);
    b += g(P(pb(1, 4), RV.bedrockDeep), "paperE");
    b += g(P(pb(0, 0), RV.bedrockLight), "paperFlat");
  }
  let fern = "";
  for (const [x, y, s, dir] of [[sx - 58, yAt(S, sx - 58) + 2, 1, -1], [sx + 96, yAt(S, sx + 96) - 2, 0.8, 1]]) {
    for (const [len, ang] of [[40, -110], [46, -80], [36, -55], [34, -135]]) {
      const a = ((ang + (dir > 0 ? 0 : 10)) * Math.PI) / 180;
      fern += P(taperRibbon([[x, y], [x + Math.cos(a) * len * s * 0.5 + dir * 4, y + Math.sin(a) * len * s * 0.5], [x + Math.cos(a) * len * s, y + Math.sin(a) * len * s]], 9 * s, 2, 8), RV.grassDeep);
    }
  }
  b += g(fern, "paperFlat");
  // mây mưa trên đỉnh đồi, hạt mưa rơi xuống cỏ
  b += rainCurtain({ x0: 185, x1: 440, y0: 272, y1: 334, n: 18, s: 9, seed: 13, slant: 0.12 });
  b += cloud({ cx: 305, cy: 262, w: 290, color: RV.rainCloud, deep: RV.rainCloudDeep, seed: 15, puffs: 6 });
  return seaDoc(W, H, b, { seed: 63, bg: RV.sky });
}

// ===========================================================================
const jobs = [
  ["mau.vong-tuan-hoan", () => cycleDoc(SQ, SQ, "all")],
  ["mau.vong-tuan-hoan-bon-khung", fourFrames],
  ["mau.vong-tuan-hoan-1-bay-hoi", () => cycleDoc(...CARD, 1)],
  ["mau.vong-tuan-hoan-2-may", () => cycleDoc(...CARD, 2)],
  ["mau.vong-tuan-hoan-3-mua-tuyet", () => cycleDoc(...CARD, 3)],
  ["mau.vong-tuan-hoan-4-song-ve-bien", () => cycleDoc(...CARD, 4)],
  ["mau.nuoc-ngam", groundwater],
];
// Đợt 2: mẫu đã duyệt và xuất dưới tên thật bằng render.mjs; file này chỉ ghi ra thư mục tạm để xem lại mẫu.
const svgDir = path.join(SHEET, "svg");
const jpgDir = path.join(SHEET, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
mkdirSync(SHEET, { recursive: true });
const files = {};
for (const [name, make] of jobs) {
  const svg = make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const file = path.join(jpgDir, `${name}.jpg`);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(file);
  files[name] = file;
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}

// ---------------------------------------------------------------------------
// Tờ kiểm khung (ngoài repo): mỗi hình một hàng, ảnh nguyên có vạch khung (đỏ 0,8 · vàng 0,89 · trắng 4:3 · xanh 0,72),
// rồi các khung cắt giữa, lấp khung như app (ContentPicture, aspect fill). Khung giống tờ kiểm của #9 (samples.mjs).
async function checkSheet(list, out) {
  const RH = 420, gap = 24, labelH = 64;
  const frames = [{ name: "doc 0,8:1 (o Hoc)", a: 0.8 }, { name: "doc 0,89:1 (o Hoc)", a: 0.89 }, { name: "4:3", a: 4 / 3 }, { name: "the 0,72:1", a: 0.72 }];
  const cell = (a) => (a >= 1.2 ? { w: 520, h: Math.round(520 / a) } : { w: Math.round(RH * a), h: RH });
  const comps = [];
  let labels = "", width = 0;
  for (const [ri, f] of list.entries()) {
    const meta = await sharp(f).metadata();
    const W = meta.width, H = meta.height;
    const fullW = Math.round((RH * W) / H);
    const top = gap + ri * (labelH + RH + gap) + labelH;
    const sx = fullW / W, sy = RH / H;
    const cut = (a) => { const w = Math.min(W, H * a), h = Math.min(H, W / a); return [(W - w) / 2, (H - h) / 2, (W + w) / 2, (H + h) / 2]; };
    const guide = ([x0, y0, x1, y1], c, dash = "") => `<rect x="${(x0 * sx).toFixed(1)}" y="${(y0 * sy).toFixed(1)}" width="${((x1 - x0) * sx).toFixed(1)}" height="${((y1 - y0) * sy).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.5" ${dash}/>`;
    const ov = `<svg xmlns="http://www.w3.org/2000/svg" width="${fullW}" height="${RH}">${guide(cut(0.8), "#A93A27")}${guide(cut(0.89), "#E2A52A", 'stroke-dasharray="10 6"')}${guide(cut(4 / 3), "#FBF6EA", 'stroke-dasharray="4 6"')}${guide(cut(0.72), "#3F7A33")}</svg>`;
    comps.push({ input: await sharp(f).resize(fullW, RH).composite([{ input: Buffer.from(ov) }]).toBuffer(), left: gap, top });
    labels += `<text x="${gap}" y="${top - 38}" font-family="Helvetica" font-size="20" font-weight="bold" fill="#1E1B18">${path.basename(f)} (${W}x${H})</text>`;
    labels += `<text x="${gap}" y="${top - 10}" font-family="Helvetica" font-size="17" fill="#4E4336">vach do 0,8 · vang 0,89 · trang 4:3 · xanh 0,72</text>`;
    let x = gap + fullW + gap;
    for (const fr of frames) {
      const c = cell(fr.a);
      comps.push({ input: await sharp(f).resize(c.w, c.h, { fit: "cover", position: "centre" }).toBuffer(), left: x, top });
      labels += `<text x="${x}" y="${top - 10}" font-family="Helvetica" font-size="18" fill="#4E4336">${fr.name}</text>`;
      x += c.w + gap;
    }
    width = Math.max(width, x);
  }
  const height = gap + list.length * (labelH + RH + gap);
  await sharp({ create: { width, height, channels: 3, background: T.diep } })
    .composite([...comps, { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${labels}</svg>`), left: 0, top: 0 }])
    .jpeg({ quality: 86 })
    .toFile(out);
  console.log("ghi", out);
}
await checkSheet([files["mau.vong-tuan-hoan"], files["mau.vong-tuan-hoan-bon-khung"], files["mau.nuoc-ngam"]], path.join(SHEET, "kiem-khung-mau-o-hoc.jpg"));
await checkSheet(["1-bay-hoi", "2-may", "3-mua-tuyet", "4-song-ve-bien"].map((k) => files[`mau.vong-tuan-hoan-${k}`]), path.join(SHEET, "kiem-khung-mau-the.jpg"));
// Bốn thẻ đặt cạnh nhau như kệ xếp thứ tự (để xem bốn khung có phân biệt được không).
{
  const cw = 300, ch = 416, gap = 24;
  const names = ["1-bay-hoi", "2-may", "3-mua-tuyet", "4-song-ve-bien"].map((k) => files[`mau.vong-tuan-hoan-${k}`]);
  const comps = [];
  for (const [i, f] of names.entries()) comps.push({ input: await sharp(f).resize(cw, ch, { fit: "cover" }).toBuffer(), left: gap + i * (cw + gap), top: gap });
  const out = path.join(SHEET, "bon-the.jpg");
  await sharp({ create: { width: gap + 4 * (cw + gap), height: ch + 2 * gap, channels: 3, background: T.diep } }).composite(comps).jpeg({ quality: 88 }).toFile(out);
  console.log("ghi", out);
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
