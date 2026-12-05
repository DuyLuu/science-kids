// SK-107 (designer 1, 05/12): hình giấy cắt bài 3 "Động vật không xương sống"
// (content/scientist/da-dang-su-song/03-dong-vat-khong-xuong-song.md, brief "[hình vẽ]").
// Một con cua đỏ cam nhìn từ trên, cùng nền cát nhạt cho mọi hình; vỏ cũ = crabShell (nhạt, không mắt).
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai3.mjs [--repo] [lọc]
import { SQ, R45, R32, R52, BG56, V, T, D, card, roundWin, g, P, rect, circ, ell, rng, blob, crab, crabShell, sandCard, seabedPale, run } from "./kit14.mjs";

const L = "dong-vat-khong-xuong-song";

// Dừng lại nghĩ (khung tròn 3:2, nền cát)
function think(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = sandCard(R32.W, R32.H, { seed: 6 });
    if (kind === "new") s += crabShell(cx + r * 0.55, cy + r * 0.35, r / 620, { rot: 8 }) + crab(cx - r * 0.2, cy - r * 0.05, r / 400, { rot: -6 });
    else if (kind === "stretch") s += crab(cx, cy + r * 0.08, r / 380, { state: "bulge" });
    else if (kind === "same") s += crab(cx - r * 0.45, cy + r * 0.04, r / 560, { rot: -4 }) + crab(cx + r * 0.45, cy + r * 0.04, r / 560, { rot: 4 });
    return s;
  });
}

// Chơi cycle: năm thẻ vuông cùng con cua, cùng nền cát
function arrange(kind) {
  const { W, H } = SQ;
  let s = sandCard(W, H, { seed: 6 });
  if (kind === "fits") s += crab(W * 0.5, H * 0.56, 1.25);
  else if (kind === "tight") s += crab(W * 0.5, H * 0.56, 1.25, { state: "tight" });
  else if (kind === "split") s += crab(W * 0.5, H * 0.56, 1.25, { state: "split" });
  else if (kind === "out") s += crab(W * 0.5, H * 0.5, 1.12, { state: "out" });
  else if (kind === "harden") s += crabShell(W * 0.78, H * 0.78, 0.62, { rot: 12 }) + crab(W * 0.44, H * 0.46, 1.45, { state: "big", rot: -6 });
  return card(W, H, s);
}

// Câu q5 (4:5, nền cát nhạt + một hòn đá xám chung): cùng con cua
function rockAt(W, H, cx, cy, rw, rh) {
  const pts = [], rand = rng(5);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; pts.push([cx + Math.cos(a) * rw * (0.85 + rand() * 0.18), cy + Math.sin(a) * rh * (0.85 + rand() * 0.18)]); }
  return g(P(blob(pts), D.rockDeep), "paperLift") + g(P(blob(pts.map(([x, y]) => [cx + (x - cx) * 0.86 - rw * 0.06, cy + (y - cy) * 0.82 - rh * 0.08])), D.rock), "paperFlat") + g(ell(cx - rw * 0.3, cy - rh * 0.35, rw * 0.25, rh * 0.15, D.rockLight), "paperCut", ' opacity="0.7"');
}
function q5(kind) {
  const { W, H } = R45;
  let s = sandCard(W, H, { seed: 9 });
  const rx = W * 0.5, ry = H * 0.3;
  if (kind === "shade") {
    s += g(circ(W * 0.82, H * 0.1, W * 0.11, T.vang_hoe_deep), "paperE") + g(circ(W * 0.815, H * 0.095, W * 0.1, T.vang_hoe), "paperFlat");
    s += g(ell(rx + W * 0.04, ry + H * 0.2, W * 0.4, H * 0.16, "#B69E70"), "paperCut", ' opacity="0.55"'); // bóng đá
  }
  if (kind === "old") s += crabShell(rx + W * 0.24, ry + H * 0.14, 0.62, { rot: 10 });
  s += rockAt(W, H, rx, ry, W * 0.36, H * 0.15);
  if (kind === "soft") s += crab(W * 0.5, H * 0.56, 0.95, { state: "soft" });
  else if (kind === "legs") s += crab(W * 0.5, H * 0.62, 0.95, { state: "few" });
  else if (kind === "shade") s += crab(W * 0.5, H * 0.56, 0.9);
  else if (kind === "old") s += crab(W * 0.4, H * 0.64, 0.95, { rot: -6 });
  return card(W, H, s);
}

// Câu hỏi mở (5:2): cua to bên trái, vỏ cũ nhỏ hơn bên phải
function openResp() {
  const { W, H } = R52;
  let s = sandCard(W, H, { seed: 3 });
  s += crab(W * 0.3, H * 0.56, 0.8, { rot: -4 }) + crabShell(W * 0.72, H * 0.6, 0.5, { rot: 6 });
  return card(W, H, s);
}

const jobs = [
  [`${L}.learn.read.read_think_new`, () => think("new")],
  [`${L}.learn.read.read_think_stretch`, () => think("stretch")],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.arrange.arrange_fits`, () => arrange("fits")],
  [`${L}.arrange.arrange_tight`, () => arrange("tight")],
  [`${L}.arrange.arrange_split`, () => arrange("split")],
  [`${L}.arrange.arrange_out`, () => arrange("out")],
  [`${L}.arrange.arrange_harden`, () => arrange("harden")],
  [`${L}.arrange.background_image`, () => card(BG56.W, BG56.H, seabedPale(BG56.W, BG56.H))],
  [`${L}.q5.q5_soft`, () => q5("soft")],
  [`${L}.q5.q5_legs`, () => q5("legs")],
  [`${L}.q5.q5_shade`, () => q5("shade")],
  [`${L}.q5.q5_old`, () => q5("old")],
  [`${L}.open_response.open`, openResp],
];
await run(jobs);
