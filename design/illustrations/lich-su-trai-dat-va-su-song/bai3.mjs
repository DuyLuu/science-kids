// SK-108 (designer 1, 05/12): hình giấy cắt bài 3 "Đọc lịch sử trong lớp đá"
// (content/scientist/lich-su-trai-dat-va-su-song/03-doc-lich-su-trong-lop-da.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai3.mjs [--repo] [lọc]
import {
  R32, R52, R85, SQ, P45, Q43, B56, E, CL, T, C, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, tornBand, dim,
  card, docLight, roundWin, shallowWater, seabed, cliff, layerJar, stoneSlab, fossilItem, trilobite, fernFossil, jellyfish,
  sponge, snailShell, stromatolite, jawFossil, boneFossil, femurFossil, vertebra, toothFossil, theropod, smallDino,
  deer, leafyTree, burrow, bubbles, rockChunk, waveSea, run,
} from "./kit14.mjs";
import { grains, GRANITE, bandedRock, quartz, rockBlob } from "../trai-dat-chuyen-dong/kit57.mjs";

const L = "doc-lich-su-trong-lop-da";
const sky = (W, y) => rect(-5, -5, W + 10, y + 10, E.skyBlue);

// Vách năm lớp chung (đoạn ba, Dừng lại nghĩ): vỏ ốc ở lớp 2 từ dưới (chỉ số 1), xương ở lớp 4 (chỉ số 3)
const five = (snail = {}, bone = {}) => [
  { col: CL[0] }, { col: CL[1], items: [["snail", 0.32, 0.5, 96, snail]] }, { col: CL[2] }, { col: CL[3], items: [["bone", 0.66, 0.5, 170, bone]] }, { col: CL[4] },
];

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, nền kem): bốn khối đá cùng cỡ
function block(cx, cy, w, h, inner) {
  const id = `blk${Math.round(cx)}${Math.round(cy)}`;
  const shape = `M${cx - w / 2} ${cy - h / 2 + 20} L${cx - w / 2 + 30} ${cy - h / 2} L${cx + w / 2 - 20} ${cy - h / 2 + 8} L${cx + w / 2} ${cy - h / 2 + 34} L${cx + w / 2 - 10} ${cy + h / 2} L${cx - w / 2 + 14} ${cy + h / 2 - 6} Z`;
  return gD(pD(shape, "#5E5650"), "paperE") + `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})" transform="translate(-3 -4)">${inner}</g>`;
}
function w2(kind) {
  const { W, H } = P45, cx = W / 2, cy = H * 0.52, bw = W * 0.72, bh = H * 0.46;
  let s = "";
  if (kind === "sedimentary") {
    const cols = ["#D9C39A", "#B5694B", "#C9A67B", "#E2B072", "#A9876A", "#D9C39A", "#B5694B"];
    let inner = "";
    cols.forEach((c, i) => (inner += gD(rect(cx - bw, cy - bh / 2 + i * (bh / cols.length), bw * 2, bh / cols.length + 2, c), "paperCut")));
    s += block(cx, cy, bw, bh, inner);
  }
  if (kind === "igneous") s += block(cx, cy, bw, bh, grains(cx - bw / 2 - 10, cy - bh / 2 - 10, bw + 20, bh + 20, 34, GRANITE, { seed: 5 }));
  if (kind === "metamorphic") {
    let inner = "";
    const cols = ["#5E5A57", "#C9C3B8", "#7A746E", "#E2DCD0", "#4F4B48", "#B7B0A4", "#6E6863", "#D6CFC2", "#5A5653"];
    cols.forEach((c, i) => {
      const y0 = cy - bh / 2 - 20 + i * (bh + 40) / cols.length, f = (x) => Math.sin((x - cx) / 70 + i * 0.3) * 22;
      let d = `M${cx - bw} ${y0 + f(cx - bw)}`;
      for (let x = cx - bw; x <= cx + bw; x += 16) d += ` L${x} ${y0 + f(x)}`;
      d += ` L${cx + bw} ${cy + bh} L${cx - bw} ${cy + bh} Z`;
      inner += gD(pD(d, c), "paperCut");
    });
    s += block(cx, cy, bw, bh, inner);
  }
  if (kind === "crystal") {
    s += rockChunk(cx, H * 0.76, W * 0.34, H * 0.08, E.rock, { seed: 3, n: 10 });
    s += quartz(cx, H * 0.5, W * 0.26, H * 0.5);
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Đọc (3:2)
function p2() {
  const { W, H } = R32, wy = H * 0.14, cols = ["#6E5A48", "#8C7058", "#A98A6A", "#C2A784", "#D7C2A0"];
  let s = sky(W, wy);
  s += gD(rect(-5, wy, W + 10, H, E.water.deep), "paperFlat") + gD(rect(-5, wy + 8, W + 10, H, E.water.face), "paperCut");
  const base = H * 0.96, th = H * 0.075;
  [...cols.entries()].reverse().forEach(([i, c]) => {
    const y = base - (i + 1) * th;
    s += gD(pD(tornBand(-20, W + 20, y, H + 20, 4, 3 + i, 50), mix(c, "#000000", 0.12)), "paperFlat") + gD(pD(tornBand(-20, W + 20, y + 5, H + 20, 3, 13 + i, 50), c), "paperCut");
  });
  // lớp mới đang lắng: hạt rơi
  const rand = rng(7);
  let g = "";
  for (let i = 0; i < 90; i++) {
    const x = rand() * W, y = H * 0.3 + rand() * (base - 5 * th - H * 0.32);
    g += cD(x, y, 3 + rand() * 4, rand() < 0.5 ? "#E6D3AE" : "#D7C2A0", ` opacity="${r2(0.5 + rand() * 0.5)}"`);
  }
  s += gD(g, "paperCut");
  s += gD(pD(tornBand(-20, W + 20, base - 5 * th - 6, base - 5 * th + 6, 3, 31, 40), "#E6D3AE", ' opacity="0.8"'), "paperCut");
  return docLight(W, H, s);
}
function p3() {
  const { W, H } = R32;
  return docLight(W, H, sky(W, H * 0.1) + cliff(-10, H * 0.08, W + 20, H * 0.94, five({}, {}), { grass: true, seed: 11 }).svg);
}
const SIX = (o = {}) => [
  { col: CL[0], t: 1, items: [["stromatolite", 0.5, 0.38, 54]] },
  { col: CL[1], t: 1.1, items: [["trilobite", 0.26, 0.5, 92, { rot: 80 }], ["trilobite", 0.58, 0.55, 80, { rot: -70 }]] },
  { col: CL[5], t: 0.8 },
  { col: CL[2], t: 1.2, items: [["femur", 0.5, 0.5, 210]] },
  { col: CL[3], t: 1, items: [["jaw", 0.42, 0.5, 140], ["tooth", 0.78, 0.45, 70]] },
  { col: CL[4], t: 0.7 },
];
function p4() {
  const { W, H } = R32;
  return docLight(W, H, sky(W, H * 0.08) + cliff(-10, H * 0.07, W + 20, H * 0.95, SIX(), { grass: true, seed: 13 }).svg);
}
function p5() {
  const { W, H } = R32, wy = H * 0.62;
  let s = sky(W, H);
  s += waveSea(W, wy, H + 10, { col: E.water, seed: 4, waves: 6 });
  const A = [
    { col: CL[0], t: 0.8 }, { col: CL[1], t: 1, items: [["trilobite", 0.5, 0.5, 46, { rot: 80 }]] },
    { col: CL[2], t: 1.3, items: [["femur", 0.5, 0.5, 80, { rot: -20 }]] }, { col: CL[3], t: 1, items: [["jaw", 0.5, 0.5, 70]] }, { col: CL[4], t: 0.6 },
  ];
  const B = [
    { col: CL[5], t: 1.2 }, { col: CL[1], t: 0.7, items: [["trilobite", 0.5, 0.5, 40, { rot: -75 }]] },
    { col: CL[4], t: 1.5, items: [["femur", 0.4, 0.5, 74, { rot: 15 }]] }, { col: CL[2], t: 0.9, items: [["jaw", 0.5, 0.5, 64]] }, { col: CL[3], t: 0.8 },
  ];
  s += cliff(-10, H * 0.14, W * 0.34, H * 0.9, A, { grass: true, seed: 3 }).svg;
  s += cliff(W * 0.68, H * 0.2, W * 0.34, H * 0.84, B, { grass: true, seed: 5 }).svg;
  return docLight(W, H, s);
}
function think(which) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const dimS = which === "bone" ? { "1:0": true } : which === "shell" ? { "3:0": true } : {};
    const layers = five(which !== "bone" ? { glow: true } : {}, which !== "shell" ? { glow: true } : {});
    return cliff(cx - r - 10, cy - r * 0.8, r * 2 + 20, r * 1.9, layers, { itemDim: dimS, grass: true, seed: 11 }).svg + rect(cx - r, cy - r, r * 2, r * 0.22, E.skyBlue);
  }, { bg: E.skyBlue });
}

