// SK-106 (designer 2, 04/12, lượt 7): hình giấy cắt bài 8 "Loài đẻ ít" (capstone)
// (content/scientist/vong-doi-va-sinh-san/08-loai-de-it.md, brief "[hình vẽ]"; mẫu riêng ở kit58.mjs).
// "Vắng mặt" = bóng giấy kem nhạt cùng dáng: không xác, không xương, không cảnh săn mồi.
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai8.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R52, V, T, doc, card, roundWin, g, P, rect, ell, circ, rng, mix, tornBand, taperRibbon,
  elephant, mouse, frog, lilyPad, tadpole, nest, eggShape, songbird, savanna, meadow, run,
} from "./kit14.mjs";
import {
  W8, dim, absent, herd, elephantLand, hind, deerAM, albatross, seabird, penguin, cliffColony, leopardRest, smallFish,
  strawberry, runner, flower5, bee69,
} from "./kit58.mjs";

const L = "loai-de-it";
const fr = (x, y, s, dir = 1) => { const f = frog(x, y, s, dir); return f.svg ?? f; };

/** Thẻ nền cỏ thấp (cùng cho năm thẻ lifePace, w1). */
function grassCard(W, H, { gy = H * 0.8, seed = 4, dry = false } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, dry ? V.skyWarm : "#E1EBE4");
  s += g(P(tornBand(-20, W + 20, gy - 4, H + 20, 7, seed), dry ? V.dryDeep : V.grassDeep), "paperFlat") + g(P(tornBand(-20, W + 20, gy + 8, H + 20, 6, seed + 3), dry ? V.dry : V.grassTop), "paperFlat");
  return s;
}

// w1 (4:3): chuột nhắt xám nhỏ xíu cạnh chân voi to, cùng trên một dải cỏ.
function w1() {
  const { W, H } = Q43;
  const gy = H * 0.86;
  let s = grassCard(W, H, { gy });
  s += elephant(W * 0.42, gy + 6, 2.3);
  s += mouse(W * 0.86, gy, 0.75, { dir: -1 });
  return doc(W, H, s);
}

// w3: bốn lựa chọn khung tròn 4:5, cùng đồng cỏ.
function w3(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    const gy = cy - r * 0.05;
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, V.skyWarm);
    s += g(P(tornBand(cx - r - 10, cx + r + 10, gy, cy + r + 10, 6, 3), V.dryDeep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, gy + 10, cy + r + 10, 5, 7), V.dry), "paperFlat");
    if (k === "few") return s + hind(cx - r * 0.45, cy + r * 0.35, 0.48) + hind(cx + r * 0.5, cy + r * 0.7, 0.48, { dir: -1 });
    if (k === "far") {
      let h = "";
      for (let i = 0; i < 16; i++) h += hind(cx - r * 0.8 + i * r * 0.1, gy + 14 + (i % 3) * 6, 0.09, { dir: i % 2 ? 1 : -1 });
      return s + h;
    }
    if (k === "big") return s + elephant(cx, cy + r * 0.78, 1.25, { col: { face: "#9C7656", deep: "#7A5A40", light: "#B9946E", ear: "#8C6A4E", earIn: "#B98F78" } });
    return s + leopardRest(cx - r * 0.05, cy + r * 0.45, 1.0);
  });
}

// Đoạn 3 (3:2): đàn mười voi trên đất khô nứt; năm con bên phải là bóng kem (vắng mặt); bên trái có voi con.
function readP3() {
  const { W, H } = R32;
  const land = elephantLand(0, 0, W, H, { green: 0, seed: 6 });
  const spots = [[0.07, 0.5], [0.17, 0.52], [0.33, 0.5], [0.44, 0.5], [0.55, 0.5, { absent: true }], [0.65, 0.5, { absent: true }], [0.75, 0.5, { absent: true }], [0.85, 0.5, { absent: true }], [0.95, 0.5, { absent: true }], [0.26, 0.3, { young: true, dy: 40 }]];
  return doc(W, H, land.s + herd(0, W, H * 0.84, spots));
}

