// SK-117 lô 4 (designer 06/12): bản cắt vuông 1:1 (1024) của hình tự vẽ có sẵn (4:3), cho thẻ Chơi.
// Hình tự vẽ không có "crop" trong file chọn ảnh nên mỗi thẻ vuông là một file riêng trong content/images/own/<chủ đề>/.
// Chủ thể vẽ giữa khung nên chỉ cần cắt; không vẽ lại, không thêm gì vào hình.
// Chạy từ gốc repo:  node design/illustrations/sk117-lo4-squares.mjs
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(path.resolve("tools/content-cli/package.json"));
const sharp = require("sharp");
const OWN = path.resolve("content/images/own");
// [thư mục chủ đề, file nguồn, file đích, left, top, cạnh] (px trên ảnh nguồn 1024×768)
const jobs = [
  ["be-mat-trai-dat", "ben-trong-trai-dat.tray.tray_eggshell", "ben-trong-trai-dat.arrange.tray_eggshell", 152, 24, 720],
  ["be-mat-trai-dat", "ben-trong-trai-dat.tray.tray_egg_white", "ben-trong-trai-dat.arrange.tray_egg_white", 182, 54, 660],
  ["be-mat-trai-dat", "ben-trong-trai-dat.tray.tray_egg_yolk", "ben-trong-trai-dat.arrange.tray_egg_yolk", 282, 154, 460],
  ["be-mat-trai-dat", "dong-dat-va-song-than.learn.explore.explore_plates", "dong-dat-va-song-than.arrange.arrange_plates", 192, 128, 640],
  ["be-mat-trai-dat", "dong-dat-va-song-than.learn.explore.explore_tsunami", "dong-dat-va-song-than.arrange.arrange_wave", 40, 0, 768],
  ["be-mat-trai-dat", "dong-dat-va-song-than.tray.tray_rocks", "dong-dat-va-song-than.arrange.tray_rocks", 128, 0, 768],
  ["be-mat-trai-dat", "dong-dat-va-song-than.tray.tray_seafloor", "dong-dat-va-song-than.arrange.tray_seafloor", 128, 0, 768],
  ["khung-long", "vi-sao-khung-long-bien-mat.tray.tray_dry_fern", "vi-sao-khung-long-bien-mat.arrange.tray_dry_fern", 162, 68, 700],
  ["ho-hap", "nose-side", "duong-di-cua-khong-khi.arrange.tray_nose", 100, 0, 768],
  ["ho-hap", "windpipe", "duong-di-cua-khong-khi.arrange.tray_windpipe", 162, 34, 700],
  ["ho-hap", "lungs", "duong-di-cua-khong-khi.arrange.tray_lungs", 162, 34, 700],
  ["ho-hap", "book", "tho-khi-chay-nhay.arrange.tray_book", 192, 90, 640],
  ["ho-hap", "rope", "tho-khi-chay-nhay.arrange.tray_rope", 136, 68, 700],
  ["ho-hap", "track", "tho-khi-chay-nhay.arrange.tray_track", 128, 0, 768],
];
for (const [dir, src, dst, left, top, size] of jobs) {
  const info = await sharp(path.join(OWN, dir, `${src}.jpg`)).extract({ left, top, width: size, height: size }).resize(1024, 1024, { kernel: "lanczos3" }).jpeg({ quality: 90, chromaSubsampling: "4:4:4" }).toFile(path.join(OWN, dir, `${dst}.jpg`));
  console.log(dst, info.width + "x" + info.height);
}
