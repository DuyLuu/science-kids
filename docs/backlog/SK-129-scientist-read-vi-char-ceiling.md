# SK-129 · Đo lại trần ký tự VI đoạn đọc Scientist (~280) (SK-125 bước 0)

Trạng thái: done `7dd9a71` (pm nghiệm thu 07/12; tester đo trên iPhone 16 ở lượt SK-130: 40/40 đoạn Scientist #2 vừa, gap nhỏ nhất 30,3 pt, máy thật dư hơn mô hình ~4 pt) · Ngày: 2026-12-07 · Phụ trách: designer · Tester: pm nghiệm thu (số đo), tester xem lại ở lượt simulator của lô 1
Nguồn: `docs/learning-philosophy.md` 6.5 (a); `content/TEMPLATE.md` dòng 341, 886 (EN ≈ ≤ 290, VI ≈ ≤ 270, "designer đo trên iPhone bật VI, SK-101 lượt 3"); `content/rules.json` `scientist.read_passage.paragraph_max_chars` `{en: 300, vi: 280}` (warning `read_paragraph_chars`).

## Mục tiêu
Biết đoạn đọc Scientist có VI tới bao nhiêu ký tự thì vẫn vừa màn đọc iPhone 16 khi bật phụ đề VI, vì rubric K15 thêm câu đỡ làm đoạn dài ra (bản mẫu bài sao VI đoạn dài nhất ~264).

## Phạm vi
- Đo theo cách đã dùng ở SK-101 lượt 3 (token chữ, cỡ khung màn đọc trên canvas/app), không boot simulator (lượt simulator của lô 1 do tester chạy).
- Cho cả cỡ chữ mặc định và Dynamic Type lớn nhất mà app hỗ trợ ở màn đọc (nếu màn cuộn được thì ghi rõ "tràn" nghĩa là gì: phải cuộn, hay che nút).
- Kết luận một con số cho VI (và xác nhận EN 290 còn đúng): giữ 270, nâng 280, hay khác; kèm điều kiện (ví dụ "280 vừa khi đoạn ≤ 4 dòng ảnh…").
- Nếu cần chữ mẫu: dùng đoạn 3, 5 bản sau của bài sao ở `docs/audit/sk-125-mau-truoc-sau.md` mục 1.2.

## Ngoài phạm vi
- Sửa `TEMPLATE.md` (content-editor, theo số của ticket này), `rules.json` (dev nếu đổi ngưỡng máy), code app.

## Tiêu chí nghiệm thu
- [x] Thảo luận có: cách đo, khung đo (pt), font/cỡ/giãn dòng từ token, số dòng tối đa không cuộn/không che, số ký tự VI tối đa tương ứng ở iPhone 16 (và iPad nếu khác), kết luận một con số.
- [x] Nếu kết luận khác 270: ghi đề xuất sửa `TEMPLATE.md` dòng 341, 886 (→ content-editor) và `rules.json` (→ dev) ở Thảo luận.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- (pm 07/12) **Nhận kết luận designer: trần soạn đoạn đọc Scientist EN ≈ ≤ 260, VI ≈ ≤ 260 ký tự** (thay 290/270). Lý do: ràng buộc thật là tổng chiều cao EN + VI ≤ 363 pt; 290/270 luôn tràn ~20 pt (khớp log SK-101). Áp ngay cho lô 1 (SK-130), ghi vào `TEMPLATE.md` (SK-126), ngưỡng máy `rules.json` `paragraph_max_chars` en 270 / vi 265 warning (dev, làm cùng pipeline lô 1). Không đổi app, không đổi token. Không dùng phương án 6 đoạn (6.5 a).
- (pm 07/12) Không đặt trần theo Dynamic Type (cuộn được, nút Tiếp không bị che). Ghi nợ nhỏ cho designer/ios-dev sau: màn Đọc không có dấu hiệu "còn chữ bên dưới" khi thân thẻ cuộn; xem lại khi tới lượt SK-112 E hoặc A5.

## Thảo luận

### Designer đo lại (07/12/2026) — kết luận: **VI ≈ ≤ 260 (không phải 270 hay 280); EN hạ từ 290 xuống ≈ ≤ 260**

**"Tràn" nghĩa là gì ở màn Đọc iPhone.** Thân thẻ nằm trong `ScrollView` (`ScientistScreen`), nút Tiếp ở `BottomBar` ngoài vùng cuộn. Đoạn dài thì: (1) ảnh co từ 150 xuống sàn 104 (`ScientistReadStep.fitPicture`); (2) hết chỗ nữa thì thân thẻ cuộn, dòng VI cuối nằm dưới nếp (không dấu hiệu còn chữ). Không che nút Tiếp, không cắt mất chữ, nhưng bé phải cuộn mới thấy dòng VI cuối. "Vừa" ở đây = không phải cuộn ở cỡ chữ mặc định, ảnh 104.

**Cách đo (không simulator, không xcodebuild).** Hai mốc thật từ log UI test iPhone 16 (window 393 pt) trong SK-101 vòng 3 và SK-102, cùng đoạn 5 bài `04-vi-sao-co-mua`, ảnh đã ở sàn 104: (A) bản 283 EN / 248 VI ký tự: `gap −21 pt`; (B) bản hiện tại 246 EN / 212 VI: `gap +24 pt`. Dựng trang Chrome headless với `BeVietnamPro-Regular.ttf` của app, đúng độ rộng cột và giãn dòng từ token, đếm dòng: A = EN 10 + VI 6 dòng, B = EN 9 + VI 5. Hai mốc cho cùng một ngân sách chiều cao chữ: 26,35 × 10 + 20,3 × 6 − 21 → **≈ 363 pt** (A: 364,3; B: 362,7), nên mô hình khớp log. Quét 335 đoạn Scientist đang có trong `content/scientist/` cộng quét mọi tiền tố theo từ để tìm trường hợp xấu nhất.

**Khung và token (iPhone 16).**
- Cửa sổ 393; thẻ rộng 393 − 2 × 20 (`layout.screen_padding_x`) = 353; trong thẻ đệm 16 → **chữ rộng 321**.
- EN: `typography.reading` Be Vietnam Pro 17 / giãn 1,55 (một dòng 26,35 pt), cạnh nút loa 48 (`touch_target.scientist`) + khe 10 → **cột EN rộng 263**. VI: `reading_vi` 14 / 1,45 (20,3 pt), **rộng 321**, đứng dưới EN.
- Chiều cao thân thẻ khả dụng với ảnh 104 ≈ **363 pt chữ** (EN + VI). Công thức: 26,35 × số dòng EN + 20,3 × số dòng VI ≤ 363.

**Số dòng tối đa không cuộn:** (EN, VI) = 9 + 6, hoặc 8 + 7, hoặc 7 + 8. **10 + 5 vượt 1,5 pt (coi như tràn)**; 10 + 6 vượt ~22 pt (đúng mốc A), 9 + 7 vượt ~16.

**Số ký tự (tiền tố xấu nhất, độ rộng trên):** VI ≤ 6 dòng chắc chắn khi ≤ **254** ký tự (tiền tố 255 đã có ca cần 7 dòng); thường tới ~275. EN ≤ 9 dòng chắc chắn khi ≤ **241** (242 đã có ca 10 dòng); thường tới ~277. Hai mẫu bài sao: đoạn 3 (266 EN / 263 VI) và đoạn 5 (257 / 261) đều ra 9 + 6 dòng = 359 pt, **vừa với dư chỉ ~4 pt** (trong sai số của mô hình ±2 pt cộng chênh Chrome/TextKit), tức vừa sát vì may ngắt dòng, chưa phải biên an toàn.

**Vì sao không 270/280, và vì sao EN 290 sai.** Hạn chế thật là **tổng chiều cao EN + VI**, không phải VI riêng. EN 290 ký tự luôn cần 10 dòng (cột 263 hẹp vì nút loa); 10 dòng EN chỉ để lại chỗ cho 4–5 dòng VI (≤ ~175–212 ký tự), nên cặp 290/270 luôn tràn ~20 pt (đây chính là mốc A). Trên 335 đoạn đang có: dưới 290/270 vẫn 26/321 đoạn tràn; dưới 270/260 còn 10/284; dưới 260/260 còn 2/260; tổng cả kho tràn 34/335, tràn nhiều nhất 2 dòng (42 pt). Quy tắc theo tổng cũng được: EN + VI ≤ 480 thì 0/194 tràn, ≤ 500 thì 3/245.

**Dynamic Type.** Chữ đọc phóng tới `xxxLarge` (1,35; `dynamic_type.max_scale`), ảnh sàn 104 không đổi, ngân sách 363 pt đứng yên. Từ cỡ `xLarge` (1,12) trở lên mọi đoạn gần trần đều cuộn: bản B 246/212 đã dài 432 pt (cuộn ~70 pt); đoạn bài sao 266/263 ở 1,12 = 454 pt, ở 1,35 = 646 pt (cuộn ~280 pt). Chấp nhận được vì cuộn không cắt chữ và nút Tiếp không bị che; **không đặt trần ký tự theo Dynamic Type**, trần chỉ đảm bảo cỡ mặc định không phải cuộn.

**iPad (834 × 1194).** Không phải ràng buộc. Cột chữ tối đa 640 (EN 18 / VI 15): đoạn 283/248 và 266/263 chỉ 4–5 dòng mỗi thứ; dọc ảnh còn co được 560 → 300; log SK-101 có dư 40 pt ở ảnh gần 560; ngang cột thẻ 640, ảnh nằm cạnh. iPad chứa dư cả 300/300.

**Kết luận một con số: VI ≈ ≤ 260 ký tự, EN ≈ ≤ 260 ký tự (soạn).** Bám công thức tổng ≤ 363 pt; điều kiện kèm theo: (1) đoạn có `image` (đã tính ảnh sàn 104; đoạn không ảnh còn dư 104 + khe, thoải mái hơn); (2) `fact` iPhone mở bằng mẩu giấy riêng nên không tính; (3) iPhone 16 cỡ chữ mặc định, window 393 (iPhone nhỏ hơn như SE 375 hẹp hơn 18 pt, ~1 dòng thêm, cuộn là bình thường). Muốn đoạn dài hơn thì app phải đổi (hạ sàn ảnh dưới 104, hoặc bỏ ảnh khỏi thân thẻ), không phải nội dung.

**Độ chắc chắn: trung bình.** Mô hình khớp hai log thật (chênh 1,6 pt), nhưng chỉ có một đoạn có log và cột EN 263 là suy từ code (nút loa 48 + khe 10), không đo trên máy. Chrome ngắt dòng có thể lệch TextKit một từ; `keepingHyphenatedWords` (Ca-na-đa, ô-xi) có thể thêm một dòng VI ở app. Sai số cỡ ±10 ký tự quanh 260; tester nên đối chiếu ở lượt simulator của lô 1 bằng log `SK102 fit` (đoạn dài nhất, bật VI): `gap` ≥ 0 là đạt.

**Đề xuất sửa.**
- → content-editor: `content/TEMPLATE.md` dòng 341 và 886 đổi "EN ≈ ≤ 290 ký tự, VI ≈ ≤ 270 ký tự" thành "EN ≈ ≤ 260, VI ≈ ≤ 260 ký tự (đo SK-129: chiều cao chữ EN + VI ≤ 363 pt; EN ≤ 9 dòng và VI ≤ 6 dòng ở iPhone 16)"; đoạn 354 sửa số tương ứng và giữ câu "vượt thì app co ảnh 150 → 104, quá nữa thì thân thẻ cuộn". Lưu ý: bản mẫu bài sao đoạn 3 và 5 (VI 263/261, EN 266/257) vượt 260 chút; vẫn vừa nhưng dư ~4 pt, nên rút mỗi đoạn vài ký tự khi áp ở SK-130 (ưu tiên rút EN xuống ≤ 241 ký tự đưa EN về 9 dòng chắc, hoặc VI ≤ 254).
- → dev: `content/rules.json` `scientist.read_passage.paragraph_max_chars` từ `{en: 300, vi: 280}` thành `{en: 270, vi: 265}` (warning `read_paragraph_chars`, giữ mức cảnh báo). Trên kho hiện tại ngưỡng này gắn cờ 35 đoạn, 22 trong 34 đoạn tràn thật; chỉ là cảnh báo nên không chặn build. Nếu muốn bắt đúng hơn, thêm cảnh báo theo tổng `EN + VI ≤ 500` (3/245 tràn lọt). Cập nhật test sát ngưỡng (300/280) trong `tools/content-cli/test/scientist.test.ts`.
- Không đổi token, không đổi app.

Công cụ đo (scratchpad, không vào repo): `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/s.html`, `d.html`.
