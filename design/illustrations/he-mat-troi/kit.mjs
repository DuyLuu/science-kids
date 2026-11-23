// SK-065 · bộ mảnh giấy cắt dùng chung cho mọi sơ đồ Discoverer #7 Hệ Mặt Trời (style E).
// Mỗi hàm trả về một đoạn SVG (các lớp giấy, mỗi lớp có bóng paperE/paperFlat), không chữ, không số,
// không mũi tên, không nét viền, không gradient. Góc đo theo màn hình: 0 = 3 giờ, 90 = 6 giờ (y hướng xuống).
// Quy ước chung: Mặt Trời là cung lớn ở mép khung; ánh sáng song song từ phía Mặt Trời (sunDeg là hướng
// từ vật nhìn về Mặt Trời, vd 180 khi Mặt Trời ở mép trái); nửa quay về Mặt Trời sáng, nửa kia phủ giấy chàm.
import { PAL, T, g, path, circle, r2, rng, at, halfDisc, ring, blob, poly, mix } from "./lib.mjs";

let uid = 0;
const nextId = (p) => `${p}${++uid}`;

// ---------------------------------------------------------------------------
// Nền vũ trụ: chàm sẫm, vài sao bốn cánh và vài chấm sao. `stars` là danh sách [x, y, size, kind]
// (kind "star" | "dot"); không có thì rải ngẫu nhiên, tránh các vùng `avoid` [[cx, cy, r], ...].
export function star4(x, y, s, fill) {
  const k = 0.18 * s;
  return path(`M${r2(x)} ${r2(y - s)} Q${r2(x + k)} ${r2(y - k)} ${r2(x + s)} ${r2(y)} Q${r2(x + k)} ${r2(y + k)} ${r2(x)} ${r2(y + s)} Q${r2(x - k)} ${r2(y + k)} ${r2(x - s)} ${r2(y)} Q${r2(x - k)} ${r2(y - k)} ${r2(x)} ${r2(y - s)} Z`, fill);
}

export function starField({ W, H, n = 14, seed = 11, avoid = [], stars = null, margin = 40 }) {
  let list = stars;
  if (!list) {
    const rand = rng(seed);
    list = [];
    let tries = 0;
    while (list.length < n && tries++ < 2000) {
      const x = margin + rand() * (W - 2 * margin), y = margin + rand() * (H - 2 * margin);
      if (avoid.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r)) continue;
      if (list.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 90)) continue;
      const big = list.length % 3 === 0;
      list.push([x, y, big ? 13 + rand() * 6 : 4 + rand() * 2.5, big ? "star" : "dot"]);
    }
  }
  let s = "";
  for (const [x, y, size, kind] of list) s += kind === "star" ? star4(x, y, size, PAL.starHi) : circle(x, y, size, PAL.starLo);
  return g(s, "paperFlat");
}

// ---------------------------------------------------------------------------
// Cung Mặt Trời ở mép khung: hình tròn lớn có tâm ngoài khung, chỉ thấy một cung. Ba lớp giấy tròn
// (vàng hoè, vàng hoè nhạt, lõi sáng) và một vòng tia tam giác như icon Topic-new-solar-system.
// Không vẽ mặt người. rays: số tia trải đều trên đoạn cung thấy được (fromDeg..toDeg).
export function sunArc({ cx, cy, r, fromDeg = -60, toDeg = 60, rays = 7, rayLen = 0.17, gap = 0.035 }) {
  let rayPaths = "";
  const step = (toDeg - fromDeg) / Math.max(1, rays - 1);
  const half = Math.min(step * 0.28, 5.5);
  for (let i = 0; i < rays; i++) {
    const d = fromDeg + i * step;
    const b0 = at(cx, cy, r * (1 + gap), d - half);
    const b1 = at(cx, cy, r * (1 + gap), d + half);
    const tip = at(cx, cy, r * (1 + gap + rayLen), d);
    rayPaths += path(poly([b0, tip, b1]), PAL.sunRay);
  }
  return (
    g(rayPaths, "paperFlat") +
    g(circle(cx, cy, r, PAL.sun)) +
    g(circle(cx - r * 0.02, cy - r * 0.015, r * 0.9, PAL.sunMid), "paperFlat") +
    g(circle(cx - r * 0.04, cy - r * 0.03, r * 0.78, PAL.sunCore), "paperFlat")
  );
}

