// SK-107 (designer 1, 05/12): bộ mảnh giấy cắt chung và máy xuất cho Scientist #8 "Đa dạng sự sống".
// Designer 1 vẽ bài 1–4 (bai1.mjs … bai4.mjs); designer 2 vẽ bài 5–8, import file này và thêm hàm ở kit58.mjs riêng.
// Thêm hàm mới thì thêm ở cuối file, không đổi chữ ký hàm đã có.
// Dùng lại (không sửa): ../vong-doi-va-sinh-san/kit14.mjs (khung, nền, doc/card/roundWin/halves, mèo, bò, voi, vịt,
// chuồn chuồn, lông vũ, tổ, trứng, ao, cỏ nước, run gốc), ../am-thanh-quanh-ta/kit57.mjs (dơi bay), ../anh-sang-bong-va-
// cau-vong/kit14.mjs (ếch, chuột, cú, đá), ../bao-ve-thien-nhien/kit14.mjs (cáo, chim nhỏ, cây non, nhúm cỏ),
// ../am-thanh-quanh-ta/kit14.mjs (thỏ, lá súng), ../khi-hau-tren-trai-dat/kit14.mjs (thông có tuyết, chim cánh cụt).
//
// Luật style E: không nét viền, không stroke, không gradient, không chữ, không số, không mũi tên; chiều sâu chỉ bằng
// lớp giấy chồng và bóng giấy (paperE / paperLift / paperFlat / paperCut, nướng sẵn khi xuất JPEG). run() chặn
// stroke/gradient/text/marker.
//
// QUY ƯỚC HÌNH CHỦ ĐỀ (`content/scientist/da-dang-su-song/_topic.md › Quy ước hình`):
// - Nhóm lồng nhau = số con vật ít dần (animalCluster), KHÔNG vòng tròn lồng có nhãn, không cây phát sinh, không "thang".
// - Ba giới (threeKingdoms): con vật, cây, nấm đứng cạnh nhau trong một góc rừng; không vòng chia nhóm.
// - Cua lột xác (crab): cùng một con cua nhìn từ trên, cùng nền cát; trạng thái fit|tight|split|out|big|soft|bulge|few;
//   crabShell = vỏ cũ rỗng (nhạt, không mắt). Không máu, không vết thương (state "few" chỉ là ít chân, gốc chân tròn).
// - Dương xỉ (fern): lá xẻ lông chim; spores = hai hàng chấm nâu ở mặt dưới lá lật; roots/shoot = phần dưới đất.
// - Không mũi tên, không chữ, không số; không cảnh săn mồi.
//
// Chạy một bài:  node design/illustrations/da-dang-su-song/bai1.mjs [--repo] [lọc]
//   --repo: SVG vào design/illustrations/da-dang-su-song/svg/, JPEG vào content/images/own/da-dang-su-song/
//   không --repo: <tmpdir>/sk107-render/{svg,jpg}
//
// Mục lục (export, ngoài các hàm dùng lại của vong-doi-va-sinh-san/kit14.mjs):
//   màu:       D (bảng màu chủ đề: cát, đá, rong, đất rừng, nấm, dương xỉ, cua, dơi, cá heo, cá, ong, sư tử, tuyết, đêm)
//   nền:       seabedPale(W,H,{pale}) · forestFloor(W,H,{gy,dark}) · snowSlope(W,H) · nightSky(W,H) · sandCard(W,H)
//   con vật:   bee · fishSide · dolphin · whale · snailSide · starfishTop · lizard · batFly · batHang · sparrow · owlA ·
//              frogA · rabbitA · lion · wildcat · penguinSwim · beetleTop · crab(x,y,s,{state}) · crabShell
//              ANIMALS[tên](cx, gy, h) vẽ con vật vừa chiều cao h, đứng trên gy (dùng cho chùm con vật)
//   cây, nấm:  mushroom(x,gy,h) · fern(x,gy,h,{…}) · fernLeafFlip · leafPath(edge) · leafCut
//   mẫu A:     featureRing(W,H) · threeKingdoms(W,H) · flyersTrio(W,H,mode) · twoSorts(W,H,o) · pondMix(W,H,o) ·
//              spineCat(W,H) · animalCluster(W,H,names,o) · seabedPale · forestFloor
//   máy xuất:  run(jobs, label)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  SQ, Q43, R45, R32, R52, BG56, R85, V, T, C, uid, doc, card, roundWin, halves, mk, eye, g, P, circ, ell, rect, r2, rng, at,
  poly, mix, blob, tornBand, leafyTree, taperRibbon, sampleCurve, smoothLine, cat, cow, elephant, duck, dragonfly, feather,
  nest, eggShape, meadow, reed, pondScene, bush, twig, fox, songbird, grassTuft, lilyPad, mouse,
} from "../vong-doi-va-sinh-san/kit14.mjs";
import { bat as batAM } from "../am-thanh-quanh-ta/kit57.mjs";
import { rabbit as rabbitAM } from "../am-thanh-quanh-ta/kit14.mjs";
import { frog as frogAS, owl, rock as rockAS } from "../anh-sang-bong-va-cau-vong/kit14.mjs";
import { sapling } from "../bao-ve-thien-nhien/kit14.mjs";
import { pine as pineKH, penguin } from "../khi-hau-tren-trai-dat/kit14.mjs";

export {
  SQ, Q43, R45, R32, R52, BG56, R85, V, T, C, uid, doc, card, roundWin, halves, mk, eye, g, P, circ, ell, rect, r2, rng, at,
  poly, mix, blob, tornBand, leafyTree, taperRibbon, sampleCurve, smoothLine, cat, cow, elephant, duck, dragonfly, feather,
  nest, eggShape, meadow, reed, pondScene, bush, twig, fox, songbird, grassTuft, lilyPad, mouse, owl, sapling, penguin,
};

// ---------------------------------------------------------------------------
// Bảng màu chủ đề (token style E pha màu tự nhiên dịu)
export const D = {
  sand: "#E6D3A3", sandDeep: "#CDB685", sandLight: "#F1E4C2", sandPale: "#F2E8CF",
  rock: "#9D968D", rockDeep: "#7A736B", rockLight: "#B9B2A8",
  weed: "#6F8F4E", weedDeep: "#55733C", weedLight: "#93AE6E",
  sea: "#9CC3CC", seaDeep: "#6E9EAA", seaLight: "#C4DCDF", seaNight: "#5D8796",
  soil: "#8C6A48", soilDeep: "#6E5236", soilLight: "#A88660",
  litter: "#B78E58", litterDeep: "#946E3E", litterRed: "#B4683E",
  forestBack: "#5F7F4E", forestDeep: "#486A3C", forestLight: "#7E9C62",
  trunk: "#6E5236", trunkDeep: "#523C27",
  // nấm mũ nâu
  cap: "#9A6A44", capDeep: "#74502F", capLight: "#B98A60", stem: "#EBDDC0", stemDeep: "#CDBB98", gill: "#D8C3A0",
  // dương xỉ
  fern: "#5E8C3E", fernDeep: "#44702E", fernLight: "#86AE5E", fernUnder: "#A3BE7E", spore: "#8A5A2E",
  // cua
  crab: { face: "#C9583A", deep: "#9E3F27", light: "#E0866A" },
  crabSoft: { face: "#F2D3C0", deep: "#DDB39C", light: "#FBE8DC" },
  crabBig: { face: "#B44A2E", deep: "#8A3620", light: "#D4704F" },
  crabShell: { face: "#D9946F", deep: "#B9754F", light: "#E8B497" },
  crabPink: "#EFB7A6",
  // dơi, cá heo, cá voi, cá
  bat: { face: "#6E5A4E", deep: "#4E3F36", wing: "#8A7466", wingDeep: "#6B584C", ear: "#B79C92" },
  dolphin: { face: "#8C99A1", deep: "#6A777F", belly: "#DCDFD9" },
  dolphinB: { face: "#6F7F8C", deep: "#56636E", belly: "#D3D8D6" },
  whale: { face: "#5F7282", deep: "#475866", belly: "#C9D2D3" },
  fish: { face: "#D98A3E", deep: "#B0682A", light: "#EDB477" },
  fishBlue: { face: "#6F93A8", deep: "#527589", light: "#A3BFCC" },
  fishSmall: { face: "#C7CFC8", deep: "#9EAAA4", light: "#E2E7E1" },
  bee: { face: "#E2A52A", deep: "#5B3B17", wing: "#EEF3F1", wingDeep: "#D2DEDC" },
  snail: { shell: "#B07B47", shellDeep: "#8A5B30", shellLight: "#D2A26C", body: "#C9B79A", bodyDeep: "#A8977A" },
  star: { face: "#D9783E", deep: "#B35A2A", light: "#EBA36F" },
  lizard: { face: "#7D8A4E", deep: "#5E6A38", light: "#A3AE72" },
  sparrow: { body: "#8A6A4A", deep: "#5E4630", breast: "#D9C7A6" },
  lion: { face: "#D6A65E", deep: "#B4843E", light: "#EBCB94", dark: "#A8742E", mane: "#9A5E2A", maneDeep: "#7C4820" },
  beetle: { face: "#3F6E5A", deep: "#2B5042", light: "#6E9C84", leg: "#2A2622" },
  feather: { col: "#4F78A6", deep: "#355B86", light: "#86A8CC" },
  fur: { face: "#D98A3E", stripe: "#2A2622" },
  snow: "#F7F4EC", snowShade: "#DCE3E3", snowDeep: "#C6D0D2",
  night: T.cham, nightDeep: T.cham_deep, moon: "#F1E3B6", moonDeep: "#DCC88E",
  ice: "#E9F0EF", iceDeep: "#C9D8D9",
  paper: "#FBF8F0", paperShade: "#E9E2D2", graphite: "#8C8781",
  leaf: { a: "#6E9A48", b: "#55803A", c: "#8DB25E", d: "#4E7A3E", vein: "#A9C98A" },
  rug: "#B5533D", rugDeep: "#8C3B28", rugLight: "#D9A441",
  wall: "#EFE3C8", wallDeep: "#D9C9A6", frame: "#9C7A55",
};

