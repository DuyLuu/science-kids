// SK-104 (designer 2, 03/12, lượt 7): hình giấy cắt bài 5 "Đứt gãy và động đất"
// (content/scientist/trai-dat-chuyen-dong/05-dut-gay-va-dong-dat.md, brief "[hình vẽ]").
// Mẫu faultBlock / quakeField / quakeSection / bookScene ở kit57.mjs.
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai5.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, T, LY, SC, M, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, ghost, fades,
  bandBetween, wobble, skyBand, roundWin, card, run, uid,
  faultBlock, quakeField, quakeSection, bookScene, focusSpot, annulus, arcBand, tree, epiDot,
} from "./kit57.mjs";

const L = "dut-gay-va-dong-dat";

// ---------------------------------------------------------------------------
// Khởi động: hai mảng áp sát nhìn ngang (w1), mảnh ghép trôi nhìn từ trên (w2)
function w1() {
  const { W, H } = Q43;
  const G = H * 0.36;
  const wb = wobble(12, 9, 150);
  const ground = (x) => G + wb(x) - 22 * Math.exp(-Math.pow((x - W * 0.2) / 130, 2)) - 30 * Math.exp(-Math.pow((x - W * 0.8) / 150, 2));
  const bx = (y) => W * 0.5 + (y - G) * 0.32; // chỗ tiếp giáp nghiêng
  let s = skyBand(W, G + 30, SC.skyPale);
  const LEFT = ["#C9A57A", "#B48C62", "#9C7650", "#82603F"], RIGHT = ["#C98E6A", "#B07454", "#985E42", "#7C4A34"];
  const n = LEFT.length;
  const layer = (cols, i, x0, x1) => {
    const top = (x) => (i === 0 ? ground(x) : G + ((H - G) * i) / n + Math.sin((x + i * 80) / 60) * 4);
    return gD(pD(bandBetween(x0, x1, top, () => H + 10), mix(cols[i], "#000000", 0.1)), i ? "paperFlat" : "paperE") + gD(pD(bandBetween(x0, x1, (x) => top(x) + 5, () => H + 10), cols[i]), "paperCut");
  };
  // mảng trái (nâu đất) cắt theo đường tiếp giáp
  const idL = uid("pl"), idR = uid("pr");
  const leftClip = poly([[-20, -20], [bx(-20) - 3, -20], [bx(H + 20) - 3, H + 20], [-20, H + 20]]);
  const rightClip = poly([[bx(-20) + 3, -20], [W + 20, -20], [W + 20, H + 20], [bx(H + 20) + 3, H + 20]]);
  let lb = "", rb = "";
  for (let i = 0; i < n; i++) { lb += layer(LEFT, i, -10, W + 10); rb += layer(RIGHT, i, -10, W + 10); }
  s += gD(pD(poly([[bx(G - 40) - 6, G - 40], [bx(G - 40) + 6, G - 40], [bx(H + 10) + 6, H + 10], [bx(H + 10) - 6, H + 10]]), "#4E3E30"), "paperFlat");
  s += `<defs><clipPath id="${idL}"><path d="${leftClip}"/></clipPath><clipPath id="${idR}"><path d="${rightClip}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${idL})">${lb}</g><g clip-path="url(#${idR})">${rb}</g>`;
  // cỏ trên mặt đất
  s += gD(pD(bandBetween(-10, W + 10, (x) => ground(x) - 4, (x) => ground(x) + 10), M.grassDeep), "paperFlat") + gD(pD(bandBetween(-10, W + 10, (x) => ground(x) - 4, (x) => ground(x) + 5), M.grass), "paperCut");
  const rand = rng(3);
  for (const x of [W * 0.08, W * 0.18, W * 0.31, W * 0.66, W * 0.77, W * 0.9]) s += tree(x + (rand() - 0.5) * 16, ground(x) + 2, 48 + rand() * 16);
  // đốm sáng dọc chỗ tiếp giáp
  for (const [f, r] of [[0.3, 13], [0.52, 17], [0.72, 12], [0.88, 10]]) {
    const y = G + (H - G) * f;
    s += focusSpot(bx(y), y, r);
  }
  return docLight(W, H, s, { bg: SC.skyPale, seed: 4 });
}