// ---------------------------------------------------------------------------
// Dải quỹ đạo: một dải giấy mảnh màu nhạt khép kín (vòng tròn hoặc elip), không đầu mũi tên.
export function orbitBand({ cx, cy, r, w = 10, ry = null, opacity = PAL.orbitOpacity, color = PAL.orbit }) {
  if (ry && ry !== r) {
    const e = (a, b) => `M${r2(cx - a)} ${r2(cy)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(cx + a)} ${r2(cy)} A${r2(a)} ${r2(b)} 0 1 0 ${r2(cx - a)} ${r2(cy)} Z`;
    return g(path(`${e(r + w / 2, ry + w / 2)} ${e(r - w / 2, ry - w / 2)}`, color, ` fill-rule="evenodd" opacity="${opacity}"`), "paperFlat");
  }
  return g(path(ring(cx, cy, r - w / 2, r + w / 2), color, ` fill-rule="evenodd" opacity="${opacity}"`), "paperFlat");
}

// ---------------------------------------------------------------------------
// Nửa sáng, nửa tối cho một vật tròn: phủ một nửa đĩa giấy chàm (trong mờ) lên phía không quay về
// Mặt Trời, cắt theo đúng mép vật. Dùng cho Trái Đất (thấy mờ đất, biển bên dưới) và các vật khác.
export function nightHalf({ cx, cy, r, sunDeg = 180, color = PAL.night, opacity = PAL.nightOpacity }) {
  const id = nextId("clipNight");
  return (
    `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})">${g(path(halfDisc(cx, cy, r * 1.04, sunDeg + 180), color, ` opacity="${opacity}"`), "paperFlat")}</g>`
  );
}

// ---------------------------------------------------------------------------
// Trái Đất nhìn từ trên xuống (trên cực Bắc): quả cầu biển xanh, mảng đất xanh lá tròn méo không giống
// châu lục thật, dải mây trắng cong theo vòng; spin (độ) xoay cả đất và mây (Trái Đất tự quay).
// Lớp: viền biển sẫm, mặt biển, đất (hai lớp), mây, nửa tối. Không bờ biển thật, không bản đồ.
const LAND = [
  // [góc, bán kính tâm (phần R), cỡ (phần R), số đỉnh, seed]
  [200, 0.5, 0.3, 9, 5],
  [325, 0.56, 0.24, 8, 9],
  [95, 0.42, 0.21, 8, 13],
  [20, 0.16, 0.13, 7, 21],
  [180, 0.9, 0.17, 8, 41], // mảng đất dưới chân nhà "chỗ em đứng" khi spin = góc nhà - 180
];
// Mây: mỗi dải là một chuỗi 4–5 cụm tròn chồng nhau (nhìn từ trên xuống), đặt chéo tự do, không chạy
// theo vòng tròn quanh tâm (dải mây cong theo vòng dễ bị đọc thành vệt chuyển động).
const CLOUD = [
  // [góc, bán kính tâm (phần R), hướng dải (độ), dài (phần R), cỡ cụm (phần R), seed]
  [150, 0.74, 40, 0.34, 0.075, 3],
  [262, 0.5, -20, 0.3, 0.07, 7],
  [10, 0.68, 75, 0.26, 0.065, 17],
  [55, 0.2, 140, 0.22, 0.06, 29],
];

function landPatch(cx, cy, R, [deg, dist, size, n, seed], spin) {
  const rand = rng(seed);
  const [px, py] = at(cx, cy, R * dist, deg + spin);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + spin + rand() * 18;
    const rr = R * size * (0.72 + rand() * 0.5);
    pts.push(at(px, py, rr, a));
  }
  return blob(pts);
}

function cloudBand(cx, cy, R, [deg, dist, dir, len, puff, seed], spin) {
  const rand = rng(seed);
  const [px, py] = at(cx, cy, R * dist, deg + spin);
  const n = 5;
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - 0.5;
    const [x, y] = at(px, py, R * len * t, dir + spin);
    const rr = R * puff * (i === 0 || i === n - 1 ? 0.62 : 0.85 + rand() * 0.35);
    d += circle(x + (rand() - 0.5) * R * 0.02, y + (rand() - 0.5) * R * 0.03, rr, PAL.cloud);
  }
  return d;
}

