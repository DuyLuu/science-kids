# SK-170 · Nợ nhỏ cuối A5: ảnh thẻ, câu Quiz lệch, cờ VI (A5g)

Trạng thái: done (13/12, pm nghiệm thu; commit: phiên chính điền) · Ngày: 2026-12-13 · Phụ trách: pm (bước 0, chốt) → content-editor ×3 (A, B, C; mỗi phiên ≤ 7 bài) ∥ designer → dev (pipeline + phân loại cờ VI) ∥ ios-dev (test) → tester · Tester: tester
Nguồn: `docs/autopilot.md` dòng A5 (đoạn "Thêm 12/12 SK-168 (nợ nhỏ nhận)", "Thêm 13/12 SK-169", phần "Còn giữ ở A5" về Explorer); [SK-169](SK-169-discoverer-play-variety.md) "tester vòng 2" (Lỗi 2–4, Góp ý 1–5) và "pm nghiệm thu" (Nợ nhỏ); [SK-168](SK-168-discoverer-debt-after-rewrite.md) tester (24 `multi_choice` một đáp án, 23 dùng câu chuẩn); [SK-164](SK-164-explorer-debt-after-review.md) (nợ Explorer nhận); `content/TEMPLATE.md`; `docs/learning-philosophy.md` mục 6 (K1–K16, 6.6 Explorer); `cho-duy.md` mục 8 (cờ VI).

## Mục tiêu
Bé Discoverer và Explorer không còn gặp ảnh thẻ khó nhận ra, câu Quiz lặp ý hay lệch về một phía Đúng/Sai, chữ lệch ảnh ở các bài SK-168, SK-169 để lại; và Duy có danh sách cờ VI ngắn, đã lọc, để nghe thay cho 764 dòng thô. Xong ticket này thì dòng A5 chỉ còn iPad và các mục đã nhận có lý do.

## Bối cảnh
- Sau SK-169 (`ddd18c8`) hết dòng A5a–A5f. Nợ còn lại là lẻ, không chặn, rải ở khoảng 17 bài; gom một ticket vì cùng kiểu (chữ nhỏ + ảnh thẻ), cùng một lượt pipeline và một lượt máy.
- Đã nhận, **không** làm lại ở đây: `topic_play_repeat` 4 (`da-va-dat` 01–02, 04–05, 09–10; `be-mat` 01–02), `topic_last_not_capstone` `ho-hap`, `arrange_layout_mismatch` 3 (`song-ho/06`, `cay-song` 04, 06), K14 `khung-long/04`, `da-va-dat/02`, `ho-hap/03`; Explorer `key_point_picture` 4, `tt/06` `option_and_card` (không có ảnh dọc CC đạt), `lon-len/03:192` K3, hai `fact` dặn an toàn #9.
- Việc chờ Duy (`cho-duy.md`): không đụng.

## Phạm vi

**0. Bước 0 (chỉ đọc, không sửa `content/`)**
- Phiên chính chạy "Lệnh bước 0" dưới, dán vào Thảo luận: tổng lỗi/cảnh báo `validate`, `images check` Discoverer + Explorer (lệch khung, `image_small`, `same_as`, `twice_in_run`, `option_and_card`), `file:dòng` của mọi khoá ảnh và câu trong bảng mục 1–2, câu `multi_choice` một đáp án không dùng câu chuẩn, đếm Đúng/Sai Quiz `dai-duong`.
- Mỗi phiên content-editor lập bảng đề xuất: bài · chỗ · cũ → mới · lý do (K mấy) · ảnh cần · có sinh clip không. designer lập bảng ảnh (khoá · vấn đề · hướng thay · nguồn dự kiến). pm chốt ở Quyết định trước vòng 1.

**1. Nội dung (content-editor)**

| Phiên | Bài | Việc |
| --- | --- | --- |
| A | `dai-duong` 01, 02, 03, 05, 06, 08 (chọn ≤ 4 bài để đổi) | (1) `02` q4 và q5 gần cùng ý ("nước sông khô còn rất ít muối"): đổi một câu sang ý khác của bài (ví dụ muối đi đâu khi sông ra biển), giữ format để không phá `topic_quiz_same_sequence`. (2) Cân Đúng/Sai Quiz cả chủ đề từ **Đúng 2 · Sai 9** về **Đúng ≥ 4**: đổi 2–3 câu q6 "Na chưa đúng" thành câu Na nói đúng (đáp án Đúng), theo K11 (không để chữ tuyệt đối báo trước đáp án). Không đụng `04` q5 (vừa sửa ở SK-169, `[CẦN KIỂM]` đang chờ) |
| B | `khung-long` 02, 03; `da-va-dat/11`; `nao-bo-va-giac-quan/04`; `thoi-tiet-va-thien-tai` 04, 05 | `khung-long/03` q3 `explanation_wrong` "Scientists learn from them." thêm lý do (K13); `khung-long/02` ô Học nói thẳng một câu về T. rex/cổ dài thay vì chỉ qua hình (tester vòng 2 chấm T); `da-va-dat/11` thống nhất "bottles" (feedback) với "funnels" (alt): chọn một từ cho cả bốn thẻ; `nao-bo/04` ô Học nói rõ "xa → gần" trước khi Chơi `cycle` dùng nó; `thoi-tiet/04` alt/brief `q4_rain` theo ảnh designer chọn; `thoi-tiet/05` rút lời mascot EN `start`/`done` để bong bóng vừa không cần thu 85%, alt/brief `tray_stream_rain`, `tray_bare_hill` theo ảnh mới |
| C | `nuoc-doi-dang` 01, 03, 04, 07; `anh-sang-bong-va-cau-vong/03`; `am-thanh-quanh-ta/06`; Explorer `cay-quanh-em/07` | `nuoc-doi-dang` `explore_three` alt bài 01/03/04 còn "lake" mà ảnh là sông Teno → sửa alt (hay đổi ảnh nếu designer thay), brief `07` `q5_steam`; `anh-sang/03` brief `q3_floor`; `am-thanh/06` `fact` tả đúng ảnh giấy cắt; Explorer `cay-quanh-em/07` q3 "hard and grey" quá lộ (viết lại lựa chọn, ngưỡng 6.6), `q4_lake`, `q4_old` lựa chọn yếu (thay theo ảnh designer) |
| (phiên nào chạm bài đó) | 1 câu `multi_choice` một đáp án không dùng "Pick the right answer or answers." (bước 0 chỉ ra) | Đổi về câu chuẩn; nếu bài thuộc phiên đã đủ 7 thì giao phiên còn chỗ |

**Luật soạn (giữ như SK-168, SK-169):** `id:` giữ; `version` HEAD + 1 khi đổi đáp án hay điều được hỏi, chỉ đổi lời thì `> version giữ (SK-170): …`; mỗi khối đổi có dòng `>`; không đổi format câu (không phá R3), không đổi Chơi; giải thích như cho học sinh lớp 5 (K1–K16), G1–G5; mỗi sự kiện hay so sánh mới một `> [CẦN KIỂM]`; trần `play_message_max_chars`, `age_words_en`.

**2. Ảnh (designer)**
- Thay hay cắt lại: `thoi-tiet/05` `tray_stream_rain` (nước nâu đục, lòng suối rộng, hai bờ rõ, cùng bảng màu `tray_river_high`), `tray_bare_hill` (sườn dốc trọc, không gò tròn); `nuoc-doi-dang/07` `q5_steam` (hơi bốc từ cốc/nồi thấy rõ miệng cốc, không ngược sáng); `anh-sang/03` `q3_floor` (quá sáng); `da-va-dat` `red_soil` (nhạt, loại đá gốc chưa rõ); `am-thanh/01` `q1_boulder` (giống `q1_lake`); `khung-long/02` thẻ `q2_*` vuông nền trắng (đồng bộ với thẻ khác của bài); `thoi-tiet/04` `q4_rain` (khung lọt đoạn sông); Explorer `cay-quanh-em/07` `q4_lake`, `q4_old` nếu content-editor C đổi lựa chọn.
- `explore_three` (`nuoc-doi-dang`): chọn giữ ảnh sông Teno (content-editor sửa alt) hay thay ảnh hồ; ghi ở Thảo luận cho C.
- Chỉ CC0/PD/CC BY hay giấy cắt style E; không AI, không Pinterest; credit đủ. Grep `same_as`, brief "Dùng lại hình" trước khi bỏ khoá (Discoverer mượn chéo chủ đề). Bàn giao bảng "khoá · ảnh · giấy phép · alt · chữ bé nghe nào tả ảnh".

**3. Dev**
- Đo `validate`, `ids`, `images check` Discoverer + Explorer (các chủ đề chạm), `terms --group discoverer` mặc định (không tăng).
- `tts` EN + VI cho chủ đề chạm: một bản `run-vi.sh` có PID; sau `run-en.sh` phải chạy `run-vi.sh` cho mọi chủ đề đã chạy EN (quy tắc SK-168); dự kiến `bao-ve-thien-nhien/06` không chạm.
- **Phân loại cờ VI cộng dồn (764 dòng, SK-169):** đọc `content/.audio/report-*-vi.json` (`status != reused` không bắt buộc; lấy mọi clip đang dùng trong gói có `check.flags` khác rỗng), chia ba nhóm: (k) kỹ thuật (`long_pause`, `cut_end`, thiếu lặng) → sinh lại bằng `--recheck`/biến thể seed, mục tiêu 0; (q) "cờ quen" máy nghe sai dấu đã gặp ở các lô trước (danh sách từ ở `cho-duy.md` mục 8: "ong/ông", "hươu/hưu", "giàu/dầu", "trầy", "rệp", "nhím", "hòn cuội", "chặng", "nhộng", "cành giâm", "thụ tinh", …; dev thêm từ quen mới nếu thấy) → gom theo từ, mỗi từ một dòng kèm số clip; (m) còn lại → danh sách nghe, mỗi dòng chủ đề · bài · chữ · máy nghe. Ghi `content/.build/tts/vi-asr-flags-sk170.md` (ngoài git) và dán số ba nhóm vào Thảo luận. Không đổi chữ bài nào vì cờ (chữ đổi là việc content-editor, chỉ khi Duy nghe thấy sai).
- `build` 6 bước (phẳng, `--split`, `publish --dry-run --out-dir content/.build/r2-dryrun`, `check-pack` phẳng, `check-pack` remote, `check-bundle`); hash trước → sau (trước: phẳng `d4f35f35865d`, tách `947ad9db21c5`).
- Không chạy `build`/`tts` khi ios-dev đang build hay tester đang test.

**4. App (ios-dev, chỉ test)**
- `SK170SmallDebtUITests` (hay mở rộng test sẵn có): `testPackRebuiltForSK170` đọc gói theo khoá syllabus, kiểm các câu đổi có `version` đúng, `multi_choice` một đáp án Discoverer 24/24 dùng câu chuẩn, Đúng/Sai Quiz `dai-duong` đúng số pm chốt, khoá ảnh mới có trong manifest. Chạy tới màn Chơi `thoi-tiet/05` EN, ghi bong bóng `fit85` không cần thu ở `start`/`done`.
- `build-for-testing` generic xanh trước khi giao tester.

**5. Tester**
- Chấm K1–K16 các câu đổi (lưới một dòng mỗi bài chạm) + G1–G5; Explorer theo ngưỡng 6.6. **Kèm nợ Explorer:** chấm đủ lưới 16 cột `noi-song-tren-trai-dat/04` và `co-the-cua-em/03` (SK-164 chỉ chấm K4, K8–K10, K12, K14), chỉ đọc, không cần máy.
- Mở bằng mắt mọi ảnh mới (`content/.images` hay webp trong gói), ghi bé nhận ra gì trên thẻ nhỏ.
- **Một lượt iPhone 16**, tắt tiếng (SK-113; UI test tự bật qua `SKApp.make()`; nếu có tool simulator thì sau boot bấm VOLUME_DOWN 20 lần, không tăng): `SK170…`, `SK169DiscovererPlayVarietyUITests` (các bài chạm: Weather 5, Brain 4, Rocks 11, Dinosaurs 3), `SK117DiscovererPlayUITests` chủ đề chạm, `LessonPlayerTests`, `ContentPackTests`, Explorer `cay-quanh-em/07` một bài tới Thưởng; ghi `memory_pressure`, đĩa trước/sau. Không iPhone 16 Pro, không iPad.

