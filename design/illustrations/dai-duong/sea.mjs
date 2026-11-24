// SK-066 · Discoverer #8 Đại dương: bộ mảnh giấy cắt biển (style E).
// Dùng lại helpers của #7 (design/illustrations/he-mat-troi/lib.mjs); không sửa lib.mjs, kit.mjs.
// Mỗi hàm trả về một đoạn SVG gồm các lớp giấy (bóng paperE/paperFlat), không chữ, không số, không mũi tên,
// không nét viền, không gradient. "Mờ dần" chỉ bằng giấy trong mờ xếp bậc (như vị trí trăng ở #7).
// Nền sáng (trời kem) dùng bóng nâu mực (muc_bong); mảnh nằm trong nước sẫm dùng bóng mực đen (paperDeep).
import { T as T7, g, path, circle, r2, rng, blob, poly, mix } from "../he-mat-troi/lib.mjs";

/** Token của #7 cộng các token #8 cần mà lib #7 chưa có (packages/design-tokens/tokens.json). */
export const T = { ...T7, nau_dat: "#8A5E3B", gi_dong_deep: "#2F5B57", diep_tham: "#E6D9BC", chu_phu: "#4E4336", do_son_deep: "#6E2216" };

/** Màu biển: mọi màu là token hoặc pha giữa hai token (ghi pha gì). */
export const SEA = {
  sky: T.giay, // dải trời kem nhạt
  surface: T.gi_dong, // đường mặt nước mảnh
  surfaceLight: mix(T.gi_dong, T.giay, 0.62), // ngọn sóng giấy
  // các lớp nước, từ mặt xuống sâu: gỉ đồng nhạt → gỉ đồng → chàm → chàm sẫm gần đen
  water: [
    mix(T.gi_dong, T.giay, 0.45), // 0 gỉ đồng sáng (nước nông, có nắng); 45 % sau duyệt mẫu 23/11
    mix(T.gi_dong, T.giay, 0.3), // 1
    T.gi_dong, // 2 gỉ đồng
    mix(T.gi_dong, T.cham, 0.6), // 3 xanh lam (gỉ đồng sang chàm)
    T.cham, // 4 chàm
    T.cham_deep, // 5 chàm sẫm
    mix(T.cham_deep, T.than_tre, 0.5), // 6 gần đen
  ],
  // đất: mặt cắt vỏ Trái Đất dưới đáy biển
  ground: T.nau_dat,
  groundMid: mix(T.nau_dat, T.muc_bong, 0.22),
  groundDeep: mix(T.nau_dat, T.muc_bong, 0.5),
  sand: mix(T.vang_hoe_light, T.giay_lom_deep, 0.55), // bãi cát, đáy thềm nông
  silt: mix(mix(T.giay_lom_deep, T.nau_dat, 0.3), T.cham, 0.2), // bùn đáy biển sâu (nâu xám): giấy lõm sẫm pha nâu đất, ngả chàm
  grass: "#6E9A45", // như PAL.land của #7 (SK-063 C.grass)
  grassDeep: "#4F7F3A", // như PAL.landDeep của #7
  trunk: mix(T.nau_dat, T.muc_bong, 0.3),
  // sinh vật, ánh sáng
  ray: T.vang_hoe_light,
  weed: mix(T.la_tre, T.vang_hoe_deep, 0.55), // rong mơ vàng nâu
  weedDeep: mix(T.la_tre, T.vang_hoe_deep, 0.25),
  fish: mix(T.giay_lom, T.giay, 0.4),
  fishDeep: mix(T.giay_lom_deep, T.gi_dong, 0.25),
  squid: mix(T.giay_lom, T.do_son, 0.12), // mực nhạt màu, hơi hồng
  squidDeep: mix(T.giay_lom_deep, T.do_son, 0.18),
  glow: T.vang_hoe,
  glowLight: T.vang_hoe_light,
};

/** Bộ lọc giấy cho nền sáng (bóng nâu mực) và cho mảnh trong nước sẫm (bóng mực đen). */
export function seaDefs(seed = 8, extra = "") {
  const disp = `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${seed}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>`;
  const f = (id, dy, sd, color, op, h = "135%") =>
    `<filter id="${id}" x="-10%" y="-10%" width="120%" height="${h}">${disp}<feDropShadow in="d" dx="0" dy="${dy}" stdDeviation="${sd}" flood-color="${color}" flood-opacity="${op}"/></filter>`;
  return `<defs>
${f("paperE", 5, 4, "#2A1A08", 0.3)}
${f("paperLift", 9, 8, "#2A1A08", 0.38, "140%")}
${f("paperFlat", 3, 2.5, "#2A1A08", 0.22)}
${f("paperDeep", 5, 4.5, "#06080D", 0.5)}
<filter id="paperCut" x="-10%" y="-10%" width="120%" height="120%">${disp}</filter>
${extra}</defs>`;
}

