# SK-174 · Cảnh báo nhịp quiz trong `validate`: `quiz_hard_run`, `quiz_last_item_hardest`

Trạng thái: done (13/12, commit `8c33a73`) · Ngày: 2026-12-13 · Phụ trách: dev · Tester: tester
Nguồn: [SK-085](SK-085-quiz-engagement-research.md) mục "Đề xuất PM (01/12/2026)" (bảng tham số, dòng `max_consecutive_hard`, `last_item_easy`); `syllabus-progression.md` mục 7 ("xếp dễ → khó"); `technical-plan.md` dòng 101; `tools/content-cli/src/validate/age-rules.ts` (`age_dok_order`, `age_first_item_dok`); `content/rules.json` (`dok_mix` Explorer 3·3·0, Discoverer 2·3·1, Scientist 1·3·2); `docs/cho-duy.md` mục 5.

## Mục tiêu
Dev thêm vào `validate` hai luật nhịp DOK trong một quiz, đọc tham số từ `rules.<nhóm>.authoring`. Mục đích là khi Duy chọn tham số SK-085 thì bật luật bằng cách sửa `rules.json`, không phải viết thêm code. Lúc chưa chọn, ticket ghi ra kho hiện tại sẽ có bao nhiêu cảnh báo nếu bật.

## Phát hiện khi viết ticket (pm 13/12)
Hai tham số SK-085 đề xuất **mâu thuẫn với luật đã chốt** "quiz xếp dễ → khó theo DOK" (`syllabus-progression.md` mục 7, `technical-plan.md` dòng 101, cảnh báo `age_dok_order` hiện có):
- Xếp dễ → khó thì câu 6 luôn là câu khó nhất (hoặc bằng câu khó nhất), nên `last_item_easy` sẽ báo gần như mọi bài.
- Explorer `dok_mix` 3·3·0 cộng câu 1 DOK 1, `max_consecutive_hard = 1` và câu 6 không khó nhất thì **không xếp được**: ba câu DOK 2 phải nằm ở câu 2–5 và không được đứng liền nhau, mà bốn vị trí đó chỉ chứa được hai câu.
- Discoverer 2·3·1, `max_consecutive_hard = 2`: xếp dễ → khó (1,1,2,2,2,3) cho bốn câu khó liền nhau. Muốn đạt thì phải xếp xen kẽ, và khi đó `age_dok_order` báo.

Vì vậy ticket này **chỉ dựng luật, mặc định tắt**: thiếu tham số trong `rules.json` thì không kiểm. Bật luật đồng nghĩa với đổi luật sư phạm đã chốt (dễ → khó), sắp xếp lại khoảng 228 quiz, và với Explorer phải đổi cả `dok_mix`. Việc này nằm trong tiêu chí 5 của SK-085 ("Duy chọn tham số"), nên ghi vào `docs/cho-duy.md` mục 5.

## Phạm vi
1. `tools/content-cli/schema/rules.schema.json` và kiểu `Authoring` (`src/build/rules.ts`): thêm hai trường tuỳ chọn vào `authoring`:
   - `max_consecutive_hard`: số nguyên ≥ 1. Câu "khó" là câu DOK ≥ 2. Một dãy câu khó liền nhau dài hơn số này thì báo `quiz_hard_run`.
   - `last_item_not_hardest`: boolean. Bật thì báo `quiz_last_item_hardest` khi DOK câu 6 ≥ DOK lớn nhất của quiz và quiz có ít nhất một câu DOK khác (quiz toàn một mức DOK thì không báo).
   Thiếu trường thì không kiểm. `content/rules.json` **không đổi** trong ticket này.
2. `src/validate/age-rules.ts`: thêm hai mã vào `IssueCode` và `ISSUE_LEVELS`, mức `warning`. Kiểm `quiz` của mọi bài, bỏ qua bài lưu kho giống cách `age_dok_order` đang làm. Pointer:
   - `quiz_hard_run` trỏ `/quiz/<i>/dok` của câu đầu tiên vượt ngưỡng; mỗi dãy báo một dòng; thông báo ghi dãy DOK và ngưỡng của nhóm.
   - `quiz_last_item_hardest` trỏ `/quiz/5/dok`.
