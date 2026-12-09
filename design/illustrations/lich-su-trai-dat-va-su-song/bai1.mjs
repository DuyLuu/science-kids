// SK-108 (designer 1, 05/12): hình giấy cắt bài 1 "Trái Đất ra đời"
// (content/scientist/lich-su-trai-dat-va-su-song/01-trai-dat-ra-doi.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai1.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, E, LY, T, C, SC, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, dim, sector, tornBand,
  spaceBg, spaceDoc, spaceWin, card, docLight, earlySky, greyCloud, rainSheet, waveSea, youngSun, dustDisc, rockBits,
  moltenBall, planetBall, moltenHalf, impactFlash, moonBall, earlyLand, steamColumn, gasCloud, earthHalf, volcano,
  dayCloud, leafyTree, run,
} from "./kit14.mjs";

const L = "trai-dat-ra-doi";

// ---------------------------------------------------------------------------
// Đoạn đọc (3:2)
function p1() {
  const { W, H } = R32, cx = W * 0.5, cy = H * 0.52;
  let s = spaceBg(W, H, { seed: 3, avoid: [[cx, cy, W * 0.46]] });
  s += dustDisc(cx, cy, W * 0.44, H * 0.17, { part: "back", seed: 7 });
  s += youngSun(cx, cy, H * 0.12);
  s += dustDisc(cx, cy, W * 0.44, H * 0.17, { part: "front", seed: 8 });
  return spaceDoc(W, H, s);
}
function p2() {
  const { W, H } = R32, cy = H * 0.56;
  let s = spaceBg(W, H, { seed: 5, avoid: [[W * 0.5, cy, W * 0.3]] });
  // dải đĩa bụi ngang
  s += gD(pD(`M-20 ${cy - 70} C${W * 0.3} ${cy - 110} ${W * 0.7} ${cy - 40} ${W + 20} ${cy - 80} L${W + 20} ${cy + 80} C${W * 0.7} ${cy + 50} ${W * 0.3} ${cy + 110} -20 ${cy + 70} Z`, E.dust, ' opacity="0.45"'), "paperCut");
  // hạt bụi → sỏi → tảng → khối lớn
  const rand = rng(4);
  let bits = [];
  for (let i = 0; i < 14; i++) bits.push([W * 0.04 + rand() * W * 0.16, cy + (rand() - 0.5) * 90, 4 + rand() * 3]);
  for (let i = 0; i < 7; i++) bits.push([W * 0.24 + rand() * W * 0.14, cy + (rand() - 0.5) * 100, 10 + rand() * 6]);
  for (let i = 0; i < 4; i++) bits.push([W * 0.44 + rand() * W * 0.14, cy + (rand() - 0.5) * 110, 22 + rand() * 8]);
  s += rockBits(bits, { seed: 11 });
  // khối lớn méo + mảnh bay quanh
  const bx = W * 0.8, by = cy - 6, R = H * 0.2;
  const pts = [];
  for (let i = 0; i < 12; i++) pts.push(at(bx, by, R * (0.86 + rng(9 + i)() * 0.2), i * 30));
  s += gD(pD(blob(pts), E.rock.deep)) + gD(pD(blob(pts.map(([x, y]) => [bx + (x - bx) * 0.94 - 4, by + (y - by) * 0.94 - 5])), E.rock.face), "paperFlat");
  let pits = "";
  for (let i = 0; i < 6; i++) pits += cD(...at(bx, by, R * 0.55 * rng(30 + i)(), i * 61), R * 0.1, E.rock.light, ' opacity="0.6"');
  s += gD(pits, "paperCut");
  s += rockBits([[bx - R * 1.35, by - R * 0.6, 12], [bx - R * 1.2, by + R * 0.9, 10], [bx + R * 0.2, by - R * 1.35, 9], [bx - R * 0.6, by + R * 1.25, 8]], { seed: 21 });
  return spaceDoc(W, H, s);
}
function p3() {
  const { W, H } = R32, cx = W * 0.44, cy = H * 0.5, R = H * 0.38;
  let s = spaceBg(W, H, { seed: 7, avoid: [[cx, cy, R * 1.3]] });
  s += moltenHalf(cx, cy, R, { seed: 21 });
  s += rockBits([[W * 0.84, H * 0.22, 26], [W * 0.9, H * 0.62, 18]], { seed: 31 });
  return spaceDoc(W, H, s);
}
function p4() {
  const { W, H } = R32, cx = W * 0.36, cy = H * 0.5, R = H * 0.3;
  let s = spaceBg(W, H, { seed: 9, avoid: [[cx, cy, W * 0.5]] });
  // vòng mảnh đá quanh Trái Đất (nửa sau)
  const ring = (part) => {
    const rand = rng(part === "back" ? 3 : 4);
    let bits = [];
    for (let i = 0; i < 40; i++) {
      const a = rand() * 360;
      const back = Math.sin((a * Math.PI) / 180) < 0;
      if ((part === "back") !== back) continue;
      const rr = R * (1.55 + rand() * 0.5);
      bits.push([cx + Math.cos((a * Math.PI) / 180) * rr * 1.6, cy + Math.sin((a * Math.PI) / 180) * rr * 0.42, 5 + rand() * 9]);
    }
    return rockBits(bits, { col: { face: "#E8C79A", deep: "#B9966A", light: "#F4E0C0" }, seed: part === "back" ? 41 : 51 });
  };
  s += gD(ell(cx, cy, R * 3.1, R * 0.8, "#E8C79A", ' opacity="0.1"'), "paperCut");
  s += ring("back");
  s += moltenBall(cx, cy, R, { seed: 15 });
  // hành tinh nhỏ chạm mép trái-trên
  s += planetBall(cx - R * 0.95, cy - R * 0.72, R * 0.42, "grey", { seed: 23 });
  s += impactFlash(cx - R * 0.72, cy - R * 0.5, R * 0.22, { bits: 0 });
  s += ring("front");
  // Mặt Trăng non gom lại ở phía xa của vòng
  s += moonBall(cx + R * 2.9, cy - R * 0.12, R * 0.26, { seed: 19, craters: 2 });
  return spaceDoc(W, H, s);
}
function p5() {
  const { W, H } = R32;
  const s = earlyLand(W, H, { sky: "grey", gy: H * 0.6, volcanoes: [[W * 0.22, W * 0.3, H * 0.26, "steam"], [W * 0.5, W * 0.22, H * 0.18, "steam"]], rain: { x0: W * 0.4, x1: W * 1.05 }, pools: [[W * 0.66, W * 0.3], [W * 0.92, W * 0.2]], clouds: 3, seed: 7 });
  return docLight(W, H, s);
}

