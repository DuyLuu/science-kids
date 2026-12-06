// SK-118 (designer 06/12): vẽ lại tray_book của Discoverer #3 Hô hấp bài 3 (Thở khi chạy nhảy), giấy cắt style E.
//   Bản cũ có mảng sáng mờ (blur) trên bìa; bản mới chỉ có mảnh giấy phẳng: ván bàn là các dải giấy nâu, quyển truyện mở úp là
//   hai mảnh bìa chàm, gáy chàm sẫm, mép trang kem lộ ở dưới, một dải vàng hoè trang trí. Không chữ, không số, không người.
//   Hai khổ: vuông 1024 (arrange.tray_book, thẻ Chơi) và 4:3 1024×768 (book.jpg, q1.q1_reading).
// Chạy từ gốc repo:  node design/illustrations/ho-hap/sk118.mjs [--repo]
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { seaDoc } from "../dai-duong/sea.mjs";
import { T, mix, g, path as P, poly, r2, rng } from "../he-mat-troi/lib.mjs";

const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const REPO = process.cwd();
const toRepo = process.argv.includes("--repo");
const NAU = "#8A5E3B";

function book(W, H) {
  const u = Math.min(W, H);
  const cx = W / 2, cy = H / 2 - u * 0.02;
  let b = `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="${mix(NAU, T.muc_bong, 0.35)}"/>`;
  // ván bàn: dải giấy nâu nằm ngang, mỗi dải một sắc
  const rand = rng(7);
  const tones = [mix(NAU, T.vang_hoe, 0.22), NAU, mix(NAU, T.vang_hoe, 0.12), mix(NAU, T.do_son, 0.14), mix(NAU, T.vang_hoe, 0.3)];
  let planks = "";
  const ph = u * 0.205, gap = 9;
  for (let y = -ph * 0.4, i = 0; y < H + 40; y += ph + gap, i++) {
    planks += P(poly([[-20, y], [W + 20, y + (rand() - 0.5) * 3], [W + 20, y + ph], [-20, y + ph + (rand() - 0.5) * 3]]), tones[i % tones.length]);
  }
  b += g(planks, "paperFlat");
  // quyển truyện mở úp: lưng sách hướng lên, nhìn từ trên xuống
  const bw = u * 0.36, bh = u * 0.5, sp = u * 0.022;
  const L = cx - sp - bw, R = cx + sp + bw, top = cy - bh / 2, bot = cy + bh / 2;
  const tilt = u * 0.016;
  const cover = mix(T.cham, T.gi_dong, 0.12), coverR = mix(T.cham, T.cham_deep, 0.35);
  // mép trang kem (ba lớp lệch nhau cho thấy độ dày)
  const pages = (k) => P(poly([[L + k, bot - tilt + k * 0.2 + 4], [cx, bot + tilt * 0.3 + 4], [R - k, bot - tilt + k * 0.2 + 4], [R - k, bot - tilt + 22], [cx, bot + tilt * 0.3 + 22], [L + k, bot - tilt + 22]]), mix(T.giay, T.giay_lom, k / 40));
  b += g(pages(18) + pages(10) + pages(0), "paperE");
  const left = P(poly([[L, top + tilt], [cx - sp, top], [cx - sp, bot + tilt * 0.3], [L, bot - tilt]]), cover);
  const right = P(poly([[cx + sp, top], [R, top + tilt], [R, bot - tilt], [cx + sp, bot + tilt * 0.3]]), coverR);
  b += g(left + right, "paperE");
  // gáy
  b += g(P(poly([[cx - sp, top - 2], [cx + sp, top - 2], [cx + sp, bot + tilt * 0.3 + 2], [cx - sp, bot + tilt * 0.3 + 2]]), T.cham_deep), "paperLift");
  // dải vàng hoè trang trí trên mỗi bìa (không phải chữ)
  const band = (x0, x1, y, h, c) => P(poly([[x0, y], [x1, y], [x1, y + h], [x0, y + h]]), c);
  b += g(band(L + bw * 0.14, cx - sp - bw * 0.14, top + bh * 0.16, u * 0.03, T.vang_hoe) + band(cx + sp + bw * 0.14, R - bw * 0.14, top + bh * 0.16, u * 0.03, mix(T.vang_hoe, T.vang_hoe_deep, 0.3)), "paperCut");
  return seaDoc(W, H, b, { seed: 21 });
}

const OUT = toRepo ? path.join(REPO, "content/images/own/ho-hap") : path.join(os.tmpdir(), "sk118-render");
const SVGD = toRepo ? path.join(REPO, "design/illustrations/ho-hap/svg") : OUT;
mkdirSync(OUT, { recursive: true }); mkdirSync(SVGD, { recursive: true });
const jobs = [["tho-khi-chay-nhay.arrange.tray_book", 1024, 1024, "tho-khi-chay-nhay.arrange.tray_book"], ["tho-khi-chay-nhay.q1.q1_reading", 1024, 768, "book"]];
for (const [svgName, w, h, jpg] of jobs) {
  const svg = book(w, h);
  writeFileSync(path.join(SVGD, `${svgName}.svg`), svg);
  const info = await sharp(Buffer.from(svg), { density: 72 }).flatten({ background: T.giay }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toFile(path.join(OUT, `${jpg}.jpg`));
  console.log(jpg, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
}