## Ngoài phạm vi
- iPad (animation `ac525b2`, SK-112 mục E): giữ A5, cần lượt máy iPad riêng.
- Mọi mục "đã nhận" ở Bối cảnh; đổi dạng Chơi, đổi format, thêm/bớt bài.
- Nghe clip VI thật, đọc `[CẦN KIỂM]` chuyên môn: Duy (`cho-duy.md` mục 8, 9). "Cô-xta" `bao-ve/06` có thể đọc kiểu Anh: dev chỉ đưa vào nhóm (m) nếu có cờ, không tự đổi.
- P0 SK-091, SK-093, SK-094 và P4 SK-083, SK-056/055, SK-020 kỹ thuật, SK-019: ticket riêng, xếp sau (xem Quyết định 3).

## Tiêu chí nghiệm thu
**Bước 0**
- [x] Thảo luận có số máy trước (phiên chính dán), bảng đề xuất A, B, C và bảng ảnh designer; pm chốt từng dòng ở Quyết định trước vòng 1.

**Nội dung**
- [x] `dai-duong/02` q4 và q5 hỏi hai ý khác nhau (tester đọc); format câu giữ.
- [x] Quiz `dai-duong` Đúng/Sai: Đúng ≥ 4 trên tổng câu `true_false` của chủ đề (tester đếm, dán bảng bài × câu × đáp án); mỗi câu đổi đạt K11. (Đúng 5 · Sai 6.)
- [x] `khung-long/03` q3 `explanation_wrong` có "vì/nên" hay lý do tương đương; `khung-long/02` Học có một câu nêu T. rex hay khủng long cổ dài; `nao-bo/04` Học nêu "xa → gần"; `da-va-dat/11` bốn thẻ và feedback cùng một từ cho vật đựng; `am-thanh/06` `fact` tả đúng ảnh.
- [x] `nuoc-doi-dang` `explore_three`: alt EN/VI bài 01, 03, 04 khớp ảnh (không còn "lake" nếu ảnh là sông).
- [x] Explorer `cay-quanh-em/07` q3 không còn lựa chọn lộ đáp án; `q4_lake`, `q4_old` thay hay pm nhận có lý do. (Hai khoá nằm ở `nui-song-va-bien/04`, `lon-len/01`; designer giữ ảnh có lý do, pm nhận.)
- [x] `multi_choice` một đáp án Discoverer: 24/24 dùng "Pick the right answer or answers." (test app in số). (Số thật 23/23; số 24 của ticket lệch từ SK-168.)
- [x] `version` HEAD + 1 đúng ở khối đổi đáp án/điều được hỏi (tester so `git diff` HEAD); mọi khối đổi có dòng `>`.
- [x] Tester: 0 trượt nặng K1–K16 ở bài chạm; lưới 16 cột `noi/04`, `ct/03` có trong Thảo luận.

**Ảnh**
- [x] Mỗi khoá ở bảng mục 2 thay, cắt lại, hay pm nhận có lý do; tester xem bằng mắt ảnh mới trên thẻ nhỏ và ghi bé nhận ra đúng vật. (`q1_boulder`, `q4_lake`, `q4_old` giữ, pm nhận; `tray_stream_rain` vẽ lại vòng 2, xem pm nghiệm thu.)
- [x] Chỉ CC0/PD/CC BY hay giấy cắt style E, credit đủ, không AI; `images check` các chủ đề chạm: lệch khung 0, `image_small` không tăng, `same_as` chết/chuỗi 0, `twice_in_run` và `option_and_card` không tăng.

**Máy, pipeline**
- [x] `validate` toàn kho 0 lỗi, tổng cảnh báo ≤ số trước (350 ở SK-169); `topic_*` các nhóm không tăng; `terms --group discoverer` mặc định không tăng. (351: +1 `closely` dời sang `da-va-dat/02`, pm nhận 13/12.)
- [x] Một bản `run-vi.sh` có PID; số clip mới EN/VI; 0 clip thiếu; sáu bước build exit 0; hash gói trước → sau.
- [x] Cờ VI: file `vi-asr-flags-sk170.md` có ba nhóm (k)/(q)/(m) với số; nhóm (k) = 0 sau sinh lại (hay liệt kê clip còn lại kèm lý do); pm thay số "764 chưa phân loại" ở `cho-duy.md` mục 8 bằng số nhóm (m) và danh sách từ (q). ((k) còn 2 clip có lý do, chuyển `cho-duy.md` mục 8.)
- [x] iPhone 16 một lượt, tắt tiếng: `SK170…` xanh, các bài SK169/SK117 chạm xanh, `LessonPlayerTests`, `ContentPackTests` xanh; bong bóng `thoi-tiet/05` EN `start`/`done` vừa không cần thu (hay ghi số còn thiếu); Explorer `cay-quanh-em/07` chơi tới Thưởng.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [ ] Commit một lần, message có `SK-170`; không push. (Phiên chính commit.) pm cập nhật `autopilot.md` (A5g, dòng A5 chỉ còn iPad + mục đã nhận), `progress-<ngày>.md`: đã làm 13/12.

## Phụ thuộc
- SK-169 đã commit (`ddd18c8`, chốt `16ccaaa`): số trước đo trên HEAD hiện tại.
- Một simulator iPhone 16; không `build`/`tts` khi đang build/test.
- Ảnh designer xong trước khi C chốt alt `explore_three`, `cay-quanh-em/07` và B chốt alt `thoi-tiet` 04, 05.

## Lệnh bước 0 (phiên chính chạy, dán vào Thảo luận)
pm không có Bash. Phiên chính chạy khi không có `xcodebuild`/`content-cli build`/`tts` nào đang chạy:

```sh
S=/private/tmp/claude-501/s/235946646309/scratchpad/S170 && mkdir -p "$S"
R=/Users/buiduyluu/Documents/personal/science-kids
cd "$R/tools/content-cli"
npm run -s validate -- ../../content --min-app-version 0.4.0 --key-points > "$S/validate-before.txt" 2>&1; echo "exit $?"
tail -n 5 "$S/validate-before.txt"
grep -oE 'topic_[a-z_]+|warmup_same_format|arrange_layout_mismatch' "$S/validate-before.txt" | sort | uniq -c
# ảnh: các chủ đề chạm
for t in discoverer/thoi-tiet-va-thien-tai discoverer/nuoc-doi-dang discoverer/anh-sang-bong-va-cau-vong discoverer/da-va-dat discoverer/am-thanh-quanh-ta discoverer/khung-long explorer/cay-quanh-em; do
  echo "== $t"; npm run -s images -- check "../../content/images/$t/" 2>&1 | tail -n 8
done > "$S/images-before.txt"
# vị trí khoá ảnh và câu cần sửa
cd "$R/content"
grep -rnE '\b(tray_stream_rain|tray_bare_hill|q5_steam|q3_floor|red_soil|q1_boulder|q4_rain|explore_three|q4_lake|q4_old)\b' discoverer explorer > "$S/keys.txt"
grep -rnE '^#+ *q2_|q2_[a-z_]+' discoverer/khung-long/02-*.md | head -40 >> "$S/keys.txt"
grep -rn 'bottles\|funnels' discoverer/da-va-dat/11-*.md >> "$S/keys.txt"
# multi_choice một đáp án không dùng câu chuẩn: liệt kê instruction của mọi multi_choice Discoverer, tìm câu khác
grep -rn -A12 'format: multi_choice' discoverer | grep -E 'instruction\.en' | grep -v 'Pick the right answer or answers\.' > "$S/mc-instruction.txt"
# Đúng/Sai Quiz dai-duong: mỗi true_false và đáp án
grep -n -A14 'format: true_false' discoverer/dai-duong/0*.md | grep -E 'format: true_false|answer:|correct:' > "$S/dai-duong-tf.txt"
wc -l "$S"/*.txt
```
Dán vào Thảo luận: dòng `exit`, tổng lỗi/cảnh báo, bảng `uniq -c`, `images-before.txt`, `keys.txt`, `mc-instruction.txt`, `dai-duong-tf.txt`. Nếu cú pháp khối trong `.md` khác (ví dụ đáp án `true_false` ghi bằng trường khác), sửa grep theo `content/TEMPLATE.md` mục mẫu `true_false`/`multi_choice` và ghi lệnh đã dùng. `mc-instruction.txt` có thể liệt kê cả câu nhiều đáp án dùng "Pick all the right answers." (đúng); chỉ câu một đáp án mới cần đổi — đối chiếu với log SK-168 (`24 with one right answer`).

## Phân công và nhịp
1. Phiên chính: Lệnh bước 0 → dán Thảo luận.
2. Song song: content-editor A, B, C (bảng đề xuất, chưa sửa) ∥ designer (bảng ảnh) ∥ dev phân loại cờ VI (chỉ đọc báo cáo, chưa sinh lại).
3. pm chốt Quyết định → content-editor A, B, C sửa ∥ designer ảnh → dev `ids`, `validate`, `images check`, sinh lại nhóm (k), `tts` EN + VI, build 6 bước.
4. ios-dev viết `SK170…`, `build-for-testing` xanh → tester chấm chữ + ảnh + một lượt iPhone 16 (mute).
5. Đạt → commit một lần `SK-170 …`; lỗi → về agent phụ trách, tối đa 3 vòng, quá thì `cho-duy.md`.

## Quyết định đã ghi
1. (pm 13/12) Chọn gom nợ nhỏ A5 sau SK-168/169 làm việc kế thay vì P4: A5 là bảng "Ưu tiên sau đích" đang chạy, nợ này chạm thẳng chữ bé nghe và ảnh bé nhìn, còn vừa một ticket (~17 bài, 3 phiên ≤ 7 bài). Xong thì A5 chỉ còn iPad và mục đã nhận.
2. (pm 13/12) Kèm phân loại cờ VI vì nó rút ngắn việc của Duy (764 dòng thô → danh sách nghe đã lọc) mà không cần Duy quyết gì; không đổi chữ bài nào vì cờ.
3. (pm 13/12) Thứ tự sau SK-170: P0 còn todo từ 01/12 trước P4: SK-091 (phát clip không làm đứng app; ios-dev, chỉ `AudioUITests` + unit AudioKit) → SK-094 (ghi công tác giả ảnh ghép CC BY; tester kiểm trước) → SK-093 (chữ khung theo chế độ học) → P4: SK-083 (4 câu mục 8 pm chốt), SK-056 → SK-055, SK-020 phần kỹ thuật, SK-019.
4. (pm 13/12) P4 dòng 30, 32 pm rà và đóng ngay trong lượt mở ticket này (không cần máy): SK-024 done, SK-043 done, SK-044 done, SK-057 done (thay thế), SK-034 "agent xong, chờ Duy" (VoiceOver, Giảm chuyển động máy thật). Lý do ghi ở dòng Trạng thái từng ticket.

## Câu hỏi còn mở
- (→ designer, content-editor C) `explore_three` `nuoc-doi-dang`: giữ ảnh sông Teno và sửa alt, hay thay ảnh có hồ? pm nghiêng giữ ảnh, sửa alt (rẻ, không đổi clip nếu alt không đọc to).
- (→ content-editor A) Đổi q6 "Na chưa đúng" thành "Na đúng" có làm lộ đáp án không (bé quen q6 luôn Sai)? Nếu có, xét đổi q5 thay q6.
- (→ dev) Danh sách "cờ quen" lấy từ `cho-duy.md` mục 8 đủ chưa; từ quen mới thêm vào đâu để lô sau dùng lại (đề xuất `tools/content-cli/tts-vi/known-asr-misses.txt`, trong git).

## Thảo luận

