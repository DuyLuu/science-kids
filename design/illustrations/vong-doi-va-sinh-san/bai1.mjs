// SK-106 (designer 1, 04/12, lượt 7): hình giấy cắt bài 1 "Vòng đời động vật có vú"
// (content/scientist/vong-doi-va-sinh-san/01-vong-doi-dong-vat-co-vu.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/vong-doi-va-sinh-san/bai1.mjs [--repo] [lọc]
import {
  SQ, R45, R32, R52, V, T, doc, card, roundWin, halves, g, P, rect, ell, circ, r2, rng, mix, tornBand, taperRibbon,
  elephant, person, kangaroo, cow, turtleHatchling, turtleShell, nest, meadow, savanna, run,
} from "./kit14.mjs";

const L = "vong-doi-dong-vat-co-vu";

/** Nền thẻ kem có dải cỏ thấp ở đáy (cỏ kem nhạt cho thẻ voi; xanh cho thẻ bò). */
function groundCard(W, H, { gy = H * 0.82, col = "#D9C99A", deep = "#BFAE7C", seed = 4 } = {}) {
  let s = g(P(tornBand(-20, W + 20, gy - 4, H + 20, 7, seed), deep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy + 8, H + 20, 6, seed + 3), col), "paperFlat");
  const rand = rng(seed + 5);
  let t = "";
  for (let i = 0; i < 9; i++) {
    const x = (W * (i + 0.5)) / 9 + (rand() - 0.5) * 40, y = gy + 4;
    for (let k = 0; k < 3; k++) t += P(taperRibbon([[x + k * 9, y + 6], [x + k * 9 + (k - 1) * 5, y - 14], [x + k * 11 + (k - 1) * 9, y - 30]], 7, 1.5, 6), deep);
  }
  return s + g(t, "paperCut");
}
const GREEN = { col: V.grassTop, deep: V.grassDeep };

// ---------------------------------------------------------------------------
// Đoạn 2 (3:2): voi mẹ bụng tròn, bóng voi con kem mờ bên trong; cỏ thấp.
function readP2() {
  const { W, H } = R32;
  const gy = H * 0.86;
  return card(W, H, groundCard(W, H, { gy }) + elephant(W * 0.47, gy + 10, 1.45, { belly: true, ghost: true }));
}