function w2() {
  const { W, H } = Q43;
  const cx = W * 0.5, cy = H * 0.5, R = H * 0.4;
  const rand = rng(21);
  let s = rect(-5, -5, W + 10, H + 10, LY.sea.face);
  let waves = "";
  for (let i = 0; i < 14; i++) waves += rect(rand() * W, rand() * H, 60 + rand() * 80, 7, LY.sea.light, ' rx="3.5" opacity="0.55"');
  s += gD(waves, "paperCut");
  // ba tia chung (mép ghép), mỗi tia gợn như mép ghép hình
  const rays = [-100, 25, 140];
  const ray = (a, k) => {
    const pts = [];
    for (let t = 0; t <= 6; t++) {
      const rr = (R * 1.25 * t) / 6, off = t > 0 && t < 6 ? Math.sin(t * 1.9 + k) * 16 : 0;
      const [x, y] = at(cx, cy, rr, a);
      const [nx, ny] = at(0, 0, off, a + 90);
      pts.push([x + nx, y + ny]);
    }
    return pts;
  };
  const RAYS = rays.map((a, k) => ray(a, k * 2.3));
  const rim = (a0, a1) => {
    const pts = [];
    const span = (a1 - a0 + 360) % 360;
    for (let t = 1; t < 9; t++) {
      const a = a0 + (span * t) / 9;
      pts.push(at(cx, cy, R * (1.25 + (rand() - 0.5) * 0.16) * (1 - 0.18 * Math.abs(Math.sin(((a + 30) * Math.PI) / 180))), a));
    }
    return pts;
  };
  const COLS = [["#B48C62", "#8E6A45", "#C9A57A"], ["#8F9A62", "#6F7A47", "#A7AF7A"], ["#E3CB94", "#C9AE74", "#EEDDB2"]];
  const MOVE = [[-22, -14], [24, -10], [-6, 24]];
  for (let k = 0; k < 3; k++) {
    const a0 = rays[k], a1 = rays[(k + 1) % 3];
    let pts = [...RAYS[k], ...rim(a0, a1), ...RAYS[(k + 1) % 3].slice().reverse()];
    const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length], [0, 0]);
    pts = pts.map(([x, y]) => [c[0] + (x - c[0]) * 0.965, c[1] + (y - c[1]) * 0.965]);
    const [mx, my] = MOVE[k];
    const piece = (dx, dy) => {
      const q = pts.map(([x, y]) => [x + dx, y + dy]);
      return gD(pD(poly(q), COLS[k][1])) + gD(pD(poly(q.map(([x, y]) => [x - 2, y - 4])), COLS[k][0]), "paperFlat");
    };
    s += ghost(piece(-mx, -my), 0.3);
    s += piece(0, 0);
    // vài mảnh sáng như đồi, rừng trên mảng
    let spots = "";
    for (let i = 0; i < 4; i++) {
      const [x, y] = [c[0] + (rand() - 0.5) * R * 0.5, c[1] + (rand() - 0.5) * R * 0.45];
      spots += ell(x, y, 30 + rand() * 30, 14 + rand() * 10, COLS[k][2], ' opacity="0.8"');
    }
    s += gD(spots, "paperCut");
  }
  return docLight(W, H, s, { bg: LY.sea.face, seed: 6 });
}

// ---------------------------------------------------------------------------
// Đọc
const blockCard = (Wd, Hd, opts, { bw = null, cy = null } = {}) => {
  const { W, H } = Wd;
  return card(W, H, faultBlock(W / 2, cy ?? H * 0.53, bw ?? W * 0.6, opts), 5);
};
const readP2 = () => blockCard({ W: R32.W, H: R32.H }, 0, { state: "bend", amp: 0.17, width: 0.24 }, { bw: 600, cy: 360 });
const readP4 = () => {
  const { W, H } = R32;
  return docLight(W, H, quakeSection(W, H, { gy: H * 0.3, fx: W * 0.5, fy: H * 0.74, seed: 6 }), { bg: SC.skyPale, seed: 5 });
};
const readP5 = () => {
  const { W, H } = R32;
  return docLight(W, H, quakeField(W, H, { ex: W * 0.1, ey: H * 0.5, maxR: W * 0.95, n: 8, seed: 11 }), { seed: 7 });
};
const think = (st) => {
  const { W, H } = R32;
  const opts = st === "slip" ? { state: "slip", off: 0.2, trees: 9 } : st === "forever" ? { state: "bend", amp: 0.36, width: 0.08, trees: 9 } : { state: "melt" };
  return roundWin(W, H, (cx, cy, r) => faultBlock(cx, cy + 10, r * 1.32, { ...opts, seed: 7 }), { bg: SC.card });
};

