// SK-104 (designer 1, 03/12, lượt 7): hình giấy cắt bài 1 "Các lớp của Trái Đất"
// (content/scientist/trai-dat-chuyen-dong/01-cac-lop-cua-trai-dat.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/trai-dat-chuyen-dong/bai1.mjs [--repo] [lọc]
import {
  Q43,
  R32, R52, SQ, P45, T, PAL, LY, SC, CONV, doc, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob,
  earthCut, earthHalf, mantleBand, plate, ribbon, convCell, rockChunk, roundWin, card, lavaStream, ghost, leafyTree,
  bandBetween, wobble, dim, run,
} from "./kit14.mjs";
import { starField } from "../he-mat-troi/kit.mjs";

const L = "cac-lop-cua-trai-dat";

// ---------------------------------------------------------------------------
// w2: bốn lựa chọn 4:5, cùng nửa Trái Đất bổ đôi trên nền vũ trụ chàm.
function w2(kind) {
  const { W, H } = P45;
  const cx = W / 2 - 10, cy = 600, R = 330;
  let s = starField ? starField({ W, H, n: 40, seed: 4 }) : "";
  s += earthHalf(cx, cy, R, { spin: 40 });
  const topY = cy - R;
  if (kind === "waves") {
    // dải giấy kem mảnh cong từ một điểm trên vỏ đi xuyên các lớp
    const sx = cx - 40, sy = topY + 6;
    let d = "";
    for (const [ex, ey, bend] of [[-0.95, 0.25, -60], [-0.62, 0.8, -40], [-0.1, 1.0, 0], [0.45, 0.88, 40], [0.88, 0.42, 60]]) {
      const tx = cx + ex * R * 0.96, ty = cy + ey * R * 0.96;
      const mx = (sx + tx) / 2 + bend, my = (sy + ty) / 2 + Math.abs(bend) * 0.3;
      const pts = [], back = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20, u = 1 - t;
        const x = u * u * sx + 2 * u * t * mx + t * t * tx, y = u * u * sy + 2 * u * t * my + t * t * ty;
        const w = 2 + 4 * Math.sin(Math.PI * t);
        pts.push([x - w, y]);
        back.unshift([x + w, y]);
      }
      d += pD(poly([...pts, ...back]), "#FBF3DC", ' opacity="0.9"');
    }
    s += gD(d, "paperCut") + gD(cD(sx, sy, 12, T.vang_hoe), "paperFlat");
  } else if (kind === "dig") {
    // lỗ rất nông trên vỏ + xẻng nhỏ xám cắm bên cạnh
    const hx = cx - 20;
    s += gD(pD(`M${hx - 30} ${topY + 1} Q${hx} ${topY + 16} ${hx + 30} ${topY + 1} Z`, "#3A2A1E"), "paperCut");
    s += gD(pD(`M${hx - 34} ${topY + 2} Q${hx - 46} ${topY - 10} ${hx - 60} ${topY + 2} Z`, LY.crust.deep), "paperFlat");
    const x0 = hx + 70, y0 = topY - 4;
    s += gD(`<g transform="rotate(14 ${x0} ${y0})">${rect(x0 - 5, y0 - 170, 10, 140, "#9C6C42", ' rx="4"')}${rect(x0 - 22, y0 - 182, 44, 14, "#9C6C42", ' rx="7"')}${pD(`M${x0 - 28} ${y0 - 34} L${x0 + 28} ${y0 - 34} L${x0 + 24} ${y0 + 10} Q${x0} ${y0 + 34} ${x0 - 24} ${y0 + 10} Z`, SC.metal)}${pD(`M${x0 + 2} ${y0 - 34} L${x0 + 28} ${y0 - 34} L${x0 + 24} ${y0 + 10} Q${x0 + 12} ${y0 + 24} ${x0 + 2} ${y0 + 28} Z`, SC.metalDeep, ' opacity="0.6"')}</g>`);
  } else if (kind === "drill") {
    const x0 = cx + 30;
    // lỗ khoan mảnh dừng giữa lớp vỏ (vỏ rất mỏng: chỉ vài px), nên phóng to một chút ở chỗ khoan
    s += gD(rect(x0 - 2, topY, 4, 8, "#2A2018"), "paperCut");
    // tháp khoan xám: khung hình thang bằng dải đặc
    const bw = 70, h = 190, by = topY - 2;
    let tw = "";
    const bar = (xa, ya, xb, yb, w) => { const a = Math.atan2(yb - ya, xb - xa), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2; return poly([[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]]); };
    tw += bar(x0 - bw / 2, by, x0 - 8, by - h, 9) + bar(x0 + bw / 2, by, x0 + 8, by - h, 9);
    for (let i = 1; i <= 4; i++) {
      const t = i / 5, y = by - h * t, half = bw / 2 - (bw / 2 - 8) * t;
      tw += bar(x0 - half, y, x0 + half, y, 6);
      const t2 = (i - 1) / 5, y2 = by - h * t2, half2 = bw / 2 - (bw / 2 - 8) * t2;
      tw += bar(x0 - half2, y2, x0 + half, y, 4);
    }
    s += gD(pD(tw, SC.metal)) + gD(rect(x0 - 16, by - h - 14, 32, 16, SC.metalDeep, ' rx="3"'), "paperFlat");
    s += gD(rect(x0 - 50, by - 16, 100, 16, SC.metalDeep, ' rx="3"'), "paperFlat");
  } else if (kind === "space") {
    // vệ tinh nhỏ màu kem ở góc trên
    const x = 170, y = 150;
    s += gD(`<g transform="rotate(-18 ${x} ${y})">${rect(x - 120, y - 22, 78, 44, "#E9DFC6", ' rx="4"')}${rect(x + 42, y - 22, 78, 44, "#E9DFC6", ' rx="4"')}${rect(x - 42, y - 4, 84, 8, "#C9B993")}${rect(x - 30, y - 30, 60, 60, "#F6EED8", ' rx="8"')}${cD(x, y, 13, "#C9B993")}</g>`);
    s += gD(`<g transform="rotate(-18 ${x} ${y})">${rect(x - 112, y - 15, 62, 30, "#B5A98E", ' opacity="0.55"')}${rect(x + 50, y - 15, 62, 30, "#B5A98E", ' opacity="0.55"')}</g>`, "paperCut");
  }
  return doc(W, H, s, { seed: 5 });
}