### phiên chính bước 0 (13/12)
HEAD `16ccaaa`. Validate toàn kho exit 0: **0 lỗi, 350 cảnh báo**. Mã cấp chủ đề (cả ba nhóm): `topic_play_repeat` 38 (Explorer 34 + Discoverer 4 đã nhận), `topic_play_variety` 6 (Explorer), `topic_last_not_capstone` 1 (`ho-hap`, nhận), `arrange_layout_mismatch` 3 (nhận).
`images check` (lệch khung · image_small · reused = places/option_card/twice · same_as chết/chuỗi):
| Thư mục | Số |
| --- | --- |
| `thoi-tiet-va-thien-tai` | 0 · 0 · 5 = 3/0/2 · 0/0 |
| `nuoc-doi-dang` | 0 · 0 · 0 · 0/0 |
| `anh-sang-bong-va-cau-vong` | 0 · 0 · 0 · 0/0 |
| `da-va-dat` | 0 · 0 · 14 = 7/3/4 · 0/0 |
| `am-thanh-quanh-ta` | 0 · 0 · 0 · 0/0 |
| `khung-long` | 0 · 0 · 7 = 2/0/5 · 0/0 |
| Explorer `cay-quanh-em` | 0 · 0 · 19 = 19/0/0 · 0/0 |
`multi_choice` Discoverer: 84 câu có `instruction.en` khác "Pick the right answer or answers." — cả 84 đều là "Pick all the right answers." (câu nhiều đáp án, đúng); `multi_choice_single_correct` trong validate = 0 → **không còn câu một đáp án lệch câu chuẩn** (mục này coi như xong ở bước 0; ios-dev vẫn kiểm trong `testPackRebuiltForSK170`).
`dai-duong` Đúng/Sai: grep `answer:` của khối `true_false` lẫn cả Khởi động, nên không tách được Quiz; phiên A đếm tay theo từng bài (Quiz tester vòng 2 SK-169 đếm Đúng 2 · Sai 9).
Vị trí khoá ảnh và `bottles`/`funnels`: `scratchpad/S170/keys.txt` (115 dòng). File: `validate-before.txt`, `images-before.txt`, `keys.txt`, `mc-instruction.txt`, `dai-duong-tf.txt` trong `/private/tmp/claude-501/s/235946646309/scratchpad/S170`.

### content-editor C vòng 1 (13/12)
Chưa chạy `validate`/`ids`/`tts` (không có Bash). Đường dẫn dưới tính từ `content/`.

**Chữ (`explore_three`, quyết định giữ ảnh sông Teno, sửa alt)**
- `discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md:242-243`: alt EN/VI "cold lake / mặt hồ lạnh" → "cold river / mặt sông lạnh". `version` giữ. Không sinh clip.
- `.../03-bang-tan-nuoc-dong-bang.md:264-265`: ô `explore_same` alt, cũ → mới như trên. `version` giữ.
- `.../03-...md:358-366`: thẻ Chơi `tray_spring_ice` nhãn "Spring lake ice / Băng hồ mùa xuân" → "Spring river ice / Băng sông mùa xuân"; `feedback` "What happens to lake ice? / Băng trên hồ sẽ thế nào?" → "river ice / Băng trên sông"; alt như trên; brief "trên hồ" → "trên sông"; ghi chú tại `:769` đồng bộ. Đáp án giỏ không đổi, `version` giữ. **Cần clip EN + VI mới** cho nhãn và `feedback` của thẻ (khớp thẻ bài 04 "Melting river ice").
- `.../03-...md:643-644`: alt câu hình `explore_three` (q6 Na), cũ → mới như trên. `version` giữ.
- `.../04-nong-len-lanh-di.md:59-60`: alt hình câu w1, cũ → mới như trên. `version` giữ. (Thẻ `arrange_lake_thaw` `:347-354` đã ghi "river" từ trước, không đổi.)
- Khoá ảnh: không đổi; `explore_three` giữ ảnh cũ. Chưa kiểm được nhãn "melting lake ice" ở JSON ảnh `bang-o-hai-cuc` dòng ~235 (ghi chú SK-168 `07:412`) cho designer.

**Brief ảnh (không đổi chữ đọc)**
- `.../07-bang-o-hai-cuc-va-tren-nui-cao.md:609`: `q5.q5_steam` brief rõ hơn: thấy miệng cốc/bát/nồi và làn hơi, nền tối hay trung tính, không ngược sáng; cho phép giấy cắt style E nếu không có ảnh CC đạt. Khoá ảnh cần designer: `q5.q5_steam`. alt giữ; designer sửa alt nếu ảnh mới khác "hot mug". `version` giữ.
- `anh-sang-bong-va-cau-vong/03-anh-sang-di-theo-duong-thang.md:427`: `q3.q3_floor` brief: tối mờ thật, không cháy sáng, không mảng trời chói. Khoá cần designer: `q3.q3_floor`. `version` giữ.

**`fact`**
- `discoverer/am-thanh-quanh-ta/06-doi-va-ca-heo-nhin-bang-am-thanh.md:138-139` (ô `explore_echo`): "A shout in a big, empty room can come back. / Tiếng hét trong căn phòng lớn, trống trải có thể vọng lại." → "A bat's click hits a wall and comes back. / Tiếng lách cách của dơi chạm vào vách rồi dội lại." (khớp ảnh giấy cắt dơi và vách đá, 9 từ EN). `version` giữ. Cần clip EN + VI `fact`. Thêm `> [CẦN KIỂM]` (`:142`).

**Explorer `cay-quanh-em/07`**
- `explorer/cay-quanh-em/07-hoa-nhieu-mau-nhieu-hinh.md` q3 (`:415-436`): "These petals are hard and grey." → "These petals are soft and yellow." (VI: "mềm và màu vàng"); đáp án vẫn Sai; nửa đúng (soft) nửa sai (yellow), bé phải nhìn màu ảnh. `explanation_correct` → "These petals are pink and white, not yellow."; `explanation_wrong` → "This is false. These petals are pink and white."; hint, `feedback_true`, ảnh không đổi. **`version` 2 → 3** (đổi điều được hỏi). Cần clip EN + VI cho `prompt`, hai `explanation`. `explorer/cay-quanh-em/_topic.md:409` (vùng chung, tôi không sửa) còn ghi câu cũ "hard and grey": pm cập nhật.
- **Sai lệch ticket:** `q4_lake` và `q4_old` không nằm ở `cay-quanh-em/07`; chúng ở `explorer/nui-song-va-bien/04-song-va-ho.md:438` (`q4_lake`, xếp ao-hồ-biển) và `explorer/lon-len/01-vat-song-nao-cung-co-vong-doi.md:420` (`q4_old`, chó già, `order_sequence`). Ngoài danh sách file được giao nên **không sửa**. Q4 của `cay-quanh-em/07` có ba lựa chọn phượng, sen, hướng dương, không thấy yếu. → pm xác nhận ý ticket muốn bài nào; nếu cần, giao thêm hai bài kia.

**Cần dev/designer:** `ids` (không có id mới), `tts` EN+VI cho: `nuoc-doi-dang/03` thẻ `tray_spring_ice` (nhãn, feedback), `am-thanh/06` `fact` `explore_echo`, `cay-quanh-em/07` q3 (prompt, hai explanation). Ảnh: `q5.q5_steam`, `q3.q3_floor`.
**`[CẦN KIỂM]` mới:** 1 (`am-thanh/06:142`, dơi: tiếng kêu dội lại từ vật cứng).
**Không làm:** `multi_choice` lệch câu chuẩn (0 câu theo bước 0).

### dev bước 1 (13/12)
Chỉ phân loại, chưa chạy `tts`/`build`/xcodebuild, không đổi chữ. Báo cáo đầy đủ: `content/.build/tts/vi-asr-flags-sk170.md` (ngoài git; script `scratchpad/S170/c2.py`, `c3.py`, `w.py`).
- Đầu vào: 764 dòng cờ ở `S169/vi` (1.602 dòng cộng ba thư mục `S169`, `S169b`, `S169c`; `S169b` lặp gần hệt `S169`). Gom theo chuỗi chữ: **747 clip duy nhất**. Log chỉ có chữ + hai lượt ASR, không có tên file clip.
- Phân nhóm tự động theo so khớp từng từ giữa chữ gốc và hai lượt máy nghe: **(k) 3 · (q) 566 · (m) 178**.
- (k) kỹ thuật, sinh lại ở bước TTS (3): "mây" (ASR rỗng, clip rất ngắn) · "Họ theo dõi sườn đồi, núi lửa để báo trước." (ASR rỗng) · "Đá rất nóng thì tan chảy. Dung nham nguội đi thành đá rắn." (ngắt quá 0,8 s, `dai-duong`). Cờ duy nhất không phải "sai chữ/sai thanh" là cờ ngắt này; không có cờ lặng, cắt hay lệch độ dài khác.
- (q) cờ quen, top (chữ → máy nghe · số clip): ong → ông 64 · vồng → vòng 27 · li → ly 25 · cuội → cụi 22 · Mê-ri → "mary" 21 · vảy → vẫy 20 · đọng → động 20 · muỗi → mũi 18 · sóng → sống 18 · nhím → nhiếm 14 · trong → trông/trồng 19 · hươu → hưu 16 · diều → dìu 10 · hoá → hóa 10 · ễnh → ảnh 9 · rệp → rẹp 9 · vì → vị 9.
- (m) cần người nghe 178 clip, xếp theo chủ đề ở file báo cáo. Cặp hay gặp nhưng mới 2 lần: họng/hồng, loé/lé, trầm/chầm, trơ/chơ, ghềnh/gền, sưởi/sử, sét/xét, cuội/cùi, "thằn lằn"/"thằng làng", chong chóng/trong trống.
- Trả lời câu hỏi mở (→ dev): danh sách cờ quen ở `cho-duy.md` mục 8 chưa đủ cho lô này (cặp lặp nhiều nhất là ong/ông, vồng/vòng, li/ly, cuội/cụi, vảy/vẫy, đọng/động). Đề xuất lô sau dùng lại: tôi sẽ lưu cặp quen thành `tools/content-cli/tts-vi/known-asr-misses.txt` ở bước TTS (chưa tạo ở bước 1 vì chưa có lệnh nào đọc file đó; ngoài ra nhóm q có thể lẫn clip phát âm sai thật, nên Duy nghe lấy mẫu).

### content-editor B vòng 1 (13/12)
Sáu bài, đường dẫn dưới `content/discoverer/`. Không đổi Chơi (thứ tự, đáp án, `id`), không đổi format. Mọi chỗ đổi có dòng `>` ngay dưới khối.

| Bài | Chỗ (`file:dòng`) | Cũ → mới | `version` | Clip cần sinh lại |
| --- | --- | --- | --- | --- |
| `khung-long/02` | `02-khung-long-la-gi.md:203-204` (ô Học `explore_kinds`, ví dụ một) | "chicken-sized, bus-sized, even longer than a bus" → "chicken-sized, T. rex bus-sized, long-necked ones even longer" (8 từ); VI "nhỏ cỡ con gà, khủng long bạo chúa to cỡ xe buýt, loài cổ dài còn dài hơn" | `explore` 2 → 3 | EN + VI ví dụ một |
| `khung-long/03` | `03-hoa-thach-ke-chuyen-khung-long.md:459-460` (q3 `explanation_wrong`) | "Scientists learn from them." → "Fossils show how dinosaurs looked, so scientists study them." (9 từ, có "so", K13); VI thêm "cho biết khủng long trông ra sao, nên" | giữ (SK-170) | EN + VI `explanation_wrong` q3 |
| `da-va-dat/11` | `11-nuoc-tham-qua-dat-nao-nhanh-hon.md:246-247, 257-258, 266-267, 275-276` (alt bốn thẻ `arrange_*`) | chọn **"bottles" · "chai"** cho cả bốn thẻ: "soil funnels" → "soil bottles", "sets of funnels" → "sets of bottles" (VI "phễu" → "chai"); nhãn và `feedback` đã là "bottles", giữ | giữ (SK-170) | alt không đọc to (nếu pipeline sinh clip alt thì sinh lại) |
| `nao-bo/04` | `04-giac-quan-cua-con-vat.md:177-178` (ô Học `explore_like_you`, ví dụ hai) | "but some senses are much sharper" → "ears hear far, eyes see nearer, whiskers feel closest" (9 từ, đúng thứ tự tai → mắt → ria của Chơi `cycle`); VI "tai nghe được xa, mắt nhìn gần hơn, ria cảm nhận gần nhất" | `explore` 1 → 2 | EN + VI ví dụ hai |
| `thoi-tiet/04` | `04-lu-lut-va-han-han.md:549-550` (q4 thẻ `q4_rain`) | alt "Rain on the mountains" → "Dark clouds and rain over mountains" (VI "Mây đen và mưa trên dãy núi"); thêm dòng `>`: designer cắt lại khung, không lọt đoạn sông | giữ (SK-170) | không (alt) |
| `thoi-tiet/05` | `05-sat-lo-dat-va-lu-quet.md:278, 280` (Chơi `tray` `messages`) | `start` EN "Look closely at each clue. Which event does it show?" (52 ký tự) → "Which event does each clue show?" (32); `done` EN "Great! You can tell typhoons, floods and landslides apart." (58) → "Great! You can tell them apart." (31); VI giữ | giữ (SK-170) | EN `start`, `done` |
| `thoi-tiet/05` | `05-sat-lo-dat-va-lu-quet.md:320-321` (`tray_stream_rain` alt) | "Rain falling on a swollen brown stream" → "Rain falling on a wide, muddy stream" (VI "…con suối rộng nước nâu đục") | giữ | không (alt) |
| `thoi-tiet/05` | `05-sat-lo-dat-va-lu-quet.md:333-334` (`tray_bare_hill` alt) | "A bare hillside with no trees" → "A steep, bare hillside with no trees" (VI "Sườn đồi dốc trọc, không có cây") | giữ | không (alt) |

