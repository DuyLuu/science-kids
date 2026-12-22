# SK-206 · Web: Chơi xếp giỏ và bảng sắp xếp

Trạng thái: done · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 6; spec SK-202; SK-071, SK-078, SK-079, SK-080; Duy giao 22/12

## Mục tiêu
Bé chơi được hai trò của app trên web bằng kéo thả, chạm hoặc bàn phím, cách nào cũng xong được bài.

## Phạm vi
**Được sửa:** `apps/web/src/features/play/**` (gồm `register.ts`), test của phần đó.

- **`sort_into_groups`** (Explorer 50 bài, Discoverer 43):
  - Discoverer: mọi giỏ cùng lúc, có tên giỏ (`SortStep.swift`, `SortBasket.swift`, `PlaySort.swift`, `PlayShelf.swift`, `ShelfOrder.swift`; canvas `Discoverer-Play-Sort`, `iPad-Play-Sort-*`).
  - Explorer: từng giỏ một khi `rules.play_mode = one_group_at_a_time` (`OneBasketSortStep.swift`, `OneBasketBubble.swift`; canvas `Explorer-Play-OneBasket`, `iPad-Play-OneBasket-*`).
- **`arrange_board`** (Explorer 14, Discoverer 54, Scientist 67), bốn kiểu `row`, `cycle`, `axis`, `stack` (`ArrangeStep.swift`, `ArrangeBoardView.swift`, `ArrangeSession.swift`, `ArrangeBoardGeometry.swift`, `ArrangeFit.swift`; canvas `*-Arrange-*`, `iPad-Arrange-*`): Explorer đặt từng ô và được nói ngay, hai nhóm kia đặt hết rồi Kiểm tra. Có mũi tên, vạch trục, ảnh nền, thẻ đặt sẵn.
- **Dạng câu hỏi `arrange_board` trong Quiz** (2 câu): cùng bảng, đăng ký vào `questionBody`; mỗi lần Kiểm tra có chấm là một lượt thử.
- **Ba cách chơi, cùng kết quả:**
  1. kéo thả bằng Pointer Events (chuột và cảm ứng, không dùng HTML5 drag vì không chạy trên cảm ứng); thả ra ngoài thì thẻ về chỗ;
  2. chạm hoặc bấm chuột, nghĩa của cú chạm theo đúng iOS từng kiểu (bảng dưới);
  3. bàn phím: Tab tới thẻ, **Enter làm đúng việc cú chạm làm** ở kiểu đó.

  | Kiểu | Chạm / Enter trên thẻ | Sau đó |
  | --- | --- | --- |
  | Xếp giỏ Explorer, từng giỏ một | Là câu trả lời luôn: "có thuộc giỏ này không" | Không có bước chọn chỗ |
  | Bảng Explorer, từng ô một | Là câu trả lời luôn cho ô đang sáng | Không có bước chọn chỗ |
  | Xếp giỏ Discoverer | Mở hình to (`PlayZoomSheet`), đọc tên, có hàng giỏ nhỏ | Chọn giỏ trong tờ hình to (nút thật, Tab + Enter), Esc đóng tờ |
  | Bảng Discoverer, Scientist | Nhấc thẻ | Chạm ô, hoặc mũi tên chọn ô rồi Enter; Esc trả thẻ; chạm thẻ trong ô thì lấy ra |
- Đang kéo thì trang không cuộn; ngoài lúc kéo thì vuốt cuộn bình thường. Thẻ đang nhấc và nơi thả đọc được bằng trình đọc màn hình.
- Lời thoại Na, chuyển động đúng/sai và giấy đặt xuống theo iOS; giảm chuyển động thì thẻ tới chỗ ngay (canvas `*-RM`).

## Ngoài phạm vi
Trò mới, kiểu bảng chưa có bài dùng, đổi luật chấm hay `rules.json`.