// Đoạn 4 (3:2): ba voi cái thành hàng, to nhỏ dần (bà, mẹ, con) trên dải cỏ vàng.
function readP4() {
  const { W, H } = R32;
  const gy = H * 0.86;
  let s = grassCard(W, H, { gy, dry: true });
  s += elephant(W * 0.24, gy + 6, 0.82, { old: true, tusks: false }) + elephant(W * 0.58, gy + 6, 0.68, { tusks: false }) + elephant(W * 0.85, gy + 6, 0.5, { young: true, tusks: false });
  return doc(W, H, s);
}

// Dừng lại nghĩ (3:2, khung tròn, cùng bãi cỏ).
function think(k) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const gy = cy + r * 0.1;
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, "#E1EBE4");
    s += g(P(tornBand(cx - r - 10, cx + r + 10, gy, cy + r + 10, 6, 3), V.grassDeep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, gy + 10, cy + r + 10, 5, 7), V.grassTop), "paperFlat");
    const rand = rng(5);
    const mice = (x0, x1, n) => { let m = ""; for (let i = 0; i < n; i++) m += mouse(x0 + rand() * (x1 - x0), gy + 30 + rand() * r * 0.7, 0.32 + rand() * 0.06, { dir: rand() > 0.5 ? 1 : -1, tailLen: 60 }); return m; };
    if (k === "mice") return s + mice(cx - r * 0.85, cx + r * 0.85, 26);
    if (k === "elephants") {
      let e = "";
      for (const [u, v, k2, y] of [[-0.6, 0.3, 0.5, 0], [-0.25, 0.25, 0.48, 0], [0.15, 0.3, 0.5, 0], [0.55, 0.28, 0.48, 0], [-0.42, 0.55, 0.3, 1], [0.0, 0.58, 0.28, 1], [0.36, 0.6, 0.3, 1], [0.7, 0.55, 0.28, 1]]) e += elephant(cx + r * u, cy + r * v, k2, { young: !!y, dir: u > 0 ? -1 : 1 });
      return s + e;
    }
    let e = mice(cx - r * 0.85, cx - r * 0.05, 12);
    for (const [u, v] of [[0.3, 0.4], [0.62, 0.36], [0.45, 0.66]]) e += elephant(cx + r * u, cy + r * v, 0.34, { dir: -1 });
    return s + e;
  });
}

// Chơi axis (lifePace): năm thẻ vuông, cùng nền cỏ, mỗi thẻ một con vật và con non của nó trong một năm.
function arrange(k) {
  const { W, H } = SQ;
  const gy = H * 0.82;
  let s = grassCard(W, H, { gy });
  if (k === "deer") s += hind(W * 0.4, gy + 10, 1.25) + deerAM(W * 0.78, gy + 10, 0.62, { dir: -1 });
  if (k === "mouse") {
    s += nest(W * 0.64, gy + 40, 560, { kind: "grass", seed: 6 });
    for (let i = 0; i < 6; i++) s += mouse(W * (0.47 + (i % 3) * 0.16), gy - 26 - Math.floor(i / 3) * 56, 0.85, { dir: i % 2 ? 1 : -1, tailLen: 70 });
    s += mouse(W * 0.2, gy + 10, 1.9, { dir: 1 });
  }
  if (k === "elephant") s += elephant(W * 0.42, gy + 10, 1.5, { tusks: false }) + elephant(W * 0.76, gy + 10, 0.85, { young: true, dir: -1 });
  if (k === "sparrow") {
    s += nest(W * 0.6, gy + 10, 380, { kind: "grass", seed: 3 });
    const egg = { face: "#E9DFC8", deep: "#C9B99A" };
    for (let i = 0; i < 5; i++) s += eggShape(W * (0.5 + i * 0.05), gy - 44 - (i % 2) * 8, 26, { col: egg });
    let sp = "";
    const rand = rng(3);
    for (let i = 0; i < 14; i++) sp += circ(W * (0.48 + rand() * 0.24), gy - 54 + rand() * 28, 3.5, "#8C6A4E");
    s += g(sp, "paperCut") + songbird(W * 0.24, gy - 120, 2.6, { dir: 1 });
  }
  if (k === "albatross") s += albatross(W * 0.52, gy + 40, 2.3);
  return doc(W, H, s);
}

