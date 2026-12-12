# SK-169 · Đa dạng dạng Chơi và lộ trình Discoverer (A5f)

Trạng thái: done · Ngày: 2026-12-12 (done 13/12, commit `ddd18c8`) · Phụ trách: pm (bước 0, chốt bài) → content-editor ×6 (A–F, mỗi phiên ≤ 7 bài sửa lớn) ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester
Nguồn: `docs/autopilot.md` dòng A5 (đoạn "Thêm 11/12 SK-166", "Thêm 12/12 SK-168") và mục 12/12; số trước ở [SK-166](SK-166-debt-tooling-image-pointers-app.md) Thảo luận "dev số trước" mục 1 (HEAD `51d7239`); khuôn [SK-165](SK-165-explorer-play-variety.md) (bản Explorer, done `dc8a0a2`); luật R1–R6 ở `tools/content-cli/src/validate/topic-route.ts`, `arrange_layout_mismatch` ở `validate/age-rules.ts` (`THINKING_TOOL_SHAPES`); `content/rules.json` `discoverer.topic` (`min_play_types` 3, `required_formats` SC · TF · FBB · OS); `docs/learning-philosophy.md` (thứ tự ưu tiên dòng 145: nguyên tắc 2 > 8 > 6 > R1 > R2, R3); `content/TEMPLATE.md`; `syllabus-progression.md` (DOK, ngưỡng đạt).

## Mục tiêu
Bé Discoverer (7–9 tuổi) không chơi phân loại giỏ nhiều bài liền nhau, không gặp cùng một dãy câu Quiz ở hai bài liền, và bài cuối mỗi chủ đề thật sự ráp ý cả chủ đề: team đổi dạng Chơi, format Quiz, Khởi động và bậc ở những chỗ có thứ tự, chu kỳ, trục hay ý ráp thật, để các cảnh báo cấp chủ đề Discoverer về 0 hoặc còn lại có lý do ghi rõ.

## Bối cảnh
- Số trước (SK-166 bước 0, HEAD `51d7239`; SK-167, SK-168 không đổi dạng Chơi hay format nên dự kiến giữ, **bước 0 đo lại**):

| Mã (warning) | Luật | Số | Chủ đề |
| --- | --- | --- | --- |
| `topic_play_repeat` | R2: hai bài liền cùng dạng Chơi | 14 | `da-va-dat` 8 (01→02, 04→05→…→11 đều `sort_into_groups`), `khung-long` 2 (02→03→04), `thoi-tiet-va-thien-tai` 2 (01→02→03), `nao-bo-va-giac-quan` 1 (03→04), `be-mat-trai-dat` 1 (01→02) |
| `topic_play_variety` | R2: chủ đề < 3 dạng (dạng = type + layout) | 2 | `nao-bo` (giỏ, row), `thoi-tiet` (giỏ, row) |
| `topic_last_not_capstone` | R4: bài cuối cần `tier: 4` + `capstone: true` | 3 | `nao-bo/04` (bậc 2), `thoi-tiet/05` (bậc 2), `ho-hap/04` (bậc 2) |
| `topic_quiz_same_sequence` | R3: hai bài liền cùng dãy 6 format (câu 5–6 theo lộ trình) | 20 | `da-va-dat` 5, `dai-duong` 4, `thoi-tiet` 4, `nuoc-doi-dang` 3, `song-ho-va-vong-tuan-hoan-nuoc` 2, `khung-long` 1, `nao-bo` 1 |
| `topic_format_unused` | R3: cả chủ đề thiếu SC/TF/FBB/OS | 5 | `be-mat-trai-dat`, `khung-long`, `nao-bo`, `thoi-tiet`, `ho-hap` (thường thiếu `order_sequence`) |
| `warmup_same_format` | R5: 3 câu Khởi động cùng dạng | 7 | `nuoc-doi-dang` 01, 04, 05, 06, 07; `dai-duong` 02, 03 |
| `arrange_layout_mismatch` | SK-080: hình Chơi/câu 5 lệch `thinking_tool` | 4 | `song-ho` 06 (`feedback_loop` mà câu 5 `axis`), 07 (`comparison` mà Chơi giỏ); `cay-song-the-nao` 04, 06 (đã nhận ở lô, tester: không lệch ý) |

- App đã có `arrange_board` `row`, `cycle`, `axis`, `stack` (`ArrangeLayout.known`) và `sort_into_groups`. **Chưa có `table`, `tree`, `venn`**: bài nào ghi "đích `table`" (ví dụ `nao-bo/04` dòng Lộ trình) không làm ở ticket này. `stack` cần hình nền giấy cắt (designer).
- Thứ tự ưu tiên (`learning-philosophy.md`): thà lặp một dạng còn hơn ép thứ tự giả. Mỗi bài đổi phải có thứ tự, chu kỳ, trục hay lớp **thật**; không đủ thì ghi lý do ở dòng `>` của `## Lộ trình` và pm nhận.
- Nợ nhỏ SK-168 kèm vào: *Ánh sáng* `03-anh-sang-di-theo-duong-thang.md` câu q2 (`fill_blank_bank`), thẻ từ `q2_make` (mượn `explore_living`), `q2_turn` (mượn `explore_corner`) ảnh trừu tượng, bé khó gắn ảnh với động từ (`:371`, `:380`). Đây là thẻ Quiz, không phải Chơi; gộp vì cùng chủ đề Discoverer và cùng lượt máy.

## Phạm vi
**0. Bước 0 (chỉ đọc, không sửa `content/`)**
- Phiên chính chạy lệnh đo (mục "Lệnh bước 0" dưới), dán vào Thảo luận: số theo mã × chủ đề, `file:dòng`, kèm `topic_*` Explorer và Scientist làm mốc "không tăng".
- Mỗi phiên content-editor lập bảng đề xuất cho chủ đề của mình: bài · việc (đổi Chơi / đổi format câu / đổi Khởi động / nâng bậc capstone / đổi `thinking_tool`) · cũ → mới · thứ tự/chu kỳ/trục/ráp thật là gì · câu Quiz bị ảnh hưởng (K10, trùng Chơi–Quiz) · ảnh cần. Bài không đổi ghi lý do (như bảng "Không đổi, có lý do" của SK-165).
- designer liệt kê ảnh thẻ, hình nền `stack` cần mới theo bảng đề xuất.
- pm chốt từng dòng ở Quyết định trước vòng 1.

**1. Nội dung (content-editor, chia phiên dự kiến; pm chia lại theo số bước 0)**

| Phiên | Chủ đề | Mã cần xử lý | Ghi chú |
| --- | --- | --- | --- |
| A | `da-va-dat` (14 bài sống) | repeat 8, same_sequence 5 | Chuỗi giỏ 04→11 dài nhất kho. Chọn tối đa 4 bài có thứ tự/trục thật để đổi (gợi ý để xét, chưa chốt: 06 đá bị bào mòn theo thời gian `row`, 07 hoá thạch hình thành `row`, 11 nước thấm qua đất nào nhanh hơn `axis`, 04 đá sinh ra `cycle`); 01→02 xét giữ. Quiz: đổi một câu mỗi cặp trùng dãy, ưu tiên trùng bài đổi Chơi để đếm vào trần 7 |
| B | `khung-long` (5), `be-mat-trai-dat` (5) | repeat 3, format_unused 2, same_sequence 1 | `khung-long` 02→03→04 giỏ: đổi một bài (03 hay 04) nếu có trục/thứ tự thật; thêm một câu `order_sequence` (hay FBB) mỗi chủ đề, không trùng Chơi `row`/`axis` cùng bài |
| C | `nao-bo-va-giac-quan` (4), `ho-hap` (4) | variety 1, capstone 2, repeat 1, format_unused 2, same_sequence 1 | `nao-bo` cần dạng thứ ba (không phải `table`). Capstone: bài 04 hai chủ đề lên `tier: 4` khi Chơi thật sự ráp ý cả chủ đề (thẻ lấy từ bài trước, như `song-ho/07`); không ráp được thì giữ bậc, ghi lý do, pm nhận |
| D | `thoi-tiet-va-thien-tai` (5) | variety 1, capstone 1, repeat 2, format_unused 1, same_sequence 4 | Đích Lộ trình cũ: bài 05 "giỏ ráp hình lớn Bão · Lũ · Sạt lở, thẻ dấu hiệu lấy từ bài 3–5". Cả năm bài cùng dãy SC · FBB · MC · SC · TF · TF: đổi format ở 02 và 04 là phá cả 4 cặp. Coi chừng `topic_curve_drop` (đường bậc cũ có 03 → 04 giảm) |
| E | `dai-duong` (8), `song-ho-va-vong-tuan-hoan-nuoc` (7), `cay-song-the-nao` (chỉ xác nhận) | same_sequence 6, warmup 2, mismatch 2 (+2 đã nhận) | Không đổi Chơi trừ khi cần. `song-ho/07`: `thinking_tool` `comparison` → `cluster` (Chơi giỏ ba nhóm là so sánh bằng giỏ; ghi lý do); `song-ho/06`: câu 5 `axis` với `feedback_loop` — đổi `thinking_tool` không hợp (Chơi `cycle`), nên xét nhận có lý do hoặc đổi câu 5. `cay-song` 04, 06: giữ nhận cũ, chỉ ghi lại ở Quyết định |
| F | `nuoc-doi-dang` (7) | warmup 5, same_sequence 3 | Đổi một câu Khởi động mỗi bài sang dạng thứ hai (khung cho phép của Discoverer); đổi một câu Quiz mỗi cặp trùng dãy |
| (kèm B hoặc E) | *Ánh sáng* 03 q2 | nợ SK-168 | Chọn với designer: ảnh rõ hành động "make"/"turn" (CC0/PD/CC BY hay giấy cắt) hoặc đổi thẻ từ sang động từ đã dạy có hình rõ hơn; câu `07` q2 mượn `q2_make` theo dõi cùng |

"Sửa lớn" = đổi dạng Chơi, dựng lại bài capstone, hay đổi format câu kéo theo đổi đáp án. Đổi một câu Khởi động hay một `thinking_tool` tính là sửa nhỏ. Mỗi phiên làm trọn bài của mình và `_topic.md` chủ đề mình.

**Luật soạn (giữ như SK-165, SK-168)**
- `id:` giữ. `version` HEAD + 1 cho khối nào đổi dạng Chơi, đổi đáp án, đổi format câu hay đổi điều được hỏi; chỉ đổi lời thì `> version giữ (SK-169): …`. Mỗi khối đổi có một dòng `>` "version N thành N+1 (SK-169): …".
- Đổi Chơi thì đổi cùng lúc: frontmatter `thinking_tool`, khối `## Chơi`, dòng `play:`/`tier:`/`capstone:`/`q5:`/`q6:` và dòng `>` trong `## Lộ trình` (không để sinh `topic_route_mismatch`, `topic_curve_drop`, `arrange_layout_mismatch` mới).
- Không đặt Chơi `row`/`axis`/`cycle` trùng y chuỗi của một câu `order_sequence` trong cùng bài (bài học `cay/04` SK-165); câu Quiz nào ghi dựa vào Chơi cũ phải kiểm lại K10.
- Lời mascot, `feedback` thẻ: tả điều thấy được, không lộ ô; trần `play_message_max_chars` Discoverer; `arrange_feedback_required`, `age_words_en`.
- Giải thích như cho học sinh lớp 5 (rubric K1–K16, `learning-philosophy.md` mục 6); G1–G5 (không bài an toàn/nghề/dụng cụ, ví dụ chung thế giới, không xoay quanh Việt Nam); mỗi so sánh hay sự kiện mới một `> [CẦN KIỂM]`.

**2. Ảnh (designer)**
- Ảnh thẻ `arrange_board` mới (vuông 1:1, một bảng một kiểu hình) và hình nền `stack` nếu có bài đổi sang `stack`; ảnh *Ánh sáng* 03 q2.
- Chỉ CC0/PD/CC BY hoặc giấy cắt style E; **không ảnh AI**, không Pinterest. Credit đủ.
- Bỏ khoá giỏ cũ: grep `same_as`, `lesson` và brief "Dùng lại hình" toàn `content/` trước khi xoá (Discoverer mượn khoá chéo chủ đề; tiền lệ `tray_butterfly` SK-165). `images check` bắt `same_as` chết từ SK-166.
- Bàn giao bảng "khoá · ảnh · giấy phép · alt · chữ bé nghe nào tả ảnh".

**3. Dev**
- Đo `validate` (lệnh bước 0), `ids`, `images check content/images/discoverer/*/`, `terms --group discoverer` (mặc định và `--unbold group`).
- `tts` EN + VI: **một bản `run-vi.sh`** (khoá SK-166) có dòng PID; sau mỗi `run-en.sh` phải chạy `run-vi.sh` cho mọi chủ đề đã chạy EN (quy tắc SK-168).
- `build` 6 bước: phẳng, `--split`, `publish --dry-run --out-dir content/.build/r2-dryrun`, `check-pack` phẳng, `check-pack` remote, `check-bundle`; ghi hash trước → sau (trước: phẳng `48828155575f`, tách `b84197142694`).
- Không chạy `build`/`tts` khi ios-dev đang build hay tester đang test.

**4. App (ios-dev, chỉ test, không sửa app trừ khi bài đổi lộ lỗi hiển thị)**
- UI test mới `SK169DiscovererPlayVarietyUITests`: tìm bài trong gói **theo khoá syllabus** (slug chủ đề + slug bài, đọc từ manifest/`syllabus.json`), không theo chỉ số hay `order` (`da-va-dat` có bài lưu kho). `testPackRebuiltForSK169`: mỗi bài đổi có `type`/`layout`/`version` mới, không còn `groups`/`items` cũ, mỗi thẻ bé đặt có `feedback` EN + VI. Chơi trọn tới Thưởng mỗi bài đổi Chơi (hay ít nhất một bài mỗi phiên A–D, các bài còn lại mở được bảng); kiểm bong bóng VI `fit85=whole` lúc đầu bảng, sau thẻ sai, lúc xong.
- Rà test ghim số bài giỏ/bảng Discoverer (`PlayPackTests`, `OneBasketBubbleFitTests`, `SK117DiscovererPlayUITests`) để không đỏ vì bài đổi dạng.
- `build-for-testing` generic xanh trước khi giao tester.

**5. Tester**
- Chấm đủ K1–K16 mọi bài đổi Chơi hay dựng lại capstone; soát K10, K11, K12 cho mọi câu Quiz/Khởi động đổi format.
- Một lượt iPhone 16 (tắt tiếng SK-113): `SK169…`, `SK117DiscovererPlayUITests` các chủ đề chạm, `LessonPlayerTests`, `ContentPackTests`; `grep -c 'moves=1'` = 0; ghi `memory_pressure`, đĩa trước/sau.

## Ngoài phạm vi
- Dạng Chơi app chưa có (`table`, `tree`, `venn`) và mọi sửa app/canvas để thêm dạng: ticket riêng, designer dựng trước.
- Đổi thứ tự, tên, số bài; thêm/bớt bài; Explorer (SK-165 xong), Scientist (0 cảnh báo `topic_*`).
- Nợ Discoverer khác không thuộc bảy mã trên (`rubric_term_ceiling`, `image_reused`, `md_needs_check`, K14): giữ A5.
- iPad: giữ A5.

## Tiêu chí nghiệm thu
**Bước 0**
- [x] Thảo luận có số máy trước do phiên chính dán (mã × chủ đề, `file:dòng`, mốc Explorer/Scientist) và bảng đề xuất từng phiên (bài · việc · cũ → mới · thứ tự/chu kỳ/trục/ráp thật · K10 · ảnh); pm chốt từng dòng ở Quyết định trước vòng 1.

**Máy (`validate` toàn kho 0 lỗi; dán số trước → sau theo mã × chủ đề)**
- [x] `topic_play_variety` Discoverer 2 → 0.
- [x] `topic_play_repeat` Discoverer 14 → ≤ 7, trong đó `da-va-dat` 8 → ≤ 4; mỗi cặp còn lại có dòng `>` lý do ở `## Lộ trình` và pm nhận.
- [x] `topic_last_not_capstone` 3 → 0, hoặc bài nào giữ có lý do pm nhận (bài cuối không ráp được ý cả chủ đề bằng dạng app có).
- [x] `topic_format_unused` 5 → 0; `warmup_same_format` 7 → 0; `topic_quiz_same_sequence` 20 → 0 hoặc cặp còn lại có lý do pm nhận.
- [x] `arrange_layout_mismatch` Discoverer: `song-ho` 2 → 0 hoặc nhận có lý do; `cay-song` 2 giữ nhận cũ; không bài nào mới.
- [x] Không mã mới: `topic_curve_drop`, `topic_route_mismatch`, `topic_route_*` Discoverer = 0; `topic_*` Explorer và Scientist không tăng so số trước.
- [x] Ở bài đã sửa: `age_words_en`, `play_message_long`, `arrange_label_long`, `arrange_feedback_required`, `rubric_*` = 0 trước TTS; `ids` không trùng.

**Nội dung**
- [x] Mỗi bài đổi Chơi: thứ tự/chu kỳ/trục/lớp thật ghi ở dòng `>`; không trùng chuỗi `order_sequence` cùng bài; câu Quiz dựa vào Chơi cũ đã sửa hay dòng `>` K10 ghi "không câu nào dựa".
- [x] Mỗi bài capstone mới: Chơi lấy ý hay thẻ từ ít nhất hai bài trước của chủ đề; `tier: 4`, `capstone: true` cả ở Lộ trình lẫn bài.
- [x] `version` HEAD + 1 đúng ở mọi khối đổi dạng/đáp án/format (tester so `git diff` HEAD).
- [x] Tester chấm đủ K1–K16 mọi bài đổi Chơi/capstone, lưới một dòng × 16 cột, 0 trượt nặng; G1–G5 đạt.
- [x] *Ánh sáng* 03 q2: thẻ `make`/`turn` có ảnh bé gắn được với động từ (tester xem bằng mắt) hoặc pm nhận lý do.

**Ảnh, pipeline, máy**
- [x] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; `images check` Discoverer: `same_as` chết 0, chuỗi 0, `twice_in_run` và `option_and_card` không tăng; lệch khung 0, `image_small` không tăng.
- [x] Một bản `run-vi.sh` có dòng PID; số clip mới EN/VI, số clip VI còn cờ; sáu bước build exit 0; hash gói trước → sau.
- [x] iPhone 16 một lượt: `SK169…` xanh, `SK117DiscovererPlayUITests` chủ đề chạm xanh, `LessonPlayerTests`, `ContentPackTests` xanh, `moves=1` = 0; ảnh màn Chơi mới xem bằng mắt (lời VI không cắt).

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [x] Commit một lần, message có `SK-169`; không push. pm cập nhật `autopilot.md` (A5f, A5), `progress-<ngày>.md`.