export function seaDoc(w, h, body, { seed = 8, bg = SEA.sky, extraDefs = "" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${seaDefs(seed, extraDefs)}<rect width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`;
}

let uid = 0;
const nextId = (p) => `${p}${++uid}`;

/** Mép giấy cắt tay: đường gợn nhẹ nằm ngang từ x0 tới x1 ở độ cao y (biên độ amp, bước step). */
function wavyTop(x0, x1, y, amp, step, seed) {
  const rand = rng(seed);
  const pts = [];
  for (let x = x0; x <= x1 + step; x += step) pts.push([Math.min(x, x1), y + (rand() - 0.5) * 2 * amp]);
  return pts;
}

// ---------------------------------------------------------------------------
// Các lớp nước: mỗi lớp là một tờ giấy phủ từ `top` xuống đáy khung, tờ sau (sẫm hơn) đè lên tờ trước, nên
// bóng giấy rơi ở mép trên mỗi lớp. bands = [[top, màu], ...] theo thứ tự từ mặt xuống. Lớp nằm dưới mặt
// sáng (nền trời) dùng bóng nâu; từ lớp `deepFrom` trở đi dùng bóng mực đen (paperDeep). flatFirst: lớp đầu mép
// thẳng, không bóng (nằm ngay dưới đường mặt nước); tắt khi lớp đầu đã là tờ sóng riêng.
export function waterBands({ W, H, bands, x0 = -20, x1 = null, amp = 3, deepFrom = 3, seed = 31, flatFirst = true }) {
  const xr = x1 ?? W + 20;
  let s = "";
  bands.forEach(([top, color], i) => {
    const flat = i === 0 && flatFirst;
    const edge = wavyTop(x0, xr, top, flat ? 0 : amp, 64, seed + i * 7);
    const d = poly([...edge, [xr, H + 20], [x0, H + 20]]);
    s += g(path(d, color), flat ? null : i >= deepFrom ? "paperDeep" : "paperE");
  });
  return s;
}

/** Đường mặt nước: dải giấy gỉ đồng mảnh nằm ngang (sơ đồ mặt cắt). */
export function surfaceStrip({ x0, x1, y, h = 8, color = SEA.surface }) {
  return g(path(poly(wavyTop(x0, x1, y - h / 2, 1, 80, 5).concat([[x1, y + h / 2], [x0, y + h / 2]])), color), "paperFlat");
}

/** Mặt nước có sóng giấy: hàng ngọn sóng tròn thấp (hai lớp: sóng sẫm sau, sóng sáng trước, lệch nửa bước). */
export function waveSurface({ x0, x1, y, len = 86, amp = 16, back = SEA.surface, front = SEA.surfaceLight, H }) {
  const crest = (off, a, yy) => {
    let d = `M${r2(x0 - len)} ${r2(H + 20)} L${r2(x0 - len)} ${r2(yy)}`;
    for (let x = x0 - len + off; x < x1 + len; x += len) {
      d += ` Q${r2(x + len / 2)} ${r2(yy - a * 2)} ${r2(x + len)} ${r2(yy)}`;
    }
    return d + ` L${r2(x1 + len)} ${r2(H + 20)} Z`;
  };
  return g(path(crest(len / 2, amp * 0.8, y - 6), back), "paperFlat") + g(path(crest(0, amp, y + 6), front), "paperE");
}

// ---------------------------------------------------------------------------
// Mặt cắt đáy biển. profile = [[x, y], ...] từ trái sang phải (mặt đất, đáy biển). Bốn lớp giấy chạy theo
// profile: lớp mặt (cát ở bờ và thềm, bùn nâu xám ở đáy sâu), thân đất nâu, hai vỉa đất sẫm dần bên dưới. Phần nhô trên mặt nước
// (đất liền, đảo) phủ cỏ: grassZones = [[xa, xb], ...], chỉ phủ phần cao hơn yGrass.
export function seabed({ W, H, profile, sandUntil, skin = 16, mid = 86, deep = 180, grassZones = [], yGrass = 0 }) {
  const close = (pts, dy = 0) => poly([...pts.map(([x, y]) => [x, y + dy]), [W + 40, H + 40], [-40, H + 40]]);
  const ext = [[-40, profile[0][1]], ...profile, [W + 40, profile[profile.length - 1][1]]];
  const idSand = nextId("clipSand");
  let s = "";
  // lớp mặt: bùn đáy sâu toàn tuyến, rồi cát đè lên phần gần bờ
  s += g(path(close(ext), SEA.silt), "paperE");
  s += `<defs><clipPath id="${idSand}"><rect x="-40" y="-40" width="${r2(sandUntil + 40)}" height="${H + 80}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${idSand})">${g(path(close(ext), SEA.sand), "paperCut")}</g>`;
  // cỏ trên phần đất nổi
  for (const [xa, xb] of grassZones) {
    const id = nextId("clipGrass");
    s += `<defs><clipPath id="${id}"><rect x="${r2(xa)}" y="-40" width="${r2(xb - xa)}" height="${r2(yGrass + 40)}"/></clipPath></defs>`;
    s += `<g clip-path="url(#${id})">${g(path(close(ext), SEA.grass), "paperCut")}</g>`;
  }
  s += g(path(close(ext, skin), SEA.ground), "paperE");
  s += g(path(close(ext, mid), SEA.groundMid), "paperFlat");
  s += g(path(close(ext, deep), SEA.groundDeep), "paperFlat");
  return s;
}

/**
 * Điểm mặt cắt của một núi trên đáy biển (núi ngầm, đảo núi lửa): sườn lõm, thoải ở chân, dốc dần lên đỉnh.
 * cx: tâm; base: độ cao chân núi (đáy biển); half: nửa bề rộng chân; peak: độ cao đỉnh; top: nửa bề rộng
 * đỉnh tròn (0 = đỉnh nhọn); p: độ lõm sườn (lớn hơn = chân xoè rộng, thân núi mảnh hơn).
 */
export function mountainPts({ cx, base, half, peak, top = 0, p = 2, n = 9 }) {
  const side = (sgn) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n; // 0 ở chân, 1 ở vai
      const x = cx + sgn * (top + (half - top) * (1 - t));
      const y = base - (base - peak) * Math.pow(t, p) * (top ? 0.9 : 1);
      pts.push([x, y]);
    }
    return pts;
  };
  const left = side(-1);
  const right = side(1).reverse();
  const crown = [];
  if (top) {
    const yS = left[left.length - 1][1];
    for (let i = 1; i < 6; i++) {
      const a = Math.PI * (1 - i / 6);
      crown.push([cx + top * Math.cos(a), yS - (yS - peak) * Math.sin(a)]);
    }
  }
  return [...left, ...crown, ...right];
}

/** Đồi xanh nhỏ trên bờ: vòm hai lớp (lớp sẫm sau, lớp sáng trước). */
export function hill({ x, y, w, h }) {
  const dome = (cx, cy, ww, hh) => `M${r2(cx - ww / 2)} ${r2(cy)} C${r2(cx - ww / 2)} ${r2(cy - hh * 0.9)} ${r2(cx - ww * 0.18)} ${r2(cy - hh)} ${r2(cx)} ${r2(cy - hh)} C${r2(cx + ww * 0.2)} ${r2(cy - hh)} ${r2(cx + ww / 2)} ${r2(cy - hh * 0.85)} ${r2(cx + ww / 2)} ${r2(cy)} Z`;
  return g(path(dome(x + w * 0.12, y + 2, w * 0.86, h * 0.78), SEA.grassDeep)) + g(path(dome(x, y + 4, w, h * 0.72), SEA.grass), "paperFlat");
}

/** Cây giấy nhỏ: thân, tán tròn hai lớp. (x, y) là gốc cây; s = cỡ tán. */
export function tree({ x, y, s = 22 }) {
  const trunk = poly([[x - s * 0.12, y + 2], [x + s * 0.12, y + 2], [x + s * 0.09, y - s * 0.9], [x - s * 0.09, y - s * 0.9]]);
  return g(path(trunk, SEA.trunk), "paperFlat") + g(circle(x + s * 0.06, y - s * 1.28, s * 0.62, SEA.grassDeep)) + g(circle(x - s * 0.04, y - s * 1.36, s * 0.5, SEA.grass), "paperFlat");
}

// ---------------------------------------------------------------------------
// Tia nắng trong nước: dải giấy vàng hoè nhạt trong mờ, xiên nhẹ, mỗi tia ba đoạn mờ dần rồi tắt (giấy trong
// mờ xếp bậc, không gradient). rays = [[x đỉnh, độ dài], ...]; đỉnh tia nằm dưới mặt nước ở y0.
export function sunShafts({ y0, rays, slant = 0.22, w = 30, opacity = 0.5 }) {
  let s = "";
  for (const [x, len] of rays) {
    const seg = [0, 0.5, 0.78, 1];
    const ops = [opacity, opacity * 0.6, opacity * 0.3];
    for (let i = 0; i < 3; i++) {
      const a = y0 + len * seg[i], b = y0 + len * seg[i + 1];
      const wa = w * (1 - seg[i] * 0.45), wb = w * (1 - seg[i + 1] * 0.45);
      const xa = x + (a - y0) * slant, xb = x + (b - y0) * slant;
      const quad = poly([[xa - wa / 2, a], [xa + wa / 2, a], [xb + wb / 2, b], [xb - wb / 2, b]]);
      s += path(quad, SEA.ray, ` opacity="${r2(ops[i])}"`);
    }
  }
  return g(s, "paperCut");
}

// ---------------------------------------------------------------------------
// Rong mơ nổi ngay dưới mặt nước: một đám lá vàng nâu xoè nhiều hướng (không rủ thành hình nhọn), có vài phao tròn.
// Ba lớp: đám lá sẫm phía sau, lá sáng phía trước, phao tròn.
export function seaweedClump({ x, y, s = 1, seed = 4 }) {
  const rand = rng(seed);
  const leaf = (cx, cy, len, ang, wid) => {
    const a = (ang * Math.PI) / 180, nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
    const tx = cx + Math.cos(a) * len, ty = cy + Math.sin(a) * len;
    const mx = (cx + tx) / 2, my = (cy + ty) / 2;
    return `M${r2(cx)} ${r2(cy)} Q${r2(mx + nx * wid)} ${r2(my + ny * wid)} ${r2(tx)} ${r2(ty)} Q${r2(mx - nx * wid)} ${r2(my - ny * wid)} ${r2(cx)} ${r2(cy)} Z`;
  };
  // các cụm gốc nằm dọc một đường ngang, lá toả ra mọi phía (trên ngang, dưới chéo)
  const hubs = [[-48, 4], [-16, -2], [18, 6], [50, 0]];
  let back = "", front = "", floats = "";
  hubs.forEach(([hx, hy], i) => {
    const cx = x + hx * s, cy = y + hy * s;
    for (let k = 0; k < 6; k++) {
      const ang = -160 + k * 64 + (rand() - 0.5) * 30 + i * 11;
      const len = (22 + rand() * 18) * s;
      const d = leaf(cx, cy, len, ang, 6.5 * s);
      if ((k + i) % 2) back += d;
      else front += d;
    }
    floats += circle(cx + (rand() - 0.5) * 22 * s, cy + (8 + rand() * 10) * s, (3.6 + rand() * 1.6) * s, mix(SEA.weed, T.vang_hoe_light, 0.35));
  });
  const mass = blob(hubs.map(([hx, hy], i) => [x + hx * s * 1.1, y + hy * s + (i % 2 ? -10 : 12) * s]).concat([[x + 40 * s, y + 16 * s], [x - 30 * s, y + 18 * s]]).sort((p, q) => Math.atan2(p[1] - y, p[0] - x) - Math.atan2(q[1] - y, q[0] - x)));
  return g(path(mass + " " + back, SEA.weedDeep), "paperE") + g(path(front, SEA.weed), "paperFlat") + g(floats, "paperFlat");
}

/** Một con cá nhỏ nhìn ngang, đầu quay sang phải (dir = 1) hay trái (-1): thân bầu dục, đuôi, vây lưng. Không mắt. */
export function fish({ x, y, s = 1, dir = 1, body = SEA.fish, deep = SEA.fishDeep }) {
  const L = 34 * s, Hh = 11 * s;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) scale(${dir} 1)"`;
  const bodyD = `M${r2(L / 2)} 0 C${r2(L * 0.3)} ${r2(-Hh)} ${r2(-L * 0.3)} ${r2(-Hh)} ${r2(-L / 2)} 0 C${r2(-L * 0.3)} ${r2(Hh)} ${r2(L * 0.3)} ${r2(Hh)} ${r2(L / 2)} 0 Z`;
  const tail = poly([[-L * 0.42, 0], [-L * 0.78, -Hh * 0.95], [-L * 0.7, 0], [-L * 0.78, Hh * 0.95]]);
  const fin = poly([[-L * 0.08, -Hh * 0.8], [L * 0.12, -Hh * 0.8], [-L * 0.14, -Hh * 1.45]]);
  return `<g${tf}>${path(tail, deep)}${path(fin, deep)}${path(bodyD, body)}</g>`;
}

/** Đàn cá: các con cùng hướng, xếp lệch như đang bơi cùng nhau. spots = [[dx, dy, scale], ...]. */
export function fishSchool({ x, y, spots, dir = 1, s = 1 }) {
  let inner = "";
  for (const [dx, dy, k] of spots) inner += fish({ x: x + dx * s, y: y + dy * s, s: k * s, dir });
  return g(inner, "paperFlat");
}

// ---------------------------------------------------------------------------
/**
 * Mực nhạt màu đang bơi: thân bầu (đầu thân tròn), vây thoi bo tròn ôm đầu thân,
 * tám tay gợn và hai tua dài (đầu tua phình) toả về phía sau. Không mắt. Dựng dọc trục x (đầu thân ở -x) rồi xoay
 * `rot` độ; bóng giấy đặt ở nhóm ngoài để luôn rơi xuống dưới.
 */
export function squid({ x, y, s = 1, rot = 0 }) {
  const L = 92 * s, Wd = 36 * s;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  const tip = -L / 2, col = L / 2;
  // thân: đầu thân tròn nhỏ, phình ở khoảng 60 %, thu lại ở cổ
  const mantle = `M${r2(tip)} 0 C${r2(tip)} ${r2(-Wd * 0.4)} ${r2(tip + L * 0.3)} ${r2(-Wd * 0.56)} ${r2(tip + L * 0.62)} ${r2(-Wd * 0.52)} C${r2(col - 8 * s)} ${r2(-Wd * 0.48)} ${r2(col)} ${r2(-Wd * 0.4)} ${r2(col)} ${r2(-Wd * 0.34)} L${r2(col)} ${r2(Wd * 0.34)} C${r2(col)} ${r2(Wd * 0.4)} ${r2(col - 8 * s)} ${r2(Wd * 0.48)} ${r2(tip + L * 0.62)} ${r2(Wd * 0.52)} C${r2(tip + L * 0.3)} ${r2(Wd * 0.56)} ${r2(tip)} ${r2(Wd * 0.4)} ${r2(tip)} 0 Z`;
  // vây: tấm thoi bo tròn mọi góc (đường cong trơn qua bốn điểm), ôm đầu thân; đầu mực tròn, không nhọn như mũi tên
  const fin = blob([[tip - 4 * s, 0], [tip + L * 0.2, -Wd * 0.88], [tip + L * 0.44, 0], [tip + L * 0.2, Wd * 0.88]]);
  const head = `M${r2(col - 2)} ${r2(-Wd * 0.32)} C${r2(col + 8 * s)} ${r2(-Wd * 0.36)} ${r2(col + 16 * s)} ${r2(-Wd * 0.28)} ${r2(col + 17 * s)} 0 C${r2(col + 16 * s)} ${r2(Wd * 0.28)} ${r2(col + 8 * s)} ${r2(Wd * 0.36)} ${r2(col - 2)} ${r2(Wd * 0.32)} Z`;
  const x0 = col + 13 * s;
  let arms = "";
  for (let i = 0; i < 8; i++) {
    const t = i / 7 - 0.5;
    const by = t * Wd * 0.5, ey = t * Wd * 1.25, ex = x0 + (40 + (1 - Math.abs(t) * 2) * 10) * s;
    const w0 = 3.6 * s, bend = (i % 2 ? 6 : -6) * s;
    arms += `M${r2(x0)} ${r2(by - w0)} Q${r2((x0 + ex) / 2)} ${r2((by + ey) / 2 - w0 + bend)} ${r2(ex)} ${r2(ey)} Q${r2((x0 + ex) / 2)} ${r2((by + ey) / 2 + w0 + bend)} ${r2(x0)} ${r2(by + w0)} Z`;
  }
  for (const sgn of [-1, 1]) {
    const ex = x0 + 92 * s, ey = sgn * Wd * 0.7;
    arms += `M${r2(x0)} ${r2(sgn * 2 * s - 1.6 * s)} Q${r2(x0 + 50 * s)} ${r2(sgn * 4 * s)} ${r2(ex)} ${r2(ey)} Q${r2(x0 + 50 * s)} ${r2(sgn * 4 * s + 4 * s)} ${r2(x0)} ${r2(sgn * 2 * s + 1.6 * s)} Z`;
    arms += `M${r2(ex - 4 * s)} ${r2(ey)} C${r2(ex)} ${r2(ey - 6 * s)} ${r2(ex + 12 * s)} ${r2(ey - 5 * s)} ${r2(ex + 15 * s)} ${r2(ey)} C${r2(ex + 12 * s)} ${r2(ey + 5 * s)} ${r2(ex)} ${r2(ey + 6 * s)} ${r2(ex - 4 * s)} ${r2(ey)} Z`;
  }
  return (
    g(`<g${tf}>${path(arms, SEA.squidDeep)}</g>`, "paperDeep") +
    g(`<g${tf}>${path(fin, SEA.squidDeep)}</g>`, "paperDeep") +
    g(`<g${tf}>${path(mantle + " " + head, SEA.squid)}</g>`, "paperFlat")
  );
}

/**
 * Cá lồng đèn chìm trong nền tối: thân tròn sẫm chỉ hơn nền một chút, cần câu cong, chấm sáng vàng hoè ở đầu cần
 * với hai quầng giấy trong mờ. bg = màu lớp nước nơi cá ở. dir = 1: đầu quay sang trái (chấm sáng ở phía trước).
 */
export function anglerGlow({ x, y, s = 1, bg, dir = 1 }) {
  const body = mix(bg, T.cham, 0.3);
  const fin = mix(bg, T.cham, 0.18);
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) scale(${-dir} 1)"`;
  // dựng đầu quay sang phải rồi lật theo dir
  const R = 36 * s;
  const bodyD = blob([[R, -R * 0.1], [R * 0.6, -R * 0.82], [-R * 0.2, -R * 0.95], [-R * 0.85, -R * 0.45], [-R * 0.95, R * 0.2], [-R * 0.4, R * 0.8], [R * 0.35, R * 0.78], [R * 0.95, R * 0.35]]);
  const tail = poly([[-R * 0.8, 0], [-R * 1.6, -R * 0.62], [-R * 1.42, 0], [-R * 1.6, R * 0.62]]);
  const lx = R * 1.55, ly = -R * 1.55; // đầu cần (theo trục thân)
  const stalk = `M${r2(R * 0.05)} ${r2(-R * 0.9)} Q${r2(R * 0.7)} ${r2(-R * 2.05)} ${r2(lx)} ${r2(ly)} L${r2(lx - 2 * s)} ${r2(ly + 4 * s)} Q${r2(R * 0.66)} ${r2(-R * 1.8)} ${r2(R * 0.3)} ${r2(-R * 0.86)} Z`;
  const shapes = `<g${tf}>${path(tail, fin)}${path(bodyD, body)}${path(stalk, body)}</g>`;
  const gx = x - dir * lx, gy = y + ly; // toạ độ chấm sáng sau khi lật
  return (
    g(shapes, "paperCut") +
    g(circle(gx, gy, 30 * s, SEA.glowLight, ` opacity="0.16"`) + circle(gx, gy, 18 * s, SEA.glowLight, ` opacity="0.32"`), "paperCut") +
    g(circle(gx, gy, 8.5 * s, SEA.glow) + circle(gx - 1.6 * s, gy - 1.8 * s, 4 * s, T.giay), "paperFlat")
  );
}

