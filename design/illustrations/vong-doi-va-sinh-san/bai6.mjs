// SK-106 (designer 2, 04/12, lượt 7): hình giấy cắt bài 6 "Hạt ngủ chờ nảy mầm"
// (content/scientist/vong-doi-va-sinh-san/06-hat-ngu-cho-nay-mam.md, brief "[hình vẽ]"; mẫu riêng ở kit58.mjs).
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai6.mjs [--repo] [lọc]
import { SQ, Q43, R45, R32, R85, V, T, doc, card, roundWin, g, P, rect, ell, circ, rng, mix, tornBand, taperRibbon, run } from "./kit14.mjs";
import {
  W8, dim, seedInside, germBean, beanShape, drop, soilCard, sandPocket, twoPlates, twoBoxes, dandelion, fluffSeed, bee69, flower5,
  seedlingSmall,
} from "./kit58.mjs";

const L = "hat-ngu-cho-nay-mam";

// w2 (4:3): bồ công anh bên trái, hạt có túm lông bay sang phải, rơi xuống những chỗ đất xa.
function w2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#D3E3E6");
  const gy = H * 0.84;
  s += g(P(tornBand(-20, W + 20, gy - 4, H + 20, 6, 3), V.grassDeep), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 8, H + 20, 5, 6), V.grassTop), "paperFlat");
  s += dandelion(W * 0.18, gy, 470, { full: 0.4 });
  for (const [u, v, k, rot] of [[0.34, 0.24, 2.2, 20], [0.46, 0.16, 2, -10], [0.57, 0.3, 1.9, 25], [0.68, 0.2, 1.8, 5], [0.8, 0.36, 1.7, 30], [0.9, 0.24, 1.6, -5], [0.62, 0.5, 1.6, 40]]) s += fluffSeed(W * u, H * v, k, rot);
  for (const u of [0.5, 0.74, 0.93]) s += seedlingSmall(W * u, gy + 8, 46, { tone: 0.35, shape: 0.6 });
  return doc(W, H, s);
}

// Đoạn 1 (3:2): hạt đậu to bổ đôi: vỏ, kho thức ăn (lá mầm), phôi.
const readP1 = () => card(R32.W, R32.H, seedInside(R32.W / 2, R32.H / 2, 380));

// Đoạn 4 (3:2): hạt đậu trương, nứt, rễ dài có rễ con, chồi cong gần mặt đất; đất ẩm có giọt nước.
function readP4() {
  const { W, H } = R32;
  const gy = H * 0.22;
  let s = soilCard(0, 0, W, H, gy, { wet: true, seed: 4 });
  for (const [u, v] of [[0.18, 0.4], [0.8, 0.55], [0.26, 0.78], [0.72, 0.3]]) s += drop(W * u, H * v, 12, { face: W8.drop.face, deep: W8.drop.deep, light: W8.drop.light });
  s += germBean(W * 0.5, H * 0.42, 95, gy, "full", { rootLen: 300 });
  return doc(W, H, s);
}

// Dừng lại nghĩ (3:2, khung tròn, cùng cát, cùng hạt).
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const { s, gy } = sandPocket(cx, cy, r, { wet: true, rain: kind === "sprout" });
    const bx = cx, by = gy + r * 0.28, br = r * 0.27;
    if (kind === "sprout") return s + germBean(bx, by, br, gy, "shoot", { rootLen: r * 0.5 });
    if (kind === "sleep") return s + beanShape(bx, by, br * 0.95, { rot: -8 });
    // rot: hạt sẫm màu vỡ vụn
    let o = s;
    const rand = rng(7);
    for (let i = 0; i < 7; i++) {
      const px = bx + (rand() - 0.5) * br * 2.2, py = by + (rand() - 0.5) * br * 0.9, rr = br * (0.22 + rand() * 0.22);
      o += g(P(`M${px - rr} ${py} L${px - rr * 0.2} ${py - rr * 0.8} L${px + rr} ${py - rr * 0.3} L${px + rr * 0.6} ${py + rr * 0.6} L${px - rr * 0.5} ${py + rr * 0.7} Z`, i % 2 ? W8.rot.face : W8.rot.deep), "paperE");
    }
    return o;
  });
}

// Chơi row: năm thẻ vuông germBean, cùng hạt, cùng đất.
function arrange(stage) {
  const { W, H } = SQ;
  const gy = H * 0.24;
  const wet = stage !== "rest";
  let s = soilCard(0, 0, W, H, gy, { wet, dry: !wet, cracks: !wet, seed: 5 });
  if (stage === "soak") for (const [u, v] of [[0.2, 0.42], [0.78, 0.5], [0.3, 0.8], [0.72, 0.78]]) s += drop(W * u, H * v, 18);
  s += germBean(W * 0.5, H * 0.44, 205, gy, stage, { rootLen: 400 });
  return doc(W, H, s);
}

