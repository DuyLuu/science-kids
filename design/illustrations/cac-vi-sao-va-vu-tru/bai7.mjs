// SK-103 (designer bài 5–8, 03/12): hình giấy cắt bài 7 "Hành tinh quanh sao khác"
// (content/scientist/cac-vi-sao-va-vu-tru/07-hanh-tinh-quanh-sao-khac.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/cac-vi-sao-va-vu-tru/bai7.mjs [--repo] [lọc]
// Mẫu quỹ đạo nhìn ngang (transit, kit58) dùng chung cho Đọc, Chơi, Quiz; dải độ sáng dipBand (ba chỗ trũng đều nhau).
import {
  R32, R85, R52, SQ, P45, Q43, T, M, SP, SC, PAL, doc, docLight, gD, pD, cD, rect, ell, P, r2, rng, at, poly, mix, blob,
  space, skyDots, roundWin, starDisc, sunArc, orbitBand, nightHills, lightStrip, transit, dipBand, gasGiant, hotRock, blueRock, icyRock,
  rockPlanet, greyCloud, dayCloud, systems, PCOL, uid, torch, run,
} from "./kit58.mjs";

const L = "hanh-tinh-quanh-sao-khac";
const { W: W3, H: H3 } = R32;
const W45 = P45.W, H45 = P45.H;

// Đoạn 1: bốn ngôi sao khác màu, mỗi sao một hai quỹ đạo, mỗi quỹ đạo một hành tinh nhỏ.
const SYS4 = [
  { x: 180, y: 210, c: "red", r: 30, orbits: [[90, 0.42, 30, 12, "grey"], [140, 0.42, 200, 15, "brown"]] },
  { x: 560, y: 160, c: "yellow", r: 36, orbits: [[120, 0.4, 150, 16, "blue"]] },
  { x: 830, y: 420, c: "white", r: 32, orbits: [[100, 0.44, 300, 13, "teal"], [150, 0.44, 110, 17, "grey"]] },
  { x: 360, y: 500, c: "blue", r: 40, orbits: [[130, 0.4, 340, 15, "brown"]] },
];
const readP1 = () => space(W3, H3, systems(SYS4), { n: 26, seed: 3, avoid: SYS4.map(({ x, y }) => [x, y, 150]) });

// Đoạn 2: hải đăng trên mỏm đá tối, quầng đèn rất lớn; sát quầng một chấm đom đóm nhỏ xíu.
function lighthouse() {
  const bx = 330, base = 520, top = 170;
  let s = "";
  // biển chàm phẳng
  s += gD(rect(-10, 560, W3 + 20, 140, "#22395A")) + gD(rect(-10, 600, W3 + 20, 100, "#1C3050"), "paperFlat");
  // mỏm đá
  s += gD(pD(blob([[120, 620], [150, 540], [230, 500], [330, 488], [440, 505], [520, 560], [560, 620], [560, 700], [120, 700]]), M.rock)) + gD(pD(blob([[300, 600], [360, 530], [450, 525], [520, 580], [540, 640], [300, 650]]), M.rockDeep), "paperCut");
  // quầng đèn (vẽ trước tháp để tháp đè lên)
  const lx = bx, ly = top - 10;
  s += gD(cD(lx, ly, 250, M.lamp, ' opacity="0.13"'), "paperCut") + gD(cD(lx, ly, 175, M.lamp, ' opacity="0.2"'), "paperCut") + gD(cD(lx, ly, 110, M.lamp, ' opacity="0.32"'), "paperCut") + gD(cD(lx, ly, 62, "#FBEBB0", ' opacity="0.6"'), "paperCut");
  // tháp trắng đỏ
  const tw0 = 46, tw1 = 30;
  const tower = poly([[bx - tw0, base], [bx + tw0, base], [bx + tw1, top + 40], [bx - tw1, top + 40]]);
  s += gD(P(tower, M.tower));
  const band = (y0, y1) => { const w = (y) => tw1 + ((tw0 - tw1) * (y - top - 40)) / (base - top - 40); return poly([[bx - w(y1), y1], [bx + w(y1), y1], [bx + w(y0), y0], [bx - w(y0), y0]]); };
  s += gD(P(band(top + 90, top + 140), M.towerRed) + P(band(top + 220, top + 270), M.towerRed) + P(band(top + 350, top + 400), M.towerRed), "paperFlat");
  s += gD(rect(bx - 40, top + 30, 80, 14, "#3A3F4E") + rect(bx - 26, top - 30, 52, 62, "#3A3F4E", ' rx="6"'), "paperFlat");
  s += gD(P(poly([[bx - 34, top - 28], [bx + 34, top - 28], [bx, top - 64]]), M.towerRed));
  s += gD(cD(lx, ly + 4, 20, "#FFF4C8"), "paperFlat");
  // đom đóm
  const fx = lx + 268, fy = ly + 40;
  s += gD(cD(fx, fy, 9, M.firefly, ' opacity="0.35"'), "paperCut") + gD(cD(fx, fy, 4.5, M.firefly), "paperFlat");
  return doc(W3, H3, skyDots(W3, H3, { n: 30, seed: 7, big: 2, avoid: [[lx, ly, 270]] }) + s, { bg: "#1F2C45" });
}

