// SK-107 (designer 2, 05/12): hình giấy cắt bài 8 "Tìm loài mới" (capstone; content/scientist/da-dang-su-song/08-tim-loai-moi.md,
// brief "[hình vẽ]"; mảnh riêng ở kit58.mjs). Sao la, mang lớn vẽ giấy cắt (không chép ảnh); không bản đồ, không cờ,
// không người, không tên Latinh trong hình; nhóm lồng nhau = số con vật ít dần, không vòng lồng có nhãn, không cây phát sinh.
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai8.mjs [--repo] [lọc]
import {
  SQ, Q43, R45, R32, R21, V, T, D, M, FROG, doc, card, roundWin, g, P, circ, ell, rect, rng, mix, tornBand,
  lensDisc, rod, alga, yeast, saola, muntjac, goat, monkey, tiger, lion, cow, bee, fishSide, sparrow, owl, penguin, batHang,
  mushroom, leafyTree, frogSide, shark, beetleTop, drawer, clearBox, woodBox, magnifier, blankCard, fossilStone, stone,
  mossCushion, leaf, sunDisc, wave, rib, groundBand, cat, antelope, spider, scorpion, beetleSide, crab, run,
} from "./kit58.mjs";
import { batFly } from "./kit14.mjs";

const L = "tim-loai-moi";

// ---------------------------------------------------------------------------
// Đặt con vật vừa ô bw × bh, tâm (cx, cy)
const FIT = {
  tiger: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 594, bh / 404); return tiger(cx + 0.045 * hh - hh * 0.1, cy + (404 * hh) / 800 - 0.013 * hh, hh / 290); },
  housecat: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 594, bh / 404); return cat(cx + 0.045 * hh - hh * 0.1, cy + (404 * hh) / 800 - 0.013 * hh, hh / 290, { col: V.catGrey }); },
  lion: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 585, bh / 403); return lion(cx + 0.11 * hh - hh * 0.18, cy + (403 * hh) / 800 - 0.013 * hh, hh / 300); },
  cow: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 704, bh / 504); return cow(cx - hh * 0.15, cy + (504 * hh) / 800 - 0.018 * hh, hh / 300); },
  saola: (cx, cy, bw, bh) => { const s = Math.min(bw / 270, bh / 285); return saola(cx - 30 * s, cy + 140 * s, s); },
  muntjac: (cx, cy, bw, bh) => { const s = Math.min(bw / 270, bh / 260); return muntjac(cx - 30 * s, cy + 120 * s, s); },
  goat: (cx, cy, bw, bh) => { const s = Math.min(bw / 270, bh / 260); return goat(cx - 30 * s, cy + 120 * s, s); },
  monkey: (cx, cy, bw, bh) => { const s = Math.min(bw / 150, bh / 165); return monkey(cx + 24 * s, cy + 80 * s, s); },
  antelope: (cx, cy, bw, bh) => { const h = Math.min(bw / 1.15, bh / 1.05); return antelope(cx - h * 0.1, cy + h * 0.5, h); },
  bat: (cx, cy, bw, bh) => { const s = Math.min(bw / 692, bh / 262) * 400 / 260; return batFly(cx, cy, s); },
  bird: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 551, bh / 328); return sparrow(cx + 0.072 * hh, cy + (328 * hh) / 800 - 0.055 * hh, hh / 110); },
  fish: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 831, bh / 413); return fishSide(cx + 0.122 * hh, cy, hh / 105); },
  bee: (cx, cy, bw, bh) => { const hh = 400 * Math.min(bw / 470, bh / 537); return bee(cx - 0.035 * hh, cy, hh / 90); },
  frog: (cx, cy, bw, bh) => { const s = Math.min(bw / 230, bh / 130); return frogSide(cx, cy + 60 * s, s, { col: FROG.green }); },
  tree: (cx, cy, bw, bh) => { const h = Math.min(bh, bw * 1.1); return leafyTree(cx, cy + h / 2, h, 4); },
  mushroom: (cx, cy, bw, bh) => { const h = Math.min(bh, bw / 0.95); return mushroom(cx, cy + h * 0.45, h * 0.95); },
  microbes: (cx, cy, bw, bh) => { const r = Math.min(bw, bh) * 0.46; return lensDisc(cx, cy, r, (x, y) => rod(x - r * 0.2, y - r * 0.2, r * 0.8, r * 0.26, -20) + alga(x + r * 0.3, y + r * 0.3, r * 0.2) + yeast(x - r * 0.3, y + r * 0.35, r * 0.2, 20)); },
};
const put = (nm, cx, cy, bw, bh) => FIT[nm](cx, cy, bw, bh);

