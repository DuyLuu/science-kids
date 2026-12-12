// SK-169 (designer 12/12): năm hình giấy cắt vuông 1:1 cho bài Đá bị bào mòn theo thời gian (da-va-dat/da-bi-bao-mon-theo-thoi-gian):
//   Chơi xếp thứ tự   arrange_crack (rễ cây len vào khe đá) · arrange_pieces (đống đá vụn) · arrange_carried (sông mang đá vụn và bùn)
//   Quiz câu 5        q5_grass (bờ sông phủ cỏ, rễ cỏ giữ đất) · q5_trees (hàng cây non mới trồng sát mép nước, rễ bám đất bờ)
// Cùng một bảng màu và cùng một tay; không người, không chữ. Chạy từ gốc repo:  node design/illustrations/sk169/sk169-weathering.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, wave, tree, emit, chunk, rng } from "./lib.mjs";
const only = process.argv[2];
const S = 1024;
const C = { sky: "#D4E1E4", cloud: "#EEF3F2", earth: "#B8996C", earthDeep: "#8E6E49", earthDark: "#6F5236", rock: "#8F918C", rockHi: "#ABADA7", rockLo: "#6F7174", crackC: "#3F4042",
  root: "#6B4A2B", rootHi: "#8A6440", grass: "#6AAA4D", grassDeep: "#4E8A3C", grassDark: "#3F7A33", water: "#A58B63", waterHi: "#CDB992", river: "#8FB0BD", riverHi: "#B8D2DC", hill: "#86A68A" };
