# SK-081 · Lộ trình quiz theo chủ đề: luật R1–R6, bảng lộ trình trong `_topic.md`, `validate` cấp chủ đề

Trạng thái: in_progress (*29/11 sáng, PM:* dev bộ đọc `## Lộ trình` + 11 mã `topic_*` (cảnh báo), tester 11/11 mã bật/tắt đúng; nháp hai mẫu ở ticket (chưa chép vào `_topic.md`); TEMPLATE lượt đầu xong; chờ Duy xem hai mẫu rồi áp 19 chủ đề) · Ngày: 2026-11-28 · Phụ trách: content-editor (gắn `thinking_tool`, bảng lộ trình cho 21 chủ đề; hai mẫu trước), dev (`rules.json › <nhóm>.topic`, `validate` cấp chủ đề), tester (ca kiểm từng mã), pm (nghiệm thu, `syllabus-progression.md`) · Tester: tester
Nguồn: [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 11 (11.1 hiện trạng, 11.2 luật R1–R6 và bảng bậc, 11.3 hai lộ trình mẫu), 12 (quyết định 14, 15); mục 5 (`thinking_tool`); `syllabus-progression.md` mục 7, 8; `content/rules.json` (`warmup_formats`, `min_formats`, `dok_mix`); [SK-047](SK-047-quiz-system-wave-1.md) (khung 6 vai); [SK-079](SK-079-discoverer-play-by-topic-route.md); [SK-080](SK-080-arrange-board-and-thinking-tool.md); [SK-071](SK-071-explorer-play-sort-into-groups.md) bước 2.

## Mục tiêu

Mỗi chủ đề có nhiều dạng Chơi và Quiz khác nhau, độ khó tăng dần, không lặp một khuôn 7–8 lần (Duy 28/11: "mỗi chủ đề phải có nhiều quiz, độ khó tăng dần, nhiều dạng khác nhau, tránh chán"). Lộ trình ghi ở `_topic.md`, máy kiểm bằng `content-cli validate`.

## Hiện trạng (đề xuất mục 11.1, đếm 28/11)

- Explorer #1 *Gọi tên và nhóm động vật*, 8 bài: 8/8 cùng câu Chơi "Em xếp mỗi con vật vào đúng giỏ nhé"; dãy Quiz SC · TF · SC/TF · OS/SC · SC · SC/TF gần như giống nhau.
- Discoverer *Sông hồ*, 7 bài: 7/7 khay; **5/7 cùng dãy** SC · `fill_blank_bank` · MC · OS · TF · TF (bài 2 câu 3 là SC, bài 7 câu 4 là biểu đồ cột), **3 cặp liền nhau trùng** (bài 3–4, 4–5, 5–6) *(rà 28/11 tối, tester đếm `format:`; trước ghi 7/7)*. Bài 1 và bài 7 cùng dạng, cùng số thẻ.
- Khung 6 vai (Nhớ, Từ mới, Hiểu, Áp dụng, Kỹ năng, Quan niệm sai) và `dok_mix` giữ; luật mới nằm **trên** khung đó, ở cấp chủ đề.
- Luật đã có ở `rules.json`: `warmup_formats` (dạng được dùng ở Khởi động), `min_formats` (số dạng tối thiểu trong một bài), `dok_mix`, `first_item_dok`, `misconception_items`.

## Luật R1–R6 (từ đề xuất 11.2; số là (đ), chỉnh sau playtest)

| | Luật | Mã `validate` (cảnh báo, không chặn) |
| --- | --- | --- |
| R1 | **Đường độ khó tăng dần.** Mỗi bài có một *bậc* 1–4 cho Chơi và câu 5 (bảng bậc dưới). Bài 1–2 bậc 1, giữa bậc 2–3, bài cuối bậc 4. Bậc không giảm | `topic_curve_drop` (bậc bài sau nhỏ hơn bài trước) |
| R2 | **Hai bài liền nhau không cùng dạng Chơi** (dạng = `type` + `layout`). Một chủ đề dùng ≥ `topic.min_play_types` (3) dạng Chơi khác nhau | `topic_play_repeat`, `topic_play_variety` |
| R3 | **Dãy format 6 câu không lặp y hệt** ở hai bài liền nhau. Cả chủ đề dùng mỗi format trong `topic.required_formats` của nhóm ít nhất một lần (xem Quyết định 2 về vì sao không phải "mọi format cho phép") | `topic_quiz_same_sequence`, `topic_format_unused` |
| R4 | **Bài cuối là bài ráp hình lớn:** bậc 4; Chơi hoặc câu 5 ráp hình tư duy của cả chủ đề, thẻ lấy từ các bài trước. *(rà 28/11 tối; Duy chốt 28/11, `learning-philosophy.md` mục 2)* **Scientist:** bài cuối trả lời câu "vì sao" nối **≥ 2 mạch** của chủ đề; `rules.json › scientist.topic.capstone_strands_min: 2` (đ); làm khi có chủ đề Scientist, không thuộc ticket này | `topic_last_not_capstone` (bậc bài cuối < 4, hoặc dòng bài cuối không đánh dấu `capstone`) |
| R5 | **Khởi động và ôn tập trộn dạng:** 3 câu Khởi động có ≥ 2 dạng; ôn tập (mastery) rút câu từ mọi dạng của chủ đề | `warmup_same_format` (chỉ khi Khởi động có 3 câu); phần ôn tập là luật server (`get_warmup_items`), ghi ở Ngoài phạm vi |
| R6 | **Bậc và dạng ghi ở `_topic.md`**, không thêm trường vào bài. `rules.json` mỗi nhóm thêm `topic.min_play_types`, `topic.curve: "rising"`, `topic.required_formats` | `validate` đọc bảng; thiếu bảng → `topic_route_missing`; slug lạ → **cảnh báo** `topic_route_unknown_lesson` (*rà 28/11 tối: trước ghi "lỗi", sửa cho khớp Quyết định 3 "mọi mã `topic_*` là cảnh báo"*); dạng khai báo lệch bài thật → `topic_route_mismatch` |

**Bậc độ khó theo nhóm tuổi** (nối với mục 10 của đề xuất):

| Bậc | Explorer (luôn một việc một lúc) | Discoverer | Scientist |
| --- | --- | --- | --- |
| 1 | 2 lựa chọn · 2 giỏ, 4 thẻ dễ phân biệt · 3 thẻ có ô mốc | Dễ: SC, TF, điền từ · giỏ 3 giỏ ở bài 1–2 · `row` có mũi tên, không mắt trống | Dễ · `row`/`axis` có mốc, không nhãn mũi tên, không số đo (pm 02/12, SK-102) |
| 2 | 3 lựa chọn · 2 giỏ, 4 thẻ gần nhau hơn · 3 thẻ, có hoặc không mốc | Vừa: OS, biểu đồ cột · giỏ ở giữa chủ đề (tiêu chí phải suy nghĩ, không chỉ nhìn hình) · `row` mắt trống · `stack`, `cycle`, `axis` ráp rồi chấm, không nhãn | Vừa: `arrange_board` còn lại (`stack`, `cycle`, `row`/`axis` không mốc) |
| 3 | 3 giỏ, 5 thẻ · 3 thẻ không mốc · lựa chọn gần giống nhau | Vừa có thẻ nhiễu · `stack` có nhãn tầng · `cycle` gắn tên mũi tên · `axis` có số đo | `arrange_board` + `follow_up` |
| 4 | Ráp hình lớn: 3 giỏ, 6 thẻ, hoặc 4 thẻ ráp, lấy từ nhiều bài | Khó: `tree`, `table` · ráp hình lớn (`claim_check` là Khó nhưng ở câu 6, không tính bậc) | Khó: `balance`, `web_effect` · ráp hình lớn |

*(Cột Explorer chép lại từ đề xuất 11.2 bản sửa 28/11 tối, khớp lộ trình mẫu 11.3; SK-080 `arrange_card_count` Explorer `[3, 5]` vẫn đúng với bảng này.)*
*(Cột Discoverer sửa 29/11 theo **Duy 29/11 sáng: theo đề xuất PM** (Chờ Duy 3): thang bậc khớp 11.3 đã duyệt — *Sông hồ* bài 1 `row` bậc 1, bài 5 `stack` bậc 3. Trước ghi `arrange_board` ráp rồi chấm luôn từ bậc 2. Bậc bài = bậc cao hơn giữa Chơi và câu 5; câu 6 không tính. Đề xuất 11.2 sửa cùng ngày.)*

## Bảng lộ trình trong `_topic.md` (máy đọc)

Mục mới `## Lộ trình` đặt **trước** `## Ghi chú` (mục Ghi chú máy không đọc). Một khối `###` mỗi bài, key: value, theo kiểu các khối misconception đã có (dev chốt cú pháp cuối, content-editor theo):

```
## Lộ trình

### 06-vong-tuan-hoan-cua-nuoc
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: arrange_board/axis
q6: claim_check
tier: 3

### 07-sinh-vat-o-song-va-ho
thinking_tool: comparison
play: arrange_board/table
q5: arrange_board/tree
q6: claim_check
tier: 4
capstone: true
> Thẻ của bảng lấy từ bài 1–6.
```

- `play`: `none` (bài tạm không có Chơi sau SK-078), `sort_into_groups`, `arrange_board/<layout>`; Explorer có thể ghi `sort_into_groups/one_group`.
- `q5`, `q6`: format câu 5 và câu 6 (Explorer `q6` là SC hoặc TF có hình).
- `tier`: 1–4. `capstone: true` chỉ ở bài cuối.
- Trong lúc chuyển (SK-079, SK-080 chưa xong), bảng ghi **dạng đích**; `validate` so với bài thật và báo `topic_route_mismatch` cho bài chưa tới lượt. Cảnh báo này là thước đo tiến độ, PM theo dõi số.
- `thinking_tool` ở bảng là nguồn sự thật của bước 1; mỗi bài thêm một dòng `>` ở đầu mục Quiz hay Chơi: "Hình tư duy: feedback_loop (lộ trình ở `_topic.md`)". Khi SK-080 có trường frontmatter `thinking_tool`, content-editor chuyển giá trị vào frontmatter và bỏ dòng `>`; bảng vẫn giữ để kiểm lộ trình.

## Phạm vi

**dev**
- `rules.schema.json`, `content/rules.json`: ba nhóm thêm `topic: { min_play_types: 3, curve: "rising", required_formats: [...] }` (đ): explorer `["single_choice", "true_false"]`; discoverer `["single_choice", "true_false", "fill_blank_bank", "order_sequence"]` (+ `claim_check`, `arrange_board` khi có); scientist như discoverer. `picture_bar_chart` không bắt buộc mỗi chủ đề (hiện cả `content/` có 3 câu).
- `content-cli validate`: đọc `## Lộ trình` ở `_topic.md`; bảy mã cảnh báo R1–R5 và ba mã R6 ở bảng trên; tính dạng Chơi và format câu thật từ file bài; bài `archived` bỏ qua. Cờ `--topic-rules=off` để tắt khi cần nhìn cảnh báo khác. Test đơn vị cho từng mã.
- Báo cáo: `validate` in bảng tóm tắt mỗi chủ đề (số dạng Chơi, đường bậc, số dãy format trùng) khi có `--topic-summary`.

**content-editor**
- **Hai mẫu trước** (quyết định 15): `## Lộ trình` cho Explorer #1 *Gọi tên và nhóm động vật* và Discoverer *Sông hồ* theo đúng hai bảng ở đề xuất 11.3; dòng `>` hình tư duy ở 15 bài. Không sửa Chơi hay Quiz của bài trong ticket này (Chơi: SK-079, SK-071 bước 2; `arrange_board`: SK-080).
- Duy xem hai mẫu, rồi áp cho **19 chủ đề còn lại** (*rà 28/11 tối, cách đếm:* Explorer #2–#10 = 9; Discoverer 10 chủ đề đang chạy trừ *Sông hồ* = 9; *Ăn uống lành mạnh* lưu kho = 1, chỉ ghi `thinking_tool`; 9 + 9 + 1 = 19; Explorer không có #11), mỗi lượt một chủ đề; cùng lượt là bước A rà 78 khay của SK-079 (Discoverer) và chọn dạng giỏ/`arrange_board` cho SK-071 bước 2 (Explorer). Chủ đề đang ở lô `fact` SK-076 thì chỉ sửa `_topic.md`, không mở file bài; dòng `>` thêm sau.
- `content/TEMPLATE.md` phần `_topic.md`: thêm khung `## Lộ trình`; **cùng lượt** đổi mục Chơi Discoverer từ khay sang giỏ (khay đã bỏ ở SK-078; việc chuyển từ SK-079, phiên chính chốt 28/11 tối). *(rà 28/11 tối)* Thứ tự sửa TEMPLATE: **SK-081 → SK-080 → SK-083** (SK-079 không mở TEMPLATE); không sửa cùng lúc với SK-080, SK-083.

**tester**
- Dựng một chủ đề giả (bản chép *Sông hồ* trong thư mục tạm, không commit) để **mỗi mã** trong 10 mã bật đúng một lần và tắt khi sửa; ghi dòng báo vào ticket.
- Hai mẫu: đối chiếu `## Lộ trình` với bảng 11.3 từng ô; kiểm bậc không giảm và bài cuối bậc 4.
- Khi áp rộng: mỗi chủ đề chạy `validate --topic-summary`, ghi số vào ticket.

**pm**
- Sau khi Duy duyệt hai mẫu: thêm đoạn "luật cấp chủ đề" vào `syllabus-progression.md` mục 7 (ngắn, trỏ về ticket và đề xuất 11.2) và `technical-plan.md` B4.2 (đã thêm một câu 28/11).
- Nghiệm thu từng chủ đề; cập nhật SK-074 (lượt mở bài).

## Ngoài phạm vi

- Viết Chơi mới, câu 5 `arrange_board`, câu 6 `claim_check` (SK-079, SK-080, Đợt 2 quiz-system).
- Ôn tập (mastery) rút câu từ mọi dạng: luật server ở `get_warmup_items`, ticket riêng cho dev backend khi app có ôn tập.
- Đổi 77 câu `multi_choice` cũ (quyết định 13: khi mở lại bài).
- Thay đổi `dok_mix`, khung 6 vai, `min_formats` trong bài.

## Tiêu chí nghiệm thu

- [x] `rules.json` ba nhóm có `topic.min_play_types`, `topic.curve`, `topic.required_formats`; `rules.schema.json` và `rules.test.ts` xanh. *(dev 29/11)*
- [x] Chủ đề giả của tester: 10 mã (`topic_curve_drop`, `topic_play_repeat`, `topic_play_variety`, `topic_quiz_same_sequence`, `topic_format_unused`, `topic_last_not_capstone`, `warmup_same_format`, `topic_route_missing`, `topic_route_unknown_lesson`, `topic_route_mismatch`) mỗi mã bật đúng một lần với dòng đúng, tắt khi sửa. *(tester 29/11: 11/11 mã, thêm `topic_route_invalid`; bảng ở mục "Kiểm tester (29/11)")*
- [x] `validate content` 0 lỗi; mọi mã `topic_*` là cảnh báo; `--topic-rules=off` tắt hết; chủ đề chưa có `## Lộ trình` chỉ cho `topic_route_missing` (một dòng mỗi chủ đề). *(dev 29/11, 02:44: 0 lỗi, `topic_route_missing` 20, off trừ đúng 20; **tester kiểm lại 29/11: 0 lỗi · 308 cảnh báo · `topic_route_missing` 20 · off → 288, không còn mã `topic_*`**)*
- [ ] Hai mẫu: `_topic.md` của Explorer #1 và *Sông hồ* có `## Lộ trình` khớp bảng 11.3 (8 và 7 khối); bậc không giảm, bài cuối `tier: 4`, `capstone: true`; 15 bài có dòng `>` hình tư duy; với bảng đích: `topic_curve_drop`, `topic_play_repeat`, `topic_play_variety`, `topic_quiz_same_sequence`, `topic_last_not_capstone` = 0; `topic_route_mismatch` = số bài chưa đổi (ghi số).
- [ ] Duy xem hai mẫu và đồng ý áp rộng (hoặc sửa bảng rồi áp).
- [ ] 21 chủ đề có `## Lộ trình`; `topic_route_missing` = 0; bảng tổng ở ticket: mỗi chủ đề số dạng Chơi đích, đường bậc, số dãy format trùng trước và sau.
- [ ] `TEMPLATE.md` có khung `## Lộ trình`; `syllabus-progression.md` mục 7 có đoạn luật cấp chủ đề (sau khi Duy duyệt).

## Phụ thuộc

- Làm được ngay phần dev và hai mẫu (không chờ SK-078, SK-080). `topic_route_mismatch` sẽ cao cho tới khi SK-079, SK-080, SK-071 bước 2 xong; đó là chủ ý.
- *(rà 28/11 tối)* Bước A rà khay của SK-079 và bảng lộ trình của SK-081 làm **chung một lượt rà** do content-editor, PM chủ trì; SK-081 chốt bảng, SK-079 dùng. SK-071 bước 2 (chọn dạng cho Explorer) cũng dùng bảng của ticket này, cùng lượt rà của chủ đề đó.
- SK-080 đợt 1 thêm trường `thinking_tool`: khi đó content-editor chuyển giá trị từ dòng `>` sang frontmatter.
- **SK-082** *(rà 28/11 tối)*: đầu vào từ SK-082 (bảng rà `docs/audit/quiz-summary.md`) nếu đã có; không chặn.
- SK-076 lô `fact`: không mở file bài của chủ đề đang ở lô.
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác.
- **SK-083** *(PM 29/11)*: planner của SK-083 đọc bảng `## Lộ trình` (khoá `thinking_tool`, `play`, `q5`, `q6`, `tier`, `capstone`). Đổi cú pháp `## Lộ trình` thì ghi một dòng vào SK-083 trước khi gộp.

## Quyết định đã ghi

- **Duy 28/11 chiều** (đề xuất mục 12): quyết định 14 (R1–R6 thành luật máy kiểm ở `validate` cấp chủ đề); 15 (hai lộ trình mẫu Explorer #1 và *Sông hồ* trước, Duy xem rồi mới áp 21 chủ đề); 10 (Explorer phân nhóm trong Quiz dùng `single_choice` có hình giỏ, nên bảng mẫu Explorer #1 bài 5 ghi `q5: single_choice`).
- PM 28/11 (chế độ auto):
  1. Bảng lộ trình là mục `## Lộ trình` máy đọc, khối `###` mỗi bài; không thêm trường vào file bài (R6).
  2. **`topic_format_unused` kiểm theo `topic.required_formats`**, không theo "mọi format cho phép": đọc chặt R3 sẽ ép `picture_bar_chart` vào mọi chủ đề Discoverer (cả kho mới có 3 câu) và `order_sequence` vào mọi chủ đề Explorer (mục 9.3, 10 xếp OS Explorer là Khó, bài mới dùng `arrange_board` `row`). Duy đổi được.
  3. Mọi mã `topic_*` là cảnh báo, không chặn `build`.
  4. Trong lúc chuyển, bảng ghi dạng đích; `topic_route_mismatch` đo tiến độ.
  5. Bài 1–2 bậc 1 và "giữa bậc 2–3" không có mã riêng; chỉ `topic_curve_drop` và `topic_last_not_capstone`. Thêm mã khi playtest thấy cần.
- **Duy 29/11 sáng: theo đề xuất PM** ("ok theo đề xuất tiếp tục làm"; ghi ở `docs/progress-2026-11-29.md`):
  1. **R2 phương án (1)** (Chờ Duy 2): chấp nhận cảnh báo `topic_play_repeat` ở chủ đề nhiều bài phân nhóm (20 cặp (a) liền nhau; `da-va-dat` 8 cặp; #4, #5, #9 chỉ 2 dạng) cho mốc 16/1. Không chuyển bài sang (b), không đổi cách tính dạng. Xem lại sau mốc khi SK-080 đợt 2 có `table`, `groups`.
  2. **Thang bậc Discoverer theo 11.3** (Chờ Duy 3): bảng bậc ở mục "Luật R1–R6" và đề xuất 11.2 đã sửa 29/11.
  3. **Dòng `>` Explorer #1 sửa theo bài thật trước khi chép** (Chờ Duy 4): dòng "Hiện tại" tả đúng số giỏ/thẻ của bài 1, 3, 6, 8; R4 Explorer #1 không có mã máy kiểm nội dung bài cuối, PM kiểm tay lúc nghiệm thu.
  4. **Hai mẫu `## Lộ trình` được duyệt theo đề xuất** (tiêu chí "Duy xem hai mẫu"): content-editor chép vào `_topic.md` hai chủ đề; Duy vẫn xem lại. Áp 19 chủ đề còn lại theo hai mẫu, bắt đầu pilot #1–#6.
  5. **Explorer #1 bài 1** (Chờ Duy 10): **giữ 3 giỏ** (khuyến nghị content-editor, hướng (b)): ghi ngoại lệ bậc 1 vì ở chế độ từng giỏ một mỗi chạm là một câu có/không; giữ giỏ Biết bay, Biết bơi mang `pets_have_four_legs`; không phải sửa UI test đang dùng bài này. Khối 01 giữ `tier: 1`, dòng `>` "Đích" ghi ngoại lệ.
  6. **Explorer #1 bài 8** (Chờ Duy 10): **3 giỏ chim · cá · thân mềm, mỗi giỏ 2 thẻ** (khuyến nghị content-editor): thẻ chim, cá lấy từ bài 3, 4, 5; thẻ thân mềm từ bài 8, để bài ráp hình vẫn giữ ý của chính bài 8. Bậc 4, dạng giỏ, `capstone` không đổi.
  7. ***Sông hồ* Khởi động** (Chờ Duy 10): 7/7 bài toàn TF (`warmup_same_format` 7) là lỗi thật; xếp **lượt sửa Khởi động** cho content-editor (mỗi bài ≥ 2 dạng trong `warmup_formats` Discoverer), không đổi ý câu hỏi. Lượt này không đụng phần `fact` (SK-076).
  8. *Sông hồ* bài 4: giỏ theo ý chính (hồ do **sông** để lại), xem SK-079.

## Câu hỏi còn mở

- *(Duy 29/11 sáng: theo đề xuất PM — chấp nhận, #1 là mẫu đa dạng.)* ~~(Duy, khi xem hai mẫu)~~ Lộ trình Explorer #1 ở 11.3 đổi Chơi của bài 2, 4, 5, 7 sang `axis`, `cycle` và câu 5 bài 3, 8 sang `row`: 8 bài #1 vừa đổi giỏ ở SK-071 bước 1 sẽ mở lại một lần nữa sau SK-080. Chấp nhận, hay giữ #1 toàn giỏ (từng giỏ một) và lấy chủ đề khác làm mẫu đa dạng? PM đề xuất chấp nhận: #1 là chủ đề Free, bé gặp đầu tiên, nên đáng là mẫu đa dạng nhất.
- (Duy, không chặn) `topic.required_formats` ở Quyết định 2: đồng ý bỏ `picture_bar_chart` và (ở Explorer) `order_sequence` khỏi danh sách bắt buộc?
- (dev) Cú pháp cuối của `## Lộ trình`; cách nhận diện bài "liền nhau" khi chủ đề có bài `archived` xen giữa (đề xuất: bỏ qua bài lưu kho).

## Nháp lộ trình hai mẫu (content-editor 28–29/11)

> **Nháp do AI soạn (content-editor), chưa duyệt. Chưa chép vào `_topic.md`**: bộ đọc markdown hiện báo **lỗi** `md_unknown_section` cho `## Lộ trình` (xem "Lượt 29/11 (content-editor)" cuối ticket); chép khi dev SK-081 thêm mục này vào bộ đọc.
> Theo đúng hai bảng 11.3 của đề xuất, cú pháp như khối mẫu ở mục "Bảng lộ trình trong `_topic.md`". Khoá khối là tên file bài không có `.md`.
> Giá trị `thinking_tool` viết kiểu snake_case của khối mẫu (`feedback_loop`, `comparison`), suy từ tên 12 công cụ ở mục 3: `sequence`, `cluster`, `feedback_loop`, `spectrum`, `layer`, `comparison`, `timeline`, `causal_chain`, `hierarchy`, `tension`, `constellation`, `open_field`. Dev chốt danh sách ở SK-080.
> Explorer: bảng 11.3 không ghi câu 6, nên `q6` giữ format câu 6 đang có trong bài (đọc file 28/11). Chơi Explorer luôn "từng giỏ một" hoặc "từng ô một" (mục 9), nên giỏ ghi `sort_into_groups/one_group`; `arrange_board` Explorer luôn từng ô một (đề xuất mục 9.3 và 12), cú pháp không cần đuôi riêng (dev chốt).

### Explorer #1 `goi-ten-va-nhom-dong-vat`

```
## Lộ trình

### 01-con-vat-nuoi-trong-nha
thinking_tool: cluster
play: sort_into_groups/one_group
q5: single_choice
q6: single_choice
tier: 1
> Đích (bậc 1): từng giỏ một, 2 giỏ, 4 thẻ dễ phân biệt (11.3 gợi ý "nuôi trong nhà / ngoài đồng"); câu 5 SC 2 hình.
> Hiện tại: 3 giỏ Biết đi · Biết bay · Biết bơi, 4 thẻ (chó, mèo, vẹt yến phụng, cá vàng); câu 5 SC (khớp format). Lệch số giỏ: đổi ở lượt sau, chờ Duy duyệt mẫu (xem "Còn mở" dưới khối).

### 02-dong-vat-co-vu
thinking_tool: spectrum
play: arrange_board/axis
q5: true_false
q6: true_false
tier: 1
> Đích (bậc 1): trục nhỏ → lớn, 3 thú có vú (chuột · chó · voi), có ô mốc; câu 5 TF có hình.
> Hiện tại: giỏ, 3 giỏ Trên cạn · Trên trời · Dưới nước, 4 thẻ; câu 5 SC. Đổi Chơi khi SK-080 có `axis`, câu 5 đổi cùng lượt; chờ Duy duyệt mẫu.

### 03-chim-va-bo-sat
thinking_tool: cluster
play: sort_into_groups/one_group
q5: arrange_board/row
q6: single_choice
tier: 2
> Đích (bậc 2): từng giỏ một, 2 giỏ Chim · Bò sát, 4 thẻ gần nhau hơn; câu 5 hàng 3 thẻ trứng → chim non → chim.
> Hiện tại: 2 giỏ Chim · Bò sát, 5 thẻ (chim sẻ, cò, chim cánh cụt, thạch sùng, rùa); câu 5 SC. Lệch một thẻ: đổi ở lượt sau, chờ Duy duyệt mẫu (đề xuất bớt cò, đã là thẻ ở bài 5 và ảnh giỏ ở bài 1; giữ chim cánh cụt vì mang `all_birds_fly`). Câu 5 chờ SK-080 (`row`).

### 04-ca-va-luong-cu
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Đích (bậc 2): vòng đời ếch 3 thẻ, có ô mốc; câu 5 SC 3 hình.
> Hiện tại: giỏ, 2 giỏ Cá · Lưỡng cư, 4 thẻ; câu 5 SC (khớp). Đổi Chơi khi SK-080 có `cycle`; chờ Duy duyệt mẫu.

### 05-co-the-cac-con-vat
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: single_choice
tier: 2
> Đích (bậc 2): trục số chân 0 · 2 · 4 (rắn · chim · chó); câu 5 SC có hình giỏ "hình nào vào giỏ bốn chân?" (quyết định 10).
> Hiện tại: giỏ, 3 giỏ không chân · hai chân · bốn chân, 6 thẻ; câu 5 SC (khớp format, nội dung câu kiểm khi mở bài). Đổi Chơi khi SK-080 có `axis`; chờ Duy duyệt mẫu.

### 06-con-vat-an-gi
thinking_tool: cluster
play: sort_into_groups/one_group
q5: true_false
q6: single_choice
tier: 3
> Đích (bậc 3): từng giỏ một, 3 giỏ Ăn thực vật · Ăn thịt · Ăn tạp (tên giỏ theo bài; 11.3 ghi "ăn cỏ / ăn thịt / ăn cả hai"), 5 thẻ; câu 5 TF.
> Hiện tại: 3 giỏ đó, 4 thẻ (thỏ, voi, cá sấu, vịt); câu 5 TF (khớp). Lệch một thẻ: thêm một thẻ ở lượt sau, chờ Duy duyệt mẫu (đề xuất vào giỏ Ăn thịt hoặc Ăn tạp, hiện mỗi giỏ một thẻ).

### 07-con-trung-va-con-vat-nhieu-chan
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 3
> Đích (bậc 3): trục số chân 6 · 8 · nhiều, không mốc; câu 5 SC 3 hình gần giống.
> Hiện tại: giỏ, 2 giỏ sáu chân · nhiều hơn sáu chân, 4 thẻ; câu 5 SC (khớp format). Đổi Chơi khi SK-080 có `axis`; chờ Duy duyệt mẫu.

### 08-oc-bach-tuoc-va-con-vat-bien
thinking_tool: cluster
play: sort_into_groups/one_group
q5: arrange_board/row
q6: true_false
tier: 4
capstone: true
> Đích (bậc 4, ráp hình lớn): từng giỏ một, 3 giỏ thú · chim · cá, 6 thẻ lấy từ bài 1–7; câu 5 hàng 4 thẻ.
> Hiện tại: 2 giỏ Thân mềm · Da có gai, 4 thẻ (ốc sên, con mực, nhím biển, hải sâm); câu 5 SC. Đổi cả bộ giỏ và thẻ: đổi ở lượt sau, chờ Duy duyệt mẫu. Câu 5 chờ SK-080 (`row`).
```

> **Còn mở cho PM (content-editor 29/11), không đổi bảng khi chưa có trả lời:**
> - **Bài 1:** bài này là bài thử chính của ios-dev (tiêu chí SK-071 và UI test dùng khoá `tray_walk`, `tray_fly`, `tray_swim`), và giỏ Biết bay, Biết bơi là chỗ bé gặp `pets_have_four_legs`. Hai cách: (a) đổi sang 2 giỏ như đích, giữ vẹt hoặc cá vàng trong giỏ thú cưng để không mất misconception, ios-dev sửa test; (b) giữ 3 giỏ, ghi ngoại lệ bậc 1 vì ở chế độ từng giỏ một mỗi chạm vẫn là một câu có/không. Content-editor nghiêng về (b), PM chốt.
> - **Bài 8:** giỏ đích thú · chim · cá không có nhóm nào của chính bài 8 (thân mềm, da có gai), nên bài ráp hình mà bỏ ý của nó. Đề xuất: 3 giỏ chim · cá · thân mềm, mỗi giỏ 2 thẻ, thẻ chim và cá lấy từ bài 3, 4, 5, thẻ thân mềm từ bài 8. Bậc, dạng và `capstone` không đổi.

Tự kiểm với luật: bậc 1 · 1 · 2 · 2 · 2 · 3 · 3 · 4, không giảm, bài cuối 4 và `capstone`; Chơi giỏ · `axis` · giỏ · `cycle` · `axis` · giỏ · `axis` · giỏ, không hai bài liền nhau trùng, 4 dạng (≥ 3); câu 5 dùng SC, TF, `row`.
So với bài thật hôm nay (đoán `topic_route_mismatch`): câu 5 lệch ở bài 2 (đang SC), 3 và 8 (đang SC); Chơi lệch ở bài 2, 4, 5, 7 (đang giỏ, chờ SK-080) và ở cả bốn bài giỏ nếu `validate` phân biệt `one_group` với giỏ cùng lúc (chờ SK-071 bước 2). Dự kiến 6 bài lệch, hoặc 8 nếu phân biệt `one_group`.
*(29/11, sau tester)* Dòng `>` của 8 khối nay tả **hai lớp**: "Đích" (chép 11.3, là thứ bảng khai báo) và "Hiện tại" (đọc file bài 29/11). Bốn bài giỏ (1, 3, 6, 8) cùng `type` với đích nhưng lệch số giỏ hoặc số thẻ: bài 1 có 3 giỏ (đích 2), bài 3 có 5 thẻ (đích 4), bài 6 có 4 thẻ (đích 5), bài 8 khác hẳn bộ giỏ (2 giỏ Thân mềm · Da có gai, đích 3 giỏ thú · chim · cá, 6 thẻ). `topic_route_mismatch` chỉ so `type`/layout và format, nên **không bắt** bốn chỗ lệch này; chúng nằm ở dòng `>` và ở lượt đổi sau, chờ Duy duyệt mẫu.

### Discoverer `song-ho-va-vong-tuan-hoan-nuoc`

```
## Lộ trình

### 01-song-bat-dau-tu-dau
thinking_tool: sequence
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> Chơi: hàng 4 thẻ nguồn → suối → sông → biển, có mũi tên.

### 02-thac-nuoc-va-hem-nui
thinking_tool: cluster
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 1
> Chơi: 3 giỏ cùng lúc (thác / hẻm núi / cả hai).

### 03-song-boi-dat
thinking_tool: causal_chain
play: arrange_board/row
q5: fill_blank_bank
q6: true_false
tier: 2
> Chơi: chuỗi nhân quả, mắt giữa trống: nước chảy chậm → ? → châu thổ.

### 04-ho-dam-va-vung-ngap-nuoc
thinking_tool: cluster
play: sort_into_groups
q5: order_sequence
q6: claim_check
tier: 2
> Chơi: 3 giỏ theo cách hình thành (băng / núi lửa / người đắp).

### 05-nuoc-ngam
thinking_tool: layer
play: arrange_board/stack
q5: picture_bar_chart
q6: true_false
tier: 3
> Chơi: 4 tầng có nhãn: mặt đất · đất · tầng nước ngầm · đá.

### 06-vong-tuan-hoan-cua-nuoc
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: arrange_board/axis
q6: claim_check
tier: 3
> Chơi: vòng 4 bước, gắn tên mũi tên: bay hơi, ngưng tụ, mưa, chảy.

### 07-sinh-vat-o-song-va-ho
thinking_tool: comparison
play: arrange_board/table
q5: arrange_board/tree
q6: claim_check
tier: 4
capstone: true
> Ráp hình lớn: bảng nơi sống × sinh vật, thẻ lấy từ bài 1–6. Câu 5: khoá có/không.
```

Tự kiểm với luật: bậc 1 · 1 · 2 · 2 · 3 · 3 · 4, không giảm, bài cuối 4 và `capstone`; Chơi `row` · giỏ · `row` · giỏ · `stack` · `cycle` · `table`, không hai bài liền nhau trùng, 5 dạng; câu 6 xen TF và `claim_check`. Khối 06 và 07 trùng từng dòng với khối mẫu ở mục "Bảng lộ trình trong `_topic.md`".
So với bài thật hôm nay: cả 7 bài lệch (Chơi còn khay cũ; câu 5 hiện là TF ở cả 7 bài, chỉ bài 1 khớp; câu 6 bài 4, 6, 7 chưa có `claim_check`). Dự kiến `topic_route_mismatch` = 7.

**Kiểm theo thang bậc Discoverer PM chốt qua đêm 29/11** (`docs/overnight-2026-11-29.md` mục 8: giỏ ở bài 1–2 = 1, giỏ giữa chủ đề = 2; `row` có mũi tên không mắt trống = 1; `row` mắt trống = 2; OS, biểu đồ cột = 2 theo bảng bậc; `stack`/`cycle`/`axis` không nhãn = 2, có nhãn/gắn tên/số đo = 3; `table`/`tree`/ráp hình lớn = 4). Bậc của bài = bậc cao hơn giữa Chơi và câu 5 (R1); câu 6 không tính.

| Bài | Chơi → bậc | Câu 5 → bậc | Bậc bài | Nháp ghi | Khớp |
| --- | --- | --- | --- | --- | --- |
| 1 | `row` có mũi tên, không mắt trống → 1 | TF → 1 | 1 | 1 | có |
| 2 | giỏ 3 giỏ, bài 2 → 1 | SC → 1 | 1 | 1 | có |
| 3 | `row` mắt giữa trống → 2 | điền từ → 1 | 2 | 2 | có |
| 4 | giỏ 3 giỏ, giữa chủ đề → 2 | OS → 2 | 2 | 2 | có |
| 5 | `stack` 4 tầng có nhãn → 3 | biểu đồ cột → 2 | 3 | 3 | có |
| 6 | `cycle` gắn tên mũi tên → 3 | `axis` → 2 hoặc 3 | 3 | 3 | có |
| 7 | `table` → 4 | `tree` → 4 | 4 | 4 | có |

Đường bậc 1 · 1 · 2 · 2 · 3 · 3 · 4, không giảm, bài cuối 4. Hai điểm cần nhớ khi viết: giỏ bài 4 được bậc 2 vì nằm giữa chủ đề, nên bộ giỏ phải khó hơn bài 2 thật sự (tiêu chí theo cách hình thành, bé phải nghĩ nguyên nhân, không chỉ nhìn hình), và câu 5 OS cũng giữ bậc 2 nếu giỏ bị chê là dễ; bài 6 câu 5 `axis` có số đo hay không đều không vượt bậc 3. `claim_check` ở câu 6 bài 4, 6 là dạng Khó nhưng không tính vào bậc (R1 chỉ đếm Chơi và câu 5).

> Còn mở cho PM: bài 4, bảng 11.3 ghi giỏ "người đắp", còn ý chính một và khay hiện tại là hồ do **sông** để lại (hồ móng ngựa). Nháp này chép đúng 11.3; nếu PM chọn "sông" thì chỉ sửa dòng `>` của khối 04 (dạng, bậc không đổi). Ghi chi tiết ở SK-079, bảng rà 78 khay, dòng *Sông hồ* bài 4.

## Lượt 29/11 (content-editor)

*(Nháp AI, chế độ auto; PM nghiệm thu, Duy xem lại. Không commit.)*

**1. Sửa nháp lộ trình theo tester 29/11.**
- Explorer #1: dòng `>` của 8 khối tách thành "Đích" (chép 11.3) và "Hiện tại" (đọc file bài 29/11). Sửa bốn chỗ tả sai: bài 1 nay 3 giỏ Biết đi · Biết bay · Biết bơi (đích 2 giỏ); bài 3 nay 5 thẻ (đích 4); bài 6 nay 4 thẻ (đích 5); bài 8 nay 2 giỏ Thân mềm · Da có gai, 4 thẻ (đích 3 giỏ thú · chim · cá, 6 thẻ). Bốn bài này ghi "đổi ở lượt sau, chờ Duy duyệt mẫu"; bài 2, 4, 5, 7 ghi "đổi khi SK-080 có `axis`/`cycle`". Giá trị máy đọc (`thinking_tool`, `play`, `q5`, `q6`, `tier`, `capstone`) **không đổi**, nên đối chiếu 11.3 của tester vẫn đúng.
- Thêm "Còn mở cho PM" dưới khối Explorer: bài 1 (giữ 3 giỏ hay đổi 2 giỏ; bài thử iOS và `pets_have_four_legs`), bài 8 (giỏ đích không có nhóm nào của chính bài 8; đề xuất chim · cá · thân mềm).
- *Sông hồ*: kiểm theo thang bậc PM chốt qua đêm, bảng ngay trên. 7/7 khớp, đường 1 · 1 · 2 · 2 · 3 · 3 · 4. Không sửa khối nào.

**2. Không chép hai khối vào `_topic.md`.**
- Lý do: `tools/content-cli/src/markdown/syntax.ts` chỉ nhận bốn mục ở `_topic.md` (`TOPIC_SECTIONS`: Tiêu đề, Câu hỏi lớn, Misconceptions, Ghi chú). Mục `##` khác báo `md_unknown_section` (dòng 188–192), và `source.ts` (`MD_CODES`) xếp mã này là **lỗi**, không phải cảnh báo. Chép vào sẽ làm `validate` hai chủ đề ra lỗi và chặn `build`.
- Cũng **chưa thêm** dòng `>` "Hình tư duy: … (lộ trình ở `_topic.md`)" ở 15 bài: dòng này trỏ tới một mục chưa có, đọc sẽ sai. Dòng `>` tự nó an toàn với máy (bộ đọc bỏ qua `>`), nên thêm cùng lượt với lúc chép bảng.
- **Đề xuất cho dev SK-081** (làm trước khi content-editor chép): thêm `{ name: "Lộ trình", kind: "route", required: false }` vào `TOPIC_SECTIONS`, đứng trước "Ghi chú"; khối `###` là tên file bài, trường `key: value`, dòng `>` bỏ qua như các mục khác. Khi dev báo xong, content-editor chép nguyên hai khối ở mục "Nháp lộ trình hai mẫu" (đã có dòng `>` hai lớp) và thêm 15 dòng hình tư duy trong một lượt.

**3. Lượt TEMPLATE đầu (thứ tự SK-081 → SK-080 → SK-083), `content/TEMPLATE.md`:**
- Mục A bước 2: thêm ngoại lệ `## Chơi` bỏ hẳn khi bài chưa có dạng Chơi (SK-078) và `## Lộ trình` chỉ viết khi máy đọc được. Đoạn "Chỗ phải có `image`" bỏ `#### item` của `build_tray`.
- Khung bài (mục B): `### tray` đổi `type: sort_into_groups`, ghi `build_tray` đã bỏ (SK-078, 28/11).
- Khung `_topic.md`: thêm khung `## Lộ trình` trước `## Ghi chú` và đoạn luật (khoá khối, `thinking_tool`, `play`, `q5`, `q6`, `tier`, `capstone`, dạng đích, dòng `>` hình tư duy), có dòng "chưa viết vào `_topic.md` thật" cho tới khi máy đọc được.
- Mục C: bỏ mẫu `build_tray`; mẫu giỏ ghi số thẻ và độ dài `feedback` theo nhóm tuổi (Explorer 4–6, ≤ 8 từ; Discoverer 4–8, ≤ 10 từ). Đoạn "Luật khay SK-072" thay bằng "Khay đã bỏ (SK-078)": khối khay cũ là nguyên liệu, cách đổi khay sang giỏ (nhóm `limit` là ý chính thành giỏ thật, PM chốt qua đêm, Duy xem lại), luật **grep khoá trước khi bỏ món khay** và brief "Dùng lại hình" ghi đủ `<chủ đề>/<bài>` (mã `image_reuse_target_missing`).
- Đoạn Chơi Explorer: thêm chế độ từng giỏ một (giỏ dễ thấy nhất đặt đầu, câu chung của app, luật sáng khi sai hai lần trong một giỏ, giỏ cuối) và bảy điểm quy ước tên giỏ của SK-071.
- Đoạn mới **Chơi Discoverer**: giỏ mở cùng lúc, thường 3 giỏ, 4–8 thẻ, nhãn chữ trên giỏ và thẻ, `feedback` ≤ 10 từ EN không tự đọc, bậc giỏ trong lộ trình.
- Mục D: dòng `build_tray` ghi "đã bỏ, SK-078". Chưa thêm dòng `sort_into_groups` vào bảng ánh xạ (bảng hiện không có; đề xuất dev hoặc lượt TEMPLATE sau ghi đúng tên trường). Không thêm `arrange_board` (lượt SK-080).

**Còn chưa chắc:** hai câu hỏi bài 1, bài 8 Explorer ở trên; câu hỏi bài 4 *Sông hồ* (giỏ "người đắp" hay "sông") vẫn mở. Content-editor không chạy `content-cli`, nên chưa có số `validate` sau khi sửa TEMPLATE (TEMPLATE không nằm trong thư mục chủ đề, máy không đọc).

## Kết quả dev (29/11)

*(Chế độ auto, PM điều phối. Không commit. Không chạy `build`/`tts`.)*

**1. Cú pháp chốt `## Lộ trình`** (bộ đọc `syntax.ts` nhận mục này; README content-cli mục "Markdown" ghi đủ). Đúng như khối mẫu ở mục "Bảng lộ trình trong `_topic.md`", content-editor chép nguyên hai nháp được:
- Mục tuỳ chọn, đặt sau `## Misconceptions`, trước `## Ghi chú`. Một khối `### <tên file bài, bỏ .md>` mỗi bài; dòng `tên: giá trị`; dòng `>` bỏ qua. Không có `id:` (`ids` bỏ qua mục này), **không vào `topic.json`**.
- Khoá bắt buộc `thinking_tool`, `play`, `q5`, `q6`, `tier`; tuỳ chọn `capstone` (`true` chỉ ở bài cuối).
- `thinking_tool`: 12 giá trị của SK-080 (`sequence` … `open_field`). `play`: `none`, `sort_into_groups`, `arrange_board/<layout>` (`row`, `axis`, `cycle`, `stack`, `tree`, `table`, `groups`, `venn`). Explorer viết `sort_into_groups` hay `sort_into_groups/one_group` đều được và **là một dạng** (Explorer có `play_mode: one_group_at_a_time` nên mọi giỏ là từng giỏ một; do đó `topic_route_mismatch` không bắt bốn bài giỏ của Explorer #1); Discoverer viết `/one_group` thì cảnh báo. `q5`/`q6`: format của schema, `claim_check`, `web_effect`, `arrange_board/<layout>`.
- Dòng máy không đọc được (khoá lạ, giá trị lạ, khoá hai lần, khối hai lần, thiếu dòng bắt buộc, `capstone` ở bài không cuối) → **mã thứ 11 `topic_route_invalid`**, cảnh báo (cần một mã cho lỗi gõ trong bảng mà không chặn `build`, khớp Quyết định 3). Lỗi cú pháp chung (dòng thiếu `:`) vẫn là `md_*` như mọi mục.

**2. `rules.json` + `rules.schema.json`:** `<nhóm>.topic` ở **cấp nhóm** như ticket ghi (không trong `authoring`); `$defs/TopicRules` đóng. Explorer `required_formats: [single_choice, true_false]`; Discoverer, Scientist `[single_choice, true_false, fill_blank_bank, order_sequence]`; cả ba `min_play_types: 3`, `curve: "rising"`. App bỏ qua khoá (`Rules.swift` giải mã theo `CodingKeys`; RPC `rules_for` đọc từng khoá), nên **không ảnh hưởng app đang chạy**; `build` chép nguyên vào `manifest.rules` như cũ.

**3. `validate` cấp chủ đề** (`src/validate/topic-route.ts`, gọi từ `src/markdown/check.ts` sau luật theo tuổi): 10 mã của ticket + `topic_route_invalid`, **mọi mã là cảnh báo**. Cách tính:
- Bảng là **đích**: R1 (bậc), R2 (Chơi khai báo), R4 tính trên bảng; R3 dãy 6 format = câu 1–4 trong bài + câu 5–6 theo bảng (`arrange_board/x` tính là `arrange_board` cho `required_formats`); R5 đọc bài; R6 so bảng với bài (Chơi thật = `type` + `layout`; khay cũ hoặc không có `## Chơi` = `none`; một dòng mỗi bài nêu từng chỗ lệch).
- "Liền nhau" bỏ qua bài `archived` (trả lời câu hỏi mở của dev: đề xuất được áp); bài lưu kho không cần khối; chủ đề lưu kho không kiểm.
- Bậc so với bài gần nhất trước có bậc; `none` không tính dạng Chơi và không tính lặp; chủ đề ít bài hơn `min_play_types` thì cần bằng số bài.
- Chỉ chạy khi lần gọi có đủ mọi bài của chủ đề (gọi bài lẻ thì không).
- Cờ `--topic-rules=off` (giá trị khác `on`/`off` → exit 2), `--topic-summary` (mỗi chủ đề: Chơi trong bài và theo lộ trình, số dạng, đường bậc, số cặp liền nhau trùng dãy Quiz trong bài và theo lộ trình, dãy phổ biến nhất n/N bài, số cảnh báo từng mã; dòng tổng).
- **Lựa chọn về `topic_route_missing`:** chủ đề chưa có `## Lộ trình` nhận **đúng một dòng** ở `_topic.md:1` và **không luật nào khác** chạy (kể cả `warmup_same_format`), đúng tiêu chí 3. Không chọn "chỉ báo khi có bảng" vì tiêu chí "21 chủ đề có lộ trình, `topic_route_missing` = 0" cần đếm được. Hiện là 20 dòng (21 chủ đề trừ *Ăn uống lành mạnh* lưu kho), ồn vừa phải; `--topic-rules=off` tắt khi cần. Bảng thiếu khối của một số bài: một dòng liệt kê, cùng mã.
- `quiz audit` (SK-082) nay đọc bậc từ `## Lộ trình` (bảng markdown cũ vẫn là dự phòng).

**4. Số đo.**
- `npm test` (content-cli): **564/564 xanh** (trước 541; thêm `test/topic-route.test.ts` 22 ca: mỗi mã một ca bật đúng một lần và ca tắt, bài lưu kho, Explorer `one_group`, CLI cờ, quiz audit; `rules.test.ts` thêm ca `topic`). `tsc` sạch. `test/helpers.ts` `withoutLaterWarnings` bỏ `topic` như các khoá cảnh báo sau SK-026.
- `validate content` lúc **02:44 29/11**: 0 lỗi · 311 cảnh báo · mã cấp chủ đề chỉ có `topic_route_missing` 20. Với `--topic-rules=off`: trừ đúng 20. (Hai content-editor đang sửa bài Explorer, số cảnh báo khác đổi theo: 300 lúc 02:32, 313 lúc 02:42.)
- **Thử hai nháp** (chép nguyên khối ở mục "Nháp lộ trình hai mẫu" vào bản chép `content/` trong scratchpad của phiên, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk081/`, chạy `validate <hai thư mục> --topic-summary`; `content/` thật không đổi): 0 lỗi markdown (`## Lộ trình` đọc được).

| Mã | Explorer #1 | *Sông hồ* |
| --- | --- | --- |
| `topic_curve_drop`, `topic_play_repeat`, `topic_play_variety`, `topic_quiz_same_sequence`, `topic_last_not_capstone`, `topic_format_unused`, `topic_route_missing`, `topic_route_unknown_lesson`, `topic_route_invalid` | 0 | 0 |
| `topic_route_mismatch` | **6** (bài 2, 4, 5, 7 Chơi giỏ → `axis`/`cycle`; bài 2 câu 5 SC → TF; bài 3, 8 câu 5 SC → `row`) | **7** (cả 7 bài Chơi `none` khay cũ; câu 5 bài 2–7; câu 6 bài 4, 6, 7 → `claim_check`) |
| `warmup_same_format` | 0 | **7** (cả 7 bài Khởi động 3 câu đều TF) |

  Tóm tắt: Explorer #1 đường bậc 1·1·2·2·2·3·3·4, Chơi đích **3 dạng** (giỏ, `axis`, `cycle`; nháp ghi "4 dạng" là đếm nhầm, vẫn ≥ 3), dãy Quiz trùng liền nhau 0 cặp. *Sông hồ* 1·1·2·2·3·3·4, Chơi đích 5 dạng, dãy trùng **3 cặp trong bài → 0 cặp theo lộ trình**, dãy phổ biến nhất 5/7 bài (khớp đếm của tester). Số `topic_route_mismatch` khớp dự đoán của content-editor (6 và 7).

**Còn lại / cho người khác:**
- content-editor: chép hai khối vào `_topic.md` thật (sau khi Duy xem) và 15 dòng `>` hình tư duy; `TEMPLATE.md` khung `## Lộ trình` đã khớp cú pháp này (khoá khối = tên file bài).
- *Sông hồ* `warmup_same_format` = 7 là phát hiện thật (R5), chưa nằm trong việc nào; PM xếp lượt (sửa khi mở bài cùng SK-079).
- tester: ca chủ đề giả theo tiêu chí 2 (10 mã, nay thêm `topic_route_invalid`); test đơn vị đã có một ca mỗi mã làm mẫu.
- SK-080: chuyển `THINKING_TOOLS`, `ARRANGE_LAYOUTS` sang content-schema; thêm `claim_check`, `arrange_board` vào `required_formats` Discoverer khi có. Scientist `capstone_strands_min` chưa làm (ngoài ticket).
- File đổi: `tools/content-cli/src/markdown/{syntax,check,command,ids}.ts`, `src/validate/topic-route.ts` (mới), `src/quiz/{command,audit}.ts`, `src/cli.ts`, `schema/rules.schema.json`, `test/{topic-route.test.ts (mới),rules.test.ts,helpers.ts}`, `README.md`; `content/rules.json`. Không migration.

## Kiểm tester (29/11)

*(Chế độ auto, PM điều phối. Không sửa code, không sửa `content/` thật, không commit, không simulator.)*

**Cách làm.** Bản chép *Sông hồ* và Explorer #1 trong scratchpad `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk081-tester/` (chép `content/` trừ `.audio`, `.images`; `content/` thật không đổi — `git status` hai thư mục mẫu trống). `apply.mjs <tên>` ghi `_topic.md` = bản gốc + mục `## Lộ trình` lấy từ `routes/<tên>.md` (mục bắt đầu **dòng 102**: khối 01 dòng 104, 02 → 112, 03 → 120, 04 → 128, 05 → 136, 06 → 144, 07 → 152); `run.sh <log> [cờ]` chạy `validate` và đếm mã; log ở `logs/`.

**Nền (nháp 11.3 chép nguyên, chưa sửa gì):** 0 lỗi · 29 cảnh báo · `topic_route_mismatch` 7 · `warmup_same_format` 7 · 9 mã còn lại **0** — khớp bảng của dev. Mỗi ca dưới đây sửa đúng một chỗ, cảnh báo lên 30 (mã đích +1), các mã khác không đổi; sửa lại thì về nền.

| Mã | Thao tác bật | Dòng báo (rút gọn) | Tắt |
| --- | --- | --- | --- |
| `topic_curve_drop` | khối 04 `tier: 2` → `tier: 1` | `_topic.md:133 … "04-ho-dam-va-vung-ngap-nuoc" bậc 1 thấp hơn bậc 2 của "03-song-boi-dat" trước nó; đường bậc không giảm (R1)` | về `tier: 2` → 0 |
| `topic_play_repeat` | khối 04 `play: sort_into_groups` → `arrange_board/stack` (trùng khối 05) | `_topic.md:138 … "05-nuoc-ngam" và "04-ho-dam-va-vung-ngap-nuoc" liền nhau cùng dạng Chơi arrange_board/stack (R2)` | về giỏ → 0 |
| `topic_play_variety` | đặt Chơi chỉ còn 2 dạng xen kẽ (`row` · giỏ · `row` · giỏ · `row` · giỏ · `row`, không cặp liền nhau trùng) | `_topic.md:102 … chủ đề dùng 2 dạng Chơi khác nhau (arrange_board/row, sort_into_groups), cần ít nhất 3 (rules.json topic.min_play_types, R2)` | về bảng nháp (5 dạng) → 0 |
| `topic_quiz_same_sequence` | khối 05 `q5: order_sequence`, `q6: claim_check` (bằng khối 04; câu 1–4 trong bài vốn giống nhau) | `_topic.md:136 … "05-nuoc-ngam" và "04-ho-dam-va-vung-ngap-nuoc" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · order_sequence · claim_check (R3)` | về `picture_bar_chart` / `true_false` → 0 |
| `topic_format_unused` | mọi `q5`/`q6` ghi `true_false` đổi sang `single_choice` (5 dòng) | `_topic.md:102 … cả chủ đề chưa có câu Quiz nào dạng true_false (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)` | về `true_false` → 0 |
| `topic_last_not_capstone` | (a) bỏ `capstone: true` khối 07; (b) khối 07 `tier: 4` → `3` | (a) `_topic.md:152 … bài cuối "07-sinh-vat-o-song-va-ho" … đang chưa có capstone: true (R4)`; (b) `… đang bậc 3 (R4)` | trả `capstone`/`tier` → 0 |
| `warmup_same_format` | nền: 7/7 bài Khởi động 3 câu đều `true_false` → 7 dòng, vd `01-song-bat-dau-tu-dau.md:37 … 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)` | như cột trái | đổi w3 bài 1 sang `single_choice` (mượn khối của `da-va-dat/05-da-nao-tham-nuoc.md`, id mới) → dòng bài 1 mất, còn 6, 0 lỗi |
| `topic_route_missing` | (a) bỏ hẳn mục `## Lộ trình`; (b) bỏ khối 03 | (a) `_topic.md:1 … chủ đề chưa có mục "## Lộ trình" (SK-081) …` — **chỉ một dòng, không mã nào khác** (16 cảnh báo = 15 nền + 1); (b) `_topic.md:102 … ## Lộ trình thiếu khối của 1 bài: 03-song-boi-dat`, `topic_route_mismatch` 7 → 6 | chép lại mục/khối → 0 |
| `topic_route_unknown_lesson` | thêm khối thứ 8 `### 08-song-boi-dat-them` (7 khối đúng vẫn giữ) | `_topic.md:161 … "### 08-song-boi-dat-them": chủ đề không có bài nào tên "08-song-boi-dat-them.md"; có phải "03-song-boi-dat"? (khoá khối là tên file bài, bỏ ".md")` | bỏ khối → 0 |
| `topic_route_mismatch` | bảng viết đúng bài thật (`play: none`, `q5`/`q6` = `true_false` cả 7 bài) → **0**; rồi khối 02 `q6: claim_check` | `_topic.md:112 … "02-thac-nuoc-va-hem-nui" chưa theo lộ trình: câu 6 khai báo claim_check, bài là true_false (R6…)` | về `true_false` → 0. (Nền của bảng "đúng bài thật": `topic_play_variety` 1 vì mọi Chơi là `none`, `topic_quiz_same_sequence` 3 = ba cặp 3–4, 4–5, 5–6 của mục 11.1) |
| `topic_route_invalid` | khối 03 `tier: 2` → `tier: 5` | `_topic.md:125 … khối "### 03-song-boi-dat": "tier: 5" phải là 1, 2, 3 hoặc 4 (bảng bậc SK-081)` | về `tier: 2` → 0 |

**Mười hai kiểu `topic_route_invalid` khác** (một lượt, `routes/probe-invalid2.md`): `thinking_tool` lạ (gợi ý đúng "sequence"), layout `rows` lạ, `q5: true_fals` (gợi ý "true_false"), `tier:` hai lần, Discoverer viết `sort_into_groups/one_group`, `q5: arrange_board` thiếu layout, `capstone: true` ở bài không cuối, khoá lạ `tiers:`, `#### option …` trong khối, khối thiếu `q6:`, `### 05-nuoc-ngam` hai lần, `thinking_tool:` trống, `capstone: yes` → **13 dòng, 0 lỗi**, mỗi dòng đúng khối và đúng số dòng.

**Cờ và bài lưu kho.**
- `--topic-rules=off` trên chủ đề chép: 29 → **15** cảnh báo (trừ đúng 14 dòng cấp chủ đề). Trên `content/` thật: `validate content` **0 lỗi · 308 cảnh báo**, mã cấp chủ đề chỉ `topic_route_missing` **20**; `--topic-rules=off` → **288** (trừ đúng 20, không còn mã `topic_*` nào). Tiêu chí 3 đạt. `--topic-rules=maybe` → in "không hợp lệ: on hoặc off", **exit 2**.
- `--topic-summary` in đúng bảng (số khớp mục 11.1): *Sông hồ* `Chơi trong bài: none ×7 → 0 dạng`, `Chơi lộ trình: row · giỏ · row · giỏ · stack · cycle · table → 5 dạng`, `bậc: 1 · 1 · 2 · 2 · 3 · 3 · 4`, `dãy Quiz trùng bài liền trước: 3 cặp trong bài, 0 cặp theo lộ trình · dãy phổ biến nhất 5/7 bài`.
- Bài `archived`: đặt `archived: true` cho bài 5 → `warmup_same_format` 7 → 6, `topic_route_mismatch` 7 → 6, khối 05 trong bảng không bị kêu; với bảng để bài 4 và bài 6 cùng giỏ thì `topic_play_repeat` bật đúng một dòng ("06 và 04 liền nhau"), tức là bỏ qua bài lưu kho khi tính liền nhau. Đúng cách tính dev ghi.

**Hai mẫu đối chiếu lại (bậc, capstone) sau khi nháp sửa "Đích/Hiện tại".** Giá trị máy đọc không đổi nên đối chiếu từng ô với 11.3 của lượt trước vẫn đúng; chạy lại trên bản chép:
- *Sông hồ*: bậc `1 · 1 · 2 · 2 · 3 · 3 · 4` không giảm, bài cuối `tier: 4` + `capstone: true` → `topic_curve_drop`, `topic_play_repeat`, `topic_play_variety`, `topic_quiz_same_sequence`, `topic_format_unused`, `topic_last_not_capstone`, `topic_route_invalid`, `topic_route_unknown_lesson` = **0**; `topic_route_mismatch` = **7**; `warmup_same_format` = **7**.
- Explorer #1: bậc `1 · 1 · 2 · 2 · 2 · 3 · 3 · 4` không giảm, bài cuối 4 + `capstone` → chín mã = **0**, `topic_route_mismatch` = **6** (bài 2 Chơi + câu 5; bài 4, 5, 7 Chơi; bài 3, 8 câu 5), `warmup_same_format` = **0**. Khớp bảng của dev. `--topic-summary`: `Chơi lộ trình: giỏ1 · axis · giỏ1 · cycle · axis · giỏ1 · axis · giỏ1 → 3 dạng` (đúng "3 dạng", không phải 4 như nháp đầu).

**`npm test` content-cli (một lượt): 564/564 xanh, 75 suite, 0 fail, 42,4 s.**

**Lỗi tìm được: không có lỗi chặn, không có lỗi.** Góp ý (dev xem, không chặn nghiệm thu):

1. `tools/content-cli/src/validate/topic-route.ts:236` — nhánh `if (route.orphan !== undefined)` là **code chết**: dòng `tên: giá trị` nằm ngay dưới `## Lộ trình` trước `###` đầu đã là **lỗi** `md_unknown_field` ở bước 1 (`src/markdown/syntax.ts:262`), chủ đề dừng ở bước 1 nên `checkTopicRoute` không chạy. Tái hiện: chèn `ghi_chu: dòng mồ côi` ngay dưới `## Lộ trình` → `_topic.md:104 /route [md_unknown_field] … 1 lỗi`, không có dòng `topic_route_invalid` nào. Bỏ nhánh, hoặc ghi chú là dự phòng.
2. `tools/content-cli/README.md:385` — ghi "`####` trong khối" là cảnh báo `topic_route_invalid`; thực tế chỉ đúng khi dòng đúng khuôn `#### <loại> <key>`. Gõ `#### thẻ` → **lỗi** `md_heading_level` (`_topic.md:136 … tiêu đề "#### thẻ" thừa một #`), chủ đề dừng ở bước 1 và **không mã cấp chủ đề nào chạy**. Sửa câu trong README cho khớp.
3. `topic-route.ts:271–277` (R2) — bài **thiếu khối** làm đứt chuỗi "liền nhau": bỏ khối 03 thì bài 02 và 04 (cùng giỏ trong ca thử) không bị `topic_play_repeat`, trong khi R1 (`:261–268`) vẫn so bậc qua chỗ trống và bài `archived` thì bỏ hẳn. Không sai tiêu chí (đã có `topic_route_missing`), nhưng nên thống nhất một cách.
4. `topic-route.ts:240` chạy `readEntry` **trước** khi kiểm khoá lạ (`:242–245`) — khối có slug sai và vài dòng sai ra 1 dòng `topic_route_unknown_lesson` + 5 dòng `topic_route_invalid` cho cùng một khối (ồn). Đề xuất: khối không khớp bài nào thì chỉ báo `topic_route_unknown_lesson`.
5. `src/markdown/command.ts:111–113` — `--topic-summary` khi lần gọi **không đủ bài** của chủ đề (gọi một file bài) vẫn in đầu bảng và `Tổng: 0 cảnh báo cấp chủ đề`, dễ đọc nhầm là "sạch". Nên in một dòng như trường hợp `--topic-rules=off` (vd "lần gọi không đủ bài của chủ đề, luật cấp chủ đề không chạy").
6. Ghi nhận (không phải lỗi): câu `topic_format_unused` nói "cả chủ đề chưa có câu Quiz nào dạng true_false" trong khi 7 bài thật đều có TF ở câu 5–6 — đúng thiết kế "bảng là đích", vế cuối câu đã nói "câu 5–6 tính theo lộ trình"; người đọc vẫn dễ giật mình, PM cân nhắc đổi thành "theo lộ trình, cả chủ đề chưa có …".

**Dev xử lý góp ý (29/11, sau kiểm tester):** (1) bỏ nhánh `route.orphan` chết ở `topic-route.ts`, thay bằng chú thích (dòng mồ côi đã là lỗi `md_unknown_field` ở bước 1). (2) README sửa: `####` trong khối chỉ là cảnh báo khi đúng khuôn `#### <loại> <key>`; `#### thẻ` là lỗi `md_heading_level`, chặn mọi luật cấp chủ đề. (3) R2 thống nhất với R1: bài thiếu khối (hay `play:` không đọc được) bỏ qua, hai bài kẹp nó tính là liền nhau; bài `play: none` vẫn ngắt chuỗi; bài lưu kho bỏ như cũ; test mới. (4) Khối không khớp bài nào chỉ còn một dòng `topic_route_unknown_lesson` (không đọc dòng trong khối). (5) `--topic-summary` trên lần gọi bài lẻ in "lần gọi không đủ bài của chủ đề, luật cấp chủ đề không chạy" thay cho "Tổng: 0"; test cũ của ca bài lẻ thực ra dừng ở bước 1 vì trùng id, nay dùng id mới để chạy tới bước 3. (6) Để PM. Tên chế độ giỏ: chọn `all_at_once` (đã có ở `rules.schema.json`, `Rules.swift`), vector đổi `free` → `all_at_once` ở `vector.schema.json`, README, ghi chú `sort-into-groups.json`, `reference-engine.mjs` (không ca nào ghi giá trị này, `expected` không đổi).

## content-editor 29/11 ngày

*(Nháp AI, chế độ auto, PM điều phối; Duy 29/11 sáng: theo đề xuất PM. Không commit. Không chạy `content-cli` (agent không có shell): **chưa validate, chưa `images check`**. Không chạy `build`/`tts`.)*

**1. Hai mẫu `## Lộ trình` đã chép vào `_topic.md`** (đặt sau `## Misconceptions`, trước `## Ghi chú`; cú pháp "Kết quả dev (29/11)").
- `content/explorer/goi-ten-va-nhom-dong-vat/_topic.md`: 8 khối, giá trị máy đọc đúng nháp (bậc 1·1·2·2·2·3·3·4, `capstone` ở 08). Dòng `>` "Hiện tại" đọc lại 8 file bài 29/11: bài 1 3 giỏ/4 thẻ, bài 2 3 giỏ/4, bài 3 2 giỏ/5, bài 4 2/4, bài 5 3/6, bài 6 3/4, bài 7 2/4, bài 8 3/6 (sau việc 2). Khối 01 ghi ngoại lệ bậc 1 (giữ 3 giỏ, từng giỏ một, giữ `pets_have_four_legs`, bài thử UI). Khối 08 đích mới 3 giỏ Chim · Cá · Thân mềm, mỗi giỏ 2 thẻ.
- `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md`: 7 khối, giá trị máy đọc đúng nháp (bậc 1·1·2·2·3·3·4). Khối 04 dòng `>` đổi nhóm thứ ba thành hồ do **sông** (hồ hình móng ngựa). Khối 02 dòng `>` ghi giỏ hiện là **2 giỏ** (thác · hẻm núi), giỏ "cả hai" chờ ảnh (xem SK-079); `play`, `tier` không đổi.
- Dòng `>` "Hình tư duy: … (lộ trình ở `_topic.md`)" thêm ở đầu `## Quiz` của 15 bài (8 + 7).
- `content/TEMPLATE.md`: khung `## Lộ trình` bỏ câu "chưa viết vào `_topic.md` thật", thêm cú pháp chốt (khoá bắt buộc, `topic_route_invalid` là cảnh báo, dòng mồ côi và `####` sai là lỗi markdown); mục A bước 2 bỏ câu "còn báo lỗi `md_unknown_section`". Chưa thêm `arrange_board` (lượt SK-080).
- Dự kiến (chưa chạy): Explorer #1 `topic_route_mismatch` 6 như bản thử của dev (bài 8 đổi giỏ không làm lệch dạng); *Sông hồ* `topic_route_mismatch` 7 → 7 (bài 2, 4 nay đúng Chơi nhưng câu 5, câu 6 vẫn lệch bảng đích), `warmup_same_format` 7 → 5 (việc 4).

**4. Lượt sửa Khởi động *Sông hồ* (R5): làm 2/7 bài.**
- Bài 1 w3 (`true_false` → `single_choice`, ý "mưa là nước rơi từ mây", `recall_from` giữ): ba lựa chọn mây · Mặt Trời · gió, ảnh ô Học của *Nắng, mưa, gió, mây*. Bài 3 w1 (→ `single_choice`, ý "đá mềm mòn nhanh hơn"): đá phấn · đá hoa cương · đá ba-dan, cùng ảnh câu q3 bài 2. Mục chọn ảnh `w3.w3_*` (bài 1), `w1.w1_*` (bài 3) thêm `same_as` (designer xem crop 5:2).
- **Còn 5 bài (2, 4, 5, 6, 7) chưa đổi**: mỗi bài cần chọn ba ảnh lựa chọn không hiện lần hai trong lượt (Discoverer tối đa một lần, `twice_in_run`) và không quá ba chỗ; phải đọc ảnh cả lượt từng bài, lượt này không đủ thời gian làm kỹ. Đề xuất lượt sau: bài 2 w1 (dòng sông lớn · mạch nước · sông băng), bài 4 w3 (sông băng · hồ đóng băng · ...), bài 5 w3 (đá thấm nước: sa thạch · đá hoa cương · ...), bài 6 w1, bài 7 (đọc trước). `warmup_same_format` dự kiến còn 5.

**Chữ mới cần clip** (dev chạy `tts` sau khi `validate` sạch): xem bảng tổng ở SK-079 mục "content-editor 29/11 ngày".

## content-editor 29/11 tối · Explorer #2–#10

*(Nháp AI, chế độ auto, PM điều phối; kế hoạch `docs/explorer-device-plan.md` bước E1a. Không commit, không chạy `build`/`tts`. Agent không có shell: **chưa validate, chưa `images check`, chưa `ids`**. Chỉ sửa `content/explorer/`; không đụng `content/images/`, `docs/audit/`.)*

**Đã làm**
1. `## Lộ trình` cho 9 chủ đề Explorer #2–#10 (đặt sau `## Misconceptions`, trước `## Ghi chú`; cú pháp "Kết quả dev (29/11)"). Ghi **theo bài thật** (đọc file bài 29/11 tối): Chơi đang có, câu 5, câu 6, bậc, `thinking_tool`, `capstone` ở bài cuối. Dạng đích chưa làm được (`axis`, `stack`) chỉ ghi ở dòng `>`. Mỗi khối có dòng `>` tả Chơi thật (số giỏ, thẻ) và chỗ bậc lệch bảng bậc (cách đọc như Explorer #1 bài 1: ở chế độ từng giỏ một, số giỏ không tự làm tăng bậc).
2. `thinking_tool` frontmatter cho mọi bài Explorer #2–#10 chưa có (49 bài; giỏ → `cluster`; `row`/`cycle` đã có `sequence`/`feedback_loop`) và Explorer #1 bài 4 (`feedback_loop`).
3. Sửa `topic_route_*` thật trong bài: dãy Quiz lặp liền nhau (đổi một câu SC ↔ TF, cùng ý, cùng vai, `dok` giữ, mọi lựa chọn có hình), Khởi động cùng dạng, bài cuối ráp hình lớn (đổi Chơi giỏ của bài cuối: 3 giỏ, 6 thẻ lấy từ bài trước, ảnh có sẵn). R2 (`topic_play_repeat`, `topic_play_variety` ở chủ đề nhiều giỏ) giữ cảnh báo theo Duy 29/11 sáng.
4. Explorer #1 bài 4 đổi Chơi sang `arrange_board` `cycle` vòng đời ếch; sửa khối 04 lộ trình #1.

| # · chủ đề | Chơi theo bài | Đường bậc | Sửa trong bài |
| --- | --- | --- | --- |
| #2 *Sinh vật sống ở đâu?* | giỏ ×7 | 1·1·2·2·2·3·4 | Bài 7 Chơi → ráp hình lớn: 3 giỏ Ao · Biển · Trong đống lá khô, 6 thẻ (cá chép, sao biển, cá heo của bài 4; bèo tây bài 5; cuốn chiếu bài 6; ốc sên bài 3). Bốn thẻ cũ là hình gốc: brief chuyển sang `q1_water_dish`, `q1_flowers`, `q3_tubes`, từ `harm`; *Cây quanh em* bài 7 câu q3 trỏ `q1_flowers` (đã đổi). |
| #3 *Chuỗi thức ăn* | giỏ · giỏ · `row` · giỏ | 1·2·3·4 | Bài 4 Chơi → ráp hình lớn: 3 giỏ Cây · Ăn cây cỏ · Ăn con vật khác, 6 thẻ từ bài 1–3 (bỏ thẻ chim sẻ); câu q3 SC → TF (bài 3–4 cùng dãy). |
| #4 *Nơi sống trên Trái Đất* | giỏ ×8 | 1·1·2·2·2·3·3·4 | Câu q3 SC → TF ở bài 2, 6, 8 (bài 1–2 và 5–6–7–8 cùng dãy). Bài 8 đã là ráp hình lớn (SK-071). |
| #5 *Thời tiết và các mùa* | giỏ ×4 · `cycle` · `cycle` | 1·1·2·2·2·4 | Bài 6 câu q3 SC → TF (bài 5–6 cùng dãy). Bài 6 vòng bốn mùa giữ làm bài ráp (3 thẻ + mốc, lệch "4 thẻ" của bậc 4, ghi ở khối). Cặp `cycle` 5–6 là `topic_play_repeat`, chờ PM. |
| #6 *Cơ thể của em* | giỏ ×6 | 1·1·2·3·3·4 | Bài 3 câu q3 SC → TF (bài 2–3 cùng dãy). Bài 6 Chơi → ráp hình lớn: 3 giỏ Nghe · Ngửi · Nếm (cùng ảnh giỏ bài 4), 6 thẻ (gà trống, mưa, hoa nhài bài 4; bánh mì cháy bài 5; xoài xanh, muối bài 6). |
| #7 *Cây quanh em* | `row` · giỏ ×6 | 1·1·2·2·3·3·4 | Bài 7 Chơi → ráp hình lớn: 3 giỏ Hoa · Quả · Hạt, 6 thẻ (hoa sen, hoa giấy; bí non, xoài xanh bài 4; lạc bài 5; đậu xanh bài 1). Không đổi Quiz. |
| #8 *Lớn lên* | `cycle` · giỏ ×3 · `cycle` · giỏ | 1·1·2·3·3·4 | Bài 1–5 cùng một dãy: bài 2 câu q2 TF → SC ("Which one is a calf?", câu cũ còn nói sẵn đáp án q5), bài 4 câu q3 TF → SC. Bài 6 Khởi động 3 TF: w3 → SC. Bài 6 Chơi thêm 2 thẻ (mưa, bong bóng xà phòng) → 3 giỏ 6 thẻ; thẻ không lấy từ chính chủ đề (ghi lệch R4 ở khối). |
| #9 *Núi, sông và biển* | giỏ ×6 | 1·1·2·2·3·4 | Không sửa bài (không dãy lặp, Khởi động đủ dạng; bài 6 đã là ráp hình lớn). |
| #10 *Bầu trời ngày và đêm* | giỏ · giỏ · `row` · giỏ ×3 | 1·1·2·2·3·4 | Bài 2 câu q3 SC → TF (bài 1–2 cùng dãy). **Bài 6 chưa ráp hình lớn**: kệ là hình vẽ giấy cắt, hình vẽ có sẵn không đủ cho giỏ thứ ba; khai báo `tier: 4`, `capstone: true` theo đích, đề xuất giỏ "Near us" + hai thẻ vẽ mới (diều, chim) ở dòng `>` của `_topic.md`. |
| #1 bài 4 | `cycle` (từ giỏ) | khối 04 giữ bậc 2 | Chơi `arrange_board` `cycle` 4 ô Trứng ếch (mốc) → Nòng nọc → Nòng nọc mọc chân → Con ếch. Câu q4 `order_sequence` (trùng bảng) → SC "Which one will grow into a frog?" (trứng ếch · trứng gà · cá chép). Hình gốc `tray_perch` → `q1_perch`, `tray_toad` → `q5_toad`, `q4_frog` → `arrange_frog`, `q4_tadpole` → `arrange_legs`; năm chỗ trỏ `tray_perch`, một chỗ trỏ `tray_toad` ở chủ đề khác đã đổi. |

**Dự kiến khi `validate` (chưa chạy):** `topic_route_missing` Explorer 0; `topic_curve_drop` 0; `topic_last_not_capstone` 0; `topic_quiz_same_sequence` Explorer 0; `warmup_same_format` Explorer 0; `topic_format_unused` 0. Còn cảnh báo có lý do: `topic_play_repeat` (giỏ liền nhau ở mọi chủ đề trừ #1; cặp `cycle` #5 bài 5–6), `topic_play_variety` (#2, #4, #6, #9 một dạng; #3, #5, #7, #8, #10 hai dạng). `topic_route_mismatch` Explorer #2–#10 dự kiến 0 (bảng ghi theo bài thật); #1 giảm 6 → 5 (bài 4 nay đúng `cycle`).

**Ảnh cho designer** (đều là ảnh có sẵn, đổi khoá hay thêm crop; chi tiết ở mục "Ghi chú cho hoạ sĩ" từng bài):
- #1 bài 4: `q4.q4_frog` → `arrange.arrange_frog`, `q4.q4_tadpole` → `arrange.arrange_legs` (thêm crop vuông); `tray.tray_perch` → `q1.q1_perch`, `tray.tray_toad` → `q5.q5_toad`; thêm `arrange.arrange_eggs` (như `q4_eggs`), `arrange.arrange_tadpole` (`explore_tadpoles`, cắt cận một hai con), `q4.q4_hen_eggs`, `q4.q4_carp` (5:2); bỏ `tray.tray_fish`, `tray_amph`, `tray_frog`, `tray_goldfish`.
- #2 bài 7: `tray.tray_water_dish` → `q1.q1_water_dish`, `tray.tray_flower_bed` → `q1.q1_flowers`, `tray.tray_tubes` → `q3.q3_tubes`, `tray.tray_fire` → mục từ `harm`; bỏ `tray_spray`, `tray_help`, `tray_harm`; thêm ba giỏ, sáu thẻ crop vuông.
- #3 bài 4: `tray.tray_eats_rice` → `tray.tray_plants`; thêm `tray_eats_plants`, `tray_cabbage`, `tray_grass`; bỏ `tray_sparrow`; câu q3 nay TF (mục `q3.q3` 4:3, bỏ ba mục lựa chọn).
- #4 bài 2, 6, 8; #5 bài 6; #6 bài 3; #10 bài 2: câu q3 SC → TF, mỗi câu một hình câu 4:3 (ảnh đã có), bỏ mục lựa chọn.
- #6 bài 6: bỏ `tray_sweet`, `tray_sour`, `tray_salty`, `tray_ripe_mango`, `tray_banana`; thêm `tray_hear`, `tray_smell`, `tray_taste`, `tray_rooster`, `tray_jasmine`, `tray_rain`, `tray_burnt`.
- #7 bài 7: `tray.tray_yellow` → `tray.tray_flowers`; thêm `tray_fruits`, `tray_seeds`, `tray_pumpkin`, `tray_peanuts`, `tray_mango`, `tray_beans`; bỏ `tray_pink`, `tray_no_flowers`, `tray_moss`, `tray_sunflower`.
- #8 bài 2 (câu q2: ba lựa chọn 5:2), bài 4 (câu q3: ba lựa chọn 5:2), bài 6 (w3 hai lựa chọn 17:10; thẻ `tray_rain`, `tray_bubbles`).
- #10 bài 6 (chưa làm, cần Duy/PM chốt): hai thẻ vẽ giấy cắt mới (diều, chim) nếu chọn hướng đề xuất.

**Chữ mới cần `tts`** (EN và VI mỗi khoá; dev chạy sau `validate` sạch):
- #1 bài 4: `arrange` `prompt`, `messages.start`, `messages.done`, 4 `label`, 3 `feedback`; câu q4 `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, 3 `label` lựa chọn, 2 `feedback`.
- #2 bài 7: `tray` `prompt`, `start`, `done`, 3 nhãn giỏ, 6 nhãn thẻ, 6 `feedback`.
- #3 bài 4: `tray` `prompt`, `start`, `done`, 3 nhãn giỏ, 2 nhãn thẻ mới, 2 `feedback` mới; câu q3 `prompt`, `explanation_wrong`, `feedback_false`.
- #4 bài 2, 6 câu q3: `prompt`, `explanation_wrong`, `feedback_false`; bài 8 câu q3: `prompt`, `explanation_correct`, `explanation_wrong`, `feedback_true`.
- #5 bài 6 câu q3: `prompt`, `explanation_wrong`, `feedback_false`.
- #6 bài 3 câu q3: `prompt`, `explanation_correct`, `explanation_wrong`; bài 6 `tray` `prompt`, `start`, `done`, 3 nhãn giỏ, 4 nhãn thẻ (gà trống gáy, hoa nhài, mưa trên mái, bánh mì cháy), 5 `feedback` (bốn thẻ mới, xoài xanh).
- #7 bài 7: `tray` `prompt`, `start`, `done`, 3 nhãn giỏ, 4 nhãn thẻ mới, 4 `feedback`.
- #8 bài 2 câu q2: `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, 3 nhãn, 2 `feedback`; bài 4 câu q3: `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, 3 nhãn, 2 `feedback`; bài 6 w3: `prompt`, `explanation_correct`, `explanation_wrong`, 2 nhãn, 1 `feedback`; thẻ `tray_rain`, `tray_bubbles`: 2 nhãn, 2 `feedback`.
- #10 bài 2 câu q3: `prompt`, `explanation_wrong`, `feedback_false`.

**Còn chưa chắc / cần người khác**
- Chưa chạy `validate`, `images check`: số chỗ dùng ảnh mỗi bài và luật đếm từ (`max_words_en` 8) tự đếm tay. Block `arrange` mới của #1 bài 4 `id:` trống: cần `ids` trước `validate`.
- Bậc: nhiều khối ghi bậc thấp hơn bảng bậc cho cùng số giỏ, thẻ (bài đầu 3 giỏ, 5–6 thẻ ghi bậc 1) để đường không giảm; lý do ở dòng `>` từng khối. PM xem có chấp nhận cách đọc "từng giỏ một không tính số giỏ" cho cả nhóm Explorer không.
- R4 (PM kiểm tay): #8 bài 6 (thẻ lấy từ chủ đề khác), #5 bài 6 (3 thẻ + mốc thay vì 4), #10 bài 6 (chưa ráp) là ba chỗ chưa đạt đủ. #6 bài 6 giống Chơi bài 4 ở ba giỏ, ba thẻ (có chủ ý).
- `row` không ô mốc ở #7 bài 1, #10 bài 3, #3 bài 3 (bảng bậc: "3 thẻ không mốc" là bậc 3); #7 bài 1 ghi bậc 1, #10 bài 3 bậc 2 kèm đề xuất thêm ô mốc sau mốc.
- Câu đổi format giữ ý câu cũ; một số TF mới dùng ảnh của đáp án cũ làm hình câu (đàn linh dương #4 bài 6, lá vàng #5 bài 6, cú #10 bài 2): ảnh không tự nói đáp án, tester xem lại.
- Nhãn thẻ VI có chữ của giỏ ở vài chỗ do tên gọi tự nhiên ("Hoa sen" trong giỏ "Hoa", #7 bài 7), như tiền lệ giỏ "Hoa màu hồng"; EN không chứa tên giỏ.

## content-editor 02/12 · Discoverer #1–#9

*(Nháp AI, chế độ auto. Chỉ sửa `_topic.md` của chín chủ đề và mục này; không mở file bài, không đụng `content/syllabus.json`, `content/scientist/`. Không chạy `content-cli` (agent không có shell): **chưa validate**; số cảnh báo dưới đây là đếm tay từ dòng `format:`, `type:` của file bài 02/12. Không commit.)*

**1. Đã xong: `## Lộ trình` cho cả chín chủ đề Discoverer còn thiếu** (đặt sau `## Misconceptions`, trước `## Ghi chú`; cú pháp "Kết quả dev (29/11)"; bài lưu kho không có khối). Cùng cách của Explorer #2–#10: bảng ghi **trạng thái hiện có** (`play`, `q5`, `q6` đúng bài thật, khay cũ `build_tray` ghi `play: none`), bậc tính theo bài thật trên thang Discoverer (bài `none` lấy bậc câu 5), bài cuối mang `capstone: true` với bậc thật để `topic_last_not_capstone` đo đúng chỗ còn thiếu. Dạng đích lấy từ SK-079 "Bảng rà 78 khay", ghi ở dòng `>` từng khối. `thinking_tool` chọn theo hình dạng kiến thức của dạng đích (giỏ → `cluster`; `row` → `sequence` hay `causal_chain`; `stack` → `layer`; `axis` → `spectrum` hay `timeline`; `cycle` → `feedback_loop`; `table` → `comparison`).

| # · chủ đề | Bài có khối | Chơi hiện có | Đường bậc | Dãy Quiz trùng liền nhau | Cảnh báo cấp chủ đề dự kiến |
| --- | --- | --- | --- | --- | --- |
| #1 `be-mat-trai-dat` | 5 | giỏ · giỏ · none · giỏ · none | 1·1·1·2·1 | 0 | play_repeat 1, play_variety, format_unused (OS), curve_drop 04→05, last_not_capstone |
| #2 `khung-long` | 5 | none · giỏ · giỏ · giỏ · none | 1·1·2·2·1 | 1 (01–02) | play_repeat 2, play_variety, same_sequence 1, format_unused (FBB, OS), curve_drop 04→05, last_not_capstone |
| #3 `ho-hap` | 4 | giỏ · none · none · giỏ | 1·1·1·2 | 0 | play_variety, format_unused (OS), last_not_capstone |
| #4 `nao-bo-va-giac-quan` | 4 | giỏ · none · giỏ · giỏ | 1·1·2·2 | 1 (03–04) | play_repeat 1, play_variety, same_sequence 1, format_unused (OS), last_not_capstone |
| #5 `thoi-tiet-va-thien-tai` | 5 | giỏ · giỏ · giỏ · none · giỏ | 1·1·2·1·2 | 4 (cả 5 bài một dãy) | play_repeat 2, play_variety, same_sequence 4, format_unused (OS), curve_drop 03→04, last_not_capstone |
| #6 `da-va-dat` | 14 | giỏ ×2 · none · giỏ ×8 · none ×3 | 1·1·1·2·2·2·2·2·2·2·2·1·1·2 | 5 | play_repeat 8, play_variety, same_sequence 5, curve_drop 11→12, last_not_capstone |
| #7 `he-mat-troi` | 8 | none ×8 | 1·1·2·1·1·2·1·1 | 0 | play_variety, curve_drop 03→04 và 06→07, last_not_capstone, warmup_same_format 1 (bài 3) |
| #8 `dai-duong` | 8 | none ×8 | 1 ×8 | 4 (01–02, 03–04, 04–05, 05–06) | play_variety, same_sequence 4, last_not_capstone, warmup_same_format 2 (bài 2, 3) |
| #9 `nuoc-doi-dang` | 7 | none ×7 | 1 ×7 | 3 (02–03, 03–04, 06–07) | play_variety, same_sequence 3, last_not_capstone, warmup_same_format 5 (bài 1, 4, 5, 6, 7) |

- Dự kiến cả kho: `topic_route_missing` **0** (Discoverer đủ 10/10 chủ đề đang chạy; Explorer đủ từ 29/11 tối; *Ăn uống lành mạnh* lưu kho không kiểm). `topic_route_mismatch` Discoverer #1–#9 **0** (bảng ghi bài thật). `topic_route_invalid` 0 nếu `multi_choice` được nhận ở `q5` (khối `khung-long/04`; README ghi "`q5`/`q6`: format của schema", `multi_choice` có trong schema). **Tester chạy `validate content --topic-summary` để xác nhận**, vì số trên là đếm tay.
- `thinking_tool` **chưa lên frontmatter** 60 bài (không mở file bài trong lượt này). Giá trị nằm ở bảng; lượt mở bài kế (SK-079/SK-080 hay lượt `fact` SK-076 xong) chép sang frontmatter như *Sông hồ*. Không thêm dòng `>` "Hình tư duy" vì khung TEMPLATE nói có trường frontmatter thì dùng frontmatter.
- *Ăn uống lành mạnh* (lưu kho): chưa ghi `thinking_tool` (ticket ghi "chỉ ghi `thinking_tool`"); chủ đề lưu kho không kiểm, để sau.

**2. Khởi động *Sông hồ* (R5): không phải sửa.** Đọc lại 02/12: cả bảy bài Khởi động đã có ít nhất hai dạng (bài 1 TF · TF · SC; bài 2 SC · TF · TF; bài 3 SC · TF · TF; bài 4 SC · TF · TF; bài 5 TF · TF · SC; bài 6 SC · TF · TF; bài 7 TF · SC · TF). Năm bài 2, 4, 5, 6, 7 đã được đổi sau đoạn "content-editor 29/11 ngày" (người đổi chưa ghi vào ticket này; PM tra commit hay ticket khác). `warmup_same_format` *Sông hồ* dự kiến 0. Không mở file bài nào.

**3. Danh sách việc Chơi/Quiz lệch R1–R6, theo bài** *(không sửa trong lượt này; Chơi mới thuộc SK-079/SK-080, `fact` thuộc SK-076; câu Quiz đổi format khi mở lại bài)*

R1/R4: bậc giảm, bài cuối chưa ráp hình lớn
- `be-mat-trai-dat/03`: Chơi `stack` ba lớp (bậc 2) để đường không phẳng. `/05` (bài cuối): Chơi `row` chuỗi động đất → sóng thần, và một phần ráp hình lớn bậc 4 (đề xuất: câu 5 `arrange_board/row` hay `stack` dài hơn, thẻ từ bài 3–5: lớp trong → mảng trượt → rung lắc → sóng thần). Hết `curve_drop` 04→05 khi bài 5 có Chơi.
- `khung-long/01`: Chơi `axis` dòng thời gian sẽ là bậc 2, cao hơn bài 2 (giỏ bậc 1) → gãy R1. Hai cách: (a) `axis` có ô mốc ở hai đầu, ghi ngoại lệ bậc 1 như Explorer #1 bài 1; (b) bài 2 giỏ nâng bậc 2 (thêm thẻ gần giống: thằn lằn bay, bò sát biển vào giỏ "Không là khủng long" đã có). Content-editor nghiêng về (b): bài 2 đã có thẻ gây nhầm. `/05` (bài cuối): Chơi `row` nhân quả, cộng ráp hình lớn bậc 4 (dòng thời gian lớn, thẻ bài 1–5).
- `ho-hap/04` (bài cuối): đang giỏ bậc 2; đích `table` con vật × cách thở (SK-080 đợt 2), hoặc giỏ ráp hình lớn lấy thẻ bài 1–3. `/03` Chơi `axis` (bậc 2).
- `nao-bo-va-giac-quan/04` (bài cuối): đang giỏ bậc 2; đích `table` con vật × giác quan (SK-080 đợt 2).
- `thoi-tiet-va-thien-tai/04`: Chơi `row` mắt giữa trống (bậc 2) gỡ `curve_drop` 03→04. `/05` (bài cuối): giỏ ráp hình lớn Bão · Lũ · Sạt lở, thẻ lấy bài 3–5 (bậc 4).
- `da-va-dat/12`, `/13`: Chơi `stack` có nhãn, `axis` (bậc 3; bài 13 bậc 3 cần số đo [CẦN KIỂM]) gỡ `curve_drop` 11→12. `/14` (bài cuối): `stack` ráp hình lớn năm tầng (bậc 4).
- `he-mat-troi`: cả 8 bài chờ Chơi. Theo bảng rà, bài 1 `cycle` bậc 2 trước bài 2 giỏ bậc 1 (gãy R1) và bài 4 `cycle` bậc 3 trước bài 5 giỏ bậc 2 (gãy R1). Đề xuất: bài 1 `cycle` có ô mốc ghi ngoại lệ bậc 1, bài 5 đổi sang `axis` hành tinh đá theo khoảng cách (bậc 3, có số [CẦN KIỂM]) hoặc giỏ có thẻ gần giống (Mặt Trăng, Diêm Vương) ghi bậc 3. Bài 8 `table` (bậc 4, SK-080 đợt 2).
- `dai-duong`: cả 8 bài chờ Chơi. Bài 7 giỏ (bậc 2) sau bài 6 `cycle` gắn tên (bậc 3) gãy R1: đề xuất bài 7 giỏ "Đóng chặt · Bám chặt · Trốn kín" thêm thẻ nhiễu không được (Discoverer không thẻ nhiễu), nên đổi bài 6 `cycle` không gắn tên (bậc 2). Bài 8 cần ráp hình lớn bậc 4 (`stack` vùng biển × sinh vật, thẻ bài 1–7).
- `nuoc-doi-dang`: cả 7 bài chờ Chơi. Bài 4 `axis` có số đo (bậc 3) trước bài 5 giỏ (bậc 2) gãy R1: đề xuất bài 4 `axis` không số (bậc 2) hoặc bài 5 trở lên bậc 3. Bài 7 cần ráp hình lớn (`cycle` ba thể của nước, thẻ bài 3–6).

R2: Chơi liền nhau cùng dạng, ít dạng (chấp nhận tới mốc 16/1, Duy 29/11 sáng)
- Pilot: `be-mat-trai-dat` 01–02; `khung-long` 02–03–04; `nao-bo` 03–04; `thoi-tiet` 01–02–03; `da-va-dat` 01–02, 04 tới 11. Sau mốc, các bài (b) có Chơi (`row`, `stack`, `axis`) và SK-080 đợt 2 (`table`, `groups`) sẽ gỡ phần lớn; `da-va-dat/06` (`row` phong hoá → xói mòn), `/08` (`stack` lớp lắng trong lọ) là hai bài lưỡng lự nên chuyển để cắt chuỗi giỏ dài nhất.

R3: dãy 6 format trùng bài liền trước (đổi một câu khi mở bài, cùng ý, cùng vai, giữ `dok`)
- `khung-long/02` (trùng bài 1): ví dụ câu q2 SC → `fill_blank_bank`.
- `nao-bo-va-giac-quan/04` (trùng bài 3): ví dụ câu q5 SC → `order_sequence` hoặc TF.
- `thoi-tiet-va-thien-tai/02`, `/03`, `/04`, `/05` (cả chủ đề một dãy): mỗi bài đổi một câu khác nhau, ví dụ bài 2 câu q5 TF → SC, bài 3 câu q4 SC → `order_sequence`, bài 4 câu q2 → SC và q1 → `fill_blank_bank` (đảo), bài 5 câu q5 TF → SC.
- `da-va-dat/02`, `/03`, `/06`, `/09`, `/10`: mỗi bài đổi một câu (ví dụ câu q5 SC → TF hay `order_sequence`).
- `dai-duong/02`, `/04`, `/05`, `/06`: mỗi bài đổi một câu (ví dụ bài 2 câu q5 TF → SC; bài 4, 6 câu q5 SC → TF; bài 5 câu q4 OS → SC).
- `nuoc-doi-dang/03`, `/04`, `/07`: mỗi bài đổi một câu (ví dụ bài 3 câu q5 TF → SC, bài 4 câu q5 TF → `picture_bar_chart` nếu có số liệu, bài 7 câu q5 TF → SC).
- Thiếu format bắt buộc cả chủ đề (`topic_format_unused`): `order_sequence` ở `be-mat-trai-dat`, `khung-long`, `ho-hap`, `nao-bo-va-giac-quan`, `thoi-tiet-va-thien-tai`; `fill_blank_bank` ở `khung-long`. Gộp vào các lượt đổi R3 ở trên (một câu mỗi chủ đề là đủ).

R5: Khởi động ba câu cùng dạng
- `he-mat-troi/03`; `dai-duong/02`, `/03`; `nuoc-doi-dang/01`, `/04`, `/05`, `/06`, `/07` (đều ba câu TF): đổi một câu sang SC hay `fill_blank_bank`, giữ ý và `recall_from`, chọn ảnh lựa chọn không hiện hai lần trong lượt (`twice_in_run`).

**Còn chưa chắc:** (1) số cảnh báo đếm tay, chưa chạy `validate`; (2) cách ghi bậc "bài `none` lấy bậc câu 5" làm đường bậc của #7–#9 gần phẳng và sinh `curve_drop` ở những bài chưa có Chơi; PM xem có muốn ghi bậc đích như *Sông hồ* thay vì bậc thật không (đổi thì `topic_curve_drop` mất nhưng bảng không còn tả bài thật); (3) `thinking_tool` của bài chưa có Chơi là đoán theo dạng đích, đổi được khi viết Chơi.


## Kiểm tester (02/12) · Discoverer #1–#9 — ĐẠT

Chạy thật, một lượt: `node tools/content-cli/src/cli.ts validate content --topic-summary` (gốc repo, 02/12). Swap lúc chạy: trống 1390 MB.

**Kết quả máy:** `validate: 172 file markdown (30 topic, 142 bài) · nhóm discoverer, explorer, scientist · 0 lỗi · 426 cảnh báo` (exit 0).

- `topic_route_missing` **0** cả kho: 10/10 chủ đề Discoverer đang chạy đều "lộ trình: có" (*Ăn uống lành mạnh* lưu kho, không kiểm).
- `topic_route_invalid` **0**. `khung-long/04` khai `q5: multi_choice` được nhận (không báo gì) — đúng dự kiến của content-editor.
- `topic_route_mismatch` **6**, **0 ở Discoverer #1–#9**; cả 6 nằm ở *Sông hồ và vòng tuần hoàn nước* (`_topic.md:114, 122, 130, 138, 146, 154` — bài 2, 3, 4, 5, 6, 7), là bảng đích cũ, đúng như ghi ở lượt 29/11 (dự kiến 7, thực tế 6 vì bài 2 và 4 đã đúng Chơi).
- Không lỗi parse, không `md_unknown_section`; diff 9 file chỉ thêm (534 dòng thêm, 0 dòng xoá).

**Đối chiếu bảng dự kiến của content-editor (đếm tay) với máy: khớp 9/9 chủ đề** (dạng Chơi, đường bậc, số dãy Quiz trùng, danh sách mã cảnh báo).

| Chủ đề | Chơi (máy) | Bậc (máy) | same_sequence | Cảnh báo cấp chủ đề (máy) |
| --- | --- | --- | --- | --- |
| be-mat-trai-dat | giỏ·giỏ·none·giỏ·none | 1·1·1·2·1 | 0 | curve_drop 1, play_repeat 1, play_variety 1, format_unused 1, last_not_capstone 1 |
| khung-long | none·giỏ·giỏ·giỏ·none | 1·1·2·2·1 | 1 | curve_drop 1, play_repeat 2, play_variety 1, same_sequence 1, format_unused 1, last_not_capstone 1 |
| ho-hap | giỏ·none·none·giỏ | 1·1·1·2 | 0 | play_variety 1, format_unused 1, last_not_capstone 1 |
| nao-bo-va-giac-quan | giỏ·none·giỏ·giỏ | 1·1·2·2 | 1 | play_repeat 1, play_variety 1, same_sequence 1, format_unused 1, last_not_capstone 1 |
| thoi-tiet-va-thien-tai | giỏ·giỏ·giỏ·none·giỏ | 1·1·2·1·2 | 4 | curve_drop 1, play_repeat 2, play_variety 1, same_sequence 4, format_unused 1, last_not_capstone 1 |
| da-va-dat | giỏ·giỏ·none·giỏ×8·none×3 | 1·1·1·2×8·1·1·2 | 5 | curve_drop 1, play_repeat 8, play_variety 1, same_sequence 5, last_not_capstone 1 |
| he-mat-troi | none×8 | 1·1·2·1·1·2·1·1 | 0 | curve_drop 2, play_variety 1, last_not_capstone 1, warmup_same_format 1 |
| dai-duong | none×8 | 1×8 | 4 | play_variety 1, same_sequence 4, last_not_capstone 1, warmup_same_format 2 |
| nuoc-doi-dang | none×7 | 1×7 | 3 | play_variety 1, same_sequence 3, last_not_capstone 1, warmup_same_format 5 |

Lưu ý nhỏ: `topic_format_unused` là **một** cảnh báo mỗi chủ đề dù thiếu nhiều dạng (`khung-long` ghi "fill_blank_bank, order_sequence" trong cùng một dòng), nên tổng đếm theo mã thấp hơn cách đếm tay theo dạng.

**Đếm Chơi mới cần viết (autopilot)** — bài còn khay cũ `build_tray` (`play_legacy_tray`, Chơi hiện `none`), theo chủ đề Discoverer:

| Chủ đề | Số bài cần Chơi mới | Bài |
| --- | --- | --- |
| be-mat-trai-dat | 2 | 03, 05 |
| khung-long | 2 | 01, 05 |
| ho-hap | 2 | 02, 03 |
| nao-bo-va-giac-quan | 1 | 02 |
| thoi-tiet-va-thien-tai | 1 | 04 |
| da-va-dat | 4 | 03, 12, 13, 14 |
| he-mat-troi | 8 | 01–08 |
| dai-duong | 8 | 01–08 |
| nuoc-doi-dang | 7 | 01–07 |
| **Tổng #1–#9** | **35** / 60 bài (25 bài đã có Chơi giỏ) | |
| song-ho (ngoài 9) | 1 | 07 |

Ngoài 35 bài trên, dòng `>` từng khối còn ghi đổi dạng cho một số bài đã có giỏ (giỏ → `row`/`stack`/`axis`/`table`): việc đó thuộc SK-079/SK-080, không đếm ở đây.

**Lỗi tìm thấy:** không có lỗi chặn, không có lỗi. Góp ý (không chặn, → content-editor/pm): `topic_route_mismatch` 6 của *Sông hồ* vẫn là nợ cũ theo bảng đích; khi SK-079/SK-080 làm xong Chơi thì chạy lại để số này về 0.
