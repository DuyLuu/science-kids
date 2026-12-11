// SK-110 (designer 1, 05/12): hình giấy cắt bài 4 "Sinh vật khi Trái Đất nóng lên"
// (content/scientist/trai-dat-dang-nong-len/04-sinh-vat-khi-trai-dat-nong-len.md, brief "[hình vẽ]"). Mẫu warmWorld,
// mountainBands, springBranch, coralStory, coralRing, butterflySpread, nestTree. Không bản đồ, không con vật chết hay gầy.
// Chạy từ gốc repo: node design/illustrations/trai-dat-dang-nong-len/bai4.mjs [--repo] [lọc]
import {
  K, T, V, g, P, circ, ell, rect, r2, rng, at, poly, mix, blob, taperRibbon, doc, card, roundWin, dim, band, tf, clipRect,
  SQ, Q43, R45, R32, R52, BG56, mountainBands, springBranch, coralClump, reefWater, fishSchool, flower5, sunDisc,
  bflyTop, bee, meadow, caterpillar, nestWithEggs, chicksInNest, fox, pine, roundTree, cloudP, coralBranch, silverFish, wavy, run,
} from "./kit14.mjs";
import { hind } from "../vong-doi-va-sinh-san/kit58.mjs";
import { crackedGround } from "../di-truyen-va-thich-nghi/kit46.mjs";

const L = "sinh-vat-khi-trai-dat-nong-len";