3. Help của `validate` trong `src/cli.ts`: thêm hai mã vào danh sách cảnh báo không làm exit 1. README content-cli: thêm một dòng cho mỗi mã.
4. Unit test trong `test/age-rules.test.ts` (chi tiết ở tiêu chí 3).
5. Đếm thử trên kho: chạy `validate` với một bản sao `rules.json` đặt ngoài `content/` (scratchpad), bật hai tham số theo giá trị (đ) của SK-085: Explorer 1/có, Discoverer 2/có, Scientist 2/không. Ghi số cảnh báo theo mã và theo nhóm vào mục "Quyết định đã ghi". Không commit bản sao đó.

## Ngoài phạm vi
- **Bật luật trong `content/rules.json`, sắp xếp lại quiz, sửa `age_dok_order` hay `syllabus-progression.md` mục 7:** chờ Duy (cho-duy mục 5).
- **Vector `hint_escalate`** (gợi ý mạnh hơn sau 2 câu sai liền): đây là hành vi mới của app (Explorer bậc 2 SK-084 ở câu kế, Discoverer nút gợi ý nháy). Phần này cần designer, ios-dev và Duy chọn tham số, nên không nằm trong ticket validate. Viết vector khi chưa có code chạy thì chỉ thêm một test không ai dùng. Mở ticket riêng khi Duy chọn tham số.
- **Đo A trên máy (`abandoned_at_step` + thời lượng trong `AttemptStore`), phần ios-dev:** bỏ khỏi ticket này, lý do ở "Quyết định đã ghi" mục 2. Ticket không cần ios-dev, không chạy simulator.
- Dấu tiến độ n/6 trong Quiz: thuộc UI test và designer, không thuộc ticket này.
- `quiz plan`/`quiz check` (SK-083, đang lùi).

## Tiêu chí nghiệm thu
- [ ] **Mốc HEAD:** trước khi sửa, dev chạy `npm run validate` (hoặc lệnh `validate` mặc định trên `content/`) ở HEAD `e6255c3`, ghi exit code và số dòng theo từng mã (`[<mã>]`) vào "Quyết định đã ghi". Sau khi sửa, chạy lại với `content/rules.json` không đổi: exit code giống mốc, số dòng của **mọi mã giống mốc từng mã một**, và không có dòng `quiz_hard_run` hay `quiz_last_item_hardest` nào. Tester đối chiếu hai bảng.
- [ ] **Đếm thử:** "Quyết định đã ghi" có bảng số cảnh báo `quiz_hard_run` và `quiz_last_item_hardest` theo nhóm (Explorer, Discoverer, Scientist) khi bật bằng bản sao rules ở phạm vi 5, kèm lệnh đã chạy. Bài lưu kho không bị tính. Tester chạy lại lệnh đó và phải ra cùng số.
- [ ] **Unit test** (`test/age-rules.test.ts`), ít nhất các ca sau:
  - Thiếu tham số thì không báo, kể cả với DOK 1,2,2,2,2,3.
  - `max_consecutive_hard = 2`: dãy 1,2,2,1,3,2 không báo; dãy 1,1,2,2,2,3 báo **một** dòng ở `/quiz/4/dok`. `max_consecutive_hard = 1`: dãy 1,2,2,1,2,2 báo **hai** dòng, ở `/quiz/2/dok` và `/quiz/5/dok`.
  - `last_item_not_hardest = true`: 1,1,2,2,2,3 báo ở `/quiz/5/dok`; 1,2,3,2,2,1 không báo; quiz cả 6 câu DOK 1 không báo; 1,3,2,2,2,3 báo (bằng câu khó nhất cũng tính là khó nhất).
  - Bài `archived: true` không báo.
  - Cả hai mã có mức `warning`: `validate` vẫn exit 0 khi chỉ có hai cảnh báo này.
  - Schema: `max_consecutive_hard: 0` và `last_item_not_hardest: "yes"` bị `rules.schema.json` từ chối.