// ---------------------------------------------------------------------------
// Chơi (vuông): hoá thạch trong đá
function arrange(kind) {
  const { W, H } = SQ;
  const bg = { mammal: CL[3], dinosaur: CL[2], trilobite: CL[1], mounds: CL[0] }[kind];
  let s = stoneSlab(W, H, bg, { seed: 7 });
  if (kind === "mammal") s += jawFossil(W * 0.46, H * 0.42, W * 0.6, { rot: -6 }) + boneFossil(W * 0.56, H * 0.72, W * 0.42, { rot: 12 });
  if (kind === "dinosaur") s += femurFossil(W * 0.46, H * 0.42, W * 0.72, { rot: -14 }) + vertebra(W * 0.34, H * 0.74, W * 0.2, { rot: -10 }) + vertebra(W * 0.66, H * 0.76, W * 0.2, { rot: 8 });
  if (kind === "trilobite") s += trilobite(W * 0.34, H * 0.46, W * 0.42, { fossil: true, rot: -14 }) + trilobite(W * 0.7, H * 0.58, W * 0.34, { fossil: true, rot: 18 });
  if (kind === "mounds") s += stromatolite(W * 0.5, H * 0.78, W * 0.78, H * 0.48, { cut: true, mat: false, col: { face: "#9C8A74", deep: "#6E604F", light: "#B5A690", band: "#C2B39C" }, seed: 4 });
  return docLight(W, H, s);
}
function background() {
  const { W, H } = B56;
  return docLight(W, H, sky(W, H * 0.06) + cliff(-10, H * 0.06, W + 20, H * 0.96, [{ col: CL[0] }, { col: CL[1] }, { col: CL[2] }, { col: CL[3] }], { grass: true, seed: 17 }).svg);
}

