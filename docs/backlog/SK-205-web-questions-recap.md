# SK-205 · Web: câu hỏi Khởi động và Quiz, gợi ý, Tổng kết

Trạng thái: done · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 6; spec SK-202; SK-026, SK-043, SK-047; `syllabus-progression.md` (DOK, ngưỡng đạt); Duy giao 22/12

## Mục tiêu
Bé trả lời đủ các dạng câu hỏi bằng chuột, ngón tay hoặc bàn phím, được gợi ý khi sai, và xem lại ba ý chính cuối bài.

## Phạm vi
**Được sửa:** `apps/web/src/features/quiz/**` (gồm `register.ts`, `recap/`), test của phần đó.

- **Khung câu hỏi** cho cả Khởi động và Quiz: câu hỏi, hình, nút nghe, nút gợi ý, phần thân theo dạng, tờ phản hồi, nút tiếp. Tham chiếu `DiscovererQuestionStep.swift`, `ExplorerQuestionStep.swift`, `IPadQuizParts.swift`, `ExplorerHint.swift`.
- **Thân câu theo dạng:** `single_choice` (chữ, hình, hoặc cả hai), `true_false` (có câu Na và thường), `multi_choice`, `fill_blank_bank` (`FillBlankSentence.swift`), `order_sequence` (`ExplorerOrderSequence.swift`), `picture_bar_chart`. Dạng `arrange_board` do SK-206 đăng ký.
- **Luật theo nhóm tuổi**, lấy từ `lesson-engine`, không viết lại trong màn:
  - Explorer: không hiện số câu đúng, không điểm; im 8 giây thì đọc lại câu hỏi và gợi ý một lần; sai lần một thì đáp án đúng nhún nhẹ; hết lượt thì đáp án đúng nâng lên, bé chạm để đi tiếp.
  - Discoverer, Scientist: nút gợi ý, phản hồi in ra chữ, sai thì thử lại theo số lượt; mở gợi ý không đổi điểm.
- **Bàn phím:** phím số 1–6 hoặc mũi tên để chọn, Enter để trả lời, phím mũi tên và Enter để xếp thứ tự; focus vào tờ phản hồi khi nó hiện và quay về đúng chỗ khi đóng.
- **Trình đọc màn hình:** nhóm lựa chọn là radio hoặc checkbox thật; kết quả đúng/sai đọc qua vùng `aria-live`; biểu đồ cột có bảng số thay thế.
- **Tổng kết** (`RecapStep.swift`, `LessonRecap.swift`): trang ba ý chính có hình, đọc nối tiếp; trang ý sai → ý đúng, từ mới, câu "I can…".
- Canvas: `Discoverer-{Warmup,Quiz,QuizFill,QuizMyth}`, `Explorer-{Quiz,Quiz-Hint,QuizTF}`, `Scientist-Quiz`, `iPad-{Warmup,Quiz,QuizResult,Recap}-*`.

## Ngoài phạm vi
Câu hỏi mở của Scientist (SK-210), Thưởng (SK-207), sửa chữ câu hỏi (SK-191 và content-editor), đổi luật chấm.

## Tiêu chí nghiệm thu
- [x] Mỗi dạng câu có một bài mẫu và một test Playwright: đúng ngay, sai rồi đúng, hết lượt; điểm bằng kết quả `scoreItem`.
- [x] Mọi câu Khởi động và Quiz của 228 bài vẽ được, trừ 2 câu `arrange_board` khi SK-206 chưa xong; script in số câu theo dạng và 0 lỗi console.
- [x] Explorer: không có chữ số điểm nào trên màn câu hỏi và Tổng kết; gợi ý khi im 8 giây chạy đúng một lần (test bằng đồng hồ giả).
- [x] Discoverer: nút gợi ý hiện gợi ý, `hint_used` được ghi, điểm không đổi.
- [x] Thứ tự lựa chọn giống nhau khi tải lại trang giữa câu; đúng/sai và cột biểu đồ không bị xáo.
- [x] Làm trọn 6 câu Quiz chỉ bằng bàn phím; axe không báo lỗi mức nghiêm trọng ở mỗi dạng.
- [x] Vùng chạm đo được ít nhất 72 / 56 / 48 px theo nhóm tuổi ở 390 px; 1280 × 640 thấy đủ câu hỏi, lựa chọn và nút chính với bài mẫu chữ dài nhất.
- [x] Vào Tổng kết thì lượt làm bài được lưu một lần duy nhất (tải lại trang không tạo thêm).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2 và artboard Quiz. Song song SK-203, 204, 206. Chưa có âm thanh thật thì dùng bản câm của SK-200.

