// SK-067 đợt 2 (designer 24/11): mảnh giấy cắt thêm cho Discoverer #9 Nước đổi dạng, ngoài ice.mjs.
// Vỏ ốc, chuỗi bọt khí, mạng nhện, giọt sương, đĩa và cốc nước, nồi thuỷ tinh nước sôi, núi lửa có dung nham, dãy đồi khô,
// dãy núi bên vịnh. Mỗi hàm trả về một đoạn SVG gồm các lớp giấy (bóng của seaDefs: paperE, paperFlat, paperCut, paperDeep),
// không chữ, không số, không mũi tên, không nét viền (sợi tơ nhện là dải giấy mảnh tô kín), không gradient.
import { g, path, circle, r2, rng, blob, poly, mix } from "../he-mat-troi/lib.mjs";
import { T, SEA, SHORE } from "../dai-duong/sea.mjs";
import { roundPoly } from "./ice.mjs";

/** Màu thêm (token hoặc pha hai token). */
export const P2 = {
  shell: mix(T.giay, T.vang_hoe_light, 0.35), // vỏ ốc kem
  shellDeep: mix(T.giay_lom_deep, T.nau_dat, 0.25),
  shellBand: mix(T.nau_dat, T.giay_lom, 0.25), // vân nâu
  shellMouth: mix(T.nau_dat, T.muc_bong, 0.45), // lòng vỏ rỗng
  bubble: T.giay,
  silk: mix(T.chu_phu, T.giay, 0.42), // tơ nhện trên nền kem: nâu xám nhạt cho thấy được
  twig: mix(T.nau_dat, T.muc_bong, 0.3),
  twigLight: T.nau_dat,
  drop: T.giay,
  dropShade: mix(T.giay, T.cham, 0.22),
  dish: mix(T.giay_lom, T.giay_lom_deep, 0.5),
  dishDeep: T.giay_lom_deep,
  dishIn: mix(T.giay, T.giay_lom, 0.4),
  water: SEA.water[0],
  waterDeep: SEA.water[1],
  glass: mix(T.giay, T.cham, 0.1),
  lava: T.do_son,
  lavaHot: mix(T.do_son, T.vang_hoe, 0.55),
  lavaCore: T.vang_hoe,
  volcano: mix(T.nau_dat, T.than_tre, 0.45),
  volcanoDeep: mix(T.nau_dat, T.than_tre, 0.65),
  hillDry: mix(T.nau_dat, T.vang_hoe_light, 0.35),
  hillDryDeep: mix(T.nau_dat, T.muc_bong, 0.2),
  basin: mix(T.vang_hoe_light, T.giay_lom_deep, 0.5),
  salt: T.giay,
  saltCrack: mix(T.giay, T.giay_lom_deep, 0.45),
  mountain: mix(T.cham, T.giay_lom_deep, 0.45), // núi xám xanh
  mountainDeep: mix(T.cham, T.than_tre, 0.25),
  coldSea: mix(T.cham, T.gi_dong, 0.3),
  coldSeaDeep: T.cham_deep,
};

// ---------------------------------------------------------------------------
/**
 * Vỏ ốc xoắn nằm nghiêng (đỉnh xoắn chỉ sang phải, miệng vỏ ngửa lên bên trái). (x, y) = giữa đáy vỏ chạm cát; s = dài vỏ.
 * Lớp: bóng khối (lệch), thân vỏ kem, ba vòng xoắn nhỏ dần, vân nâu, miệng vỏ (lòng `mouth`), mép miệng sáng.
 */