// Thí nghiệm (Dự đoán 3:2, bước 8:5)
const JAR3 = [["soil", 1], ["rice", 1], ["soil", 1]];
const pred = (lit) => () => docLight(R32.W, R32.H, layerJar(R32.W, R32.H, { layers: JAR3, bean: { layer: 1, fx: 0.18 }, lit }));
const step = (o) => () => docLight(R85.W, R85.H, layerJar(R85.W, R85.H, o));

// ---------------------------------------------------------------------------
// Câu q2 (vuông, SK-151): bốn thẻ cùng kiểu "hoá thạch trong phiến đá", cùng cỡ, cùng bóng; đáp án đúng không khác kiểu
function q2(kind) {
  const { W, H } = SQ;
  const RUST = { face: "#A8613F", deep: "#844B2F", light: "#BF7C58" };
  if (kind === "trilobites") {
    let s = stoneSlab(W, H, CL[1], { seed: 21 }) + trilobite(W * 0.5, H * 0.5, W * 0.62, { fossil: true, rot: 8 });
    s += trilobite(W * 0.8, H * 0.82, W * 0.2, { fossil: true, rot: -40 });
    return docLight(W, H, s);
  }
  if (kind === "dinosaurs") {
    let s = stoneSlab(W, H, RUST, { seed: 22 }) + femurFossil(W * 0.5, H * 0.7, W * 0.66, { rot: 9 });
    s += vertebra(W * 0.3, H * 0.34, W * 0.2, { rot: 12 }) + vertebra(W * 0.62, H * 0.3, W * 0.2, { rot: -8 });
    return docLight(W, H, s);
  }
  if (kind === "mammals") {
    let s = stoneSlab(W, H, CL[3], { seed: 23 }) + jawFossil(W * 0.5, H * 0.5, W * 0.78, { rot: 14, dir: -1 });
    return docLight(W, H, s);
  }
  // fossils: vỏ ốc, xương, lá dương xỉ rải trên đá xám; không bọ ba thuỳ
  let s = stoneSlab(W, H, CL[5], { seed: 24 }) + snailShell(W * 0.3, H * 0.34, W * 0.3, { fossil: true, rot: -20 }) + boneFossil(W * 0.62, H * 0.62, W * 0.42, { rot: -22 }) + fernFossil(W * 0.28, H * 0.74, W * 0.3, { rot: 70 });
  return docLight(W, H, s);
}
// Câu q3 (4:5, SK-151): bọ ba thuỳ ở lớp 2 từ dưới (1), xương hàm thú ở lớp 4 (3); sáng / mờ theo lựa chọn
function q3(kind) {
  const { W, H } = P45;
  const both = kind === "same";
  const layers = [{ col: CL[0] }, { col: CL[1], items: [["trilobite", 0.5, 0.5, 170, { rot: 80, glow: kind === "trilobites_first" || both }]] }, { col: CL[2] }, { col: CL[3], items: [["jaw", 0.5, 0.5, 190, { glow: kind === "mammals_first" || both }]] }, { col: CL[4] }];
  const itemDim = kind === "trilobites_first" ? { "3:0": true } : kind === "mammals_first" ? { "1:0": true } : {};
  return docLight(W, H, sky(W, H * 0.06) + cliff(-10, H * 0.05, W + 20, H * 0.97, layers, { itemDim, grass: true, seed: 19, mist: kind === "nothing" ? 0.82 : 0 }).svg);
}
// Câu q4 (4:5, nền kem)
function q4(kind) {
  const { W, H } = P45;
  if (kind === "what_lived") {
    let s = seabed(W, H, { floorY: H * 0.72, col: E.water, seed: 21 });
    s += sponge(W * 0.24, H * 0.74, H * 0.26, { n: 2, seed: 3 }) + trilobite(W * 0.62, H * 0.84, H * 0.26, { rot: 70 });
    return card(W, H, s);
  }
  if (kind === "order") {
    const layers = [{ col: CL[1], items: [["trilobite", 0.5, 0.5, 130, { rot: 90 }]] }, { col: CL[2], items: [["femur", 0.5, 0.5, 190, { rot: -6 }]] }, { col: CL[3], items: [["jaw", 0.5, 0.5, 150]] }];
    return card(W, H, cliff(W * 0.12, H * 0.08, W * 0.76, H * 0.84, layers, { seed: 23 }).svg);
  }
  if (kind === "older") {
    // hai dải đá chồng nhau: vỏ ốc ở dưới, xương ở trên (khác q4_order: hai dải, vách thấp hơn, không bọ ba thuỳ)
    const layers = [{ col: CL[4], items: [["snail", 0.5, 0.5, 190, { rot: -16 }]] }, { col: CL[5], items: [["bone", 0.5, 0.5, 280, { rot: -10 }]] }];
    return card(W, H, cliff(W * 0.12, H * 0.2, W * 0.76, H * 0.6, layers, { seed: 41 }).svg);
  }
  // sound: khủng long há miệng, vòng cung mảnh
  let s = sky(W, H) + gD(pD(tornBand(-20, W + 20, H * 0.82, H + 20, 8, 3), C.grass), "paperFlat");
  s += theropod(W * 0.38, H * 0.84, 1.4, { mouth: "open" });
  let arcs = "";
  const mx = W * 0.38 + 186 * 1.4, my = H * 0.84 - 236 * 1.4;
  for (let i = 0; i < 3; i++) {
    const r0 = 34 + i * 30;
    arcs += pD(`M${mx + r0 * Math.cos(-0.6)} ${my + r0 * Math.sin(-0.6)} A${r0} ${r0} 0 0 1 ${mx + r0 * Math.cos(0.6)} ${my + r0 * Math.sin(0.6)} L${mx + (r0 + 7) * Math.cos(0.6)} ${my + (r0 + 7) * Math.sin(0.6)} A${r0 + 7} ${r0 + 7} 0 0 0 ${mx + (r0 + 7) * Math.cos(-0.6)} ${my + (r0 + 7) * Math.sin(-0.6)} Z`, "#4E4336");
  }
  return card(W, H, s + gD(arcs, "paperCut"));
}
// Câu q5 (hình câu 4:3 + bốn lựa chọn 4:5)
const UFOLD = (k) => (x, i) => 0;
function q5Main() {
  const { W, H } = Q43;
  return docLight(W, H, foldedRock(W, H, { fossils: true }));
}
/** Lớp đá gập như chữ U nằm ngang (chăn gấp đôi): vẽ dải cong lồng nhau. */
function foldedRock(W, H, { fossils = false, blocks = false } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, blocks ? E.paper : "#D9C9A6");
  const cx = W * (blocks ? 0.56 : 0.62), cy = H * 0.5, cols = [CL[4], CL[3], CL[2], CL[1], CL[0]];
  const th = H * 0.075;
  // vòng ngoài vào trong: dải hình chữ U nằm ngang mở sang trái
  cols.forEach((c, i) => {
    const R0 = H * 0.42 - i * th, x0 = blocks ? W * 0.14 : -20;
    const d = `M${x0} ${cy - R0} L${cx} ${cy - R0} A${R0} ${R0} 0 0 1 ${cx} ${cy + R0} L${x0} ${cy + R0} Z`;
    s += gD(pD(d, c.deep), "paperFlat") + gD(pD(d, c.face, ' transform="translate(-3 -3)"'), "paperCut");
  });
  s += gD(pD(`M${blocks ? W * 0.14 : -20} ${cy - H * 0.42 + 5 * th} L${cx} ${cy - H * 0.42 + 5 * th} A${H * 0.42 - 5 * th} ${H * 0.42 - 5 * th} 0 0 1 ${cx} ${cy + H * 0.42 - 5 * th} L${blocks ? W * 0.14 : -20} ${cy + H * 0.42 - 5 * th} Z`, "#C2A784"), "paperCut");
  if (fossils) {
    // lớp trên (vốn là lớp dưới, nay lật) có bọ ba thuỳ; lớp dưới có xương khủng long
    s += fossilItem("trilobite", W * 0.3, cy - H * 0.42 + th * 1.5, th * 1.3, { rot: 90 });
    s += fossilItem("femur", W * 0.32, cy + H * 0.42 - th * 1.5, th * 3, { rot: 0 });
  }
  if (blocks) {
    s += rockChunk(W * 0.07, cy, W * 0.07, H * 0.3, E.rock, { seed: 4, n: 8 }) + rockChunk(cx + H * 0.42 + W * 0.09, cy, W * 0.07, H * 0.3, E.rock, { seed: 6, n: 8 });
  }
  return s;
}
function q5(kind) {
  const { W, H } = P45;
  if (kind === "folded") return card(W, H, foldedRock(W, H, { blocks: true }));
  if (kind === "later") {
    let s = sky(W, H * 0.6) + waveSea(W, H * 0.6, H, { col: E.water, seed: 3, waves: 5 });
    s += gD(pD(`M-10 ${H + 10} L-10 ${H * 0.7} C${W * 0.3} ${H * 0.66} ${W * 0.6} ${H * 0.74} ${W + 10} ${H * 0.82} L${W + 10} ${H + 10} Z`, E.sand.face), "paperE");
    // chân khủng long lớn (cột chân + bàn chân ba ngón) bên trái
    const legD = `M${W * 0.1} -10 L${W * 0.34} -10 C${W * 0.36} ${H * 0.4} ${W * 0.4} ${H * 0.66} ${W * 0.44} ${H * 0.74} C${W * 0.52} ${H * 0.76} ${W * 0.54} ${H * 0.82} ${W * 0.5} ${H * 0.84} L${W * 0.02} ${H * 0.84} C${W * -0.02} ${H * 0.8} ${W * 0.02} ${H * 0.74} ${W * 0.08} ${H * 0.72} C${W * 0.1} ${H * 0.5} ${W * 0.09} ${H * 0.3} ${W * 0.1} -10 Z`;
    s += gD(pD(legD, E.dinoGreen.deep), "paperE") + gD(pD(legD, E.dinoGreen.face, ' transform="translate(-4 -4)"'), "paperCut");
    let claws = "", scales = "";
    for (const cx of [0.06, 0.24, 0.44]) claws += pD(`M${W * cx} ${H * 0.8} L${W * (cx + 0.07)} ${H * 0.8} L${W * (cx + 0.09)} ${H * 0.845} L${W * (cx - 0.01)} ${H * 0.845} Z`, "#EFE4CC");
    for (let i = 0; i < 10; i++) scales += cD(W * (0.14 + (i % 3) * 0.07), H * (0.08 + i * 0.065), 7, E.dinoGreen.light);
    s += gD(scales, "paperCut") + gD(claws, "paperFlat");
    s += trilobite(W * 0.7, H * 0.86, H * 0.16, { rot: -75 });
    return card(W, H, s);
  }
  if (kind === "dug") {
    let s = sky(W, H * 0.6) + gD(pD(tornBand(-20, W + 20, H * 0.58, H + 20, 8, 5), E.soil.face), "paperFlat");
    s += burrow(W * 0.74, H * 0.7, W * 0.3);
    let dirt = "";
    for (let i = 0; i < 8; i++) dirt += cD(W * (0.5 + i * 0.03), H * (0.66 - (i % 3) * 0.03), 8, E.soil.light);
    s += gD(dirt, "paperFlat");
    s += smallDino(W * 0.34, H * 0.72, 2.4, { dig: true });
    return card(W, H, s);
  }
  // floated
  const layers = [{ col: CL[0] }, { col: CL[1] }, { col: CL[2], items: [["trilobite", 0.5, 0.45, 170, { rot: 20 }]] }, { col: CL[3] }];
  let s = cliff(W * 0.08, H * 0.1, W * 0.84, H * 0.82, layers, { seed: 27 }).svg + bubbles(W * 0.32, H * 0.62, H * 0.3, { n: 4, seed: 2, r: 14 }) + bubbles(W * 0.68, H * 0.6, H * 0.34, { n: 4, seed: 3, r: 12 });
  return card(W, H, s);
}

