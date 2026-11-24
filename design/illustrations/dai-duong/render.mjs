// SK-066 đợt 2 (designer 23/11): mọi hình giấy cắt của Discoverer #8 Đại dương (bài 1, 3, 5, 6, 7).
// Chạy từ gốc repo:  node design/illustrations/dai-duong/render.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/dai-duong/svg/, JPEG vào content/images/own/dai-duong/
//   không --repo: ghi vào <tmpdir>/sk066-render/{svg,jpg}
// Tên file = <slug bài>.<khoá hình>.jpg (khớp mục "own" của file chọn ảnh). Khung: ô Học 1024×1024 (phiên chính
// chốt 23/11; mọi chủ thể trong x 120–904 để vừa khung dọc 0,8–0,89); thẻ xếp dọc 768×1024 (thẻ ~0,72:1);
// hình câu hỏi và thẻ từ 1024×768. Bộ mảnh ở sea.mjs.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { g, path as P, circle, poly, blob, r2, mix, rng } from "../he-mat-troi/lib.mjs";
import {
  T, SEA, SHORE, seaDoc, waterBands, surfaceStrip, waveSurface, seabed, mountainPts, hill, tree, sunShafts, seaweedClump, fishSchool, squid, anglerGlow,
  personBack, personCrouch, starfish, snail, rock, ribbon, whaleSide, iceberg, krillPatch, islandTop,
} from "./sea.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

const L1 = "day-bien-co-gi";
const L3 = "song-va-thuy-trieu";
const L5 = "bien-sau-toi-tam";
const L6 = "ca-voi-va-rua-bien-di-xa";
const L7 = "bo-bien-va-vung-trieu";

const SQ = 1024;
const W_ = SEA.water;

// ===========================================================================
// Bài 1 · explore_trench (vuông). Sau duyệt mẫu 23/11: đồng bằng sâu rộng gấp đôi, đáy hạ thấp (nước nhiều chỗ hơn,
// đất nâu ít hơn), đảo giữ cây. Khung 0,8 giữ x 102–922. Toạ độ dưới đây trước khi co 5 % quanh x 512: đất liền
// 120–186, thềm 192–282, dốc 282–366, đồng bằng 384–610, núi ngầm 608–716, đảo 722–854, vực 858–907 (sau co: vực 841–887).
function trenchSquare() {
  const SURF = 196, PLAIN = 650;
  const prof = [
    [40, 156], [150, 156], [166, 164], [180, 184], [192, 202],
    [214, 210], [244, 220], [272, 230],
    // dốc thềm: thoải hơn bản mẫu (lõm, xuống dần), không thành vách đứng
    [282, 246], [292, 300], [304, 380], [318, 470], [334, 560], [350, 616], [366, PLAIN - 6],
    // đồng bằng sâu: rộng khoảng 240 px (gấp đôi bản mẫu so với bề ngang khung)
    [384, PLAIN], [610, PLAIN + 1],
    ...mountainPts({ cx: 662, base: PLAIN + 1, half: 54, peak: 410, p: 1.5 }),
    ...mountainPts({ cx: 788, base: PLAIN + 2, half: 66, peak: 136, top: 26, p: 1.7 }).slice(1),
    [858, PLAIN + 3], [864, 720], [870, 810], [876, 890], [881, 932], [891, 936], [896, 906], [900, 820], [903, 730], [907, PLAIN + 4],
    [930, PLAIN + 4], [1060, PLAIN + 4],
  ];
  // co bề ngang 5 % quanh tâm khung để vách vực cách mép khung 0,8 (x 922) khoảng 35 px (kiểm khung 23/11)
  const sx = (x) => 512 + (x - 512) * 0.95;
  for (const p of prof) p[0] = sx(p[0]);
  const bands = [[SURF, W_[0]], [266, W_[1]], [346, W_[2]], [430, W_[3]], [520, W_[4]], [680, W_[5]], [820, W_[6]]];
  const body =
    waterBands({ W: SQ, H: SQ, bands, x0: 170 }) +
    surfaceStrip({ x0: 180, x1: SQ + 20, y: SURF, h: 9 }) +
    hill({ x: sx(148), y: 158, w: 46, h: 46 }) +
    hill({ x: 30, y: 158, w: 130, h: 84 }) +
    seabed({ W: SQ, H: SQ, profile: prof, sandUntil: sx(284), grassZones: [[-40, sx(162)], [sx(736), sx(842)]], yGrass: 186, skin: 18, mid: 100, deep: 210 }) +
    tree({ x: sx(768), y: 150, s: 22 }) +
    tree({ x: sx(790), y: 138, s: 27 }) +
    tree({ x: sx(810), y: 156, s: 19 });
  return seaDoc(SQ, SQ, body, { seed: 8 });
}

// Bài 1 · q4 (4:3): nhìn ngang từ bờ ra biển, không thấy đáy: một lớp giấy chàm trơn dưới mặt nước.
function seaHidden43() {
  const W = 1024, H = 768, SURF = 300;
  const land = poly([[-20, 262], [170, 262], [214, 274], [250, 296], [262, SURF + 6], [-20, SURF + 6]]);
  const body =
    g(P(poly([[-20, SURF], [W + 20, SURF], [W + 20, H + 20], [-20, H + 20]]), T.cham), "paperE") +
    surfaceStrip({ x0: 230, x1: W + 20, y: SURF, h: 9 }) +
    hill({ x: 150, y: 266, w: 90, h: 70 }) +
    g(P(land, SHORE.sandDry), "paperE") +
    g(P(poly([[-20, 262], [170, 262], [176, 276], [-20, 278]]), SEA.grass), "paperFlat");
  return seaDoc(W, H, body, { seed: 8 });
}