// warmWorld: biển có rạn (trái), đồng cỏ hoa bướm (giữa), sườn núi rừng thông (phải) dưới mặt trời vàng cam
function warmWorld(W, H, { life = true } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, "#F1DDB8");
  s += sunDisc(W * 0.5, H * 0.17, Math.min(W, H) * 0.08);
  const gy = H * 0.62;
  // núi phải
  const mD = `M${r2(W * 0.6)} ${r2(gy + 10)} Q${r2(W * 0.8)} ${r2(H * 0.12)} ${r2(W * 0.92)} ${r2(H * 0.18)} Q${r2(W)} ${r2(H * 0.24)} ${r2(W + 20)} ${r2(H * 0.3)} L${r2(W + 20)} ${r2(gy + 10)} Z`;
  s += g(P(mD, K.rock.deep, ' transform="translate(5 6)"') + P(mD, K.rock.face), "paperFlat");
  let pn = "";
  for (let i = 0; i < 9; i++) { const x = W * (0.7 + (i % 5) * 0.06), y = gy - H * (0.02 + Math.floor(i / 5) * 0.12) - (i % 2) * 10; pn += pine(x, y, H * 0.14, { col: K.pine.face, deep: K.pine.deep }); }
  s += pn;
  // đồng cỏ giữa và đất
  s += g(band(W * 0.3, W + 20, gy, H + 20, K.grass.deep, 4, 6) + band(W * 0.3, W + 20, gy + 8, H + 20, K.grass.face, 5, 6), "paperFlat");
  // biển trái (mặt cắt nước) + rạn
  const sea = `M-20 ${r2(gy - 10)} L${r2(W * 0.38)} ${r2(gy - 10)} Q${r2(W * 0.4)} ${r2(H * 0.8)} ${r2(W * 0.36)} ${r2(H + 20)} L-20 ${r2(H + 20)} Z`;
  s += g(P(sea, K.sea.deep, ' transform="translate(4 0)"') + P(sea, K.sea.face), "paperFlat");
  s += g(band(-20, W * 0.37, H * 0.9, H + 20, K.sand.face, 6, 4), "paperFlat");
  s += coralBranch(W * 0.08, H * 0.92, H * 0.18, { seed: 3, col: K.coral }) + coralBranch(W * 0.18, H * 0.92, H * 0.14, { seed: 5, col: { face: "#E2B95A", deep: "#B9923A", light: "#F0D48E" } }) + coralBranch(W * 0.28, H * 0.92, H * 0.16, { seed: 8, col: { face: "#C97A9A", deep: "#A35A7A", light: "#E2A0BA" } });
  if (life) {
    s += fishSchool(W * 0.18, H * 0.74, W * 0.18, H * 0.08, 4, { seed: 3, s: Math.min(W, H) * 0.06 });
    let fl = "";
    for (let i = 0; i < 9; i++) fl += flower5(W * (0.4 + i * 0.03), gy + H * (0.08 + (i % 3) * 0.08), H * 0.018, i % 2 ? K.blossom : { face: "#E9C24A", deep: "#C9A02A", light: "#F4DA80" });
    s += g(fl, "paperFlat") + bflyTop(W * 0.48, gy - H * 0.06, Math.min(W, H) * 0.0013, { rot: -10 }) + bflyTop(W * 0.56, gy - H * 0.14, Math.min(W, H) * 0.0011, { rot: 15 });
  }
  return s;
}
// Đoạn ba: cùng núi, hoa và bướm ở dải cỏ cao sát tuyết; tuyết nhỏ hơn w2
const w2 = () => doc(Q43.W, Q43.H, mountainBands(Q43.W, Q43.H, { snow: 0.22 }), { bg: K.sky });
const p3 = () => doc(R32.W, R32.H, mountainBands(R32.W, R32.H, { snow: 0.12, flowersAt: 0.8, bflies: 3 }), { bg: K.sky });
// Đoạn bốn: cành nở rộ, ong bay tới từ xa
function p4() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, K.sky) + cloudP(W * 0.8, H * 0.2, W * 0.16, { seed: 4 });
  s += springBranch(-20, H * 0.62, W * 0.62, H * 0.3, "full", { s: 1.3 });
  s += bee(W * 0.86, H * 0.42, 0.55, { dir: -1 });
  return doc(W, H, s, { bg: K.sky });
}
const think = (stage) => () => roundWin(R32.W, R32.H, (cx, cy, r) => rect(cx - r, cy - r, r * 2, r * 2, K.sky) + springBranch(cx - r * 1.1, cy + r * 0.5, cx + r * 0.8, cy - r * 0.3, stage, { s: 1.1 }));
// coralStory: sáu thẻ cùng cụm san hô
const STORY = {
  hot: { warm: 1, sunK: 1.4, state: "colour", algae: "in" },
  push: { warm: 1, sunK: 1.4, state: "fading", algae: "out" },
  white: { warm: 1, sunK: 1.4, state: "white", algae: "none" },
  cool: { warm: 0, sunK: 0.8, state: "white", algae: "none" },
  back: { warm: 0, sunK: 0.8, state: "pale", algae: "back" },
  colour: { warm: 0, sunK: 0.8, state: "colour", algae: "in" },
};
function storyCard(k) {
  const { W, H } = SQ, o = STORY[k];
  return doc(W, H, reefWater(W, H, { warm: o.warm, sunK: o.sunK }) + coralClump(W / 2, H * 0.88, H * 0.56, { state: o.state, algae: o.algae }), { bg: K.sky });
}
function q1() {
  const { W, H } = Q43;
  return doc(W, H, reefWater(W, H, { warm: 1, sunK: 1.4 }) + coralClump(W * 0.45, H * 0.88, H * 0.56, { state: "colour", algae: "in" }) + fishSchool(W * 0.8, H * 0.5, W * 0.16, H * 0.14, 4, { seed: 5, s: 60 }), { bg: K.sky });
}
function q1opt(k) {
  const { W, H } = R45;
  let s = reefWater(W, H, { warm: 1, sunK: 1.2, gy: H * 0.88 });
  if (k === "white") s += coralClump(W / 2, H * 0.9, H * 0.42, { state: "white", algae: "none" });
  if (k === "bigger") s += coralClump(W / 2, H * 0.9, H * 0.42, { state: "colour", algae: "in", big: 1.7, col: { face: "#B8683A", deep: "#8C4A24", light: "#D88E5E" } });
  if (k === "float") {
    // SK-167: hai cụm san hô, trái nước ấm cam, phải nước mát xanh, cách nhau quãng nước trống (cụm đã dời sang)
    const half = (x0, warm, cx) => clipRect(reefWater(W, H, { warm, sunK: warm ? 1.2 : 0, gy: H * 0.88 }) + coralClump(cx, H * 0.9, H * 0.34, { state: "colour", algae: "in" }), x0, 0, W / 2, H);
    return doc(W, H, half(0, 1, W * 0.24) + half(W / 2, 0, W * 0.76), { bg: K.sky });
  }
  if (k === "red") s += coralClump(W / 2, H * 0.9, H * 0.42, { state: "colour", algae: "none", col: K.coralRed });
  return doc(W, H, s, { bg: K.sky });
}
// coralRing: nền bảng cycle 5:6
function ring() {
  const { W, H } = BG56;
  let s = "";
  const cols = ["#BFDCE4", "#9CC6D6", "#7FB0CC", "#5E96B6"];
  cols.forEach((c, i) => { s += g(band(-20, W + 20, i * H * 0.22, H + 20, c, 3 + i, 5), "paperFlat"); });
  s += g(band(-20, W + 20, H * 0.9, H + 20, K.sand.deep, 9, 6) + band(-20, W + 20, H * 0.92, H + 20, K.sand.face, 10, 6), "paperFlat");
  let wd = "";
  for (const x of [0.08, 0.16, 0.86, 0.94]) wd += P(taperRibbon([[W * x, H * 0.95], [W * x + 14, H * 0.86], [W * x - 10, H * 0.78]], 12, 4, 8), "#6E9A56");
  s += g(wd, "paperFlat");
  const cx = W / 2, cy = H * 0.48, R = W * 0.33, rr = W * 0.12;
  let sl = "";
  for (let i = 0; i < 6; i++) { const [x, y] = at(cx, cy, R, -90 + i * 60); sl += g(circ(x, y + 4, rr, "#D9CDB0", ' opacity="0.7"'), "paperFlat") + g(circ(x, y, rr * 0.96, "#F3EAD6"), "paperCut"); }
  return doc(W, H, s + sl, { bg: cols[0] });
}
// butterflySpread: đồng cỏ hoa dài từ vùng ấm (trái) tới vùng mát (phải)
function q3() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W * 0.5, H + 10, "#F2DDB8") + rect(W * 0.5 - 5, -5, W * 0.5 + 10, H + 10, "#CFE0E3");
  const gy = H * 0.58;
  s += g(band(-20, W * 0.52, gy, H + 20, K.grassDry.deep, 4, 6) + band(-20, W * 0.52, gy + 8, H + 20, K.grassDry.face, 5, 6), "paperFlat");
  s += g(band(W * 0.48, W + 20, gy, H + 20, K.grass.deep, 6, 6) + band(W * 0.48, W + 20, gy + 8, H + 20, K.grass.face, 7, 6), "paperFlat");
  for (const x of [0.72, 0.84, 0.95]) s += pine(W * x, gy + 14, H * 0.24, { col: K.pine.face, deep: K.pine.deep });
  let fl = ""; const rand = rng(4);
  for (let i = 0; i < 18; i++) fl += flower5(W * (0.04 + i * 0.054), gy + H * (0.1 + rand() * 0.28), 10, i % 2 ? K.blossom : { face: "#E9C24A", deep: "#C9A02A", light: "#F4DA80" });
  s += g(fl, "paperFlat");
  const bf = [[0.12, 0.42], [0.28, 0.5], [0.5, 0.38], [0.6, 0.48], [0.68, 0.3], [0.76, 0.44], [0.86, 0.34], [0.92, 0.52], [0.8, 0.6]];
  for (const [x, y] of bf) s += bflyTop(W * x, H * y, 0.85, { rot: (x * 100) % 30 - 15 });
  return doc(W, H, s, { bg: K.sky });
}
function hourglass(cx, cy, h) {
  const w = h * 0.55;
  let s = g(rect(cx - w * 0.62, cy - h / 2 - 16, w * 1.24, 18, K.bark.face, ' rx="6"') + rect(cx - w * 0.62, cy + h / 2 - 2, w * 1.24, 18, K.bark.face, ' rx="6"'), "paperE");
  s += g(P(poly([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + 6, cy], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2], [cx - 6, cy]]), K.glass, ' opacity="0.75"'), "paperFlat");
  s += g(P(poly([[cx - w * 0.3, cy - h * 0.2], [cx + w * 0.3, cy - h * 0.2], [cx + 4, cy - 2], [cx - 4, cy - 2]]), K.sand.face) + P(poly([[cx - w * 0.44, cy + h / 2 - 2], [cx, cy + h * 0.2], [cx + w * 0.44, cy + h / 2 - 2]]), K.sand.face) + rect(cx - 2, cy, 4, h * 0.22, K.sand.deep), "paperCut");
  return s;
}
function bank(k) {
  const { W, H } = SQ;
  let s = "";
  if (k === "range") {
    s += g(P(blob([[160, 520], [260, 280], [520, 220], [800, 300], [880, 560], [720, 800], [420, 820], [200, 720]]), K.grass.deep, ' transform="translate(6 8)"') + P(blob([[160, 520], [260, 280], [520, 220], [800, 300], [880, 560], [720, 800], [420, 820], [200, 720]]), K.grass.face), "paperE");
    for (const [x, y, r] of [[380, 420, -10], [600, 380, 15], [500, 600, 5], [700, 600, -20], [300, 620, 20]]) s += bflyTop(x, y, 2.0, { rot: r });
  } else if (k === "timing") {
    let b = g(P(taperRibbon([[380, 860], [390, 600], [380, 470]], 14, 9, 8), "#5E8A3E"), "paperFlat");
    b += g(P(blob([[390, 560], [470, 520], [520, 560], [450, 590]]), K.leaf.face), "paperFlat");
    let pt = "";
    for (let i = 0; i < 5; i++) { const a = -150 + i * 30, [x, y] = at(380, 470, 110, a); pt += P(blob([[380, 470], at(380, 470, 70, a - 18), [x, y], at(380, 470, 70, a + 18)]), i % 2 ? K.blossom.face : K.blossom.light); }
    b += g(pt, "paperE") + g(P(blob([[350, 480], [380, 420], [410, 480], [380, 500]]), K.blossom.deep), "paperCut");
    s += b + hourglass(700, 620, 360);
  } else if (k === "heatwave") {
    s += g(P(blob([[80, 900], [90, 640], [300, 600], [720, 610], [940, 650], [944, 900]]), "#A8865A", ' transform="translate(5 8)"') + P(blob([[80, 900], [90, 640], [300, 600], [720, 610], [940, 650], [944, 900]]), "#C9A673"), "paperE");
    let cr = ""; const rr = rng(6);
    for (let i = 0; i < 9; i++) { const x = 160 + i * 85, y = 660 + rr() * 180; cr += P(taperRibbon([[x, y], [x + 30, y + 30 + rr() * 20], [x + 10, y + 70], [x + 50, y + 100]], 7, 3, 6), "#7A5A3A"); }
    s += g(cr, "paperCut");
    s += sunDisc(512, 330, 150, { rays: 14, k: 1.2 });
  } else if (k === "climate") {
    // SK-167: "khí hậu": đồng cỏ dưới nắng, mây, mưa nhẹ, không bướm
    s += meadow(W, H, { gy: H * 0.68, sky: "#F4EBD6", tufts: 5 });
    s += sunDisc(250, 230, 110, { rays: 12 }) + cloudP(640, 250, 340);
    let rain = "";
    for (let i = 0; i < 7; i++) { const x = 540 + i * 46, y = 360 + (i % 3) * 50; rain += P(taperRibbon([[x, y], [x - 8, y + 56]], 9, 2, 4), K.sea.face); }
    s += g(rain, "paperCut");
  } else {
    // một cánh bướm cam đốm đen
    const d = `M300 820 Q220 520 320 300 Q520 150 820 240 Q860 380 700 520 Q600 640 300 820 Z`;
    s += g(P(d, K.bfly.deep, ' transform="translate(6 8)"'), "paperE") + g(P(d, K.bfly.face), "paperCut");
    s += g(P(`M300 820 Q260 520 360 330 L380 340 Q300 540 320 800 Z`, "#3A2A20") + P(`M820 240 Q860 380 700 520 L680 500 Q820 380 790 260 Z`, "#3A2A20"), "paperCut");
    s += g(circ(600, 330, 34, "#2A221C") + circ(500, 460, 28, "#2A221C") + circ(760, 290, 18, K.paper) + circ(700, 380, 16, K.paper) + circ(640, 500, 14, K.paper), "paperCut");
  }
  return card(W, H, s);
}
// SK-167 vòng 3: hai thẻ cá khác bố cục và màu chủ đạo.
// q4_fish: mặt cắt đứng, lạnh chiếm ~72% phía trên (băng mặt nước), dải nước ấm hẹp ở đáy; đàn cá dồn lên vùng lạnh, đầu hướng lên.
// q4_fur: mặt cắt ngang, trời kem + mặt trời lớn bên phải, nước ngọc ấm chiếm ~70% phía phải; đàn cá dồn sang phải, băng nhỏ ở mép trái.
// Cả hai: vệt bọt/sóng sau đuôi chỉ hướng bơi; mũi tên giấy cắt nhỏ làm dấu thứ hai (cá ở cỡ ~150 pt nhỏ, vệt bọt dễ mất).
const WARM = { face: "#4FB3A6", deep: "#3C9488", light: "#8FD3C0", glow: "#F3DC8E" };
function wake(x, y, rot, len, col = "#F4F8F4") {
  // vệt bọt sau đuôi: hai dải thuôn mảnh và vài chấm bọt, trong toạ độ cá (cá nhìn về +x)
  const inner = P(taperRibbon([[-30, -6], [-30 - len * 0.5, -10], [-30 - len, -4]], 7, 1, 3), col, ' opacity="0.85"') +
    P(taperRibbon([[-30, 7], [-30 - len * 0.55, 12], [-30 - len * 1.05, 5]], 7, 1, 3), col, ' opacity="0.85"') +
    circ(-30 - len * 1.15, -2, 5, col, ' opacity="0.8"') + circ(-30 - len * 0.7, 18, 4, col, ' opacity="0.8"');
  return tf(x, y, inner, { rot });
}
function arrowPaper(x, y, rot, len, col) {
  const h = len * 0.34;
  return tf(x, y, g(P(poly([[-len / 2, -h * 0.4], [len * 0.1, -h * 0.4], [len * 0.1, -h], [len / 2, 0], [len * 0.1, h], [len * 0.1, h * 0.4], [-len / 2, h * 0.4]]), col), "paperE"), { rot });
}
function q4Fish(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#F1E6CC");
  const top = 96, split = 750;
  // nước lạnh: ba bậc xanh lam
  s += g(band(-20, W + 20, top, H + 20, K.sea.light, 3, 4), "paperFlat") + g(band(-20, W + 20, 330, H + 20, "#5E93B4", 4, 8), "paperFlat") + g(band(-20, W + 20, 560, H + 20, K.sea.face, 5, 8), "paperFlat");
  // nước ấm hẹp ở đáy: ngọc ấm + ánh nắng
  s += g(band(-20, W + 20, split, H + 20, WARM.light, 6, 9), "paperCut") + g(band(-20, W + 20, split + 70, H + 20, WARM.face, 7, 8), "paperFlat");
  for (const [x, w] of [[130, 70], [420, 90], [690, 60]]) s += g(P(poly([[x, split + 20], [x + w, split + 20], [x + w * 0.4, H + 10], [x - w * 0.3, H + 10]]), WARM.glow, ' opacity="0.45"'), "paperFlat");
  // băng nổi trên mặt và khối băng dưới mặt
  for (const [x, w, h] of [[150, 150, 20], [450, 190, 24], [720, 120, 18]]) {
    s += g(P(poly([[x - w * 0.5, top + 6], [x + w * 0.5, top + 6], [x + w * 0.32, top + 6 + h * 3.2], [x - w * 0.18, top + 6 + h * 4.4], [x - w * 0.4, top + 6 + h * 2]]), K.ice.deep, ""), "paperFlat");
    s += g(ell(x, top - 4, w * 0.55, h, K.ice.face) + ell(x - w * 0.1, top - h * 0.7, w * 0.3, h * 0.5, K.ice.light), "paperCut");
  }
  // đàn cá dồn về vùng lạnh (đầu hướng lên), vài con còn ở vùng ấm
  const F = [[200, 300], [330, 250], [470, 330], [610, 270], [260, 450], [400, 420], [540, 470], [680, 410], [330, 590], [500, 610], [190, 600], [620, 640], [430, 740], [270, 820], [560, 850]];
  let f = "", wk = "";
  for (const [x, y] of F) { wk += wake(x, y + 20, -90, y > 700 ? 90 : 60); f += tf(x, y, silverFish(0, 0, 84, { dir: 1 }), { rot: -90 }); }
  s += g(wk, "paperFlat") + f;
  s += arrowPaper(760, 640, -90, 120, K.paper);
  return doc(W, H, s, { bg: "#F1E6CC" });
}
function q4Fur(W, H) {
  let s = rect(-5, -5, W + 10, H + 10, "#F1E6CC");
  const top = 330, edge = 300;
  s += sunDisc(600, 150, 78, { rays: 12 });
  // nước lạnh nền, rồi nước ấm phủ bên phải (mép rách thẳng đứng)
  s += g(band(-20, W + 20, top, H + 20, K.sea.light, 3, 4), "paperFlat") + g(band(-20, W + 20, top + 240, H + 20, K.sea.face, 4, 8), "paperFlat");
  const wd = (x0, col, sd) => P(`M${x0} ${top} ` + Array.from({ length: 9 }, (_, i) => `L${r2(x0 + Math.sin(i * 1.7 + sd) * 14)} ${r2(top + (i + 1) * (H - top + 20) / 9)}`).join(" ") + ` L${W + 20} ${H + 20} L${W + 20} ${top} Z`, col);
  s += g(wd(edge, WARM.light, 0), "paperCut") + g(wd(edge + 40, WARM.face, 2), "paperFlat");
  s += g(band(edge + 40, W + 20, top + 330, H + 20, WARM.deep, 5, 8), "paperFlat");
  // tia nắng xuống nước ấm
  for (const [a, b] of [[480, 380], [610, 640], [740, 800]]) s += g(P(poly([[a - 20, top + 6], [a + 20, top + 6], [b + 60, H + 10], [b - 30, H + 10]]), WARM.glow, ' opacity="0.4"'), "paperFlat");
  // băng ở mép trái
  s += g(P(poly([[-20, top + 4], [250, top + 4], [215, top + 90], [150, top + 150], [60, top + 110], [-20, top + 130]]), K.ice.deep), "paperFlat");
  s += g(ell(110, top - 8, 140, 26, K.ice.face) + ell(80, top - 22, 60, 14, K.ice.light) + ell(190, top - 4, 50, 14, K.ice.face), "paperCut");
  // đàn cá dồn sang phải (đầu hướng phải), vài con còn ở vùng lạnh
  const F = [[130, 560], [240, 700], [190, 840], [420, 480], [560, 560], [690, 500], [480, 700], [640, 690], [380, 830], [590, 850], [730, 790], [740, 620]];
  let f = "", wk = "";
  for (const [x, y] of F) { const r = ((x * 7 + y) % 12) - 6; wk += wake(x, y, r, x < 330 ? 110 : 70); f += tf(x, y, silverFish(0, 0, 84, { dir: 1 }), { rot: r }); }
  s += g(wk, "paperFlat") + f;
  s += arrowPaper(250, 450, 0, 110, K.paper);
  return doc(W, H, s, { bg: "#F1E6CC" });
}
// q4 options
function q4opt(k) {
  const { W, H } = R45;
  let s = "";
  if (k === "flowers") {
    s += rect(-5, -5, W + 10, H + 10, K.skyCold);
    s += g(band(-20, W + 20, H * 0.78, H + 20, "#9A8E6A", 4, 5) + band(-20, W + 20, H * 0.8, H + 20, "#B5A884", 5, 5), "paperFlat");
    for (const [x, w] of [[180, 140], [520, 110], [700, 90]]) s += g(ell(x, H * 0.82, w, 22, K.snow), "paperCut");
    s += g(P(taperRibbon([[400, H * 0.82], [410, H * 0.55], [390, H * 0.3]], 30, 12, 10), K.bark.face), "paperE");
    s += springBranch(380, H * 0.36, 760, H * 0.2, "open", { white: true, s: 1.1 }) + springBranch(400, H * 0.46, 60, H * 0.26, "open", { white: true, s: 1, seed: 7 });
    return doc(W, H, s, { bg: K.skyCold });
  }
  if (k === "fish") return q4Fish(W, H);
  if (k === "downhill") {
    let t = mountainBands(W, H, { snow: 0.18, x0: -W * 0.2, x1: W * 1.2, base: H * 0.98, peak: H * 0.1 });
    let fl = "";
    for (let i = 0; i < 10; i++) fl += flower5(W * (0.1 + i * 0.085), H * (0.9 + (i % 2) * 0.03), 13, i % 2 ? K.blossom : { face: "#B9A6D9", deep: "#9886BC", light: "#D2C4EA" });
    return doc(W, H, t + g(fl, "paperFlat"), { bg: K.sky });
  }
  return q4Fur(W, H);
}
// nestTree: cành sồi, sâu xanh, tổ chim
function oakBranch(W, H, { old = false, cats = 3, nest = "eggs", line = false } = {}) {
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  s += g(P(taperRibbon([[-20, H * 0.62], [W * 0.5, H * 0.56], [W + 20, H * 0.5]], 42, 26, 14), K.bark.face), "paperE");
  const lc = old ? K.leafOld : K.leaf;
  let lv = "";
  const leafAt = (x, y, rot, sz) => tf(x, y, P(`M0 0 Q${sz * 0.2} ${-sz * 0.3} ${sz * 0.5} ${-sz * 0.22} Q${sz * 0.6} ${-sz * 0.38} ${sz * 0.8} ${-sz * 0.2} Q${sz * 1.05} ${-sz * 0.1} ${sz} 0 Q${sz * 1.05} ${sz * 0.1} ${sz * 0.8} ${sz * 0.2} Q${sz * 0.6} ${sz * 0.38} ${sz * 0.5} ${sz * 0.22} Q${sz * 0.2} ${sz * 0.3} 0 0 Z`, lc.face) + P(taperRibbon([[0, 0], [sz * 0.95, 0]], 3, 1, 3), lc.deep), { rot });
  const LV = [[0.08, 0.56, -60], [0.18, 0.6, 40], [0.3, 0.54, -40], [0.42, 0.6, 50], [0.56, 0.52, -70], [0.7, 0.56, 30], [0.82, 0.48, -50], [0.92, 0.52, 40], [0.24, 0.5, -110], [0.62, 0.5, -120]];
  for (const [x, y, r] of LV) lv += leafAt(W * x, H * y, r, Math.min(W, H) * (old ? 0.2 : 0.17));
  s += g(lv, "paperE");
  // sâu
  const CP = [[0.15, 0.44], [0.33, 0.66], [0.6, 0.42], [0.74, 0.64], [0.88, 0.38], [0.45, 0.44], [0.22, 0.7], [0.66, 0.7]];
  for (let i = 0; i < cats; i++) {
    const [x, y] = line ? [W * (0.06 + i * 0.12), H * 0.5] : CP[i];
    s += caterpillar(line ? x : W * x, line ? y : H * y, Math.min(W, H) * 0.16, { dir: i % 2 ? -1 : 1, c: { face: "#C9C94A", deep: "#9A9A2E", light: "#E2DC7A" } });
  }
  // tổ trên chạc cành
  const nx = W * 0.72, ny = H * 0.56, nw = Math.min(W, H) * 0.34;
  if (nest === "eggs") s += nestWithEggs(nx, ny, nw, [[-0.22, 0.13, { face: V.egg.blue, deep: V.egg.blueDeep }], [0, 0.14, { face: V.egg.blue, deep: V.egg.blueDeep }], [0.22, 0.13, { face: V.egg.blue, deep: V.egg.blueDeep }]]);
  else s += chicksInNest(nx, ny, nw, { n: 3, kind: "fluff", gape: true });
  return s;
}
const q5 = () => doc(Q43.W, Q43.H, oakBranch(Q43.W, Q43.H, { cats: 4 }), { bg: K.sky });
const q5opt = (k) => () => {
  const { W, H } = R45;
  const o = { late: { old: true, cats: 1, nest: "chicks" }, extra: { cats: 8, nest: "chicks" }, wait: { cats: 5, nest: "eggs", line: true }, same: { cats: 0, nest: "eggs" } }[k];
  return doc(W, H, oakBranch(W, H, o), { bg: K.sky });
};
// Câu hỏi mở 5:2: dải rừng nối thung lũng lên núi, sông chảy ra biển có rạn
function openQ() {
  const { W, H } = R52;
  let s = rect(-5, -5, W + 10, H + 10, K.sky);
  const mD = `M${W * 0.5} ${H} Q${W * 0.7} ${H * 0.1} ${W * 0.86} ${H * 0.08} Q${W * 0.96} ${H * 0.1} ${W + 20} ${H * 0.3} L${W + 20} ${H} Z`;
  s += g(P(mD, K.rock.deep, ' transform="translate(5 6)"') + P(mD, mix(K.grass.face, K.rock.face, 0.4)), "paperFlat");
  s += g(P(`M${W * 0.8} ${H * 0.1} Q${W * 0.86} ${H * 0.04} ${W * 0.92} ${H * 0.1} Q${W * 0.86} ${H * 0.16} ${W * 0.8} ${H * 0.1} Z`, K.snow), "paperCut");
  s += g(band(W * 0.18, W + 20, H * 0.7, H + 20, K.grass.face, 4, 6), "paperFlat");
  // biển trái + rạn
  s += g(P(`M-20 ${H * 0.62} L${W * 0.24} ${H * 0.62} Q${W * 0.22} ${H * 0.8} ${W * 0.26} ${H + 20} L-20 ${H + 20} Z`, K.sea.face), "paperFlat");
  s += coralBranch(W * 0.06, H * 0.98, H * 0.22, { seed: 3 }) + coralBranch(W * 0.13, H * 0.98, H * 0.18, { seed: 6, col: { face: "#E2B95A", deep: "#B9923A", light: "#F0D48E" } });
  // sông
  s += g(P(taperRibbon([[W * 0.8, H * 0.3], [W * 0.62, H * 0.66], [W * 0.42, H * 0.8], [W * 0.24, H * 0.76]], 6, 26, 14), K.sea.light), "paperFlat");
  // dải rừng nối
  let tr = "";
  const path = [[0.3, 0.86], [0.38, 0.8], [0.46, 0.74], [0.54, 0.66], [0.6, 0.56], [0.66, 0.46], [0.72, 0.36], [0.77, 0.28]];
  path.forEach(([x, y], i) => { for (let k = -1; k <= 1; k++) tr += circ(W * x + k * 22, H * y + (k ? 10 : 0), 22 - i, i % 2 ? K.forest.face : K.forest.light); });
  s += g(tr, "paperE");
  s += hind(W * 0.44, H * 0.86, 0.16) + hind(W * 0.56, H * 0.75, 0.13);
  return doc(W, H, s, { bg: K.sky });
}
// Đoạn năm (vẽ thay ảnh: Commons không có ảnh hợp lệ): nhìn từ trên cao, dải rừng nối hai khu rừng lớn qua đồng cỏ
function corridor() {
  const { W, H } = R32;
  let s = rect(-5, -5, W + 10, H + 10, "#B9C77E");
  const rand = rng(7);
  // đồng cỏ: vài mảng sắc độ
  for (let i = 0; i < 7; i++) s += g(P(blob([[rand() * W, rand() * H], [rand() * W, rand() * H], [rand() * W, rand() * H], [rand() * W, rand() * H]]), i % 2 ? "#C6D08E" : "#AABA70", ' opacity="0.6"'), "paperCut");
  // suối uốn qua thung
  s += g(P(taperRibbon([[W * 0.42, -20], [W * 0.5, H * 0.3], [W * 0.46, H * 0.62], [W * 0.56, H + 20]], 10, 18, 14), K.sea.light), "paperFlat");
  const crown = (x, y, r, i) => circ(x + 4, y + 6, r, K.forest.deep) + circ(x, y, r * 0.92, i % 3 === 0 ? K.forest.light : i % 3 === 1 ? K.forest.face : "#5E8A44");
  let f = "";
  // khu rừng trái và phải
  for (let i = 0; i < 160; i++) { const x = rand() * W * 0.28 - 20, y = rand() * (H + 40) - 20; f += crown(x, y, 26 + rand() * 14, i); }
  for (let i = 0; i < 160; i++) { const x = W * 0.74 + rand() * W * 0.32, y = rand() * (H + 40) - 20; f += crown(x, y, 26 + rand() * 14, i); }
  // dải rừng nối (hơi chéo, uốn theo suối)
  for (let i = 0; i < 80; i++) { const t = rand(), x = W * 0.26 + t * W * 0.5, y = H * 0.5 + Math.sin(t * Math.PI * 1.2) * H * 0.08 + (rand() - 0.5) * H * 0.16; f += crown(x, y, 22 + rand() * 10, i); }
  s += g(f, "paperE");
  return doc(W, H, s, { bg: "#B9C77E" });
}
function vocabHeat() {
  const { W, H } = Q43;
  let s = rect(-5, -5, W + 10, H + 10, "#F2C99A");
  s += sunDisc(W * 0.5, H * 0.36, H * 0.15, { rays: 14, k: 1.2 });
  s += g(band(-20, W + 20, H * 0.66, H + 20, "#D99A6E", 3, 2, 120) + band(-20, W + 20, H * 0.7, H + 20, "#E3AE84", 4, 2, 120), "paperFlat");
  s += g(rect(W * 0.38, H * 0.72, W * 0.24, 10, "#F4D2A0", ' opacity="0.9"') + rect(W * 0.42, H * 0.78, W * 0.16, 8, "#F4D2A0", ' opacity="0.8"'), "paperCut");
  return doc(W, H, s, { bg: "#F2C99A" });
}

