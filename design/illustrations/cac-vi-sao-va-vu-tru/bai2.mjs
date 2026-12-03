// SK-103 (designer 03/12, lượt 6): hình giấy cắt bài 2 "Sao có nhiều màu"
// (content/scientist/cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau.md, brief "[hình vẽ]"). Màu sao: bảng SC của kit14.
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai2.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, K, PAL, T, C, SC, SP, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, orbitBand, tornBand, nightHills, planet, starDisc, starDot, skyDots, roundWin, gasCloud, run,
} from "./kit14.mjs";

const L = "sao-co-nhieu-mau";
/** Đỏ sẫm (q5, câu hỏi mở bài này): lớp tối hơn của SC.red. */
const DEEP_RED = { face: "#B9472F", deep: "#86301F", light: "#D46A4E", halo: "#C85A40" };
const PALE_ORANGE = { face: "#F2B66C", deep: "#CF8C42", light: "#F9D7A6", halo: "#F2C285" };

/** Đồi tối trong khung tròn (đáy khung). col = màu đồi. */
function winHill(cx, cy, r, col = "#0A0F18", seed = 5) {
  const rand = rng(seed);
  const y = cy + r * 0.5;
  let d = `M${r2(cx - r - 10)} ${r2(cy + r + 10)} L${r2(cx - r - 10)} ${r2(y + 30)}`;
  d += ` Q${r2(cx - r * 0.5)} ${r2(y - 50 - rand() * 20)} ${r2(cx + r * 0.05)} ${r2(y + 6)} Q${r2(cx + r * 0.55)} ${r2(y + 40)} ${r2(cx + r + 10)} ${r2(y - 10)}`;
  d += ` L${r2(cx + r + 10)} ${r2(cy + r + 10)} Z`;
  return gD(pD(d, col));
}

// ---------------------------------------------------------------------------
// Đoạn 4 (3:2): so cỡ, không đúng khoảng cách: cung khổng lồ đỏ cam ở mép trái, Mặt Trời giữa, sao lùn đỏ phải.
function readP4() {
  const { W, H } = R32;
  const y = 342;
  let s = skyDots(W, H, { n: 18, seed: 41, big: 3, avoid: [[-200, y, 620], [600, y, 160], [880, y, 60]] });
  s += starDisc(-250, y, 560, "red", { halo: 1.06, wobble: 0.02, seed: 42, light: false });
  s += starDisc(600, y, 78, "yellow", { halo: 1.7 });
  s += starDisc(880, y, 15, "red", { halo: 2 });
  return doc(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn, cùng đồi): gần/xa, nóng hơn, to hơn.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    let s = skyDots(W, H, { n: 12, seed: 43, big: 1, avoid: [[cx, cy - 60, 200]], margin: cx - r });
    if (kind === "closer") s += starDisc(cx - 90, cy - 50, 66, "white", { halo: 1.9 }) + starDot(cx + 120, cy - 120, 7, "blue");
    else if (kind === "hotter") s += starDisc(cx - 110, cy - 50, 56, "blue", { halo: 1.8 }) + starDisc(cx + 110, cy - 50, 56, PALE_ORANGE, { halo: 1.8 });
    else s += starDisc(cx - 90, cy - 50, 98, "white", { halo: 1.45 }) + starDisc(cx + 140, cy - 50, 26, "white", { halo: 1.9 });
    return s + winHill(cx, cy, r);
  });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi (vuông, cùng nền, đĩa cùng cỡ cùng chỗ).
const cardSky = skyDots(SQ.W, SQ.H, { n: 24, seed: 44, big: 3, avoid: [[512, 512, 380]], colours: ["white", "white", "yellow"] });
const card = (col) => doc(SQ.W, SQ.H, cardSky + starDisc(512, 512, 200, col, { halo: 1.75 }), { seed: 6 });

