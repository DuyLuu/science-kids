// SK-104 (designer 1, 03/12, lượt 7): hình giấy cắt bài 4 "Vành đai lửa"
// (content/scientist/trai-dat-chuyen-dong/04-vanh-dai-lua.md, brief "[hình vẽ]").
// Luật: sơ đồ tượng trưng, không bờ biển thật, không châu Á/Đông Nam Á, không ngọn lửa, không chữ, không mũi tên.
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai4.mjs [--repo] [lọc]
import {
  Q43, R32, R52, SQ, P45, B56, T, K, LY, SC, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, uid,
  bandBetween, wobble, seaBand, skyBand, volcano, cone, volcanoSection, subduction, globePlates, dot, quakeRing,
  roundWin, card, rockChunk, ribbon, plate, mantleBand, leafyTree, dayCloud, dim, run,
} from "./kit14.mjs";

const L = "vanh-dai-lua";

// ---------------------------------------------------------------------------
// w1: bốn lựa chọn dọc, cùng mặt cắt núi lửa, chỉ khác thứ nổi bật.
function w1(hi) {
  const { W, H } = P45;
  return docLight(W, H, volcanoSection(W, H, { groundY: H * 0.5, h: H * 0.25, w: W * 0.78, hi, seed: 4 }), { seed: 3 });
}

// SK-136 (designer 08/12): từ vựng magma (khung 4:3): cùng mặt cắt núi lửa có túi đá nóng chảy của w1_magma, vẽ lại ngang
// vì w1_magma khung 4:5 lệch khung thẻ từ vựng (×1,67).
function magmaVocab() {
  const { W, H } = Q43;
  return docLight(W, H, volcanoSection(W, H, { groundY: H * 0.46, h: H * 0.3, w: W * 0.7, hi: "chamber", seed: 4 }), { seed: 3 });
}

// ---------------------------------------------------------------------------
// Móng ngựa núi lửa quanh một biển tròn (sơ đồ tượng trưng): biển tròn giữa, mảnh đất bo tròn quanh mép,
// chuỗi nón nhỏ chóp đỏ cam dọc mép đất sát biển, hở ở phía dưới.
const LANDS = [
  ["#B98E5E", "#96703F"], ["#C9A57A", "#A07E55"], ["#9E8A5C", "#7C6A42"], ["#B77B57", "#935D3E"],
  ["#A89B72", "#857852"], ["#C4A06A", "#9F7F4B"],
];
function ringBody(W, H, { coneS = 36 } = {}) {
  const cx = W / 2, cy = H * 0.52, R = H * 0.33;
  const rand = rng(21);
  let s = "";
  // biển tròn
  s += gD(cD(cx + 3, cy + 5, R + 4, LY.sea.deep)) + gD(cD(cx, cy, R, LY.sea.face), "paperFlat");
  s += gD(cD(cx - R * 0.08, cy - R * 0.06, R * 0.78, LY.sea.light, ' opacity="0.28"'), "paperCut");
  // mảnh đất: từ 128° đi qua đỉnh (270°) tới 412°; phía dưới (52°–128°) để hở
  const pieces = [[140, 172], [176, 208], [212, 244], [248, 288], [292, 326], [330, 364], [368, 400]];
  let land = "", top = "";
  pieces.forEach(([a0, a1], i) => {
    const pts = [];
    const n = 10;
    for (let k = 0; k <= n; k++) {
      const a = a0 + ((a1 - a0) * k) / n;
      pts.push(at(cx, cy, R - 14, a));
    }
    const ph = rand() * 6, amp = 14 + rand() * 12, base = R + 62 + rand() * 22;
    for (let k = n; k >= 0; k--) {
      const a = a0 + ((a1 - a0) * k) / n, t = k / n;
      // vai tròn ở hai đầu mảnh
      const end = Math.sin(t * Math.PI) ** 0.5;
      pts.push(at(cx, cy, R - 14 + (base - R + 14 + amp * Math.sin(t * 5 + ph)) * end, a));
    }
    const [f, d] = LANDS[i % LANDS.length];
    land += gD(pD(blob(pts), d), "paperE");
    top += gD(pD(blob(pts.map(([x, y]) => [x + (cx - x) * 0.015 - 2, y + (cy - y) * 0.015 - 3])), f), "paperCut");
  });
  s += land + top;
  // nón núi lửa dọc mép đất sát biển
  let cones = "";
  for (let a = 146; a <= 394; a += 14) {
    const [x, y] = at(cx, cy, R + 16, a);
    cones += cone(x, y + coneS * 0.42, coneS);
  }
  return s + cones;
}
const readP1 = () => docLight(R32.W, R32.H, ringBody(R32.W, R32.H), { seed: 6 });

