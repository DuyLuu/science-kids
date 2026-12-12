// SK-169 vòng 2 (designer 12/12): ba hình mèo cho Chơi `cycle` của nao-bo-va-giac-quan/04 (cùng nét, nền kem với arrange_listen).
//   arrange_eyes     đầu mèo nhìn thẳng lúc chạng vạng tím, đôi mắt to sáng (khác arrange_listen: mắt nhìn xuống, trời không tím)
//   arrange_whiskers mõm mèo nhìn gần, ria dài chĩa tới một chiếc lá nhỏ sát đầu ria; không con mồi
//   arrange_legs     cả chú mèo vằn đang bật lên vồ giữa không trung (vẽ lại: bản cũ chỉ thấy mông và hai chân sau)
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-r2-cats.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, emit } from "./lib.mjs";
const only = process.argv[2];
const S = 1024;
const K = { bg: "#FBF5E6", glow: "#FFFBF0", fur: "#9C9A98", furHi: "#B3B1AE", furLo: "#7E7C7A", stripe: "#5F5D5B", cream: "#F1EBDD", ear: "#E7B7B0", nose: "#D98E8C", eye: "#2B2623", ground: "#E8DCC0" };
const stripeBand = (pts, w0, w1) => p(ribbon(pts, w0, w1), K.stripe);
const whisker = (x, y, pts, w = 6) => p(ribbon([[x, y], ...pts], w, 2), K.furLo);