- [ ] `npm test` trong `tools/content-cli` exit 0 (mốc SK-173: 824 + `test:audio` 20/20; số mới = 824 + số test thêm), `content-schema` 225/225, typecheck sạch.
- [ ] `git diff` không có thay đổi trong `content/`, `apps/ios/`, `database/`.

## Phụ thuộc
- SK-173 done (`npm test` sạch, mốc 824).
- SK-085 giữ vai ticket mẹ; ticket này đóng phần "dev: cảnh báo".

## Quyết định đã ghi
1. *(pm 13/12)* **Luật mặc định tắt**, không bật trong `content/rules.json`. Lý do: mâu thuẫn với luật dễ → khó đã chốt, và Explorer không xếp được (xem "Phát hiện"). Bật luật là đổi tham số và luật sư phạm thuộc SK-085 tiêu chí 5 (Duy chọn); đã bổ sung vào `docs/cho-duy.md` mục 5.
2. *(pm 13/12)* **Bỏ phần đo A trên máy khỏi ticket.** Lý do:
   - Chưa có ai dùng số liệu: playtest C ghi tay và chưa được Duy duyệt; không có beta.
   - Hiện ở Góc phụ huynh là màn mới, cần designer, nên không còn là việc "rẻ" như SK-085 ước tính.
   - Bước dừng và thời lượng là dữ liệu hành vi của trẻ, dù chỉ lưu trên máy. Theo luật chế độ tự chạy, quyền riêng tư trẻ em phải hỏi Duy.
   - Nếu chỉ làm log DEBUG cục bộ thì không ai đọc ngoài lúc dev chạy simulator, giá trị gần như bằng không.
   
   Đã thêm câu (c) vào `docs/cho-duy.md` mục 5. Duy đồng ý thì mở ticket ios-dev + designer riêng.
3. *(pm 13/12)* Đổi tên `last_item_easy` (SK-085) thành tham số `last_item_not_hardest` và mã `quiz_last_item_hardest`, vì cái được kiểm là "câu 6 không là câu khó nhất". Câu 6 vẫn có thể là DOK 2.
4. *(pm 13/12)* `hint_escalate` tách khỏi ticket này (xem Ngoài phạm vi).
5. *(dev 13/12)* **Mốc `validate` HEAD `e6255c3`** (lệnh `cd tools/content-cli && node src/cli.ts validate ../../content`; `npm run validate` không có đối số thì in cách dùng, exit 2): exit 0, 0 lỗi, 642 cảnh báo. Theo mã: format_not_rendered 291, md_needs_check 261, topic_play_repeat 38, rubric_term_ceiling 20, rubric_lead_sentence 7, topic_play_variety 6, key_point_picture 4, age_words_en 4, arrange_layout_mismatch 3, arrange_label_long 3, hint_too_long 2, topic_last_not_capstone 1, play_message_long 1, experiment_material_count 1. Sau khi sửa (rules.json không đổi): exit 0, 642 cảnh báo, từng mã giống hệt, không có `quiz_hard_run`/`quiz_last_item_hardest` (test tự động cũng kiểm). Log: `/private/tmp/claude-501/s/235946646309/scratchpad/val174-head.txt`, `val174-after.txt`.
6. *(dev 13/12)* **Đếm thử khi bật** theo giá trị (đ) SK-085 (Explorer 1/có, Discoverer 2/có, Scientist 2/không), bằng bản sao rules ngoài repo `/private/tmp/claude-501/s/235946646309/scratchpad/rules174-on.json`. Lệnh tester chạy lại: `cd tools/content-cli && node src/cli.ts validate ../../content --rules /private/tmp/claude-501/s/235946646309/scratchpad/rules174-on.json` (exit 0, 1034 dòng; số theo nhóm: `grep "/content/<nhóm>/" <log> | grep -c "\[<mã>\]"`). Nếu scratchpad mất thì tạo lại bằng cách chép `content/rules.json` và thêm `max_consecutive_hard`, `last_item_not_hardest` vào `authoring` như trên.

   | Nhóm | quiz_hard_run | quiz_last_item_hardest |
   | --- | --- | --- |
   | Explorer (1, có) | 64 | 64 |
   | Discoverer (2, có) | 97 | 97 |
   | Scientist (2, không) | 67 | không bật |
   | Tổng | 228 | 161 |

   Bài lưu kho không bị tính. Đọc số: hầu như mọi bài (228 bài live) báo ít nhất `quiz_hard_run`, đúng như pm dự đoán ở "Phát hiện": bật theo giá trị SK-085 là phải sắp xếp lại quiz và đổi luật dễ → khó. Duy chọn ở cho-duy mục 5.
