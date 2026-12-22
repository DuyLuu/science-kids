# SK-201 · `packages/lesson-engine`: luật chấm và phiên học bằng TypeScript

Trạng thái: done (22/12, tester PASS 2 vòng) · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 4; `technical-plan.md` B4.4; `packages/content-schema/test-vectors/README.md`; Duy giao 22/12

## Mục tiêu
Web chấm điểm, tính sao và đi từng bước của bài y như app iOS, bằng một gói TS thuần mà CMS sau này dùng lại.

## Phạm vi
**Được sửa:** `packages/lesson-engine/**` (mới). Chỉ đọc `packages/content-schema`, `apps/ios`. Không DOM, không React, không `fetch`, không đọc giờ hay số ngẫu nhiên bên trong (thời gian và `attempt_id` là tham số).

Làm theo thứ tự này để SK-200 C dùng được sớm:

1. **Kiểu** (`src/types.ts`): `Rules` theo nhóm tuổi, `Try` (`{selected: key}` · `{selected: [key]}` · `{value: bool}` · `{filled: [key]}` · `{order: [key]}`), `QuestionStatus` (`open` · `retry` · `done`), `AttemptProgress`, `AttemptRecord` đúng tên trường snake_case như `AttemptStore.swift`.
2. **Hàm chấm** có test vector chung: `scoreItem`, `scoreArrangeItem`, `scoreLesson`, `computeStars`, `computeStreak`, `localDate`, `selectWarmup`, `sortIntoGroups`, `arrangeBoard`, `matchKeyPointPictures`, `computeLessonXP`. Tham chiếu: `SKKit/Sources/LessonEngine/*.swift`.
3. **Thứ tự xáo trộn**: port nguyên văn `SeededOrder.swift` (UUID hi ^ lo ^ FNV-1a 64 của khoá, SplitMix64, Fisher–Yates từ cuối, `order_sequence` trùng đáp án thì xoay trái 1), dùng `BigInt`. Không xáo đúng/sai, biểu đồ cột, chỗ trống.
4. **Phiên học** (`src/session/`): hàm thuần `createSession(lesson, rules, opts)`, `reduce(state, action)`, bộ đọc. Tham chiếu `LessonSession.swift`, `ArrangeSession.swift`, `PlaySort.swift`, `ShelfOrder.swift`, `ScientistSession.swift`, `LessonRecap.swift`, `LessonRules.swift`:
   - thứ tự Khởi động (lấy `lesson.warmup` có sẵn, **không** gọi `selectWarmup`, như iOS) → Học → Chơi → Thí nghiệm → Quiz → Câu hỏi mở → Tổng kết → Thưởng; bước không có nội dung hoặc app báo không vẽ được thì bỏ;
   - số lượt theo `max_tries_by_format` rồi `max_tries`; gợi ý ghi `hints_used` (Khởi động là `warmup/<key>`), không đổi điểm; Explorer không có nút gợi ý và XP bằng 0;
   - Chơi: `play_mode`, `arrange_mode` lấy từ `rules`; đặt, gỡ, kiểm tra, xong;
   - câu đoán trước của cảnh động không lưu, không tính điểm;
   - lưu dở và mở lại: đối chiếu với nội dung mới, bài dở quá 7 ngày thì bỏ;
   - bài được chấm và ra `AttemptRecord` khi vào Tổng kết; tổng kết trả 3 ý chính kèm hình, thẻ "ý sai → ý đúng", từ mới.
5. **Lời đọc** (`src/speech.ts`): từ bước và trạng thái ra danh sách clip phải đọc (`LessonSpeech.swift`): một thứ tiếng, cả hai (tự đọc EN, VI ở nút nhỏ), câu giao diện (`ui-voice`), clip cần tải trước. Chỉ trả dữ liệu, không phát.
6. **Khoá nghe** (`src/listen-gate.ts`): phần tính toán của `LearnListenGate.swift` (khi nào mở, mốc an toàn `min(thời lượng + 3 s, 25 s)`).

`package.json` theo mẫu `content-schema` (`type: module`, `exports` trỏ `.ts`, `node --test`, `typecheck`). Không phụ thuộc gói ngoài trừ `content-schema`.

## Ngoài phạm vi
Vẽ, phát tiếng, lưu trữ (SK-203, SK-204), nội suy cảnh động (SK-211), sửa vector, luật mới.

## Tiêu chí nghiệm thu
- [x] `npm test` chạy đủ **236/236 ca** của 11 file vector, đọc thẳng từ `packages/content-schema/test-vectors`, in số ca từng hàm; thiếu file hoặc ca bị bỏ qua thì đỏ.
- [x] Thứ tự xáo trộn khớp `goldenPermutations` trong `QuizWaveOneTests.swift`.
- [x] Test phiên học chạy trọn ba bài thật lấy từ `content-schema/fixtures` hoặc bản chép trong thư mục test (một bài mỗi nhóm tuổi): đúng thứ tự bước, điểm, sao, XP, `AttemptRecord` đủ trường.
- [x] Có test cho: sai rồi đúng, hết lượt, đúng/sai chỉ một lượt, mở gợi ý không đổi điểm, tải lại giữa quiz tiếp tục đúng câu, bài dở 8 ngày bị bỏ, bài không có Chơi, bài Scientist đủ Thí nghiệm và Câu hỏi mở, dạng lạ bị bỏ mà không ném lỗi.
- [x] Cùng đầu vào cho cùng đầu ra: `grep` không thấy `Date.now`, `new Date()` không tham số, `Math.random`, `window`, `document`, `fetch` trong `src/`.
- [x] `typecheck` xanh; không `any` ở mặt công khai; README ghi cách dùng và bảng hàm ↔ file Swift.