// Q2: ba thẻ từ (3:2, khung ngang nền kem; thẻ q2_generation dùng `read_p4`, cùng khung).
function island(W, H, birds) {
  let s = rect(-5, -5, W + 10, H + 10, "#E3ECEA");
  s += g(P(tornBand(-20, W + 20, H * 0.72, H + 20, 6, 4, 60), W8.sea.light), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.82, H + 20, 5, 7, 60), W8.sea.face), "paperFlat");
  const pts = [[W * 0.12, H * 0.86], [W * 0.2, H * 0.6], [W * 0.38, H * 0.5], [W * 0.64, H * 0.48], [W * 0.82, H * 0.58], [W * 0.9, H * 0.86]];
  s += g(P(`M${pts.map((p) => p.join(" ")).join(" L")} Z`, W8.rock.deep), "paperLift") + g(P(`M${pts.map(([a, b]) => `${a + 10} ${b + 12}`).join(" L")} Z`, W8.rock.face), "paperE");
  s += g(P(`M${W * 0.2} ${H * 0.62} Q${W * 0.5} ${H * 0.4} ${W * 0.84} ${H * 0.6} Q${W * 0.5} ${H * 0.56} ${W * 0.2} ${H * 0.62} Z`, V.grassTop), "paperFlat");
  if (birds) {
    let b = "";
    for (const [u, v, d] of [[0.26, 0.6, 1], [0.38, 0.54, -1], [0.5, 0.52, 1], [0.62, 0.53, -1], [0.74, 0.57, 1], [0.32, 0.68, -1], [0.46, 0.66, 1], [0.6, 0.66, -1], [0.72, 0.7, 1]]) b += albatross(W * u, H * v + 10, 0.36, { dir: d, egg: false });
    s += b;
  }
  return s;
}
function q2(k) {
  const { W, H } = R32;
  if (k === "population") return doc(W, H, island(W, H, true));
  if (k === "habitat") return doc(W, H, island(W, H, false));
  // bốn chim biển khác loài đứng thành hàng
  let s = grassCard(W, H, { gy: H * 0.84, dry: true });
  s += albatross(W * 0.17, H * 0.86, 0.62, { nestOn: false, egg: false });
  s += penguin(W * 0.42, H * 0.86, 260);
  s += seabird(W * 0.64, H * 0.86, 1.4, { kind: "gull" });
  s += seabird(W * 0.86, H * 0.86, 1.4, { kind: "cormorant", dir: -1 });
  return doc(W, H, s);
}

// Q3: năm thẻ vuông elephantYears, cùng vùng đất, cùng góc nhìn.
function q3(k) {
  const { W, H } = SQ;
  const green = { drought: 0, few_calves: 0.45, grow: 0.8, breed: 0.9, back: 1 }[k];
  const land = elephantLand(0, 0, W, H, { green, seed: 8 });
  const gy = H * 0.7;
  const S = {
    drought: [[0.06, 0.62, { absent: true }], [0.3, 0.62], [0.58, 0.62], [0.84, 0.62], [0.2, 0.6, { absent: true, dy: 200 }], [0.72, 0.6, { absent: true, dy: 200 }]],
    // SK-143 vòng 3: chỉ ba voi lớn, không voi con
    few_calves: [[0.2, 0.62], [0.5, 0.62], [0.8, 0.62]],
    grow: [[0.22, 0.64], [0.68, 0.62], [0.24, 0.42, { young: true, dy: 210 }], [0.58, 0.42, { young: true, dy: 220, dir: -1 }], [0.86, 0.4, { young: true, dy: 200, dir: -1 }]],
    breed: [[0.26, 0.6, { female: true }], [0.72, 0.6, { female: true, dir: -1 }], [0.3, 0.3, { young: true, dy: 210, dir: -1 }], [0.7, 0.3, { young: true, dy: 210 }]],
    back: [[0.12, 0.56], [0.38, 0.6], [0.64, 0.58], [0.9, 0.56], [0.22, 0.32, { young: true, dy: 220 }], [0.5, 0.3, { young: true, dy: 230, dir: -1 }], [0.76, 0.34, { young: true, dy: 215 }]],
  }[k];
  return doc(W, H, land.s + herd(0, W, gy, S));
}