// ---------------------------------------------------------------------------
// Thêm ở đợt 2 (23/11): người nhìn từ phía sau, bờ đá, vũng triều, cá voi nhìn từ trên, băng, đảo, dải đường đi.

/** Màu thêm cho người, đá, con vật (token hoặc pha token; da và tóc như hình "Cùng người lớn" của #7). */
export const SHORE = {
  skinA: "#C8926A",
  skinC: "#D09A72",
  hair: T.than_tre,
  pantsA: mix(T.cham, T.than_tre, 0.35),
  pantsC: T.cham_deep,
  shoe: mix(T.than_tre, T.chu_phu, 0.4),
  rock: mix(T.giay_lom_deep, T.chu_phu, 0.45), // đá ướt
  rockDeep: mix(T.chu_phu, T.cham, 0.25),
  rockDry: mix(T.giay_lom, T.giay_lom_deep, 0.35), // đá khô sáng
  rockDryDeep: T.giay_lom_deep,
  star: mix(T.do_son, T.vang_hoe, 0.55), // sao biển cam
  starDeep: mix(T.do_son, T.vang_hoe, 0.2),
  snail: mix(T.giay_lom_deep, T.nau_dat, 0.45),
  snailDeep: mix(T.nau_dat, T.muc_bong, 0.3),
  sandDry: mix(T.vang_hoe_light, T.giay, 0.45),
  sandWet: mix(T.giay_lom_deep, T.nau_dat, 0.2),
  cold: mix(T.cham, T.giay, 0.32), // biển lạnh: chàm nhạt
  coldDeep: mix(T.cham, T.giay, 0.18),
  ice: T.giay,
  iceShade: mix(T.giay, T.cham, 0.22),
  krill: mix(T.do_son, T.giay, 0.45),
  whale: mix(T.cham_deep, T.than_tre, 0.35),
  whaleFin: T.giay,
  path: T.giay,
};