const ribbon = (pts, w0, w1, per = 12) => taperRibbon(pts, w0, w1, per);

// ---------------------------------------------------------------------------
// Nền
/** Đáy biển nông nhìn ngang: nước nhạt phía trên, cát vàng nhạt, vài hòn đá xám, một dải rong ở mép trái. pale: nền bảng. */
export function seabedPale(W, H, { pale = true, sandY = H * 0.42, seed = 4, weed = true, rocks = true } = {}) {
  const k = pale ? 0.45 : 0;
  const sea = mix(D.sea, V.cream, k + 0.15), seaL = mix(D.seaLight, V.cream, k);
  let s = rect(-5, -5, W + 10, sandY + 30, sea);
  const rand = rng(seed + 2);
  let rip = "";
  for (let i = 0; i < 4; i++) {
    const x = W * (0.12 + 0.76 * rand()), y = sandY * (0.18 + 0.6 * rand()), w = 70 + rand() * 90;
    rip += P(ribbon([[x - w / 2, y], [x, y - 4], [x + w / 2, y]], 6, 2, 6), seaL);
  }
  s += g(rip, "paperCut", ' opacity="0.8"');
  s += g(P(tornBand(-20, W + 20, sandY - 6, H + 20, 9, seed), mix(D.sandDeep, V.cream, k * 0.6)), "paperFlat");
  s += g(P(tornBand(-20, W + 20, sandY + 8, H + 20, 8, seed + 3), mix(D.sand, V.cream, k * 0.6)), "paperFlat");
  // gợn cát
  let dune = "";
  for (let i = 0; i < 6; i++) {
    const x = W * (0.08 + 0.84 * rand()), y = sandY + 40 + rand() * (H - sandY - 70), w = 60 + rand() * 80;
    dune += P(ribbon([[x - w / 2, y], [x, y - 5], [x + w / 2, y]], 7, 2, 6), mix(D.sandLight, V.cream, k * 0.4));
  }
  s += g(dune, "paperCut", ' opacity="0.85"');
  if (weed) {
    let w = "";
    for (let i = 0; i < 5; i++) {
      const x = W * 0.03 + i * W * 0.03, h = H * (0.22 + rand() * 0.14), lean = (rand() - 0.3) * 50;
      w += P(ribbon([[x, sandY + 30], [x + lean * 0.5, sandY + 30 - h * 0.5], [x + lean, sandY + 30 - h]], 18, 5, 10), mix(i % 2 ? D.weed : D.weedDeep, V.cream, k * 0.7));
    }
    s += g(w, "paperFlat");
  }
  if (rocks) {
    const rk = (cx, cy, rw, rh, sd) => {
      const rr = rng(sd), pts = [];
      for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; pts.push([cx + Math.cos(a) * rw * (0.85 + rr() * 0.2), cy + Math.sin(a) * rh * (0.8 + rr() * 0.25)]); }
      pts.push([cx + rw, cy + 6], [cx - rw, cy + 6]);
      return g(P(blob(pts), mix(D.rockDeep, V.cream, k * 0.7)), "paperE") + g(P(blob(pts.map(([px, py]) => [cx + (px - cx) * 0.8 - rw * 0.08, cy + (py - cy) * 0.78 - 4])), mix(D.rock, V.cream, k * 0.7)), "paperCut");
    };
    s += rk(W * 0.86, sandY + 34, W * 0.11, H * 0.07, seed + 5) + rk(W * 0.74, sandY + 44, W * 0.05, H * 0.035, seed + 8);
  }
  return s;
}
/** Thẻ nền cát nhạt nhìn từ trên (cua nhìn từ trên): cát + vài hạt sỏi + gợn. */
export function sandCard(W, H, { seed = 6, pale = 0.2 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, mix(D.sand, V.cream, pale));
  const rand = rng(seed);
  let rip = "", peb = "";
  for (let i = 0; i < 9; i++) {
    const x = W * rand(), y = H * rand(), w = 80 + rand() * 120;
    rip += P(ribbon([[x - w / 2, y], [x, y - 6], [x + w / 2, y]], 8, 2, 6), mix(D.sandLight, V.cream, pale));
  }
  for (let i = 0; i < 14; i++) peb += ell(W * rand(), H * rand(), 6 + rand() * 9, 4 + rand() * 6, i % 2 ? D.rockLight : D.sandDeep);
  return s + g(rip, "paperCut", ' opacity="0.8"') + g(peb, "paperCut");
}
/** Nền đất rừng nhìn ngang: phía trên thân cây sẫm xa, dưới là đất nâu có lá rụng. gy = mép đất. */
export function forestFloor(W, H, { gy = H * 0.62, seed = 5, dark = false, trunks = true, litter = true } = {}) {
  const sky = dark ? "#C9D2B6" : "#DDE3C8";
  let s = rect(-5, -5, W + 10, gy + 20, sky);
  const rand = rng(seed);
  if (trunks) {
    let tr = "";
    for (let i = 0; i < 4; i++) {
      const x = W * (0.08 + i * 0.28 + (rand() - 0.5) * 0.08), w = W * (0.035 + rand() * 0.03);
      tr += rect(x - w / 2, -10, w, gy + 20, mix(D.trunk, sky, 0.55));
    }
    s += g(tr, "paperFlat");
    // tán xa
    let cn = "";
    for (let i = 0; i < 7; i++) cn += circ(W * (i / 6), -H * 0.02 + rand() * H * 0.08, W * (0.12 + rand() * 0.05), mix(D.forestBack, sky, 0.45));
    s += g(cn, "paperFlat");
  }
  s += g(P(tornBand(-20, W + 20, gy - 6, H + 20, 9, seed + 1), D.soilDeep), "paperFlat");
  s += g(P(tornBand(-20, W + 20, gy + 8, H + 20, 8, seed + 4), D.soil), "paperFlat");
  if (litter) {
    let lv = "";
    for (let i = 0; i < 16; i++) {
      const x = W * rand(), y = gy + 20 + rand() * (H - gy - 30), L = 22 + rand() * 18, a = rand() * 180;
      lv += P(leafPath(x, y, L, L * 0.45, a, "smooth"), [D.litter, D.litterDeep, D.litterRed, D.soilLight][i % 4]);
    }
    s += g(lv, "paperCut");
  }
  return s;
}
/** Sườn núi tuyết: trời lạnh nhạt, sườn trắng chéo, vài cây thông phủ tuyết. */
export function snowSlope(W, H, { seed = 7, trees = 3 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, "#DCE6E8");
  s += g(P(poly([[-10, H * 0.62], [W * 0.55, H * 0.3], [W + 10, H * 0.42], [W + 10, H + 10], [-10, H + 10]]), D.snowShade), "paperFlat");
  s += g(P(poly([[-10, H * 0.72], [W * 0.45, H * 0.5], [W + 10, H * 0.58], [W + 10, H + 10], [-10, H + 10]]), D.snow), "paperE");
  const xs = [0.22, 0.52, 0.78].slice(0, trees), hs = [0.34, 0.42, 0.3];
  xs.forEach((fx, i) => { const base = H * (0.78 + (i % 2) * 0.06); s += pineKH(W * fx, base, H * hs[i], { snow: true, seed: seed + i, col: "#4E6E58", deep: "#3B5646" }); });
  return s;
}
/** Trời đêm chàm có vài sao giấy nhỏ (dơi). */
export function nightSky(W, H, { seed = 9, stars = 9 } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, D.night);
  const rand = rng(seed);
  let st = "";
  for (let i = 0; i < stars; i++) st += circ(W * rand(), H * rand() * 0.7, 3 + rand() * 4, "#E9DDB8");
  return s + g(st, "paperCut", ' opacity="0.8"');
}

// ---------------------------------------------------------------------------
// Lá (thí nghiệm xếp lá, nền rừng)
/**
 * Path một chiếc lá từ gốc (x, y) dài L rộng w, xoay deg. edge: "smooth" (mép trơn), "jagged" (răng cưa), "lobed"
 * (có thuỳ, năm thuỳ nhọn kiểu lá phong), "round" (gần tròn).
 */
