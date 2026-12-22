# SK-213 · iOS: câu chọn nhiều, bấm đúp nút Kiểm tra mất cả hai lượt

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: ios-dev · Tester: tester
Nguồn: tester SK-205 (lỗi B1 của bản web); phiên chính đọc `DiscovererQuestionStep.swift` 22/12

## Mục tiêu
Bé bấm nhanh hai lần vào nút Kiểm tra thì chỉ mất một lượt.

## Hiện trạng
Câu `multi_choice` có 2 lượt. Sau lượt sai, `answer(_:pick:name:)` giữ lại các ô đúng đã chọn (`chosen.filter { rightKeys.contains($0) }`), còn nút Kiểm tra chỉ khoá khi `chosen.isEmpty || !isEditing`. Bé vừa chọn một ô đúng, một ô sai mà bấm hai lần thì lần hai nộp luôn phần còn lại (thiếu ô), câu đóng là sai và bé không kịp xem gợi ý.

Mới xác nhận bằng cách đọc mã, chưa tái hiện trên simulator. Bản web có cùng lỗi và đã đo được (bài `abdeac8f`, quiz câu 3): hai lần bấm cách 120 ms là mất hai lượt.

## Phạm vi
- Sau lượt sai của `multi_choice`: các ô còn chọn giống hệt lượt vừa nộp thì nút Kiểm tra khoá tới khi bé đổi lựa chọn; đã khác (ô sai vừa bị gỡ) thì khoá 800 ms rồi mở. Cùng luật với bản web (Quyết định của SK-205).
- Xem cùng đường với bảng `arrange_board` (nút Kiểm tra của bảng) và `fill_blank_bank`: có mất lượt khi bấm đúp không.

## Ngoài phạm vi
Đổi số lượt, đổi luật chấm hay test vector.

## Tiêu chí nghiệm thu
- [ ] Chọn một ô đúng và một ô sai, bấm Kiểm tra hai lần liên tiếp: chỉ ghi một lượt, gợi ý hiện, còn một lượt.
- [ ] Bé chọn thiếu ô: nút mở lại khi đổi lựa chọn. Bé chọn đủ và thừa một ô sai: sau 800 ms nộp lại được ngay. Lượt hai chấm như cũ.
- [ ] VoiceOver đọc được vì sao nút đang khoá.
- [ ] Test UI hoặc unit cho ca bấm đúp; test cũ của quiz xanh.

## Phụ thuộc
Không.

## Quyết định đã ghi

## Thảo luận