## Quyết định đã ghi
- (22/12, pm) Gộp Khởi động vào đây (đề xuất đầu để ở SK-204) vì cùng một màn câu hỏi.
- (22/12, dev) Hành vi theo màn iOS, bố cục theo board web SK-202. Chỗ khác iOS:
  - Tờ kết quả có tiêu đề (`lesson.result.correct_first` / `correct_later` / `wrong`) theo board `Web-Quiz-*`; iOS không in tiêu đề.
  - Ô ô vuông đếm câu nằm đầu cột chữ, không nằm ở đầu trang như board: đầu trang thuộc khung bài (SK-204), chưa có chỗ cho renderer chèn.
  - Số phím 1–6 chỉ hiện khi focus bàn phím đang ở trong nhóm lựa chọn; phím số đưa focus tới ô, Enter trả lời (ô checkbox thì phím số đánh dấu luôn).
  - Chọn nhiều: ô đã đúng chỉ có con dấu, không chồng thêm ô đánh dấu.
  - Kéo thả ở câu xếp thứ tự dùng kéo thả của trình duyệt (chuột); cảm ứng dùng chạm.
- (22/12, dev) Vì sao tự đọc: khung câu hỏi và Tổng kết gọi `useOpeningSpeech`, tự vẽ nút đi tiếp, đúng quy ước ở `registry.ts`. Tổng kết không tự ghi lượt: khung bài ghi record.
- (22/12, dev) `arrange_board` do SK-206 đăng ký; khung câu hỏi chỉ vẽ `registry.questionBody[format]` và đọc lời khi số lượt thử tăng.
- (22/12, phiên chính, thay quyết định trước cùng ngày) Nút Kiểm tra của câu chọn nhiều sau một lượt sai: nếu các ô còn chọn **giống hệt** lượt vừa nộp (bé chọn thiếu) thì khoá tới khi bé đổi lựa chọn, vì nộp lại chắc chắn sai; nếu **đã khác** (ô sai vừa bị gỡ) thì khoá 800 ms để chặn bấm đúp rồi mở. Lý do: bé chọn đủ ô đúng và thừa một ô sai thì sau lượt sai chỉ còn đáp án đúng, bắt bé bỏ ra chọn lại là vô lý. Luật không cho bé biết đã đủ ô hay chưa.
- (22/12, phiên chính) Câu mới hiện ra sau khi bấm nút đi tiếp thì bỏ qua chạm và phím nộp trong 400 ms đầu, để cú bấm thứ hai không thành câu trả lời.
- (22/12, phiên chính) Trên điện thoại, nút Kiểm tra dính đáy vùng nhìn thấy (spec SK-202 dòng "nút chính"), không trôi xuống dưới mép màn.

## Kết quả (22/12, dev)
File: `apps/web/src/features/quiz/**` (`frame`, `choices`, `card`, `fill`, `order`, `chart`, `recap/`, `logic`, `keys`), test `logic.test.ts` và `apps/web/e2e/205/`.

- `npm run typecheck`: sạch. `npm test`: 68/68. `check:strings`: 882 khoá khớp.
- `SK_SWEEP=1 npx playwright test e2e/205`: 76 đạt, 4 bỏ qua (đúng/sai chỉ 1 lượt nên không có ca "sai rồi đúng").
- Quét: 1916 câu của 228 bài, 0 lỗi vẽ, 0 lỗi console, kể cả 2 câu `arrange_board`. Explorer: 246 chọn một, 258 đúng/sai, 28 xếp thứ tự. Discoverer: 287 chọn một, 289 đúng/sai, 101 điền từ, 98 chọn nhiều, 51 xếp thứ tự, 4 biểu đồ, 2 bảng xếp. Scientist: 185 chọn một, 223 đúng/sai, 68 điền từ, 22 xếp thứ tự, 53 chọn nhiều, 1 biểu đồ.

