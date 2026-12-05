// SK-107 (designer 1, 05/12): hình giấy cắt bài 2 "Động vật có xương sống"
// (content/scientist/da-dang-su-song/02-dong-vat-co-xuong-song.md, brief "[hình vẽ]").
// Chạy từ gốc repo: node design/illustrations/da-dang-su-song/bai2.mjs [--repo] [lọc]
import {
  SQ, R45, R32, R52, V, T, D, card, roundWin, halves, g, P, rect, circ, ell, rng, tornBand, spineCat, animalCluster,
  fitAnimal, dolphin, fishSide, whale, batHang, batFly, nightSky, penguinSwim, penguin, twig, run,
} from "./kit14.mjs";
import { eggShape } from "../vong-doi-va-sinh-san/kit14.mjs";

const L = "dong-vat-co-xuong-song";

const groundBand = (W, H, gy = H * 0.9, seed = 4) => g(P(tornBand(-20, W + 20, gy, H + 20, 6, seed), V.creamDeep), "paperFlat");

// Khởi động w2 (4:5, nền kem chung): chùm con vật
const w2 = (names, o = {}) => () => card(R45.W, R45.H, groundBand(R45.W, R45.H) + animalCluster(R45.W, R45.H * 0.92, names, { ground: false, fill: 0.92, ...o }));

// Chơi row (1:1, nền kem chung, cùng cỡ con vật): nhóm hẹp dần tới cá heo mũi chai
const arrange = (names, o = {}) => () => card(SQ.W, SQ.H, groundBand(SQ.W, SQ.H, SQ.H * 0.93) + animalCluster(SQ.W, SQ.H * 0.95, names, { ground: false, fill: 0.9, ...o }));
function whalesCard() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, V.cream);
  s += g(P(tornBand(-20, W + 20, H * 0.93, H + 20, 6, 4), V.creamDeep), "paperFlat");
  s += whale(W * 0.52, H * 0.26, 1.42);
  s += dolphin(W * 0.36, H * 0.56, 0.95, { snout: "long", col: D.dolphin, rot: -4 });
  s += dolphin(W * 0.64, H * 0.8, 0.95, { snout: "short", col: D.dolphinB, rot: 4, dir: -1 });
  return card(W, H, s);
}
function bottlenoseCard() {
  const { W, H } = SQ;
  let s = rect(-5, -5, W + 10, H + 10, V.cream);
  // mặt nước thấp ở đáy (cùng nền kem phía trên), cá heo nhảy khỏi nước
  s += g(P(tornBand(-20, W + 20, H * 0.78, H + 20, 8, 5), D.seaDeep), "paperFlat") + g(P(tornBand(-20, W + 20, H * 0.8, H + 20, 7, 9), D.sea), "paperFlat");
  s += dolphin(W * 0.5, H * 0.5, 0.95, { rot: -28, col: D.dolphinB });
  let sp = "";
  const rand = rng(4);
  for (let i = 0; i < 9; i++) sp += circ(W * (0.3 + rand() * 0.18), H * (0.74 + rand() * 0.05), 8 + rand() * 10, D.seaLight);
  return card(W, H, s + g(sp, "paperCut"));
}

// Dừng lại nghĩ (khung tròn 3:2): cá heo giữa đàn cá · cá heo mẹ và con gần mặt nước
function thinkFish() {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    let s = rect(cx - r, cy - r, 2 * r, 2 * r, D.sea);
    s += g(P(tornBand(cx - r - 10, cx + r + 10, cy + r * 0.75, cy + r + 10, 8, 3), D.sand), "paperFlat");
    const rand = rng(8);
    for (let i = 0; i < 14; i++) {
      const a = rand() * Math.PI * 2, d = r * (0.35 + rand() * 0.5);
      s += fishSide(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.75, 0.16 + rand() * 0.05, { col: D.fishSmall, dir: i % 3 ? 1 : -1 });
    }
    s += dolphin(cx, cy, r / 360, { col: D.dolphinB });
    return s;
  });
}
function thinkMammal() {
  return roundWin(R32.W, R32.H, (cx, cy, r) => {
    const wy = cy - r * 0.2;
    let s = rect(cx - r, cy - r, 2 * r, r * 0.8 + 4, "#E6EBE6");
    s += g(P(tornBand(cx - r - 10, cx + r + 10, wy, cy + r + 10, 7, 4), D.seaDeep), "paperFlat") + g(P(tornBand(cx - r - 10, cx + r + 10, wy + 10, cy + r + 10, 6, 7), D.sea), "paperFlat");
    s += dolphin(cx + r * 0.08, wy + r * 0.12, r / 380, { rot: -16, col: D.dolphinB });
    s += dolphin(cx - r * 0.12, wy + r * 0.56, r / 640, { rot: -8, col: D.dolphin });
    return s;
  });
}