// Bài 1 · ba thẻ xếp q4 (768×1024 dọc), cùng bộ mảnh, mỗi thẻ một phần; mặt nước ở cùng độ cao.
const CW = 768, CH = 1024, CSURF = 170;
const cardBands = [[CSURF, W_[0]], [250, W_[1]], [340, W_[2]], [440, W_[3]], [560, W_[4]], [700, W_[5]], [840, W_[6]]];
function cardShelf() {
  // mép bãi cát ở góc trên bên trái, đáy nông thoai thoải ngay dưới mặt nước, nửa dưới là đất cát của thềm
  const prof = [[-40, 120], [90, 120], [130, 140], [168, CSURF + 6], [260, 196], [420, 230], [600, 262], [808, 292]];
  const body =
    waterBands({ W: CW, H: CH, bands: cardBands, x0: 120 }) +
    surfaceStrip({ x0: 140, x1: CW + 20, y: CSURF, h: 9 }) +
    hill({ x: 46, y: 122, w: 70, h: 58 }) +
    seabed({ W: CW, H: CH, profile: prof, sandUntil: CW + 40, grassZones: [[-40, 110]], yGrass: 160, skin: 26, mid: 260, deep: 520 });
  return seaDoc(CW, CH, body, { seed: 8 });
}
function cardPlain() {
  const FLOOR = 800;
  const prof = [[-40, FLOOR], [CW + 40, FLOOR + 2]];
  const body =
    waterBands({ W: CW, H: CH, bands: cardBands }) +
    surfaceStrip({ x0: -20, x1: CW + 20, y: CSURF, h: 9 }) +
    seabed({ W: CW, H: CH, profile: prof, sandUntil: -40, skin: 22, mid: 90, deep: 170 });
  return seaDoc(CW, CH, body, { seed: 8 });
}
function cardTrench() {
  const TOP = 520;
  const prof = [[-40, TOP], [250, TOP + 2], [272, 600], [290, 720], [308, 840], [326, 920], [350, 944], [400, 946], [424, 918], [444, 840], [462, 720], [480, 600], [502, TOP + 4], [CW + 40, TOP + 4]];
  const body =
    waterBands({ W: CW, H: CH, bands: cardBands }) +
    surfaceStrip({ x0: -20, x1: CW + 20, y: CSURF, h: 9 }) +
    seabed({ W: CW, H: CH, profile: prof, sandUntil: -40, skin: 20, mid: 110, deep: 220 });
  return seaDoc(CW, CH, body, { seed: 8 });
}
// Từ `trench` (thẻ từ 4:3): cắt riêng, vực ở giữa, đáy vực không chạm mép dưới.
function trench43() {
  const W = 1024, H = 768, SURF = 110, TOP = 340;
  const prof = [[-40, TOP], [400, TOP + 2], [420, 420], [438, 520], [454, 610], [470, 676], [496, 694], [540, 696], [566, 676], [582, 610], [598, 520], [614, 420], [634, TOP + 4], [W + 40, TOP + 4]];
  const bands = [[SURF, W_[0]], [170, W_[2]], [250, W_[3]], [330, W_[4]], [470, W_[5]], [600, W_[6]]];
  const body =
    waterBands({ W, H, bands }) +
    surfaceStrip({ x0: -20, x1: W + 20, y: SURF, h: 9 }) +
    seabed({ W, H, profile: prof, sandUntil: -40, skin: 18, mid: 90, deep: 190 });
  return seaDoc(W, H, body, { seed: 8 });
}

// ===========================================================================
// Bài 5 · explore_light (vuông). Sau duyệt mẫu: đầu mực tròn, lớp trên pha giấy 45 %; giữ tia tắt dần, chấm sáng.
function lightSquare() {
  const top = 118;
  const bands = [[top, W_[0]], [250, W_[1]], [372, W_[2]], [492, W_[3]], [612, W_[4]], [736, W_[5]], [860, W_[6]]];
  const body =
    waveSurface({ x0: -20, x1: SQ + 20, y: top, len: 96, amp: 11, front: W_[0], H: 262 }) +
    waterBands({ W: SQ, H: SQ, bands: bands.slice(1), amp: 4, deepFrom: 2, seed: 41, flatFirst: false }) +
    sunShafts({ y0: top + 12, rays: [[196, 330], [300, 272], [404, 306], [508, 226], [612, 256], [716, 190]], slant: 0.2, w: 34, opacity: 0.55 }) +
    seaweedClump({ x: 274, y: top + 48, s: 1.4, seed: 9 }) +
    fishSchool({ x: 640, y: 318, dir: -1, s: 1.35, spots: [[0, 0, 1], [36, -22, 0.9], [44, 18, 0.95], [78, -4, 0.85], [84, 34, 0.8], [116, -26, 0.8], [122, 14, 0.75]] }) +
    squid({ x: 470, y: 560, s: 1.25, rot: 32 }) +
    anglerGlow({ x: 610, y: 942, s: 1.2, bg: W_[6], dir: 1 });
  return seaDoc(SQ, SQ, body, { seed: 9 });
}

// ===========================================================================
// Bài 3 · explore_grown_up (vuông): bạn nhỏ và người lớn nắm tay, đứng trên cát khô nhìn ra biển có sóng nhỏ, vẽ
// từ phía sau; không ai dưới nước; trời sáng, không Mặt Trời trong khung.
function grownUpBeach() {
  const HOR = 400;
  let b = "";
  b += g(P(poly([[-20, HOR], [SQ + 20, HOR], [SQ + 20, SQ + 20], [-20, SQ + 20]]), W_[1]), null);
  b += g(P(poly([[-20, HOR + 90], [SQ + 20, HOR + 90], [SQ + 20, SQ + 20], [-20, SQ + 20]]), W_[0]), "paperFlat");
  // hai hàng sóng nhỏ gần bờ
  b += waveSurface({ x0: -20, x1: SQ + 20, y: 560, len: 120, amp: 8, back: SEA.surfaceLight, front: W_[0], H: 620 });
  b += waveSurface({ x0: 30, x1: SQ + 20, y: 618, len: 140, amp: 7, back: T.giay, front: mix(W_[0], T.giay, 0.3), H: 668 });
  // cát ướt rồi cát khô
  b += g(P(`M-20 676 C220 660 520 690 760 668 C900 656 980 664 1044 660 L1044 1044 L-20 1044 Z`, SHORE.sandWet), "paperE");
  b += g(P(`M-20 716 C240 700 560 726 800 706 C930 696 990 702 1044 700 L1044 1044 L-20 1044 Z`, SHORE.sandDry), "paperE");
  b += g(circle(250, 900, 7, SHORE.sandWet) + circle(820, 860, 6, SHORE.sandWet) + circle(160, 790, 5, SHORE.sandWet), "paperCut");
  // hai người: người lớn bên trái (áo gỉ đồng), bạn nhỏ bên phải (áo đỏ son), nắm tay giữa
  const A = { x: 420, y: 940, h: 430 }, C = { x: 616, y: 950, h: 300 };
  const hand = [520, 738];
  b += personBack({ ...A, shirt: T.gi_dong, pants: SHORE.pantsA, skin: SHORE.skinA, reach: hand, reachSide: 1 });
  b += personBack({ ...C, shirt: T.do_son, pants: SHORE.pantsC, skin: SHORE.skinC, kid: true, reach: [hand[0] + 6, hand[1] + 4], reachSide: -1 });
  return seaDoc(SQ, SQ, b, { seed: 11 });
}