## Phụ thuộc
- SK-168 commit trước (`51d1f68`, chốt `613fa3b`): số trước đo trên HEAD hiện tại.
- Một simulator iPhone 16; không `build`/`tts` khi đang build/test.
- Bài đổi sang `stack` cần designer xong hình nền trước khi dev build.

## Lệnh bước 0 (phiên chính chạy, dán vào Thảo luận)
pm không có Bash. Phiên chính chạy khi không có `xcodebuild`/`content-cli build`/`tts` nào đang chạy:

```sh
S=/private/tmp/claude-501/s/235946646309/scratchpad/S169 && mkdir -p "$S"
cd /Users/buiduyluu/Documents/personal/science-kids/tools/content-cli
npm run -s validate -- ../../content --min-app-version 0.4.0 --key-points > "$S/validate-before.txt" 2>&1; echo "exit $?"
# dòng cấp chủ đề + hai mã bài, toàn kho
grep -E 'topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch' "$S/validate-before.txt" > "$S/route-all.txt"
# Discoverer: số theo mã, rồi theo mã × chủ đề
grep 'discoverer/' "$S/route-all.txt" > "$S/route-d.txt"
grep -oE 'topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch' "$S/route-d.txt" | sort | uniq -c
grep -oE 'discoverer/[a-z0-9-]+/.*(topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch)' "$S/route-d.txt" \
  | sed -E 's#discoverer/([a-z0-9-]+)/.*(topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch).*#\1 \2#' | sort | uniq -c
# mốc không tăng: Explorer, Scientist
for g in explorer scientist; do echo "== $g"; grep "$g/" "$S/route-all.txt" | grep -oE 'topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch' | sort | uniq -c; done
```
Dán vào Thảo luận: dòng `exit`, tổng lỗi/cảnh báo, ba bảng `uniq -c`, và toàn bộ `route-d.txt` (có `file:dòng`). Nếu đường dẫn trong đầu ra `validate` không có tiền tố `discoverer/` thì lọc theo tên 14 thư mục chủ đề Discoverer thay cho `grep 'discoverer/'`. Kỳ vọng khớp bảng Bối cảnh (14 · 2 · 3 · 20 · 5 · 7 · 4); lệch thì pm chia lại phiên theo số mới.

## Quyết định đã ghi
- (pm 12/12) Một ticket cho cả bảy mã vì cùng một chỗ sửa (`## Lộ trình` từng chủ đề + khối bài) và cùng một lượt pipeline, máy; chia sáu phiên content-editor theo chủ đề để mỗi phiên ≤ 7 bài sửa lớn. Lý do không tách theo mã: đổi một format câu thường phá cùng lúc `topic_quiz_same_sequence` và `topic_format_unused`, đổi Chơi kéo theo `thinking_tool` và `arrange_layout_mismatch`.
- (pm 12/12) Ngưỡng `topic_play_repeat` ≤ 7 (không bắt 0): theo thứ tự ưu tiên `learning-philosophy.md`, không ép thứ tự giả; `da-va-dat` nhiều bài phân loại thật (loại đá, loại đất).
- (pm 12/12) Nợ *Ánh sáng* 03 q2 gộp vào đây (cùng nhóm tuổi, cùng lượt máy), dù là thẻ Quiz chứ không phải Chơi.

### pm 12/12 (chốt bước 0, phiên chính điều phối)
Sáu bảng đề xuất ở Thảo luận "content-editor A–F bước 0". Chốt:
- **Sửa lớn theo phiên:** A 5 (`da-va-dat` 06, 08, 11 đổi Chơi; 02, 09 đổi q5) · B 3 (`khung-long` 03 Chơi `row` + q3; 02 q4 OS; `be-mat` 04 q3 OS) · C 3 (`nao-bo` 04, 03; `ho-hap` 04) · D 3 (`thoi-tiet` 02, 04, 05) · E 4 (`dai-duong` 02 q4, 04 q5, 06 q3; `song-ho` 04 q5) · F 2 (`nuoc-doi-dang` 03, 07 q5) + sửa nhỏ Khởi động/`thinking_tool`. Đều ≤ 7.
- **A:** đồng ý cả bảng. `row`/`axis` ≤ 4 ô, không số, giữ `tier: 2` (như `axis` 03, 13). 08: q2 (hạt nhỏ nhất) giữ, ghi `>` K10 "Chơi trục dạy trước, q2 hỏi lại ý ô Bits of rock" (Chơi đi trước Quiz là củng cố, không lộ). Nhận 3 cặp `topic_play_repeat` 01–02, 04–05, 09–10 (phân loại thật), mỗi cặp một dòng `>` ở Lộ trình.
- **B:** đồng ý. `khung-long/03` q3 FBB viết có "vì/nên" để giữ DOK 2 (giữ 2·3·1). `row` ô mốc + 3 thẻ bậc 2. Nhận `be-mat` 01–02 (`continent_is_country` ở giỏ Quốc gia). *Ánh sáng* 03 q2: giữ thẻ `make`/`turn`, designer đổi ảnh (bật đèn trong phòng tối; xe đạp đang rẽ góc đường), `07` q2 dùng cùng ảnh make mới; `version` giữ.
- **C:** `nao-bo/04` đồng ý `cycle` `feedback_loop`, `tier: 4`; lời mascot phải nói rõ vì sao quay lại ô đầu ("tai vẫn nghe tiếp"); không gượng được thì lùi về `row` và nhận `topic_play_variety` 1. `nao-bo/03` q4 OS: đồng ý. **`ho-hap/04` bốn giỏ không hợp lệ** (`rules.json` Discoverer `sort_group_count` [2, 3]): giữ Chơi ba giỏ, giữ `tier: 2`, nhận `topic_last_not_capstone` có lý do (bài cuối là "mỗi loài thở một kiểu", ba cách thở mới; ráp phổi vào sẽ thành bốn nhóm, vượt trần giỏ, và các dạng còn lại không có thứ tự thật). q5 SC → OS (nước vào miệng → qua mang → ra hai bên đầu) vẫn làm (gỡ `topic_format_unused`).
- **D:** đồng ý cả ba: 04 bỏ `row` lấy `axis` (chuỗi mưa xa → lũ sang OS q4); 02 ba ô bậc 1; 05 thẻ capstone chỉ tả hiện tượng, ảnh chụp xa, không người, không nhà hư hại, nhãn "mưa trên núi xa".
- **E:** đồng ý cả bảng; nhận `song-ho/06` (lý do của E); `cay-song` 04, 06 thêm dòng `>` lý do nhận dưới q5 (sửa nhỏ, `version` giữ).
- **F:** đồng ý cả bảng.
- **Ảnh (designer):** tổng khoảng 35–40 ảnh/hình mới; ưu tiên mượn ảnh có sẵn; hình vẽ giấy cắt style E cho thẻ bước trừu tượng; ảnh chụp CC0/PD/CC BY. Grep `same_as`/"Dùng lại hình" toàn `content/` trước khi bỏ khoá (B có 8 khoá giỏ bị mượn chéo).
- **Số đích sau vòng 1:** `topic_play_repeat` 14 → 4 (3 `da-va-dat` + 1 `be-mat`, nhận); `topic_play_variety` 2 → 0; `topic_last_not_capstone` 3 → 1 (`ho-hap`, nhận); `topic_quiz_same_sequence` 20 → 0; `topic_format_unused` 5 → 0; `warmup_same_format` 7 → 0; `arrange_layout_mismatch` 4 → 3 (nhận).

## Câu hỏi còn mở
- (→ content-editor A) `da-va-dat`: bài nào trong 04–11 có thứ tự/trục thật? Gợi ý ở Phạm vi chỉ để xét.
- (→ content-editor C, D) Bài cuối `nao-bo`, `ho-hap`, `thoi-tiet` có ráp được ý cả chủ đề bằng `sort_into_groups`/`row`/`cycle`/`axis`/`stack` không, hay giữ bậc 2 có lý do?
- (→ content-editor E) `song-ho/06`: nhận `arrange_layout_mismatch` câu 5 `axis` hay đổi câu 5?
- (→ designer) Số ảnh thẻ, hình nền `stack` mới; *Ánh sáng* 03 q2 ảnh hay giấy cắt?
- (→ ios-dev) Test nào ghim số bài giỏ/bảng Discoverer cần nới?

## Thảo luận
*(trống; phiên chính dán số bước 0 trước, rồi các phiên content-editor, designer.)*

### phiên chính bước 0 (12/12)
HEAD `613fa3b`. `validate ../../content --min-app-version 0.4.0 --key-points`: exit 0, 0 lỗi 396 cảnh báo . Discoverer khớp số SK-166: `topic_play_repeat` 14 · `topic_play_variety` 2 · `topic_last_not_capstone` 3 · `topic_quiz_same_sequence` 20 · `topic_format_unused` 5 · `warmup_same_format` 7 · `arrange_layout_mismatch` 4. Explorer: `topic_play_repeat` 34, `topic_play_variety` 6 (không được tăng). Scientist: 0.

Theo chủ đề:
```
   1 be-mat-trai-dat topic_format_unused
   1 be-mat-trai-dat topic_play_repeat
   2 cay-song-the-nao arrange_layout_mismatch
   8 da-va-dat topic_play_repeat
   5 da-va-dat topic_quiz_same_sequence
   4 dai-duong topic_quiz_same_sequence
   2 dai-duong warmup_same_format
   1 ho-hap topic_format_unused
   1 ho-hap topic_last_not_capstone
   1 khung-long topic_format_unused
   2 khung-long topic_play_repeat
   1 khung-long topic_quiz_same_sequence
   1 nao-bo-va-giac-quan topic_format_unused
   1 nao-bo-va-giac-quan topic_last_not_capstone
   1 nao-bo-va-giac-quan topic_play_repeat
   1 nao-bo-va-giac-quan topic_play_variety
   1 nao-bo-va-giac-quan topic_quiz_same_sequence
   3 nuoc-doi-dang topic_quiz_same_sequence
   5 nuoc-doi-dang warmup_same_format
   2 song-ho-va-vong-tuan-hoan-nuoc arrange_layout_mismatch
   2 song-ho-va-vong-tuan-hoan-nuoc topic_quiz_same_sequence
   1 thoi-tiet-va-thien-tai topic_format_unused
   1 thoi-tiet-va-thien-tai topic_last_not_capstone
   2 thoi-tiet-va-thien-tai topic_play_repeat
   1 thoi-tiet-va-thien-tai topic_play_variety
   4 thoi-tiet-va-thien-tai topic_quiz_same_sequence
```

Toàn bộ `route-d.txt` (đường dẫn rút gọn từ `content/discoverer/`):
```
be-mat-trai-dat/_topic.md:95 / [topic_format_unused] cảnh báo: cả chủ đề chưa có câu Quiz nào dạng order_sequence (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)
be-mat-trai-dat/_topic.md:111 / [topic_play_repeat] cảnh báo: "02-cac-chau-luc-va-dai-duong" và "01-dat-va-nuoc-tren-trai-dat" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
cay-song-the-nao/04-thi-nghiem-cay-thieu-mot-thu-thi-sao.md:503 /quiz/4/format [arrange_layout_mismatch] cảnh báo: câu 5 picture_bar_chart lệch hình tư duy thinking_tool: spectrum của bài (hình hợp: axis; SK-080)
cay-song-the-nao/06-ong-buom-giup-hoa.md:482 /quiz/4/layout [arrange_layout_mismatch] cảnh báo: câu 5 arrange_board layout axis lệch hình tư duy thinking_tool: causal_chain của bài (hình hợp: row; SK-080)
da-va-dat/_topic.md:246 / [topic_quiz_same_sequence] cảnh báo: "02-nhin-ky-cac-loai-da" và "01-lam-quen-voi-da" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
da-va-dat/_topic.md:248 / [topic_play_repeat] cảnh báo: "02-nhin-ky-cac-loai-da" và "01-lam-quen-voi-da" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:254 / [topic_quiz_same_sequence] cảnh báo: "03-da-nao-cung-hon" và "02-nhin-ky-cac-loai-da" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
da-va-dat/_topic.md:272 / [topic_play_repeat] cảnh báo: "05-da-nao-tham-nuoc" và "04-da-sinh-ra-the-nao" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:279 / [topic_quiz_same_sequence] cảnh báo: "06-da-bi-bao-mon-theo-thoi-gian" và "05-da-nao-tham-nuoc" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
da-va-dat/_topic.md:281 / [topic_play_repeat] cảnh báo: "06-da-bi-bao-mon-theo-thoi-gian" và "05-da-nao-tham-nuoc" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:290 / [topic_play_repeat] cảnh báo: "07-hoa-thach-hinh-thanh-the-nao" và "06-da-bi-bao-mon-theo-thoi-gian" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:299 / [topic_play_repeat] cảnh báo: "08-dat-gom-nhung-gi" và "07-hoa-thach-hinh-thanh-the-nao" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:306 / [topic_quiz_same_sequence] cảnh báo: "09-cac-loai-dat-o-viet-nam" và "08-dat-gom-nhung-gi" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
da-va-dat/_topic.md:308 / [topic_play_repeat] cảnh báo: "09-cac-loai-dat-o-viet-nam" và "08-dat-gom-nhung-gi" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:315 / [topic_quiz_same_sequence] cảnh báo: "10-the-nao-la-dat-tot" và "09-cac-loai-dat-o-viet-nam" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
da-va-dat/_topic.md:317 / [topic_play_repeat] cảnh báo: "10-the-nao-la-dat-tot" và "09-cac-loai-dat-o-viet-nam" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
da-va-dat/_topic.md:326 / [topic_play_repeat] cảnh báo: "11-nuoc-tham-qua-dat-nao-nhanh-hon" và "10-the-nao-la-dat-tot" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
dai-duong/_topic.md:123 / [topic_quiz_same_sequence] cảnh báo: "02-vi-sao-nuoc-bien-man" và "01-day-bien-co-gi" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
dai-duong/_topic.md:141 / [topic_quiz_same_sequence] cảnh báo: "04-ran-san-ho" và "03-song-va-thuy-trieu" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
dai-duong/_topic.md:150 / [topic_quiz_same_sequence] cảnh báo: "05-bien-sau-toi-tam" và "04-ran-san-ho" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
dai-duong/_topic.md:159 / [topic_quiz_same_sequence] cảnh báo: "06-ca-voi-va-rua-bien-di-xa" và "05-bien-sau-toi-tam" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
dai-duong/02-vi-sao-nuoc-bien-man.md:40 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
dai-duong/03-song-va-thuy-trieu.md:40 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
ho-hap/_topic.md:96 / [topic_format_unused] cảnh báo: cả chủ đề chưa có câu Quiz nào dạng order_sequence (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)
ho-hap/_topic.md:125 / [topic_last_not_capstone] cảnh báo: bài cuối "04-moi-loai-tho-mot-kieu" là bài ráp hình lớn: cần tier: 4 và capstone: true, đang bậc 2 (R4)
khung-long/_topic.md:105 / [topic_format_unused] cảnh báo: cả chủ đề chưa có câu Quiz nào dạng fill_blank_bank, order_sequence (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)
khung-long/_topic.md:118 / [topic_quiz_same_sequence] cảnh báo: "02-khung-long-la-gi" và "01-trai-dat-rat-lau-ve-truoc" liền nhau cùng dãy 6 format single_choice · single_choice · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
khung-long/_topic.md:128 / [topic_play_repeat] cảnh báo: "03-hoa-thach-ke-chuyen-khung-long" và "02-khung-long-la-gi" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
khung-long/_topic.md:136 / [topic_play_repeat] cảnh báo: "04-khung-long-an-gi-song-ra-sao" và "03-hoa-thach-ke-chuyen-khung-long" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
nao-bo-va-giac-quan/_topic.md:96 / [topic_play_variety] cảnh báo: chủ đề dùng 2 dạng Chơi khác nhau (sort_into_groups, arrange_board/row), cần ít nhất 3 (rules.json topic.min_play_types, R2)
nao-bo-va-giac-quan/_topic.md:96 / [topic_format_unused] cảnh báo: cả chủ đề chưa có câu Quiz nào dạng order_sequence (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)
nao-bo-va-giac-quan/_topic.md:125 / [topic_quiz_same_sequence] cảnh báo: "04-giac-quan-cua-con-vat" và "03-giac-quan-gui-tin-ve-nao" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · single_choice · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
nao-bo-va-giac-quan/_topic.md:125 / [topic_last_not_capstone] cảnh báo: bài cuối "04-giac-quan-cua-con-vat" là bài ráp hình lớn: cần tier: 4 và capstone: true, đang bậc 2 (R4)
nao-bo-va-giac-quan/_topic.md:127 / [topic_play_repeat] cảnh báo: "04-giac-quan-cua-con-vat" và "03-giac-quan-gui-tin-ve-nao" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
nuoc-doi-dang/_topic.md:124 / [topic_quiz_same_sequence] cảnh báo: "03-bang-tan-nuoc-dong-bang" và "02-khong-khi-o-quanh-ta" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
nuoc-doi-dang/_topic.md:133 / [topic_quiz_same_sequence] cảnh báo: "04-nong-len-lanh-di" và "03-bang-tan-nuoc-dong-bang" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
nuoc-doi-dang/_topic.md:158 / [topic_quiz_same_sequence] cảnh báo: "07-bang-o-hai-cuc-va-tren-nui-cao" và "06-suong-may-va-giot-nuoc" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
nuoc-doi-dang/01-the-ran-long-va-khi.md:39 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
nuoc-doi-dang/04-nong-len-lanh-di.md:42 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
nuoc-doi-dang/05-nuoc-bay-hoi.md:42 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
nuoc-doi-dang/06-suong-may-va-giot-nuoc.md:42 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao.md:41 / [warmup_same_format] cảnh báo: 3 câu Khởi động cùng dạng true_false; dùng ít nhất 2 dạng (R5)
song-ho-va-vong-tuan-hoan-nuoc/_topic.md:130 / [topic_quiz_same_sequence] cảnh báo: "04-ho-dam-va-vung-ngap-nuoc" và "03-song-boi-dat" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
song-ho-va-vong-tuan-hoan-nuoc/_topic.md:138 / [topic_quiz_same_sequence] cảnh báo: "05-nuoc-ngam" và "04-ho-dam-va-vung-ngap-nuoc" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · order_sequence · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
song-ho-va-vong-tuan-hoan-nuoc/06-vong-tuan-hoan-cua-nuoc.md:568 /quiz/4/layout [arrange_layout_mismatch] cảnh báo: câu 5 arrange_board layout axis lệch hình tư duy thinking_tool: feedback_loop của bài (hình hợp: cycle; SK-080)
song-ho-va-vong-tuan-hoan-nuoc/07-sinh-vat-o-song-va-ho.md:279 /play/type [arrange_layout_mismatch] cảnh báo: Chơi sort_into_groups (giỏ = groups) lệch hình tư duy thinking_tool: comparison của bài (hình hợp: table, picture_bar_chart; SK-080)
thoi-tiet-va-thien-tai/_topic.md:114 / [topic_play_variety] cảnh báo: chủ đề dùng 2 dạng Chơi khác nhau (sort_into_groups, arrange_board/row), cần ít nhất 3 (rules.json topic.min_play_types, R2)
thoi-tiet-va-thien-tai/_topic.md:114 / [topic_format_unused] cảnh báo: cả chủ đề chưa có câu Quiz nào dạng order_sequence (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)
thoi-tiet-va-thien-tai/_topic.md:127 / [topic_quiz_same_sequence] cảnh báo: "02-giong-sam-va-set" và "01-nang-mua-gio-may" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
thoi-tiet-va-thien-tai/_topic.md:129 / [topic_play_repeat] cảnh báo: "02-giong-sam-va-set" và "01-nang-mua-gio-may" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
thoi-tiet-va-thien-tai/_topic.md:135 / [topic_quiz_same_sequence] cảnh báo: "03-mua-mua-bao" và "02-giong-sam-va-set" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
thoi-tiet-va-thien-tai/_topic.md:137 / [topic_play_repeat] cảnh báo: "03-mua-mua-bao" và "02-giong-sam-va-set" liền nhau cùng dạng Chơi sort_into_groups; đổi dạng một trong hai bài (R2)
thoi-tiet-va-thien-tai/_topic.md:143 / [topic_quiz_same_sequence] cảnh báo: "04-lu-lut-va-han-han" và "03-mua-mua-bao" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
thoi-tiet-va-thien-tai/_topic.md:151 / [topic_quiz_same_sequence] cảnh báo: "05-sat-lo-dat-va-lu-quet" và "04-lu-lut-va-han-han" liền nhau cùng dãy 6 format single_choice · fill_blank_bank · multi_choice · single_choice · true_false · true_false (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)
thoi-tiet-va-thien-tai/_topic.md:151 / [topic_last_not_capstone] cảnh báo: bài cuối "05-sat-lo-dat-va-lu-quet" là bài ráp hình lớn: cần tier: 4 và capstone: true, đang bậc 2 (R4)
```

