# SK-208 · Web: kiểm toàn bộ trước khi đưa lên mạng

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: tester (dev sửa lỗi) · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 8; tiêu chí của SK-200 → SK-211; Duy giao 22/12

## Mục tiêu
Biết chắc cả 228 bài chạy trọn trên web và điểm giống app, trước khi mời ai dùng thử.

## Phạm vi
**Được sửa:** `apps/web/e2e/**`, `apps/web/playwright.config.ts` (project cho ba cỡ). Lỗi thì ghi ở Thảo luận kèm bước tái hiện, dev của ticket gốc sửa.

Chạy trên bản đã xuất (`npm run build` + `npm run preview`), Google Chrome có sẵn (`channel: 'chrome'`), headless, `--mute-audio`, chính sách chặn tự phát tiếng bật.

1. **Quét 228 bài** ở 1280 × 720: mở từng bài, đi qua mọi bước bằng `&step=`; bắt lỗi console, yêu cầu hỏng, ảnh không hiện, bước bị bỏ, dạng thiếu renderer. Ra bảng bài × bước.
2. **Trọn luồng như bé thật** ở 390 × 844 (cảm ứng), 820 × 1180 (cảm ứng), 1280 × 640 (chuột): hồ sơ mới → một bài mỗi nhóm tuổi → Thưởng → Thẻ. Chín lượt.
3. **So với iOS:** cùng `attempt_id` và cùng câu trả lời cho ba bài mẫu, điểm, sao, XP và thứ tự lựa chọn bằng kết quả engine Swift (qua test vector hoặc kết quả ghi sẵn).
4. **Bàn phím:** một bài mỗi nhóm tuổi chỉ dùng bàn phím.
5. **Trợ năng:** axe trên mọi màn và mọi dạng câu; phóng chữ 200%; giảm chuyển động.
6. **Mạng và lưu trữ:** mất mạng giữa bài, clip 404, ảnh 404, IndexedDB bị chặn, hai tab cùng mở, tải lại giữa Quiz.
7. **Riêng tư:** ghi mọi yêu cầu mạng của một lượt trọn luồng: chỉ tới app và server nội dung, không cookie, tên bé không xuất hiện trong URL hay yêu cầu nào.
8. **Safari thật** trên máy này: một bài mỗi nhóm tuổi, bằng tay hoặc `safaridriver` nếu đã bật sẵn; ghi phiên bản, dạng audio đã dùng. Không tự bật quyền hệ thống.

## Ngoài phạm vi
Tải nhiều người dùng, iPhone và iPad thật (Duy, `cho-duy.md` 23e), nội dung bài đúng hay sai.

## Tiêu chí nghiệm thu
- [ ] Quét 228/228 bài: 0 lỗi console, 0 yêu cầu hỏng, 0 bước bị bỏ ngoài dự kiến. Số bài đọc từ `index.json`, lệch 64 / 97 / 67 thì đỏ.
- [ ] Chín lượt trọn luồng xanh.
- [ ] Ba bài so với iOS bằng nhau hoàn toàn.
- [ ] axe: 0 lỗi mức nghiêm trọng trở lên; chữ 200% không mất nút nào.
- [ ] Mục 7: danh sách tên miền trong báo cáo chỉ có app và server nội dung.
- [ ] Trang `/home` và một bài: dữ liệu tải lần đầu được ghi lại (KB JS, KB nội dung, thời gian tới lúc bấm được trên máy này) để SK-209 có số nền.
- [ ] Tối đa 3 vòng sửa; lỗi còn lại ghi vào `docs/cho-duy.md` hoặc ticket mới, có mức nặng nhẹ.
- [ ] README của `apps/web` ghi lệnh chạy lại từng phần.

## Phụ thuộc
SK-203, 204, 205, 206, 207, 210, 211.

## Quyết định đã ghi
- (22/12, pm) Mỗi đợt đã có lượt kiểm riêng; ticket này kiểm phần chỉ thấy được khi ghép đủ, không chạy lại mọi test đơn lẻ nhiều lần.

## Câu hỏi còn mở
Không.

## Thảo luận
- (22/12, phiên chính, từ SK-203) `/credits` từng không hiện dòng nào trong 30 giây ở hai lượt test lúc máy đầy swap, sau đó 9/9 và 25/25 không lặp lại. Nếu gặp lại, xem `error-context.md` là đang tải, báo lỗi mạng hay trang trắng.
