// SK-170 (designer 13/12): hình giấy cắt style E thay ảnh thẻ khó nhận ra.
//   thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet  tray.tray_stream_rain · tray.tray_bare_hill
//   thoi-tiet-va-thien-tai/lu-lut-va-han-han      q4.q4_rain (576x800, chỉ mây đen, mưa, núi; không sông)
//   nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao  q5.q5_steam (cốc nóng thấy miệng cốc, nền tối trung tính)
//   anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang  q3.q3_floor (nền rừng tối mờ, 800x1000)
//   da-va-dat/cac-loai-dat-o-viet-nam             vocab.red_soil (đất đỏ nằm trên đá gốc sẫm, 1024x768)
// Chạy từ gốc repo:  node design/illustrations/sk170/sk170-r1.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, wave, tree, emit, chunk, rng } from "../sk169/lib.mjs";
import { defs } from "../sk169/lib.mjs";
const only = process.argv[2];
const S = 1024;
const doc = (W, H, seed, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(seed)}${body}</svg>`;
const slant = (n, seed, x0, x1, y0, y1, col, len = 46, lean = 16, w = 5) => {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); s += p(ribbon([[x, y], [x - lean, y + len]], w, 2), col); }
  return g(s, "paperCut");
};

function streamRain() {
  // nhìn ngang tầm mắt: suối nâu đục dâng sát bờ, chảy xiết, uốn từ xa về gần, đá có bọt trắng, cỏ cây hai bờ, mưa rơi
  const C = { sky: "#B9C0C4", cloud: "#8E979D", cloudLight: "#CDD3D5", far: "#7C9672", far2: "#6B8A66", grass: "#79A64F", grassD: "#5E9040", bankL: "#9BC06A", water: "#9A7A52", waterDeep: "#7E5F3C", flow: "#CDB48A", foam: "#F6F1E4", rock: "#6C7075", rockHi: "#8C9196", rain: "#5F7482", tuft: "#3F7A33" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 30], [200, 10], [460, 50], [760, 20], [1100, 40], [1100, 190], [760, 210], [460, 180], [200, 200], [-60, 170]]), C.cloud) + p(blob([[-60, 140], [300, 120], [640, 160], [1100, 130], [1100, 250], [600, 280], [-60, 250]]), C.cloudLight), "paperFlat");
  b += g(p(blob([[-60, 400], [160, 330], [420, 390], [700, 310], [1100, 390], [1100, 520], [-60, 520]]), C.far), "paperFlat");
  b += g(p(blob([[-60, 450], [260, 400], [560, 440], [860, 390], [1100, 440], [1100, 560], [-60, 560]]), C.far2), "paperFlat");
  b += g(p(poly([[-20, 470], [1044, 470], [1044, 1044], [-20, 1044]]), C.grass), "paperFlat");
  b += g(p(wave(640, 26, 5, S, S, 6), C.grassD), "paperFlat");
  const path = [[640, 470], [600, 560], [690, 660], [540, 790], [420, 930], [380, 1060]];
  b += g(p(ribbon(path, 110, 680), C.bankL), "paperCut");
  b += g(p(ribbon(path, 66, 600), C.water), "paperE");
  b += g(p(ribbon(path.map(([x, y]) => [x - 10, y]), 30, 360), C.waterDeep), "paperCut");
  // vệt chảy theo dòng
  let fl = "";
  [[[630, 500], [610, 560], [660, 630]], [[640, 650], [640, 720], [560, 780]], [[560, 800], [500, 850], [470, 910]], [[500, 920], [450, 980], [430, 1040]], [[700, 700], [650, 770], [590, 830]], [[400, 900], [370, 960], [350, 1030]]].forEach((pts, i) => { fl += p(ribbon(pts, 3, 9 + i * 1.5), C.flow); });
  b += g(fl, "paperCut");
  let cr = "";
  [[600, 600, 40], [660, 690, 50], [540, 740, 56], [600, 840, 66], [470, 880, 70], [420, 990, 84], [520, 1000, 70]].forEach(([x, y, w]) => { cr += p(`M${x - w} ${y} Q${x - w / 2} ${y - 16} ${x} ${y} Q${x + w / 2} ${y - 16} ${x + w} ${y} Q${x + w / 2} ${y - 6} ${x} ${y + 4} Q${x - w / 2} ${y - 6} ${x - w} ${y} Z`, C.foam); });
  const rr = rng(33);
  for (let i = 0; i < 26; i++) { const k = i / 25; const y = 500 + k * 520; const half = 30 + k * 290; const cx = [640, 600, 690, 540, 420, 380][Math.min(5, Math.floor(k * 5.2))] - (k > 0.3 ? (k - 0.3) * 0 : 0); const x = cx + (rr() - 0.5) * half * 1.3, w = 18 + k * 60; cr += p(`M${x - w} ${y} Q${x - w / 2} ${y - 14 - k * 10} ${x} ${y} Q${x + w / 2} ${y - 14 - k * 10} ${x + w} ${y} Q${x + w / 2} ${y - 4} ${x} ${y + 3} Q${x - w / 2} ${y - 4} ${x - w} ${y} Z`, C.foam); }
  b += g(cr, "paperCut");
  // đá giữa dòng và bọt trắng
  const stone = (x, y, s) => g(ell(x - s * 0.1, y + s * 0.5, s * 1.9, s * 0.38, C.foam) + p(poly([[x - s, y + s * 0.4], [x - s * 0.6, y - s * 0.5], [x + s * 0.3, y - s * 0.7], [x + s, y + s * 0.1], [x + s * 0.7, y + s * 0.5]]), C.rock) + p(poly([[x - s * 0.6, y - s * 0.5], [x + s * 0.3, y - s * 0.7], [x + s * 0.1, y - s * 0.1], [x - s * 0.5, y]]), C.rockHi), "paperE");
  b += stone(640, 690, 34) + stone(520, 810, 48) + stone(440, 940, 62);
  let foam = "";
  [[640, 640, 60], [590, 750, 80], [540, 880, 90], [470, 1000, 110]].forEach(([x, y, w]) => { foam += ell(x, y, w, 10, C.foam) + ell(x - w * 0.5, y + 14, w * 0.3, 6, C.foam); });
  b += g(foam, "paperCut");
  const tuft = (x, y, h) => { let t = ""; for (let i = -2; i <= 2; i++) t += p(poly([[x + i * 9, y], [x + i * 12 + 4, y - h * (1 - Math.abs(i) * 0.15)], [x + i * 9 + 8, y]]), C.tuft); return t; };
  b += g(tuft(80, 780, 80) + tuft(180, 900, 100) + tuft(70, 990, 110) + tuft(880, 760, 80) + tuft(960, 900, 100) + tuft(820, 1000, 110), "paperFlat");
  b += g(tree(180, 640, 200, "#3F7A33", "#5E9A45") + tree(860, 600, 170, "#3F7A33", "#5E9A45"), "paperE");
  b += slant(70, 5, -20, 1080, 40, 960, C.rain, 70, 22);
  return doc(S, S, 74, b);
}
function bareHill() {
  const C = { sky: "#D2DADB", cloud: "#B7C1C4", far: "#8DA08B", far2: "#A2B09E", soil: "#A87F55", soilHi: "#BE9566", soilLo: "#8A6240", rill: "#6F4D30", ground: "#9A7048", stump: "#6E4B2C", stumpTop: "#C9A573", rubble: "#7D6A58" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 60], [180, 30], [420, 70], [620, 40], [620, 140], [300, 170], [-60, 150]]), C.cloud) + p(blob([[640, 130], [850, 90], [1100, 120], [1100, 210], [800, 230], [640, 210]]), C.cloud), "paperFlat");
  b += g(p(poly([[-20, 560], [200, 400], [380, 470], [560, 380], [760, 470], [1044, 420], [1044, 700], [-20, 700]]), C.far2), "paperFlat");
  // sườn dốc một mặt: đỉnh bên phải cao, mặt dốc thẳng đổ xuống góc trái dưới (không gò tròn)
  b += g(p(poly([[1044, 150], [900, 190], [760, 300], [560, 470], [330, 660], [120, 800], [-20, 860], [-20, 1044], [1044, 1044]]), C.soil), "paperE");
  b += g(p(poly([[1044, 330], [900, 360], [700, 500], [480, 700], [280, 860], [180, 1044], [1044, 1044]]), C.soilLo), "paperCut");
  b += g(p(poly([[1044, 150], [900, 190], [760, 300], [820, 330], [1044, 250]]), C.soilHi), "paperCut");
  // rãnh xói chạy thẳng xuống theo dốc
  b += g(p(ribbon([[820, 330], [700, 470], [560, 620], [430, 760], [320, 900]], 10, 28), C.rill) + p(ribbon([[930, 420], [820, 560], [700, 700], [600, 840]], 8, 24), C.rill) + p(ribbon([[640, 360], [520, 500], [400, 620], [290, 740]], 8, 20), C.rill), "paperCut");
  const stump = (x, y, w, h) => g(rect(x - w / 2, y - h, w, h, C.stump, 4) + ell(x, y - h, w / 2, w / 5, C.stumpTop), "paperFlat");
  b += stump(600, 520, 30, 26) + stump(380, 700, 40, 34) + stump(760, 640, 36, 30) + stump(240, 860, 54, 46) + stump(900, 800, 46, 40);
  let rub = ""; [[500, 600, 16, 1], [330, 790, 20, 2], [680, 770, 18, 3], [840, 520, 14, 4], [160, 960, 24, 5]].forEach(([x, y, s, sd]) => { rub += chunk(x, y, s, sd, C.rubble, null); });
  b += rub;
  b += g(p(poly([[-20, 1044], [-20, 950], [200, 930], [500, 980], [800, 950], [1044, 990], [1044, 1044]]), C.ground), "paperE");
  return doc(S, S, 75, b);
}
function q4Rain() {
  const W = 576, H = 800;
  const C = { sky: "#C9D0D4", cloudDark: "#4C5560", cloudMid: "#69737D", far: "#8FA38F", mtn: "#5F7F5C", mtnLight: "#7B9A72", mtnDark: "#4A6849", foot: "#6D9A4A", rain: "#EDF1F2" };
  let b = rect(0, 0, W, H, C.sky);
  b += g(p(poly([[-20, 470], [80, 400], [200, 450], [330, 390], [470, 440], [600, 400], [600, 800], [-20, 800]]), C.far), "paperFlat");
  b += g(p(poly([[-20, 800], [-20, 560], [120, 420], [220, 340], [310, 250], [400, 340], [470, 430], [600, 520], [600, 800]]), C.mtn), "paperE");
  b += g(p(poly([[220, 340], [310, 250], [400, 340], [350, 360], [300, 330], [260, 370]]), C.mtnLight), "paperCut");
  b += g(p(poly([[310, 250], [400, 340], [470, 430], [600, 520], [600, 800], [380, 800], [360, 560]]), C.mtnDark), "paperCut");
  b += g(p(poly([[-20, 800], [-20, 690], [160, 650], [340, 700], [600, 660], [600, 800]]), C.foot), "paperFlat");
  // mây đen dày và mưa rơi xuống núi
  b += g(p(blob([[-60, -20], [-60, 130], [60, 170], [200, 130], [340, 190], [480, 140], [640, 180], [640, -20]]), C.cloudDark), "paperE");
  b += g(p(blob([[-60, 120], [90, 150], [240, 120], [380, 170], [500, 130], [640, 150], [640, 90], [-60, 90]]), C.cloudMid), "paperFlat");
  b += slant(60, 21, -10, 600, 150, 600, C.rain, 78, 20, 4);
  return doc(W, H, 76, b);
}
function steam() {
  const C = { bg: "#3F4A52", bgLight: "#56636B", table: "#C9B58B", mug: "#A93A27", mugDark: "#6E2216", rim: "#C95A44", inside: "#3A2A24", tea: "#8A6A44", steam: "#F6F1E4", steam2: "#DDD6C4" };
  let b = rect(-1200, -300, 3400, 1500, C.bg);
  b += g(p(blob([[-1200, 80], [300, 40], [760, 90], [2300, 60], [2300, 520], [-1200, 520]]), C.bgLight), "paperFlat");
  b += g(rect(-1200, 760, 3400, 400, C.table), "paperE");
  // quai cốc
  b += g(p(ribbon([[690, 610], [800, 600], [830, 690], [720, 760]], 52, 52), C.mugDark), "paperFlat");
  // thân cốc
  b += g(p(poly([[250, 520], [774, 520], [740, 800], [284, 800]]) , C.mug), "paperE");
  b += g(p(poly([[250, 520], [774, 520], [766, 590], [258, 590]]), C.mugDark), "paperCut");
  // miệng cốc: vành, lòng tối và mặt nước nóng
  b += g(ell(512, 520, 262, 64, C.rim), "paperFlat");
  b += g(ell(512, 524, 232, 46, C.inside), "paperCut");
  b += g(ell(512, 530, 210, 34, C.tea), "paperCut");
  // làn hơi nước bốc lên
  const wisp = (x, w) => ribbon([[x, 500], [x - 30, 410], [x + 24, 310], [x - 24, 210], [x + 16, 110], [x - 6, 50]], w, 6);
  b += g(p(wisp(400, 52), C.steam) + p(wisp(520, 72), C.steam) + p(wisp(630, 56), C.steam), "paperE");
  b += g(p(wisp(400, 20), C.steam2) + p(wisp(630, 20), C.steam2), "paperCut");
  // khung 5:2 (lựa chọn q5 ba hình ngang): thu nhỏ một nửa, cốc ở giữa
  return doc(1024, 410, 77, `<g transform="translate(256,0) scale(0.5)">${b}</g>`);
}
function floor() {
  const W = 800, H = 1000;
  const C = { bg: "#46583F", bg2: "#38492F", trunk: "#2C2621", trunk2: "#3B332B", ground: "#4A3B2B", ground2: "#3A2E22", litter: "#6B5036", log: "#5A4531", logEnd: "#8D7455", fern: "#5C7B43", fern2: "#4A6637", crown: "#334A2D" };
  let b = rect(0, 0, W, H, C.bg);
  b += g(p(blob([[-60, -20], [-60, 200], [160, 240], [360, 180], [560, 250], [860, 190], [860, -20]]), C.crown), "paperFlat");
  b += g(p(blob([[-60, 150], [200, 330], [420, 280], [640, 340], [860, 280], [860, 140]]), C.bg2), "paperFlat");
  // thân cây xa mờ, cây gần sẫm
  [[90, 20, 590], [250, 16, 590], [470, 18, 590], [640, 22, 590], [740, 14, 590]].forEach(([x, w, y]) => { b += g(rect(x - w / 2, 80, w, y - 80, C.trunk2), "paperFlat"); });
  b += g(rect(-10, 0, 90, 780, C.trunk), "paperE") + g(rect(400, 0, 56, 760, C.trunk), "paperE") + g(rect(690, 0, 110, 800, C.trunk), "paperE");
  b += g(p(poly([[-20, 560], [W + 20, 540], [W + 20, H + 20], [-20, H + 20]]), C.ground), "paperE");
  b += g(p(poly([[-20, 780], [W + 20, 760], [W + 20, H + 20], [-20, H + 20]]), C.ground2), "paperFlat");
  // lá khô và khúc gỗ đổ
  const r = rng(9); let lit = "";
  for (let i = 0; i < 26; i++) { const x = r() * W, y = 600 + r() * 380; lit += ell(x, y, 18 + r() * 14, 6 + r() * 4, C.litter, (r() - 0.5) * 50); }
  b += g(lit, "paperCut");
  b += g(rect(120, 690, 420, 54, C.log, 18) + ell(124, 717, 14, 27, C.logEnd), "paperE");
  const frond = (x, y, h) => { let t = ""; for (let i = -3; i <= 3; i++) t += p(ribbon([[x, y], [x + i * 22, y - h * 0.6], [x + i * 40, y - h * (1 - Math.abs(i) * 0.1)]], 9, 2), i % 2 ? C.fern : C.fern2); return t; };
  b += g(frond(620, 900, 150) + frond(200, 950, 120) + frond(480, 860, 100), "paperFlat");
  return doc(W, H, 78, b);
}
function redSoil() {
  const W = 1024, H = 768;
  const C = { sky: "#E8DFC8", grass: "#6D9A4A", grassD: "#55803B", red: "#B5502F", redHi: "#C9694A", redLo: "#9A4126", rock: "#5B5F63", rockHi: "#767B80", rockLo: "#45494D", crumb: "#D98260" };
  let b = rect(0, 0, W, H, C.sky);
  b += `<g transform="translate(0,-190)">`;
  b += g(p(poly([[-20, 250], [W + 20, 230], [W + 20, H + 300], [-20, H + 300]]), C.grassD), "paperFlat");
  b += g(p(poly([[-20, 280], [W + 20, 260], [W + 20, 540], [-20, 560]]), C.red), "paperE");
  const r = rng(4); let cr = "";
  for (let i = 0; i < 40; i++) cr += ell(20 + r() * 980, 300 + r() * 230, 10 + r() * 16, 6 + r() * 8, r() > 0.5 ? C.redHi : C.redLo, (r() - 0.5) * 60);
  b += g(cr, "paperCut");
  // lớp đá gốc sẫm màu nằm dưới đất đỏ, nứt thành khối
  b += g(p(poly([[-20, 540], [220, 520], [470, 545], [740, 520], [W + 20, 540], [W + 20, H + 300], [-20, H + 300]]), C.rock), "paperE");
  b += g(p(poly([[40, 580], [240, 560], [300, 660], [100, 700]]), C.rockHi) + p(poly([[400, 590], [620, 570], [660, 690], [440, 720]]), C.rockHi) + p(poly([[760, 580], [960, 560], [980, 690], [800, 720]]), C.rockHi), "paperCut");
  b += g(p(poly([[300, 660], [400, 610], [440, 720], [330, 760]]), C.rockLo) + p(poly([[660, 690], [740, 600], [800, 720], [700, 760]]), C.rockLo), "paperCut");
  b += g(p(poly([[-20, 250], [W + 20, 230], [W + 20, 290], [-20, 310]]), C.grass), "paperFlat");
  b += `</g>`;
  return doc(W, H, 79, b);
}
const bg = "#E8DFC8";
await emit("thoi-tiet-va-thien-tai", "sat-lo-dat-va-lu-quet.tray.tray_stream_rain", streamRain(), bg, only);
await emit("thoi-tiet-va-thien-tai", "sat-lo-dat-va-lu-quet.tray.tray_bare_hill", bareHill(), bg, only);
await emit("thoi-tiet-va-thien-tai", "lu-lut-va-han-han.q4.q4_rain", q4Rain(), bg, only);
await emit("nuoc-doi-dang", "bang-o-hai-cuc-va-tren-nui-cao.q5.q5_steam", steam(), bg, only);
await emit("anh-sang-bong-va-cau-vong", "anh-sang-di-theo-duong-thang.q3.q3_floor", floor(), bg, only);
await emit("da-va-dat", "cac-loai-dat-o-viet-nam.vocab.red_soil", redSoil(), bg, only);