### content-editor A bước 0 (12/12) · `da-va-dat`
Có thứ tự/trục thật: 06 (phong hoá trước xói mòn), 08 (cỡ hạt to → nhỏ, ô "Bits of rock" đã dạy), 11 (quy trình thí nghiệm công bằng). Không đổi: 04 (chu kỳ đá ngoài chủ đề; `row` trùng q5 `order_sequence`), 07 (q4 `order_sequence` hoá thành đá; ba cách hoá thạch là phân loại thật), 01, 02, 05, 09, 10 (phân loại thật), 12–14 (đã `stack`/`axis`, 14 capstone).

| Bài | Việc | Cũ → mới | K10 | Ảnh | `version` |
| --- | --- | --- | --- | --- | --- |
| 06 | Chơi + `thinking_tool` | giỏ Nước/Gió/Cây `cluster` → `row` `causal_chain` 3 ô: rễ làm nứt đá → đá vỡ mảnh nhỏ → sông mang mảnh vụn đi | q3 4 ảnh thẻ cũ đổi sang khoá `q3_*`; q4 giữ (thẻ cuối dừng ở "mang đi") | mới `arrange_pieces`, `arrange_carried`; mượn `tray_banyan` | Chơi 1→2 |
| 06 | format q5 | SC → MC "Which things slow erosion down?" (trồng cỏ + kè đá đúng; chặt cây, hút cát sai) | ô "Slowing it down" | mới `q5_grass` | q5 1→2 |
| 08 | Chơi + `thinking_tool` | giỏ Rock/Organic/Water `cluster` → `axis` `spectrum` Big grains · Tiny grains: small stones → sand → clay (bỏ silt) | q2 (hạt nhỏ nhất clay) trùng đầu trục, ghi `>` K10 hoặc đổi q2 | mới `board_clay`; mượn `tray_stones`, `tray_sand` | Chơi 1→2 |
| 09 | format q5 | SC → TF "Sandy grains are bigger than red soil grains, so water drains faster through sandy soil." (Đúng) | ô Sand and clay, q6 | 0 | q5 2→3 |
| 11 | Chơi + `thinking_tool` | giỏ Same/Change/Measure `cluster` → `row` `sequence` 4 ô: đặt câu hỏi → đoán trước → đổ cùng lượng nước vào hai loại đất → làm lại để kiểm | q3 trùng nhẹ "cùng lượng nước", ghi `>` K10 | mới `arrange_ask`, `arrange_guess`, `arrange_pour`, `arrange_repeat`; bỏ 6 `tray_*` | Chơi 1→2 |
| 02 | format q5 | SC "Which one is a real rock?" → MC "Which ones are real rocks?" (cuội + 1 mẫu đá thật; đường phèn, bọt biển sai) | `rocks_all_look_same` vẫn ở q6 | mới `q5_rock_chip` | q5 1→2 |

Sau đề xuất: repeat 8 → 3 (01–02, 04–05, 09–10 xin nhận: phân loại thật), same_sequence 5 → 0. Giữ `tier: 2` ở 06, 08, 11 (xin pm xác nhận `row` ≤ 4 ô vẫn bậc 2). 9 ảnh mới. `[CẦN KIỂM]` mới: 06 thứ tự nứt → mang đi; 06 q5 cỏ giữ bờ; 08 sỏi → cát → sét; 09 q5 nước qua cát nhanh hơn.

### content-editor B bước 0 (12/12) · `khung-long`, `be-mat-trai-dat`, nợ *Ánh sáng* 03 q2

| Bài | Việc | Cũ → mới | K10 | Ảnh | `version` |
| --- | --- | --- | --- | --- | --- |
| `khung-long/03` | Chơi + `thinking_tool` | giỏ 2/8 thẻ `cluster` → `row` `sequence`, ô mốc "xương nằm trong bùn ven sông" + 3 thẻ: bùn cát phủ lên → xương hoá thành đá → nhà khoa học đào ra; `tier` 2 | q3 SC (trùng bước 1→2) → FBB "Footprints and eggs in rock are {1}, too" (fossils · toys · shells); q1/q5 ghi `>`; ghi chú `fossil_is_old_bone` ở `_topic.md` | thẻ "phủ bùn" giấy cắt mới; "thành đá" khung ba `explore_forms`; "đào ra" `q3_dig`/ảnh mới; **8 khoá giỏ cũ bị mượn chéo** (`tray_rock_nest`, `tray_rock_print`, `tray_sand_prints`, `tray_toy`, `tray_rock_trackway`, `tray_rock_egg`, `tray_chicken_bone`, `t_rex`) → grep trước khi xoá | Chơi 1→2, q3 1→2 |
| `khung-long/02` | format q4 | SC "legs like a dinosaur's" → `order_sequence` 3 khủng long nhỏ → lớn | ô "Many kinds" ("bus-sized to chicken-sized"); không trùng Chơi giỏ | 3 giấy cắt `q4_small`, `q4_medium`, `q4_big` (loài thật, `[CẦN KIỂM]` kích cỡ) | q4 1→2 |
| `be-mat/04` | format q3 | SC "How does a volcano erupt?" → `order_sequence`: mác-ma đẩy lên → dung nham trào → nguội thành đá (dòng `>` cũ đã đề xuất) | Chơi giỏ độc lập; `volcano_is_fire` còn ở Học, q6 | 3 giấy cắt `q3_up`, `q3_out`, `q3_cool`; bỏ `q3_fire/sun/magma` sau grep | q3 1→2 |
| `anh-sang/03` q2 | ảnh thẻ (nhỏ) | giữ thẻ `make`/`turn` (đã dạy); `q2_make` → người bật đèn trong phòng tối; `q2_turn` → xe đạp đang rẽ góc đường; `07` q2 (trỏ `explore_living`) nên dùng cùng ảnh make mới | — | 2 ảnh CC0/CC BY | giữ, `>` đổi ảnh |

Sau đề xuất: `khung-long` repeat 2→0, format_unused 1→0, same_sequence 1→0; `be-mat` format_unused 1→0, repeat 1 xin nhận (01 ba nơi có nước, 02 châu lục/đại dương/quốc gia mang `continent_is_country`; đều phân loại thật). Chơi `khung-long`: row, sort, row, sort, axis.
Xin pm: DOK `khung-long/03` (FBB DOK 1 làm lệch 2·3·1 → viết FBB có vì/nên giữ DOK 2); `row` ô mốc + 3 thẻ bậc 2.

### content-editor C bước 0 (12/12) · `nao-bo-va-giac-quan`, `ho-hap`
Dãy Quiz: `nao-bo` 01, 03, 04 SC·FBB·MC·SC·SC·TF, 02 FBB·SC·MC·SC·SC·TF; `ho-hap` 01 TF·FBB·MC·SC·SC·TF, 02 SC·FBB·SC·MC·TF·TF, 03 SC·FBB·MC·SC·TF·TF, 04 TF·FBB·MC·SC·SC·TF. Cả hai chủ đề không có `order_sequence`.

| Bài | Việc | Cũ → mới | Thứ tự thật | K10 | Ảnh | `version` |
| --- | --- | --- | --- | --- | --- | --- |
| `nao-bo/04` | đổi Chơi, capstone, `thinking_tool` | giỏ 3 → `arrange_board/cycle`; `cluster` → `feedback_loop`; `tier` 2 → 4 | vòng mèo đi săn: tai nghe sột soạt → dây thần kinh báo não → não ra lệnh chân → chân vồ → tai nghe tiếp (ráp bài 1–4) | đọc lại q3, q5 để Chơi không lộ đáp án | mượn `q2_brain`, `q4_nerve`, `w1_ear`; mới (hình vẽ): `tray_paw_pounce`, `tray_cat_listen`; một bảng một kiểu hình | Chơi 1→2 |
| `nao-bo/03` | đổi format q4 | SC → `order_sequence` DOK 2: trống trường → tai nghe → tin theo dây thần kinh → não biết giờ vào lớp; dãy SC·FBB·MC·OS·SC·TF | ý chính 2 | q4 đổi đáp án | không mới (`explore_send`, `q1_ear`, `q4_nerve`, `q2_brain`) | q4 1→2 |
| `ho-hap/04` | mở rộng Chơi, capstone, đổi format q5 | giỏ 3/5 thẻ → 4 giỏ/8 thẻ (thêm "Phổi": mèo, chim sẻ, cá voi từ bài 1); `tier` 2 → 4; q5 SC → `order_sequence`: nước vào miệng → qua mang → ra hai bên đầu | ráp bài 1, 2, 4 | kiểm q1, q3 | mượn `w3_cat`, `tray_sparrow`, `whale`, `q2_gills`, `q3_shark`; thiếu thì 1–2 ảnh | Chơi 1→2, q5 1→2 |

Sau đề xuất: variety 1→0, repeat 1→0, capstone 2→0, format_unused 2→0, same_sequence 1→0. Dự phòng: `nao-bo/04` `row` (còn variety 1, xin nhận); `ho-hap/04` giữ bậc 2 (xin nhận capstone). Cần `[CẦN KIỂM]` mới cho chuỗi mèo nghe rồi vồ.

**Phiên chính kiểm (12/12):** `rules.json` Discoverer `sort_group_count` [2, 3] (TEMPLATE dòng 1023: "các giỏ mở cùng lúc, thường 3"), `sort_item_count` [4, 8]. Bốn giỏ **không hợp lệ** → phương án `ho-hap/04` 4 giỏ bỏ; pm chọn lại (3 giỏ khác nhóm hay giữ bậc 2 nhận cảnh báo).

### content-editor D bước 0 (12/12) · `thoi-tiet-va-thien-tai`
Hiện: Chơi giỏ · giỏ · giỏ · row · giỏ; dãy Quiz cả 5 bài SC·FBB·MC·SC·TF·TF; bậc 1·1·2·2·2.

| Bài | Việc | Cũ → mới | K10 | Ảnh | `version` |
| --- | --- | --- | --- | --- | --- |
| 02 | Chơi + `thinking_tool` + format q4 | giỏ 3 → `row` `causal_chain` 3 ô (bậc 1): ngày nóng ẩm → mây giông cao vút → tia sét; q4 SC "When do thunderstorms often grow?" (trùng ô 1) → MC "What can fall from a thunderstorm cloud?" (mưa, mưa đá) | q1, q2 xem nhãn ô lộ từ | mới `arrange_hot_wet`; mượn `tray_tall_cloud`, `tray_bolt`; bỏ `q4_afternoon/morning/night` sau grep; `tray_rain`, `tray_hail` làm lựa chọn (soát `twice_in_run`) | Chơi 1→2, q4 1→2 |
| 03 | giữ | giỏ "Giúp bão mạnh lên / Làm bão yếu đi" | ghi `>` vì sao không đổi trục | — | — |
| 04 | Chơi + `thinking_tool` + format q4 | `row` → `axis` `spectrum` "Quá ít nước ↔ Quá nhiều nước", 4 ô 1 mốc: đất nứt khô hạn → sông trong bờ → sông đầy sát mép → sông tràn bờ; q4 SC → `order_sequence`: mưa to nơi xa → nước chảy xuống suối → sông mang nước đi xa | q1 soát `option_and_card`; q6 vẫn nối | OS mượn `arrange_far_rain`, `arrange_streams`, `arrange_river_far`; trục mượn `arrange_river_full`, `tray_river_over`, mới `axis_dry`, `axis_calm`; bỏ `q4_low/road/hill` sau grep | Chơi 1→2, q4 1→2 |
| 05 | capstone | giỏ 2 → giỏ 3 Bão · Lũ · Sạt lở, 8 thẻ (3·3·2) dấu hiệu từ bài 3–5, `tier: 4`, `capstone: true` | q1, q2, q3 soát trùng nhãn; q6 `trees_make_hills_slide` dựa ô Học "Rễ cây", ghi `>` | mượn ảnh Học/thẻ cũ; mới 1 "nước đổ nhanh xuống thung lũng" (xa, không người, không nhà) | Chơi 1→2 |

Sau đề xuất (ước): variety 1→0, repeat 2→0, capstone 1→0, format_unused 1→0, same_sequence 4→0; bậc 1·1·2·2·4. Không xin nhận. `[CẦN KIỂM]`: chuỗi nóng ẩm → mây giông → sét; mưa và mưa đá rơi từ mây giông; trục nước; thẻ capstone không lẫn hai thiên tai ("mưa trên núi xa").

### content-editor E bước 0 (12/12) · `dai-duong`, `song-ho-va-vong-tuan-hoan-nuoc`, xác nhận `cay-song-the-nao` 04, 06
Không cần ảnh mới (mọi lựa chọn mượn ảnh có sẵn trong chủ đề).

| Bài | Việc | Cũ → mới | K10 | Ảnh | `version` |
| --- | --- | --- | --- | --- | --- |
| `dai-duong/02` | format q4 (lớn) | `order_sequence` → SC DOK 2 "Which water leaves the most salt when it dries up?" (suối nhỏ · biển · mưa trên đá; đúng: biển) | gỡ luôn chỗ q4 cũ trùng một phần Chơi `row` (`>` :240); q5 vẫn nối | mượn `q4_rock`, `q4_river`, `q4_sea` (kiểm `option_and_card`) | q4 1→2 |
| `dai-duong/02` | Khởi động w1 (nhỏ) | TF → SC "Which one rises from the sea floor above the water?" | `recall_from` giữ | mượn `q3_island`, `q3_shallows`, `q3_deep_mud` bài 01 | w1 2→3 |
| `dai-duong/03` | Khởi động w1 (nhỏ) | TF "Sea salt comes from rocks on land" → SC "What brings salt to the sea?" (đúng: sông) | không | mượn `q4_river`, `q3_whale`, `q3_sunshine` bài 02 | w1 1→2 |
| `dai-duong/04` | format q5 (lớn) | SC → TF "A coral reef grows best in warm, shallow, clear water." (Đúng); thêm `feedback_false`; Lộ trình `q5:` | dựa ô `explore_warm` | giữ `tray_reef_fish`; bỏ khoá `q5_icy`, `q5_warm`, `q5_river` sau khi grep `same_as` | q5 1→2 |
| `dai-duong/06` | format q3 (lớn) | `multi_choice` một đáp án → SC (bỏ instruction SK-168) | không | giữ | q3 1→2 |
| `song-ho/04` | format q5 (lớn) | TF "Ice dug the hollow for this lake." → SC "What dug the hollow for this lake?" (băng · núi lửa · sông); Lộ trình `q5:` | trùng ý Chơi giỏ (có từ trước), ghi `>` K10 | mượn `explore_glacier`, `explore_erupt`, `explore_recall` | q5 1→2 |
| `song-ho/07` | `thinking_tool` (nhỏ) | `comparison` → `cluster` (Chơi giỏ ba nhóm) | không | 0 | giữ |
| `song-ho/06` | xin nhận | thêm `>` ở Lộ trình | — | — | giữ |
| `cay-song/04`, `06` | xác nhận nhận cũ | đề xuất thêm `>` lý do dưới q5 (chưa có) | — | — | giữ |

Sau đề xuất: same_sequence `dai-duong` 4→0, `song-ho` 2→0; warmup `dai-duong` 2→0; mismatch `song-ho` 2→1 (06 nhận), `cay-song` 2 (nhận cũ). Dãy sau đổi đọc tay, đo lại sau vòng 1.
`song-ho/06` nhận: Chơi `cycle` khớp `feedback_loop`; q5 `axis` (giọt · vũng · ao · hồ) là kỹ năng thang khác, câu `axis` duy nhất chủ đề; đổi q5 sang TF thì 06 trùng dãy 05, sang SC mất câu thang.
`cay-song` 04 (`spectrum`, Chơi `axis`, q5 `picture_bar_chart`) và 06 (`causal_chain`, Chơi `row`, q5 `axis`): Chơi khớp `thinking_tool`, q5 đo kỹ năng khác.

