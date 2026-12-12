// SK-169 vòng 2 (designer 12/12): hình giấy cắt phong cảnh cho vòng 2 và nợ L8 của tester.
//   thoi-tiet-va-thien-tai/lu-lut-va-han-han  arrange_river_calm (làm lại: nước thấp, trong, bờ đất cao) · tray_river_over (vẽ lại cùng nét: sông tràn bờ, cây ngập chân)
//   thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet  tray_stream_rain · tray_bare_hill · tray_river_high
//   da-va-dat/da-bi-bao-mon-theo-thoi-gian    arrange_carried (sông uốn khúc rõ, đá vụn và bùn trôi) · q5_trees (cây già rễ bám bờ)
//   da-va-dat/dat-gom-nhung-gi                arrange_stones (vài hòn sỏi to, hơn hẳn hạt cát)
//   khung-long/hoa-thach-ke-chuyen-khung-long arrange_dug (đá xám như arrange_rock, chổi và bàn tay)
//   song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc  q4_dry 5:2 (bùn nứt khô, lau sậy khô, không nước)
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-r2-land.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, wave, tree, emit, chunk, rng } from "./lib.mjs";
const only = process.argv[2];
const S = 1024;
const slant = (n, seed, x0, x1, y0, y1, col, len = 46, lean = 16) => {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); s += p(ribbon([[x, y], [x - lean, y + len]], 5, 2), col); }
  return g(s, "paperCut");
};
const shift = (pts, dy) => pts.map(([x, y]) => [x, y + dy]);
const band = (top, bot) => poly([...top, ...bot.slice().reverse()]);