## Phụ thuộc
Không. Mở khoá SK-200 C, SK-204 → SK-207, SK-210.

## Quyết định đã ghi
- (22/12, pm) Phiên học nằm ở đây, không nằm trong app web. Lý do: SK-204, 205, 206, 207, 210 cùng cần nó; để trong khung bài thì bốn ticket phải chờ một ticket. Test được không cần trình duyệt.
- (22/12, pm) `selectWarmup` vẫn port để chạy vector và cho CMS, nhưng web không gọi: iOS cũng dùng câu Khởi động đã soạn trong gói.
- (22/12, dev) Hàm chấm nhận và trả đúng hình dạng JSON của vector (snake_case, lỗi là `{error}`), tên hàm camelCase. Nội dung `QuizItem`, block Chơi truyền thẳng vào được.
- (22/12, dev) Mọi action mang `now`; `createSession` chỉ ném lỗi khi `attemptId` không phải UUID hoặc `now` hỏng. Trạng thái là dữ liệu thuần.
- (22/12, dev) `supports` trong `createSession` để app báo dạng chưa vẽ được. Câu bị bỏ thì quiz không đủ 6, lượt không `completed` nên không có sao đạt (như iOS): web bản phát hành không được bỏ dạng câu nào.
- (22/12, dev) Nút VI nhỏ theo `language_mode: bilingual` ("Cả hai"), không theo `voice_mode`: iOS đặt `firstLanguageOnly` như vậy (`AppModel.swift`). Vì thế `firstVoice`/`secondVoice` nhận `languageMode`; `vi_first` với giọng `both` vẫn đọc EN rồi VI.
- (22/12, dev) Khác iOS, có chủ ý: tải trước thêm clip `lesson.explorer.tf_intro` (web tải qua mạng); không có file log lần xếp sai (`play_sort_mistakes.jsonl`, chỉ phục vụ playtest trên máy); "Thí nghiệm để dành" trả về cờ `experimentMark` để app tự lưu; dữ liệu bài dở hỏng thì bỏ, mở bài mới.

## Câu hỏi còn mở
Thấy Swift và vector khác nhau thì ghi vào Thảo luận (→ tester), làm theo vector.

## Thảo luận

- (22/12, dev → tester) Chạy đủ 236/236 ca, chưa thấy vector nào lệch Swift. `selectWarmup` không có bản Swift để đối chiếu, chỉ theo vector. Vector `arrange-board-scoring` chấm lượt bảng bằng `{value}`, app lưu lượt thật là `{board}` (như `Try.board` của Swift); `scoreItem` nhận cả hai, phiên học chỉ nhận `{board}`.
- (22/12, dev → SK-200, SK-203, SK-204) Cách dùng ở `packages/lesson-engine/README.md`. App cần `allowImportingTsExtensions`; `rules` là `index.rules[age_group]` phẳng; `ageGroup` lấy từ chủ đề. Lưu bằng `progressToSave(state)`, `null` thì ghi `summary.record` và xoá bài dở.
- (22/12, tester → dev) **PASS có điều kiện.** 6/6 tiêu chí đạt: 236/236 ca (đã thử xoá một file vector và bớt một ca trên bản chép: đỏ), `goldenPermutations` khớp `QuizWaveOneTests.swift`, ba bài chạy trọn, đủ các ca liệt kê, grep không thấy API cấm, `typecheck` xanh. `npm test`: 292 test, 288 pass, 0 fail, 4 `todo` (lỗi đang mở, trong `test/tester-session-speech.test.ts`; sửa xong thì bỏ `todo`). Đối chiếu iOS bằng đọc code, không chạy Swift. Không có lỗi chặn.
  - **L1** `rewardUtterance` (`src/speech.ts`, `export function rewardUtterance`) luôn trả tên + `fact`. Explorer trên iOS chạm sticker chỉ đọc tên (`Views/ExplorerRewardStep.swift:131`); tên + `fact` là thẻ của Discoverer/Scientist (`Views/RewardStep.swift:208`). Bài mẫu Explorer: TS `["Gecko","A gecko can walk on walls and ceilings."]`, iOS `["Gecko"]`. (SK-207)
  - **L2** `APP_LINE_KEYS` (`src/speech.ts`) có 6 trên 10 key của `content/ui-voice/strings.json`, thiếu `lesson.play.hint.{first,again}.sort[_discoverer]`. Kiểu `AppLineKey` nên app không xin được câu này qua `line`; iOS đọc gợi ý + lời mở khi bé vào Chơi lần đầu (`SortStep.swift:461-463`, `OneBasketSortStep.swift:325-330`, `PlaySort.swift` `SortAppLine.hintKey`). (SK-206)
  - **L3** Bài dở hỏng. (a) `saved.sort_placed: [null]` (Explorer): `createSession` ném `TypeError: Cannot read properties of null (reading 'item')` (`session/session.ts` `openSort` → `scoring/sort.ts`), app lưu trữ còn bản hỏng thì bài đó không mở lại được. (b) `saved` thiếu `started_at`: vẫn mở lại, record ra `started_at: undefined`, `duration_s: NaN` (JSON thành `null`). iOS cả hai trường hợp: giải mã lỗi, xoá file, mở bài mới (`AttemptStore.swift:275-278`). `resumable` cần kiểm thêm.
  - Góp ý: (1) Chạm giỏ trống khi xem cả ba giỏ: iOS `tapSortBasket` còn gửi nước `.basket` vào engine (bong bóng thành "Tap a picture first."); TS `sortBasketUtterance` chỉ trả lời đọc, README cần ghi app phải tự gửi `sort_move {basket}`. (2) Giỏ kế mở ra (iOS `sortOpenNextBasket`): ghi rõ trong README là gửi `sort_ask_open_basket` rồi gọi `sortPickGroupUtterance`. (3) Không truyền `line` thì `sortBubble`, `arrangeBubble` trả `null`, mất cả chữ in chứ không chỉ tiếng. (4) `reduce` với `now` không đọc được ném `RangeError` (chỉ `createSession` kiểm). (5) → SK-204: `advance` không tự chặn (như iOS), bấm đúp có thể nhảy qua câu chưa trả lời; chỉ gửi khi `canAdvance`, và khoá nút trả lời sau lượt đầu để bấm đúp không ăn hai lượt.
  - Chưa kiểm: trình duyệt và `transpilePackages` của Next, phát tiếng thật, chạy song song với Swift, fixtures có còn khớp gói build mới nhất không.
