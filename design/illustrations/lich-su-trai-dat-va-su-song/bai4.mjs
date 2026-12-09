// SK-108 (designer 1, 05/12): hình giấy cắt bài 4 "Những lần tuyệt chủng lớn"
// (content/scientist/lich-su-trai-dat-va-su-song/04-nhung-lan-tuyet-chung-lon.md, brief "[hình vẽ]").
// Không xác, không con vật nằm chết, không cảnh săn: thảm hoạ chỉ là núi lửa, khói, băng, đá vũ trụ ở xa.
// Chạy từ gốc repo: node design/illustrations/lich-su-trai-dat-va-su-song/bai4.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B56, E, CL, T, C, gD, pD, cD, rect, ell, r2, rng, at, poly, mix, blob, tornBand, dim,
  card, docLight, roundWin, spaceBg, spaceDoc, earlySky, greyCloud, waveSea, earlyLand, volcano, lavaCrack, ashCloud,
  cliff, shoreScene, permianShore, planetBall, rockBits, smallMammal, burrow, sauropod, theropod, seaReptile, mammoth,
  dinoSkull, jawFossil, stoneSlab, treeFern, conifer, fernBush, leafyTree, dayCloud, elephant, songbird, frog, starDisc,
  shallowWater, seabed, run,
} from "./kit14.mjs";
import { magnifier } from "../da-dang-su-song/kit58.mjs";

const L = "nhung-lan-tuyet-chung-lon";
const sky = (W, y, c = E.skyBlue) => rect(-5, -5, W + 10, y + 10, c);
const grass = (W, H, y, seed = 3) => gD(pD(tornBand(-20, W + 20, y, H + 20, 8, seed), C.grassDeep), "paperFlat") + gD(pD(tornBand(-20, W + 20, y + 8, H + 20, 7, seed + 1), C.grass), "paperCut");

/** Vệt sáng khối đá vũ trụ đang rơi (đuôi giấy trong mờ thuôn dần + khối đá + loé nhỏ). */
function spaceRock(x, y, r, { ang = 145, len = 4.5, col = E.rock } = {}) {
  const [tx, ty] = at(x, y, r * len, ang);
  const [a1, b1] = at(x, y, r * 0.9, ang + 90), [a2, b2] = at(x, y, r * 0.9, ang - 90);
  let s = gD(pD(poly([[a1, b1], [tx, ty], [a2, b2]]), "#F0C873", ' opacity="0.45"'), "paperCut");
  const [c1, d1] = at(x, y, r * 0.6, ang + 90), [c2, d2] = at(x, y, r * 0.6, ang - 90), [ux, uy] = at(x, y, r * len * 0.6, ang);
  s += gD(pD(poly([[c1, d1], [ux, uy], [c2, d2]]), "#FBE6B0", ' opacity="0.6"'), "paperCut");
  return s + rockBits([[x, y, r]], { col, seed: 7 });
}

// ---------------------------------------------------------------------------
// Khởi động
function w1() {
  const { W, H } = Q43, gy = H * 0.74;
  let s = sky(W, gy, "#9E907C");
  s += gD(cD(W * 0.72, H * 0.2, H * 0.07, "#D9C9A0", ' opacity="0.7"'), "paperCut") + gD(cD(W * 0.72, H * 0.2, H * 0.12, "#D9C9A0", ' opacity="0.25"'), "paperCut");
  s += gD(rect(-5, H * 0.3, W + 10, gy, "#8C7E6A", ' opacity="0.35"'), "paperCut");
  for (let i = 0; i < 5; i++) s += conifer(W * (0.08 + i * 0.22), gy + 8, H * (0.42 + (i % 2) * 0.1));
  s += grass(W, H, gy, 5).replace(new RegExp(C.grass, "g"), "#7E8A5A");
  for (let i = 0; i < 4; i++) s += treeFern(W * (0.18 + i * 0.22), gy + 30, H * 0.32, { seed: i + 2 });
  s += fernBush(W * 0.06, H, H * 0.18, { seed: 3 }) + fernBush(W * 0.94, H, H * 0.16, { seed: 4 });
  return docLight(W, H, s);
}
function w2(lit) {
  const { W, H } = P45;
  const layers = [{ col: CL[0] }, { col: CL[1] }, { col: CL[2] }, { col: CL[3] }];
  return card(W, H, sky(W, H * 0.06) + cliff(-10, H * 0.05, W + 20, H * 0.97, layers, { lit, grass: true, seed: 31 }).svg);
}