export function leafPath(x, y, L, w, deg = 0, edge = "smooth") {
  const rad = (deg * Math.PI) / 180, cs = Math.cos(rad), sn = Math.sin(rad);
  const tf = ([a, b]) => [x + a * cs - b * sn, y + a * sn + b * cs];
  if (edge === "lobed") {
    // năm thuỳ quanh tâm (L*0.5, 0)
    const cx = L * 0.5, pts = [];
    const lobes = [[-90, 1], [-35, 0.88], [35, 0.88], [90, 1], [0, 1.05]].map(([a, k]) => a); // không dùng
    for (let i = 0; i <= 40; i++) {
      const a = -Math.PI + (i / 40) * Math.PI * 2;
      // thuỳ ở các góc 0, ±60°, ±120° (tính theo trục lá), khuyết ở gốc
      const lobe = Math.pow(Math.abs(Math.cos(2.5 * (a))), 3);
      let r = L * 0.5 * (0.55 + 0.45 * lobe);
      if (Math.abs(Math.abs(a) - Math.PI) < 0.5) r *= 0.55;
      const tooth = i % 2 ? 0.94 : 1;
      pts.push(tf([cx + Math.cos(a) * r * tooth, Math.sin(a) * r * tooth * (w / (L * 0.5)) * 0.9]));
    }
    return poly(pts);
  }
  const n = 14, top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let hw = edge === "round" ? w * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), 0.6) : w * Math.pow(Math.sin(Math.PI * t), 0.85) * (1 - 0.25 * t);
    if (edge === "jagged" && i > 0 && i < n) hw *= i % 2 ? 1.12 : 0.86;
    top.push([L * t, -hw / 2]);
    bot.push([L * t, hw / 2]);
  }
  const pts = [...top, ...bot.reverse().slice(1, -1)].map(tf);
  return edge === "jagged" ? poly(pts) : blob(pts);
}
/** Một chiếc lá giấy cắt có gân giữa sáng. */
export function leafCut(x, y, L, w, deg, edge, col, { vein = true, filter = "paperE" } = {}) {
  let s = g(P(leafPath(x, y, L, w, deg, edge), col), filter);
  if (vein) {
    const [ex, ey] = at(x, y, L * (edge === "lobed" ? 0.78 : 0.86), deg);
    s += g(P(ribbon([[x, y], [(x + ex) / 2, (y + ey) / 2], [ex, ey]], Math.max(3, w * 0.07), 1.2, 8), D.leaf.vein), "paperCut", ' opacity="0.85"');
  }
  return s;
}
/** Viền lá vẽ bút chì: vành chì (lá màu than chì, phủ lá giấy trắng nhỏ hơn) – không dùng nét. */
export function leafOutline(x, y, L, w, deg, edge, { paper = D.paper } = {}) {
  const [cx, cy] = at(x, y, L / 2, deg);
  const k = 0.86;
  const ix = cx + (x - cx) * k, iy = cy + (y - cy) * k;
  return g(P(leafPath(x, y, L, w, deg, edge), D.graphite) + P(leafPath(ix, iy, L * k, w * (k - 0.06), deg, edge), paper), null);
}

// ---------------------------------------------------------------------------
// Con vật
/** Ong mật nhìn nghiêng: (x, y) tâm thân, s = 1 dài ~ 90. wings: cánh trong mờ. */
export function bee(x, y, s = 1, { dir = 1, rot = 0 } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${dir * s} ${s})"`;
  let b = "";
  b += P(blob([[-10, -26], [24, -62], [44, -50], [18, -16]]), D.bee.wingDeep, ' opacity="0.9"');
  b += ell(0, 0, 36, 22, D.bee.face);
  for (const dx of [-20, -2, 16]) b += rect(dx - 5, -21, 9, 42, D.bee.deep, ' rx="3"');
  b += circ(40, -2, 16, D.bee.deep);
  b += circ(46, -6, 4, T.than_tre);
  b += P(poly([[-36, -2], [-50, 2], [-36, 6]]), D.bee.deep);
  const wing = P(blob([[-4, -18], [8, -70], [34, -76], [22, -24]]), D.bee.wing, ' opacity="0.92"');
  let legs = "";
  for (const dx of [-10, 6, 22]) legs += P(ribbon([[dx, 16], [dx - 6, 30], [dx - 2, 40]], 5, 3, 4), D.bee.deep);
  return `<g${tf}>${g(legs, "paperCut")}${g(b, "paperE")}${g(wing, "paperCut")}</g>`;
}
/** Cá nhìn nghiêng: (x, y) tâm, s = 1 dài ~ 220. col: { face, deep, light }. */
export function fishSide(x, y, s = 1, { dir = 1, col = D.fish, rot = 0, stripe = false } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${dir * s} ${s})"`;
  let b = "";
  b += P(poly([[-80, 0], [-122, -44], [-110, 0], [-122, 44]]), col.deep); // đuôi
  b += P(blob([[-10, -40], [20, -62], [40, -44]]), col.deep); // vây lưng
  b += P(blob([[96, 0], [60, -40], [0, -50], [-60, -34], [-92, 0], [-60, 32], [0, 46], [60, 36]]), col.face);
  let top = P(blob([[60, 30], [0, 40], [-60, 24], [-40, 10], [40, 14]]), col.light);
  top += P(blob([[48, -30], [56, 6], [44, 30], [36, 0]]), col.deep, ' opacity="0.6"'); // nắp mang
  top += P(blob([[0, 12], [26, 18], [10, 40], [-12, 34]]), col.deep); // vây ngực
  if (stripe) for (const dx of [-30, 0]) top += P(ribbon([[dx, -40], [dx + 4, 0], [dx, 36]], 8, 6, 6), col.deep, ' opacity="0.5"');
  top += circ(70, -10, 8, T.than_tre) + circ(72, -13, 3, T.giay);
  return `<g${tf}>${g(b, "paperE")}${g(top, "paperCut")}</g>`;
}
/**
 * Cá heo nhìn nghiêng: (x, y) tâm, s = 1 dài ~ 420. snout: "mid" (mũi chai), "long" (mõm dài), "short" (mõm ngắn).
 * rot: nghiêng (nhảy). col: D.dolphin | D.dolphinB.
 */
export function dolphin(x, y, s = 1, { dir = 1, rot = 0, snout = "mid", col = D.dolphin } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${dir * s} ${s})"`;
  const sn = snout === "long" ? 60 : snout === "short" ? 18 : 36;
  let b = "";
  b += P(blob([[-170, -6], [-214, -40], [-204, -6], [-214, 30], [-176, 8]]), col.deep); // đuôi
  b += P(blob([[-10, -50], [-30, -100], [-60, -98], [-60, -46]]), col.deep); // vây lưng
  b += P(blob([[150 + sn, 4], [150, -6], [120, -40], [40, -58], [-60, -50], [-150, -20], [-186, -2], [-150, 14], [-60, 40], [40, 48], [120, 30], [150, 12]]), col.face);
  let top = P(blob([[150 + sn - 6, 8], [140, 14], [60, 40], [-40, 34], [-120, 12], [-40, 16], [60, 22], [130, 4]]), col.belly);
  top += P(blob([[30, 20], [70, 30], [30, 70], [6, 58]]), col.deep); // vây ngực
  top += circ(118, -10, 7, T.than_tre) + circ(119, -12, 2.5, T.giay);
  return `<g${tf}>${g(b, "paperE")}${g(top, "paperCut")}</g>`;
}
/** Cá voi xanh xám nhìn nghiêng: (x, y) tâm, s = 1 dài ~ 560. */
export function whale(x, y, s = 1, { dir = 1, rot = 0 } = {}) {
  const c = D.whale, tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${dir * s} ${s})"`;
  let b = "";
  b += P(blob([[-236, -8], [-290, -56], [-276, -10], [-290, 40], [-240, 10]]), c.deep);
  b += P(blob([[-90, -54], [-110, -84], [-130, -78], [-120, -50]]), c.deep);
  b += P(blob([[250, 6], [230, -40], [140, -64], [0, -66], [-140, -44], [-250, -8], [-140, 30], [0, 58], [140, 56], [230, 34]]), c.face);
  let top = P(blob([[230, 34], [140, 52], [0, 54], [-120, 30], [0, 34], [150, 30]]), c.belly);
  for (let i = 0; i < 4; i++) top += P(ribbon([[200 - i * 40, 40 - i * 2], [120 - i * 40, 46 - i * 2]], 4, 2, 4), c.deep, ' opacity="0.5"');
  top += P(blob([[90, 36], [130, 46], [70, 104], [52, 88]]), c.deep);
  top += circ(180, -4, 8, T.than_tre);
  return `<g${tf}>${g(b, "paperE")}${g(top, "paperCut")}</g>`;
}
/** Ốc sên nhìn nghiêng: (x, gy) chạm đất, s = 1 dài ~ 190. */
export function snailSide(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir), c = D.snail;
  let body = P(blob([L.pt(-90, 0), L.pt(-70, -24), L.pt(40, -30), L.pt(80, -46), L.pt(100, -30), L.pt(96, 0)]), c.body);
  body += P(ribbon([L.pt(80, -40), L.pt(96, -76)], 7 * s, 4 * s, 4), c.bodyDeep) + P(ribbon([L.pt(90, -38), L.pt(116, -66)], 7 * s, 4 * s, 4), c.bodyDeep);
  body += circ(L.X(96), L.Y(-77), 6 * s, c.bodyDeep) + circ(L.X(117), L.Y(-67), 6 * s, c.bodyDeep);
  let shell = circ(L.X(-10), L.Y(-74), 64 * s, c.shellDeep);
  shell += circ(L.X(-4), L.Y(-78), 54 * s, c.shell) + circ(L.X(2), L.Y(-82), 36 * s, c.shellDeep) + circ(L.X(6), L.Y(-84), 26 * s, c.shellLight) + circ(L.X(9), L.Y(-86), 12 * s, c.shellDeep);
  return g(body, "paperE") + g(shell, "paperE");
}
/** Sao biển nhìn từ trên: (x, y) tâm, r bán kính đầu cánh. */
export function starfishTop(x, y, r, { rot = -18, col = D.star } = {}) {
  const pts = (rr, k) => {
    const out = [];
    for (let i = 0; i < 10; i++) { const a = ((rot + i * 36 - 90) * Math.PI) / 180, R = i % 2 ? rr * k : rr; out.push([x + Math.cos(a) * R, y + Math.sin(a) * R]); }
    return out;
  };
  let s = g(P(blob(pts(r, 0.42)), col.deep), "paperE") + g(P(blob(pts(r * 0.88, 0.4)), col.face), "paperFlat");
  let dots = "";
  for (let i = 0; i < 5; i++) for (let j = 1; j <= 3; j++) { const a = ((rot + i * 72 - 90) * Math.PI) / 180; dots += circ(x + Math.cos(a) * r * j * 0.22, y + Math.sin(a) * r * j * 0.22, r * 0.045, col.light); }
  return s + g(dots, "paperCut");
}
/** Thằn lằn nhìn nghiêng trên đất/đá: (x, gy), s = 1 dài ~ 340 kể cả đuôi. */
export function lizard(x, gy, s = 1, { dir = 1 } = {}) {
  const L = mk(x, gy, s, dir), c = D.lizard;
  let legs = "";
  for (const [lx, back] of [[-40, 1], [60, 0]]) legs += P(ribbon([L.pt(lx, -20), L.pt(lx + (back ? -20 : 18), -6), L.pt(lx + (back ? -30 : 26), 0)], 16 * s, 9 * s, 6), c.deep);
  let body = P(ribbon([L.pt(-60, -18), L.pt(-120, -10), L.pt(-170, 0), L.pt(-205, -4)], 30 * s, 4 * s, 16), c.deep);
  body += P(blob([L.pt(-70, -16), L.pt(-40, -50), L.pt(40, -56), L.pt(90, -50), L.pt(118, -46), L.pt(156, -30), L.pt(128, -12), L.pt(60, -10), L.pt(-40, -8)]), c.face);
  let top = "";
  for (let i = 0; i < 6; i++) top += circ(L.X(-40 + i * 24), L.Y(-34 + (i % 2) * 6), 6 * s, c.light);
  for (const [lx, back] of [[-20, 1], [80, 0]]) top += P(ribbon([L.pt(lx, -16), L.pt(lx + (back ? -24 : 22), -4), L.pt(lx + (back ? -36 : 32), 0)], 18 * s, 10 * s, 6), c.face);
  top += circ(L.X(124), L.Y(-28), 5 * s, T.than_tre);
  return g(legs, "paperFlat") + g(body, "paperE") + g(top, "paperCut");
}
/** Dơi bay nhìn từ trước (bộ của chủ đề Âm thanh), miệng khép. (x, y) tâm thân. */
export const batFly = (x, y, s = 1, o = {}) => batAM(x, y, s, { mouth: "closed", ...o }).svg;
/**
 * Dơi treo ngược ngủ trên cành: (x, top) điểm móng bám cành, s = 1 dài ~ 200. baby: dơi con bám ngực mẹ.
 * wrap: cánh khép quanh mình.
 */
