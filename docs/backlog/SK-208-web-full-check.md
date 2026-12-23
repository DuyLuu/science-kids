# SK-208 · Web: kiểm toàn bộ trước khi đưa lên mạng

Trạng thái: in_progress · Ngày: 2026-12-22 · Phụ trách: tester (dev sửa lỗi) · Tester: tester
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
- [x] Quét 228/228 bài: 0 lỗi console, 0 yêu cầu hỏng, 0 bước bị bỏ ngoài dự kiến. Số bài đọc từ `index.json`, lệch 64 / 97 / 67 thì đỏ.
- [x] Chín lượt trọn luồng xanh.
- [x] Ba bài so với iOS bằng nhau hoàn toàn.
- [ ] axe: 0 lỗi mức nghiêm trọng trở lên; chữ 200% không mất nút nào.
- [ ] Mục 7: danh sách tên miền trong báo cáo chỉ có app và server nội dung.
- [ ] Trang `/home` và một bài: dữ liệu tải lần đầu được ghi lại (KB JS, KB nội dung, thời gian tới lúc bấm được trên máy này) để SK-209 có số nền.
- [ ] Tối đa 3 vòng sửa; lỗi còn lại ghi vào `docs/cho-duy.md` hoặc ticket mới, có mức nặng nhẹ.
- [ ] README của `apps/web` ghi lệnh chạy lại từng phần. (Phần A đã ghi.)

## Phụ thuộc
SK-203, 204, 205, 206, 207, 210, 211.

## Quyết định đã ghi
- (22/12, pm) Mỗi đợt đã có lượt kiểm riêng; ticket này kiểm phần chỉ thấy được khi ghép đủ, không chạy lại mọi test đơn lẻ nhiều lần.

## Câu hỏi còn mở
Không.

## Thảo luận
- (22/12, phiên chính, từ SK-203) `/credits` từng không hiện dòng nào trong 30 giây ở hai lượt test lúc máy đầy swap, sau đó 9/9 và 25/25 không lặp lại. Nếu gặp lại, xem `error-context.md` là đang tải, báo lỗi mạng hay trang trắng.
- (23/12, phiên chính) Chia hai lượt chạy tuần tự: phần A là mục 1, 2, 3; phần B là mục 4 → 8 và số nền cho SK-209. Việc các ticket trước để lại cho phần B:
  - SK-210: dải báo mất mạng đè dòng tên bài ở màn thấp chữ 200%; `vi_first` 844 × 390 câu cho người lớn bị cắt đáy; thẻ Đọc 1280 × 640 chữ 200% vẫn cuộn trong.
  - SK-210: làm thí nghiệm ở lượt 1 rồi "Làm sau" ở lượt 2 thì bài lại mang nhãn "để dành"; so với `ScientistSession.swift`.
  - SK-211: bước nhảy của thanh kéo cảnh động khi tăng giảm bằng trình đọc màn hình.
