# Test vector luật chấm v1 (SK-003)

Bộ input và output mong đợi dùng chung cho mọi bản cài luật chấm ở B4.4: engine Swift (sprint 1–2), engine Kotlin (sau beta) và hàm SQL mà pgTAP kiểm. Ba nơi cùng chạy một bộ file nên không lệch nhau.

Thư mục này thuộc tester. Dev đọc, không sửa: thấy case sai thì ghi vào ticket SK-003. Luật gốc nằm ở `technical-plan.md` B4.4, B5.1, B5.5 và các quyết định D1–D6 (PM), T1–T6 (tester) trong `docs/backlog/SK-003-scoring-test-vectors-v1.md`.

## File

| File | Hàm (vector, SQL) | Swift / Kotlin | Case | Chạy ở |
| --- | --- | --- | --- | --- |
| `item-scoring.json` | `score_item(item, tries, rules)` | `scoreItem` | 33 | app |
| `lesson-score.json` | `score_lesson(quiz_results, warmup_results)` | `scoreLesson` | 12 | app, server |
| `stars.json` | `compute_stars(attempts, rules)` | `computeStars` | 27 | app, server |
| `streak.json` | `compute_streak(studied_dates, today, rules)` | `computeStreak` | 18 | app, server |
| `local-date.json` | `local_date(completed_at, timezone)` | `localDate` | 13 | app, server |
| `warmup-selection.json` | `select_warmup(history, current_lesson, today, rules)` | `selectWarmup` | 27 | server, app khi offline |
| `sort-into-groups.json` | `sort_into_groups(block, placed, held, actions, rules)` (SK-071) | `sortIntoGroups` | 34 | app |
| `arrange-board.json` | `arrange_board(block, placed, actions, rules)` (SK-080 đợt 0) | `arrangeBoard` | 37 | app |
| `arrange-board-scoring.json` | `score_arrange_item(block, actions, rules)` (SK-080 đợt 1, nối hai tầng) | `scoreArrangeItem` | 7 | app |
| `key-point-pictures.json` | `key_point_pictures(key_points, groups)` (SK-069 mục 7; không nhận `rules`) | `KeyPointPictures.match` | 14 | app, tools |
| `lesson-xp.json` | `compute_xp(score, game_completed, open_response, experiment_done, rules)` (SK-101) | `computeLessonXP` | 14 | app |
| `vector.schema.json` | JSON Schema 2020-12 cho định dạng file | | | |
| `tools/` | Công cụ của tester, không phải code sản phẩm (xem dưới) | | | |

**Bộ nào chạy ở đâu** (trường `platforms` của từng file ghi đúng như vậy):
- `item-scoring` chỉ chạy trên app. MVP chưa có bảng `cms_*` ở server (B8.0), nên server không có đáp án để chấm lại và phải tin cờ `correct` app gửi lên. Câu hỏi này còn mở ở SK-003.
- `lesson-score`, `stars`, `streak`, `local-date` chạy cả hai nơi. App tính tạm để hiện thưởng ngay, server chốt trong `submit_attempts`.
- `build-tray.json` (khay `build_tray`, SK-012 và SK-072) **đã xoá ngày 28/11 theo SK-078**: khay rút khỏi gói nội dung và khỏi app, nên không còn luật để kiểm. Hàm `buildTray` trong `reference-engine.mjs`, bất biến và tình huống bắt buộc của bộ đó cũng đã bỏ. Bài không có bước Chơi thì JSON không có khoá `play`.
- `warmup-selection` chạy ở server (`get_warmup_items`). App chỉ chạy bộ này nếu app tự chọn câu khởi động khi offline (`app_offline`).
- `sort-into-groups` chỉ chạy trên app: Chơi Explorer "xếp vào giỏ" (SK-071), không có luật ở server, không tính sao.
- `arrange-board` chỉ chạy trên app: ráp hình tư duy ở Chơi và ở câu quiz 5 (SK-080). Phần điểm của câu quiz vẫn là `score_item`; bộ này chỉ mô tả trạng thái bảng, không có luật ở server.
- `arrange-board-scoring` chỉ chạy trên app: chỗ **nối** hai bộ trên cho câu quiz `arrange_board` (Duy 29/11 sáng, quyết định 3 của SK-080). Không có luật mới — một lần bấm Kiểm tra có chấm là một lần thử của `score_item`; `message` `done` thì câu đúng, `revealed` thì sai. Bộ này đổi khi `arrange-board` hay `item-scoring` đổi.
- `key-point-pictures` chạy ở app (Swift `KeyPointPictures.match` trong `LessonPlayer/LessonRecap.swift`) **và** ở `tools` — bản TypeScript trong `tools/content-cli` dùng để `validate` cảnh báo `key_point_picture` (SK-069 mục 7). `tools` là giá trị `platforms` thêm ngày 27/11 cho trường hợp luật nằm ở pipeline nội dung chứ không ở server.