export function earth({ cx, cy, R, spin = 0, sunDeg = 180, night = true, clouds = true, nightOpacity = PAL.nightOpacity }) {
  const id = nextId("clipEarth");
  let s = "";
  s += g(circle(cx, cy, R, PAL.seaDeep));
  s += g(circle(cx - R * 0.025, cy - R * 0.03, R * 0.955, PAL.sea), "paperFlat");
  // đất và mây cắt theo mặt biển để không thò ra ngoài quả cầu
  let land = "", landDeep = "";
  for (const L of LAND) {
    landDeep += path(landPatch(cx + R * 0.018, cy + R * 0.022, R, L, spin), PAL.landDeep);
    land += path(landPatch(cx, cy, R, L, spin), PAL.land);
  }
  let cl = "";
  if (clouds) for (const C of CLOUD) cl += cloudBand(cx, cy, R, C, spin);
  s += `<defs><clipPath id="${id}"><circle cx="${r2(cx - R * 0.025)}" cy="${r2(cy - R * 0.03)}" r="${r2(R * 0.955)}"/></clipPath></defs>`;
  s += `<g clip-path="url(#${id})">${g(landDeep, "paperCut")}${g(land, "paperFlat")}${cl ? g(cl, "paperFlat") : ""}</g>`;
  if (night) s += nightHalf({ cx, cy, r: R, sunDeg, opacity: nightOpacity });
  return s;
}

// ---------------------------------------------------------------------------
// Dấu "chỗ em đứng" (không người). Hai kiểu:
//  - "house": nhà nhỏ vàng hoè đứng trên mép quả cầu (thân, mái thấp có ống khói, cửa), dưới chân là một
//    mảng đất nhỏ; mái thấp và ống khói lệch một bên để nhà không thành hình mũi tên khi nằm ngang.
//  - "dot": chấm vàng hoè hai lớp nằm trên mặt quả cầu, sát mép.
// size = bề ngang thân nhà (hoặc đường kính chấm).
export function marker({ cx, cy, R, deg, size = 46, style = "house", sink = 0.18, dim = 0 }) {
  const [x, y] = at(cx, cy, R, deg);
  if (style === "dot") {
    const [dx, dy] = at(cx, cy, R - size * 0.75, deg);
    return g(circle(dx, dy, size / 2, PAL.markerRoof)) + g(circle(dx - size * 0.04, dy - size * 0.05, size * 0.34, PAL.marker), "paperFlat");
  }
  const w = size, h = size * 0.72, roofH = size * 0.36, over = size * 0.1;
  // nhà đứng thẳng tại gốc (đáy ở y = 0, mái hướng -y), rồi xoay ra mép quả cầu
  const body = poly([[-w / 2, h * sink], [w / 2, h * sink], [w / 2, -h], [-w / 2, -h]]);
  const roof = poly([[-w / 2 - over, -h + 1], [-w * 0.04, -h - roofH], [w / 2 + over, -h + 1]]);
  const chimney = poly([[w * 0.2, -h - roofH * 0.2], [w * 0.34, -h - roofH * 0.2], [w * 0.34, -h - roofH * 1.05], [w * 0.2, -h - roofH * 1.05]]);
  const door = poly([[-w * 0.28, 0], [-w * 0.04, 0], [-w * 0.04, -h * 0.56], [-w * 0.28, -h * 0.56]]);
  const win = poly([[w * 0.1, -h * 0.34], [w * 0.32, -h * 0.34], [w * 0.32, -h * 0.66], [w * 0.1, -h * 0.66]]);
  const rot = deg + 90; // trục nhà hướng ra ngoài tâm
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  // dim > 0: nhà đang ở nửa tối, phủ thêm một lớp giấy chàm trong mờ (vẫn thấy màu vàng để bé theo dõi)
  const shade = dim > 0 ? `<g${tf} opacity="${dim}">${path(chimney, PAL.night)}${path(body, PAL.night)}${path(roof, PAL.night)}</g>` : "";
  return (
    g(`<g${tf}>${path(chimney, PAL.markerRoof)}</g>`) +
    g(`<g${tf}>${path(body, PAL.marker)}</g>`) +
    g(`<g${tf}>${path(door, PAL.markerRoof)}${path(win, PAL.markerRoof)}</g>`, "paperCut") +
    g(`<g${tf}>${path(roof, PAL.markerRoof)}</g>`) +
    shade
  );
}