// w1.w1_stones (vẽ thay ảnh, SK-110 05/12): nắm sỏi trắng xám dưới làn nước nông, nhìn từ trên xuống
function pebbles() {
  const { W, H } = R45;
  let s = rect(-5, -5, W + 10, H + 10, "#D8C9A2");
  const rand = rng(9);
  let grains = "";
  for (let i = 0; i < 90; i++) grains += circ(rand() * W, rand() * H, 3 + rand() * 5, i % 2 ? "#E6D9B6" : "#C9B88E", ' opacity="0.7"');
  s += g(grains, "paperCut");
  const cols = [["#F2EFE8", "#CFC9BE"], ["#D9D6D0", "#B3AEA6"], ["#BDB8B0", "#96918A"], ["#E8E3D8", "#C4BDB0"], ["#A9A49C", "#86817A"]];
  let under = "", face = "", hi = "";
  const spots = [];
  for (let i = 0; i < 26; i++) {
    let x, y, r, ok = false, tries = 0;
    while (!ok && tries++ < 60) { x = W * 0.12 + rand() * W * 0.76; y = H * 0.14 + rand() * H * 0.72; r = 44 + rand() * 46; ok = spots.every(([a, b, c]) => Math.hypot(a - x, b - y) > (c + r) * 0.82); }
    if (!ok) continue; spots.push([x, y, r]);
    const [fc, dc] = cols[i % cols.length], ry = r * (0.62 + rand() * 0.2), rot = rand() * 180;
    under += `<g transform="rotate(${r2(rot)} ${r2(x + 5)} ${r2(y + 8)})">${ell(x + 5, y + 8, r, ry, dc)}</g>`;
    face += `<g transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})">${ell(x, y, r, ry, fc)}</g>`;
    hi += `<g transform="rotate(${r2(rot)} ${r2(x)} ${r2(y)})">${ell(x - r * 0.25, y - ry * 0.3, r * 0.4, ry * 0.28, "#FFFFFF", ' opacity="0.45"')}</g>`;
  }
  s += g(under, "paperE") + g(face, "paperCut") + g(hi, "paperCut");
  // làn nước: phủ xanh nhạt trong và vệt sáng gợn
  s += rect(-5, -5, W + 10, H + 10, "#9CCFD8", ' opacity="0.2"');
  let rip = "";
  for (let i = 0; i < 9; i++) { const y = H * 0.08 + i * H * 0.11; rip += wavy(-20, y, W + 20, y + 10, 12, 6, 3, "#FFFFFF", 3.5, 0.45); }
  s += g(rip, "paperCut");
  return doc(W, H, s, { bg: "#D8C9A2" });
}

