// SK-108 (designer 2, 05/12): hình giấy cắt bài 5 "Thời kỳ băng hà và voi ma mút"
// (content/scientist/lich-su-trai-dat-va-su-song/05-thoi-ky-bang-ha.md, brief "[hình vẽ]"; mảnh riêng ở kit57.mjs).
// Cầu đất, eo biển, bờ biển là giấy cắt chung, không vẽ bờ biển thật hay bản đồ (luật ticket). Không xác, không cảnh săn.
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai5.mjs [--repo] [lọc]
import {
  R32, R85, R52, SQ, P45, Q43, T, F, gD, pD, cD, rect, ell, r2, rng, poly, mix, blob, tornBand, card, docLight, roundWin,
  lay, flakes, snowDots, sunPaper, cloudP, iceRange, woollyMammoth, woollyRhino, giantDeer, glyptodon, africanEle, fringe,
  M, run,
} from "./kit57.mjs";

const L5 = "thoi-ky-bang-ha";

// ---------------------------------------------------------------------------
// Nền chung
/** Đồng cỏ lạnh: trời nhạt, dải băng xa, cỏ úa có tuyết lấm tấm. gy = mép cỏ. */
function steppe(W, H, { gy = H * 0.62, ice = true, snow = 14, sky = F.skyCold, seed = 4 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, sky);
  if (ice) s += iceRange(W, gy - H * 0.16, H * 0.18, { seed });
  s += gD(pD(tornBand(-20, W + 20, gy - 8, H + 20, 7, seed), F.steppe.deep), "paperFlat");
  s += gD(pD(tornBand(-20, W + 20, gy, H + 20, 6, seed + 1), F.steppe.face), "paperCut");
  s += gD(pD(tornBand(-20, W + 20, gy + (H - gy) * 0.45, H + 20, 5, seed + 2), F.steppe.light, ' opacity="0.6"'), "paperCut");
  if (snow) s += snowDots(0, W, gy + 10, H - 10, snow, { seed: seed + 5, r: W / 70 });
  return s;
}
/** Biển nhìn ngang có sóng giấy từ y tới đáy khung. */
function seaFlat(W, H, y, { c = F.sea, seed = 3, waves = 5 } = {}) {
  const rand = rng(seed);
  let s = gD(rect(-5, y, W + 10, H - y + 5, c.deep), "paperFlat") + gD(rect(-5, y + 6, W + 10, H - y, c.face), "paperCut");
  let w = "";
  for (let i = 0; i < waves; i++) {
    const t = (i + 0.5) / waves, yy = y + 16 + t * (H - y - 30), len = 50 + t * 110, x = rand() * (W - len);
    w += pD(`M${r2(x)} ${r2(yy)} Q${r2(x + len / 2)} ${r2(yy - 6)} ${r2(x + len)} ${r2(yy)} Q${r2(x + len / 2)} ${r2(yy + 3)} ${r2(x)} ${r2(yy)} Z`, c.light, ' opacity="0.8"');
  }
  return s + gD(w, "paperCut");
}

