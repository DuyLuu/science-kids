// SK-105 (designer 2, 04/12, lượt 7): mẫu giấy cắt riêng cho bài 5–7 của Scientist #4 "Khí hậu trên Trái Đất".
// Import kit14.mjs (bộ chung của designer 1, KHÔNG sửa) và thêm chín mẫu content-editor B đề xuất (Thảo luận ticket):
//   rainShadow    mặt cắt biển – núi – đất khô (bài 5): biển trái, núi giữa có đỉnh tuyết, sườn gió rừng xanh + mây mưa,
//                 sườn khuất và đất sau núi màu cát; gió = dải giấy thuôn (vào từ biển, leo sườn, trượt xuống sườn khô).
//                 hi = một chặng sáng, các phần khác nhạt như giấy can (thẻ Chơi).
//   airBelts      quả cầu đới: không khí bốc lên ở xích đạo, toả về hai bên rồi hạ xuống trên hai dải khô (bài 5).
//   islandWind    mặt cắt hòn đảo có dãy núi giữa, gió vào từ phải; star = chỗ đánh dấu (bài 5 q5).
//   deepLoop      mặt cắt đại dương tượng trưng cực → nhiệt đới: nước lạnh chìm, bò sát đáy, trồi lên; dòng ấm trên mặt
//                 chảy ngược (bài 6). show = các chặng cần vẽ. Không bờ biển thật, không bản đồ.
//   blueCube      cốc nhựa trong trên bàn gỗ sáng, viên đá xanh lam (thí nghiệm bài 6).
//   twoCoasts     bờ biển mùa đông: đồi tuyết bên trái, biển bên phải; sea = open | ice | some; warm = dải ấm ngoài khơi.
//   lifeMountain  ngọn núi rộng chân (dáng chung, không theo núi thật) năm đai: đồng cỏ, rừng mây mù, bụi + cây nến,
//                 đá trơ, băng tuyết (bài 7). pale = năm đai cùng màu kem (nền bảng stack).
//   lifeLadder    đất – nắng – mưa – cỏ – linh dương – báo (bài 7).
//   tropicCoast   bờ biển nóng, dải nước lạnh sát bờ, đất để trống hoặc phủ một kiểu cây (bài 7 q5).
// Cảnh nhỏ: star5, antelope, leopard, acacia, groundsel, fish, seaBean, moonDisc, wave, smallMountain, coldTint.
// Luật style E: không nét viền, không gradient, không chữ, không số, không mũi tên (run() của kit14 chặn).
import {
  T, C, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, uid, dim, tornBand, sunSky, dayCloud, leafyTree,
  globeZones, windRibbon, taperPath, warmRise, sunBeam, pine, palm, dune, iceberg, jungle, grassTuft, rainStreaks, snowFlakes,
  ZONE, SEA, SUN, WIND, LAND, SKY, ICE,
} from "./kit14.mjs";

/** Gió lạnh dần: kem → xanh lơ lạnh. */
export const WIND_COLD = "#CFE3EE";
export const ROCK = { face: "#9A8F84", deep: "#786E64", light: "#B3A99D" };
export const SAND = { face: "#DDBF84", deep: "#BE9D62", light: "#EAD3A0" };
export const OCEAN = ["#A9CFE0", "#96C2D9", "#83B4D0", "#70A5C6", "#5F96BB", "#5088B0"]; // mặt → sâu (các lớp giấy, không gradient)
export const BED = { face: "#6F5640", deep: "#54402F" };
export const WARM_CUR = "#E8A867"; // dòng ấm: xanh nhạt ánh cam → dải cam nhạt trong mờ
export const COLD_CUR = "#1C3552"; // nước lạnh, mặn: xanh sẫm