// ---------------------------------------------------------------------------
// q1 (4:5 nền kem, nội dung trong hình vuông giữa).
function q1(kind) {
  const { W, H } = P45;
  const cx = W / 2, cy = H / 2;
  let s = "";
  if (kind === "hot") {
    // tảng đá đen nứt, khe sáng đỏ cam; làn hơi gợn bốc lên
    const rand = rng(45), pts = [];
    for (let i = 0; i < 11; i++) pts.push([cx + Math.cos((i / 11) * Math.PI * 2) * 300 * (0.85 + rand() * 0.2), cy + 150 + Math.sin((i / 11) * Math.PI * 2) * 160 * (0.8 + rand() * 0.25)]);
    s += gD(pD(blob(pts), "#2A2622"));
    s += gD(pD(blob(pts.map(([x, y]) => [cx + (x - cx) * 0.9 - 6, cy + 150 + (y - cy - 150) * 0.85 - 10])), "#3A3430"), "paperFlat");
    let cracks = "";
    for (const [x0, y0, x1, y1, w] of [[-170, 120, -40, 190, 12], [-40, 190, 60, 130, 10], [60, 130, 190, 170, 9], [-40, 190, -10, 250, 8], [60, 130, 80, 80, 7]]) {
      const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
      cracks += poly([[cx + x0 + nx, cy + y0 + ny], [cx + x1 + nx, cy + y1 + ny], [cx + x1 - nx, cy + y1 - ny], [cx + x0 - nx, cy + y0 - ny]]);
    }
    s += gD(pD(cracks, SC.orange.face), "paperCut") + gD(pD(cracks, SC.red.face, ' opacity="0.5"'), "paperCut");
    let waves = "";
    for (const [dx, col, op] of [[-130, SC.red.face, 0.55], [0, SC.orange.face, 0.6], [130, SC.red.face, 0.5]]) {
      const x0 = cx + dx, y0 = cy + 20, y1 = cy - 300, amp = 30, w = 30;
      let d = `M${r2(x0 - w / 2)} ${y0}`;
      const n = 6;
      for (let i = 1; i <= n; i++) d += ` Q${r2(x0 - w / 2 + (i % 2 ? amp : -amp))} ${r2(y0 - ((i - 0.5) * (y0 - y1)) / n)} ${r2(x0 - w / 2)} ${r2(y0 - (i * (y0 - y1)) / n)}`;
      d += ` L${r2(x0 + w / 2)} ${y1}`;
      for (let i = n - 1; i >= 0; i--) d += ` Q${r2(x0 + w / 2 + ((i + 1) % 2 ? amp : -amp))} ${r2(y0 - ((i + 0.5) * (y0 - y1)) / n)} ${r2(x0 + w / 2)} ${r2(y0 - (i * (y0 - y1)) / n)}`;
      waves += pD(d + " Z", col, ` opacity="${op}"`);
    }
    s = gD(waves, "paperCut") + s;
  } else if (kind === "far") {
    const hy = cy - 120;
    s += rect(0, 0, W, hy + 2, K.skyPale);
    s += gD(rect(-10, hy, W + 20, H - hy + 10, K.grassTop), "paperFlat");
    s += gD(pD(poly([[-10, H], [-10, hy + 60], [W + 10, hy + 40], [W + 10, H]]), K.grass), "paperFlat");
    s += gD(pD(poly([[cx - 8, hy], [cx + 8, hy], [cx + 230, H + 10], [cx - 230, H + 10]]), C.soil));
    s += gD(pD(poly([[cx - 2, hy + 4], [cx + 2, hy + 4], [cx + 60, H + 10], [cx - 60, H + 10]]), "#B9915F", ' opacity="0.8"'), "paperCut");
    s += gD(P(tornBand(-10, W + 10, hy - 4, hy + 6, 4, 46, 50), "#7F9F6A"), "paperFlat");
  } else if (kind === "big") {
    s += [[cx - 250, 50], [cx - 105, 85], [cx + 145, 140]].map(([x, r]) => gD(cD(x, cy, r, "#8F8C86")) + gD(cD(x - r * 0.06, cy - r * 0.08, r * 0.88, "#ABA8A1"), "paperFlat")).join("");
  } else {
    // ngôi sao vàng nhỏ, ba quỹ đạo kem sẫm, ba hành tinh
    for (const [r, a, pr, col, deep] of [[130, -30, 18, "#B5A99A", "#8F8476"], [220, 140, 26, K.planetGreen, K.planetGreenDeep], [310, 60, 22, "#C9744A", "#A0552F"]]) {
      s += orbitBand({ cx, cy, r, w: 8, opacity: 0.9, color: T.giay_lom_deep });
      const [x, y] = at(cx, cy, r, a);
      s += planet({ cx: x, cy: y, r: pr, color: col, deep });
    }
    s += starDisc(cx, cy, 44, "yellow", { halo: 1.6 });
  }
  return docLight(W, H, s, { bg: K.bgCream });
}

