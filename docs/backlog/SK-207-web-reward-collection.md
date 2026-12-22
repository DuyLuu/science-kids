# SK-207 · Web: Thưởng, Thẻ, Huy hiệu, Từ vựng

Trạng thái: done · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 5; spec SK-202; SK-022, SK-035, SK-086; Duy giao 22/12

## Mục tiêu
Xong bài bé thấy sao, thẻ mới và chuỗi ngày, rồi xem lại bộ thẻ, huy hiệu và từ vựng đã học.

## Phạm vi
**Được sửa:** `apps/web/src/features/{reward,collection}/**`, test của phần đó.

| Màn | Tham chiếu iOS | Canvas |
| --- | --- | --- |
| Thưởng | `RewardStep.swift`, `ExplorerRewardStep.swift` | `{Explorer,Discoverer,Scientist}-Reward`, `iPad-Reward-*` |
| Thẻ | `Collection/CardsTab.swift` | `Discoverer-Cards`, `iPad-Collection-*` |
| Huy hiệu | `Collection/{BadgesTab,StreakWeek}.swift` | `Discoverer-Badges` |
| Từ vựng | `Collection/{WordsTab,WordMemoryStore}.swift` | `Discoverer-Words` |

- **Thưởng:** sao theo `computeStars`, XP theo `computeLessonXP` (Explorer không hiện XP hay số câu đúng), thẻ sưu tầm lật được, chuỗi ngày, giấy vụn một lần, nút "Bài tiếp theo" / "Về hành trình" / "Xem bộ thẻ". Đóng tab ở Tổng kết thì bài vẫn đã được tính.
- **Thẻ:** một bộ mỗi chủ đề, thẻ có được khi xong bài, thẻ chưa có úp xuống ghi bài nào cho.
- **Huy hiệu:** sao, tuần này, sáu mạch, vòng tiến độ theo chủ đề đã xong.
- **Từ vựng:** bộ từ theo bài đã học, thẻ lật có hình, nghe EN/VI, đánh dấu đã nhớ.
- Mọi con số lấy từ `ProgressStore` và `lesson-engine`, cùng nguồn với chip ở Trang chủ.

## Ngoài phạm vi
Thử thách tuần, thẻ hiếm, xếp hạng, hộp quà ngẫu nhiên, chia sẻ ra ngoài, đồng bộ.

## Tiêu chí nghiệm thu
- [x] Làm trọn một bài mỗi nhóm tuổi: sao trên Thưởng, Trang chủ và Huy hiệu bằng nhau; làm lại bài kém hơn không làm giảm sao.
- [x] Explorer: Thưởng không có XP, không có số câu đúng.
- [x] Thẻ của bài vừa xong mở được, lật hai mặt bằng chuột, chạm và phím Enter; thẻ chưa có không lộ tên hay hình.
- [x] Chuỗi ngày: test với đồng hồ giả qua 3 ngày, một ngày nghỉ, qua nửa đêm giờ máy; khớp `computeStreak`.
- [x] Đánh dấu đã nhớ còn sau khi tải lại trang.
- [x] Giấy vụn chỉ ở Thưởng, một lần, và không có khi giảm chuyển động.
- [x] Ba cỡ màn không cuộn ngang; đi hết ba tab bằng bàn phím; axe không báo lỗi nghiêm trọng.

## Phụ thuộc
SK-201, SK-203 (kho tiến độ, điều hướng), SK-204 (khung bài, âm thanh), SK-205 (Tổng kết).

## Quyết định đã ghi
- Thưởng chỉ đọc `session.summary`; lượt học đã được ghi khi vào Tổng kết. Tải lại trang bài sau đó mở lượt mới, không ghi thêm.
- Nút "Bài tiếp theo" dùng chuỗi iOS `home.continue` ("Học tiếp" / "Continue") vì chưa có chuỗi riêng. Đích là bài kế trong cùng chủ đề; bài cuối chủ đề (kể cả bài cuối cùng) không có nút này, "Về hành trình" thành nút chính, như iOS không nhảy sang chủ đề khác.
- "Về hành trình" mở `/home/` (iOS: tab hành trình). Nút quay lại ở đầu bài giữ nguyên, về trang chủ đề.
- Discoverer và Scientist theo iOS A2: không có dòng "Ôn lại vào ngày mai để lấy sao thứ 3" dù canvas có. Explorer theo iOS: có dòng gợi ý theo số sao.
- Thẻ lật ở Thưởng theo ticket và canvas (iOS A2 in sẵn câu fact dưới thẻ). Explorer giữ sticker như iOS: chạm để dán, không lật.
- Chuỗi ngày ở Thưởng theo canvas, chỉ Discoverer/Scientist (Explorer không hiện số).
- Bộ thẻ: web có đủ mọi bài nên không có ô "+N bài sắp có" và dòng "Còn N chủ đề". Bộ của nhóm tuổi khác chỉ hiện khi đã có bài xong. Vẽ ba bộ một lần, cuộn tới đâu vẽ thêm.
- Bộ từ mở bằng `/words/?deck=<lesson id>` (không thêm route, vì `app/**` khoá). Thứ tự từ: chưa nhớ trước, như `WordReview` iOS.
- Tên các nút thẻ, bộ từ, huy hiệu lấy từ chữ đang hiện (cộng chữ ẩn), không đè bằng `aria-label`, để tên đọc khớp chữ nhìn thấy (axe `label-content-name-mismatch`).