const clipBox = (x, y, w, h, inner) => {
  const id = uid("clip57");
  return `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
};
export { clipBox };
const op = (frag, o) => (o >= 1 ? frag : `<g opacity="${r2(o)}">${frag}</g>`);

// ---------------------------------------------------------------------------
// Cảnh nhỏ
/** Ngôi sao năm cánh vàng hoè (đánh dấu chỗ trên sơ đồ), lớp dưới vàng đậm. */
export function star5(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) pts.push(at(cx, cy, i % 2 ? r * 0.45 : r, -90 + i * 36));
  return gD(pD(poly(pts), T.vang_hoe_deep, ' transform="translate(3 4)"')) + gD(pD(poly(pts), T.vang_hoe), "paperFlat") +
    gD(pD(poly(pts.map(([x, y]) => [cx + (x - cx) * 0.5, cy - r * 0.08 + (y - cy) * 0.5])), "#F4CF72"), "paperCut");
}
/** Linh dương nâu nhìn nghiêng (dir 1 = quay phải); graze = cúi đầu gặm cỏ. */
export function antelope(x, baseY, h, { dir = 1, graze = false, seed = 2 } = {}) {
  const s = h, X = (u) => x + dir * u * s, body = "#B57A45", deep = "#8E5A30", belly = "#D8B78C";
  const by = baseY - s * 0.62;
  let legs = "";
  for (const [u, k] of [[-0.3, 0], [-0.2, 1], [0.24, 0], [0.33, 1]]) {
    const c = k ? deep : body;
    legs += pD(poly([[X(u) - 0.035 * s, by + s * 0.05], [X(u) + 0.035 * s, by + s * 0.05], [X(u) + 0.02 * s, baseY], [X(u) - 0.02 * s, baseY]]), c);
  }
  const head = graze ? [X(0.62), baseY - s * 0.12] : [X(0.6), by - s * 0.42];
  const neck = taperPath([X(0.32), by - s * 0.06], head, s * 0.2, s * 0.1, dir * (graze ? -s * 0.06 : s * 0.05), 12).d;
  let out = gD(legs, "paperFlat");
  out += gD(ell(X(0.02), by, s * 0.42, s * 0.19, body)) + gD(ell(X(0.04), by + s * 0.12, s * 0.26, s * 0.05, belly), "paperCut");
  out += gD(pD(taperPath([X(-0.4), by - s * 0.06], [X(-0.48), by + s * 0.12], s * 0.06, s * 0.03, 0, 8).d, deep), "paperCut");
  out += gD(pD(neck, body), "paperFlat");
  const [hx, hy] = head;
  out += gD(ell(hx + dir * s * 0.06, hy + s * 0.02, s * 0.12, s * 0.07, body, ` transform="rotate(${dir * (graze ? 60 : 20)} ${r2(hx)} ${r2(hy)})"`), "paperFlat");
  // sừng cong và tai
  out += gD(pD(taperPath([hx - dir * s * 0.02, hy - s * 0.05], [hx - dir * s * 0.12, hy - s * (graze ? 0.12 : 0.26)], s * 0.035, s * 0.01, dir * s * 0.04, 10).d, "#3B2D22") +
    pD(taperPath([hx - dir * s * 0.05, hy - s * 0.03], [hx - dir * s * 0.16, hy - s * 0.09], s * 0.05, s * 0.02, 0, 8).d, deep), "paperCut");
  out += gD(cD(hx + dir * s * 0.04, hy - s * 0.01, s * 0.016, "#1E1B18"), "paperCut");
  return out;
}
/** Báo vàng nằm nghỉ / rình (nhìn nghiêng, quay trái theo dir -1). */
export function leopard(x, baseY, h, { dir = -1 } = {}) {
  const s = h, X = (u) => x + dir * u * s, body = "#D9A441", deep = "#B5822C", spot = "#5A3E22";
  const by = baseY - s * 0.2;
  let out = gD(pD(taperPath([X(-0.52), by], [X(-0.95), by + s * 0.12], s * 0.08, s * 0.06, dir * s * 0.12, 14).d, deep));
  out += gD(ell(X(-0.08), by, s * 0.5, s * 0.19, body));
  out += gD(ell(X(0.22), baseY - s * 0.04, s * 0.22, s * 0.05, deep) + ell(X(-0.36), baseY - s * 0.04, s * 0.18, s * 0.05, deep), "paperFlat");
  out += gD(cD(X(0.46), by - s * 0.1, s * 0.15, body) + cD(X(0.4), by - s * 0.24, s * 0.05, deep) + cD(X(0.53), by - s * 0.23, s * 0.05, deep), "paperFlat");
  out += gD(ell(X(0.55), by - s * 0.05, s * 0.07, s * 0.05, "#EED7A8"), "paperCut");
  const rand = rng(9);
  let sp = "";
  for (let i = 0; i < 16; i++) sp += cD(X(-0.48 + rand() * 0.82), by - s * 0.12 + rand() * s * 0.24, s * (0.022 + rand() * 0.012), spot);
  out += gD(sp + cD(X(0.5), by - s * 0.13, s * 0.018, "#1E1B18"), "paperCut");
  return out;
}
/** Cây ô (keo tán dẹt). */
export function acacia(x, baseY, h, { seed = 3, leaf = "#6E8A3E", deep = "#536B2C", light = "#8AA552" } = {}) {
  const rand = rng(seed), w = h * 1.2, cy = baseY - h * 0.82;
  let tr = pD(taperPath([x, baseY], [x + h * 0.04, cy], h * 0.07, h * 0.04, h * 0.05, 12).d, C.bark);
  tr += pD(taperPath([x + h * 0.02, baseY - h * 0.5], [x - w * 0.3, cy + h * 0.02], h * 0.035, h * 0.02, -h * 0.05, 10).d, C.bark);
  tr += pD(taperPath([x + h * 0.03, baseY - h * 0.55], [x + w * 0.32, cy + h * 0.02], h * 0.035, h * 0.02, h * 0.05, 10).d, C.bark);
  let back = "", mid = "", fr = "";
  for (let i = 0; i < 6; i++) {
    const u = -0.42 + i * 0.17 + (rand() - 0.5) * 0.04;
    back += ell(x + u * w + 5, cy + 6, w * 0.16, h * 0.1, deep);
    mid += ell(x + u * w, cy - h * 0.02 * (1 - Math.abs(u) * 2), w * 0.15, h * 0.09, leaf);
  }
  fr += ell(x - w * 0.12, cy - h * 0.07, w * 0.14, h * 0.04, light) + ell(x + w * 0.16, cy - h * 0.06, w * 0.1, h * 0.035, light);
  return gD(tr) + gD(back) + gD(mid, "paperFlat") + gD(fr, "paperCut");
}
/** Cây cúc bạc khổng lồ (dáng cây nến xanh): thân cột nâu xám, chỏm lá xanh xám, có thể một nhánh. */
export function groundsel(x, baseY, h, { arm = true } = {}) {
  const trunk = "#6E6457", leaf = "#6E8C6A", leafDeep = "#4F6B4E", light = "#8DA987";
  const crown = (cx, cy, r) => {
    let d = "", f = "";
    for (let i = 0; i < 9; i++) {
      const a = -180 + i * 22.5, [ex, ey] = at(cx, cy, r * 1.25, a);
      d += pD(taperPath([cx, cy + r * 0.3], [ex + 3, ey + 4], r * 0.42, r * 0.12, 0, 8).d, leafDeep);
      f += pD(taperPath([cx, cy + r * 0.3], [ex, ey], r * 0.38, r * 0.1, 0, 8).d, i % 2 ? leaf : light);
    }
    return gD(d, "paperFlat") + gD(f + ell(cx, cy + r * 0.2, r * 0.5, r * 0.35, leaf), "paperFlat");
  };
  let s = gD(pD(poly([[x - h * 0.06, baseY], [x + h * 0.06, baseY], [x + h * 0.045, baseY - h * 0.78], [x - h * 0.045, baseY - h * 0.78]]), trunk));
  s += gD(rect(x - h * 0.03, baseY - h * 0.7, h * 0.022, h * 0.6, "#857A6C", ' opacity="0.8"'), "paperCut");
  if (arm) {
    s += gD(pD(taperPath([x + h * 0.03, baseY - h * 0.45], [x + h * 0.2, baseY - h * 0.62], h * 0.06, h * 0.05, -h * 0.06, 10).d, trunk));
    s += crown(x + h * 0.2, baseY - h * 0.66, h * 0.09);
  }
  return s + crown(x, baseY - h * 0.82, h * 0.13);
}
/** Cá nhỏ màu bạc (quay trái). */
export function fish(x, y, s, { col = "#C9D3D6", deep = "#8E9EA6", dir = -1 } = {}) {
  const X = (u) => x + dir * u * s;
  return gD(pD(poly([[X(-0.45), y], [X(-0.85), y - s * 0.28], [X(-0.78), y], [X(-0.85), y + s * 0.28]]), deep)) +
    gD(ell(x, y, s * 0.52, s * 0.22, col), "paperFlat") + gD(ell(X(0.05), y + s * 0.08, s * 0.36, s * 0.07, "#EEF2F2"), "paperCut") +
    gD(cD(X(0.3), y - s * 0.04, s * 0.05, "#1E1B18"), "paperCut");
}
/** Hạt đậu biển: đĩa nâu bóng hơi hình tim, vệt sáng. */
export function seaBean(cx, cy, r, { rot = -14 } = {}) {
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = i * 22.5, k = 1 - 0.1 * Math.max(0, Math.cos(((a - 270) * Math.PI) / 180)) ** 6; pts.push(at(cx, cy, r * k * (i % 2 ? 1 : 0.98), a)); }
  const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"`;
  return gD(ell(cx + r * 0.1, cy + r * 0.75, r * 0.95, r * 0.22, "#8B7556", ' opacity="0.5"'), "paperCut") +
    gD(pD(blob(pts), "#4A2A1A", tf)) + gD(pD(blob(pts.map(([x, y]) => [cx + (x - cx) * 0.92, cy - r * 0.04 + (y - cy) * 0.9])), "#6E3D23", tf), "paperFlat") +
    gD(ell(cx - r * 0.3, cy - r * 0.35, r * 0.32, r * 0.13, "#A0684A", ` opacity="0.9" transform="rotate(-30 ${r2(cx - r * 0.3)} ${r2(cy - r * 0.35)})"`) + ell(cx, cy + r * 0.86, r * 0.6, r * 0.08, "#2E1A10", tf), "paperCut");
}
/** Mặt Trăng tròn trắng vài vết. */
export function moonDisc(cx, cy, r, { pale = false } = {}) {
  const f = pale ? "#EEF0EC" : "#F6F2E6";
  return gD(cD(cx, cy, r, f, pale ? ' opacity="0.7"' : "")) + gD(cD(cx - r * 0.3, cy - r * 0.2, r * 0.18, "#DCD8CC") + cD(cx + r * 0.25, cy + r * 0.25, r * 0.13, "#DCD8CC") + cD(cx + r * 0.3, cy - r * 0.35, r * 0.09, "#DCD8CC"), "paperCut", pale ? ' opacity="0.7"' : "");
}
/** Con sóng cuộn có bọt trắng: gốc (x, y), cao h, quay sang trái. */
export function wave(x, y, h, { col = "#4F86AA", deep = "#386A8E", light = "#7FB0CC" } = {}) {
  const w = h * 1.6;
  const d = `M${r2(x + w * 0.6)} ${r2(y)} Q${r2(x + w * 0.3)} ${r2(y - h * 0.3)} ${r2(x + w * 0.1)} ${r2(y - h * 0.9)} Q${r2(x - w * 0.1)} ${r2(y - h * 1.18)} ${r2(x - w * 0.36)} ${r2(y - h * 0.9)} Q${r2(x - w * 0.42)} ${r2(y - h * 0.7)} ${r2(x - w * 0.28)} ${r2(y - h * 0.62)} Q${r2(x - w * 0.12)} ${r2(y - h * 0.7)} ${r2(x - w * 0.12)} ${r2(y - h * 0.5)} Q${r2(x - w * 0.2)} ${r2(y - h * 0.2)} ${r2(x - w * 0.6)} ${r2(y)} Z`;
  let s = gD(pD(d, deep, ' transform="translate(6 6)"')) + gD(pD(d, col), "paperFlat");
  s += gD(pD(`M${r2(x + w * 0.2)} ${r2(y - h * 0.4)} Q${r2(x + w * 0.05)} ${r2(y - h * 0.85)} ${r2(x - w * 0.12)} ${r2(y - h * 0.95)} Q${r2(x)} ${r2(y - h * 0.6)} ${r2(x + w * 0.2)} ${r2(y - h * 0.4)} Z`, light, ' opacity="0.8"'), "paperCut");
  let foam = "";
  const rand = rng(4);
  for (let i = 0; i < 9; i++) { const t = i / 8; foam += cD(x + w * (0.05 - t * 0.42), y - h * (0.98 + Math.sin(t * Math.PI) * 0.1) + rand() * h * 0.06, h * (0.07 + rand() * 0.04), "#F7F5EE"); }
  return s + gD(foam, "paperFlat");
}
/** Mặt biển: nhiều dải ngang xanh nhạt dần ra xa + gợn sóng trắng mờ. */
export function seaBands(x, y, w, h, { cols = [SEA.light, SEA.face, SEA.deep], ripples = 6, seed = 3 } = {}) {
  let s = "";
  cols.forEach((c, i) => { s += gD(rect(x - 4, y + (h * i) / cols.length, w + 8, h + 4, c), "paperFlat"); });
  const rand = rng(seed);
  let rp = "";
  for (let i = 0; i < ripples; i++) rp += rect(x + rand() * w * 0.85, y + h * (0.1 + rand() * 0.8), w * (0.08 + rand() * 0.08), Math.max(3, h * 0.012), "#FFFFFF", ' rx="3" opacity="0.4"');
  return s + gD(rp, "paperCut");
}

