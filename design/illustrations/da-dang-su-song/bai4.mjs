// SK-107 (designer 1, 05/12): hình giấy cắt bài 4 "Xếp nhóm thực vật"
// (content/scientist/da-dang-su-song/04-xep-nhom-thuc-vat.md, brief "[hình vẽ]").
// Một cây dương xỉ, cùng nền đất rừng cho các lựa chọn; mặt dưới lá có hai hàng chấm bào tử nâu.
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai4.mjs [--repo] [lọc]
import { R45, R32, R52, V, T, D, card, roundWin, halves, g, P, rect, circ, ell, rng, blob, tornBand, taperRibbon, fern, forestFloor, run } from "./kit14.mjs";

const L = "xep-nhom-thuc-vat";

// Dừng lại nghĩ (khung tròn 3:2, nền đất rừng)
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const box = 2 * r;
    let s = `<g transform="translate(${cx - r} ${cy - r})">${forestFloor(box, box, { gy: box * (kind === "roots" ? 0.56 : 0.7), seed: 5, litter: true })}</g>`;
    const gy = cy - r + box * (kind === "roots" ? 0.56 : 0.7);
    if (kind === "spores") s += fern(cx - r * 0.2, gy + 6, r * 1.05, { flip: true, seed: 4 });
    else if (kind === "roots") s += fern(cx - r * 0.3, gy, r * 0.85, { roots: true, shoot: true, seed: 4 });
    else if (kind === "cannot") s += fern(cx, gy + 6, r * 1.05, { seed: 4 });
    return s;
  });
}

// Câu q5 (4:5, nền đất rừng chung): cùng một cây dương xỉ
function q5(kind) {
  const { W, H } = R45;
  const gy = H * 0.76;
  let s = forestFloor(W, H, { gy, seed: 7 });
  const fx = W * 0.46;
  if (kind === "today") {
    s += g(circ(W * 0.8, H * 0.13, W * 0.1, "#E9C770"), "paperE") + g(circ(W * 0.795, H * 0.125, W * 0.09, "#F3DC98"), "paperFlat");
    s += fern(fx, gy + 6, H * 0.5, { seed: 4 });
  } else if (kind === "shade") {
    // thân cây to sẫm bên trái, bóng râm phủ lên cây dương xỉ
    s += g(P(`M${W * 0.02} ${gy + 30} L${W * 0.06} -10 L${W * 0.3} -10 L${W * 0.3} ${gy + 30} Z`, D.trunkDeep), "paperE");
    s += g(rect(W * 0.1, -10, W * 0.05, gy, D.trunk), "paperCut", ' opacity="0.6"');
    s += g(P(blob([[W * 0.1, gy + 10], [W * 0.5, gy - 10], [W * 0.95, gy + 20], [W * 0.9, H * 0.98], [W * 0.1, H * 0.98]]), "#3E2E1E"), null, ' opacity="0.22"');
    s += fern(fx + W * 0.08, gy + 6, H * 0.5, { seed: 4 });
    s += rect(-5, -5, W + 10, H + 10, "#2E2A1E", ' opacity="0.12"');
  } else if (kind === "green") s += fern(fx, gy + 6, H * 0.5, { seed: 4, big: true });
  else if (kind === "spores") s += fern(fx, gy + 6, H * 0.5, { seed: 4, flip: true });
  return card(W, H, s);
}

// Câu hỏi mở (5:2): trái bờ suối râm có rêu phủ đá và dương xỉ · phải bãi đất khô nứt dưới nắng
function openResp() {
  const { W, H } = R52;
  return halves(W, H, (x0, x1) => {
    const w = x1 - x0, gy = H * 0.6;
    let s = rect(x0 - 5, -5, w + 10, H + 10, "#C9D4B8");
    let tr = "";
    for (let i = 0; i < 3; i++) tr += rect(x0 + w * (0.1 + i * 0.32), -10, w * 0.07, gy + 20, mix2(D.trunk, "#C9D4B8"));
    s += g(tr, "paperFlat");
    s += g(P(tornBand(x0 - 20, x1 + 20, gy, H + 20, 6, 3), D.soilDeep), "paperFlat") + g(P(tornBand(x0 - 20, x1 + 20, gy + 8, H + 20, 6, 5), D.soil), "paperFlat");
    // suối
    s += g(P(blob([[x0 - 10, H * 0.78], [x0 + w * 0.4, H * 0.72], [x1 + 10, H * 0.76], [x1 + 10, H + 10], [x0 - 10, H + 10]]), D.seaDeep), "paperFlat");
    s += g(P(blob([[x0 - 10, H * 0.82], [x0 + w * 0.4, H * 0.77], [x1 + 10, H * 0.8], [x1 + 10, H + 10], [x0 - 10, H + 10]]), D.sea), "paperFlat");
    // đá phủ rêu
    for (const [fx, rw] of [[0.22, 0.16], [0.62, 0.2]]) {
      const cx = x0 + w * fx, cy = H * 0.74;
      s += g(ell(cx, cy, w * rw, H * 0.1, D.rockDeep), "paperE") + g(P(blob([[cx - w * rw * 0.95, cy - 4], [cx - w * rw * 0.4, cy - H * 0.12], [cx + w * rw * 0.5, cy - H * 0.11], [cx + w * rw * 0.95, cy - 2], [cx, cy + 6]]), "#5E8C3E"), "paperFlat");
    }
    s += fern(x0 + w * 0.42, gy + 4, H * 0.48, { seed: 6, n: 6 }) + fern(x0 + w * 0.86, gy + 4, H * 0.4, { seed: 9, n: 5 });
    return s;
  }, (x0, x1) => {
    const w = x1 - x0, gy = H * 0.52;
    let s = rect(x0 - 5, -5, w + 10, H + 10, "#F2E4C4");
    s += g(circ(x0 + w * 0.78, H * 0.2, H * 0.12, "#E9B94A"), "paperE") + g(circ(x0 + w * 0.775, H * 0.195, H * 0.105, "#F3D27A"), "paperFlat");
    s += g(P(tornBand(x0 - 20, x1 + 20, gy, H + 20, 5, 7), "#C9A46E"), "paperFlat") + g(P(tornBand(x0 - 20, x1 + 20, gy + 8, H + 20, 5, 9), "#DDBE88"), "paperFlat");
    // vết nứt: dải sẫm mảnh gấp khúc
    const rand = rng(12);
    let cr = "";
    for (let i = 0; i < 7; i++) {
      let px = x0 + w * (0.05 + rand() * 0.9), py = gy + 30 + rand() * (H - gy - 50);
      const pts = [[px, py]];
      for (let k = 0; k < 4; k++) { px += 24 + rand() * 30; py += (rand() - 0.5) * 40; pts.push([px, py]); }
      cr += P(taperRibbon(pts, 6, 2, 6), "#A07E4E");
    }
    return s + g(cr, "paperCut");
  });
}
const mix2 = (a, b) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v * 0.45 + B[i] * 0.55).toString(16).padStart(2, "0")).join(""); };

const jobs = [
  [`${L}.learn.read.read_think_spores`, () => think("spores")],
  [`${L}.learn.read.read_think_roots`, () => think("roots")],
  [`${L}.learn.read.read_think_cannot`, () => think("cannot")],
  [`${L}.q5.q5_spores`, () => q5("spores")],
  [`${L}.q5.q5_today`, () => q5("today")],
  [`${L}.q5.q5_shade`, () => q5("shade")],
  [`${L}.q5.q5_green`, () => q5("green")],
  [`${L}.open_response.open`, openResp],
];
await run(jobs);