// Q4: bốn lựa chọn khung tròn nền ao, cùng góc ao.
function q4(k) {
  return roundWin(R45.W, R45.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, V.water);
    s += g(rect(cx - r, cy - r, 2 * r, r * 0.3, "#E3ECE2"), "paperFlat");
    s += lilyPad(cx + r * 0.25, cy - r * 0.25, r * 0.42, r * 0.14) + lilyPad(cx - r * 0.45, cy + r * 0.1, r * 0.3, r * 0.1);
    if (k === "most_die") {
      const rand = rng(4);
      for (let i = 0; i < 18; i++) s += tadpole(cx - r * 0.7 + rand() * r * 1.4, cy + r * 0.25 + rand() * r * 0.55, 0.55, { dir: rand() > 0.5 ? 1 : -1 });
      s += smallFish(cx + r * 0.65, cy + r * 0.62, 2.0, { dir: -1, col: { face: "#9FB0A0", deep: "#6F8170" } });
      return s + fr(cx + r * 0.25, cy - r * 0.27, 0.28, 1);
    }
    if (k === "care") return s + fr(cx + r * 0.22, cy - r * 0.26, 0.7, 1) + tadpole(cx + r * 0.5, cy - r * 0.3, 0.8, { dir: -1 });
    if (k === "all_grow") {
      let f = "";
      for (const [u, v, k2] of [[0.25, -0.28, 0.45], [-0.45, 0.08, 0.38], [-0.1, -0.6, 0.32], [0.55, 0.2, 0.4], [0.0, 0.42, 0.42], [-0.6, 0.55, 0.36], [0.5, 0.62, 0.36]]) {
        if (Math.abs(u) > 0.1 || v > 0) s += lilyPad(cx + r * u, cy + r * v + 6, r * 0.2, r * 0.07);
        f += fr(cx + r * u, cy + r * v, k2, u > 0 ? -1 : 1);
      }
      return s + f;
    }
    // pregnant: ếch bụng tròn to
    return s + g(ell(cx + r * 0.2, cy - r * 0.33, r * 0.3, r * 0.22, "#E3E6B2"), "paperE") + fr(cx + r * 0.22, cy - r * 0.26, 0.75, 1) + g(ell(cx + r * 0.26, cy - r * 0.34, r * 0.24, r * 0.15, "#DDE2A8"), "paperFlat");
  });
}