// Dừng lại nghĩ (khung tròn trên nền vũ trụ, 3:2)
function think(kind) {
  const { W, H } = R32;
  return spaceWin(W, H, (cx, cy, r) => {
    let s = spaceBg(W, H, { seed: 13, n: 12, avoid: [[cx, cy, r * 0.7]] });
    s += planetBall(cx, cy, r * 0.48, kind, { seed: 13 });
    s += kind === "ice" ? "" : "";
    s += rockBits([[cx - r * 0.72, cy - r * 0.38, 14], [cx + r * 0.7, cy - r * 0.5, 11], [cx + r * 0.66, cy + r * 0.46, 13]], { seed: 61 });
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi (thẻ vuông)
function arrange(kind) {
  const { W, H } = SQ;
  if (kind === "cloud") {
    let s = spaceBg(W, H, { seed: 17, avoid: [[W / 2, H / 2, W * 0.42]] });
    s += gasCloud(W / 2, H / 2, W * 0.78, H * 0.62, { seed: 7 });
    s += starDot2(W * 0.5, H * 0.5, W * 0.04);
    return spaceDoc(W, H, s);
  }
  if (kind === "clumps") {
    let s = spaceBg(W, H, { seed: 19, avoid: [[W / 2, H / 2, W * 0.45]] });
    s += rockBits([[W * 0.3, H * 0.34, 70], [W * 0.42, H * 0.42, 48], [W * 0.66, H * 0.3, 40], [W * 0.62, H * 0.6, 84], [W * 0.73, H * 0.66, 46], [W * 0.26, H * 0.7, 36], [W * 0.84, H * 0.42, 22], [W * 0.14, H * 0.5, 18], [W * 0.46, H * 0.82, 20], [W * 0.5, H * 0.16, 16]], { seed: 71 });
    return spaceDoc(W, H, s);
  }
  if (kind === "melted") {
    let s = spaceBg(W, H, { seed: 23, avoid: [[W / 2, H / 2, W * 0.4]] });
    s += moltenBall(W * 0.48, H * 0.54, W * 0.32, { seed: 15 });
    s += rockBits([[W * 0.86, H * 0.18, 30], [W * 0.12, H * 0.16, 22]], { seed: 81 });
    return spaceDoc(W, H, s);
  }
  if (kind === "volcanoes") {
    return docLight(W, H, earlyLand(W, H, { sky: "grey", gy: H * 0.62, volcanoes: [[W * 0.2, W * 0.3, H * 0.2, "steam"], [W * 0.52, W * 0.36, H * 0.26, "steam"], [W * 0.84, W * 0.26, H * 0.16, "steam"]], clouds: 0, seed: 9 }));
  }
  // rain: biển rộng xanh xám, mưa xiên, núi lửa nhỏ xa
  let s = earlySky(W, H * 0.5, "grey");
  s += greyCloud(W * 0.3, H * 0.14, W * 0.5, { seed: 3 }) + greyCloud(W * 0.75, H * 0.2, W * 0.46, { seed: 4 });
  s += volcano(W * 0.82, H * 0.5, W * 0.2, H * 0.1, { col: E.rockDark, seed: 5 }) + steamColumn(W * 0.82, H * 0.4, H * 0.08, W * 0.05, 5);
  s += waveSea(W, H * 0.48, H, { col: E.pool, seed: 6, waves: 10 });
  s += rainSheet(-20, W + 40, H * 0.2, H, { n: 70, seed: 7, col: "#D3DDE1", len: 60, w: 6 });
  return docLight(W, H, s);
}
const starDot2 = (x, y, r) => gD(cD(x, y, r * 2.2, "#F6C66C", ' opacity="0.35"'), "paperCut") + gD(cD(x, y, r, "#F6D27A"), "paperFlat") + gD(cD(x - r * 0.3, y - r * 0.3, r * 0.35, "#FFF6DC"), "paperCut");

// ---------------------------------------------------------------------------
// Khởi động w2 (4:5, nền kem): Trái Đất bổ đôi, một phần sáng
function w2(lit) {
  const { W, H } = P45, cx = W * 0.5, cy = H * 0.5, R = W * 0.36;
  let s = "";
  if (lit === "core") {
    s += earthHalf(cx, cy, R, { lit: "outer" });
    s += gD(cD(cx, cy, R * 0.192, LY.inner.deep), "paperFlat") + gD(cD(cx - 2, cy - 2, R * 0.18, LY.inner.face), "paperCut") + gD(cD(cx - 4, cy - 4, R * 0.1, LY.inner.light), "paperCut");
  } else if (lit === "ocean") {
    s += earthHalf(cx, cy, R, { lit: "none" });
    // mảng biển trên mặt ngoài
    const band = `M${r2(at(cx, cy, R * 1.1, -128)[0])} ${r2(at(cx, cy, R * 1.1, -128)[1])} A${r2(R * 1.1)} ${r2(R * 1.1)} 0 0 1 ${r2(at(cx, cy, R * 1.1, -62)[0])} ${r2(at(cx, cy, R * 1.1, -62)[1])} L${r2(at(cx, cy, R * 0.95, -62)[0])} ${r2(at(cx, cy, R * 0.95, -62)[1])} A${r2(R * 0.95)} ${r2(R * 0.95)} 0 0 0 ${r2(at(cx, cy, R * 0.95, -128)[0])} ${r2(at(cx, cy, R * 0.95, -128)[1])} Z`;
    s += gD(pD(band, LY.sea.deep), "paperFlat") + gD(`<g transform="translate(-1 -2)">${pD(band, LY.sea.face)}</g>`, "paperCut");
  } else s += earthHalf(cx, cy, R, { lit });
  return card(W, H, s);
}

// Câu q2 (4:5, nền vũ trụ, cùng cỡ quả cầu)
function q2(kind) {
  const { W, H } = P45, cx = W * 0.5, cy = H * 0.52, R = W * 0.3;
  let s = spaceBg(W, H, { seed: 29, avoid: [[cx, cy, R * 1.5]] });
  if (kind === "melted") s += moltenHalf(cx, cy, R, { seed: 25, drops: 18 });
  if (kind === "rain") s += planetBall(cx, cy, R, "rainy", { seed: 31 });
  // SK-151 (designer A, 09/12): q2_crash thay q2_moon; cùng cỡ quả cầu, hai khối đá nhỏ lao vào mặt ngoài
  if (kind === "crash") s += planetBall(cx + R * 0.15, cy + R * 0.12, R, "grey", { seed: 33 }) + rockBits([[cx - R * 0.95, cy - R * 0.95, 70], [cx - R * 1.3, cy - R * 0.1, 46]], { seed: 93 });
  if (kind === "frozen") s += planetBall(cx, cy, R, "ice", { seed: 35 });
  return spaceDoc(W, H, s);
}

// Câu q3 (vuông)
function q3(kind) {
  const { W, H } = SQ;
  if (kind === "impact") {
    let s = spaceBg(W, H, { seed: 37, avoid: [[W * 0.6, H * 0.6, W * 0.45]] });
    s += planetBall(W * 0.62, H * 0.64, W * 0.32, "grey", { seed: 39 });
    s += impactFlash(W * 0.4, H * 0.42, W * 0.08, { seed: 3, bits: 9, dir: -135 });
    s += rockBits([[W * 0.28, H * 0.3, 44]], { seed: 91 });
    return spaceDoc(W, H, s);
  }
  if (kind === "cloud") {
    let s = rect(-5, -5, W + 10, H + 10, E.skyBlue);
    s += dayCloud(W * 0.5, H * 0.52, W * 0.66, 5);
    return docLight(W, H, s);
  }
  if (kind === "ocean") {
    let s = rect(-5, -5, W + 10, H * 0.36, E.skyBlue) + dayCloud(W * 0.3, H * 0.14, W * 0.3, 7);
    s += waveSea(W, H * 0.34, H, { col: LY.sea, seed: 8, waves: 12 });
    return docLight(W, H, s);
  }
  let s = rect(-5, -5, W + 10, H + 10, E.skyBlue);
  s += gD(pD(tornBand(-20, W + 20, H * 0.8, H + 20, 8, 3), C.grassDeep), "paperFlat");
  s += volcano(W * 0.5, H * 0.84, W * 0.7, H * 0.42, { ash: true, col: { face: "#7A5E48", deep: "#5C4535", light: "#94785F" }, seed: 9 });
  return docLight(W, H, s);
}

// Câu q4 (4:5, trời xám)
function q4(kind) {
  const { W, H } = P45;
  // SK-151 (designer A, 09/12): q4_iron thay q4_snow, q4_moon thay q4_plants (cùng trời xám, giấy cắt)
  if (kind === "iron") {
    let s = earlySky(W, H, "grey") + greyCloud(W * 0.2, H * 0.14, W * 0.42, { seed: 3 }) + greyCloud(W * 0.84, H * 0.86, W * 0.5, { seed: 6 });
    return docLight(W, H, s + moltenHalf(W * 0.5, H * 0.5, W * 0.3, { seed: 27, drops: 40 }));
  }
  if (kind === "moon") {
    let s = earlySky(W, H, "grey") + greyCloud(W * 0.8, H * 0.52, W * 0.4, { seed: 5 });
    const rand = rng(8), bits = [];
    for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12; bits.push([W * 0.44 + t * W * 0.1 + (rand() - 0.5) * 40, H * 0.66 - t * H * 0.36 + (rand() - 0.5) * 10, 11 + rand() * 12]); }
    s += rockBits(bits, { col: { face: "#C9B8A6", deep: "#9C8A78", light: "#E2D6C8" }, seed: 9 });
    s += planetBall(W * 0.5, H * 0.9, W * 0.34, "grey", { seed: 37 }) + moonBall(W * 0.56, H * 0.2, W * 0.1, { seed: 3, craters: 3 });
    return docLight(W, H, s);
  }
  if (kind === "steam") return docLight(W, H, earlyLand(W, H, { sky: "grey", gy: H * 0.68, volcanoes: [[W * 0.3, W * 0.42, H * 0.26, "steam"], [W * 0.74, W * 0.36, H * 0.2, "steam"]], clouds: 0, seed: 11 }));
  if (kind === "rain") return docLight(W, H, earlyLand(W, H, { sky: "grey", gy: H * 0.62, rain: true, pools: [[W * 0.5, W * 0.6]], clouds: 2, seed: 13 }));
  if (kind === "snow") {
    let s = earlySky(W, H, "grey");
    s += volcano(W * 0.3, H * 0.74, W * 0.7, H * 0.44, { snow: true, col: E.rock, seed: 3, crater: 0.02 });
    s += volcano(W * 0.78, H * 0.74, W * 0.6, H * 0.34, { snow: true, col: E.rock, seed: 4, crater: 0.02 });
    // dòng nước tan chảy
    for (const [x0, x1] of [[W * 0.32, W * 0.42], [W * 0.78, W * 0.7]]) s += gD(pD(`M${x0 - 5} ${H * 0.46} C${x0 + 10} ${H * 0.56} ${x1 - 20} ${H * 0.64} ${x1} ${H * 0.76} L${x1 + 14} ${H * 0.76} C${x1 - 6} ${H * 0.64} ${x0 + 20} ${H * 0.56} ${x0 + 6} ${H * 0.46} Z`, "#8DBBD3"), "paperCut");
    s += gD(pD(tornBand(-20, W + 20, H * 0.74, H + 20, 8, 5), E.ground.face), "paperFlat") + gD(ell(W * 0.55, H * 0.85, W * 0.28, H * 0.035, "#8DBBD3"), "paperCut");
    return docLight(W, H, s);
  }
  // plants: đám cây lá xanh có giọt nước
  let s = earlySky(W, H, "grey");
  s += gD(pD(tornBand(-20, W + 20, H * 0.78, H + 20, 8, 7), C.soilDeep ?? "#7F5E3C"), "paperFlat");
  s += leafyTree(W * 0.3, H * 0.8, H * 0.5, 3) + leafyTree(W * 0.72, H * 0.82, H * 0.42, 6);
  let drops = "";
  const rand = rng(9);
  for (let i = 0; i < 16; i++) {
    const x = W * (0.1 + rand() * 0.8), y = H * (0.3 + rand() * 0.35), r = 9 + rand() * 5;
    drops += pD(`M${x} ${y - r * 1.8} C${x + r} ${y - r * 0.4} ${x + r} ${y + r} ${x} ${y + r} C${x - r} ${y + r} ${x - r} ${y - r * 0.4} ${x} ${y - r * 1.8} Z`, "#CFE3EA") + cD(x - r * 0.3, y, r * 0.3, "#FFFFFF");
  }
  s += gD(drops, "paperCut");
  return docLight(W, H, s);
}

// Câu q5 (4:5, nền vũ trụ, cùng cỡ Mặt Trăng)
function q5(kind) {
  const { W, H } = P45, mr = W * 0.11;
  let s = spaceBg(W, H, { seed: 43, avoid: [[W * 0.5, H * 0.5, W * 0.35]] });
  if (kind === "from_earth") {
    const ex = W * 0.5, ey = H * 0.86, R = W * 0.34;
    const rand = rng(5), bits = [];
    for (let i = 0; i < 16; i++) {
      const t = (i + 0.5) / 16, x = W * 0.42 + t * W * 0.12 + (rand() - 0.5) * 30, y = ey - R - 10 - t * (H * 0.52);
      bits.push([x, y, 6 + rand() * 7]);
    }
    s += rockBits(bits, { col: { face: "#E8C79A", deep: "#B9966A", light: "#F4E0C0" }, seed: 7 });
    s += moltenBall(ex, ey, R, { seed: 15 });
    s += moonBall(W * 0.56, H * 0.18, mr, { seed: 3 });
  } else if (kind === "older") {
    s += dustDisc(W * 0.5, H * 0.5, W * 0.46, H * 0.12, { part: "back", seed: 9 });
    s += moonBall(W * 0.5, H * 0.5, mr * 1.3, { seed: 5, craters: 7 });
    s += dustDisc(W * 0.5, H * 0.5, W * 0.46, H * 0.12, { part: "front", seed: 10 });
  } else if (kind === "star") {
    s += gD(cD(W * 0.5, H * 0.46, mr * 2.4, "#F6E6B0", ' opacity="0.25"'), "paperCut") + gD(cD(W * 0.5, H * 0.46, mr * 1.6, "#F6E6B0", ' opacity="0.35"'), "paperCut");
    s += gD(cD(W * 0.5, H * 0.46, mr * 1.2, "#E8D49A"), "paperFlat") + gD(cD(W * 0.49, H * 0.45, mr * 1.08, "#FBF1D2"), "paperCut") + gD(cD(W * 0.46, H * 0.42, mr * 0.4, "#FFFFFF"), "paperCut");
  } else {
    // drifted: Trái Đất góc dưới, Mặt Trăng góc trên xa, dải sáng mờ dài phía sau
    s += moltenBall(W * 0.2, H * 0.9, W * 0.3, { seed: 15 });
    const mx = W * 0.72, my = H * 0.2;
    let trail = "";
    for (let i = 0; i < 5; i++) {
      const t = i / 5, w = mr * (0.9 - t * 0.6);
      trail += pD(`M${mx + 10} ${my + w} L${mx + 10} ${my - w} L${W + 30} ${my - w * 0.4 - t * 6 - 140} L${W + 30} ${my + w * 0.4 - 120} Z`, "#E8E1D2", ` opacity="${0.12 + t * 0.05}"`);
    }
    s += gD(`<g transform="rotate(-14 ${mx} ${my})">${trail}</g>`, "paperCut");
    s += moonBall(mx, my, mr, { seed: 3 });
  }
  return spaceDoc(W, H, s);
}

function openQ() {
  const { W, H } = R52, cx = W * 0.5, cy = H * 0.52, R = H * 0.36;
  let s = spaceBg(W, H, { seed: 47, avoid: [[cx, cy, R * 1.3]] });
  s += moltenBall(cx, cy, R, { seed: 15 });
  s += rockBits([[W * 0.14, H * 0.3, 26], [W * 0.24, H * 0.7, 18], [W * 0.84, H * 0.4, 22]], { seed: 101 });
  return spaceDoc(W, H, s);
}

// ---------------------------------------------------------------------------
export const jobs = [
  [`${L}.w2.w2_core`, () => w2("core")],
  [`${L}.w2.w2_mantle`, () => w2("mantle")],
  [`${L}.w2.w2_crust`, () => w2("crust")],
  [`${L}.w2.w2_ocean`, () => w2("ocean")],
  [`${L}.learn.read.read_p1`, p1],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_hotter`, () => think("molten")],
  [`${L}.learn.read.read_think_colder`, () => think("ice")],
  [`${L}.learn.read.read_think_same`, () => think("grey")],
  [`${L}.arrange.arrange_cloud`, () => arrange("cloud")],
  [`${L}.arrange.arrange_clumps`, () => arrange("clumps")],
  [`${L}.arrange.arrange_melted`, () => arrange("melted")],
  [`${L}.arrange.arrange_volcanoes`, () => arrange("volcanoes")],
  [`${L}.arrange.arrange_rain`, () => arrange("rain")],
  [`${L}.q2.q2_melted`, () => q2("melted")],
  [`${L}.q2.q2_rain`, () => q2("rain")],
  [`${L}.q2.q2_crash`, () => q2("crash")],
  [`${L}.q2.q2_frozen`, () => q2("frozen")],
  [`${L}.q3.q3_impact`, () => q3("impact")],
  [`${L}.q3.q3_cloud`, () => q3("cloud")],
  [`${L}.q3.q3_ocean`, () => q3("ocean")],
  [`${L}.q3.q3_volcano`, () => q3("volcano")],
  [`${L}.q4.q4_steam`, () => q4("steam")],
  [`${L}.q4.q4_rain`, () => q4("rain")],
  [`${L}.q4.q4_iron`, () => q4("iron")],
  [`${L}.q4.q4_moon`, () => q4("moon")],
  [`${L}.q5.q5_from_earth`, () => q5("from_earth")],
  [`${L}.q5.q5_older`, () => q5("older")],
  [`${L}.q5.q5_star`, () => q5("star")],
  [`${L}.q5.q5_drifted`, () => q5("drifted")],
  [`${L}.open_response.open`, openQ],
];
if (!process.env.SK_NO_RUN) await run(jobs);