// Đoạn 3: hành tinh tối nhỏ trước mặt đĩa sao, quầng sao nhỏ hơn bình thường.
const readP3 = () => space(W3, H3, transit(W3 / 2, H3 / 2, 120, { pos: 90, halo: "small", a: 330, b: 52, pr: 20 }), { n: 30, seed: 9, avoid: [[W3 / 2, H3 / 2, 260]] });
// Đoạn 4: dải vàng nhạt có ba chỗ trũng bằng nhau, cách đều.
const dips3 = (x0, x1) => { const step = (x1 - x0) / 4; return [1, 2, 3].map((i) => [x0 + step * i, 90, 34]); };
const readP4 = () => space(W3, H3, dipBand(60, W3 - 60, H3 / 2 - 20, 40, dips3(60, W3 - 60)), { n: 30, seed: 11, avoid: [[W3 / 2, H3 / 2, 200]] });
// Đoạn 5: ba hành tinh cùng cỡ: khí sọc, đá đỏ rực, đá xanh có mây.
const readP5 = () => space(W3, H3, gasGiant(200, H3 / 2, 120) + hotRock(512, H3 / 2, 120) + blueRock(824, H3 / 2, 120), { n: 26, seed: 13, avoid: [[200, H3 / 2, 160], [512, H3 / 2, 170], [824, H3 / 2, 160]] });

// Ba lựa chọn Dừng lại nghĩ (khung tròn, cùng ngôi sao vàng)
const thinkOrbit = () => roundWin(W3, H3, (cx, cy, r) => skyDots(W3, H3, { n: 24, seed: 15, big: 1 }) + orbitBand({ cx, cy, r: r * 0.68, w: 8, opacity: 0.55, color: M.strip }) + starDisc(cx, cy, 52, "yellow", { halo: 1.6 }) + rockPlanet(cx + r * 0.68 * Math.cos(0.6), cy + r * 0.68 * Math.sin(0.6), 20, "#8FA6AE", "#6B8189"));
const thinkDying = () => roundWin(W3, H3, (cx, cy, r) => skyDots(W3, H3, { n: 24, seed: 15, big: 1 }) + starDisc(cx, cy, r * 0.55, "red", { halo: 1.2, wobble: 0.07 }));
const thinkClouds = () => roundWin(W3, H3, (cx, cy, r) => skyDots(W3, H3, { n: 24, seed: 15, big: 1 }) + starDisc(cx, cy - r * 0.22, 72, "yellow", { halo: 1.6 }) + greyCloud(cx + 60, cy - r * 0.04, 260, 5) + nightHills(W3, H3, cy + r * 0.55, 6, { amp: 30, c1: "#2A3852", c2: "#111827" }));

// Bốn thẻ Chơi (vuông): cùng sơ đồ, cùng cỡ sao, khác chỗ hành tinh và cỡ quầng.
const TC = { a: 400, b: 70, pr: 36 };
const tcard = (pos, halo) => space(SQ.W, SQ.H, transit(512, 512, 150, { pos, halo, ...TC }), { n: 24, seed: 17, avoid: [[512, 512, 440]] });