// ===========================================================================
// Bài 6 · explore_migrate (vuông): nhìn nghiêng từ trên cao xuống mặt biển; nửa trên biển lạnh, nửa dưới biển ấm,
// dải đường đi kem nhạt cong mềm nối hai vùng; ba cá voi lưng gù mờ dần (gần biển lạnh mờ nhất), bản rõ nhất có con.
function migrateScene(W, H, o = {}) {
  const mid = o.mid ?? H * 0.48;
  const k = o.k ?? 1;
  let b = "";
  // biển ấm phủ cả khung, biển lạnh đè nửa trên với mép gợn
  b += g(P(poly([[-20, -20], [W + 20, -20], [W + 20, H + 20], [-20, H + 20]]), W_[0]), null);
  let edge = `M-20 -20 L${W + 20} -20 L${W + 20} ${r2(mid - 10)}`;
  for (let x = W + 20; x > -20; x -= 128) edge += ` Q${r2(x - 64)} ${r2(mid + 26)} ${r2(x - 128)} ${r2(mid - 10)}`;
  b += g(P(edge + " Z", SHORE.cold), "paperE");
  // gợn nước giấy (vài vệt ngắn sáng) ở hai vùng
  let ripples = "";
  for (const [x, y, w, c] of o.ripples ?? []) ripples += P(`M${x} ${y} Q${x + w / 2} ${y - 7} ${x + w} ${y} Q${x + w / 2} ${y - 2} ${x} ${y} Z`, c);
  b += g(ripples, "paperCut");
  // biển lạnh: băng trôi, đám thức ăn
  for (const [x, y, r, s] of o.ice ?? []) b += iceberg({ x, y, r, seed: s });
  for (const [x, y, r, s] of o.krill ?? []) b += krillPatch({ x, y, r, seed: s, n: Math.round(r / 3) });
  // biển ấm: đảo tròn (sau tester vòng 1 lỗi 9: bỏ Mặt Trời có tia nằm trên mặt nước; biển ấm chỉ bằng màu nước và đảo)
  for (const [x, y, r, s] of o.islands ?? []) b += islandTop({ x, y, r, seed: s });
  // dải đường đi (giấy kem trong mờ, tô kín, hai đầu tròn, không đầu mũi tên)
  const rb = ribbon(o.path, o.pathW ?? 44 * k);
  b += g(P(rb.d, SHORE.path, ` opacity="0.42"`) + rb.caps.map((p) => circle(p[0], p[1], (o.pathW ?? 44 * k) / 2, SHORE.path, ` opacity="0.42"`)).join(""), "paperCut");
  // cá voi nhìn ngang dọc dải, đầu theo hướng dải (về phía biển ấm); góc nghiêng giới hạn ±40° cho dễ nhận
  for (const [t, L, op] of o.whales) {
    const i = Math.round(t * (rb.sample.length - 1));
    const a = rb.sample[Math.max(0, i - 3)], c = rb.sample[Math.min(rb.sample.length - 1, i + 3)];
    let deg = (Math.atan2(c[1] - a[1], c[0] - a[0]) * 180) / Math.PI;
    const leftward = Math.cos((deg * Math.PI) / 180) < 0;
    let rel = leftward ? 180 - deg : deg; // góc so với hướng ngang
    rel = ((rel + 540) % 360) - 180;
    rel = Math.max(-40, Math.min(40, rel));
    deg = leftward ? 180 - rel : rel;
    const [x, y] = rb.sample[i];
    if (op === 1 && o.calf) b += whaleSide({ x: x + (leftward ? 1 : -1) * L * 0.1, y: y + L * 0.36, L: L * 0.45, deg });
    b += whaleSide({ x, y, L, deg, opacity: op });
  }
  return seaDoc(W, H, b, { seed: 12 });
}
const migrateSquare = () =>
  migrateScene(SQ, SQ, {
    mid: 470,
    ripples: [[640, 120, 70, SHORE.coldDeep], [200, 330, 60, SHORE.coldDeep], [760, 380, 54, SHORE.coldDeep], [180, 640, 70, SEA.surfaceLight], [520, 880, 64, SEA.surfaceLight], [840, 600, 58, SEA.surfaceLight]],
    ice: [[200, 100, 54, 2], [470, 110, 32, 5], [820, 200, 44, 9]],
    krill: [[330, 360, 64, 5], [760, 110, 46, 8]],
    islands: [[780, 760, 62, 3], [220, 900, 40, 6]],
    path: [[290, 200], [450, 250], [640, 330], [700, 470], [520, 610], [380, 720], [450, 850]],
    whales: [[0.1, 190, 0.3], [0.5, 190, 0.6], [0.86, 200, 1]],
    calf: true,
  });
const migrate43 = () =>
  migrateScene(1024, 768, {
    mid: 360,
    ripples: [[640, 100, 60, SHORE.coldDeep], [860, 280, 50, SHORE.coldDeep], [200, 560, 60, SEA.surfaceLight], [820, 660, 52, SEA.surfaceLight]],
    ice: [[200, 80, 40, 2], [840, 130, 34, 9]],
    krill: [[340, 290, 50, 5]],
    islands: [[810, 560, 48, 3]],
    path: [[200, 150], [420, 190], [640, 270], [700, 400], [520, 520], [440, 640]],
    whales: [[0.1, 150, 0.3], [0.5, 150, 0.6], [0.86, 156, 1]],
    calf: true,
    pathW: 36,
  });