Ghi chú cho pm, designer, tester:
- (→ designer) Ba alt (`q4_rain`, `tray_stream_rain`, `tray_bare_hill`) viết theo brief và bảng ảnh trong ticket, **chưa thấy ảnh cuối cùng**. Đối chiếu khi ảnh xong; sai thì sửa alt, không sửa nhãn. `q4_rain`: cắt khung chỉ núi, mây đen, mưa (không dòng sông ở mép phải).
- (→ pm) `thoi-tiet/05` bong bóng: ticket chỉ nói EN; tôi rút EN `start` và `done` (cả hai, vì không biết bản ghi `first cut` thuộc câu nào). VI để nguyên; nếu ios-dev đo VI còn `fit85=cut`, đề xuất VI ở dòng `>` ngay dưới `messages`.
- (→ pm) `da-va-dat/11`: chọn "bottles" (không "funnels") vì ô Học, Quiz đều gọi là chai và bé chưa gặp "funnel" ở đâu trong bài; hình vẫn là nửa chai úp, không cần đổi ảnh.
- `[CẦN KIỂM]` mới (1): `nao-bo/04` tầm giác quan mèo xếp xa → gần (tai, mắt lúc chạng vạng, ria) là giản lược cho trẻ 7–9 tuổi (dòng `>` ở bài). Các chỗ khác không thêm sự kiện mới: `khung-long/02` dùng số đo đã có `[CẦN KIỂM]` sẵn; `khung-long/03` lặp ý của `explanation_correct`.
- Tự chấm K1–K16 chỗ đổi: một ý một câu, ≤ 10 từ (đếm tay), từ quen (T. rex đã có ở hình và thẻ Chơi; "nearer", "closest" là từ thường), không phủ định kép, không ẩn dụ; K13 q3 có "so"; K10 mọi chữ mới đã được dạy hoặc đứng ở Học. Không trượt nặng.
- Chưa chạy `validate`/`ids`/`terms` (không có lệnh trong phiên này): dev chạy; `terms --group discoverer` có thể tăng 0–2 từ ("nearer", "closest" ở `nao-bo/04`).

### content-editor A vòng 1 (13/12)
Bốn bài đổi: `dai-duong` 01, 02, 04, 06 (đường dẫn dưới `content/discoverer/dai-duong/`). Không đụng Khởi động, Chơi, `04` q5, format câu. Không có Bash: đếm tay, phiên chính validate.

Đúng/Sai **chỉ Quiz** (đếm `format: true_false` sau `## Quiz`; Khởi động bỏ):
| Bài | Trước | Sau |
| --- | --- | --- |
| 01 | q5 Sai · q6 Sai | q5 Sai · q6 **Đúng** |
| 02 | q5 Đúng · q6 Sai | q5 Đúng (đổi ý) · q6 Sai |
| 03 | q6 Sai | q6 Sai |
| 04 | q5 Sai · q6 Sai | q5 Sai · q6 **Đúng** |
| 05 | q6 Sai | q6 Sai |
| 06 | q6 Sai | q6 **Đúng** |
| 07 | q6 Đúng | q6 Đúng |
| 08 | q6 Sai | q6 Sai |
| Tổng | **Đúng 2 · Sai 9** (khớp số tester) | **Đúng 5 · Sai 6** (11 câu) |

Chỗ sửa (`file:dòng`, dòng của khối, sau sửa):
- `02-vi-sao-nuoc-bien-man.md:548-566` (q5, `version` 1 → 2, đáp án giữ Đúng): "Let river water dry up. A tiny bit of salt stays." → "A river flows into the sea. The salt it carries stays there." (6 và 7 từ). Nay q4 hỏi lượng muối khi nước khô, q5 hỏi muối đi đâu (ý chính ba, ô Muối ở lại). `hint`, hai `explanation`, `feedback_false` viết lại; hình `tray_river` giữ. `[CẦN KIỂM]` mới: muối sông mang ra một phần lắng xuống đáy, một phần ở trong nước; chữ cho trẻ chỉ nói "ở lại trong biển".
- `01-day-bien-co-gi.md:593-` (q6, 1 → 2, Sai → Đúng): Na "Near the beach, the floor is flat sand. Far out, it has mountains." (8 và 5 từ); `feedback_true` → `feedback_false`; `explanation_correct` "Na is right. Near land it is flat. Far out, it has mountains and trenches."
- `04-ran-san-ho.md:566-` (q6, 1 → 2, Sai → Đúng): Na "Coral stays in one place and has branches. But it is made of tiny animals." (8 và 8 từ); `feedback_true` → `feedback_false` (cùng chữ); `explanation_correct` thêm "Na is right."
- `06-ca-voi-va-rua-bien-di-xa.md:567-` (q6, 1 → 2, Sai → Đúng): Na "I saw a sea turtle on the beach. Mothers come ashore to lay eggs." (8 và 6 từ); `feedback_true` → `feedback_false`; `explanation_correct` thêm "Na is right." (ba câu ≤ 10 từ).
- `_topic.md:458-492`: bảng Đáp án Đúng/Sai (4 dòng đổi; sửa luôn dòng q5 bài 4 đã lỗi thời, nay Sai đúng như file bài), ba dòng key ở bảng bài (dòng 40, 67, 86) và dòng tổng SK-170.

Trả lời câu hỏi mở (→ pm): đổi q6 thành "Na đúng" **không lộ đáp án** vì K11: lời Na dùng "near/far", "but", không "must", "all", "so"; vế đầu là điều bé thấy, vế sau là điều bài dạy, nên bé còn giữ ý sai (đáy biển phẳng, san hô là cây, rùa sống trên bãi) sẽ cho là Na nói quá và chọn "Na chưa đúng", rồi gặp `feedback_false`. Chỉ 3 bài/8 đổi nên vẫn còn 3 câu q6 "Na chưa đúng" (03, 05, 08) và 02: bé không đoán được theo vị trí. Chưa cần đổi q5 thay q6.

Ghi chú:
- `version` HEAD+1 ở 4 khối (đổi đáp án hay điều hỏi); mọi khối có dòng `>` "version 1 thành 2 (SK-170)". Clip: chữ mới nên cần sinh lại EN + VI cho 4 câu (statement, `explanation_correct`, `feedback_false`; 02 thêm prompt, hint, `explanation_wrong`).
- Ảnh: **không khoá ảnh mới** (mọi câu giữ hình cũ: `tray_river`, `tray_shallows`, san hô nhánh, `q4_mother`). Hình 01 q6 `tray_shallows` còn khớp vế đầu của Na.
- Format: Quiz các bài giữ nguyên (true_false vẫn ở q5/q6), nên `topic_quiz_same_sequence`, `warmup_same_format` không đổi.
- Tự chấm K1–K16 các câu đổi: một ý một câu, ≤ 10 từ EN (đếm tay), không ẩn dụ, không phủ định kép; K10 mọi ý đã dạy ở Học; K11 đạt; K13 các `explanation_correct` có "so" hay lý do; không trượt nặng. `[CẦN KIỂM]` mới: 1 (02 q5). Tuyên bố 01, 04, 06 là điều đã dạy, đã có `[CẦN KIỂM]` sẵn ở bài.

### pm 13/12 (sau C vòng 1)
- `q4_lake` (`explorer/nui-song-va-bien/04-song-va-ho.md`) và `q4_old` (`explorer/lon-len/01-vat-song-nao-cung-co-vong-doi.md`): ticket ghi nhầm bài; việc là **ảnh** → designer thay/cắt lại ở JSON của hai bài đó; chữ không đổi trừ khi ảnh mới cần alt mới (phiên chính sửa alt). Tester chấm ảnh hai bài.
- `explorer/cay-quanh-em/_topic.md` bảng Đúng/Sai q3 bài 7: phiên chính cập nhật theo câu mới.

### phiên chính sau A, B, C vòng 1 (13/12)
Validate toàn kho exit 0: 0 lỗi, 352 cảnh báo (bước 0: 350). Mới so bước 0: `dai-duong/02` q5 `explanation_correct` 11 từ → phiên chính rút "The salt stays, so the sea became salty." (8). `da-va-dat/02` `rubric_term_ceiling` 7 → 8 + `rubric_lead_sentence` (`closely`): **pm nhận** — B rút lời mascot `thoi-tiet/05` `start` bỏ "Look closely", nên chỗ gặp "closely" lần đầu dời sang `da-va-dat/02`; không có từ mới thật (cùng luật L7 SK-169). `khung-long/02` (4), `nao-bo/04` (4) chỉ đổi số dòng, số không đổi.

### ios-dev vòng 1 (13/12)
Chỉ test, không đổi app. File mới `apps/ios/ScienceKidsUITests/SK170SmallDebtUITests.swift` (tìm bài theo khoá syllabus + slug); sửa `SK164ExplorerDebtUITests.swift` (`testPackRebuiltForSK164` ghim q3 `cay/07` "hard and grey" v2 → nay "soft and yellow" v3, nếu không sẽ đỏ sau khi build gói). `SK169…` không ghim chữ/version nào SK-170 đổi (`thoi-tiet/05` Chơi giữ v2, `dai-duong/02` q4, `dai-duong/04` q5, `khung-long/03` q3 v2 giữ): không sửa. `xcodegen generate`; `build-for-testing` generic exit 0, `TEST BUILD SUCCEEDED` (log `scratchpad/bft170.log`, `pgrep -x xcodebuild` rỗng trước khi chạy). Chưa chạy test (gói chưa build lại; không boot simulator).

| Test | Kiểm |
| --- | --- |
| `testPackRebuiltForSK170` (không mở app) | `dai-duong` 01/04/06 q6 `answer` true, `version` 2, `statement` EN mới; `dai-duong/02` q5 prompt "A river flows into the sea. The salt it carries stays there." v2, đáp án giữ true, khác prompt q4; Quiz `dai-duong` `true_false` (bỏ Khởi động) Đúng ≥ 4, in bảng bài × câu × đáp án; `khung-long/02` `explore` v3 + ví dụ một có T. rex; `nao-bo/04` `explore` v2 + ví dụ hai "ears hear far, eyes see nearer, whiskers feel closest"; `thoi-tiet/05` `messages.start/done` EN ≤ 40 ký tự (in số); `multi_choice` Discoverer một đáp án: EN "Pick the right answer or answers." 0 lệch (in N/N); Explorer `cay-quanh-em/07` q3 "These petals are soft and yellow." v3, vẫn false. Gói cũ: đỏ kèm "(pack not rebuilt after SK-170?)" |
| `testWeatherLesson5BubbleFits` | Mở `thoi-tiet/05` thẳng ở Chơi, "Cả hai" (`-SKTestProfile YES`); bong bóng `start` rồi xếp hết thẻ (không bấm Xong), bong bóng `done`: EN phải `whole;` ở 1.0 (không cần thu), VI `fit85=whole`; in `shown`/`needs` (`SK170 bubble …`). Ảnh `sk170-w5-start`, `-done` |
| `testExplorerFlowersLesson7ToReward` | Explorer `cay-quanh-em/07` Khởi động → Thưởng đúng hết (`ExplorerBatch.playToReward`, khuôn SK-165). Ảnh `sk170-c7-*` |