Giới hạn của tiêu chí đã đánh dấu:
- "Không chữ số" của Explorer: không điểm, không XP; ô xếp thứ tự vẫn đánh số 1, 2, 3 như iOS. Test chữ số chỉ quét Tổng kết.
- Vùng chạm và axe đo trên bài mẫu; Scientist chỉ có bài điền từ. Một lượt axe `explorer single_choice` trượt một lần, chạy lại 5 lần đều đạt (không ghi được lỗi nào).
- Chưa kiểm: Safari, Firefox, máy cảm ứng thật, nghe bằng trình đọc màn hình, khổ 768, chế độ `vi_first` và `en_first`, gợi ý khi giảm chuyển động (bàn tay đứng yên).

### Vòng 3 (22/12, dev)
- Khoá nút Kiểm tra theo quyết định mới (`choices.tsx`); khoảng chờ 400 ms cho câu và Tổng kết mở ra sau một lần bấm (`keys.ts` `useSettling`, `swallowAnswers`), nút nghe không bị chặn; trên điện thoại nút Kiểm tra dính đáy (`.checkBar` trong `quiz.module.css`, gồm cả nút của `arrange_board`).
- `npm run typecheck` sạch; `npm test` 70/70; `npx playwright test e2e/205` (không quét): 106 đạt, 5 bỏ qua.
- CSS của nút bảng xếp chọn theo DOM của `features/play` (`[data-testid=arrange] > div:has([data-testid=arrange-check])`), không sửa thư mục đó. → SK-206: nếu đổi cấu trúc `arrangeFoot` thì ca "the board's Check is in sight" trong `e2e/205/fixes.spec.ts` sẽ báo; ở 1280 x 640 nút này vẫn cần SK-206 xử lý.

## Câu hỏi còn mở
Không.