// ---------------------------------------------------------------------------
// rainShadow: mặt cắt biển – núi – đất khô trong khung (x, y, w, h).
export function rainShadow(x, y, w, h, { hi = null, sky = SKY.day, winds = true, clouds = true, sun = false } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, gy = Y(0.74);
  const k = (part) => (hi && hi !== part ? 0.62 : 0); // nhạt như giấy can
  const cc = (c, part) => (k(part) ? dim(c, k(part)) : c);
  const wo = (part) => (hi && hi !== part ? 0.32 : 1);
  let s = rect(x - 4, y - 4, w + 8, h + 8, hi ? dim(sky, 0.45) : sky);
  if (sun) s += sunSky(X(0.86), Y(0.15), h * 0.06, { rays: 10 });
  // biển (trái)
  s += gD(rect(x - 6, gy, w * 0.24, h, cc(SEA.deep, "wind")), "paperFlat") + gD(rect(x - 6, gy + h * 0.015, w * 0.23, h, cc(SEA.face, "wind")), "paperFlat");
  let wv = "";
  for (let i = 0; i < 3; i++) wv += rect(X(0.02 + i * 0.07), gy + h * (0.05 + 0.05 * i), w * 0.06, h * 0.012, "#FFFFFF", ' rx="3" opacity="0.4"');
  s += gD(wv, "paperCut");
  // đất sau núi (phải) + bờ trái thấp
  s += gD(pD(tornBand(X(0.18), x + w + 6, gy - h * 0.01, y + h + 6, 3, 4, 50), cc(SAND.deep, "desert")));
  s += gD(pD(tornBand(X(0.19), x + w + 6, gy + h * 0.01, y + h + 6, 3, 5, 50), cc(SAND.face, "desert")), "paperFlat");
  s += gD(pD(tornBand(X(0.19), X(0.3), gy - h * 0.005, y + h + 6, 2, 6, 40), cc("#5F8445", "rain")), "paperFlat");
  // núi: rộng chân, đỉnh hơi lệch trái
  const peak = [X(0.5), Y(0.17)];
  const mt = `M${r2(X(0.2))} ${r2(gy + 2)} Q${r2(X(0.32))} ${r2(Y(0.56))} ${r2(X(0.42))} ${r2(Y(0.32))} Q${r2(X(0.46))} ${r2(Y(0.22))} ${r2(peak[0])} ${r2(peak[1])} Q${r2(X(0.55))} ${r2(Y(0.22))} ${r2(X(0.6))} ${r2(Y(0.32))} Q${r2(X(0.72))} ${r2(Y(0.56))} ${r2(X(0.86))} ${r2(gy + 2)} Z`;
  s += gD(pD(mt, cc(ROCK.deep, "rise"), ' transform="translate(6 6)"')) + gD(pD(mt, cc(ROCK.face, "rise")), "paperFlat");
  const id = uid("mt57");
  let inMt = "";
  // sườn khuất: cát khô (nửa phải thân núi)
  inMt += gD(pD(`M${r2(X(0.53))} ${r2(Y(0.24))} Q${r2(X(0.6))} ${r2(Y(0.42))} ${r2(X(0.6))} ${r2(Y(0.58))} Q${r2(X(0.62))} ${r2(Y(0.68))} ${r2(X(0.66))} ${r2(gy + 4)} L${r2(X(0.9))} ${r2(gy + 4)} L${r2(X(0.9))} ${r2(Y(0.1))} Z`, cc("#C9A46A", "desert")), "paperCut");
  // rừng sườn gió: dải xanh mép trên gợn tròn
  let rb = `M${r2(X(0.18))} ${r2(gy + 6)} L${r2(X(0.18))} ${r2(Y(0.62))}`;
  const rand = rng(12);
  for (let i = 0; i <= 8; i++) { const t = i / 8, xx = X(0.22 + t * 0.21), yy = Y(0.6 - t * 0.2); rb += ` Q${r2(xx - w * 0.01)} ${r2(yy - h * (0.05 + rand() * 0.02))} ${r2(xx + w * 0.012)} ${r2(yy - h * 0.005)}`; }
  rb += ` L${r2(X(0.47))} ${r2(Y(0.46))} Q${r2(X(0.44))} ${r2(Y(0.6))} ${r2(X(0.46))} ${r2(gy + 6)} Z`;
  inMt += gD(pD(rb, cc(ZONE.tropical.deep, "rain"), ' transform="translate(4 5)"')) + gD(pD(rb, cc(ZONE.tropical.face, "rain")), "paperFlat");
  let lt = "";
  for (let i = 0; i < 7; i++) lt += cD(X(0.24 + i * 0.03), Y(0.6 - i * 0.026) + h * 0.03, h * 0.016, cc("#4A8F57", "rain"));
  inMt += gD(lt, "paperCut");
  // tuyết đỉnh
  inMt += gD(pD(`M${r2(X(0.4))} ${r2(Y(0.3))} Q${r2(X(0.46))} ${r2(Y(0.2))} ${r2(peak[0])} ${r2(peak[1] - 4)} Q${r2(X(0.55))} ${r2(Y(0.2))} ${r2(X(0.6))} ${r2(Y(0.3))} Q${r2(X(0.56))} ${r2(Y(0.27))} ${r2(X(0.535))} ${r2(Y(0.3))} Q${r2(X(0.51))} ${r2(Y(0.26))} ${r2(X(0.48))} ${r2(Y(0.3))} Q${r2(X(0.44))} ${r2(Y(0.27))} ${r2(X(0.4))} ${r2(Y(0.3))} Z`, cc(ICE.face, "rise")), "paperFlat");
  s += `<defs><clipPath id="${id}"><path d="${mt}"/></clipPath></defs><g clip-path="url(#${id})">${inMt}</g>`;
  // bụi khô sau núi
  for (const [u, sd] of [[0.88, 3], [0.95, 5], [0.76, 7]]) s += op(grassTuft(X(u), gy + h * 0.06, h * 0.06, { seed: sd }), hi && hi !== "desert" ? 0.4 : 1);
  // mây mưa sườn gió
  if (clouds) {
    const cl = dayCloud(X(0.27), Y(0.2), w * 0.22, 3, { col: cc("#9EA9AF", "rain"), shade: cc("#7C8890", "rain") }) + dayCloud(X(0.37), Y(0.15), w * 0.17, 6, { col: cc("#AEB8BD", "rain"), shade: cc("#8E9AA2", "rain") });
    s += cl + rainStreaks(X(0.18), Y(0.26), X(0.42), Y(0.5), 26, { col: cc("#7FA5C2", "rain"), w: h * 0.007, len: h * 0.06, slant: h * 0.012, seed: 4 });
  }
  if (winds) {
    // gió ẩm từ biển
    s += op(windRibbon([X(0.0), Y(0.58)], [X(0.2), Y(0.6)], { w0: 3, w1: h * 0.06, bend: h * 0.02, ghosts: 1, lag: w * 0.03, color: WIND.wet, drops: 2 }), wo("wind"));
    s += op(windRibbon([X(0.0), Y(0.68)], [X(0.18), Y(0.69)], { w0: 3, w1: h * 0.045, bend: -h * 0.015, ghosts: 0, color: WIND.wet }), wo("wind"));
    // leo sườn: dưới kem, trên xanh lạnh
    s += op(windRibbon([X(0.21), Y(0.66)], [X(0.33), Y(0.47)], { w0: 4, w1: h * 0.055, bend: -h * 0.02, ghosts: 1, lag: w * 0.025, color: WIND.wet }), wo("rise"));
    s += op(windRibbon([X(0.34), Y(0.45)], [X(0.43), Y(0.26)], { w0: h * 0.03, w1: h * 0.05, bend: -h * 0.015, ghosts: 0, color: WIND_COLD }), wo("rise"));
    // trượt xuống sườn khô: mảnh, nhạt
    s += op(windRibbon([X(0.57), Y(0.2)], [X(0.8), Y(0.62)], { w0: 3, w1: h * 0.03, bend: -h * 0.03, ghosts: 1, lag: w * 0.025, color: WIND.face, op: 0.8 }), wo("sink"));
  }
  return clipBox(x, y, w, h, s);
}

