// SK-097 (designer 1, 03/12): hình giấy cắt bài 4 "To và nhỏ, gần và xa"
// (content/discoverer/am-thanh-quanh-ta/04-to-va-nho-gan-va-xa.md).
// A. Chơi arrange_board/axis, bốn thẻ vuông 1:1, KHÔNG vòng cung (bé suy độ to từ khoảng cách): cùng một cảnh thác nước
//    bên trái, hồ dưới chân thác, tảng đá, bìa rừng, đồi xa; chỉ con hươu đổi chỗ và cỡ theo phối cảnh:
//    arrange_beside (sát mép hồ, to gần nửa khung) · arrange_rock (trên tảng đá gần) · arrange_forest (bìa rừng giữa khung)
//    · arrange_hill (bé xíu trên đồi xa bên phải).
// B. Câu q4 xếp thứ tự, bốn thẻ dọc 768×1024: đồi xa dưới mây giông tím sẫm, thỏ nâu ở góc dưới trái nhìn về đồi.
//    q4_flash (tia chớp vàng hoè đánh xuống đồi, thỏ cúi gặm cỏ) · q4_see (tia chớp còn sáng, trời loé vàng nhạt, thỏ ngẩng
//    nhìn) · q4_travel (chớp tắt, vòng cung to dần giữa đồi và thỏ, chưa chạm) · q4_hear (vòng cung chạm tai, tai dựng).
// Hình câu q4 là ảnh mượn (app ẩn), không vẽ.
// Chạy từ gốc repo: node design/illustrations/am-thanh-quanh-ta/bai4.mjs [--repo] [lọc]
import { SQ, CARD, K, T, C, doc, g, P, rect, ell, rng, tornBand, hedgeRow, waterfall, pine, deer, rock, rabbit, bolt, stormCloud, soundRings, mix, run } from "./kit14.mjs";

const L = "to-va-nho-gan-va-xa";

// ---------------------------------------------------------------------------
// A. Thác nước và con hươu

function forestBand(x0, x1, base, h, seed = 3) {
  const rand = rng(seed);
  let back = "", front = "";
  for (let x = x0; x < x1; x += h * 0.28) {
    const hh = h * (0.75 + rand() * 0.4);
    back += pine(x + h * 0.14, base - 6, hh * 1.05, K.forestDeep, mix(K.forestDeep, T.than_tre, 0.2));
    front += pine(x, base + 4, hh, K.forest, K.forestDeep);
  }
  return g(back, "paperFlat") + g(front, "paperFlat");
}

function fallsScene(spot) {
  const { W, H } = SQ;
  let b = rect(0, 0, W, H, K.sky);
  // đồi xa bên phải và giữa
  b += g(P(`M300 470 Q520 330 760 380 Q900 300 ${W + 10} 350 L${W + 10} 600 L300 600 Z`, K.forestFar), "paperFlat");
  b += g(P(`M620 470 Q800 360 ${W + 10} 400 L${W + 10} 620 L620 620 Z`, mix(C.grassTop, K.sky, 0.25)), "paperFlat");
  // đồng cỏ
  b += g(P(tornBand(-10, W + 10, 560, H + 10, 6, 11, 90), C.grassTop), "paperFlat");
  b += g(P(tornBand(-10, W + 10, 720, H + 10, 6, 12, 90), C.grass));
  // bìa rừng giữa khung (phía sau đồng)
  b += forestBand(480, W + 40, 575, 120, 5);
  // thác nước bên trái
  b += waterfall({ x0: -40, x1: 330, top: 90, base: 690, fx: 140, fw: 120, poolW: 420, seed: 7 });
  // tảng đá gần
  b += rock(560, 735, 190, 90, 4);
  // cỏ trước
  let tufts = "";
  for (let i = 0; i < 7; i++) {
    const x = 120 + i * 140 + ((i * 41) % 30), y = 900 + ((i * 59) % 80);
    tufts += P(`M${x - 14} ${y} L${x - 4} ${y - 34} L${x} ${y} Z M${x - 2} ${y} L${x + 8} ${y - 44} L${x + 12} ${y} Z M${x + 10} ${y} L${x + 24} ${y - 28} L${x + 22} ${y} Z`, C.grassDeep);
  }
  b += g(tufts, "paperCut");
  // hươu (mặt quay về thác)
  const spots = {
    beside: [430, 940, 1.05],
    rock: [560, 690, 0.5],
    forest: [700, 590, 0.28],
    hill: [905, 392, 0.13],
  };
  const [x, y, s] = spots[spot];
  b += deer(x, y, s, { dir: -1 });
  return doc(W, H, b);
}

