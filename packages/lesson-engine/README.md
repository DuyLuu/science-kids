# @science-kids/lesson-engine

Luật chấm và phiên học của app iOS, viết bằng TypeScript thuần: không I/O, không DOM, không đọc giờ, không số ngẫu nhiên. Thời điểm (`now`) và `attemptId` là tham số. iOS là chuẩn hành vi; luật có vector chung thì vector là chuẩn.

```sh
npm install        # typescript, kiểu của content-schema
npm test           # 236 ca vector đọc thẳng từ ../content-schema/test-vectors + test phiên học
npm run typecheck
```

Chạy bằng `node --test` (type stripping) và qua `transpilePackages` của Next. Import tương đối ghi đuôi `.ts`, nên tsconfig của app cần `allowImportingTsExtensions`. Kiểu nội dung lấy từ `@science-kids/content-schema` bằng `import type`, không kéo zod vào bundle.

## Dùng

```ts
import { createSession, reduce, currentQuestion, progressToSave } from "@science-kids/lesson-engine";

let state = createSession(lesson, index.rules[ageGroup], {
  attemptId: crypto.randomUUID(), childId, ageGroup /* của chủ đề */, timeZone, now: new Date().toISOString(),
  saved: await store.inProgress(lesson.id), history: await store.history(), contentVersion,
});

const q = currentQuestion(state);
if (q) state = reduce(state, { type: "submit", phase: q.phase, key: q.item.key, try: { value: true }, now: new Date().toISOString() });
state = reduce(state, { type: "advance", now: new Date().toISOString() });
```

- `state` là dữ liệu thuần, không bị sửa tại chỗ. Action không hợp trạng thái (trả lời khi câu đã xong, khoá lạ) trả về đúng object cũ.
- Lưu sau mỗi lần đổi: `progressToSave(state)`. Trả `null` nghĩa là lượt đã xong: ghi `state.summary.record` rồi xoá bài dở. `record.id` là `attempt_id`, ghi hai lần vẫn một bản.
- `createSession` mở lại bài dở (cùng bé, cùng bài, không quá 7 ngày); nội dung đã đổi thì câu không còn khớp được mở lại. `createSession` chỉ ném lỗi khi `attemptId` không phải UUID hoặc `now` không đọc được.
- Phần không vẽ được (dạng lạ, block lạ, hoặc app bỏ qua bằng `supports`) nằm ở `state.content.skipped`: ghi log, không hỏng bài.
- `startAt: { name: "quiz", index: 2 }` để mở thẳng một bước (debug `&step=`). Bước nằm ở Tổng kết thì lượt được chấm ngay.
- `advance` chỉ đi khi `canAdvance(state)` đúng, ngược lại trả state cũ (bấm đúp, giữ Enter không nhảy câu). Riêng `experiment_later` và `experiment_next` chặng cuối tự sang bước. Khoá nghe tính riêng (`listen-gate.ts`), app tự chặn.
- `now` không đọc được thì `reduce` trả state cũ.
- Bài dở lưu hỏng (thiếu trường, sai kiểu, phần tử `null`) bị bỏ, mở lượt mới với `attemptId` truyền vào. Bản ghi lịch sử hỏng không được tính sao.
- `experimentMark` (`saved` / `cleared`): app tự lưu dấu "Thí nghiệm để dành".
- Trạng thái chỉ sống trong bộ nhớ (như iOS): lượt đoán cảnh động, Dừng lại nghĩ, các chặng thí nghiệm, ý đã đánh dấu (chỉ lưu số lượng), bản nháp bảng ở Quiz, lượt Kiểm tra của bảng Chơi và số lần sai.

### Action

| `type` | Tham số |
| --- | --- |
| `advance`, `back_to_learn`, `pause` | |
| `submit` | `phase`, `key`, `try` |
| `mark_hint` | `phase`, `key` |
| `select_group` | `key` |
| `scene_guess`, `scene_finished` | `scene`, `option` |
| `sort_move` | `move`: `{pick}` · `{basket}` · `{drag, to}` |
| `sort_ask_open_basket` | chế độ từng giỏ: hỏi lại giỏ đang mở |
| `arrange_move` | `move`: `{card}` · `{card, to}` · `{take}` · `{check: true}` |
| `arrange_quiz_move` | `phase`, `key`, `move`; lần `check` có chấm tự thành một lượt `{board}` |
| `think_choose` | `option` |
| `experiment_toggle_adult`, `experiment_predict`, `experiment_observe`, `experiment_next`, `experiment_back`, `experiment_later` | `option` khi chọn |
| `open_reveal`, `open_toggle_point` | `point` |

Mọi action có thêm `now`.

### Chơi xếp giỏ: app gửi gì

| Bé làm | App làm |
| --- | --- |
| Chạm giỏ, đang cầm thẻ | `sort_move {basket}`, phát `sortMoveUtterance(state mới)` |
| Cả ba giỏ: chạm giỏ không cầm thẻ, giỏ trống | `sort_move {basket}` (bong bóng thành "Tap a picture first."), phát `sortBasketUtterance` |
| Cả ba giỏ: chạm giỏ không cầm thẻ, giỏ có thẻ | chỉ phát `sortBasketUtterance`, không gửi action |
| Từng giỏ: chạm giỏ đang mở | `sort_ask_open_basket`, phát `sortOpenBasketUtterance` |
| Từng giỏ: một giỏ vừa đầy, giỏ kế hiện ra (sau lời khen `group_done`) | `sort_ask_open_basket`, phát `sortPickGroupUtterance(sortOpenGroup(state), ctx)` |