// ---------------------------------------------------------------------------
// airBelts: quả cầu đới, dải giữa xanh có mây mưa, hai dải cát; vòng khí hai bên mép cầu.
export function airBelts(cx, cy, R, { clouds = true, loops = true } = {}) {
  let s = globeZones(cx, cy, R, { lit: ["tropical", "dry"], dimK: 0.72 });
  if (clouds) {
    for (const [u, w] of [[-0.55, 0.3], [-0.05, 0.36], [0.45, 0.3]]) s += dayCloud(cx + u * R, cy - R * 0.09, R * w, 4 + Math.round(u * 10), { col: "#B3BDC2", shade: "#8C979E" });
    s += rainStreaks(cx - R * 0.8, cy - R * 0.04, cx + R * 0.7, cy + R * 0.18, 18, { col: "#DDE8EE", op: 0.85, w: R * 0.012, len: R * 0.08, slant: R * 0.02, seed: 8 });
  }
  if (loops) {
    for (const side of [1, -1]) for (const ns of [-1, 1]) {
      const sx = (u) => cx + side * u * R, sy = (v) => cy + ns * v * R;
      // bốc lên: dày, kem ẩm, đi ra khỏi mép cầu ở xích đạo rồi vòng về phía cực
      s += windRibbon([sx(0.98), sy(0.04)], [sx(1.42), sy(0.5)], { w0: 4, w1: R * 0.13, bend: side * ns * -R * 0.16, ghosts: 1, lag: R * 0.05, color: WIND.wet });
      // hạ xuống trên dải khô: mảnh, nhạt
      s += windRibbon([sx(1.36), sy(0.66)], [sx(0.93), sy(0.42)], { w0: 3, w1: R * 0.08, bend: side * ns * -R * 0.12, ghosts: 1, lag: R * 0.04, color: WIND.face, op: 0.75 });
    }
  }
  return s;
}

// ---------------------------------------------------------------------------
// islandWind: mặt cắt hòn đảo (nhìn từ phía nam), biển hai bên, núi giữa; gió vào từ phải. star: west | east | east_slope | same.
export function islandWind(x, y, w, h, { star = null, winds = true } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, sea = Y(0.72);
  let s = rect(x - 4, y - 4, w + 8, h + 8, SKY.day);
  s += gD(rect(x - 6, sea, w + 12, h, SEA.deep), "paperFlat") + gD(rect(x - 6, sea + h * 0.015, w + 12, h, SEA.face), "paperFlat");
  let wv = "";
  for (const u of [0.03, 0.1, 0.84, 0.91]) wv += rect(X(u), sea + h * 0.06 + (u * 100 % 3) * h * 0.04, w * 0.05, h * 0.012, "#FFFFFF", ' rx="3" opacity="0.4"');
  s += gD(wv, "paperCut");
  // đảo: đất thấp hai bên, núi giữa
  const isl = `M${r2(X(0.12))} ${r2(sea + h * 0.03)} Q${r2(X(0.16))} ${r2(sea - h * 0.06)} ${r2(X(0.28))} ${r2(sea - h * 0.07)} L${r2(X(0.38))} ${r2(sea - h * 0.1)} Q${r2(X(0.44))} ${r2(Y(0.36))} ${r2(X(0.5))} ${r2(Y(0.24))} L${r2(X(0.54))} ${r2(Y(0.3))} L${r2(X(0.58))} ${r2(Y(0.22))} Q${r2(X(0.64))} ${r2(Y(0.38))} ${r2(X(0.68))} ${r2(sea - h * 0.1)} L${r2(X(0.78))} ${r2(sea - h * 0.06)} Q${r2(X(0.85))} ${r2(sea - h * 0.05)} ${r2(X(0.88))} ${r2(sea + h * 0.03)} Z`;
  s += gD(pD(isl, "#7A6A55", ' transform="translate(6 6)"')) + gD(pD(isl, "#B4A07C"), "paperFlat");
  // núi đá + đất thấp xanh nhạt
  s += gD(pD(`M${r2(X(0.39))} ${r2(sea - h * 0.1)} Q${r2(X(0.44))} ${r2(Y(0.36))} ${r2(X(0.5))} ${r2(Y(0.24))} L${r2(X(0.54))} ${r2(Y(0.3))} L${r2(X(0.58))} ${r2(Y(0.22))} Q${r2(X(0.64))} ${r2(Y(0.38))} ${r2(X(0.67))} ${r2(sea - h * 0.1)} Z`, ROCK.face), "paperFlat");
  s += gD(pD(`M${r2(X(0.485))} ${r2(Y(0.27))} L${r2(X(0.5))} ${r2(Y(0.24))} L${r2(X(0.515))} ${r2(Y(0.275))} Z M${r2(X(0.565))} ${r2(Y(0.255))} L${r2(X(0.58))} ${r2(Y(0.22))} L${r2(X(0.6))} ${r2(Y(0.27))} Z`, ICE.face), "paperCut");
  s += gD(pD(tornBand(X(0.15), X(0.39), sea - h * 0.065, sea + h * 0.02, 3, 5, 30), "#A8A27A") + pD(tornBand(X(0.67), X(0.86), sea - h * 0.06, sea + h * 0.02, 3, 6, 30), "#A8A27A"), "paperCut");
  if (winds) for (const [v, b] of [[0.32, 14], [0.46, -12], [0.6, 10]]) s += windRibbon([X(0.99), Y(v)], [X(0.76), Y(v + 0.02)], { w0: 3, w1: h * 0.05, bend: b, ghosts: 2, lag: w * 0.03 });
  const r = Math.min(w, h) * 0.055;
  const pos = { west: [[0.26, sea - h * 0.13]], east: [[0.83, sea - h * 0.12]], east_slope: [[0.635, Y(0.42)]], same: [[0.83, sea - h * 0.12], [0.54, Y(0.17)], [0.25, sea - h * 0.13]] }[star] || [];
  for (const [u, yy] of pos) s += star5(X(u), yy, star === "same" ? r * 0.85 : r);
  return clipBox(x, y, w, h, s);
}