/**
 * Người đứng nhìn từ phía sau (không mặt): chân, giày, thân áo, cổ, đầu tóc, tai, hai tay. (x, y) là giữa hai bàn
 * chân; h là chiều cao. kid: tỉ lệ trẻ em (đầu to hơn). reach = [x, y]: tay phía `reachSide` (-1 trái, 1 phải) đưa
 * tới điểm đó (nắm tay); tay kia buông.
 */
export function personBack({ x, y, h, shirt, pants, skin, kid = false, reach = null, reachSide = 1 }) {
  const head = kid ? 0.115 : 0.088;
  const shY = y - h * (kid ? 0.72 : 0.78), hipY = y - h * (kid ? 0.38 : 0.44);
  const shW = h * (kid ? 0.25 : 0.27), hipW = h * (kid ? 0.22 : 0.22);
  const legW = h * (kid ? 0.085 : 0.08);
  let s = "";
  // chân, giày
  for (const k of [-1, 1]) {
    const lx = x + k * hipW * 0.24;
    s += g(path(poly([[lx - legW / 2, hipY - 4], [lx + legW / 2, hipY - 4], [lx + legW * 0.45, y - h * 0.03], [lx - legW * 0.45, y - h * 0.03]]), pants), "paperFlat");
    s += g(path(`M${r2(lx - legW * 0.62)} ${r2(y)} C${r2(lx - legW * 0.62)} ${r2(y - h * 0.045)} ${r2(lx + legW * 0.62)} ${r2(y - h * 0.045)} ${r2(lx + legW * 0.62)} ${r2(y)} Z`, SHORE.shoe), "paperFlat");
  }
  // tay (dưới thân áo một chút ở vai)
  const arm = (side, to) => {
    const sx = x + side * shW * 0.44, sy = shY + h * 0.04;
    const ex = to ? to[0] : x + side * shW * 0.62, ey = to ? to[1] : hipY + h * 0.02;
    const w = h * (kid ? 0.055 : 0.05);
    const dx = ex - sx, dy = ey - sy, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
    return (
      g(path(poly([[sx + nx * w, sy + ny * w], [sx - nx * w, sy - ny * w], [ex - nx * w * 0.8, ey - ny * w * 0.8], [ex + nx * w * 0.8, ey + ny * w * 0.8]]), shirt), "paperFlat") +
      g(circle(ex, ey, w * 0.95, skin), "paperFlat")
    );
  };
  s += arm(-1, reach && reachSide === -1 ? reach : null);
  s += arm(1, reach && reachSide === 1 ? reach : null);
  // thân áo: vai tròn, hông hẹp hơn
  s += g(path(`M${r2(x - hipW / 2)} ${r2(hipY + h * 0.02)} L${r2(x - shW / 2)} ${r2(shY + h * 0.06)} C${r2(x - shW / 2)} ${r2(shY)} ${r2(x - shW * 0.3)} ${r2(shY - h * 0.012)} ${r2(x)} ${r2(shY - h * 0.012)} C${r2(x + shW * 0.3)} ${r2(shY - h * 0.012)} ${r2(x + shW / 2)} ${r2(shY)} ${r2(x + shW / 2)} ${r2(shY + h * 0.06)} L${r2(x + hipW / 2)} ${r2(hipY + h * 0.02)} Z`, shirt));
  // cổ, đầu (tóc phủ kín phía sau), tai
  const hy = shY - h * head * 0.95;
  s += g(path(poly([[x - h * 0.022, shY + 2], [x + h * 0.022, shY + 2], [x + h * 0.02, hy + h * head * 0.6], [x - h * 0.02, hy + h * head * 0.6]]), skin), "paperFlat");
  s += g(circle(x - h * head * 0.92, hy + h * head * 0.1, h * head * 0.22, skin) + circle(x + h * head * 0.92, hy + h * head * 0.1, h * head * 0.22, skin), "paperFlat");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(hy)}" rx="${r2(h * head * 0.9)}" ry="${r2(h * head)}" fill="${SHORE.hair}"/>`);
  return s;
}