// ---------------------------------------------------------------------------
// w3: đồng cỏ; lựa chọn 4:5 khung tròn
function w3() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#E6EEE4") + g(P(tornBand(-20, W + 20, H * 0.5, H + 20, 8, 3), V.grassTop), "paperFlat");
  s += put("cow", W * 0.2, H * 0.66, 260, 200) + put("goat", W * 0.48, H * 0.7, 190, 170) + put("cow", W * 0.76, H * 0.62, 220, 170);
  s += put("goat", W * 0.9, H * 0.82, 150, 130) + put("bird", W * 0.36, H * 0.86, 90, 60) + put("bird", W * 0.62, H * 0.88, 80, 54);
  s += put("bird", W * 0.45, H * 0.2, 80, 50) + put("bird", W * 0.58, H * 0.14, 70, 44);
  return doc(W, H, s);
}
function w3opt(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#E8EFE2");
    if (kind === "bat") s += g(rib([[cx - r, cy - r * 0.62], [cx + r, cy - r * 0.7]], 30, 24, V.bark, 6), "paperE") + batHang(cx, cy - r * 0.66, 1.75);
    if (kind === "penguin") s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#DDE9EC") + g(P(tornBand(cx - r - 20, cx + r + 20, cy + r * 0.45, cy + r + 20, 8, 4), "#F4F6F2"), "paperE") + penguin(cx, cy + r * 0.55, r * 1.1);
    if (kind === "shark") s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#7FB0BA") + shark(cx + 10, cy + 10, 1.9);
    if (kind === "frog") {
      s += g(P(tornBand(cx - r - 20, cx + r + 20, cy + r * 0.45, cy + r + 20, 6, 5), "#9CC3CC"), "paperE") + g(P(tornBand(cx - r - 20, cx + r * 0.3, cy + r * 0.22, cy + r * 0.56, 8, 7), V.grassTop), "paperFlat");
      s += frogSide(cx - r * 0.1, cy + r * 0.34, 1.9, { col: FROG.brown });
    }
    return s;
  });
}