// Sắp xếp: thẻ vuông cùng khối
const arr = (opts) => { const { W, H } = SQ; return card(W, H, faultBlock(W / 2, H * (opts.state === "waves" ? 0.52 : 0.54), W * 0.66, opts), 5); };

// ---------------------------------------------------------------------------
// Thí nghiệm: sách và dây chun
const BOOKX = 0.14;
function expPred(k, D = R32) {
  const { W, H } = D;
  const x0 = W * BOOKX;
  if (k === "jump") return bookScene(W, H, { books: [[x0, 0.3], [x0 + W * 0.36, 1]], band: W * 0.1 });
  if (k === "smooth") return bookScene(W, H, { books: fades(5, 0.16).map((op, i) => [x0 + i * W * 0.07, op]), band: W * 0.12 });
  if (k === "still") return bookScene(W, H, { books: [[x0 - W * 0.04, 1]], band: W * 0.48 });
  if (k === "s2") return bookScene(W, H, { books: [[W * 0.2, 1]], band: W * 0.16, slack: true });
  if (k === "s3") return bookScene(W, H, { books: [[W * 0.08, 1]], band: W * 0.5 });
}
function expS1() {
  const { W, H } = R85;
  let s = rect(-5, -5, W + 10, H + 10, M.table);
  let grain = "";
  const rand = rng(8);
  for (let i = 0; i < 16; i++) grain += rect(rand() * W - 60, rand() * H, 140 + rand() * 260, 5, i % 2 ? M.tableLight : M.tableDeep, ' rx="2.5" opacity="0.55"');
  s += gD(grain, "paperCut");
  const bx = W * 0.2, by = H * 0.2, bw = W * 0.42, bh = H * 0.6;
  s += gD(rect(bx, by, bw, bh, M.bookDeep, ' rx="10"'), "paperLift");
  s += gD(rect(bx + 10, by + 8, bw - 22, bh - 18, M.book, ' rx="8"'), "paperFlat");
  s += gD(rect(bx + bw - 16, by + 12, 10, bh - 24, M.pages, ' rx="3"'), "paperCut");
  s += gD(rect(bx + 26, by + 26, bw * 0.4, 12, M.bookLight, ' rx="6" opacity="0.7"'), "paperCut");
  // dây trắng buộc ngang sách
  const sy = by + bh * 0.5;
  s += gD(rect(bx - 8, sy - 7, bw + 16, 14, M.stringW, ' rx="6"'), "paperFlat");
  // nút ở mép phải + hai đầu dây ngắn
  const kx = bx + bw + 18;
  s += gD(cD(kx, sy, 17, M.stringShade) + cD(kx - 1, sy - 1, 13, M.stringW) + pD(poly([[kx + 6, sy - 6], [kx + 40, sy - 26], [kx + 46, sy - 18], [kx + 10, sy + 2]]), M.stringW) + pD(poly([[kx + 6, sy + 4], [kx + 34, sy + 30], [kx + 27, sy + 37], [kx + 1, sy + 10]]), M.stringW), "paperFlat");
  // dây chun vàng nhạt móc vào nút, vòng dài nằm trên bàn
  const ex = kx + 210, ecx = (kx + 12 + ex) / 2;
  s += gD(annulus(ecx, sy, (ex - kx - 12) / 2, 11, M.bandDeep, { sy: 0.16 }), "paperFlat");
  s += gD(annulus(ecx - 1, sy - 2, (ex - kx - 12) / 2, 8, M.band, { sy: 0.16 }), "paperCut");
  return docLight(W, H, s, { bg: M.table, seed: 3 });
}

// ---------------------------------------------------------------------------
// Câu 3: thẻ thứ tự vùng đồi + sao
const Q3STAR = { epicentre: 0.08, near: 0.3, far: 0.55, very_far: 0.92 };
function q3(k) {
  const { W, H } = SQ;
  const ex = W * 0.08, ey = H * 0.5;
  const sx = W * Q3STAR[k];
  const sy = k === "epicentre" ? ey : H * (k === "near" ? 0.44 : k === "far" ? 0.56 : 0.46);
  return docLight(W, H, quakeField(W, H, { ex, ey, maxR: W * 0.98, n: 8, star: [sx, sy], starR: W * 0.055, starUnder: k === "epicentre", seed: 13 }), { seed: 7 });
}

