// SK-105 (designer 2, 04/12, lượt 7): hình giấy cắt bài 7 "Khí hậu và sự sống" (capstone, stack năm tầng)
// (content/scientist/khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md, brief "[hình vẽ]").
// Ngọn núi là dáng chung rộng chân, không vẽ theo núi thật.
// Chạy từ gốc repo: node design/illustrations/khi-hau-tren-trai-dat/bai7.mjs [--repo] [lọc]
import {
  R32, R52, SQ, P45, Q43, B65, T, C, docLight, card, roundWin, gD, pD, cD, rect, ell, r2, rng, mix, tornBand, sunSky, dayCloud,
  taperPath, jungle, dune, pine, grassTuft, rainStreaks, snowFlakes, leafyTree, SKY, ICE, run,
} from "./kit14.mjs";
import {
  lifeMountain, lifeLadder, tropicCoast, smallMountain, groundsel, acacia, antelope, leopard, clipBox, BELT, SLOPE, ROCK, SAND,
} from "./kit57.mjs";

const L = "khi-hau-va-su-song";

// Đoạn 1 (3:2): nắng, mưa, cỏ, linh dương gặm cỏ, báo nằm nghỉ dưới bóng cây.
const readP1 = () => docLight(R32.W, R32.H, lifeLadder(0, 0, R32.W, R32.H, { grazers: 1, hunter: true }), { seed: 2 });
// Đoạn 4 (3:2): ngọn núi năm đai.
const readP4 = () => docLight(R32.W, R32.H, rect(0, 0, R32.W, R32.H, SKY.day) + lifeMountain(60, 40, R32.W - 120, R32.H - 40), { seed: 4 });

// Dừng lại nghĩ (khung tròn, cùng dáng núi): lạnh dần / nóng dần / một màu.
const think = (kind) => roundWin(R32.W, R32.H, (cx, cy, r) => smallMountain(cx, cy, r, SLOPE[kind]).s);