// Thí nghiệm: twoPlates. Bước 8:5, Dự đoán 3:2.
const exp = (W, H, o) => doc(W, H, twoPlates(W, H, o));
const S1 = () => exp(R85.W, R85.H, {});
const S2 = () => exp(R85.W, R85.H, { left: { wet: true }, drops: true });
const S3 = () => exp(R85.W, R85.H, { left: { wet: true }, shelf: true });
const PD = () => exp(R32.W, R32.H, { left: { wet: true, sprout: true } });
const PY = () => exp(R32.W, R32.H, { left: { wet: true }, right: { sprout: true } });
const PB = () => exp(R32.W, R32.H, { left: { wet: true, sprout: true }, right: { sprout: true } });

// Q2: ba thẻ từ (3:2, khung ngang nền kem, cùng khung với `read_p4` ở thẻ q2_germinate).
function q2(k) {
  const { W, H } = R32;
  let s = "";
  if (k === "evaporate") {
    s += g(circ(W * 0.76, H * 0.24, 80, T.vang_hoe) + circ(W * 0.76, H * 0.24, 110, "#F6D27C", ' opacity="0.4"'), "paperE");
    s += g(P(tornBand(-20, W + 20, H * 0.72, H + 20, 6, 3), W8.soil.dry), "paperFlat");
    s += g(ell(W * 0.42, H * 0.78, 220, 46, W8.drop.deep) + ell(W * 0.42, H * 0.775, 200, 38, W8.drop.face), "paperFlat");
    let v = "";
    for (const dx of [-80, 0, 80]) v += P(taperRibbon([[W * 0.42 + dx, H * 0.68], [W * 0.42 + dx + 30, H * 0.52], [W * 0.42 + dx - 20, H * 0.38], [W * 0.42 + dx + 20, H * 0.24]], 16, 4, 12), "#FBF8F0", ' opacity="0.9"');
    s += g(v, "paperFlat");
  } else if (k === "pollinate") {
    s += g(P(tornBand(-20, W + 20, H * 0.86, H + 20, 6, 3), V.grassTop), "paperFlat");
    for (const fx of [W * 0.22, W * 0.78]) {
      s += g(P(taperRibbon([[fx, H + 10], [fx + 6, H * 0.7], [fx, H * 0.5]], 18, 12, 8), V.leafDeep), "paperFlat");
      s += flower5(fx, H * 0.42, 140, { petal: "#EFC04E", back: "#D49D2E", center: "#C9822E" });
    }
    s += bee69(W * 0.5, H * 0.3, 70, -6);
    let pd = "";
    for (const [dx, dy] of [[-24, 58], [12, 64], [-44, 40]]) pd += circ(W * 0.5 + dx, H * 0.3 + dy, 10, W8.pollen);
    s += g(pd, "paperE");
  } else {
    // migrate: đàn chim nhỏ bay hình chữ V trên biển
    s += g(P(tornBand(-20, W + 20, H * 0.7, H + 20, 5, 4, 60), W8.sea.light), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.82, H + 20, 5, 7, 60), W8.sea.face), "paperFlat");
    const pts = [[0.5, 0.22], [0.42, 0.3], [0.58, 0.3], [0.34, 0.38], [0.66, 0.38], [0.26, 0.46], [0.74, 0.46]];
    let b = "";
    for (const [u, v] of pts) {
      const x = W * u, y = H * v;
      b += P(`M${x - 46} ${y + 4} Q${x - 22} ${y - 24} ${x} ${y} Q${x + 22} ${y - 24} ${x + 46} ${y + 4} Q${x + 22} ${y - 8} ${x} ${y + 10} Q${x - 22} ${y - 8} ${x - 46} ${y + 4} Z`, "#4A4844");
    }
    s += g(b, "paperE");
  }
  return card(W, H, s);
}