export function batHang(x, top, s = 1, { baby = false, wrapCol = null } = {}) {
  const c = D.bat, L = mk(x, top, s, 1);
  let s0 = P(ribbon([L.pt(-8, 0), L.pt(-6, 22)], 6 * s, 5 * s, 4), c.deep) + P(ribbon([L.pt(8, 0), L.pt(6, 22)], 6 * s, 5 * s, 4), c.deep);
  // thân bọc cánh: giọt nước lộn ngược (đầu ở dưới)
  const wrap = P(blob([L.pt(0, 16), L.pt(46, 40), L.pt(60, 110), L.pt(40, 170), L.pt(0, 186), L.pt(-40, 170), L.pt(-60, 110), L.pt(-46, 40)]), wrapCol ?? c.wing);
  let fold = P(ribbon([L.pt(-30, 40), L.pt(-34, 110), L.pt(-18, 168)], 8 * s, 4 * s, 8), c.wingDeep) + P(ribbon([L.pt(30, 40), L.pt(34, 110), L.pt(18, 168)], 8 * s, 4 * s, 8), c.wingDeep);
  let head = circ(L.X(0), L.Y(196), 30 * s, c.face);
  head += P(poly([L.pt(-26, 206), L.pt(-34, 246), L.pt(-8, 218)]), c.face) + P(poly([L.pt(26, 206), L.pt(34, 246), L.pt(8, 218)]), c.face);
  head += P(poly([L.pt(-24, 212), L.pt(-28, 236), L.pt(-12, 218)]), c.ear) + P(poly([L.pt(24, 212), L.pt(28, 236), L.pt(12, 218)]), c.ear);
  head += eye(L.X(-11), L.Y(190), 4.5 * s, { closed: true }) + eye(L.X(11), L.Y(190), 4.5 * s, { closed: true });
  let out = g(s0, "paperCut") + g(wrap, "paperE") + g(fold, "paperCut", ' opacity="0.8"') + g(head, "paperFlat");
  if (baby) {
    let b = P(blob([L.pt(-4, 92), L.pt(22, 98), L.pt(30, 130), L.pt(20, 156), L.pt(-4, 160), L.pt(-24, 150), L.pt(-28, 120), L.pt(-20, 98)]), "#C2AE9E");
    b += circ(L.X(0), L.Y(164), 15 * s, "#C2AE9E");
    b += P(poly([L.pt(-12, 170), L.pt(-16, 188), L.pt(-4, 174)]), c.ear) + P(poly([L.pt(12, 170), L.pt(16, 188), L.pt(4, 174)]), c.ear);
    out += g(b, "paperE");
  }
  return out;
}
/** Chim sẻ (chim nhỏ của bộ Bảo vệ thiên nhiên, màu sẻ nâu xám). */
export const sparrow = (x, y, s = 1, o = {}) => songbird(x, y, s, { body: D.sparrow.body, deep: D.sparrow.deep, breast: D.sparrow.breast, ...o });
/** Ếch ngồi (bộ Ánh sáng): trả chuỗi SVG. dir = -1 quay trái (mặc định gốc). */
export const frogA = (x, y, s = 1, dir = 1) => frogAS(x, y, s, -dir).svg;
/** Thỏ (bộ Âm thanh): trả chuỗi SVG. */
export const rabbitA = (x, y, s = 1, o = {}) => rabbitAM(x, y, s, o).svg;
/** Sư tử: mèo màu lông vàng, bờm nâu quanh đầu, chỏm đuôi sẫm. s như cat() (s = 1 ≈ cao 290). */
export function lion(x, y, s = 1, { dir = 1 } = {}) {
  const L = mk(x, y, s, dir), c = D.lion;
  let mane = "";
  const rand = rng(11);
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = (i % 2 ? 92 : 78) + rand() * 8; pts.push(L.pt(150 + Math.cos(a) * r, -196 + Math.sin(a) * r * 1.05)); }
  mane = g(P(poly(pts), c.maneDeep), "paperE") + g(P(blob(pts.map(([px, py]) => [L.X(150) + (px - L.X(150)) * 0.86, L.Y(-196) + (py - L.Y(-196)) * 0.86])), c.mane), "paperFlat");
  const body = cat(x, y, s, { dir, col: { face: c.face, deep: c.deep, light: c.light, dark: c.face } });
  const tuft = g(circ(L.X(-164), L.Y(-282), 16 * s, c.maneDeep), "paperCut");
  // cat() vẽ thân trước cổ+đầu; bờm phải nằm dưới đầu: chèn bờm trước toàn bộ mèo, thân che phần sau bờm
  return mane + body + tuft;
}
/** Mèo rừng: mèo xám vằn đứng nhìn nghiêng. */
export const wildcat = (x, y, s = 1, o = {}) => cat(x, y, s, { col: { face: "#9A8E7E", deep: "#776B5C", light: "#D3C7B4", dark: "#4E463D" }, ...o });
/** Chim cánh cụt bơi dưới nước (nghiêng, thân thuôn): (x, y) tâm, s = 1 dài ~ 260. */
export function penguinSwim(x, y, s = 1, { dir = 1, rot = -8 } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${dir * s} ${s})"`;
  let b = P(blob([[130, 0], [100, -26], [0, -44], [-100, -30], [-134, -6], [-100, 22], [0, 40], [100, 24]]), "#22262B");
  let top = P(blob([[104, 12], [40, 34], [-60, 28], [-110, 6], [-40, 10], [60, 8]]), "#F6F1E6");
  top += P(blob([[10, -10], [-20, -4], [-110, 38], [-90, 44], [-10, 14]]), "#2E3339"); // cánh vây
  top += P(poly([[128, -4], [158, 2], [128, 8]]), "#D9A441");
  top += circ(104, -12, 5, T.giay) + circ(105, -12, 2.5, T.than_tre);
  top += P(poly([[-130, 0], [-150, -12], [-150, 12]]), "#D9A441"); // chân
  return `<g${tf}>${g(b, "paperE")}${g(top, "paperCut")}</g>`;
}
/** Bọ cánh cứng nhìn từ trên, thấy rõ sáu chân: (x, y) tâm, s = 1 dài ~ 200. */
export function beetleTop(x, y, s = 1, { rot = -90, col = D.beetle } = {}) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot + 90)}) scale(${s})"`;
  let legs = "";
  for (const side of [-1, 1]) {
    for (const [ly, a, b] of [[-30, -50, -80], [0, 0, 10], [26, 40, 80]]) {
      legs += P(ribbon([[side * 30, ly], [side * 70, ly + a * 0.4], [side * 92, ly + b * 0.6]], 9, 5, 6), col.leg);
    }
    legs += P(ribbon([[side * 12, -76], [side * 28, -110], [side * 38, -130]], 5, 3, 6), col.leg); // râu
  }
  let body = P(blob([[0, -40], [40, -24], [48, 20], [36, 70], [0, 90], [-36, 70], [-48, 20], [-40, -24]]), col.face);
  body += P(blob([[0, -78], [28, -66], [34, -40], [0, -34], [-34, -40], [-28, -66]]), col.deep);
  body += P(blob([[-24, -92], [24, -92], [20, -74], [-20, -74]]), col.leg);
  let top = rect(-2, -34, 4, 120, col.deep) + P(blob([[-30, -16], [-14, -20], [-16, 40], [-28, 30]]), col.light, ' opacity="0.7"');
  return `<g${tf}>${g(legs, "paperCut")}${g(body, "paperE")}${g(top, "paperCut")}</g>`;
}

