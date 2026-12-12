// SK-169 (designer 12/12): ba thẻ dọc 0,72:1 cho bài Núi lửa (be-mat-trai-dat/nui-lua, Quiz câu 3 «Dung nham: từ dưới lên, trào ra, nguội đi»)
// và khung «mặt cắt đá» cho khung-long/hoa-thach-ke-chuyen-khung-long.
//   q3_up   mặt cắt núi lửa: đá nóng chảy cam dâng theo ống hẹp lên gần miệng núi, đỉnh còn yên
//   q3_out  núi lửa nhìn từ xa: dòng dung nham đỏ cam trào ra khỏi miệng, chảy xuống sườn
//   q3_cool dòng dung nham đã sẫm lại thành đá đen xám trên sườn, chỉ còn vài vệt đỏ mờ ở mép
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-volcano.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, wave, tree, emit, chunk, rng } from "./lib.mjs";
const only = process.argv[2];
const W = 720, H = 1000;
const C = { sky: "#D6E2E6", cloud: "#EEF3F2", cone: "#85715F", coneShade: "#66554A", crater: "#3A2E28", hill: "#7BA84D", hillDeep: "#5E8A4E", dark: "#4E8A3C", light: "#6AAA4D",
  lava: "#E2552A", lavaHi: "#F2A23A", lavaGlow: "#F6C45A", cold: "#383533", coldHi: "#58524E", red: "#A93A27", earthA: "#9A7752", earthB: "#7C5C3E", earthC: "#5F462F", earthD: "#493524" };
const cone = [[-30, 770], [235, 372], [292, 335], [428, 335], [485, 372], [750, 770]];
function scene(kind) {
  let b = rect(0, 0, W, H, C.sky);
  b += g(p(blob([[-60, 140], [90, 100], [260, 125], [330, 190], [150, 230], [-40, 210]]), C.cloud) + p(blob([[470, 220], [620, 170], [790, 200], [800, 270], [640, 300], [500, 290]]), C.cloud), "paperFlat");
  b += g(p(poly(cone), C.cone));
  b += g(p(poly([[360, 335], [428, 335], [485, 372], [750, 770], [470, 770], [400, 520]]), C.coneShade), "paperCut");
  b += g(ell(360, 340, 78, 17, kind === "out" ? C.lavaGlow : C.crater));
  if (kind === "out") b += g(ell(360, 342, 56, 11, C.lava), "paperCut");
  if (kind === "cool") b += g(ell(360, 340, 78, 17, C.crater), "paperCut");
  const flow = [[360, 346], [382, 430], [346, 520], [404, 610], [366, 705], [392, 790]];
  if (kind === "out") {
    b += g(p(ribbon(flow, 34, 96), C.lava));
    b += g(p(ribbon(flow.map(([x, y]) => [x - 4, y + 6]).slice(0, 5), 14, 40), C.lavaHi), "paperCut");
    b += g(circle(450, 560, 18, C.lava) + circle(300, 650, 14, C.lava) + circle(430, 700, 12, C.lavaHi) + circle(322, 440, 11, C.lavaHi), "paperFlat");
  } else {
    b += g(p(ribbon(flow, 34, 96), C.cold));
    b += g(p(ribbon(flow.map(([x, y]) => [x - 6, y + 6]).slice(0, 5), 12, 36), C.coldHi), "paperCut");
    b += g(p(ribbon([[372, 700], [383, 740], [392, 786]], 6, 16), C.red) + p(ribbon([[346, 520], [372, 560], [380, 596]], 5, 12), C.red) + circle(430, 688, 7, C.red), "paperCut");
    b += g(chunk(310, 600, 20, 5, C.coldHi) + chunk(450, 660, 16, 9, C.cold) + chunk(330, 500, 14, 3, C.coldHi), "paperFlat");
  }
  b += g(p(wave(760, 20, 5, W, H, 6), C.hill));
  b += g(p(wave(870, 22, 9, W, H, 6), C.hillDeep), "paperFlat");
  b += tree(110, 860, 160, C.dark, C.light) + tree(610, 880, 190, C.dark, C.light) + tree(200, 930, 120, C.dark, C.light);
  return svgDoc(W, H, kind === "out" ? 21 : 22, b);
}
function up() {
  let b = rect(0, 0, W, H, C.sky);
  b += g(p(blob([[-60, 140], [90, 100], [260, 125], [330, 190], [150, 230], [-40, 210]]), C.cloud) + p(blob([[470, 220], [620, 170], [790, 200], [800, 270], [640, 300], [500, 290]]), C.cloud), "paperFlat");
  const shape = [[0, 1000], [0, 730], [235, 372], [292, 335], [428, 335], [485, 372], [720, 730], [720, 1000]];
  b += `<clipPath id="cut"><path d="${poly(shape)}"/></clipPath>`;
  let inner = rect(0, 300, W, 720, C.earthA);
  inner += p(blob([[-40, 560], [200, 520], [420, 560], [760, 510], [760, 640], [420, 660], [200, 620], [-40, 650]]), C.earthB);
  inner += p(blob([[-40, 740], [200, 700], [420, 740], [760, 690], [760, 840], [420, 860], [200, 820], [-40, 850]]), C.earthC);
  inner += p(blob([[-40, 920], [200, 890], [420, 930], [760, 880], [760, 1040], [-40, 1040]]), C.earthD);
  b += g(`<g clip-path="url(#cut)">${inner}</g>`, "paperE");
  b += g(ell(360, 342, 80, 16, C.crater), "paperCut");
  // buồng dung nham dưới sâu, ống hẹp dâng lên tới gần miệng núi
  b += g(p(blob([[160, 880], [260, 820], [380, 800], [500, 830], [570, 890], [490, 960], [340, 975], [210, 950]]), C.lava));
  b += g(p(blob([[260, 890], [340, 860], [440, 870], [490, 905], [420, 935], [310, 935]]), C.lavaHi), "paperCut");
  const pipe = [[360, 860], [346, 760], [372, 650], [352, 540], [362, 430]];
  b += g(p(ribbon(pipe, 76, 38), C.lava));
  b += g(p(ribbon(pipe.map(([x, y]) => [x - 3, y]), 34, 14), C.lavaHi), "paperCut");
  b += g(p(blob([[344, 405], [362, 392], [382, 405], [376, 440], [350, 440]]), C.lava), "paperFlat");
  return svgDoc(W, H, 23, b);
}
await emit("be-mat-trai-dat", "nui-lua.q3.q3_up", up(), C.sky, only);
await emit("be-mat-trai-dat", "nui-lua.q3.q3_out", scene("out"), C.sky, only);
await emit("be-mat-trai-dat", "nui-lua.q3.q3_cool", scene("cool"), C.sky, only);