// Câu q5 (4:5, nền xanh đêm): cùng một con dơi
function q5(kind) {
  const { W, H } = R45;
  let s = nightSky(W, H);
  const branch = (y) => g(P(`M-10 ${y + 10} Q${W * 0.5} ${y - 16} ${W + 10} ${y + 4} L${W + 10} ${y + 30} Q${W * 0.5} ${y + 10} -10 ${y + 36} Z`, "#4A3A2E"), "paperE");
  if (kind === "milk") s += branch(H * 0.16) + batHang(W * 0.5, H * 0.18, 1.9, { baby: true });
  else if (kind === "upside") s += branch(H * 0.16) + batHang(W * 0.5, H * 0.18, 1.9);
  else if (kind === "night") {
    s += g(circ(W * 0.55, H * 0.42, W * 0.32, D.moonDeep), "paperE") + g(circ(W * 0.54, H * 0.415, W * 0.3, D.moon), "paperFlat");
    s += batFly(W * 0.5, H * 0.46, 1.0);
  } else if (kind === "wings") s += batFly(W * 0.5, H * 0.55, 1.4);
  return card(W, H, s);
}

// Câu hỏi mở (5:2): trái chim cánh cụt đứng trên băng cạnh trứng · phải chim cánh cụt bơi dưới nước
function openResp() {
  const { W, H } = R52;
  return halves(W, H, (x0, x1) => {
    const w = x1 - x0, gy = H * 0.78;
    let s = rect(x0 - 5, -5, w + 10, H + 10, "#DCE6E8");
    s += g(P(tornBand(x0 - 20, x1 + 20, gy - 8, H + 20, 6, 3), D.iceDeep), "paperFlat") + g(P(tornBand(x0 - 20, x1 + 20, gy + 4, H + 20, 5, 6), D.ice), "paperFlat");
    s += penguin(x0 + w * 0.42, gy + 14, H * 0.62);
    s += g(ell(x0 + w * 0.7, gy + 18, 46, 10, D.iceDeep), "paperFlat") + eggShape(x0 + w * 0.7, gy - 10, 26);
    return s;
  }, (x0, x1) => {
    const w = x1 - x0, wy = H * 0.16;
    let s = rect(x0 - 5, -5, w + 10, H + 10, "#DCE6E8");
    s += g(P(tornBand(x0 - 20, x1 + 20, wy, H + 20, 6, 4), D.seaDeep), "paperFlat") + g(P(tornBand(x0 - 20, x1 + 20, wy + 10, H + 20, 5, 8), D.sea), "paperFlat");
    const rand = rng(3);
    let bub = "";
    for (let i = 0; i < 7; i++) bub += circ(x0 + w * (0.2 + rand() * 0.2), H * (0.4 + rand() * 0.4), 5 + rand() * 6, D.seaLight);
    return s + g(bub, "paperCut") + penguinSwim(x0 + w * 0.55, H * 0.58, 1.05, { rot: -10 });
  });
}

const jobs = [
  [`${L}.w2.w2_animals`, w2(["snail", "bee", "fish", "bird", "cat", "starfish"], { rows: 3, fill: 0.95 })],
  [`${L}.w2.w2_mammals`, w2(["cat", "cow", "bat"], { rows: 2, fill: 0.95 })],
  [`${L}.w2.w2_birds`, w2(["sparrow", "owl", "duck"], { rows: 2, fill: 0.95 })],
  [`${L}.w2.w2_cats`, w2(["housecat", "lion"], { rows: 2, size: { housecat: 0.62 } })],
  [`${L}.learn.read.read_p1`, () => card(R32.W, R32.H, spineCat(R32.W, R32.H))],
  [`${L}.learn.read.read_think_fish`, thinkFish],
  [`${L}.learn.read.read_think_mammal`, thinkMammal],
  [`${L}.arrange.arrange_animals`, arrange(["snail", "bee", "fish", "frog", "bird", "dolphin"])],
  [`${L}.arrange.arrange_vertebrates`, arrange(["fish", "frog", "bird", "lizard", "dolphin"], { rows: 2 })],
  [`${L}.arrange.arrange_mammals`, arrange(["cat", "bat", "cow", "dolphin"])],
  [`${L}.arrange.arrange_whales`, whalesCard],
  [`${L}.arrange.arrange_bottlenose`, bottlenoseCard],
  [`${L}.q5.q5_milk`, () => q5("milk")],
  [`${L}.q5.q5_night`, () => q5("night")],
  [`${L}.q5.q5_wings`, () => q5("wings")],
  [`${L}.q5.q5_upside`, () => q5("upside")],
  [`${L}.open_response.open`, openResp],
];
await run(jobs);