// ---------------------------------------------------------------------------
// Cua nhìn từ trên (lột xác)
/**
 * Cua nhìn từ trên: (x, y) tâm mai, s = 1 rộng mai ~ 220 (cả chân ~ 480).
 * state: "fit" (mai vừa) · "tight" (thân mềm hồng phình ra mép mai) · "split" (mai nứt sáng ngang phía sau) · "out" (cua
 * nhạt mềm đang lùi ra khỏi vỏ cũ nứt; vẽ cả vỏ) · "big" (cua to sẫm hơn) · "soft" (cua nhạt mềm) · "bulge" (mai phồng
 * căng hai bên) · "few" (chỉ còn vài chân ngắn, gốc chân tròn, không vết thương) · "shell" (vỏ cũ rỗng: nhạt, không mắt).
 */
export function crab(x, y, s = 1, { state = "fit", rot = 0 } = {}) {
  if (state === "out") {
    // vỏ cũ phía trước (trên), cua mềm lùi ra phía sau (dưới), hơi chồng lên
    return crab(x, y + 110 * s, s * 0.96, { state: "soft", rot }) + crabShell(x, y - 50 * s, s, { rot, split: true });
  }
  const col = state === "big" ? D.crabBig : state === "soft" ? D.crabSoft : state === "shell" ? D.crabShell : D.crab;
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${s})"`;
  const cw = state === "bulge" ? 150 : 110, ch = state === "bulge" ? 76 : 80;
  let legs = "";
  const legIdx = state === "few" ? [[1, 0], [-1, 2], [1, 3]] : [[-1, 0], [-1, 1], [-1, 2], [-1, 3], [1, 0], [1, 1], [1, 2], [1, 3]];
  for (const [side, i] of legIdx) {
    const ly = -18 + i * 26, k = state === "few" ? 0.6 : 1;
    const p0 = [side * (cw * 0.82), ly], p1 = [side * (cw + 70 * k), ly - 30 + i * 8], p2 = [side * (cw + 110 * k), ly + 20 + i * 14];
    legs += P(ribbon([p0, p1], 22, 16, 6), col.deep) + P(ribbon([p1, p2], 16, 6, 6), col.deep);
    legs += circ(p1[0], p1[1], 10, col.deep);
  }
  if (state === "few") for (const [side, i] of [[-1, 0], [-1, 1], [-1, 3], [1, 1], [1, 2]]) legs += circ(side * (cw * 0.86), -18 + i * 26, 9, col.deep); // gốc chân tròn
  // càng
  let claws = "";
  for (const side of [-1, 1]) {
    const a = [side * 60, -60], b = [side * 110, -110], c2 = [side * 96, -160];
    claws += P(ribbon([a, b], 26, 22, 6), col.deep);
    claws += P(blob([[b[0] - side * 10, b[1] + 8], [b[0] + side * 34, b[1] - 10], [c2[0] + side * 30, c2[1] - 14], [c2[0] - side * 4, c2[1] - 24], [c2[0] - side * 26, c2[1] + 10], [b[0] - side * 24, b[1] - 8]]), col.face);
    claws += P(blob([[c2[0] - side * 4, c2[1] - 20], [c2[0] - side * 40, c2[1] - 6], [c2[0] - side * 36, c2[1] + 10], [c2[0] - side * 10, c2[1] + 4]]), col.deep);
  }
  let body = "";
  if (state === "tight") body += P(blob([[-cw - 18, -6], [-cw * 0.6, -ch - 12], [cw * 0.6, -ch - 12], [cw + 18, -6], [cw * 0.7, ch + 14], [-cw * 0.7, ch + 14]]), D.crabPink);
  body += P(blob([[-cw, -10], [-cw * 0.75, -ch * 0.85], [0, -ch], [cw * 0.75, -ch * 0.85], [cw, -10], [cw * 0.7, ch * 0.75], [0, ch], [-cw * 0.7, ch * 0.75]]), col.face);
  let top = P(blob([[-cw * 0.55, -ch * 0.55], [0, -ch * 0.75], [cw * 0.55, -ch * 0.55], [cw * 0.3, -ch * 0.2], [-cw * 0.3, -ch * 0.2]]), col.light, ' opacity="0.8"');
  top += P(blob([[-cw * 0.35, ch * 0.05], [0, -ch * 0.08], [cw * 0.35, ch * 0.05], [0, ch * 0.45]]), col.deep, ' opacity="0.45"');
  if (state === "split") top += P(ribbon([[-cw * 0.78, ch * 0.42], [0, ch * 0.62], [cw * 0.78, ch * 0.42]], 9, 7, 10), "#FBEFD8");
  let eyes = "";
  if (state !== "shell") for (const side of [-1, 1]) eyes += rect(side * 26 - 5, -ch - 22, 10, 26, col.deep, ' rx="5"') + circ(side * 26, -ch - 24, 10, T.than_tre) + circ(side * 26 + 3, -ch - 27, 3.5, T.giay);
  return `<g${tf}>${g(legs, "paperFlat")}${g(claws, "paperE")}${g(body, "paperE")}${g(top + eyes, "paperCut")}</g>`;
}
/** Vỏ cua cũ rỗng: cùng dáng, nhạt, không mắt. split: có đường nứt ở phía sau. */
export function crabShell(x, y, s = 1, { rot = 0, split = false } = {}) {
  return `<g opacity="0.9">${crab(x, y, s, { state: "shell", rot })}</g>` + (split ? `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)}) scale(${s})">${g(P(ribbon([[-86, 34], [0, 52], [86, 34]], 10, 8, 10), "#FBEFD8"), "paperCut")}</g>` : "");
}

// ---------------------------------------------------------------------------
// Cây, nấm
/** Nấm mũ nâu: (x, gy) gốc, h cao. */
export function mushroom(x, gy, h, { lean = 0, capW = 1 } = {}) {
  const w = h * 0.9 * capW;
  let st = P(ribbon([[x, gy], [x + lean * 0.5, gy - h * 0.4], [x + lean, gy - h * 0.72]], h * 0.2, h * 0.16, 8), D.stem);
  st += P(ribbon([[x + h * 0.04, gy], [x + lean * 0.5 + h * 0.04, gy - h * 0.4]], h * 0.06, h * 0.04, 6), D.stemDeep, ' opacity="0.6"');
  const cx = x + lean, cy = gy - h * 0.7;
  let cap = P(`M${r2(cx - w / 2)} ${r2(cy)} Q${r2(cx - w / 2)} ${r2(cy - h * 0.42)} ${r2(cx)} ${r2(cy - h * 0.44)} Q${r2(cx + w / 2)} ${r2(cy - h * 0.42)} ${r2(cx + w / 2)} ${r2(cy)} Z`, D.cap);
  cap += ell(cx, cy, w / 2, h * 0.06, D.capDeep);
  let hi = P(`M${r2(cx - w * 0.3)} ${r2(cy - h * 0.12)} Q${r2(cx - w * 0.22)} ${r2(cy - h * 0.34)} ${r2(cx)} ${r2(cy - h * 0.36)} Q${r2(cx - w * 0.1)} ${r2(cy - h * 0.26)} ${r2(cx - w * 0.3)} ${r2(cy - h * 0.12)} Z`, D.capLight);
  return g(st, "paperFlat") + g(cap, "paperE") + g(hi, "paperCut", ' opacity="0.8"');
}
/**
 * Một lá dương xỉ (frond) xẻ lông chim: từ gốc (x, y) dài Lh, hướng deg (−90 = thẳng lên), cong bend.
 * under: mặt dưới (nhạt hơn) · spores: hai hàng chấm nâu trên các thuỳ · curl: đầu lá cuộn tròn (lá non).
 */