// ===========================================================================
// Bài 7 · explore_zone (vuông): chuỗi hai khung xếp trên dưới, cùng một mặt cắt bờ đá dốc thoai thoải từ trái lên
// phải; một tảng đá nhọn ở giữa làm mốc; hõm đá ở giữa. Trên: triều lên (nước phủ gần hết bờ đá). Dưới: triều xuống
// (nước thấp ở mép trái, đá lộ ra phủ rong, vũng nước trong hõm có sao biển và ốc, mảng đá khô sáng ở trên cùng).
const FW = 780, FH = 420;
// Ngọn sóng giấy: hàng vòm thấp từ đường y lên, đáy ở y + 10 (để lớp nước phía trước che chân sóng).
function crests(x0, x1, y, len, amp, color) {
  let d = `M${x0} ${y + 10} L${x0} ${y}`;
  for (let x = x0; x < x1; x += len) d += ` Q${r2(x + len / 2)} ${r2(y - amp * 2)} ${r2(Math.min(x + len, x1))} ${y}`;
  return P(d + ` L${x1} ${y + 10} Z`, color);
}
function shoreFrame(high, uid) {
  // toạ độ trong khung FW×FH; bờ đá dốc thoai thoải từ trái (thấp) lên phải (cao); hõm đá 250–380; tảng nhọn mốc ở 470
  const ground = [[-20, 396], [80, 382], [170, 348], [240, 318], [262, 330], [290, 348], [340, 352], [372, 336], [392, 306], [470, 256], [560, 196], [650, 136], [720, 96], [FW + 20, 70]];
  const sea = high ? 112 : 328; // mực nước
  const HIGHLINE = 150; // trên đường này đá khô (chỉ ướt khi triều lên cao nhất)
  let b = "";
  b += g(P(poly([[-20, -20], [FW + 20, -20], [FW + 20, FH + 20], [-20, FH + 20]]), T.giay), null);
  // biển phía sau bờ: lộ ra ở chỗ đá thấp hơn mực nước
  b += g(P(poly([[-20, sea], [FW + 20, sea], [FW + 20, FH + 20], [-20, FH + 20]]), W_[1]), null);
  if (!high) b += g(crests(-20, 230, sea, 46, 5, W_[2]), "paperFlat");
  // khối đá bờ: lớp mặt đá ướt, vỉa sẫm bên dưới; phần cao hơn đường triều cao là đá khô sáng
  const close = (pts, dy = 0) => poly([...pts.map(([x, y]) => [x, y + dy]), [FW + 20, FH + 30], [-20, FH + 30]]);
  b += g(P(close(ground), SHORE.rock), "paperE");
  b += `<defs><clipPath id="dry${uid}"><rect x="-20" y="-20" width="${FW + 40}" height="${HIGHLINE + 20}"/></clipPath></defs><g clip-path="url(#dry${uid})">${g(P(close(ground), SHORE.rockDry), "paperCut")}</g>`;
  b += g(P(close(ground, 84), mix(SHORE.rock, SHORE.rockDeep, 0.45)), "paperFlat");
  // tảng đá nhọn làm mốc: mặt sáng bên trái, mặt bóng bên phải (hai mảnh giấy), ngọn nhô khỏi nước cả lúc triều lên
  const spireL = P(poly([[436, 292], [454, 170], [470, 60], [474, 160], [478, 290]]), mix(SHORE.rock, SHORE.rockDry, 0.45));
  const spireR = P(poly([[470, 60], [486, 170], [508, 272], [478, 290], [474, 160]]), SHORE.rockDeep);
  b += g(spireL + spireR, "paperE");
  b += rock({ x: 130, y: 366, r: 46, seed: 3 }) + rock({ x: 600, y: 176, r: 38, seed: 7, color: SHORE.rockDry, deep: SHORE.rockDryDeep });
  if (!high) {
    // vũng nước trong hõm đá: sao biển cam, ốc nhỏ
    b += g(P(`M248 330 C262 372 362 378 380 344 C352 356 270 356 248 330 Z`, W_[0]), "paperCut");
    b += g(P(`M256 336 C280 360 344 362 374 346 L372 342 C344 352 282 352 256 336 Z`, SEA.surfaceLight), "paperCut");
    b += starfish({ x: 304, y: 352, r: 22, rot: 8 }) + snail({ x: 350, y: 354, r: 8 }) + snail({ x: 272, y: 346, r: 7, dir: -1 });
    // rong nâu trên đá ướt (vùng vừa lộ ra, dưới đường triều cao)
    let weed = "";
    for (const [x, y, len, ang] of [[60, 384, 40, -75], [96, 376, 46, -105], [176, 346, 40, -65], [206, 334, 44, -110], [410, 296, 38, -80], [424, 288, 34, -105], [520, 228, 32, -75], [540, 218, 36, -105]]) {
      const rad = (ang * Math.PI) / 180, tx = x + Math.cos(rad) * len, ty = y + Math.sin(rad) * len;
      weed += P(`M${x - 8} ${y} Q${r2((x + tx) / 2 - 12)} ${r2((y + ty) / 2)} ${r2(tx)} ${r2(ty)} Q${r2((x + tx) / 2 + 12)} ${r2((y + ty) / 2)} ${x + 8} ${y} Z`, SEA.weed);
    }
    b += g(weed, "paperFlat");
  } else {
    // triều lên: ngọn sóng, rồi lớp nước gỉ đồng trong mờ phủ gần hết bờ (thấy mờ đá bên dưới)
    b += g(crests(-20, FW + 20, sea, 60, 6, W_[2]), "paperFlat");
    b += g(P(poly([[-20, sea + 4], [FW + 20, sea + 4], [FW + 20, FH + 20], [-20, FH + 20]]), W_[1], ` opacity="0.66"`), "paperFlat");
  }
  return b;
}
function zoneSquare() {
  const x0 = (SQ - FW) / 2, gap = 36, y0 = (SQ - 2 * FH - gap) / 2;
  let b = `<rect width="${SQ}" height="${SQ}" fill="${T.diep}"/>`;
  const sh = `<filter id="frameSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  for (const [i, high] of [[0, true], [1, false]]) {
    const y = y0 + i * (FH + gap);
    b += `<rect x="${x0}" y="${y}" width="${FW}" height="${FH}" rx="8" fill="${T.giay}" filter="url(#frameSh)"/>`;
    b += `<defs><clipPath id="fr${i}"><rect x="0" y="0" width="${FW}" height="${FH}" rx="8"/></clipPath></defs>`;
    b += `<g transform="translate(${x0} ${y})"><g clip-path="url(#fr${i})">${shoreFrame(high, i)}</g></g>`;
  }
  return seaDoc(SQ, SQ, b, { seed: 13, bg: T.diep, extraDefs: sh });
}

// Bài 7 · explore_safe (vuông): người lớn (áo gỉ đồng) và bạn nhỏ (áo đỏ son) ngồi xổm cạnh vũng triều trên bờ đá
// khô, vẽ từ phía sau, tay đặt trên đầu gối; trong vũng có sao biển cam, vài con ốc; biển lặng ở xa.
// Sửa sau tester vòng 1 (lỗi 2): nền là bờ ĐÁ, không bãi cát: gần mép nước là đá ướt sẫm có rong (trơn), phía trên
// (gần người xem) là đá khô sáng chia thành nhiều phiến; vũng nước nằm trong hõm đá. Trời thu hẹp, chủ thể lên giữa.
function safeSquare() {
  let b = "";
  const HOR = 170;
  b += g(P(poly([[-20, HOR], [SQ + 20, HOR], [SQ + 20, SQ + 20], [-20, SQ + 20]]), W_[1]), null);
  b += g(P(poly([[-20, HOR + 60], [SQ + 20, HOR + 60], [SQ + 20, SQ + 20], [-20, SQ + 20]]), W_[0]), "paperFlat");
  b += g(crests(-20, SQ + 20, 290, 70, 5, SEA.surfaceLight), "paperCut");
  // đá ướt sẫm sát mép nước, có rong nâu (trơn): lớp mặt trước, vỉa sẫm hơn lệch xuống (không thành viền)
  b += g(P(`M-20 318 C140 290 300 312 470 294 C640 278 820 302 1044 286 L1044 1044 L-20 1044 Z`, mix(SHORE.rock, SHORE.rockDeep, 0.5)), "paperE");
  b += g(P(`M-20 360 C150 336 310 352 480 338 C650 322 830 344 1044 330 L1044 1044 L-20 1044 Z`, mix(SHORE.rockDeep, SEA.weedDeep, 0.3)), "paperFlat");
  let weed = "";
  const rw = rng(31);
  for (let i = 0; i < 26; i++) {
    const x = -10 + i * 42 + rw() * 20, y = 336 + rw() * 46 - (i % 5) * 3, len = 26 + rw() * 22, ang = -90 + (rw() - 0.5) * 70;
    const rad = (ang * Math.PI) / 180, tx = x + Math.cos(rad) * len, ty = y + Math.sin(rad) * len;
    weed += P(`M${r2(x - 7)} ${r2(y)} Q${r2((x + tx) / 2 - 9)} ${r2((y + ty) / 2)} ${r2(tx)} ${r2(ty)} Q${r2((x + tx) / 2 + 9)} ${r2((y + ty) / 2)} ${r2(x + 7)} ${r2(y)} Z`, i % 2 ? SEA.weed : SEA.weedDeep);
  }
  b += g(weed, "paperFlat");
  // đá khô: các phiến đá góc cạnh xám nâu nhạt ghép sát nhau, mỗi phiến một sắc hơi khác, khe giữa là lớp đá sẫm
  const dryA = mix(T.giay_lom, T.chu_phu, 0.22), dryB = mix(T.giay_lom, T.chu_phu, 0.32), dryC = mix(T.giay_lom_deep, T.chu_phu, 0.2);
  b += g(P(`M-20 410 C140 386 300 400 470 384 C640 370 820 390 1044 376 L1044 1044 L-20 1044 Z`, mix(T.giay_lom_deep, T.chu_phu, 0.5)), "paperE");
  const slabs = [
    [[-20, 420], [150, 398], [250, 412], [236, 520], [120, 560], [-20, 548]], [[262, 414], [420, 396], [480, 404], [452, 470], [300, 486], [250, 470]],
    [[496, 402], [700, 386], [760, 396], [770, 462], [640, 476], [480, 470]], [[778, 394], [1044, 380], [1044, 520], [900, 540], [790, 500]],
    [[-20, 566], [126, 574], [250, 540], [276, 660], [150, 712], [-20, 700]], [[760, 478], [900, 552], [1044, 536], [1044, 700], [880, 716], [770, 660]],
    [[-20, 716], [160, 724], [300, 676], [420, 690], [440, 860], [260, 900], [-20, 880]], [[456, 680], [600, 664], [760, 676], [880, 730], [860, 880], [640, 900], [470, 860]],
    [[880, 736], [1044, 716], [1044, 900], [890, 896]], [[-20, 896], [260, 916], [460, 876], [660, 916], [880, 912], [1044, 916], [1044, 1044], [-20, 1044]],
  ];
  slabs.forEach((pts, i) => {
    b += g(P(poly(pts), [dryA, dryB, dryC][i % 3]), "paperFlat");
  });
  // vũng triều: hõm đá sẫm, nước gỉ đồng trong, mép sáng
  const pool = blob([[300, 540], [420, 484], [600, 480], [740, 520], [724, 616], [560, 654], [380, 642], [292, 594]]);
  b += g(P(pool, mix(T.giay_lom_deep, T.chu_phu, 0.55)), "paperE");
  b += g(P(blob([[312, 548], [424, 496], [598, 492], [730, 530], [712, 610], [558, 644], [384, 632], [304, 592]]), W_[0]), "paperCut");
  b += g(P(`M344 546 C420 516 520 510 600 514 C520 518 430 526 356 558 Z`, SEA.surfaceLight), "paperCut");
  b += starfish({ x: 470, y: 574, r: 34, rot: 10 });
  b += snail({ x: 600, y: 586, r: 11 }) + snail({ x: 636, y: 558, r: 9, dir: -1 }) + snail({ x: 380, y: 596, r: 9 });
  b += g(P(`M640 626 C660 606 690 604 700 586 C694 616 670 632 640 626 Z`, SEA.weed) + P(`M330 574 C318 556 330 534 322 518 C342 538 340 560 330 574 Z`, SEA.weed), "paperFlat");
  // hai người ngồi xổm trên phiến đá khô gần người xem, quay lưng, nhìn xuống vũng
  b += personCrouch({ x: 340, y: 930, h: 330, shirt: T.gi_dong, pants: SHORE.pantsA, skin: SHORE.skinA });
  b += personCrouch({ x: 680, y: 936, h: 250, shirt: T.do_son, pants: SHORE.pantsC, skin: SHORE.skinC, kid: true });
  return seaDoc(SQ, SQ, b, { seed: 14 });
}

// ===========================================================================
// Bài 3 · explore_tide (vuông, phương án dự phòng của brief: không có cặp ảnh thật cùng chỗ, cùng góc với giấy
// phép nhận được). Chuỗi hai khung xếp trên dưới, cùng một bãi cát nhìn ngang: bãi dốc thoai thoải từ trái (biển)
// lên phải (bờ); mốc chung là một tảng đá có cây nhỏ trên đỉnh và hàng cây trên bờ. Trên: triều lên, nước dâng sát
// chân tảng đá, gần như không còn bãi. Dưới: triều xuống, lộ bãi cát ướt rộng, vài vũng nước, mép biển lùi ra xa.
// Không Mặt Trăng, không Mặt Trời, không mũi tên, không người.
function beachFrame(high, uid) {
  const ground = [[-20, 360], [120, 346], [260, 320], [400, 290], [520, 260], [600, 236], [660, 200], [700, 168], [FW + 20, 150]];
  const sea = high ? 252 : 340;
  let b = "";
  b += g(P(poly([[-20, -20], [FW + 20, -20], [FW + 20, FH + 20], [-20, FH + 20]]), T.giay), null);
  b += g(P(poly([[-20, sea], [FW + 20, sea], [FW + 20, FH + 20], [-20, FH + 20]]), W_[1]), null);
  b += g(crests(-20, FW + 20, sea, 70, 5, W_[2]), "paperFlat");
  const close = (pts, dy = 0) => poly([...pts.map(([x, y]) => [x, y + dy]), [FW + 20, FH + 30], [-20, FH + 30]]);
  // hàng cây trên bờ (sau bãi)
  let trees = "";
  for (const [x, y, s] of [[690, 168, 26], [724, 160, 32], [756, 156, 24]]) trees += tree({ x, y, s });
  b += trees;
  // bãi: cát ướt dưới, cát khô phía trên (cao hơn đường triều cao)
  b += g(P(close(ground), SHORE.sandWet), "paperE");
  b += `<defs><clipPath id="sand${uid}"><rect x="-20" y="-20" width="${FW + 40}" height="${244}"/></clipPath></defs><g clip-path="url(#sand${uid})">${g(P(close(ground), SHORE.sandDry), "paperCut")}</g>`;
  b += g(P(close(ground, 70), mix(SHORE.sandWet, T.nau_dat, 0.25)), "paperFlat");
  // tảng đá mốc có cây nhỏ trên đỉnh (chân đá ở x 470–580)
  const rockPts = [[484, 284], [478, 220], [494, 156], [530, 140], [566, 156], [576, 214], [570, 266], [530, 280]];
  b += g(P(blob(rockPts.map(([x, y]) => [x + 9, y + 6])), SHORE.rockDeep), "paperE");
  b += g(P(blob(rockPts), SHORE.rock), "paperFlat");
  b += g(P(blob([[492, 150], [530, 128], [566, 150], [530, 160]]), SEA.grassDeep), "paperFlat");
  b += tree({ x: 522, y: 140, s: 22 }) + tree({ x: 546, y: 142, s: 17 });
  if (!high) {
    // vũng nước trên cát ướt
    b += g(P(`M150 352 C180 340 240 340 262 350 C236 358 178 360 150 352 Z`, W_[0]) + P(`M330 318 C352 308 400 308 414 316 C396 324 350 326 330 318 Z`, W_[0]), "paperCut");
    b += g(circle(214, 372, 5, mix(SHORE.sandWet, T.nau_dat, 0.4)) + circle(380, 340, 4, mix(SHORE.sandWet, T.nau_dat, 0.4)), "paperCut");
  } else {
    // nước triều lên phủ bãi tới chân tảng đá (giấy trong mờ, thấy mờ cát)
    b += g(P(poly([[-20, sea + 4], [FW + 20, sea + 4], [FW + 20, FH + 20], [-20, FH + 20]]), W_[1], ` opacity="0.7"`), "paperFlat");
  }
  return b;
}
function tideSquare() {
  const x0 = (SQ - FW) / 2, gap = 36, y0 = (SQ - 2 * FH - gap) / 2;
  let b = `<rect width="${SQ}" height="${SQ}" fill="${T.diep}"/>`;
  const sh = `<filter id="frameSh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="${T.muc_bong}" flood-opacity="0.3"/></filter>`;
  for (const [i, high] of [[0, true], [1, false]]) {
    const y = y0 + i * (FH + gap);
    b += `<rect x="${x0}" y="${y}" width="${FW}" height="${FH}" rx="8" fill="${T.giay}" filter="url(#frameSh)"/>`;
    b += `<defs><clipPath id="tf${i}"><rect x="0" y="0" width="${FW}" height="${FH}" rx="8"/></clipPath></defs>`;
    b += `<g transform="translate(${x0} ${y})"><g clip-path="url(#tf${i})">${beachFrame(high, i)}</g></g>`;
  }
  return seaDoc(SQ, SQ, b, { seed: 15, bg: T.diep, extraDefs: sh });
}