// ---------------------------------------------------------------------------
// Đọc (3:2)
function p1() {
  const { W, H } = R32;
  const mix6 = [["trilobite", 80], ["shell", 50], ["ammonite", 60], ["fish", 110], ["femur", 120], ["jaw", 90]];
  const layers = [];
  for (let i = 0; i < 11; i++) {
    const it = i % 2 === 1 ? [[mix6[(i >> 1) % 6][0], 0.2 + ((i * 37) % 60) / 100, 0.5, mix6[(i >> 1) % 6][1] * 0.9, { rot: 70 }]] : [];
    layers.push({ col: CL[[0, 1, 5, 2, 4, 3][i % 6]], t: 1, items: it });
  }
  return docLight(W, H, sky(W, H * 0.06) + cliff(-10, H * 0.05, W + 20, H * 0.97, layers, { lines: [2, 4, 6, 8, 10], grass: true, seed: 33 }).svg);
}
function p2() {
  const { W, H } = R32;
  const rich = (seed) => [["trilobite", 0.12, 0.5, 64, { rot: 80 }], ["shell", 0.32, 0.45, 48], ["coral", 0.52, 0.55, 70], ["trilobite", 0.74, 0.5, 56, { rot: -70 }], ["shell", 0.9, 0.5, 44]];
  const layers = [{ col: CL[0], items: rich(1) }, { col: CL[1], items: rich(2).map(([k, x, y, s, o]) => [k, (x + 0.08) % 1, y, s, o]) }, { col: CL[2], items: rich(3) }, { col: CL[3], items: [["shell", 0.3, 0.5, 40], ["snail", 0.7, 0.5, 46]] }];
  return docLight(W, H, sky(W, H * 0.06) + cliff(-10, H * 0.05, W + 20, H * 0.97, layers, { lines: [2], grass: true, seed: 35 }).svg);
}
function p3() {
  const { W, H } = R32, gy = H * 0.5;
  let s = earlyLand(W, H, { sky: "yellow", gy, clouds: 0, sea: { y: gy - 14, col: E.waterMurky }, seed: 37 });
  for (const [x, y, L] of [[0.2, 0.66, 0.3], [0.62, 0.62, 0.34], [0.42, 0.84, 0.36], [0.86, 0.86, 0.22]]) s += lavaCrack(W * x, H * y, W * L, Math.round(x * 100));
  return docLight(W, H, s);
}
function p4() {
  // SK-151 vòng 3: một khung, đúng chữ đoạn bốn: đá vũ trụ rơi, bụi xám che Mặt Trời mờ, cây thấp ngừng lớn (không con vật, không băng)
  const { W, H } = R32, gy = H * 0.7;
  let s = sky(W, gy, E.skyDark);
  s += spaceBg(W, gy, { seed: 9, n: 10 }).replace(/<rect[^>]*\/>/, "");
  s += spaceRock(W * 0.76, H * 0.2, 16, { ang: -150, len: 6 });
  s += gD(cD(W * 0.3, H * 0.34, H * 0.12, "#E8C66A", ' opacity="0.6"') + cD(W * 0.3, H * 0.34, H * 0.078, "#F6DE9A", ' opacity="0.6"'), "paperCut");
  s += greyCloud(W * 0.24, H * 0.4, W * 0.34, { seed: 3, col: "#6F6A66", deep: "#58534F", light: "#8A8581" });
  s += greyCloud(W * 0.38, H * 0.36, W * 0.24, { seed: 6, col: "#7E7A76", deep: "#66625E", light: "#9A9692" });
  s += greyCloud(W * 0.14, H * 0.28, W * 0.2, { seed: 8, col: "#7E7A76", deep: "#66625E", light: "#9A9692" });
  // đất xám và cây thấp, màu xỉn
  s += gD(pD(tornBand(-20, W + 20, gy, H + 20, 8, 3), "#4C4A40"), "paperFlat") + gD(pD(tornBand(-20, W + 20, gy + 8, H + 20, 7, 4), "#6A6A52"), "paperCut");
  s += fernBush(W * 0.14, H * 0.9, H * 0.16, { seed: 3 }) + fernBush(W * 0.42, H * 0.96, H * 0.13, { seed: 5 });
  s += fernBush(W * 0.66, H * 0.92, H * 0.15, { seed: 7 }) + fernBush(W * 0.9, H * 0.97, H * 0.12, { seed: 9 });
  s += gD(rect(-5, -5, W + 10, H + 10, "#3E3A3F", ' opacity="0.18"'), "paperCut");
  return docLight(W, H, s);
}
function p5() {
  // SK-151: đồng cỏ vắng, rừng thưa; chồn nhỏ ở miệng hang, vài con vật nhỏ đi vào chỗ trống, vài cây mới mọc, hộp sọ ở góc
  const { W, H } = R32, gy = H * 0.62;
  let s = sky(W, gy) + dayCloud(W * 0.7, H * 0.14, W * 0.2, 4);
  s += leafyTree(W * 0.08, gy + 10, H * 0.38, 3) + leafyTree(W * 0.92, gy + 6, H * 0.3, 7);
  s += grass(W, H, gy, 7);
  s += burrow(W * 0.62, H * 0.84, W * 0.2) + smallMammal(W * 0.5, H * 0.86, 1.3, { kind: "weasel" });
  s += smallMammal(W * 0.24, H * 0.94, 1, { kind: "shrew", dir: 1 }) + smallMammal(W * 0.8, H * 0.96, 1, { kind: "shrew", dir: -1 });
  // cây mới mọc: ba cây non nhỏ trên đồng trống
  s += leafyTree(W * 0.38, gy + 40, H * 0.13, 11) + leafyTree(W * 0.74, gy + 36, H * 0.11, 12) + leafyTree(W * 0.2, gy + 56, H * 0.1, 13);
  s += dinoSkull(W * 0.92, H * 0.99, W * 0.14, { dir: -1 });
  return docLight(W, H, s);
}
function think(kind) {
  const { W, H } = R32;
  return roundWin(W, H, (cx, cy, r) => {
    if (kind === "same") {
      let s = spaceBg(W, H, { seed: 41, n: 10 }) + planetBall(cx + r * 0.55, cy + r * 0.35, r * 0.42, "bluebrown", { seed: 3 });
      for (let i = 0; i < 5; i++) s += spaceRock(cx - r * 0.75 + i * r * 0.22, cy - r * 0.55 + i * r * 0.15, 10, { ang: -150, len: 3 });
      return s;
    }
    if (kind === "different") {
      let s = rect(0, 0, W, H, "#E9E0CB");
      const cells = [[cx - r * 0.45, cy - r * 0.3], [cx + r * 0.45, cy - r * 0.3], [cx, cy + r * 0.45]], rr = r * 0.36;
      cells.forEach(([x, y], i) => {
        const id = `tc${i}`;
        s += gD(cD(x, y, rr + 6, "#C9B993"), "paperFlat") + `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath></defs><g clip-path="url(#${id})">`;
        if (i === 0) s += rect(x - rr, y - rr, rr * 2, rr * 2, E.skyYellow) + volcano(x, y + rr * 0.7, rr * 1.4, rr * 0.8, { ash: true, col: E.rockDark, seed: 3 }) + rect(x - rr, y + rr * 0.68, rr * 2, rr, E.ground.face);
        if (i === 1) s += rect(x - rr, y - rr, rr * 2, rr * 2, "#C9D6DC") + gD(pD(`M${x - rr} ${y + rr} L${x - rr} ${y} C${x - rr * 0.3} ${y - rr * 0.3} ${x + rr * 0.3} ${y + rr * 0.1} ${x + rr} ${y - rr * 0.1} L${x + rr} ${y + rr} Z`, "#E8EEF0"), "paperE");
        if (i === 2) s += rect(x - rr, y - rr, rr * 2, rr * 2, E.space) + spaceRock(x + rr * 0.15, y + rr * 0.1, rr * 0.22, { ang: -145, len: 3.5 });
        s += `</g>`;
      });
      return s;
    }
    return cliff(cx - r - 10, cy - r, r * 2 + 20, r * 2, [{ col: CL[0] }, { col: CL[1] }, { col: CL[2] }, { col: CL[3] }, { col: CL[4] }], { seed: 43, mist: 0.85 }).svg;
  });
}

