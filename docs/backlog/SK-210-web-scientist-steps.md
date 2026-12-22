# SK-210 · Web: Đọc, Thí nghiệm tại nhà, Câu hỏi mở (Scientist)

Trạng thái: done (23/12, tester PASS có điều kiện vòng 2, việc còn lại đã sửa) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 6; spec SK-202; SK-101; Duy giao 22/12

## Mục tiêu
Bé 9–11 tuổi đọc trọn bài, làm thí nghiệm và tự trả lời câu hỏi mở trên web, đủ 67 bài Scientist.

## Phạm vi
**Được sửa:** `apps/web/src/features/scientist/**` (gồm `register.ts`), test của phần đó.

| Bước | Tham chiếu iOS | Canvas |
| --- | --- | --- |
| Đọc: `read_passage` + `word_list` | `ScientistReadStep.swift` | `Scientist-Read`, `Scientist-Read-iPad-*` |
| Thí nghiệm: `home_experiment` | `ScientistExperimentStep.swift` | `Scientist-Experiment`, `Scientist-Experiment-iPad-*` |
| Câu hỏi mở: `open_response` | `ScientistOpenResponseStep.swift` | `Scientist-OpenResponse`, `Scientist-OpenResponse-iPad-*` |

- **Đọc:** từng đoạn một trang, hình cạnh chữ khi đủ rộng, chữ đậm bấm được để xem nghĩa, "Did you know?", trang Dừng lại nghĩ (`stop_and_think`) giữa hai đoạn, cuối cùng là Từ vựng. Không tự đọc, không khoá nghe; có nút nghe từng đoạn. Bài có `read_passage` thì cả bước Học là màn này, tự lấy `word_list` của bài; renderer `word_list` của SK-204 không dùng ở đây.
- **Thí nghiệm:** bốn chặng Chuẩn bị (ô "Em làm cùng người lớn" phải đánh dấu mới đi tiếp, lần nào cũng hỏi) → Dự đoán → Làm từng bước → Quan sát và giải thích. "Làm sau" đi thẳng sang Quiz. Hình đồ dùng lấy từ `Art/Materials`. XP theo `xp_experiment`.
- **Câu hỏi mở:** bé nghĩ, nói to với người lớn, mở câu trả lời mẫu, tự đánh dấu các ý mình đã nghĩ tới (0 ý vẫn đi tiếp). Không có ô nhập chữ, không ghi âm. XP theo `xp_open_response`, cố định, không tính vào sao.
- Trạng thái lưu qua phiên học (`experiment_done`, `open_response_revealed`, `open_response_points`).

## Ngoài phạm vi
Quiz, Chơi, Thưởng của Scientist (SK-205, 206, 207), chấm câu trả lời mở, in ra giấy.

## Tiêu chí nghiệm thu
- [x] 67/67 bài Scientist mở được bước Đọc; mọi bài có Thí nghiệm và Câu hỏi mở mở được hai bước đó, 0 lỗi console; script in số bài có từng bước và đối chiếu với gói.
- [x] Đoạn dài nhất trong kho (EN + VI) không bị cắt ở 390 × 844, 820 × 1180, 1280 × 640 và khi phóng chữ 200%.
- [ ] Từ mới mở và đóng bằng chuột, chạm, Enter và Esc; đọc được bằng trình đọc màn hình.
- [x] Thí nghiệm: chưa đánh dấu "Em làm cùng người lớn" thì không sang được Dự đoán. "Làm sau": bài vẫn xong, XP không cộng phần đó; làm thì cộng đúng một lần kể cả khi quay lại.
- [x] Câu hỏi mở: không ô nhập chữ nào trên màn; tải lại trang giữa bước này thì mở lại đúng bước, các ý đánh dấu lại từ đầu như iOS, XP không cộng hai lần.
- [x] Trọn một bài Scientist từ Khởi động tới Thưởng bằng Playwright (sau khi SK-207 xong thì chạy lại phần Thưởng).

## Phụ thuộc
SK-201, SK-204 (khung bài, âm thanh), SK-205 (để chạy trọn luồng).

