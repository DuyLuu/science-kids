// SK-106 (designer 2, 04/12, lượt 7): hình giấy cắt bài 7 "Đi xa để sinh sản"
// (content/scientist/vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md, brief "[hình vẽ]"; read_p2 vẽ thay ảnh, xem ticket).
// Không gấu, không cảnh bắt cá, không xác cá, không bản đồ thật. Chạy: node design/illustrations/vong-doi-va-sinh-san/bai7.mjs [--repo] [lọc]
import { SQ, Q43, R45, R32, BG56, V, T, doc, card, roundWin, halves, g, P, rect, ell, circ, rng, mix, tornBand, taperRibbon, frog, lilyPad, reed, wildebeest, tadpole, run } from "./kit14.mjs";
import {
  W8, dim, salmon, roe, gravelBed, streamWater, seaWater, plankton, smallFish, riverMouth, salmonStage, salmonBoard, crane, toad,
  woodFloor, groundSquirrel,
} from "./kit58.mjs";

const L = "di-xa-de-sinh-san";

// w1 (4:3): đàn sếu bay thành hàng dài trên đồi xanh và sông uốn khúc, trời chiều cam nhạt.
function w1() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, W8.dusk);
  s += g(P(blob5(W, H, 0.56, 3), W8.hills.far), "paperFlat") + g(P(blob5(W, H, 0.68, 7), W8.hills.face), "paperE");
  s += g(P(taperRibbon([[W * 0.1, H + 20], [W * 0.3, H * 0.86], [W * 0.55, H * 0.8], [W * 0.75, H * 0.72], [W * 0.95, H * 0.7]], 90, 16, 14), W8.river.face), "paperFlat");
  for (let i = 0; i < 6; i++) s += crane(W * (0.12 + i * 0.145), H * (0.44 - i * 0.05 + (i % 2) * 0.04), 0.95 - i * 0.04, { dir: 1, up: i % 2 === 0 });
  return doc(W, H, s);
}
function blob5(W, H, v, seed) {
  return tornBand(-20, W + 20, H * v, H + 20, 30, seed, 140);
}

// w2 (4:3): ếch xanh ngồi trên lá súng giữa ao, cỏ nến ở bờ, không trứng.
function w2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E3ECE2");
  s += g(P(tornBand(-20, W + 20, H * 0.42, H + 20, 6, 3, 60), V.water), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.5, H + 20, 5, 6, 60), V.waterLight, ' opacity="0.5"'), "paperCut");
  for (const [x, h, lean] of [[W * 0.06, 330, -10], [W * 0.1, 380, 6], [W * 0.92, 360, 8], [W * 0.88, 300, -6]]) s += reed(x, H * 0.5, h, { lean, head: true });
  s += lilyPad(W * 0.5, H * 0.72, 260, 70) + lilyPad(W * 0.2, H * 0.86, 120, 34) + lilyPad(W * 0.8, H * 0.62, 110, 30);
  const f = frog(W * 0.52, H * 0.7, 0.9, 1);
  return doc(W, H, s + (f.svg ?? f));
}

// Đoạn 1 (3:2): trái biển rộng nơi kiếm ăn (đàn cá bạc, sinh vật nhỏ); phải suối trong giữa đồi, ổ trứng cam trong sỏi;
// một dải nước bạc mảnh nối hai nơi.
function twoPlaces(W, H) {
  let s = seaWater(0, 0, W * 0.55, H, H * 0.14, { seed: 3 });
  s += plankton(10, H * 0.25, W * 0.5, H * 0.7, { n: 30 });
  for (const [u, v, d] of [[0.1, 0.4, 1], [0.2, 0.55, 1], [0.32, 0.36, 1], [0.14, 0.75, 1], [0.38, 0.68, 1]]) s += smallFish(W * u, H * v, 1.3, { dir: d });
  s += salmon(W * 0.26, H * 0.56, 0.62, { kind: "sea" });
  // phải: đồi + suối
  let r = rect(W * 0.5, -5, W * 0.5 + 10, H + 10, "#E3ECE6");
  r += g(P(`M${W * 0.5} ${H * 0.36} Q${W * 0.75} ${H * 0.12} ${W + 10} ${H * 0.3} L${W + 10} ${H + 10} L${W * 0.5} ${H + 10} Z`, W8.hills.face), "paperE");
  r += g(P(`M${W * 0.56} ${H + 10} Q${W * 0.62} ${H * 0.66} ${W * 0.82} ${H * 0.52} L${W * 0.86} ${H * 0.56} Q${W * 0.7} ${H * 0.72} ${W * 0.7} ${H + 10} Z`, W8.stream.face), "paperFlat");
  r += gravelBed(W * 0.58, W * 0.74, H * 0.86, H + 10, { seed: 5, n: 10, scale: 0.6 }) + roe(W * 0.65, H * 0.88, 26, { n: 8, seed: 3, er: 8 });
  s += r;
  // dải nước bạc nối hai nơi
  s += g(P(taperRibbon([[W * 0.46, H * 0.2], [W * 0.54, H * 0.28], [W * 0.6, H * 0.5], [W * 0.62, H * 0.66]], 10, 14, 12), "#E6EEF0", ' opacity="0.9"'), "paperFlat");
  return s;
}
const readP1 = () => doc(R32.W, R32.H, twoPlaces(R32.W, R32.H));