// ---------------------------------------------------------------------------
// coastLevel: bờ đá nhìn ngang (mặt cắt), mép nước low | mid | high. Cùng bờ đá, cùng góc mọi khung.
function coastLevel(x0, y0, w, h, level = "mid", { bush = true } = {}) {
  const X = (k) => x0 + w * k, Y = (k) => y0 + h * k;
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, F.sky);
  s += cloudP(X(0.72), Y(0.2), w * 0.26, { seed: 3 });
  // bờ: đỉnh phẳng bên trái, dốc thoai thoải xuống phải
  const shore = [[X(-0.05), Y(1.05)], [X(-0.05), Y(0.34)], [X(0.18), Y(0.33)], [X(0.3), Y(0.4)], [X(0.46), Y(0.56)], [X(0.62), Y(0.72)], [X(0.8), Y(0.88)], [X(1.05), Y(0.98)], [X(1.05), Y(1.05)]];
  // dải cát, đá ở chân dốc (chỉ lộ khi nước thấp)
  s += gD(pD(poly(shore), F.rock.deep), "paperE") + gD(pD(poly(shore.map(([a, b]) => [a - 3, b + 6])), F.rock.face), "paperCut");
  s += gD(pD(poly([[X(0.4), Y(0.53)], [X(0.62), Y(0.72)], [X(0.8), Y(0.88)], [X(1.05), Y(0.98)], [X(1.05), Y(1.05)], [X(0.38), Y(1.05)]]), F.sandBeach.face), "paperFlat");
  let pb = "";
  for (const [kx, ky, r] of [[0.52, 0.66, 0.035], [0.66, 0.8, 0.03], [0.76, 0.9, 0.025], [0.46, 0.62, 0.025]]) pb += ell(X(kx), Y(ky), w * r * 1.3, w * r * 0.8, F.rock.light);
  s += gD(pb, "paperFlat");
  // cỏ, bụi trên đỉnh bờ
  s += gD(pD(poly([[X(-0.05), Y(0.36)], [X(-0.05), Y(0.31)], [X(0.18), Y(0.3)], [X(0.29), Y(0.37)], [X(0.18), Y(0.36)]]), F.grassGreen.face), "paperFlat");
  if (bush) {
    for (const [kx, r] of [[0.06, 0.06], [0.15, 0.05]]) s += gD(cD(X(kx), Y(0.3) - w * r * 0.4, w * r, F.grassGreen.deep), "paperE") + gD(cD(X(kx) - 3, Y(0.3) - w * r * 0.5, w * r * 0.82, F.grassGreen.face), "paperCut");
  }
  const wy = { low: 0.88, mid: 0.66, high: 0.46 }[level];
  s += gD(rect(x0 - 5, Y(wy), w + 10, h, F.sea.deep, ' opacity="0.95"'), "paperFlat") + gD(rect(x0 - 5, Y(wy) + 6, w + 10, h, F.sea.face, ' opacity="0.92"'), "paperCut");
  s += gD(pD(`M${X(0.6)} ${Y(wy) + 14} q${w * 0.08} -6 ${w * 0.16} 0 q-${w * 0.08} 3 -${w * 0.16} 0 Z M${X(0.82)} ${Y(wy) + 26} q${w * 0.06} -5 ${w * 0.12} 0 q-${w * 0.06} 3 -${w * 0.12} 0 Z`, F.sea.light), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// strait: hai vùng đất nhìn chéo từ trên cao, eo biển ở giữa. state: swim (biển rộng) | bridge (biển thấp, dải đất nối)
// | frozen (băng biển nứt rời) | drift (hai bờ xích sát) | high (biển cao, như swim nhưng mép cát hẹp) | cross (cầu đất + voi).
function strait(x0, y0, w, h, state = "swim") {
  const X = (k) => x0 + w * k, Y = (k) => y0 + h * k;
  const low = state === "bridge" || state === "cross";
  const shiftL = state === "drift" ? 0.09 : 0, shiftR = state === "drift" ? -0.09 : 0;
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, low ? F.seaPale.face : F.sea.face);
  // sóng nhỏ
  const rand = rng(state.length + 3);
  let wv = "";
  for (let i = 0; i < 8; i++) { const xx = X(0.25 + rand() * 0.5), yy = Y(0.1 + rand() * 0.8), ln = w * 0.06; wv += pD(`M${xx} ${yy} q${ln / 2} -5 ${ln} 0 q-${ln / 2} 3 -${ln} 0 Z`, F.sea.light, ' opacity="0.8"'); }
  if (state !== "frozen") s += gD(wv, "paperCut");
  const landL = (k) => [[X(-0.1 + k), Y(-0.1)], [X(0.3 + k), Y(-0.1)], [X(0.34 + k), Y(0.14)], [X(0.3 + k), Y(0.3)], [X(0.38 + k), Y(0.46)], [X(0.32 + k), Y(0.62)], [X(0.36 + k), Y(0.8)], [X(0.3 + k), Y(1.1)], [X(-0.1 + k), Y(1.1)]];
  const landR = (k) => [[X(1.1 + k), Y(-0.1)], [X(0.7 + k), Y(-0.1)], [X(0.66 + k), Y(0.16)], [X(0.7 + k), Y(0.34)], [X(0.62 + k), Y(0.5)], [X(0.68 + k), Y(0.66)], [X(0.64 + k), Y(0.84)], [X(0.7 + k), Y(1.1)], [X(1.1 + k), Y(1.1)]];
  const beach = low ? 0.05 : 0.018;
  // mép cát (lộ rộng khi biển thấp)
  s += gD(pD(blob(landL(shiftL + beach)), F.sandBeach.face), "paperFlat") + gD(pD(blob(landR(shiftR - beach)), F.sandBeach.face), "paperFlat");
  if (low) {
    // dải đất nối hai bờ ở giữa
    const br = [[X(0.3), Y(0.4)], [X(0.45), Y(0.44)], [X(0.56), Y(0.42)], [X(0.7), Y(0.44)], [X(0.7), Y(0.6)], [X(0.56), Y(0.62)], [X(0.44), Y(0.64)], [X(0.3), Y(0.6)]];
    s += gD(pD(blob(br), F.sandBeach.deep), "paperE") + gD(pD(blob(br.map(([a, b]) => [a, b - 4])), F.land.face), "paperCut");
    s += gD(pD(blob([[X(0.36), Y(0.48)], [X(0.5), Y(0.5)], [X(0.64), Y(0.48)], [X(0.6), Y(0.55)], [X(0.4), Y(0.56)]]), F.land.light, ' opacity="0.6"'), "paperCut");
  }
  s += gD(pD(blob(landL(shiftL)), F.land.deep), "paperE") + gD(pD(blob(landL(shiftL).map(([a, b]) => [a - 3, b - 4])), F.land.face), "paperCut");
  s += gD(pD(blob(landR(shiftR)), F.land.deep), "paperE") + gD(pD(blob(landR(shiftR).map(([a, b]) => [a - 3, b - 4])), F.land.face), "paperCut");
  // vài cụm cây lá kim trên đất (chấm xanh sẫm)
  let tr = "";
  for (const [kx, ky] of [[0.08, 0.2], [0.16, 0.7], [0.05, 0.86], [0.88, 0.24], [0.84, 0.76], [0.94, 0.56]]) tr += cD(X(kx + (kx < 0.5 ? shiftL : shiftR)), Y(ky), w * 0.035, F.grassGreen.deep);
  s += gD(tr, "paperFlat");
  if (state === "frozen") {
    let fl = "";
    const r2n = rng(11);
    for (let i = 0; i < 9; i++) {
      const cx = X(0.4 + r2n() * 0.2), cy = Y(0.06 + i * 0.105), rr = w * (0.045 + r2n() * 0.03);
      const pts = [];
      for (let k = 0; k < 6; k++) pts.push([cx + Math.cos(k * 1.05 + r2n()) * rr * 1.3, cy + Math.sin(k * 1.05 + r2n()) * rr * 0.8]);
      fl += poly(pts);
    }
    s += gD(pD(fl, F.ice.deep), "paperE") + gD(`<g transform="translate(-2 -3)">${pD(fl, F.ice.light)}</g>`, "paperCut");
  }
  if (state === "drift") {
    // vệt sóng giấy dọc mép bờ gợi chuyển động (không mũi tên)
    let mv = "";
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
      const xx = side < 0 ? X(0.42 + shiftL - 0.06 - i * 0.04) : X(0.58 + shiftR + 0.06 + i * 0.04);
      mv += pD(`M${xx} ${Y(0.2 + i * 0.05)} q${side * 8} ${h * 0.15} 0 ${h * 0.3} q${side * 4} -${h * 0.15} 0 -${h * 0.3} Z`, F.sea.light, ' opacity="0.9"');
    }
    s += gD(mv, "paperCut");
  }
  if (state === "cross") {
    for (const [kx, sc] of [[0.4, 0.17], [0.5, 0.19], [0.6, 0.17]]) s += woollyMammoth(X(kx), Y(0.56), (w / 1000) * sc * 1.6, { dir: 1 });
  }
  return s;
}