// ---------------------------------------------------------------------------
// Mặt Trăng: quả cầu đá, nửa quay về Mặt Trời là giấy sáng có vài hố, nửa kia chàm.
// Lớp: đĩa chàm (nửa tối), nửa đĩa giấy sáng, hố. opacity < 1 = giấy trong mờ (vị trí đi trước).
export function moon({ cx, cy, r, sunDeg = 180, opacity = 1, craters = true }) {
  let s = "";
  s += g(circle(cx, cy, r, PAL.moonDark));
  s += g(path(halfDisc(cx, cy, r, sunDeg), PAL.moonLit), "paperFlat");
  if (craters) {
    // hố chỉ đặt trên nửa sáng: toạ độ theo hướng Mặt Trời
    // một vùng tối méo (biển đá) và một hố nhỏ đặt chéo xa nhau, để không thành hình mặt người
    const rand = rng(7);
    const [mx, my] = at(cx, cy, r * 0.45, sunDeg - 35);
    const pts = [];
    for (let i = 0; i < 7; i++) pts.push(at(mx, my, r * 0.24 * (0.75 + rand() * 0.45), (360 / 7) * i + rand() * 20));
    const [hx, hy] = at(cx, cy, r * 0.62, sunDeg + 48);
    s += g(path(blob(pts), PAL.moonCrater) + circle(hx, hy, r * 0.12, PAL.moonCrater), "paperCut");
  }
  return opacity < 1 ? `<g opacity="${opacity}">${s}</g>` : s;
}

// ---------------------------------------------------------------------------
// Thêm ở đợt 2 (23/11, chỉ thêm hàm, không đổi hàm cũ):
// sunDisc: Mặt Trời trọn đĩa (bài 2, 3: Mặt Trời ở giữa khung), vòng tia đều quanh đĩa, ba lớp tròn.
export function sunDisc({ cx, cy, r, rays = 16, rayLen = 0.22, gap = 0.06 }) {
  return sunArc({ cx, cy, r, fromDeg: 0, toDeg: 360 - 360 / rays, rays, rayLen, gap });
}

// planet: hành tinh là một chấm giấy tròn hai lớp (lớp sẫm lệch xuống làm mép, lớp mặt), tuỳ chọn sọc
// (Sao Mộc) và vành (Sao Thổ: hai nửa vành, nửa sau dưới thân, nửa trước đè lên thân). Không nửa tối.
export function planet({ cx, cy, r, color, deep, stripes = null, ring = null }) {
  let s = "";
  const id = nextId("clipPlanet");
  const tilt = -18;
  const ringPath = (front) => {
    const a = r * 2.05, b = r * 0.62, a2 = r * 1.45, b2 = r * 0.34;
    // nửa trước = nửa dưới elip (sweep theo chiều kim đồng hồ từ trái sang phải qua phía dưới)
    const sweep = front ? 0 : 1;
    return `<path transform="rotate(${tilt} ${r2(cx)} ${r2(cy)})" d="M${r2(cx - a)} ${r2(cy)} A${r2(a)} ${r2(b)} 0 0 ${sweep} ${r2(cx + a)} ${r2(cy)} L${r2(cx + a2)} ${r2(cy)} A${r2(a2)} ${r2(b2)} 0 0 ${1 - sweep} ${r2(cx - a2)} ${r2(cy)} Z" fill="${ring}"/>`;
  };
  if (ring) s += g(ringPath(false), "paperFlat");
  s += g(circle(cx, cy, r, deep));
  s += g(circle(cx - r * 0.06, cy - r * 0.07, r * 0.9, color), "paperFlat");
  if (stripes) {
    s += `<defs><clipPath id="${id}"><circle cx="${r2(cx - r * 0.06)}" cy="${r2(cy - r * 0.07)}" r="${r2(r * 0.9)}"/></clipPath></defs>`;
    let st = "";
    stripes.forEach(([dy, h, c]) => {
      st += `<rect x="${r2(cx - r)}" y="${r2(cy + dy * r - (h * r) / 2)}" width="${r2(2 * r)}" height="${r2(h * r)}" fill="${c}"/>`;
    });
    s += `<g clip-path="url(#${id})">${g(st, "paperCut")}</g>`;
  }
  if (ring) s += g(ringPath(true), "paperFlat");
  return s;
}

export { PAL, T, mix };