## Tiêu chí nghiệm thu
- [x] Test Playwright chơi xong một bài mỗi loại bằng **từng** cách kéo, chạm, bàn phím: giỏ nhiều nhóm, giỏ từng nhóm, bảng `row`, `cycle`, `axis`, `stack`. Trạng thái cuối bằng kết quả (tester 22/12: flows 28/28.) `sortIntoGroups`/`arrangeBoard` của engine.
- [x] Kéo bằng cảm ứng (Playwright `hasTouch`) không cuộn trang; kéo ra ngoài rồi thả thì thẻ về khay. (tester 22/12: đạt; ca tự cuộn ở mép đỏ 1 lần, xem Thảo luận.)
- [x] 228/228 bài mở được bước Chơi ở 390 × 844 và 1280 × 640 (gói 21/12: bài nào cũng có một trò): không thẻ nào tràn khung, không nhãn bị cắt, mọi giỏ và ô đều thấy hoặc cuộn tới được. Script in danh sách bài có bảng nhiều ô nhất và nhãn dài nhất, kèm ảnh chụp. (tester 22/12: theo lượt quét của dev, tester đọc `layout.spec.ts`, không chạy lại theo lời giao. Không gồm nút Kiểm tra, xem Thảo luận.)
- [x] Hai câu `arrange_board` trong Quiz làm được và ghi đúng số lượt. (tester 22/12: 2/2.)
- [x] Tải lại trang giữa trò: thẻ đã đặt còn nguyên chỗ. (tester 22/12: 4/4. Số lần sai và lượt Kiểm tra không giữ, giống iOS và engine.)
- [x] Vùng chạm thẻ ít nhất 72 / 56 / 48 px; focus bàn phím luôn thấy; giảm chuyển động không có thẻ bay. (tester 22/12: đạt trên Chrome.)
- [x] (phiên chính chốt 22/12) Điện thoại dưới 744 px: nút Kiểm tra của bảng ở bước Chơi dính đáy vùng nhìn thấy như trong Quiz. (vòng 2, 22/12: dev quét 228 bài ở 390 × 844 và 390 × 700, nút nằm trong màn lúc mới mở; trước đó khuất ở 101/121 và 121/121 bảng.)

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard Chơi. Song song SK-203, 204, 205.

## Quyết định đã ghi
- (22/12, pm) Không dùng thư viện kéo thả: hai trò này cần hình học bảng riêng, engine đã giữ trạng thái, phần còn lại chỉ là con trỏ và focus.
- (22/12, phiên chính, content-editor nêu) Bản đầu của ticket ghi "chạm chọn thẻ rồi chạm giỏ" cho mọi kiểu; đối chiếu `OneBasketSortStep.swift`, `SortStep.swift`, `ArrangeBoardView.swift` thì iOS có ba nghĩa khác nhau. Web theo iOS vì với Explorer, chạm là trả lời; thêm một bước chọn chỗ làm bé 5–7 tuổi rối và lệch số lần sai. Mẹo bàn phím hiện theo kiểu đang chơi.

- (22/12, dev) Chạm liền tay: cùng một thẻ hoặc ô trong 400 ms chỉ tính một lần; mũi tên đi tiếp không nhận cú bấm thứ hai ngay sau nước đi cuối (`features/play/guard.ts`, dùng `SETTLE_MS` và `useSettling` của quiz). Lý do: Explorer chạm là trả lời, chạm đúp sẽ thành hai lần sai.
- (22/12, dev) Gợi ý chỉ mất khi thả thẻ, không mất lúc nhấc: chữ ngắn lại sẽ làm thẻ dời khỏi ngón tay. Thả ra ngoài thì gợi ý còn nguyên. Không giữ chiều cao bóng thoại theo câu dài nhất từng nói vì lại để trống nửa bóng; chạm lần hai cùng chỗ trong 400 ms bị bỏ, nên bóng đổi chiều cao không làm chạm nhầm.
- (22/12, dev) Kéo thẻ tới sát mép trên hoặc dưới màn thì trang tự cuộn: trên điện thoại 390 × 844 phần lớn bài phải cuộn, không có cái này thì không kéo được từ khay tới ô khuất. Ngón tay giữ 200 ms mới nhấc ở trang cuộn được, vuốt ngay thì cuộn.
- (22/12, dev) Thẻ "+10 XP" đứng cùng cột với Na (không đè chữ hay loa): header do khung bài giữ (tệp khoá), chưa có chỗ cho thẻ này.
- (22/12, dev) Câu `arrange_board` trong Quiz từ 1024 px: khay một hàng, bảng thấp theo chiều cao cửa sổ (`questionBoardHeight`), mẹo phím cùng hàng với Kiểm tra. DOM `data-testid="arrange" > div > [data-testid="arrange-check"]` giữ nguyên cho `.checkBar` của quiz.

- (22/12, dev, phiên chính nêu) Bảng vòng: ô nhỏ hơn và đặt thưa hơn iOS (bảng 5, 6 ô trên điện thoại; 6 ô cao 480 thay vì 420; bảng rộng co ô theo số ô) để mũi tên nào cũng thấy. Test `arrows.test.ts` đo mọi bảng của 228 bài ở ba cỡ.
- (22/12, dev, phiên chính nêu) Điện thoại: bóng thoại chỉ cao theo câu đang nói (bỏ giữ chỗ cho câu dài nhất, nên bên dưới có thể xê dịch khi đổi câu); xếp giỏ Discoverer tối đa 6 thẻ thì khay 2 cột.