// ---------------------------------------------------------------------------
// iceBox: hộp nhựa trong nhìn ngang, cốc úp giữa hộp, băng dính vàng ngoài thành hộp.
// water: null | "half" | "tape" | "up" | "down" | "blur"; tape: bool; ice: null | "pile" | "melt"
function iceBox(x0, y0, w, h, { water = null, tape = false, ice = null, table = true } = {}) {
  const X = (k) => x0 + w * k, Y = (k) => y0 + h * k;
  let s = "";
  const bx0 = X(0.14), bx1 = X(0.86), by0 = Y(0.3), by1 = Y(0.84);
  // mặt bàn gỗ
  if (table) s += gD(rect(x0 - 5, by1 - 4, w + 10, h, F.wood.deep), "paperFlat") + gD(rect(x0 - 5, by1 + 4, w + 10, h, F.wood.face), "paperCut");
  // thành sau hộp (trong mờ)
  s += gD(rect(bx0, by0, bx1 - bx0, by1 - by0, "#DCE6E6", ' opacity="0.55" rx="10"'), "paperFlat");
  // nước
  const lev = { half: 0.6, tape: 0.6, up: 0.46, down: 0.72, blur: 0.6 }[water];
  const wy = lev ? by0 + (by1 - by0) * lev : null;
  // cốc úp (đáy cốc ở trên)
  const cw0 = (bx1 - bx0) * 0.26, cw1 = (bx1 - bx0) * 0.2, cx = (bx0 + bx1) / 2, ctop = by0 + (by1 - by0) * 0.26;
  const cup = poly([[cx - cw1, ctop], [cx + cw1, ctop], [cx + cw0, by1 - 6], [cx - cw0, by1 - 6]]);
  s += gD(pD(cup, "#C9B79A"), "paperE") + gD(`<g transform="translate(-2 -3)">${pD(cup, "#EFE3C8")}</g>`, "paperCut");
  s += gD(pD(poly([[cx - cw1 * 0.6, ctop + 10], [cx - cw1 * 0.3, ctop + 10], [cx - cw0 * 0.45, by1 - 16], [cx - cw0 * 0.75, by1 - 16]]), "#FFFFFF", ' opacity="0.5"'), "paperCut");
  if (wy && water !== "blur") {
    s += gD(rect(bx0 + 6, wy, bx1 - bx0 - 12, by1 - wy - 6, F.seaPale.face, ' opacity="0.78"'), "paperFlat");
    s += gD(rect(bx0 + 6, wy, bx1 - bx0 - 12, 8, F.seaPale.light, ' opacity="0.9"'), "paperCut");
  }
  if (water === "blur") {
    for (let i = 0; i < 6; i++) s += gD(rect(bx0 + 6, by0 + (by1 - by0) * (0.44 + i * 0.05), bx1 - bx0 - 12, (by1 - by0) * (0.56 - i * 0.05) - 6, F.seaPale.face, ' opacity="0.16"'), "paperCut");
  }
  // đá
  if (ice === "pile") {
    let cubes = "";
    const pos = [[-0.7, 0], [0, 0], [0.7, 0], [-0.35, -1], [0.35, -1], [0, -2]];
    const cs = cw1 * 0.62;
    for (const [kx, ky] of pos) {
      const xx = cx + kx * cs * 1.05, yy = ctop - cs * 0.55 + ky * cs * 0.9;
      cubes += gD(rect(xx - cs / 2 + 2, yy - cs / 2 + 3, cs, cs, F.ice.deep, ' rx="8"'), "paperE") + gD(rect(xx - cs / 2, yy - cs / 2, cs, cs, F.ice.face, ' rx="8"'), "paperCut") + gD(rect(xx - cs * 0.3, yy - cs * 0.32, cs * 0.25, cs * 0.18, "#FFFFFF", ' rx="4"'), "paperCut");
    }
    s += cubes;
  }
  if (ice === "melt") {
    let dr = "";
    for (const [kx, r] of [[-0.4, 8], [0.1, 10], [0.5, 7]]) dr += `M${cx + kx * cw1} ${ctop - r * 2.2} C${cx + kx * cw1 + r} ${ctop - r} ${cx + kx * cw1 + r} ${ctop} ${cx + kx * cw1} ${ctop} C${cx + kx * cw1 - r} ${ctop} ${cx + kx * cw1 - r} ${ctop - r} ${cx + kx * cw1} ${ctop - r * 2.2} Z `;
    s += gD(pD(dr, F.seaPale.deep), "paperCut");
  }
  // thành trước hộp: viền mép sáng (giấy mờ), vành trên
  s += gD(rect(bx0, by0, bx1 - bx0, by1 - by0, "#EEF4F4", ' opacity="0.22" rx="10"'), "paperCut");
  s += gD(rect(bx0 - 4, by0 - 6, bx1 - bx0 + 8, 12, "#CBD8D8", ' rx="6"'), "paperFlat");
  s += gD(rect(bx0, by0, 10, by1 - by0, "#F6FAFA", ' opacity="0.6"') + rect(bx1 - 10, by0, 10, by1 - by0, "#F6FAFA", ' opacity="0.6"'), "paperCut");
  if (tape) {
    const ty = by0 + (by1 - by0) * 0.6;
    s += gD(rect(bx0 - 8, ty, (bx1 - bx0) * 0.3, 18, T.vang_hoe), "paperFlat") + gD(rect(bx0 - 8, ty, (bx1 - bx0) * 0.3, 5, T.vang_hoe_light), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// valley: thung lũng chữ U nhìn dọc lòng. state: plain | ice | river | mammoths | scratch (đá xước)
function valley(x0, y0, w, h, state = "plain") {
  const X = (k) => x0 + w * k, Y = (k) => y0 + h * k;
  let s = rect(x0 - 5, y0 - 5, w + 10, h + 10, F.sky);
  s += cloudP(X(0.5), Y(0.14), w * 0.22, { seed: 5 });
  // núi xa cuối thung lũng
  s += gD(pD(poly([[X(0.2), Y(0.5)], [X(0.38), Y(0.26)], [X(0.5), Y(0.34)], [X(0.62), Y(0.22)], [X(0.8), Y(0.5)]]), "#A7B3B6"), "paperFlat");
  s += gD(pD(poly([[X(0.33), Y(0.32)], [X(0.38), Y(0.26)], [X(0.43), Y(0.31)]]) + poly([[X(0.57), Y(0.28)], [X(0.62), Y(0.22)], [X(0.67), Y(0.28)]]), F.snow), "paperCut");
  // đáy phẳng xanh
  s += gD(pD(poly([[X(-0.05), Y(1.05)], [X(0.3), Y(0.52)], [X(0.7), Y(0.52)], [X(1.05), Y(1.05)]]), F.grassGreen.deep), "paperFlat");
  s += gD(pD(poly([[X(0.02), Y(1.05)], [X(0.32), Y(0.54)], [X(0.68), Y(0.54)], [X(0.98), Y(1.05)]]), F.grassGreen.face), "paperCut");
  // vách dốc hai bên (chữ U)
  const wallL = [[X(-0.1), Y(-0.1)], [X(0.08), Y(0.06)], [X(0.2), Y(0.3)], [X(0.28), Y(0.48)], [X(0.32), Y(0.54)], [X(0.12), Y(0.8)], [X(-0.02), Y(1.06)], [X(-0.1), Y(1.06)]];
  const wallR = wallL.map(([a, b]) => [x0 + w - (a - x0), b]);
  for (const wl of [wallL, wallR]) s += gD(pD(blob(wl), F.rock.deep), "paperE") + gD(pD(blob(wl.map(([a, b]) => [a + (a < X(0.5) ? -4 : 4), b - 4])), F.rock.face), "paperCut");
  s += gD(pD(blob([[X(0.02), Y(0.2)], [X(0.14), Y(0.3)], [X(0.22), Y(0.46)], [X(0.12), Y(0.5)], [X(0.04), Y(0.4)]]), F.rock.light, ' opacity="0.6"') + pD(blob([[X(0.98), Y(0.2)], [X(0.86), Y(0.3)], [X(0.78), Y(0.46)], [X(0.88), Y(0.5)], [X(0.96), Y(0.4)]]), F.rock.light, ' opacity="0.6"'), "paperCut");
  // rừng thưa chân vách
  let tr = "";
  for (const [kx, ky, r] of [[0.16, 0.86, 0.04], [0.22, 0.74, 0.03], [0.84, 0.86, 0.04], [0.78, 0.74, 0.03], [0.3, 0.6, 0.02], [0.7, 0.6, 0.02]]) tr += pD(poly([[X(kx) - w * r, Y(ky)], [X(kx), Y(ky) - w * r * 3], [X(kx) + w * r, Y(ky)]]), F.grassGreen.deep);
  s += gD(tr, "paperFlat");
  if (state === "plain" || state === "scratch" || state === "mammoths") {
    // suối nhỏ
    s += gD(pD(`M${X(0.48)} ${Y(0.54)} C${X(0.46)} ${Y(0.7)} ${X(0.56)} ${Y(0.8)} ${X(0.5)} ${Y(1.05)} L${X(0.56)} ${Y(1.05)} C${X(0.6)} ${Y(0.8)} ${X(0.5)} ${Y(0.7)} ${X(0.51)} ${Y(0.54)} Z`, F.seaPale.face), "paperCut");
  }
  if (state === "river") {
    s += gD(pD(`M${X(0.42)} ${Y(0.54)} C${X(0.36)} ${Y(0.72)} ${X(0.5)} ${Y(0.84)} ${X(0.3)} ${Y(1.06)} L${X(0.72)} ${Y(1.06)} C${X(0.64)} ${Y(0.84)} ${X(0.6)} ${Y(0.72)} ${X(0.58)} ${Y(0.54)} Z`, "#9C7E58"), "paperFlat");
    let rp = "";
    for (let i = 0; i < 6; i++) { const yy = Y(0.6 + i * 0.07), xx = X(0.44 + (i % 2) * 0.05), ln = w * (0.06 + i * 0.012); rp += pD(`M${xx} ${yy} q${ln / 2} -6 ${ln} 0 q-${ln / 2} 3 -${ln} 0 Z`, "#C4A880"); }
    s += gD(rp, "paperCut");
  }
  if (state === "ice") {
    const ice = [[X(0.06), Y(1.06)], [X(0.12), Y(0.62)], [X(0.22), Y(0.4)], [X(0.32), Y(0.34)], [X(0.5), Y(0.36)], [X(0.68), Y(0.34)], [X(0.78), Y(0.4)], [X(0.88), Y(0.62)], [X(0.94), Y(1.06)]];
    s += gD(pD(blob(ice), F.ice.deep), "paperE") + gD(pD(blob(ice.map(([a, b]) => [a, b + 6])), F.ice.face), "paperCut");
    let cr = "";
    for (let i = 0; i < 5; i++) { const yy = Y(0.5 + i * 0.1); cr += pD(`M${X(0.2 + i * 0.01)} ${yy} Q${X(0.5)} ${yy + 18} ${X(0.8 - i * 0.01)} ${yy} L${X(0.8 - i * 0.01)} ${yy + 6} Q${X(0.5)} ${yy + 24} ${X(0.2 + i * 0.01)} ${yy + 6} Z`, F.ice.blue, ' opacity="0.6"'); }
    s += gD(cr, "paperCut");
  }
  if (state === "mammoths") s += woollyMammoth(X(0.38), Y(0.9), w / 1500, { graze: true }) + woollyMammoth(X(0.66), Y(0.8), w / 2000, { dir: -1 });
  if (state === "scratch") {
    const rk = [[X(0.6), Y(0.94)], [X(0.62), Y(0.8)], [X(0.72), Y(0.74)], [X(0.84), Y(0.78)], [X(0.88), Y(0.94)]];
    s += gD(pD(blob(rk), F.rock.deep), "paperE") + gD(pD(blob(rk.map(([a, b]) => [a - 2, b - 4])), "#A5A098"), "paperCut");
    let sc = "";
    for (let i = 0; i < 5; i++) { const yy = Y(0.8 + i * 0.022), xa = X(0.65 + i * 0.006); sc += poly([[xa, yy], [X(0.84), yy - h * 0.035], [X(0.84), yy - h * 0.035 + 4], [xa, yy + 4]]); }
    s += gD(pD(sc, "#E6E2DA"), "paperCut");
  }
  return s;
}

// ---------------------------------------------------------------------------
// Khởi động, Đọc
function w1() {
  const { W, H } = Q43;
  let s = steppe(W, H, { gy: H * 0.6, snow: 18 });
  s += woollyMammoth(W * 0.42, H * 0.9, 1.35);
  return card(W, H, s);
}
/** read_p2 (3:2): cùng một bờ biển hai khung cạnh nhau: biển cao (trái) rồi biển thấp lộ dải đất (phải). */
function p2() {
  const { W, H } = R32;
  const pad = 26, pw = (W - pad * 3) / 2, ph = H - pad * 2;
  const clip = (i, inner) => `<defs><clipPath id="cf${i}"><rect x="${pad + i * (pw + pad)}" y="${pad}" width="${pw}" height="${ph}" rx="16"/></clipPath></defs>` + gD(rect(pad + i * (pw + pad) - 6, pad - 6, pw + 12, ph + 12, T.giay_lom, ' rx="20"'), "paperLift") + `<g clip-path="url(#cf${i})">${inner}</g>`;
  let s = clip(0, strait(pad, pad, pw, ph, "swim")) + clip(1, strait(pad * 2 + pw, pad, pw, ph, "cross"));
  return docLight(W, H, s, { bg: T.diep });
}
function p4() {
  const { W, H } = R32;
  let s = steppe(W, H, { gy: H * 0.5, snow: 16, seed: 6 });
  s += giantDeer(W * 0.86, H * 0.6, 0.55, { dir: -1, graze: true }) + giantDeer(W * 0.72, H * 0.62, 0.6, { dir: -1 });
  s += woollyMammoth(W * 0.18, H * 0.66, 0.5) + woollyMammoth(W * 0.36, H * 0.7, 0.62) ;
  s += woollyRhino(W * 0.8, H * 0.94, 0.75, { dir: -1 });
  s += woollyMammoth(W * 0.42, H * 0.97, 0.9, { graze: true });
  return card(W, H, s);
}
const think = (level) => roundWin(R32.W, R32.H, (cx, cy, r) => coastLevel(cx - r, cy - r, r * 2, r * 2, level));

// ---------------------------------------------------------------------------
// Chơi: sáu thẻ vuông cùng nền kem
function cardSea() {
  const { W, H } = SQ, m = 70;
  return card(W, H, gD(rect(m - 10, m - 10, W - 2 * m + 20, H - 2 * m + 20, T.giay_lom, ' rx="30"'), "paperFlat") + `<defs><clipPath id="cs"><rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}" rx="24"/></clipPath></defs><g clip-path="url(#cs)">${coastLevel(m, m, W - 2 * m, H - 2 * m, "low")}</g>`);
}
function cardCross() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H * 0.3, F.skyCold);
  s += seaFlat(W, H, H * 0.3, { c: F.sea, seed: 5 });
  const strip = [[-20, H * 0.62], [W * 0.3, H * 0.58], [W * 0.6, H * 0.6], [W + 20, H * 0.56], [W + 20, H * 0.74], [W * 0.6, H * 0.76], [W * 0.3, H * 0.74], [-20, H * 0.78]];
  s += gD(pD(blob(strip), F.sandBeach.deep), "paperE") + gD(pD(blob(strip.map(([a, b]) => [a, b - 6])), F.land.face), "paperCut");
  s += snowDots(0, W, H * 0.6, H * 0.72, 6, { r: 12 });
  for (const [k, sc] of [[0.2, 0.42], [0.48, 0.48], [0.76, 0.42]]) s += woollyMammoth(W * k, H * 0.68, sc);
  return card(W, H, s);
}
function cardCool() {
  const { W, H } = SQ;
  let s = steppe(W, H, { gy: H * 0.6, ice: false, snow: 0, sky: F.skyGrey });
  s += sunPaper(W * 0.62, H * 0.24, W * 0.1, { pale: true });
  s += cloudP(W * 0.5, H * 0.32, W * 0.56, { col: "#B9BDBE", deep: "#9EA3A5", seed: 4 });
  // sương giá: nhiều vệt trắng mảnh trên cỏ
  let fr = "";
  const rand = rng(9);
  for (let i = 0; i < 26; i++) { const x = rand() * W, y = H * 0.64 + rand() * H * 0.32, l = 30 + rand() * 40; fr += `M${x} ${y} l${l * 0.2} -${l} l6 0 l-${l * 0.2 - 4} ${l} Z `; }
  s += gD(pD(fr, "#F6F6F2"), "paperCut") + snowDots(0, W, H * 0.62, H * 0.98, 16, { seed: 3, r: 14, col: "#F6F6F2" });
  return card(W, H, s);
}
function cardBridge() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.seaPale.face);
  let wv = "";
  for (const [kx, ky] of [[0.4, 0.2], [0.55, 0.32], [0.45, 0.82], [0.6, 0.9]]) wv += pD(`M${W * kx} ${H * ky} q30 -6 60 0 q-30 3 -60 0 Z`, F.sea.light);
  s += gD(wv, "paperCut");
  const landL = [[-20, -20], [W * 0.3, -20], [W * 0.34, H * 0.2], [W * 0.28, H * 0.36], [W * 0.34, H * 0.62], [W * 0.3, H * 0.8], [W * 0.34, H + 20], [-20, H + 20]];
  const landR = landL.map(([a, b]) => [W - a, b]);
  const br = [[W * 0.26, H * 0.4], [W * 0.5, H * 0.46], [W * 0.74, H * 0.4], [W * 0.74, H * 0.62], [W * 0.5, H * 0.58], [W * 0.26, H * 0.62]];
  for (const l of [landL, landR]) s += gD(pD(blob(l.map(([a, b]) => [a + (a < W / 2 ? 30 : -30), b])), F.sandBeach.face), "paperFlat");
  s += gD(pD(blob(br), F.sandBeach.deep), "paperE") + gD(pD(blob(br.map(([a, b]) => [a, b - 5])), F.land.face), "paperCut");
  s += gD(pD(blob([[W * 0.34, H * 0.48], [W * 0.5, H * 0.52], [W * 0.66, H * 0.48], [W * 0.6, H * 0.54], [W * 0.4, H * 0.55]]), F.land.light, ' opacity="0.6"'), "paperCut");
  for (const l of [landL, landR]) s += gD(pD(blob(l), F.land.deep), "paperE") + gD(pD(blob(l.map(([a, b]) => [a - 3, b - 4])), F.land.face), "paperCut");
  let tr = "";
  for (const [kx, ky] of [[0.1, 0.2], [0.16, 0.78], [0.9, 0.22], [0.86, 0.8]]) tr += cD(W * kx, H * ky, 34, F.grassGreen.deep);
  s += gD(tr, "paperFlat");
  return card(W, H, s);
}
function cardSnow() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  s += sunPaper(W * 0.78, H * 0.18, W * 0.08, { pale: true });
  // bụi lá xanh mùa hè lấp ló
  for (const [kx, ky, r] of [[0.2, 0.62, 0.11], [0.5, 0.56, 0.12], [0.8, 0.64, 0.1]]) s += gD(cD(W * kx, H * ky, W * r, F.grassGreen.deep), "paperE") + gD(cD(W * kx - 4, H * ky - 6, W * r * 0.85, F.grassGreen.face), "paperCut");
  const hill = [[-20, H + 20], [-20, H * 0.5], [W * 0.3, H * 0.4], [W * 0.6, H * 0.44], [W + 20, H * 0.36], [W + 20, H + 20]];
  // tuyết phủ đồi, phủ một nửa bụi lá
  const snowP = [[-20, H + 20], [-20, H * 0.68], [W * 0.12, H * 0.64], [W * 0.26, H * 0.68], [W * 0.42, H * 0.62], [W * 0.58, H * 0.64], [W * 0.72, H * 0.66], [W * 0.9, H * 0.6], [W + 20, H * 0.62], [W + 20, H + 20]];
  s += gD(pD(blob(snowP), F.snowDeep), "paperE") + gD(pD(blob(snowP.map(([a, b]) => [a, b + 8])), F.snow), "paperCut");
  s += gD(pD(blob([[W * 0.1, H * 0.8], [W * 0.4, H * 0.74], [W * 0.7, H * 0.82], [W * 0.4, H * 0.86]]), F.snowShade), "paperCut");
  void hill;
  return card(W, H, s);
}
function cardIce() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.skyCold);
  // đồi núi xám phía sau
  s += gD(pD(poly([[-20, H * 0.7], [W * 0.18, H * 0.34], [W * 0.36, H * 0.5], [W * 0.56, H * 0.26], [W * 0.8, H * 0.46], [W + 20, H * 0.36], [W + 20, H], [-20, H]]), F.rock.face), "paperE");
  // thung lũng xanh phía trước
  s += gD(pD(tornBand(-20, W + 20, H * 0.78, H + 20, 6, 4), F.grassGreen.face), "paperFlat");
  // băng phủ dày lấn xuống
  const ice = [[-20, H * 0.5], [W * 0.18, H * 0.3], [W * 0.36, H * 0.4], [W * 0.56, H * 0.22], [W * 0.8, H * 0.36], [W + 20, H * 0.3], [W + 20, H * 0.66], [W * 0.78, H * 0.72], [W * 0.62, H * 0.84], [W * 0.5, H * 0.88], [W * 0.38, H * 0.82], [W * 0.22, H * 0.72], [-20, H * 0.7]];
  s += gD(pD(blob(ice), F.ice.deep), "paperE") + gD(pD(blob(ice.map(([a, b]) => [a - 3, b - 6])), F.ice.face), "paperCut");
  let cr = "";
  for (let i = 0; i < 4; i++) cr += pD(`M${W * (0.2 + i * 0.16)} ${H * (0.5 + (i % 2) * 0.06)} l${W * 0.1} ${H * 0.04} l0 6 l-${W * 0.1} -${H * 0.04} Z`, F.ice.blue);
  s += gD(cr, "paperCut");
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Thí nghiệm
const expRound = (o) => roundWin(R32.W, R32.H, (cx, cy, r) => rect(cx - r, cy - r, 2 * r, 2 * r, "#EAF0EE") + iceBox(cx - r * 1.05, cy - r * 0.95, r * 2.1, r * 2.1, o));
const expStep = (o) => card(R85.W, R85.H, gD(rect(-5, R85.H * 0.84, R85.W + 10, R85.H, F.wood.deep), "paperFlat") + gD(rect(-5, R85.H * 0.84 + 8, R85.W + 10, R85.H, F.wood.face), "paperCut") + iceBox(R85.W * 0.1, -R85.H * 0.22, R85.W * 0.8, R85.H * 1.25, { ...o, table: false }));