// ===========================================================================
// Bài 2 · ba thẻ từ của câu q2 (fill_blank_bank, 1:1): không có ảnh chụp "muối đang tan trong cốc nước" với giấy
// phép nhận được (đã tìm Commons, Openverse 23/11), nên cả ba thẻ của câu là giấy cắt (một câu một kiểu hình).
// Cốc thuỷ tinh: giấy trong mờ, không nét. freeze: nước đá trong cốc; dissolve: thìa nghiêng đổ muối, hạt muối chìm
// xuống mờ dần trong nước; burn: một cây nến cháy.
const L2 = "vi-sao-nuoc-bien-man";
function glass(cx, top, bottom, wTop, wBot, waterTop) {
  const wl = wTop - ((wTop - wBot) * (waterTop - top)) / (bottom - top);
  let b = "";
  b += g(P(poly([[cx - wTop / 2, top], [cx + wTop / 2, top], [cx + wBot / 2, bottom], [cx - wBot / 2, bottom]]), mix(T.giay, T.cham, 0.1)), "paperE");
  b += g(P(poly([[cx - wl / 2 + 8, waterTop], [cx + wl / 2 - 8, waterTop], [cx + wBot / 2 - 8, bottom - 12], [cx - wBot / 2 + 8, bottom - 12]]), W_[0], ` opacity="0.85"`), "paperCut");
  b += g(P(`M${cx - wl / 2 + 8} ${waterTop} Q${cx} ${waterTop + 14} ${cx + wl / 2 - 8} ${waterTop} Q${cx} ${waterTop - 10} ${cx - wl / 2 + 8} ${waterTop} Z`, SEA.surfaceLight), "paperCut");
  // vệt sáng trên thành cốc
  b += g(P(poly([[cx - wTop / 2 + 26, top + 30], [cx - wTop / 2 + 46, top + 30], [cx - wBot / 2 + 40, bottom - 40], [cx - wBot / 2 + 26, bottom - 40]]), T.giay, ` opacity="0.7"`), "paperCut");
  // đáy cốc dày
  b += g(P(poly([[cx - wBot / 2, bottom - 14], [cx + wBot / 2, bottom - 14], [cx + wBot / 2 - 4, bottom + 6], [cx - wBot / 2 + 4, bottom + 6]]), mix(T.giay, T.cham, 0.2)), "paperFlat");
  return b;
}
function tabletop() {
  return g(P(poly([[-20, 820], [SQ + 20, 820], [SQ + 20, SQ + 20], [-20, SQ + 20]]), T.giay_lom), "paperE");
}
// Hình câu hỏi q2 (4:3): một cốc thuỷ tinh đầy nước trong, không muối, thìa, đá, lửa; cùng cốc, mặt bàn với ba thẻ.
function glassOnly43() {
  const W = 1024, H = 768;
  let b = g(P(poly([[-20, 640], [W + 20, 640], [W + 20, H + 20], [-20, H + 20]]), T.giay_lom), "paperE");
  b += glass(512, 170, 640, 360, 290, 215);
  return seaDoc(W, H, b, { seed: 24 });
}
function freezeCard() {
  let b = tabletop() + glass(512, 300, 820, 380, 300, 420);
  const cubes = [[460, 470, 0], [560, 500, 14], [500, 590, -10], [580, 640, 6], [450, 700, -6]];
  for (const [x, y, r] of cubes) {
    const sq = (k, dx, dy) => `<rect x="${x - k / 2 + dx}" y="${y - k / 2 + dy}" width="${k}" height="${k}" rx="14" transform="rotate(${r} ${x} ${y})" fill="${dx ? SHORE.iceShade : T.giay}"/>`;
    b += g(sq(96, 6, 8), "paperFlat") + g(sq(92, 0, 0), "paperFlat");
  }
  return seaDoc(SQ, SQ, b, { seed: 21 });
}
function dissolveCard() {
  let b = tabletop() + glass(560, 380, 820, 360, 290, 470);
  // thìa nghiêng phía trên bên trái cốc, đầu thìa trên miệng cốc
  b += g(`<g transform="rotate(28 400 250)">${P(`M120 236 L360 236 Q372 236 372 250 Q372 264 360 264 L120 264 Q108 264 108 250 Q108 236 120 236 Z`, mix(T.giay_lom_deep, T.cham, 0.25))}<ellipse cx="440" cy="250" rx="84" ry="46" fill="${mix(T.giay_lom_deep, T.cham, 0.25)}"/>${`<ellipse cx="446" cy="244" rx="66" ry="32" fill="${T.giay}"/>`}</g>`, "paperE");
  // dòng muối rơi: hạt trắng, rồi trong nước hạt mờ dần, nhỏ dần
  const rand = rng(17);
  let falling = "", sinking = "";
  for (let i = 0; i < 22; i++) {
    const y = 330 + rand() * 140, x = 536 + (rand() - 0.5) * 34 + (y - 330) * 0.06;
    falling += circle(x, y, 6 + rand() * 3, T.giay);
  }
  for (let i = 0; i < 34; i++) {
    const t = rand(), y = 492 + t * 270, x = 556 + (rand() - 0.5) * (60 + t * 180);
    sinking += circle(x, y, 7 - t * 4, T.giay, ` opacity="${r2(0.95 - t * 0.8)}"`);
  }
  b += g(falling, "paperFlat") + g(sinking, "paperCut");
  return seaDoc(SQ, SQ, b, { seed: 22 });
}
function burnCard() {
  let b = tabletop();
  b += g(P(`M412 820 L612 820 L600 860 L424 860 Z`, mix(T.giay_lom_deep, T.nau_dat, 0.3)), "paperE"); // đĩa nến
  b += g(P(poly([[452, 420], [572, 420], [572, 830], [452, 830]]), mix(T.vang_hoe_light, T.giay, 0.55)), "paperE");
  b += g(P(`M452 420 Q512 446 572 420 L572 440 Q512 466 452 440 Z`, mix(T.vang_hoe_light, T.giay, 0.2)), "paperCut");
  b += g(P(`M540 424 Q552 470 546 520 Q538 470 532 432 Z`, mix(T.vang_hoe_light, T.giay, 0.2)), "paperCut"); // sáp chảy
  b += g(P(poly([[508, 408], [516, 408], [516, 430], [508, 430]]), T.than_tre), "paperFlat"); // bấc
  // ngọn lửa ba lớp, quầng giấy trong mờ
  b += g(circle(512, 330, 120, T.vang_hoe_light, ` opacity="0.22"`), "paperCut");
  b += g(P(`M512 170 C560 260 580 330 548 384 C534 408 490 408 476 384 C444 330 464 260 512 170 Z`, T.vang_hoe), "paperE");
  b += g(P(`M512 236 C540 296 552 340 534 372 C524 390 500 390 490 372 C472 340 484 296 512 236 Z`, T.vang_hoe_light), "paperFlat");
  b += g(P(`M512 316 C526 340 528 362 520 376 C514 384 510 384 504 376 C496 362 498 340 512 316 Z`, T.giay), "paperFlat");
  return seaDoc(SQ, SQ, b, { seed: 23 });
}