// Thẻ Chơi (vuông): mỗi thẻ phóng vào một đai.
function arrange(kind) {
  const { W, H } = SQ, fx = 60, fy = 60, fw = W - 120, fh = H - 120;
  const X = (u) => fx + u * fw, Y = (v) => fy + v * fh;
  let s = "";
  if (kind === "grass") {
    s += rect(fx, fy, fw, fh, "#A9CBDC") + sunSky(X(0.8), Y(0.16), 60, { rays: 12 });
    s += gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.6), fy + fh + 6, 6, 3, 60), BELT.grass.deep)) + gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.63), fy + fh + 6, 6, 4, 60), BELT.grass.face), "paperFlat");
    s += acacia(X(0.3), Y(0.68), 300, { seed: 3 }) + acacia(X(0.78), Y(0.64), 200, { seed: 6 });
    for (const [u, v] of [[0.1, 0.8], [0.5, 0.9], [0.62, 0.74], [0.9, 0.86]]) s += grassTuft(X(u), Y(v), 70, { col: "#C9A85C", deep: "#A3843F", seed: Math.round(u * 20) });
  } else if (kind === "cloud") {
    s += rect(fx, fy, fw, fh, "#B9C6CB");
    for (const [u, k, sd] of [[0.18, 0.95, 3], [0.5, 1.1, 5], [0.84, 0.9, 7]]) {
      const x = X(u), base = fy + fh + 10, hh = fh * 0.78 * k;
      s += gD(rect(x - 22, base - hh * 0.7, 44, hh * 0.7, "#5E4A36"));
      s += gD(rect(x - 22, base - hh * 0.62, 18, hh * 0.4, "#6F8B4E", ' rx="8"'), "paperCut");
      s += gD(cD(x, base - hh * 0.78, fw * 0.17, BELT.forest.deep) + cD(x - fw * 0.1, base - hh * 0.7, fw * 0.12, BELT.forest.deep)) + gD(cD(x - 6, base - hh * 0.8, fw * 0.15, BELT.forest.face) + cD(x + fw * 0.08, base - hh * 0.7, fw * 0.11, "#3E8550"), "paperFlat");
      s += gD(pD(taperPath([x - 10, base - hh * 0.6], [x - 90, base - hh * 0.5], 30, 10, -20, 10).d, "#7A9A55"), "paperCut");
    }
    s += gD(pD(taperPath([fx - 10, Y(0.42)], [fx + fw + 10, Y(0.4)], 80, 100, -30, 18).d, "#F5F3EC", ' opacity="0.88"'), "paperFlat");
    s += rainStreaks(fx, fy, fx + fw, fy + fh, 22, { col: "#E2ECF0", op: 0.8, w: 5, len: 50, seed: 3 });
    s += gD(rect(fx, Y(0.9), fw, fh * 0.12, BELT.forest.deep), "paperFlat");
  } else if (kind === "bushes") {
    s += rect(fx, fy, fw, fh, "#C3CDCF");
    s += gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.7), fy + fh + 6, 6, 5, 60), BELT.heath.deep)) + gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.73), fy + fh + 6, 6, 6, 60), BELT.heath.face), "paperFlat");
    s += groundsel(X(0.28), Y(0.82), 420) + groundsel(X(0.7), Y(0.78), 340, { arm: false });
    let b = "";
    for (const [u, v, k] of [[0.08, 0.8, 1], [0.48, 0.84, 1.2], [0.9, 0.82, 1], [0.6, 0.94, 0.9], [0.16, 0.95, 1.1]]) b += ell(X(u), Y(v), 70 * k, 36 * k, "#5E7459") + ell(X(u) - 16, Y(v) - 10, 46 * k, 22 * k, "#7F9479");
    s += gD(b, "paperFlat");
    s += gD(rect(fx, Y(0.3), fw, 60, "#F3F2EC", ' opacity="0.45" rx="30"') + rect(fx, Y(0.55), fw, 40, "#F3F2EC", ' opacity="0.35" rx="20"'), "paperCut");
  } else if (kind === "rock") {
    s += rect(fx, fy, fw, fh, "#8FB7D0");
    s += gD(pD(`M${fx - 6} ${fy + fh + 6} L${fx - 6} ${Y(0.42)} L${X(0.2)} ${Y(0.36)} L${X(0.42)} ${Y(0.46)} L${X(0.66)} ${Y(0.34)} L${X(0.86)} ${Y(0.44)} L${fx + fw + 6} ${Y(0.4)} L${fx + fw + 6} ${fy + fh + 6} Z`, ROCK.deep)) + gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.5), fy + fh + 6, 14, 7, 80), ROCK.face), "paperFlat");
    let st = "";
    const rand = rng(4);
    for (let i = 0; i < 9; i++) st += ell(X(0.05 + rand() * 0.9), Y(0.56 + rand() * 0.16), 30 + rand() * 30, 14 + rand() * 10, ROCK.light);
    s += gD(st, "paperCut");
    for (const [u, v] of [[0.24, 0.6], [0.7, 0.66], [0.5, 0.58]]) s += grassTuft(X(u), Y(v), 40, { col: "#A3A06A", deep: "#7F7C4E", seed: Math.round(u * 30) });
    // mây trắng phía dưới khung
    s += gD(pD(tornBand(fx - 6, fx + fw + 6, Y(0.8), fy + fh + 6, 16, 9, 70), "#F5F3EC"), "paperFlat");
    for (const u of [0.15, 0.45, 0.8]) s += dayCloud(X(u), Y(0.8), 240, Math.round(u * 10), { col: "#F5F3EC", shade: "#D9DCD8" });
  } else {
    s += rect(fx, fy, fw, fh, "#3E6A96");
    s += gD(pD(`M${fx - 6} ${fy + fh + 6} L${fx - 6} ${Y(0.7)} L${X(0.3)} ${Y(0.38)} L${X(0.46)} ${Y(0.3)} L${X(0.62)} ${Y(0.36)} L${fx + fw + 6} ${Y(0.66)} L${fx + fw + 6} ${fy + fh + 6} Z`, BELT.ice.deep)) + gD(pD(`M${fx - 6} ${fy + fh + 6} L${fx - 6} ${Y(0.74)} L${X(0.3)} ${Y(0.42)} L${X(0.46)} ${Y(0.34)} L${X(0.62)} ${Y(0.4)} L${fx + fw + 6} ${Y(0.7)} L${fx + fw + 6} ${fy + fh + 6} Z`, BELT.ice.face), "paperFlat");
    s += gD(pD(`M${X(0.46)} ${Y(0.34)} L${X(0.62)} ${Y(0.4)} L${fx + fw + 6} ${Y(0.7)} L${fx + fw + 6} ${fy + fh + 6} L${X(0.56)} ${fy + fh + 6} Z`, "#DDE7EA"), "paperCut");
    s += gD(rect(X(0.2), Y(0.62), 200, 22, "#C9DCE3", ' rx="10"') + rect(X(0.6), Y(0.76), 160, 18, "#C9DCE3", ' rx="9"'), "paperCut");
  }
  return card(W, H, gD(rect(fx - 12, fy - 12, fw + 24, fh + 24, T.giay_lom, ' rx="16"'), "paperLift") + clipBox(fx, fy, fw, fh, s));
}
// Nền bảng stack (5:6): núi năm đai cùng màu kem.
const background = () => docLight(B65.W, B65.H, rect(0, 0, B65.W, B65.H, "#CFE0E8") + lifeMountain(20, 120, B65.W - 40, B65.H - 120, { pale: true }), { seed: 4 });