function eyes() {
  const D = { sky1: "#4B3F72", sky2: "#6C5A92", sky3: "#9A82AE", hill: "#352C52", star: "#F6E7B4" };
  let b = rect(0, 0, S, S, D.sky1);
  b += g(p(blob([[-60, 300], [300, 240], [640, 290], [1100, 220], [1100, 620], [-60, 620]]), D.sky2), "paperFlat");
  b += g(p(blob([[-60, 560], [260, 500], [620, 540], [1100, 480], [1100, 900], [-60, 900]]), D.sky3), "paperFlat");
  b += g(p(blob([[-60, 800], [200, 740], [520, 790], [820, 730], [1100, 770], [1100, 1100], [-60, 1100]]), D.hill), "paperE");
  [[130, 130, 9], [330, 70, 6], [860, 120, 10], [940, 260, 6], [600, 60, 7], [90, 330, 6]].forEach(([x, y, r]) => { b += g(circle(x, y, r, D.star), "paperCut"); });
  b += g(circle(880, 200, 52, D.star) + circle(902, 190, 46, D.sky2), "paperCut");
  // thân và đầu nhìn thẳng
  b += g(p(blob([[190, 1060], [200, 840], [340, 740], [512, 720], [690, 740], [830, 840], [840, 1060]]), K.fur), "paperE");
  b += g(p(blob([[420, 1060], [430, 900], [512, 860], [600, 900], [610, 1060]]), K.cream), "paperCut");
  b += g(p(poly([[280, 400], [300, 140], [470, 290]]), K.fur) + p(poly([[554, 290], [724, 140], [744, 400]]), K.fur), "paperE");
  b += g(p(poly([[320, 340], [328, 215], [430, 300]]), K.ear) + p(poly([[594, 300], [696, 215], [704, 340]]), K.ear), "paperCut");
  b += g(p(blob([[230, 540], [260, 380], [400, 300], [512, 290], [624, 300], [764, 380], [794, 540], [730, 690], [512, 730], [294, 690]]), K.fur), "paperLift");
  b += g(p(blob([[400, 640], [440, 590], [512, 580], [584, 590], [624, 640], [590, 700], [512, 720], [434, 700]]), K.cream), "paperCut");
  b += g(stripeBand([[470, 310], [480, 380], [468, 430]], 22, 10) + stripeBand([[512, 305], [512, 380], [512, 430]], 22, 10) + stripeBand([[554, 310], [544, 380], [556, 430]], 22, 10) + stripeBand([[240, 520], [320, 540], [380, 530]], 20, 10) + stripeBand([[784, 520], [704, 540], [644, 530]], 20, 10), "paperCut");
  // đôi mắt to sáng: vòng sáng, tròng vàng, con ngươi dọc, hai chấm sáng
  [[392, 520], [632, 520]].forEach(([x, y]) => {
    b += g(circle(x, y, 92, "#F6E7B4"), "paperFlat");
    b += g(circle(x, y, 74, "#E2B63A") + circle(x, y, 52, "#9BB43B"), "paperCut");
    b += g(ell(x, y, 17, 52, K.eye) + circle(x - 22, y - 24, 12, "#FFFFFF") + circle(x + 18, y + 22, 6, "#FFFFFF"), "paperCut");
  });
  b += g(p(poly([[490, 612], [534, 612], [512, 640]]), K.nose), "paperCut");
  b += g(whisker(440, 660, [[330, 650], [220, 640]]) + whisker(440, 676, [[330, 690], [220, 706]]) + whisker(584, 660, [[694, 650], [804, 640]]) + whisker(584, 676, [[694, 690], [804, 706]]), "paperCut");
  return svgDoc(S, S, 54, b);
}
function whiskers() {
  const L = { leaf: "#6FA24A", leafHi: "#8DBB5D", vein: "#4E8A3C", stem: "#5B8A3A" };
  let b = rect(0, 0, S, S, K.bg) + circle(512, 540, 450, K.glow);
  b += ell(480, 960, 400, 26, K.ground);
  // đầu mèo nhìn nghiêng, rất gần, mõm quay sang phải
  b += g(p(blob([[-40, 1060], [-40, 360], [160, 240], [380, 250], [520, 340], [560, 520], [520, 760], [420, 960], [380, 1060]]), K.fur), "paperE");
  b += g(p(poly([[110, 330], [140, 90], [330, 270]]), K.fur), "paperE") + g(p(poly([[160, 300], [170, 170], [270, 270]]), K.ear), "paperCut");
  b += g(p(blob([[330, 560], [420, 480], [560, 470], [680, 520], [700, 620], [660, 740], [520, 800], [380, 760], [320, 660]]), K.cream), "paperLift");
  b += g(p(poly([[648, 500], [716, 504], [690, 560]]), K.nose) + p(blob([[640, 496], [680, 480], [724, 500], [726, 540], [690, 570], [650, 548]]), K.nose), "paperCut");
  b += g(p(ribbon([[690, 566], [690, 620], [650, 660]], 8, 6), K.furLo), "paperCut");
  b += g(ell(300, 420, 48, 34, K.eye, 14) + circle(316, 408, 10, "#FFFFFF"), "paperCut");
  b += g(stripeBand([[140, 380], [200, 420], [240, 470]], 26, 12) + stripeBand([[60, 520], [150, 540], [220, 560]], 26, 12) + stripeBand([[70, 680], [150, 690], [230, 680]], 24, 12), "paperCut");
  // ria dài chĩa ra phía trước, đầu ria chạm gần chiếc lá
  const w = [[[790, 640], [880, 640], [960, 636]], [[790, 590], [890, 570], [970, 548]], [[790, 690], [890, 710], [960, 730]], [[780, 560], [870, 520], [940, 480]]];
  w.forEach((pts) => { b += g(p(ribbon([[700, pts[0][1] - 10], ...pts], 9, 3), "#6B6967"), "paperCut"); });
  // chiếc lá nhỏ ngay sát đầu ria
  b += g(p(ribbon([[990, 940], [980, 880], [966, 800]], 12, 6), L.stem), "paperFlat");
  b += g(p(blob([[968, 800], [900, 740], [920, 640], [1010, 600], [1090, 660], [1070, 760]]), L.leaf), "paperE");
  b += g(p(ribbon([[972, 790], [990, 710], [1010, 640]], 8, 3), L.vein), "paperCut");
  return svgDoc(S, S, 55, b);
}
function legs() {
  let b = rect(0, 0, S, S, K.bg) + circle(512, 520, 450, K.glow);
  b += ell(500, 930, 380, 24, K.ground);
  // đuôi vắt cong phía sau
  b += g(p(ribbon([[250, 520], [150, 470], [110, 360], [160, 270]], 50, 28), K.fur), "paperE");
  b += g(stripeBand([[120, 420], [160, 440]], 12, 8) + stripeBand([[132, 340], [172, 350]], 12, 8), "paperCut");
  // chân sau xa, chân trước xa (tối hơn): đang duỗi
  b += g(p(ribbon([[330, 600], [250, 700], [180, 790]], 62, 30), K.furLo), "paperE") + g(ell(160, 806, 40, 22, K.furLo, 30), "paperE");
  b += g(p(ribbon([[700, 540], [790, 600], [860, 640]], 50, 26), K.furLo), "paperE") + g(ell(884, 654, 38, 20, K.furLo, 30), "paperE");
  // thân dài vươn chếch lên, ngực bên phải
  b += g(p(blob([[210, 600], [250, 470], [400, 420], [620, 400], [740, 440], [760, 540], [640, 610], [420, 650], [270, 670]]), K.fur), "paperE");
  b += g(p(blob([[330, 640], [520, 630], [700, 590], [720, 560], [560, 630], [400, 670]]), K.cream), "paperCut");
  b += g(stripeBand([[330, 440], [340, 520], [320, 590]], 28, 12) + stripeBand([[430, 425], [440, 520], [425, 600]], 28, 12) + stripeBand([[530, 420], [540, 515], [530, 600]], 28, 12) + stripeBand([[630, 425], [638, 510], [628, 580]], 26, 12), "paperCut");
  // chân sau gần: đùi to rồi cẳng và bàn chân duỗi thẳng ra sau, vừa rời đất
  b += g(p(blob([[190, 620], [200, 500], [320, 470], [400, 540], [380, 660], [300, 740], [220, 720]]), K.furHi), "paperLift");
  b += g(p(ribbon([[280, 680], [220, 770], [150, 850], [110, 890]], 70, 34), K.fur), "paperE") + g(ell(88, 906, 54, 24, K.fur, 35) + ell(64, 920, 16, 10, K.cream, 35), "paperE");
  // chân trước gần duỗi tới phía trước
  b += g(p(ribbon([[690, 530], [790, 560], [880, 570], [940, 560]], 60, 28), K.fur), "paperE") + g(ell(962, 556, 44, 28, K.fur, -10) + ell(984, 552, 14, 10, K.cream, -10), "paperE");
  // đầu nhìn nghiêng hơi chúc xuống
  let head = "";
  head += g(p(poly([[690, 330], [700, 190], [800, 290]]), K.fur) + p(poly([[780, 280], [860, 190], [890, 330]]), K.fur), "paperE");
  head += g(p(poly([[712, 300], [716, 230], [776, 290]]), K.ear) + p(poly([[806, 296], [850, 235], [870, 320]]), K.ear), "paperCut");
  head += g(p(blob([[650, 440], [670, 340], [770, 300], [880, 320], [940, 400], [930, 480], [850, 530], [740, 520]]), K.fur), "paperLift");
  head += g(p(blob([[820, 470], [880, 440], [940, 450], [960, 490], [920, 530], [850, 530]]), K.cream), "paperCut");
  head += g(ell(962, 480, 18, 12, K.nose), "paperCut") + g(ell(840, 400, 20, 14, K.eye, 8) + circle(846, 394, 4, "#FFFFFF"), "paperCut");
  head += g(stripeBand([[740, 330], [748, 380], [738, 410]], 16, 8) + stripeBand([[800, 325], [806, 375], [796, 405]], 16, 8), "paperCut");
  b += head;
  return svgDoc(S, S, 56, b);
}
const T = "nao-bo-va-giac-quan", P = "giac-quan-cua-con-vat.arrange.";
await emit(T, P + "arrange_eyes", eyes(), "#4B3F72", only);
await emit(T, P + "arrange_whiskers", whiskers(), K.bg, only);
await emit(T, P + "arrange_legs", legs(), K.bg, only);