// ---------------------------------------------------------------------------
// q3: hình câu (4:3) Mặt Trời giữa bốn chấm xám; bốn lựa chọn 4:5 khung tròn, đồi xanh rêu (khác đồi Dừng lại nghĩ).
function q3Question() {
  const { W, H } = Q43;
  const cx = 512, cy = 384;
  let s = skyDots(W, H, { n: 16, seed: 47, big: 2, avoid: [[cx, cy, 330]] }) + starDisc(cx, cy, 80, "yellow", { halo: 1.7 });
  for (const a of [-40, 50, 140, 230]) {
    const [x, y] = at(cx, cy, 250, a);
    s += gD(cD(x, y, 24, "#8E8A82")) + gD(cD(x - 2, y - 3, 20, "#B9B4A8"), "paperFlat");
  }
  return doc(W, H, s, { seed: 7 });
}
const q3Opt = (col) => roundWin(P45.W, P45.H, (cx, cy, r) => skyDots(P45.W, P45.H, { n: 14, seed: 48, big: 2, avoid: [[cx, cy - 70, 190]] }) + starDisc(cx, cy - 70, 92, col, { halo: 1.7 }) + winHill(cx, cy, r, "#263A2E", 9), { r: 360 });

// ---------------------------------------------------------------------------
// q5: hình câu (4:3) sao đỏ sẫm trên đồi; bốn lựa chọn 4:5 nền chàm không đồi.
function q5Question() {
  const { W, H } = Q43;
  return doc(W, H, skyDots(W, H, { n: 22, seed: 49, big: 4, avoid: [[512, 300, 170]], colours: ["white"] }) + starDisc(512, 300, 62, DEEP_RED, { halo: 1.8 }) + nightHills(W, H, 600, 4, { c1: "#111827", c2: "#090D15" }), { seed: 7 });
}
function q5(kind) {
  const { W, H } = P45;
  const cy = H / 2;
  let s = skyDots(W, H, { n: 16, seed: 50, big: 2, avoid: [[W / 2, cy, 330]], colours: ["white"] });
  if (kind === "cooler") s += starDisc(235, cy, 92, DEEP_RED, { halo: 1.6 }) + starDisc(585, cy, 92, "yellow", { halo: 1.6 });
  else if (kind === "small") s += starDisc(170, cy, 26, DEEP_RED, { halo: 1.9 }) + starDisc(520, cy, 170, "yellow", { halo: 1.4 });
  else if (kind === "near") s += earth({ cx: 120, cy, R: 74, sunDeg: 0 }) + starDisc(440, cy, 150, DEEP_RED, { halo: 1.45 });
  else s += gasCloud(W / 2, cy, 700, 560, { seed: 51, cols: [[SP.gasLilacDeep, 0.75], [SP.gasLilac, 0.7], [SP.gasPink, 0.45]] }) + starDisc(W / 2, cy, 92, DEEP_RED, { halo: 1.6 });
  return doc(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): trời đêm trên đồi; trái sao đỏ cam to sáng, phải sao xanh lam nhỏ mờ.
function openQ() {
  const { W, H } = R52;
  let s = skyDots(W, H, { n: 22, seed: 52, big: 3, avoid: [[330, 150, 120], [700, 150, 60]], colours: ["white"] });
  s += starDisc(330, 150, 58, "red", { halo: 1.9 });
  s += `<g opacity="0.6">${starDisc(700, 150, 16, "blue", { halo: 1.8 })}</g>`;
  s += nightHills(W, H, 318, 6, { amp: 34, c1: "#111827", c2: "#090D15" });
  return doc(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_think_closer`, () => think("closer")],
  [`${L}.learn.read.read_think_hotter`, () => think("hotter")],
  [`${L}.learn.read.read_think_bigger`, () => think("bigger")],
  [`${L}.arrange.arrange_red`, () => card("red")],
  [`${L}.arrange.arrange_orange`, () => card("orange")],
  [`${L}.arrange.arrange_yellow`, () => card("yellow")],
  [`${L}.arrange.arrange_white`, () => card("white")],
  [`${L}.arrange.arrange_blue`, () => card("blue")],
  [`${L}.q1.q1_hot`, () => q1("hot")],
  [`${L}.q1.q1_far`, () => q1("far")],
  [`${L}.q1.q1_big`, () => q1("big")],
  [`${L}.q1.q1_planets`, () => q1("planets")],
  [`${L}.q3`, q3Question],
  [`${L}.q3.q3_blue`, () => q3Opt("blue")],
  [`${L}.q3.q3_white`, () => q3Opt("white")],
  [`${L}.q3.q3_red`, () => q3Opt("red")],
  [`${L}.q3.q3_orange`, () => q3Opt("orange")],
  [`${L}.q5`, q5Question],
  [`${L}.q5.q5_cooler`, () => q5("cooler")],
  [`${L}.q5.q5_small`, () => q5("small")],
  [`${L}.q5.q5_near`, () => q5("near")],
  [`${L}.q5.q5_young`, () => q5("young")],
  [`${L}.open_response.open`, openQ],
], "sk103-2");