// ---------------------------------------------------------------------------
// deepLoop: mặt cắt đại dương tượng trưng (box có thể lớn hơn khung để "phóng một góc"; người gọi tự cắt).
// show: mảng các chặng "sink" | "floor" | "rise" | "warm"; ice, sun: vẽ mép băng (trái), Mặt Trời (phải).
export function deepLoop(x, y, w, h, { show = ["sink", "floor", "rise", "warm"], ice = true, sun = true, floes = 0, coolFade = false, sky = SKY.pale } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, top = Y(0.2), bed = Y(0.88);
  let s = rect(x - 4, y - 4, w + 8, top + 8 - y, sky);
  if (sun) s += sunSky(X(0.84), Y(0.09), h * 0.055, { rays: 10 });
  // nước: các lớp giấy chồng, sẫm dần xuống
  const n = OCEAN.length;
  OCEAN.forEach((c, i) => { s += gD(pD(tornBand(x - 6, x + w + 6, top + ((bed - top) * i) / n, y + h + 6, i ? 3 : 1.5, 10 + i, 80), c), "paperFlat"); });
  // đáy biển
  s += gD(pD(tornBand(x - 6, x + w + 6, bed, y + h + 6, h * 0.012, 21, 70), BED.deep)) + gD(pD(tornBand(x - 6, x + w + 6, bed + h * 0.015, y + h + 6, h * 0.01, 23, 60), BED.face), "paperFlat");
  // mép băng vùng cực
  if (ice) {
    const ib = `M${r2(x - 6)} ${r2(top - h * 0.05)} L${r2(X(0.17))} ${r2(top - h * 0.045)} L${r2(X(0.2))} ${r2(top - h * 0.01)} L${r2(X(0.19))} ${r2(top + h * 0.05)} L${r2(X(0.1))} ${r2(top + h * 0.06)} L${r2(x - 6)} ${r2(top + h * 0.065)} Z`;
    s += gD(pD(ib, ICE.deep, ' transform="translate(5 5)"')) + gD(pD(ib, ICE.face), "paperFlat") + gD(pD(`M${r2(X(0.12))} ${r2(top + h * 0.005)} L${r2(X(0.19))} ${r2(top + h * 0.005)} L${r2(X(0.185))} ${r2(top + h * 0.05)} L${r2(X(0.11))} ${r2(top + h * 0.055)} Z`, ICE.blue, ' opacity="0.7"'), "paperCut");
  }
  for (let i = 0; i < floes; i++) s += iceberg(X(0.25 + i * 0.09), top + h * 0.005, w * 0.05, h * 0.03, { seed: 3 + i });
  // dòng chảy: nhiều bản nối nhau, bản trước mờ hơn
  // mỗi bản: lớp giấy lót sáng rộng hơn (mép giấy) + mặt màu dòng chảy; bản trước mờ hơn
  const seg = (A, B, w0, w1, col, o) => gD(pD(taperPath(A, B, w0, w1, 0, 14).d, o >= 1 ? col : mix(col, "#D4E6EE", (1 - o) * 0.85)), "paperE");
  const chain = (pts, w0, w1, col, o0 = 0.35) => {
    let out = "";
    for (let i = 0; i < pts.length - 1; i++) out += seg(pts[i], pts[i + 1], w0, w1, col, o0 + ((1 - o0) * i) / Math.max(1, pts.length - 2));
    return out;
  };
  const cw = h * 0.07;
  if (show.includes("warm")) {
    const yW = top + h * 0.045;
    if (coolFade) {
      const cols = [WARM_CUR, "#C9B79A", "#7FA3BF", "#3E6E98"];
      for (let i = 0; i < 4; i++) s += seg([X(0.78 - i * 0.16), yW], [X(0.66 - i * 0.16), yW], cw * 0.5, cw * 0.65, cols[i], 1);
    } else s += chain([[X(0.86), yW], [X(0.68), yW], [X(0.5), yW + h * 0.005], [X(0.32), yW]], cw * 0.45, cw * 0.6, WARM_CUR, 0.45);
  }
  if (show.includes("sink")) s += chain([[X(0.13), top + h * 0.1], [X(0.14), Y(0.42)], [X(0.15), Y(0.6)], [X(0.17), bed - h * 0.07]], cw * 0.5, cw * 0.8, COLD_CUR);
  if (show.includes("floor")) s += chain([[X(0.22), bed - h * 0.06], [X(0.42), bed - h * 0.065], [X(0.62), bed - h * 0.06], [X(0.8), bed - h * 0.065]], cw * 0.55, cw * 0.8, COLD_CUR, 0.4);
  if (show.includes("rise")) {
    const pts = [[X(0.86), bed - h * 0.1], [X(0.87), Y(0.6)], [X(0.875), Y(0.44)], [X(0.88), top + h * 0.12]];
    const cols = [COLD_CUR, "#2A4A6E", "#3A628A"];
    for (let i = 0; i < 3; i++) s += seg(pts[i], pts[i + 1], cw * 0.6, cw * 0.75, cols[i], 1);
  }
  return s;
}
/** Mặt cắt biển gần cực trong khung tròn (Dừng lại nghĩ bài 6): kind = sink | float | freeze. */
export function polarSection(cx, cy, r, kind) {
  const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
  if (kind === "freeze") {
    let s = rect(x - 4, y - 4, w + 8, h + 8, SKY.pale);
    const top = y + h * 0.3;
    s += gD(rect(x - 6, top, w + 12, h, ICE.deep)) + gD(rect(x - 6, top + 8, w + 12, h, ICE.face), "paperFlat");
    const rand = rng(5);
    let cr = "";
    for (let i = 0; i < 7; i++) { const px = x + rand() * w, py = top + 40 + rand() * h * 0.55; cr += pD(taperPath([px, py], [px + 40 + rand() * 60, py + (rand() - 0.5) * 50], 4, 8, 10, 8).d, ICE.crack); }
    s += gD(cr, "paperCut") + gD(rect(x - 6, y + h * 0.9, w + 12, h, BED.face), "paperFlat");
    return s;
  }
  let s = deepLoop(x - w * 0.02, y, w * 2.6, h, { show: [], sun: false });
  const top = y + h * 0.2, bed = y + h * 0.88, col = COLD_CUR;
  if (kind === "sink") {
    const pts = [[cx - r * 0.25, top + h * 0.08], [cx - r * 0.2, y + h * 0.42], [cx - r * 0.12, y + h * 0.62], [cx - r * 0.02, bed - h * 0.05]];
    for (let i = 0; i < 3; i++) s += gD(pD(taperPath(pts[i], pts[i + 1], h * 0.06, h * 0.08, 0, 12).d, mix(col, "#D4E6EE", (2 - i) * 0.3)), "paperE");
  } else {
    s += gD(pD(taperPath([cx - r * 0.55, top + h * 0.045], [cx + r * 0.9, top + h * 0.045], h * 0.05, h * 0.055, 0, 14).d, col), "paperE");
  }
  return s;
}