export function shell({ x, y, s, mouth = P2.shellMouth, tint = null }) {
  const c = tint ? (col) => mix(col, tint, 0.38) : (col) => col;
  const id = `shellClip${Math.round(x)}${Math.round(y)}`;
  const body = blob([[x - s * 0.42, y - s * 0.12], [x - s * 0.3, y - s * 0.4], [x, y - s * 0.46], [x + s * 0.2, y - s * 0.36], [x + s * 0.5, y - s * 0.2], [x + s * 0.54, y - s * 0.1], [x + s * 0.3, y], [x - s * 0.1, y + s * 0.02], [x - s * 0.36, y - s * 0.02]]);
  let o = "";
  o += g(path(body, c(P2.shellDeep), ` transform="translate(${r2(s * 0.02)} ${r2(s * 0.04)})"`), "paperE");
  o += g(path(body, c(P2.shell)), "paperFlat");
  // vòng xoắn: ba elip nhỏ dần về phía đỉnh (phải)
  let whorl = "";
  [[0.24, 0.17, 0.15], [0.38, 0.13, 0.1], [0.48, 0.11, 0.06]].forEach(([dx, dy, r]) => {
    whorl += `<ellipse cx="${r2(x + s * dx)}" cy="${r2(y - s * dy)}" rx="${r2(s * r)}" ry="${r2(s * r * 0.8)}" fill="${c(mix(P2.shell, P2.shellDeep, 0.35))}"/>`;
  });
  o += g(whorl, "paperCut");
  // vân nâu: dải cong cắt theo thân vỏ
  o += `<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>`;
  let bands = "";
  for (const k of [-0.05, 0.12, 0.3]) {
    const bx = x + s * k;
    bands += path(`M${r2(bx - s * 0.02)} ${r2(y + s * 0.05)} Q${r2(bx + s * 0.1)} ${r2(y - s * 0.25)} ${r2(bx + s * 0.02)} ${r2(y - s * 0.5)} L${r2(bx + s * 0.07)} ${r2(y - s * 0.5)} Q${r2(bx + s * 0.15)} ${r2(y - s * 0.25)} ${r2(bx + s * 0.04)} ${r2(y + s * 0.05)} Z`, c(P2.shellBand), ` opacity="0.75"`);
  }
  o += `<g clip-path="url(#${id})">${g(bands, "paperCut")}</g>`;
  // miệng vỏ: elip nghiêng ngửa lên, mép sáng
  o += g(`<ellipse cx="${r2(x - s * 0.17)}" cy="${r2(y - s * 0.24)}" rx="${r2(s * 0.19)}" ry="${r2(s * 0.13)}" transform="rotate(-24 ${r2(x - s * 0.17)} ${r2(y - s * 0.24)})" fill="${c(mix(T.giay, P2.shell, 0.4))}"/>`, "paperFlat");
  o += g(`<ellipse cx="${r2(x - s * 0.165)}" cy="${r2(y - s * 0.235)}" rx="${r2(s * 0.14)}" ry="${r2(s * 0.085)}" transform="rotate(-24 ${r2(x - s * 0.165)} ${r2(y - s * 0.235)})" fill="${mouth}"/>`, "paperCut");
  return o;
}

/** Chuỗi bọt khí tròn từ (x0, y0) lên tới y1, lớn dần khi lên, hơi lắc ngang. */
export function bubbleChain({ x0, y0, y1, n = 7, r0 = 6, r1 = 16, sway = 14, seed = 3, color = P2.bubble }) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const y = y0 - (y0 - y1) * t;
    const x = x0 + Math.sin(t * Math.PI * 2.2) * sway + (rand() - 0.5) * 4;
    const r = r0 + (r1 - r0) * t;
    s += circle(x, y, r, color, ` opacity="0.92"`);
    s += circle(x - r * 0.35, y - r * 0.35, r * 0.28, mix(color, T.cham, 0.12));
  }
  return g(s, "paperFlat");
}

// ---------------------------------------------------------------------------
/** Dải giấy mảnh tô kín nối a → b (sợi tơ, cành mảnh), bề rộng w. */
function strip(a, b, w, fill) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * w / 2, ny = (dx / L) * w / 2;
  return path(poly([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]), fill);
}