- (23/12, tester, phần A: mục 1, 2, 3; gói `17f6051dd2d4`, bản đã xuất, Google Chrome headless tắt tiếng)
  - **Mục 1, quét 228 bài** 1280 × 720, bản xuất debug: 64 / 97 / 67, 2.915 bước (548 Khởi động, 228 Học/Đọc, 228 Chơi, 20 Thí nghiệm, 1.368 Quiz, 67 Câu hỏi mở, 228 Tổng kết, 228 Thưởng), 3.814 màn kể cả trang trong bước, 1.622 s. 0 lỗi console, 0 yêu cầu hỏng, 0 yêu cầu ra ngoài localhost, 0 bước bị engine bỏ, 0 thẻ giữ chỗ, 0 cuộn ngang; 100.185 tệp hình và clip của bài HEAD đều tải được. **1 bước đỏ** (lỗi L1). Bảng: `apps/web/test-results/208-sweep/{sweep.csv,summary.json}`. Quét chạy với "Tự đọc" tắt, nên không kiểm khoá nghe.
  - **Mục 2, chín lượt** bản xuất không debug, `/welcome` → bài → Thưởng → Thẻ → hành trình: 9/9 xanh (9,6 phút). Bài: Explorer `f8d6eae8` (3 cỡ); Discoverer cảnh động `ab69269f` (390, 1280), `b162b1ad` (820); Scientist thí nghiệm `fdf2deba` (390, 1280), `0827b01c` không thí nghiệm (820). Hai cỡ cảm ứng dùng chạm (`tap`) trên Chrome giả lập, không phải máy thật. Lượt chạy đầu 7/9: hai lượt `ab69269f` đỏ do test không cuộn tới bộ thẻ phía dưới; sửa test rồi chạy lại cả chín.
  - **Mục 3, so với iOS:** biên dịch nguyên nguồn `SKKit` (chỉ đọc) thành chương trình Mac Catalyst, chạy `LessonSession` thật, không simulator (`e2e/208/ios/`). Chín lượt ở mục 2 (cùng `attempt_id`, cùng câu trả lời): 55 thứ tự lựa chọn đọc từ DOM, điểm, sao, XP, 54 câu quiz bằng nhau. Thêm: 228 bài × 6 lượt giữa `lesson-engine` và iOS: 1.368 lượt, 8.544 thứ tự, 8.208 câu quiz, **0 lệch** (tự kiểm: đổi `attempt_id` phía Swift thì báo lệch). Không phủ: giao diện iOS, ván Chơi (chỉ đưa cờ đã chơi xong), chuỗi ngày.
  - **Chặn:** không có.
  - **Lỗi L1** (nội dung, đã ở `cho-duy.md` mục 4; → pm): bài `547449b6` (Discoverer, *Các châu lục và đại dương*), Học trang 5/6, ô "Việt Nam" không có hình; web hiện "Hình chưa hiện được" như thể mạng lỗi. Tái hiện: `/lesson/?id=547449b6-09ca-4800-82fd-3c943a13c8ba&step=learn` (bản debug), bấm mũi tên tới trang 5; thấy ở 1280 × 720. Mong đợi: có bản đồ (nguồn nhà nước, đủ Hoàng Sa, Trường Sa) hoặc ô không báo lỗi. Nguyên nhân: gói không có `asset` cho `learn[0].groups[4].image`; `src/ui/content-picture.tsx` dùng chung một câu cho thiếu hình và tải hỏng. Đây là hình nội dung duy nhất thiếu trong 228 bài.
  - **Góp ý G1** (→ dev, designer): từ Thưởng bấm "Xem thẻ", trang Bộ thẻ mở ở đầu; thẻ vừa nhận có thể nằm dưới và chưa được dựng (`ab69269f` ở 390 × 844: màn thứ 3). Bé thấy toàn ô "?". `src/features/collection/cards.tsx`. Chưa so với iOS.
  - **Góp ý G2** (→ content-editor, ios-dev): bộ thẻ `living_things` (Explorer, *Sinh vật sống ở đâu?*) không có khoá `collectible.set.living_things` trong `Localizable.xcstrings`, nên tiêu đề chỉ là "Thẻ" (web; iOS đọc cùng bảng chữ).
  - **Chạy lại** (từ `apps/web`):
    ```sh
    SK_DIST_DIR=.next-208 NEXT_PUBLIC_SK_DEBUG=1 npm run build && PORT=3208 SK_DIST_DIR=.next-208 npm run preview   # cửa sổ riêng
    SK_SWEEP=1 PORT=3208 npx playwright test e2e/208/sweep-all.spec.ts --workers=1 --reporter=line --output=test-results/208-tmp
    SK_DIST_DIR=.next-208r npm run build && PORT=3209 SK_DIST_DIR=.next-208r npm run preview                        # tắt 3208 trước
    PORT=3209 npx playwright test e2e/208/full-lesson.spec.ts --workers=1 --reporter=line --output=test-results/208-tmp
    e2e/208/ios/build.sh /tmp/sk208-ios
    node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk
    node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk --records test-results/208-full
    ```
- (23/12, phiên chính) Xử lý ba chỗ của phần A:
  - **L1:** ô chưa có hình trong gói vẽ mảnh giấy trống, không còn câu "Hình chưa hiện được" (iOS vẽ `PlaceholderArt`). Câu đó chỉ dành cho hình tải hỏng. Bản đồ vẫn chờ Duy (`cho-duy.md` mục 4). Lượt quét ghi bài này là ngoại lệ có tên; ô thiếu hình ở bài khác vẫn đỏ.
  - **G1:** từ Thưởng, trang Bộ thẻ mở đúng tại thẻ vừa nhận (`/cards/?new=<id bài>`). iOS chưa có, đề xuất cho ios-dev.
  - **G2:** thêm khoá `collectible.set.living_things` ("Living things cards" · "Thẻ sinh vật", chữ đã đề xuất ở SK-046) vào `Localizable.xcstrings` và bảng chữ web. App iOS nhận ở lần build sau, chưa chạy thử trên iOS.
- (23/12, phiên chính, đọc mã) Nhãn "để dành" sau khi bấm "Làm sau" ở lượt 2: web giống iOS. Cả hai chỉ nhìn cờ `experiment_done` của lượt đang học (`ScientistSession.swift:130`, `session.ts:404`), nên bài đã làm thí nghiệm ở lượt 1 vẫn mang nhãn nếu lượt 2 để lại. Giữ nguyên; phần B không cần kiểm lại.
  - Chạy sau khi sửa: chín lượt trọn luồng trên bản xuất không debug 9/9 (thẻ mới phải nằm trọn trên màn hình khi trang mở); `e2e/207` + `e2e/200/ui` + `e2e/208/missing-picture` đạt; web 113/113. Chưa chạy lại lượt quét 228 bài sau khi sửa; phần B quét lại bài `547449b6`.
