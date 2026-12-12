// SK-169 (designer 12/12): hai hình giấy cắt bù cho luật «một ảnh một chỗ trong lượt» (images check, twice_in_run/option_and_card):
//   dai-duong/vi-sao-nuoc-bien-man  q4_sea    biển sâu xanh thẫm, không có đất liền (thẻ ngang 3:2; trước dùng chung ảnh với q1_sea)
//   nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao  q4_nerve  một sợi dây thần kinh mảnh vàng trên nền kem (thẻ dọc 0,72:1; trước cắt từ cùng hình với q3_nerve)
// Chạy từ gốc repo:  node design/illustrations/sk169/sk169-extra.mjs [lọc]
import { svgDoc, g, p, circle, ell, rect, poly, blob, ribbon, emit, rng } from "./lib.mjs";
const only = process.argv[2];
function sea() {
  const W = 1230, H = 820; const C = { sky: "#D2E1EA", cloud: "#EEF4F6", a: "#4F82A8", b: "#3C6E98", c: "#2D5C86", d: "#214A74", e: "#173B62", crest: "#A9CBE0" };
  let b = rect(0, 0, W, H, C.sky) + g(p(blob([[60, 90], [220, 50], [420, 70], [520, 120], [330, 160], [120, 150]]), C.cloud) + p(blob([[800, 120], [960, 80], [1150, 100], [1240, 150], [1050, 190], [850, 180]]), C.cloud), "paperFlat");
  const rows = [[250, C.a, 3], [330, C.b, 5], [440, C.c, 7], [570, C.d, 9], [700, C.e, 11]];
  rows.forEach(([y, col, seed], i) => {
    const r = rng(seed); const pts = [[-30, H + 30]];
    for (let k = 0; k <= 10; k++) pts.push([-30 + (W + 60) * k / 10, y + (r() - 0.5) * 26 - (k % 2 ? 10 : 0)]);
    pts.push([W + 30, H + 30]);
    b += g(p(poly(pts), col), i === 0 ? "paperFlat" : "paperE");
    let cr = ""; for (let k = 0; k < 4 + i; k++) { const x = 80 + r() * (W - 200), yy = y + 22 + r() * 40, w = 60 + r() * 70; cr += p(`M${r2(x)} ${yy} Q${r2(x + w / 2)} ${yy - 12} ${r2(x + w)} ${yy} Q${r2(x + w / 2)} ${yy - 4} ${r2(x)} ${yy} Z`, C.crest); }
    b += g(cr, "paperCut");
  });
  return svgDoc(W, H, 81, b);
}
const r2 = (v) => Math.round(v * 100) / 100;
function nerve() {
  const W = 720, H = 1000; const C = { bg: "#FBF5E6", glow: "#FFFBF0", gold: "#E0AC2E", goldHi: "#F2CF6A", goldLo: "#B98A1E" };
  let b = rect(0, 0, W, H, C.bg) + circle(360, 500, 330, C.glow);
  const path = [[250, 90], [420, 230], [280, 400], [440, 580], [290, 760], [400, 920]];
  b += g(p(ribbon(path, 40, 22), C.gold), "paperE");
  b += g(p(ribbon(path.map(([x, y]) => [x - 6, y]), 12, 6), C.goldHi), "paperCut");
  b += g(p(ribbon(path.map(([x, y]) => [x + 10, y + 4]), 8, 4), C.goldLo), "paperCut");
  return svgDoc(W, H, 82, b);
}
await emit("dai-duong", "vi-sao-nuoc-bien-man.q4.q4_sea", sea(), "#D2E1EA", only);
await emit("nao-bo-va-giac-quan", "giac-quan-gui-tin-ve-nao.q4.q4_nerve", nerve(), "#FBF5E6", only);
