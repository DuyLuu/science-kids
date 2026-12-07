// SK-103 (designer 03/12, lượt 6): hình giấy cắt bài 1 "Sao sinh ra và chết đi"
// (content/scientist/cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai1.mjs [--repo] [lọc]
import {
  docLight, R32, R52, SQ, P45, Q43, V72, K, PAL, T, C, SC, SP, doc, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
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


// SK-130: bản 4:5 của hai hình Dừng lại nghĩ ("out", "same") cho lựa chọn w2 của bài 2 (cắt riêng bản cho khung lựa chọn:
// hình 3:2 cắt xuống 4:5 sẽ xén hai bên cửa sổ tròn). Cùng cảnh, cùng khung tròn của q3, sao và vòng tối to thêm 1,2 lần.
function thinkChoice(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = skyDots(W, H, { n: 14, seed: 4, big: 2, avoid: [[cx, cy, r * 0.62]], margin: cx - r });
    if (kind === "out") s += gD(cD(cx, cy, 125, "#111827")) + gD(cD(cx - 3, cy - 4, 110, "#141D30"), "paperFlat");
    else s += starDisc(cx, cy, 125, "yellow", { halo: 1.7 });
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
    } else if (kind === "wind") {
      // SK-130: lá giấy xanh bị gió thổi nghiêng bay lên, vài dải giấy xanh nhạt cong lượn quanh lá.
      s += skyDots(W, H, { n: 10, seed: 41, big: 2, avoid: [[cx, cy, 190]] });
      s += wisp(cx - 330, cy + 150, cx - 40, cy + 20, 70, 26, "#BFD6E2", 0.85) + wisp(cx - 300, cy - 70, cx - 10, cy - 150, -60, 22, "#DCEBF8", 0.8);
      s += wisp(cx + 20, cy + 250, cx + 320, cy + 130, 80, 24, "#DCEBF8", 0.8) + wisp(cx + 60, cy - 260, cx + 330, cy - 180, -50, 20, "#BFD6E2", 0.8);
      s += leafPaper(cx + 20, cy - 20, 330, -34);
    } else if (kind === "magnet") {
      // SK-130: nam châm móng ngựa đỏ, hai đầu bạc, hút ba chiếc đinh.
      s += skyDots(W, H, { n: 10, seed: 42, big: 2, avoid: [[cx, cy, 200]] });
      s += horseshoe(cx, cy - 120) + nail(cx - 148, cy + 78, 3, 1) + nail(cx + 148, cy + 92, -4, 0.96) + nail(cx - 6, cy + 150, 12, 0.92);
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
// SK-130: bộ mảnh cho hình mới.
const bez = (p0, p1, p2, p3, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, u = 1 - t;
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
});
/** Dải giấy cong thon hai đầu (gió): đi từ (x0,y0) tới (x1,y1), phình ngang bend. */
function wisp(x0, y0, x1, y1, bend, w, col, op = 1) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
  const nx = -dy / L, ny = dx / L;
  const c = [mx + nx * bend, my + ny * bend];
  const pts = Array.from({ length: 21 }, (_, i) => { const t = i / 20, u = 1 - t; return [u * u * x0 + 2 * u * t * c[0] + t * t * x1, u * u * y0 + 2 * u * t * c[1] + t * t * y1, t]; });
  const side = (sg) => pts.map(([x, y, t]) => {
    const tx = 2 * (1 - t) * (c[0] - x0) + 2 * t * (x1 - c[0]), ty = 2 * (1 - t) * (c[1] - y0) + 2 * t * (y1 - c[1]);
    const tl = Math.hypot(tx, ty), hw = (w / 2) * Math.sin(Math.PI * t) ** 0.8;
    return [x - (ty / tl) * hw * sg, y + (tx / tl) * hw * sg];
  });
  const a = side(1), b = side(-1).reverse();
  return gD(pD(poly([...a, ...b]), col, ` opacity="${op}"`), "paperCut");
}
/** Lá giấy xanh (dài L, quay rot độ quanh tâm): hai nửa khác sắc, gân sáng, cuống ngắn. */
function leafPaper(cx, cy, L, rot) {
  const w = L * 0.42, tf = ` transform="translate(${r2(cx)} ${r2(cy)}) rotate(${rot})"`;
  const shape = (k) => `M${-L / 2} 0 C${-L / 4} ${-w * k} ${L / 4} ${-w * 0.95 * k} ${L / 2} 0 C${L / 4} ${w * 0.95 * k} ${-L / 4} ${w * k} ${-L / 2} 0 Z`;
  const lower = `M${-L / 2} 0 L${L / 2} 0 C${L / 4} ${w * 0.95} ${-L / 4} ${w} ${-L / 2} 0 Z`;
  const rib = `M${-L * 0.46} -4 Q0 -14 ${L * 0.44} -2 L${L * 0.44} 4 Q0 -6 ${-L * 0.46} 5 Z`;
  const stem = poly([[-L / 2 - 46, 10], [-L / 2 + 6, -5], [-L / 2 + 6, 7], [-L / 2 - 46, 18]]);
  return gD(`<g${tf}>${pD(stem, K.leafDeep)}</g>`, "paperFlat") + gD(`<g${tf}>${pD(shape(1), K.leaf)}</g>`) +
    gD(`<g${tf}>${pD(lower, K.leafDeep, ' opacity="0.55"')}</g>`, "paperCut") + gD(`<g${tf}>${pD(rib, "#C9DDA0", ' opacity="0.9"')}</g>`, "paperCut");
}
/** Nam châm móng ngựa mở xuống: thân đỏ son, lớp dưới đỏ sẫm, hai đầu bạc. (cx, cy) = tâm cung. */
function horseshoe(cx, cy) {
  const Ro = 190, Ri = 100, leg = 170, tip = 62;
  const arc = (r, a0, a1) => Array.from({ length: 29 }, (_, i) => at(cx, cy, r, a0 + ((a1 - a0) * i) / 28));
  const body = (dx, dy, ro = Ro, ri = Ri, lg = leg) => poly([[cx - ro + dx, cy + lg + dy], ...arc(ro, 180, 360).map(([x, y]) => [x + dx, y + dy]), [cx + ro + dx, cy + lg + dy], [cx + ri + dx, cy + lg + dy], ...arc(ri, 360, 180).map(([x, y]) => [x + dx, y + dy]), [cx - ri + dx, cy + lg + dy]]);
  let s = gD(pD(body(7, 9), K.redDeep));
  s += gD(pD(body(0, 0), K.red), "paperFlat");
  const mid = (Ro + Ri) / 2, hl = poly([...arc(Ro - 18, 200, 330), ...arc(Ro - 34, 330, 200)]);
  s += gD(pD(hl, "#C8644D", ' opacity="0.8"'), "paperCut");
  for (const sg of [-1, 1]) {
    const x0 = cx + sg * Ri - (sg > 0 ? 0 : 0), x1 = cx + sg * Ro;
    s += gD(rect(Math.min(x0, x1) + 3, cy + leg - tip + 9, Ro - Ri - 3, tip, "#8E9D9B"), "paperFlat");
    s += gD(rect(Math.min(x0, x1), cy + leg - tip, Ro - Ri, tip, "#C4CECC"), "paperCut");
    s += gD(rect(Math.min(x0, x1) + 12, cy + leg - tip + 6, 14, tip - 14, "#E6ECEA", ' opacity="0.85"'), "paperCut");
  }
  return s;
}
/** Đinh thép, đầu nhọn hướng lên (về phía nam châm), nghiêng rot độ. (x, y) = mũi đinh. */
function nail(x, y, rot, sc = 1) {
  const L = 150 * sc, w = 15 * sc, tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${rot})"`;
  const shaft = poly([[0, 0], [w / 2, w * 1.6], [w / 2, L], [-w / 2, L], [-w / 2, w * 1.6]]);
  const head = `<ellipse cx="0" cy="${r2(L + 3)}" rx="${r2(w * 1.3)}" ry="${r2(w * 0.55)}" fill="#6F7F7D"/>`;
  return gD(`<g${tf}>${pD(shaft, "#8E9D9B")}${head}</g>`) + gD(`<g${tf}>${rect(-w * 0.22, w * 2, w * 0.32, L - w * 2.4, "#C9D3D1", ' opacity="0.9"')}</g>`, "paperCut");
}