## Chạy kiểm

Từ `packages/content-schema`. Cả hai lệnh không cần `npm install`; khi đã cài thì `check-vectors` chạy thêm Ajv.

```sh
node test-vectors/tools/check-vectors.mjs   # hình dạng và nhất quán của vector
node test-vectors/tools/run-reference.mjs   # chạy mọi case qua bản cài tham chiếu
```

`check-vectors.mjs` (exit 0 sạch, 1 có lỗi, 2 sai cách gọi; `--coverage` in bảng tình huống → case):
- đủ 11 file của bảng Phạm vi (9 bộ vector, `vector.schema.json`, README);
- mỗi file đúng `vector.schema.json`, kiểm bằng `mini-json-schema.mjs` và Ajv 2020, hai bên phải cùng kết luận;
- `suite` trùng tên file; `function` đúng tên hàm; `platforms` đúng bảng trên; số case không dưới mức tối thiểu; `default_rules` giống hệt nhau ở mọi file;
- `id` duy nhất, đúng tiền tố, tăng dần; mô tả tiếng Việt có dấu, đủ dài; `decision` có trong ticket; `rules` của case chỉ ghi phần khác mặc định;
- ngày có thật; `derived.calendar` (thứ, tuần ISO), `derived.ages` và mọi `local_date` được tính lại bằng Node **và** bằng lệnh `date` của hệ điều hành; thứ nhắc trong mô tả ("thứ Hai 02/11") đúng lịch;
- item của `item-scoring` chỉ dùng tên trường có trong `schema/quiz-item.schema.json` (SK-001). Khi có Ajv, item được điền chữ giữ chỗ cho phần không phải đáp án rồi validate như một câu SK-001 thật. Item phải hợp lệ; chỉ `tries` mới được sai;
- `expected` tự nhất quán, ví dụ `tries_used` bằng số lần thử, sao ⭐⭐⭐ thì có `mastered_date`, ngày nghỉ không phải ngày học, slot khởi động đúng thứ tự;
- đủ mọi tình huống ở mục "Nội dung phải có trong từng bộ" của ticket, kể cả ≥ 3 cặp `stars` cùng lịch sử nhưng khác kết quả giữa 4/6 và 5/6.

`run-reference.mjs` chạy `tools/reference-engine.mjs` qua mọi case. Đây là bản cài tham chiếu viết theo luật trong ticket, để tester thử vector, không phải engine sản phẩm. Nếu nó lệch vector thì một trong hai sai: sửa theo luật, không sửa vector cho khớp code. Lệnh này cũng chặn case có kết quả đổi giữa 4/6 và 5/6 mà chưa ghim `rules.pass_threshold`.

## Định dạng file

```jsonc
{
  "$schema": "./vector.schema.json",
  "suite": "stars",                       // trùng tên file
  "version": 1,
  "source": "technical-plan.md B4.4 …",   // luật lấy từ đâu
  "function": "compute_stars(attempts, rules) -> {stars, first_pass_date, mastered_date}",
  "platforms": ["app", "server"],         // app · server · app_offline
  "context": { "timezone": "Asia/Ho_Chi_Minh" },  // chỉ để kiểm vector, không truyền vào hàm
  "notes": ["…"],                         // giải thích input/output của bộ
  "default_rules": { … },                 // bản sao content/rules.json, giống nhau ở mọi file
  "cases": [
    {
      "id": "stars-020",
      "description": "Luật đang kiểm và vì sao ra expected (tiếng Việt)",
      "status": "proposed",               // confirmed | proposed
      "decision": "SK-003/D3",            // bắt buộc khi proposed, cấm khi confirmed; chuỗi hoặc mảng
      "rules": { "pass_threshold": { "num": 4, "den": 6 } },
      "input": { … },
      "expected": { … },
      "derived": { "calendar": { "2026-11-02": "Mon 2026-W45" }, "ages": { "l01": 1 } }
    }
  ]
}
```

**Harness chạy một case:**
1. `rules = default_rules` gộp nông với `case.rules`, giống `jsonb ||` của Postgres. Ghi `warmup` thì phải ghi đủ cả object `warmup`. `play_mode` (bộ `sort-into-groups`) và `arrange_mode` (bộ `arrange-board`) là khoá **tuỳ chọn**: không có trong `default_rules` của file nào, case nào cần thì ghi trong `rules` của chính nó.
2. Gọi hàm với các trường của `input` theo đúng thứ tự trong `function`, cộng `rules` nếu hàm nhận `rules`.
3. So kết quả với `expected` bằng so sánh sâu chính xác: object đúng tập khoá, không thừa không thiếu; mảng theo đúng thứ tự (`try_results`, `rest_days` tăng dần, `items` của khởi động theo thứ tự chọn); `null` khác với không có khoá. Lỗi trả `{ "error": "<mã>" }`, không ném exception. `local-date` trả chuỗi `"YYYY-MM-DD"`, không bọc object.
4. Bỏ qua `description`, `status`, `decision`, `derived`, `notes`, `context`, `source`. Case `proposed` vẫn chạy như case khác; nhãn này chỉ đánh dấu case cần xem lại khi Duy chốt.