// ---------------------------------------------------------------------------
// Đoạn 2: quả cầu chia tấm mảng; núi lửa nhỏ và vòng động đất dọc mép mảng, giữa mảng trơn.
function readP2() {
  const { W, H } = R32;
  const cx = W / 2, cy = H / 2 + 4, R = H * 0.42;
  const g = globePlates(cx, cy, R, { n: 8, seed: 31, gap: 6 });
  let s = g.svg;
  g.edges.forEach(([x, y], i) => {
    if (i % 3 === 0) s += cone(x, y + 14, 36);
    else if (i % 3 === 1) s += quakeRing(x, y, 13);
  });
  return docLight(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ: khung tròn, mặt cắt hai mảng (cùng mẫu mảng chìm của chủ đề).
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const S = 2 * r + 20;
    const o = kind === "ocean" ? { sinker: "ocean", mode: "sink" } : kind === "land" ? { sinker: "land", mode: "sink" } : { mode: "flat" };
    const sub = subduction(S, S, { ...o, wy: S * 0.3, fy: S * 0.45, ly: S * 0.3, tx: S * 0.46, seed: 6 });
    return `<g transform="translate(${r2(cx - S / 2)} ${r2(cy - S / 2)})">${sub.svg}</g>`;
  });
}

// ---------------------------------------------------------------------------
// Đoạn 3: mảng đại dương chúi dưới mảng lục địa, rãnh hẹp sâu, hai bản mờ.
function readP3() {
  const { W, H } = R32;
  return docLight(W, H, subduction(W, H, { ghosts: 2, wy: H * 0.26, fy: H * 0.4, ly: H * 0.22, tx: W * 0.47, seed: 6 }).svg, { seed: 4 });
}