// Thí nghiệm: tường kem nhạt trong phòng tối, vệt sáng tròn.
const WALL = "#8C826F", WALL_DARK = "#4A453C";
function wallPatch({ shadow = false, lit = true } = {}) {
  const { W, H } = R32, cx = W / 2, cy = H * 0.45;
  let s = rect(0, 0, W, H, lit ? WALL : WALL_DARK);
  s += gD(rect(-10, H * 0.84, W + 20, H, lit ? "#6E6656" : "#3A362F"), "paperFlat");
  if (lit) {
    s += gD(ell(cx, cy, 230, 215, M.patch, ' opacity="0.45"'), "paperFlat") + gD(ell(cx, cy, 180, 170, "#FBF0C6"), "paperFlat");
    if (shadow) s += gD(cD(cx + 18, cy + 10, 44, "#9A9282"), "paperCut");
  }
  return docLight(W, H, s, { bg: WALL });
}
// Bước thí nghiệm nhìn ngang: đèn pin bên trái, nón sáng, mặt tường phối cảnh bên phải.
function sideScene({ patch = true, obj = null } = {}) {
  const { W, H } = R85, ty = H * 0.5;
  let s = rect(0, 0, W, H, "#3E3A33");
  s += gD(rect(-10, H * 0.82, W + 20, H, "#2E2B26"), "paperFlat");
  // mặt tường phối cảnh (mép phải)
  const wall = poly([[820, 40], [1010, -20], [1010, H + 20], [820, H - 50]]);
  s += gD(P(wall, WALL), "paperLift");
  // nón sáng
  const end = patch ? 840 : 690, spread = patch ? 150 : 115;
  s += gD(pD(poly([[200, ty - 22], [end, ty - spread], [end, ty + spread], [200, ty + 22]]), M.beam, ` opacity="${patch ? 0.3 : 0.22}"`), "paperCut");
  if (patch) s += gD(ell(905, ty, 70, 150, M.patch, ' opacity="0.5" transform="skewY(-8)"'), "paperFlat") + gD(ell(905, ty, 52, 118, "#FBF0C6", ' transform="skewY(-8)"'), "paperFlat");
  if (obj === "marble") s += gD(cD(330, ty, 26, M.marble)) + gD(cD(323, ty - 7, 16, M.marbleLight, ' opacity="0.8"'), "paperCut") + gD(cD(318, ty - 12, 5, "#FFFFFF"), "paperCut");
  if (obj === "ball") s += gD(cD(350, ty, 64, M.limeDeep)) + gD(cD(345, ty - 5, 58, M.lime), "paperFlat") + gD(pD(`M${300} ${ty - 30} Q${350} ${ty} ${300} ${ty + 30} L${306} ${ty + 34} Q${360} ${ty} ${306} ${ty - 34} Z`, "#F2F0D8") + pD(`M${398} ${ty - 34} Q${342} ${ty} ${398} ${ty + 34} L${404} ${ty + 30} Q${352} ${ty} ${404} ${ty - 30} Z`, "#F2F0D8"), "paperCut");
  s += torch(205, ty, 190, -90);
  return docLight(W, H, s, { bg: "#3E3A33" });
}

// q1 thẻ từ
function comet() {
  let s = "";
  const hx = 650, hy = 380, ang = 145; // đuôi hướng về góc dưới trái
  for (let i = 0; i < 5; i++) {
    const L0 = 600 - Math.abs(i - 2) * 90, da = (i - 2) * 6;
    const [x1, y1] = at(hx, hy, L0, ang + da);
    s += lightStrip(hx, hy, x1, y1, 64 - Math.abs(i - 2) * 14, { op: 0.6 - Math.abs(i - 2) * 0.14, seed: 3 + i });
  }
  s += gD(cD(hx, hy, 60, "#CFE3EE", ' opacity="0.35"'), "paperCut") + gD(cD(hx, hy, 34, "#DDEBF2")) + gD(cD(hx - 6, hy - 6, 18, "#FFFFFF"), "paperFlat");
  return space(SQ.W, SQ.H, s, { n: 24, seed: 19, avoid: [[hx, hy, 90]] });
}
const moons = () => space(SQ.W, SQ.H, orbitBand({ cx: 512, cy: 512, r: 330, ry: 120, w: 8, opacity: 0.5, color: M.strip }) + rockPlanet(512, 512, 150, "#B9824F", "#8E5E36", { seed: 5 }) + rockPlanet(200, 560, 34, "#A9A39A", "#7E786F") + rockPlanet(780, 450, 26, "#A9A39A", "#7E786F"), { n: 22, seed: 21, avoid: [[512, 512, 380]] });