// ---------------------------------------------------------------------------
// Quiz
function q2() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, F.skyCold);
  s += gD(pD(tornBand(-20, W + 20, H * 0.4, H * 0.46, 4, 3), "#B9C6C8"), "paperFlat"); // bờ bên kia mờ xa
  s += seaFlat(W, H, H * 0.45, { seed: 7 });
  const shore = [[-20, H + 20], [-20, H * 0.62], [W * 0.3, H * 0.6], [W * 0.5, H * 0.7], [W * 0.62, H * 0.82], [W * 0.7, H + 20]];
  s += gD(pD(blob(shore), F.steppe.deep), "paperE") + gD(pD(blob(shore.map(([a, b]) => [a - 3, b + 6])), F.steppe.face), "paperCut");
  s += snowDots(0, W * 0.5, H * 0.66, H * 0.96, 8, { r: 14 });
  s += woollyMammoth(W * 0.26, H * 0.88, 0.95);
  return card(W, H, s);
}
const q2opt = (state) => roundWin(P45.W, P45.H, (cx, cy, r) => strait(cx - r, cy - r, 2 * r, 2 * r, state));

function bankSeaLevel() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.sky);
  s += seaFlat(W, H, H * 0.52, { seed: 4 });
  // vách đá trái
  const cl = [[-20, -20], [W * 0.32, -20], [W * 0.36, H * 0.2], [W * 0.3, H * 0.4], [W * 0.36, H * 0.6], [W * 0.32, H * 0.8], [W * 0.38, H + 20], [-20, H + 20]];
  s += gD(pD(blob(cl), F.rockWarm.deep), "paperE") + gD(pD(blob(cl.map(([a, b]) => [a - 4, b])), F.rockWarm.face), "paperCut");
  s += gD(pD(blob([[W * 0.04, H * 0.1], [W * 0.24, H * 0.14], [W * 0.26, H * 0.3], [W * 0.06, H * 0.26]]), F.rockWarm.light, ' opacity="0.6"'), "paperCut");
  // đường mặt nước mảnh trắng chạy theo mặt biển
  s += gD(rect(W * 0.3, H * 0.52 - 4, W * 0.72, 9, "#FFFFFF"), "paperCut");
  s += gD(rect(W * 0.3, H * 0.52 + 4, W * 0.72, H * 0.48, F.sea.deep, ' opacity="0.25"'), "paperCut");
  return card(W, H, s);
}
function bankLandBridge() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H * 0.4, F.skyCold);
  s += seaFlat(W, H, H * 0.4, { seed: 9, c: F.seaPale });
  const head = (x0, sx) => [[x0, H * 0.4], [x0 + sx * W * 0.2, H * 0.36], [x0 + sx * W * 0.3, H * 0.44], [x0 + sx * W * 0.32, H * 0.62], [x0 + sx * W * 0.24, H * 0.7], [x0, H * 0.72]];
  for (const [x0, sx] of [[-20, 1], [W + 20, -1]]) s += gD(pD(blob(head(x0, sx)), F.land.deep), "paperE") + gD(pD(blob(head(x0, sx).map(([a, b]) => [a, b - 6])), F.land.face), "paperCut");
  const br = [[W * 0.22, H * 0.5], [W * 0.5, H * 0.52], [W * 0.78, H * 0.5], [W * 0.78, H * 0.6], [W * 0.5, H * 0.62], [W * 0.22, H * 0.6]];
  s += gD(pD(blob(br), F.sandBeach.deep), "paperE") + gD(pD(blob(br.map(([a, b]) => [a, b - 5])), F.land.light), "paperCut");
  return card(W, H, s);
}
function bankIceAge() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.skyGrey);
  s += cloudP(W * 0.3, H * 0.2, W * 0.36, { col: "#D2D5D4", deep: "#B4B8B8", seed: 7 });
  const back = [[-20, H * 0.62], [W * 0.2, H * 0.32], [W * 0.4, H * 0.48], [W * 0.62, H * 0.26], [W * 0.86, H * 0.46], [W + 20, H * 0.38], [W + 20, H + 20], [-20, H + 20]];
  s += gD(pD(blob(back), F.ice.deep), "paperE") + gD(pD(blob(back.map(([a, b]) => [a, b + 6])), F.ice.face), "paperCut");
  const front = [[-20, H * 0.82], [W * 0.3, H * 0.6], [W * 0.56, H * 0.72], [W * 0.8, H * 0.58], [W + 20, H * 0.7], [W + 20, H + 20], [-20, H + 20]];
  s += gD(pD(blob(front), F.snowDeep), "paperE") + gD(pD(blob(front.map(([a, b]) => [a, b + 6])), F.snow), "paperCut");
  return card(W, H, s);
}
function bankGrassland() {
  // SK-151: thẻ q3 `q3_grassland` (thay q3_tusk): đồng cỏ rộng, vài cụm cỏ vàng, trời nhạt, không con vật, không tuyết
  const { W, H } = SQ;
  let s = steppe(W, H, { gy: H * 0.5, ice: false, snow: 0, sky: F.skyCold, seed: 8 });
  const rand = rng(31);
  const tuft = (x, y, h, col) => {
    let b = "";
    for (let i = 0; i < 7; i++) {
      const dx = (i - 3) * h * 0.09, lean = (i - 3) * h * 0.07 + (rand() - 0.5) * h * 0.1, hh = h * (0.7 + rand() * 0.3);
      b += poly([[x + dx - 5, y], [x + dx + lean, y - hh], [x + dx + 5, y]]);
    }
    return gD(pD(b, col), "paperCut");
  };
  const spots = [[0.2, 0.6, 0.16], [0.52, 0.56, 0.12], [0.8, 0.62, 0.15], [0.34, 0.76, 0.2], [0.7, 0.82, 0.22], [0.12, 0.9, 0.18], [0.9, 0.94, 0.16]];
  for (const [kx, ky, kh] of spots) s += tuft(W * kx, H * ky, H * kh * 1.15, ky > 0.7 ? "#B9962E" : "#CDAE48");
  return card(W, H, s);
}
function q4() {
  const { W, H } = Q43;
  let s = steppe(W, H, { gy: H * 0.64, ice: false, snow: 22, sky: "#C7CDCE" });
  s += woollyMammoth(W * 0.46, H * 0.94, 1.3);
  s += flakes(0, 0, W, H, 70, { r: 9, seed: 4 });
  return card(W, H, s);
}
/** q4 lựa chọn (4:5 khung tròn): cận cảnh. */
function q4opt(kind) {
  return roundWin(P45.W, P45.H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, kind === "big_ears" || kind === "bare_skin" ? "#E7D3A4" : F.skyCold);
    const c = F.mammoth;
    const L = M(cx, cy, 1, 1);
    if (kind === "fur") {
      // sườn voi ma mút: nhiều lớp lông rủ chồng nhau
      s += rect(cx - r, cy - r, 2 * r, 2 * r, c.deep);
      for (let i = 0; i < 6; i++) {
        const y0 = cy - r + i * r * 0.36, col = i % 2 ? c.face : c.light;
        s += gD(pD(fringe(L, -r * 1.1, r * 1.1, y0 - cy, r * 0.42, 9, 3 + i, 0), i % 3 === 2 ? c.deep : col), "paperFlat");
      }
    }
    if (kind === "small_ears") {
      s += woollyMammoth(cx - r * 0.75, cy + r * 1.65, r / 115, { tusks: true });
    }
    if (kind === "big_ears") {
      s += africanEle(cx - r * 0.95, cy + r * 1.55, r / 125);
      // tai to xoè thêm: tai rộng che vai
      const E1 = F.ele, LL = M(cx - r * 0.95, cy + r * 1.55, r / 125, 1);
      const ear = blob([LL.pt(140, -262), LL.pt(40, -320), LL.pt(-30, -250), LL.pt(-20, -120), LL.pt(50, -80), LL.pt(120, -130), LL.pt(150, -200)]);
      s += lay(ear, { face: E1.ear, deep: E1.deep }, { f: "paperE" }) + gD(pD(blob([LL.pt(120, -250), LL.pt(40, -296), LL.pt(-6, -240), LL.pt(4, -140), LL.pt(56, -104), LL.pt(110, -144)]), E1.earIn, ' opacity="0.45"'), "paperCut");
    }
    if (kind === "bare_skin") {
      // da xám nhăn: nền xám + nếp nhăn sẫm, sáng
      s += rect(cx - r, cy - r, 2 * r, 2 * r, F.ele.face);
      let wr = "";
      const rand = rng(13);
      for (let i = 0; i < 16; i++) {
        const y = cy - r + (i + 0.5) * (2 * r) / 16 + (rand() - 0.5) * 10, amp = 8 + rand() * 8;
        wr += `M${cx - r} ${y} Q${cx - r / 2} ${y - amp} ${cx} ${y} T${cx + r} ${y} L${cx + r} ${y + 5} Q${cx + r / 2} ${y + 5 + amp} ${cx} ${y + 5} T${cx - r} ${y + 5} Z `;
      }
      s += gD(pD(wr, F.ele.deep, ' opacity="0.7"'), "paperCut");
      let cr = "";
      for (let i = 0; i < 14; i++) { const x = cx - r + rand() * 2 * r, y = cy - r + rand() * 2 * r; cr += `M${x} ${y} l${20 + rand() * 20} ${8} l0 4 l-${20 + rand() * 20} -8 Z `; }
      s += gD(pD(cr, F.ele.light, ' opacity="0.7"'), "paperCut");
    }
    return s;
  });
}
const q5 = () => card(Q43.W, Q43.H, valley(0, 0, Q43.W, Q43.H, "scratch"));
const q5opt = (state) => roundWin(P45.W, P45.H, (cx, cy, r) => valley(cx - r, cy - r, 2 * r, 2 * r, state));
function openIsland() {
  const { W, H } = R52;
  let s = rect(-5, -5, W + 10, H + 10, F.skyCold);
  s += gD(pD(tornBand(-20, W + 20, H * 0.36, H * 0.46, 4, 5), "#9FB09A"), "paperFlat"); // đất liền xa
  s += seaFlat(W, H, H * 0.44, { seed: 3, waves: 6 });
  const isl = [[W * 0.34, H * 0.86], [W * 0.4, H * 0.66], [W * 0.5, H * 0.6], [W * 0.62, H * 0.64], [W * 0.68, H * 0.86]];
  s += gD(pD(blob(isl), F.sandBeach.deep), "paperE") + gD(pD(blob(isl.map(([a, b]) => [a, b - 4])), F.land.face), "paperCut");
  s += woollyMammoth(W * 0.48, H * 0.76, 0.36);
  return card(W, H, s);
}
function reward() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, F.skyWarm);
  s += gD(pD(tornBand(-20, W + 20, H * 0.6, H + 20, 6, 3), "#C9B07A"), "paperFlat") + gD(pD(tornBand(-20, W + 20, H * 0.66, H + 20, 5, 4), "#D8C08C"), "paperCut");
  let tf = "";
  const rand = rng(5);
  for (let i = 0; i < 12; i++) { const x = rand() * W, y = H * 0.64 + rand() * H * 0.3; tf += `M${x} ${y} l-10 -40 l6 0 l10 36 Z M${x + 8} ${y} l6 -46 l6 0 l-4 46 Z `; }
  s += gD(pD(tf, "#A99A5E"), "paperFlat");
  s += glyptodon(W * 0.5, H * 0.84, 1.55);
  return card(W, H, s);
}