/**
 * Người ngồi xổm nhìn từ phía sau, đầu hơi cúi (đang nhìn xuống đất trước mặt): giày, hông và đầu gối (quần),
 * lưng áo, hai tay đặt lên đầu gối, đầu tóc, tai. (x, y) là giữa hai bàn chân; h là chiều cao khi ngồi.
 */
export function personSquat({ x, y, h, shirt, pants, skin, kid = false }) {
  const head = kid ? 0.16 : 0.13;
  const hipY = y - h * 0.3, kneeY = y - h * 0.4, shY = y - h * 0.74;
  const w = h * (kid ? 0.5 : 0.52);
  let s = "";
  // giày
  for (const k of [-1, 1]) s += g(path(`M${r2(x + k * w * 0.3 - w * 0.13)} ${r2(y)} C${r2(x + k * w * 0.3 - w * 0.13)} ${r2(y - h * 0.07)} ${r2(x + k * w * 0.3 + w * 0.13)} ${r2(y - h * 0.07)} ${r2(x + k * w * 0.3 + w * 0.13)} ${r2(y)} Z`, SHORE.shoe), "paperFlat");
  // hông và đầu gối nhô hai bên
  s += g(path(blob([[x - w * 0.5, kneeY], [x - w * 0.42, kneeY - h * 0.09], [x, kneeY - h * 0.06], [x + w * 0.42, kneeY - h * 0.09], [x + w * 0.5, kneeY], [x + w * 0.4, y - h * 0.08], [x, y - h * 0.05], [x - w * 0.4, y - h * 0.08]]), pants));
  // lưng áo
  s += g(path(`M${r2(x - w * 0.36)} ${r2(hipY)} C${r2(x - w * 0.4)} ${r2(shY + h * 0.18)} ${r2(x - w * 0.36)} ${r2(shY)} ${r2(x)} ${r2(shY - h * 0.01)} C${r2(x + w * 0.36)} ${r2(shY)} ${r2(x + w * 0.4)} ${r2(shY + h * 0.18)} ${r2(x + w * 0.36)} ${r2(hipY)} C${r2(x + w * 0.2)} ${r2(hipY + h * 0.04)} ${r2(x - w * 0.2)} ${r2(hipY + h * 0.04)} ${r2(x - w * 0.36)} ${r2(hipY)} Z`, shirt));
  // tay xuôi từ vai xuống đầu gối, bàn tay trên đầu gối
  for (const k of [-1, 1]) {
    const sx = x + k * w * 0.34, sy = shY + h * 0.08, ex = x + k * w * 0.47, ey = kneeY - h * 0.05;
    const aw = h * 0.05;
    s += g(path(poly([[sx - aw, sy], [sx + aw, sy], [ex + aw * 0.8, ey], [ex - aw * 0.8, ey]]), shirt), "paperFlat");
    s += g(circle(ex, ey + aw * 0.2, aw * 0.95, skin), "paperFlat");
  }
  // đầu hơi cúi: thấp xuống, thấy ít cổ
  const hy = shY - h * head * 0.7;
  s += g(circle(x - h * head * 0.9, hy + h * head * 0.15, h * head * 0.2, skin) + circle(x + h * head * 0.9, hy + h * head * 0.15, h * head * 0.2, skin), "paperFlat");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(hy)}" rx="${r2(h * head * 0.88)}" ry="${r2(h * head * 0.95)}" fill="${SHORE.hair}"/>`);
  return s;
}