// Q3 thẻ xếp (vuông): cùng vùng đất, mỗi thẻ thêm một thứ.
function items(kind) {
  const { W, H } = SQ;
  const o = { climate: { plants: false, grazers: 0 }, plants: { plants: true, grazers: 0, sunK: 0.8 }, grazers: { plants: true, grazers: 2, sunK: 0.8 }, hunters: { plants: true, grazers: 2, hunter: true, sunK: 0.8 } }[kind];
  return docLight(W, H, lifeLadder(0, 0, W, H, o), { seed: 3 });
}

// Q4 lựa chọn (4:5, khung tròn nền kem, cùng dáng núi).
function q4(kind) {
  const { W, H } = P45;
  return roundWin(W, H, (cx, cy, r) => {
    if (kind === "change") {
      const m = smallMountain(cx, cy, r, [BELT.grass, BELT.forest, BELT.rock]);
      return m.s;
    }
    if (kind === "warmer") return smallMountain(cx, cy, r, [SLOPE.hotter[0], SLOPE.hotter[0], SLOPE.hotter[2], SLOPE.hotter[4]]).s;
    if (kind === "same") {
      const m = smallMountain(cx, cy, r, [{ face: "#7FA55A", deep: "#5F8445" }]);
      let t = "";
      for (let row = 0; row < 5; row++) for (let i = 0; i <= row; i++) {
        const v = 0.18 + row * 0.16, x = cx + (i - row / 2) * r * 0.26, y = m.my + m.mh * v + r * 0.05;
        t += leafyTree(x, y, r * 0.2, row * 3 + i);
      }
      return m.s + t;
    }
    if (kind === "forest_top") {
      const m = smallMountain(cx, cy, r, [BELT.grass, BELT.rock, BELT.ice, BELT.ice]);
      return m.s + jungle(cx - r * 0.3, cx + r * 0.3, m.my + m.mh * 0.32, r * 0.42, 5);
    }
    const m = smallMountain(cx, cy, r, [BELT.grass, BELT.forest, BELT.rock, BELT.ice]);
    return m.s + dayCloud(cx, m.my - r * 0.12, r * 0.9, 4, { col: "#8E9AA2", shade: "#6E7A82" }) + rainStreaks(cx - r * 0.3, m.my - r * 0.05, cx + r * 0.3, m.my + m.mh * 0.25, 16, { w: 5, len: 30, slant: 6, col: "#4E7FA8" });
  });
}

// Q5: câu hỏi (4:3, bị ẩn khi lựa chọn có hình) và bốn lựa chọn 4:5 cùng bờ biển.
const q5 = () => docLight(Q43.W, Q43.H, tropicCoast(0, 0, Q43.W, Q43.H), { seed: 5 });
const q5opt = (land) => docLight(P45.W, P45.H, tropicCoast(-80, 0, P45.W + 80, P45.H, { land }), { seed: 5 });