// Câu 4: khung tròn P45
const ROCKBG = "#A9835C";
function q4(k) {
  const { W, H } = P45;
  if (k === "spread") return roundWin(W, H, (cx, cy, r) => {
    let s = rockTex(cx, cy, r);
    let rg = "";
    for (let i = 1; i <= 4; i++) rg += annulus(cx, cy, r * 0.2 * i, 10, M.ring, { op: 0.95 });
    return s + gD(rg, "paperCut") + focusSpot(cx, cy, r * 0.08);
  }, { bg: ROCKBG });
  if (k === "weaker") return roundWin(W, H, (cx, cy, r) => {
    const fx = cx - r * 0.78;
    let s = rockTex(cx, cy, r), rg = "";
    for (let i = 1; i <= 6; i++) rg += annulus(fx, cy, r * 0.27 * i, Math.max(3, 15 - i * 2.2), M.ring, { op: Math.max(0.12, 1 - i * 0.16) });
    return s + gD(rg, "paperCut") + focusSpot(fx, cy, r * 0.08);
  }, { bg: ROCKBG });
  if (k === "one_way") return roundWin(W, H, (cx, cy, r) => {
    const fx = cx - r * 0.78;
    let s = rockTex(cx, cy, r), rg = "";
    for (let i = 1; i <= 5; i++) rg += arcBand(fx, cy, r * 0.3 * i, 14, -26, 26, M.ring, ` opacity="${r2(1 - i * 0.08)}"`);
    return s + gD(rg, "paperCut") + focusSpot(fx, cy, r * 0.08);
  }, { bg: ROCKBG });
  if (k === "water") return roundWin(W, H, (cx, cy, r) => {
    let s = "", rg = "";
    const rand = rng(5);
    for (let i = 0; i < 10; i++) s += rect(cx - r + rand() * r * 1.6, cy - r + rand() * r * 2, 50 + rand() * 60, 6, LY.sea.deep, ' rx="3" opacity="0.5"');
    for (const [x, y, n] of [[cx - r * 0.25, cy - r * 0.2, 4], [cx + r * 0.35, cy + r * 0.35, 3]])
      for (let i = 1; i <= n; i++) rg += annulus(x, y, r * 0.11 * i, 7, LY.sea.light, { sy: 0.45, op: 1 - i * 0.15 });
    return gD(s, "paperCut") + gD(rg, "paperCut");
  }, { bg: LY.sea.face });
  if (k === "wind") return roundWin(W, H, (cx, cy, r) => {
    const gy = cy + r * 0.45;
    let s = rect(cx - r, gy, r * 2, r, M.grassDeep);
    let blades = "", wind = "";
    const rand = rng(9);
    for (let i = 0; i < 26; i++) {
      const x = cx - r + (i + 0.5) * (r * 2) / 26, h = r * (0.22 + rand() * 0.14), lean = h * 0.55;
      blades += pD(`M${r2(x - 7)} ${r2(gy + 4)} Q${r2(x + lean * 0.3)} ${r2(gy - h * 0.6)} ${r2(x + lean)} ${r2(gy - h)} Q${r2(x + lean * 0.2)} ${r2(gy - h * 0.45)} ${r2(x + 7)} ${r2(gy + 4)} Z`, i % 3 ? M.grass : M.grassLight);
    }
    for (const [y, x0, x1, ph] of [[cy - r * 0.45, cx - r * 0.85, cx + r * 0.5, 0], [cy - r * 0.15, cx - r * 0.55, cx + r * 0.85, 1.6], [cy + r * 0.13, cx - r * 0.9, cx + r * 0.3, 3]]) {
      const f = (x) => y + Math.sin((x - x0) / 60 + ph) * 14;
      const thick = (x) => 5 + 8 * Math.sin((Math.PI * (x - x0)) / (x1 - x0));
      wind += pD(bandBetween(x0, x1, (x) => f(x) - thick(x) / 2, (x) => f(x) + thick(x) / 2, 6), T.giay);
    }
    return gD(s, "paperFlat") + gD(blades, "paperFlat") + gD(wind, "paperFlat");
  }, { bg: SC.skyPale });
}
function rockTex(cx, cy, r) {
  const rand = rng(17);
  let s = "";
  for (let i = 0; i < 6; i++) {
    const y = cy - r + (i + 0.5) * (r * 2) / 6;
    s += pD(bandBetween(cx - r - 10, cx + r + 10, (x) => y + Math.sin((x + i * 40) / 70) * 6, () => cy + r + 10), i % 2 ? "#9C7650" : "#A9835C");
  }
  let sp = "";
  for (let i = 0; i < 26; i++) sp += ell(cx - r + rand() * r * 2, cy - r + rand() * r * 2, 8 + rand() * 14, 4 + rand() * 6, rand() > 0.5 ? "#B8936A" : "#8E6A47", ' opacity="0.7"');
  return gD(s, "paperCut") + gD(sp, "paperCut");
}