/** Sao biển năm cánh, cánh tròn đầu, hai lớp (lớp sẫm lệch xuống làm mép). */
export function starfish({ x, y, r, rot = -18 }) {
  const pts = (rr, cx, cy) => {
    const out = [];
    for (let i = 0; i < 10; i++) {
      const a = ((rot + i * 36 - 90) * Math.PI) / 180;
      const k = i % 2 ? 0.42 : 1;
      out.push([cx + Math.cos(a) * rr * k, cy + Math.sin(a) * rr * k]);
    }
    return blob(out);
  };
  return g(path(pts(r, x + 1.5, y + 2), SHORE.starDeep)) + g(path(pts(r * 0.86, x, y), SHORE.star), "paperFlat");
}

/** Ốc nhỏ: vỏ bầu hai lớp, một vòng xoắn là đĩa nhỏ lệch tâm (không nét). */
export function snail({ x, y, r, dir = 1 }) {
  return (
    g(`<ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(r * 1.25)}" ry="${r2(r)}" fill="${SHORE.snailDeep}"/>`, "paperFlat") +
    g(circle(x + dir * r * 0.18, y - r * 0.12, r * 0.72, SHORE.snail) + circle(x + dir * r * 0.32, y - r * 0.2, r * 0.3, SHORE.snailDeep), "paperCut")
  );
}

/** Tảng đá: khối tròn méo hai lớp (lớp sẫm sau, lớp mặt trước). pts tương đối theo tâm, cỡ r. */
export function rock({ x, y, r, seed = 3, color = SHORE.rock, deep = SHORE.rockDeep, flat = 0.62, filter = "paperE" }) {
  const rand = rng(seed);
  const pts = [];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + rand() * 0.3;
    const rr = r * (0.8 + rand() * 0.3);
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * flat]);
  }
  const top = pts.map(([px, py]) => [px - r * 0.04, py - r * 0.08]);
  return g(path(blob(pts), deep), filter) + g(path(blob(top), color), "paperFlat");
}