// ---------------------------------------------------------------------------
// Đoạn đọc
function newFinds() {
  const { W, H } = R32;
  let s = "";
  const pw = W / 3;
  for (let i = 0; i < 3; i++) {
    s += g(rect(pw * i + 10, 16, pw - 20, H - 32, "#D9E4CC", ' rx="14"'), "paperFlat");
    s += g(P(tornBand(pw * i + 10, pw * (i + 1) - 10, H * 0.78, H - 16, 6, 4 + i), "#B9A57A"), "paperFlat");
    s += g(ell(pw * i + pw * 0.5, 30, pw * 0.42, H * 0.16, "#A9C08E"), "paperFlat");
  }
  s += put("saola", pw * 0.52, H * 0.5, pw * 0.8, H * 0.6) + put("muntjac", pw * 1.52, H * 0.55, pw * 0.76, H * 0.5);
  s += leaf(pw * 2.12, H * 0.84, pw * 0.46, pw * 0.24, -8, "#B98A52", { vein: true });
  s += frogSide(pw * 2.36, H * 0.8, 0.34, { col: FROG.brown });
  s += g(ell(pw * 2.7, H * 0.76, 36, 30, "#A57650") + P(`M${pw * 2.7 - 38} ${H * 0.74} Q${pw * 2.7} ${H * 0.62} ${pw * 2.7 + 38} ${H * 0.74} Z`, "#7E5A38") + rect(pw * 2.7 - 4, H * 0.645, 8, 18, "#7E5A38"), "paperE");
  return card(W, H, s);
}
const museum = () => card(R32.W, R32.H, drawer(R32.W / 2, R32.H / 2, R32.W * 0.8, R32.H * 0.72, { rows: 3, cols: 6, odd: [2, 5] }));
function bigCats() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#F0E6CC") + g(P(tornBand(-20, W + 20, H * 0.7, H + 20, 8, 3), "#D9BF7F"), "paperFlat");
  s += put("tiger", W * 0.28, H * 0.55, W * 0.42, H * 0.6) + put("lion", W * 0.73, H * 0.55, W * 0.42, H * 0.6);
  return doc(W, H, s);
}
/** Sáu cụm ít dần, cùng con hổ. */
const NEST = [["tree", "mushroom", "microbes", "fish", "bird", "tiger"], ["fish", "bee", "bird", "tiger"], ["fish", "bird", "tiger"], ["bat", "tiger"], ["housecat", "tiger"], ["tiger"]];
function nestedCount() {
  const { W, H } = R21;
  let s = groundBand(W, H, H * 0.92);
  const cw = W / 6;
  NEST.forEach((names, i) => {
    const x0 = cw * i;
    s += g(rect(x0 + 8, H * 0.08, cw - 16, H * 0.8, V.creamDeep, ' rx="16"'), "paperFlat");
    const n = names.length;
    const cols = n > 3 ? 2 : 1, rows = Math.ceil(n / cols);
    const bw = (cw - 30) / cols, bh = (H * 0.74) / rows;
    names.forEach((nm, j) => {
      const c = j % cols, r = Math.floor(j / cols);
      const cx = x0 + 15 + bw * (c + 0.5) + (n % 2 && j === n - 1 && cols === 2 ? bw * 0.5 * 0 : 0);
      s += put(nm, cx, H * 0.11 + bh * (r + 0.5), bw * 0.86, bh * 0.8);
    });
  });
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Con bọ xanh lam (Dừng lại nghĩ, q3)
const blueBeetle = (x, y, s, rot = -90) => beetleTop(x, y, s, { rot, col: M.blueBeetle });
function thinkBeetle(kind) {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, V.cream);
    if (kind === "compare") {
      s += g(rect(cx - r * 0.95, cy + r * 0.05, r * 1.9, r * 0.7, M.white, ' rx="10"'), "paperFlat");
      for (let i = 0; i < 4; i++) s += beetleTop(cx - r * 0.66 + i * r * 0.44, cy + r * 0.42, 0.62, { rot: -90, col: { ...M.blueBeetle, face: ["#3F6E9A", "#4A6E8C", "#365F8A", "#466A94"][i] } });
      s += blueBeetle(cx, cy - r * 0.42, 0.75);
    }
    if (kind === "name") s += blueBeetle(cx - r * 0.35, cy, 1.15) + blankCard(cx + r * 0.42, cy, r * 0.62, r * 0.42, 1, -4);
    if (kind === "colour") s += g(ell(cx, cy + 10, r * 0.55, r * 0.68, M.glow), "paperFlat") + beetleTop(cx, cy + 10, 1.5, { rot: -90, col: { face: "#3F86D9", deep: "#2B62A8", light: "#A9CBF2", leg: "#2A2622" } });
    return s;
  });
}
function q3(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "spot") {
    s = rect(-5, -5, W + 10, H + 10, "#DCE7D2") + g(ell(W * 0.2, H * 0.1, W * 0.4, H * 0.2, "#A9C08E") + ell(W * 0.85, H * 0.15, W * 0.35, H * 0.18, "#B5CA9C"), "paperFlat");
    for (const x of [0.06, 0.9]) s += g(rect(W * x - 30, -10, 60, H + 20, "#8C6A48"), "paperFlat");
    s += leaf(W * 0.08, H * 0.7, W * 0.86, W * 0.48, -22, D.leaf.a) + blueBeetle(W * 0.52, H * 0.5, 1.5, -112);
  }
  if (kind === "collect") s += groundBand(W, H, H * 0.82) + clearBox(W * 0.5, H * 0.56, W * 0.66, H * 0.48, blueBeetle(0, 10, 1.3, -70));
  if (kind === "compare") s += drawer(W * 0.38, H * 0.52, W * 0.5, H * 0.72, { rows: 4, cols: 2, odd: null, col: { ...M.blueBeetle, face: "#466A94", light: "#7FA0C0" } }) + g(circ(W * 0.8, H * 0.52, 150, V.creamDeep), "paperFlat") + blueBeetle(W * 0.8, H * 0.52, 1.0);
  if (kind === "check") s += blueBeetle(W * 0.5, H * 0.52, 1.6) + magnifier(W * 0.2, H * 0.24, 110, -40) + magnifier(W * 0.82, H * 0.3, 110, 40) + magnifier(W * 0.5, H * 0.86, 100, 180);
  if (kind === "name") s += blueBeetle(W * 0.28, H * 0.5, 1.5) + blankCard(W * 0.7, H * 0.5, W * 0.46, H * 0.3, 2, -3);
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// Thẻ Chơi axis (vuông, sao la nhỏ ở góc)
function axisCard(names) {
  const { W, H } = SQ;
  let s = groundBand(W, H, H * 0.9);
  s += g(circ(W * 0.86, H * 0.84, 120, mix(V.creamDeep, "#FFFFFF", 0.2)), "paperFlat") + put("saola", W * 0.86, H * 0.82, 190, 180);
  const n = names.length;
  const cols = n > 3 ? 3 : n, rows = n > 3 ? 2 : 1;
  const bw = (W * 0.9) / cols, bh = (H * (rows === 1 ? 0.6 : 0.7)) / rows;
  names.forEach((nm, j) => {
    const c = j % cols, r = Math.floor(j / cols);
    s += put(nm, W * 0.05 + bw * (c + 0.5), H * 0.1 + bh * (r + 0.5) + (rows === 1 ? H * 0.12 : 0), bw * 0.82, bh * 0.78);
  });
  return card(W, H, s);
}
function saolaAlone() {
  const { W, H } = SQ;
  return card(W, H, groundBand(W, H, H * 0.84) + put("saola", W * 0.5, H * 0.5, W * 0.84, H * 0.76));
}