## Kết quả (dev, 22/12, chờ tester)
- Đã làm: `sort_into_groups` (hai kiểu), `arrange_board` (bốn kiểu), câu hỏi `arrange_board`, test `apps/web/e2e/206/**`, unit hình học và mũi tên.
- `npm run typecheck` sạch; `npm test` 77/77.
- Playwright (Chrome, 1 worker, tắt tiếng): `e2e/206/flows` + `behaviour` 49/49; `e2e/206/layout` 3/3; `e2e/208/lessons.spec.ts` 15/15 (hết ca đỏ `arrange_board`); `e2e/205/fixes.spec.ts` 31/31.
- Quét 228 bài, 0 bài lỗi ở cả ba cỡ. Phải cuộn dọc: 205 bài ở 390 × 844, 10 bài ở 820 × 1180, 0 bài ở 1280 × 640. Vùng chạm nhỏ nhất: 64 / 88 / 76 px.
- Bảng nhiều ô nhất: `1ab2572a…` (row, 6 ô). Nhãn dài nhất: `519056eb…` "Mặt Trời, Trái Đất và các hành tinh hình thành".
- Chưa kiểm: Safari, máy cảm ứng thật, trình đọc màn hình.

## Câu hỏi còn mở
Bảng 8 ô ở 1280 × 640 có thể không vừa với cỡ thẻ của iPad: → designer chốt cỡ thu nhỏ trong SK-202.

## Thảo luận

- (22/12, phiên chính, từ SK-205) Ở 1280 × 640, nút Kiểm tra của câu `arrange_board` trong Quiz (bài `987bdfd1…`, quiz câu 5) gần như nằm dưới mép màn: bảng và khay phải vừa để nút luôn thấy. Trên điện thoại, `quiz.module.css` (`.checkBar`) cho nút của bảng dính đáy bằng cách chọn theo DOM của `features/play` (`data-testid="arrange"`): đổi cấu trúc DOM thì báo lại để sửa bên quiz. Khung câu hỏi chặn chạm trong 400 ms đầu sau khi bấm đi tiếp.
- (22/12, phiên chính, từ SK-205) Trong bước Chơi cũng phải chống bấm đúp: hai lần bấm sát nhau vào Kiểm tra hoặc nút đi tiếp không được mất lượt hay nhảy qua một màn.
- (22/12, dev) Khoá `web.play.keys.*` và `web.play.a11y.*` chưa có trong `src/i18n/web.json`; mình đặt ở `features/play/strings.json`, chữ lấy từ `content/ui/SK-202-web-strings.md`. → phiên chính: muốn dồn về `web.json` thì chuyển cả khối.