### content-editor F bước 0 (12/12) · `nuoc-doi-dang`
Đo lại khớp: `warmup_same_format` 5 (01, 04, 05, 06, 07: w1–w3 đều `true_false`), `topic_quiz_same_sequence` 3 (02→03, 03→04, 06→07). Không đổi Chơi.

| Bài | Việc | Cũ → mới | K10 | Ảnh mới | `version` |
| --- | --- | --- | --- | --- | --- |
| 01 | Khởi động w1 | TF "A comet is a ball of ice and dust" → SC "What is a comet made of?" (ice and dust · hot gas · liquid water) | không | `w1_gas`, `w1_water` | w1 1→2 |
| 04 | Khởi động w3 | TF "Sun warms ground and air" → SC "What warms the ground and air on a sunny day?" (the Sun · the Moon · a cloud) | không | `w3_moon`, `w3_cloud` | w3 1→2 |
| 05 | Khởi động w3 | TF (Sai) ao đầy khi hạn → SC "What happens to ponds in a long drought?" (dry up · stay full · turn to ice) | không | `w3_full`, `w3_ice` | w3 1→2 |
| 06 | Khởi động w2 | TF (Sai) "Water vapour is a liquid" → SC "Water vapour is a…" (gas · liquid · solid) | không | 3 ảnh, mượn ô Học bài 01 nếu được | w2 1→2 |
| 07 | Khởi động w1 | TF (Sai) sương từ trong lá → SC "Where does dew come from?" (water vapour in the air · inside the leaf · the soil) | không | `w1_leaf`, `w1_soil` | w1 1→2 |
| 03 | Quiz q5 | TF "Rock melts too" → SC "What happens to rock when it gets very hot?" (melts into liquid · stays solid · turns to ice); `q5:` Lộ trình | q5 viết lại giải thích, hint | `q5_stays`, `q5_ice` | q5 1→2 |
| 07 | Quiz q5 | TF tảng băng trôi biển ấm → SC "What happens to an iceberg in a warm sea?" (melts away · stays frozen forever · turns to rock); `q5:` Lộ trình | q5 | `q5_melt`, `q5_rock` | q5 1→2 |

Sau đề xuất: warmup 5 → 0, same_sequence 3 → 0; không xin nhận. `_topic.md`: bảng Khởi động 5 dòng, `q5:` 03, 07, bảng chuỗi format. ~12 khoá ảnh mới. Không `[CẦN KIỂM]` mới.


**pm 12/12 nhận hai chỗ lệch bảng:** `khung-long/02` đổi q2 thay q4 (B: q4 giữ K10 và ảnh gốc của hình ghép `explore_reptiles`); `song-ho/04` đổi q4 thay q5 (E: ba lựa chọn q5 đã hiện trong lượt, luật một ảnh một lần).

### content-editor A vòng 1 (12/12) · `da-va-dat`
| File | Đổi | Ảnh | `version` |
| --- | --- | --- | --- |
| `06` Chơi | giỏ → `row` 3 ô: rễ nứt đá → đá vỡ mảnh nhỏ → sông mang mảnh vụn đi | mới (vẽ) `arrange_crack`, `arrange_pieces`, `arrange_carried`; q3 đổi khoá `tray_*` → `q3_roots`, `q3_rain`, `q3_dunes`, `q3_banyan` (cùng hình) | Chơi 1→2 |
| `06` q5 | SC → MC "What helps when a riverbank keeps falling in?" (kè đá + trồng cỏ) | mới `q5_grass` | 1→2 |
| `08` Chơi | giỏ → `axis` Big grains · Tiny grains: sỏi nhỏ → cát → đất sét; q2 giữ, `>` K10 | mượn `q1_stones`, `q1_sand`, `q2_clay` | Chơi 1→2 |
| `11` Chơi | giỏ → `row` 4 ô: đặt câu hỏi → đoán trước → đổ cùng lượng nước → làm lại | mới (vẽ, bộ "Thí nghiệm chai") `arrange_ask`, `arrange_guess`, `arrange_pour`, `arrange_again` | Chơi 1→2 |
| `02` q5 | SC → MC "Which ones are real rocks?" (cuội + đá vôi) | mượn `q3_limestone` bài 03 | 1→2 |
| `09` q5 | SC → TF "Sand grains are bigger than red soil grains." (Đúng) | bỏ `q5_smaller/bigger/same` | 2→3 |
| `_topic.md` | Lộ trình 06, 08, 11, q5 02, 09; `>` nhận repeat 01–02, 04–05, 09–10 | — | — |
`[CẦN KIỂM]`: nứt rồi mới bị mang đi; cỏ giữ bờ; sỏi > cát > sét; các bước thí nghiệm công bằng; đá vôi tự nhiên; đất đỏ mịn hơn đất cát.
Phiên chính validate: các khoá `tray_*` bài 08, 11 thực ra đã rời bài (bài khác còn mượn) → phiên đồng bộ.

### content-editor B vòng 1 (12/12) · `khung-long`, `be-mat-trai-dat`, *Ánh sáng* 03/07 q2
**Lệch bảng (pm nhận):** `khung-long/02` đổi **q2** (không q4): q4 hỏi lại ví dụ ô "On land" và ảnh gốc của nó là nguồn hình ghép `explore_reptiles`; q2 (nơi sống) lặp ý; OS giữ `dok: 1`, dãy SC·OS·MC·SC·SC·TF.
| File | Đổi | Ảnh | `version` |
| --- | --- | --- | --- |
| `khung-long/03` Chơi | giỏ 2/8 → `arrange_board/row` 4 ô (mốc Bones in mud → Mud covers bones → Turned to rock → Dug out of rock) | mới `arrange_rock` (vẽ); chuyển `q3` → `arrange_mud`, `q3_dig` → `arrange_dug`, `q1` → `arrange_covered` | 1→2 |
| `khung-long/03` q3 | SC → FBB DOK 2 "No one took photos, so scientists study {1}." (fossils · cameras · toys) | mới `q3_cameras`; mượn `q3_fossils`, `q3_toys` | 1→2 |
| `khung-long/03`, `04` | 6 ảnh gốc giỏ chuyển nơi ở: `tray_rock_trackway` → `explore_tracks`, `tray_rock_print` → `vocab.footprint`, `tray_sand_prints` → 04 `w1_sand`, `tray_rock_bone` → 04 `w2`, `tray_rock_nest` → 04 `explore_eggs`, `tray_rock_egg` → 04 `long_neck_egg`; gỡ `tray_fossils`, `tray_not_fossils`, `tray_toy`, `tray_chicken_bone`; 04 w2 hint/feedback bỏ "fossil game" | — | giữ |
| `khung-long/02` q2 | SC → OS nhỏ → to: `q2_slim`, `q2_trex`, `q2_long` | thẻ cắt dọc từ `tray_chicken_size`, `tray_t_rex`, `tray_long_neck`; bỏ `q2_sea/land/sky` | 1→2 |
| `be-mat/04` q3 | SC → OS DOK 2: mác-ma dâng → dung nham trào → nguội thành đá | mới (vẽ) `q3_up`, `q3_out`, `q3_cool`; bỏ `q3_fire`, `q3_sun`, `q3_magma` (**`q3_sun`, `q3_fire` bị mượn ~20 chỗ → phiên đồng bộ**) | 1→2 |
| `be-mat/_topic.md` | `>` nhận repeat 01→02 | — | — |
| `anh-sang/03` q2 | giữ thẻ, ảnh mới: `q2_make` tay bật đèn bàn phòng tối; `q2_turn` xe đạp rẽ góc phố; `07` q2 trỏ ảnh make mới | 2 ảnh CC0/PD/CC BY | giữ |
`[CẦN KIỂM]`: cỡ khủng long (gà ≈ 1 m, bạo chúa ≈ 12 m, cổ dài > 20 m).

### content-editor C vòng 1 (12/12) · `nao-bo-va-giac-quan`, `ho-hap`
| File | Đổi | Ảnh | `version` |
| --- | --- | --- | --- |
| `nao-bo/04` ~250–325 | Chơi giỏ → `arrange_board/cycle` 4 ô (mốc `arrange_s1` + 3 thẻ): tai mèo nghe sột soạt → dây thần kinh → não ra lệnh → chân bật lên → "Tai mèo vẫn nghe tiếp, nên vòng lại bắt đầu." (`messages.done`); dòng `>` lùi về `row` nếu tester thấy gượng | mới (hình vẽ mèo vằn 1:1) `arrange_listen`, `arrange_legs`; mượn `arrange_nerve` ← `q4_nerve`, `arrange_brain` ← `q2_brain`; bỏ 3 giỏ + 6 thẻ cũ | Chơi 1→2 |
| `nao-bo/03` q4 | SC → `order_sequence` 4 thẻ: tiếng trống → tai → dây thần kinh → bộ não; DOK 2 | thẻ cắt dọc 0,72:1 từ `explore_send`, `w1_ear`, `q4_nerve`, `q2_brain`; bỏ `q4_pillow`, `q4_kitten`, `q4_stone` (đã grep) | q4 1→2 |
| `nao-bo/_topic.md` | 04 `feedback_loop`, `arrange_board/cycle`, `tier: 4`, `capstone: true`; bậc 1·1·2·4 | — | — |
| `ho-hap/04` q5 | SC → `order_sequence` 3 thẻ: miệng cá → mang → hai bên đầu (nhãn trung tính) | thẻ cắt dọc từ `q5_breathe`, `q2_gills`, `q3_shark`; bỏ `q5_eat` | q5 1→2 |
| `ho-hap/_topic.md` | `q5: order_sequence`; giữ `tier: 2`; `>` nhận `topic_last_not_capstone` | — | — |
`[CẦN KIỂM]`: vòng mèo nghe → não → chân vồ (giản lược); trống → tai → dây thần kinh → não; nước qua mang ra khe hai bên đầu.
Phiên chính validate: 0 lỗi; `ho-hap` còn `topic_last_not_capstone` (nhận); `arrange_label_long` `arrange_listen` VI 23 > 21 → C rút.
**→ designer:** `dai-duong/08:403` mượn `q5_bubbles` của `ho-hap/04` (lựa chọn đã bỏ) → giữ mục ảnh hay chuyển gốc sang `dai-duong/08`; `q3_shark` phải thấy rõ khe mang; vẽ 2 hình, cắt 7 thẻ dọc.

### content-editor D vòng 1 (12/12) · `thoi-tiet-va-thien-tai`
| File | Đổi | Ảnh | `version` |
| --- | --- | --- | --- |
| `02:277` Chơi | giỏ 3 → `arrange_board/row` 3 ô, không mốc: ngày nóng ẩm → khối mây cao → tia sét | mới `arrange_hot`; mượn `explore_cloud`, `explore_lightning`; bỏ `tray_cloud`, `tray_flash`, `tray_falling`, `tray_tall_cloud`, `tray_bolt`, `tray_rain`, `tray_hail`; giữ `tray_dark_base`, `tray_cloud_flash`, `tray_white_cloud` (brief chuyển xuống q3, q5, `q1_white`) | Chơi 1→2 |
| `02:498` q4 | SC → MC "What can a hot-day thunderstorm bring?" (mưa to, mưa đá đúng; ruộng khô nứt, tuyết sai) | mới `q4`, `q4_hail`, `q4_snow`; mượn `tray_rain_roof`, `be-mat/dong-dat…/q2`; bỏ `q4_afternoon/morning/night` | q4 1→2 |
| `04:301` Chơi | `row` → `axis` "Too little water" ↔ "Too much water": gần cạn (mốc) → trong bờ → đầy sát mép → tràn bờ | mới (vẽ) `arrange_river_dry`, `arrange_river_calm`; giữ `arrange_river_full`, `tray_river_over` | Chơi 1→2 |
| `04:523` q4 | SC → OS: mưa to trên núi → suối nhỏ → sông lớn mang nước đi xa | thẻ cắt dọc `q4_rain`, `q4_streams`, `q4_river`; bỏ `q4_low/road/hill` | q4 1→2 |
| `05:272` Chơi | **capstone** giỏ 2 → 3 Bão · Lũ · Sạt lở, 8 thẻ (3·3·2): mây xoáy trên biển, biển ấm, cây cong trong gió · mưa trên núi xa, sông dâng, nước đổ nhanh · đồi trọc, đất tơi | mới (chụp xa) `tray_river_high`, `tray_rush`; giỏ `tray_storm`, `tray_flood`, `tray_slide`; bỏ `tray_hold`, `tray_roots`, `tray_steep_rock`, `tray_forest`, `tray_grass` | Chơi 1→2 |
| `_topic.md` Lộ trình | 02 `causal_chain` row bậc 1; 03 giữ + `>`; 04 `spectrum` axis bậc 2; 05 `tier: 4`, `capstone: true` | — | — |
`[CẦN KIỂM]`: giông nhiệt ngày nóng ẩm; giông mang mưa, mưa đá, không tuyết; mực nước tăng tới tràn bờ; thẻ capstone "Rain on far mountains", "Palm trees bent by wind" có thể nhập nhằng (→ tester K11).

### content-editor E vòng 1 (12/12) · `dai-duong`, `song-ho-va-vong-tuan-hoan-nuoc`, `cay-song-the-nao`
| File | Đổi | Ảnh | `version` |
| --- | --- | --- | --- |
| `dai-duong/02:47` w1 | TF → SC "Which one is the top of a sea mountain?" (đảo núi lửa) | mượn bài 01: `w1_island` ← `explore_volcano_island`, `w1_shallows` ← `tray_shallows`, `w1_deep_mud` ← `tray_deep_mud` | 2→3 |
| `dai-duong/02:497` q4 | OS → SC DOK 2 "Which water leaves the most salt when it dries up?" (nước biển); gỡ chỗ trùng Chơi `row` | giữ `q4_river`, `q4_sea`, `q4_rock` (nhãn "rain water") | 1→2 |
| `dai-duong/03:47` w1 | TF → SC "What brings salt to the sea?" (sông) | mượn `w1_river` ← `tray_river`, `w1_whale` ← `tray_pacific`, `w1_sun` ← `q3_sun` | 1→2 |
| `dai-duong/04:542` q5 | SC → TF DOK 2 "A reef can grow in warm, clear, sunny water." (Đúng) | bỏ `q5_icy`, `q5_warm`, `q5_river` (grep sạch) | 1→2 |
| `dai-duong/06:424` q3 | MC một đáp án → SC, bỏ `instruction` | — | 1→2 |
| `song-ho/04:531` q4 | **lệch bảng pm:** đổi q4 (không q5) OS → SC DOK 2 "After a long dry season, how does the wetland look?" (còn vũng nhỏ). Lý do: ba lựa chọn q5 (băng · núi lửa · sông) đều đã hiện trong lượt (luật một ảnh một lần) | giữ `q4_pools`, `q4_full`, `q4_lower`; designer cắt bản 5:2 | 1→2 |
| `song-ho/07` | `thinking_tool` `comparison` → `cluster` | — | giữ |
| `song-ho/_topic.md`, `dai-duong/_topic.md` | Lộ trình, bảng Khởi động, Đúng/Sai, `multi_choice`; `>` nhận `song-ho/06` | — | — |
| `cay-song/04`, `06` q5 | `>` lý do nhận `arrange_layout_mismatch` | — | giữ |
`[CẦN KIỂM]`: nước mưa ít chất hoà tan so với nước sông, biển (~35 g muối/lít); cuối mùa khô vùng ngập còn vài vũng (USGS).
**→ tester:** `dai-duong/02` q1 và q4 cùng cặp ảnh sông/biển, cùng đáp án nước biển.

### content-editor F vòng 1 (12/12) · `nuoc-doi-dang`
7 khối → `single_choice` (3 lựa chọn, mỗi lựa chọn có ảnh, sai có `feedback`), mỗi khối `> version 1 thành 2 (SK-169)`:
| File (dòng `>`) | Đổi | Ảnh mới | Mượn |
| --- | --- | --- | --- |
| `01:65` w1 | "What is a comet made of?" đúng `w1_ice_dust` | `w1_ice_dust` (NASA/JPL PD), `w1_water` | `w1_gas` ← `explore_star` (*Hệ Mặt Trời*) |
| `03:590` q5 | "Hot lava cools down. What happens to it?" đúng `q5_rock`, DOK 2 | `q5_rock`, `q5_flow`, `q5_ice` | hình câu `explore_new_rock` (alt sửa không lộ) |
| `04:115` w3 | "What warms the ground and air on sunny days?" đúng `w3_sun` | `w3_sun`, `w3_moon`, `w3_cloud` | — |
| `05:117` w3 | "What happens to ponds in a long drought?" đúng `w3_low` | `w3_low`, `w3_full`, `w3_flood` | — |
| `06:92` w2 | "Which one is like water vapour?" đúng `tray_bubbles` (TEMPLATE: tên nhóm khí/lỏng/rắn không vẽ thành vật) | — | `tray_bubbles`, `tray_pebbles` (bài 01), `tray_stream` (*Bề mặt Trái Đất*) |
| `07:67` w1 | "Where do the drops of dew come from?" đúng `w1_air` | `w1_leaf`, `w1_soil` | `w1_air` ← `explore_sky` |
| `07:580` q5 | "An iceberg floats into a warm sea. What happens?" đúng `q5_shrink`, DOK 2 | `q5_shrink`, `q5_same`, `q5_rock` | hình câu `explore_iceberg` |
`_topic.md`: bảng Khởi động 5 dòng, `q5:` 03, 07, bảng Đúng/Sai (26 câu, 14 Đ / 12 S). 15 khoá ảnh mới, 5 mượn; không `[CẦN KIỂM]` mới. Phiên chính validate chủ đề: 0 lỗi; 1 `age_words_en` (`07` w1 `w1_leaf` feedback) đã rút còn 9 từ.
**→ tester:** `06` w2 so hơi nước với bọt khí (ảnh là bọt không khí): chỉ đúng nghĩa "cùng là chất khí", theo cách bài 01 dạy; soát K16. **→ designer:** `w1_water`, `q5_ice`, `w3_flood` soát `twice_in_run`/`option_and_card`; `04` w3 hình câu `q3_sun` alt nói "Mặt Trời".