// q2 năm lựa chọn (4:5, khung tròn)
const win45 = (inner, extra = null) => roundWin(W45, H45, (cx, cy, r) => skyDots(W45, H45, { n: 22, seed: 23, big: 1 }) + inner(cx, cy, r));
const darkDot = (x, y, r) => gD(cD(x, y, r, "#2B2F38")) + gD(cD(x - r * 0.15, y - r * 0.15, r * 0.7, "#3E434E"), "paperCut");
const q2There = () => win45((cx, cy) => starDisc(cx, cy, 150, "yellow", { halo: 1.45 }) + darkDot(cx + 30, cy + 40, 22));
const q2Size = () => win45((cx, cy, r) => starDisc(cx - r * 0.45, cy, 100, "yellow", { halo: 1.3 }) + starDisc(cx + r * 0.45, cy, 100, "yellow", { halo: 1.3 }) + darkDot(cx - r * 0.45 + 10, cy + 20, 14) + darkDot(cx + r * 0.45 + 10, cy + 20, 42));
const q2Orbit = () => win45((cx, cy, r) => {
  let s = orbitBand({ cx, cy, r: r * 0.7, w: 8, opacity: 0.55, color: M.strip }) + starDisc(cx, cy, 70, "yellow", { halo: 1.6 });
  [[200, 0.35], [235, 0.6], [270, 1]].forEach(([a, op]) => { const x = cx + r * 0.7 * Math.cos((a * Math.PI) / 180), y = cy + r * 0.7 * Math.sin((a * Math.PI) / 180); s += `<g opacity="${op}">${rockPlanet(x, y, 26, "#8FA6AE", "#6B8189")}</g>`; });
  return s;
});
const q2Colour = () => win45((cx, cy, r) => rockPlanet(cx - r * 0.58, cy, 72, "#C9553A", "#9A3B26") + rockPlanet(cx, cy, 72, "#6E9A45", "#4F7A38") + rockPlanet(cx + r * 0.58, cy, 72, "#8E6BB0", "#6A4C8A"));

// q4 bốn lựa chọn (4:5, khung tròn)
const q4Faint = () => win45((cx, cy) => starDisc(cx, cy, 90, "yellow", { halo: 3.3, haloOp: 1.8 }) + gD(cD(cx + 236, cy - 60, 9, "#B5B0A6"), "paperFlat"));
const q4Day = () => roundWin(W45, H45, (cx, cy, r) => sunArc({ cx: cx + r * 0.55, cy: cy - r * 0.55, r: 70, fromDeg: 0, toDeg: 330, rays: 12, rayLen: 0.3, gap: 0.08 }) + dayCloud(cx - r * 0.35, cy - r * 0.2, 180, 4) + nightHills(W45, H45, cy + r * 0.45, 7, { amp: 40, c1: M.dayHill, c2: M.dayHillDeep }), { bg: M.daySky });
const q4Clouds = () => win45((cx, cy, r) => greyCloud(cx - 120, cy - 170, 300, 3) + greyCloud(cx + 140, cy - 60, 320, 6) + greyCloud(cx - 60, cy + 60, 360, 9) + nightHills(W45, H45, cy + r * 0.55, 6, { amp: 30, c1: "#2A3852", c2: "#111827" }));
const q4Own = () => win45((cx, cy) => gD(cD(cx, cy, 200, "#F3E3A6", ' opacity="0.18"'), "paperCut") + gD(cD(cx, cy, 150, "#F3E3A6", ' opacity="0.28"'), "paperCut") + gD(cD(cx, cy, 112, "#F7EDC4", ' opacity="0.45"'), "paperCut") + rockPlanet(cx, cy, 80, "#A9A39A", "#7E786F", { seed: 4 }));

// q5 bốn lựa chọn (4:5): góc đĩa sao vàng mép trái, hành tinh cùng cỡ ở các khoảng cách.
const starEdge = (W, H) => starDisc(-120, H / 2, 260, "yellow", { halo: 1.25, light: false });
const q5 = (planetFn, x, W = W45, H = H45) => space(W, H, starEdge(W, H) + planetFn(x, H / 2), { n: 24, seed: 25, avoid: [[0, H / 2, 360], [x, H / 2, 110]] });
const PR = 86;
const q5Mild = () => q5((x, y) => blueRock(x, y, PR), 470);
const q5Gas = () => q5((x, y) => gasGiant(x, y, PR), 470);
const q5Close = () => q5((x, y) => hotRock(x, y, PR), 245);
const q5Far = () => q5((x, y) => icyRock(x, y, PR), 735);
const vocabGas = () => q5((x, y) => gasGiant(x, y, 90), 560, Q43.W, Q43.H);