// ---------------------------------------------------------------------------
// B. Tia chớp, đồi xa, con thỏ

function stormScene(mode) {
  const { W, H } = CARD;
  const flash = mode === "see";
  const sky = flash ? K.flashSky : K.storm;
  let b = rect(0, 0, W, H, sky);
  if (!flash) b += g(P(tornBand(-10, W + 10, 220, H + 10, 8, 3, 120), mix(K.storm, K.stormDeep, 0.5)), "paperCut");
  // mây giông
  const cloudCol = flash ? { color: mix(K.stormCloud, T.giay, 0.35), deep: mix(K.stormCloudDeep, T.giay, 0.25) } : {};
  b += stormCloudColored(220, 210, 420, 3, cloudCol) + stormCloudColored(600, 250, 380, 6, cloudCol);
  // tia chớp xuống đồi xa
  const bx = 500, by = 240, bl = 300;
  if (mode === "flash" || mode === "see") b += bolt(bx, by, bl, { w: 30, seed: 9 });
  // đồi xa (ba lớp)
  const hillFar = flash ? mix(K.hillDuskFar, K.flashSky, 0.4) : K.hillDuskFar;
  const hillNear = flash ? mix(K.hillDusk, K.flashSky, 0.3) : K.hillDusk;
  b += g(P(`M-10 560 Q180 470 380 520 Q560 440 ${W + 10} 500 L${W + 10} ${H + 10} L-10 ${H + 10} Z`, hillFar), "paperFlat");
  b += g(P(`M-10 650 Q260 590 520 640 Q660 610 ${W + 10} 630 L${W + 10} ${H + 10} L-10 ${H + 10} Z`, hillNear), "paperFlat");
  b += g(P(tornBand(-10, W + 10, 780, H + 10, 6, 13, 90), flash ? mix(C.grassDeep, K.flashSky, 0.2) : mix(C.grassDeep, K.storm, 0.35)));
  // thỏ ở góc dưới trái, mặt về đồi (phải)
  const pose = mode === "flash" ? { ears: "back", look: "down" } : mode === "hear" ? { ears: "up", look: "up" } : { ears: "up", look: "up" };
  const r = rabbit(190, 960, 1.0, { dir: 1, ...pose });
  const [ex, ey] = r.ear;
  const src = [bx + 40, by + bl];
  const D = Math.hypot(ex - src[0], ey - src[1]);
  if (mode === "travel") b += soundRings({ cx: src[0], cy: src[1], toward: [ex, ey], span: 60, rs: [0.1, 0.22, 0.34, 0.46].map((t) => D * t), w: [12, 15], fade: [1, 0.8] });
  if (mode === "hear") b += soundRings({ cx: src[0], cy: src[1], toward: [ex, ey], span: 26, rs: [D - 160, D - 92, D - 26], w: 14, fade: [0.65, 1] });
  b += r.svg;
  return doc(W, H, b);
}

function stormCloudColored(cx, cy, w, seed, col) {
  if (!col.color) return stormCloud(cx, cy, w, seed);
  return cloudLike(cx, cy, w, seed, col);
}
import { cloud } from "./kit14.mjs";
const cloudLike = (cx, cy, w, seed, col) => cloud({ cx, cy, w, seed, puffs: 6, ...col });

const jobs = [];
for (const s of ["beside", "rock", "forest", "hill"]) jobs.push([`${L}.arrange.arrange_${s}`, () => fallsScene(s)]);
for (const m of ["flash", "see", "travel", "hear"]) jobs.push([`${L}.q4.q4_${m}`, () => stormScene(m)]);
await run(jobs, "sk097-b4");