**`sort-into-groups` (SK-071, Chơi Explorer).** Harness gọi `sort_into_groups(input.block, input.placed, input.held, input.actions, rules)`. `block` chỉ có `groups[].key` và `items[].key/group`: dạng này **không có** `capacity`, `role` hay nhóm `limit`. `placed` là các thẻ đã trong giỏ lúc bắt đầu theo thứ tự đã xếp, `held` là thẻ đang nhấc (`null` khi không có). `actions` là chuỗi thao tác: `{"pick": "<thẻ>"}` chạm thẻ · `{"basket": "<giỏ>"}` chạm giỏ · `{"drag": "<thẻ>", "to": "<giỏ>|null"}` kéo thả (`to: null` là thả ra ngoài mọi giỏ). Không có thao tác bỏ thẻ ra khỏi giỏ.

Luật cốt lõi (Duy 25/11, SK-071): thẻ sai **không bao giờ** vào giỏ (`placed` không đổi, `held` về `null`, `wrong_counts` của thẻ tăng 1); thẻ đã vào giỏ bị khoá (chạm hay kéo chỉ đọc lại tên, `locked.<thẻ>`); giỏ không giới hạn số thẻ; mọi thẻ đều có đúng một giỏ nên bé không bao giờ kẹt. `hinted` là các thẻ **chưa xếp** đã sai ≥ `rules.max_tries` lần, theo thứ tự thẻ trong block (giỏ đúng sáng lên). `message` là khoá lời nhắn: `start`, `pick.<thẻ>`, `locked.<thẻ>`, `pick_first`, `right.<giỏ>`, `wrong.<thẻ>`, `shelf.<thẻ>`, `done`; `done` thắng mọi khoá khác. Lỗi: `unknown_item`, `unknown_group`, `invalid_placed`. Luật và các quyết định T1–T4 ghi ở SK-071 mục "Vector xếp vào giỏ"; PM chốt cả bốn ngày 27/11 (SK-071 Quyết định 5–15) nên 27 case đầu là `confirmed`, không còn `decision`.

**Chế độ chơi `rules.play_mode`** (SK-071 bước 2, Duy 28/11 ở `docs/quiz-thinking-tools-proposal.md` mục 9.2–9.3). Vắng khoá, hay `"all_at_once"` (tên trong `content/rules.json` và `rules.schema.json` của content-cli; trước 29/11 vector gọi là `"free"`, dev đổi theo SK-081 vì app và `validate` đã dùng `all_at_once`), là chế độ của case 001–027: mọi giỏ mở cùng lúc, có bước nhấc thẻ lên. `"one_group_at_a_time"` (case 028–034) là chế độ "từng giỏ một": mỗi lúc chỉ một giỏ nhận thẻ. Chế độ nằm ở `rules` chứ không ở `block` vì **nội dung bài không đổi trường nào**; đề xuất 9.2 đặt nó trong `rules.json`. Đề xuất của tester cho dev: khoá phải nằm chỗ engine đọc được (`explorer.play_mode`, cạnh `max_tries`), không phải trong `explorer.authoring.*` vốn chỉ dành cho `validate`; nếu giữ trong `authoring` thì bước `build` phải chép sang phần rules app nhận.

Khác biệt của `one_group_at_a_time` (bốn lựa chọn tester **T5–T8**, PM chốt qua đêm 28–29/11 nên cả 7 case là `confirmed` và không ghi `decision`):

