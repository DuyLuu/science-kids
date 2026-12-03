// SK-103 (designer bài 5–8, 03/12): 14 hình giấy cắt bài 5 "Thiên hà và vũ trụ"
// (content/scientist/cac-vi-sao-va-vu-tru/05-thien-ha-va-vu-tru.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai5.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, T, M, SP, SC, PAL, doc, docLight, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob,
  space, skyDots, roundWin, galaxyTop, miniSpiral, miniEllip, miniIrr, miniGal, speckField, starDisc, starDot, nightHills, uid, run,
} from "./kit58.mjs";

const L = "thien-ha-va-vu-tru";

// Đoạn hai: ba dạng thiên hà cỡ gần bằng nhau, một hàng ngang (mẫu chung cả bài).
function threeShapes() {
  const { W, H } = R32, y = H / 2, r = 150;
  let s = galaxyTop(190, y, r * 1.05, { tilt: 0.92, rot: -10, sun: null, seed: 51 });
  s += miniEllip(512, y, r * 0.95, { rot: -12, tilt: 0.72 });
  s += miniIrr(834, y, r * 0.95, { seed: 23 });
  return space(W, H, s, { n: 30, seed: 7, avoid: [[190, y, 170], [512, y, 160], [834, y, 160]] });
}

// Đoạn năm: vài chục thiên hà nhỏ đủ dạng, nhiều cỡ, nhiều góc nghiêng, vài đám; không viền khung.
function manyGalaxies(W, H, seed = 61, n = 46) {
  const rand = rng(seed);
  const placed = [];
  let s = "";
  const kinds = ["s", "e", "i", "s", "e"];
  // ba đám nhỏ
  const clumps = [[W * 0.22, H * 0.3], [W * 0.7, H * 0.68], [W * 0.82, H * 0.22]];
  let tries = 0;
  while (placed.length < n && tries++ < 6000) {
    let x, y;
    if (placed.length < 15) {
      const [cx, cy] = clumps[placed.length % 3];
      [x, y] = at(cx, cy, 90 * Math.sqrt(rand()), rand() * 360);
    } else { x = 20 + rand() * (W - 40); y = 20 + rand() * (H - 40); }
    const r = 9 + Math.pow(rand(), 2.4) * 46;
    if (placed.some(([px, py, pr]) => Math.hypot(x - px, y - py) < (r + pr) * 1.05)) continue;
    placed.push([x, y, r]);
    const k = kinds[Math.floor(rand() * kinds.length)];
    s += miniGal(k, x, y, r, { rot: rand() * 180, tilt: 0.45 + rand() * 0.5, seed: Math.floor(rand() * 999) });
  }
  return space(W, H, s, { n: 26, seed: seed + 1, big: 1 });
}

// Khung tròn kín thiên hà li ti (Dừng lại nghĩ 1; q1 ẩn).
const packed = (W, H) => roundWin(W, H, (cx, cy, r) => speckField(r * 2, r * 2, 520, 71, { x0: cx - r, y0: cy - r, rMin: 2.5, rMax: 11 }) + gD(miniSpiral(cx - r * 0.35, cy + r * 0.2, 22, { rot: 30, seed: 3 }) + miniEllip(cx + r * 0.4, cy - r * 0.3, 18, { rot: -20 }) + miniSpiral(cx + r * 0.15, cy + r * 0.55, 16, { rot: 80, seed: 9 }), null));
const darkCircle = (W, H) => roundWin(W, H, () => "");
const fewStars = (W, H) => roundWin(W, H, (cx, cy, r) => starDisc(cx - r * 0.42, cy - r * 0.2, 20, "white", { halo: 2.2 }) + starDisc(cx + r * 0.35, cy - r * 0.42, 16, "yellow", { halo: 2.2 }) + starDisc(cx + r * 0.18, cy + r * 0.38, 22, "blue", { halo: 2.2 }) + starDisc(cx - r * 0.2, cy + r * 0.52, 12, "orange", { halo: 2.2 }));