export const jobs = [
  [`${L}.w2`, w2],
  [`${L}.learn.read.read_p1`, () => doc(R32.W, R32.H, warmWorld(R32.W, R32.H), { bg: K.sky })],
  [`${L}.learn.read.read_p3`, p3],
  [`${L}.learn.read.read_p4`, p4],
  [`${L}.learn.read.read_think_earlier`, think("open")],
  [`${L}.learn.read.read_think_later`, think("closed")],
  [`${L}.learn.read.read_think_never`, think("bare")],
  [`${L}.arrange.arrange_hot`, () => storyCard("hot")],
  [`${L}.arrange.arrange_push`, () => storyCard("push")],
  [`${L}.arrange.arrange_white`, () => storyCard("white")],
  [`${L}.arrange.arrange_cool`, () => storyCard("cool")],
  [`${L}.arrange.arrange_back`, () => storyCard("back")],
  [`${L}.arrange.arrange_colour`, () => storyCard("colour")],
  [`${L}.arrange.background_image`, ring],
  [`${L}.q1`, q1],
  [`${L}.q1.q1_white`, () => q1opt("white")],
  [`${L}.q1.q1_bigger`, () => q1opt("bigger")],
  [`${L}.q1.q1_float`, () => q1opt("float")],
  [`${L}.q1.q1_red`, () => q1opt("red")],
  [`${L}.q3`, q3],
  [`${L}.q3.q3_range`, () => bank("range")],
  [`${L}.q3.q3_timing`, () => bank("timing")],
  [`${L}.q3.q3_heatwave`, () => bank("heatwave")],
  [`${L}.q3.q3_wing`, () => bank("climate")],
  [`${L}.q4`, () => doc(Q43.W, Q43.H, warmWorld(Q43.W, Q43.H, { life: false }), { bg: K.sky })],
  [`${L}.q4.q4_flowers`, () => q4opt("flowers")],
  [`${L}.q4.q4_fish`, () => q4opt("fish")],
  [`${L}.q4.q4_downhill`, () => q4opt("downhill")],
  [`${L}.q4.q4_fur`, () => q4opt("fur")],
  [`${L}.q5`, q5],
  [`${L}.q5.q5_late`, q5opt("late")],
  [`${L}.q5.q5_extra`, q5opt("extra")],
  [`${L}.q5.q5_wait`, q5opt("wait")],
  [`${L}.q5.q5_same`, q5opt("same")],
  [`${L}.open_response.open`, openQ],
  [`${L}.vocab.heatwave`, vocabHeat],
  [`${L}.learn.read.read_p5`, corridor],
  [`${L}.w1.w1_stones`, pebbles],
];
if (!process.env.SK_NO_RUN) await run(jobs);
