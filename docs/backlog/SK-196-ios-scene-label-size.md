# SK-196 · Nhãn trong cảnh động đọc được trên iPhone

Trạng thái: todo · Ngày: 2026-12-23 · Phụ trách: ios-dev (hỏi designer cỡ chữ) · Tester: tester
Nguồn: tester SK-195 lỗi 2; [SK-188](SK-188-motion-scene-pilot.md) (spec "Nhãn trên cảnh"), [SK-211](SK-211-web-motion-scene.md)

## Mục tiêu
Bé đọc được chữ nằm trong hình của cảnh động trên iPhone.

## Hiện trạng
- Nhãn 11 u thu theo bề rộng hình (`MotionSceneCanvas.swift`, `SceneLabelStyle`). Trên iPhone 16 cảnh rộng khoảng 209 pt ở trang chạy, nên chữ khoảng 6,4 pt; trang giải thích 7–8 pt.
- Cả 9 cảnh (3 cảnh SK-188 và 6 cảnh SK-195) cùng bị. Lời đọc dưới hình vẫn to.

## Phạm vi / Ngoài phạm vi
- Trong: cỡ chữ tối thiểu của nhãn, hoặc cho hình to hơn; nhãn không tràn khỏi tờ giấy, không chạm nhau (web đã có luật tự lùi vào, xem `apps/web/src/features/scene/canvas.tsx`).
- Ngoài: đổi hợp đồng `motion_scene`, đổi nội dung cảnh.

## Tiêu chí nghiệm thu
- [ ] iPhone 16, song ngữ: mọi nhãn của 9 cảnh đạt cỡ chữ tối thiểu designer chốt (đề xuất ≥ 9 pt), đo ở trang chạy, lúc cảnh nhỏ nhất, không tràn tờ giấy, không đè nhau hay đè vật chính.
- [ ] iPad giữ như cũ.
- [ ] `SK188RealPackScenesUITests` và `SK195RealPackScenesUITests` đạt.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- (23/12, phiên chính) Tách khỏi SK-195 vì nguyên nhân là bố cục chung có từ SK-188, không phải nội dung 6 cảnh mới.

## Thảo luận