// ---------------------------------------------------------------- sông, cùng góc nhìn arrange_river_full
function riverBase(C, crownSeed = 31) {
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 40], [180, 20], [420, 60], [700, 30], [1100, 50], [1100, 150], [800, 190], [500, 150], [200, 190], [-60, 140]]), C.cloud) + p(blob([[-60, 150], [260, 120], [560, 170], [860, 130], [1100, 160], [1100, 230], [700, 260], [300, 240], [-60, 230]]), C.cloudLight), "paperFlat");
  let crowns = ""; const rt = rng(crownSeed);
  for (let x = -30; x < S + 50; x += 54) crowns += circle(x, 410 + rt() * 14, 34 + rt() * 22, C.tree);
  b += g(crowns + p(poly([[-20, 410], [S + 20, 410], [S + 20, 470], [-20, 470]]), C.tree), "paperFlat");
  return b;
}
const farBank = [[-20, 566], [200, 560], [420, 574], [640, 566], [860, 584], [1044, 580]];
const nearBank = [[-20, 868], [200, 856], [420, 872], [640, 846], [860, 826], [1044, 812]];
const streaks = (list, col) => g(list.map(([y, w, cx]) => p(`M${cx - w / 2} ${y} Q${cx} ${y - 6} ${cx + w / 2} ${y} Q${cx} ${y + 5} ${cx - w / 2} ${y} Z`, col)).join(""), "paperCut");
function riverCalm() {
  const C = { sky: "#BDC2C5", cloud: "#9CA3A9", cloudLight: "#C9CED0", tree: "#517839", field: "#7BA84D", lip: "#6F9A45", bankFace: "#8A6B46", bankDeep: "#6E5236", water: "#8DAAA9", waterDeep: "#7C9C9C", streak: "#D9E6E3", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = riverBase(C);
  b += g(p(poly([[-20, 440], [S + 20, 440], [S + 20, S + 20], [-20, S + 20]]), C.field));
  b += g(p(band(shift(farBank, -22), shift(farBank, 6)), C.lip));
  // hai vách đất cao, nước ở tận đáy một lòng sông hẹp, trong
  b += g(p(band(shift(farBank, -4), shift(nearBank, 22)), C.bankFace), "paperFlat");
  b += g(p(band(shift(farBank, 62), shift(nearBank, -118)), C.bankDeep), "paperCut");
  b += g(p(band(shift(farBank, 118), shift(nearBank, -150)), C.water), "paperE");
  b += g(p(band(shift(farBank, 160), shift(nearBank, -180)), C.waterDeep), "paperCut");
  b += streaks([[690, 150, 200], [700, 110, 560], [712, 160, 840], [726, 90, 380], [716, 100, 700]], C.streak);
  b += g(p(band(shift(nearBank, 14), [[-20, S + 20], [S + 20, S + 20]]), C.lip));
  b += tree(90, 566, 80, C.dark, C.light) + tree(300, 560, 70, C.dark, C.light) + tree(560, 566, 76, C.dark, C.light) + tree(790, 580, 66, C.dark, C.light) + tree(960, 580, 84, C.dark, C.light);
  b += tree(160, 990, 230, C.dark, C.light) + tree(520, 1010, 150, C.dark, C.light) + tree(880, 1000, 240, C.dark, C.light);
  return svgDoc(S, S, 62, b);
}
function riverOver() {
  const C = { sky: "#BDC2C5", cloud: "#9CA3A9", cloudLight: "#C9CED0", tree: "#517839", field: "#7BA84D", water: "#A89172", waterDeep: "#977A58", waterFront: "#A08766", streak: "#D9C7A6", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = riverBase(C);
  b += g(p(poly([[-20, 440], [S + 20, 440], [S + 20, 520], [-20, 520]]), C.field));
  // nước phủ kín đồng, bờ cũ chìm: chỉ còn mép trên là dải nâu rộng
  b += g(p(blob([[-40, 520], [180, 500], [420, 512], [660, 498], [880, 512], [1070, 500], [1070, 1070], [-40, 1070]]), C.water), "paperE");
  b += g(p(blob([[-40, 700], [250, 676], [520, 700], [800, 670], [1070, 690], [1070, 1070], [-40, 1070]]), C.waterDeep), "paperCut");
  b += streaks([[560, 130, 140], [580, 90, 520], [600, 160, 840], [640, 110, 300], [650, 190, 700], [700, 140, 120], [730, 170, 900], [760, 100, 460], [800, 130, 760], [850, 160, 260]], C.streak);
  // cây xa và cây gần, chân bị nước nuốt
  b += tree(90, 580, 80, C.dark, C.light) + tree(300, 576, 70, C.dark, C.light) + tree(560, 584, 76, C.dark, C.light) + tree(790, 590, 66, C.dark, C.light) + tree(960, 592, 84, C.dark, C.light);
  b += g(p(blob([[-40, 586], [160, 576], [420, 590], [680, 580], [900, 592], [1070, 584], [1070, 620], [-40, 620]]), C.water), "paperFlat");
  b += tree(150, 930, 240, C.dark, C.light) + tree(520, 940, 150, C.dark, C.light) + tree(880, 930, 250, C.dark, C.light);
  b += g(p(blob([[-40, 904], [200, 890], [480, 906], [760, 888], [1070, 900], [1070, 1070], [-40, 1070]]), C.waterFront), "paperE");
  b += streaks([[950, 180, 200], [980, 130, 560], [1000, 200, 840]], C.streak);
  return svgDoc(S, S, 63, b);
}
// ---------------------------------------------------------------- thẻ giỏ Lũ và Sạt lở
function streamRain() {
  const C = { sky: "#B9C0C4", cloud: "#8E979D", cloudLight: "#CDD3D5", far: "#7C9672", grass: "#79A64F", grassDark: "#5E8E3F", lip: "#4F7C36", water: "#9C9A84", waterDeep: "#858470", ring: "#E9EEE9", sheen: "#C3CBC6", rain: "#6A818F" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 30], [200, 10], [460, 50], [760, 20], [1100, 40], [1100, 190], [760, 210], [460, 180], [200, 200], [-60, 170]]), C.cloud) + p(blob([[-60, 140], [300, 120], [640, 160], [1100, 130], [1100, 250], [600, 280], [-60, 250]]), C.cloudLight), "paperFlat");
  b += g(p(blob([[-60, 330], [160, 270], [420, 320], [700, 260], [1100, 320], [1100, 480], [-60, 480]]), C.far), "paperFlat");
  b += g(p(wave(330, 22, 8, S, S, 6), C.grassDark), "paperFlat");
  b += g(p(wave(400, 30, 9, S, S, 7), C.grass));
  // con suối uốn từ xa về gần, rộng dần; nước đục dâng đầy gần sát mép
  const line = [[520, 380], [520, 470], [570, 590], [470, 740], [540, 900], [500, 1060]];
  b += g(p(ribbon(line, 150, 520), C.lip), "paperFlat");
  b += g(p(ribbon(line, 124, 486), C.water), "paperE");
  b += g(p(ribbon(line.map(([x, y]) => [x + 10, y + 12]), 60, 330), C.waterDeep), "paperCut");
  // vệt sáng ngang mặt nước và gợn do hạt mưa
  const r = rng(12); let rings = "";
  for (let i = 0; i < 9; i++) { const k = 0.15 + r() * 0.85; const y = 460 + k * 560, x = 500 + (r() - 0.5) * 150 * k; const s = 10 + k * 22; rings += ell(x, y, s * 1.8, s * 0.45, C.ring); rings += ell(x, y, s * 1.1, s * 0.22, C.water); }
  b += g(rings, "paperCut");
  let sheen = ""; [[560, 110, 520], [650, 150, 500], [760, 190, 480], [880, 230, 520], [980, 260, 500]].forEach(([y, w, cx]) => { sheen += p(`M${cx - w / 2} ${y} Q${cx} ${y - 8} ${cx + w / 2} ${y} Q${cx} ${y + 7} ${cx - w / 2} ${y} Z`, C.sheen); });
  b += g(sheen, "paperCut");
  // cỏ hai bên
  const tuft = (x, y, h) => { let t = ""; for (let i = -2; i <= 2; i++) t += p(poly([[x + i * 9, y], [x + i * 12 + 4, y - h * (1 - Math.abs(i) * 0.15)], [x + i * 9 + 8, y]]), C.lip); return t; };
  b += g(tuft(140, 640, 70) + tuft(220, 760, 90) + tuft(90, 900, 100) + tuft(860, 620, 70) + tuft(900, 780, 90) + tuft(800, 940, 110) + tuft(300, 960, 90), "paperFlat");
  b += slant(70, 5, -20, 1080, 40, 960, C.rain, 70, 22);
  return svgDoc(S, S, 64, b);
}
function bareHill() {
  const C = { sky: "#D2DADB", cloud: "#B7C1C4", far: "#8DA08B", soil: "#A87F55", soilHi: "#BE9566", soilLo: "#8A6240", rill: "#7B5636", ground: "#9A7048", stump: "#6E4B2C", stumpTop: "#C9A573", scrub: "#7C8C4B" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 60], [180, 30], [420, 70], [620, 40], [620, 140], [300, 170], [-60, 150]]), C.cloud) + p(blob([[640, 130], [850, 90], [1100, 120], [1100, 210], [800, 230], [640, 210]]), C.cloud), "paperFlat");
  b += g(p(blob([[-60, 460], [140, 380], [320, 420], [520, 360], [760, 430], [1100, 380], [1100, 640], [-60, 640]]), C.far), "paperFlat");
  // đồi trọc to, nhiều lớp đất nâu
  b += g(p(blob([[-80, 900], [60, 620], [280, 420], [520, 340], [760, 430], [960, 620], [1100, 900]]), C.soil), "paperE");
  b += g(p(blob([[160, 840], [260, 620], [440, 470], [540, 450], [440, 640], [380, 840]]), C.soilHi), "paperCut");
  b += g(p(blob([[640, 880], [700, 640], [820, 520], [940, 640], [1000, 880]]), C.soilLo), "paperCut");
  // rãnh xói
  b += g(p(ribbon([[470, 470], [450, 580], [480, 700], [440, 840]], 12, 26), C.rill) + p(ribbon([[600, 460], [620, 560], [590, 680], [630, 820]], 10, 22), C.rill) + p(ribbon([[340, 560], [320, 650], [350, 760]], 8, 18), C.rill), "paperCut");
  b += g(p(blob([[-80, 1100], [-80, 860], [260, 820], [560, 860], [860, 820], [1100, 860], [1100, 1100]]), C.ground), "paperE");
  // gốc cây thấp và bụi lác đác
  const stump = (x, y, w, h) => g(rect(x - w / 2, y - h, w, h, C.stump, 4) + ell(x, y - h, w / 2, w / 5, C.stumpTop), "paperFlat");
  b += stump(210, 700, 44, 40) + stump(740, 640, 36, 32) + stump(520, 950, 60, 54) + stump(880, 920, 50, 44);
  b += g(circle(330, 740, 22, C.scrub) + circle(356, 748, 16, C.scrub) + circle(660, 760, 20, C.scrub) + circle(130, 900, 24, C.scrub), "paperFlat");
  return svgDoc(S, S, 65, b);
}
function riverHigh() {
  // nhìn từ trên cao: sông nước nâu đục uốn khúc, dâng đầy và bắt đầu lấn lên cỏ hai bên; không nhà, không người
  const C = { grass: "#74A84D", grassDark: "#5E9040", shallow: "#BBA582", water: "#A68B67", waterDeep: "#917650", streak: "#DDCBA6", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = rect(0, 0, S, S, C.grass);
  b += g(p(blob([[-60, 80], [260, 40], [560, 100], [860, 50], [1100, 90], [1100, 250], [-60, 240]]), C.grassDark), "paperFlat");
  b += g(p(blob([[-60, 840], [300, 800], [640, 860], [1100, 800], [1100, 1100], [-60, 1100]]), C.grassDark), "paperFlat");
  const line = [[-60, 430], [180, 380], [400, 470], [620, 560], [840, 480], [1090, 430]];
  b += g(p(ribbon(line, 470, 470), C.shallow), "paperFlat");
  b += g(p(ribbon(line, 400, 400), C.water), "paperE");
  b += g(p(ribbon(line.map(([x, y]) => [x, y + 10]), 250, 250), C.waterDeep), "paperCut");
  let st = ""; [[110, 380, 150], [300, 420, 170], [470, 500, 160], [640, 560, 180], [810, 490, 150], [960, 450, 140], [230, 450, 110], [740, 520, 110], [380, 460, 100]].forEach(([x, y, w]) => { st += p(ribbon([[x - w / 2, y], [x, y - 8], [x + w / 2, y + 2]], 9, 4), C.streak); });
  b += g(st, "paperCut");
  // cây đứng trong nước ở mép lấn
  b += tree(150, 250, 130, C.dark, C.light) + tree(560, 330, 120, C.dark, C.light) + tree(900, 280, 130, C.dark, C.light);
  b += tree(260, 800, 190, C.dark, C.light) + tree(700, 840, 180, C.dark, C.light) + tree(960, 790, 150, C.dark, C.light) + tree(80, 900, 200, C.dark, C.light);
  return svgDoc(S, S, 66, b);
}
// ---------------------------------------------------------------- đá và đất
function carried() {
  const C = { grass: "#6FA84D", grassDark: "#5A9040", lip: "#8A6D49", water: "#8EA7AB", waterDeep: "#7C969C", mud: "#B38F62", mudDeep: "#9A7A50", ripple: "#D4E1E1", rock: "#8C8E89", rockHi: "#B0B2AC", rockLo: "#6F7277", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = rect(0, 0, S, S, C.grass);
  b += g(p(blob([[-60, 90], [260, 50], [520, 110], [820, 60], [1100, 100], [1100, 300], [-60, 280]]), C.grassDark), "paperFlat");
  b += g(p(blob([[-60, 800], [300, 760], [640, 830], [1100, 770], [1100, 1100], [-60, 1100]]), C.grassDark), "paperFlat");
  // sông uốn ngang khung từ trái sang phải (S-curve), bờ đất nâu ôm quanh
  const line = [[-60, 380], [200, 440], [420, 600], [640, 560], [820, 430], [1090, 520]];
  b += g(p(ribbon(line, 330, 330), C.lip), "paperFlat");
  b += g(p(ribbon(line, 290, 290), C.water), "paperE");
  b += g(p(ribbon(line.map(([x, y]) => [x, y + 14]), 190, 190), C.waterDeep), "paperCut");
  // bùn nâu loang theo dòng
  b += g(p(blob([[100, 410], [230, 430], [350, 500], [290, 560], [170, 530], [90, 480]]), C.mud) + p(blob([[500, 570], [640, 580], [760, 520], [840, 460], [760, 440], [640, 500], [520, 520]]), C.mud) + p(blob([[860, 450], [1000, 470], [1080, 520], [1010, 560], [900, 520]]), C.mud), "paperCut");
  b += g(p(blob([[160, 450], [260, 470], [320, 510], [250, 530], [180, 500]]), C.mudDeep) + p(blob([[600, 570], [720, 550], [800, 490], [700, 520], [620, 540]]), C.mudDeep), "paperCut");
  // đá vụn trôi
  const rocks = [[170, 420, 28, 1], [300, 520, 22, 2], [420, 580, 34, 3], [520, 640, 24, 4], [610, 560, 30, 5], [720, 500, 24, 6], [800, 440, 32, 7], [940, 490, 26, 8], [230, 480, 18, 9], [680, 600, 20, 10], [880, 520, 18, 11], [110, 460, 20, 12]];
  rocks.forEach(([x, y, s, sd]) => { b += chunk(x, y, s, sd, sd % 2 ? C.rock : C.rockLo, C.rockHi); });
  // gợn sóng theo dòng
  b += g(p(ribbon([[40, 330], [120, 336], [210, 360]], 6, 4), C.ripple) + p(ribbon([[470, 530], [540, 540], [600, 520]], 6, 4), C.ripple) + p(ribbon([[880, 400], [960, 410], [1030, 440]], 6, 4), C.ripple) + p(ribbon([[320, 620], [400, 650], [470, 660]], 6, 4), C.ripple), "paperCut");
  b += tree(120, 180, 170, C.dark, C.light) + tree(860, 210, 200, C.dark, C.light) + tree(520, 910, 220, C.dark, C.light) + tree(90, 950, 180, C.dark, C.light) + tree(900, 940, 190, C.dark, C.light);
  return svgDoc(S, S, 67, b);
}
function treesBank() {
  const C = { sky: "#D4E2E4", cloud: "#EEF3F2", hill: "#86A68A", grass: "#5E9A44", grassHi: "#79B25A", soil: "#9A7449", soilHi: "#B08A5C", soilLo: "#7A5A38", root: "#5B3F26", rootHi: "#7A5638", water: "#7FA3BC", waterHi: "#A9C6D6", crown: "#3F7A33", crownHi: "#5E9B45", crownLo: "#33662B", trunk: "#6B4A2B", trunkHi: "#8A6440" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-40, 120], [120, 70], [300, 94], [360, 150], [170, 180], [-40, 170]]), C.cloud) + p(blob([[700, 150], [860, 110], [1030, 134], [1090, 190], [900, 220], [720, 210]]), C.cloud), "paperFlat");
  b += g(p(wave(470, 40, 7, S, S, 6), C.hill), "paperFlat");
  // vách bờ đất cắt ngang: lớp đất ba tầng
  b += g(p(poly([[-20, 560], [S + 20, 560], [S + 20, 780], [-20, 780]]), C.soil), "paperE");
  b += g(p(wave(650, 24, 11, S, 790, 7).replace(/-?\d+(\.\d+)? 810/g, "$& "), C.soilHi), "paperCut");
  b += g(p(poly([[-20, 700], [S + 20, 700], [S + 20, 780], [-20, 780]]), C.soilLo), "paperCut");
  // nước sông phía dưới
  b += g(p(poly([[-20, 770], [S + 20, 770], [S + 20, S + 20], [-20, S + 20]]), C.water), "paperE");
  b += g(p(ribbon([[80, 860], [200, 866], [320, 856]], 8, 5) + ribbon([[560, 900], [700, 906], [840, 894]], 8, 5) + ribbon([[300, 960], [420, 966], [540, 956]], 8, 5), C.waterHi), "paperCut");
  // mặt cỏ trên bờ
  b += g(p(poly([[-20, 520], [S + 20, 520], [S + 20, 590], [-20, 590]]), C.grass), "paperFlat");
  b += g(p(poly([[-20, 520], [S + 20, 520], [S + 20, 540], [-20, 540]]), C.grassHi), "paperCut");
  // cây già: rễ to xoè ra bám vào vách đất, thân dày, tán rộng
  const roots = [[[500, 560], [400, 620], [330, 700], [300, 780]], [[510, 570], [470, 660], [450, 740], [440, 800]], [[540, 570], [580, 660], [610, 730], [640, 790]], [[560, 560], [650, 610], [740, 680], [790, 760]], [[470, 566], [380, 600], [250, 620], [170, 680]]];
  roots.forEach((pts) => { b += g(p(ribbon(pts, 60, 14), C.root), "paperE") + g(p(ribbon(pts.map(([x, y]) => [x + 6, y]), 18, 5), C.rootHi), "paperCut"); });
  b += g(p(blob([[400, 580], [420, 480], [440, 300], [470, 220], [570, 220], [600, 300], [620, 480], [650, 580]]), C.trunk), "paperE");
  b += g(p(blob([[450, 560], [460, 440], [480, 300], [500, 250], [520, 300], [510, 440], [500, 560]]), C.trunkHi), "paperCut");
  b += g(circle(330, 230, 130, C.crownLo) + circle(700, 230, 140, C.crownLo) + circle(520, 140, 170, C.crown) + circle(420, 220, 120, C.crown) + circle(630, 210, 120, C.crown), "paperE");
  b += g(circle(450, 110, 70, C.crownHi) + circle(600, 150, 56, C.crownHi) + circle(360, 200, 48, C.crownHi), "paperCut");
  return svgDoc(S, S, 68, b);
}
function stones() {
  const C = { soil: "#8B6B47", soilHi: "#9A7A55", speck: "#B39468", a: "#9A9892", aHi: "#BAB8B1", b: "#85817A", bHi: "#A8A59D", c: "#B0A48E", cHi: "#CFC3AC", d: "#6F6D69", dHi: "#8F8D88" };
  let b = rect(0, 0, S, S, C.soil);
  b += g(p(blob([[-60, 200], [300, 150], [700, 230], [1100, 160], [1100, 560], [-60, 520]]), C.soilHi), "paperFlat");
  const r = rng(70); let sp = "";
  for (let i = 0; i < 70; i++) sp += circle(r() * S, r() * S, 3 + r() * 4, C.speck);
  b += g(sp, "paperCut");
  const stone = (cx, cy, rx, ry, rot, c, hi) => g(ell(cx, cy, rx, ry, c, rot), "paperE") + g(ell(cx - rx * 0.22, cy - ry * 0.3, rx * 0.55, ry * 0.4, hi, rot), "paperCut");
  b += stone(300, 360, 210, 160, -12, C.a, C.aHi);
  b += stone(700, 300, 170, 130, 14, C.c, C.cHi);
  b += stone(760, 690, 220, 170, -8, C.b, C.bHi);
  b += stone(250, 760, 150, 120, 18, C.d, C.dHi);
  b += stone(520, 560, 100, 80, 6, C.c, C.cHi);
  return svgDoc(S, S, 69, b);
}
function dug() {
  const R = { sky: "#CFDFE4", a: "#A9ABA6", b: "#8C8E89", c: "#72757A", d: "#9A9C97", bone: "#5A3A25", boneHi: "#7C5638", chip: "#B8BAB5", wood: "#B07A3E", woodHi: "#CC9558", bristle: "#E5CFA0", bristleLo: "#C7AE78", skin: "#E3AC82", skinLo: "#C98F66", sleeve: "#3B6E6A", sleeveHi: "#4E8782", dust: "#D6D8D2" };
  let b = rect(0, 0, S, S, R.a);
  [[120, R.a], [290, R.d], [470, R.b], [660, R.d], [850, R.c]].forEach(([y, c], i) => { b += g(p(wave(y, 22, 40 + i, S, S, 6), c), i === 0 ? "paperFlat" : "paperCut"); });
  // ổ đá đã được chải sạch quanh khúc xương
  b += g(p(blob([[130, 600], [220, 470], [520, 430], [820, 470], [900, 600], [800, 720], [500, 760], [200, 720]]), "#7E807B"), "paperE");
  const bone = (cx, cy, len, rot) => `<g transform="rotate(${rot} ${cx} ${cy})">` + g(rect(cx - len / 2, cy - 30, len, 60, R.bone, 30) + circle(cx - len / 2, cy - 30, 48, R.bone) + circle(cx - len / 2, cy + 30, 48, R.bone) + circle(cx + len / 2, cy - 30, 48, R.bone) + circle(cx + len / 2, cy + 30, 48, R.bone), "paperLift") + g(rect(cx - len / 2 + 40, cy - 16, len - 80, 12, R.boneHi, 6), "paperCut") + `</g>`;
  b += bone(480, 600, 520, -8);
  // vụn đá và bụi
  b += chunk(220, 790, 22, 3, R.chip, R.dust) + chunk(330, 840, 16, 4, R.chip, R.dust) + chunk(780, 800, 20, 5, R.chip, R.dust) + chunk(900, 700, 14, 6, R.b, R.dust);
  // chổi nhỏ cầm nghiêng từ phải xuống, bàn tay và tay áo (không thấy mặt)
  b += g(p(ribbon([[1000, 300], [900, 380], [760, 480]], 70, 56), R.sleeve), "paperE") + g(p(ribbon([[1040, 280], [930, 360], [800, 460]], 20, 14), R.sleeveHi), "paperCut");
  b += g(p(blob([[870, 400], [800, 440], [750, 500], [780, 560], [850, 540], [920, 470]]), R.skin), "paperLift");
  b += g(p(ribbon([[780, 500], [700, 540], [660, 570]], 52, 40), R.wood), "paperE") + g(p(ribbon([[780, 496], [700, 534]], 12, 10), R.woodHi), "paperCut");
  b += g(p(blob([[666, 540], [600, 560], [540, 620], [560, 650], [640, 630], [700, 590]]), R.bristle), "paperE") + g(p(blob([[640, 560], [590, 590], [570, 630], [600, 620], [650, 590]]), R.bristleLo), "paperCut");
  b += g(p(ribbon([[820, 520], [770, 556], [740, 540]], 16, 14) + ribbon([[850, 490], [790, 528], [760, 510]], 16, 14) + ribbon([[880, 450], [820, 490], [790, 470]], 16, 14), R.skinLo), "paperCut");
  return svgDoc(S, S, 70, b);
}
// ---------------------------------------------------------------- hồ đầm mùa khô, 5:2
function dry() {
  const W = 1280, H = 512;
  const C = { sky: "#D6D9D2", hill: "#3E7A4B", mud: "#B08C68", mudLo: "#9A7855", crack: "#6B5236", sun: "#F1CC6B", sunHi: "#F8E19A", stalk: "#A89A4E", stalkHi: "#C4B56A", cat: "#7A4A2A" };
  let b = rect(0, 0, W, H, C.sky);
  b += g(p(wave(150, 26, 4, W, H, 8), C.hill), "paperFlat");
  b += g(p(wave(196, 14, 6, W, H, 8), C.mud));
  let rays = ""; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; rays += p(poly([[1040 + Math.cos(a - 0.12) * 52, 70 + Math.sin(a - 0.12) * 52], [1040 + Math.cos(a) * 76, 70 + Math.sin(a) * 76], [1040 + Math.cos(a + 0.12) * 52, 70 + Math.sin(a + 0.12) * 52]]), C.sun); }
  b += g(rays + circle(1040, 70, 50, C.sun), "paperE") + g(circle(1034, 64, 32, C.sunHi), "paperCut");
  // lớp bùn khô sẫm hơn bên dưới, nứt thành mảng
  b += g(p(blob([[-60, 300], [200, 270], [520, 290], [820, 266], [1100, 290], [1340, 270], [1340, 560], [-60, 560]]), C.mudLo), "paperFlat");
  const r = rng(77); let cr = "";
  for (let i = 0; i < 26; i++) { const x = 20 + r() * 1240, y = 230 + r() * 260; cr += p(ribbon([[x, y], [x + 40 + r() * 40, y + 8 + r() * 18], [x + 70 + r() * 60, y + 4 + r() * 28]], 8, 3), C.crack) + p(ribbon([[x + 44, y + 10], [x + 36, y + 44 + r() * 30]], 6, 2), C.crack); }
  b += g(cr, "paperCut");
  // lau sậy khô, vàng úa, ít lá, ngả nghiêng
  const reed = (x, y, h) => { const lean = ((x * 7) % 21) - 10; return p(ribbon([[x, y], [x + lean * 0.4, y - h * 0.5], [x + lean, y - h]], 7, 4), C.stalk) + p(ribbon([[x + 8, y], [x + 22 + lean, y - h * 0.5]], 5, 3), C.stalkHi) + ell(x + lean, y - h - 14, 8, 22, C.cat); };
  const rr = rng(79); let rd = "";
  [60, 150, 330, 480, 660, 820, 980, 1130, 1230].forEach((x) => { rd += reed(x, 300 + rr() * 150, 110 + rr() * 50); });
  b += g(rd, "paperFlat");
  return svgDoc(W, H, 71, b);
}
const TT = "thoi-tiet-va-thien-tai", DV = "da-va-dat";
await emit(TT, "lu-lut-va-han-han.arrange.arrange_river_calm", riverCalm(), "#BDC2C5", only);
await emit(TT, "lu-lut-va-han-han.arrange.tray_river_over", riverOver(), "#BDC2C5", only);
await emit(TT, "sat-lo-dat-va-lu-quet.tray.tray_stream_rain", streamRain(), "#B9C0C4", only);
await emit(TT, "sat-lo-dat-va-lu-quet.tray.tray_bare_hill", bareHill(), "#D2DADB", only);
await emit(TT, "sat-lo-dat-va-lu-quet.tray.tray_river_high", riverHigh(), "#C3C9CB", only);
await emit(DV, "da-bi-bao-mon-theo-thoi-gian.arrange.arrange_carried", carried(), "#6FA84D", only);
await emit(DV, "da-bi-bao-mon-theo-thoi-gian.q5.q5_trees", treesBank(), "#D4E2E4", only);
await emit(DV, "dat-gom-nhung-gi.arrange.arrange_stones", stones(), "#8B6B47", only);
await emit("khung-long", "hoa-thach-ke-chuyen-khung-long.arrange.arrange_dug", dug(), "#A9ABA6", only);
await emit("song-ho-va-vong-tuan-hoan-nuoc", "ho-dam-va-vung-ngap-nuoc.q4.q4_dry", dry(), "#D6D9D2", only);
