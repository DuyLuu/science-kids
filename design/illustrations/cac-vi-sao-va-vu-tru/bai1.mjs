// SK-103 (designer 03/12, lượt 6): hình giấy cắt bài 1 "Sao sinh ra và chết đi"
// (content/scientist/cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai1.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, V72, K, PAL, T, C, SC, SP, doc, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  earth, tornBand, apple, ghost, fades, starDisc, starDot, skyDots, roundWin, gasCloud, gasShell, run,
} from "./kit14.mjs";

const L = "sao-sinh-ra-va-chet-di";

// ---------------------------------------------------------------------------
// Dừng lại nghĩ (3:2, khung tròn nền chàm, cùng tâm): sao đỏ phình, vòng tối, sao vàng như cũ.
const winDots = (cx, cy, r, seed = 4) => skyDots(cx * 2, cy * 2, { n: 18, seed, big: 2, avoid: [[cx, cy, r * 0.62]], margin: cx - r });
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    let s = winDots(cx, cy, r);
    if (kind === "swell") s += starDisc(cx, cy, r * 0.8, "red", { halo: 1.18, wobble: 0.05, seed: 11 });
    else if (kind === "out") s += gD(cD(cx, cy, 104, "#111827")) + gD(cD(cx - 3, cy - 4, 92, "#141D30"), "paperFlat");
    else s += starDisc(cx, cy, 104, "yellow", { halo: 1.7 });
    return s;
  });
}