// Câu 5: khung dọc P45
function q5(k) {
  const { W, H } = P45;
  const opts = { building: { state: "bend", amp: 0.28, width: 0.16, spots: 5 }, dead: { state: "faded" }, melted: { state: "melt" }, unbent: { state: "bend", amp: 0.04, width: 0.2 } }[k];
  return card(W, H, faultBlock(W / 2, H * 0.52, W * 0.66, { ...opts, trees: 9 }), 5);
}

// Câu mở: hai mặt đá sần cài răng
function openQ(D = R52) {
  const { W, H } = D;
  const rand = rng(31);
  const pts = [];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const y = -20 + ((H + 40) * i) / n;
    pts.push([W * 0.5 + (i % 2 ? 52 : -52) + (rand() - 0.5) * 22, y]);
  }
  const edge = (dx) => pts.map(([x, y]) => [x + dx, y]);
  const left = poly([[-20, -20], ...edge(-5), [-20, H + 20]]);
  const right = poly([[W + 20, -20], ...edge(5), [W + 20, H + 20]].reverse());
  const tex = (x0, x1, seed, cA, cB) => {
    const rr = rng(seed);
    let t = "";
    for (let i = 0; i < 30; i++) t += ell(x0 + rr() * (x1 - x0), rr() * H, 14 + rr() * 30, 8 + rr() * 16, rr() > 0.5 ? cA : cB, ' opacity="0.75"');
    return t;
  };
  const idL = uid("ol"), idR = uid("or");
  let s = "";
  s += `<defs><clipPath id="${idL}"><path d="${left}"/></clipPath><clipPath id="${idR}"><path d="${right}"/></clipPath></defs>`;
  s += gD(pD(left, "#6D655D"), "paperE");
  s += `<g clip-path="url(#${idL})">${gD(rect(-20, -20, W, H + 40, "#8E7A66"), "paperFlat")}${gD(tex(0, W * 0.55, 3, "#A38E78", "#7A6857"), "paperCut")}</g>`;
  s += gD(pD(right, "#5E5650"), "paperE");
  s += `<g clip-path="url(#${idR})">${gD(rect(W * 0.4, -20, W, H + 40, "#8A8178"), "paperFlat")}${gD(tex(W * 0.45, W, 4, "#A59C92", "#6D655D"), "paperCut")}</g>`;
  // mấu nhỏ trên mép răng
  let bumps = "";
  pts.forEach(([x, y], i) => { if (i > 0 && i < n) bumps += cD(x + (i % 2 ? 4 : -4), y, 6 + rand() * 4, i % 2 ? "#A59C92" : "#A38E78"); });
  s += gD(bumps, "paperCut");
  return docLight(W, H, s, { bg: "#7A6857", seed: 9 });
}

await run([
  [`${L}.w1`, w1],
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_slip`, () => think("slip")],
  [`${L}.learn.read.read_think_forever`, () => think("forever")],
  [`${L}.learn.read.read_think_melt`, () => think("melt")],
  [`${L}.arrange.arrange_push`, () => arr({ state: "push", off: 0.12 })],
  [`${L}.arrange.arrange_shake`, () => arr({ state: "shake" })],
  [`${L}.arrange.arrange_slip`, () => arr({ state: "slip", off: 0.2, glow: true })],
  [`${L}.arrange.arrange_waves`, () => arr({ state: "waves" })],
  [`${L}.arrange.arrange_bend`, () => arr({ state: "bend", amp: 0.17, width: 0.24 })],
  [`${L}.experiment.exp.exp_pred_jump`, () => expPred("jump")],
  [`${L}.experiment.exp.exp_pred_smooth`, () => expPred("smooth")],
  [`${L}.experiment.exp.exp_pred_still`, () => expPred("still")],
  [`${L}.experiment.exp.exp_s1`, expS1],
  [`${L}.experiment.exp.exp_s2`, () => expPred("s2", R85)],
  [`${L}.experiment.exp.exp_s3`, () => expPred("s3", R85)],
  ...Object.keys(Q3STAR).map((k) => [`${L}.q3.q3_${k}`, () => q3(k)]),
  ...["spread", "weaker", "wind", "one_way", "water"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  ...["building", "dead", "melted", "unbent"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, () => openQ()],
  [`${L}.vocab.friction`, () => openQ(Q43)],
], "sk104-5");