// Q5: hai vách đá trên biển, đàn chim xám nhỏ (trái) và đàn chim trắng to (phải). Hình câu 4:3; lựa chọn 4:5.
function twoSeabirds(W, H, { lit = null, later = false, big = false } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, W8.stormSky);
  for (const [u, v, rr] of [[0.2, 0.12, 90], [0.32, 0.1, 70], [0.7, 0.14, 100], [0.84, 0.1, 70]]) s += g(circ(W * u, H * v, rr, "#A9B1B3"), "paperFlat");
  s += g(P(tornBand(-20, W + 20, H * 0.76, H + 20, 6, 4, 60), W8.sea.light), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.84, H + 20, 5, 7, 60), W8.sea.face), "paperFlat");
  const leftOn = lit == null || lit === "grey" || lit === "both", rightOn = lit == null || lit === "white" || lit === "both";
  s += cliffColony(W * 0.03, W * 0.44, H * 0.3, H * 0.86, { kind: "grey", n: 12, fill: later ? 0.92 : 0.5, dimK: leftOn ? 0 : 0.7, seed: 3 });
  s += cliffColony(W * 0.53, W * 0.44, H * 0.34, H * 0.86, { kind: "white", n: 8, fill: 0.5, dimK: rightOn ? 0 : 0.7, seed: 5 });
  if (big) s += `<rect x="-5" y="-5" width="${W + 10}" height="${H + 10}" fill="#F3EAD6" opacity="0.55"/>` + albatross(W * 0.5, H * 0.66, 1.3, { nestOn: false, egg: false, droop: true });
  return s;
}
const q5 = () => doc(Q43.W, Q43.H, twoSeabirds(Q43.W, Q43.H));
const q5opt = (k) => {
  const { W, H } = R45;
  const o = { white: { lit: "white", later: true }, grey: { lit: "grey" }, big: { big: true }, same: { lit: "both" } }[k];
  return doc(W, H, `<g transform="translate(-260 0)">${twoSeabirds(W + 520, H, o)}</g>`);
};

// Câu hỏi mở (5:2): bốn ô bằng nhau hai hàng hai cột, nền kem, không viền.
function openQ() {
  const { W, H } = R52;
  const cw = W / 2, ch = H / 2;
  let s = rect(-5, -5, W + 10, H + 10, V.cream);
  for (const [i, j, col] of [[0, 0, "#E9E0C8"], [1, 0, "#E1EBE4"], [0, 1, "#E6EEE0"], [1, 1, "#EDE3CC"]]) s += g(rect(i * cw + 8, j * ch + 8, cw - 16, ch - 16, col, ' rx="14"'), "paperFlat");
  // ô 1: tổ có ba trứng
  s += nest(cw * 0.5, ch * 0.9, 300, { kind: "grass", seed: 4 });
  for (let i = 0; i < 3; i++) s += eggShape(cw * (0.38 + i * 0.12), ch * 0.6, 30, {});
  // ô 2: voi mẹ, voi con
  s += elephant(cw * 1.4, ch * 0.92, 0.5, { tusks: false }) + elephant(cw * 1.7, ch * 0.92, 0.3, { young: true, dir: -1 });
  // ô 3: hoa có ong, quả chín bên cạnh
  s += g(P(taperRibbon([[cw * 0.36, ch * 1.94], [cw * 0.36, ch * 1.5]], 12, 8, 4), V.leafDeep), "paperFlat") + flower5(cw * 0.36, ch * 1.46, 66, { petal: W8.petal.face, back: W8.petal.deep, center: W8.anther.face });
  s += bee69(cw * 0.56, ch * 1.3, 34, -10);
  s += g(circ(cw * 0.74, ch * 1.72, 44, "#C8463A") + ell(cw * 0.74, ch * 1.72 - 44, 16, 7, V.leafDeep), "paperE");
  // ô 4: dâu tây có thân bò bén rễ
  s += strawberry(cw * 1.3, ch * 1.9, 0.68, { berries: 1, seed: 3 }) + runner(cw * 1.38, ch * 1.88, cw * 1.68, ch * 1.9, 0.9) + strawberry(cw * 1.72, ch * 1.9, 0.42, { seed: 3 });
  return doc(W, H, s);
}

await run([
  [`${L}.w1`, w1],
  ...["few", "far", "big", "meat"].map((k) => [`${L}.w3.w3_${k}`, () => w3(k)]),
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  ...["mice", "elephants", "same"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["deer", "mouse", "elephant", "sparrow", "albatross"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  ...["population", "species", "habitat"].map((k) => [`${L}.q2.q2_${k}`, () => q2(k)]),
  ...["drought", "few_calves", "grow", "breed", "back"].map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["most_die", "care", "all_grow", "pregnant"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["white", "grey", "big", "same"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
  [`${L}.open_response.open`, openQ],
], "sk106-8");