Ghi chú:
- Gói hiện tại (chưa build lại, đo bằng Python trên `content/.build/pack`): `multi_choice` Discoverer một đáp án = **23** (EN đủ 23/23 câu chuẩn), không phải 24 như ticket; test in số thật, không ghim 24. VI: 22 câu "Em chọn đáp án đúng (có thể nhiều hơn một)." + 1 câu khác: `nuoc-doi-dang/04` q3 "Chọn đáp án đúng, một hay nhiều." (`04-nong-len-lanh-di.md:467`). Test chỉ in (không đỏ) vì ngoài phạm vi chữ EN. → content-editor C/pm: có muốn đồng bộ VI câu này không (chỉ đổi lời, `version` giữ, cần clip VI instruction nếu có đọc).
- VI bong bóng `thoi-tiet/05` giữ chữ cũ (`start` VI 57 ký tự); nếu `fit85` VI cắt thì test đỏ, đề xuất rút theo dòng `>` của B.
- Không kiểm khoá ảnh mới trong manifest (caller không giao; khoá không đổi tên, chỉ thay ảnh): tester xem bằng mắt.

**Lệnh tester** (sau khi dev build gói; một lượt iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, tắt tiếng):
```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData
xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA
rm -rf build/sk170.xcresult; mkdir -p build/sk170-shots
TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk170-shots \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -derivedDataPath build/DerivedData \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -resultBundlePath build/sk170.xcresult \
  -only-testing:ScienceKidsUITests/SK170SmallDebtUITests \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testPackRebuiltForSK169 \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testWeatherLesson5CapstoneBasketsToReward \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testBrainLesson4CycleToReward \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testRocksLesson11RowFourToReward \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testDinosaursLesson3RowFixedToReward \
  -only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests/testPackRebuiltForSK164 \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryLessonOfBothTopicsOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testOceansLesson8RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testWaterLesson6StackToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testDinosaursLesson2BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testDinosaursLesson5AxisSixToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRocksLesson7BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testRocksLesson14StackFiveToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testBrainLesson2RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testWeatherLesson3BasketsToReward \
  -only-testing:LessonPlayerTests \
  -only-testing:ContentKitTests/ContentPackTests 2>&1 | tee build/sk170-test.log | tail -n 30
grep -E "SK170 |SK169 bubble|Test (Case|Suite).*(failed|passed)|✘" build/sk170-test.log
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```
Ghi `memory_pressure`, đĩa trước/sau. Nếu có tool simulator: sau boot bấm VOLUME_DOWN 20 lần. Xem bằng mắt `sk170-w5-start/done`, `sk170-c7-*` (q3 mới), `sk169-w5-*`, `sk169-b4-*` (ô Học ví dụ hai không hiện trong shot; chữ kiểm ở `testPackRebuiltForSK170`).

### designer vòng 1 (13/12)
Không AI; mọi hình mới là giấy cắt style E tự vẽ (không cần giấy phép ngoài, tác giả: designer, repo này), bóng paperE nướng sẵn. Mã nguồn: `design/illustrations/sk170/sk170-r1.mjs`, `sk170-q2-cards.mjs` (SVG ở `design/illustrations/<chủ đề>/`). Đã `images fetch` các thư mục chạm (0 lỗi). Mở bằng mắt mọi hình ở cỡ thẻ.

| Khoá | Hình mới | Alt đề xuất (EN ≤ 10 từ · VI) |
| --- | --- | --- |
| `thoi-tiet/05` `tray_stream_rain` | giấy cắt, 1:1: lòng suối rộng nước nâu đục, hai bờ đất rõ, mưa lất phất, gợn tròn | alt B đã viết "Rain falling on a wide, muddy stream · Mưa rơi xuống con suối rộng nước nâu đục" khớp, giữ |
| `thoi-tiet/05` `tray_bare_hill` | giấy cắt, 1:1: một sườn dốc thẳng đất trọc, rãnh xói chạy xuống, gốc cây thấp, đá vụn; không gò tròn | alt B "A steep, bare hillside with no trees · Sườn đồi dốc trọc, không có cây" khớp, giữ |
| `thoi-tiet/04` `q4_rain` | giấy cắt 576×800 (0,72:1): mây đen dày, mưa rơi xuống núi; không sông, không đồng | alt B "Dark clouds and rain over mountains · Mây đen và mưa trên dãy núi" khớp, giữ |
| `nuoc-doi-dang/07` `q5_steam` | giấy cắt **5:2** 1024×410 (brief ghi 1:1 nhưng ba lựa chọn q5 là thẻ ngang, `images check` báo lệch ×2,5 ở 1:1): cốc đỏ thấy rõ miệng, mặt nước nóng, ba làn hơi, nền chàm tối | giữ "Steam rising from a hot mug · Hơi nước bốc lên từ cốc nóng" |
| `anh-sang/03` `q3_floor` | giấy cắt 4:5 800×1000: nền rừng tối mờ, thân cây sẫm, lá khô, khúc gỗ đổ, dương xỉ; không tia nắng, không trời | EN "A dim forest floor under thick trees" · VI "Nền rừng tối mờ dưới tán cây dày" (alt hiện tại trong `.md` cần so; sửa nếu còn "bright") |
| `da-va-dat/09` `vocab.red_soil` (Từ mới) | giấy cắt 4:3: lát cắt cỏ, đất đỏ có hạt vón, dưới là đá gốc xám sẫm nứt khối. Chỉ đổi Từ mới bài 09; `tray_red_soil` của *Núi lửa* (ô Học, thẻ, thưởng) giữ ảnh Commons cũ | EN "Red soil lying on dark rock" · VI "Đất đỏ nằm trên lớp đá sẫm" |
| `khung-long/02` `q2_slim`, `q2_trex`, `q2_long` | ba thẻ dọc 737×1024 (0,72:1) nền trắng, chủ thể cắt sát và đặt giữa thẻ; bề ngang chủ thể theo thứ tự cỡ (con gà 56% < bạo chúa 84% < cổ dài 98%); đã xoá dấu ký hiệu tác giả ở góc tranh T. rex (CC0). Tranh gốc: Compsognathus TD (TotalDino, CC BY 4.0), Tyrannosaurus 2026 (Plegadis, CC0), Brontosaurus 2026 (Plegadis, CC0). **Không đúng tỉ lệ thật** (khủng long nằm ngang trong thẻ đứng nên con nhỏ trông rất nhỏ); thứ tự cỡ đúng | giữ "A painting of a small dinosaur / a T. rex / a long-necked dinosaur" |

Quyết định không thay (pm nhận hoặc không cần):
- `am-thanh/01` `q1_boulder`: ảnh tảng đá xám lớn trước hàng cây trụi lá, thẻ nhỏ nhận ra "tảng đá"; `q1_lake` là hồ phản chiếu núi tuyết, khác hẳn vật chính (đá so với nước), nên không đổi. Alt giữ.
- `explore_three` (`nuoc-doi-dang` 01, 03, 04): **giữ ảnh sông Teno**, khung đã kiểm (`images check` lệch khung 0); alt sửa thành "river" là việc của C (đã làm). Đề xuất alt EN "Ice floating on a cold river" · VI "Băng nổi trên mặt sông lạnh".
- Nhãn JSON `bang-o-hai-cuc` "melting lake ice": **không còn** trong `content/images/` (grep `lake ice` 0 dòng); JSON chỉ có `q1.q1_lake` (khoá) với `title` Teno và ghi chú "melting river ice". Không cần sửa. Khoá `q1_lake` giữ.
- Explorer `nui-song-va-bien/04` `q4_lake`: ảnh Mirror Lake (PD) rõ là hồ, mặt nước phẳng, thẻ nhỏ nhận được; hơi tối nhưng đủ đọc cạnh ao và biển. Giữ, vì ticket không nêu lỗi cụ thể. `lon-len/01` `q4_old`: chó labrador già (CC BY 3.0, Tupungato) nằm mệt trên vỉa hè, mõm bạc lờ mờ; nhận ra "chó" và "dáng già" khi đặt cạnh chó con (`q4_born`, `q4_grow`). Giữ. Nếu pm muốn đổi, cần ghi lỗi cụ thể.

Đo `images check` (lệch khung · `image_small` · reused = places/option_card/twice · `same_as` chết/chuỗi), sau khi đổi:
| Thư mục | Số |
| --- | --- |
| `thoi-tiet-va-thien-tai` | 0 · 0 · 5 = 3/0/2 · 0/0 (bằng bước 0) |
| `nuoc-doi-dang` | 0 · 0 · 0 · 0/0 (một lần báo lệch khung ở `q5_steam` 1:1, đã sửa 5:2) |
| `anh-sang-bong-va-cau-vong` | 0 · 0 · 0 · 0/0 |
| `da-va-dat` | 0 · 0 · 14 = 7/3/4 · 0/0 (bằng bước 0) |
| `am-thanh-quanh-ta` | 0 · 0 · 0 · 0/0 |
| `khung-long` | 0 · 0 · 7 = 2/0/5 · 0/0 (bằng bước 0) |
| Explorer `cay-quanh-em`, `nui-song-va-bien`, `lon-len` | 0 · 0 · 19 / 20 / 13 (places) · 0/0 |

Cần dev/content-editor: `build` lấy hình mới (7 hình tự vẽ/ghép đã `fetch`); 4 file `.md` có alt cần so với hình (không sửa ở đây): `anh-sang/03` `q3_floor` (alt mới ở bảng), `da-va-dat/09` `red_soil` (Từ mới, alt mới ở bảng), `nuoc-doi-dang/07` `q5_steam` (brief nói 1:1, hình nay 5:2; nên sửa dòng brief), `khung-long/02` brief `q2_*` ("Dùng lại hình … tray_…" nay là hình mới `q2_*` riêng, không dùng lại kệ Chơi: đổi brief cho khớp). Dọn: không có khoá bị bỏ nên không cần grep `same_as`.