// Câu hỏi mở (5:2): bốn ô (hai hàng, hai cột): rừng mưa có mây mưa, đồi cát nắng, lãnh nguyên, băng.
function openQ() {
  const { W, H } = R52, g = 14, cw = (W - g * 3) / 2, ch = (H - g * 3) / 2;
  let s = "";
  const cell = (i, j, body) => { const x = g + j * (cw + g), y = g + i * (ch + g); s += gD(rect(x, y, cw, ch, T.giay_lom), "paperLift") + clipBox(x, y, cw, ch, body(x, y, cw, ch)); };
  cell(0, 0, (x, y, w, h) => rect(x, y, w, h, "#9DB3BC") + dayCloud(x + w * 0.5, y + h * 0.2, w * 0.4, 3, { col: "#A3AEB4", shade: "#7E8A91" }) + rainStreaks(x + w * 0.3, y + h * 0.28, x + w * 0.7, y + h * 0.55, 10, { w: 3, len: 16, slant: 4 }) + jungle(x - 20, x + w + 20, y + h + 8, h * 0.62, 7));
  cell(0, 1, (x, y, w, h) => rect(x, y, w, h, "#B9D6E4") + sunSky(x + w * 0.8, y + h * 0.26, h * 0.13, { rays: 10 }) + dune(x - w * 0.2, x + w * 0.7, y + h + 4, h * 0.55, { face: "#E59A55", shade: "#C77B3C" }) + dune(x + w * 0.35, x + w * 1.2, y + h + 4, h * 0.4, { face: "#E3A866", shade: "#C88A4A" }));
  cell(1, 0, (x, y, w, h) => {
    let b = rect(x, y, w, h, "#C7D4DA") + gD(rect(x, y + h * 0.45, w, h, "#7C8A62"), "paperFlat");
    const rand = rng(6);
    let m = "";
    for (let i = 0; i < 14; i++) m += ell(x + rand() * w, y + h * (0.55 + rand() * 0.4), 10 + rand() * 12, 5, i % 3 ? "#5E7A48" : "#9A4E3A");
    return b + gD(m, "paperFlat") + gD(ell(x + w * 0.3, y + h * 0.7, 40, 8, ICE.face) + ell(x + w * 0.75, y + h * 0.6, 30, 6, ICE.face), "paperFlat");
  });
  cell(1, 1, (x, y, w, h) => rect(x, y, w, h, "#AFC8D8") + gD(pD(tornBand(x - 6, x + w + 6, y + h * 0.45, y + h + 6, 4, 4, 40), ICE.deep)) + gD(pD(tornBand(x - 6, x + w + 6, y + h * 0.5, y + h + 6, 3, 5, 40), ICE.face), "paperFlat") + gD(pD(`M${x + w * 0.5} ${y + h * 0.5} L${x + w * 0.62} ${y + h * 0.3} L${x + w * 0.72} ${y + h * 0.5} Z`, "#E6EEF0"), "paperFlat"));
  return docLight(W, H, s, { seed: 9 });
}

await run([
  [`${L}.learn.read.read_p1`, readP1],
  [`${L}.learn.read.read_p4`, readP4],
  ...["colder", "hotter", "same"].map((k) => [`${L}.learn.read.read_think_${k}`, () => think(k)]),
  ...["cloud", "ice", "grass", "rock", "bushes"].map((k) => [`${L}.arrange.arrange_${k}`, () => arrange(k)]),
  [`${L}.arrange.background_image`, background],
  ...["climate", "plants", "grazers", "hunters"].map((k) => [`${L}.q3.q3_${k}`, () => items(k)]),
  ...["change", "warmer", "same", "forest_top", "top_rain"].map((k) => [`${L}.q4.q4_${k}`, () => q4(k)]),
  [`${L}.q5`, q5],
  ...["desert", "rainforest", "conifer", "tundra"].map((k) => [`${L}.q5.q5_${k}`, () => q5opt(k)]),
  [`${L}.open_response.open`, openQ],
], "sk105-7");