// Câu hỏi mở 5:2: dải vàng nhạt chỉ có một chỗ trũng ở giữa.
const openQ = () => space(R52.W, R52.H, dipBand(50, R52.W - 50, R52.H / 2 - 18, 36, [[R52.W / 2, 110, 40]]), { n: 22, seed: 27, avoid: [[R52.W / 2, R52.H / 2, 160]] });

// Thẻ thưởng: góc đĩa sao lớn mép trái, sát đó hành tinh khí sọc cam đỏ nóng rực, dải khí mờ kéo về phía sau.
function hotJupiter() {
  let s = starDisc(-60, 512, 380, "yellow", { halo: 1.2, light: false });
  s += lightStrip(560, 470, 960, 330, 90, { op: 0.2, seed: 7, col: M.hotLight, deep: M.hot });
  s += lightStrip(560, 500, 940, 420, 50, { op: 0.26, seed: 9, col: M.hotLight, deep: M.hot });
  s += gasGiant(520, 512, 150, { hot: 0.75 });
  return space(SQ.W, SQ.H, s, { n: 22, seed: 29, avoid: [[0, 512, 470], [520, 512, 220]] });
}

await run([
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p2`, lighthouse],
  [`${L}.learn.read.read_p3`, readP3],
  [`${L}.learn.read.read_p4`, readP4],
  [`${L}.learn.read.read_p5`, readP5],
  [`${L}.learn.read.read_think_orbit`, thinkOrbit],
  [`${L}.learn.read.read_think_dying`, thinkDying],
  [`${L}.learn.read.read_think_clouds`, thinkClouds],
  [`${L}.arrange.arrange_front`, () => tcard(90, "small")],
  // arrange_edge (03/12): pos 70 → tâm hành tinh ở x ≈ 512+137, y ≈ 512+66, ngay mép phải đĩa R150 (nửa trên đĩa, nửa ra ngoài); quầng vừa.
  [`${L}.arrange.arrange_edge`, () => tcard(70, "mid")],
  [`${L}.arrange.arrange_behind`, () => tcard(246, "big")],
  [`${L}.arrange.arrange_off`, () => tcard(0, "big")],
  [`${L}.arrange.arrange_back`, () => tcard(180, "big")],
  [`${L}.experiment.exp.exp_pred_part`, () => wallPatch({ shadow: true })],
  [`${L}.experiment.exp.exp_pred_black`, () => wallPatch({ lit: false })],
  [`${L}.experiment.exp.exp_pred_same`, () => wallPatch()],
  [`${L}.experiment.exp.exp_s1`, () => sideScene()],
  [`${L}.experiment.exp.exp_s3`, () => sideScene({ patch: false, obj: "marble" })],
  [`${L}.experiment.exp.exp_s4`, () => sideScene({ patch: false, obj: "ball" })],
  [`${L}.q1.q1_comets`, comet],
  [`${L}.q1.q1_moons`, moons],
  [`${L}.q2.q2_there`, q2There],
  [`${L}.q2.q2_size`, q2Size],
  [`${L}.q2.q2_orbit`, q2Orbit],
  [`${L}.q2.q2_colour`, q2Colour],
  [`${L}.q4.q4_faint`, q4Faint],
  [`${L}.q4.q4_daytime`, q4Day],
  [`${L}.q4.q4_clouds`, q4Clouds],
  [`${L}.q4.q4_own_light`, q4Own],
  [`${L}.q5.q5_mild`, q5Mild],
  [`${L}.q5.q5_gas`, q5Gas],
  [`${L}.q5.q5_close`, q5Close],
  [`${L}.q5.q5_far`, q5Far],
  [`${L}.vocab.gas_giant`, vocabGas],
  [`${L}.open_response.open`, openQ],
  [`${L}.reward.hot_jupiter`, hotJupiter],
], "sk103-58");