// ---------------------------------------------------------------------------
// Chơi: nền năm dải (khung 5:6) và năm thẻ vuông nền kem, vật cùng cỡ.
function background() {
  const { W, H } = B56;
  const cols = [["#C9DDE6", "#B4CCD8"], [LY.crust.face, LY.crust.deep], ["#9A5A3E", "#7D4630"], [LY.ocean.face, LY.ocean.deep], [LY.mantle.face, LY.mantle.deep]];
  let s = "";
  cols.forEach(([f, d], i) => {
    const y0 = (H / 5) * i;
    const wb = wobble(40 + i, 5, 90);
    const topF = i === 0 ? () => -10 : (x) => y0 + wb(x);
    s += gD(pD(bandBetween(-10, W + 10, topF, () => H + 10, 6), d), "paperFlat");
    s += gD(pD(bandBetween(-10, W + 10, (x) => topF(x) + 7, () => H + 10, 6), f), "paperCut");
  });
  return docLight(W, H, s, { seed: 2 });
}
const CHAMBER_ROCK = { face: "#8F8279", deep: "#6F635B", light: "#AA9E95" };
const MELT_ROCK = { face: "#7E4A3A", deep: "#5E3428", light: "#9A6352" };
const DEEP_ROCK = { face: "#B65A35", deep: "#8C4024", light: "#CF7A50" };
function dropPath(x, y, r) {
  return `M${r2(x)} ${r2(y - r * 1.5)} C${r2(x + r)} ${r2(y - r * 0.6)} ${r2(x + r)} ${r2(y + r)} ${r2(x)} ${r2(y + r)} C${r2(x - r)} ${r2(y + r)} ${r2(x - r)} ${r2(y - r * 0.6)} ${r2(x)} ${r2(y - r * 1.5)} Z`;
}
function cardBody(kind) {
  const { W, H } = SQ;
  const cx = W / 2, cy = H / 2 + 20;
  let s = "";
  if (kind === "volcano") {
    s += gD(ell(cx, H * 0.8, W * 0.36, 26, "#E4D7BD"), "paperCut");
    s += volcano(cx, H * 0.8, W * 0.7, H * 0.5, { snow: true, steam: true, seed: 11 });
  } else if (kind === "chamber") {
    s += rockChunk(cx, cy, W * 0.36, H * 0.3, CHAMBER_ROCK, { seed: 5, n: 10 });
    s += gD(pD(dropPath(cx, cy + 40, 135), LY.magma.deep)) + gD(pD(dropPath(cx - 6, cy + 32, 116), LY.magma.face), "paperFlat");
    s += gD(ell(cx - 40, cy + 10, 34, 46, LY.magma.light, ' opacity="0.85"'), "paperCut");
  } else if (kind === "melting") {
    s += rockChunk(cx, cy, W * 0.36, H * 0.3, MELT_ROCK, { seed: 8, n: 10 });
    const rand = rng(4);
    let d = "";
    for (let i = 0; i < 26; i++) {
      // giọt tụ dần về phía trên giữa
      const t = rand(), a = rand() * Math.PI * 2, rr = 40 + t * 230;
      const x = cx + Math.cos(a) * rr * 1.05, y = cy - 30 + Math.sin(a) * rr * 0.72;
      d += pD(dropPath(x, y, 22 - t * 12), LY.magma.face);
    }
    s += gD(d, "paperFlat");
  } else if (kind === "slab") {
    const ang = 26, len = W * 0.8, th = 230;
    const tf = `translate(${r2(cx)} ${r2(cy)}) rotate(${ang})`;
    const body = rect(-len / 2, -th / 2, len, th, LY.litho.deep, ' rx="10"');
    const face = rect(-len / 2 + 6, -th / 2 + 50, len - 12, th - 58, LY.litho.face, ' rx="8"');
    const sea = rect(-len / 2, -th / 2, len, 60, LY.ocean.deep, ' rx="10"');
    const seaF = rect(-len / 2 + 6, -th / 2 + 6, len - 12, 42, LY.ocean.face, ' rx="6"');
    s += gD(`<g transform="${tf}">${body}</g>`, "paperE") + gD(`<g transform="${tf}">${face}</g>`, "paperCut");
    s += gD(`<g transform="${tf}">${sea}</g>`, "paperFlat") + gD(`<g transform="${tf}">${seaF}</g>`, "paperCut");
    // giọt nước nhỏ trên mặt tấm
    let d = "";
    for (const [u, k] of [[-0.3, 0.9], [-0.1, 1.1], [0.12, 0.85], [0.3, 1]]) {
      const x = u * len, y = -th / 2 - 46 * k;
      d += pD(dropPath(x, y, 26 * k), LY.sea.face);
    }
    s += gD(`<g transform="${tf}">${d}</g>`, "paperFlat");
  } else if (kind === "deep") {
    s += rockChunk(cx, cy, W * 0.36, H * 0.3, DEEP_ROCK, { seed: 13, n: 11, light: false });
    // dải vòng cong mềm (khác vân trườn của bài 1)
    s += ribbon(cx, cy, W * 0.2, H * 0.15, 200, 520, 22, 34, "#7E3A24", { ghosts: 0 });
    s += ribbon(cx, cy, W * 0.1, H * 0.07, 30, 330, 16, 24, "#E58A57", { ghosts: 0 });
  }
  return s;
}
const arrangeCard = (kind) => card(SQ.W, SQ.H, cardBody(kind), 7);

