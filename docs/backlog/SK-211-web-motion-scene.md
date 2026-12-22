# SK-211 · Web: cảnh động giải thích khái niệm

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [SK-188](SK-188-motion-scene-pilot.md) mục "Hợp đồng `motion_scene`"; [SK-189](SK-189-motion-scene-followups.md); [web-plan.md](../web-plan.md) mục 6; Duy giao 22/12

## Mục tiêu
Ba cảnh tuần trăng, tiếng vọng và sét chạy trên web giống app: bé đoán trước, xem, và kéo thanh để tự khám phá.

## Phạm vi
**Được sửa:** `apps/web/src/features/scene/**` (gồm `register.ts`), test của phần đó.

- **Tính cảnh** thuần TS, tách khỏi phần vẽ, theo `SceneEngine.swift`, `ScenePlayback.swift`, `SceneDriver.swift`: nội suy keyframe (`linear`, `ease_in`, `ease_out`, `ease_in_out`, `hold`), quỹ đạo, `run_seconds` mặc định 3 và tối đa 4.
- **Vẽ** khung 360 × 300 đơn vị, co theo bề rộng: ảnh, `lit_disc`, `wave_ring` (mặt nạ theo ảnh nền phủ khung), `glow_dots` (cùng dãy số với iOS), nhãn EN/VI. Hình lạ thì bỏ lớp đó.
- **Luồng** (`ScenePage.swift`; canvas `Discoverer-Scene`): câu đoán trước không tính điểm → chạy từng mốc kèm lời đọc → thanh kéo và nút từng bước. Nút sang trang mở khi đã đoán và tới mốc cuối.
- Thanh kéo là `input type="range"` thật, có nhãn và `alt` của mốc hiện tại; mũi tên trái/phải nhảy mốc.
- Giảm chuyển động: không tự chạy, mỗi mốc hiện ngay trạng thái cuối. Ẩn tab thì dừng.

## Ngoài phạm vi
Cảnh mới, sửa hợp đồng hay dữ liệu cảnh, Lottie, Rive, WebGL.

## Tiêu chí nghiệm thu
- [ ] Hàm tính cảnh khớp số trong test Swift của cảnh (chép bảng số sang test TS, ghi tên file nguồn), gồm 3 chấm đầu của `glow_dots`.
- [ ] Ba bài `he-mat-troi/04`, `am-thanh-quanh-ta/07`, `thoi-tiet-va-thien-tai/02`: ảnh chụp web ở từng mốc so với `content/.build/scene-review.html` (hoặc bản dựng lại bằng `tools/content-cli/scripts/scene-review`), tester duyệt bằng mắt, không lệch lớp hay mất nhãn.
- [ ] Đoán sai vẫn đi tiếp được, điểm và sao không đổi.
- [ ] Chạy hết cảnh bằng chuột, chạm và bàn phím; giảm chuyển động không có khung hình nào tự chạy.
- [ ] Lời đọc và mốc hình khớp nhau: mốc sau không chạy khi lời mốc trước chưa xong; clip lỗi thì cảnh vẫn đi tiếp.
- [ ] Ở 1280 × 640 thấy cùng lúc cảnh, lời giải thích và thanh kéo.

## Phụ thuộc
SK-204 (màn Học chừa chỗ trang cảnh, âm thanh).

## Quyết định đã ghi
- (22/12, pm) Tách khỏi SK-204: chỉ 3 bài dùng, hợp đồng riêng và dày; làm sau không chặn 158 bài Explorer và Discoverer còn lại.

## Câu hỏi còn mở
Không.

## Thảo luận