// ---------------------------------------------------------------------------
// Đoạn 1 (giấy cắt, không có ảnh mỏ sâu hợp lệ): giếng mỏ thẳng đứng xuyên các lớp đá, đá ấm dần xuống đáy.
function readP1() {
  const { W, H } = R32;
  const gy = 230;
  let s = rect(-5, -5, W + 10, gy + 10, SC.sky);
  const bands = ["#9C978F", "#A79A88", "#B39478", "#BC8565", "#C4704A", LY.mantle.face];
  const step = (H - gy) / bands.length;
  bands.forEach((c, i) => {
    const wb = wobble(30 + i, 4, 55);
    s += gD(pD(bandBetween(-10, W + 10, (x) => gy + i * step + (i ? wb(x) : 0), () => H + 10), mix(c, "#000000", 0.12)), i ? "paperFlat" : "paperE");
    s += gD(pD(bandBetween(-10, W + 10, (x) => gy + i * step + 6 + (i ? wb(x) : 0), () => H + 10), c), "paperCut");
  });
  s += gD(pD(bandBetween(-10, W + 10, (x) => gy - 4 + wobble(3, 3, 50)(x), (x) => gy + 10), SC.grass), "paperCut");
  // giếng: dải tối thẳng đứng + ba đường hầm ngang ở các tầng
  const sx = W * 0.42, sw = 46;
  let shaft = rect(sx - sw / 2, gy - 4, sw, H - gy - 60, "#2A2018");
  [[0.32, 1, 260], [0.56, -1, 220], [0.8, 1, 300]].forEach(([t, dir, len]) => {
    const y = gy + (H - gy) * t;
    shaft += rect(dir > 0 ? sx : sx - len, y - 18, len, 36, "#2A2018", ' rx="14"');
  });
  s += gD(shaft, "paperCut");
  // vách gỗ giữ giếng (dải mảnh nâu) và đèn vàng trong hầm
  let lamps = "";
  [[0.32, 1, 260], [0.56, -1, 220], [0.8, 1, 300]].forEach(([t, dir, len]) => {
    const y = gy + (H - gy) * t;
    for (let k = 1; k <= 3; k++) lamps += cD(sx + dir * len * (k / 3.4), y - 6, 6, T.vang_hoe) + cD(sx + dir * len * (k / 3.4), y - 6, 14, T.vang_hoe_light, ' opacity="0.35"');
  });
  s += gD(lamps, "paperCut");
  // tháp giếng trên mặt đất
  const fx = sx, fy = gy - 4;
  s += gD(pD(poly([[fx - 60, fy], [fx - 10, fy - 120], [fx + 10, fy - 120], [fx + 60, fy], [fx + 44, fy], [fx + 4, fy - 100], [fx - 4, fy - 100], [fx - 44, fy]]), "#6E4D31"));
  s += gD(cD(fx, fy - 122, 18, "#523823"), "paperFlat");
  return docLight(W, H, s, { seed: 6 });
}