### content-editor đồng bộ ảnh vòng 1 (12/12)
Bảng ánh xạ cho designer (khoá cũ → nơi ở mới; nơi ở có brief đầy đủ, mọi chỗ mượn trỏ thẳng, không chuỗi):
| Khoá cũ (bài cũ) | Nơi ở mới | Chỗ mượn trỏ lại |
| --- | --- | --- |
| `q3_sun` (`be-mat-trai-dat/nui-lua`) | `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` `q1` | cùng bài `w2_sun`, `arrange_sun`; `an-uong-lanh-manh/01`; `dai-duong/02` q3_sun, `/03` w1_sun; `he-mat-troi/02`, `/04` ×3, `/08`; `nuoc-doi-dang/04` w3, `/05` ×2; `thoi-tiet/01` ×3, `/02-do-thoi-tiet` ×2, `/04` q3, `/05` q1_sun; Explorer `thoi-tiet-va-cac-mua/01` |
| `explore_sunny` (Discoverer `thoi-tiet/01`, Explorer `thoi-tiet-va-cac-mua/01`, tránh chuỗi) | `he-mat-troi/03` `q1` | Explorer `thoi-tiet-va-cac-mua/01` ×3, `/02` tray_summer, `/04`, `/03` (`arrange_sunny` `same_as`); `sinh-vat-song-o-dau/05`; `song-ho/01` |
| `q3_fire` (`be-mat/nui-lua`) | `thoi-tiet/giong-sam-va-set` `w3_fire` | — |
| `tray_sand`, `tray_stones`, `tray_rotting_leaves`, `tray_rotting_twig` (`da-va-dat/dat-gom-nhung-gi`) | cùng bài `q1_sand`, `q1_stones`, `q1_leaves`, `q3` | `da-va-dat/04`, `/09`, `/10` ×3, `/11`, `/12` ×2; Scientist `da-dang-su-song/06` w1 |
| `tray_rain` (`dat-gom-nhung-gi`) | `da-va-dat/duoi-lop-dat-la-gi` `w3_rain` | — |
| `tray_same_water`, `tray_sand_clay`, `tray_same_bottles`, `tray_timer`, `tray_garden_sand` (`da-va-dat/nuoc-tham-qua…`) | cùng bài `q3_water`, `q3_kind`, `q3_bottles`, `q1_timer`, `q6` | `cay-song/04` w2_water, w2_soil; `vocab.measure` |
| `tray_drips` (`nuoc-tham-qua…`) | `cay-song/thi-nghiem…` `w2_drips` | — |
| `tray_rock_print` (`khung-long/hoa-thach…`) | cùng bài `vocab.footprint` | `da-va-dat/06` q2_fossil, `/07`, `/09-nhieu-cach…` ×2, `/10-mary-anning` |
| `q5_bubbles` (`ho-hap/moi-loai-tho…`) | `dai-duong/sinh-vat-phu-du` `q1_bubbles` | — |
| `q5_breathe` (`ho-hap/04`) | cùng bài `q5_mouth` | — |
| `tray_dark_base` (`thoi-tiet/giong-sam…`) | cùng bài `q3` | `thoi-tiet/05` q3 |
Ở `da-va-dat/08`, `/11` các mục `tray.*` cũ phải thành `own` ở khoá Quiz mới (không `same_as`).
Sửa thêm: `da-va-dat/06` q5 thêm lựa chọn đúng `q5_trees` "plant trees on the bank" (3 đúng; `multi_choice_correct_spread` hết lỗi) → designer vẽ `q5_trees`; hint `dai-duong/02` q4, `/03` w1 không lộ đáp án; `thoi-tiet/02` `arrange_tall` "A dark cloud tower" / "Tháp mây xám cao"; brief "Dùng lại" đúng mẫu ở `da-va-dat/08`, `/11`, `ho-hap/04`.
**Phiên chính validate toàn kho sau đồng bộ:** exit 0, **0 lỗi, 351 cảnh báo** (HEAD 396). Mới so HEAD: không (hint `dai-duong/03` w1 11 từ phiên chính rút còn 9; các dòng K14 `khung-long/02–04`, `da-va-dat/02` chỉ đổi chữ, số không tăng: `khung-long/03` 5 → 4, `da-va-dat/02` 8 → 7). Mã mục tiêu Discoverer: `topic_play_repeat` 4, `topic_last_not_capstone` 1, `arrange_layout_mismatch` 3 (đều nhận); `topic_play_variety`, `topic_quiz_same_sequence`, `topic_format_unused`, `warmup_same_format` 0.

### ios-dev vòng 1 (12/12)
File mới `apps/ios/ScienceKidsUITests/SK169DiscovererPlayVarietyUITests.swift` (tìm bài theo khoá syllabus + slug, bỏ bài lưu kho); `SK117…` chỉ thêm ghi chú doc. `xcodegen generate`; `build-for-testing` generic exit 0 (log `scratchpad/bft169.log`). Chưa chạy (gói chưa build lại).
| Test | Kiểm |
| --- | --- |
| `testPackRebuiltForSK169` | 7 bảng mới (`type`, `layout`, `version` 2, đáp án ô, `fixed`, feedback EN+VI, `messages` có VI, hai đầu trục); `thoi-tiet/05` ba giỏ 8 thẻ; 23 câu đổi format (`format`, `version` HEAD+1); 10 chủ đề chạm: không hai bài liền cùng dãy 6 format, ≥ `min_play_types`, đủ `required_formats`, Khởi động ≥ 2 dạng, repeat chỉ ở cặp pm nhận; Lộ trình `_topic.md` `play`/`thinking_tool`/`tier`/capstone (trừ `ho-hap` nhận) |
| `testBrainLesson4CycleToReward` · `testWeatherLesson4AxisToReward` · `testWeatherLesson5CapstoneBasketsToReward` · `testRocksLesson11RowFourToReward` · `testDinosaursLesson3RowFixedToReward` | hồ sơ Song ngữ; bước sai (bảng: tráo hai thẻ về khay; giỏ: thẻ sai nằm lại kệ); bong bóng đo 3 lần EN+VI `fit85=whole`; Quiz đúng hết; Tổng kết đối chiếu gói; Thưởng; ảnh `sk169-<tag>-00…06` |
Test cũ rà: `SK117` không test nào trỏ bài đổi Chơi (`batch5` đọc type từ gói); `PlayPackTests`, `OneBasketBubbleFitTests` chỉ ghim Explorer; `ContentPackTests`, `KeyPointPicturesTests`, `SK168`, `SK160` không ảnh hưởng; `SK047…` dùng `da-va-dat/11` (nay bảng, `PackPlay.playBoard` xử lý; ngoài lượt máy).
**Lệnh tester** (sau khi dev build gói; một lượt iPhone 16): `bootstrap.sh` → `build-for-testing` → `test-without-building -resultBundlePath build/sk169.xcresult` với `-only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests`, `SK117DiscovererPlayUITests/` `testOceansLesson8RowToReward`, `testWaterLesson6StackToReward`, `testEveryLessonOfBothTopicsOpensItsPlay`, `testDinosaursLesson5AxisSixToReward`, `testDinosaursLesson2BasketsToReward`, `testRocksLesson14StackFiveToReward`, `testRocksLesson7BasketsToReward`, `testEarthLesson3StackToReward`, `testEarthLesson4BasketsToReward`, `testBreathingLesson2RowToReward`, `testBrainLesson2RowToReward`, `testWeatherLesson3BasketsToReward`, `testRiversLesson6CycleToReward`, `testEveryRiversLessonOpensItsPlay`, `testPlantsLesson6RowToReward`, `testEveryPlantsLessonOpensItsPlay`, `testEveryBatch4LessonOpensItsPlay`, `testEveryBatch5LessonOpensItsPlay`, `-only-testing:LessonPlayerTests` (gồm `KeyPointPicturesTests`), `-only-testing:ContentKitTests/ContentPackTests`, `TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk169-shots`; rồi `grep -E "SK169 (bubble|Chơi repeats|new-breathing)|Test (Case|Suite).*(failed|passed)|✘"`, `grep -c 'moves=1'`, `simctl shutdown`. Xem bằng mắt `sk169-*-00/01/02-play`, `sk169-w4-03-quiz-q4`, `sk169-d3-03-quiz-q3`, ảnh *Ánh sáng* 03 q2.
Chưa chắc: test ghim nội dung vòng 1 (đổi ý thì sửa `boards`, `acceptedRepeats`, `acceptedNotCapstone`); bước sai bảng dựa luật "lần kiểm hai đúng thì xong" (khớp SK080, chưa chạy gói thật).

### designer vòng 1 (12/12)
`images fetch` 0 lỗi. `images check` Discoverer (106 file), HEAD `613fa3b` (worktree, không stash) → nay: lệch khung 0 → 0, `image_small` 0 → 0, `image_reused` 167 → 164, `places_in_lesson` 59 → 56, `option_and_card` 46 → 46, `twice_in_run` 62 → 62, `same_as` chết/chuỗi 0/0. Explorer, Scientist như HEAD. (Ngay sau đổi `.md` có 5 lệch khung, đồng bộ khoá sinh thêm 5; đã sửa về 0.) Khoá thiếu có từ HEAD, ngoài phạm vi: `explore_vietnam` (bản đồ nhà nước), `tray_countries`, `tray_permeable`, `tray_impermeable`, `tray_small`; `an-uong-lanh-manh` chưa có JSON (57 khoá).
- JSON: chuyển nhà 30 khoá theo bảng đồng bộ (`same_as` trỏ thẳng, cả `composed.parts`), 38 `same_as` mới; gỡ 59 mục không ai dùng (quét JSON ba nhóm), xoá 34 JPEG `own` mồ côi. JSON ghi lại thụt 2 dấu cách (`0.0` → `0`, nhiễu hình thức).
- **37 ảnh Commons** (CC0/PD/CC BY, không AI, mở bằng mắt), ví dụ: *Ánh sáng* `q2_make` tay bật đèn bàn (CC BY 2.0), `q2_turn` xe đạp rẽ góc (CC BY 2.0); `nuoc-doi-dang` 01, 03, 04, 05, 07 lựa chọn mới; `giong-sam` `arrange_hot`, `q4`, `q4_hail`, `q4_snow`; `sat-lo` `tray_river_high` (USACE PD), `tray_rush` (NPS CC BY 2.0); `ho-hap/04` `q5_mouth/gills/out`; `khung-long/03` `q3_cameras` (CC0), `q3_fossils`. Ghi công đủ trong JSON.
- **20 hình giấy cắt** (`design/illustrations/sk169/*.mjs`, SVG ở `design/illustrations/<chủ đề>/`): `nui-lua` `q3_up/out/cool`; `da-bi-bao-mon` `arrange_crack/pieces/carried`, `q5_grass`, `q5_trees`; `nuoc-tham` `arrange_ask/guess/pour/again`; `khung-long/03` `arrange_rock`; `nao-bo/04` `arrange_listen/legs`; `lu-lut` `arrange_river_dry/calm`; `song-ho/04` `q4_pools/full/lower` 5:2; `dai-duong/02` `q4_sea`; `nao-bo/03` `q4_nerve`. Cắt từ hình có sẵn: `khung-long/03` `arrange_mud/dug/covered`, `lu-lut` `q4_rain/river/streams`.
- Đề xuất chữ (→ content-editor): `giong-sam` `q4` không nhắc "village"; `q2_make` phòng chưa tối hẳn; `q2_turn` nhóm xe đạp đua từ trên cao ("bikes", không "one cyclist"); `nuoc-doi-dang/07` `q5_same` hồ băng ("in cold water"); `tray_rush` thác nước nâu trên vách đá; `w3_flood` có hàng rào, chòi nhỏ; `ho-hap/04` `q5_gills` cá há miệng thấy răng; `lu-lut` `q4_rain` lọt một đoạn sông; `khung-long/02` `q2_*` vuông nền trắng con vật nhỏ. `dai-duong/02` một dòng `twice_in_run` (`tray_river` ở `w3`, `q1_river`, `q4_river`, `q5`) do thiết kế, tổng vẫn 62.

### tester review vòng 1 (12/12)
Chỉ đọc: `validate`, `terms`, mở ảnh bằng mắt; không build/tts/simulator. Không sửa nội dung. Cột K1–K9, K15, K16 của Học không đổi ở vòng này: chấm theo `validate` (`rubric_*`, `age_words_en`, `play_message_long`… = 0) và đọc lại câu chính/ví dụ; K10–K13 đọc từng câu đổi.

**Máy.** `validate ../../content --min-app-version 0.4.0 --key-points`: exit 0, 0 lỗi, 350 cảnh báo (HEAD 396). Discoverer: `topic_play_repeat` 4 (`be-mat` 01–02, `da-va-dat` 01–02, 04–05, 09–10; đều nhận), `topic_last_not_capstone` 1 (`ho-hap`, nhận), `arrange_layout_mismatch` 3 (`cay-song` 04, 06, `song-ho` 06; nhận); `topic_play_variety`, `topic_quiz_same_sequence`, `topic_format_unused`, `warmup_same_format` = 0. Explorer 34 repeat + 6 variety (không tăng), Scientist 0. Khớp "số đích" của pm. `version`: đối chiếu HEAD từng khối, mọi khối đổi dạng/format/đáp án đều +1, `id` Chơi giữ; chỉ `khung-long/04` explore đổi lời mà giữ version (có dòng `>` giải thích, chấp nhận).
`terms --group discoverer`: mặc định 13 → **14** bài vượt trần (`khung-long/04` 3 → 4 do `hatch` dời từ 03 sang 04; `da-va-dat/02` 6 → 7 do `bubbles`, trước đó đã "gặp" ở `ho-hap/04` q5_bubbles nay bị bỏ). `--unbold group`: 30 → 30. Xem lỗi L7.

**Lưới K (Đ đạt · T trượt nhẹ · TN trượt nặng · ~ chấm theo máy/ghi chú cũ)**
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| da-va-dat/06 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ | T (q5 cỏ/cây) | Đ | Đ | Đ | Đ | Đ |
| da-va-dat/08 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ (q2, q4 gần lặp Chơi, xem G1) | Đ | Đ | Đ | Đ | Đ | Đ |
| da-va-dat/11 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ |
| khung-long/03 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | T (q3 EN) | ~Đ | ~Đ | Đ | T (q3 đồ chơi) | Đ | Đ | **TN 4>3** | Đ | Đ |
| nao-bo/04 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ | Đ | Đ | Đ | **TN 4>3** (có từ trước) | Đ | Đ |
| thoi-tiet/02 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ | T (q4 tuyết) | Đ | Đ | Đ | Đ | Đ |
| thoi-tiet/04 | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | Đ | Đ | Đ | Đ | **TN 4>3** (có từ trước) | Đ | Đ |
| thoi-tiet/05 (capstone) | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | ~Đ | Đ | ~Đ | ~Đ | **TN** (thẻ mưa/q1) | **TN** (thẻ mưa) | Đ | Đ | **TN 4>3** (có từ trước) | Đ | Đ |
Tổng trượt nặng mới do vòng 1: `thoi-tiet/05` (L1) và hai K14 dịch chuyển (L7). G1–G5 đạt (ví dụ thế giới, không bài an toàn mới).