- (22/12, phiên chính) Giữ `home.continue` ("Học tiếp") cho nút sang bài kế, không thêm chuỗi `web.reward.next_lesson`: chữ iOS đang dùng, bé đã gặp ở thẻ Học tiếp.
- (22/12, phiên chính) Nút quay lại ở đầu bài đổi tên sang `lesson.scientist.back` ("Về danh sách bài") cho mọi nhóm tuổi vì nút này mở trang chủ đề; đích giữ nguyên. Sửa ở `features/lesson/index.tsx` và ba file test tìm nút theo tên.

## Câu hỏi còn mở
Không.

## Thảo luận

- 22/12 dev → content-editor: nếu muốn đúng chữ "Bài tiếp theo" trên web thì thêm khoá (đề xuất `web.reward.next_lesson`, vi "Bài tiếp theo", en "Next lesson") vào tài liệu chuỗi web; hiện dùng `home.continue`. Đơn vị "XP" in thẳng như iOS in số, không có chuỗi.
- 22/12 dev → pm (file khoá, chỉ đề xuất): (1) `lesson.back` tiếng Anh/Việt đọc "Back to the journey" nhưng nút đầu bài về trang chủ đề, nên ở Thưởng có hai nút cùng tên đi hai nơi; nên đổi đích hoặc đổi tên nút đầu bài. (2) `LessonContext` chưa có `index`; Thưởng tự gọi `loadIndex()` (có cache), không cần sửa.
- 22/12 dev: `npm run typecheck` đạt; `npm test` 85/85; `e2e/207` 31 ca và `e2e/203/flows` 13 ca đạt chung một lượt (44/44); `e2e/208/full-lesson` 6/6 (đã cập nhật đoạn Thưởng). Chưa kiểm: Safari/iPad thật, màn đọc thật (VoiceOver), bản xuất tĩnh.
- 22/12 tester → dev, phiên chính: **FAIL, chưa commit.** Bảy tiêu chí đạt đúng như câu chữ (đã tick), nhưng có các lỗi ngoài câu chữ:
  1. **Chặn** · Thưởng rộng 744–khoảng 835 (iPad dọc): nút chính đè lên "Về hành trình", 59 px ở 744, 15 px ở 820, cả ba nhóm tuổi (`features/reward/reward.module.css:99-102`). Test đỏ: `e2e/207/tester.spec.ts`.
  2. **Lỗi** · Bài có bước Chơi: sau Thưởng bấm "Về hành trình" hay "Học tiếp", nút Back của trình duyệt mở lại bài vừa xong ở Khởi động và tạo lượt dở mới. Suy từ code: `router.replace` của `leave()` (`reward.tsx:36-41`) thay mục history mà `useBackToLearn` (`features/lesson/index.tsx`) đẩy thêm, mục bài cũ còn bên dưới. Test đỏ: `e2e/207/tester-export.spec.ts` (bản xuất tĩnh).
  3. **Lỗi** · `/words/?deck=<id bài chưa học>` mở được bộ từ và đánh dấu "Đã nhớ" được (`features/collection/words.tsx:98-101`). Phạm vi ghi "bộ từ theo bài đã học". Test đỏ: `tester.spec.ts`.
  4. **Lỗi nhẹ** · Ảnh thẻ mới ở 1280 × 640 cao 220, spec 1.2 ghi 260 (`reward.module.css:121`); cột trái rộng khoảng 474, spec mục 1 ghi 403 (`reward.module.css:109`).
  5. Góp ý: sticker Explorer ở 1280 × 640 còn 200 px (quy tắc màn thấp của điện thoại áp cả màn ngang, `reward.module.css:92`); ở 744 trở lên hai nút loa xếp dọc lệch dòng "Tap to turn the card" (canvas không có); loa tiếng Việt của Explorer không ghi "VI"; lật thẻ không được trình đọc màn hình báo lại; huy hiệu chưa bắt đầu không lõm xám như canvas.