// Đoạn 2 (3:2, vẽ thay ảnh): cận cảnh trứng cá hồi cam tròn giữa sỏi đáy suối, nước trong phía trên.
function readP2() {
  const { W, H } = R32;
  let s = streamWater(0, 0, W, H, -20, { bubbles: 8, seed: 6 });
  s += gravelBed(-10, W + 10, H * 0.34, H + 10, { seed: 11, n: 38, scale: 2.1 });
  for (const [u, v, rr, sd] of [[0.3, 0.6, 90, 2], [0.62, 0.72, 80, 5], [0.8, 0.48, 60, 8]]) s += roe(W * u, H * v, rr, { n: 9, seed: sd, er: 22 });
  return doc(W, H, s);
}

// Đoạn 4 (3:2): trái suối nông an toàn, phải biển sẫm nguy hiểm, cùng một ổ trứng cam.
function streamVsSea(W, H) {
  return halves(W, H, (x0, x1) => {
    const w = x1 - x0;
    let s = streamWater(x0, 0, w, H, H * 0.12, { bubbles: 8, seed: 3 });
    s += gravelBed(x0, x1, H * 0.66, H + 10, { seed: 7, n: 16 }) + roe(x0 + w * 0.5, H * 0.7, 46, { n: 12, seed: 4, er: 13 });
    return s;
  }, (x0, x1) => {
    const w = x1 - x0;
    let s = seaWater(x0, 0, w, H, H * 0.12, { seed: 5, deep: true });
    s += roe(x0 + w * 0.5, H * 0.52, 46, { n: 12, seed: 4, er: 13 });
    for (const [u, v, d] of [[0.2, 0.3, 1], [0.82, 0.4, -1], [0.26, 0.8, 1], [0.78, 0.78, -1]]) s += smallFish(x0 + w * u, H * v, 2.1, { dir: d, mouthOpen: true, col: { face: "#9FB0B8", deep: "#6F818A" } });
    return s;
  });
}
// 2:1 để dùng chung cho đoạn đọc 3:2 và câu hỏi mở 5:2.
const readP4 = () => streamVsSea(1024, 512);

// Dừng lại nghĩ (3:2, khung tròn nền xanh biển, cùng con cá, cùng cửa sông).
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
    if (kind === "moon") {
      let s = seaWater(x, y, w, h, cy + r * 0.05, { night: true, seed: 4 });
      s += g(circ(cx + r * 0.4, cy - r * 0.5, r * 0.18, "#F4F0E2"), "paperE");
      return s + salmon(cx - r * 0.05, cy + r * 0.45, 1.0, { kind: "sea" });
    }
    if (kind === "any") return riverMouth(x, y, w, h, { scent: false, mouths: 3, seed: 3 }) + salmon(cx, cy + r * 0.6, 0.85, { kind: "sea", rot: -90 });
    return riverMouth(x, y, w, h, { scent: true, seed: 3 }) + salmon(cx + r * 0.05, cy + r * 0.5, 0.85, { kind: "sea", rot: -70 });
  }, { bg: W8.sea.face });
}

// Chơi cycle: sáu thẻ vuông salmonCycle + nền 5:6.
const arrange = (k) => doc(SQ.W, SQ.H, salmonStage(0, 0, SQ.W, SQ.H, k));
const bg = () => doc(BG56.W, BG56.H, salmonBoard(BG56.W, BG56.H));