- **T5 · `current_group` là trường suy ra, không phải đầu vào.** Giỏ đang mở = giỏ **đầu tiên theo thứ tự `block.groups`** (thứ tự `#### group` trong file bài) còn thẻ chưa xếp; `null` khi mọi giỏ đã đóng. Suy thẳng từ `placed` nên `input` giữ nguyên hình dạng và app khôi phục trạng thái không cần lưu thêm trường. Khoá này **chỉ có** trong kết quả của chế độ mới (`check-vectors` bắt case chế độ `all_at_once` nào ghi nó).
- **T6 · Một chạm là một quyết định; hai khoá lời nhắn mới.** Theo nguyên tắc "một việc một lúc" (9.3): `pick` một thẻ trên kệ **xếp luôn** vào giỏ đang mở, không còn bước nhấc lên → `held` luôn `null`. Đúng → `placed.<thẻ>` (app đọc *tên hình*, nên không dùng lại `right.<giỏ>` vốn đọc tên giỏ); giỏ vừa đủ → `group_done.<giỏ vừa đóng>` (khen ngắn, đóng giỏ, mở giỏ kế); sai → `wrong.<thẻ>`; thẻ đã trong giỏ → `locked.<thẻ>`; chưa thao tác → `start`; xong → `done`. **Không dùng** `pick.<thẻ>` và `right.<giỏ>`. Câu "Em bỏ **chim** vào giỏ nhé" (`pick_group` trong `Localizable`) không phải khoá `message`: màn tự nói theo `current_group`.
- **T7 · Đếm sai cộng dồn theo GIỎ, đặt lại khi mở giỏ mới.** 9.2 viết "sai 2 lần trong một giỏ (cộng dồn) → các hình đúng của giỏ đó sáng". Biến đếm gắn với giỏ đang mở; đạt `rules.max_tries` thì `hinted` = **mọi thẻ đúng chưa xếp của giỏ đang mở** (theo thứ tự thẻ trong block). Mở giỏ khác thì đếm về 0 (case `sort-into-groups-034` ghim điều này). `wrong_counts` vẫn đếm **theo thẻ** như chế độ cũ. Vào lại màn thì đếm lại từ 0, nên một trạng thái khôi phục không bao giờ sáng sẵn.
- **T8 · Thao tác không còn ý nghĩa.** Chạm một **giỏ**: không xếp gì, dùng lại `pick_first`, không tính lần sai. **Kéo thẻ vào giỏ đang mở** = `pick`. **Kéo thẻ vào giỏ đã đóng hay chưa mở, hoặc thả ra ngoài mọi giỏ**: thẻ về kệ, `shelf.<thẻ>`, **không** tính lần sai — giỏ đóng không nhận thẻ nên đó không phải một câu trả lời sai. **Thẻ của giỏ khác bị chạm**: `wrong.<thẻ>`, linh vật đọc `feedback` của chính thẻ đó (câu `feedback` hiện có chỉ nói đặc điểm của thẻ nên vẫn đúng nghĩa khi chỉ một giỏ mở). **Chạm thẻ đã trong giỏ**: `locked.<thẻ>`.

**Chưa phủ, cố ý:** `input.held` khác `null` trong chế độ mới là trạng thái vô nghĩa (không có bước nhấc lên). Bản tham chiếu **bỏ qua** và trả `held: null`. Hai lựa chọn khác là trả `invalid_placed`, hoặc xếp luôn thẻ đó; thêm case được trong 5 phút khi ios-dev hay Duy chốt.

**`arrange-board` (SK-080, ráp hình tư duy ở Chơi và ở câu quiz 5).** Harness gọi `arrange_board(input.block, input.placed, input.actions, rules)`. **Cả 37 case là `confirmed` (dev đợt 1, 29/11):** hình dạng trường và khoá lời nhắn theo đề xuất `SK-080/T1–T11` của tester (mục "Vector đợt 0 (tester 29/11)" của ticket); dev đối chiếu với ba quyết định Duy 29/11 sáng (`arrange_mode` cấp nhóm; không có bước nhấc `held`; câu quiz chấm hai tầng: xong mà `message` là `done` thì câu đúng, `revealed` thì sai, rồi kết quả vào `score_item`) và với content schema, không ca nào phải sửa `expected`. Nội dung thật bỏ khoá `fixed` khi không có ô mốc (engine coi thiếu là `[]`); `arrows[]` của nội dung luôn có `label` và chỉ nối hai ô liền nhau.