**Lỗi**
- **L1 (nặng, `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md:~265–330` thẻ `tray_hill_rain`, `:432` q1_rain)**: cùng một ảnh "Heavy rain hiding the hills" là đáp án đúng q1 ("Điều gì làm sườn đồi dốc sạt xuống?" → mưa lớn) nhưng trong Chơi bé phải bỏ nó vào giỏ **Lũ** (nhãn "Rain on far mountains"). Ý chính 1 của bài lại dạy "mưa lớn làm đồi sạt", nên bé hiểu đúng sẽ bị bảo là sai. Ảnh (đã xem) chỉ là dãy đồi mờ khói, không thấy mưa, không thấy "xa". Đề xuất: bỏ thẻ này; thay bằng thẻ chỉ lũ không nhập nhằng (ví dụ mưa trút xuống suối/sông nhỏ) hoặc bỏ giỏ thẻ mưa, thẻ Lũ còn 2 (sông dâng, nước đổ ào) rồi đổi phân bố 3·2·2/3·3·2 bằng thẻ khác. → content-editor D, designer.
- **L2 (nhẹ-vừa, `nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md:~285–325`)**: thứ tự `cycle` không duy nhất: dây thần kinh vừa đưa tin lên não vừa đưa lệnh xuống chân (bài 2, ô "From the brain"), nên "tai → não → dây thần kinh → chân" bé nghĩ ra cũng đúng, mà `feedback` thẻ Nerves ("mang tin đi khắp cơ thể") không phân biệt. Đoạn tai → dây thần kinh → não còn lặp y chuỗi q4 `order_sequence` bài 03 (lần thứ ba trong chủ đề, cùng bài 02 Chơi). Vòng "tai vẫn nghe tiếp" chỉ ở lời `done`, không có ô nào; dùng tạm được nhưng hơi gượng; Chơi không luyện ý riêng của bài 4 (mũi chó, mắt cú, hơi ấm). Ảnh `arrange_legs` là mông và hai chân sau của mèo đang đứng, không thấy "bật lên vồ". Đề xuất: thẻ 2 "Nerves carry the news up", đổi `arrange_legs` thành mèo nhảy, hoặc lùi `row` theo phương án dự phòng. → content-editor C, designer.
- **L3 (nhẹ-vừa, `khung-long/02-khung-long-la-gi.md` q2)**: `order_sequence` nhỏ → to (gà · bạo chúa · cổ dài) DOK 1: Học chỉ nói "bus-sized to chicken-sized", không dạy bạo chúa nhỏ hơn cổ dài; thẻ cắt dọc không còn thấy tỉ lệ. Bé phải biết từ ngoài. Đề xuất ghi thêm cỡ ở ô Many kinds hoặc đổi thành 3 con có cỡ rõ ràng, hay nâng/giữ `[CẦN KIỂM]`. → content-editor B.
- **L4 (nhẹ-vừa, `song-ho-va-vong-tuan-hoan-nuoc/04-ho-dam-va-vung-ngap-nuoc.md` q4)**: đáp án "small pools" không được dạy (ô Like a sponge chỉ nói "gives water to streams slowly"), còn lựa chọn sai "water slowly going down" trùng đúng chữ "slowly" của ô → hai đáp án đều hợp lý (K10, K11). → content-editor E.
- **L5 (nhẹ, `dai-duong/02-vi-sao-nuoc-bien-man.md:497` q4)**: q4 cùng cặp ảnh sông/biển và cùng đáp án "sea water" với q1 (đã soát: đúng như E báo); hình câu hỏi "White salt piled up by a very salty sea" gần như lộ đáp án; feedback lựa chọn "rain water" nói điều chưa dạy. Đề xuất đổi một lựa chọn q4 (ví dụ "lake water") hay hỏi khía cạnh khác. → content-editor E.
- **L6 (nhẹ, gom)**: (a) `da-va-dat/06` q5: "plant grass" và "plant trees" khác nhau đúng một chữ (K11), hai ảnh cùng bố cục. (b) `khung-long/03` q3 EN "No one took photos, so scientists study {1}." thiếu "of dinosaurs" (VI có), lựa chọn "toys" vô lý, hint nói "leave in rock" gần lộ. (c) `thoi-tiet/02` q4 lựa chọn tuyết bị loại bằng chữ "hot-day" trong câu hỏi, ruộng nứt khô nên ít bé nghĩ thật. (d) `nao-bo/03` q4 `explanation_correct` thiếu lý do vì/nên (K13). (e) `ho-hap/04` q5 prompt vừa "follow the water" vừa "Where does it go first?" (hỏi một chỗ, nhưng là câu xếp); "sides of the head" chưa có ở ô Học; ảnh `q5_gills` (cá há miệng) chưa thấy khe mang. (f) `nuoc-doi-dang` 03 q5 "turns into ice", 07 q5 "turns into rock" là lựa chọn vô lý; 07 q5_same ảnh tảng băng lớn nổi (alt "cold water"), đã thấy designer đề xuất. (g) `dai-duong/04` q5 TF "True" chỉ nhắc lại câu chính ô Warm seas (DOK 2 hơi cao). → content-editor A–F tương ứng.
- **L7 (nhẹ, K14 là tiêu chí nặng nhưng do dịch chuyển)**: `khung-long/04` 3 → 4 (`hatch`), `da-va-dat/02` 6 → 7 (`bubbles`): chỉ là hệ quả bỏ từ ở bài trước, không có từ mới thật. Đề xuất pm nhận ghi vào Quyết định, hoặc bỏ `hatch` khỏi 04 / dev thêm `bubbles` vào `non-concept-words-en.txt`. → pm, content-editor B, dev.
- **L8 (nhẹ, ảnh/alt)**: `thoi-tiet/04`: `arrange_river_calm` và `arrange_river_full` gần giống nhau (khó xếp), thẻ `tray_river_over` khác nét; `da-va-dat/06` `arrange_carried` là dải nâu giữa đồng cỏ, giống đường đất hơn sông; `da-va-dat/11` alt "bottles" nhưng hình là phễu và cốc; `khung-long/03` `arrange_rock`/`arrange_dug` nét phẳng, lớp đất ở `arrange_dug` màu nâu như đất, không phải đá xám; `da-va-dat/08` thẻ sỏi nhỏ khó phân biệt cỡ với cát; `thoi-tiet/05` `tray_bare_hill` là núi sẫm có tuyết (giống núi lửa), `tray_river_high` giống hồ; *Ánh sáng* `q2_make` đèn bàn lẫn nhiều đồ (tay + đèn, chưa thấy sáng), `q2_turn` đoàn xe đạp đua khá rõ ý "rẽ". → designer.

**Soát riêng theo yêu cầu**
- Chơi trùng chuỗi `order_sequence` cùng bài: không bài nào trùng (06, 08, 11, `khung-long/03`, `thoi-tiet/02, 04`, `nao-bo/04`); trùng liên bài chỉ ở L2.
- Thứ tự/trục thật: 06 (nứt → vỡ → mang đi) thật; 08 trục cỡ hạt thật (q2 gần như lặp thẻ cuối, ghi nhận); 11 thật nhưng thiếu bước đo/kết quả (chấp nhận); `khung-long/03` thật, ô mốc `fixed`; `thoi-tiet/02` thật, bỏ bước hạt băng nên chuỗi nóng ẩm → mây → sét hơi hụt; `thoi-tiet/04` trục mực nước thật; `nao-bo/04` xem L2.
- `thoi-tiet/05`: "Palm trees bent by wind" chỉ hợp giỏ Bão trong ba giỏ, không doạ (ảnh cây dừa nghiêng, không nhà hư); ảnh sạt, lũ đều xa, không người; nhập nhằng chính là thẻ mưa (L1). Giấy phép các ảnh đã mở: CC BY 2.0/3.0/4.0, CC0, PD, không AI; hình giấy cắt nội bộ cùng nét.
- `nuoc-doi-dang/06` w2: "like water vapour" ↔ bọt khí là cùng "chất khí" đúng cách bài 01 dạy ("a bubble holds air"); K16 không số, đạt. Góp ý: "like" hơi mơ hồ, nhưng hint đã trỏ ba nhóm.
- `khung-long/03` q3 FBB: vẫn có "so" nên giữ được DOK 2; phân bố 2·3·1 giữ.

**Kết luận: không đạt vòng 1.** Cần sửa L1 (nặng, `thoi-tiet/05`); L2–L5 và L7 nên xử lý hoặc pm nhận; L6, L8 sửa nhỏ. Các mã máy theo đích đạt (0 lỗi, đúng số đích). Chưa kiểm: app/simulator/TTS/build (theo chỉ định), ảnh `nuoc-doi-dang` và `song-ho/04` `q4_*` chỉ đọc alt, chưa mở bằng mắt.

### pm 12/12 (sau tester review vòng 1)
- L7 nhận: `khung-long/04` K14 3 → 4 (`hatch` dời từ 03) và `da-va-dat/02` 6 → 7 (`bubbles` do bỏ `q5_bubbles` ở `ho-hap/04`) là dịch chuyển, không thêm thuật ngữ mới thật; `terms` mặc định 13 → 14 chấp nhận.
- L1 (nặng), L2–L6 → content-editor sửa vòng 2. L2: chọn một trong (a) sửa nhãn thẻ cho thứ tự duy nhất và Chơi luyện ý riêng của bài 4, (b) lùi `row`; ghi lý do; đổi thì báo ios-dev sửa `boards` trong `SK169…`.
- L8 + ảnh phát sinh từ vòng 2 → designer sau khi chữ xong. Dev hoãn build tới sau vòng 2.

### content-editor vòng 2 (12/12)
Chưa chạy `validate` (phiên không có Bash); phiên chính chạy. Mọi chữ là nháp AI, chưa duyệt. Đường dẫn gốc `content/discoverer/`.
- **L1** `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md` ~312–321 (thẻ), 428–436 (q1_rain), 755 (bảng chỗ dùng): bỏ thẻ `tray_hill_rain` (mưa trên đồi, nhập nhằng với sạt lở); thay thẻ giỏ Lũ `tray_stream_rain` ("Rain filling a stream" · "Mưa đổ đầy con suối", feedback hai câu), phân bố giữ 3·3·2. Hình gốc mưa trên đồi chuyển về `q1.q1_rain` (brief đầy đủ). **Ảnh mới cần designer:** `tray.tray_stream_rain` (ảnh CC hoặc giấy cắt: con suối nhỏ nước nâu dâng đầy, mưa lất phất, không nhà, cầu, người; brief ở thẻ).
- **L2** `nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md` ~252–330: **chọn (a)**. Bỏ `arrange_nerve`, `arrange_brain` (thứ tự không duy nhất, lặp q4 bài 03). Chu kỳ mới theo tầm xa → gần, mỗi giác quan một tầm (ý riêng bài 4): `arrange_listen` "Ears hear it far off" (ô mốc) → `arrange_eyes` "Eyes see at night" → `arrange_whiskers` "Whiskers feel it close" → `arrange_legs` "Legs jump"; `done` đổi ("Far to near, each sense helps the cat hunt."). Giữ `cycle` vì cuộc săn lặp lại thật, không lùi `row`. **Ảnh mới/vẽ lại:** `arrange_eyes`, `arrange_whiskers` (hình vẽ mới), `arrange_legs` (vẽ lại: thấy cả mèo bật lên vồ). **→ ios-dev:** sửa `boards` trong `SK169…` (khoá `arrange_nerve`, `arrange_brain` → `arrange_eyes`, `arrange_whiskers`). Chữ mới cần clip.
- **L3** `khung-long/02-khung-long-la-gi.md` ~203–211: ví dụ một ô Many kinds đổi thành "chicken-sized, bus-sized, even longer than a bus" (7 từ), dạy thứ tự cỡ cho q2; `explore` version 1 → 2; [CẦN KIỂM] kích thước. Không ảnh mới.
- **L4** `song-ho-va-vong-tuan-hoan-nuoc/04-ho-dam-va-vung-ngap-nuoc.md` ~218 (ví dụ hai), ~571–580 (q4): ví dụ hai "in the dry season, small pools stay and streams flow" (dạy đáp án), `explore` version 2 → 3; lựa chọn sai "water slowly going down" (`q4_lower`) thay bằng "bone dry, cracked mud" (`q4_dry`, sai rõ). **Ảnh mới:** `q4.q4_dry` (giấy cắt 5:2: lau sậy khô trên bùn nứt, không nước, không suối); gỡ `q4_lower`.
- **L5** `dai-duong/02-vi-sao-nuoc-bien-man.md` ~497–545 (q4): đổi chiều hỏi "least salt when it dries" (đáp án nước sông, khác q1), hình câu hỏi dùng lại `tray_shallows` (không lộ), thay "rain water" (điều chưa dạy) bằng "very salty sea water" (`q4_salty`, dùng lại `explore_salt_stays`); `q4_sea` nay là lựa chọn sai (feedback mới). Designer: gỡ `q4.q4_rock`, thêm `q4.q4_salty` (`same_as` `explore_salt_stays`), `q4` câu hỏi `same_as` `tray_shallows`. [CẦN KIỂM] vùng biển rất mặn.
- **L6**
  - (a) `da-va-dat/06-da-bi-bao-mon-theo-thoi-gian.md` q5: `q5_trees` đổi thành "keep the big trees there" · "giữ lại cây to ven bờ" (khác "plant grass" hơn một chữ), giải thích sửa. **Ảnh vẽ lại:** `q5.q5_trees` (cây to già, rễ bám bờ).
  - (b) `khung-long/03-hoa-thach-ke-chuyen-khung-long.md` ~452, 455, 481–489 (q3): câu EN thêm "of dinosaurs"; hint bỏ "leave in rock"; `q3_toys` → `q3_paintings` ("paintings" · "tranh vẽ", dùng lại `tray_long_neck` của `khung-long/khung-long-la-gi`). Designer: gỡ `q3.q3_toys`, thêm `q3.q3_paintings` (`same_as`).
  - (c) `thoi-tiet-va-thien-tai/02-giong-sam-va-set.md` ~503, 515, 550 (q4): bỏ "hot-day" khỏi câu hỏi; lý do loại tuyết nay ở `feedback`. Không ảnh mới.
  - (d) `nao-bo-va-giac-quan/03-giac-quan-gui-tin-ve-nao.md` ~486 (q4): `explanation_correct` có "so".
  - (e) `ho-hap/04-moi-loai-tho-mot-kieu.md` ~204 (ví dụ hai), ~565 (q5): bỏ "Where does it go first?"; ví dụ hai thêm "out the sides", `explore` version 1 → 2; brief `q5_gills` đòi ảnh thấy nắp mang/lá mang. **Designer:** đổi ảnh thẻ `q5_gills` nếu chỉ thấy cá há miệng.
  - (f) `nuoc-doi-dang/03-bang-tan-nuoc-dong-bang.md` ~594–621: `q5_ice` → `q5_water` ("it turns into water"); `nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao.md` ~603–612: `q5_rock` → `q5_steam` ("it turns into steam"); `07 q5_same` alt đã sửa ở lượt đồng bộ. **Ảnh mới:** `03 q5.q5_water` (ảnh chụp: vũng nước trong trên đá sẫm), `07 q5.q5_steam` (ảnh chụp: hơi nước bốc từ cốc nóng); gỡ `q5_ice`, `q5_rock`.
  - (g) `dai-duong/04-ran-san-ho.md` ~547–560 (q5): đảo thành câu Sai "A reef can grow in cold, dark water." (`answer` true → false, `feedback_true`); [CẦN KIỂM] NOAA. **→ pm/dev:** kiểm phân bố Đúng/Sai Đúng·Sai của chủ đề `dai-duong`.
- Tuân luật: `version` giữ khi đã HEAD+1 (mỗi khối ghi `> version giữ`/lý do), `explore` bump ở khung-long/02, song-ho/04, ho-hap/04; nhãn bảng EN ≤ 22, VI ≤ 21; EN ≤ 10 từ một câu (đếm tay); không `sentence` mới vi phạm mã topic. Nhờ tester soát K14 `dim`, K10 (nao-bo/04 q2 và thẻ ria) và đếm lại các câu đổi.

### phiên chính sau content-editor vòng 2 (12/12)
Validate toàn kho: 0 lỗi, 350 cảnh báo; phiên chính rút 3 câu EN > 10 từ (`da-va-dat/06` q5 giải thích, `dai-duong/02` q4 giải thích, `thoi-tiet/02` q4 feedback) và trỏ `da-va-dat/06` w3_rain về `q1_rain` ở `thoi-tiet/05`. Mới so vòng 1: chỉ hai dòng K14 đổi số dòng (`khung-long/02` 4 như HEAD, `khung-long/04` L7 đã nhận). `explore` HEAD: `khung-long/02` 1, `song-ho/04` 2, `ho-hap/04` 1 → +1 đúng.

### ios-dev vòng 2 (12/12)
`SK169…`: `nao-bo/04` cycle `arrange_listen` (mốc) → `arrange_eyes` → `arrange_whiskers` → `arrange_legs`; `thoi-tiet/05` bỏ `tray_hill_rain`, `tray_stream_rain` ở giỏ Lũ; kiểm đáp án + lựa chọn mới `dai-duong/02` q4 (`q4_river`, `q4_salty`), `khung-long/03` q3 (`q3_fossils`, `q3_paintings`), `song-ho/04` q4 (`q4_pools`, `q4_dry`), `nuoc-doi-dang/03` q5 (`q5_rock`, `q5_water`), `/07` q5 (`q5_shrink`, `q5_steam`); `dai-duong/04` q5 TF đáp án sai. `build-for-testing` generic exit 0 (log `scratchpad/bft169-r2.log`). Lệnh tester giữ như vòng 1.

### dev vòng 1 (12/12)
Không commit, không publish. Log ở `/private/tmp/claude-501/s/235946646309/scratchpad/S169` (scratchpad): `progress.txt`, `vi/`, `images-check.txt`, `val_all.txt`, `terms*.txt`. `pgrep -x xcodebuild` rỗng. **Build 6 bước hoãn tới sau sửa vòng 2** (theo điều phối: content-editor còn sửa chữ `thoi-tiet`, `nao-bo`, `khung-long`, `song-ho`, `dai-duong`, `da-va-dat`, `ho-hap`, `nuoc-doi-dang`, designer đổi ảnh); hash vẫn `48828155575f` / `b84197142694` (HEAD), chưa có hash mới.
- **Clip.** `ids`: 0 id mới. Re-import 15 chủ đề Discoverer (exit 0) rồi EN cả 15 chủ đề: **EN 192 clip mới** (cache 34 055 → 34 247; nhiều nhất thoi-tiet, nuoc-doi-dang, be-mat, anh-sang). `run-vi.sh` một bản cho cả 15 chủ đề (đã chạy EN): **VI 193 clip mới** (33 893 → 34 086), **PID 21631**, 20:00:53 → 20:31:09, `VIDONE`, mọi chủ đề exit 0. Thiếu sau cùng: **EN 0, VI 0** (13 753 Spoken đều có `audio.en` và `audio.vi`). Explorer/Scientist không chạy TTS (chỉ đổi brief, không đổi chữ nghe).
- **Cờ VI:** 764 dòng `⚑` cộng dồn trong log 15 chủ đề (gồm cờ cũ tái hiện từ cache), chưa phân loại clip nào cần nghe lại; không liệt kê riêng clip mới (chưa có người nghe).
- **images check** Discoverer (106 file): lệch khung 0, image_small 0, image_reused 164 (places_in_lesson 56, option_and_card 46, twice_in_run 62), same_as chết 0, chuỗi 0 (đúng số designer). Explorer 64 file: lệch 0, small 0, reused 144 (142/2/0), same_as 0/0; Scientist 67 file: tất cả 0.
- **validate `../../content --min-app-version 0.4.0 --key-points`:** exit 0, **0 lỗi** (số cảnh báo chưa đếm lại lần cuối ở đây; phiên chính đo 351).
- **terms `--group discoverer`: KHÔNG đạt "không bài nào tăng so với HEAD".** Mặc định (HEAD 13 bài vượt → nay 14): `khung-long/04` 3 → 4 (`hatch` chuyển từ 03 sang 04: hatch, herd, herbivore, carnivore); `da-va-dat/02` 6 → 7 (thêm `bubbles`); `khung-long/03` 5 → 4 (giảm). `--unbold group` (HEAD 30 → 30): tăng ở `khung-long/04` 3 → 4, `thoi-tiet/02` 5 → 6 (thêm `heat`), `da-va-dat/01` 6 → 7 (thêm `rocky`), `da-va-dat/02` 7 → 8 (thêm `bubbles`); giảm ở `khung-long/03` 8 → 7, `ho-hap/04` 4 → 3, `nao-bo/04` 6 → 5, `thoi-tiet/05` 5 → 4. → content-editor: bỏ/đổi `bubbles` (da-va-dat/02), `hatch` hoặc từ khác ở khung-long/04, `heat` (thoi-tiet/02), `rocky` (da-va-dat/01), hoặc pm nhận có lý do. Đo lại sau sửa vòng 2.
- **Việc chưa chắc:** hash và 6 bước build chưa chạy; TTS sẽ phải bù sau sửa chữ vòng 2 (EN cho chủ đề đổi, rồi `run-vi.sh` cho mọi chủ đề đã chạy EN, nhớ quy tắc ghi đè JSON `.build/tts`).

### pm 12/12 (terms sau dev vòng 1)
Nhận thêm theo L7: `--unbold group` tổng 30 → 30; `da-va-dat/01` (+`rocky`) không bị sửa trong SK-169 (`git diff HEAD` rỗng) và `thoi-tiet/02` (+`heat`) không thêm chữ "heat" mới — là từ dời vị trí "lần đầu gặp" do bài khác trong chủ đề đổi chữ, không có thuật ngữ mới thật. Dev đo lại sau vòng 2; chỉ dừng nếu có bài tăng do từ mới thật.