/** Cành cây mảnh có một nhánh phụ, từ (x0, y0) tới (x1, y1). */
export function twig({ x0, y0, x1, y1, w = 16, side = 1 }) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const main = poly([[x0, y0 - w / 2], [mx, my - w * 0.4], [x1, y1 - w * 0.15], [x1, y1 + w * 0.15], [mx, my + w * 0.4], [x0, y0 + w / 2]]);
  const bx = x0 + (x1 - x0) * 0.62, by = y0 + (y1 - y0) * 0.62;
  const branch = poly([[bx - 5, by], [bx + side * 40, by - 70], [bx + side * 46, by - 66], [bx + 6, by]]);
  return g(path(main, P2.twig) + path(branch, P2.twig), "paperE") + g(path(poly([[x0, y0 - w * 0.4], [mx, my - w * 0.32], [x1, y1 - w * 0.1], [mx, my - w * 0.1]]), P2.twigLight), "paperCut");
}

/**
 * Mạng nhện tròn tâm (cx, cy), bán kính rx × ry, `spokes` nan, `rings` vòng; neo vào các điểm `anchors` (đầu cành).
 * drops: "full" | "few" | "none" (giọt sương tròn đọng trên sợi).
 */
export function spiderWeb({ cx, cy, rx, ry, spokes = 14, rings = 9, anchors = [], drops = "none", seed = 5, w = 3.2 }) {
  const rand = rng(seed);
  const pt = (k, rr) => {
    const a = (Math.PI * 2 * k) / spokes - Math.PI / 2;
    return [cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr];
  };
  let silk = "";
  for (let k = 0; k < spokes; k++) silk += strip([cx, cy], pt(k, 1), w, P2.silk);
  for (const [ax, ay, k] of anchors) silk += strip(pt(k, 1), [ax, ay], w, P2.silk);
  const ringR = (j) => 0.16 + (0.84 * (j + 1)) / rings;
  for (let j = 0; j < rings; j++) {
    for (let k = 0; k < spokes; k++) {
      // vòng hơi võng vào trong giữa hai nan
      silk += strip(pt(k, ringR(j)), pt(k + 1, ringR(j)), w * 0.85, P2.silk);
    }
  }
  let d = "";
  if (drops !== "none") {
    const keep = drops === "full" ? 1 : 0.07;
    for (let j = 0; j < rings; j++) {
      for (let k = 0; k < spokes; k++) {
        for (const t of [0.25, 0.5, 0.75]) {
          if (rand() > keep) continue;
          const a = pt(k, ringR(j)), b = pt(k + 1, ringR(j));
          const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t + 1;
          const r = (drops === "full" ? 6 : 5) + rand() * 3.5;
          d += circle(x + r * 0.15, y + r * 0.2, r, P2.dropShade) + circle(x, y, r, P2.drop) + circle(x - r * 0.3, y - r * 0.32, r * 0.3, mix(P2.drop, T.vang_hoe_light, 0.6));
        }
      }
    }
  }
  return g(silk, "paperCut") + (d ? g(d, "paperFlat") : "");
}

// ---------------------------------------------------------------------------
/** Đĩa nông nhìn chéo: vành, lòng đĩa, nước (level 0–1 = rộng mặt nước so với lòng đĩa). (x, y) = tâm vành; w = ngang. */
export function dish({ x, y, w, level = 1 }) {
  const h = w * 0.34;
  let s = "";
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(y + h * 0.12)}" rx="${r2(w / 2)}" ry="${r2(h / 2)}" fill="${P2.dishDeep}"/>`, "paperE");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(w / 2)}" ry="${r2(h / 2)}" fill="${P2.dish}"/>`, "paperFlat");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(y + h * 0.04)}" rx="${r2(w * 0.4)}" ry="${r2(h * 0.36)}" fill="${P2.dishIn}"/>`, "paperCut");
  if (level > 0) {
    const k = 0.4 * (0.55 + 0.45 * level);
    s += g(`<ellipse cx="${r2(x)}" cy="${r2(y + h * 0.07)}" rx="${r2(w * k)}" ry="${r2(h * k * 0.9)}" fill="${P2.water}"/>`, "paperCut");
    s += g(path(`M${r2(x - w * k * 0.6)} ${r2(y)} Q${r2(x - w * k * 0.2)} ${r2(y - h * 0.08)} ${r2(x + w * k * 0.1)} ${r2(y - h * 0.02)} Q${r2(x - w * k * 0.2)} ${r2(y - h * 0.02)} ${r2(x - w * k * 0.6)} ${r2(y)} Z`, SEA.surfaceLight), "paperCut");
  }
  return s;
}