## Quyết định đã ghi
- (22/12, pm) Tách thành ticket riêng: đề xuất đầu chưa nêu Thí nghiệm và Câu hỏi mở, nhưng cả hai là bước có thật trong app iOS (SK-101) và chỉ Scientist dùng.
- (22/12, pm) Không có ô nhập chữ như iOS: ràng buộc "không nội dung người dùng tạo" cho trẻ dưới 13.
- (22/12, dev) Nút "VI" nằm trên hàng tab của thẻ giấy, vì header do khung bài giữ. Lựa chọn không lưu, giữ trong lượt học; mặc định bật với `vi_first`.
- (22/12, dev) "Home experiment · N phút" nằm trong thẻ Chuẩn bị. Bộ đếm ở header của Câu hỏi mở không vẽ: đã có ô bước của khung bài.
- (22/12, dev) Nút đi tiếp dùng `aria-disabled` để không mất tiêu điểm; câu phụ đọc qua `aria-description` để tên nút khớp chữ đang hiện. Nút chỉ có mũi tên dùng `aria-label`.
- (22/12, dev) Riêng web: phím mũi tên lật trang Đọc; chữ đậm là `span role="button"`; hộp nghĩa là `<dialog>` (giữ tiêu điểm, Esc, trả tiêu điểm về từ).
- (22/12, dev) Tải lại hoặc quay lại từ Chơi thì Đọc bắt đầu từ đoạn đầu; Thí nghiệm bắt đầu từ Chuẩn bị (như iOS).
- (22/12, dev) Điện thoại (dưới 744) và cửa sổ thấp (cao tối đa 639): cả trang cuộn, hàng nút dính đáy (web-layout-spec 1.1). Nhờ vậy chữ 200% không bị ép vào một khe cuộn. Điện thoại nằm ngang: chữ và hình đặt cạnh nhau.
- (22/12, dev) Không vẽ danh sách tên bước ở bản ngang của canvas (nội dung không có tên bước, iOS cũng không vẽ). Không thêm chuỗi chữ mới. Hàng từ vựng bấm cả hàng để nghe từ, không có nút giọng thứ hai.

## Câu hỏi còn mở
Không.

## Thảo luận
- (22/12, dev → pm) Đề xuất cho khung bài (file khoá, chưa sửa): nhãn bước "Experiment" bị bẻ giữa chữ ("Experimen / t") ở 820 và 1280, và tệ hơn khi phóng chữ 200% (`.stepLabel` có `overflow-wrap: anywhere`, `.steps` rộng tối đa 336px).
- (22/12, dev → pm) Nút tròn dùng chung (`IconButton`) có đĩa 50px, rộng hơn vùng chạm của Scientist một chút. Không thấy lỗi hiển thị; ghi lại để biết.
- (22/12, dev → tester) Chưa kiểm: trình đọc màn hình thật (mới kiểm vai trò, tên và axe), Safari, Firefox, thiết bị thật, bản xuất tĩnh. Chưa nghe âm thanh bằng tai.
- (22/12, phiên chính) Đã sửa nhãn bước ở đầu bài (`src/ui/ui.module.css`, `features/lesson/lesson.module.css`): ô bước không hẹp hơn chữ dài nhất nên "Experiment" không bị bẻ; khi phóng chữ to chỉ bước đang học giữ nhãn. Test mới `e2e/208/step-labels.spec.ts` 4/4 (sáu cỡ màn, 100% và 200%, hai ngôn ngữ).
- (22/12, tester → dev) **FAIL, chưa commit.** Test đỏ ở `apps/web/e2e/210/tester.spec.ts` (4 đỏ, 6 xanh). Chặn: (1) chữ 200% ở 1280×640, 1280×720, 1024×768, màn Chuẩn bị: khung trái dưới còn 16–93px, ô "Em làm cùng người lớn" không thấy được (20/20 bài ở 1280×640 và 1024×768). Lỗi: (2) điện thoại nằm ngang (844×390, 932×430, 740×360) bước Làm từng bước không thấy chữ nào của câu lệnh nếu chưa cuộn (91/91 bước ở 844×390); (3) Câu hỏi mở 1280×640 chữ 100%: "nói to với người lớn" bị giấu hẳn ở 67/67 bài, 1024×768 là 59/67, phần lớn cắt đúng khe nên không có gì báo còn nữa; (4) nút đi tiếp đang tắt (`aria-disabled`) vẫn nhận kiểu hover của nút đang bật (đế đỏ, nhấc 2px). Góp ý: ở 360×740 thanh đoạn và chữ "Stop and think" bị bẻ 3 dòng; ở bề rộng 195px (zoom 200% trên điện thoại) thẻ lựa chọn Dừng lại nghĩ còn 7px cho chữ; "Làm sau" ở lượt học lại vẫn ghi "để dành" dù lượt trước đã làm.
- (22/12, tester) Ô tiêu chí 3 (từ mới) để trống: chuột, chạm, Enter, Cách, Esc và axe đạt, nhưng chưa thử bằng trình đọc màn hình thật.
- (22/12, dev → tester) Vòng 2, sửa bố cục:
  (1) Thí nghiệm và Câu hỏi mở không còn cột tự cuộn: cả trang cuộn, hàng nút dính đáy, hai cột vẫn cạnh nhau. Đọc ở một cột (dưới 1024) cũng cuộn cả trang. Đọc hai cột giữ chữ cuộn trong thẻ; trang cao tối thiểu 40rem nên chữ to không ép thẻ thành khe (đo ở 1024×768, 1280×640, 1440×900, 100/150/200%: thẻ không phải cuộn trong). Thay dòng quyết định "điện thoại và cửa sổ thấp" ở trên cho hai bước này.
  (2) Điện thoại nằm ngang (ngang, cao dưới 480): hai cột, câu lệnh cạnh hình; lựa chọn xếp dọc; câu "Say your answer..." sang cột phải.
  (3) Câu hỏi mở hai cột: câu "nói to" chỉ có một lần trong DOM, đặt ở ô bên phải; các gợi ý ở màn rộng từ 1024 là một tờ liền nên mép dưới luôn cắt giữa tờ.
  (4) `src/ui/ui.module.css`: hover và active bỏ qua nút `aria-disabled='true'` (dùng `:where`, độ ưu tiên không đổi).
  (5) Thanh đoạn một hàng ở 360×740; ở 195px chữ trong thẻ lựa chọn rộng 84–103px (trước 7px); từ in đậm bấm được cao 48px, dòng không giãn. Nhãn "REQUIRED" không còn đè chữ khi phóng 200%.