// ---------------------------------------------------------------------------
// Thẻ Chơi (vuông, cùng nền vũ trụ, vật ở giữa).
const cardSky = (seed = 3, avoid = []) => skyDots(SQ.W, SQ.H, { n: 26, seed, big: 3, avoid });
function card(kind) {
  const { W, H } = SQ;
  const cx = 512, cy = 512;
  let s = "";
  if (kind === "nebula") {
    s += cardSky(3) + gasCloud(cx, cy + 10, 800, 520, { seed: 7 });
  } else if (kind === "clump") {
    s += cardSky(4, [[cx, cy, 300]]);
    // mây mỏng xoắn về phía cục: các dải cong (lưỡi liềm) quanh tâm
    let wisps = "";
    for (const [a0, rr, w, col, op] of [[200, 330, 0.16, SP.gasLilac, 0.5], [20, 340, 0.16, SP.gasLilac, 0.5], [110, 280, 0.13, SP.gasPink, 0.45], [290, 290, 0.13, SP.gasPink, 0.45], [160, 230, 0.12, SP.gasLilacDeep, 0.6], [340, 235, 0.12, SP.gasLilacDeep, 0.6]]) {
      const pts = [], inner = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12, a = a0 + t * 120, r = rr * (1 - 0.35 * t);
        pts.push(at(cx, cy, r, a));
        inner.unshift(at(cx, cy, r - rr * w * Math.sin(Math.PI * t) - 4, a));
      }
      wisps += pD(poly([...pts, ...inner]), col, ` opacity="${op}"`);
    }
    s += gD(wisps, "paperFlat");
    const rand = rng(12), pts = [];
    for (let i = 0; i < 12; i++) pts.push(at(cx, cy, 175 * (0.85 + rand() * 0.25), i * 30 + rand() * 10));
    s += gD(pD(blob(pts), SP.gasBrownDeep));
    const p2 = pts.map(([x, y]) => [cx + (x - cx) * 0.86 - 6, cy + (y - cy) * 0.86 - 8]);
    s += gD(pD(blob(p2), "#9A5A3A"), "paperFlat");
    s += gD(cD(cx - 10, cy - 6, 78, "#B5583A", ' opacity="0.9"'), "paperFlat") + gD(cD(cx - 18, cy - 14, 36, "#C46A44", ' opacity="0.9"'), "paperCut");
  } else if (kind === "star") {
    s += cardSky(5, [[cx, cy, 330]]) + starDisc(cx, cy, 170, "yellow", { halo: 1.75 });
  } else if (kind === "giant") {
    s += cardSky(6, [[cx, cy, 470]]) + starDisc(cx, cy, 372, "red", { halo: 1.18, wobble: 0.05, seed: 21 });
  } else if (kind === "dwarf") {
    s += cardSky(7, [[cx, cy, 340]]);
    s += gasShell(cx, cy, 290, { seed: 14, cols: [SP.gasBlue, SP.gasPink, SP.gasBlue], op: 0.42, thick: 0.22 });
    s += starDisc(cx, cy, 30, "white", { halo: 2.4 });
  }
  return doc(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// q3 (4:5, cùng khung tròn nền chàm): táo rơi, hai chấm ghép nhau, nắng xuống cỏ, Trái Đất quay.
function q3(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = "";
    const grass = (y) => gD(P(tornBand(cx - r - 10, cx + r + 10, y, cy + r + 20, 8, 31, 60), K.grassTop), "paperFlat") + gD(P(tornBand(cx - r - 10, cx + r + 10, y + 46, cy + r + 20, 8, 32, 70), K.grass));
    if (kind === "gravity") {
      s += skyDots(W, H, { n: 12, seed: 8, big: 2, avoid: [[cx, cy, 120]] }) + grass(cy + r * 0.55);
      const op = fades(3, 0.25);
      [cy - r * 0.55, cy - r * 0.15, cy + r * 0.25].forEach((y, i) => (s += ghost(apple(cx, y, 62), op[i])));
    } else if (kind === "fusion") {
      s += skyDots(W, H, { n: 12, seed: 9, big: 2, avoid: [[cx, cy, 260]] });
      s += gD(cD(cx, cy, 230, SC.orange.halo, ' opacity="0.35"'), "paperCut") + gD(cD(cx, cy, 175, SC.orange.face, ' opacity="0.55"'), "paperFlat");
      s += gD(cD(cx, cy, 128, SC.yellow.face), "paperFlat") + gD(cD(cx, cy, 86, "#FBEFC4"), "paperFlat") + gD(cD(cx, cy, 48, "#FFFDF4"), "paperCut");
      s += gD(cD(cx - 21, cy, 23, T.vang_hoe)) + gD(cD(cx + 21, cy, 23, T.vang_hoe)) + gD(cD(cx - 27, cy - 6, 8, "#FBEFC4") + cD(cx + 15, cy - 6, 8, "#FBEFC4"), "paperCut");
    } else if (kind === "sunlight") {
      s = rect(cx - r, cy - r, 2 * r, 2 * r, "#9DC3D6") + grass(cy + r * 0.38);
      let beams = "";
      for (const [x0, w0, x1, w1] of [[-0.95, 0.12, -0.2, 0.3], [-0.6, 0.1, 0.25, 0.28], [-0.25, 0.09, 0.7, 0.26], [0.1, 0.08, 1.1, 0.24]]) {
        beams += pD(poly([[cx + x0 * r, cy - r * 1.05], [cx + (x0 + w0) * r, cy - r * 1.05], [cx + (x1 + w1) * r, cy + r * 0.62], [cx + x1 * r, cy + r * 0.62]]), C.beam, ' opacity="0.66"');
      }
      s += gD(beams, "paperCut");
      s += gD(pD(tornBand(cx - r, cx + r, cy + r * 0.52, cy + r * 0.62, 5, 33, 50), C.patchHot, ' opacity="0.55"'), "paperCut");
    } else {
      s += skyDots(W, H, { n: 14, seed: 10, big: 2, avoid: [[cx, cy, 230]] });
      const R = 200;
      // que trục kem phía sau
      s += gD(rect(cx - 5, cy - R * 1.32, 10, R * 2.64, T.giay_lom, ' rx="5"'), "paperFlat");
      s += earth({ cx, cy, R, night: false, spin: 0 });
      const id = `clipSpin${kind}`;
      s += `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R * 0.95}"/></clipPath></defs>`;
      [[-39, 0.2], [-26, 0.3], [-13, 0.42]].forEach(([sp, op]) => (s += `<g clip-path="url(#${id})" opacity="${op}">${earth({ cx, cy, R, night: false, clouds: false, spin: sp })}</g>`));
      s += gD(rect(cx - 4, cy - R * 0.97, 8, R * 1.94, T.giay, ' opacity="0.6" rx="4"'), "paperCut");
    }
    return s;
  }, { r: 360 });
}