- `block` chỉ có phần luật: `layout` (đợt 1: `row`, `cycle`, `axis`, `stack`), `slots[].key` và `slots[].answer`, `cards[].key`, `fixed[]`, `arrows[].from/to`. Bỏ mọi chữ hiển thị và phần sau beta (`distractors`, `follow_up`). Bất biến authoring: **số ô = số thẻ**, mỗi thẻ là đáp án của đúng một ô; `fixed ⊆ slots`; `cycle` luôn có `fixed` (quyết định 7).
- `placed` là `{ô: thẻ}`, đúng hình dạng `quiz_answers.answer` (**T1**); ô mốc **không** nằm ở input, engine tự điền từ `fixed` (**T10**). Trạng thái sau một lần chấm không khôi phục bằng `placed` được — viết thẳng chuỗi `actions` có `{"check": true}`.
- `actions`: `{"card": "<thẻ>"}` · `{"card": "<thẻ>", "to": "<ô>"}` · `{"take": "<ô>"}` · `{"check": true}` (**T3**). Không mô hình "thẻ đang nhấc" vì kết quả ở ticket không có `held`.
- `rules.arrange_mode`: `one_slot_at_a_time` (Explorer, quyết định 11; case 001–019) hay `check_all` (Discoverer, Scientist; case 020–037). Khoá này **không có** trong `default_rules` nên mọi case ghi rõ trong `rules` của chính nó.
- **Explorer:** ô sáng lần lượt theo thứ tự `slots[]`, `cycle` bắt đầu ngay sau ô mốc (**T2**); đúng → ô khoá ngay và ô kế sáng; sai → thẻ nảy về kho, `wrong_counts` tăng 1 (**T4**); sai ≥ `max_tries` lần **cộng dồn trong ô đang sáng** → `hinted` = `[thẻ đúng của ô đó]`, đếm về 0 khi sang ô khác (**T5**); `tries` luôn 0, `{check}` → `no_check`, `{take}` → `no_take` (**T7**).
- **`check_all`:** đặt, đổi chỗ, nhấc ra tự do tới khi bấm Kiểm tra; bảng chưa đủ → `fill_all`, không tiêu một lần chấm. Chấm: ô đúng vào `locked`, thẻ sai về kho và đếm 1 lần sai (SK-047). Đúng hết → `done`; hết `max_tries` lần chấm mà còn sai → `done: true` + `message: "revealed"`, `placed` giữ nguyên phần bé làm đúng, app lấy đáp án từ `slots[].answer` để hiện (**T8**). `hinted` luôn rỗng vì nút gợi ý chỉ đọc `feedback` (**T6**). Xong rồi thì thao tác sau bị bỏ qua (**T9**).
- `message` mô tả hành động cuối. Theo **thẻ**: `placed.<thẻ>`, `wrong.<thẻ>`, `took.<thẻ>`. Theo **ô**: `closed.<ô>` (ô không nhận chạm: chưa tới lượt ở Explorer, đã khoá ở `check_all`), `fixed.<ô>`, `empty.<ô>`. Trơn: `start`, `done`, `revealed`, `check_partial`, `fill_all`, `pick_slot`, `no_check`, `no_take`.
- Lỗi, kiểm theo thứ tự (**T11**): `cycle_needs_fixed` → `unknown_card`, `unknown_slot` → `invalid_placed`.
- **Chưa phủ, cố ý:** `tree`, `table`, `groups`/`venn` (đợt 2; `groups` dùng lại `sort-into-groups.json`), `distractors`, `follow_up`, `ticks` của `axis`, điểm và XP của câu quiz `arrange_board` (phần đó là `score_item`, xem bộ `arrange-board-scoring`).

**`arrange-board-scoring` (SK-080 đợt 1, 29/11: nối hai tầng chấm của câu quiz `arrange_board`).** Harness gọi `score_arrange_item(input.block, input.actions, rules)` — bản tham chiếu chạy `arrangeBoard(block, {}, actions, rules)` rồi `scoreItem`. Bộ này **không thêm luật**; nó ghim đúng chỗ nối mà Duy chốt 29/11 sáng (quyết định 3 của SK-080):

- một lần bấm Kiểm tra **có chấm** = một lần thử của `score_item`; bấm khi bảng chưa đủ thẻ là `fill_all` nên không thành lần thử (case 004);
- mọi lần chấm trừ lần cuối là sai (đúng thì màn đã dừng ở đó); lần cuối đúng khi `board.message` là `done`, sai khi `revealed`;
- hệ quả: `done` ở lần chấm 1 → **1 điểm**; `done` ở lần chấm 2 → **0 điểm** nhưng `final_correct` true; `revealed` → 0 điểm, `final_correct` false. Luật điểm vẫn chỉ nằm ở `score_item` (D1).
- Lần thử gửi vào `score_item` có hình dạng `{"value": <bool>}` (dùng lại `Try.value` của `true_false`): tầng bảng đã quyết đúng/sai, tầng điểm **không** chấm lại bảng. Hình lưu ở `quiz_answers.answer` vẫn là `{ô: thẻ}` của bảng.
- Lỗi: bốn mã của tầng bảng truyền thẳng lên, thêm `board_not_done` (bé chưa bấm Kiểm tra lần nào có chấm); lỗi tầng điểm giữ tên của `item-scoring`.
- **Chưa phủ:** sao, XP (bộ khác); Chơi `arrange_board` (không tính điểm). Case 007 là `proposed` (`SK-080/T12`): câu `arrange_board` ở **Explorer** chạy `one_slot_at_a_time`, `tries` luôn 0 nên ghép hai tầng ra `no_tries` — luật tính điểm cho câu Explorer chưa chốt, chờ dev/PM.