7. *(dev 13/12)* Hai mã thêm vào `ARCHIVED_SKIPS` (tiêu chí "bài archived không báo"). Ghi chú: `age_dok_order` hiện không nằm trong `ARCHIVED_SKIPS`, tức vẫn báo trên bài lưu kho; không đổi vì ngoài phạm vi.
8. *(dev 13/12)* Pointer `quiz_hard_run` = `/quiz/<đầu dãy + ngưỡng>/dok` (câu đầu tiên vượt ngưỡng, 0-based); mỗi dãy một dòng. Luật nằm trong `checkQuizPacing`, gọi từ `checkQuiz` (chung đường với `age_dok_order`); `build` chạy cùng `checkAgeRules` nên hai mã mới là warning, không dừng build, và mặc định không phát sinh vì rules.json thiếu tham số.
9. *(dev 13/12)* Kết quả: 8 test mới trong `test/age-rules.test.ts` (bảng mã sửa 2 mã), `npm test` content-cli exit 0: 832/832 + `test:audio` 20/20 (mốc 824 + 8); content-schema 225/225; `npm run typecheck` sạch; `git diff` không đụng `content/`, `apps/ios/`, `database/`.

## Kết quả tester (13/12, 1 vòng)
- Review diff: logic đúng phạm vi. Dãy khó duyệt một lượt, mỗi dãy một dòng, pointer `/quiz/<đầu dãy + ngưỡng>/dok`; `last_item_not_hardest` bỏ qua quiz một mức DOK; thiếu khoá thì tắt; schema `minimum: 1` và `boolean`; hai mã trong `ARCHIVED_SKIPS`, mức warning. Không secret, không hard-code nội dung. Ca biên khác (dãy khó ở cuối quiz, đúng bằng ngưỡng) đã có trong test (1,2,2,1,3,2 và 1,2,2,1,2,2). Không cần thêm test.
- Mốc: `validate ../../content` exit 0, 642 cảnh báo, 14 mã giống bảng HEAD từng mã (291/261/38/20/7/6/4/4/3/3/2/1/1/1), không có hai mã mới.
- Đếm thử với rules174-on.json: exit 0, 1034 dòng; hard_run Explorer 64, Discoverer 97, Scientist 67; last_item_hardest 64/97/0. Khớp bảng.
- `npm test` content-cli exit 0: 832/832 + test:audio 20/20; content-schema 225/225; typecheck sạch.
- `git status` content/, apps/ios/, database/: không đổi.
- Ghi chú (góp ý, không chặn): `age_dok_order` vẫn báo trên bài lưu kho trong khi hai mã mới thì không (dev đã ghi mục 7).
- **Kết luận: ĐẠT.**

## Thảo luận
- → dev: nếu `age-rules.ts` đã có hàm duyệt quiz dùng chung với `age_dok_order` thì đặt hai luật vào đó. Nếu kiểm lúc `build` cũng chạy luật này thì `build` không được dừng vì hai mã mới (mức warning).

## Câu hỏi còn mở
- (Duy, cho-duy mục 5) Có đổi luật "quiz xếp dễ → khó" để bé kết thúc bằng câu dễ và không gặp nhiều câu khó liền nhau không? Nếu đổi thì Explorer cần đổi `dok_mix` (ví dụ 4·2·0), hoặc nới `max_consecutive_hard` lên 2.
