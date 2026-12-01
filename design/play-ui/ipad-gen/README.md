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