export function frond(x, y, Lh, deg = -90, { bend = 0.18, col = D.fern, deep = D.fernDeep, under = false, spores = false, n = 11, curl = false, wid = 1 } = {}) {
  const tip = at(x, y, Lh, deg), mid = at(x, y, Lh * 0.5, deg + bend * 60);
  const line = sampleCurve([[x, y], mid, tip], { per: 24 });
  let rach = P(ribbon([[x, y], mid, tip], Lh * 0.022 + 3, 2, 14), deep);
  let pin = "", dots = "";
  const face = under ? D.fernUnder : col;
  const m = line.length - 1;
  for (let i = 2; i < m - (curl ? 4 : 1); i += Math.max(1, Math.floor(m / n))) {
    const [px, py] = line[i], [qx, qy] = line[Math.min(m, i + 1)];
    const ang = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
    const t = i / m, len = Lh * 0.26 * wid * Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.08)) * (1 - t * 0.35);
    for (const side of [-1, 1]) {
      const a = ang + side * 62;
      pin += P(leafPath(px, py, len, len * 0.32, a, "smooth"), face);
      if (spores) for (let k = 1; k <= 3; k++) {
        const [dx, dy] = at(px, py, len * (0.2 + k * 0.2), a);
        const [ox, oy] = at(0, 0, len * 0.08, a + 90);
        dots += circ(dx + ox, dy + oy, Math.max(2.4, len * 0.05), D.spore) + circ(dx - ox, dy - oy, Math.max(2.4, len * 0.05), D.spore);
      }
    }
  }
  let curlS = "";
  if (curl) { const [cx, cy] = line[m - 2]; curlS = circ(cx, cy, Lh * 0.05, deep) + circ(cx, cy, Lh * 0.032, col); }
  return g(pin, under ? "paperE" : "paperFlat") + g(rach + curlS, "paperCut") + (dots ? g(dots, "paperCut") : "");
}
/**
 * Bụi dương xỉ: (x, gy) gốc, h cao. flip: một lá lật ngửa phía trước thấy mặt dưới có chấm bào tử.
 * roots: vẽ phần rễ dưới đất (gy là mặt đất) · shoot: một chồi non nhỏ mọc từ rễ bên phải.
 * big: một lá to phóng ra phía trước.
 */
export function fern(x, gy, h, { seed = 4, flip = false, roots = false, shoot = false, big = false, n = 7, sporesAll = false } = {}) {
  const rand = rng(seed);
  let s = "";
  if (roots) {
    let r = "";
    for (let i = 0; i < 9; i++) {
      const a = 90 + (i - 4) * 16 + (rand() - 0.5) * 10, L = h * (0.36 + rand() * 0.2);
      const [ex, ey] = at(x, gy + 10, L, a), [mx, my] = at(x, gy + 10, L * 0.5, a + (rand() - 0.5) * 20);
      r += P(ribbon([[x, gy + 6], [mx, my], [ex, ey]], 13, 3, 8), "#E3D2AE");
    }
    // thân rễ bò ngang
    r += P(ribbon([[x - h * 0.08, gy + 22], [x + h * 0.3, gy + 34], [x + h * 0.64, gy + 26]], 18, 12, 10), D.soilLight);
    s += g(r, "paperFlat");
    if (shoot) {
      const sx = x + h * 0.64;
      s += frond(sx, gy + 4, h * 0.36, -100, { n: 6, curl: true, bend: 0.4, col: D.fernLight }) + frond(sx + 10, gy + 4, h * 0.26, -66, { n: 5, col: D.fernLight });
      s += g(P(ribbon([[sx, gy + 26], [sx + 6, gy + 4]], 10, 8, 4), D.fernDeep), "paperCut");
    }
  }
  const angs = [];
  for (let i = 0; i < n; i++) angs.push(-90 + (i - (n - 1) / 2) * (110 / Math.max(1, n - 1)) + (rand() - 0.5) * 8);
  // lá sau trước, lá giữa sau cùng
  angs.sort((a, b) => Math.abs(b + 90) - Math.abs(a + 90));
  for (const a of angs) {
    const L = h * (0.75 + rand() * 0.25) * (1 - Math.abs(a + 90) / 260);
    s += frond(x, gy, L, a, { bend: (a + 90) / 160, col: Math.abs(a + 90) > 30 ? D.fern : D.fernLight, spores: sporesAll });
  }
  if (big) s += frond(x + h * 0.04, gy - h * 0.04, h * 1.05, -60, { bend: 0.35, wid: 1.25, n: 12 });
  if (flip) s += frond(x + h * 0.05, gy - h * 0.06, h * 0.82, -28, { bend: -0.25, under: true, spores: true, n: 10, wid: 1.15 });
  return s;
}

// ---------------------------------------------------------------------------
// Chùm con vật (nhóm lồng nhau = số con ít dần). ANIMALS[tên](cx, gy, h): con vật đứng trên gy, cao khoảng h.
export const ANIMALS = {
  cat: (cx, gy, h) => cat(cx - h * 0.1, gy, h / 290),
  housecat: (cx, gy, h) => cat(cx - h * 0.1, gy, h / 290),
  wildcat: (cx, gy, h) => wildcat(cx - h * 0.1, gy, h / 290),
  lion: (cx, gy, h) => lion(cx - h * 0.18, gy, h / 300),
  cow: (cx, gy, h) => cow(cx - h * 0.15, gy, h / 300),
  elephant: (cx, gy, h) => elephant(cx, gy, h / 330),
  mouse: (cx, gy, h) => mouse(cx, gy, h / 150, { dir: 1, tailLen: 90 }),
  rabbit: (cx, gy, h) => rabbitA(cx, gy, h / 210),
  bat: (cx, gy, h) => batFly(cx, gy - h * 0.55, h / 260),
  batHang: (cx, gy, h) => g(P(ribbon([[cx - h * 0.5, gy - h], [cx + h * 0.5, gy - h - 6]], 16, 12, 6), V.bark), "paperFlat") + batHang(cx, gy - h, h / 250),
  sparrow: (cx, gy, h) => sparrow(cx, gy, h / 110),
  bird: (cx, gy, h) => sparrow(cx, gy, h / 110),
  owl: (cx, gy, h) => owl(cx, gy, h / 260),
  duck: (cx, gy, h) => duck(cx - h * 0.1, gy, h / 300),
  fish: (cx, gy, h) => fishSide(cx, gy - h * 0.5, h / 105),
  dolphin: (cx, gy, h) => dolphin(cx, gy - h * 0.5, h / 120, { rot: -8 }),
  whale: (cx, gy, h) => whale(cx, gy - h * 0.5, h / 130),
  frog: (cx, gy, h) => frogA(cx, gy, h / 260),
  lizard: (cx, gy, h) => lizard(cx + h * 0.4, gy, h / 110),
  snail: (cx, gy, h) => snailSide(cx, gy, h / 140),
  bee: (cx, gy, h) => bee(cx, gy - h * 0.5, h / 90),
  starfish: (cx, gy, h) => starfishTop(cx, gy - h * 0.5, h * 0.5),
};
/** Khung bao của ANIMALS[tên] khi h = 400: [rộng, cao, lệch tâm x / h, lệch đáy / h] (đo bằng sharp trim, 05/12). */
export const NORM = {
  cat: [594, 404, -0.045, 0.013], housecat: [594, 404, -0.045, 0.013], wildcat: [594, 404, -0.045, 0.013],
  lion: [585, 403, -0.11, 0.013], cow: [704, 504, -0.003, 0.018], elephant: [603, 403, 0.107, 0.02],
  mouse: [691, 241, -0.115, 0.028], rabbit: [420, 620, 0.02, 0.045], bat: [692, 262, 0, -0.27],
  batHang: [402, 405, 0, -0.018], sparrow: [551, 328, -0.072, 0.055], bird: [551, 328, -0.072, 0.055],
  owl: [251, 495, -0.01, 0.155], duck: [430, 318, 0.003, 0.02], fish: [831, 413, -0.122, -0.06],
  dolphin: [1345, 555, -0.14, 0.065], whale: [1667, 591, -0.158, 0.318], frog: [467, 275, 0.007, 0.035],
  lizard: [1315, 226, 0.178, 0.055], snail: [644, 405, 0.075, 0.025], bee: [470, 537, 0.035, -0.048],
  starfish: [363, 382, -0.045, -0.022],
};
/** Vẽ con vật vừa khung bw × bh, tâm ngang cx, đáy gy (k: hệ số cỡ thêm). */
export function fitAnimal(nm, cx, gy, bw, bh, k = 1, { center = false } = {}) {
  const [w, h, dx, db] = NORM[nm];
  const hh = 400 * Math.min(bw / w, bh / h) * k;
  const bottom = center ? gy + (h * hh) / 800 : gy; // center: gy là tâm dọc của con vật
  return ANIMALS[nm](cx - dx * hh, bottom - db * hh, hh);
}
/**
 * Chùm con vật trên thẻ kem (không vòng tròn, không nhãn): names xếp thành 1–3 hàng, mỗi con vừa một ô bằng nhau
 * (size[tên] chỉnh riêng). Trả nội dung (chưa bọc doc).
 */
export function animalCluster(W, H, names, { size = {}, seed = 3, ground = true, rows = null, pad = 0.05, fill = 0.86 } = {}) {
  const n = names.length;
  const nr = rows ?? (n <= 3 ? 1 : n <= 6 ? 2 : 3);
  const per = Math.ceil(n / nr);
  let s = "";
  if (ground) s += g(P(tornBand(-20, W + 20, H * 0.92, H + 20, 6, seed), V.creamDeep), "paperFlat");
  const rowH = (H * (1 - pad * 2)) / nr;
  names.forEach((nm, i) => {
    const r = Math.floor(i / per), c = i % per, inRow = Math.min(per, n - r * per);
    const cw = (W * (1 - pad * 2)) / inRow;
    const cx = W * pad + cw * (c + 0.5);
    const cy = H * pad + rowH * (r + 0.5);
    s += fitAnimal(nm, cx, cy, cw * fill, rowH * fill * 0.92, size[nm] ?? 1, { center: true });
  });
  return s;
}

