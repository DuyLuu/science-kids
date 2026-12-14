# SK-177 · Nợ nhỏ Explorer sau SK-170: gợi ý `co-the/03` q4, hai câu liền đáp án "mangrove" `noi-song/04`

Trạng thái: todo · Ngày: 2026-12-14 · Phụ trách: content-editor (chữ), dev (`refresh`, build gói) · Tester: tester
Nguồn: [SK-170](SK-170-small-debt-after-sk169.md) mục tester, dòng 6 và 8 (nợ cũ, không thuộc SK-170); `docs/autopilot.md` dòng A5 "Thêm 13/12 SK-170"; `content/explorer/co-the-cua-em/03-bo-phan-ben-trong-co-the.md` q4; `content/explorer/noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md` q3, q4; `learning-philosophy.md` mục 6 (K11), mục 6.6 (ngưỡng Explorer).

## Mục tiêu
Bé Explorer 5–7 tuổi không bị gợi ý dẫn sai ở câu xếp thứ tự thức ăn, và không gặp hai câu liền nhau cùng một đáp án ở bài rừng ngập mặn.

## Phạm vi
1. **`co-the-cua-em/03` q4** (`order_sequence`, đáp án `q4_banana, q4_mouth, q4_stomach`): `hint` "Think where food goes in first." / "Em nghĩ xem thức ăn vào chỗ nào trước tiên nhé." làm bé đặt miệng lên đầu. Content-editor viết lại `hint.en`/`hint.vi`: vẫn chỉ nhắc một đầu dải, đúng với đầu dải là món ăn (hoặc nhắc đầu cuối là dạ dày), không nói ra thứ tự. Nếu có câu gợi ý tự nhiên mà clip đã có trong cache (dev tra giúp) thì ưu tiên, để khỏi sinh clip mới. Sửa luôn ví dụ ở `co-the-cua-em/_topic.md:714` cho khớp.
2. **`noi-song-tren-trai-dat/04` q3 và q4** cùng đáp án "mangrove" liền nhau (K11 nhẹ). Content-editor chọn một cách, ghi lý do: đổi thứ tự câu sao cho hai câu mangrove không liền nhau (giữ dãy DOK và dãy dạng của `## Lộ trình` hợp lệ với `validate` `topic_quiz_*`), hoặc đổi đáp án một câu sang thứ khác đã dạy trong bài (đầm lầy). Không thêm thuật ngữ mới (K14).
3. **Ảnh "bamboo fence".** Ghi chú SK-170 nói ảnh câu hàng rào tre dùng ở w1, q1, q3, q4. Thực tế đây là `image` cấp câu dùng chung, chép ở khoảng 230 câu Explorer (`image.brief` "Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`"). Trong ticket này **chỉ đo, không sửa**: dev đếm số câu trỏ ảnh này và đọc `apps/ios` (chỉ đọc) xem LessonPlayer có hiện `image` cấp câu của Explorer `single_choice`, `true_false`, `order_sequence` hay không. Ghi kết quả vào "Quyết định đã ghi". Nếu app có hiện thì pm mở ticket riêng; nếu không thì ghi là ảnh giữ chỗ, đóng nợ.
4. **Gói (dev).** Dùng `content-cli refresh` của [SK-176](SK-176-content-cli-refresh-keep-audio.md) cho hai chủ đề `co-the-cua-em`, `noi-song-tren-trai-dat`. Mục 2 nếu chỉ đổi thứ tự thì chạy được `--cache-only`. Mục 1 nếu chữ gợi ý mới chưa có clip thì cần `--synth` cho 1 clip EN + 1 clip VI. Sau đó `validate`, `images check`, `build` phẳng và `--split`, `check-pack`, ghi hash gói. `build` chỉ chạy khi không ai dùng simulator.

## Ngoài phạm vi
- Thay ảnh giữ chỗ cấp câu ở các bài khác (xem mục 3).
- Simulator: không cần (không đổi layout, không đổi app). Nếu tester thấy cần chạy app thì hỏi pm; khi đó một iPhone 16, tắt tiếng SK-113, một lượt.
- Nghe clip VI mới: ghi vào `cho-duy.md` mục 8 như thường lệ, không chặn.

## Tiêu chí nghiệm thu
- [ ] `co-the/03` q4: `hint` EN/VI mới cùng ý, không dẫn tới "mouth" làm thẻ đầu, không nói thứ tự; tester đọc lại cùng `explanation_*` và ô Stomach, chấm K-cột liên quan (K3, K10, K11) đạt. `_topic.md:714` khớp.
- [ ] `noi-song/04`: không còn hai câu liền nhau cùng đáp án; tester chấm lại lưới K1–K16 của bài, không cột nào xuống so với lưới SK-170.
- [ ] `validate` trên `content/`: exit 0, 0 lỗi; số cảnh báo từng mã không tăng so với mốc dev ghi trước khi sửa (trừ mã giảm).
- [ ] Mục 3 có số đếm và kết luận "app hiện / không hiện" kèm file và dòng code đã đọc.
- [ ] `check-pack` exit 0, hash gói phẳng và tách ghi trong ticket; tester grep JSON hai bài trong gói thấy chữ mới, mọi Spoken hai chủ đề có `audio.en` và `audio.vi`.
- [ ] Không boot simulator. Clip mới (nếu có) đúng 1 EN + 1 VI; số clip cache trước/sau ghi trong ticket.

## Phụ thuộc
- SK-176 (lệnh `refresh`, giữ clip thứ tiếng kia). Làm sau SK-176.
- Nếu cần `--synth` mà lệnh chạy model bị chặn trong phiên tự chạy (như SK-175, `cho-duy.md` mục 18), dev ghi một mục mới vào `cho-duy.md` kèm lệnh, rồi pm chuyển sang việc khác; phần chữ vẫn commit được khi tester đạt phần nội dung.

## Quyết định đã ghi
- (pm 14/12) Gom hai nợ nhẹ Explorer còn sót từ SK-170 thành một ticket nhỏ, làm ngay sau SK-176 để vừa trả nợ vừa dùng thật lệnh `refresh` lần đầu trên hai chủ đề.
- (pm 14/12) Ảnh hàng rào tre chỉ đo, không sửa: khoảng 230 chỗ, đổi hàng loạt là việc lớn và chưa biết app có hiện hay không.

## Thảo luận

## Câu hỏi còn mở