/** Dải băng giấy (không nét) dọc một đường cong trơn qua `pts` (Catmull-Rom), rộng w; hai đầu tròn. */
export function ribbon(pts, w) {
  const sample = [];
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    for (let k = 0; k < 16; k++) {
      const t = k / 16, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      sample.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  sample.push(pts[n - 1]);
  const L = [], R = [];
  for (let i = 0; i < sample.length; i++) {
    const a = sample[Math.max(0, i - 1)], b = sample[Math.min(sample.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    L.push([sample[i][0] + nx * w / 2, sample[i][1] + ny * w / 2]);
    R.push([sample[i][0] - nx * w / 2, sample[i][1] - ny * w / 2]);
  }
  const cap = (p) => circle(p[0], p[1], w / 2, "currentColor");
  return { d: poly([...L, ...R.reverse()]), caps: [sample[0], sample[sample.length - 1]], cap, sample };
}

/**
 * Cá voi lưng gù nhìn từ trên xuống, đầu hướng theo `deg` (độ màn hình): thân sẫm thon dần về đuôi, hai vây ngực
 * dài giấy sáng xuôi về sau, đuôi hai thuỳ. Không mắt. opacity < 1: giấy trong mờ (vị trí đi trước).
 */
export function whaleTop({ x, y, L, deg = 90, opacity = 1 }) {
  const W = L * 0.24;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg)})"`;
  // dựng đầu về +x
  const body = `M${r2(L * 0.5)} 0 C${r2(L * 0.5)} ${r2(-W * 0.55)} ${r2(L * 0.25)} ${r2(-W * 0.62)} ${r2(0)} ${r2(-W * 0.5)} C${r2(-L * 0.25)} ${r2(-W * 0.36)} ${r2(-L * 0.4)} ${r2(-W * 0.12)} ${r2(-L * 0.46)} ${r2(-W * 0.08)} L${r2(-L * 0.46)} ${r2(W * 0.08)} C${r2(-L * 0.4)} ${r2(W * 0.12)} ${r2(-L * 0.25)} ${r2(W * 0.36)} 0 ${r2(W * 0.5)} C${r2(L * 0.25)} ${r2(W * 0.62)} ${r2(L * 0.5)} ${r2(W * 0.55)} ${r2(L * 0.5)} 0 Z`;
  const fluke = `M${r2(-L * 0.42)} 0 C${r2(-L * 0.5)} ${r2(-W * 0.2)} ${r2(-L * 0.56)} ${r2(-W * 0.9)} ${r2(-L * 0.62)} ${r2(-W * 1.0)} C${r2(-L * 0.6)} ${r2(-W * 0.6)} ${r2(-L * 0.58)} ${r2(-W * 0.2)} ${r2(-L * 0.54)} 0 C${r2(-L * 0.58)} ${r2(W * 0.2)} ${r2(-L * 0.6)} ${r2(W * 0.6)} ${r2(-L * 0.62)} ${r2(W * 1.0)} C${r2(-L * 0.56)} ${r2(W * 0.9)} ${r2(-L * 0.5)} ${r2(W * 0.2)} ${r2(-L * 0.42)} 0 Z`;
  const fin = (k) => `M${r2(L * 0.22)} ${r2(k * W * 0.4)} C${r2(L * 0.16)} ${r2(k * W * 1.3)} ${r2(-L * 0.04)} ${r2(k * W * 1.9)} ${r2(-L * 0.12)} ${r2(k * W * 2.05)} C${r2(-L * 0.06)} ${r2(k * W * 1.6)} ${r2(L * 0.06)} ${r2(k * W * 1.0)} ${r2(L * 0.12)} ${r2(k * W * 0.42)} Z`;
  const s =
    g(`<g${tf}>${path(fin(-1) + " " + fin(1), SHORE.whaleFin)}</g>`, "paperFlat") +
    g(`<g${tf}>${path(fluke, SHORE.whale)}${path(body, SHORE.whale)}</g>`, "paperE");
  return opacity < 1 ? `<g opacity="${opacity}">${s}</g>` : s;
}

/** Tảng băng trôi nhìn nghiêng từ trên cao: mặt trên giấy trắng, sườn bóng chàm nhạt. */
export function iceberg({ x, y, r, seed = 2 }) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7 + rand() * 0.4;
    pts.push([x + Math.cos(a) * r * (0.75 + rand() * 0.35), y + Math.sin(a) * r * 0.62 * (0.75 + rand() * 0.35)]);
  }
  const side = pts.map(([px, py]) => [px + r * 0.06, py + r * 0.22]);
  return g(path(poly(side), SHORE.iceShade)) + g(path(poly(pts), SHORE.ice), "paperFlat");
}

/** Đám thức ăn nhỏ (chấm hồng) rải trong một vùng tròn. */
export function krillPatch({ x, y, r, n = 22, seed = 5 }) {
  const rand = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r;
    s += circle(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, 3.2 + rand() * 2.6, SHORE.krill);
  }
  return g(s, "paperFlat");
}

/** Đảo tròn nhìn từ trên cao: viền cát, mặt xanh hai lớp; không giống nơi thật nào. */
export function islandTop({ x, y, r, seed = 7 }) {
  const rand = rng(seed);
  const pts = (k) => {
    const out = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      out.push([x + Math.cos(a) * r * k * (0.85 + ((i * 37 + seed * 11) % 10) / 40), y + Math.sin(a) * r * k * 0.72 * (0.85 + ((i * 53 + seed * 7) % 10) / 40)]);
    }
    return blob(out);
  };
  rand();
  return g(path(pts(1), SHORE.sandDry)) + g(path(pts(0.78), SEA.grassDeep), "paperFlat") + g(path(pts(0.58), SEA.grass), "paperFlat");
}

/**
 * Cá voi lưng gù nhìn ngang (dễ nhận hơn nhìn từ trên), đầu hướng theo `deg`; khi bơi sang trái thì lật dọc theo
 * trục thân để bụng luôn ở dưới. Thân sẫm, bụng nhạt hơn, vây ngực dài giấy sáng, gù lưng nhỏ, đuôi hai thuỳ.
 * Không mắt. opacity < 1: giấy trong mờ (vị trí đi trước).
 */