**`key-point-pictures` (SK-069 mục 7).** Harness gọi `key_point_pictures(input.key_points, input.groups)`, không truyền `rules`. `key_points` là `lesson.key_points[].en` theo thứ tự; `groups` là ô Học theo thứ tự, mỗi ô `{label, sentence}` lấy `label.en` và `sentence.en`. Kết quả là mảng dài bằng `key_points`: chỉ số ô của từng ý chính, `null` khi hết ô. Expected của mọi case lấy từ chính mã Swift đang chạy (`KeyPointPictures.match` trong `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`), chạy lại bằng `swiftc` trên bản trích nguyên văn — sửa cách ghép ở Swift thì file này phải sửa theo, không phải ngược lại. `derived.key_point_scores` là ma trận điểm bước 2 (số từ chung giữa ý chính và `label + " " + sentence`), `run-reference.mjs` tính lại; đây là số mà cờ `--key-points` của `content-cli` phải in ra. `derived.key_point_warnings` (ghi ở case 005, 010, 011 theo SK-069 Quyết định 8) là kết quả mong đợi của hai cảnh báo `key_point_picture`: `no_shared_words` (ý chính không có ô nào chung đủ hai từ) và `same_best_group` (hai ý cùng nhắm một ô, ô tốt nhất lấy theo thứ tự bước 3). Cả hai tính trên ma trận điểm, không suy từ kết quả ghép; `check-vectors.mjs` tính lại từ ma trận, `run-reference.mjs` tính lại từ chữ EN và in cảnh báo của cả 14 case.

**`lesson-xp` (SK-101, dev 02/12: XP của một lượt học, có câu hỏi mở).** Harness gọi `compute_xp(input.score, input.game_completed, input.open_response, input.experiment_done, rules)`. `score` là output của `score_lesson`; `open_response` là `null` (bài không có câu mở) hoặc `{ revealed, points_checked, points_total }`, chỉ giữ trên máy. Kết quả `{ correct, game_complete, lesson_complete, open_response, experiment, total }`: `correct` = `score.correct × xp_per_correct`, `game_complete` = `xp_game_complete` khi xong Chơi, `lesson_complete` = `xp_lesson_complete` khi đủ 6 câu, `open_response` = `xp_open_response` (thiếu khoá = 0) khi bé đã xem câu trả lời mẫu, **không phụ thuộc số ý tự đánh dấu** (D6: không chấm câu mở). Câu mở không nằm trong `quiz_results` nên không đổi điểm, sao, ngưỡng (`lesson-score-012`). Các khoá `xp_*` không có trong `default_rules` nên mọi case ghi trong `rules` của chính nó. Lỗi `invalid_open_response`: `revealed` khi quiz chưa đủ 6 câu, hay `points_checked > points_total`. **Thí nghiệm (pm Q2 02/12, dev lượt 2):** input thêm `experiment_done` (bé tới bước Giải thích; "Làm sau" hay bài không có thí nghiệm = `false`), kết quả thêm `experiment` = `xp_experiment` (thiếu khoá = 0) khi `experiment_done`, không phụ thuộc điểm quiz (thí nghiệm đứng trước Quiz, thoát trước Quiz vẫn giữ, case 013); `total` là tổng năm phần. Case 001–010 thêm `experiment_done: false`, `experiment: 0`, nghĩa không đổi. Cả 14 case `confirmed` (luật D6 và Q2 do pm chốt 02/12, số 10 ở `content/rules.json`). Harness Swift phải đọc `experiment_done` và xuất `experiment` (→ ios-dev).

**Quy ước:**
- Ngày là `YYYY-MM-DD` theo `local_date`. Thời điểm là ISO 8601 có `Z`, có thể có phần lẻ giây (`local-date-012`). Múi giờ là tên IANA.
- Ngưỡng là phân số `{num, den}`, so bằng số nguyên `correct * den >= num * max` (D3).
- Case nào kết quả phụ thuộc ngưỡng 4/6 hay 5/6 thì ghim `rules.pass_threshold`, kể cả khi bằng mặc định. Đây là ngoại lệ duy nhất của luật "rules chỉ ghi phần khác `default_rules`": khi Duy đổi mặc định, các case này giữ nguyên nghĩa.
- Mỗi case lỗi chỉ có đúng một lỗi. Thứ tự ưu tiên giữa các mã lỗi chưa chốt, nên engine không cần khớp khi một input có hai lỗi.

**Tên hàm và tên trường.** Tên hàm trong vector và trong SQL là `snake_case`; Swift và Kotlin dùng camelCase như bảng trên. Tên trường trong JSON giữ `snake_case`. Swift map bằng `CodingKeys` hoặc `keyDecodingStrategy = .convertFromSnakeCase`; Kotlin map bằng `@SerialName`. Mã lỗi và giá trị `slot` là chuỗi, so nguyên văn.

**Trường của vector lấy từ đâu:**