- (22/12, dev → tester) Còn lại: (a) khi mất mạng, khung bài chèn dải báo ngoại tuyến (khoảng 44px); ở 740×360 câu cho người lớn bị đẩy xuống dưới mép (844×390 còn ló ít). Phép đo "nằm ngang" đỏ ở một lượt chạy trùng lúc máy mất mạng, chạy lại khi có mạng thì xanh. Muốn giữ được cả lúc ngoại tuyến thì dải báo nên nằm trong hàng tiêu đề ở màn thấp (file khung bài). (b) Điện thoại nằm ngang với chữ 200%: tiêu đề và hàng nút chiếm gần hết màn, phải cuộn mới thấy nội dung; mọi điều khiển cuộn tới được. (c) Ở 1280×640 chữ 100%, màn Câu hỏi mở cuộn thêm khoảng 20px.

- (22/12, dev → tester) Số liệu vòng 2 (chạy lại sau khi có mạng): `e2e/210` 42/42 (gồm 10/10 của tester, không sửa test nào của tester; đo đủ 20 bài Thí nghiệm và 67 bài Câu hỏi mở ở ba cỡ, 100% và 200%; "nằm ngang" 844×390, 932×430, 740×360 đều 0 chỗ thiếu). `208/full-lesson` và `208/step-labels` 10/10, `200/ui` 5/5, `205/fixes` 31/31, `npm test` 87/87, typecheck đạt.
- (23/12, dev → tester) Sửa thêm sau khi xem ảnh: ở chữ 200% 1024×768, cột trái của Câu hỏi mở được nới để không bẻ giữa chữ "SCIENTISTS"; ở điện thoại 360–390 thanh đoạn một hàng và nút đi tiếp một dòng, riêng "NEW WORDS" ở 360 vẫn hai dòng. Sau sửa đã chạy lại `e2e/210` 42/42, `208/full-lesson` và `208/step-labels` 10/10, `npm test` 87/87, typecheck. `200/ui` và `205/fixes` chạy trước đó, `ui.module.css` không đổi từ lúc ấy.
- (23/12, phiên chính → tester) Mục (a) ở trên: `features/lesson/lesson.module.css`, màn cao dưới 480 thì dải báo mất mạng nổi ở mép trên, không chiếm chiều cao của bước. Chưa chạy, nhờ tester kiểm cùng vòng 2.
- (23/12, phiên chính → theo dõi ở SK-208) Làm thí nghiệm ở lượt 1 rồi "Làm sau" ở lượt 2 thì bài lại mang nhãn "để dành" (`experimentMark` trong engine dùng chung). Cần so với iOS trước khi quyết định sửa.
- (23/12, tester → dev, vòng 2) **PASS có điều kiện.** Bốn lỗi vòng 1 đã sửa. `e2e/210` 42/42; bốn bản phá bố cục đều làm test của dev đỏ. Còn một lỗi nên sửa trước khi commit: **đổi bước không đưa trang về đầu** ở màn thấp. 844×390 và 932×430: cuộn xuống cuối rồi bấm "Làm sau" hoặc "Làm Quiz" thì Quiz mở ở giữa trang (scrollY 197–259), câu hỏi nằm ngoài màn; Câu hỏi mở → Tổng kết cũng vậy (206–266). Đề xuất: khung bài (`src/features/lesson/index.tsx`) cuộn về đầu khi `step` đổi. Test đỏ: `tester.spec.ts` "điện thoại nằm ngang: bước mới mở từ đầu trang" (nhận 120, mong 0), viết và chạy sau lượt 42/42.
- (23/12, tester) Góp ý, không chặn: (a) dải mất mạng ở màn thấp đè mép trên dòng tên bài 2–8px dưới 844px, ở chữ 200% 740×360 đè 26/54px; khi đã cuộn thì nổi trên nội dung. Không che nút đóng, nút tiếp, câu lệnh; từ cao 480 trở lên như cũ. (b) 360×740 chữ 200%, Chuẩn bị: nút nghe đang có tiêu điểm nằm khuất dưới hàng nút (hàng nút cao 274px, lớn hơn `scroll-padding-bottom` 7rem). (c) Đọc hai cột, 1024×768: hình đoạn 4 bài "Con người xuất hiện" bị cắt hai bên (mất nửa hòn đá và cái kim); có từ vòng 1. (d) 844×390, `vi_first`: khối câu cho người lớn bị cắt đáy tới 33px ở 13/19 bước (câu lệnh chính 0/91); test "nằm ngang" của dev chỉ đòi thấy 18px và chỉ chạy song ngữ. (e) Đoạn dài nhất, 1280×640 chữ 200%: thẻ Đọc vẫn cuộn trong 197px, ngoài cuộn trang.
- (23/12, tester) Ô tiêu chí 3 vẫn để trống: chưa thử trình đọc màn hình thật.
- (23/12, phiên chính) Vòng 3, sửa theo báo cáo vòng 2:
  (1) `src/features/lesson/index.tsx`: mỗi bước và mỗi câu hỏi mở từ đầu trang (`useStartAtTop`), chung cho ba nhóm tuổi. Test đỏ của tester đã xanh.
  (2) Góp ý (c): hình của Đọc hai cột lấy tỉ lệ của chính nó. Test mới đo 60 hình: 1024×768 thấy trọn, 1280×640 từ 78%, 1440×900 từ 83%.
  (3) Góp ý (b): trên điện thoại chừa 9rem trên hàng nút. Test mới ở 360×740 chữ 200%: mọi nút có tiêu điểm thấy trọn.
  (4) Góp ý (a), (d), (e) giữ nguyên, xem lại ở SK-208.
  (5) `e2e/206`: ca kéo bằng ngón tay đỏ chập chờn vì thẻ xáo thứ tự: khi thẻ nằm ở vị trí thứ tư của dải, Playwright chỉ cuộn cho lộ nửa thẻ và điểm chạm rơi đúng mép dải. Dải vẫn cuộn hết bằng tay. Sửa ở test (`reach`), code Chơi không đổi.
- (23/12, phiên chính → ios-dev) iPad nằm ngang cũng để hình của Đọc cao 420 cạnh thẻ chữ (`ScientistReadStep.swift`, khoảng dòng 267–280): cần xem hình có bị cắt hai bên như web không. Chưa kiểm.