// ---------------------------------------------------------------------------
// q1: quả cầu năm, sáu tấm mảng; chỉ khác chỗ chấm.
function q1(kind) {
  const { W, H } = P45;
  const cx = W / 2, cy = H / 2, R = W * 0.42;
  const g = globePlates(cx, cy, R, { n: 6, seed: 17, gap: 6 });
  let s = g.svg;
  if (kind === "boundaries") {
    for (const [x, y] of g.edges) s += dot(x, y, 12);
  } else if (kind === "middle") {
    for (const [x0, y0] of g.centres) {
      const x = x0 + (cx - x0) * 0.12, y = y0 + (cy - y0) * 0.12;
      s += dot(x, y - 10, 12) + dot(x + 26, y + 10, 12) + dot(x - 24, y + 12, 12);
    }
  } else if (kind === "poles") {
    for (const [dx, dy] of [[0, 0], [-30, 14], [30, 14], [0, 30], [-60, 32], [60, 32]]) {
      s += dot(cx + dx, cy - R + 40 + dy, 12) + dot(cx + dx, cy + R - 40 - dy, 12);
    }
  } else if (kind === "everywhere") {
    const rand = rng(9);
    for (let gy = -R; gy <= R; gy += 78) {
      for (let gx = -R; gx <= R; gx += 78) {
        const x = cx + gx + (rand() - 0.5) * 30 + ((gy / 78) % 2 ? 39 : 0), y = cy + gy + (rand() - 0.5) * 30;
        if (Math.hypot(x - cx, y - cy) > R * 0.88) continue;
        s += dot(x, y, 11);
      }
    }
  }
  return docLight(W, H, s, { seed: 3 });
}

