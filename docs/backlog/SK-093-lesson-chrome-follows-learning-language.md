# SK-093 · Chữ khung màn bài học theo chế độ học; nhãn VoiceOver thẻ thưởng song ngữ

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: content-editor (duyệt chuỗi) → dev (`ui-voice` nếu có câu đọc mới) → ios-dev · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-070 "Nghiệm thu PM lô 1" mục 4: phương án A/B/C, PM đề xuất B); nhãn VoiceOver thẻ thưởng ghép câu VI với tên EN ("Sticker mới: Sunrise…", SK-061, SK-058 n7). Mã SK-092 gộp vào đây.

## Quyết định (PM 01/12, chế độ tự chạy)
Phương án **B**: trong màn bài học (Khởi động → Thưởng), chữ khung ("Did you know?", câu dẫn Đúng/Sai, nút, nhãn bước) theo **chế độ học của hồ sơ** (EN / VI / cả hai), như tiền lệ SK-059; ngoài bài học giữ theo ngôn ngữ máy. Lý do: máy tiếng Anh + chế độ VI đang thấy chữ khung EN cạnh chữ bài VI.

## Tiêu chí nghiệm thu
- [ ] Máy EN + chế độ chỉ VI: mọi chữ khung trong bài là VI (UI test chụp 5 màn).
- [ ] Máy VI + chế độ chỉ EN: chữ khung EN.
- [ ] Chế độ cả hai: theo luật A2 hiện có (in EN, giọng cả hai).
- [ ] Nhãn VoiceOver thẻ thưởng: một ngôn ngữ nhất quán theo chế độ học (không ghép VI + tên EN); cả hai thì đọc EN rồi VI.
- [ ] `UIVoiceStringsTests` xanh; chuỗi mới có EN + VI, content-editor duyệt.

## Thảo luận