// Năm thẻ Chơi: cùng nền, một vật ở giữa, cỡ vật gần bằng nhau (~bán kính 0,36 thẻ).
const card = (body, seed = 5, avoidR = 380) => space(SQ.W, SQ.H, body, { n: 22, seed, avoid: [[512, 512, avoidR]], big: 2 });
function lmcCard() {
  // mảng sao không đều kem + hồng, thanh sáng lệch một bên (dáng Mây Ma-gien-lăng Lớn)
  return card(miniIrr(512, 512, 330, { seed: 41, bar: true, cols: ["#E9DDC0", "#9C8F78", M.irrPink, M.irrPinkDeep] }));
}
function groupCard() {
  const rand = rng(17);
  let s = miniSpiral(330, 440, 150, { rot: -20, tilt: 0.7, seed: 4 }) + miniSpiral(700, 600, 125, { rot: 35, tilt: 0.6, seed: 8 });
  const dw = [[180, 700], [520, 230], [800, 330], [600, 820], [270, 820], [860, 760], [470, 640], [150, 300], [760, 180], [420, 900]];
  for (const [x, y] of dw) s += (rand() > 0.5 ? miniEllip(x, y, 16 + rand() * 10, { rot: rand() * 180 }) : miniIrr(x, y, 18 + rand() * 8, { seed: Math.floor(rand() * 99) }));
  return card(s, 9, 0);
}
function clusterCard() {
  // hàng trăm thiên hà bầu dục nhỏ vàng nhạt, kem chen chúc thành một đám tròn, dày giữa thưa mép
  const rand = rng(29);
  let s = "", hi = "";
  for (let i = 0; i < 380; i++) {
    const d = 380 * Math.pow(rand(), 0.75), [x, y] = at(512, 512, d, rand() * 360);
    const r = 5 + rand() * 9 * (1 - d / 520);
    s += ell(x, y, r, r * 0.65, [M.ellFace, SP.bulge, SC.yellow.light, "#F4E1B5"][i % 4], ` transform="rotate(${r2(rand() * 180)} ${r2(x)} ${r2(y)})"`);
    if (i % 5 === 0) hi += cD(x, y, r * 0.35, "#FFF6DA");
  }
  s = gD(s, "paperFlat") + gD(hi, "paperCut") + miniEllip(512, 500, 46, { rot: -15 }) + miniEllip(450, 560, 30, { rot: 20 });
  return card(s, 13);
}
function universeCard() {
  // vòng tròn lớn gần kín thẻ, bên trong vô số chấm thiên hà nối thành sợi và nút (mạng nhện mờ)
  const rand = rng(37), cx = 512, cy = 512, R = 420;
  const nodes = [];
  for (let i = 0; i < 22; i++) { let p; do { p = at(cx, cy, R * 0.9 * Math.sqrt(rand()), rand() * 360); } while (nodes.some(([x, y]) => Math.hypot(p[0] - x, p[1] - y) < 120)); nodes.push(p); }
  const edges = [];
  nodes.forEach((a, i) => {
    const near = nodes.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1]), j]).filter(([, j]) => j !== i).sort((p, q) => p[0] - q[0]).slice(0, 3);
    for (const [, j] of near) if (!edges.some(([p, q]) => (p === j && q === i))) edges.push([i, j]);
  });
  let dots = "";
  for (const [i, j] of edges) {
    const [x0, y0] = nodes[i], [x1, y1] = nodes[j];
    const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 4.5);
    for (let k = 0; k < n; k++) {
      const t = k / n, off = (rand() - 0.5) * 22;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      dots += cD(x0 + (x1 - x0) * t - Math.sin(ang) * off, y0 + (y1 - y0) * t + Math.cos(ang) * off, 1.8 + rand() * 2.4, [SC.yellow.light, SP.armBlue, SC.white.face][k % 3], ` opacity="${r2(0.6 + rand() * 0.4)}"`);
    }
  }
  let knots = "";
  for (const [x, y] of nodes) for (let k = 0; k < 26; k++) knots += cD(...at(x, y, 30 * Math.sqrt(rand()), rand() * 360), 2 + rand() * 3, [SC.yellow.light, M.ellFace, SC.white.face][k % 3]);
  const id = uid("uni");
  const body = gD(cD(cx, cy, R + 12, "#26344F"), "paperLift") + gD(cD(cx, cy, R, "#141D2E"), "paperFlat") +
    `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><g clip-path="url(#${id})">${gD(dots, "paperCut")}${gD(knots, "paperCut")}</g>`;
  return card(body, 19, 450);
}