## Thảo luận
- (22/12, dev → SK-204 / pm) Board web đặt ô đếm câu ở đầu trang; khung bài chưa có chỗ cho renderer chèn, nên đang vẽ đầu cột chữ. Muốn đúng board thì thêm một khe trong `features/lesson/header.tsx`.
- (22/12, dev → SK-206) Ở 1280 × 640, nút Kiểm tra của câu `arrange_board` (`987bdfd1…`, quiz 5) bị khuất một phần dưới cột đáp án, phải cuộn.
- (22/12, dev → SK-207) Tổng kết đi tiếp bằng `advance`; không tự ghi record.
- (22/12, dev → SK-210) Tổng kết đã in dòng câu hỏi mở (`lesson.recap.open_response`) khi `summary.openResponse.revealed`.
- (22/12, tester) SK-205: PASS có điều kiện; 8 ô tiêu chí đạt, nhưng **chưa nên commit trước khi sửa lỗi 1**. Chạy: `e2e/205` 75 đạt, 5 bỏ qua (4 ca đúng/sai 1 lượt, 1 ca quét `SK_SWEEP`). Ô 2 dựa vào lượt quét của dev, tester không chạy lại. Ô 6: Explorer và Scientist được thử thêm bằng bàn phím theo từng dạng.
  - → dev, lỗi 1 (nặng): câu chọn nhiều, bấm đúp nút Kiểm tra (hoặc Enter hai lần) nộp hai lần và hết lượt. `abdeac8f` quiz 3, chọn 1 đúng + 1 sai. Mong đợi 1 lượt, còn thử lại; thực tế 2 lượt, `done` sai. Bấm đúp: hai lượt giống hệt `[q3_wells, q3_streets]`; hai bấm cách 120 ms hoặc Enter: lượt hai là `[q3_wells]`. `features/quiz/choices.tsx:106, 153`. Gợi ý: sau lượt sai, khoá Kiểm tra tới khi bé đổi lựa chọn. iOS có vẻ cùng đường mã (đọc mã, chưa chạy) → ios-dev xem.
  - → dev, lỗi 2: Tổng kết 1280 × 640, hình "Từ mới" 171 × 56 px, mất đầu con gà (`recap/recap.module.css:78`). Thêm: Explorer không có thẻ "Na nói" thì iOS xếp hàng ảnh 140 × 92 (`RecapStep.swift`, `r-x2-none`), web vẫn xếp lưới (`recap/recap.tsx:218`). `c49fbb02&step=recap`.
  - → dev, lỗi 3: bóng đèn và loa không có khe (`quiz.module.css:33`, iOS cách `s8`); Scientist hai đĩa 50 px đè nhau 2 px, Discoverer cách 6 px.
  - → dev, lỗi 4: 390 × 844, thẻ thứ 4 của câu xếp thứ tự nằm dưới tờ gợi ý (thẻ 678–782, tờ từ 738); cuộn thì tới và bấm được, tờ không đóng được, web không tự cuộn như iOS (`scrollTarget = .slip`). Sau khi trả lời câu chọn nhiều 5 ô, ô đúng cuối chỉ thấy 68 % (390 × 844), 31 % (390 × 700): `frame.tsx:182` chỉ cuộn theo ô đúng đầu tiên, iOS cuộn tới đáy vùng đáp án.
  - → dev, lỗi 5 (nhẹ): bấm đúp mũi tên ở Tổng kết trang 1 nhảy thẳng sang Thưởng, mất trang "Nhớ nhé" (`recap/recap.tsx:94-96`, hai nút dùng chung một phần tử).
  - → dev, lỗi 6 (nhẹ): 390 px, sau khi trả lời, bong bóng câu hỏi cuộn lên đè nhãn các bước 7 px (`quiz.module.css:5`, `margin: -12px`). Hàng ô đếm câu cuộn khỏi màn là do cuộn, giống iOS.
  - Góp ý: giảm chuyển động thì iOS vẫn nâng ô đúng 6 px, web không; iOS ngừng nhún khi đang đọc tên ô; sau Đúng/Sai cuối Khởi động hoặc câu quiz cuối, focus về `body`; `id="question-explanation"` (`frame.tsx:437`) không ai trỏ tới; thẻ xếp thứ tự thứ 4 đứng một mình thì rộng ra, hình có hai dải trống.
- (22/12, dev) Vòng 2: đã sửa lỗi 1–6 và các góp ý. `typecheck` sạch, `npm test` 69/69, `e2e/205` 93 đạt, 5 bỏ qua; ca từng lỗi ở `e2e/205/fixes.spec.ts`.
  - Kiểm tra khoá tới khi bé thêm hoặc bỏ một ô; lý do đọc bằng chữ có sẵn (`lesson.mark.wrong` + `lesson.multi.instruction`), chưa có câu nào nói "hãy đổi lựa chọn".
  - Tổng kết Explorer không có thẻ "Na nói" ở cửa sổ thấp (640): hàng ảnh 112 × 64 thay vì 140 × 92 của iOS, để câu "I can…" không bị khuất.
- (22/12, dev → pm) Luật khoá nút có một ca khó: bé chọn đủ các ô đúng và thừa một ô sai thì sau lượt sai, ô còn chọn đã là đáp án nhưng Kiểm tra vẫn khoá; bé phải bỏ một ô rồi chọn lại (vd `c7f121b0` quiz 3).
- (22/12, phiên chính) Kiểm lại sau vòng 3: đọc code khoá nút, xem ảnh, tự chạy typecheck, unit 70/70, `e2e/205/fixes` và `quiz` 85 đạt, 4 bỏ qua. Chấp nhận. Việc còn lại chuyển sang SK-206 (nút Kiểm tra của bảng ở 1280 × 640) và SK-208 (Safari, máy cảm ứng, trình đọc màn hình).
