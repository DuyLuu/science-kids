// SK-169 (designer 12/12): hình giấy cắt còn lại của lô SK-169.
//   nao-bo-va-giac-quan/giac-quan-cua-con-vat   arrange_listen (mèo vằn nhìn nghiêng, tai vểnh) · arrange_legs (hai chân sau mèo đạp lên), nền kem
//   khung-long/hoa-thach-ke-chuyen-khung-long    arrange_rock (khúc xương nâu sẫm trong đá xám nhiều lớp, không có tay)
//   thoi-tiet-va-thien-tai/lu-lut-va-han-han     arrange_river_dry · arrange_river_calm (cùng góc nhìn, bảng màu với arrange_river_full)
//   song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc   q4_pools · q4_full · q4_lower bản ngang 5:2 (cùng cảnh, cùng trời)
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-misc.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, wave, tree, emit, chunk, rng } from "./lib.mjs";
const only = process.argv[2];
const S = 1024;
// ---------------------------------------------------------------- mèo
const K = { bg: "#FBF5E6", glow: "#FFFBF0", fur: "#9C9A98", furHi: "#B3B1AE", furLo: "#7E7C7A", stripe: "#5F5D5B", cream: "#F1EBDD", ear: "#E7B7B0", nose: "#D98E8C", eye: "#2B2623", ground: "#E8DCC0" };
const stripeBand = (pts, w0, w1) => p(ribbon(pts, w0, w1), K.stripe);
function listen() {
  let b = rect(0, 0, S, S, K.bg) + circle(512, 540, 450, K.glow);
  b += ell(470, 940, 380, 26, K.ground);
  // thân
  b += g(p(blob([[100, 1040], [90, 820], [200, 700], [420, 660], [620, 700], [700, 840], [690, 1040]]), K.fur), "paperE");
  b += g(p(blob([[330, 1040], [340, 880], [420, 800], [520, 820], [560, 940], [540, 1040]]), K.cream), "paperCut");
  b += g(stripeBand([[170, 800], [210, 840], [200, 900]], 22, 12) + stripeBand([[250, 750], [290, 800], [275, 860]], 24, 12) + stripeBand([[630, 790], [600, 850], [620, 920]], 22, 12), "paperCut");
  // đầu nhìn nghiêng, hơi nghiêng xuống, hai tai vểnh về phía trước
  let head = "";
  head += g(p(poly([[330, 400], [350, 170], [520, 320]]), K.fur) + p(poly([[470, 320], [590, 150], [660, 390]]), K.fur), "paperE");
  head += g(p(poly([[360, 340], [368, 230], [460, 320]]), K.ear) + p(poly([[510, 330], [580, 230], [618, 370]]), K.ear), "paperCut");
  head += g(p(blob([[270, 520], [300, 400], [440, 340], [600, 360], [690, 450], [700, 560], [620, 660], [460, 700], [320, 650]]), K.fur), "paperLift");
  head += g(p(blob([[520, 560], [600, 520], [700, 540], [730, 590], [690, 650], [590, 665], [520, 630]]), K.cream), "paperCut");
  head += g(ell(724, 566, 26, 18, K.nose), "paperCut");
  head += g(ell(585, 478, 24, 16, K.eye, 10) + circle(594, 472, 5, "#FFFFFF"), "paperCut");
  head += g(stripeBand([[430, 350], [440, 410], [425, 450]], 18, 8) + stripeBand([[500, 345], [505, 405], [492, 445]], 18, 8) + stripeBand([[565, 360], [570, 410], [560, 440]], 16, 8) + stripeBand([[300, 520], [370, 540], [430, 535]], 18, 9) + stripeBand([[310, 590], [380, 600], [440, 590]], 16, 8), "paperCut");
  head += g(p(ribbon([[640, 610], [760, 600], [850, 585]], 6, 3), K.furLo) + p(ribbon([[640, 625], [760, 640], [850, 650]], 6, 3), K.furLo), "paperCut");
  b += `<g transform="rotate(8 470 520)">${head}</g>`;
  return svgDoc(S, S, 51, b);
}
function legs() {
  let b = rect(0, 0, S, S, K.bg) + circle(512, 540, 450, K.glow);
  b += ell(420, 950, 470, 24, K.ground);
  // đuôi dựng lên phía sau, thân kéo dài ra khỏi khung bên phải
  b += g(p(ribbon([[120, 560], [50, 470], [60, 330], [130, 240]], 70, 44), K.fur), "paperE");
  b += g(stripeBand([[70, 440], [110, 450]], 14, 10) + stripeBand([[62, 370], [105, 372]], 14, 10) + stripeBand([[85, 300], [125, 290]], 14, 10), "paperCut");
  b += g(p(blob([[100, 640], [120, 440], [300, 360], [620, 350], [1100, 380], [1100, 640], [700, 700], [300, 720]]), K.fur), "paperE");
  b += g(p(blob([[300, 700], [700, 690], [1100, 620], [1100, 700], [700, 740], [300, 750]]), K.cream), "paperCut");
  b += g(stripeBand([[300, 380], [320, 450], [300, 520]], 36, 16) + stripeBand([[430, 370], [450, 450], [430, 530]], 36, 16) + stripeBand([[570, 370], [585, 450], [570, 520]], 36, 16) + stripeBand([[710, 375], [725, 450], [710, 520]], 34, 14) + stripeBand([[850, 380], [865, 450], [850, 520]], 32, 14), "paperCut");
  // chân sau xa (tối hơn)
  b += g(p(ribbon([[330, 640], [320, 760], [250, 860], [215, 905]], 78, 40), K.furLo), "paperE") + g(ell(205, 922, 56, 26, K.furLo, -10), "paperE");
  // chân sau gần: đùi to, cẳng đạp xuống phía sau
  b += g(p(blob([[170, 600], [200, 480], [330, 450], [430, 520], [440, 660], [350, 740], [230, 720]]), K.furHi), "paperLift");
  b += g(p(ribbon([[300, 690], [270, 790], [180, 870], [120, 905]], 90, 44), K.fur), "paperE");
  b += g(ell(95, 925, 66, 28, K.fur, -10) + ell(60, 922, 18, 12, K.cream), "paperE");
  b += g(stripeBand([[220, 560], [290, 570], [350, 540]], 22, 12) + stripeBand([[200, 640], [280, 650], [340, 625]], 20, 11), "paperCut");
  return svgDoc(S, S, 52, b);
}
// ---------------------------------------------------------------- đá nhiều lớp có xương
function rockBone() {
  const R = { sky: "#CFDFE4", cloud: "#EEF3F2", hill: "#86A68A", soil: "#A58B63", a: "#A9ABA6", b: "#8C8E89", c: "#72757A", d: "#9A9C97", bone: "#5A3A25", boneHi: "#7C5638", grass: "#4E8A3C", fern: "#3F7A33" };
  let b = rect(0, 0, S, S, R.sky) + g(p(blob([[-60, 90], [120, 60], [300, 84], [360, 140], [160, 170], [-40, 160]]), R.cloud) + p(blob([[650, 130], [820, 90], [1010, 112], [1090, 170], [900, 200], [690, 190]]), R.cloud), "paperFlat");
  b += g(p(wave(240, 30, 3, S, S, 6), R.hill), "paperFlat");
  b += g(p(wave(290, 16, 5, S, S, 6), R.grass));
  const bands = [[330, R.soil], [420, R.a], [560, R.b], [700, R.d], [840, R.c]];
  bands.forEach(([y, c], i) => { b += g(p(wave(y, 18, 20 + i, S, S, 6), c), i === 0 ? "paperE" : "paperCut"); });
  // khúc xương nâu sẫm nằm trong lớp đá giữa
  const bone = (cx, cy, len, rot) => `<g transform="rotate(${rot} ${cx} ${cy})">` + g(rect(cx - len / 2, cy - 22, len, 44, R.bone, 22) + circle(cx - len / 2, cy - 22, 36, R.bone) + circle(cx - len / 2, cy + 22, 36, R.bone) + circle(cx + len / 2, cy - 22, 36, R.bone) + circle(cx + len / 2, cy + 22, 36, R.bone), "paperE") + g(rect(cx - len / 2 + 30, cy - 12, len - 60, 10, R.boneHi, 5), "paperCut") + `</g>`;
  b += bone(520, 640, 420, -6) + bone(330, 790, 220, 8);
  // dương xỉ ở hai góc trên
  const fern = (x, y, s, flip) => { let f = ""; for (let i = 0; i < 6; i++) { const t = i / 5; f += p(poly([[x, y - t * 110 * s], [x + flip * (60 - t * 26) * s, y - t * 110 * s - 22 * s], [x + flip * 6 * s, y - t * 110 * s - 8 * s]]), R.fern) + p(poly([[x, y - t * 110 * s], [x - flip * (60 - t * 26) * s, y - t * 110 * s - 22 * s], [x - flip * 6 * s, y - t * 110 * s - 8 * s]]), R.fern); } return g(f + p(ribbon([[x, y], [x, y - 120 * s]], 8, 3), R.fern), "paperFlat"); };
  b += fern(90, 300, 1.2, 1) + fern(160, 300, 0.9, -1) + fern(900, 300, 1.2, -1);
  return svgDoc(S, S, 53, b);
}
// ---------------------------------------------------------------- sông (cùng góc nhìn arrange_river_full)
function river(kind) {
  const dry = kind === "dry";
  const C = { sky: dry ? "#CFCBBF" : "#BDC2C5", cloud: dry ? "#C3BDAE" : "#9CA3A9", cloudLight: dry ? "#DAD5C6" : "#C9CED0", tree: "#517839", field: dry ? "#B9B05A" : "#7BA84D", lip: dry ? "#A89A4D" : "#6F9A45", bankFace: "#7A5F3F", bed: "#B79A72", bedDeep: "#9C7F57", crackC: "#6B5236", water: "#A89172", waterDeep: "#977A58", streak: "#D9C7A6", dark: "#4E8A3C", light: "#6AAA4D" };
  let b = rect(0, 0, S, S, C.sky);
  b += g(p(blob([[-60, 40], [180, 20], [420, 60], [700, 30], [1100, 50], [1100, 150], [800, 190], [500, 150], [200, 190], [-60, 140]]), C.cloud) + p(blob([[-60, 150], [260, 120], [560, 170], [860, 130], [1100, 160], [1100, 230], [700, 260], [300, 240], [-60, 230]]), C.cloudLight), "paperFlat");
  let crowns = ""; const rt = rng(31);
  for (let x = -30; x < S + 50; x += 54) crowns += circle(x, 410 + rt() * 14, 34 + rt() * 22, C.tree);
  b += g(crowns + p(poly([[-20, 410], [S + 20, 410], [S + 20, 470], [-20, 470]]), C.tree), "paperFlat");
  b += g(p(poly([[-20, 440], [S + 20, 440], [S + 20, S + 20], [-20, S + 20]]), C.field));
  const farBank = [[-20, 566], [200, 560], [420, 574], [640, 566], [860, 584], [1044, 580]];
  const nearBank = [[-20, 868], [200, 856], [420, 872], [640, 846], [860, 826], [1044, 812]];
  const shift = (pts, dy) => pts.map(([x, y]) => [x, y + dy]);
  const band = (top, bot) => poly([...top, ...bot.slice().reverse()]);
  b += g(p(band(shift(farBank, -22), shift(farBank, 6)), C.lip));
  if (dry) {
    b += g(p(band(shift(farBank, -4), shift(nearBank, 22)), C.bed), "paperFlat");
    b += g(p(band(shift(farBank, 60), shift(nearBank, -40)), C.bedDeep), "paperCut");
    // nứt nẻ
    const r = rng(9); let cr = "";
    for (let i = 0; i < 16; i++) { const x = 40 + r() * 960, y = 610 + r() * 220; cr += p(ribbon([[x, y], [x + 40 + r() * 40, y + 10 + r() * 20], [x + 70 + r() * 50, y + 8 + r() * 30]], 8, 3), C.crackC) + p(ribbon([[x + 40, y + 12], [x + 34, y + 50 + r() * 30]], 6, 2), C.crackC); }
    b += g(cr, "paperCut");
    // một dòng nước mảnh ở giữa
    b += g(p(ribbon([[-20, 726], [200, 714], [420, 732], [640, 712], [860, 724], [1044, 710]], 20, 26), "#7FA0B0"), "paperE");
    b += g(p(ribbon([[60, 724], [260, 716], [480, 732]], 6, 8) + ribbon([[620, 712], [820, 722]], 6, 6), C.streak), "paperCut");
  } else {
    b += g(p(band(shift(farBank, -4), shift(nearBank, 22)), C.bankFace), "paperFlat");
    // nước thấp hơn mép bờ một đoạn: thấy rõ thành bờ ở hai phía
    b += g(p(band(shift(farBank, 46), shift(nearBank, -44)), C.water), "paperE");
    b += g(p(band(shift(farBank, 110), shift(nearBank, -96)), C.waterDeep), "paperCut");
    let st = ""; [[700, 150, 160], [730, 100, 540], [760, 180, 820], [690, 110, 360], [780, 120, 640]].forEach(([y, w, cx]) => { st += p(`M${cx - w / 2} ${y} Q${cx} ${y - 6} ${cx + w / 2} ${y} Q${cx} ${y + 5} ${cx - w / 2} ${y} Z`, C.streak); });
    b += g(st, "paperCut");
  }
  b += g(p(band(shift(nearBank, 14), [[-20, S + 20], [S + 20, S + 20]]), C.lip));
  b += tree(90, 566, 80, C.dark, C.light) + tree(300, 560, 70, C.dark, C.light) + tree(560, 566, 76, C.dark, C.light) + tree(790, 580, 66, C.dark, C.light) + tree(960, 580, 84, C.dark, C.light);
  b += tree(160, 990, 230, C.dark, C.light) + tree(520, 1010, 150, C.dark, C.light) + tree(880, 1000, 240, C.dark, C.light);
  return svgDoc(S, S, dry ? 61 : 62, b);
}
// ---------------------------------------------------------------- vùng ngập nước 5:2
function wetland(kind) {
  const W = 1280, H = 512;
  const C = { sky: "#D6D9D2", hill: "#3E7A4B", sand: "#CDB894", mud: "#B08C68", pool: "#86A3A0", poolHi: "#EFEDE0", sun: "#F1CC6B", sunHi: "#F8E19A", cloud: "#8C8E86", cloudDeep: "#6C6E67", rain: "#3E5F73", stalk: "#6E8B3D", stalkHi: "#8FAE52", cat: "#7A4A2A" };
  const full = kind === "full", dryish = kind === "pools";
  const ground = dryish ? C.sand : C.mud;
  let b = rect(0, 0, W, H, C.sky);
  b += g(p(wave(150, 26, 4, W, H, 8), C.hill), "paperFlat");
  b += g(p(wave(196, 14, 6, W, H, 8), ground));
  if (!full) {
    // Mặt Trời giấy cao (tia nhọn + đĩa)
    let rays = ""; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; rays += p(poly([[1040 + Math.cos(a - 0.12) * 52, 70 + Math.sin(a - 0.12) * 52], [1040 + Math.cos(a) * 76, 70 + Math.sin(a) * 76], [1040 + Math.cos(a + 0.12) * 52, 70 + Math.sin(a + 0.12) * 52]]), C.sun); }
    b += g(rays + circle(1040, 70, 50, C.sun), "paperE") + g(circle(1034, 64, 32, C.sunHi), "paperCut");
  }
  const reed = (x, y, h, s = 1) => { const lean = ((x * 7) % 11) - 5; let r = p(ribbon([[x, y], [x + lean * 0.4, y - h * 0.5], [x + lean, y - h]], 7 * s, 4 * s), C.stalk) + p(ribbon([[x + 8, y], [x + 18 + lean, y - h * 0.62], [x + 20 + lean, y - h * 0.78]], 6 * s, 3 * s), C.stalkHi); r += ell(x + lean, y - h - 14 * s, 8 * s, 22 * s, C.cat); return r; };
  const reeds = (xs, y0, hmin, hmax, seed) => { const r = rng(seed); return xs.map((x) => reed(x, y0 + r() * 30, hmin + r() * (hmax - hmin))).join(""); };
  if (full) {
    // mây xám và vệt mưa
    b += g(p(blob([[100, 70], [200, 30], [330, 40], [410, 80], [380, 120], [180, 125]]), C.cloud) + p(blob([[620, 60], [730, 20], [880, 30], [960, 70], [900, 118], [680, 120]]), C.cloud) + p(blob([[960, 90], [1060, 45], [1190, 60], [1240, 100], [1160, 135], [1000, 130]]), C.cloudDeep), "paperE");
    let rain = ""; const r = rng(3); for (let i = 0; i < 34; i++) { const x = 90 + r() * 1100, y = 140 + r() * 120; rain += p(`M${x} ${y - 14} C${x + 6} ${y - 4} ${x + 6} ${y + 4} ${x} ${y + 8} C${x - 6} ${y + 4} ${x - 6} ${y - 4} ${x} ${y - 14} Z`, C.rain); }
    b += g(rain, "paperCut");
    // mặt nước rộng phủ quá chân lau sậy
    b += g(p(blob([[-60, 300], [140, 250], [420, 240], [760, 250], [1100, 236], [1340, 270], [1340, 560], [-60, 560]]), C.pool), "paperE");
    b += g(p(blob([[300, 330], [520, 316], [760, 332], [600, 350], [380, 352]]), C.poolHi), "paperCut");
    b += g(reeds([80, 200, 340, 560, 740, 930, 1120, 1230], 330, 120, 170, 3), "paperFlat");
    b += g(p(ribbon([[1160, 270], [1220, 300], [1330, 310]], 60, 90), C.pool), "paperCut");
  } else if (dryish) {
    b += g(p(blob([[250, 330], [330, 300], [440, 305], [480, 340], [420, 372], [300, 372]]), C.pool) + p(blob([[640, 400], [700, 380], [780, 384], [800, 412], [740, 436], [660, 434]]), C.pool) + p(blob([[960, 330], [1040, 310], [1130, 318], [1150, 350], [1080, 372], [980, 368]]), C.pool), "paperE");
    b += g(ell(340, 330, 50, 6, C.poolHi) + ell(722, 400, 36, 5, C.poolHi) + ell(1050, 336, 44, 5, C.poolHi), "paperCut");
    b += g(reeds([60, 130, 205, 520, 580, 860, 900, 1190, 1250], 300, 120, 170, 5) + reeds([180, 450, 800, 1010, 1210], 400, 110, 150, 7), "paperFlat");
    b += g(p(ribbon([[1130, 352], [1200, 372], [1290, 380]], 16, 26), C.pool), "paperCut");
  } else {
    b += g(p(blob([[180, 300], [310, 270], [520, 276], [600, 320], [540, 380], [300, 392], [190, 360]]), C.pool) + p(blob([[760, 340], [900, 310], [1070, 320], [1130, 370], [1040, 426], [830, 430], [750, 390]]), C.pool), "paperE");
    b += g(ell(380, 310, 90, 8, C.poolHi) + ell(930, 352, 80, 7, C.poolHi), "paperCut");
    b += g(reeds([60, 130, 600, 650, 700, 1190, 1250], 300, 120, 170, 11) + reeds([140, 560, 740, 1150], 410, 110, 150, 13), "paperFlat");
    b += g(p(ribbon([[1100, 372], [1190, 392], [1300, 400]], 22, 40), C.pool), "paperCut");
  }
  return svgDoc(W, H, kind === "full" ? 71 : 72, b);
}
const PIC = "#D6D9D2";
await emit("nao-bo-va-giac-quan", "giac-quan-cua-con-vat.arrange.arrange_listen", listen(), K.bg, only);
await emit("nao-bo-va-giac-quan", "giac-quan-cua-con-vat.arrange.arrange_legs", legs(), K.bg, only);
await emit("khung-long", "hoa-thach-ke-chuyen-khung-long.arrange.arrange_rock", rockBone(), "#CFDFE4", only);
await emit("thoi-tiet-va-thien-tai", "lu-lut-va-han-han.arrange.arrange_river_dry", river("dry"), "#CFCBBF", only);
await emit("thoi-tiet-va-thien-tai", "lu-lut-va-han-han.arrange.arrange_river_calm", river("calm"), "#BDC2C5", only);
await emit("song-ho-va-vong-tuan-hoan-nuoc", "ho-dam-va-vung-ngap-nuoc.q4.q4_pools", wetland("pools"), PIC, only);
await emit("song-ho-va-vong-tuan-hoan-nuoc", "ho-dam-va-vung-ngap-nuoc.q4.q4_full", wetland("full"), PIC, only);
await emit("song-ho-va-vong-tuan-hoan-nuoc", "ho-dam-va-vung-ngap-nuoc.q4.q4_lower", wetland("lower"), PIC, only);