// ---------------------------------------------------------------------------
// Mẫu A của chủ đề
/** Hàng ô tròn, mỗi ô một đặc điểm: lông mao vằn · lông vũ xanh · lá có gân · bọ cánh cứng sáu chân. */
export function featureRing(W, H, { items = ["fur", "feather", "leaf", "beetle"], bg = V.cream } = {}) {
  const n = items.length, r = Math.min(W / (n * 2.12), H * 0.42);
  let s = "";
  items.forEach((it, i) => {
    const cx = (W * (i + 0.5)) / n, cy = H * 0.5, id = uid("fr");
    s += g(circ(cx, cy, r + 12, T.giay_lom), "paperLift");
    s += `<defs><clipPath id="${id}"><circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"/></clipPath></defs><g clip-path="url(#${id})">`;
    s += rect(cx - r, cy - r, r * 2, r * 2, T.giay);
    if (it === "fur") {
      s += rect(cx - r, cy - r, r * 2, r * 2, D.fur.face);
      let st = "";
      for (let k = -3; k <= 3; k++) st += P(ribbon([[cx + k * r * 0.32 - r * 0.2, cy - r * 1.1], [cx + k * r * 0.32 + r * 0.08, cy], [cx + k * r * 0.32 - r * 0.1, cy + r * 1.1]], r * 0.12, r * 0.04, 10), D.fur.stripe);
      let hair = "";
      const rand = rng(5 + i);
      for (let k = 0; k < 40; k++) { const x0 = cx + (rand() - 0.5) * 2 * r, y0 = cy + (rand() - 0.5) * 2 * r; hair += P(ribbon([[x0, y0], [x0 + 6, y0 + 22]], 4, 1, 4), "#EDB477"); }
      s += g(st, "paperFlat") + g(hair, "paperCut", ' opacity="0.6"');
    } else if (it === "feather") s += feather(cx, cy, r * 1.7, { rot: -35, col: D.feather.col, deep: D.feather.deep, light: D.feather.light });
    else if (it === "leaf") s += leafCut(cx - r * 0.75, cy + r * 0.55, r * 1.6, r * 0.8, -36, "smooth", D.leaf.a) + sideVeins(cx - r * 0.75, cy + r * 0.55, r * 1.6, r * 0.8, -36);
    else if (it === "beetle") s += beetleTop(cx, cy + r * 0.04, r / 145, { rot: -90 });
    s += `</g>`;
  });
  return s;
}
/** Gân phụ của lá (dải sáng mảnh hai bên gân giữa). */
function sideVeins(x, y, L, w, deg) {
  let v = "";
  for (let i = 1; i <= 5; i++) {
    const t = i / 6.4, [px, py] = at(x, y, L * t, deg);
    for (const side of [-1, 1]) { const [ex, ey] = at(px, py, w * 0.36 * Math.sin(Math.PI * t) + 8, deg + side * 55); v += P(ribbon([[px, py], [ex, ey]], 3.2, 1, 4), D.leaf.vein); }
  }
  return g(v, "paperCut", ' opacity="0.8"');
}
/** Góc rừng ba giới: cáo trên lá khô (trái) · cây non và dương xỉ (giữa) · khúc gỗ đổ có ba nấm (phải). */
export function threeKingdoms(W, H, { gy = H * 0.8 } = {}) {
  let s = forestFloor(W, H, { gy, seed: 8 });
  // khúc gỗ đổ bên phải
  const lx0 = W * 0.64, lx1 = W * 0.98, ly = gy + H * 0.02;
  s += g(P(blob([[lx0, ly - 46], [lx1, ly - 58], [lx1 + 10, ly + 4], [lx0, ly + 10]]), D.trunkDeep), "paperE");
  s += g(P(blob([[lx0 + 10, ly - 40], [lx1 - 10, ly - 52], [lx1 - 6, ly - 20], [lx0 + 10, ly - 12]]), D.trunk), "paperFlat");
  s += g(ell(lx0 + 4, ly - 18, 24, 30, D.soilLight) + ell(lx0 + 4, ly - 18, 14, 18, D.litter), "paperCut");
  s += mushroom(lx0 + 90, ly - 40, 120, { lean: -6 }) + mushroom(lx0 + 170, ly - 46, 160, { lean: 4 }) + mushroom(lx0 + 245, ly - 50, 95, { lean: 8 });
  // cây non + dương xỉ ở giữa
  s += fern(W * 0.42, gy + 8, H * 0.36, { seed: 3, n: 7 });
  s += sapling(W * 0.5, gy + 6, H * 0.6);
  // cáo trên lá khô bên trái
  let lv = "";
  const rand = rng(14);
  for (let i = 0; i < 12; i++) lv += P(leafPath(W * 0.04 + rand() * W * 0.3, gy + 6 + rand() * 30, 30, 14, rand() * 180, "smooth"), [D.litter, D.litterRed, D.litterDeep][i % 3]);
  s += g(lv, "paperCut");
  s += fox(W * 0.18, gy + 16, 0.62, { dir: 1 });
  return s;
}
/**
 * Dơi, chim sẻ, ong (khung tròn "Dừng lại nghĩ", nền trời nhạt). mode: "yes" (cùng một cành) · "no" (ba chỗ riêng, mỗi
 * con trên một mảnh giấy nền màu khác) · "two" (dơi và chim chung cành, ong bay riêng ở góc kia).
 */
export function flyersTrio(W, H, mode = "yes") {
  return roundWin(W, H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, "#DCE6E3");
    if (mode === "no") {
      const cols = ["#E7D6AE", "#CFE0D6", "#E8CFC2"];
      const spots = [[cx - r * 0.5, cy - r * 0.3], [cx + r * 0.5, cy - r * 0.3], [cx, cy + r * 0.42]];
      spots.forEach(([px, py], i) => { s += g(circ(px, py, r * 0.36, cols[i]), "paperLift"); });
      s += batHang(spots[0][0], spots[0][1] - r * 0.3, r / 380);
      s += sparrow(spots[1][0] - r * 0.02, spots[1][1] + r * 0.2, r / 260);
      s += bee(spots[2][0], spots[2][1], r / 170);
      return s;
    }
    const by = cy - r * 0.12;
    s += twig(cx - r * 1.1, by + 10, cx + (mode === "two" ? r * 0.35 : r * 1.1), by - 6, { w: 26, leaves: 3, seed: 4 });
    s += batHang(cx - r * 0.45, by, r / 300);
    s += sparrow(cx + r * 0.02, by - 2, r / 230);
    if (mode === "yes") s += bee(cx + r * 0.6, by - r * 0.1, r / 170, { rot: 0 });
    else s += bee(cx + r * 0.42, cy + r * 0.5, r / 160, { rot: -10 });
    return s;
  });
}
/**
 * Bàn thí nghiệm xếp lá (nhìn từ trên): hai tờ giấy trắng trên mặt bàn gỗ sáng.
 * o.left / o.right: { piles: [[ids], [ids]] } hai đống lá · { outlines: [[ids],[ids]] } viền bút chì hai cụm · { blank }
 *   · { faceDown } (tờ úp, không thấy gì). o.loose: id lá rải trên bàn · o.aside: id lá cất gọn một chồng · o.pencil.
 */