// Q1: ba thẻ từ (1:1, cùng khung vuông với `arrange_spawn` dùng ở thẻ q1_spawn).
function q1(k) {
  const { W, H } = SQ;
  let s = "";
  if (k === "hatch") {
    s += roe(W * 0.34, H * 0.62, 130, { n: 5, seed: 3, er: 46 });
    s += g(circ(W * 0.56, H * 0.48, 130, "#F9C9A2", ' opacity="0.55"') + circ(W * 0.56, H * 0.48, 112, W8.roe.face, ' opacity="0.45"'), "paperE");
    s += salmon(W * 0.64, H * 0.4, 1.4, { kind: "fry", rot: -20 });
    s += g(ell(W * 0.58, H * 0.56, 60, 36, "#F5B57A"), "paperFlat");
  } else if (k === "migrate") {
    s += g(rect(-10, H * 0.5, W + 20, H, V.dry), "paperFlat") + rect(-5, -5, W + 10, H * 0.5 + 5, V.skyWarm);
    for (let i = 0; i < 4; i++) s += wildebeest(W * (0.16 + i * 0.24), H * (0.66 + (i % 2) * 0.1), 0.62, { dir: 1, pose: "run" });
  } else {
    // ngủ đông: sóc đất cuộn tròn trong hang dưới tuyết
    s += rect(-5, -5, W + 10, H * 0.3, "#DCE4E6");
    s += g(P(tornBand(-20, W + 20, H * 0.24, H + 20, 8, 3), W8.snow.deep) + P(tornBand(-20, W + 20, H * 0.26, H * 0.36, 6, 5), W8.snow.face), "paperFlat");
    s += g(rect(-10, H * 0.34, W + 20, H, W8.soil.deep), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.36, H + 20, 6, 8), W8.soil.face), "paperFlat");
    s += g(ell(W * 0.5, H * 0.68, 260, 200, W8.soil.wetDeep), "paperE") + g(ell(W * 0.5, H * 0.7, 230, 170, "#6A4E36"), "paperFlat");
    s += g(ell(W * 0.5, H * 0.8, 200, 50, "#C9A86C"), "paperFlat") + groundSquirrel(W * 0.5, H * 0.7, 120);
  }
  return card(W, H, s);
}

// Q2: năm lựa chọn khung tròn 4:5, cùng kiểu cá.
function q2(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
    if (k === "river_sea" || k === "reverse") {
      const top = k === "river_sea" ? "stream" : "sea";
      let s = top === "stream" ? streamWater(x, y, w, h / 2, y + h * 0.08, { seed: 3 }) + gravelBed(x, x + w, y + h * 0.4, cy, { seed: 4, n: 10 }) : seaWater(x, y, w, h / 2 + 4, y + h * 0.08, { seed: 3 });
      s += top === "stream" ? seaWater(x, cy, w, h / 2, cy, { seed: 6 }) : g(rect(x - 5, cy, w + 10, h / 2 + 5, W8.river.face), "paperFlat") + gravelBed(x, x + w, cy + h * 0.38, y + h, { seed: 4, n: 10 });
      s += g(rect(x - 5, cy - 4, w + 10, 8, "#EFE6D2"), "paperFlat");
      for (const [u, v] of [[0.3, 0.3], [0.66, 0.24], [0.52, 0.4]]) s += salmon(x + w * u, y + h * v, 0.5, { kind: "fry" });
      s += salmon(cx, cy + r * 0.48, 1.25, { kind: "sea" });
      return s;
    }
    if (k === "pond") {
      let s = rect(x - 5, y - 5, w + 10, h + 10, V.grassTop);
      s += g(ell(cx, cy, r * 0.7, r * 0.6, W8.stream.deep), "paperE") + g(ell(cx, cy, r * 0.64, r * 0.54, W8.stream.face), "paperFlat");
      return s + salmon(cx, cy, 1.05, { kind: "sea", rot: 20 });
    }
    let s = seaWater(x, y, w, h, y + h * 0.08, { seed: 5, deep: k === "sea_eggs" });
    if (k === "parents") {
      s += salmon(cx + r * 0.25, cy - r * 0.3, 1.05, { kind: "sea" }) + salmon(cx + r * 0.1, cy + r * 0.08, 1.0, { kind: "sea" });
      for (const [u, v] of [[-0.55, 0.1], [-0.7, 0.35], [-0.45, 0.5], [-0.25, 0.62], [-0.62, 0.62]]) s += salmon(cx + r * u, cy + r * v, 0.42, { kind: "fry" });
      return s;
    }
    s += roe(cx - r * 0.3, cy + r * 0.2, r * 0.28, { n: 12, seed: 4, er: 16 });
    return s + salmon(cx + r * 0.3, cy - r * 0.25, 1.05, { kind: "sea", dir: -1 });
  });
}

// Q4: bốn lựa chọn khung tròn 4:5 nền xanh biển, cùng con cá.
function q4(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
    if (k === "cold") return streamWater(x, y, w, h, y + h * 0.22, { seed: 4, ice: true }) + gravelBed(x, x + w, y + h * 0.8, y + h, { seed: 5, n: 14 }) + salmon(cx, cy + r * 0.15, 1.1, { kind: "fry" });
    let s = seaWater(x, y, w, h, y - 10, { seed: 6 });
    if (k === "food") {
      s += plankton(x, y, w, h, { n: 46 });
      for (const [u, v, d] of [[0.2, 0.25, 1], [0.78, 0.3, -1], [0.25, 0.78, 1], [0.8, 0.72, -1], [0.5, 0.18, 1]]) s += smallFish(x + w * u, y + h * v, 1.4, { dir: d });
    }
    if (k === "parents") s += `<g opacity="0.35">${salmon(cx - r * 0.45, cy - r * 0.55, 0.9, { kind: "sea", eyeOn: false })}${salmon(cx + r * 0.42, cy - r * 0.6, 0.85, { kind: "sea", eyeOn: false })}</g>`;
    if (k === "eggs") s += roe(cx - r * 0.35, cy + r * 0.35, r * 0.24, { n: 10, seed: 6, er: 14 });
    return s + salmon(cx + (k === "eggs" ? r * 0.2 : 0), cy + (k === "parents" ? r * 0.25 : -r * 0.05), 0.85, { kind: "sea" });
  }, { bg: W8.sea.face });
}