// ===========================================================================
// Bài 5 · explore_glow (vuông, sau tester vòng 1 lỗi 3: ảnh chụp chỉ 227 px). Nước biển sâu chàm gần đen; vài con vật
// tự phát sáng: một con cá nhỏ (cá rìu) có hàng đốm sáng dọc bụng, một con sứa có đốm sáng quanh vành dù, vài chấm
// sáng li ti. Đốm sáng là giấy vàng hoè / xanh nhạt hai lớp với quầng giấy trong mờ; thân con vật chỉ sáng hơn nền
// một chút. Không chữ, mũi tên, gradient, viền. Chủ thể trong x 150–880.
function glowSpot(x, y, r, color, halo = 2.4) {
  return g(circle(x, y, r * halo, color, ` opacity="0.16"`) + circle(x, y, r * 1.6, color, ` opacity="0.3"`), "paperCut") + g(circle(x, y, r, color) + circle(x - r * 0.25, y - r * 0.3, r * 0.4, T.giay), "paperFlat");
}
function glowScene(W = SQ, H = SQ, o = {}) {
  const bg = W_[6], deep = mix(W_[6], T.than_tre, 0.35);
  const glowBlue = mix(T.gi_dong, T.giay, 0.62), glowYellow = T.vang_hoe_light;
  let b = "";
  b += g(P(poly([[-20, -20], [W + 20, -20], [W + 20, H + 20], [-20, H + 20]]), bg), null);
  const dy = o.deepY ?? 560;
  b += g(P(`M-20 ${dy} C200 ${dy - 20} 420 ${dy + 20} 640 ${dy - 4} C820 ${dy - 22} 940 ${dy - 8} ${W + 20} ${dy - 14} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, mix(bg, deep, 0.6)), "paperDeep");
  // chấm sáng li ti trôi trong nước
  const rs = rng(44);
  let specks = "";
  for (let i = 0; i < 22; i++) {
    const x = 140 + rs() * (W - 264), y = 60 + rs() * (H - 140);
    specks += circle(x, y, 2.5 + rs() * 2.5, i % 3 ? glowBlue : glowYellow, ` opacity="${r2(0.45 + rs() * 0.4)}"`);
  }
  b += g(specks, "paperCut");
  // cá rìu nhìn ngang, đầu quay trái: thân dẹt cao như lưỡi rìu, đuôi nhỏ; hàng đốm sáng xanh dọc bụng
  const fx = o.fx ?? 400, fy = o.fy ?? 330, body = mix(mix(bg, T.giay_lom_deep, 0.24), T.cham, 0.25), fin = mix(bg, T.giay_lom_deep, 0.14);
  b += g(P(`M${fx - 178} ${fy - 30} C${fx - 140} ${fy - 70} ${fx - 40} ${fy - 84} ${fx + 70} ${fy - 50} C${fx + 104} ${fy - 36} ${fx + 120} ${fy - 18} ${fx + 130} ${fy - 6} L${fx + 130} ${fy + 14} C${fx + 90} ${fy + 50} ${fx - 10} ${fy + 108} ${fx - 70} ${fy + 92} C${fx - 120} ${fy + 72} ${fx - 150} ${fy + 20} ${fx - 162} ${fy - 6} L${fx - 186} ${fy - 14} Z`, body), "paperDeep");
  b += g(P(poly([[fx + 124, fy + 4], [fx + 200, fy - 50], [fx + 186, fy + 4], [fx + 200, fy + 58]]), fin) + P(poly([[fx - 46, fy - 72], [fx + 24, fy - 66], [fx - 24, fy - 116]]), fin), "paperDeep");
  b += g(P(`M${fx - 140} ${fy - 4} C${fx - 100} ${fy + 30} ${fx - 40} ${fy + 70} ${fx + 20} ${fy + 70} C${fx - 40} ${fy + 56} ${fx - 100} ${fy + 22} ${fx - 140} ${fy - 4} Z`, mix(body, T.giay, 0.12)), "paperCut");
  for (let i = 0; i < 8; i++) {
    const t = i / 7, x = fx - 120 + t * 200, y = fy + 30 + Math.sin(t * Math.PI) * 52 - t * 10;
    b += glowSpot(x, y, 6.5, glowBlue, 2.2);
  }
  // sứa: dù trong mờ, vành có đốm sáng vàng hoè, xúc tu mảnh
  const jx = o.jx ?? 640, jy = o.jy ?? 640, R = o.R ?? 120;
  let tent = "";
  for (let i = 0; i < 7; i++) {
    const x0 = jx - R * 0.7 + (i * R * 1.4) / 6, len = (o.tent ?? 170) + (i % 3) * (o.tentStep ?? 50), sway = (i % 2 ? 1 : -1) * 18;
    tent += P(`M${r2(x0 - 3)} ${jy + 6} Q${r2(x0 + sway)} ${r2(jy + len / 2)} ${r2(x0 + sway * 0.4)} ${r2(jy + len)} Q${r2(x0 + sway + 5)} ${r2(jy + len / 2)} ${r2(x0 + 3)} ${jy + 6} Z`, mix(bg, T.giay, 0.35), ` opacity="0.7"`);
  }
  b += g(tent, "paperCut");
  b += g(P(`M${jx - R} ${jy + 10} C${jx - R} ${jy - R * 1.05} ${jx + R} ${jy - R * 1.05} ${jx + R} ${jy + 10} C${jx + R * 0.5} ${jy - 14} ${jx - R * 0.5} ${jy - 14} ${jx - R} ${jy + 10} Z`, mix(bg, T.giay, 0.4), ` opacity="0.62"`), "paperDeep");
  b += g(P(`M${jx - R * 0.6} ${jy - 20} C${jx - R * 0.5} ${jy - R * 0.85} ${jx + R * 0.5} ${jy - R * 0.85} ${jx + R * 0.6} ${jy - 20} C${jx + R * 0.3} ${jy - 36} ${jx - R * 0.3} ${jy - 36} ${jx - R * 0.6} ${jy - 20} Z`, mix(bg, T.giay, 0.55), ` opacity="0.5"`), "paperCut");
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (1 - i / 8), x = jx + Math.cos(a) * R * 0.92, y = jy + 6 - Math.sin(a) * R * 0.2 + (i % 2) * 4;
    b += glowSpot(x, y, 7, glowYellow, 2.4);
  }
  b += glowSpot(jx - 30, jy - 60, 5, glowBlue, 2) + glowSpot(jx + 34, jy - 70, 5, glowBlue, 2);
  // con thứ ba: một con mực nhỏ xa xa chỉ thấy hai đốm sáng (nhắc rằng nhiều con vật biển sâu phát sáng)
  const [sx, sy] = o.far ?? [250, 760];
  b += glowSpot(sx, sy, 6, glowYellow, 2.2) + glowSpot(sx + 24, sy + 12, 4.5, glowYellow, 2.2);
  return seaDoc(W, H, b, { seed: 25, bg });
}

const glowSquare = () => glowScene();
// Từ `glow` (thẻ từ 4:3, tester vòng 2 lỗi 5): cắt riêng, cá trên trái, sứa phải, xúc tu ngắn lại để không chạm mép dưới.
const glow43 = () => glowScene(1024, 768, { fx: 360, fy: 250, jx: 680, jy: 400, R: 110, tent: 150, tentStep: 40, deepY: 430, far: [230, 600] });

// ===========================================================================
const jobs = [
  [`${L1}.learn.explore.explore_trench`, trenchSquare],
  [`${L1}.q4`, seaHidden43],
  [`${L1}.q4.q4_shelf`, cardShelf],
  [`${L1}.q4.q4_plain`, cardPlain],
  [`${L1}.q4.q4_trench`, cardTrench],
  [`${L1}.vocab.trench`, trench43],
  [`${L3}.learn.explore.explore_grown_up`, grownUpBeach],
  [`${L3}.learn.explore.explore_tide`, tideSquare],
  [`${L2}.q2`, glassOnly43],
  [`${L2}.q2.q2_freeze`, freezeCard],
  [`${L2}.q2.q2_dissolve`, dissolveCard],
  [`${L2}.q2.q2_burn`, burnCard],
  [`${L5}.learn.explore.explore_light`, lightSquare],
  [`${L5}.learn.explore.explore_glow`, glowSquare],
  [`${L5}.vocab.glow`, glow43],
  [`${L6}.learn.explore.explore_migrate`, migrateSquare],
  [`${L6}.vocab.migrate`, migrate43],
  [`${L7}.learn.explore.explore_zone`, zoneSquare],
  [`${L7}.learn.explore.explore_safe`, safeSquare],
];

const OUTBASE = path.join(os.tmpdir(), "sk066-render");
const svgDir = toRepo ? path.join(REPO, "design/illustrations/dai-duong/svg") : path.join(OUTBASE, "svg");
const jpgDir = toRepo ? path.join(REPO, "content/images/own/dai-duong") : path.join(OUTBASE, "jpg");
mkdirSync(svgDir, { recursive: true });
mkdirSync(jpgDir, { recursive: true });
for (const [name, make] of jobs) {
  if (filter && !name.includes(filter)) continue;
  const svg = await make();
  writeFileSync(path.join(svgDir, `${name}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
  console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
console.log("svg:", svgDir, "\njpg:", jpgDir);