Gợi ý của giỏ: app tự nhớ mỗi bé đã xem chưa (iOS lưu trên máy). Lần đầu vào Chơi: bong bóng in `appLine(ctx, sortHintKey(state, "first"))`, phát `sortHintOpeningUtterance(state, ctx)` (`null` thì phát `autoplayUtterance`). Nhắc lại (`"again"`, phát `sortHintUtterance`): từng giỏ thì khi bé không chạm màn 10 s (mỗi lần chạm hay kéo, kể cả chạm sai, đều hẹn giờ lại, như `armReminder` của iOS), ba giỏ thì khi đóng ảnh to lần thứ ba mà chưa xếp thẻ nào; mỗi lần vào chỉ một lần. Chạm hay kéo thì bỏ gợi ý.

### Đọc trạng thái (`session/selectors.ts`)

`currentQuestion`, `questionStatus`, `itemScore`, `xpEarned`, `hintOpened`, `quizAnsweredCount`, `shownOptions`, `shownBank`, `shownOrderCards`, `shownArrangeCards`, `sortShelf`, `arrangeBank`, `arrangeQuizState`, `learnPages`, `learnPageIndex`, `learnComplete`, `readPages`, `vocabTerm`, `sceneOpens`, `lessonParts`, `lessonPartIndex`, `stepIndex`, `stepAfter`, `hasPlay`, `playDone`, `sortOneAtATime`, `sortOpenGroup`, `sortLitGroup`, `arrangeLitSlot`, `playXP`, `openResponseXP`, `experimentCanGoOn`, `openResponseOutcome`, `canAdvance`, `progressToSave`; `lessonRecap` (`session/recap.ts`). Thứ tự lựa chọn luôn lấy từ `shown…`, không lấy thẳng từ nội dung.

## Lời đọc (`speech.ts`)

Trả `Utterance { id, clips: [{ hash, language, text }] }`, không phát tiếng.

- `SpeechContext = { voice: "en" | "vi" | "both", line?(key) }`. `line` trả câu giao diện (`APP_LINE_KEYS`) kèm hash `ui-voice`; chỉ gắn audio khi chữ của clip trùng chữ in trên màn. Không có `line` thì `appLine(ctx, key)` vẫn trả chữ (`APP_LINES`), chỉ không có tiếng.
- `rewardUtterance`: Explorer chỉ đọc tên sticker; nhóm khác đọc tên và `fact`.
- Utterance chứa mọi clip theo `voice`. Ở "Cả hai" (`language_mode: "bilingual"`): tự đọc `firstVoice(u, languageMode)` (EN), nút VI nhỏ phát `secondVoice(u, languageMode)`.
- Khi mở bước: `autoplayUtterance(state, ctx)` (`null` thì dừng tiếng). Tải trước: `clipsToPreload(state, ctx)`.
- Câu đơn giản (từ mới, thí nghiệm, câu mở, đoạn đọc) app tự ghép: `utterance(id, [spoken], voice)`.

## Khoá nghe (`listen-gate.ts`)

`openGatePage` khi mở trang (rồi mới phát), `handleSpeechEnd` mỗi khi một lượt phát kết thúc, hẹn giờ `page.safetyDelay` giây rồi gọi `gateTimedOut(gate, page.serial)`, `resumeGate` khi quay lại, `openUnheldPage` cho trang không khoá. `isGateLocked` cho nút sang trang; `isListenGateOn(ageGroup)` bật cho Explorer và Discoverer.

## Hàm ↔ file Swift (`apps/ios/Packages/SKKit/Sources`)

| TypeScript | Swift |
| --- | --- |
| `scoreItem`, `scoreLesson`, `scoreArrangeItem` (`scoring/item.ts`) | `LessonEngine/ItemScoring.swift`, `LessonScoring.swift` |
| `computeStars`, `computeStreak`, `computeLessonXP`, `computeItemXP` (`scoring/progress.ts`) | `LessonEngine/Stars.swift`, `Streak.swift`, `XP.swift` |
| `localDate` (`scoring/date.ts`) | `LessonEngine/LocalDate.swift` |
| `selectWarmup` (`scoring/warmup.ts`) | không có bản Swift (theo vector); app và web không gọi |
| `sortIntoGroups` (`scoring/sort.ts`) | `LessonEngine/SortIntoGroups.swift` |
| `arrangeBoard` (`scoring/arrange.ts`) | `LessonEngine/ArrangeBoard.swift` |
| `matchKeyPointPictures`, `lessonRecap` | `LessonPlayer/LessonRecap.swift` |
| `permutation`, `shuffled`, `shuffledAvoiding` (`order.ts`) | `LessonPlayer/SeededOrder.swift`, `ShelfOrder.swift` |
| `rulesForFormat`, `arrangeRulesFor` (`rules.ts`) | `LessonPlayer/LessonRules.swift`, `ArrangeSession.swift` |
| `createSession`, `reduce`, `lessonContent`, selectors (`session/`) | `LessonPlayer/LessonSession.swift`, `ArrangeSession.swift`, `ScientistSession.swift`, `PlaySort.swift`, `ContentScoring.swift`, `AttemptStore.swift` |
| `speech.ts` | `LessonPlayer/LessonSpeech.swift`, `AudioKit/SpeechPlayer.swift` |
| `listen-gate.ts` | `LessonPlayer/LearnListenGate.swift` |

`test/fixtures/` là ba bài và `rules` chép từ gói đã build (22/12), chỉ để test.
