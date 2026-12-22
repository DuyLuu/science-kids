# SK-206 · Web: Chơi xếp giỏ và bảng sắp xếp

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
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
- [ ] Test Playwright chơi xong một bài mỗi loại bằng **từng** cách kéo, chạm, bàn phím: giỏ nhiều nhóm, giỏ từng nhóm, bảng `row`, `cycle`, `axis`, `stack`. Trạng thái cuối bằng kết quả `sortIntoGroups`/`arrangeBoard` của engine.
- [ ] Kéo bằng cảm ứng (Playwright `hasTouch`) không cuộn trang; kéo ra ngoài rồi thả thì thẻ về khay.
- [ ] 228/228 bài mở được bước Chơi ở 390 × 844 và 1280 × 640 (gói 21/12: bài nào cũng có một trò): không thẻ nào tràn khung, không nhãn bị cắt, mọi giỏ và ô đều thấy hoặc cuộn tới được. Script in danh sách bài có bảng nhiều ô nhất và nhãn dài nhất, kèm ảnh chụp.
- [ ] Hai câu `arrange_board` trong Quiz làm được và ghi đúng số lượt.
- [ ] Tải lại trang giữa trò: thẻ đã đặt còn nguyên chỗ.
- [ ] Vùng chạm thẻ ít nhất 72 / 56 / 48 px; focus bàn phím luôn thấy; giảm chuyển động không có thẻ bay.

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard Chơi. Song song SK-203, 204, 205.

## Quyết định đã ghi
- (22/12, pm) Không dùng thư viện kéo thả: hai trò này cần hình học bảng riêng, engine đã giữ trạng thái, phần còn lại chỉ là con trỏ và focus.
- (22/12, phiên chính, content-editor nêu) Bản đầu của ticket ghi "chạm chọn thẻ rồi chạm giỏ" cho mọi kiểu; đối chiếu `OneBasketSortStep.swift`, `SortStep.swift`, `ArrangeBoardView.swift` thì iOS có ba nghĩa khác nhau. Web theo iOS vì với Explorer, chạm là trả lời; thêm một bước chọn chỗ làm bé 5–7 tuổi rối và lệch số lần sai. Mẹo bàn phím hiện theo kiểu đang chơi.

## Câu hỏi còn mở
Bảng 8 ô ở 1280 × 640 có thể không vừa với cỡ thẻ của iPad: → designer chốt cỡ thu nhỏ trong SK-202.

## Thảo luận

- (22/12, phiên chính, từ SK-205) Ở 1280 × 640, nút Kiểm tra của câu `arrange_board` trong Quiz (bài `987bdfd1…`, quiz câu 5) gần như nằm dưới mép màn: bảng và khay phải vừa để nút luôn thấy. Trên điện thoại, `quiz.module.css` (`.checkBar`) cho nút của bảng dính đáy bằng cách chọn theo DOM của `features/play` (`data-testid="arrange"`): đổi cấu trúc DOM thì báo lại để sửa bên quiz. Khung câu hỏi chặn chạm trong 400 ms đầu sau khi bấm đi tiếp.
- (22/12, phiên chính, từ SK-205) Trong bước Chơi cũng phải chống bấm đúp: hai lần bấm sát nhau vào Kiểm tra hoặc nút đi tiếp không được mất lượt hay nhảy qua một màn.