export function whaleSide({ x, y, L, deg = 0, opacity = 1 }) {
  const H = L * 0.2;
  const left = Math.cos((deg * Math.PI) / 180) < 0;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg)}) scale(1 ${left ? -1 : 1})"`;
  // đầu về +x, lưng ở -y (sau khi lật vẫn ở trên)
  const body = `M${r2(L * 0.5)} ${r2(H * 0.05)} C${r2(L * 0.48)} ${r2(-H * 0.4)} ${r2(L * 0.3)} ${r2(-H * 0.62)} ${r2(L * 0.08)} ${r2(-H * 0.6)} C${r2(-L * 0.02)} ${r2(-H * 0.6)} ${r2(-L * 0.06)} ${r2(-H * 0.8)} ${r2(-L * 0.1)} ${r2(-H * 0.58)} C${r2(-L * 0.24)} ${r2(-H * 0.42)} ${r2(-L * 0.34)} ${r2(-H * 0.16)} ${r2(-L * 0.4)} ${r2(-H * 0.08)} L${r2(-L * 0.4)} ${r2(H * 0.06)} C${r2(-L * 0.3)} ${r2(H * 0.3)} ${r2(-L * 0.1)} ${r2(H * 0.58)} ${r2(L * 0.12)} ${r2(H * 0.58)} C${r2(L * 0.32)} ${r2(H * 0.58)} ${r2(L * 0.48)} ${r2(H * 0.42)} ${r2(L * 0.5)} ${r2(H * 0.05)} Z`;
  const belly = `M${r2(L * 0.46)} ${r2(H * 0.22)} C${r2(L * 0.3)} ${r2(H * 0.5)} ${r2(L * 0.0)} ${r2(H * 0.6)} ${r2(-L * 0.18)} ${r2(H * 0.38)} C${r2(L * 0.0)} ${r2(H * 0.4)} ${r2(L * 0.3)} ${r2(H * 0.32)} ${r2(L * 0.46)} ${r2(H * 0.22)} Z`;
  const fluke = `M${r2(-L * 0.38)} 0 C${r2(-L * 0.44)} ${r2(-H * 0.1)} ${r2(-L * 0.5)} ${r2(-H * 0.7)} ${r2(-L * 0.56)} ${r2(-H * 0.86)} C${r2(-L * 0.54)} ${r2(-H * 0.4)} ${r2(-L * 0.53)} ${r2(-H * 0.12)} ${r2(-L * 0.5)} 0 C${r2(-L * 0.53)} ${r2(H * 0.12)} ${r2(-L * 0.54)} ${r2(H * 0.4)} ${r2(-L * 0.56)} ${r2(H * 0.86)} C${r2(-L * 0.5)} ${r2(H * 0.7)} ${r2(-L * 0.44)} ${r2(H * 0.1)} ${r2(-L * 0.38)} 0 Z`;
  const fin = `M${r2(L * 0.26)} ${r2(H * 0.3)} C${r2(L * 0.18)} ${r2(H * 0.9)} ${r2(L * 0.02)} ${r2(H * 1.5)} ${r2(-L * 0.08)} ${r2(H * 1.62)} C${r2(-L * 0.02)} ${r2(H * 1.3)} ${r2(L * 0.1)} ${r2(H * 0.8)} ${r2(L * 0.16)} ${r2(H * 0.34)} Z`;
  const s =
    g(`<g${tf}>${path(fluke + " " + body, SHORE.whale)}</g>`, "paperE") +
    g(`<g${tf}>${path(belly, mix(SHORE.whale, T.giay, 0.4))}</g>`, "paperCut") +
    g(`<g${tf}>${path(fin, SHORE.whaleFin)}</g>`, "paperFlat");
  return opacity < 1 ? `<g opacity="${opacity}">${s}</g>` : s;
}

/** Người ngồi xổm nhìn từ phía sau (bản rõ dáng): đầu gối nhô hai bên, ống chân xuống giày, mông sát gót, lưng áo hơi
 * cúi, hai tay đặt trên đầu gối, đầu tóc hơi cúi. (x, y) là giữa hai bàn chân; h là chiều cao khi ngồi. */
export function personCrouch({ x, y, h, shirt, pants, skin, kid = false }) {
  const head = kid ? 0.17 : 0.14;
  const kneeY = y - h * 0.4, shY = y - h * 0.76, seatY = y - h * 0.12;
  const kx = h * (kid ? 0.3 : 0.31);
  let s = "";
  for (const k of [-1, 1]) {
    // ống chân: từ đầu gối xuống giày
    s += g(path(poly([[x + k * kx - h * 0.07, kneeY + h * 0.02], [x + k * kx + h * 0.07, kneeY + h * 0.02], [x + k * h * 0.2 + h * 0.06, y - h * 0.04], [x + k * h * 0.2 - h * 0.06, y - h * 0.04]]), pants), "paperFlat");
    s += g(path(`M${r2(x + k * h * 0.2 - h * 0.085)} ${r2(y)} C${r2(x + k * h * 0.2 - h * 0.085)} ${r2(y - h * 0.07)} ${r2(x + k * h * 0.2 + h * 0.085)} ${r2(y - h * 0.07)} ${r2(x + k * h * 0.2 + h * 0.085)} ${r2(y)} Z`, SHORE.shoe), "paperFlat");
    // đầu gối
    s += g(`<ellipse cx="${r2(x + k * kx)}" cy="${r2(kneeY)}" rx="${r2(h * 0.09)}" ry="${r2(h * 0.075)}" fill="${pants}"/>`, "paperFlat");
  }
  // mông, hông (quần) sát gót
  s += g(path(blob([[x - h * 0.22, seatY - h * 0.16], [x, seatY - h * 0.2], [x + h * 0.22, seatY - h * 0.16], [x + h * 0.2, seatY], [x, seatY + h * 0.04], [x - h * 0.2, seatY]]), pants));
  // lưng áo
  const bw = h * (kid ? 0.25 : 0.27);
  s += g(path(`M${r2(x - bw * 0.95)} ${r2(seatY - h * 0.12)} C${r2(x - bw * 1.05)} ${r2(shY + h * 0.2)} ${r2(x - bw)} ${r2(shY)} ${r2(x)} ${r2(shY - h * 0.01)} C${r2(x + bw)} ${r2(shY)} ${r2(x + bw * 1.05)} ${r2(shY + h * 0.2)} ${r2(x + bw * 0.95)} ${r2(seatY - h * 0.12)} C${r2(x + bw * 0.4)} ${r2(seatY - h * 0.06)} ${r2(x - bw * 0.4)} ${r2(seatY - h * 0.06)} ${r2(x - bw * 0.95)} ${r2(seatY - h * 0.12)} Z`, shirt));
  // tay: từ vai xuống đầu gối, bàn tay trên đầu gối
  for (const k of [-1, 1]) {
    const sx = x + k * bw * 0.9, sy = shY + h * 0.07, ex = x + k * kx, ey = kneeY - h * 0.06, aw = h * 0.048;
    s += g(path(poly([[sx - aw, sy], [sx + aw, sy], [ex + aw * 0.8, ey], [ex - aw * 0.8, ey]]), shirt), "paperFlat");
    s += g(circle(ex, ey, aw * 1.05, skin), "paperFlat");
  }
  const hy = shY - h * head * 0.72;
  s += g(circle(x - h * head * 0.9, hy + h * head * 0.15, h * head * 0.2, skin) + circle(x + h * head * 0.9, hy + h * head * 0.15, h * head * 0.2, skin), "paperFlat");
  s += g(`<ellipse cx="${r2(x)}" cy="${r2(hy)}" rx="${r2(h * head * 0.88)}" ry="${r2(h * head * 0.95)}" fill="${SHORE.hair}"/>`);
  return s;
}