### dev bước 2 (13/12)
Không commit, không publish thật, không xcodebuild (`pgrep -x xcodebuild` rỗng). Log và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/S170` (`run-en.sh`, `progress.txt`, `vi/progress.txt`, `recheck.sh`, `recheck-*.log`, `val_all.txt`, `terms*.txt`, `images-after.txt`, `build/`).
- **Clip.** `ids`: 0 id mới (197 file). Re-import 9 chủ đề (Discoverer `dai-duong`, `khung-long`, `nao-bo-va-giac-quan`, `thoi-tiet-va-thien-tai`, `nuoc-doi-dang`, `am-thanh-quanh-ta`, `da-va-dat`, `anh-sang-bong-va-cau-vong`; Explorer `cay-quanh-em`) exit 0. **EN 23 clip mới** (34 288 → 34 311). Một `run-vi.sh` cho 9 chủ đề đã chạy EN: **VI 23 clip mới** (34 126 → 34 149), **PID 42289**, `VIDONE`, mọi chủ đề exit 0; `dai-duong` mất 5 307 s (máy hết RAM, swap ~17/18 GB: bước thử seed của tự kiểm bị nghẽn, không phải lỗi). Thiếu: 0 (`build --require-lang en,vi` exit 0).
- **3 clip (k): chưa hết cờ.** Sau `run-vi.sh` log vẫn đánh dấu cả ba (clip đã có trong cache nên `run-vi.sh` không sinh lại). Chạy riêng `tts --lang vi --recheck` (cùng khoá, một chủ đề mỗi lần, sau khi `run-vi.sh` xong): `nuoc-doi-dang` ("mây" + "Đá rất nóng thì tan chảy. Dung nham nguội đi thành đá rắn.") exit 0, **đổi seed 0** (bản gốc vẫn tốt nhất trong 4 seed thử thêm). "mây" lần này **không còn cờ** (ASR lượt này nghe ra "mây"; cờ trước là ASR trượt, clip không đổi). "Đá rất nóng…" **còn cờ** (ngắt quá 0,8 s + một lượt nghe sai thanh). `da-va-dat` ("Họ theo dõi sườn đồi, núi lửa để báo trước."): lượt `--recheck` chạy hơn 60 phút vẫn nghẽn trong bước tự kiểm, tôi dừng (chỉ tiến trình của mình), không ghi gì cho clip này; clip giữ như cũ, **còn cờ** (máy nghe ra rỗng cả hai lượt). `tts-vi/variants.json` đổi (+113/-15 dòng, ghi kết quả recheck và biến thể cho clip mới), nằm trong git: phiên chính nhớ commit. Đề xuất: "Đá rất nóng…" cần content-editor tách thành hai câu ngắn (ngắt giữa hai câu quá dài) hoặc Duy nghe; "Họ theo dõi…" chạy lại `--recheck` khi máy rảnh RAM.
- **`known-asr-misses.txt`: không tạo.** Chưa có lệnh nào đọc file đó (`grep known-asr tools/content-cli/src` rỗng); theo luật không thêm code mới. Đề xuất ở bước 1 giữ: cặp quen ong/ông 64, vồng/vòng 27, li/ly 25, cuội/cụi 22, vảy/vẫy 20, đọng/động 20 — nếu pm muốn máy tự bỏ cờ này thì mở ticket riêng cho `self-check` (đọc bảng cặp quen).
- **images check** (lệch khung · image_small · reused places/option_and_card/twice · same_as chết/chuỗi), đúng số designer: `thoi-tiet-va-thien-tai` 0·0·5 = 3/0/2·0/0; `nuoc-doi-dang` 0·0·0·0/0; `anh-sang-bong-va-cau-vong` 0·0·0·0/0; `da-va-dat` 0·0·14 = 7/3/4·0/0; `am-thanh-quanh-ta` 0·0·0·0/0; `khung-long` 0·0·7 = 2/0/5·0/0; `dai-duong` 0·0·35 = 9/14/12·0/0; `nao-bo-va-giac-quan` 0·0·17 = 4/6/7·0/0; Explorer `cay-quanh-em` 0·0·19·0/0, `nui-song-va-bien` 0·0·20·0/0, `lon-len` 0·0·13·0/0.
- **validate** toàn kho (`--min-app-version 0.4.0 --key-points`): exit 0, **0 lỗi, 351 cảnh báo** (khớp phiên chính).
- **terms** `--group discoverer`: mặc định **14** bài vượt trần, `--unbold group` **30**, bằng SK-169; `da-va-dat/02` 8 (`closely, magnifying glass, granite, pumice, bubbles, sandstone, slate, chalk`), +`closely` dời chỗ như pm nhận; không từ mới nào khác thêm vào danh sách vượt.
- **Build 6 bước đều exit 0** (273 file, `--min-app-version 0.4.0 --require-lang en,vi`): phẳng 209 s, `--split` 1 071 s, `publish --dry-run` 1 002 s (54 719 file, 504 001 905 byte, không upload), `check-pack` phẳng 2 238 s, `check-pack` remote 2 040 s, `check-bundle` 395 s; ảnh webp phẳng 5 748 (trước 5 745). `ALLDONE` 06:56.
- **Hash:** phẳng `d4f35f35865d` → **`3061c3faeded`**; tách `947ad9db21c5` → **`d24d65c5b072`**. Không đổi schema hay chữ ký RPC.

### tester vòng 1 (13/12)
Chấm trên working tree (HEAD `16ccaaa` + thay đổi chưa commit), gói phẳng `3061c3faeded`, tách `d24d65c5b072`. Chỉ đọc nội dung và code; không sửa gì. Máy: iPhone 16 `3E0435D8…`, `TEST_RUNNER_SK_MUTE_AUDIO=1`, trước chạy `pgrep -x xcodebuild` rỗng, không có `content-cli`/`tts`. Đĩa trước 63 GiB trống, sau 60 GiB; `memory_pressure` trước 33% trống (swap 14,8/15 GB đã gần đầy lúc chạy, xem Ghi chú máy).

**Kết quả test**
| Suite / test | Kết quả |
| --- | --- |
| `SK170SmallDebtUITests` 3/3 | pass: `testPackRebuiltForSK170`, `testWeatherLesson5BubbleFits` (58 s), `testExplorerFlowersLesson7ToReward` (75 s) |
| `SK164ExplorerDebtUITests/testPackRebuiltForSK164` | pass |
| `SK169…/testPackRebuiltForSK169` + 4 UI (Weather 5, Brain 4, Rocks 11, Dinosaurs 3) | pass 5/5 |
| `SK117DiscovererPlayUITests` 9 test (Every, Oceans 8, Water 6, Dinosaurs 2, Dinosaurs 5, Rocks 7, Rocks 14, Brain 2, Weather 3) | pass 9/9 |
| `LessonPlayerTests`, `ContentKitTests/ContentPackTests` | **chưa kiểm**: lệnh trong mục ios-dev chạy ra "Executed 0 tests" (hai bộ này ở package `Packages/SKKit`, không phải target của scheme `ScienceKids`); `swift test` trên máy Mac lỗi `no such module 'UIKit'`. → ios-dev sửa lệnh (cần scheme/destination riêng) |
- Bong bóng `thoi-tiet/05`: EN `start` whole, fit85 whole, shown 40 / needs 41; EN `done` whole, shown 40 / needs 41; VI `start` shown 35 / needs 36, VI `done` 18 / 18. Không bong bóng nào phải thu: đạt.
- `dai-duong` Quiz Đúng/Sai (test in, tôi đếm tay trùng): 01 q5 Sai · q6 Đúng; 02 q5 Đúng · q6 Sai; 03 q6 Sai; 04 q5 Sai · q6 Đúng; 05 q6 Sai; 06 q6 Đúng; 07 q6 Đúng; 08 q6 Sai → **Đúng 5 · Sai 6** (≥ 4).
- `multi_choice` Discoverer: 98 câu, 23 một đáp án, 23/23 dùng câu chuẩn EN, 0 lệch; VI không lệch (câu `nuoc-doi-dang/04` q3 đã đồng bộ).
- Lượt 1 (đủ 17 test) bị tôi dừng sau 5 test pass (SK117 ×5, 1 937 s ở test thứ 6) vì máy hết RAM (swap đầy), mỗi test mất 1 000–1 600 s; không có test nào fail. Các test chưa chạy được chạy tiếp ở hai lượt sau, mỗi test đúng một lần (không chạy lại test đã chạy); simulator đã `shutdown`, không còn máy bật.

**Bảng tiêu chí**
| Tiêu chí | Kết |
| --- | --- |
| `dai-duong/02` q4, q5 hỏi hai ý khác nhau, format giữ | Đạt (q4 lượng muối khi nước khô; q5 muối đi đâu; cả hai `true_false`/`single_choice` như cũ) |
| Đúng/Sai Quiz `dai-duong` Đúng ≥ 4; câu đổi đạt K11 | Đạt (5/11). Na "Near/Far", "But", "Mothers come…" không dùng must/all/so; bé không đoán được theo vị trí (q6 chuỗi Đ S S Đ S Đ Đ S). Xem Lỗi 3 (nhẹ) |
| `khung-long/03` q3 `explanation_wrong` có lý do | Đạt ("…so scientists study them", 10 từ) |
| `khung-long/02` Học nêu T. rex/cổ dài | Đạt, kèm Lỗi 5 (nhẹ) |
| `nao-bo/04` Học nêu "xa → gần" | Nêu, nhưng **Lỗi 1** (vừa) |
| `da-va-dat/11` bốn alt cùng "bottles/chai" | Đạt (4/4) |
| `am-thanh/06` `fact` tả đúng ảnh | Đạt (dơi, vách, dội lại); Lỗi 4 (nhẹ) |
| `explore_three` alt EN/VI 01, 03, 04 không còn "lake" | Đạt; "lake" còn lại ở `nuoc-doi-dang/03:229,315`, `04:395,398,553,556` là các ảnh hồ khác, đúng |
| Explorer `cay-quanh-em/07` q3 hết lộ đáp án; `q4_lake`, `q4_old` | Đạt: "soft and yellow" nửa đúng nửa sai, ảnh hoa hồng và trắng, đáp án Sai; `explanation` v3 đúng. `q4_lake` (`nui-song-va-bien/04`), `q4_old` (`lon-len/01`) designer giữ có lý do, tôi nhận (không nhìn lại hai ảnh này, ticket không nêu lỗi cụ thể) |
| `multi_choice` một đáp án 24/24 | Đạt (thực tế 23/23; số 24 của ticket lệch từ SK-168, đã nêu ở ios-dev) |
| `version` HEAD + 1 đúng; khối đổi có dòng `>` | Đạt: `dai-duong` 01/04/06 q6 và 02 q5 (1→2), `cay/07` q3 (2→3), `khung-long/02` explore (2→3), `nao-bo/04` explore (1→2); lời-only giữ. Mọi khối đổi có `>` (xem Lỗi 4) |
| 0 trượt nặng K1–K16 ở bài chạm; lưới 16 cột `noi/04`, `ct/03` | Đạt (bảng dưới) |
| Ảnh: mỗi khoá thay/cắt lại/nhận có lý do; xem bằng mắt | Đạt có điều kiện (Lỗi 2) |
| Ảnh: giấy phép, `images check` | Đạt: hình mới giấy cắt tự vẽ; ba thẻ `q2_*` Commons CC0/CC BY 4.0 ghi nguồn; không AI. `images check` số designer/dev khớp bước 0, không tăng (tôi không chạy lại) |
| `validate` 0 lỗi, ≤ 350 cảnh báo | **Không đạt chặt**: dev ghi 351 (bước 0: 350), tăng 1 do `da-va-dat/02` dời "closely" (pm đã nhận 13/12). Tôi không chạy lại `validate` |
| Pipeline: một `run-vi.sh` PID 42289, EN/VI 23/23, 6 bước build exit 0, hash | Theo log dev (không chạy lại, không được chạy `build`/`tts`): nhận |
| Cờ VI: `vi-asr-flags-sk170.md`, nhóm (k) = 0 | **Chưa đạt**: dev ghi còn 1 clip (k) cờ ("Đá rất nóng thì tan chảy. Dung nham nguội đi thành đá rắn.", ngắt > 0,8 s) và 1 clip chưa kiểm lại (`da-va-dat` "Họ theo dõi…"); dev có nêu lý do, đề xuất tách câu. Chưa mở file `.md` cờ (ngoài git) |
| iPhone 16 một lượt tắt tiếng: SK170, SK169, SK117, bong bóng, Explorer tới Thưởng | Đạt (bảng trên), trừ hai bộ unit chưa kiểm |

**Lưới K1–K16 hai bài Explorer (đọc, 6.6)** (Đ = đạt, ghi chú ngắn)
| Mã | `noi-song-tren-trai-dat/04` Rừng ngập mặn và đầm lầy | `co-the-cua-em/03` Bộ phận bên trong cơ thể |
| --- | --- | --- |
| K1 | Đ (ô đầu bãi đước có bùn thấy được, có dòng `> K1, K3`) | Đ ("Some body parts are inside you.") |
| K2 | Đ (mỗi ô một ý; `fact` cùng ô) | Đ |
| K3 | Đ (swamp, crane, fiddler crab đi cùng ảnh) | Đ (heart, lungs có ảnh; "spongy like a sponge") |
| K4 | Đ ("like a pond") | Đ nhẹ: lungs có so sánh mút rửa bát, heart/stomach/brain không so sánh nhưng bé tự sờ tim đập, đặt tay lên đầu (SK-164 đã chấm K4) |
| K5 | Đ (câu hỏi trục dòng 113, mạch nước mặn → ngọt → con vật) | Đ (dòng 110, khuôn song song bộ phận) |
| K6 | Đ (Học: câu chính + `fact` 13–15 từ; câu ≤ 8 từ) | Đ (14 từ mỗi ô) |
| K7 | Đ | Đ |
| K8, K9 | Đ ("Cranes find food. Crabs dig holes." ghép ô Crane/Fiddler crab) | Đ |
| K10 | Đ (mọi câu có `> dựa trên ô`) | Đ; q5 "feel your heart beat" gọi "chest" chỉ nhắc ở ví dụ ô Lungs, nhẹ |
| K11 | Đ; nhẹ: q3 và q4 liền nhau đều đáp án "mangrove" | Đ (q6 "All your body parts…" là câu misconception, được) |
| K12 | Đ | **Lỗi 6 (nhẹ)** q4 hint |
| K13 | Đ nhẹ: q5, q6 `explanation_wrong` chỉ nhắc kết luận | Đ nhẹ: q1 `explanation_correct` "helps you remember, too" không lý do |
| K14 | Đ (khái niệm: swamp, mud ≤ 2; mangrove đã học ở bài khác) | **Trượt (nặng): 3 thuật ngữ (heart, lungs, brain)**, đã nhận ở SK-162 (c), `rubric_term_ceiling` còn cảnh báo; không phát sinh mới |
| K15 | Đ | Đ |
| K16 | Đ (số "one" bằng chữ; `fact` 0 chữ số) | Đ ("two lungs" bằng chữ, ≤ 10) |
Kết: cả hai bài "giữ" (không trượt nặng mới); `ct/03` K14 = 3 là nợ đã nhận, tôi ghi lại, không tính vào SK-170.

**Chấm K1–K16 và G1–G5 các chỗ đổi** (một dòng mỗi bài)
- `dai-duong/01` q6: Đạt K6 (8 và 5 từ), K10, K11, K13; G1–G5 đạt (đáy biển, không VN, không an toàn).
- `dai-duong/02` q5: Đạt (6 và 7 từ; `explanation_correct` 8 từ có "so"); hỏi ý chính ba, khác q4. `[CẦN KIỂM]` muối ở lại biển ghi sẵn.
- `dai-duong/04` q6: Đạt K6 (8 và 8 từ) K10; nhẹ Lỗi 3.
- `dai-duong/06` q6: Đạt K6, K10, K13; nhẹ Lỗi 3 (`explanation_wrong`).
- `khung-long/02`, `/03`: Đạt (Lỗi 5 nhẹ). `da-va-dat/11`: Đạt. `thoi-tiet/04`, `/05`: Đạt (rút bong bóng EN, alt khớp ảnh). `nuoc-doi-dang` 01, 03, 04: Đạt (thẻ `tray_spring_ice` "river", hai chỗ nhãn/feedback đồng bộ). `anh-sang/03`, `am-thanh/06`: Đạt. `cay-quanh-em/07` q3: Đạt.
- `nao-bo/04` ví dụ hai: **Lỗi 1**.

**Ảnh mới, xem bằng mắt (thẻ nhỏ)**
| Khoá | Bé nhận ra | Kết |
| --- | --- | --- |
| `thoi-tiet/05` `tray_bare_hill` | sườn đồi dốc đất trọc, vài gốc cây, rãnh xói, không gò tròn; thẻ nhỏ nhận "đồi trọc" | Đạt |
| `thoi-tiet/05` `tray_stream_rain` | đường đất nâu có mưa và gợn tròn | **Lỗi 2 (vừa)** |
| `thoi-tiet/04` `q4_rain` | mây đen, mưa, núi; không sông | Đạt |
| `nuoc-doi-dang/07` `q5_steam` (5:2) | cốc đỏ, miệng cốc, ba làn hơi, không ngược sáng | Đạt |
| `anh-sang/03` `q3_floor` | nền rừng tối, thân cây, khúc gỗ đổ, dương xỉ; không tia nắng | Đạt (hơi tối, vẫn đọc được) |
| `da-va-dat/09` `vocab.red_soil` | cỏ, đất đỏ có hạt, đá xám nứt khối phía dưới; khớp alt "Red soil lying on dark rock" | Đạt |
| `khung-long/02` `q2_slim`, `q2_trex`, `q2_long` | gà-nhỏ Compsognathus, T. rex, cổ dài; nền trắng, đặt giữa thẻ, ba thẻ cùng kiểu; thứ tự cỡ đúng | Đạt (không đúng tỉ lệ thật, designer đã ghi) |
- Chưa kiểm bằng mắt: `nui-song-va-bien/04` `q4_lake`, `lon-len/01` `q4_old` (không đổi ảnh); `sk170-c7` không có shot q3 (tên file `-quiz-q5`, `-quiz-q6` là hai câu khác, q3 mới chỉ kiểm bằng `testPackRebuiltForSK170`).
- `sk170-w5-*`: nhìn bằng mắt, bong bóng EN đủ chữ, không cắt.

**Lỗi**
1. **Vừa** · `content/discoverer/nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md:177` (`examples.2`): "ears hear far, eyes see nearer, whiskers feel closest" nằm ở ô "Like you", nói chung chung (không nêu con nào), dễ làm bé hiểu mắt mèo chỉ nhìn gần, trong khi ô Mắt nhìn đêm dạy mèo nhìn rất giỏi; content-editor đã tự ghi `[CẦN KIỂM]` (dòng 181: mắt mèo nhìn được xa). Hướng: nêu rõ "a cat": "a cat hears far, sees at dusk, feels close with whiskers" hay sửa theo thứ tự "báo" của Chơi. → content-editor.
2. **Vừa** · `content/images/own/thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet.tray.tray_stream_rain.jpg`: hai bờ đất thẳng, lòng nâu phẳng có vệt và vòng tròn, cỏ xanh hai bên, nên thẻ nhỏ trông như con đường đất lầy hay mương hơn là suối; đứng cạnh `tray_river_high` ("A muddy, high river", cũng nâu phẳng) trong cùng màn Chơi nên bé có thể lẫn hai thẻ Lũ. Alt "wide, muddy stream" đúng ý nhưng chưa thấy ở hình. Hướng: thêm bờ cong, đá nhỏ, dòng chảy có hướng, hay hạ bờ cỏ. → designer. Một nét viền nâu sẫm quanh bờ (style E không viền) cũng nên bỏ.
3. **Nhẹ** · `dai-duong/04-ran-san-ho.md` q6 (`statement`: "…But it is made of tiny animals.") "But" báo trước vế sau là điều bài dạy; `dai-duong/06-ca-voi-va-rua-bien-di-xa.md` q6 `explanation_wrong` "Sea turtles spend almost all their lives at sea." không nói vì sao Na đúng (bé chọn "Na chưa đúng" đọc xong vẫn không hiểu mình sai ở đâu). → content-editor.
4. **Nhẹ** · `am-thanh-quanh-ta/06-doi-va-ca-heo-nhin-bang-am-thanh.md:138`: `fact` đổi nghĩa (tiếng hét trong phòng → tiếng lách cách của dơi) nhưng `version` của khối Học giữ, trong khi `khung-long/02`, `nao-bo/04` đổi ví dụ thì bump; không nhất quán. `cay-quanh-em/07:423` dòng `>` DOK còn nói "hai vế sai". → content-editor.
5. **Nhẹ** · `khung-long/02-khung-long-la-gi.md:203`: "T. rex bus-sized" đọc to khó nghe ("T. rex, bus-sized"?). → content-editor.
6. **Nhẹ** · `explorer/co-the-cua-em/03-bo-phan-ben-trong-co-the.md` q4 hint "Think where food goes in first." trỏ vào "mouth", nhưng thứ tự đúng bắt đầu bằng "banana"; hint dẫn bé đặt miệng trước. → content-editor (nợ cũ, không thuộc SK-170).
7. **Nhẹ (quy trình)** · ticket/ios-dev: lệnh `LessonPlayerTests`, `ContentKitTests/ContentPackTests` chạy 0 test. → ios-dev.
8. **Nhẹ** · `explorer/noi-song-tren-trai-dat/04`: q3, q4 liền nhau cùng đáp án "mangrove"; ảnh câu "bamboo fence" dùng ở w1, q1, q3, q4 (nợ cũ, không thuộc SK-170).

**Ghi chú máy:** lượt 1 chậm bất thường (swap 14,8/15 GB, test đầu 85 s nhưng test thứ 3 tới 994 s, thứ 5 tới 1 629 s); đó là lỗi môi trường, không do app, nội dung. Tôi dừng lượt, `shutdown` máy rồi chạy các test còn lại, lần này mỗi test 60–130 s. Log: `apps/ios/build/sk170-test-run1-aborted.log`, `sk170-test-b.log`, `sk170-test-c.log`; ảnh `apps/ios/build/sk170-shots/`.

**Kết luận: ĐẠT có điều kiện.** Không có lỗi nặng; tiêu chí chữ/ảnh/test đạt. Còn Lỗi 1 và 2 (vừa) nên sửa trước commit (vòng 2 nhỏ: content-editor `nao-bo/04:177`, designer `tray_stream_rain`); Lỗi 3–8 nhẹ, pm quyết nhận hay sửa. Hai tiêu chí chưa đóng ở phía dev: nhóm (k) cờ VI còn 1–2 clip; `LessonPlayerTests`/`ContentPackTests` chưa kiểm. Tôi chưa đánh dấu done, chưa commit.

### pm 13/12 (sau tester vòng 1)
- Vòng 2 nhỏ: Lỗi 1 (`nao-bo/04:177` nêu rõ "a cat", không gợi ý mắt chỉ nhìn gần) + Lỗi 3, 4, 5 (sửa luôn cùng lượt chữ, rẻ) → content-editor; Lỗi 2 `tray_stream_rain` (bờ cong, dòng chảy có hướng, bỏ viền nâu, khác hẳn `tray_river_high`) → designer; Lỗi 7 lệnh test package → ios-dev. Sau đó dev TTS + build, tester chạy lại **chỉ** `SK170SmallDebtUITests`, `testPackRebuiltForSK169`, `LessonPlayerTests`, `ContentPackTests` (lượt bù, ghi lý do: lượt 1 không chạy được hai bộ package).
- Nhận/nợ → A5: Lỗi 6 (`co-the-cua-em/03` q4 hint), Lỗi 8 (`noi-song-tren-trai-dat/04` q3–q4 cùng đáp án, ảnh hàng rào tre lặp) — nợ cũ ngoài SK-170. Hai clip VI cờ (k) còn lại → `cho-duy.md` mục 8.

### ios-dev vòng 2 (13/12)
Lỗi 7 (tester): **lệnh vòng 1 đúng, chỉ cách đọc kết quả sai.** `LessonPlayerTests` và `ContentKitTests` viết bằng **Swift Testing** (`import Testing`), không phải XCTest. Khi chạy qua scheme `ScienceKids`, xcodebuild vẫn in dòng XCTest `Executed 0 tests` cho hai bundle này; số thật nằm ở dòng Swift Testing `✔ Test run with N tests passed` (hoặc `✘ Test run with N tests … failed`). Bằng chứng:
- `apps/ios/build/sk169.log`: dòng 11099/11101/11252 `Executed 0 tests`, nhưng 11249 `✔ Test run with 16 tests passed` (ContentPackTests) và 12405 `✔ Test run with 299 tests passed` (LessonPlayerTests). Đây là cách SK-169 có 299 + 16: cùng `-only-testing:LessonPlayerTests -only-testing:ContentKitTests/ContentPackTests` trên scheme `ScienceKids`.
- `apps/ios/build/sk170-test-b.log` (lượt bù vòng 1 của tester): dòng 960 `✔ Test run with 16 tests passed`, 2116 `✔ Test run with 299 tests passed`, 2124 `** TEST EXECUTE SUCCEEDED **`. Tức hai bộ **đã chạy xanh** trong SK-170 vòng 1; Lỗi 7 có thể đóng, chỉ cần sửa lệnh grep.
- Không cần scheme package (`SKKit-Package`) hay test plan; `swift test` trên Mac vẫn không dùng được (UIKit). Không `build-for-testing` lại (không đổi code).

**Lệnh tester lượt bù** (một lượt iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, tắt tiếng; chỉ cần nếu vòng 2 đổi gói hay test):
```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData
xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA
rm -rf build/sk170-r2.xcresult; mkdir -p build/sk170-shots
TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk170-shots \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -derivedDataPath build/DerivedData \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -resultBundlePath build/sk170-r2.xcresult \
  -only-testing:ScienceKidsUITests/SK170SmallDebtUITests \
  -only-testing:ScienceKidsUITests/SK169DiscovererPlayVarietyUITests/testPackRebuiltForSK169 \
  -only-testing:LessonPlayerTests \
  -only-testing:ContentKitTests/ContentPackTests \
  2>&1 | tee build/sk170-r2.log