// q5: bốn lựa chọn cùng khung tròn 4:5.
const W45 = P45.W, H45 = P45.H;
function patchSq(x, y, s, seed) {
  return gD(rect(x - s / 2, y - s / 2, s, s, "#0F1626"), "paperLift") + speckField(s - 8, s - 8, Math.round(s * s / 260), seed, { x0: x - s / 2 + 4, y0: y - s / 2 + 4, rMin: 2, rMax: 6 });
}
const q5Countless = () => roundWin(W45, H45, (cx, cy, r) => {
  const pos = [[-0.5, -0.38], [0.12, -0.55], [0.52, -0.08], [-0.6, 0.18], [-0.05, 0.12], [0.36, 0.5]];
  return skyDots(W45, H45, { n: 18, seed: 4, big: 0 }) + pos.map(([dx, dy], i) => patchSq(cx + dx * r, cy + dy * r, r * 0.34, 80 + i)).join("");
});
const q5Edge = () => roundWin(W45, H45, (cx, cy, r) => speckField(r, r * 2, 260, 91, { x0: cx - r, y0: cy - r, rMin: 2.5, rMax: 10 }) +
  gD(rect(cx + 6, cy - r - 10, r + 20, r * 2 + 20, "#9C9A94"), "paperLift") + gD(rect(cx + 24, cy - r - 10, r, r * 2 + 20, "#B3B0A8"), "paperCut"));
const q5OneSpot = () => roundWin(W45, H45, (cx, cy, r) => patchSq(cx, cy, r * 0.5, 95));
const q5Inside = () => roundWin(W45, H45, (cx, cy, r) => {
  const rand = rng(77);
  let s = galaxyTop(cx, cy, r * 0.95, { tilt: 1, rot: 10, sun: null, seed: 55 });
  // thiên hà nhỏ xíu nằm lẫn trong các nhánh
  for (let i = 0; i < 14; i++) {
    const [x, y] = at(cx, cy, r * (0.3 + rand() * 0.55), rand() * 360);
    s += rand() > 0.5 ? miniEllip(x, y, 9 + rand() * 5, { rot: rand() * 180 }) : miniSpiral(x, y, 10 + rand() * 5, { rot: rand() * 180, seed: i });
  }
  return s;
});

// Câu hỏi mở 5:2: hai khung tròn cạnh nhau, cùng dãy đồi tối ở đáy; trái sao trắng sắc nét, phải vệt sáng bầu dục mờ.
function openQ() {
  const { W, H } = R52;
  const win = (cx, cy, r, inner) => {
    const id = uid("ow");
    return gD(cD(cx, cy, r + 14, T.giay_lom), "paperLift") + `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${rect(cx - r, cy - r, r * 2, r * 2, SP.space)}${skyDots(W, H, { n: 30, seed: cx, big: 0 })}${inner}${nightHillsLocal(cx, cy, r)}</g>`;
  };
  const nightHillsLocal = (cx, cy, r) => nightHills(W, H, cy + r * 0.5, 6, { amp: 24, c1: "#2A3852", c2: "#111827" });
  const left = win(300, 205, 165, starDisc(300, 150, 20, "white", { halo: 1.55 }));
  const smudge = gD(ell(724, 160, 92, 34, SP.band, ' opacity="0.35" transform="rotate(-20 724 160)"'), "paperCut") + gD(ell(724, 160, 64, 22, SP.armCream, ' opacity="0.6" transform="rotate(-20 724 160)"'), "paperCut") + gD(ell(724, 160, 26, 11, "#FBF1D6", ' opacity="0.85" transform="rotate(-20 724 160)"'), "paperCut");
  const right = win(724, 205, 165, smudge);
  return docLight(W, H, left + right, { bg: T.diep });
}

await run([
  [`${L}.learn.read.read_p2`, threeShapes],
  [`${L}.learn.read.read_p5`, () => manyGalaxies(R32.W, R32.H)],
  [`${L}.learn.read.read_think_galaxies`, () => packed(R32.W, R32.H)],
  [`${L}.learn.read.read_think_dark`, () => darkCircle(R32.W, R32.H)],
  [`${L}.learn.read.read_think_stars`, () => fewStars(R32.W, R32.H)],
  [`${L}.arrange.arrange_small`, lmcCard],
  [`${L}.arrange.arrange_group`, groupCard],
  [`${L}.arrange.arrange_cluster`, clusterCard],
  [`${L}.arrange.arrange_universe`, universeCard],
  [`${L}.q5.q5_countless`, q5Countless],
  [`${L}.q5.q5_edge`, q5Edge],
  [`${L}.q5.q5_one_spot`, q5OneSpot],
  [`${L}.q5.q5_inside`, q5Inside],
  [`${L}.open_response.open`, openQ],
], "sk103-58");