// ---------------------------------------------------------------------------
// Đoạn 2: Trái Đất cắt một góc tư (khung đọc 3:2) trên nền vũ trụ.
function readP2() {
  const { W, H } = R32;
  return doc(W, H, starField({ W, H, n: 34, seed: 9 }) + earthCut(W / 2, H / 2 + 6, 290), { seed: 4 });
}

// Lựa chọn q1: cùng góc tư, khung dọc, chỉ một lớp sáng.
function q1(lit) {
  const { W, H } = P45;
  return doc(W, H, starField({ W, H, n: 30, seed: 9 }) + earthCut(W / 2 - 20, H / 2 + 40, 350, { lit, dimK: 0.84 }), { seed: 4 });
}

// ---------------------------------------------------------------------------
// Dừng lại nghĩ: khung tròn, cùng khối đá manti.
function mantleBlock(cx, cy, w, h, { curved = false, seed = 3 } = {}) {
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const shape = curved
    ? `M${x0} ${y0 + 12} Q${cx} ${y0 - 14} ${x0 + w} ${y0 + 8} Q${x0 + w + 18} ${cy} ${x0 + w - 6} ${y0 + h} Q${cx} ${y0 + h + 18} ${x0 + 4} ${y0 + h - 6} Q${x0 - 16} ${cy} ${x0} ${y0 + 12} Z`
    : poly([[x0, y0 + 10], [x0 + w * 0.6, y0], [x0 + w, y0 + 14], [x0 + w - 8, y0 + h], [x0 + w * 0.3, y0 + h + 6], [x0 + 6, y0 + h - 8]]);
  let s = gD(pD(shape, LY.mantle.deep)) + gD(`<g transform="translate(-5 -7)">${pD(shape, LY.mantle.face)}</g>`, "paperFlat");
  // vân: thẳng (đứng yên) hay cong mềm (đang trườn)
  let v = "";
  for (let i = 0; i < 4; i++) {
    const y = y0 + h * (0.22 + i * 0.19);
    v += curved
      ? pD(`M${x0 + 20} ${y} Q${cx - w * 0.15} ${y - 26} ${cx + w * 0.05} ${y} Q${cx + w * 0.25} ${y + 26} ${x0 + w - 24} ${y - 4} L${x0 + w - 24} ${y + 6} Q${cx + w * 0.25} ${y + 36} ${cx + w * 0.05} ${y + 10} Q${cx - w * 0.15} ${y - 16} ${x0 + 20} ${y + 10} Z`, LY.mantle.light, ' opacity="0.75"')
      : rect(x0 + 24, y, w - 56, 9, LY.mantle.light, ' opacity="0.7" rx="4"');
  }
  return s + gD(`<g transform="translate(-5 -7)">${v}</g>`, "paperCut");
}
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r, cy + r * 0.45, 2 * r, r, "#E2D4B4");
    if (kind === "still") s += mantleBlock(cx, cy, 300, 180);
    else if (kind === "slow") {
      s += ghost(mantleBlock(cx - 60, cy, 300, 180, { curved: true }), 0.22) + ghost(mantleBlock(cx - 30, cy, 300, 180, { curved: true }), 0.4) + mantleBlock(cx, cy, 300, 180, { curved: true });
    } else {
      // vũng lỏng đỏ cam bắn tung thành giọt
      const py = cy + 70;
      s += gD(ell(cx, py, 190, 40, LY.magma.deep)) + gD(ell(cx - 4, py - 5, 176, 32, LY.magma.face), "paperFlat");
      s += gD(pD(`M${cx - 60} ${py - 20} Q${cx - 40} ${py - 120} ${cx - 10} ${py - 150} Q${cx} ${py - 80} ${cx + 20} ${py - 160} Q${cx + 40} ${py - 90} ${cx + 70} ${py - 20} Z`, LY.magma.face), "paperFlat");
      const rand = rng(8);
      let drops = "";
      for (let i = 0; i < 9; i++) {
        const a = -160 + i * 17 + rand() * 8, d = 150 + rand() * 60, [x, y] = at(cx, py - 60, d, a), rr = 9 + rand() * 9;
        drops += pD(`M${r2(x)} ${r2(y - rr * 1.6)} C${r2(x + rr)} ${r2(y - rr * 0.5)} ${r2(x + rr)} ${r2(y + rr)} ${r2(x)} ${r2(y + rr)} C${r2(x - rr)} ${r2(y + rr)} ${r2(x - rr)} ${r2(y - rr * 0.5)} ${r2(x)} ${r2(y - rr * 1.6)} Z`, i % 2 ? LY.magma.light : LY.magma.face);
      }
      s += gD(drops, "paperFlat");
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Đoạn 4: lát cắt manti giữa vỏ (trên) và nhân (dưới), hai ô đối lưu, dâng lên ở giữa.
function convection(W, H, { cells = 2, op = 1, coreH = 70, crustH = 34 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, LY.mantle.face);
  s += mantleBand(-10, W + 10, crustH - 6, H - coreH + 6, { cells, cellOp: op, w: Math.min(46, (H - coreH - crustH) * 0.14) });
  const wb = wobble(12, 4, 60);
  s += gD(pD(bandBetween(-10, W + 10, (x) => H - coreH + wb(x), () => H + 10), LY.outer.deep), "paperE");
  s += gD(pD(bandBetween(-10, W + 10, (x) => H - coreH + 8 + wb(x), () => H + 10), LY.outer.face), "paperCut");
  s += gD(pD(bandBetween(-10, W + 10, () => -10, (x) => crustH + wobble(13, 3, 60)(x)), LY.crust.deep), "paperE");
  s += gD(pD(bandBetween(-10, W + 10, () => -10, (x) => crustH - 6 + wobble(13, 3, 60)(x)), LY.crust.face), "paperCut");
  return s;
}
function readP4() {
  const { W, H } = R32;
  return docLight(W, H, convection(W, H), { seed: 7 });
}

// ---------------------------------------------------------------------------
// Đoạn 5 và q5: hai tấm mảng trên manti (đồi nhỏ, cây trên mặt).
function platesScene(W, H, kind = "now") {
  const sy = H * 0.3; // mặt mảng
  const gapX = W * 0.52;
  let s = rect(-5, -5, W + 10, sy + 10, SC.sky);
  const cold = kind === "stop";
  const cells = kind === "stop" ? 0 : 2;
  s += mantleBand(-10, W + 10, sy + 70, H + 10, { cells, cellOp: kind === "now" ? 0.5 : 0.5, seed: 4, cold, ghosts: 1 });
  const tc = 30, tl = 46;
  const gap = kind === "stop" ? 0 : kind === "faster" ? W * 0.17 : 12;
  const left = (dx = 0) => plate(-10 + dx, gapX - gap + dx, sy, { tc, tl, crust: "crust", seed: 3, grassTop: true });
  const right = (dx = 0) => plate(gapX + gap + dx, W + 10 + dx, sy, { tc, tl, crust: "crust", seed: 8, grassTop: true });
  if (kind === "faster") {
    // ba vệt mờ dài phía sau mỗi tấm (hai tấm lao ra hai phía)
    // hai tấm lao ra hai phía: ba bản mờ đầu mảng nằm trong khe rộng
    [0.16, 0.26, 0.4].forEach((op, i) => {
      const d = (3 - i) * W * 0.05;
      s += ghost(plate(gapX - gap - W * 0.2 + d, gapX - gap + d, sy, { tc, tl, crust: "crust", seed: 3 + i, grassTop: true }), op);
      s += ghost(plate(gapX + gap - d, gapX + gap + W * 0.2 - d, sy, { tc, tl, crust: "crust", seed: 8 + i, grassTop: true }), op);
    });
  }
  s += left() + right();
  // đồi nhỏ và cây trên tấm trái
  const hx = W * 0.24;
  s += gD(pD(`M${hx - 150} ${sy + 4} Q${hx - 40} ${sy - 90} ${hx + 70} ${sy + 4} Z`, SC.grassDeep), "paperFlat") + gD(pD(`M${hx - 130} ${sy + 4} Q${hx - 50} ${sy - 70} ${hx + 40} ${sy + 4} Z`, SC.grass), "paperCut");
  s += leafyTree(W * 0.75, sy + 2, Math.min(150, H * 0.2), 5);
  if (kind === "melt") {
    // hai tấm chảy rũ thành giọt cam xuống manti
    const rand = rng(21);
    let d = "";
    for (let i = 0; i < 9; i++) {
      const x = 40 + i * (W - 80) / 8 + (rand() - 0.5) * 30, y0 = sy + tc + tl - 4, len = 30 + rand() * 60, rr = 10 + rand() * 6;
      d += pD(`M${r2(x - rr * 0.7)} ${r2(y0)} L${r2(x + rr * 0.7)} ${r2(y0)} L${r2(x + rr * 0.45)} ${r2(y0 + len)} C${r2(x + rr * 1.1)} ${r2(y0 + len + rr * 0.6)} ${r2(x + rr * 0.8)} ${r2(y0 + len + rr * 2)} ${r2(x)} ${r2(y0 + len + rr * 2)} C${r2(x - rr * 0.8)} ${r2(y0 + len + rr * 2)} ${r2(x - rr * 1.1)} ${r2(y0 + len + rr * 0.6)} ${r2(x - rr * 0.45)} ${r2(y0 + len)} Z`, LY.magma.face);
    }
    s += gD(d, "paperFlat");
  }
  return s;
}
const readP5 = () => docLight(R32.W, R32.H, platesScene(R32.W, R32.H), { seed: 8 });
const q5 = (kind) => docLight(P45.W, P45.H, platesScene(P45.W, P45.H, kind), { seed: 8 });

// ---------------------------------------------------------------------------
// Thẻ Chơi (vuông, nền kem, vật cùng cỡ ở giữa).
function arrange(kind) {
  const { W, H } = SQ;
  const cx = 512, cy = 540;
  let s = "";
  if (kind === "crust") {
    const w = 640, h = 230, y0 = cy - h / 2 + 30;
    const slab = poly([[cx - w / 2, y0], [cx + w / 2, y0 + 6], [cx + w / 2 - 14, y0 + h], [cx - w / 2 + 10, y0 + h - 4]]);
    s += gD(pD(slab, LY.crust.deep)) + gD(`<g transform="translate(-4 -6)">${pD(slab, LY.crust.face)}</g>`, "paperFlat");
    s += gD(rect(cx - w / 2 + 30, y0 + 70, w - 90, 10, LY.crust.light, ' rx="5"') + rect(cx - w / 2 + 70, y0 + 140, w - 160, 10, LY.crust.light, ' rx="5"'), "paperCut");
    s += gD(pD(poly([[cx - w / 2, y0 - 2], [cx + w / 2, y0 + 4], [cx + w / 2, y0 + 30], [cx - w / 2, y0 + 26]]), "#7F5E3C"), "paperFlat");
    s += gD(pD(poly([[cx - w / 2, y0 - 12], [cx + w / 2, y0 - 6], [cx + w / 2, y0 + 10], [cx - w / 2, y0 + 6]]), SC.grass), "paperCut");
    s += leafyTree(cx + 150, y0 - 6, 220, 7);
  } else if (kind === "stiff") {
    s += rockChunk(cx, cy, 330, 230, LY.litho, { sharp: true, seed: 4, n: 7 });
    s += gD(pD(poly([[cx - 40, cy - 205], [cx - 22, cy - 205], [cx + 10, cy + 195], [cx - 8, cy + 195]]), LY.litho.deep), "paperCut");
  } else if (kind === "flowing") {
    s += mantleBlock(cx, cy, 560, 340, { curved: true });
  } else if (kind === "outer") {
    // vũng kim loại lỏng cam vàng, vòng gợn tròn
    s += gD(ell(cx, cy + 20, 320, 170, LY.outer.deep)) + gD(ell(cx - 6, cy + 10, 300, 152, LY.outer.face), "paperFlat");
    let rings = "";
    for (const [rx, ry] of [[210, 104], [130, 64], [56, 26]]) rings += pD(`M${cx - rx} ${cy + 10} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy + 10} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy + 10} Z M${cx - rx + 14} ${cy + 10} A${rx - 14} ${ry - 8} 0 1 1 ${cx + rx - 14} ${cy + 10} A${rx - 14} ${ry - 8} 0 1 1 ${cx - rx + 14} ${cy + 10} Z`, LY.outer.light, ' fill-rule="evenodd" opacity="0.85"');
    s += gD(rings, "paperCut");
  } else if (kind === "inner") {
    s += gD(cD(cx, cy, 300, LY.inner.light, ' opacity="0.35"'), "paperCut") + gD(cD(cx, cy, 250, LY.inner.light, ' opacity="0.45"'), "paperCut");
    s += gD(cD(cx, cy, 200, LY.inner.deep)) + gD(cD(cx - 8, cy - 10, 180, LY.inner.face), "paperFlat") + gD(cD(cx - 70, cy - 74, 54, "#FFFFFF", ' opacity="0.85"'), "paperCut");
  }
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// q4: bốn lựa chọn 4:5 nền kem, cận cảnh vật liệu (khác q1).
function q4(kind) {
  const { W, H } = P45;
  const cx = W / 2, cy = H / 2;
  let s = "";
  if (kind === "inner") {
    // mảng kim loại vàng trắng rắn, vân tinh thể góc cạnh
    const pts = [[cx - 300, cy - 220], [cx + 260, cy - 280], [cx + 320, cy + 180], [cx - 200, cy + 300], [cx - 330, cy + 40]];
    s += gD(pD(poly(pts), LY.inner.deep)) + gD(`<g transform="translate(-6 -8)">${pD(poly(pts), LY.inner.face)}</g>`, "paperFlat");
    const facets = [[[cx - 260, cy - 200], [cx - 20, cy - 230], [cx - 60, cy - 20], [cx - 280, cy + 10]], [[cx + 20, cy - 240], [cx + 240, cy - 260], [cx + 280, cy - 20], [cx - 10, cy]], [[cx - 40, cy + 30], [cx + 270, cy + 20], [cx + 290, cy + 160], [cx - 160, cy + 260]]];
    s += gD(facets.map((f, i) => pD(poly(f), i === 1 ? "#FFFFFF" : LY.inner.light, ` opacity="${i === 1 ? 0.7 : 0.85}"`)).join(""), "paperCut");
  } else if (kind === "mantle") {
    // cận cảnh một mảng đá đỏ cam rắn, mép chắc, vân cong (khác khối "đang trườn" của thẻ Chơi)
    s += rockChunk(cx, cy, 340, 400, LY.mantle, { seed: 12, n: 10, light: false });
    let v = "";
    for (let i = 0; i < 6; i++) {
      const y = cy - 260 + i * 95, a = 30 + (i % 2) * 20;
      v += pD(`M${cx - 250} ${y} Q${cx - 80} ${y - a} ${cx + 40} ${y + 10} Q${cx + 160} ${y + a} ${cx + 250} ${y - 6} L${cx + 250} ${y + 8} Q${cx + 160} ${y + a + 14} ${cx + 40} ${y + 24} Q${cx - 80} ${y - a + 14} ${cx - 250} ${y + 14} Z`, i % 2 ? LY.mantle.light : LY.mantle.deep, ' opacity="0.7"');
    }
    const id = "clipQ4m";
    s += `<defs><clipPath id="${id}"><path d="${blob(Array.from({ length: 10 }, (_, k) => at(cx - 10, cy - 12, 300, k * 36)))}"/></clipPath></defs><g clip-path="url(#${id})">${gD(v, "paperCut")}</g>`;
  } else if (kind === "outer") {
    s += gD(rect(-10, cy - 60, W + 20, H, LY.outer.deep), "paperFlat") + gD(rect(-10, cy - 50, W + 20, H, LY.outer.face), "paperCut");
    let rip = "";
    for (let i = 0; i < 5; i++) {
      const y = cy + 10 + i * 70, amp = 12 + i * 3;
      rip += pD(`M-10 ${y} Q${W * 0.25} ${y - amp} ${W * 0.5} ${y} Q${W * 0.75} ${y + amp} ${W + 10} ${y} L${W + 10} ${y + 14} Q${W * 0.75} ${y + amp + 14} ${W * 0.5} ${y + 14} Q${W * 0.25} ${y - amp + 14} -10 ${y + 14} Z`, LY.outer.light, ' opacity="0.8"');
    }
    s += gD(rip, "paperCut");
    // một giọt đang rơi, vòng gợn ngay dưới
    const dx = cx + 40, dy = cy - 230, rr = 40;
    s += gD(pD(`M${dx} ${dy - rr * 1.7} C${dx + rr} ${dy - rr * 0.5} ${dx + rr} ${dy + rr} ${dx} ${dy + rr} C${dx - rr} ${dy + rr} ${dx - rr} ${dy - rr * 0.5} ${dx} ${dy - rr * 1.7} Z`, LY.outer.face));
    s += gD(ell(dx, cy - 52, 90, 16, LY.outer.light), "paperCut");
  } else if (kind === "lava") {
    s += gD(rect(-10, -10, W + 20, H + 20, "#4A3E36"), "paperFlat");
    s += lavaStream(cx - 120, -20, cx + 80, H + 20, 120, 5);
  }
  return card(W, H, s);
}

// Từ vựng molten (khung 4:3): cùng dòng dung nham của q4_lava, vẽ lại ngang để không lệch khung thẻ từ.
function molten() {
  const { W, H } = Q43;
  let s = gD(rect(-10, -10, W + 20, H + 20, "#4A3E36"), "paperFlat");
  s += lavaStream(W * 0.2, -20, W * 0.62, H + 20, 110, 5);
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): hai khung cạnh nhau: sông băng trong thung lũng · lát cắt manti có vòng.
function openQ() {
  const { W, H } = R52;
  const fw = 470, fh = 350, y0 = 30;
  const frame = (x0, inner) => {
    const id = `clipOpen${x0}`;
    return gD(rect(x0 - 10, y0 - 10, fw + 20, fh + 20, T.giay_lom, ' rx="10"'), "paperLift") +
      `<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${fw}" height="${fh}" rx="6"/></clipPath></defs><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0})">${inner}</g></g>`;
  };
  // sông băng: hai sườn núi nâu xám, dòng băng trắng xanh uốn xuống, dải đá vụn sẫm
  let g = rect(0, 0, fw, fh, SC.sky);
  g += gD(pD(`M-10 ${fh} L-10 60 L80 10 L170 90 L240 40 L330 110 L420 30 L${fw + 10} 80 L${fw + 10} ${fh} Z`, "#8A8178"));
  g += gD(pD(`M60 20 L80 10 L110 40 Z M220 52 L240 40 L262 62 Z M400 44 L420 30 L446 50 Z`, SC.snow), "paperCut");
  const ice = `M150 90 Q240 120 230 190 Q215 260 300 ${fh + 10} L120 ${fh + 10} Q90 260 120 190 Q140 130 150 90 Z`;
  g += gD(pD(ice, "#CFE0EA")) + gD(pD(`M156 100 Q225 130 215 190 Q200 250 260 ${fh + 10} L160 ${fh + 10} Q130 260 150 190 Q160 140 156 100 Z`, "#EEF4F6"), "paperFlat");
  g += gD(pD(`M178 110 Q205 160 190 210 Q180 260 210 ${fh + 10} L198 ${fh + 10} Q168 260 178 210 Q190 160 170 112 Z`, "#6D655D", ' opacity="0.8"'), "paperCut");
  let s = frame(25, g);
  s += frame(W - 25 - fw, convection(fw, fh, { cells: 2, coreH: 50, crustH: 22 }));
  return docLight(W, H, s, { seed: 9 });
}

// ---------------------------------------------------------------------------
await run([
  [`${L}.w2.w2_waves`, () => w2("waves")],
  [`${L}.w2.w2_dig`, () => w2("dig")],
  [`${L}.w2.w2_drill`, () => w2("drill")],
  [`${L}.w2.w2_space`, () => w2("space")],
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_still`, () => think("still")],
  [`${L}.learn.read.read_think_slow`, () => think("slow")],
  [`${L}.learn.read.read_think_splash`, () => think("splash")],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.arrange.arrange_crust`, () => arrange("crust")],
  [`${L}.arrange.arrange_stiff`, () => arrange("stiff")],
  [`${L}.arrange.arrange_flowing`, () => arrange("flowing")],
  [`${L}.arrange.arrange_outer`, () => arrange("outer")],
  [`${L}.arrange.arrange_inner`, () => arrange("inner")],
  [`${L}.q1.q1_outer`, () => q1("outer")],
  [`${L}.q1.q1_inner`, () => q1("inner")],
  [`${L}.q1.q1_mantle`, () => q1("mantle")],
  [`${L}.q1.q1_crust`, () => q1("crust")],
  [`${L}.q4.q4_inner`, () => q4("inner")],
  [`${L}.q4.q4_mantle`, () => q4("mantle")],
  [`${L}.q4.q4_outer`, () => q4("outer")],
  [`${L}.q4.q4_lava`, () => q4("lava")],
  [`${L}.vocab.molten`, molten],
  [`${L}.q5.q5_stop`, () => q5("stop")],
  [`${L}.q5.q5_faster`, () => q5("faster")],
  [`${L}.q5.q5_melt`, () => q5("melt")],
  [`${L}.q5.q5_same`, () => q5("now")],
  [`${L}.open_response.open`, openQ],
], "sk104-1");