- 22/12 tester: đã chạy `typecheck` đạt, `npm test` 85/85, `e2e/207` (của dev) cùng `203/flows` 44/44, `208/full-lesson` 6/6, ca mới của tester theo kết quả ở trên. Chưa kiểm: Safari, iPad thật, VoiceOver thật, điện thoại cảm ứng thật.
- 22/12 dev, vòng 2: đã sửa bốn lỗi và các góp ý của tester.
  - Chân màn: 744–1023 hai nút phụ một hàng, nút chính một hàng dưới, sát phải; từ 1024 cột trái `clamp(340px, min(31.5vw, 403px), 420px)`, khe 56, nút chính rộng hết cột, hai nút phụ một hàng dưới nó. Ba nút vừa 403, không co chữ; ở cột 340 (1024–1179) hai nút phụ bỏ biểu tượng để nhãn còn một dòng.
  - Back của trình duyệt: mục history của Chơi được gỡ ngay khi rời Chơi (và sau khi tải lại), `features/lesson/index.tsx`.
  - `/words/?deck=<bài chưa học>` đưa về danh sách Từ vựng; id không có thật vẫn báo không tìm thấy.
  - Loa tiếng Việt của Explorer: iOS (`ExplorerRewardStep.swift`) không có nút loa nào ở màn này (chạm sticker mới đọc), nên không có nhãn "VI" để theo; web giữ nút loa trơn như cũ.
  - Lời báo khi lật thẻ dùng `cards.detail.front_a11y`/`back_a11y` và `words.card.front_a11y`/`back_a11y`; không thiếu chuỗi.
- 22/12 dev → pm, theo dõi ở SK-208 (chưa sửa): hai tab cùng làm một bài có thể khiến sao ở Thưởng thấp hơn Trang chủ (hiếm).
- 22/12 tester, vòng 2: **PASS có điều kiện.** Bốn lỗi vòng 1 đã hết trên bản dev và bản xuất tĩnh (nội dung `7787bcf94c0f`). Sửa hai lỗi dưới đây rồi mới commit:
  1. **Lỗi** (chỉ bản debug, làm đỏ bộ test có sẵn) · mở bài bằng `&step=play`, xong Chơi bấm đi tiếp thì bị kéo lại Chơi. `startAt` là object mới mỗi lần vẽ (`features/lesson/index.tsx:34`), `history.back()` mới của `useBackToLearn` làm `Lesson` vẽ lại, effect dòng 138 tạo lại phiên với `startAt`. Đỏ: `e2e/206/behaviour.spec.ts:382` ca 120 ms. Địa chỉ không có `&step` thì không bị. Đề xuất: `useMemo` theo `params.get('step')`.
  2. **Lỗi** (mới ở vòng 2) · Explorer, rộng 744–1023 mà thấp: sticker to tới 400 px bất kể chiều cao (`reward.module.css:104`). Ở 1023 × 768 chỉ thấy 288/414 px sticker, mất tên và loa; ở 768 × 1024 loa tiếng Việt bị cắt 13 px; ở 844 × 390 cả màn chỉ còn lời khen. Đỏ: `e2e/207/tester-round2.spec.ts` (ca 1023 × 768).
  - Góp ý: rộng 1180 (và các cỡ dưới khoảng 1280 có biểu tượng) nhãn "Back to the journey" / "See my cards" xuống hai dòng, không cắt chữ.
  - `e2e/207/round2.spec.ts` trước đây không hề kiểm chữ Việt (ghi hồ sơ sai khoá, `en_first` và `bilingual` đều in tiếng Anh); tester đã sửa thành `vi_first` ở khoá `one`, chạy lại đạt.
- 22/12 tester, vòng 2 đã chạy: `e2e/207` (collection, reward, round2, tester), `203/flows`, `206` 110 đạt 1 đỏ; `208/full-lesson`, `208/sk203-204`, `204/learn`, `204/audio` 39/39; `tester-export` 3/3 trên bản tĩnh; `tester-round2` chân màn, lịch sử, bộ từ. Chưa kiểm: Safari (lịch sử của Safari và vuốt Back trên iOS), thiết bị cảm ứng thật, VoiceOver thật.
- 22/12 phiên chính, vòng 3 (hai lỗi tester tìm ra ở vòng 2, sửa trực tiếp):
  - `features/lesson/index.tsx`: `startAt` giữ nguyên một object tới khi địa chỉ đổi, nên `history.back()` không còn mở lại phiên ở Chơi khi vào bằng `&step=play` (chỉ bản debug).
  - `reward.module.css`: rộng 744–1023 sticker Explorer co theo chiều cao còn lại; 1023 × 768 thấy trọn sticker, tên và loa. Điện thoại xoay ngang (cao dưới 640) thẻ nằm cạnh lời khen, ba nút một hàng, vẫn phải cuộn một chút tới nút. Cột trái dưới 403 (1024–1279) bỏ biểu tượng ở hai nút phụ để nhãn một dòng.
  - Đã chạy: `e2e/207` + `206/behaviour` + `208/full-lesson` 103/103; sau khi chỉnh cỡ sticker lần cuối chạy lại các ca Explorer 7/7; unit 85/85; `typecheck` đạt. Đã xem ảnh 744, 844 × 390, 1023, 1180.
  - Còn lại, không chặn: thẻ của Discoverer và Scientist ở 1023 × 768 phải cuộn trong khung mới thấy nút loa.