// ---------------------------------------------------------------------------
// q2 thẻ từ có hình (vuông)
function bank(kind) {
  const { W, H } = SQ;
  let s = "";
  if (kind === "specimen") s += groundBand(W, H, H * 0.8) + woodBox(W * 0.5, H * 0.62, W * 0.64, H * 0.36, frogSide(0, 50, 0.95, { col: FROG.brown }));
  if (kind === "fossil") s += groundBand(W, H, H * 0.8) + fossilStone(W * 0.5, H * 0.84, W * 0.8, H * 0.56);
  if (kind === "habitat") {
    s = rect(-5, -5, W + 10, H + 10, "#DCE7D2") + g(rect(W * 0.1, -10, 90, H * 0.6, V.bark), "paperE") + g(P(tornBand(-20, W + 20, H * 0.5, H + 20, 6, 3), D.litter), "paperFlat");
    s += mossCushion(W * 0.25, H * 0.68, W * 0.4, H * 0.16) + g(ell(W * 0.66, H * 0.76, W * 0.26, H * 0.08, "#9CC3CC"), "paperE") + ell(W * 0.62, H * 0.75, W * 0.14, H * 0.03, "#C4DCDF");
    const rand = rng(3);
    for (let i = 0; i < 8; i++) s += leaf(W * 0.05 + rand() * W * 0.9, H * 0.86 + rand() * H * 0.1, 80, 40, rand() * 360, ["#A97A48", "#8E6236", "#B98A52"][i % 3], { vein: false });
  }
  if (kind === "predator") s += g(rib([[-10, H * 0.72], [W * 0.5, H * 0.7], [W + 10, H * 0.66]], 40, 30, V.bark, 6), "paperE") + owl(W * 0.5, H * 0.7, 2.0);
  return card(W, H, s);
}

// ---------------------------------------------------------------------------
// q4 lựa chọn (4:5 khung tròn): hổ và sư tử
function q4(kind) {
  const { W, H } = R45;
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8, "#F0E8D2");
    const tx = cx - r * 0.42, lx = cx + r * 0.42, y = cy + r * 0.1, bw = r * 0.8, bh = r * 0.7;
    if (kind === "genus") s += g(ell(cx, cy + r * 0.42, r * 0.95, r * 0.26, "#D9A441"), "paperE");
    if (kind === "place") {
      s += g(rect(cx - r - 4, cy - r - 4, r + 4, 2 * r + 8, "#557F3A"), "paperFlat") + g(rect(cx, cy - r - 4, r + 4, 2 * r + 8, "#E2C98A"), "paperFlat");
      for (const k of [0.3, 0.6]) s += g(ell(cx - r * k, cy - r * 0.6, r * 0.25, r * 0.3, "#3F6A2E"), "paperFlat");
    }
    if (kind === "day") s += sunDisc(cx, cy - r * 0.6, r * 0.16) + g(P(tornBand(cx - r - 20, cx + r + 20, cy + r * 0.45, cy + r + 20, 6, 3), "#D9BF7F"), "paperFlat");
    if (kind === "species") {
      s += g(P(tornBand(cx - r - 20, cx + r + 20, cy + r * 0.28, cy + r + 20, 6, 3), "#D9BF7F"), "paperFlat");
      for (const x of [tx, lx]) {
        s += g(ell(x, cy + r * 0.58, r * 0.4, r * 0.18, "#9CC3CC"), "paperE");
        s += `<g opacity="0.45" transform="translate(0 ${cy + r * 0.48} ) scale(1 -0.45) translate(0 ${-(cy + r * 0.48)})">${put("housecat", x, cy + r * 0.3, r * 0.5, r * 0.4).replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#6E9EAA"')}</g>`;
      }
    }
    const yy = kind === "species" ? cy - r * 0.02 : y;
    s += put("tiger", tx, yy, bw, bh) + put("lion", lx, yy, bw, bh);
    return s;
  });
}