// Thẻ từ `fuel` (SK-130): xe máy đang đổ xăng ở cột bơm, nền kem, vuông. Không logo, không chữ, không số, không người.
function fuelCard() {
  const { W, H } = SQ;
  let s = gD(P(tornBand(-10, W + 10, 772, H + 10, 6, 51, 80), "#D9CBAA"), "paperFlat") + gD(P(tornBand(-10, W + 10, 836, H + 10, 6, 52, 90), "#C9B993"), "paperFlat");
  // xe máy: bánh, thân chàm, bình xăng vàng hoè
  const wheel = (x, y) => gD(cD(x, y, 104, "#2A2622")) + gD(cD(x, y, 62, "#B8C4C2"), "paperFlat") + gD(cD(x, y, 22, "#2A2622"), "paperCut");
  s += wheel(205, 668) + wheel(500, 668);
  const ring = (x, y, r0, r1, a0, a1) => poly([...Array.from({ length: 17 }, (_, i) => at(x, y, r1, a0 + ((a1 - a0) * i) / 16)), ...Array.from({ length: 17 }, (_, i) => at(x, y, r0, a1 - ((a1 - a0) * i) / 16))]);
  s += gD(pD(ring(205, 668, 116, 134, 200, 330), T.cham_deep), "paperFlat") + gD(pD(ring(500, 668, 116, 134, 200, 340), T.cham_deep), "paperFlat");
  s += gD(pD(poly([[196, 676], [212, 676], [268, 452], [250, 446]]), "#8E9D9B"), "paperFlat");
  s += gD(pD(blob([[262, 540], [330, 510], [470, 525], [575, 565], [572, 628], [470, 650], [335, 648], [272, 612]]), T.cham_deep));
  s += gD(pD(blob([[262, 536], [330, 504], [470, 518], [570, 556], [566, 618], [470, 640], [335, 640], [270, 606]]), T.cham), "paperFlat");
  s += gD(pD(blob([[420, 500], [525, 466], [610, 488], [598, 566], [505, 576], [430, 562]]), T.cham), "paperFlat");
  s += gD(pD(blob([[385, 474], [470, 456], [595, 468], [590, 497], [470, 497], [390, 497]]), "#2A2622"), "paperCut");
  s += gD(pD(blob([[282, 446], [352, 424], [412, 440], [424, 494], [345, 504], [288, 490]]), T.vang_hoe), "paperFlat");
  s += gD(ell(318, 458, 20, 12, T.vang_hoe_light, ' opacity="0.9" transform="rotate(-18 318 458)"'), "paperCut");
  s += gD(pD(poly([[236, 440], [300, 424], [304, 440], [240, 456]]), "#2A2622"), "paperFlat");
  s += gD(cD(214, 470, 30, T.giay), "paperFlat") + gD(cD(210, 466, 18, T.vang_hoe_light), "paperCut");
  s += gD(cD(352, 428, 15, T.giay), "paperCut");
  s += gD(pD(poly([[430, 628], [610, 640], [606, 662], [428, 650]]), "#8E9D9B"), "paperCut");
  // cột bơm xăng
  s += gD(rect(600, 738, 290, 44, "#C9B993", ' rx="12"'), "paperFlat");
  s += gD(rect(645, 258, 200, 490, K.redDeep, ' rx="26"')) + gD(rect(641, 250, 200, 486, T.do_son, ' rx="26"'), "paperFlat");
  s += gD(rect(622, 224, 238, 54, K.redDeep, ' rx="18"'), "paperFlat");
  s += gD(rect(672, 306, 140, 112, T.than_tre, ' rx="12"'), "paperFlat") + gD(rect(684, 318, 116, 88, T.gi_dong, ' rx="8"'), "paperCut");
  s += gD(pD(`M742 336 C752 360 766 372 766 386 C766 400 756 392 742 392 C728 392 718 400 718 386 C718 372 732 360 742 336 Z`, T.giay), "paperCut");
  s += gD(rect(672, 462, 140, 210, "#8C2E20", ' rx="14"'), "paperCut");
  s += gD(rect(840, 470, 38, 22, "#6E2216", ' rx="6"'), "paperFlat");
  // vòi bơm: ống đen cong từ cột tới nắp bình xăng, đầu vòi bạc cắm vào bình
  const c = bez([644, 346], [560, 290], [500, 290], [420, 388], 28);
  const hw = 10, side = (sg) => c.map(([x, y], i) => { const [x2, y2] = c[Math.min(i + 1, c.length - 1)], [x1, y1] = c[Math.max(i - 1, 0)]; const tl = Math.hypot(x2 - x1, y2 - y1); return [x - ((y2 - y1) / tl) * hw * sg, y + ((x2 - x1) / tl) * hw * sg]; });
  s += gD(pD(poly([...side(1), ...side(-1).reverse()]), "#2A2622"), "paperFlat");
  s += gD(pD(poly([[408, 384], [426, 392], [374, 438], [354, 424]]), "#8E9D9B"), "paperFlat");
  s += gD(pD(poly([[372, 440], [352, 424], [348, 432], [364, 446]]), "#6F7F7D"), "paperCut");
  return docLight(W, H, s, { bg: K.bgCream });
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
  } else if (kind === "new") {
    // SK-130: đám khí sáng loang, ba bốn ngôi sao nhỏ mới sáng bên trong (khác q4_cloud: cột mây tối chưa có sao).
    s += skyDots(W, H, { n: 22, seed: 43, big: 3, avoid: [[cx, cy, 300]] });
    s += gasCloud(cx, cy, 660, 560, { seed: 44, cols: [[SP.gasLilacDeep, 0.5], [SP.gasLilac, 0.55], [SP.gasPink, 0.42]] });
    s += starDisc(cx - 110, cy - 70, 30, "yellow", { halo: 2.1 }) + starDisc(cx + 90, cy - 120, 22, "white", { halo: 2.3 });
    s += starDisc(cx + 120, cy + 70, 34, "yellow", { halo: 2.0 }) + starDisc(cx - 60, cy + 120, 20, "white", { halo: 2.4 });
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
  [`${L}.q3.q3_sunlight`, () => q3("sunlight")],
  [`${L}.q3.q3_wind`, () => q3("wind")],
  [`${L}.q3.q3_magnet`, () => q3("magnet")],
  [`${L}.q4.q4_cloud`, () => q4("cloud")],
  [`${L}.q4.q4_blue`, () => q4("blue")],
  [`${L}.q4.q4_new`, () => q4("new")],
  [`${L}.q4.q4_supernova`, () => q4("supernova")],
  [`${L}.q5`, () => q5Scene(Q43.W, Q43.H, "question")],
  [`${L}.q5.q5_big`, () => q5Scene(P45.W, P45.H, "big")],
  [`${L}.q5.q5_small`, () => q5Scene(P45.W, P45.H, "small")],
  [`${L}.q5.q5_together`, () => q5Scene(P45.W, P45.H, "together")],
  [`${L}.q5.q5_never`, () => q5Scene(P45.W, P45.H, "never")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.fuel`, fuelCard],
  ["sao-co-nhieu-mau.w2.w2_dark", () => thinkChoice("out")],
  ["sao-co-nhieu-mau.w2.w2_same", () => thinkChoice("same")],
], "sk103-1");