// Dừng lại nghĩ (3:2, khung tròn, cùng nền cỏ khô): túi chuột túi · tổ lá trống · cỏ cao.
function thinkBg(cx, cy, r) {
  const gy = cy + r * 0.45;
  let s = rect(cx - r, cy - r, r * 2, r * 2, V.skyWarm);
  s += g(P(tornBand(cx - r - 10, cx + r + 10, gy, cy + r + 10, 6, 3), V.dryDeep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, gy + 10, cy + r + 10, 6, 7), V.dry), "paperFlat");
  return { s, gy };
}
const thinkPouch = () => roundWin(R32.W, R32.H, (cx, cy, r) => { const b = thinkBg(cx, cy, r); return b.s + kangaroo(cx - 10, b.gy + 30, 0.84, { pouch: true }); });
const thinkNest = () => roundWin(R32.W, R32.H, (cx, cy, r) => { const b = thinkBg(cx, cy, r); return b.s + nest(cx, b.gy + 60, 320, { kind: "leaf", seed: 9 }); });
function thinkGrass() {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const b = thinkBg(cx, cy, r);
    let s = b.s;
    const rand = rng(12);
    for (let row = 0; row < 3; row++) {
      let blades = "";
      for (let i = 0; i < 26; i++) {
        const x = cx - r + (i + rand()) * (2 * r / 26), base = cy + r + 10, h = r * (0.75 + rand() * 0.45) - row * 40, lean = (rand() - 0.5) * 60;
        blades += P(taperRibbon([[x, base], [x + lean * 0.4, base - h * 0.5], [x + lean, base - h]], 16, 2, 8), row === 2 ? V.dryLight : row === 1 ? V.dry : V.dryDeep);
      }
      s += g(blades, row === 2 ? "paperE" : "paperFlat");
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Chơi row: năm thẻ vuông cùng dáng voi, cùng nền cỏ kem.
function arrange(kind) {
  const { W, H } = SQ;
  const gy = H * 0.84;
  let s = groundCard(W, H, { gy });
  if (kind === "inside") s += elephant(W * 0.47, gy + 10, 1.3, { belly: true, ghost: true });
  else if (kind === "milk") s += elephant(W * 0.42, gy + 10, 1.3, { trunk: "down" }) + elephant(W * 0.44, gy + 10, 0.5, { young: true, trunk: "curl" });
  else if (kind === "learn") {
    // vũng nước xanh nhỏ phía trước, ba con cùng hướng về đó
    s += g(ell(W * 0.86, gy + 50, 130, 30, V.waterDeep), "paperFlat") + g(ell(W * 0.86, gy + 46, 118, 24, V.water), "paperCut");
    s += elephant(W * 0.3, gy + 4, 0.78) + elephant(W * 0.6, gy + 22, 0.84, { tusks: true }) + elephant(W * 0.47, gy + 40, 0.52, { young: true, trunk: "down" });
  } else if (kind === "adult") s += elephant(W * 0.47, gy + 10, 1.4, { tusks: true });
  else if (kind === "calf") s += elephant(W * 0.4, gy + 10, 1.2) + elephant(W * 0.82, gy + 16, 0.4, { young: true, dir: -1 });
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 3: năm chặng đời người, thẻ vuông, cùng nền kem, cùng thang cỡ (cao dần).
function stage(st) {
  const { W, H } = SQ;
  const gy = H * 0.9;
  let s = g(ell(W / 2, gy + 6, 260, 26, V.creamDeep), "paperCut");
  s += person(W / 2 + (st === "baby" ? -40 : st === "older" ? -40 : 0), gy, st, { s: 1.5 });
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu 5 (4:5): bê con, cùng nền cỏ xanh.
function q5(kind) {
  const { W, H } = R45;
  const gy = H * 0.8;
  let s = meadow(W, H, { gy, sky: V.cream, tufts: 5 });
  if (kind === "milk") {
    s += cow(W * 0.36, gy + 20, 1.25, { graze: true });
    s += cow(W * 0.5, gy + 34, 0.78, { young: true, dir: -1 });
    // vài giọt sữa nhỏ dưới bụng mẹ
    const mx = W * 0.4;
    for (const [dx, dy, r] of [[0, -200, 11], [20, -168, 9]]) s += g(P(`M${r2(mx + dx)} ${r2(gy + dy - r * 1.4)} Q${r2(mx + dx + r)} ${r2(gy + dy)} ${r2(mx + dx)} ${r2(gy + dy + r)} Q${r2(mx + dx - r)} ${r2(gy + dy)} ${r2(mx + dx)} ${r2(gy + dy - r * 1.4)} Z`, V.milk.face), "paperFlat");
  } else if (kind === "bigger") s += cow(W * 0.42, gy + 20, 1.3, { young: true }) + turtleHatchling(W * 0.8, gy + 70, 1.3, { dir: -1 });
  else if (kind === "shell") s += cow(W * 0.4, gy + 20, 1.3, { young: true }) + turtleShell(W * 0.82, gy + 80, 1.2);
  else s += cow(W * 0.46, gy + 50, 1.45, { young: true, pose: "lie", closed: true });
  return doc(W, H, s);
}

// ---------------------------------------------------------------------------
// Câu hỏi mở (5:2): trái chuột túi mẹ có con thò đầu khỏi túi, phải voi mẹ và voi con sát bên.
function openResp() {
  const { W, H } = R52;
  const gy = H * 0.88;
  const left = (x0, x1) => groundCard(W, H, { gy }) + kangaroo((x0 + x1) / 2 - 10, gy + 6, 0.74, { joey: true });
  const right = (x0, x1) => groundCard(W, H, { gy, seed: 9 }) + elephant((x0 + x1) / 2 - 50, gy + 6, 0.82) + elephant((x0 + x1) / 2 + 150, gy + 12, 0.42, { young: true, dir: -1 });
  return halves(W, H, left, right);
}

const jobs = [
  [`${L}.learn.read.read_p2`, readP2],
  [`${L}.learn.read.read_think_pouch`, thinkPouch],
  [`${L}.learn.read.read_think_nest`, thinkNest],
  [`${L}.learn.read.read_think_grass`, thinkGrass],
  ...["inside", "milk", "learn", "adult", "calf"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  ...["baby", "child", "teen", "adult", "older"].map((k) => [`${L}.q3.q3_${k}`, () => stage(k)]),
  ...["milk", "bigger", "shell", "eyes"].map((k) => [`${L}.q5.q5_${k}`, () => q5(k)]),
  [`${L}.open_response.open`, openResp],
];
void GREEN; void savanna; void T; void circ; void mix;
await run(jobs);