function openQ() {
  const { W, H } = R52;
  const layers = [
    { col: CL[0], items: [["stromatolite", 0.14, 0.5, 70]] }, { col: CL[1], items: [["trilobite", 0.32, 0.5, 56, { rot: 80 }]] },
    { col: CL[2], items: [["femur", 0.5, 0.5, 96, { rot: -6 }]] }, { col: CL[3], items: [["tooth", 0.66, 0.5, 48]] }, { col: CL[4] },
  ];
  let s = sky(W, H) + cliff(-10, H * 0.08, W * 0.8, H * 0.94, layers, { grass: true, seed: 29 }).svg;
  // mỏm đá + bàn chải + xẻng nhỏ
  s += rockChunk(W * 0.9, H * 0.86, W * 0.12, H * 0.14, E.rock, { seed: 3, n: 9 });
  s += gD(pD(poly([[W * 0.82, H * 0.72], [W * 0.9, H * 0.7], [W * 0.9, H * 0.74], [W * 0.82, H * 0.76]]), "#B98757") + pD(poly([[W * 0.9, H * 0.68], [W * 0.94, H * 0.67], [W * 0.94, H * 0.77], [W * 0.9, H * 0.76]]), "#4E4336"), "paperFlat");
  s += gD(pD(poly([[W * 0.85, H * 0.6], [W * 0.95, H * 0.55], [W * 0.955, H * 0.57], [W * 0.855, H * 0.62]]), "#9C6C42") + pD(`M${W * 0.95} ${H * 0.5} L${W * 0.99} ${H * 0.52} L${W * 0.975} ${H * 0.62} L${W * 0.935} ${H * 0.6} Z`, "#9AA3A6"), "paperFlat");
  return docLight(W, H, s);
}
function vocabBury() {
  const { W, H } = Q43, fy = H * 0.56;
  let s = seabed(W, H, { floorY: fy, col: E.water, seed: 31 });
  s += gD(pD(tornBand(-20, W + 20, fy + 8, H + 20, 5, 7, 60), "#A88660"), "paperFlat") + gD(pD(tornBand(-20, W + 20, fy + 16, H + 20, 4, 9, 60), "#C2A784"), "paperCut");
  // lớp mới phủ chừa đỉnh vỏ
  s += `<defs><clipPath id="tipc"><rect x="0" y="0" width="${W}" height="${fy + 14}"/></clipPath></defs><g clip-path="url(#tipc)">${snailShell(W * 0.5, fy + 26, H * 0.36, { rot: -14 })}</g>`;
  s += snailShell(W * 0.5, fy + 26, H * 0.36, { rot: -14 }).replace(/<g /g, '<g opacity="0" ').slice(0, 0);
  return docLight(W, H, s);
}
function hallucigenia() {
  const { W, H } = SQ, fy = H * 0.72;
  let s = seabed(W, H, { floorY: fy, col: E.water, seed: 33 });
  const x0 = W * 0.16, x1 = W * 0.84, y = fy - H * 0.12, k = (x1 - x0);
  const by = (t) => y - Math.sin(t * Math.PI) * 26;
  // chân mảnh
  let legs = "";
  for (let i = 0; i < 7; i++) {
    const t = 0.18 + i * 0.1, x = x0 + t * k;
    legs += poly([[x - 6, by(t) + 10], [x + 6, by(t) + 10], [x + 10, fy + 14], [x - 2, fy + 14]]);
  }
  s += gD(pD(legs, "#B96E52"), "paperFlat");
  // gai lưng
  let sp = "";
  for (let i = 0; i < 7; i++) {
    const t = 0.18 + i * 0.1, x = x0 + t * k;
    sp += poly([[x - 9, by(t) - 10], [x + 9, by(t) - 10], [x + 18, by(t) - 110]]);
  }
  s += gD(pD(sp, "#8E5A44"), "paperFlat");
  // thân
  let pts = [], pb = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, x = x0 + t * k, w = 18 * (t < 0.1 ? 0.6 + t * 4 : 1) * (t > 0.9 ? (1 - t) * 8 + 0.3 : 1);
    pts.push([x, by(t) - w]);
    pb.push([x, by(t) + w]);
  }
  const body = poly([...pts, ...pb.reverse()]);
  s += gD(pD(body, "#B96E52"), "paperE") + gD(pD(body, "#D9937A", ' transform="translate(-2 -3)"'), "paperCut");
  s += gD(ell(x1 + 8, by(1) - 2, 22, 18, "#D9937A"), "paperFlat");
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
export const jobs = [
  [`${L}.w2.w2_sedimentary`, () => w2("sedimentary")],
  [`${L}.w2.w2_igneous`, () => w2("igneous")],
  [`${L}.w2.w2_metamorphic`, () => w2("metamorphic")],
  [`${L}.w2.w2_crystal`, () => w2("crystal")],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_shell`, () => think("shell")],
  [`${L}.learn.read.read_think_bone`, () => think("bone")],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.arrange.arrange_mammal`, () => arrange("mammal")],
  [`${L}.arrange.arrange_dinosaur`, () => arrange("dinosaur")],
  [`${L}.arrange.arrange_trilobite`, () => arrange("trilobite")],
  [`${L}.arrange.arrange_mounds`, () => arrange("mounds")],
  [`${L}.arrange.background_image`, background],
  [`${L}.experiment.exp.exp_pred_bottom`, pred(0)],
  [`${L}.experiment.exp.exp_pred_top`, pred(2)],
  [`${L}.experiment.exp.exp_pred_middle`, pred(1)],
  [`${L}.experiment.exp.exp_s1`, step({ layers: [["soil", 0.35]], bean: null, extras: "tools", fill: 0.82 })],
  [`${L}.experiment.exp.exp_s2`, step({ layers: [["soil", 1], ["rice", 1]], bean: null })],
  [`${L}.experiment.exp.exp_s3`, step({ layers: JAR3, bean: { layer: 1, fx: 0.18 } })],
  [`${L}.experiment.exp.exp_s4`, step({ layers: JAR3, bean: { layer: 1, fx: 0.18 }, eye: true })],
  [`${L}.experiment.exp.exp_s5`, step({ layers: JAR3, bean: { layer: 1, fx: 0.18 }, extras: "sketch", jx: R85.W * 0.36 })],
  [`${L}.q2.q2_trilobites`, () => q2("trilobites")],
  [`${L}.q2.q2_dinosaurs`, () => q2("dinosaurs")],
  [`${L}.q2.q2_mammals`, () => q2("mammals")],
  [`${L}.q2.q2_fossils`, () => q2("fossils")],
  [`${L}.q3.q3_trilobites_first`, () => q3("trilobites_first")],
  [`${L}.q3.q3_mammals_first`, () => q3("mammals_first")],
  [`${L}.q3.q3_same`, () => q3("same")],
  [`${L}.q3.q3_nothing`, () => q3("nothing")],
  [`${L}.q4.q4_what_lived`, () => q4("what_lived")],
  [`${L}.q4.q4_order`, () => q4("order")],
  [`${L}.q4.q4_older`, () => q4("older")],
  [`${L}.q4.q4_sound`, () => q4("sound")],
  [`${L}.q5`, q5Main],
  [`${L}.q5.q5_folded`, () => q5("folded")],
  [`${L}.q5.q5_later`, () => q5("later")],
  [`${L}.q5.q5_dug`, () => q5("dug")],
  [`${L}.q5.q5_floated`, () => q5("floated")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.bury`, vocabBury],
  [`${L}.reward.hallucigenia`, hallucigenia],
];
if (!process.env.SK_NO_RUN) await run(jobs);
