// SK-104 (designer 2, 03/12, lượt 7): hình giấy cắt bài 7 "Chu trình đá" (bài tổng kết)
// (content/scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md, brief "[hình vẽ]").
// Mẫu rockCycleScene (cảnh mặt cắt đủ các chặng; sáu thẻ Sắp xếp là sáu góc phóng to của cùng cảnh),
// graniteMountain (núi có đỉnh hoa cương), squeezeBands (lớp bị ép uốn thành dải xám trắng) ở file này.
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai7.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, T, LY, SC, SED, M, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, uid,
  bandBetween, wobble, skyBand, roundWin, card, run, volcano, lavaStream, rockChunk, sunSky, snowCap,
  grains, GRANITE, quartz, graniteLump, stripedRock, bandedRock, magmaPocket, rainCloud, faultBlock, tree,
} from "./kit57.mjs";

const L = "chu-trinh-da";
const WARM = [LY.mantle.light, LY.mantle.face];
const clipG = (shapeD, inner) => { const id = uid("c7"); return `<defs><clipPath id="${id}"><path d="${shapeD}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; };
const STONE = { face: "#9A968F", deep: "#76726C", light: "#BDB9B2" };

/**
 * Dải lớp từ y0 xuống, n lớp cao h, uốn theo fold(i, x); màu col(i) = { face, deep }. Vẽ từ dưới lên để lớp trên đè.
 */
function bands(x0, x1, y0, n, h, fold, col, { bottom = null } = {}) {
  let s = "";
  for (let i = n - 1; i >= 0; i--) {
    const top = (x) => y0 + i * h + fold(i, x);
    const bot = i < n - 1 ? (x) => y0 + (i + 1) * h + fold(i + 1, x) + 1 : () => bottom ?? y0 + n * h + 400;
    const c = col(i);
    s += gD(pD(bandBetween(x0, x1, top, bot), c.deep), i ? "paperFlat" : "paperE");
    s += gD(pD(bandBetween(x0, x1, (x) => top(x) + 3, bot), c.face), "paperCut");
  }
  return s;
}
const META = [{ face: "#E8E4DC", deep: "#CFCAC0" }, { face: "#9E9A94", deep: "#85817B" }, { face: "#C9C4BB", deep: "#AFAAA1" }, { face: "#7D7973", deep: "#66625D" }];
const mixC = (a, b, k) => ({ face: mix(a.face, b.face, k), deep: mix(a.deep, b.deep, k) });
/** Lớp bị ép: càng xuống càng uốn (biên độ amp0 → amp1) và càng ngả xám trắng. */
const squeezeCol = (i, n) => mixC(SED[i % 4], META[i % 4], Math.min(1, i / (n - 1)) ** 0.8);
function warmBottom(x0, x1, y, yb) {
  return gD(pD(bandBetween(x0, x1, (x) => y + Math.sin(x / 70) * 8, () => yb), LY.mantle.face), "paperFlat") +
    gD(pD(bandBetween(x0, x1, (x) => y + 22 + Math.sin(x / 55 + 1) * 8, () => yb), WARM[0], ' opacity="0.8"'), "paperCut");
}

// ---------------------------------------------------------------------------
// Khởi động w2: núi trẻ nhọn có tuyết, núi già thấp tròn phủ rừng; lớp trầm tích lộ ở sườn
function w2() {
  const { W, H } = Q43;
  const G = H * 0.78;
  let s = skyBand(W, H, SC.skyPale);
  const young = poly([[-20, G], [W * 0.08, H * 0.42], [W * 0.17, H * 0.2], [W * 0.25, H * 0.36], [W * 0.33, H * 0.14], [W * 0.43, H * 0.4], [W * 0.52, G]]);
  const old = `M${r2(W * 0.46)} ${r2(G)} C${r2(W * 0.52)} ${r2(H * 0.52)} ${r2(W * 0.62)} ${r2(H * 0.5)} ${r2(W * 0.7)} ${r2(H * 0.55)} C${r2(W * 0.78)} ${r2(H * 0.46)} ${r2(W * 0.92)} ${r2(H * 0.5)} ${r2(W + 20)} ${r2(H * 0.6)} L${r2(W + 20)} ${r2(G)} Z`;
  const tilt = (i, x) => -(x - W * 0.25) * 0.35 + Math.sin(x / 40 + i) * 6;
  const sedCol = (i) => SED[i % 4];
  s += gD(pD(young, SED[3].deep), "paperLift");
  s += clipG(young, bands(-20, W * 0.6, H * 0.1, 14, 42, tilt, sedCol));
  // tuyết trên hai chóp
  for (const [px, py, lx, rx] of [[W * 0.17, H * 0.2, W * 0.12, W * 0.215], [W * 0.33, H * 0.14, W * 0.27, W * 0.38]]) {
    s += gD(pD(poly([[px, py], [rx, py + H * 0.11], [px + 12, py + H * 0.08], [px - 6, py + H * 0.12], [lx, py + H * 0.1]]), SC.snow), "paperFlat");
  }
  s += gD(pD(old, "#7E9A55"), "paperLift");
  s += clipG(old, bands(W * 0.4, W + 20, H * 0.46, 8, 40, (i, x) => Math.sin(x / 120 + i * 0.3) * 6, sedCol));
  // rừng phủ núi già (chừa vài vệt lớp đá)
  const rand = rng(22);
  let fb = "", ff = "";
  for (let i = 0; i < 70; i++) {
    const x = W * 0.46 + rand() * W * 0.56, y = H * 0.5 + rand() * (G - H * 0.5);
    if (x > W * 0.62 && x < W * 0.7 && y < H * 0.7) continue; // vệt lộ lớp đá
    const r = 18 + rand() * 14;
    fb += cD(x + 3, y + 4, r, M.forestDeep);
    ff += cD(x, y, r * 0.92, rand() > 0.4 ? M.forest : M.forestLight);
  }
  s += clipG(old, gD(fb, "paperFlat") + gD(ff, "paperCut"));
  s += gD(rect(-10, G - 4, W + 20, H - G + 10, M.grassDeep), "paperFlat") + gD(rect(-10, G, W + 20, H - G + 10, M.grass), "paperCut");
  return docLight(W, H, s, { bg: SC.skyPale, seed: 5 });
}

// ---------------------------------------------------------------------------
// Đọc
function readP1() {
  const { W, H } = R32;
  let s = "";
  s += graniteLump(W * 0.5, H * 0.3, 150, 105, 5, 20);
  s += stripedRock(W * 0.27, H * 0.7, 150, 105, 6);
  s += bandedRock(W * 0.73, H * 0.7, 150, 105, 8);
  return card(W, H, s, 5);
}
function readP4() {
  const { W, H } = R32;
  const G = H * 0.36;
  let s = skyBand(W, G + 20, SC.skyPale);
  const mtn = (x) => G - 150 * Math.exp(-Math.pow((x - W * 0.45) / 170, 2)) - 90 * Math.exp(-Math.pow((x - W * 0.75) / 120, 2)) + Math.abs(Math.sin(x / 37)) * 10;
  const n = 9, h = 46;
  const fold = (i, x) => 70 * Math.exp(-Math.pow((x - W * 0.5) / 380, 2)) + Math.sin(x / (70 - i * 4) + i * 0.7) * i * 3.2;
  let under = bands(-20, W + 20, G - 6, n, h, fold, (i) => squeezeCol(i, n), { bottom: H + 10 });
  s += clipG(bandBetween(-20, W + 20, (x) => Math.min(mtn(x), G) - 2, () => H + 10), under);
  // núi trên cùng: đá xám, cạnh sáng, mũ tuyết mỏng
  const mtnD = bandBetween(-20, W + 20, mtn, () => G + 4);
  s += gD(pD(mtnD, SC.rockDeep), "paperE") + gD(pD(bandBetween(-20, W + 20, (x) => mtn(x) + 6, () => G + 4), SC.rock), "paperCut");
  s += gD(pD(bandBetween(W * 0.38, W * 0.52, mtn, (x) => mtn(x) + 26), SC.snow), "paperFlat");
  s += warmBottom(-20, W + 20, H * 0.86, H + 10);
  s += magmaPocket(W * 0.86, H * 0.9, 70, 34);
  return docLight(W, H, s, { bg: SC.skyPale, seed: 4 });
}

/** Mặt hoa cương lốm đốm: nền kem, hạt hồng to, hạt xám trong vừa, đốm đen nhỏ rải không theo lưới. */
function graniteSpeckle(x, y, w, h, seed = 8) {
  const rand = rng(seed);
  const fleck = (cx, cy, r, col) => {
    const k = 5 + Math.floor(rand() * 2), a0 = rand() * Math.PI;
    const pts = [];
    for (let i = 0; i < k; i++) { const a = a0 + (i / k) * Math.PI * 2, rr = r * (0.7 + rand() * 0.5); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.85]); }
    return pD(blob(pts), col);
  };
  let s = rect(x, y, w, h, M.white), pink = "", grey = "", dark = "";
  const area = (w * h) / 1000;
  for (let i = 0; i < area * 3.2; i++) pink += fleck(x + rand() * w, y + rand() * h, 3.2 + rand() * 3.2, rand() > 0.4 ? M.pink : M.pinkDeep);
  for (let i = 0; i < area * 2.2; i++) grey += fleck(x + rand() * w, y + rand() * h, 2.2 + rand() * 2.4, M.clear);
  for (let i = 0; i < area * 2.4; i++) dark += fleck(x + rand() * w, y + rand() * h, 1.1 + rand() * 1.5, M.black);
  return s + gD(pink, "paperCut") + grey + dark;
}
/** Dung nham đã nguội: dải đá sẫm uốn lượn, nở dần về chân núi, mép gợn; lớp dưới lệch xuống phải, vài gờ thừng sáng hơn. */
function cooledFlow(xa, ya, xb, yb, wd, seed = 5) {
  const rand = rng(seed);
  const n = 12, L = [], R = [];
  let ridges = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = xa + (xb - xa) * t + Math.sin(t * 6 + 1.3) * wd * 0.7, y = ya + (yb - ya) * t;
    const w = wd * (0.55 + t * 0.75) + (rand() - 0.5) * 3;
    L.push([x - w, y]);
    R.push([x + w, y]);
    if (i > 0 && i < n && i % 2 === 0) ridges += ell(x + (rand() - 0.5) * w * 0.4, y, w * 0.5, 2.4, "#6A5C51");
  }
  const outline = [...L, ...R.slice().reverse()];
  return gD(pD(poly(outline.map(([x, y]) => [x + 3, y + 4])), SC.lavaCrust), "paperFlat") + gD(pD(poly(outline), "#4E423A"), "paperFlat") + gD(ridges, "paperCut");
}
/** rockCycleScene: thân cảnh 1024×683 (không bọc doc), dùng cho read_p5 và sáu thẻ phóng to. */
function cycleBody() {
  const W = 1024, H = 683, G = 330, SEA = 700, wy = 344;
  const wb = wobble(9, 3, 70);
  const land = (x) => (x < SEA - 30 ? G + wb(x) : x > SEA + 60 ? 430 + wb(x) * 2 : G + (430 - G) * (((x - SEA + 30) / 90) ** 2 * (3 - 2 * ((x - SEA + 30) / 90))));
  let s = skyBand(W, H, SC.skyPale);
  s += sunSky(940, 78, 44, { rays: 10 });
  // lòng đất chung
  s += gD(pD(bandBetween(-20, W + 20, land, () => H + 10), LY.crust.deep), "paperE") + gD(pD(bandBetween(-20, W + 20, (x) => land(x) + 5, () => H + 10), LY.crust.face), "paperCut");
  // dưới núi: lớp uốn lượn xám trắng
  const n = 6;
  s += clipG(blob([[284, 480], [320, 392], [480, 374], [640, 386], [700, 470], [676, 590], [480, 612], [304, 592]]), bands(260, 740, 400, n, 40, (i, x) => Math.sin(x / (34 - i * 2) + i * 0.6) * (8 + i * 2.5), (i) => squeezeCol(i + 2, n + 2), { bottom: 700 }));
  // dưới biển: lớp trầm tích phẳng dày
  s += clipG(bandBetween(SEA - 10, W + 20, (x) => land(x) + 2, (x) => Math.min(610, land(x) + 2 + Math.max(0, x - SEA + 10) * 1.4)), bands(SEA - 20, W + 20, 448, 6, 28, (i, x) => Math.sin(x / 90 + i) * 2, (i) => SED[i % 4], { bottom: 640 }));
  // biển
  s += gD(pD(bandBetween(SEA - 40, W + 20, () => wy, (x) => Math.max(wy, land(x) + 1)), LY.sea.face), "paperFlat");
  let wv = "";
  for (const [x, y] of [[790, 365], [880, 390], [960, 362], [830, 410], [950, 415]]) wv += rect(x, y, 46, 6, LY.sea.light, ' rx="3"');
  s += gD(wv, "paperCut");
  // cửa sông: lớp cát mỏng mới lắng (thấu kính mỏng chồng nhau) trên đáy biển, vài viên sỏi
  for (const [x0, x1, t, c] of [[SEA + 50, SEA + 250, 16, "#D8BE86"], [SEA + 60, SEA + 210, 10, SC.sand], [SEA + 70, SEA + 170, 5, "#EEDDB2"]]) {
    const lensTop = (x) => land(x) + 1 - t * Math.sin((Math.PI * (x - x0)) / (x1 - x0));
    s += gD(pD(bandBetween(x0, x1, lensTop, (x) => land(x) + 2, 5), c), "paperFlat");
  }
  const rp = rng(19);
  for (let i = 0; i < 6; i++) { const x = SEA + 60 + rp() * 160; s += gD(ell(x, land(x) - 14 - rp() * 6, 5 + rp() * 3, 3.5, STONE.face), "paperCut"); }
  // cỏ trên đất liền
  s += gD(pD(bandBetween(-20, SEA - 20, (x) => land(x) - 4, (x) => land(x) + 7), SC.grass), "paperCut");
  // núi lửa nhỏ bên trái: dòng dung nham, đoạn dưới đã nguội sẫm; khối hoa cương lộ ở sườn trái
  s += volcano(150, G + 4, 280, 175, { seed: 6, crater: 0.18 });
  s += cooledFlow(228, G - 82, 262, G - 2, 13, 5);
  s += lavaStream(160, G - 166, 230, G - 74, 12, 3);
  // khối hoa cương lộ: một mảnh giấy tròn mép, lớp dưới xám ấm, hạt nhỏ khe sáng (không thành mảng ghép)
  const gr = [[60, G - 20], [66, G - 48], [92, G - 68], [122, G - 60], [134, G - 34], [120, G - 12], [88, G - 8]];
  s += gD(clipG(blob(gr), graniteSpeckle(30, G - 80, 120, 90, 8)), "paperFlat");
  // ống + túi mác-ma
  s += gD(pD(poly([[144, G - 160], [156, G - 160], [168, 590], [148, 590]]), LY.magma.deep), "paperFlat");
  // dãy núi xám giữa
  const mtn = poly([[300, G + 4], [360, 190], [400, 108], [452, 186], [520, 128], [600, 236], [640, G - 30], [660, G + 4]]);
  s += gD(pD(mtn, SC.rockDeep), "paperE");
  s += gD(pD(poly([[316, G + 2], [366, 196], [400, 116], [418, 170], [398, 250], [372, G + 2]]), SC.rock), "paperCut");
  s += gD(pD(poly([[452, 186], [520, 136], [560, 190], [520, 220], [480, 240]]), SC.rockLight, ' opacity="0.7"'), "paperCut");
  s += gD(pD(poly([[388, 130], [400, 108], [414, 130], [404, 124]]), SC.snow) + pD(poly([[508, 146], [520, 128], [536, 150], [522, 142]]), SC.snow), "paperFlat");
  // vệt băng trắng trong khe giữa hai đỉnh
  s += gD(pD(poly([[446, 190], [458, 186], [470, 236], [462, 262], [452, 240]]), M.ice), "paperFlat");
  // vách dựng phải + đống đá vụn ở chân
  s += gD(pD(poly([[600, 236], [618, 246], [640, G - 30], [628, G - 26]]), "#5E5751"), "paperCut");
  let deb = "";
  const rd = rng(12);
  for (let i = 0; i < 12; i++) deb += rockChunk(612 + rd() * 54, G - 6 - rd() * 18 + (i > 8 ? 6 : 0), 9 + rd() * 9, 7 + rd() * 6, STONE, { seed: 30 + i, sharp: true, n: 6, light: false });
  s += deb;
  // sông từ chân núi ra biển
  s += gD(pD(`M560 ${G - 1} Q620 ${G - 4} 660 ${G + 1} Q700 ${G + 6} ${SEA + 10} ${wy - 2} L${SEA + 10} ${wy + 8} Q690 ${G + 16} 650 ${G + 8} Q610 ${G + 4} 560 ${G + 5} Z`, M.river), "paperFlat");
  // mây mưa trên núi
  s += rainCloud(470, 70, 160, { seed: 7, drops: 8, len: 0.9 });
  // đáy: ánh đỏ cam + túi mác-ma
  s += warmBottom(-20, W + 20, 612, H + 10);
  s += magmaPocket(160, 616, 92, 44);
  return s;
}
const readP5 = () => docLight(R32.W, R32.H, cycleBody(), { bg: SC.skyPale, seed: 6 });
const ZOOM = { magma: [40, 433, 250], sedimentary: [760, 330, 260], deposit: [600, 250, 230], metamorphic: [370, 400, 260], igneous: [12, 140, 280], worn: [372, 36, 304] };
function arr(k) {
  const { W, H } = SQ;
  const [x, y, side] = ZOOM[k];
  const sc = W / side;
  return docLight(W, H, `<g transform="scale(${r2(sc)}) translate(${r2(-x)} ${r2(-y)})">${cycleBody()}</g>`, { bg: SC.skyPale, seed: 6 });
}

function think(k) {
  const { W, H } = R32;
  if (k === "changes") return roundWin(W, H, (cx, cy, r) => bands(cx - r - 10, cx + r + 10, cy - r - 30, 9, 58, (i, x) => Math.sin((x - cx) / 38 + i * 0.5) * 22, (i) => META[i % 4], { bottom: cy + r * 0.55 }) + warmBottom(cx - r - 10, cx + r + 10, cy + r * 0.55, cy + r + 10), { bg: LY.mantle.face });
  if (k === "same") return roundWin(W, H, (cx, cy, r) => bands(cx - r - 10, cx + r + 10, cy - r - 10, 8, (r * 2 + 20) / 8, () => 0, (i) => SED[i % 4], { bottom: cy + r + 10 }), { bg: SED[3].face });
  return roundWin(W, H, (cx, cy, r) => soilPile(cx, cy + r * 0.12, r * 0.78), { bg: SC.card });
}
function soilPile(cx, cy, r) {
  const rand = rng(41);
  let s = "";
  const mound = `M${r2(cx - r)} ${r2(cy + r * 0.35)} Q${r2(cx - r * 0.6)} ${r2(cy - r * 0.55)} ${r2(cx)} ${r2(cy - r * 0.6)} Q${r2(cx + r * 0.6)} ${r2(cy - r * 0.55)} ${r2(cx + r)} ${r2(cy + r * 0.35)} Z`;
  s += gD(pD(mound, M.soilDeep), "paperE") + gD(`<g transform="translate(0 -6)">${pD(mound, M.soil)}</g>`, "paperFlat");
  let cr = "";
  for (let i = 0; i < 46; i++) {
    const a = rand() * Math.PI, d = Math.sqrt(rand());
    const x = cx + Math.cos(a) * r * 0.85 * d * (rand() > 0.5 ? 1 : -1), y = cy + r * 0.25 - Math.sin(a) * r * 0.75 * d;
    cr += cD(x, y, 6 + rand() * 9, rand() > 0.5 ? M.soilLight : M.soilDeep);
  }
  s += gD(cr, "paperCut");
  // rễ cỏ nhỏ (sợi giấy cong mảnh) + vài lá cỏ trên đỉnh
  let roots = "";
  for (const [x0, y0, dx, dy] of [[-0.3, -0.2, -0.25, 0.35], [0.1, -0.3, 0.2, 0.4], [0.35, -0.1, 0.25, 0.3], [-0.05, -0.4, -0.1, 0.45]]) {
    const ax = cx + x0 * r, ay = cy + y0 * r, bx = ax + dx * r, by = ay + dy * r;
    roots += pD(`M${r2(ax - 3)} ${r2(ay)} Q${r2((ax + bx) / 2 + 20)} ${r2((ay + by) / 2)} ${r2(bx)} ${r2(by)} Q${r2((ax + bx) / 2 + 24)} ${r2((ay + by) / 2 - 2)} ${r2(ax + 3)} ${r2(ay)} Z`, M.root);
  }
  s += gD(roots, "paperCut");
  let blades = "";
  for (let i = 0; i < 7; i++) {
    const x = cx - r * 0.3 + i * r * 0.1, y = cy - r * 0.58 + Math.abs(i - 3) * 4, h = 40 + rand() * 30, l = (i - 3) * 6;
    blades += pD(`M${r2(x - 5)} ${r2(y + 6)} Q${r2(x + l * 0.4)} ${r2(y - h * 0.6)} ${r2(x + l)} ${r2(y - h)} Q${r2(x + l * 0.2)} ${r2(y - h * 0.5)} ${r2(x + 5)} ${r2(y + 6)} Z`, i % 2 ? M.grass : M.grassDeep);
  }
  return s + gD(blades, "paperFlat");
}

// ---------------------------------------------------------------------------
// Câu 3, câu 4: khung tròn P45
function q3(k) {
  const { W, H } = P45;
  if (k === "melt") return roundWin(W, H, (cx, cy, r) => magmaPocket(cx, cy - r * 0.42, r * 0.3, r * 0.22) + graniteLump(cx, cy + r * 0.38, r * 0.48, r * 0.33, 5, r * 0.09), { bg: SC.card });
  if (k === "squeeze") return roundWin(W, H, (cx, cy, r) => {
    let s = warmBottom(cx - r - 10, cx + r + 10, cy + r * 0.45, cy + r + 10);
    const bw = r * 0.95, bh = r * 1.0;
    s += clipG(poly([[cx - bw / 2, cy - bh / 2], [cx + bw / 2, cy - bh / 2], [cx + bw / 2, cy + bh / 2], [cx - bw / 2, cy + bh / 2]]), bands(cx - bw / 2 - 5, cx + bw / 2 + 5, cy - bh / 2 - 30, 9, bh / 7, (i, x) => Math.sin((x - cx) / 26 + i * 0.4) * 18, (i) => mixC(SED[i % 4], META[i % 4], 0.35), { bottom: cy + bh / 2 + 10 }));
    for (const side of [-1, 1]) {
      const x0 = cx + side * (bw / 2 + 4), x1 = x0 + side * r * 0.42;
      s += gD(pD(poly([[x0, cy - bh * 0.62], [x1, cy - bh * 0.6], [x1, cy + bh * 0.62], [x0, cy + bh * 0.6]]), STONE.deep)) + gD(pD(poly([[x0 + side * 6, cy - bh * 0.58], [x1, cy - bh * 0.56], [x1, cy + bh * 0.5], [x0 + side * 6, cy + bh * 0.5]]), STONE.face), "paperCut");
    }
    return s;
  }, { bg: SC.card });
  if (k === "layers") return roundWin(W, H, (cx, cy, r) => {
    let s = bands(cx - r - 10, cx + r + 10, cy + r * 0.05, 7, r * 0.15, (i, x) => Math.sin(x / 60 + i) * 3, (i) => SED[i % 4], { bottom: cy + r + 10 });
    const rand = rng(8);
    for (let i = 0; i < 9; i++) s += rockChunk(cx - r * 0.6 + rand() * r * 1.2, cy - r * 0.55 + rand() * r * 0.45, 14 + rand() * 16, 11 + rand() * 10, i % 3 ? STONE : { face: SED[2].face, deep: SED[2].deep, light: "#D08A6C" }, { seed: 50 + i, sharp: true, n: 6, light: false });
    return s;
  }, { bg: SC.card });
  if (k === "polish") return roundWin(W, H, (cx, cy, r) => {
    let s = gD(ell(cx + 6, cy + 14, r * 0.62, r * 0.42, STONE.deep), "paperE") + gD(ell(cx, cy, r * 0.6, r * 0.4, STONE.face), "paperFlat");
    s += gD(ell(cx - r * 0.12, cy - r * 0.08, r * 0.42, r * 0.24, STONE.light, ' opacity="0.7"'), "paperCut");
    s += gD(pD(`M${r2(cx - r * 0.38)} ${r2(cy - r * 0.16)} Q${r2(cx - r * 0.2)} ${r2(cy - r * 0.36)} ${r2(cx + r * 0.12)} ${r2(cy - r * 0.34)} Q${r2(cx - r * 0.16)} ${r2(cy - r * 0.26)} ${r2(cx - r * 0.3)} ${r2(cy - r * 0.08)} Z`, "#FFFFFF", ' opacity="0.85"'), "paperCut");
    return s;
  }, { bg: SC.card });
  return roundWin(W, H, (cx, cy, r) => rockChunk(cx, cy + r * 0.48, r * 0.5, r * 0.28, STONE, { seed: 9, n: 10 }) + rainCloud(cx, cy - r * 0.48, r * 0.8, { seed: 4, drops: 8, len: 1.1 }), { bg: SC.skyPale });
}
function q4(k) {
  const { W, H } = P45;
  if (k === "layers") return roundWin(W, H, (cx, cy, r) => {
    let s = bands(cx - r - 10, cx + r + 10, cy + r * 0.2, 6, r * 0.14, (i, x) => Math.sin(x / 70 + i) * 3, (i) => SED[i % 4], { bottom: cy + r + 10 });
    const rand = rng(3);
    let sp = "";
    for (let i = 0; i < 40; i++) sp += cD(cx - r + rand() * r * 2, cy - r * 0.7 + rand() * r * 0.85, 4 + rand() * 4, rand() > 0.5 ? SED[0].face : SED[1].face, ' opacity="0.9"');
    return s + gD(sp, "paperCut");
  }, { bg: LY.sea.face });
  if (k === "lava") return roundWin(W, H, (cx, cy, r) => {
    let s = gD(rect(cx - r, cy - r, r * 2, r * 2, "#4A3E37"), "paperFlat");
    for (const dx of [-0.45, 0, 0.45]) s += lavaStream(cx + dx * r - r * 0.2, cy - r * 1.05, cx + dx * r + r * 0.2, cy + r * 1.05, r * 0.06, 3 + Math.round(dx * 10));
    return s;
  }, { bg: "#4A3E37" });
  if (k === "crystals") return roundWin(W, H, (cx, cy, r) => {
    let s = "";
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) s += quartz(cx - r * 0.54 + i * r * 0.36, cy - r * 0.5 + j * r * 0.5, r * 0.24, r * 0.44, { rot: 0 });
    return s;
  }, { bg: SC.card });
  return roundWin(W, H, (cx, cy, r) => {
    let s = rockChunk(cx, cy + r * 0.05, r * 0.82, r * 0.6, STONE, { seed: 12, n: 11 });
    const rand = rng(6);
    for (let j = 0; j < 3; j++) {
      let m = "";
      const y = cy - r * 0.32 + j * r * 0.3;
      for (let i = 0; i < 16; i++) m += cD(cx - r * 0.55 + i * r * 0.075, y + (rand() - 0.5) * 10, 10 + rand() * 7, rand() > 0.4 ? M.moss : M.mossLight);
      s += gD(m, "paperFlat");
    }
    return s;
  }, { bg: SC.card });
}

// ---------------------------------------------------------------------------
// Câu 5: graniteMountain khung dọc
function graniteMountain(k) {
  const { W, H } = P45;
  const G = H * 0.8;
  let s = skyBand(W, H, SC.skyPale);
  const mtn = `M${r2(-20)} ${r2(G)} L${r2(W * 0.18)} ${r2(H * 0.48)} Q${r2(W * 0.36)} ${r2(H * 0.24)} ${r2(W * 0.48)} ${r2(H * 0.22)} Q${r2(W * 0.62)} ${r2(H * 0.24)} ${r2(W * 0.78)} ${r2(H * 0.46)} L${r2(W + 20)} ${r2(G)} Z`;
  if (k === "lifted") {
    // bản mờ của lớp trầm tích đã mất trên đỉnh
    const ghostShape = `M${r2(W * 0.1)} ${r2(H * 0.5)} Q${r2(W * 0.3)} ${r2(H * 0.06)} ${r2(W * 0.5)} ${r2(H * 0.05)} Q${r2(W * 0.72)} ${r2(H * 0.07)} ${r2(W * 0.88)} ${r2(H * 0.5)} Z`;
    s += `<g opacity="0.22">${clipG(ghostShape, bands(-20, W + 20, H * 0.03, 8, H * 0.06, (i, x) => Math.sin(x / 90 + i) * 4, (i) => SED[i % 4]))}</g>`;
  }
  s += gD(pD(mtn, SED[3].deep), "paperLift");
  // thân núi: lớp trầm tích dưới, khối hoa cương ở đỉnh
  s += clipG(mtn, bands(-20, W + 20, H * 0.5, 8, H * 0.05, (i, x) => Math.sin(x / 80 + i) * 5, (i) => SED[(i + 1) % 4], { bottom: H }));
  const pluton = `M${r2(W * 0.2)} ${r2(H * 0.6)} Q${r2(W * 0.22)} ${r2(H * 0.2)} ${r2(W * 0.48)} ${r2(H * 0.18)} Q${r2(W * 0.74)} ${r2(H * 0.2)} ${r2(W * 0.76)} ${r2(H * 0.6)} Q${r2(W * 0.48)} ${r2(H * 0.7)} ${r2(W * 0.2)} ${r2(H * 0.6)} Z`;
  s += clipG(mtn, clipG(pluton, grains(0, H * 0.15, W, H * 0.6, 34, GRANITE, { seed: 13, gapCol: "#6E655C", jitter: 0.45 })));
  s += gD(rect(-10, G - 4, W + 20, H - G + 10, M.grassDeep), "paperFlat") + gD(rect(-10, G + 4, W + 20, H - G + 10, M.grass), "paperCut");
  const peak = [W * 0.48, H * 0.22];
  if (k === "lifted") {
    const rand = rng(5);
    for (let i = 0; i < 14; i++) s += rockChunk(W * 0.06 + rand() * W * 0.26 + (i > 7 ? W * 0.56 : 0), G - 4 - rand() * 22, 13 + rand() * 12, 9 + rand() * 8, i % 2 ? STONE : { face: M.pink, deep: M.pinkDeep, light: "#E9B9A6" }, { seed: 60 + i, sharp: true, n: 6, light: false });
  }
  if (k === "lava") {
    s += lavaStream(peak[0], peak[1] + 6, W * 0.66, H * 0.4, 18, 5);
    s += gD(pD(poly([[W * 0.6, H * 0.35], [W * 0.68, H * 0.35], [W * 0.71, H * 0.43], [W * 0.62, H * 0.43]]), SC.lavaCrust), "paperFlat");
  }
  if (k === "river") {
    const path = `M${r2(peak[0] - 8)} ${r2(peak[1] + 8)} Q${r2(W * 0.42)} ${r2(H * 0.42)} ${r2(W * 0.3)} ${r2(H * 0.58)} Q${r2(W * 0.22)} ${r2(H * 0.7)} ${r2(W * 0.18)} ${r2(G)} L${r2(W * 0.3)} ${r2(G)} Q${r2(W * 0.32)} ${r2(H * 0.7)} ${r2(W * 0.38)} ${r2(H * 0.6)} Q${r2(W * 0.48)} ${r2(H * 0.42)} ${r2(peak[0] + 8)} ${r2(peak[1] + 8)} Z`;
    s += gD(pD(path, M.riverDeep), "paperFlat") + gD(`<g transform="translate(-3 -3)">${pD(path, M.river)}</g>`, "paperCut");
    for (const [x, y] of [[W * 0.42, H * 0.36], [W * 0.33, H * 0.56], [W * 0.25, H * 0.7]]) s += graniteLump(x, y, 22, 16, Math.round(x), 7);
  }
  if (k === "grew") {
    for (const [dx, h, rot] of [[-50, 170, -18], [0, 230, 0], [50, 160, 16], [-20, 120, -6], [28, 130, 8]]) s += quartz(peak[0] + dx, peak[1] - h * 0.4 + 20, h * 0.3, h, { rot });
  }
  return docLight(W, H, s, { bg: SC.skyPale, seed: 4 });
}

// Câu mở: núi uốn nếp + khối đứt gãy lệch; dải ấm dưới đáy
function openQ() {
  const { W, H } = R52;
  let s = "";
  const G = H * 0.74;
  const mtn = poly([[20, G], [110, H * 0.36], [170, H * 0.14], [230, H * 0.32], [300, H * 0.1], [380, H * 0.38], [470, G]]);
  s += gD(pD(mtn, SED[3].deep), "paperLift");
  s += clipG(mtn, bands(0, 500, H * 0.05, 12, 30, (i, x) => Math.sin((x - 60) / 55) * 34, (i) => SED[i % 4]));
  s += faultBlock(W * 0.74, H * 0.42, W * 0.3, { state: "slip", off: 0.22, trees: 9 });
  s += warmBottom(-20, W + 20, G + 10, H + 10);
  return card(W, H, s, 5);
}

await run([
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  ...["changes", "soil", "same"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...Object.keys(ZOOM).map((k) => [`${L}.arrange.arrange_${k}`, () => arr(k)]),
  ...["melt", "squeeze", "layers", "polish", "rain"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["layers", "lava", "crystals", "plants"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  ...["lifted", "lava", "river", "grew"].map((k) => [`${L}.q5.q5_${k}`, () => graniteMountain(k)]),
  [`${L}.open_response.open`, openQ],
], "sk104-7");