- (22/12, dev → tester, SK-206, SK-207) Đã sửa L1, L2, L3 và góp ý 1 đến 5; 4 `todo` đã bỏ, `npm test` 298/298, `typecheck` xanh, 228/228 bài. Đổi ở mặt công khai: `advance` bị bỏ qua khi `canAdvance` sai; `now` hỏng thì `reduce` trả state cũ; `rewardUtterance` của Explorer chỉ đọc tên; thêm `APP_LINES`, `appLine`, `sortHintKey`, `sortHintUtterance`, `sortHintOpeningUtterance`; `APP_LINE_KEYS` đủ mọi khoá `lesson.*` (`who.*`, `gate.child_hint` không thuộc màn bài học). Cờ "đã xem gợi ý" theo bé do app lưu. Một test của tester ("qua nửa đêm") trước dựa vào `advance` không chặn: chỉ thêm `startAt` quiz để vào bài, kỳ vọng giữ nguyên.
- (22/12, tester → dev) Kiểm lại phần đã sửa: **PASS**. `npm test` 298/298, 0 `todo`, `typecheck` `src` và `test` xanh.
  - L1, L2, L3 tái hiện bằng đầu vào cũ: đều hết. L3 thử thêm 5.565 kiểu bản lưu hỏng (ba nhóm tuổi, nhiều bước, thay từng trường và phần tử bằng rác): không lần nào ném lỗi hay ra record thiếu số. Bản lưu hợp lệ: đóng mở lại sau mỗi bước ở ba nhóm tuổi và bốn bài biến thể (bảng Explorer, giỏ Scientist, không Chơi, Học chỉ có Từ mới) đều giữ đúng `attempt_id` và bước, không bỏ nhầm.
  - `advance` chặn theo `canAdvance`: không thấy bước hợp lệ nào kẹt (làm đúng hết; sai hết lượt ở mọi câu và bảng; đóng mở lại ngay sau khi xong Chơi; `back_to_learn`; `experiment_later`). Đối chiếu mọi chỗ view iOS gọi `advance()`: chỗ nào cũng chỉ hiện nút khi bước đã xong, nên luật mới không lệch hành vi thấy được. Bảng kiểm cả bảng đóng mở lại sau khi xong phải bấm Kiểm tra lần nữa (như iOS).
  - Test "qua nửa đêm": thêm `startAt` không làm yếu test, vẫn khẳng định hai `local_date` khác nhau và 3 sao.
  - Gợi ý Chơi khớp `SortStep.swift`, `OneBasketSortStep.swift` (khoá theo nhóm tuổi, lần đầu = gợi ý + lời mở, không có clip thì thôi, giỏ xong rồi thì thôi).
  - Góp ý còn lại (→ SK-206, không chặn): README ghi nhắc lại ở chế độ từng giỏ là "khi giỏ mở không nhận thêm thẻ 10 s". iOS là 10 s bé **không chạm màn** (mỗi lần chạm, kéo, kể cả chạm sai, hẹn giờ lại; `OneBasketSortStep.swift` `armReminder`). Làm theo README câu chữ thì web nhắc sớm hơn iOS.