export const LEAVES = {
  A: { L: 150, w: 82, edge: "smooth", col: D.leaf.a }, // to, tròn trơn
  B: { L: 176, w: 46, edge: "smooth", col: D.leaf.b }, // to, dài trơn
  C: { L: 84, w: 62, edge: "round", col: D.leaf.c }, // nhỏ, tròn
  D: { L: 92, w: 36, edge: "smooth", col: D.leaf.d }, // nhỏ, dài
  E: { L: 156, w: 74, edge: "jagged", col: D.leaf.d }, // to, răng cưa
  F: { L: 150, w: 140, edge: "lobed", col: D.leaf.a }, // to, có thuỳ
  G: { L: 88, w: 44, edge: "jagged", col: D.leaf.b }, // nhỏ, răng cưa
  H: { L: 84, w: 78, edge: "lobed", col: D.leaf.c }, // nhỏ, có thuỳ
};
export function twoSorts(W, H, o = {}) {
  const { left = { blank: true }, right = { blank: true }, loose = null, aside = null, pencil: pen = false, sheetW = 0.4 } = o;
  let s = woodTopLight(W, H);
  const sw = W * sheetW, sh = H * 0.84, sy = H * 0.08;
  const sheets = [[W * 0.06 + (loose ? W * 0.12 : 0), -1.5, left], [W * 0.54 + (loose ? W * 0.05 : 0), 1.2, right]];
  const scale = Math.min(W / 1024, H / 640) * (sheetW / 0.4);
  for (const [x0, rot, spec] of sheets) {
    const cx = x0 + sw / 2, cy = sy + sh / 2;
    const swk = loose ? sw * 0.78 : sw, shk = loose ? sh * 0.78 : sh;
    const tf = ` transform="rotate(${rot} ${r2(cx)} ${r2(cy)})"`;
    let in_ = g(rect(cx - swk / 2, cy - shk / 2, swk, shk, spec.faceDown ? "#EFE8D8" : D.paper), "paperLift");
    const piles = spec.piles ?? spec.outlines;
    if (piles) {
      piles.forEach((ids, pi) => {
        const pcx = cx, pcy = cy + (pi ? 1 : -1) * shk * 0.24;
        in_ += leafPile(pcx, pcy, ids, { outline: !!spec.outlines, scale: scale * (spec.outlines ? 0.62 : 0.95), spread: swk * 0.78, areaH: shk * 0.44, seed: pi + 3 });
      });
    }
    s += `<g${tf}>${in_}</g>`;
  }
  if (loose) {
    // lá rải trên bàn quanh mép trái và dưới
    const spots = [[0.07, 0.2], [0.07, 0.52], [0.07, 0.83], [0.26, 0.92], [0.5, 0.93], [0.74, 0.93], [0.94, 0.62], [0.94, 0.26]];
    loose.forEach((id, i) => { const [fx, fy] = spots[i % spots.length]; s += leafOne(W * fx, H * fy, id, { scale: scale * 0.95, deg: -60 + i * 47 }); });
  }
  if (aside) aside.forEach((id, i) => { s += leafOne(W * 0.5 + (i - aside.length / 2) * 5, H * 0.5 - i * 4, id, { scale: scale * 0.7, deg: -80 + i * 6 }); });
  if (Array.isArray(pen)) s += pencilTop(W * pen[0], H * pen[1], W * 0.26, W * 0.022, pen[2]);
  else if (pen) s += pencilTop(W * (loose ? 0.9 : 0.46), H * (loose ? 0.12 : 0.62), W * 0.26, W * 0.022, loose ? 160 : -70);
  return s;
}
function woodTopLight(W, H) {
  const base = "#D9BE92", deep = "#C4A577", light = "#E6CFA8";
  let s = rect(-5, -5, W + 10, H + 10, base);
  const rand = rng(9);
  let seams = "", grain = "";
  for (let y = H / 4; y < H; y += H / 4) seams += rect(-5, y - 2, W + 10, 4, deep);
  for (let i = 0; i < 14; i++) grain += rect(rand() * W, rand() * H, 90 + rand() * 160, 5, i % 2 ? light : deep, ' rx="2.5"');
  return s + g(seams + grain, "paperCut", ' opacity="0.8"');
}
function leafOne(x, y, id, { scale = 1, deg = -45, outline = false } = {}) {
  const lf = LEAVES[id], L = lf.L * scale, w = lf.w * scale;
  const [bx, by] = at(x, y, -L / 2, deg);
  return outline ? leafOutline(bx, by, L, w, deg, lf.edge) : leafCut(bx, by, L, w, deg, lf.edge, lf.col, { filter: "paperE" });
}
function leafPile(cx, cy, ids, { outline = false, scale = 1, spread = 120, seed = 3, areaH = 200 } = {}) {
  const rand = rng(seed);
  let s = "";
  const n = ids.length;
  if (outline) {
    // viền chì xếp lưới 2 × ⌈n/2⌉ trong cụm, không chồng nhau
    const cols = Math.ceil(n / 2);
    ids.forEach((id, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      const x = cx + (c - (cols - 1) / 2) * (spread / cols) * 1.0, y = cy + (r - 0.5) * areaH * 0.5;
      s += leafOne(x, y, id, { scale, deg: -60 + (i % 3) * 12, outline: true });
    });
    return s;
  }
  ids.forEach((id, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const x = cx + (t - 0.5) * spread * 0.62 + (rand() - 0.5) * 14;
    const y = cy + (rand() - 0.5) * areaH * 0.3;
    s += leafOne(x, y, id, { scale, deg: -80 + rand() * 50 + i * 22 });
  });
  return s;
}
/** Bút chì nhìn từ trên (thân vàng hoè, đầu gỗ, ruột chì), không chữ. */
function pencilTop(x, y, len, wid, rot = 0) {
  const tf = ` transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(rot)})"`;
  let s = rect(wid * 1.2, -wid / 2, len - wid * 3, wid, "#E2A52A") + rect(wid * 1.2, -wid * 0.12, len - wid * 3, wid * 0.24, "#C98E1E");
  s += rect(0, -wid / 2, wid * 1.2, wid, "#D98C86", ' rx="4"') + rect(wid * 0.9, -wid / 2 - 1, wid * 0.5, wid + 2, "#A8A39B");
  s += P(poly([[len - wid * 1.8, -wid / 2], [len - wid * 1.8, wid / 2], [len, 0]]), "#E8C99A") + P(poly([[len - wid * 0.6, -wid * 0.18], [len - wid * 0.6, wid * 0.18], [len, 0]]), "#4A4540");
  return g(`<g${tf}>${s}</g>`, "paperE");
}
/**
 * Ao chung nhiều con vật nhìn ngang: ếch trên lá sen, vịt bơi, cá dưới nước, chuồn chuồn trên sậy, ốc bám thân sậy.
 * only: danh sách con cần vẽ (mặc định đủ). Trả nội dung.
 */
export function pondMix(W, H, { only = ["frog", "duck", "fish", "dragonfly", "snail"], waterY = H * 0.5, seed = 4 } = {}) {
  let s = pondScene(W, H, { waterY, seed, sides: true });
  const has = (k) => only.includes(k);
  const k = Math.min(W / 1024, H / 410);
  if (has("fish")) s += fishSide(W * 0.62, waterY + (H - waterY) * 0.5, 0.55 * k * (H > 600 ? 1.6 : 1), { col: D.fish, dir: -1 });
  if (has("frog")) {
    s += lilyPad(W * 0.26, waterY + 14 * k, 110 * k, 26 * k);
    s += frogA(W * 0.26, waterY + 4 * k, 0.75 * k * (H > 600 ? 1.5 : 1), 1);
  }
  if (has("duck")) s += duck(W * 0.46, waterY + 12 * k, 0.38 * k * (H > 600 ? 1.5 : 1), { pose: "swim", dir: -1 });
  if (has("snail") || has("dragonfly")) {
    const rx = W * 0.82;
    s += g(reed(rx, H, H - waterY * 0.3, { lean: 10, w: 16, col: V.reedDeep, head: true }) + reed(rx + 30 * k, H, H - waterY * 0.45, { lean: 24, w: 13, col: V.reed }), "paperFlat");
    if (has("snail")) s += snailSide(rx + 2, waterY - 20 * k, 0.32 * k * (H > 600 ? 1.5 : 1), { dir: -1 }).replace(/<g/, `<g transform="rotate(-80 ${r2(rx)} ${r2(waterY - 20 * k)})"`);
    if (has("dragonfly")) s += dragonfly(rx - 90 * k, waterY * 0.36, 0.48 * k * (H > 600 ? 1.5 : 1), { pose: "fly", dir: -1 });
  }
  return s;
}
/** Mèo cam đang bước nhìn nghiêng, dọc lưng là chuỗi đốt xương kem như nhìn xuyên lớp giấy mờ (không cơ quan khác). */
export function spineCat(W, H) {
  const gy = H * 0.88, s = Math.min(W / 560, H / 380), x = W * 0.5 - 10 * s;
  let out = rect(-5, -5, W + 10, H + 10, V.cream);
  out += g(P(tornBand(-20, W + 20, gy - 4, H + 20, 6, 4), V.creamDeep), "paperFlat");
  out += cat(x, gy, s);
  const L = mk(x, gy, s, 1);
  // đường lưng (cục bộ của cat stand): đuôi → hông → lưng → cổ → gáy
  const line = sampleCurve([[-182, -244], [-176, -192], [-128, -150], [-60, -156], [40, -154], [112, -140], [146, -166], [164, -186]].map(([a, b]) => L.pt(a, b)), { per: 30 });
  const lenTot = line.reduce((acc, p, i) => acc + (i ? Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0), 0);
  let veil = P(ribbon(line, 30 * s, 16 * s, 40), "#F6E7CC"), bones = "";
  let acc = 0, next = 0, idx = 0;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1], [bx, by] = line[i];
    const d = Math.hypot(bx - ax, by - ay);
    while (acc + d >= next) {
      const t = (next - acc) / d, px = ax + (bx - ax) * t, py = ay + (by - ay) * t;
      const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
      const frac = next / lenTot, sz = (frac < 0.3 ? 6 + frac * 30 : 15 - (frac - 0.3) * 6) * s;
      bones += `<rect x="${r2(px - sz * 0.7)}" y="${r2(py - sz)}" width="${r2(sz * 1.4)}" height="${r2(sz * 2)}" rx="${r2(sz * 0.5)}" fill="#FFF8E8" transform="rotate(${r2(ang)} ${r2(px)} ${r2(py)})"/>`;
      idx++;
      next += Math.max(10, 24 * s * (frac < 0.3 ? 0.65 : 1));
    }
    acc += d;
  }
  out += g(veil, "paperCut", ' opacity="0.55"') + g(bones, "paperCut", ' opacity="0.95"');
  return out;
}

// ---------------------------------------------------------------------------
// Máy xuất cho chủ đề này: jobs = [[tên, () => svg], …]
export async function run(jobs, label = "sk107") {
  const require = createRequire(path.resolve("tools/content-cli/package.json"));
  const sharp = require("sharp");
  const REPO = process.cwd();
  const toRepo = process.argv.includes("--repo");
  const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));
  const OUTBASE = path.join(os.tmpdir(), `${label}-render`);
  const svgDir = toRepo ? path.join(REPO, "design/illustrations/da-dang-su-song/svg") : path.join(OUTBASE, "svg");
  const jpgDir = toRepo ? path.join(REPO, "content/images/own/da-dang-su-song") : path.join(OUTBASE, "jpg");
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(jpgDir, { recursive: true });
  for (const [name, make] of jobs) {
    if (filter && !name.includes(filter)) continue;
    const svg = await make();
    if (/stroke=|Gradient|<text|marker/i.test(svg)) throw new Error(`${name}: có stroke/gradient/text/marker`);
    writeFileSync(path.join(svgDir, `${name}.svg`), svg);
    const info = await sharp(Buffer.from(svg), { density: 72 }).resize({ width: 1024, height: 1024, fit: "inside", withoutEnlargement: true }).flatten({ background: T.diep }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(jpgDir, `${name}.jpg`));
    console.log(name, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
  }
  console.log("svg:", svgDir, "\njpg:", jpgDir);
}