// ---------------------------------------------------------------------------
// Chơi
const arrange = (state) => () => docLight(SQ.W, SQ.H, shoreScene(SQ.W, SQ.H, state));
const background = () => docLight(B56.W, B56.H, shoreScene(B56.W, B56.H, "empty"));

// Câu q1 (4:5, nền kem)
function q1(kind) {
  const { W, H } = P45, gy = H * 0.78;
  let s = sky(W, gy) + grass(W, H, gy, 11);
  if (kind === "old_age") {
    s += leafyTree(W * 0.7, gy + 6, H * 0.6, 4);
    // voi nằm nghỉ: thân voi ép thấp, mắt nhắm (mảnh giấy cong)
    s += elephant(W * 0.4, gy + 20, 0.78, { old: true, trunk: "down", dir: 1 });
  }
  if (kind === "move") {
    s += gD(pD(`M-10 ${gy + 10} C${W * 0.3} ${gy - H * 0.14} ${W * 0.6} ${gy - H * 0.1} ${W + 10} ${gy + 10} Z`, C.grassDeep), "paperFlat");
    const V = [[0, 0], [-1, 1], [1, 1], [-2, 2], [2, 2], [-3, 3], [3, 3]];
    for (const [i, j] of V) s += songbird(W * 0.5 + i * W * 0.1, H * 0.24 + j * H * 0.06, 0.7, { pose: "fly", dir: 1 });
  }
  if (kind === "new") {
    s = card(W, H, "").slice(0, 0) + sky(W, H, "#D9E2C9");
    const leaf = `M${W * 0.08} ${H * 0.82} C${W * 0.2} ${H * 0.5} ${W * 0.7} ${H * 0.42} ${W * 0.96} ${H * 0.52} C${W * 0.8} ${H * 0.78} ${W * 0.4} ${H * 0.9} ${W * 0.08} ${H * 0.82} Z`;
    s += gD(pD(leaf, "#4F7A38"), "paperE") + gD(pD(leaf, "#6F9A45", ' transform="translate(-4 -4)"'), "paperCut") + gD(pD(`M${W * 0.1} ${H * 0.81} C${W * 0.4} ${H * 0.68} ${W * 0.7} ${H * 0.58} ${W * 0.94} ${H * 0.53} L${W * 0.94} ${H * 0.545} C${W * 0.7} ${H * 0.6} ${W * 0.4} ${H * 0.7} ${W * 0.1} ${H * 0.82} Z`, "#8FB45E"), "paperCut");
    s += frog(W * 0.42, H * 0.6, 0.9, -1).svg.replace(/#7FA35A|#6E9A45/gi, "#4E8FB0");
    s += magnifier(W * 0.76, H * 0.6, W * 0.11, -30);
  }
  return card(W, H, s);
}
function q2() {
  const { W, H } = Q43;
  let s = spaceBg(W, H, { seed: 45, avoid: [[W * 0.7, H * 0.6, H * 0.45]] });
  s += planetBall(W * 0.72, H * 0.62, H * 0.32, "bluebrown", { seed: 7 });
  s += spaceRock(W * 0.34, H * 0.32, H * 0.06, { ang: -155, len: 6 });
  return spaceDoc(W, H, s);
}
const q3 = (state) => () => docLight(SQ.W, SQ.H, permianShore(SQ.W, SQ.H, state));

// Câu q4 (vuông, nền kem)
function q4(kind) {
  const { W, H } = SQ, gy = H * 0.76;
  if (kind === "fossils") return card(W, H, stoneSlab(W, H, CL[5], { seed: 3 }) + jawFossil(W * 0.5, H * 0.5, W * 0.66, { rot: -8 }));
  let s = sky(W, gy) + grass(W, H, gy, 13);
  if (kind === "survivors") {
    s += leafyTree(W * 0.5, gy + 6, H * 0.62, 5) + burrow(W * 0.5, gy + 40, W * 0.34);
    s += smallMammal(W * 0.22, gy + 60, 2.2, { kind: "weasel", dir: 1 }) + smallMammal(W * 0.8, gy + 70, 2, { kind: "weasel", dir: -1 });
  }
  if (kind === "giants") s += leafyTree(W * 0.84, gy + 6, H * 0.36, 6) + mammoth(W * 0.42, gy + 30, 1.6);
  if (kind === "plants") s += leafyTree(W * 0.3, gy + 6, H * 0.4, 8).replace(/leafyTree/, "") + fernBush(W * 0.66, gy + 10, H * 0.26, { seed: 3 }) + fernBush(W * 0.86, gy + 16, H * 0.2, { seed: 4 }) + fernBush(W * 0.16, gy + 20, H * 0.16, { seed: 5 });
  return card(W, H, s);
}
// Câu q5 (4:5, nền kem)
function q5(kind) {
  const { W, H } = P45, gy = H * 0.78;
  let s = sky(W, gy, kind === "plant" ? "#B8C7CD" : E.skyBlue) + grass(W, H, gy, 15);
  if (kind === "plant") s += leafyTree(W * 0.5, gy + 14, H * 0.6, 9);
  if (kind === "burrower") {
    s += burrow(W * 0.7, gy + 40, W * 0.34) + smallMammal(W * 0.3, gy + 60, 2.6, { kind: "shrew", dir: 1 });
    let seeds = "";
    for (const [x, y] of [[0.7, 0.9], [0.76, 0.92], [0.8, 0.89], [0.66, 0.93]]) seeds += ell(W * x, H * y, 12, 8, "#8C6A48");
    s += gD(seeds, "paperFlat") + gD(ell(W * 0.88, H * 0.9, 18, 12, "#2E2A24") + cD(W * 0.92, H * 0.89, 7, "#2E2A24"), "paperFlat");
  }
  if (kind === "giant") s += leafyTree(W * 0.82, gy + 6, H * 0.62, 3) + sauropod(W * 0.42, gy + 40, 1.45, { neck: "high" });
  if (kind === "big") s += theropod(W * 0.5, gy + 40, 2.2, { mouth: "closed" });
  return card(W, H, s);
}
function openQ() {
  const { W, H } = R52, gy = H * 0.5;
  let s = sky(W, gy) + leafyTree(W * 0.5, gy + 8, H * 0.5, 4) + leafyTree(W * 0.62, gy + 6, H * 0.36, 7) + grass(W, H, gy, 17);
  s += smallMammal(W * 0.14, H * 0.86, 1.3, { kind: "weasel" }) + smallMammal(W * 0.24, H * 0.9, 1.1, { kind: "shrew", dir: -1 });
  s += dinoSkull(W * 0.88, H * 0.96, W * 0.13, { dir: -1 });
  return docLight(W, H, s);
}

// ---------------------------------------------------------------------------
export const jobs = [
  [`${L}.w1`, w1],
  [`${L}.w2.w2_bottom`, () => w2(0)],
  [`${L}.w2.w2_top`, () => w2(3)],
  [`${L}.w2.w2_middle`, () => w2(2)],
  [`${L}.w2.w2_same`, () => w2(null)],
  [`${L}.learn.read.read_p1`, p1],
  [`${L}.learn.read.read_p2`, p2],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_p5`, p5],
  [`${L}.learn.read.read_think_same`, () => think("same")],
  [`${L}.learn.read.read_think_different`, () => think("different")],
  [`${L}.learn.read.read_think_unknown`, () => think("unknown")],
  [`${L}.arrange.arrange_many`, arrange("many")],
  [`${L}.arrange.arrange_disaster`, arrange("disaster")],
  [`${L}.arrange.arrange_few`, arrange("few")],
  [`${L}.arrange.arrange_survivors`, arrange("survivors")],
  [`${L}.arrange.arrange_new`, arrange("new")],
  [`${L}.arrange.background_image`, background],
  [`${L}.q1.q1_old_age`, () => q1("old_age")],
  [`${L}.q1.q1_move`, () => q1("move")],
  [`${L}.q1.q1_new`, () => q1("new")],
  [`${L}.q2`, q2],
  [`${L}.q3.q3_erupt`, q3("erupt")],
  [`${L}.q3.q3_warm`, q3("warm")],
  [`${L}.q3.q3_oxygen`, q3("oxygen")],
  [`${L}.q3.q3_sea_life`, q3("empty")],
  [`${L}.q4.q4_survivors`, () => q4("survivors")],
  [`${L}.q4.q4_giants`, () => q4("giants")],
  [`${L}.q4.q4_fossils`, () => q4("fossils")],
  [`${L}.q4.q4_plants`, () => q4("plants")],
  [`${L}.q5.q5_burrower`, () => q5("burrower")],
  [`${L}.q5.q5_giant`, () => q5("giant")],
  [`${L}.q5.q5_big`, () => q5("big")],
  [`${L}.q5.q5_plant`, () => q5("plant")],
  [`${L}.open_response.open`, openQ],
];
if (!process.env.SK_NO_RUN) await run(jobs);