// ---------------------------------------------------------------------------
// q5: góc hang tối; lựa chọn 4:5 cùng nền đá
function caveQ5() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#3E3A36");
  s += g(P(`M-10 -10 L${W * 0.7} -10 Q${W * 0.55} ${H * 0.3} ${W * 0.62} ${H * 0.62} Q${W * 0.5} ${H * 0.86} -10 ${H * 0.9} Z`, "#6E6760"), "paperE");
  s += g(P(`M${W * 0.62} ${H * 0.62} Q${W * 0.8} ${H * 0.7} ${W + 10} ${H * 0.66} L${W + 10} ${H + 10} L-10 ${H + 10} L-10 ${H * 0.9} Q${W * 0.5} ${H * 0.86} ${W * 0.62} ${H * 0.62} Z`, "#57514B"), "paperE");
  s += g(P(`M${W * 0.08} ${H * 0.2} Q${W * 0.3} ${H * 0.1} ${W * 0.5} ${H * 0.24} Q${W * 0.36} ${H * 0.4} ${W * 0.12} ${H * 0.34} Z`, "#7E7770") + P(`M${W * 0.1} ${H * 0.55} Q${W * 0.3} ${H * 0.48} ${W * 0.48} ${H * 0.6} Q${W * 0.3} ${H * 0.72} ${W * 0.12} ${H * 0.68} Z`, "#7A736C"), "paperFlat");
  s += spider(W * 0.32, H * 0.44, 0.5, { rot: -70, col: { face: "#E9E1CC", deep: "#CFC4AA", light: "#F6F0E0" } });
  return doc(W, H, s);
}
function q5opt(kind) {
  const { W, H } = R45;
  let s = rect(-5, -5, W + 10, H + 10, "#E6E0D4") + stone(W * 0.5, H * 1.02, W * 1.2, H * 0.42, { seed: 6 });
  if (kind === "mammals") s += g(P(`M-10 -10 L${W + 10} -10 L${W + 10} ${H * 0.16} Q${W * 0.5} ${H * 0.26} -10 ${H * 0.16} Z`, M.stone), "paperE") + batHang(W * 0.5, H * 0.2, 1.7);
  if (kind === "arachnids") s += spider(W * 0.32, H * 0.62, 1.7, { rot: -70 }) + scorpion(W * 0.66, H * 0.74, 1.2, { rot: -100 });
  if (kind === "insects") s += beetleSide(W * 0.3, H * 0.7, 1.8) + bee(W * 0.68, H * 0.5, 2.4);
  if (kind === "crustaceans") s += crab(W * 0.5, H * 0.62, 1.15);
  return doc(W, H, s);
}

const N = (k) => `${L}.${k}`;
await run([
  [N("w3"), w3],
  ...["bat", "penguin", "shark", "frog"].map((k) => [N(`w3.w3_${k}`), () => w3opt(k)]),
  [N("learn.read.read_p2"), newFinds],
  [N("learn.read.read_p3"), museum],
  [N("learn.read.read_p4"), bigCats],
  [N("learn.read.read_p5"), nestedCount],
  ...["compare", "name", "colour"].map((k) => [N(`learn.read.read_think_${k}`), () => thinkBeetle(k)]),
  [N("arrange.arrange_mammals"), () => axisCard(["bat", "monkey", "cow"])],
  [N("arrange.arrange_saola"), saolaAlone],
  [N("arrange.arrange_living"), () => axisCard(["tree", "mushroom", "microbes", "fish", "bird"])],
  [N("arrange.arrange_cattle"), () => axisCard(["cow", "goat", "antelope"])],
  [N("arrange.arrange_animals"), () => axisCard(["fish", "bee", "bird", "frog"])],
  [N("arrange.arrange_vertebrates"), () => axisCard(["fish", "bird", "frog"])],
  ...["specimen", "fossil", "habitat", "predator"].map((k) => [N(`q2.q2_${k}`), () => bank(k)]),
  ...["spot", "collect", "compare", "check", "name"].map((k) => [N(`q3.q3_${k}`), () => q3(k)]),
  ...["genus", "place", "day", "species"].map((k) => [N(`q4.q4_${k}`), () => q4(k)]),
  [N("q5"), caveQ5],
  ...["arachnids", "insects", "crustaceans", "mammals"].map((k) => [N(`q5.q5_${k}`), () => q5opt(k)]),
]);
