// SK-096 (designer 03/12, lượt 6): hình giấy cắt bài 2 "Nguồn sáng trong tự nhiên"
// (content/discoverer/anh-sang-bong-va-cau-vong/02-nguon-sang-trong-tu-nhien.md).
// Câu w2 (Khởi động) dùng lại thí nghiệm cây đậu của cay-song-the-nao bài 4, nhưng ba lựa chọn cần khung 5:2:
// vẽ lại thẻ "một chậu" (onePot ở design/illustrations/cay-song-the-nao/bai4.mjs) trên dải ngang, cùng tường, cùng bàn,
// cùng cây (window: xanh lá vừa; dark: vàng nhợt cao gầy; sun: xanh đậm rậm). Ảnh gốc vuông vẫn dùng ở bài cũ.
// Chạy từ gốc repo: node design/illustrations/anh-sang-bong-va-cau-vong/bai2.mjs [--repo] [lọc]
import { R52, run } from "./kit14.mjs";
import { docLight } from "../he-mat-troi-va-trong-luc/scene.mjs";
import { tableRoom, pot, beanPlant } from "../cay-song-the-nao/kit15.mjs";

const L = "nguon-sang-trong-tu-nhien";

function onePotWide(kind) {
  const { W, H } = R52;
  const top = H * 0.66;
  let b = tableRoom(W, H, top, { seed: 9 });
  // chậu + cây vẽ ở cỡ thẻ vuông (đáy chậu 876, miệng 280, cây ×1,6) rồi thu nhỏ vào dải ngang
  const k = 0.42, baseSq = 876, baseWide = top + (H - top) * 0.62;
  const p = pot(512, baseSq, 280);
  const inner = p.pot + beanPlant(512, p.soilY, 1.6, kind);
  b += `<g transform="translate(${W / 2 - 512 * k} ${baseWide - baseSq * k}) scale(${k})">${inner}</g>`;
  return docLight(W, H, b);
}

await run([
  [`${L}.w2.w2_window`, () => onePotWide("window")],
  [`${L}.w2.w2_dark`, () => onePotWide("dark")],
  [`${L}.w2.w2_sun`, () => onePotWide("sun")],
]);