### designer vòng 2 (12/12)
`images fetch` 12 file chọn ảnh 0 lỗi. `images check` Discoverer (106 file): lệch khung 0, `image_small` 0, `same_as` chết/chuỗi 0/0, `image_reused` 164 (`places_in_lesson` 56, `option_and_card` 46, `twice_in_run` 62), đúng bằng vòng 1 (bản cá chép cùng nguồn `q2_gills` làm tăng 1 dòng ở `ho-hap/04`, đã đổi nguồn). Explorer (64 file) và Scientist (67 file) không chạm, check 0 lệch khung, 0 `image_small`, 0 `same_as` chết. Mở bằng mắt mọi ảnh mới. Quét khoá `.md` ↔ JSON 12 bài: 0 khoá thiếu; chỉ còn khoá khay cũ mồ côi từ trước (`tray_digger`…), ngoài phạm vi. Không build/tts, không sửa `.md`, không commit.

**Hình mới/vẽ lại.** Hình giấy cắt vẽ bằng `design/illustrations/sk169/sk169-r2-land.mjs` và `sk169-r2-cats.mjs` (SVG ở `design/illustrations/<chủ đề>/`, JPEG ở `content/images/own/<chủ đề>/`); nguồn "Science Kids", giấy phép Science Kids, tác giả designer (agent), không AI.

| Khoá | Việc | Nguồn · giấy phép · tác giả |
| --- | --- | --- |
| `thoi-tiet/05` `tray_stream_rain` | thẻ mới giỏ Lũ: suối nhỏ nước đục dâng đầy, mưa lất phất, gợn tròn; không nhà/người | giấy cắt, Science Kids |
| `thoi-tiet/05` `q1_rain` | mục chọn ảnh chuyển nguyên từ `tray_hill_rain` (đã gỡ): mưa trên đồi | Commons "Monsoon rains over the Margella Hills" · CC BY 4.0 · Forbes Johnston |
| `da-va-dat/06` `w3_rain` | `same_as` `q1_rain` của `thoi-tiet/05` (hết trỏ `tray_hill_rain`) | như trên |
| `nao-bo/04` `arrange_eyes` | mới: đầu mèo nhìn thẳng chạng vạng tím, mắt to sáng | giấy cắt, Science Kids |
| `nao-bo/04` `arrange_whiskers` | mới: mõm mèo gần, ria chĩa sát chiếc lá | giấy cắt, Science Kids |
| `nao-bo/04` `arrange_legs` | vẽ lại: cả mèo bật lên vồ giữa không trung | giấy cắt, Science Kids |
| `nao-bo/04` `arrange_nerve`, `arrange_brain` | gỡ khỏi JSON (không ai dùng; không có file `own`) | |
| `song-ho/04` `q4_dry` | mới 5:2 cùng cảnh, trời, mặt trời với `q4_pools`/`q4_full`: bùn nứt, lau sậy khô, không nước; gỡ `q4_lower` (JSON, SVG, JPEG) | giấy cắt, Science Kids |
| `dai-duong/02` | `q4` hình câu trỏ `tray_shallows` (`dai-duong/day-bien-co-gi`); `q4_salty` `same_as` `explore_salt_stays`; gỡ `q4_rock`. `q4_sea` (đã vẽ vòng 1) nay là lựa chọn sai | giấy cắt / dùng lại |
| `da-va-dat/06` `q5_trees` | vẽ lại: cây già thân to, rễ lớn bám vách bờ cắt ngang, sông dưới; khác `q5_grass` | giấy cắt, Science Kids |
| `khung-long/03` `q3_paintings` | `same_as` `tray_long_neck` (`khung-long/khung-long-la-gi`); gỡ `q3_toys` | dùng lại (hình ghép CC0) |
| `ho-hap/04` `q5_gills` | (đổi lần ba theo phiên chính, thay cá diếc chết trên thớt) cá trắm đen sống trong nước, nhìn nghiêng, thấy rõ nắp mang sau mắt, miệng khép; cắt thẻ dọc 0,72:1; khác nguồn `q2_gills`; check lại 0 lệch khung, 0 `image_small`, `twice_in_run` 62 | Commons "Asian Black Carp" · Public domain · Ryan Hagerty/USFWS; alt đề xuất EN «A live fish head with its gill cover» · VI «Đầu cá sống và nắp mang» |
| `nuoc-doi-dang/03` `q5_water` | nước trong hõm đá xám, cắt 5:2; gỡ `q5_ice` | Commons "Rock puddle in Mongolia" · CC0 1.0 · Nrantuya |
| `nuoc-doi-dang/07` `q5_steam` | hơi nước bốc từ cốc nóng, cắt 5:2; gỡ `q5_rock` | Commons "Coffee steaming in a mug" · CC0 1.0 · PedanticNarrativeController |

**L8.**
| Khoá | Việc | Nguồn · giấy phép · tác giả |
| --- | --- | --- |
| `thoi-tiet/04` `arrange_river_calm` | làm lại: nước thấp, trong xanh xám, ở đáy lòng sông hẹp giữa hai vách đất nâu cao; khác rõ `arrange_river_full` (nước nâu sát mép) | giấy cắt, Science Kids |
| `thoi-tiet/04` `tray_river_over` | vẽ lại cùng nét, góc nhìn, bảng màu với `arrange_river_full`: nước nâu phủ kín đồng, cây ngập chân (bản 4:3 `q2_flood` giữ) | giấy cắt, Science Kids |
| `da-va-dat/06` `arrange_carried` | vẽ lại: nhìn từ trên cao, sông uốn khúc nước xanh xám, bùn nâu loang, đá vụn xám trôi; hết giống đường đất | giấy cắt, Science Kids |
| `da-va-dat/08` `arrange_stones` | thay hình dùng lại `q1_stones`: năm hòn sỏi tròn to trên nền đất, lớn hơn hẳn hạt cát ở `arrange_sand`; cũng bỏ một dòng `option_and_card` | giấy cắt, Science Kids |
| `khung-long/03` `arrange_dug` | vẽ lại: cùng đá xám nhiều lớp như `arrange_rock`, xương nâu sẫm, bàn tay (tay áo gỉ đồng) cầm chổi | giấy cắt, Science Kids |
| `thoi-tiet/05` `tray_bare_hill` | thay ảnh Flickr núi sẫm có tuyết: đồi trọc đất nâu, rãnh xói, gốc cây thấp, trời xám; không tuyết | giấy cắt, Science Kids |
| `thoi-tiet/05` `tray_river_high` | thay ảnh Missouri (giống hồ): nhìn từ trên cao, sông nước đục uốn khúc dâng đầy và lấn lên cỏ, cây đứng ở mép | giấy cắt, Science Kids |
| *Ánh sáng* `anh-sang-di-theo-duong-thang` `q2_make` (bài 07 trỏ theo) | thay ảnh bàn tay bật đèn bàn (đèn không thấy sáng): bóng đèn dây tóc đang sáng rõ | Commons "Glowing bulbs (Unsplash)" · CC0 1.0 · Patrick Tomasso |
| `da-va-dat/11` | hình `arrange_ask/guess/pour/again` là phễu úp (nửa chai) trên cốc, đúng brief "chai úp ngược làm phễu"; không đổi hình | |

Ghi chú: tìm ảnh CC cho `tray_river_high`, `tray_bare_hill`, `tray_stream_rain` qua Commons chỉ ra ảnh vệ tinh, ảnh có người hay ảnh sai ý, nên dùng giấy cắt (đã cho phép trong luật hình). Giấy cắt mới cùng bộ với `tray_river_over`/`tray_storm` đã có ở giỏ.

**Đề xuất chữ (→ content-editor; designer không sửa `.md`).**
- `anh-sang/03` `q2_make` (và bài 07): alt EN «A glowing light bulb» · VI «Bóng đèn đang sáng»; brief bỏ "bàn tay bật".
- `da-va-dat/08` `arrange_stones`: brief và alt đổi từ "đống sỏi nhỏ" sang EN «A few big round stones» · VI «Vài hòn sỏi tròn to»; brief hết "Dùng lại `q1_stones`", thành `[hình vẽ]`.
- `da-va-dat/11` `arrange_*`: alt đang nói "bottles" nhưng hình là phễu úp trên cốc; đề xuất EN «Two funnels of soil over cups» (… `thought bubble`) hoặc giữ "bottles" và đổi hình, content-editor chọn.
- `nuoc-doi-dang/03` `q5_water`: alt EN «Water in a hollow of grey rock» · VI «Nước trong hõm đá xám» (hình không "clear", nền đá có địa y).
- `nuoc-doi-dang/07` `q5_steam`: alt EN «Steam rising from a hot mug» · VI «Hơi nước bốc lên từ cốc nóng»; brief "cốc hay ấm" vẫn đúng.
- `ho-hap/04` `q5_gills`: alt EN «The head of a fish with its gill cover» · VI «Đầu cá và nắp mang»; brief bỏ "dùng lại `q2_gills`" (đã đổi sang ảnh cá diếc khác nguồn).
- `thoi-tiet/05` `tray_river_high`, `tray_bare_hill`, `tray_stream_rain`: brief ghi `[hình vẽ]` thay `[ảnh]`; `tray_river_high` alt «A brown river from above, full to its banks»; `tray_stream_rain` giữ alt hiện tại.
- `thoi-tiet/05` `q1_rain`: brief giữ, bỏ câu "Designer chuyển mục chọn ảnh" (đã xong).
- `nao-bo/04`: `arrange_legs` alt «A cat leaping up to pounce» đã khớp hình mới.

### dev vòng 2 (12/12)
Không commit, không publish thật. Log ở `/private/tmp/claude-501/s/235946646309/scratchpad/S169b`. `pgrep -x xcodebuild` rỗng.
- **Clip.** `ids` 0 id mới; re-import 15 chủ đề Discoverer exit 0; EN cả 15 chủ đề: **EN 39 clip mới** (34 247 → 34 286); một `run-vi.sh` cho cả 15: **VI 38 clip mới** (34 086 → 34 124), **PID 53077**, `VIDONE`, mọi chủ đề exit 0. Thiếu: **EN 0, VI 0** (13 753 Spoken đủ `en` + `vi`).
- **images check** Discoverer: lệch khung 0, image_small 0, image_reused 164 (56 / 46 / 62), same_as chết 0, chuỗi 0.
- **validate** toàn kho (`--min-app-version 0.4.0 --key-points`): exit 0, 0 lỗi.
- **terms** `--group discoverer`: mặc định 14 bài vượt, `--unbold group` 30 bài vượt, đúng số pm nhận; danh sách bài tăng so với HEAD giống vòng 1 (`khung-long/04` 3→4 vì `hatch` chuyển từ 03; `da-va-dat/02` +`bubbles`; `--unbold` thêm `thoi-tiet/02` +`heat`, `da-va-dat/01` +`rocky`), không có từ mới nào khác.
- **Build 6 bước đều exit 0** (273 file): phẳng 53 s, `--split` 49 s, `publish --dry-run` 34 s (54 716 file, 504 097 515 byte, không upload), `check-pack` phẳng 1 197 s, `check-pack` remote 1 787 s, `check-bundle` 369 s; ảnh webp phẳng 5 745.
- **Hash:** phẳng `48828155575f` → **`1ea206aa9ee3`**; tách `b84197142694` → **`c90dfba4d3de`**. Không đổi schema hay chữ ký RPC.

### tester vòng 2 (12/12)
Đọc + máy: `validate`, `terms`, `git diff HEAD` từng khối, mở bằng mắt ảnh; một lượt iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không iPhone 16 Pro), `pgrep -x xcodebuild` rỗng trước, không chạy `content-cli build/tts`, không sửa nội dung/code. Gói trong test `1ea206aa9ee3` (25 dòng log). Log `apps/ios/build/sk169.log`, kết quả `apps/ios/build/sk169.xcresult`; script `scratchpad/run169.sh`.

**Máy (nội dung).** `validate ../../content --min-app-version 0.4.0 --key-points`: exit 0, **0 lỗi, 350 cảnh báo** (HEAD 396, vòng 1 350). Discoverer: `topic_play_repeat` 4 (nhận), `topic_last_not_capstone` 1 (`ho-hap`, nhận), `arrange_layout_mismatch` 3 (nhận); `topic_play_variety` Discoverer 0 (6 cảnh báo còn lại đều Explorer, không tăng), `topic_quiz_same_sequence`, `topic_format_unused`, `warmup_same_format` = 0. `age_words_en` 4 và `arrange_label_long` 3 nằm ở bài SK-169 không đụng (`an-uong/02`, `be-mat/01, 03`, `song-ho/03`). `terms --group discoverer`: **14** bài vượt (mặc định), `--unbold group` **30**, đúng số pm nhận (L7). `version`: so từng khối với HEAD bằng script, 13 bài vòng 2: mọi khối đổi chữ/đáp án/format đều +1 (tray 05 1→2, q4 nao-bo/03 1→2, q2 khung-long/02 1→2, explore 02/song-ho/04/ho-hap/04 +1 …); các khối còn lại chỉ đổi `image.brief`/`alt`/dòng `>`, version giữ đúng.

**Bảng L (vòng 1 → vòng 2)**
| Mã | Kết | Bằng chứng |
| --- | --- | --- |
| L1 nặng, `thoi-tiet/05` | **Đạt** | Thẻ `tray_hill_rain` đã gỡ (`05-sat-lo-dat-va-lu-quet.md:~299`); thay `tray_stream_rain` "Rain filling a stream" ở giỏ Lũ, phân bố 3·3·2; `q1_rain` giữ mưa trên đồi, không còn thẻ Chơi nào trùng đáp án q1. Ảnh chụp màn hình `sk169-w5-00-play`: 8 thẻ, ba giỏ, bong bóng đủ. Nhẹ: ảnh `tray_stream_rain` (đã mở) nước xám-ô-liu hẹp uốn giữa cỏ, có mưa và gợn tròn; thumbnail trên màn nhỏ giống con đường đất ướt hơn là suối (xem L8). |
| L2, `nao-bo/04` | **Đạt** (nhẹ) | Chu kỳ mới tai (xa, ô mốc) → mắt → ria (gần) → chân (`04-giac-quan-cua-con-vat.md:261–330`); không còn trùng chuỗi q4 bài 03; `done` "Far to near…" dạy ý riêng của bài. Màn `sk169-b4-00/02-play`: vòng thuận chiều kim đồng hồ, mũi tên đúng, bong bóng VI ba dòng vẫn vừa. Nhẹ (K10): Học nói cú nghe "tiny sounds", không nói tai mèo nghe xa, và không nói "xa → gần"; thứ tự mắt → ria suy từ nhãn "close", không do Học dạy. Chấp nhận vì thứ tự duy nhất và đoán được từ nhãn. |
| L3, `khung-long/02` q2 | **Đạt** (nhẹ) | Ví dụ một "chicken-sized, bus-sized, even longer than a bus" (`02-khung-long-la-gi.md:~203`), explore 1→2. Nhẹ (K10): chữ không gọi T. rex hay cổ dài; bé ghép "bus-sized" với T. rex nhờ hình ô Học và hint "picture with the bus and the hen". |
| L4, `song-ho/04` q4 | **Đạt** | Ví dụ hai "in the dry season, small pools stay and streams flow" dạy đáp án; `q4_dry` thay "water slowly going down" (sai rõ, hết trùng chữ "slowly"). Nhẹ (K10): đáp án đúng chép gần nguyên ví dụ hai nên dễ (DOK 2 sát nhớ lại). |
| L5, `dai-duong/02` q4 | **Đạt** (nhẹ) | Hỏi chiều ngược ("least salt when it dries") đáp án nước sông, khác q1; `q4_salty` thay "rain water". Nhẹ (K10): q5 liền sau ("Let river water dry up. A tiny bit of salt stays.", đáp án Đúng) gần như nhắc lại đáp án q4; nên đổi một trong hai. |
| L6a `da-va-dat/06` q5 | **Đạt** | "keep the big trees there" khác "plant grass" hơn một chữ; ảnh `q5_trees` cây già rễ lớn bám bờ, khác `q5_grass`; 3 đúng 2 sai. |
| L6b `khung-long/03` q3 | **Đạt** | EN đủ "of dinosaurs", hint bỏ "leave in rock", `q3_paintings` (tranh khủng long cổ dài) là lựa chọn sai có lý; màn `sk169-d3-03-quiz-q3` đúng ba thẻ ảnh. |
| L6c `thoi-tiet/02` q4 | **Đạt** | Hết "hot-day" trong câu hỏi; lý do loại tuyết nằm ở feedback; hail có ở ví dụ ba. |
| L6d `nao-bo/03` q4 | **Đạt** | `explanation_correct` có "so". |
| L6e `ho-hap/04` q5 | **Đạt** | Prompt chỉ còn "Follow the water through a fish."; ví dụ hai ô Mang "out the sides"; `q5_gills` (đã mở, xem ảnh): cá trắm sống nhìn nghiêng, nắp mang nâu sau mắt, miệng khép nhẹ; nằm sát đáy bể nên hơi giống cá mệt, nhưng đúng ý. |
| L6f `nuoc-doi-dang` 03/07 q5 | **Đạt** | 03 `q5_water` thay `q5_ice` ("it turns into water"), 07 `q5_steam` thay `q5_rock`; cả hai là lựa chọn sai có lý. Nhẹ về ảnh 07 (xem L8). |
| L6g `dai-duong/04` q5 | **KHÔNG đạt (lỗi, nội dung)** | Xem Lỗi 1. |
| L7 | **Nhận (pm)** | Số khớp: 14 / 30. |
| L8, ảnh | **Đạt** (còn 3 nhẹ) | Đã mở bằng mắt: `tray_river_high` (nay là sông nâu nhìn từ trên cao, hai bờ nâu, cây xanh; không còn giống hồ), `tray_stream_rain`, `arrange_eyes` (đầu mèo nhìn thẳng, mắt to sáng, trời tím, rõ), `arrange_whiskers` (mõm mèo + lá, rõ), `arrange_legs` (cả mèo bật lên, chân sau duỗi, đọc được là "nhảy"), `q4_dry` (bùn nứt, lau khô, không nước; cùng trời/mặt trời với `q4_pools`), `q5_trees`, `arrange_river_calm` (nước nông xanh xám trong lòng sông hẹp, khác rõ `tray_river_over` nâu phủ đồng), `arrange_carried` (sông uốn từ trên cao, bùn, đá; hết giống đường), `arrange_stones` (năm hòn tròn to, lớn hơn hẳn cát), `arrange_dug` (cùng đá xám lớp, xương nâu sẫm, tay cầm chổi), `tray_bare_hill` (đồi trọc nâu, gốc cây, rãnh xói, không tuyết), `q2_make` (bóng đèn dây tóc sáng rõ, nhiều bóng; gắn được với "tạo ra ánh sáng"), `q5_water` 03 và `q5_steam` 07, `q4_sea` (biển xanh trơn), `tray_river_over`. Chưa mở riêng: `q4_salty` (dùng lại `explore_salt_stays`, ảnh Biển Chết CC BY 2.0; chỉ đọc alt), `q3_paintings` (dùng lại `tray_long_neck`, đã thấy trong màn `d3-q3`). Giấy phép các ảnh Commons mới: CC0/PD (Asian Black Carp PD, Rock puddle CC0, Coffee steaming CC0, Glowing bulbs CC0), hình giấy cắt nội bộ không AI. |

