// SK-104 (designer 1, 03/12, lượt 7): hình giấy cắt bài 3 "Núi mọc lên thế nào?"
// (content/scientist/trai-dat-chuyen-dong/03-nui-moc-len-the-nao.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai3.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, T, C, K, LY, SC, SED, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob,
  sedLayers, foldSine, plate, shell, roundWin, card, ghost, leafyTree, dayCloud, bandBetween, wobble, seaBand, skyBand,
  globePlates, sunSky, run,
} from "./kit14.mjs";
import { woodTop } from "../he-mat-troi-va-trong-luc/scene.mjs";

const L = "nui-moc-len-the-nao";
const BASE = { face: "#7C7268", deep: "#62594F" }; // đá nền dưới các lớp trầm tích
const BLOCK = { face: "#8C8A86", deep: "#6E6C68", light: "#A7A5A0" }; // khối mảng xám (thẻ Chơi)

/** Tuyết trên mọi đỉnh của đường topF thấp hơn ngưỡng thr (y nhỏ = cao). */
function snowOn(topF, x0, x1, thr, seed = 3) {
  const rand = rng(seed);
  let segs = [], cur = null;
  for (let x = x0; x <= x1; x += 4) {
    const y = topF(x);
    if (y < thr) { if (!cur) cur = []; cur.push([x, y]); }
    else if (cur) { segs.push(cur); cur = null; }
  }
  if (cur) segs.push(cur);
  let d = "";
  for (const sgm of segs) {
    if (sgm.length < 3) continue;
    const a = sgm[0][0], b = sgm[sgm.length - 1][0], bottom = [];
    const n = Math.max(2, Math.round((b - a) / 22));
    for (let i = n; i >= 0; i--) bottom.push([a + ((b - a) * i) / n, thr + (i % 2 ? 10 + rand() * 10 : -2)]);
    d += poly([...sgm.map(([x, y]) => [x, y - 1]), ...bottom]);
  }
  return d ? gD(pD(d, SC.snow), "paperFlat") : "";
}
/** Hàm uốn: tổng các đỉnh nhọn (dạng mũ) tại xs với cao hs, nửa rộng ws (âm = nâng lên). */
const peaksF = (xs, hs, ws, p = 1.2) => (x) => {
  let y = 0;
  xs.forEach((px, i) => { const u = Math.abs(x - px) / ws[i]; if (u < 1) y = Math.min(y, -hs[i] * Math.pow(1 - u, p)); });
  return y;
};
/** Chồng lớp trầm tích + đá nền dưới cùng; trả về { svg, topF }. */
function folded(x0, x1, yBase, fold, { thick = [30, 30, 30, 30], seed = 11 } = {}) {
  const a = sedLayers(x0, x1, yBase, { thick, fold, seed });
  const base = gD(pD(bandBetween(x0, x1, (x) => yBase + fold(x) - 2, () => yBase + 400), BASE.deep), "paperFlat") + gD(pD(bandBetween(x0, x1, (x) => yBase + fold(x) + 6, () => yBase + 400), BASE.face), "paperCut");
  return { svg: base + a.svg, topF: a.topF };
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ: khung tròn, cùng bộ lớp đá.
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    const x0 = cx - r - 10, x1 = cx + r + 10;
    let s = rect(x0, cy - r - 10, 2 * r + 20, 2 * r + 20, SC.sky);
    const yb = cy + r * 0.62;
    if (kind === "flat") {
      s += folded(x0, x1, yb, () => 0).svg;
    } else {
      const f = peaksF([cx - 120, cx + 20, cx + 150], [170, 230, 150], [130, 140, 120]);
      const sink = kind === "sink" ? 130 : 0;
      if (sink) s += rect(x0, cy - r * 0.15, 2 * r + 20, 2 * r, LY.sea.face) + gD(rect(x0, cy - r * 0.15, 2 * r + 20, 12, LY.sea.light, ' opacity="0.7"'), "paperCut");
      const a = folded(x0, x1, yb + sink, f);
      s += a.svg;
      if (!sink) s += snowOn(a.topF, x0, x1, yb - 120 - 120 + 30);
      if (sink) s += `<g opacity="0.45">${rect(x0, cy - r * 0.15, 2 * r + 20, 2 * r, LY.sea.face)}</g>`;
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Đoạn 3: hai khối lục địa xô vào nhau, lớp đá giữa uốn nếp, nhô thành dãy đỉnh nhọn có tuyết, vỏ sò gần đỉnh.
function readP3() {
  const { W, H } = R32;
  let s = skyBand(W, H, SC.sky) + dayCloud(W * 0.15, 90, 130, 5);
  const yb = H * 0.78;
  const f = peaksF([W * 0.36, W * 0.5, W * 0.63], [230, 300, 210], [150, 170, 140], 1.1);
  // hai khối lục địa ở hai mép (vỏ nâu đất trên lớp cứng), xô vào giữa
  s += plate(-10, W * 0.24, H * 0.6, { tc: 70, tl: 90, crust: "crust", seed: 3, grassTop: true });
  s += plate(W * 0.76, W + 10, H * 0.6, { tc: 70, tl: 90, crust: "crust", seed: 7, grassTop: true });
  s += gD(rect(-10, H * 0.6 + 150, W + 20, H, BASE.face), "paperFlat");
  const a = folded(W * 0.2, W * 0.8, yb, f, { thick: [36, 36, 36, 36] });
  s += a.svg + snowOn(a.topF, W * 0.2, W * 0.8, yb - 144 - 150);
  // vỏ sò trong lớp kem gần đỉnh
  s += shell(W * 0.455, a.topF(W * 0.455) + 22, 34, { rot: -12 }) + shell(W * 0.545, a.topF(W * 0.545) + 22, 30, { rot: 10 });
  return docLight(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi: năm mức ép, cùng bộ lớp, cùng hai khối xám, cùng đường đáy.
const STAGES = {
  flat: { gap: 0.36, fold: () => () => 0 },
  ripple: { gap: 0.32, fold: (W) => foldSine(26, 210, { xc: W / 2, span: W * 0.34 }) },
  tight: { gap: 0.27, fold: (W) => (x) => 90 * Math.abs(Math.sin(((x - W / 2) / (W * 0.27)) * Math.PI * 1.75)) * Math.max(0, 1 - Math.abs(x - W / 2) / (W * 0.27)) ** 0.2 },
  hills: { gap: 0.22, fold: (W) => (x) => { const t = ((x - (W / 2 - W * 0.22)) / (W * 0.44)) * Math.PI * 3; const e = Math.max(0, 1 - Math.abs(x - W / 2) / (W * 0.22)) ** 0.15; return -(40 + 110 * Math.abs(Math.sin(t)) ** 0.6) * e; } },
  peaks: { gap: 0.17, fold: (W) => peaksF([W * 0.41, W * 0.51, W * 0.6], [300, 380, 280], [110, 120, 100], 1.15) },
};
function arrange(kind) {
  const { W, H } = SQ;
  const st = STAGES[kind];
  const groundY = H * 0.56; // đường mặt đất (đỉnh lớp trên khi phẳng)
  const yb = groundY + 240;
  const half = W * st.gap;
  let s = "";
  const f = st.fold(W);
  const a = folded(W / 2 - half - 10, W / 2 + half + 10, yb, f, { thick: [60, 60, 60, 60] });
  s += a.svg;
  if (kind === "hills") {
    // cỏ xanh trên mặt các đồi
    s += gD(pD(bandBetween(W / 2 - half, W / 2 + half, (x) => a.topF(x) - 6, (x) => a.topF(x) + 10, 4), SC.grass), "paperCut");
  }
  if (kind === "peaks") s += snowOn(a.topF, W / 2 - half, W / 2 + half, groundY - 260);
  // hai khối mảng xám ở hai mép, cùng đường đáy, xích dần vào giữa
  const blk = (x0, x1) => gD(rect(x0, groundY - 10, x1 - x0, H - groundY + 20, BLOCK.deep)) + gD(rect(x0 + 6, groundY - 4, x1 - x0 - 12, H - groundY + 20, BLOCK.face), "paperFlat") + gD(rect(x0 + 20, groundY + 40, x1 - x0 - 40, 12, BLOCK.light, ' rx="6"') + rect(x0 + 20, groundY + 120, x1 - x0 - 40, 12, BLOCK.light, ' rx="6"'), "paperCut");
  s += blk(-10, W / 2 - half) + blk(W / 2 + half, W + 10);
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Thí nghiệm "Núi bằng khăn giấy".
const BOOK_BLUE = ["#3E6FA8", "#2C5684"], BOOK_RED = [T.do_son, "#6E2216"];
/** Cảnh nhìn ngang ngay mép bàn: tường kem, mặt bàn gỗ (mép trước), trả về y mặt bàn. */
function sideTable(W, H) {
  const ty = H * 0.68;
  let s = rect(-5, -5, W + 10, ty + 5, "#EFE3C8");
  s += gD(rect(-10, ty, W + 20, 26, C.woodLight)) + gD(rect(-10, ty + 26, W + 20, H - ty, C.wood), "paperFlat");
  s += gD(rect(-10, ty + 60, W + 20, 5, C.woodDeep) + rect(-10, ty + 110, W + 20, 5, C.woodDeep), "paperCut");
  return { s, ty };
}
/** Quyển sách đứng nhìn ngang (bìa trơn, mép trang kem ở trên). x = giữa, w = dày, h = cao, rot quanh chân. */
function standBook(x, ty, w, h, col, rot = 0) {
  const tf = ` transform="rotate(${rot} ${x} ${ty})"`;
  return gD(`<g${tf}>${rect(x - w / 2, ty - h, w, h, col[1], ' rx="4"')}</g>`) + gD(`<g${tf}>${rect(x - w / 2 + 5, ty - h + 4, w - 10, h - 8, col[0], ' rx="3"')}${rect(x - w / 2 + 6, ty - h + 4, w - 12, 10, "#F4EEDF")}</g>`, "paperFlat");
}
/** Chồng bốn khăn giấy nhìn ngang, uốn theo hàm f(x) (âm = lên), từ x0 tới x1, đáy ở ty. */
function towels(x0, x1, ty, f = () => 0) {
  const cols = ["#FBF8F1", "#ECE6DA", "#FBF8F1", "#E4DDD0"];
  let s = "";
  cols.forEach((c, i) => {
    const top = (x) => ty - (4 - i) * 11 + f(x), bot = (x) => ty - (3 - i) * 11 + f(x) + 1;
    s += pD(bandBetween(x0, x1, top, bot, 4), c);
  });
  return gD(s, "paperFlat");
}
function predict(kind) {
  const { W, H } = R32;
  let { s, ty } = sideTable(W, H);
  const cx = W / 2;
  if (kind === "folds") {
    s += standBook(cx - 250, ty, 90, 230, BOOK_BLUE) + standBook(cx + 250, ty, 90, 230, BOOK_RED);
    s += towels(cx - 204, cx + 204, ty, (x) => -Math.abs(80 * Math.sin(((x - (cx - 204)) / 408) * Math.PI * 3)));
  } else if (kind === "flat") {
    s += standBook(cx - 200, ty, 90, 230, BOOK_BLUE) + standBook(cx + 200, ty, 90, 230, BOOK_RED);
    s += towels(cx - 154, cx + 154, ty);
  } else {
    // khăn giấy chìa ra ngoài mép phải bàn, rủ xuống; một quyển nằm nghiêng
    s += standBook(cx - 250, ty, 90, 230, BOOK_BLUE);
    s += towels(cx - 204, W + 20, ty, (x) => (x > W * 0.86 ? (x - W * 0.86) * 1.6 : 0));
    s += standBook(cx + 170, ty, 90, 230, BOOK_RED, 62);
  }
  return docLight(W, H, s, { seed: 6 });
}
/** Bước 1, 2: nhìn chéo từ trên xuống mặt bàn; chồng khăn giấy (bốn tấm lệch nhẹ); books = sách dựng hai đầu. */
function stepTop(books) {
  const { W, H } = R85;
  let s = woodTop(W, H, { base: C.woodLight, deep: C.wood, light: "#D9AE7E", plank: 210 });
  const cx = W / 2, cy = H / 2 + 20, w = 460, d = 220, sk = 90;
  const sheetP = (dx, dy) => poly([[cx - w / 2 + sk + dx, cy - d / 2 + dy], [cx + w / 2 + sk + dx, cy - d / 2 + dy], [cx + w / 2 - sk + dx, cy + d / 2 + dy], [cx - w / 2 - sk + dx, cy + d / 2 + dy]]);
  [[12, 18, "#E4DDD0"], [8, 12, "#FBF8F1"], [4, 6, "#ECE6DA"], [0, 0, "#FBF8F1"]].forEach(([dx, dy, c]) => (s += gD(pD(sheetP(dx, dy), c), dx === 12 ? "paperE" : "paperFlat")));
  if (books) {
    // hai quyển sách dựng đứng áp hai đầu ngắn: mặt bìa (hình bình hành đứng) + gáy
    const book = (x, col, flip) => {
      const bw = 56, bh = 200;
      const top = [[x - sk, cy + d / 2], [x + sk, cy - d / 2]];
      const face = poly([[top[0][0], top[0][1]], [top[1][0], top[1][1]], [top[1][0], top[1][1] - bh], [top[0][0], top[0][1] - bh]]);
      const side = poly([[top[0][0], top[0][1]], [top[0][0] + flip * bw, top[0][1]], [top[0][0] + flip * bw, top[0][1] - bh], [top[0][0], top[0][1] - bh]]);
      const lid = poly([[top[0][0], top[0][1] - bh], [top[1][0], top[1][1] - bh], [top[1][0] + flip * bw, top[1][1] - bh], [top[0][0] + flip * bw, top[0][1] - bh]]);
      return gD(pD(side, col[1])) + gD(pD(face, col[0]), "paperFlat") + gD(pD(lid, "#F4EEDF"), "paperCut");
    };
    s += book(cx - w / 2 - 8, BOOK_BLUE, -1) + book(cx + w / 2 + 8, BOOK_RED, 1);
  }
  return docLight(W, H, s, { seed: 7 });
}
/** Bước 3, 4: nhìn ngang; sách đỏ (có hai bản mờ khi vừa trượt), phần giữa che bằng mảng giấy kem trơn, chấm đỏ son chỗ mắt nhìn. */
function stepSide(kind) {
  const { W, H } = R85;
  let { s, ty } = sideTable(W, H);
  const cx = W / 2;
  const redX = kind === "s3" ? cx + 210 : cx + 150;
  s += standBook(cx - 250, ty, 90, 210, BOOK_BLUE);
  if (kind === "s3") s += ghost(standBook(redX + 80, ty, 90, 210, BOOK_RED), 0.2) + ghost(standBook(redX + 40, ty, 90, 210, BOOK_RED), 0.4);
  s += standBook(redX, ty, 90, 210, BOOK_RED);
  // mép khăn phẳng gần quyển xanh, phần giữa che bằng mảng giấy kem trơn
  s += towels(cx - 205, cx - 150, ty);
  s += gD(rect(cx - 160, ty - 150, redX - 45 - (cx - 160) - 6, 150, "#E9DFC6", ' rx="6"'), "paperLift");
  // chấm đỏ son ngang mặt bàn: chỗ mắt nhìn
  s += gD(cD(60, ty - 6, 18, T.do_son)) + gD(cD(56, ty - 10, 7, "#C8644D"), "paperCut");
  return docLight(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
// q2: bốn lựa chọn dọc, cùng sườn núi cắt lộ lớp trầm tích, vỏ sò gần đỉnh.
function slopeScene(W, H, { sea = 0.08, flood = false } = {}) {
  let s = skyBand(W, H, SC.sky);
  const yb = H * 0.92;
  const f = peaksF([W * 0.58], [H * 0.62], [W * 0.75], 1.05);
  const a = folded(-10, W + 10, yb, f, { thick: [56, 64, 56, 56] });
  // biển mờ dưới chân núi "như ký ức"
  const snowY = yb - 232 - H * 0.62 + 120;
  s += a.svg + snowOn(a.topF, -10, W + 10, snowY);
  if (!flood && sea) s += `<g opacity="0.5">${seaBand(-10, W + 10, H * 0.88, H + 10, { seed: 4, waves: 4 })}</g>`;
  // vỏ sò trong lớp trên cùng, ngay dưới mép tuyết
  const xs = [];
  for (let x = W * 0.58; x > 0 && xs.length < 2; x -= 4) if (a.topF(x) > snowY + 90) { xs.push(x - 10); x -= 90; }
  for (let x = W * 0.58; x < W && xs.length < 3; x += 4) if (a.topF(x) > snowY + 110) { xs.push(x + 10); break; }
  const shells = xs.map((x) => [x, a.topF(x) + 56 + 30]);
  return { s, topF: a.topF, shells };
}
function q2(kind) {
  const { W, H } = P45;
  let { s, topF, shells } = slopeScene(W, H, { sea: kind === "flood" ? 0 : 0.08 });
  for (const [x, y] of shells) s += shell(x, y, 50, { rot: (x % 30) - 15 });
  if (kind === "flood") {
    s += `<g opacity="0.82">${seaBand(-10, W + 10, H * 0.24, H + 10, { seed: 6, waves: 8 })}</g>`;
  } else if (kind === "birds") {
    const bx = W * 0.3, by = H * 0.22;
    s += gD(pD(`M${bx - 70} ${by - 10} Q${bx - 30} ${by - 50} ${bx} ${by} Q${bx + 30} ${by - 50} ${bx + 70} ${by - 10} Q${bx + 30} ${by - 20} ${bx} ${by + 14} Q${bx - 30} ${by - 20} ${bx - 70} ${by - 10} Z`, "#8A6A48"));
    s += gD(ell(bx, by + 6, 22, 14, "#6B4F33"), "paperFlat") + shell(bx + 6, by + 36, 22, { rot: 8 });
  } else if (kind === "climbers") {
    const x = W * 0.6, y = topF(W * 0.6) + 50;
    s += gD(rect(x - 46, y - 60, 92, 110, "#E07B39", ' rx="22"')) + gD(rect(x - 34, y - 30, 68, 40, "#C4612A", ' rx="10"') + rect(x - 40, y - 70, 80, 26, "#F09A55", ' rx="12"'), "paperFlat");
    s += shell(x + 70, y + 40, 22, { rot: 30 }) + shell(x + 100, y + 70, 20, { rot: -20 });
  }
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// q4 (thẻ xếp vuông): hành trình vỏ sò.
function q4(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "sea") {
    s += rect(-5, -5, W + 10, H + 10, LY.sea.face) + gD(rect(-5, -5, W + 10, 150, LY.sea.light, ' opacity="0.5"'), "paperCut");
    s += gD(pD(bandBetween(-10, W + 10, (x) => H * 0.72 + Math.sin(x / 120) * 14, () => H + 10), SC.sandDeep)) + gD(pD(bandBetween(-10, W + 10, (x) => H * 0.74 + Math.sin(x / 120) * 14, () => H + 10), SC.sand), "paperFlat");
    s += shell(W / 2, H * 0.7, 150, { rot: -8 });
  } else if (kind === "buried") {
    s += rect(-5, -5, W + 10, H + 10, LY.sea.face);
    const a = sedLayers(-10, W + 10, H + 4, { thick: [150, 150, 150, 260] });
    s += a.svg + shell(W / 2, H - 130, 150, { rot: -8 });
  } else if (kind === "pushed") {
    s += rect(-5, -5, W + 10, H + 10, SC.sky);
    const f = peaksF([W * 0.5], [H * 0.55], [W * 0.62], 1.0);
    const a = folded(-10, W + 10, H * 0.98, f, { thick: [80, 80, 80, 80] });
    s += a.svg + snowOn(a.topF, -10, W + 10, H * 0.2);
    s += shell(W / 2, H * 0.72, 120, { rot: -8 });
  } else {
    // sườn núi tuyết, giọt mưa, mặt đá mòn để lộ vỏ sò
    s += rect(-5, -5, W + 10, H + 10, SC.sky);
    const top = (x) => H * 0.18 + x * 0.55;
    s += gD(pD(bandBetween(-10, W + 10, top, () => H + 10, 6), SED[0].deep)) + gD(pD(bandBetween(-10, W + 10, (x) => top(x) + 10, () => H + 10, 6), SED[0].face), "paperFlat");
    s += gD(pD(bandBetween(-10, W + 10, (x) => top(x) + 200, () => H + 10, 6), SED[1].face), "paperCut");
    s += gD(pD(bandBetween(-10, W * 0.4, top, (x) => top(x) + 34, 6), SC.snow), "paperFlat");
    s += shell(W * 0.55, top(W * 0.55) + 70, 150, { rot: 24 });
    let d = "";
    for (const [x, y] of [[200, 160], [320, 110], [700, 170], [820, 120], [560, 90], [440, 200]]) d += pD(`M${x} ${y - 26} Q${x + 14} ${y} ${x} ${y + 12} Q${x - 14} ${y} ${x} ${y - 26} Z`, "#5E93B5");
    s += gD(d, "paperFlat");
  }
  return docLight(W, H, s, { seed: 4 });
}

// ---------------------------------------------------------------------------
// q5: bốn lựa chọn dọc, cùng hai ngọn núi: A nhọn có tuyết, B thấp tròn phủ rừng.
function q5(kind) {
  const { W, H } = P45;
  let s = skyBand(W, H, SC.sky);
  const gy = H * 0.8;
  if (kind === "sun") s += sunSky(W * 0.3, H * 0.13, 70, { rays: 12 });
  // A: nhọn có tuyết (trái)
  const ax = W * 0.3, ah = H * 0.52;
  const A = poly([[ax - 230, gy], [ax, gy - ah], [ax + 210, gy]]);
  s += gD(pD(A, "#7A7068")) + gD(pD(poly([[ax, gy - ah], [ax + 210, gy], [ax + 40, gy]]), "#665D56", ' opacity="0.6"'), "paperCut");
  s += gD(pD(poly([[ax, gy - ah], [ax + 62, gy - ah + 150], [ax + 30, gy - ah + 130], [ax + 4, gy - ah + 160], [ax - 28, gy - ah + 128], [ax - 66, gy - ah + 150]]), SC.snow), "paperFlat");
  // B: thấp, tròn, phủ rừng (phải)
  const bx = W * 0.72, bh = H * 0.24;
  const B = `M${bx - 230} ${gy} Q${bx} ${gy - bh * 2} ${bx + 240} ${gy} Z`;
  s += gD(pD(B, SC.grassDeep)) + gD(pD(`M${bx - 200} ${gy} Q${bx - 10} ${gy - bh * 1.8} ${bx + 200} ${gy} Z`, "#557A3E"), "paperFlat");
  let trees = "";
  for (let i = 0; i < 14; i++) {
    const t = (i + 0.5) / 14, x = bx - 190 + 380 * t, y = gy - (bh * 2 * 0.5) * (1 - Math.pow(2 * t - 1, 2)) * 0.95 + 18;
    trees += cD(x, y, 22, i % 2 ? "#4F7A38" : "#6F9A45");
  }
  s += gD(trees, "paperFlat");
  s += gD(rect(-10, gy - 4, W + 20, H - gy + 14, SC.grass)) + gD(rect(-10, gy + 30, W + 20, H, SC.grassDeep), "paperFlat");
  if (kind === "older") {
    let d = "";
    for (const [x, y] of [[bx - 90, gy - bh * 1.55], [bx - 20, gy - bh * 1.75], [bx + 60, gy - bh * 1.5], [bx + 10, gy - bh * 1.35], [bx - 60, gy - bh * 1.3]]) d += pD(`M${x} ${y - 22} Q${x + 12} ${y} ${x} ${y + 10} Q${x - 12} ${y} ${x} ${y - 22} Z`, "#5E93B5");
    s += gD(d, "paperFlat");
    s += gD(pD(`M${bx - 200} ${gy - bh * 2.05} Q${bx - 40} ${gy - bh * 2.3} ${bx + 160} ${gy - bh * 2.0} L${bx + 160} ${gy - bh * 1.92} Q${bx - 40} ${gy - bh * 2.2} ${bx - 200} ${gy - bh * 1.97} Z`, "#F3EAD6", ' opacity="0.9"'), "paperCut");
  } else if (kind === "younger") {
    const x = bx + 250, y = gy;
    s += gD(rect(x - 3, y - 50, 6, 50, "#4F7A38")) + gD(pD(`M${x} ${y - 40} Q${x - 40} ${y - 70} ${x - 50} ${y - 40} Q${x - 24} ${y - 30} ${x} ${y - 40} Z M${x} ${y - 46} Q${x + 36} ${y - 80} ${x + 48} ${y - 52} Q${x + 24} ${y - 38} ${x} ${y - 46} Z`, "#6F9A45"), "paperFlat");
  }
  return docLight(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): quả cầu chia mảng, dãy núi nhỏ dọc hai mép mảng.
function mountainMark(x, y, s) {
  return gD(pD(poly([[x - s * 0.7, y], [x, y - s], [x + s * 0.7, y]]), "#7F5E3C")) + gD(pD(poly([[x, y - s], [x + s * 0.24, y - s * 0.66], [x - s * 0.22, y - s * 0.68]]), SC.snow), "paperCut");
}
function openQ() {
  const { W, H } = R52;
  const cx = W / 2, cy = H / 2 + 4, R = 192;
  const g = globePlates(cx, cy, R, { seeds: [[-0.45, -0.2], [0.35, -0.35], [0.1, 0.45], [-0.3, 0.55], [0.7, 0.25]], gap: 6 });
  let s = g.svg;
  // chỉ hai mép mảng có núi: chọn các điểm mép gần đường giữa ô 0–1 và ô 1–2
  const marks = g.edges.filter(([x, y]) => (x > cx - 60 && y < cy + 20) || (y > cy + 10 && x < cx + 90 && x > cx - 140)).filter((_, i) => i % 2 === 0).slice(0, 5);
  for (const [x, y] of marks) s += mountainMark(x, y + 12, 34);
  return docLight(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_think_peaks`, () => think("peaks")],
  [`${L}.learn.read.read_think_sink`, () => think("sink")],
  [`${L}.learn.read.read_think_flat`, () => think("flat")],
  [`${L}.learn.read.read_p3`, readP3],
  ...Object.keys(STAGES).map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.experiment.exp.exp_pred_folds`, () => predict("folds")],
  [`${L}.experiment.exp.exp_pred_flat`, () => predict("flat")],
  [`${L}.experiment.exp.exp_pred_slide`, () => predict("slide")],
  [`${L}.experiment.exp.exp_s1`, () => stepTop(false)],
  [`${L}.experiment.exp.exp_s2`, () => stepTop(true)],
  [`${L}.experiment.exp.exp_s3`, () => stepSide("s3")],
  [`${L}.experiment.exp.exp_s4`, () => stepSide("s4")],
  [`${L}.q2.q2_lifted`, () => q2("lifted")],
  [`${L}.q2.q2_birds`, () => q2("birds")],
  [`${L}.q2.q2_flood`, () => q2("flood")],
  [`${L}.q2.q2_climbers`, () => q2("climbers")],
  [`${L}.q4.q4_sea`, () => q4("sea")],
  [`${L}.q4.q4_buried`, () => q4("buried")],
  [`${L}.q4.q4_pushed`, () => q4("pushed")],
  [`${L}.q4.q4_uncovered`, () => q4("uncovered")],
  [`${L}.q5.q5_older`, () => q5("older")],
  [`${L}.q5.q5_younger`, () => q5("younger")],
  [`${L}.q5.q5_same`, () => q5("same")],
  [`${L}.q5.q5_sun`, () => q5("sun")],
  [`${L}.open_response.open`, openQ],
], "sk104-3");