// ---------------------------------------------------------------------------
// q2: khối mặt cắt nhìn chéo từ trên (mặt trước = mặt cắt, mặt trên = bề mặt, mặt bên phải).
const BX = { x0: 70, y0: 500, fw: 560, fh: 420, dx: 150, dy: -300 };
function blockScene(kind) {
  const { W, H } = P45;
  const { x0, y0, fw, fh, dx, dy } = BX;
  const tx = fw * 0.46;
  const topM = (xf, u) => [x0 + xf + dx * u, y0 + dy * u]; // mặt trên: (xf, u) → màn hình
  const topMat = `matrix(1 0 ${dx} ${dy} ${x0} ${y0})`;
  const sideMat = `matrix(${dx} ${dy} 0 1 ${x0 + fw} ${y0})`;
  let s = "";
  // bóng khối
  s += gD(pD(poly([[x0, y0], topM(0, 1), topM(fw, 1), [x0 + fw + dx, y0 + dy + fh], [x0 + fw, y0 + fh], [x0, y0 + fh]]), "#D9CBAE"), "paperE");
  // mặt trước
  const id = uid("blk");
  let front;
  const sOpt = { wy: 2, fy: fh * 0.13, ly: 2, tx, tO: fh * 0.06, tL: fh * 0.08, tC: fh * 0.11, bend: fw * 0.2, dip: 34, seed: 6 };
  if (kind === "under") front = subduction(fw, fh, sOpt).svg;
  else if (kind === "apart") {
    front = subduction(fw, fh, { ...sOpt, mode: "apart" }).svg;
    // gờ núi ngầm thấp trên khe
    front += gD(pD(`M${r2(tx - 70)} ${r2(sOpt.fy + 4)} Q${r2(tx)} ${r2(sOpt.fy - 36)} ${r2(tx + 70)} ${r2(sOpt.fy + 4)} Z`, LY.ocean.face), "paperFlat");
  } else {
    // hai mảng đất (past) hoặc một mảng liền (still): mặt cắt đất phẳng
    const yy = 4, tc = fh * 0.11, tl = fh * 0.08;
    front = mantleBand(-10, fw + 10, yy + tc + tl - 6, fh + 10, { cells: 0, seed: 7 });
    if (kind === "past") front += plate(-10, tx - 3, yy, { tc, tl, crust: "crust", seed: 3 }) + plate(tx + 3, fw + 10, yy, { tc, tl, crust: "crust", seed: 5 });
    else front += plate(-10, fw + 10, yy, { tc, tl, crust: "crust", seed: 3 });
    front += gD(rect(-10, yy - 4, fw + 20, 10, SC.grass), "paperCut");
  }
  s += `<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${fw}" height="${fh}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})"><g transform="translate(${x0} ${y0})">${rect(-10, -10, fw + 20, fh + 20, LY.mantle.face)}${front}</g></g>`;
  // mặt bên phải (đất liền nhìn nghiêng): nhạt hơn
  const sc = (c) => mix(c, "#3A2A1E", 0.18);
  const sideRight = kind === "apart" || kind === "under" ? "crust" : "crust";
  let side = rect(0, 0, 1, fh * 0.11, sc(LY[sideRight].face)) + rect(0, fh * 0.11, 1, fh * 0.08, sc(LY.litho.face)) + rect(0, fh * 0.19, 1, fh, sc(LY.mantle.face));
  side += rect(0, -4, 1, 8, sc(SC.grass));
  s += gD(`<g transform="${sideMat}">${side}</g>`, "paperFlat");
  // mặt trên
  let top = "";
  const G = SC.grass, Gt = SC.grassTop;
  if (kind === "under") {
    top += rect(0, 0, tx, 1, LY.sea.face) + rect(tx, 0, fw - tx, 1, G) + rect(tx - 14, 0, 26, 1, "#2A3A44") + rect(tx + 12, 0, 40, 1, LY.crust.face);
  } else if (kind === "apart") {
    top += rect(0, 0, tx - 40, 1, LY.sea.face) + rect(tx - 40, 0, 80, 1, LY.sea.deep) + rect(tx - 12, 0, 24, 1, LY.magma.face) + rect(tx + 40, 0, 40, 1, LY.crust.face) + rect(tx + 80, 0, fw - tx - 80, 1, G);
  } else if (kind === "past") {
    top += rect(0, 0, tx - 3, 1, G) + rect(tx + 3, 0, fw - tx - 3, 1, mix(G, "#E6D9B0", 0.12)) + rect(tx - 4, 0, 8, 1, "#5B4A36");
  } else {
    top += rect(0, 0, fw, 1, G);
  }
  s += gD(`<g transform="${topMat}">${top}</g>`, "paperFlat");
  // vật trên mặt trên (vẽ theo toạ độ màn hình)
  if (kind === "past") {
    // hàng cây: bên trái ở u = 0.62, bên phải lệch ra sau u = 0.3
    for (const [xf, u] of [[60, 0.62], [150, 0.62], [235, 0.62], [tx + 50, 0.3], [tx + 140, 0.3], [tx + 225, 0.3]]) {
      const [x, y] = topM(xf, u);
      s += leafyTree(x, y + 4, 120, Math.round(xf) % 9);
    }
  } else if (kind === "still") {
    let hills = "", hi = "";
    for (const [xf, u, w, h] of [[150, 0.55, 170, 60], [380, 0.35, 210, 74], [520, 0.75, 150, 50]]) {
      const [x, y] = topM(xf, u);
      hills += pD(`M${r2(x - w / 2)} ${r2(y)} Q${r2(x)} ${r2(y - h * 2)} ${r2(x + w / 2)} ${r2(y)} Z`, SC.grassDeep);
      hi += pD(`M${r2(x - w / 2 + 10)} ${r2(y - 2)} Q${r2(x - 10)} ${r2(y - h * 1.9)} ${r2(x + w / 2 - 30)} ${r2(y - 2)} Z`, Gt);
    }
    s += gD(hills, "paperFlat") + gD(hi, "paperCut");
  } else if (kind === "under") {
    // vài nón nhỏ trên đất liền
    for (const [xf, u] of [[tx + 150, 0.7], [tx + 210, 0.35]]) {
      const [x, y] = topM(xf, u);
      s += cone(x, y + 8, 46);
    }
  }
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// q3: thẻ từ vuông (cùng kiểu thẻ q2_ridge bài 2: tràn khung).
// SK-136 (designer 08/12): thẻ q3_hill, đồi tròn phủ cỏ, một cây nhỏ trên đỉnh; cùng bầu trời và đồi xa với valleyCard.
function hillCard() {
  const { W, H } = SQ;
  let s = skyBand(W, H * 0.6, SC.sky) + dayCloud(W * 0.72, 150, 150, 4);
  s += gD(pD(`M-10 ${H * 0.58} Q${W * 0.25} ${H * 0.46} ${W * 0.5} ${H * 0.56} Q${W * 0.78} ${H * 0.48} ${W + 10} ${H * 0.57} L${W + 10} ${H} L-10 ${H} Z`, "#8FAE6A"), "paperFlat");
  const hill = `M-10 ${H * 0.9} C${W * 0.06} ${H * 0.88} ${W * 0.1} ${H * 0.4} ${W * 0.5} ${H * 0.36} C${W * 0.9} ${H * 0.4} ${W * 0.94} ${H * 0.88} ${W + 10} ${H * 0.9} L${W + 10} ${H + 10} L-10 ${H + 10} Z`;
  s += gD(pD(hill, SC.grassDeep), "paperE") + gD(`<g transform="translate(-4 10)">${pD(hill, SC.grass)}</g>`, "paperCut");
  const front = `M-10 ${H * 0.93} Q${W * 0.3} ${H * 0.82} ${W * 0.6} ${H * 0.9} Q${W * 0.85} ${H * 0.95} ${W + 10} ${H * 0.88} L${W + 10} ${H + 10} L-10 ${H + 10} Z`;
  s += gD(pD(front, "#4E7A35"), "paperE") + gD(`<g transform="translate(0 8)">${pD(front, "#6F9A45")}</g>`, "paperCut");
  s += leafyTree(W * 0.5, H * 0.4, 120, 5);
  return docLight(W, H, s, { seed: 6 });
}
function valleyCard() {
  const { W, H } = SQ;
  let s = skyBand(W, H * 0.6, SC.sky) + dayCloud(W * 0.72, 150, 150, 4);
  // dãy đồi xa
  s += gD(pD(`M-10 ${H * 0.5} Q${W * 0.3} ${H * 0.36} ${W * 0.55} ${H * 0.48} Q${W * 0.8} ${H * 0.38} ${W + 10} ${H * 0.46} L${W + 10} ${H} L-10 ${H} Z`, "#8FAE6A"), "paperFlat");
  // hai sườn đồi gần đổ xuống đáy thung lũng
  const left = `M-10 ${H * 0.42} Q${W * 0.18} ${H * 0.44} ${W * 0.32} ${H * 0.66} Q${W * 0.42} ${H * 0.82} ${W * 0.5} ${H * 0.86} L${W * 0.5} ${H + 10} L-10 ${H + 10} Z`;
  const right = `M${W + 10} ${H * 0.5} Q${W * 0.8} ${H * 0.5} ${W * 0.68} ${H * 0.68} Q${W * 0.6} ${H * 0.82} ${W * 0.5} ${H * 0.86} L${W * 0.5} ${H + 10} L${W + 10} ${H + 10} Z`;
  s += gD(pD(left, SC.grassDeep), "paperE") + gD(`<g transform="translate(-6 10)">${pD(left, SC.grass)}</g>`, "paperCut");
  s += gD(pD(right, "#4E7A35"), "paperE") + gD(`<g transform="translate(6 12)">${pD(right, "#6F9A45")}</g>`, "paperCut");
  // sông ở đáy
  const river = `M${W * 0.47} ${H * 0.84} Q${W * 0.56} ${H * 0.9} ${W * 0.42} ${H + 10} L${W * 0.62} ${H + 10} Q${W * 0.64} ${H * 0.9} ${W * 0.53} ${H * 0.84} Z`;
  s += gD(pD(river, LY.sea.deep), "paperFlat") + gD(`<g transform="translate(0 6) scale(1 1)">${pD(`M${W * 0.49} ${H * 0.86} Q${W * 0.56} ${H * 0.91} ${W * 0.48} ${H + 10} L${W * 0.56} ${H + 10} Q${W * 0.6} ${H * 0.91} ${W * 0.52} ${H * 0.86} Z`, LY.sea.face)}</g>`, "paperCut");
  s += leafyTree(W * 0.14, H * 0.5, 150, 3) + leafyTree(W * 0.86, H * 0.56, 130, 6);
  return docLight(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// q5: cùng mặt cắt phía trên mặt đất (biển, rãnh, đất liền có hàng núi lửa nhỏ); bên dưới khác nhau.
function q5(kind) {
  const { W, H } = P45;
  const opt = { wy: H * 0.26, fy: H * 0.36, ly: H * 0.26, tx: W * 0.36, bend: W * 0.2, dip: 36, tO: H * 0.045, tL: H * 0.06, tC: H * 0.1, volcanoes: [W * 0.68, W * 0.88], volcanoH: H * 0.09, drops: kind === "sinking", seed: 6 };
  const sub = subduction(W, H, opt);
  let s = sub.svg;
  if (kind !== "sinking") {
    const { tx, coastX } = sub.geo;
    const S = (x) => (x <= tx ? sub.slabTop(x) : sub.contTop(x));
    const pts = [];
    for (let x = -10; x <= W + 10; x += 5) pts.push([x, S(x) + 2]);
    // phần đất dưới đáy biển phía trái rãnh: theo đáy biển
    const id = uid("under");
    let u = mantleBand(-10, W + 10, H * 0.52, H + 10, { cells: 0, seed: 9 });
    const crust = (x) => S(x) + (x <= tx ? opt.tO : opt.tC);
    u += gD(pD(bandBetween(-10, W + 10, (x) => S(x), (x) => Math.max(crust(x) + opt.tL, H * 0.52 + 8), 5), LY.litho.face), "paperFlat");
    if (kind === "apart") {
      const gx = coastX - 10, gap = W * 0.05;
      const cl = (x) => S(x) + (x <= tx ? opt.tO : opt.tC);
      u = mantleBand(-10, W + 10, H * 0.5, H + 10, { cells: 0, seed: 9 });
      u += gD(pD(bandBetween(-10, gx - gap, S, (x) => cl(x) + opt.tL, 5), LY.litho.deep), "paperE") + gD(pD(bandBetween(-10, gx - gap, S, cl, 5), LY.ocean.face), "paperFlat");
      u += gD(pD(bandBetween(gx + gap, W + 10, S, (x) => cl(x) + opt.tL, 5), LY.litho.deep), "paperE") + gD(pD(bandBetween(gx + gap, W + 10, S, cl, 5), LY.crust.face), "paperFlat");
      u += gD(pD(poly([[gx - gap * 0.8, H + 10], [gx + gap * 0.8, H + 10], [gx + gap * 0.45, S(gx) + 4], [gx - gap * 0.45, S(gx) + 4]]), LY.magma.deep), "paperFlat");
      u += gD(pD(poly([[gx - gap * 0.4, H + 10], [gx + gap * 0.4, H + 10], [gx + gap * 0.2, S(gx) + 10], [gx - gap * 0.2, S(gx) + 10]]), LY.magma.light), "paperCut");
    } else {
      u += gD(pD(bandBetween(-10, W + 10, S, crust, 5), LY.crust.deep), "paperFlat") + gD(pD(bandBetween(-10, tx, (x) => S(x) + 3, (x) => crust(x) - 3, 5), LY.ocean.face), "paperCut");
      u += gD(pD(bandBetween(tx, W + 10, (x) => S(x) + 3, (x) => crust(x) - 3, 5), LY.crust.face), "paperCut");
      if (kind === "seawater") {
        // dải nước thấm từ đáy biển xuống chân núi lửa
        let d = "";
        for (const [k, w] of [[0, 18], [1, 14], [2, 12]]) {
          const y0 = S(tx - 40) + 20 + k * 46;
          const pathPts = (o) => Array.from({ length: 30 }, (_, i) => {
            const t = i / 29, x = tx - 60 + t * (W * 0.62), y = y0 + t * 90 + Math.sin(t * 9 + k) * 12;
            return [x, y + o];
          });
          d += pD(poly([...pathPts(-w / 2), ...pathPts(w / 2).reverse()]), LY.sea.face);
        }
        u += gD(d, "paperFlat");
      } else if (kind === "dug") {
        // đống đất đá như bị xúc từ rãnh đổ về phía núi lửa
        const rand = rng(12);
        const RB = { face: "#9B8673", deep: "#77624F", light: "#B7A28E" };
        // đống hình gò: hàng dưới rộng, hàng trên hẹp dần, từ cạnh rãnh lan về phía núi lửa
        const x0 = tx + 30, x1 = W * 0.78;
        for (let row = 0; row < 4; row++) {
          const n = 9 - row * 2, y = S(x1) + opt.tC + opt.tL * 1.6 - row * 34;
          for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n, x = x0 + (x1 - x0) * (row * 0.1 + t * (1 - row * 0.2)) + (rand() - 0.5) * 10;
            u += rockChunk(x, y + (rand() - 0.5) * 8, 30 + rand() * 10, 22 + rand() * 6, RB, { seed: 30 + row * 10 + i, sharp: true, n: 6 });
          }
        }
      }
    }
    s += `<defs><clipPath id="${id}">${pD(poly([...pts, [W + 10, H + 10], [-10, H + 10]]))}</clipPath></defs><g clip-path="url(#${id})">${u}</g>`;
    // vẽ lại núi lửa phía trên mặt đất (cùng cảnh)
    for (const vx of opt.volcanoes) s += volcano(vx, sub.contTop(vx) + 4, opt.volcanoH * 1.7, opt.volcanoH, { seed: 6 + Math.round(vx) });
  }
  return docLight(W, H, s, { seed: 7 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): hai khung cạnh nhau: móng ngựa núi lửa thu nhỏ, mặt cắt mép biển có một núi lửa.
function openQ() {
  const { W, H } = R52;
  const pw = 470, ph = 350, py = (H - ph) / 2, xs = [W / 2 - pw - 12, W / 2 + 12];
  let s = "";
  xs.forEach((px, i) => {
    const id = uid("pan");
    s += gD(rect(px, py, pw, ph, T.giay_lom, ' rx="14"'), "paperLift");
    let inner;
    if (i === 0) {
      const k = pw / R32.W;
      inner = rect(px, py, pw, ph, K.bgCream) + `<g transform="translate(${r2(px)} ${r2(py + (ph - R32.H * k) / 2)}) scale(${r2(k)})">${ringBody(R32.W, R32.H, { coneS: 40 })}</g>`;
    } else {
      inner = `<g transform="translate(${r2(px)} ${r2(py)})">${subduction(pw, ph, { wy: ph * 0.3, fy: ph * 0.44, ly: ph * 0.26, tx: pw * 0.42, volcanoes: [pw * 0.76], volcanoH: ph * 0.16, seed: 6 }).svg}</g>`;
    }
    s += `<defs><clipPath id="${id}"><rect x="${r2(px + 8)}" y="${r2(py + 8)}" width="${pw - 16}" height="${ph - 16}" rx="10"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  });
  return docLight(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.w1.w1_magma`, () => w1("chamber")],
  [`${L}.w1.w1_lava`, () => w1("lava")],
  [`${L}.w1.w1_ash`, () => w1("ash")],
  [`${L}.w1.w1_sand`, () => w1("sand")],
  [`${L}.vocab.magma`, magmaVocab],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_ocean`, () => think("ocean")],
  [`${L}.learn.read.read_think_land`, () => think("land")],
  [`${L}.learn.read.read_think_stop`, () => think("stop")],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.arrange.background_image`, background],
  ...["volcano", "chamber", "melting", "slab", "deep"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrangeCard(k)]),
  ...["boundaries", "middle", "poles", "everywhere"].map((k) => [`${L}.q1.q1_${k}`, () => q1(k)]),
  ...["under", "apart", "past", "still"].map((k) => [`${L}.q2.q2_${k}`, () => blockScene(k)]),
  [`${L}.q3.q3_hill`, hillCard],
  [`${L}.q3.q3_valley`, valleyCard],
  ...["sinking", "seawater", "apart", "dug"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openQ],
], "sk104-4");