// Q3: bốn lựa chọn khung tròn 4:5, cùng hạt.
function q3(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, "#EFE8D6");
    if (k === "little_water") return s + seedInside(cx, cy, r * 0.62);
    if (k === "soil") {
      s += g(P(tornBand(cx - r - 10, cx + r + 10, cy - r * 0.2, cy + r + 10, 6, 4), W8.soil.face), "paperFlat");
      s += beanShape(cx, cy + r * 0.3, r * 0.34, { rot: -8 });
      let gr = "";
      for (const [u, v, rr] of [[-0.6, 0.2, 14], [-0.48, 0.32, 10], [0.56, 0.14, 13], [0.46, 0.5, 11], [-0.1, 0.0, 9], [0.2, 0.68, 12]]) gr += circ(cx + r * u, cy + r * v, rr, W8.soil.deep);
      return s + g(gr, "paperE");
    }
    if (k === "rain") {
      s += beanShape(cx, cy + r * 0.45, r * 0.32, { rot: -8 });
      s += g(circ(cx - r * 0.24, cy - r * 0.48, r * 0.24, "#C9D3D6") + circ(cx + r * 0.06, cy - r * 0.56, r * 0.3, "#C9D3D6") + circ(cx + r * 0.32, cy - r * 0.46, r * 0.22, "#C9D3D6") + rect(cx - r * 0.44, cy - r * 0.48, r * 0.92, r * 0.22, "#C9D3D6", ' rx="30"'), "paperE");
      let rs = "";
      for (let i = 0; i < 7; i++) { const x0 = cx - r * 0.36 + i * r * 0.12, y0 = cy - r * 0.2 + (i % 2) * 20; rs += P(taperRibbon([[x0, y0], [x0 - 10, y0 + 70]], 3, 8, 4), W8.drop.deep); }
      return s + g(rs, "paperCut");
    }
    // coat: vỏ hạt sáng lên như đang làm việc, chấm vàng quanh vỏ
    s += g(circ(cx, cy, r * 0.5, "#F6E3A6", ' opacity="0.6"'), "paperCut");
    s += beanShape(cx, cy, r * 0.42, { rot: -8, col: { face: "#C99467", deep: "#A8714A", light: "#E7C29A" } });
    let dots = "";
    for (let i = 0; i < 10; i++) { const a = (i * 36 * Math.PI) / 180; dots += circ(cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.5, 9, T.vang_hoe); }
    return s + g(dots, "paperE");
  });
}

// Q4: năm lựa chọn khung tròn 4:5, cùng hạt, mỗi lựa chọn thêm một thứ.
function q4(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    const warm = k === "warmth";
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, warm ? "#5A4A3E" : "#EFE8D6");
    const by = k === "soil" ? cy + r * 0.05 : cy + r * 0.12;
    if (warm) s += g(circ(cx, by, r * 0.62, "#F0A866", ' opacity="0.35"') + circ(cx, by, r * 0.46, "#F3B678", ' opacity="0.45"'), "paperCut");
    if (k === "soil") s += g(P(`M${cx - r * 0.7} ${cy + r * 0.62} Q${cx} ${cy - r * 0.1} ${cx + r * 0.7} ${cy + r * 0.62} Z`, W8.soil.face), "paperE");
    if (k === "light") {
      let b = "";
      for (const dx of [-0.36, 0, 0.36]) b += P(`M${cx + r * dx - 30} ${cy - r} L${cx + r * dx + 30} ${cy - r} L${cx + r * dx * 0.6 + 50} ${by - r * 0.1} L${cx + r * dx * 0.6 - 50} ${by - r * 0.1} Z`, "#F6D872", ' opacity="0.75"');
      s += g(b, "paperFlat");
    }
    s += beanShape(cx, by, r * 0.36, { rot: -8 });
    if (k === "water") for (const [u, v] of [[-0.55, -0.1], [0.55, 0.0], [-0.3, 0.55], [0.36, 0.5], [0.05, -0.42]]) s += drop(cx + r * u, cy + r * v, 20);
    if (k === "air") {
      let a = "";
      for (const [v, ph] of [[-0.42, 0], [0.48, 1], [0.0, 2]]) a += P(taperRibbon([[cx - r * 0.85, cy + r * v], [cx - r * 0.4, cy + r * (v - 0.12)], [cx + r * 0.1, cy + r * (v + 0.06)], [cx + r * 0.85, cy + r * (v - 0.08)]], 6, 18, 14), "#FBF8F0", ' opacity="0.9"');
      s += g(a, "paperFlat");
    }
    return s;
  });
}

// Q5: hai hộp (4:3) và bốn lựa chọn 4:5.
const q5 = () => doc(Q43.W, Q43.H, twoBoxes(0, 0, Q43.W, Q43.H));
const q5opt = (k) => {
  const { W, H } = R45;
  const o = { cold_dry: { lit: "cold" }, warm_damp: { lit: "warm" }, water: { lit: "warm", bigDrops: true }, same: { lit: "both" } }[k];
  return doc(W, H, rect(-5, -5, W + 10, H + 10, "#EAE1CC") + twoBoxes(0, H * 0.18, W, H * 0.72, o) + g(rect(-10, H * 0.18 + H * 0.72 * 0.78, W + 20, H, "#D8C9A6"), "paperFlat"));
};

await run([
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p4`, readP4],
  ...["sprout", "sleep", "rot"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["split", "shoot", "rest", "root", "soak"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.experiment.exp.exp_pred_damp`, PD],
  [`${L}.experiment.exp.exp_pred_dry`, PY],
  [`${L}.experiment.exp.exp_pred_both`, PB],
  [`${L}.experiment.exp.exp_s1`, S1],
  [`${L}.experiment.exp.exp_s2`, S2],
  [`${L}.experiment.exp.exp_s3`, S3],
  ...["evaporate", "pollinate", "migrate"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  ...["little_water", "soil", "rain", "coat"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["water", "warmth", "air", "soil", "light"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["cold_dry", "warm_damp", "water", "same"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
], "sk106-6");