const sky = () => rect(0, 0, S, S, C.sky) + g(p(blob([[-60, 90], [120, 60], [300, 84], [360, 140], [160, 170], [-40, 160]]), C.cloud) + p(blob([[650, 130], [820, 90], [1010, 112], [1090, 170], [900, 200], [690, 190]]), C.cloud), "paperFlat");
function tufts(y, x0, x1, step, seed, h = 40) {
  const r = rng(seed); let s = "";
  for (let x = x0; x < x1; x += step) { const hh = h * (0.7 + r() * 0.6); const xx = x + r() * 20; s += p(poly([[xx - 7, y + 4], [xx - 2, y - hh], [xx + 2, y + 4]]), C.grassDark) + p(poly([[xx, y + 4], [xx + 9, y - hh * 0.8], [xx + 13, y + 4]]), C.grassDeep); }
  return g(s, "paperCut");
}
function crack() {
  let b = sky();
  b += g(p(blob([[-40, 560], [220, 480], [520, 520], [820, 470], [1064, 540], [1064, 1064], [-40, 1064]]), C.hill), "paperFlat");
  b += g(p(wave(790, 26, 4, S, S, 6), C.earth));
  b += g(p(wave(900, 20, 8, S, S, 6), C.earthDeep), "paperFlat");
  // tảng đá lớn: một khối, có vết nứt dài nhưng chưa tách
  b += g(p(blob([[150, 760], [130, 520], [230, 340], [440, 270], [680, 290], [830, 400], [880, 600], [860, 770], [640, 820], [330, 820]]), C.rock), "paperLift");
  b += g(p(blob([[220, 460], [300, 350], [470, 300], [640, 320], [560, 400], [380, 420]]), C.rockHi), "paperCut");
  b += g(p(blob([[640, 560], [830, 500], [860, 650], [830, 770], [620, 800]]), C.rockLo), "paperCut");
  const cr = [[470, 292], [520, 380], [470, 470], [540, 560], [500, 650], [530, 735]];
  b += g(p(ribbon(cr, 30, 6), C.crackC), "paperCut");
  // cây cổ thụ: thân từ mép trên, rễ to len vào khe nứt
  b += g(p(poly([[560, -10], [690, -10], [700, 120], [660, 250], [600, 250], [560, 120]]), C.root), "paperE");
  b += g(p(ribbon([[640, 150], [600, 230], [540, 300], [500, 380], [492, 450]], 62, 16), C.root) + p(ribbon([[650, 160], [700, 250], [740, 330], [770, 400]], 46, 12), C.root) + p(ribbon([[600, 170], [540, 190], [470, 220], [390, 260]], 40, 10), C.root), "paperE");
  b += g(p(ribbon([[640, 150], [606, 220], [548, 296], [510, 372]], 18, 5), C.rootHi), "paperCut");
  b += tufts(795, 20, 130, 26, 3) + tufts(800, 820, 1010, 26, 4);
  return svgDoc(S, S, 31, b);
}
function pieces() {
  let b = sky();
  b += g(p(blob([[-40, 520], [260, 440], [560, 500], [860, 430], [1064, 490], [1064, 1064], [-40, 1064]]), C.hill), "paperFlat");
  b += g(p(wave(620, 24, 6, S, S, 6), C.earth));
  b += g(p(wave(860, 20, 2, S, S, 6), C.earthDeep), "paperFlat");
  // mép dưới của tảng đá cũ ở trên cùng khung (cắt khỏi khung)
  b += g(p(poly([[-20, -20], [1044, -20], [1044, 150], [900, 190], [760, 150], [620, 215], [470, 160], [320, 205], [170, 150], [60, 185], [-20, 150]]), C.rock), "paperE");
  b += g(p(poly([[-20, -20], [560, -20], [520, 120], [380, 100], [200, 130], [-20, 110]]), C.rockHi), "paperCut");
  const r = rng(14); let cs = "";
  const spots = [[512, 770, 70], [400, 800, 58], [630, 800, 60], [330, 850, 48], [700, 855, 52], [470, 720, 50], [580, 715, 46], [520, 650, 42], [280, 905, 36], [760, 910, 38], [420, 880, 40], [610, 880, 44], [200, 880, 26], [850, 890, 24], [540, 920, 30]];
  spots.forEach(([x, y, s], i) => { cs += chunk(x, y, s, 40 + i * 7, i % 3 === 0 ? C.rockLo : i % 3 === 1 ? C.rock : C.rockHi, C.rockHi); });
  b += cs;
  b += tufts(640, 80, 260, 30, 5, 34) + tufts(640, 800, 980, 30, 6, 34);
  return svgDoc(S, S, 32, b);
}
function carried() {
  let b = rect(0, 0, S, S, C.grass);
  b += g(p(wave(120, 30, 3, S, S, 6), C.grassDeep), "paperFlat");
  // dòng sông nâu đục chảy ngang, uốn nhẹ
  const top = [[-40, 330], [200, 300], [430, 350], [680, 320], [1064, 360]], bot = [[1064, 700], [700, 690], [430, 730], [200, 690], [-40, 720]];
  b += g(p(poly([...top, ...bot]), C.water), "paperLift");
  b += g(p(poly([[-40, 392], [200, 362], [430, 410], [680, 380], [1064, 420], [1064, 640], [700, 630], [430, 670], [200, 630], [-40, 660]]), "#98805B"), "paperCut");
  // vệt dòng chảy
  let st = ""; [[420, 150, 130], [470, 100, 500], [520, 170, 800], [580, 120, 300], [620, 140, 680], [450, 90, 900], [640, 100, 120]].forEach(([y, w, cx]) => { st += p(`M${cx - w / 2} ${y} Q${cx} ${y - 8} ${cx + w / 2} ${y} Q${cx} ${y + 6} ${cx - w / 2} ${y} Z`, C.waterHi); });
  b += g(st, "paperCut");
  // đá vụn và bùn trôi theo dòng
  const ch = [[180, 520, 26], [300, 590, 20], [420, 470, 30], [520, 560, 22], [640, 500, 26], [740, 600, 34], [860, 470, 22], [920, 560, 28], [560, 640, 16], [360, 640, 14], [820, 520, 12]];
  b += ch.map(([x, y, s], i) => chunk(x, y, s, 60 + i * 5, i % 2 ? C.rock : C.rockLo, C.rockHi)).join("");
  let mud = ""; [[250, 450, 10], [470, 620, 8], [600, 440, 9], [690, 660, 10], [800, 430, 8], [140, 600, 7], [980, 500, 9]].forEach(([x, y, s]) => { mud += circle(x, y, s, C.earthDark); });
  b += g(mud, "paperCut");
  b += tree(120, 250, 130, C.grassDark, C.grassDeep) + tree(860, 260, 120, C.grassDark, C.grassDeep) + tree(470, 230, 100, C.grassDark, C.grassDeep);
  b += tufts(950, 60, 960, 90, 8, 36);
  b += tree(250, 960, 150, C.grassDark, C.grassDeep) + tree(780, 980, 160, C.grassDark, C.grassDeep);
  return svgDoc(S, S, 33, b);
}
// bờ sông cắt ngang: cỏ phủ / cây non; mặt cắt đất lộ ra, rễ nằm trong đất
function bank(kind) {
  let b = sky();
  b += g(p(blob([[-40, 380], [240, 320], [520, 370], [820, 310], [1064, 360], [1064, 600], [-40, 600]]), C.hill), "paperFlat");
  // nước ở dưới
  b += rect(0, 700, S, 330, C.river);
  b += g(p(poly([[-20, 770], [180, 760], [380, 780], [600, 760], [820, 778], [1044, 764], [1044, 1044], [-20, 1044]]), "#7EA2B8"), "paperCut");
  let st = ""; [[850, 160, 200], [900, 120, 620], [960, 180, 880], [830, 100, 760], [940, 100, 360]].forEach(([y, w, cx]) => { st += p(`M${cx - w / 2} ${y} Q${cx} ${y - 6} ${cx + w / 2} ${y} Q${cx} ${y + 5} ${cx - w / 2} ${y} Z`, C.riverHi); });
  b += g(st, "paperCut");
  // đất bờ (mặt cắt)
  b += g(p(poly([[-20, 480], [1044, 470], [1044, 705], [900, 720], [720, 700], [520, 722], [320, 702], [120, 716], [-20, 704]]), C.earth), "paperE");
  b += g(p(poly([[-20, 600], [1044, 590], [1044, 705], [900, 720], [720, 700], [520, 722], [320, 702], [120, 716], [-20, 704]]), C.earthDeep), "paperCut");
  if (kind === "grass") {
    // cỏ dày phủ kín mặt bờ; rễ cỏ lộ nhẹ ở mép đất sát nước
    let blades = ""; const r = rng(77);
    for (let x = -10; x < 1040; x += 14) { const h = 70 + r() * 50; blades += p(poly([[x - 9, 486], [x + 1, 486 - h], [x + 14, 486]]), r() > 0.5 ? C.grassDeep : C.grass); }
    b += g(p(poly([[-20, 480], [1044, 470], [1044, 520], [-20, 530]]), C.grassDark) + blades, "paperE");
    b += g(p(poly([[-20, 500], [1044, 492], [1044, 560], [-20, 570]]), C.grassDeep), "paperCut");
    let roots = ""; for (let x = 20; x < 1040; x += 52) { const h = 60 + r() * 90; roots += p(ribbon([[x, 560], [x - 10 + r() * 20, 560 + h * 0.5], [x - 12 + r() * 24, 560 + h]], 9, 3), C.rootHi); }
    b += g(roots, "paperCut");
    b += g(p(poly([[-20, 700], [1044, 716], [1044, 706], [-20, 696]]), C.earthDark), "paperCut");
  } else {
    // mấy cây non thành hàng sát mép nước, rễ bám vào đất bờ; mặt bờ trơ đất, chỉ vài nhúm cỏ
    b += g(p(poly([[-20, 470], [1044, 462], [1044, 492], [-20, 500]]), "#9C7C53"), "paperCut");
    const xs = [120, 340, 560, 780, 950];
    let roots = ""; xs.forEach((x, i) => { roots += p(ribbon([[x, 500], [x - 40, 560], [x - 70, 640], [x - 78, 698]], 22, 5), C.root) + p(ribbon([[x, 500], [x + 10, 580], [x + 44, 650], [x + 58, 700]], 20, 5), C.root) + p(ribbon([[x, 500], [x - 6, 590], [x - 4, 680]], 16, 4), C.rootHi); });
    b += g(roots, "paperE");
    xs.forEach((x, i) => { const h = 150 + (i % 2) * 20; b += tree(x, 494, h, C.grassDark, C.grass); });
    b += tufts(490, 220, 280, 22, 12, 26) + tufts(490, 660, 720, 22, 13, 26);
  }
  return svgDoc(S, S, kind === "grass" ? 34 : 35, b);
}
const T = "da-va-dat", L = "da-bi-bao-mon-theo-thoi-gian";
await emit(T, `${L}.arrange.arrange_crack`, crack(), C.sky, only);
await emit(T, `${L}.arrange.arrange_pieces`, pieces(), C.sky, only);
await emit(T, `${L}.arrange.arrange_carried`, carried(), C.grass, only);
await emit(T, `${L}.q5.q5_grass`, bank("grass"), C.sky, only);
await emit(T, `${L}.q5.q5_trees`, bank("trees"), C.sky, only);