// ---------------------------------------------------------------------------
// blueCube: cốc nhựa trong, nước trong, viên đá xanh lam. kind = empty (chưa có đá) | cube | sink | top | mix.
export const CUBE = { face: "#3F86C4", top: "#7FB4E0", deep: "#2B6299", streak: "#3F7FC0", layer: "#4C8CC8" };
export function table57(W, H, ty, { col = "#D9BC8E", deep = "#B99B6C", wall = "#EEE5D2" } = {}) {
  return rect(-4, -4, W + 8, ty + 4, wall) + gD(rect(-10, ty, W + 20, H - ty + 10, deep), "paperFlat") + gD(rect(-10, ty + 8, W + 20, H - ty + 10, col), "paperFlat") +
    gD(rect(-10, ty + 40, W + 20, 6, "#CDAE7E", ' opacity="0.7"') + rect(-10, ty + 90, W + 20, 5, "#CDAE7E", ' opacity="0.6"'), "paperCut");
}
export function blueCup(cx, baseY, h, kind = "cube") {
  const wt = h * 0.74, wb = h * 0.6, level = 0.82;
  const kw = (yy) => wb / 2 + ((wt - wb) / 2) * ((baseY - yy) / h);
  const body = poly([[cx - wt / 2, baseY - h], [cx + wt / 2, baseY - h], [cx + wb / 2, baseY], [cx - wb / 2, baseY]]);
  const fy = baseY - h * level;
  const water = kind === "mix" ? "#A9CDE6" : "#CFE4EE", waterTop = kind === "mix" ? "#BFD9EC" : "#E2EFF4";
  let s = gD(pD(body, "#B5C6CC", ' transform="translate(6 7)"')) + gD(pD(body, "#E4EEF1", ' opacity="0.95"'), "paperFlat");
  s += gD(pD(poly([[cx - kw(fy), fy], [cx + kw(fy), fy], [cx + wb / 2, baseY], [cx - wb / 2, baseY]]), water), "paperCut");
  if (kind === "sink") {
    const ly = baseY - h * 0.2;
    s += gD(pD(poly([[cx - kw(ly), ly], [cx + kw(ly), ly], [cx + wb / 2, baseY], [cx - wb / 2, baseY]]), CUBE.layer, ' opacity="0.9"'), "paperCut");
    let st = "";
    for (const [dx, b] of [[-0.12, -14], [0.02, 10], [0.14, -8], [-0.03, 6]]) st += pD(taperPath([cx + dx * wt, fy + h * 0.06], [cx + dx * wt * 1.5 + b, ly + 6], h * 0.035, h * 0.018, b, 12).d, CUBE.streak, ' opacity="0.85"');
    s += gD(st, "paperCut");
  }
  if (kind === "top") {
    const ly = fy + h * 0.11;
    s += gD(pD(poly([[cx - kw(fy), fy], [cx + kw(fy), fy], [cx + kw(ly), ly], [cx - kw(ly), ly]]), CUBE.layer, ' opacity="0.85"'), "paperCut");
  }
  s += gD(ell(cx, fy, kw(fy), h * 0.04, waterTop), "paperCut");
  if (kind !== "empty") {
    const c = h * 0.2, x0 = cx - c * 0.55, y0 = fy - c * 0.3;
    s += gD(pD(poly([[x0, y0], [x0 + c, y0], [x0 + c + c * 0.22, y0 - c * 0.18], [x0 + c * 0.22, y0 - c * 0.18]]), CUBE.top) + rect(x0, y0, c, c * 0.85, CUBE.face, ` rx="${r2(c * 0.08)}"`) + pD(poly([[x0 + c, y0], [x0 + c + c * 0.22, y0 - c * 0.18], [x0 + c + c * 0.22, y0 + c * 0.62], [x0 + c, y0 + c * 0.85]]), CUBE.deep));
    s += gD(rect(x0 + c * 0.12, y0 + c * 0.12, c * 0.22, c * 0.16, "#A8CDEB", ' rx="4" opacity="0.8"'), "paperCut");
  }
  s += gD(ell(cx, baseY - h, wt / 2, h * 0.045, "#F2F7F8", ' opacity="0.9"'), "paperCut") + gD(rect(cx - wt * 0.4, baseY - h * 0.92, wt * 0.06, h * 0.8, "#FFFFFF", ' opacity="0.5" rx="3"'), "paperCut");
  return s;
}

// ---------------------------------------------------------------------------
// twoCoasts (một bờ): đồi tuyết bên trái, biển bên phải.
export function coast(x, y, w, h, { sea = "open", warm = false, tropical = false, sky = null, seed = 3 } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, sy = Y(0.6);
  let s = rect(x - 4, y - 4, w + 8, h + 8, sky || (tropical ? SKY.day : "#C4D2D8"));
  if (tropical) s += sunSky(X(0.8), Y(0.14), h * 0.06, { rays: 10 });
  // biển
  const seaC = tropical ? ["#7CC7C4", "#4FAAB0", "#3B8E9C"] : ["#4F7591", "#3F6580", "#33566F"];
  s += seaBands(x, sy, w, h - (sy - y), { cols: seaC, ripples: sea === "ice" ? 0 : 5, seed });
  if (warm) s += gD(pD(taperPath([X(0.98), sy + h * 0.16], [X(0.5), sy + h * 0.15], h * 0.04, h * 0.05, -h * 0.01, 14).d, WARM_CUR, ' opacity="0.8"'), "paperFlat");
  if (sea === "ice") {
    s += gD(pD(tornBand(X(0.3), x + w + 6, sy - 2, y + h + 6, 3, seed, 40), ICE.deep)) + gD(pD(tornBand(X(0.31), x + w + 6, sy + 4, y + h + 6, 3, seed + 1, 40), ICE.face), "paperFlat");
    const rand = rng(seed);
    let cr = "";
    for (let i = 0; i < 6; i++) { const px = X(0.4 + rand() * 0.55), py = sy + h * (0.08 + rand() * 0.3); cr += pD(taperPath([px, py], [px + w * 0.08, py + (rand() - 0.5) * h * 0.04], 3, 5, 4, 8).d, ICE.crack); }
    s += gD(cr, "paperCut");
  } else if (sea === "some") {
    for (const [u, v, k] of [[0.55, 0.06, 0.12], [0.8, 0.14, 0.09], [0.66, 0.24, 0.1]]) s += gD(ell(X(u), sy + h * v, w * k, h * 0.025, ICE.face), "paperFlat");
  }
  // đồi
  const hill = `M${r2(x - 6)} ${r2(y + h + 6)} L${r2(x - 6)} ${r2(Y(0.28))} Q${r2(X(0.14))} ${r2(Y(0.16))} ${r2(X(0.26))} ${r2(Y(0.34))} Q${r2(X(0.36))} ${r2(Y(0.26))} ${r2(X(0.46))} ${r2(Y(0.48))} Q${r2(X(0.5))} ${r2(sy - h * 0.02)} ${r2(X(0.56))} ${r2(sy + h * 0.04)} L${r2(X(0.5))} ${r2(y + h + 6)} Z`;
  const hc = tropical ? ["#4C7F3A", "#6E9A4C"] : ["#C9D3D6", ICE.face];
  s += gD(pD(hill, hc[0], ' transform="translate(5 6)"')) + gD(pD(hill, hc[1]), "paperFlat");
  if (tropical) {
    for (const [u, hh] of [[0.12, 0.3], [0.26, 0.26], [0.4, 0.22]]) s += palm(X(u), Y(0.62), h * hh, { lean: 0.12 });
    s += gD(pD(`M${r2(X(0.4))} ${r2(sy + h * 0.02)} Q${r2(X(0.5))} ${r2(sy - h * 0.01)} ${r2(X(0.58))} ${r2(sy + h * 0.05)} L${r2(X(0.52))} ${r2(sy + h * 0.1)} Z`, "#E9D3A2"), "paperFlat");
  } else {
    s += gD(pD(`M${r2(X(0.04))} ${r2(Y(0.3))} Q${r2(X(0.14))} ${r2(Y(0.22))} ${r2(X(0.22))} ${r2(Y(0.34))} Q${r2(X(0.12))} ${r2(Y(0.3))} ${r2(X(0.04))} ${r2(Y(0.3))} Z`, "#DCE6EA") + rect(X(0.05), Y(0.5), w * 0.2, h * 0.02, "#DCE6EA", ' rx="4"'), "paperCut");
    for (const [u, hh] of [[0.08, 0.14], [0.18, 0.11], [0.32, 0.1]]) s += pine(X(u), Y(0.56) + hh * 0.2 * h, h * hh, { snow: true, seed: Math.round(u * 50) });
  }
  return clipBox(x, y, w, h, s);
}