**Lưới K ngắn** (Đ đạt · T trượt nhẹ · TN trượt nặng · ~ theo `validate`/ghi chú vòng 1, không đổi)
| Bài | K1–K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| thoi-tiet/05 (capstone) | ~Đ | Đ | Đ | Đ | Đ | TN 4>3 (có từ trước, nhận) | Đ | Đ |
| nao-bo/04 | ~Đ | T (tai nghe xa, "xa → gần" chưa dạy thẳng) | Đ | Đ | Đ | 4>3 chỉ vì `owl` (pm nhận 08/12) | Đ | Đ |
| khung-long/02 q2 + Học | ~Đ | T (T. rex, cổ dài chỉ qua hình) | Đ | Đ | Đ | 4 (có từ trước, nhận) | Đ | Đ |
| song-ho/04 q4 + Học | ~Đ | T (đáp án chép ví dụ hai) | Đ | Đ | Đ | 2 | Đ | Đ |
| dai-duong/02 q4 | ~Đ | T (q5 lộ q4) | Đ | Đ | Đ | 1 | Đ | Đ |
| dai-duong/04 q5 | ~Đ | Đ | Đ | Đ | Đ | 3 | Đ | Đ, nhưng **sự thật khoa học: xem Lỗi 1** |
| da-va-dat/06 q5 | ~Đ | Đ | Đ | Đ | Đ | 3 | Đ | Đ |
| khung-long/03 q3 | ~Đ | Đ | Đ | Đ | T nhẹ (`explanation_wrong` "Scientists learn from them" không có lý do) | 4 (có từ trước) | Đ | Đ |
| thoi-tiet/02 q4 | ~Đ | Đ | Đ | Đ | Đ | 3 | Đ | Đ |
| nao-bo/03 q4 | ~Đ | Đ | Đ | Đ | Đ | 1 | Đ | Đ |
| ho-hap/04 q5 + Học | ~Đ | Đ | Đ | Đ | Đ | 2 | Đ | Đ |
| nuoc-doi-dang/03, 07 q5 | ~Đ | Đ | Đ | Đ | Đ | 1 / 2 | Đ | Đ |
0 trượt nặng mới do vòng 2 (K14 giữ như số pm nhận). G1–G5 đạt.

Phân bố Đúng/Sai Quiz chủ đề `dai-duong` (q5/q6 đúng/sai): **Đúng 2 · Sai 9** sau đổi (02 q5, 07 q6 Đúng; 01 q5+q6, 02 q6, 03 q6, 04 q5+q6, 05 q6, 06 q6, 08 q6 Sai); trước vòng 2 là 3 · 8. Lệch nặng về "Sai" (82%), phần lớn do q6 "Na chưa đúng" có từ trước (7/8 bài), vòng 2 thêm một câu Sai nữa. Góp ý (xem Góp ý 1).

**Máy iPhone 16 (một lượt, không chạy lại).** Trước: `memory_pressure` free 23% (3835 pages free), đĩa trống 50 GiB; sau: free 34% (14 573 pages), đĩa trống 49 GiB. `bootstrap.sh` exit 0; `build-for-testing` exit 0 (27 s, TEST BUILD SUCCEEDED); `test-without-building` exit 0, 21:46 → 22:23 (37 phút), `** TEST SUCCEEDED **`. xcresult: **339 test, 339 pass, 0 fail, 0 skip**:
- `SK169DiscovererPlayVarietyUITests`: **6/6 pass** (`testPackRebuiltForSK169` 0,19 s; Brain 4 chu kỳ 104 s; Weather 4 trục 111 s; Weather 5 capstone giỏ 133 s; Rocks 11 hàng bốn 105 s; Dinosaurs 3 hàng ô mốc 105 s), 559 s.
- `SK117DiscovererPlayUITests` (18 test liệt kê): **18/18 pass**, 1 521 s.
- `LessonPlayerTests` (Swift Testing, 48 suite, gồm `KeyPointPicturesTests`, `OneBasketBubbleFitTests`, `PlayPackTests`, `ArrangePackTests`): **299/299 pass**, 17 s.
- `ContentKitTests/ContentPackTests`: **16/16 pass**, 53 s.
- Bong bóng `SK169 bubble`: 5 bài (`giac-quan-cua-con-vat`, `hoa-thach-ke-chuyen-khung-long`, `nuoc-tham-qua-dat-nao-nhanh-hon`, `lu-lut-va-han-han`, `sat-lo-dat-va-lu-quet`), mỗi bài ở start, sau bước sai, done, EN và VI: **`fit85=whole` 100%** (mọi dòng `second=true` whole). Ghi chú: bài `sat-lo-dat-va-lu-quet` ở start và done, dòng EN `first cut` (hiển thị 40 / cần 61 ký tự) rồi `fit85=whole`, tức bong bóng phải thu nhỏ mới vừa; dòng kết "whole" nên đạt, nhưng đây là bong bóng gần giới hạn nhất.
- `moves=1`: **không áp dụng**, 0 dòng trong log. Chuỗi `;moves=` chỉ do `ExplorerBatch.swift` (SK-165) ghi, lượt này không chạy test Explorer (lệnh trong "ios-dev vòng 1" nhắc grep này do chép chung); ghi "chưa kiểm, không thuộc lượt SK-169".
- Máy đã tắt khi `simctl shutdown` chạy (`Unable to shutdown device in current state: Shutdown`, xcodebuild tự tắt sau test; `simctl list` không còn máy Booted).
- Chưa kiểm: iPad, Android, VoiceOver thật, iPhone SE bề rộng nhỏ nhất (ghi chú hoạ sĩ "nhờ tester xem nhãn dài trên iPhone nhỏ nhất"), clip TTS có nghe được không (không nghe, chạy mute).

**Ảnh xcresult đã xem bằng mắt:** `sk169-b4-00-play`, `-02-play-done` (nao-bo/04: bốn ô vòng, ba thẻ ở khay, mũi tên đúng chiều, bong bóng hai ngôn ngữ vừa), `sk169-w5-00-play`, `-02-play-done` (ba giỏ Bão/Lũ/Sạt lở đất, tám thẻ 3·3·2, thẻ "Rain filling a stream" nhìn như đường đất ướt), `sk169-w4-00-play` (trục Quá ít nước / Quá nhiều nước, ô mốc "A river almost dry", ba thẻ sông phân biệt được), `sk169-w4-03-quiz-q4` (xếp ba hình từ núi tới sông, hình khác nhau rõ), `sk169-d3-00-play` (hàng bốn ô, ô mốc "Bones in mud", ba thẻ Turned to rock / Mud covers bones / Dug out of rock), `sk169-d3-03-quiz-q3` (ba thẻ FOSSILS/PAINTINGS/CAMERAS), `sk169-r11-00-play` (bốn thẻ Test it again / Guess first / Ask a question / Pour the same water, hình nhỏ nhưng phân biệt được).

**Feedback thẻ `da-va-dat/11` "bottles" vs hình phễu:** không gây nhầm nặng. Hình là nửa chai úp (phễu) đặt trên cốc, đúng bộ "Thí nghiệm chai" của ô Học; feedback "What do these two bottles make you wonder?" / "Is the same water going into both bottles?" dùng "bottles", còn `alt` bốn thẻ nay nói "funnels". Hai từ cho cùng một vật; bé lớp 3 thấy "nửa chai" nên nhận ra, `alt` là thứ trẻ không đọc. Góp ý đồng bộ chữ (Góp ý 4), không chặn.

**Lỗi**
1. **Lỗi (vừa, nội dung/khoa học), `dai-duong/04-ran-san-ho.md` q5 (~dòng 547–560), → content-editor E.** Câu "A reef can grow in cold, dark water." đáp án Sai không đúng khoa học nói chung: rạn san hô nước lạnh (ví dụ Lophelia, ngoài khơi Na Uy, Đại Tây Dương) mọc ở nước lạnh, tối, sâu. Bài chỉ dạy san hô tạo rạn gần mặt biển ấm, nắng; bé thông minh hay thầy cô tra cứu sẽ phản đối, và "Sai" ở đây dạy điều không đúng. Bước tái hiện: mở Quiz `ran-san-ho` q5, chọn "Đúng" → app báo sai. Mong đợi: câu đúng với mọi điều có thật. Thực tế: câu có phản ví dụ thật. Đề xuất: đổi thành "A shallow reef can grow in cold, dark water." hay "Reef corals near the shore need sunlight." (Đúng) giữ đáp án Đúng, hoặc nêu "In cold, dark water, a coral reef near the shore can grow" thì sai; hoặc giữ câu và thêm ngữ cảnh "near the shore". Content-editor đã tự ghi [CẦN KIỂM] NOAA; cần người có chuyên môn, nhưng tester kiểm nhanh tay thấy phản ví dụ. Nếu pm chọn nhận lỗi này thì ghi [CẦN KIỂM] còn mở trước khi publish. Đổi chữ = đổi clip + build lại gói (dev), không cần chạy lại cả lượt simulator, chỉ `validate` + TTS clip câu đó + `check-pack`.
2. **Nhẹ (ảnh), `thoi-tiet/05` `tray_stream_rain`, → designer.** Nước màu xám-ô-liu, dòng hẹp uốn cong thành dải; ở 1 thẻ nhỏ trên iPhone đọc thành "đường đất ướt có vũng" (màn `w5-00`), nhãn chữ "Rain filling a stream" kéo bé về đúng nghĩa nhưng ảnh không tự nói. Đề xuất nước nâu đục như `tray_river_high` (cùng bảng màu giỏ Lũ), lòng suối rộng hơn, hai bờ đất rõ.
3. **Nhẹ (ảnh), `nuoc-doi-dang/07` `q5_steam`, → designer.** Ảnh Commons "Coffee steaming in a mug" ngược sáng, hơi nước ánh cầu vồng trông như ngọn lửa hay khói, miệng cốc gần như không thấy (đã mở, 640×257); alt "hơi nước bốc lên từ cốc nóng" không khớp nhìn thấy. Là lựa chọn sai nên không chặn; đề xuất ảnh hơi bốc từ cốc/nồi rõ cốc.
4. **Nhẹ (ảnh/alt), `thoi-tiet/05` `tray_bare_hill`.** Đồi trọc là gò đất nâu tròn trơn; vẫn đọc là "đồi trọc" nhờ gốc cây và rãnh, nhưng ít giống sườn dốc; không chặn.

**Góp ý (không chặn)**
1. `dai-duong`: phân bố Đúng/Sai Quiz 2 · 9 lệch, nhất là q6 "Na chưa đúng" ở 7/8 bài (có từ trước, K11 "không để chữ tuyệt đối luôn báo trước"); nếu sửa Lỗi 1 thì chọn đáp án Đúng cho `04` q5 sẽ về 3 · 8 như trước.
2. `dai-duong/02` q4 và q5: gần lặp (cùng điều "nước sông khô còn rất ít muối"), nên đổi q5 hoặc q4 thành ý khác (ví dụ muối đi đâu khi sông chảy ra biển).
3. `khung-long/03` q3 `explanation_wrong` "Scientists learn from them." chưa có lý do (K13 nhẹ).
4. `da-va-dat/11` thẻ `arrange_*`: thống nhất "bottles" (feedback) với "funnels" (alt) hoặc đổi alt thành "half bottles".
5. `thoi-tiet/05` Chơi ở iPhone: bong bóng EN `first cut` ở start/done (40 / cần 61), chỉ vừa nhờ thu 85%; nếu muốn dư chỗ rút `start` hay `done` EN vài ký tự.

**Kết luận vòng 2: ĐẠT về chặn.** L1–L6 (trừ L6g) và L8 đạt, không còn lỗi chặn, 0 lỗi `validate`, 339/339 test máy pass (6/6 SK169, 18/18 SK117), `fit85=whole` 100%. **Còn lại: 1 lỗi vừa (Lỗi 1, `dai-duong/04` q5, → content-editor E; pm quyết sửa trước commit hay nhận kèm [CẦN KIỂM]), 3 lỗi nhẹ (2, 3, 4, → designer), 5 góp ý.** Nếu pm cho sửa Lỗi 1 thì cần dev chạy clip và build lại, rồi tester chỉ kiểm lại `validate` + test `ContentPackTests` (một lượt nhỏ, không cần chạy lại 24 UI test).

### dev vòng 3 (12/12)
Không commit, không publish thật, không chạy xcodebuild. Log ở `/private/tmp/claude-501/s/235946646309/scratchpad/S169c`.
- **Clip.** Re-import (exit 0), `ids` 0 id mới. EN chỉ `dai-duong`: **EN 2 clip mới** (34 286 → 34 288); một `run-vi.sh` cho `dai-duong`: **VI 2 clip mới** (34 124 → 34 126), **PID 61473**, `VIDONE`. Thiếu: EN 0, VI 0 (13 753 Spoken).
- **validate** toàn kho: exit 0, 0 lỗi.
- **Build 6 bước đều exit 0** (273 file): phẳng 47 s, `--split` 45 s, `publish --dry-run` 32 s (54 716 file, 504 097 051 byte, không upload), `check-pack` phẳng 4 984 s (máy chậm hơn mọi lần, kết quả đạt), `check-pack` remote 2 317 s, `check-bundle` 456 s; ảnh webp phẳng 5 745.
- **Hash:** phẳng `1ea206aa9ee3` → **`d4f35f35865d`**; tách `c90dfba4d3de` → **`947ad9db21c5`**.

### pm nghiệm thu (13/12)
**Đạt.** Đối chiếu từng tiêu chí:
- Mã cấp chủ đề Discoverer (HEAD → nay): `topic_play_repeat` 14 → 4 (`da-va-dat` 01–02, 04–05, 09–10; `be-mat` 01–02; đều có `>` lý do), `topic_play_variety` 2 → 0, `topic_last_not_capstone` 3 → 1 (`ho-hap`, nhận: 4 giỏ vượt luật 2–3), `topic_quiz_same_sequence` 20 → 0, `topic_format_unused` 5 → 0, `warmup_same_format` 7 → 0, `arrange_layout_mismatch` 4 → 3 (nhận). `topic_*` Explorer 34 + 6, Scientist 0: không tăng. Validate toàn kho 0 lỗi, 350 cảnh báo (HEAD 396).
- Dạng Chơi mới: `da-va-dat` 06 row, 08 axis, 11 row; `khung-long/03` row có mốc; `nao-bo/04` cycle theo tầm giác quan (capstone, tier 4); `thoi-tiet` 02 row, 04 axis, 05 ba giỏ capstone.
- Ảnh: 37 + ~10 ảnh Commons (CC0/PD/CC BY, ghi công) và ~25 hình giấy cắt style E; `images check` lệch khung 0, `image_small` 0, `same_as` chết/chuỗi 0, `twice_in_run` 62 = HEAD, `option_and_card` 46 = HEAD.
- TTS: vòng 1 EN 192 / VI 193 (run-vi PID 21631), vòng 2 EN 39 / VI 38 (PID 53077), vòng 3 EN 2 / VI 2 (PID 61473); 0 clip thiếu. Cờ VI 764 dòng cộng dồn (gồm cờ cũ từ cache), chưa phân loại → nợ nhỏ.
- Gói: phẳng `48828155575f` → `d4f35f35865d`, tách `b84197142694` → `947ad9db21c5`; sáu bước exit 0.
- iPhone 16 một lượt (gói `1ea206aa9ee3`): 339/339 pass; `SK169…` 6/6, `SK117` 18/18, `LessonPlayerTests` 299/299, `ContentPackTests` 16/16; bong bóng 5 bài `fit85=whole` 100%. Gói cuối `d4f35f35865d` chỉ khác một câu chữ (`dai-duong/04` q5 prompt + giải thích; đáp án, format, version giữ) — pm nhận bằng `check-pack`/`check-bundle` của dev vòng 3, không chạy simulator lần hai (luật một lượt mỗi ticket). `moves=1`: không áp dụng (chỉ test Explorer ghi).
- Tester vòng 2: L1–L6, L8 đạt; lỗi vừa `dai-duong/04` q5 (có rạn san hô nước sâu lạnh thật) phiên chính sửa thành "Reefs near the shore grow best in cold, dark water." (Sai), `[CẦN KIỂM]`.
- `[CẦN KIỂM]` mới: 24 dòng ở 16 bài, 9 chủ đề → `cho-duy.md` mục 9.

**Nợ nhỏ (không chặn) → A5:** ảnh `thoi-tiet/05` `tray_stream_rain` (trên thẻ nhỏ giống đường đất ướt), `tray_bare_hill` (gò tròn hơn là sườn dốc), `nuoc-doi-dang/07` `q5_steam` (ngược sáng); `dai-duong` Quiz Đúng 2 · Sai 9 (chủ yếu q6 "Na" có từ trước); `dai-duong/02` q4–q5 gần cùng ý; `khung-long/03` q3 `explanation_wrong` thiếu lý do; `da-va-dat/11` feedback "bottles" khi alt "funnels"; `nao-bo/04` Học chưa nói rõ "xa → gần"; `khung-long/02` T. rex/cổ dài nhận qua hình; `khung-long/02` `q2_*` thẻ vuông nền trắng; `lu-lut` `q4_rain` lọt đoạn sông; bong bóng `sat-lo` EN start/done vừa nhờ thu 85%; cờ VI chưa phân loại.