| Vector | Nguồn |
| --- | --- |
| `item-scoring` `input.item` | Phần đáp án của `QuizItem` (SK-001 "Hợp đồng trường v1"): `format`; `options[].key`, `options[].correct`; `answer`; `bank[].key`, `answers`; `items[].key`. Bỏ mọi chữ hiển thị |
| `item-scoring` `input.tries[i]` | Một lần bé trả lời: `{selected: key}` · `{selected: [key]}` · `{value: bool}` · `{filled: [key]}` · `{order: [key]}`. Đề xuất `quiz_answers.answer` (B5.3) lưu đúng hình dạng này |
| `lesson-score` `quiz_results[]`, `warmup_results[]` | `item_id` (= `QuizItem.id`) cùng `points`, `final_correct` lấy từ output của `score_item` |
| `stars` `attempts[]` | `attempt_id` = `lesson_attempts.id`; `completed` = `completed_at` khác null; `correct` = `lesson_attempts.score`; `max` = `max_score`; `local_date` = `local_date(completed_at, child_profiles.timezone)` |
| `stars` output | `stars` = `lesson_progress.stars`; `first_pass_date`, `mastered_date` là `local_date` của `first_pass_at`, `mastered_at` |
| `streak` `studied_dates` | `activity_days.local_date` có `lessons_completed ≥ 1`; `today` = `local_date(now(), timezone)`; output `rest_days` ứng với `activity_days.is_rest_day` |
| `warmup-selection` `history[]` | Bài đã hoàn thành: `lesson_id`, `last_completed_at` (`lesson_progress`), `last_completed_date` = `local_date` của nó. `items[]`: `item_id` (`quiz_answers.item_id`), `slot` (`quiz_answers.slot`), `order` (vị trí 1-based trong `lesson.quiz` hoặc `lesson.warmup`; SK-001 không có trường `order`), `dok` (`QuizItem.dok`), `last_correct` (`quiz_answers.correct` của lần làm gần nhất) |
| `arrange-board` `input.block` | Phần luật của block `arrange_board` và của câu quiz `format: arrange_board` (SK-080 bảng "Hình dạng"): `layout`; `slots[].key`, `slots[].answer`; `cards[].key`; `fixed[]`; `arrows[].from/to`. Bỏ mọi chữ hiển thị (`label`, `image`, `feedback`, `messages`, `axis.ends`, `background_image`, nhãn mũi tên) |
| `arrange-board` `input.placed`, output `placed` | Đề xuất `quiz_answers.answer` của SK-080 cho format này: `{slot_key: card_key}`, không thêm cột |
| `warmup-selection` `current_lesson.warmup[]` | `lesson.warmup[]` của SK-001: `item_id` = `id`, `order` = vị trí, `recall_from` bỏ `note` |

## Dùng chung trên từng nền tảng

**Swift.** Test target đọc file bằng đường dẫn tính từ `#filePath`. SwiftPM không cho khai báo resource nằm ngoài thư mục package, nên không chép vector vào bundle. Để không phải đếm `../`, đi ngược lên tới khi gặp thư mục:

```swift
import Foundation

enum TestVectors {
    static let directory: URL = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("packages/content-schema/test-vectors")
            if FileManager.default.fileExists(atPath: candidate.appendingPathComponent("vector.schema.json").path) {
                return candidate
            }
            dir.deleteLastPathComponent()
        }
        fatalError("Không thấy packages/content-schema/test-vectors từ \(#filePath)")
    }()

    static func data(_ suite: String) throws -> Data {
        try Data(contentsOf: directory.appendingPathComponent("\(suite).json"))
    }
}
```

Mỗi bộ là một test, lặp mọi case. Khi lệch thì báo `id` của case, ví dụ `XCTFail("\(c.id): …")`. `local_date` dùng `TimeZone(identifier:)` và `Calendar`, không cộng offset cố định. Chuỗi có phần lẻ giây cần `ISO8601DateFormatter` có `.withFractionalSeconds`.

**Kotlin.** Module engine (JVM thuần, không phụ thuộc Android) trỏ resource test vào thư mục này:

```kotlin
// apps/android/core-engine/build.gradle.kts
sourceSets["test"].resources.srcDir(rootProject.file("../../packages/content-schema/test-vectors"))
```

Test đọc bằng `javaClass.classLoader.getResource("stars.json")`. Gradle theo dõi thư mục này như input, nên sửa vector thì test chạy lại. `local_date` dùng `java.time.ZoneId`.

**pgTAP.** Dev viết một script node sinh `database/supabase/tests/vectors_<suite>.test.sql` từ vector, cho các bộ có `server` trong `platforms`. Đề xuất cách sinh:
- Luật viết thành hàm SQL thuần nhận và trả `jsonb`, ví dụ `compute_stars(p_attempts jsonb, p_rules jsonb)`. RPC `submit_attempts`, `get_warmup_items` gọi lại các hàm này. pgTAP kiểm thẳng hàm thuần bằng vector, còn RPC kiểm bằng test riêng.
- Mỗi case là một dòng `SELECT is(<hàm>(…), '<expected>'::jsonb, '<id>');`, với `rules` là `'<default_rules>'::jsonb || '<case.rules>'::jsonb`. So `jsonb` bằng `=` khớp đúng quy ước trên: khoá không theo thứ tự, mảng theo thứ tự.
- `local_date` trong SQL là `(p_completed_at AT TIME ZONE p_timezone)::date`.
- CI chạy lại script rồi `git diff --exit-code database/supabase/tests/vectors_*.test.sql`. File sinh ra khác bản đã commit thì CI đỏ.