const N = (k) => `${L5}.${k}`;
await run([
  [N("w1"), w1],
  [N("learn.read.read_p2"), p2],
  [N("learn.read.read_p4"), p4],
  ...["lower", "higher", "same"].map((k) => [N(`learn.read.read_think_${k}`), () => think({ lower: "low", higher: "high", same: "mid" }[k])]),
  [N("arrange.arrange_sea"), cardSea],
  [N("arrange.arrange_cross"), cardCross],
  [N("arrange.arrange_cool"), cardCool],
  [N("arrange.arrange_bridge"), cardBridge],
  [N("arrange.arrange_snow"), cardSnow],
  [N("arrange.arrange_ice"), cardIce],
  [N("experiment.exp.exp_pred_up"), () => expRound({ water: "up", tape: true })],
  [N("experiment.exp.exp_pred_down"), () => expRound({ water: "down", tape: true })],
  [N("experiment.exp.exp_pred_same"), () => expRound({ water: "tape", tape: true })],
  [N("experiment.exp.exp_s1"), () => expStep({})],
  [N("experiment.exp.exp_s2"), () => expStep({ water: "half" })],
  [N("experiment.exp.exp_s3"), () => expStep({ water: "half", tape: true })],
  [N("experiment.exp.exp_s4"), () => expStep({ water: "half", tape: true, ice: "pile" })],
  [N("experiment.exp.exp_s5"), () => expStep({ water: "blur", tape: true, ice: "melt" })],
  [N("q2"), q2],
  ...["bridge", "frozen", "swim", "drift"].map((k) => [N(`q2.q2_${k}`), () => q2opt(k)]),
  [N("q3.q3_sea_level"), bankSeaLevel],
  [N("q3.q3_land_bridge"), bankLandBridge],
  [N("q3.q3_ice_age"), bankIceAge],
  [N("q3.q3_grassland"), bankGrassland],
  [N("q4"), q4],
  ...["fur", "small_ears", "big_ears", "bare_skin"].map((k) => [N(`q4.q4_${k}`), () => q4opt(k)]),
  [N("q5"), q5],
  ...["ice", "river", "mammoths", "always"].map((k) => [N(`q5.q5_${k}`), () => q5opt(k === "always" ? "plain" : k)]),
  [N("open_response.open"), openIsland],
  [N("reward.glyptodon"), reward],
], "sk108d2");