/** Cốc sâu hẹp nhìn chéo, có nước gần đầy. (x, yTop) = tâm miệng cốc; w = ngang; h = cao. */
export function cup({ x, yTop, w, h, level = 0.8 }) {
  const ry = w * 0.17;
  const body = roundPoly([[x - w / 2, yTop], [x + w / 2, yTop], [x + w * 0.44, yTop + h], [x - w * 0.44, yTop + h]], 10);
  let s = "";
  s += g(path(body, P2.dishDeep, ` transform="translate(5 6)"`), "paperE");
  s += g(path(body, P2.dish), "paperFlat");
  // thân cốc trước: nước nhìn qua lớp giấy trong mờ
  const wl = yTop + h * (1 - level);
  s += g(path(roundPoly([[x - w * 0.47, wl], [x + w * 0.47, wl], [x + w * 0.42, yTop + h - 6], [x - w * 0.42, yTop + h - 6]], 8), P2.waterDeep, ` opacity="0.55"`), "paperCut");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(yTop)}" rx="${r2(w / 2)}" ry="${r2(ry)}" fill="${P2.dishDeep}"/>`, "paperCut");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(yTop + 3)}" rx="${r2(w * 0.43)}" ry="${r2(ry * 0.78)}" fill="${P2.water}"/>`, "paperCut");
  s += g(path(poly([[x - w * 0.36, yTop + h * 0.25], [x - w * 0.29, yTop + h * 0.25], [x - w * 0.27, yTop + h * 0.85], [x - w * 0.34, yTop + h * 0.85]]), T.giay, ` opacity="0.55"`), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
/**
 * Nồi thuỷ tinh trong suốt đang đun, nhìn ngang: thấy nước bên trong, bọt to trồi từ đáy, mặt nước gồ lên sùng sục,
 * làn trắng mỏng phía trên (giọt nước nhỏ, Quyết định 5). Đặt trên mặt bếp trơn, không thấy lửa.
 * (x, yBase) = giữa đáy nồi; w = ngang thân; h = cao thân.
 */
export function boilingPot({ x, yBase, w, h, seed = 9 }) {
  const rand = rng(seed);
  const top = yBase - h, L = x - w / 2, R = x + w / 2;
  const water = top + h * 0.2;
  let s = "";
  // quai hai bên (giấy xám kim loại)
  const metal = mix(T.chu_phu, T.giay_lom_deep, 0.45);
  s += g(path(roundPoly([[L - w * 0.12, top + h * 0.16], [L + 4, top + h * 0.16], [L + 4, top + h * 0.28], [L - w * 0.12, top + h * 0.28]], 8), metal) + path(roundPoly([[R - 4, top + h * 0.16], [R + w * 0.12, top + h * 0.16], [R + w * 0.12, top + h * 0.28], [R - 4, top + h * 0.28]], 8), metal), "paperE");
  // thân thuỷ tinh (sau), nước
  const bodyD = roundPoly([[L, top], [R, top], [R, yBase], [L, yBase]], 26);
  s += g(path(bodyD, P2.glass, ` opacity="0.9"`), "paperE");
  // mặt nước gồ lên nhiều vòm (sôi)
  let surf = `M${r2(L + 8)} ${r2(yBase - 10)} L${r2(L + 8)} ${r2(water)}`;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const x0 = L + 8 + ((w - 16) * i) / n, x1 = L + 8 + ((w - 16) * (i + 1)) / n;
    const up = i % 2 ? 16 : 30 + rand() * 10;
    surf += ` Q${r2((x0 + x1) / 2)} ${r2(water - up)} ${r2(x1)} ${r2(water)}`;
  }
  surf += ` L${r2(R - 8)} ${r2(yBase - 10)} Z`;
  s += g(path(surf, P2.water), "paperCut");
  s += g(path(roundPoly([[L + 8, water + h * 0.42], [R - 8, water + h * 0.42], [R - 8, yBase - 10], [L + 8, yBase - 10]], 18), P2.waterDeep), "paperCut");
  // bọt to trồi lên (giấy sáng), nhỏ ở đáy, to gần mặt; rải ngẫu nhiên, có cụm
  let bb = "";
  for (let i = 0; i < 26; i++) {
    const t = Math.pow(rand(), 0.8);
    const yy = yBase - 24 - (yBase - 24 - (water + 18)) * t;
    const xx = L + 24 + rand() * (w - 48);
    const r = 5 + t * 20 + rand() * 5;
    bb += circle(xx, yy, r, T.giay, ` opacity="0.9"`) + circle(xx - r * 0.35, yy - r * 0.35, r * 0.28, mix(T.giay, T.cham, 0.14));
  }
  s += g(bb, "paperFlat");
  // vành miệng nồi, vệt sáng thân thuỷ tinh
  s += g(path(roundPoly([[L - 6, top - 6], [R + 6, top - 6], [R + 6, top + 10], [L - 6, top + 10]], 7), mix(P2.glass, T.cham, 0.12)), "paperFlat");
  s += g(path(poly([[L + w * 0.06, top + 26], [L + w * 0.1, top + 26], [L + w * 0.1, yBase - 30], [L + w * 0.06, yBase - 30]]), T.giay, ` opacity="0.6"`), "paperCut");
  // làn trắng mỏng phía trên (giọt nước nhỏ), giấy trong mờ, tách thành vài cụm
  let mist = "";
  [[x - w * 0.24, top - 46, 62], [x + w * 0.06, top - 90, 78], [x + w * 0.3, top - 40, 54], [x - w * 0.08, top - 160, 60], [x + w * 0.22, top - 150, 44]].forEach(([mx, my, r], i) => {
    mist += path(blob([[mx - r, my + r * 0.2], [mx - r * 0.5, my - r * 0.5], [mx + r * 0.1, my - r * 0.7], [mx + r * 0.8, my - r * 0.25], [mx + r, my + r * 0.25], [mx + r * 0.2, my + r * 0.45]]), T.giay, ` opacity="${i >= 3 ? 0.55 : 0.8}"`);
  });
  s += g(mist, "paperFlat");
  return s;
}

// ---------------------------------------------------------------------------
/** Núi lửa sườn thoải nâu sẫm, một dòng dung nham đỏ son chảy xuống (ba lớp: đỏ son, cam, lõi vàng hoè). Không lửa, khói. */
export function volcanoLava({ W, H, peakX, peakY, baseY }) {
  let s = "";
  const mtn = `M${-20} ${baseY} C${r2(W * 0.15)} ${r2(baseY - 40)} ${r2(peakX - W * 0.32)} ${r2(peakY + 90)} ${r2(peakX - W * 0.09)} ${r2(peakY + 6)} L${r2(peakX + W * 0.07)} ${r2(peakY)} C${r2(peakX + W * 0.3)} ${r2(peakY + 100)} ${r2(W * 0.9)} ${r2(baseY - 50)} ${W + 20} ${r2(baseY - 20)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`;
  s += g(path(mtn, P2.volcanoDeep, ` transform="translate(8 6)"`), "paperE");
  s += g(path(mtn, P2.volcano), "paperFlat");
  // dòng dung nham: dải uốn từ miệng xuống chân, rộng dần
  const flow = (k, col, f) => {
    const x0 = peakX - W * 0.01;
    return path(`M${r2(x0 - 16 * k)} ${r2(peakY + 8)} C${r2(x0 - 60 * k)} ${r2(peakY + (baseY - peakY) * 0.35)} ${r2(x0 + 50)} ${r2(peakY + (baseY - peakY) * 0.6)} ${r2(x0 - 40 - 60 * k)} ${r2(H + 20)} L${r2(x0 + 40 + 60 * k)} ${r2(H + 20)} C${r2(x0 + 120)} ${r2(peakY + (baseY - peakY) * 0.6)} ${r2(x0 + 10 * k)} ${r2(peakY + (baseY - peakY) * 0.35)} ${r2(x0 + 16 * k)} ${r2(peakY + 8)} Z`, col);
  };
  s += g(flow(1.6, P2.lava), "paperE");
  s += g(flow(0.95, P2.lavaHot), "paperFlat");
  s += g(flow(0.4, P2.lavaCore), "paperCut");
  return s;
}

/** Dãy đồi khô nâu đất: dãy sau sẫm hơn, đỉnh lệch với dãy trước (không chồng lệch thành nét viền); chân là lòng chảo màu cát từ yFlat. */
export function dryHills({ W, H, yHills, yFlat }) {
  let s = "";
  const ridge = (bumps, col, f) => {
    let d = `M-20 ${r2(yFlat + 10)} L-20 ${r2(yFlat - 30)}`;
    for (const [cx, hw, top] of bumps) d += ` L${r2(cx - hw)} ${r2(yFlat - 30)} C${r2(cx - hw * 0.5)} ${r2(top)} ${r2(cx + hw * 0.5)} ${r2(top)} ${r2(cx + hw)} ${r2(yFlat - 30)}`;
    return g(path(d + ` L${W + 20} ${r2(yFlat - 30)} L${W + 20} ${r2(yFlat + 10)} Z`, col), f);
  };
  const span = yFlat - yHills;
  s += ridge([[W * 0.3, W * 0.3, yHills], [W * 0.78, W * 0.3, yHills + span * 0.12]], P2.hillDryDeep, "paperE");
  s += ridge([[W * 0.06, W * 0.22, yHills + span * 0.4], [W * 0.55, W * 0.26, yHills + span * 0.3], [W * 1.0, W * 0.24, yHills + span * 0.45]], P2.hillDry, "paperE");
  s += g(path(`M-20 ${r2(yFlat)} C${r2(W * 0.3)} ${r2(yFlat - 8)} ${r2(W * 0.7)} ${r2(yFlat + 6)} ${W + 20} ${r2(yFlat - 4)} L${W + 20} ${H + 20} L-20 ${H + 20} Z`, P2.basin), "paperE");
  return s;
}

/**
 * Dãy núi xám xanh bên vịnh: mỗi đỉnh là một khối giấy nhọn, sườn phải phủ một mặt khuất sẫm hơn (không chồng lệch,
 * để không thành nét viền). peaks = [[x đỉnh, y đỉnh, nửa bề rộng chân], ...]. snow: mũ tuyết răng cưa trên đỉnh.
 */
export function bayMountains({ W, H, ySea, peaks, snow = false }) {
  let s = "", shade = "", caps = "";
  for (const [px, py, hw] of peaks) {
    const L = [px - hw, ySea + 4], R = [px + hw, ySea + 4], top = [px, py];
    s += path(`M${r2(L[0])} ${r2(L[1])} L${r2(px - hw * 0.08)} ${r2(py + 14)} Q${r2(px)} ${r2(py - 4)} ${r2(px + hw * 0.08)} ${r2(py + 14)} L${r2(R[0])} ${r2(R[1])} Z`, P2.mountain);
    shade += path(poly([[px + hw * 0.04, py + 10], [R[0], R[1]], [px + hw * 0.28, ySea + 4]]), P2.mountainDeep, ` opacity="0.55"`);
    if (snow) {
      const k = 0.34, yb = py + (ySea - py) * k, xl = px - hw * k, xr = px + hw * k;
      let d = `M${r2(xl)} ${r2(yb)} L${r2(px - hw * 0.08)} ${r2(py + 14)} Q${r2(px)} ${r2(py - 4)} ${r2(px + hw * 0.08)} ${r2(py + 14)} L${r2(xr)} ${r2(yb)}`;
      const n = 5;
      for (let i = 1; i <= n; i++) {
        const x = xr - ((xr - xl) * i) / n;
        d += ` L${r2(x + (xr - xl) / n / 2)} ${r2(yb - (i % 2 ? 22 : 8))} L${r2(x)} ${r2(yb + (i % 2 ? 0 : 6))}`;
      }
      caps += path(d + " Z", T.giay);
    }
  }
  return g(s, "paperE") + g(shade, "paperCut") + (caps ? g(caps, "paperFlat") : "");
}

export { strip };