## Thêm hoặc sửa case

1. Chọn bộ, lấy số kế tiếp sau số lớn nhất. Không đánh số lại và không dùng lại `id` đã xoá, vì log của harness và ticket nhắc case theo `id`.
2. Viết `description` tiếng Việt: luật đang kiểm và vì sao ra `expected`. Có thể nhắc case khác (`xem stars-017`); `check-vectors` kiểm case được nhắc có thật.
3. `status: confirmed` khi kết quả suy thẳng ra từ B4.4 hay B5.1. Khi dựa trên quyết định tạm thì dùng `proposed` và ghi `decision`. Quyết định tạm mới thì thêm `T7…` vào mục "Quyết định đã ghi" của SK-003 (bộ `sort-into-groups`: mục "Vector xếp vào giỏ" của SK-071, mã `SK-071/T9…`; bộ `arrange-board`: mục "Vector đợt 0 (tester 29/11)" của SK-080, mã `SK-080/T12…`) và vào `KNOWN_DECISIONS` trong `tools/check-vectors.mjs`. Mã quyết định phải xuất hiện trong ticket đúng dạng `**T7 · …**`, không thì `check-vectors` báo lỗi.
4. `rules` chỉ ghi khoá khác mặc định. Ghi `warmup` thì ghi đủ cả object. Kết quả phụ thuộc ngưỡng thì ghim `pass_threshold`.
5. Ngày tính bằng công cụ, không tính nhẩm. Đây là các lệnh đã dùng để viết và kiểm bộ này:
   ```sh
   node test-vectors/tools/dates.mjs 2026-12-28 2027-01-03 2027-01-04         # thứ + tuần ISO, Node và date cạnh nhau
   node test-vectors/tools/dates.mjs 2026-12-01 -45                            # cộng/trừ ngày
   node test-vectors/tools/dates.mjs age 2026-10-17 2026-12-01                 # age cho khởi động
   node test-vectors/tools/dates.mjs 2027-03-28T23:00:00Z Europe/London        # local_date
   LC_ALL=C date -j -f %Y-%m-%d 2027-01-03 "+%a %G-W%V"                        # macOS (BSD date)
   LC_ALL=C date -d 2027-01-03 "+%a %G-W%V"                                    # Linux (GNU date)
   TZ=Europe/London date -r "$(node -p 'Date.parse("2027-03-28T23:00:00Z")/1000')" +%F    # macOS
   TZ=Europe/London date -d "@$(node -p 'Date.parse("2027-03-28T23:00:00Z")/1000')" +%F   # Linux
   ```
   Ghi thứ và tuần ISO của các ngày quan trọng vào `derived.calendar`; với khởi động thì ghi `derived.ages`. `check-vectors` tính lại toàn bộ bằng Node và bằng `date`, nên chép sai vẫn bị bắt.
6. Chạy cả hai lệnh ở mục "Chạy kiểm". Cả hai phải exit 0.

**Khi Duy chốt một quyết định** (tìm case theo mã: `grep -n '"SK-003/D5"' test-vectors/*.json`):
- Duy đồng ý với đề xuất: đổi các case đó sang `confirmed` và xoá `decision`.
- Duy chọn khác: sửa `expected` và `description`, giữ nguyên `id`, sửa `reference-engine.mjs` theo luật mới, rồi chạy lại hai lệnh.
- Đổi mặc định (ví dụ chốt 4/6): sửa `default_rules` ở cả 9 file (`check-vectors` bắt file nào lệch). Các case đã ghim `pass_threshold` giữ nguyên nghĩa.

## Công cụ (`tools/`)

| File | Việc |
| --- | --- |
| `check-vectors.mjs` | Kiểm hình dạng và nhất quán (mục "Chạy kiểm") |
| `run-reference.mjs` | Chạy bản cài tham chiếu qua mọi case, kiểm việc ghim ngưỡng |
| `reference-engine.mjs` | Bản cài tham chiếu (oracle) của luật v1, chỉ dùng cho tester |
| `mini-json-schema.mjs` | Validator JSON Schema rút gọn, chạy không cần `npm install`; gặp từ khoá lạ thì báo lỗi chứ không bỏ qua |
| `calendar.mjs` | Ngày lịch, thứ, tuần ISO, `local_date` qua `Intl` |
| `dates.mjs` | CLI tính ngày cho người viết vector |

Đề xuất cho dev (ngoài thư mục này): thêm `"vectors": "node test-vectors/tools/check-vectors.mjs && node test-vectors/tools/run-reference.mjs"` vào `package.json` và chạy trong CI của `packages/*`.
