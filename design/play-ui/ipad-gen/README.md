# ipad-gen · bộ sinh artboard iPad (SK-112)

28 file `design/play-ui/project/iPad-*-{Portrait,Landscape}.dc.html` sinh từ các script này. Mỗi file có các khối tĩnh, chọn bằng tweak (`age`, `state`, `page`, `format`…) qua `sc-if`; khối trùng nhau được gộp.

```sh
cd design/play-ui/ipad-gen
python3 gen_b.py && python3 gen_c.py && python3 gen_d.py && python3 gen_a.py && python3 gen_e.py   # ghi lại các file iPad-*.dc.html
python3 canvas_update.py                                                                          # đặt lại board, ghi chú mục "iPad riêng" trong canvas.json
IPAD_PREVIEW=/tmp/ipad-preview python3 gen_b.py                                                   # thêm bản html tĩnh từng khối để chụp bằng Chrome headless
```

- `common.py`: khung màn, helmet (bộ CSS chung chép nguyên từ các màn Discoverer), filter `paperE`, hình giấy cắt tạm, thành phần (bong bóng, loa, nút hai lớp, triện, mẩu gấp góc, ô bước) và hằng bố cục trùng token `layout.ipad.*`.
- `gen_b.py` Học, Tổng kết, Thưởng · `gen_c.py` Chơi, arrange_board · `gen_d.py` Quiz, phiếu kết quả, Khởi động · `gen_a.py` Trang chủ, danh sách bài, onboarding · `gen_e.py` Bộ sưu tập, Bố mẹ.
- Sửa màn iPad thì sửa script rồi chạy lại, không sửa tay file `.dc.html` (lần chạy sau sẽ ghi đè).

## SK-101 · màn Scientist (Đọc, Thí nghiệm, Câu hỏi mở)

`gen_s101.py` sinh 9 file `design/play-ui/project/Scientist-{Read,Experiment,OpenResponse}.dc.html` (iPhone 390 × 844) và `Scientist-*-iPad-{Portrait,Landscape}.dc.html`, rồi đặt board và note `sk101*` trong `canvas.json` (mục cuối canvas, y = 37300; chạy lại không nhân đôi). Tên file không bắt đầu bằng `iPad-` để `canvas_update.py` không xoá.

```sh
python3 gen_s101.py                                    # ghi 9 file + canvas.json
IPAD_PREVIEW=/tmp/s101-preview python3 gen_s101.py     # thêm html tĩnh từng khối để chụp
```

Thư viện icon đồ dùng (SK-101 lượt 2): nguồn vẽ là `design/icons/make_materials.py` (ghi `design/icons/materials/<material_id>.svg`, 45 file, kiểm đủ id trong `content/rules.json`); `gen_s101.py` lấy icon từ đó cho ô Đồ dùng. `gen_s101_materials.py` sinh board `Material-Icons.dc.html` (y = 41700, dưới mục SK-101) và note `matIcons*`; chạy sau `gen_s101.py`.

```sh
python3 ../../icons/make_materials.py && python3 gen_s101.py && python3 gen_s101_materials.py
```

Lượt 3 (02/12): chữ trên 9 artboard là chữ thật của bài mẫu `content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` (hằng `PARAS`, `FACT`, `THINK_*`, `GOAL`, `STEPS`, `ADULT`, `EXPLAIN`, `OQ`, `HINTS`, `MODEL`, `IDEAS`); sửa chữ thì sửa các hằng này rồi chạy lại và dò tràn khung (bản xem trước `IPAD_PREVIEW`). Hình thật của bài nằm ở `design/illustrations/he-mat-troi-va-trong-luc/` (không nhúng vào canvas; canvas giữ hình giữ chỗ).