# Đọc kết quả: XCTest (UI test) ở "Executed N tests"; Swift Testing (LessonPlayerTests 299, ContentPackTests 16) ở "Test run with N tests"
grep -E "Test (Case|Suite).*(failed|passed)|Test run with [0-9]+ tests|✘|SK170 bubble|\*\* TEST" build/sk170-r2.log
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```
Kỳ vọng: `SK170SmallDebtUITests` 3/3, `testPackRebuiltForSK169` 1/1 (XCTest), `✔ Test run with 299 tests passed`, `✔ Test run with 16 tests passed`, không dòng `✘`. Dòng `Executed 0 tests` của hai bundle Swift Testing là bình thường.

### designer vòng 2 (13/12)
- Lỗi 2 tester: vẽ lại `thoi-tiet/05` `tray_stream_rain` (`design/illustrations/sk170/sk170-r1.mjs`, cùng khung 1024x1024): nhìn ngang tầm mắt, suối nâu đục dâng sát bờ cỏ, chảy xiết (sóng gợn, vệt chảy, bọt quanh đá ngập nửa), bờ cong uốn khúc, không viền nâu, cỏ cây hai bên, mưa rơi; khác `tray_river_high` (nhìn từ trên). `images check` `thoi-tiet-va-thien-tai` vẫn 0 lệch, 0 small, reused 5. Alt đề xuất cho content-editor (thay "wide, muddy stream"): EN "Rain fills a stream; brown water rushes past rocks" (VI "Mưa đổ đầy con suối, nước nâu chảy xiết qua đá").

### dev bước 3 (13/12)
Không commit, không publish thật, không xcodebuild. Log ở `/private/tmp/claude-501/s/235946646309/scratchpad/S170/r3`.
- **Clip.** `ids` 0 id mới; re-import 5 chủ đề (`nao-bo-va-giac-quan`, `dai-duong`, `khung-long`, `thoi-tiet-va-thien-tai`, `am-thanh-quanh-ta`) exit 0. **EN 4 clip mới** (34 311 → 34 315). Một `run-vi.sh` cho 5 chủ đề đó: **VI 4 clip mới** (34 149 → 34 153), **PID 47398**, `VIDONE`. Thiếu 0.
- **`--recheck` "Họ theo dõi sườn đồi, núi lửa để báo trước."** (RAM free 44%): chạy xong, **đổi seed 0**, vẫn còn cờ (máy nghe rỗng cả hai lượt); clip giữ như cũ. Nghi cờ ASR giả (câu có "núi lửa" kèm dấu phẩy); nên Duy nghe thử.
- `images fetch` `sat-lo-dat-va-lu-quet` (1 hình tự vẽ mới `tray_stream_rain`; build phẳng lần đầu exit 1 vì chưa fetch, chạy lại sau fetch). `images check` `thoi-tiet-va-thien-tai`: lệch khung 0, `image_small` 0, reused 5 (3/0/2), `same_as` 0/0.
- `validate` toàn kho: exit 0, 0 lỗi, 351 cảnh báo.
- **Build 6 bước đều exit 0** (273 file): phẳng 65 s, `--split` 62 s, `publish --dry-run` 66 s (54 719 file, 504 012 741 byte, không upload), `check-pack` phẳng 1 668 s, remote 2 356 s, `check-bundle` 365 s; ảnh 5 748. `ALLDONE` 10:23.
- **Hash:** phẳng `3061c3faeded` → **`437d8ccc7dab`**; tách `d24d65c5b072` → **`c197e67e6865`**.

### tester vòng 2 (13/12)
Một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, tắt tiếng (`TEST_RUNNER_SK_MUTE_AUDIO=1`), trước đó không có xcodebuild/content-cli chạy. Lệnh: `xcodebuild test` (scheme `ScienceKids`, `-derivedDataPath build/DerivedData`, `-resultBundlePath build/sk170-test-c.xcresult`) với `-only-testing:` `SK170SmallDebtUITests`, `SK169DiscovererPlayVarietyUITests/testPackRebuiltForSK169`, `LessonPlayerTests`, `ContentKitTests/ContentPackTests`. Log: `apps/ios/build/sk170-test-c.log`. `** TEST FAILED **` (exit 65). Đã `simctl shutdown`.

| Bộ | Kết quả |
| --- | --- |
| `testPackRebuiltForSK169` | pass (1/1) |
| `SK170SmallDebtUITests` | **2/3 pass, 1 fail**: `testExplorerFlowersLesson7ToReward` pass, `testWeatherLesson5BubbleFits` pass, `testPackRebuiltForSK170` FAIL |
| `LessonPlayerTests` | `✔ Test run with 299 tests passed` |
| `ContentPackTests` | `✔ Test run with 16 tests passed` |

Lỗi (không chạy lại): `SK170SmallDebtUITests.swift:69` (log dòng 3508) `testPackRebuiltForSK170`: `dai-duong/04 q6 statement` thực tế "Coral stays in one place and has branches. It is made of tiny animals." (gói), test mong đợi "...branches. **But** it is made of tiny animals.". Nguyên nhân: `content/discoverer/dai-duong/04-ran-san-ho.md:576` hiện không có "But" (khác ghi chú ticket dòng 230 và test); gói khớp .md nên gói không cũ. Hoặc content-editor bỏ "But" (lỗi 3 nhẹ vòng 1) mà test chưa cập nhật, hoặc ngược lại. Hai dòng còn lại của test (`dai-duong/01`, `06` q6) chưa rõ vì assert dừng ở dòng 69 không; chúng là `XCTAssertEqual` nên vẫn chạy tiếp, log chỉ có 1 error nên 01 và 06 khớp.

Kết luận: **FAIL** (1 test lệch chữ ghim giữa test và nội dung, không phải lỗi app). Việc cần: ios-dev/tester sửa chuỗi mong đợi ở dòng 61 theo md hiện tại (bỏ "But"), hoặc content-editor trả "But" và build lại gói; sau đó chạy lại riêng `testPackRebuiltForSK170`.

### phiên chính sau tester vòng 2 (13/12)
Lỗi duy nhất là chuỗi pin ở test, không phải nội dung: `dai-duong/04` q6 bỏ "But" là chủ ý (lời Na nay đúng, "But" làm câu nghe như phản bác). Sửa `SK170SmallDebtUITests.swift:61` bỏ "But", chạy riêng `testPackRebuiltForSK170` trên iPhone 16 tắt tiếng: `Executed 1 test, with 0 failures`, `** TEST SUCCEEDED **` (log `apps/ios/build/sk170-test-d.log`). Gộp với vòng 2: SK170 3/3, SK169 gói 1/1, LessonPlayerTests 299, ContentPackTests 16. PASS.

### pm nghiệm thu (13/12)
**Kết luận: ĐẠT, done.** 18/19 tiêu chí tick; tiêu chí còn lại là commit (phiên chính làm, một lần, message có `SK-170`, không push).

- **Máy:** tester vòng 2 cộng lượt chạy lại `testPackRebuiltForSK170` của phiên chính: SK170 3/3, `testPackRebuiltForSK169` 1/1, `LessonPlayerTests` 299, `ContentPackTests` 16 (Swift Testing, đọc dòng `Test run with N tests`). Lỗi vòng 2 chỉ là chuỗi ghim trong test (`dai-duong/04` q6 bỏ "But" là chủ ý, đã sửa Lỗi 3 vòng 1), không phải lỗi app hay nội dung. Lượt vòng 1 phủ SK169 4 UI, SK117 9/9, SK164 gói, Explorer `cay/07` tới Thưởng.
- **Gói cuối:** phẳng `d4f35f35865d` → `437d8ccc7dab`; tách `947ad9db21c5` → `c197e67e6865`. Clip mới cả ticket: EN 27, VI 27 (vòng 1 23/23, vòng 2 4/4), thiếu 0.
- **Nội dung:** `dai-duong` Quiz Đúng 2 · Sai 9 → **Đúng 5 · Sai 6**; `02` q4–q5 khác ý; `khung-long/03` q3 có lý do; `khung-long/02` Học nêu T. rex, cổ dài (vòng 2 viết thành ba câu ngắn, hết "T. rex bus-sized"); `nao-bo/04` "xa → gần" nêu rõ; `da-va-dat/11` thống nhất "bottles/chai"; `explore_three` hết "lake"; `am-thanh/06` `fact` tả ảnh dơi; Explorer `cay/07` q3 "soft and yellow" v3; `multi_choice` một đáp án 23/23 câu chuẩn.
- **Ảnh:** 7 khoá mới hay vẽ lại, đều giấy cắt tự vẽ hoặc Commons CC0/CC BY 4.0 (thẻ `q2_*`), không AI. `tray_stream_rain` vẽ lại ở vòng 2 (Lỗi 2); tester vòng 2 không ghi lần xem bằng mắt hình mới này: pm nhận theo mô tả designer (nhìn ngang, bờ cong, nước chảy xiết qua đá, không viền, khác `tray_river_high` nhìn từ trên), alt "wide, muddy stream" vẫn đúng ý. Nếu Duy thấy thẻ còn giống đường đất, đưa lại A5.
- **Nhận có lý do:**
  1. `validate` 351 cảnh báo (bước 0: 350): +1 do "closely" dời sang `da-va-dat/02` (pm nhận 13/12, không có từ mới thật).
  2. Cờ VI nhóm (k) còn 2 clip: "Đá rất nóng thì tan chảy. Dung nham nguội đi thành đá rắn." (ngắt quá 0,8 giây; `--recheck` thử 4 seed, bản gốc vẫn tốt nhất) và "Họ theo dõi sườn đồi, núi lửa để báo trước." (máy nghe ra rỗng cả hai lượt, `--recheck` đổi seed 0; nghi cờ giả). Chuyển `cho-duy.md` mục 8 cho Duy nghe; không đổi chữ khi chưa nghe.
  3. `known-asr-misses.txt` chưa tạo (chưa có lệnh nào đọc): đề xuất ticket riêng ở A5 (dev, self-check đọc bảng cặp quen).
  4. Số 24 `multi_choice` của ticket là số lệch từ SK-168; số thật 23.
- **Nợ chuyển A5** (ngoài SK-170): Lỗi 6 `co-the-cua-em/03` q4 hint "Think where food goes in first." dẫn bé đặt miệng trước; Lỗi 8 `noi-song-tren-trai-dat/04` q3, q4 liền nhau cùng đáp án "mangrove", ảnh hàng rào tre dùng ở w1, q1, q3, q4. Thêm một chỗ pm thấy lúc nghiệm thu: dòng `>` `khung-long/02:205` ghi "hai câu trọn (tám và bốn từ), bỏ chicken-sized" nhưng `examples.1` thực tế ba câu, còn "Some were chicken-sized." (chữ đúng ý, chỉ ghi chú lệch) → content-editor sửa ghi chú khi chạm lại bài.
- **`[CẦN KIỂM]` mới** (4, đã cộng `cho-duy.md` mục 9): `dai-duong/02:569` muối sông ở lại biển (thay dòng cũ "nước sông khô để lại cặn khoáng" của SK-169, đã xoá); `nao-bo-va-giac-quan/04:182` tầm giác quan mèo xa → gần; `am-thanh-quanh-ta/06:141` tiếng click dơi chạm vách dội lại (thay ví dụ tiếng hét trong phòng của SK-168); `khung-long/02:205` cỡ gà / xe buýt / cổ dài (dòng này là việc soát của tester: q2 còn đủ chỗ dạy "gà nhỏ nhất"; số đo cũ giữ `[CẦN KIỂM]` SK-169 ở `:210`).
- **Tài liệu đã cập nhật:** `docs/cho-duy.md` mục 8, 9 và dòng Cập nhật; `docs/autopilot.md` A5g done, nợ A5 thêm, việc kế; `docs/progress-2026-12-13.md` đoạn SK-170.
- **Việc kế:** SK-091 → SK-094 → SK-093 (P0 todo từ 01/12), rồi P4 (SK-083, SK-056 → SK-055, SK-020 kỹ thuật, SK-019), theo Quyết định 3.