// ---------------------------------------------------------------------------
// q4 thẻ xếp (dọc 0,72; nội dung trong hình vuông giữa vì thẻ xếp cắt 1:1): cột mây, sao xanh, siêu khổng lồ đỏ, nổ.
function q4(kind) {
  const { W, H } = V72;
  const cx = W / 2, cy = H / 2;
  let s = "";
  if (kind === "cloud") {
    s += skyDots(W, H, { n: 22, seed: 13, big: 3, avoid: [[cx, cy, 200]] });
    // cột mây: chồng các cụm tròn từ chân lên đỉnh, thon dần; lớp sau tím sẫm, lớp giữa tím nhạt, lõi nâu
    const rand = rng(15);
    let back = "", mid = "", core = "", tip = "";
    for (let i = 0; i < 16; i++) {
      const t = i / 15, y = H * 0.95 - t * H * 0.78, x = cx - 40 + t * 70 + Math.sin(t * 7) * 30 + (rand() - 0.5) * 40;
      const w = (200 - 100 * t) * (0.8 + rand() * 0.4);
      back += cD(x + 8, y + 6, w * 1.08, SP.gasLilacDeep);
      mid += cD(x - 4, y, w * 0.95, SP.gasLilac);
      if (i % 2 === 0) mid += cD(x + (rand() > 0.5 ? 1 : -1) * w * 0.8, y + 10, w * 0.45, SP.gasLilac);
      if (t < 0.9) core += cD(x + 6 + (rand() - 0.5) * 20, y + 10, w * 0.62, SP.gasBrown);
      if (i > 12) tip += cD(x + (rand() - 0.5) * 50, y - 20, w * 0.7, SP.gasPink);
    }
    s += gD(back, "paperE") + gD(mid, "paperFlat") + gD(core, "paperFlat", ' opacity="0.92"') + gD(tip, "paperCut", ' opacity="0.8"');
  } else if (kind === "blue") {
    s += skyDots(W, H, { n: 22, seed: 14, big: 3, avoid: [[cx, cy, 340]] }) + starDisc(cx, cy, 190, "blue", { halo: 1.75 });
  } else if (kind === "supergiant") {
    s += skyDots(W, H, { n: 16, seed: 17, big: 2, avoid: [[cx, cy, 380]] }) + starDisc(cx, cy, 330, "red", { halo: 1.12, wobble: 0.07, seed: 23 });
  } else {
    s += skyDots(W, H, { n: 18, seed: 18, big: 2, avoid: [[cx, cy, 340]] });
    s += gasShell(cx, cy, 300, { seed: 19, cols: [SC.red.face, SP.gasLilac], op: 0.55, thick: 0.3 });
    const rand = rng(20);
    const cols = [T.vang_hoe, SC.orange.face, SC.red.face];
    let rays = ["", "", ""];
    for (let i = 0; i < 24; i++) {
      const a = i * 15 + rand() * 6, k = i % 3, len = [250, 200, 150][k] * (0.85 + rand() * 0.3), w = [9, 7, 6][k];
      const b0 = at(cx, cy, 70, a - w), b1 = at(cx, cy, 70, a + w), tip = at(cx, cy, 70 + len, a);
      rays[k] += pD(poly([b0, tip, b1]), cols[k]);
    }
    s += gD(rays[2], "paperFlat") + gD(rays[1], "paperFlat") + gD(rays[0], "paperFlat");
    s += gD(cD(cx, cy, 110, "#FBEFC4", ' opacity="0.6"'), "paperCut") + gD(cD(cx, cy, 76, "#FFF8E6"), "paperFlat") + gD(cD(cx, cy, 40, "#FFFFFF"), "paperCut");
  }
  return doc(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// q5: khung ngang chung (hình câu 4:3) và bốn lựa chọn 4:5, cùng chỗ đứng hai sao (tính theo tâm khung).
const Q5L = [-175, 0], Q5R = [180, 10];
function q5Scene(W, H, kind) {
  const cx = W / 2, cy = H / 2;
  const [lx, ly] = [cx + Q5L[0], cy + Q5L[1]], [rx, ry] = [cx + Q5R[0], cy + Q5R[1]];
  let s = skyDots(W, H, { n: 20, seed: 24, big: 3, avoid: [[lx, ly, 200], [rx, ry, 120]] });
  if (kind === "question") s += gasCloud(cx, cy, Math.min(W * 0.95, 900), H * 0.62, { seed: 25, cols: [[SP.gasLilacDeep, 0.5], [SP.gasLilac, 0.45], [SP.gasPink, 0.3]] });
  const big = () => starDisc(lx, ly, 112, "blue", { halo: 1.7 });
  const small = () => starDisc(rx, ry, 50, "orange", { halo: 1.8 });
  const shell = (x, y, r, seed) => gasShell(x, y, r, { seed, cols: [SC.red.face, SC.orange.face, SP.gasLilac], op: 0.6, thick: 0.28 });
  if (kind === "question" || kind === "never") s += big() + small();
  else if (kind === "big") s += shell(lx, ly, 160, 26) + small();
  else if (kind === "small") s += big() + `<g opacity="0.7">${starDot(rx, ry, 15, "white", { halo: true })}</g>`;
  else if (kind === "together") s += gasShell(lx, ly, 150, { seed: 27, cols: [SP.gasBlue, SP.gasLilac], op: 0.32 }) + gasShell(rx, ry, 95, { seed: 28, cols: [SP.gasPink, SP.gasLilac], op: 0.32 });
  return doc(W, H, s, { seed: 7 });
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): vỏ khí nhiều lớp loang ra từ chấm trắng nhỏ.
function openQ() {
  const { W, H } = R52;
  let s = skyDots(W, H, { n: 26, seed: 30, big: 4, avoid: [[512, 205, 230]] });
  s += gasShell(512, 205, 185, { seed: 31, cols: [SC.red.face, SC.orange.face, SP.gasLilac, SC.red.deep], op: 0.75, thick: 0.22 });
  s += starDisc(512, 205, 12, "white", { halo: 2.6 });
  return doc(W, H, s, { seed: 8 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.learn.read.read_think_swell`, () => think("swell")],
  [`${L}.learn.read.read_think_out`, () => think("out")],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.arrange.arrange_nebula`, () => card("nebula")],
  [`${L}.arrange.arrange_clump`, () => card("clump")],
  [`${L}.arrange.arrange_star`, () => card("star")],
  [`${L}.arrange.arrange_giant`, () => card("giant")],
  [`${L}.arrange.arrange_dwarf`, () => card("dwarf")],
  [`${L}.q3.q3_gravity`, () => q3("gravity")],
  [`${L}.q3.q3_fusion`, () => q3("fusion")],
  [`${L}.q3.q3_sunlight`, () => q3("sunlight")],
  [`${L}.q3.q3_spin`, () => q3("spin")],
  [`${L}.q4.q4_cloud`, () => q4("cloud")],
  [`${L}.q4.q4_blue`, () => q4("blue")],
  [`${L}.q4.q4_supergiant`, () => q4("supergiant")],
  [`${L}.q4.q4_supernova`, () => q4("supernova")],
  [`${L}.q5`, () => q5Scene(Q43.W, Q43.H, "question")],
  [`${L}.q5.q5_big`, () => q5Scene(P45.W, P45.H, "big")],
  [`${L}.q5.q5_small`, () => q5Scene(P45.W, P45.H, "small")],
  [`${L}.q5.q5_together`, () => q5Scene(P45.W, P45.H, "together")],
  [`${L}.q5.q5_never`, () => q5Scene(P45.W, P45.H, "never")],
  [`${L}.open_response.open`, openQ],
], "sk103-1");