// ---------------------------------------------------------------------------
// lifeMountain: núi rộng chân năm đai trong (x, y, w, h). Ranh đai theo phần cao: chân → đỉnh.
export const BELT = {
  grass: { face: "#D3B062", deep: "#B08C45" },
  forest: { face: "#2F6E40", deep: "#22532F" },
  heath: { face: "#7F9479", deep: "#62775D" },
  rock: { face: "#9A8D7E", deep: "#7A6E61" },
  ice: { face: "#F2F5F2", deep: "#CBD8DC" },
};
const BELT_ORDER = ["grass", "forest", "heath", "rock", "ice"];
const BELT_EDGES = [0, 0.24, 0.5, 0.68, 0.84, 1];
export function mountainPath(x, y, w, h) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  return `M${r2(X(0.0))} ${r2(Y(1) + 6)} Q${r2(X(0.18))} ${r2(Y(0.92))} ${r2(X(0.3))} ${r2(Y(0.62))} Q${r2(X(0.4))} ${r2(Y(0.3))} ${r2(X(0.45))} ${r2(Y(0.1))} Q${r2(X(0.5))} ${r2(Y(0.03))} ${r2(X(0.55))} ${r2(Y(0.1))} Q${r2(X(0.6))} ${r2(Y(0.3))} ${r2(X(0.7))} ${r2(Y(0.62))} Q${r2(X(0.82))} ${r2(Y(0.92))} ${r2(X(1))} ${r2(Y(1) + 6)} Z`;
}
export function lifeMountain(x, y, w, h, { pale = false, sky = SKY.day, details = true, cloud = true } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  const mp = mountainPath(x, y, w, h);
  const id = uid("mtn");
  let s = gD(pD(mp, pale ? "#CDBB94" : "#5E5446", ' transform="translate(7 8)"'), "paperLift");
  let inner = "";
  [...BELT_ORDER].reverse().forEach((b, ri) => {
    const i = 4 - ri;
    const top = Y(1 - BELT_EDGES[i + 1]) - (i === 4 ? 10 : 0), col = pale ? (i % 2 ? "#E9DDC1" : "#EFE5CD") : BELT[b].face;
    inner += gD(pD(tornBand(x - 10, x + w + 10, top, y + h + 10, h * 0.012, 40 + i, w * 0.06), pale ? mix(col, "#C9B993", 0.35) : BELT[b].deep, ' transform="translate(0 4)"'), "paperCut");
    inner += gD(pD(tornBand(x - 10, x + w + 10, top, y + h + 10, h * 0.012, 40 + i, w * 0.06), col), "paperFlat");
  });
  if (!pale && details) {
    // đồng cỏ: cây ô thấp
    for (const [u, k] of [[0.12, 0.09], [0.86, 0.08], [0.3, 0.07], [0.7, 0.07]]) inner += acacia(X(u), Y(0.97), h * k, { seed: Math.round(u * 30) });
    // rừng: tán tròn
    let fb = "", ff = "";
    const fr = rng(21);
    for (let i = 0; i < 20; i++) { const row = i < 10 ? 0 : 1, u = 0.25 + (i % 10) * 0.055 + row * 0.027 + (fr() - 0.5) * 0.02, v = (row ? 0.63 : 0.71) + (fr() - 0.5) * 0.03, r = h * (0.026 + fr() * 0.012); if (Math.abs(u - 0.5) > (row ? 0.19 : 0.26)) continue; fb += cD(X(u) + 3, Y(v) + 3, r, BELT.forest.deep); ff += cD(X(u), Y(v), r * 0.9, i % 3 ? "#3E8550" : "#2F7343"); }
    inner += gD(fb, "paperFlat") + gD(ff, "paperFlat");
    // bụi + cây nến
    for (const u of [0.4, 0.5, 0.6]) inner += groundsel(X(u), Y(0.47), h * 0.13, { arm: u !== 0.5 });
    for (const u of [0.42, 0.46, 0.55, 0.58]) inner += gD(ell(X(u), Y(0.47), w * 0.018, h * 0.012, "#5E7459"), "paperFlat");
    // đá: khóm cỏ
    for (const u of [0.45, 0.53]) inner += grassTuft(X(u), Y(0.3), h * 0.025, { seed: Math.round(u * 40) });
  }
  s += `<defs><clipPath id="${id}"><path d="${mp}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  if (!pale && cloud) {
    // dải mây trắng vắt ngang đai rừng
    s += gD(pD(taperPath([X(0.2), Y(0.6)], [X(0.8), Y(0.585)], h * 0.04, h * 0.05, -h * 0.02, 18).d, "#F5F3EC", ' opacity="0.85"'), "paperFlat");
    s += dayCloud(X(0.26), Y(0.58), w * 0.1, 3, { col: "#F5F3EC", shade: "#D9DCD8" }) + dayCloud(X(0.74), Y(0.57), w * 0.09, 5, { col: "#F5F3EC", shade: "#D9DCD8" });
  }
  return s;
}
/** Núi nhỏ trong khung tròn: bands = mảng màu từ chân lên đỉnh (mỗi phần tử {face, deep} hoặc màu), extra tuỳ chọn. */
export function smallMountain(cx, cy, r, bands, { sky = SKY.day, snowTop = false } = {}) {
  const x = cx - r, y = cy - r, w = 2 * r, h = 2 * r;
  let s = rect(x - 4, y - 4, w + 8, h + 8, sky);
  const mx = x + w * 0.05, mw = w * 0.9, my = y + h * 0.18, mh = h * 0.72;
  const mp = mountainPath(mx, my, mw, mh);
  const id = uid("smt");
  let inner = "";
  const n = bands.length;
  [...bands].reverse().forEach((b, ri) => {
    const i = n - 1 - ri;
    const c = typeof b === "string" ? { face: b, deep: mix(b, "#2A2018", 0.2) } : b;
    const top = my + mh * (1 - (i + 1) / n) - (i === n - 1 ? 12 : 0);
    inner += gD(pD(tornBand(mx - 10, mx + mw + 10, top, y + h + 10, mh * 0.012, 50 + i, mw * 0.08), c.deep, ' transform="translate(0 4)"'), "paperCut") + gD(pD(tornBand(mx - 10, mx + mw + 10, top, y + h + 10, mh * 0.012, 50 + i, mw * 0.08), c.face), "paperFlat");
  });
  s += gD(pD(mp, "#5E5446", ' transform="translate(6 7)"'), "paperLift") + `<defs><clipPath id="${id}"><path d="${mp}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`;
  s += gD(rect(x - 6, my + mh, w + 12, h, "#8FA25C"), "paperFlat");
  return { s, mx, my, mw, mh, mp };
}

