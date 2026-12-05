# SK-110 · Scientist #9 *Trái Đất đang nóng lên* (Our warming planet, 8 bài)

Trạng thái: todo · Ngày: 2026-12-05 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: `syllabus.md` mục 5 (Scientist #9, thứ tự học 9, Mức 5, mạch Sinh vật & môi trường); `content/scientist/trai-dat-dang-nong-len/_topic.md` (khung SK-100); `content/syllabus.json`; `content/TEMPLATE.md` Scientist; khuôn [SK-109](SK-109-scientist-di-truyen-va-thich-nghi.md), [SK-105](SK-105-scientist-khi-hau-tren-trai-dat.md); chính sách hình; G1–G5.

## Mục tiêu
Bé 9–11 học trọn chủ đề tổng kết của app (8 bài): nhiên liệu hoá thạch, khí nhà kính, băng tan nước biển dâng, sinh vật khi Trái Đất nóng lên, năng lượng từ nắng, gió, dòng nước, rừng và biển giữ các-bon; đủ hình và clip EN + VI.

## Phạm vi
- content-editor: `_topic.md` đủ mục như SK-108; 8 bài theo TEMPLATE Scientist; bài 8 capstone bậc 4; Khởi động ôn Discoverer *Nước đổi dạng* bài 7, *Bảo vệ thiên nhiên*, Scientist *Khí hậu trên Trái Đất*, *Lịch sử Trái Đất* (`recall_from`). Đồ thị đường lần đầu ở bài 2.
- designer, dev, ios-dev (`SK110ScientistTopic9UITests`), tester: như SK-108.
- **Luật riêng:** giọng nói sự thật, không doạ; mỗi bài ít nhất một điều tích cực. Không bài lối sống, không "em phải làm gì" là ý chính (G3), chỉ một ô cuối bài 8. Không tên công ty, nhãn hiệu, chính trị gia, quốc gia bị đổ lỗi. Châu thổ Mê Kông đứng cạnh Băng-la-đét, Hà Lan, đảo Thái Bình Dương (G5). Số liệu nhiệt độ, mực nước biển chỉ mốc lớn có nguồn ([CẦN KIỂM]).
- Nhãn thẻ Chơi theo luật SK-116.

## Ngoài phạm vi
Mạch điện; máy móc chi tiết (tua-bin, pin chỉ là ví dụ); publish; nghe VI, chuyên môn.

## Tiêu chí nghiệm thu
- [ ] 8/8 bài, tên EN/VI khớp `_topic.md` và `syllabus.json`; có `lesson_id`.
- [ ] `validate --min-app-version 0.4.0 --topic-summary --key-points` 0 lỗi; `experiment_topic_count` không cảnh báo; route 0; bài 8 capstone bậc 4.
- [ ] Mọi câu, lựa chọn, đoạn, bước có hình; CC0/PD/CC BY, không AI, không chữ/nhãn hiệu/logo trong ảnh (kể cả trên tua-bin, tấm pin, nhà máy); `image_small` 0, `image_reused` 0. Đồ thị là hình vẽ giấy cắt không số trục.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0.
- [ ] Thí nghiệm 1–3/8: không lửa, nến, nước nóng, hoá chất.
- [ ] Quét `fit85` 0 thẻ cắt ở chủ đề này.
- [ ] iPhone 16: chủ đề mở, 8 bài đúng thứ tự; ≥ 2 bài chơi trọn; mọi bài decode.

## Phụ thuộc
Soạn sau SK-109 (thứ tự học); không chặn bởi pipeline.

## Quyết định đã ghi
- (pm 05/12) Giữ phương án A của `_topic.md` (tám bài theo Oak, ba bài năng lượng riêng), không áp phương án B, vì Duy muốn theo đúng thứ tự Oak. Ba bài 5–7 viết từ góc tự nhiên (nắng, gió, dòng nước mang năng lượng; cây dùng nắng; gió từ nắng sưởi không đều; vòng nước), máy của người chỉ là một ví dụ mỗi bài (G1).

## Câu hỏi còn mở
—

## Thảo luận