- (22/12, tester) **Kết luận: PASS có điều kiện.** Sáu tiêu chí gốc đạt; còn ba việc, việc 1 cần sửa trước commit. Chạy: `206/flows` + `behaviour` một lượt 48/49; `208/full-lesson` 5/5 bản dev, 3/3 bản xuất tĩnh; `npm test` 77/77; `tsc` sạch. → dev
  1. **Lỗi: nút Kiểm tra không dính đáy trên điện thoại** (`features/play/play.module.css` `.arrangeFoot`; quiz chỉ dính trong `.content` của `quiz.module.css:442`). Phần nút nằm dưới mép vùng cuộn, đo lúc mới mở bảng: 390 × 844 có 101/121 bảng, trung vị 113 px, nặng nhất 322 px; 390 × 700 cả 121 bảng, trung vị 241 px, nặng nhất 466 px. Nặng nhất: vòng 6 ô của Scientist (`c3b2ceda`, `287b0118`, `5488422d`, `76dd2de6`, `c4651cf4`), rồi tầng 5 ô (`fe13f449`, `1024beec`, `4d6e4679`; 265 / 409 px). Ở 844: vòng 25/25, tầng 19/19, hàng 38/42, trục 19/35.
  2. **Lỗi vừa: thả sát mép dưới ô lúc được lúc không.** Nơi thả đang sáng bị nhấc lên 10 px (`play.module.css:301`), giỏ 6 px (`:171`), trong khi `drag.ts:148-153` dò bằng `elementFromPoint`, nên ngón tay ở 10 px cuối rơi ra ngoài rồi vào lại theo từng nhịp di chuyển. Tái hiện: 390 × 700, bảng tầng Scientist, kéo thẻ tới ô cuối, dừng cách mép dưới 3 px, nhích 1 đến 4 lần rồi thả: 1 và 2 lần thì vào ô, 3 và 4 lần thì thẻ về khay. Mong đợi: thả trên ô nhìn thấy thì vào ô. Giỏ cùng cách làm nhưng chưa đo.
  3. **Lỗi nhẹ: gợi ý của Discoverer ở "Cả hai" in cả tiếng Việt** (`all-baskets.tsx:107`, `parts.tsx:64`). iOS chỉ in tiếng Anh cho câu gợi ý (`PlayParts.swift`, `isHint`), đọc vẫn EN rồi VI. Câu của bài và feedback in hai thứ tiếng là đúng iOS.
  - Góp ý: sau khi đặt thẻ vào ô, vùng `status` vẫn đọc "<thẻ>, lifted" (`board.tsx`, `said` không đổi khi đặt); Explorer đặt đúng không có lời báo mới cho trình đọc màn hình.
  - Góp ý: điện thoại, Explorer: hàng thẻ xê 22 px sau một cú chạm ở 6/64 bài (bóng thoại đổi chiều cao; iOS giữ chiều cao theo câu dài nhất). Dev đã ghi là quyết định.
  - Test chập chờn: `behaviour.spec.ts:14` (giữ thẻ ở mép thì trang cuộn) đỏ trong lượt chạy (scrollTop giữ 317), là ca đầu tiên khi server dev còn nguội. Script chẩn đoán cùng thao tác cuộn 317 → 0 cả 3 lần. Chưa rõ nguyên nhân.
  - Chưa kiểm: Safari, máy cảm ứng thật, trình đọc màn hình thật, thoát bằng nút Back rồi vào lại giữa trò, dải thẻ cuộn ngang bằng ngón tay (bảng thử không tràn), kéo chuột kèm lăn bánh xe.
- (22/12, tester) Đi trọn bài từ `/welcome` (`e2e/208/full-lesson.spec.ts`): Explorer `f8d6eae8`, Discoverer `b162b1ad` ở 390 × 844 và 1280 × 640; Scientist `0827b01c`, `fdf2deba` ở 390 × 844. Đều về được hành trình, 2 sao (đúng luật ngày đầu), chuỗi 1, XP trong bản ghi 0 / 90 / 90, không lỗi console, tối đa một giọng. Thưởng (SK-207) là thẻ "REWARD", nút Sau tắt, ra bằng nút quay lại ở đầu trang. Đọc, Thí nghiệm, Câu hỏi mở (SK-210) là thẻ chỉ có tên bước, đi tiếp bằng Sau.
- (22/12, dev, vòng 2) Đã sửa ba lỗi và hai góp ý của tester. (1) Dưới 744 px, Kiểm tra và nút đi tiếp của bước Chơi dính đáy trên nền giấy (`play.module.css`, `data-cover`: thả lên dải nút là thả ra ngoài, giữ thẻ ở đó thì trang cuộn). (2) Nơi thả tính cả khung gốc chưa nhấc (`drag.ts`, `dropAt`). (3) Gợi ý Discoverer chỉ in một thứ tiếng, vẫn đọc hai. Vùng `status` báo "…, chạm để lấy ra" / "…, đã khoá" sau khi đặt, "Thẻ đã về chỗ cũ" khi lấy ra; không thêm chữ mới. Đặt bằng chuột thì focus sang thẻ kế, không viền. Ca cuộn ở mép chập chờn vì move tới trước đồng hồ giữ khi trang bận: giờ xét giờ của sự kiện, test chờ thẻ nhấc lên.
  Chạy: typecheck sạch; `npm test` 77/77; `206/flows` + `behaviour` 53/53; `206/layout` 4/4 (0 bài lỗi ở 390 × 844, 390 × 700, 820 × 1180, 1280 × 640); `205/fixes` 31/31; `208/full-lesson` 6/6.
- (22/12, phiên chính) Vòng 2: xem ảnh `c3b2ceda` ở 390 × 844, chạy lại `e2e/206/flows` + `e2e/208/full-lesson` 34/34, unit 77/77, typecheck sạch. Các bộ còn lại (behaviour, layout quét 228 bài, 205/fixes) là số dev báo. Tester chưa kiểm lại vòng 2. Chấp nhận. Còn chờ: Safari, máy cảm ứng thật, trình đọc màn hình thật (SK-208).