// Q5: rừng lá khô, cóc bò về ao (4:3) và bốn lựa chọn 4:5 cùng cảnh.
function q5() {
  const { W, H } = Q43;
  const f = woodFloor(0, 0, W, H, { pond: true });
  return doc(W, H, f.s + toad(W * 0.4, f.gy + 40, 1.9, { crawl: true }));
}
function q5opt(k) {
  const { W, H } = R45;
  if (k === "breed") {
    // phóng vào mép ao: chuỗi trứng cóc quấn cọng cỏ dưới nước, vài nòng nọc đen
    let s = rect(-5, -5, W + 10, H + 10, "#DCE4D6");
    s += g(P(tornBand(-20, W + 20, H * 0.22, H + 20, 6, 3, 60), V.water), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.3, H + 20, 5, 6, 60), V.waterDeep, ' opacity="0.35"'), "paperCut");
    for (const [x, h, lean] of [[W * 0.24, 760, -20], [W * 0.62, 820, 26], [W * 0.82, 640, -10]]) s += g(P(taperRibbon([[x, H + 10], [x + lean, H + 10 - h * 0.5], [x + lean * 2, H + 10 - h]], 12, 6, 10), V.reedDeep), "paperFlat");
    // chuỗi trứng: dải trong mờ có chấm đen, quấn quanh cọng
    let str = "", dots = "";
    const path = [[W * 0.1, H * 0.5], [W * 0.3, H * 0.42], [W * 0.5, H * 0.56], [W * 0.7, H * 0.46], [W * 0.92, H * 0.6]];
    str += P(taperRibbon(path, 30, 30, 20), "#E8EEE6", ' opacity="0.8"');
    for (let i = 0; i < 26; i++) {
      const t = i / 25, j = Math.min(3, Math.floor(t * 4)), f = t * 4 - j;
      const [x0, y0] = path[j], [x1, y1] = path[j + 1];
      dots += circ(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 7, "#2A2622");
    }
    s += g(str, "paperFlat") + g(dots, "paperCut");
    for (const [u, v, d] of [[0.3, 0.78, 1], [0.56, 0.86, -1], [0.74, 0.74, 1]]) s += tadpole(W * u, H * v, 1.4, { dir: d });
    return doc(W, H, s);
  }
  const f = woodFloor(-200, 0, W + 400, H, { pond: true, pondBig: k === "food", hot: k === "hot" });
  let s = f.s;
  if (k === "food") {
    s += toad(W * 0.34, f.gy + 40, 1.7, { dir: 1 });
    let ins = "";
    const rand = rng(4);
    for (let i = 0; i < 12; i++) { const ix = W * (0.55 + rand() * 0.4), iy = H * (0.4 + rand() * 0.18); ins += ell(ix, iy, 6, 4, "#3A3630") + ell(ix - 3, iy - 5, 6, 3, "#F4F2EC", ' opacity="0.8"'); }
    return doc(W, H, s + g(ins, "paperCut"));
  }
  if (k === "lost") {
    let tr = "";
    const pts = [[0.12, 0.92], [0.3, 0.82], [0.18, 0.74], [0.4, 0.7], [0.56, 0.8], [0.44, 0.88], [0.66, 0.92]];
    for (let i = 0; i < pts.length - 1; i++) for (let k2 = 0; k2 < 4; k2++) {
      const t = k2 / 4, x = W * (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t), y = H * (pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t);
      tr += circ(x, y, 9, "#6E4F30");
    }
    return doc(W, H, s + g(tr, "paperCut") + toad(W * 0.78, H * 0.97, 1.3, { dir: 1 }));
  }
  // hot: con cóc nép dưới gốc cây
  return doc(W, H, s + toad(W * 0.42, f.gy + 20, 1.5, { dir: -1 }));
}

await run([
  [`${L}.w1`, w1],
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p4`, readP4],
  ...["smell", "any", "moon"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["eggs", "sea", "spawn", "hatch", "smell", "down"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, bg],
  ...["hatch", "migrate", "hibernate"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["river_sea", "reverse", "pond", "parents", "sea_eggs"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  ...["food", "cold", "parents", "eggs"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["breed", "food", "lost", "hot"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk106-7");