// ---------------------------------------------------------------------------
// lifeLadder: đất – nắng – mưa – cỏ – linh dương – báo (x, y, w, h).
export function lifeLadder(x, y, w, h, { plants = true, grazers = 1, hunter = false, sunK = 1, rain = true, sky = SKY.day, seed = 4 } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, gy = Y(0.66);
  let s = rect(x - 4, y - 4, w + 8, h + 8, sky);
  s += sunSky(X(0.2), Y(0.16), h * 0.075 * sunK, { rays: 10 });
  s += dayCloud(X(0.66), Y(0.16), w * 0.26 * sunK, seed, { col: "#B7C0C5", shade: "#8E9AA2" });
  if (rain) s += rainStreaks(X(0.56), Y(0.22), X(0.78), Y(0.44), 12, { w: h * 0.008, len: h * 0.06, slant: h * 0.012, seed });
  const soil = plants ? ["#7FA55A", "#93B466"] : ["#9C7A55", "#B48F65"];
  s += gD(pD(tornBand(x - 6, x + w + 6, gy, y + h + 6, 4, seed, 60), soil[0])) + gD(pD(tornBand(x - 6, x + w + 6, gy + h * 0.03, y + h + 6, 4, seed + 1, 60), soil[1]), "paperFlat");
  if (!plants) {
    const rand = rng(seed);
    let p = "";
    for (let i = 0; i < 10; i++) p += ell(X(0.05 + rand() * 0.9), gy + h * (0.08 + rand() * 0.25), w * 0.015, h * 0.01, "#8A6A48");
    s += gD(p, "paperCut");
  } else {
    s += acacia(X(0.86), gy + h * 0.02, h * 0.32, { seed: 3 });
    for (const [u, v] of [[0.08, 0.06], [0.3, 0.14], [0.55, 0.05], [0.72, 0.2], [0.94, 0.1], [0.42, 0.26]]) s += grassTuft(X(u), gy + h * v, h * 0.07, { col: "#6E9A4C", deep: "#4F7A38", seed: Math.round(u * 20) });
    for (const [u, v] of [[0.16, 0.0], [0.64, 0.01]]) s += gD(cD(X(u) + 4, gy + h * v + 4, h * 0.05, "#4F7A38") + cD(X(u) + h * 0.05, gy + h * v + 8, h * 0.04, "#4F7A38"), "paperFlat") + gD(cD(X(u), gy + h * v, h * 0.048, "#6F9A45") + cD(X(u) + h * 0.05, gy + h * v + 4, h * 0.038, "#6F9A45"), "paperFlat");
  }
  if (hunter) {
    s += leopard(X(0.84), gy + h * 0.1, h * 0.16, { dir: -1 });
    for (const u of [0.74, 0.79, 0.9, 0.95]) s += grassTuft(X(u), gy + h * 0.13, h * 0.12, { col: "#C9A85C", deep: "#A3843F", seed: Math.round(u * 30) });
  }
  if (grazers >= 1) s += antelope(X(0.36), gy + h * 0.22, h * 0.3, { dir: 1, graze: true });
  if (grazers >= 2) s += antelope(X(0.6), gy + h * 0.28, h * 0.26, { dir: -1, graze: false });
  return clipBox(x, y, w, h, s);
}

// ---------------------------------------------------------------------------
// tropicCoast: bờ biển nóng; land = blank | desert | rainforest | conifer | tundra.
export function tropicCoast(x, y, w, h, { land = "blank", sun = true } = {}) {
  const X = (u) => x + u * w, Y = (v) => y + v * h, gy = Y(0.6);
  const sky = land === "tundra" || land === "conifer" ? "#C7D4DA" : SKY.day;
  let s = rect(x - 4, y - 4, w + 8, h + 8, sky);
  if (sun) s += sunSky(X(0.32), Y(0.13), h * 0.065, { rays: 10, pale: land === "tundra" || land === "conifer" });
  s += seaBands(X(0.5), gy, w * 0.5, h - (gy - y), { cols: ["#6FA6C6", "#538CB2", "#3F7399"], ripples: 4 });
  // dải nước lạnh sát bờ: mảng xanh sẫm từ mặt nước xuống, mép ngoài lượn
  s += gD(pD(`M${r2(X(0.5))} ${r2(gy + 2)} L${r2(X(0.74))} ${r2(gy + 2)} Q${r2(X(0.7))} ${r2(Y(0.74))} ${r2(X(0.76))} ${r2(Y(0.86))} Q${r2(X(0.8))} ${r2(Y(0.95))} ${r2(X(0.74))} ${r2(y + h + 6)} L${r2(X(0.5))} ${r2(y + h + 6)} Z`, "#2C4F70"), "paperFlat");
  s += gD(rect(X(0.52), gy + h * 0.05, w * 0.14, Math.max(3, h * 0.01), "#FFFFFF", ' rx="3" opacity="0.3"') + rect(X(0.56), gy + h * 0.12, w * 0.1, Math.max(3, h * 0.01), "#FFFFFF", ' rx="3" opacity="0.3"'), "paperCut");
  const lc = { blank: ["#C9B48E", "#DCC9A2"], desert: [SAND.deep, SAND.face], rainforest: ["#3F6B39", "#557A3E"], conifer: ["#556B4A", "#6E8460"], tundra: ["#7C8A62", "#97A57A"] }[land];
  const ground = `M${r2(x - 6)} ${r2(y + h + 6)} L${r2(x - 6)} ${r2(gy - h * 0.05)} Q${r2(X(0.3))} ${r2(gy - h * 0.06)} ${r2(X(0.44))} ${r2(gy - h * 0.01)} Q${r2(X(0.5))} ${r2(gy + h * 0.02)} ${r2(X(0.53))} ${r2(gy + h * 0.06)} L${r2(X(0.5))} ${r2(y + h + 6)} Z`;
  s += gD(pD(ground, lc[0], ' transform="translate(4 5)"')) + gD(pD(ground, lc[1]), "paperFlat");
  const bY = gy - h * 0.04;
  if (land === "desert") {
    s += dune(X(-0.05), X(0.3), bY + 4, h * 0.08, { face: "#E3C88F", shade: "#C9A86C" });
    for (const u of [0.12, 0.34, 0.44]) s += grassTuft(X(u), bY + h * 0.08, h * 0.05, { seed: Math.round(u * 40) });
  } else if (land === "rainforest") s += jungle(X(-0.06), X(0.52), bY + h * 0.08, h * 0.38, 7);
  else if (land === "conifer") for (let i = 0; i < 7; i++) s += pine(X(0.03 + i * 0.07), bY + h * (0.06 + (i % 2) * 0.04), h * (0.3 + (i % 3) * 0.04), { seed: i + 2 });
  else if (land === "tundra") {
    const rand = rng(6);
    let m = "";
    for (let i = 0; i < 14; i++) m += ell(X(0.03 + rand() * 0.45), bY + h * (0.06 + rand() * 0.3), w * (0.02 + rand() * 0.02), h * 0.012, i % 3 ? "#5E7A48" : "#9A4E3A");
    s += gD(m, "paperFlat");
    for (const [u, v] of [[0.1, 0.12], [0.3, 0.22], [0.4, 0.08]]) s += gD(ell(X(u), bY + h * v, w * 0.05, h * 0.015, ICE.face), "paperFlat");
  }
  return clipBox(x, y, w, h, s);
}

/** Màu theo độ cao cho núi nhỏ (Dừng lại nghĩ bài 7). */
export const SLOPE = {
  colder: [{ face: "#6E9A4C", deep: "#557A3E" }, { face: "#86A06A", deep: "#6A8352" }, { face: "#97A08F", deep: "#7A8473" }, { face: "#A9A69E", deep: "#8C8981" }, { face: ICE.face, deep: ICE.deep }],
  hotter: [{ face: "#6E9A4C", deep: "#557A3E" }, { face: "#B5A64E", deep: "#958838" }, { face: "#DDA247", deep: "#B88234" }, { face: "#E07D3C", deep: "#BA612B" }, { face: "#C9472E", deep: "#A3361F" }],
  same: [{ face: "#6E9A4C", deep: "#557A3E" }],
};
