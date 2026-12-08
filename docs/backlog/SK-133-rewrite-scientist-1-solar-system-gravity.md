# SK-133 · Lô 2 Scientist: viết lại #1 *Hệ Mặt Trời và trọng lực* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `e390a26` (tester 08/12, vòng 2) · Ngày: 2026-12-08 · Phụ trách: content-editor (A: bài 1–4 + `_topic.md`; B: bài 5–8) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép câu đầu đoạn cuối 6.2); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8 (SK-127); `docs/audit/sk-125-ra-mau-scientist.md` (bài 03 nằm trong đợt rà mẫu); `docs/audit/sk-125-mau-truoc-sau.md` bài 1 (giọng mẫu Scientist, Duy gật 07/12); SK-130 (lô 1 Scientist, cách làm và bài học); `content/scientist/he-mat-troi-va-trong-luc/_topic.md`; SK-128 (`content-cli terms`, cảnh báo `rubric_*`), SK-129 (trần ký tự), SK-135 (miễn bằng dòng `>`, cảnh báo K8).

## Mục tiêu
Bé Scientist (lớp 4–5) tự đọc 8 bài chủ đề đầu tiên của Scientist là hiểu: mỗi bài có câu hỏi trục, mở bằng thứ quen, ý trước tên sau, so sánh đời thường, quiz hỏi điều vừa giải thích và giải thích nói vì sao.

## Phạm vi
- 8 bài `content/scientist/he-mat-troi-va-trong-luc/01…08` và `_topic.md` (misconception `correction`, Lộ trình nếu đổi Chơi hay câu 5, ghi chú chủ đề).
- Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc. Bài 03 có kết quả rà mẫu sẵn; giữ câu hỏi dẫn tốt "So why does it not fly away into space?".
- Bài 04 *Vì sao có mùa?* là bài mẫu SK-101 (test `SK101ScientistUITests`): giữ cấu trúc (đoạn đọc, thí nghiệm, câu hỏi mở), chỉ đổi chữ theo rubric trừ khi rubric bắt dựng lại (ghi lý do).
- Ảnh: **chữ đổi, ảnh giữ** (như SK-130). Ảnh mới chỉ khi lựa chọn Quiz bị thay (K10, K11), bỏ/thêm thẻ `order_sequence`, hay ô/đoạn đổi hẳn chủ thể. Brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc giấy cắt designer vẽ; không AI. Ảnh và thẻ từ của thuật ngữ bị bỏ thì gỡ.
- Pipeline: dev `ids`, `validate`, `validate --key-points`, `terms`, `tts` EN + VI (chỉ clip đổi), `build` (phẳng + `--split`), `check-pack`, `check-bundle` (chủ đề nằm trong **bundle đóng sẵn**, `tools/content-cli/bundle-topics.json`); ios-dev sửa test phụ thuộc chữ bài; tester kiểm, một lượt iPhone 16 chung với SK-134, commit.

## Ngoài phạm vi
- Chủ đề khác. Bài ở chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận để lô của chủ đề đó xử.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK của câu (trừ khi dựng lại cần, ghi lý do); đổi luật app.
- Publish R2, production.

## Luật soạn (bắt buộc)
- **Giữ `id:`** của bài, khối, câu, lựa chọn còn dùng. Khối mới để `id:` trống (dev chạy `ids`).
- **`version`** (SK-047, ghi ở SK-125): câu đổi đáp án, đổi lựa chọn hay hỏi điều khác → tăng `version` câu đó; chỉ đổi chữ cùng nghĩa (diễn đạt, gợi ý, giải thích, `feedback`) → **giữ**.
- **Thứ tự học:** đây là chủ đề **đầu tiên** của Scientist (thứ tự 1, 2, 3, 4, 7, 8, 5, 6, 9), nên mọi thuật ngữ ở bài 1 đều "mới"; trong chủ đề tính theo số bài.
- **Thuật ngữ chủ đề sau đang dựa vào:** Scientist #2 (đã viết lại ở SK-130) dùng `gravity` (bài 1 đoạn hai), `Milky Way` (bài 4 ghi "đã dạy ở Scientist #1 bài 3"), `orbit`, `surface`, `temperature`. Bỏ một từ trong số này ở #1 thì ghi Thảo luận; dev chạy lại `terms` cho Scientist #2 để chắc K14 ở đó không vượt 4.
- **Trần (Scientist):** K14 ≤ 4 thuật ngữ mới (đếm tay theo luật 1.1, đối chiếu `content-cli terms`); từ core 3–5; câu EN soạn ≤ 12 từ, 13–15 từ phải có dòng `>` lý do **trong khối `#### paragraph`** trích ≥ 3 từ liền của câu hoặc ghi số từ; đoạn đọc 3–5 đoạn, cả bài 150–250 từ; **mỗi đoạn EN ≤ 260 ký tự và VI ≤ 260 ký tự** (SK-129); K15 mỗi đoạn ≤ 3 câu sự kiện mới và ≥ 1 câu đỡ; K16 mỗi đoạn ≤ 1 con số, số lớn có mốc (bài 06 *To và xa cỡ nào?* là bài số liệu: chọn ít số, mỗi số có mốc quen).
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc`; đoạn cuối trả lời câu đó.
- **Ghép ý chính:** câu đầu mỗi đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn; `validate --key-points` 0 `key_point_picture`.
- **Miễn cảnh báo máy bằng dòng `>` (cú pháp SK-135):** câu đầu đoạn buộc phải giữ thuật ngữ hay dạng định nghĩa → dòng `> K1: <lý do>` trong khối `#### paragraph` đó; đoạn có hơn một con số → `> K16: <lý do>`. Ưu tiên sửa chữ hơn là miễn.
- **Bài học lô 1 (tester bắt dù tự chấm 0/16):**
  - **K8:** ý chính không lấy "X is called Y" / "gọi là" làm phần chính; che thuật ngữ đi vẫn còn một điều bé hiểu; ≤ 1 thuật ngữ mỗi ý, đứng sau phần tả.
  - **K10:** câu Khởi động/Quiz chỉ hỏi điều đoạn đọc đã nói.
  - **K13:** giải thích có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án đúng thì giải thích nói đủ các đáp án.
  - **K11:** tối đa hai câu "định nghĩa → tên" mỗi lượt; lựa chọn sai không lấp chỗ.
- **So sánh mới:** mỗi so sánh một dòng `> [CẦN KIỂM]`.
- **Tự chấm:** dòng `> K1–K16 (SK-133, 08/12): bậc <…>; trước trượt <n>/16 → sau <n>/16; K14 = <n> (<các từ>); …` dưới `## Ý chính`.
- Giữ G1–G5 (bài 07 xoay quanh ý và bằng chứng, tên người chỉ ở đoạn/ô), thứ tự Oak, luật `_topic.md`, song ngữ cùng ý, luật hình, SK-044, SK-047 (gợi ý không lộ đáp án).

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm K1–K16 dưới `## Ý chính` và dòng `> Câu hỏi trục:`; **tester chấm lại 2 bài** (một bài của A, một bài của B; ít nhất một trong bài 02, 03, 05), soi kỹ **K8, K10, K13**; không trượt tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14).
- [x] `content-cli terms content/scientist/he-mat-troi-va-trong-luc`: không bài nào K14 máy > 4; bảng trước (HEAD) → sau ở Thảo luận. `terms content/scientist/cac-vi-sao-va-vu-tru`: không bài nào vượt 4 sau lô này.
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; cảnh báo `rubric_*` (gồm mã K8 mới của SK-135) trước → sau ở Thảo luận; `rubric_axis_question` = 0; mã K8 = 0 hoặc có dòng `> K8:` được pm nhận.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do (tester `git diff -U0 | grep '^[-+]id:'`); câu đổi đáp án/lựa chọn tăng `version`, câu chỉ đổi chữ giữ `version`.
- [x] Ảnh mới (nếu có) đúng giấy phép, có credit, không AI; `images check` không lệch khung mới; mỗi ảnh hiện một lần trong lượt.
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `check-pack` (phẳng + remote), **`check-bundle` exit 0**; số clip mới EN/VI ở Thảo luận; clip VI mới có cờ ASR vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài xanh: `KeyPointPicturesTests` (dòng `he-mat-troi-va-trong-luc/*` trong `QuizWaveOneTests.swift`), `SK101ScientistUITests`, `SK102ScientistTopic1UITests`, `ContentPackTests`, `BundledContentTests`, test khác grep được; iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô; đo fit mọi đoạn bật VI (`SK102 fit`) `gap` ≥ 0.
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận, pm cộng vào `docs/cho-duy.md` mục 9.

## Phụ thuộc
- SK-135 (miễn bằng `>`, cảnh báo K8): dev làm song song lúc content-editor soạn; pha A của lô dùng bản mới nếu đã xong.
- Không chạy `build`/`tts` cùng lúc với lúc ios-dev build/test. TTS hai lô chạy tuần tự; **một** lần `build --split` + `check-pack` + `check-bundle` chung với SK-134.

## Quyết định đã ghi
- (pm 08/12) Chia hai content-editor như SK-130: A bài 1–4 + `_topic.md`; B bài 5–8 (B ghi đề xuất sửa `_topic.md` phần bài 5–8 vào Thảo luận hoặc sửa thẳng đúng phần đó sau khi đọc lại file; không sửa phần bài 1–4).
- (pm 08/12) Tester chấm lại rubric **trước TTS** (sau pha A của dev), để lỗi K8/K10/K13 sửa xong mới sinh clip; lô 1 phải TTS lại vì lỗi bắt sau build.
- (pm 08/12, sau tester chấm lại + dev pha A) **Phải sửa trước TTS:** bài 02 K5 (không đoạn nào có câu hỏi dẫn) và K4 ("Astronauts float because they fall around Earth…" thêm so sánh hoặc dòng lối thoát), bài 04 K5 (tester thấy ngoài mẫu). Vì 2/3 bài tester mở trượt K5, A và B **tự soát lại K5 ở cả 8 bài** (≥ 1 câu hỏi dẫn hoặc mạch kể; đoạn cuối trả lời câu hỏi trục).
- (pm 08/12) **`age_words_en` 0 → 38 là lỗi do lô sinh ra** (câu EN 16–21 từ ở `feedback`/`explanation`/`hint`, trần 15): sửa hết trước TTS, không miễn. `hint_too_long` mới (05:392, 05:450) cũng sửa.
- (pm 08/12) **Dòng `>` bắt đầu bằng `K<số>:` để dành cho lệnh miễn** (SK-135). Tester thấy `02-trong-luc-giu-ta-tren-mat-dat.md:35` vô tình tắt K8 của bài, `02:96`, `03:96` tắt K16: đổi cách viết (ví dụ `> Soát K16: …`) trừ khi đúng là muốn miễn. Dòng `> K10: dựa trên đoạn n` không phải mã miễn, giữ được.
- (pm 08/12) `rubric_lead_sentence` 02:165 "Gravity does not stop where the sky ends." là báo nhầm (gravity đã dạy ở đoạn một): miễn bằng `> K1:` trong khối đoạn đó. Kèm nợ SK-135: Scientist #2 `02-sao-co-nhieu-mau.md` dòng `>` lý do của `read_p2` đang nằm dưới `read_p3` (máy không nhận); content-editor A dời lên khối `read_p2` hoặc thêm `> K1:` (dòng ghi chú, không đổi clip; commit cùng SK-133).

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD, SK-135 mục C)
(dev 08/12) Đo trên bản chép `git archive HEAD content` ở scratchpad (không đụng `content/` đang sửa), bằng `content-cli` đã có mã K8 `rubric_key_point_name` (0 ca K8 ở cả ba chủ đề). Lệnh chạy lại sau khi sửa (so sánh): `npm --prefix tools/content-cli run terms -- ../../content/<nhóm>/<chủ đề>` và `npm --prefix tools/content-cli run validate -- ../../content/<nhóm>/<chủ đề> --key-points`. Cú pháp miễn: `> K1:`/`> K3:` (câu đầu), `> K16:` (số), `> K8:` dưới `## Ý chính`, đặt trong cùng khối đoạn/ô (README content-cli).

#### Scientist #1 `he-mat-troi-va-trong-luc` (8 bài)
`validate`: 0 lỗi · 114 cảnh báo; theo mã: `rubric_axis_question` 8 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 20 · `rubric_number_density` 2 · `rubric_sentence_length` 23 · `rubric_term_ceiling` 3. Chỗ miễn bằng dòng `>`: 0.
K14 máy (`terms`):
- bài 01: K14 máy 6 (!) (trần 4): evidence, curve, lunar eclipse, sphere, horizon, hidden
- bài 02: K14 máy 5 (!) (trần 4): gravity, force, mass, weight, pebble
- bài 03: K14 máy 4 (trần 4): orbit, path, galaxy, spacecraft
- bài 04: K14 máy 7 (!) (trần 4): seasons, tilted, hemisphere, summer, slant, equator, tilted axis
- bài 05: K14 máy 3 (trần 4): bulge, spring tides, neap tides
- bài 06: K14 máy 2 (trần 4): diameter, scale model
- bài 07: K14 máy 2 (trần 4): telescope, theory
- bài 08: K14 máy 4 (trần 4): temperature, atmosphere, frozen, rovers
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
content/scientist/he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 3 từ chung (ship, sail, away)
  ý 2 → ô 3 "đoạn 3" · 5 từ chung (lunar, eclips, earth, shadow, moon)
  ý 3 → ô 5 "đoạn 5" · 2 từ chung (today, evidenc)
content/scientist/he-mat-troi-va-trong-luc/02-trong-luc-giu-ta-tren-mat-dat.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 3 "đoạn 3" · 2 từ chung (gravity, pull)
  ý 2 → ô 2 "đoạn 2" · 2 từ chung (mas, pull)
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (heavy, thing, fall)
content/scientist/he-mat-troi-va-trong-luc/03-trong-luc-giu-cac-hanh-tinh.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 3 "đoạn 3" · 3 từ chung (off, straight, lin)
  ý 2 → ô 4 "đoạn 4" · 4 từ chung (sun, gravity, pull, inward)
  ý 3 → ô 5 "đoạn 5" · 5 từ chung (gravity, shap, path, through, spac)
content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 2 từ chung (earth, axi)
  ý 2 → ô 3 "đoạn 3" · 4 từ chung (hemispher, lean, toward, sun)
  ý 3 → ô 1 "đoạn 1" · 2 từ chung (season, com)
content/scientist/he-mat-troi-va-trong-luc/05-mat-trang-va-thuy-trieu.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 3 từ chung (moon, gravity, pull)
  ý 2 → ô 3 "đoạn 3" · 4 từ chung (earth, spin, bulg, day)
  ý 3 → ô 4 "đoạn 4" · 3 từ chung (sun, moon, tid)
content/scientist/he-mat-troi-va-trong-luc/06-to-va-xa-co-nao.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 7 từ chung (sun, diameter, about, hundr, nin, tim, earth)
  ý 2 → ô 4 "đoạn 4" · 6 từ chung (sun, about, hundr, tim, farther, moon)
  ý 3 → ô 5 "đoạn 5" · 3 từ chung (spac, mostly, empty)
content/scientist/he-mat-troi-va-trong-luc/07-mat-troi-o-giua.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 2 "đoạn 2" · 5 từ chung (long, ago, peopl, still, earth)
  ý 2 → ô 4 "đoạn 4" · 2 từ chung (telescop, evidenc)
  ý 3 → ô 5 "đoạn 5" · 3 từ chung (scientist, chang, idea)
content/scientist/he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md
  ô: 1 "đoạn 1" · 2 "đoạn 2" · 3 "đoạn 3" · 4 "đoạn 4" · 5 "đoạn 5"
  ý 1 → ô 1 "đoạn 1" · 4 từ chung (know, need, liquid, water)
  ý 2 → ô 2 "đoạn 2" · 3 từ chung (earth, distanc, sun)
  ý 3 → ô 4 "đoạn 4" · 2 từ chung (mar, cold)
```
</details>

### content-editor B (bài 5–8, 08/12, nháp AI)
Bài 5–8 viết lại theo K1–K16; chỉ sửa bốn file bài và phần bài 5–8 của `_topic.md`. Không chạy lệnh nào (không có shell): mọi số đếm là đếm tay, dev chạy `ids`, `validate`, `validate --key-points`, `terms`, `tts`, `build` để kiểm lại.

| Bài | Bậc | Trượt trước → sau | K14 đếm tay (từ) | Đoạn / từ EN | EN · VI dài nhất (ký tự) |
| --- | --- | --- | --- | --- | --- |
| 05 Mặt Trăng và thuỷ triều | viết lại chữ | 8/16 (K1 K2 K3 K4 K5 K10 K13 K15) → 0 | 3 (tide, bulge, spring tide) | 5 / 226 | ≈ 250 (đoạn 4) · ≈ 254 (đoạn 5) |
| 06 To và xa cỡ nào | viết lại chữ | 7/16 (K1 K3 K5 K6 K13 K15 K16) → 0 | 3 (scale model, diameter, distance) + squeeze (extra) | 5 / 199 | ≈ 234 (đoạn 2) · ≈ 254 (đoạn 2) |
| 07 Mặt Trời ở giữa | viết lại chữ | 8/16 (K1 K3 K4 K5 K6 K13 K15 K16) → 0 | 2 mới (telescope, theory; model học ở bài 6) | 5 / 213 | ≈ 255 (đoạn 4) · ≈ 253 (đoạn 4) |
| 08 Sao Hoả có sự sống không? | viết lại chữ | 8/16 (K1 K3 K4 K5 K10 K13 K15 K16) → 0 | 4 (liquid, temperature, atmosphere + rover extra; `frozen` thành chữ thường) | 5 / 200 | ≈ 242 (đoạn 5) · ≈ 250 (đoạn 5) |

Lưu ý K14 bài 06: máy có thể đếm 4 (scale model, diameter, distance, squeeze), trong trần. Lô 1 K8/K10/K13: đã tự kiểm từng câu; ghép ý chính với câu đầu: 05 (đoạn 2, 3, 4), 06 (đoạn 2, 4, 5), 07 (đoạn 2, 4, 5), 08 (đoạn 1, 2, 4). Mỗi bài có dòng `> Câu hỏi trục:` dưới `## Đọc` (đoạn cuối trả lời) và dòng tự kiểm dưới `## Ý chính`. Không dùng cú pháp miễn `>` nào.

**id bỏ (3):** bài 05 `cfa7ba5c-318c-450e-8ce8-732ee40a860d` (từ `neap tide`); bài 06 `af5f9337-edf6-46b6-9a6d-aa9c60c446ba` (từ `kilometre`); bài 08 `4ea8ebab-d6d5-4fea-aba4-82979b14f800` (từ `frozen`). Bài 07: không bỏ id.

**version tăng (2):** bài 05 q3 (1 → 2, đổi nhãn lựa chọn "In about half a day"), bài 05 q4 (1 → 2, câu "Big spring tides come only at full Moon." vẫn đáp án sai). Mọi chỗ khác giữ version (chỉ đổi lời giải thích, gợi ý, chữ cùng nghĩa).

**khối mới, `id:` để trống:** bài 06 từ `squeeze` (extra, hình dùng lại `read_p5`). Không khối mới khác.

**hình mới → designer:** không có hình mới. Ảnh giữ nguyên; bài 05 hình `read_think_smaller` giờ chỉ còn một chỗ dùng; bài 08 `read_think_ice` còn hai chỗ (bỏ từ `frozen`); hình thẻ từ `kilometre` (06) và `neap tide` (05) và `frozen` (08) nếu đã vẽ riêng thì dư, designer quyết bỏ hay để dành.

**`_topic.md`:** chỉ thêm hai dòng `>` ghi chú SK-133 dưới Lộ trình bài 05 (bỏ `neap tide`, q3 q4 tăng version) và bài 07 (phần Đọc không còn tên người). Chưa đụng các `correction` (vẫn khớp chữ mới). Đề xuất cho content-editor A: nếu bài 1–4 còn dùng từ `spring tide`, `bulge`, `diameter`, `scale model` ở chỗ nào thì nhớ rằng bài 5, 6 là nơi học các từ này (K14 thứ tự học); và dòng "Bài 4 … Mạch ý" của `_topic.md` không cần đổi.

**[CẦN KIỂM] mới:** 05 (quả bóng nước, hai chiếc đèn, hai bạn kéo xe); 07 (xe nhanh vượt xe chậm, nói chuyển động lùi của Sao Hoả); 08 (đống lửa trại cho khoảng cách và độ ấm). Bỏ [CẦN KIỂM] về độ dài ngày Sao Hoả (bài 08, câu q5, vì chữ đã bỏ).

**ảnh hưởng test app → ios-dev:** `neap tide` (05) và `kilometre` (06) và `frozen` (08) không còn là từ; nếu test hay fixture đếm từ vựng hay tìm theo `term_keys` thì cập nhật. Chơi và dạng câu hỏi không đổi.

**chưa chắc:** (1) các số ký tự và từ ở trên là đếm tay, đoạn gần 260 ký tự (05 đoạn 4, 5; 06 đoạn 2; 07 đoạn 4) có thể vượt vài ký tự khi máy đếm; (2) K15 đếm "câu thông tin" theo cảm tính, có thể máy bắt đoạn 4 của bài 08 và đoạn 4 của bài 05; (3) bài 08 `stop.question` giữ nguyên chữ, trong khi đoạn ba không còn nói "thin air"; câu vẫn tự đứng được vì nêu trong đề; (4) cần máy chạy `validate --key-points` để xác nhận 0 `key_point_picture`.

### content-editor A (bài 1–4 và _topic.md, 08/12, nháp AI)
Bài 1–4 viết lại chữ theo K1–K16; sửa bốn file bài và `_topic.md` (các `correction`, Lộ trình và ghi chú bài 1–4). Không chạy lệnh nào (không có shell): mọi số đếm là đếm tay, dev chạy `ids`, `validate`, `validate --key-points`, `terms`, `tts`, `build`. Số "trước trượt" của bài 2, 4 là tự chấm bản cũ (chưa có bản rà riêng); bài 3 theo bản rà mẫu B1; bài 1 theo dòng tự chấm trong bài.

| Bài | Bậc | Trượt trước → sau | K14 đếm tay (từ) | Đoạn / từ EN | EN · VI dài nhất (ký tự) |
| --- | --- | --- | --- | --- | --- |
| 01 Làm sao biết Trái Đất tròn | viết lại chữ | 14/16 → 1/16 (K11 nhẹ ở `q4_none`) | 4 (evidence, curve, lunar eclipse, horizon) | 5 / 216 | ≈ 248 (đoạn hai) · ≈ 254 (đoạn bốn) |
| 02 Trọng lực giữ ta trên mặt đất | viết lại chữ | ≈ 6/16 (K1 K8 K9 K14, thiếu trục, thiếu dòng K10) → 0 | 4 (gravity, force, mass, weight) | 5 / 202 | ≈ 230 (đoạn hai) · ≈ 235 (đoạn hai) |
| 03 Trọng lực giữ các hành tinh | viết lại chữ | ≈ 10/16 (K1 K2 K3 K4 K9 K10 K12 K13 K15 K16) → 0 | 4 (orbit, galaxy, Milky Way, spacecraft ở thẻ Chơi; `straight` là từ thường) | 5 / 207 | ≈ 245 · ≈ 250 (đoạn năm) |
| 04 Vì sao có mùa | viết lại chữ (giữ khung SK-101) | ≈ 7/16 (K1 K8 K9 K14 K15, thiếu trục, độ dài đoạn quá trần) → 0 | 4 (axis, tilt, hemisphere, equator); `slant` còn là chữ thường, đếm tay có thể tính thành 5 | 5 / 217 | ≈ 250 (đoạn ba) · ≈ 245 (đoạn năm) |

Máy `terms` ước tính từ số HEAD của dev (chưa chạy lại): bài 01 6 → 4 (bỏ `sphere`, đổi nhãn thẻ "Bottom hidden" thành "Bottom out of sight" để `hidden` hết bị đếm); bài 02 5 → 4 (đổi thẻ "Pebble" thành "Apple"); bài 03 4 → 3 (bỏ `path`); bài 04 7 → 4 (bỏ `season`, `slant`; đổi nhãn thẻ "Tilted axis", "Summer" thành "The axis is tilted", "It is summer"). Dev chạy `terms` để xác nhận. Ghép ý chính với câu đầu đoạn (đếm tay): 01 (đoạn 2, 3, 5), 02 (đoạn 1, 2, 4), 03 (đoạn 3, 4, 5), 04 (đoạn 2, 3, 1). Mỗi bài có `> Câu hỏi trục:` dưới `## Đọc` (đoạn cuối trả lời), dòng tự chấm dưới `## Ý chính`, và dòng `> K10: dựa trên đoạn n` ở mọi câu Khởi động, Quiz, câu hỏi mở. Không dùng cú pháp miễn `>` nào. Lô 1 K8/K10/K13: đã tự kiểm từng câu (ý chính không có "X là Y"; giải thích có "so/because" hoặc so sánh; câu nhiều đáp án gọi tên đủ đáp án; q1 là câu "định nghĩa → tên" duy nhất mỗi bài).

**id bỏ (5, đều là khối từ vựng):** bài 01 `sphere` `b1617910-31bc-416f-9d58-505b2da8c833` (Discoverer đã dạy; chữ nay nói "ball"); bài 02 `astronaut` `2b7c6984-c2f8-4583-8e72-e1d2558b87f6` (từ thêm, giữ như chữ thường); bài 03 `path` `a85f89ce-a462-4757-b425-9b6a5e09ad9e` (từ thường, K14); bài 04 `season` `6f26ac1b-50e5-4768-ac5b-21564f55d364` (từ của Discoverer *Hệ Mặt Trời* bài 2) và `slant` `a9f03420-6bc3-45d0-a686-69812d4e731f` (chữ thường). Bài 01 `horizon` từ core thành từ thêm, không bỏ id. Từ Scientist #2 dựa vào (`gravity`, `orbit`, `Milky Way`, `surface`, `temperature`): không bỏ từ nào (`surface`, `temperature` học ở Discoverer và bài 8, không thuộc bài 1–4). Bài 01 không còn dạy `sphere`: Scientist #2 bài 4 có lựa chọn `sphere`, đếm tay có thể thành 4 (vẫn ≤ 4); dev chạy `terms content/scientist/cac-vi-sao-va-vu-tru`.

**version tăng (2):** bài 02 Chơi `arrange` (1 → 2: thẻ `arrange_pebble` thành `arrange_apple`, đổi `slot arrange_s1`); bài 03 `q1` (1 → 2: hai thẻ nhiễu `horizon`, `shadow` thành `force`, `mass`). Mọi chỗ khác chỉ đổi lời, giữ version (kể cả bài 01 như đã ghi trong bài; nhãn thẻ bài 01 "Bottom hidden" → "Bottom out of sight", bài 04 "Tilted axis" → "The axis is tilted", "Summer" → "It is summer" cùng nghĩa, giữ version).

**khối mới có `id:` trống:** không có. (Thẻ `arrange_apple` và hai thẻ bank `q1_force`, `q1_mass` của bài 03 là khối con không có `id`.)

**hình mới → designer:** (1) bài 02 thẻ Chơi `arrange_apple`: ảnh thật một quả táo đỏ nguyên quả trên nền trơn sáng, chụp cận, vuông, không nhãn dán, không chữ, CC0/PD/CC BY (từ khoá: single red apple plain background); thay ảnh hòn sỏi cũ. (2) bài 03 thẻ q1 `q1_force`, `q1_mass`: dùng lại ảnh bài 02 (diều kéo dây, tảng đá) nên không tìm mới, nhưng kiểu ảnh thật lẫn với hai thẻ giấy cắt `q1_orbit`, `q1_galaxy`: designer quyết giữ hay vẽ giấy cắt lại cho cả bộ. Hình dư (nếu đã vẽ): bài 02 ảnh hòn sỏi `arrange_pebble`; bài 03 hai hình giấy cắt `q1_horizon`, `q1_shadow`. Ảnh `read_p5` bài 02 giờ 2 chỗ, bài 03 `read_p2` 2 chỗ, bài 04 `read_p1` 2 chỗ.

**[CẦN KIỂM] mới (pm cộng vào `docs/cho-duy.md` mục 9):** bài 01 (đồi tròn và bạn đi qua đồi; đồng xu quay ngang trước đèn pin; kiến trên quả bóng lớn; `fact` "một giờ đi bộ" tới đường chân trời); bài 02 (đội kéo co đông người kéo mạnh hơn; cặp sách đầy nặng tay hơn cặp rỗng); bài 03 (Trái Đất đi nhanh hơn máy bay phản lực nhiều lần, ba mươi ki-lô-mét mỗi giây so với khoảng một phần tư); bài 04 (Trái Đất quay như con quay nghiêng; đèn pin rọi thẳng cho vệt nhỏ sáng).

**ảnh hưởng test app → ios-dev:** (1) bài 04 đoạn một không còn từ in đậm (trước có `seasons`); `SK101ScientistUITests` chạm từ in đậm ở đoạn một cần xem lại nếu dùng bài thật; từ vựng bài 04 còn bốn (bỏ `season`, `slant`), bài 03 ba core (bỏ `path`), bài 02 bốn (bỏ `astronaut`), bài 01 bốn (bỏ `sphere`). (2) Bài 03 `q1` đổi nhãn hai lựa chọn nên số lựa chọn giữ bốn, nhãn khác. (3) Nhãn thẻ Chơi đổi: bài 01 `arrange_low`, bài 02 `arrange_pebble` → `arrange_apple`, bài 04 `arrange_tilt`, `arrange_summer`. (4) `KeyPointPicturesTests` (dòng `he-mat-troi-va-trong-luc/*` trong `QuizWaveOneTests.swift`): ý chính của cả bốn bài đổi chữ, ghép ý chính với đoạn theo câu đầu mới (xem trên). (5) Đoạn bốn bài 04 `stop.after: 3` giữ; số đoạn giữ năm ở cả bốn bài.

**chưa chắc:** (1) mọi số ký tự và từ là đếm tay, đoạn gần 250 (bài 01 đoạn hai, bài 03 đoạn năm, bài 04 đoạn ba) có thể lệch vài ký tự khi máy đếm; (2) ghép ý chính bằng đếm tay: bài 02 ý một ↔ đoạn một chỉ hơn đoạn hai khi "everything", "pull" không bị coi là chung; bài 04 ý ba ↔ đoạn một dựa trên "season", "come" (hai gốc, đúng mức tối thiểu) và ý một ↔ đoạn hai chỉ hơn đoạn ba một gốc, máy có thể báo `key_point_picture`; (3) K15 đếm câu "ý mới" theo cảm tính, câu đầu đoạn năm bài 02, 03 và câu cuối đoạn bốn bài 04 có thể bị máy tính nhiều hơn ba; (4) K11 nhẹ: bài 03 q1 vẫn có thẻ `orbit`, `galaxy` giấy cắt đứng cạnh `force`, `mass` ảnh thật; bài 01 `q4_none` (xem dòng tự chấm bài 01); (5) bài 02 đoạn ba bỏ ý "khối lượng không đổi trên Mặt Trăng" và con số "sáu lần" để đủ K15, K16; người duyệt chuyên môn xem có cần đưa lại không; (6) bài 04 đoạn năm bỏ "miền bắc nước Úc" (còn Việt Nam và Ca-na-đa); (7) bài 04 `slant` vẫn là chữ ở đoạn bốn và lựa chọn `q3_slant` nên hand K14 có thể tính 5.

### tester chấm lại rubric (08/12, trước TTS)
Kết luận: **PHẢI SỬA** (bài 02 trượt 2 tiêu chí nặng; bài 05 đạt có góp ý). Chưa chạy `tts`/`build`; chưa sửa `content/`. Máy đối chiếu: `validate --key-points` chủ đề 0 lỗi, 0 `key_point_picture`; `terms` K14 bài 01..08 = 4·4·3·4·2·2·2·4 (không vượt trần 4); `rubric_*` chỉ còn 1 cảnh báo (02:165).

**Bài 02 `trong-luc-giu-ta-tren-mat-dat` (chấm đủ K1–K16): trượt K5, K4 (nặng).**
- **K5 (nặng), 02:110–165 (cả 5 đoạn Đọc):** không đoạn nào có câu hỏi dẫn (`grep "^text.en:.*?"` chỉ ra câu ở bước Thí nghiệm 02:364, không phải Đọc); câu hỏi duy nhất là `stop.question` 02:95 (Dừng lại nghĩ, không tính). Không phải mạch kể (một vật qua thời gian). Rubric Scientist: ≥ 1 câu hỏi dẫn trong đoạn đọc hoặc mạch kể. Dòng tự chấm (02:31) ghi 0/16 là sai. Hướng: biến một câu khẳng định thành câu hỏi bé tự hỏi (ví dụ đoạn hai: "Does only Earth pull?" hoặc đoạn bốn "Do heavy things really fall faster?" trước câu trả lời); giữ từ nối đã có (So ở đoạn ba, năm: đạt ≥ 2).
- **K4 (nặng, ngờ), 02:165:** "Astronauts float because they fall around Earth with their station." ý ẩn (rơi quanh mà không chạm đất), không có so sánh, cũng không có dòng `>` "không có so sánh an toàn"; q6 `explanation_correct` (02:668) lặp lại đúng câu này. Bé có thể suy ra "trạm đang rơi xuống đất" mà không nối với bài 3. Hướng: một so sánh quen (bóng ném ngang rất nhanh thì đất cong đi mất, bài 3 dạy sau, nên chỉ cần câu đỡ) hoặc ghi lối thoát K4 và để bài 3 giải; câu so sánh mới cần `> [CẦN KIỂM]`.
- K1 (nhẹ, góp ý), 02:119: đoạn hai mở bằng "Everything pulls on everything else, and more stuff pulls harder." là điều mới chứ chưa phải điều quen (đã ghép ý chính nên đổi cần cẩn thận). K1 (nhẹ), 02:165: máy báo `rubric_lead_sentence` vì "Gravity" ở câu đầu đoạn năm; gravity đã học ở đoạn một nên là báo giả; thêm `> K1: gravity đã học ở đoạn một` (SK-135) là đủ.
- K13 (nhẹ), 02:668: `explanation_correct` q6 chép gần nguyên câu đoạn năm (02:165), tuy có "because". K12 (nhẹ), 02:465: gợi ý q2 "Compare how much mass…" dùng đúng thuật ngữ vừa dạy làm lời dẫn.
- Đạt: K2, K3, K6 (máy: không `rubric_sentence_length`), K7, **K8** (ý một "Everything falls towards the centre of Earth, pulled by gravity.": che gravity còn "pulled by"; ý hai, ba không thuật ngữ), K9, **K10** (q1–q6 đều hỏi điều ở đúng đoạn; q4 "pebble/apple" khớp đoạn bốn), **K11**, K13 (q2–q5 có so/because), K14 = 4, K15, K16 (một số mỗi đoạn, "one sixth" có mốc).

**Bài 05 `mat-trang-va-thuy-trieu` (chấm đủ K1–K16): đạt, không trượt nặng; góp ý nhẹ.**
- K2/K5 (nhẹ, góp ý), 05:168: đoạn năm trả hai câu hỏi ("same time each day?" và trục "What makes the sea rise and fall…"); câu chốt "That is how the Sun and Moon keep the sea moving." không theo từ câu trước (nói về 50 phút muộn, không nhắc Mặt Trời). Trục đã được trả lời ở đoạn hai, ba; nếu muốn đoạn cuối trả lời trục thì chốt bằng "Moon pulls two bulges, Earth spins through them, so the sea rises and falls twice a day".
- K11 (nhẹ), 05:444: q4 "Big spring tides come only at full Moon." thắng thua ở chữ "only". K11 (nhẹ), 05:492: lựa chọn "Only the Moon matters, and it is closest then" gộp một ý bé không nghĩ thật ("closest then"). K10 (nhẹ), 05:501: feedback "At new Moon the Moon looks dark" đoạn bốn không nói.
- Đạt: K1 (đoạn một mở bằng bãi biển; đoạn hai "The Moon pulls on all of Earth."), K3 (tides, bulges đứng sau lời tả), K4 (bóng nước, hai ngọn đèn, hai bạn kéo xe, đều có `[CẦN KIỂM]`), K5 (trục 05:89; câu hỏi dẫn "Why two?" 05:105 và 05:168; từ nối So, Then), K6, K7, **K8** (ba ý 10·11·10 từ, không dạng "X là Y"), K9, **K10** (q3 đã bỏ số "mười hai tiếng rưỡi", q4 đổi câu hỏi theo đoạn bốn), **K13** (q1–q6 đều có so/because hoặc dùng lại so sánh; q2 nói đủ ba đáp án), K14 = 2 (máy), K15, K16.

**Soát nhanh 6 bài còn lại (01, 03, 04, 06, 07, 08):**
- **K8:** ba ý chính của cả sáu bài đạt (che thuật ngữ còn ý; không "X is called Y"). Góp ý K9 (nhẹ), 08:31: "Earth's distance and thick air keep its water from freezing." thiếu "from the Sun" nên "distance" lơ lửng; bé nói lại khó.
- **K13 (DOK 2–3, `explanation_correct`):** đạt 30 câu (q2–q6 của sáu bài) có "so/because/like" hoặc nêu đủ đáp án (01 q3, 08 q2 nêu cả hai đáp án đúng). Chỉ 08:405 (q2) và 06:578 (q3) không có từ nối nhưng nêu cách giải; không xếp lỗi.
- Ngoài phạm vi nhưng tiện thấy, **K5 (nặng), `04-vi-sao-co-mua.md:172–223`:** đoạn Đọc không có câu hỏi dẫn (đoạn một chỉ có "But that is not the reason. The real reason starts with how Earth leans." không phải câu hỏi); cùng lỗi với bài 02. → content-editor A xem lại khi sửa 02.

**Cần sửa trước TTS:** (1) 02 K5; (2) 02 K4 (hoặc ghi lối thoát); (3) tuỳ chọn K1/K13/K12/K11 nhẹ ở trên; (4) 04 K5. Sau khi sửa, tester chấm lại 02 (và 04 nếu đổi), chạy lại `validate --key-points`.

### dev pha A (08/12; chưa TTS, chưa build; swap đầu lượt 13,4 / 14 GB, free 0,6 GB)
(dev 08/12, `content-cli` có SK-135 K8; số "trước" là mục `dev số trước` ở trên; đo trên cây làm việc lúc 08/12 chiều, bản chép HEAD ở scratchpad cho phần so sánh.)

**`ids`:** 1 id mới: bài 06 từ `squeeze` (`bd938b91-eff2-4011-9708-a9662d03fbde`, dòng 839). **`git diff` dòng `-id:`:** đúng 8 id content-editor báo bỏ (sphere b1617910, astronaut 2b7c6984, path a85f89ce, season 6f26ac1b, slant a9f03420, neap_tide cfa7ba5c, kilometre af5f9337, frozen 4ea8ebab). Không dòng `-id:` nào ngoài danh sách.

**`validate`:** toàn kho 273 file: 0 lỗi, 1365 cảnh báo. Chủ đề này (`--min-app-version 0.4.0 --key-points`): **0 lỗi, 66 cảnh báo (trước 87)**. Không lỗi nào "chờ designer" (validate không kiểm khoá ảnh; `images check` là việc khác).

**Cảnh báo theo mã, trước (HEAD) → sau:**
| mã | trước | sau |
| --- | --- | --- |
| `rubric_axis_question` | 8 | 0 |
| `rubric_key_point_name` (K8) | 0 | 0 |
| `rubric_lead_sentence` | 20 | 1 |
| `rubric_number_density` | 2 | 0 |
| `rubric_sentence_length` | 23 | 0 |
| `rubric_term_ceiling` | 3 | 0 |
| `read_paragraph_chars` | 6 | 0 |
| `age_words_en` (trần 15 từ) | 0 | **38** |
| `hint_too_long` | 0 | 2 |
| `key_point_picture` | 0 | 0 |
| `arrange_label_long`, `md_needs_check` | 16, 9 | 16, 9 (không đổi) |
Số "miễn" bằng `>`: dòng tổng `rubric: miễn …` không in ra cho chủ đề này, tức 0 chỗ miễn được dùng (có `> K8:` ở 02:35 và `> K16:` ở 02:96, 03:96 nhưng không có cảnh báo nào cần miễn, hoặc K8 không nằm trong số đếm; đừng tin dòng K8 là bằng chứng).

**`rubric_*` còn lại (1):** `02-trong-luc-giu-ta-tren-mat-dat.md:165` `rubric_lead_sentence`, `read_p5`: "Gravity does not stop where the sky ends." (có "gravity", thuật ngữ mới của bài). Sửa (mở bằng điều bé biết, ví dụ "Even high above the sky, ... ") hoặc miễn `> K1:`/`> K3:` trong khối đoạn 5.

**Cảnh báo mới `age_words_en` (câu EN > 15 từ), 38 chỗ, mọi chỗ là `feedback`/`explanation_*`/`hint` (không phải đoạn Đọc):** 01: 8 · 02: 5 · 03: 3 · 04: 2 · 05: 5 · 06: 8 · 07: 6 · 08: 1. Phần lớn 16 từ (19 chỗ), còn lại 17–21 từ (bài 06 q2 20 từ dòng 521, q4 21 từ dòng 634). Cách thêm "so …/because …" ở giải thích (K13) đẩy câu qua trần: cắt bỏ vế sau dấu phẩy hoặc tách hai câu. `hint_too_long`: 05:392 (19 từ, 2 câu), 05:450 (16 từ, 2 câu). Đây là cảnh báo, không chặn `build`; để content-editor quyết sửa hay giữ, tester xem K12/K13 khi cân.

**`--key-points`: 0 `key_point_picture`.** Bảng ghép (ý 1 · ý 2 · ý 3 → ô Đọc, điểm; `*` = sát ngưỡng: điểm 2 hoặc hơn ô nhì chỉ 1):
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| 01 | đoạn 2 (4) | đoạn 3 (3) | đoạn 5 (2)* |
| 02 | đoạn 1 (3)* | đoạn 2 (3) | đoạn 4 (3) |
| 03 | đoạn 3 (3) | đoạn 4 (3)* | đoạn 5 (3)* |
| 04 | đoạn 2 (3)* | đoạn 3 (4)* | đoạn 1 (2)* |
| 05 | đoạn 2 (3) | đoạn 3 (3) | đoạn 4 (4) |
| 06 | đoạn 2 (3)* | đoạn 4 (4) | đoạn 5 (3) |
| 07 | đoạn 2 (5) | đoạn 4 (4) | đoạn 5 (3) |
| 08 | đoạn 1 (4) | đoạn 2 (2)* | đoạn 4 (4) |
Lưu ý bài 04 ý 3 → đoạn 1 chỉ 2 từ chung ("season", "come") và các đoạn khác 0 (an toàn vì không ô nào gần); bài 01 ý 3 → đoạn 5 chỉ 2 từ ("clue", "agree"). Ios-dev đối chiếu `KeyPointPicturesTests` nếu muốn.

**K14 máy (`terms`, trần 4), trước → sau:** 01: 6 → **4** (evidence, curve, lunar eclipse, horizon) · 02: 5 → **4** (gravity, force, mass, weight) · 03: 4 → 3 (orbit, galaxy, spacecraft) · 04: 7 → **4** (tilted, axis, hemisphere, equator) · 05: 3 → 2 (bulges, spring tides) · 06: 2 → 2 (scale model, diameter) · 07: 2 → 2 (telescope, theory) · 08: 4 → 4 (liquid, temperature, atmosphere, rovers). **Không bài nào > 4** (01, 02, 04, 08 sát trần).

**Ngoài lô (nhóm Scientist, 67 bài, so HEAD):** không bài nào ngoài lô có K14 đổi. Scientist #2 bài 4 (`04-dai-ngan-ha`) vẫn `disc`, `spiral arms` (bulge "đã gặp ở bài trước" như HEAD). Số bài vượt trần cả nhóm 22 → 19, ba bài giảm đều thuộc lô này; 19 bài còn lại là chủ đề khác (nợ cũ, không do lô).

**Ước lượng clip mới (so chuỗi Spoken bản mới với HEAD cùng chủ đề; `import` ra scratchpad, cận trên vì chưa tính chuẩn hoá và cache dùng chung):** EN ≈ 244 (tổng 986 chuỗi) · VI ≈ 240 (tổng 974). Đếm theo cache `content/.audio/index.json` hiện có: 254 EN / 251 VI chưa có.

### designer 08/12 (ảnh: táo thật, gỡ khoá mồ côi, khoá mới)
**File đã sửa:** `content/images/scientist/he-mat-troi-va-trong-luc/{lam-sao-biet-trai-dat-tron, trong-luc-giu-ta-tren-mat-dat, trong-luc-giu-cac-hanh-tinh, vi-sao-co-mua, mat-trang-va-thuy-trieu, to-va-xa-co-nao, sao-hoa-co-su-song-khong}.json` (`mat-troi-o-giua.json` không đổi); xoá `content/images/own/he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh.q1.q1_{horizon,shadow}.jpg` và hai `.svg` cùng tên ở `design/illustrations/he-mat-troi-va-trong-luc/svg/`; `design/illustrations/he-mat-troi-va-trong-luc/bai3.mjs` bỏ hai hàm và hai dòng `run` của hai hình đó.

**Ảnh mới: một.** Bài 02 `arrange.arrange_apple` (thay `arrange_pebble`): Wikimedia Commons, "Apple (1).jpg", tác giả Renee Comet (Photographer), Viện Ung thư Quốc gia Mỹ, **Public domain** (đã kiểm extmetadata ở nguồn khi `images fetch`), https://commons.wikimedia.org/wiki/File:Apple_(1).jpg. Một quả táo đỏ nguyên quả, còn cuống, nền trắng trơn, không tay, không nhãn dán, không chữ. `crop` `{left 0.19, top 0, width 0.667, height 1}` (gốc 2700×1800 cắt vuông 1:1, giữ trọn quả; ảnh sau xử lý 1024×1023). Không tìm thấy ảnh táo thật nào có sẵn trong repo (chỉ có táo vẽ giấy cắt ở `q4.q4_apple` và quả táo của Discoverer *Giác quan*, đều là hình vẽ), nên mới lấy từ Commons (tìm bằng `images search`, mười ứng viên, chọn ứng viên đầu). Hợp kiểu với năm thẻ Chơi còn lại (voi, núi, Mặt Trăng, Trái Đất, Mặt Trời): ảnh chụp thật vuông; thẻ táo nền trắng sáng nên nổi trên bảng như các thẻ kia. Chưa xem trên máy: thẻ táo nền trắng so với ảnh nền đen (Mặt Trăng) ở bảng chàm; thấy chói thì ios-dev/tester báo, tôi cắt lại.

**q1 bài 03 `q1_force`, `q1_mass`: giữ ảnh thật dùng lại, không vẽ giấy cắt.** Thêm mục `q1.q1_force`, `q1.q1_mass` = `same_as` + `lesson` trỏ tới hai ảnh của bài 02 (chuỗi diều CC0; tảng đá CC BY 2.0, tác giả jkiscycling; credit đi theo ảnh gốc). Lý do: (1) bộ q1 cũ đã là hai hình tối chàm (quỹ đạo, thiên hà) cạnh hai hình sáng (biển–trời, cây và bóng), nên bố cục "hai tối, hai sáng" không đổi, chỉ hai thẻ sáng nay là ảnh thật thay vì giấy cắt; (2) hai thẻ này là đúng ảnh của từ `force`, `mass` ở bài 02, bé gặp lại cùng hình cùng từ (K14: nhắc lại), vẽ lại sẽ thành hai hình khác cho cùng một từ; (3) vẽ giấy cắt lên nền chàm một chiếc diều và một tảng đá thì lạc ngữ cảnh với "quỹ đạo, thiên hà", còn nền sáng thì thành hai kiểu nền nữa; (4) mức K11 mà content-editor A nêu (hai thẻ ảnh thật, hai thẻ giấy cắt) không tạo tín hiệu loại trừ: đáp án `q1_orbit` và thẻ nhiễu `q1_galaxy` cùng kiểu, hai thẻ ảnh thật cùng là nhiễu, không có kiểu hình nào chỉ riêng đáp án đúng. Tester thấy K11 vẫn chưa ổn thì báo, vẽ lại hai thẻ trên nền chàm mất khoảng nửa buổi.

**Khoá gỡ (11), đều kiểm trước:** 01 `vocab.sphere` · 02 `vocab.astronaut`, `arrange.arrange_pebble` (thay bằng `arrange.arrange_apple`) · 03 `vocab.path`, `q1.q1_horizon`, `q1.q1_shadow` (và hai file own của hai thẻ cùng hai `.svg`) · 04 `vocab.season`, `vocab.slant` · 05 `vocab.neap_tide` · 06 `vocab.kilometre` · 08 `vocab.frozen`. Đã grep mọi file chọn ảnh (kể cả `same_as` + `lesson` sang bài khác, kể cả hình ghép) và mọi md: không chỗ nào còn trỏ tới khoá nào trong số này. `q1_horizon`, `q1_shadow` của **bài 01** (gốc của Scientist #2 bài 5 và của bài 02) và hai thẻ cùng tên ở bài 02 vẫn còn, không đụng. **Khoá thêm (1):** bài 06 `vocab.squeeze` = `same_as learn.read.read_p5` cùng bài (đặt vào chỗ `vocab.kilometre`).

**Đối chiếu khoá md ↔ file chọn ảnh** (script ở scratchpad dùng thẳng `checkMarkdown` + `imageRefs` + `SelectionSet.resolve` của content-cli; HEAD sạch 0/0/0): trước khi sửa (md mới, file chọn ảnh HEAD) lệch 11 thừa + 3 thiếu; **sau: cả 8 bài thiếu 0, thừa 0, con trỏ chết 0** (số khoá: 01 51 · 02 54 · 03 48 · 04 63 · 05 44 · 06 63 · 07 53 · 08 54).

**`images check` trước (HEAD) → sau (bản chép ở scratchpad, cache chép bằng clone, không ghi vào `content/.images`):** he-mat-troi-va-trong-luc lệch khung 0 → 0 · image_small 0 → 0 · image_reused 0 → 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0 → 0, 0, 0). Mỗi ảnh hiện một lần trong lượt Khởi động + Quiz. Khoá thêm không làm ảnh nào lệch khung hay dùng lặp.

**Cần dev (trước `build`):** chạy `images fetch content/images/scientist/he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat.json` trên cache chung `content/.images` để tải **ảnh táo** (một ảnh mới, cần mạng; bản chép của tôi đã tải thử được, 0 lỗi, giấy phép kiểm lại ở nguồn: PD). Ảnh hòn sỏi CC0 vẫn nằm trong cache cũ, không gỡ khỏi cache.

**Đề xuất cho content-editor:** (1) `02-…md` brief `arrange_apple` ghi "nền trơn sáng"; ảnh chọn nền trắng, đúng brief, không cần đổi. (2) Các dòng ghi chú/brief còn nhắc `arrange_pebble`, `q1_horizon`/`q1_shadow` của bài 03, `sphere`, `astronaut`... trong bảng "Hình dùng chung" của bài 02, 03 chỉ là lịch sử, không ảnh hưởng gói. (3) `q4.q4_pebble` (Quiz bài 02, hình vẽ) vẫn còn và đúng; `pebble` ở đó là lựa chọn, không phải thẻ Chơi.

### content-editor B vòng 2 (08/12, nháp AI)
Sửa bài 05–08 và hai dòng `_topic.md` (05 q5 trong `note` misconception; ghi chú bài 5–8). Không có shell: số từ đếm tay, dev chạy `validate`, `validate --key-points`, `terms` lại. Mọi chỗ sửa chỉ đổi chữ cùng nghĩa trừ các chỗ ghi `version`.

**1. Bài 05**
- K2/K5 `read_p5` (câu chốt): "That is how the Sun and Moon keep the sea moving." → "Two bulges and a spinning Earth keep the sea moving." (trả lời trục, đúng mạch "Earth must turn a bit more"). VI đoạn năm: "Vậy là Mặt Trời và Mặt Trăng giữ biển lên xuống mãi." → "Hai khối nước phồng và Trái Đất quay giữ biển lên xuống."; câu hỏi đầu VI rút "Biển có dâng cùng giờ mỗi ngày không?" để đoạn VI không vượt 260 ký tự (đếm tay ≈ 255; EN ≈ 247). Câu đầu đoạn không đổi.
- K11 q4: "Big spring tides come only at full Moon." → "Big spring tides come at full Moon, but not at new Moon." (đáp án vẫn Sai, `version` giữ 2). Giải thích, feedback_true, hint viết lại ngắn.
- K11 q5 lựa chọn gộp ý: "Only the Moon matters, and it is closest then" → "Only the Moon makes tides" (vẫn là ý sai `sun_no_tides`). Đổi ý lựa chọn nên q5 `version` 1 → 2. Bỏ [CẦN KIỂM] điểm cận địa (không còn nói tới).
- K10 q5_bright feedback: "At new Moon the Moon looks dark, yet tides are big then too." → "Big tides come from the line-up, not from a bright Moon." (chỉ dựa đoạn bốn).
- hint_too_long: 05:392 → "Think of two lamps. How far do you turn to see the next?" (12 từ); 05:450 → "Think of two friends pulling one cart together." (8 từ).
- age_words_en (5 chỗ, cũ → mới): q2 explanation_wrong 18 từ → "The Moon's pull makes two bulges, and Earth spins past both. So there are two high tides."; q4 explanation_correct / explanation_wrong / feedback_true (17, 19, 17 từ) → "…line up at new Moon too, so tides are big/add up" (≤ 14); q5 explanation_correct 17 → tách "The Sun and Moon pull together then, like two friends with a cart. So their tides add up."

**2. Tự soát K5, K10 bài 06, 07, 08:** K5 đạt cả ba (06: câu hỏi dẫn ở đoạn một, ba, bốn, đoạn năm trả lời trục "not drawn to scale"; 07: "But is that true?", đoạn năm "Strong evidence can change any idea"; 08: "Is any other planet like Earth?", đoạn năm nêu hai điều kiện). K10 các câu Khởi động/Quiz của ba bài đều dựa đoạn đọc hoặc là câu ôn có `recall_from`; không sửa. Một chỗ nhỏ K9: bài 08 ý chính hai (tester 08:31) "Earth's distance and thick air keep its water from freezing." → "Earth's distance from the Sun and thick air keep water liquid." (11 từ; VI cũng đổi). Ghép ý hai ↔ đoạn hai nay 3 từ chung (earth, distance, sun); `version` không áp dụng (ý chính). Dev chạy `--key-points` kiểm.

**3. age_words_en (câu > 15 từ, cũ → mới)**
- 06 (7 chỗ): w1 explanation_correct/wrong (16, 17 từ) rút "…far wider, so…"; w1 feedback_false rút còn 12; q2 explanation_correct 19 từ → tách hai câu "Yes. The Moon is a quarter of Earth's width. So four limes in a row match the football."; q3 explanation_correct/wrong tách ba câu; q4 explanation_correct 21 → "…about two metres long. So her Sun is taller than a door."; q5 explanation_correct/wrong tách hai câu; q6 feedback_true 20 → "In a true model, the Sun sits a whole pool away. So there is lots of empty space."
- 07 (6 chỗ): w2 explanation_correct (15) rút; w3 explanation_correct/wrong (18, 18) tách hai câu; q3 explanation_correct (17) tách; q4 explanation_correct (17) → "Like the Moon, Venus shows different parts of its lit side. That happens as it circles the Sun."; q6 explanation_correct (16) → "Earth spins, so the Sun seems to move, like trees from a car."
- 08 (câu 15 từ hoặc có gạch nối, rút để an toàn): w1 explanation_wrong, w3 explanation_correct, q3 explanation_correct, q4 explanation_wrong. Bài 08 không còn câu nào > 13 từ.
- Máy là nguồn đo cuối: nếu `age_words_en` còn báo chỗ nào, dev ghi file:dòng cho tôi.

**4. Dòng `>` bắt đầu bằng `K<số>:`:** bài 05–08 không có dòng nào (grep `^> *K\d+:` = 0). Đổi cách viết hai dòng gần mẫu: 05:119 "> K1 (SK-133)…" → "> Soát K1 (SK-133)…"; 05:165 "> K15 (đếm tay)…" → "> Soát K15 (đếm tay)…". Dòng tự chấm "> K1–K16 (SK-133, 08/12, vòng 2, …)" ở cả bốn bài đã thêm "vòng 2".

**5. `rubric_*` còn lại:** mục dev pha A chỉ có 1 cảnh báo (02:165, của bài A); bài 05–08 không có. Không thêm `> K1:` / `> K16:` nào.

**version đổi (vòng 2):** 05 q5 1 → 2. (05 q3, q4 giữ 2 như vòng 1.) Câu đầu đoạn đổi: không có.

**→ designer:** bài 05 `q5.q5_only_moon` đổi ý lựa chọn nên hình cũ "Mặt Trăng rất sát Trái Đất" không khớp. Brief mới trong bài: Trái Đất và một Mặt Trăng nhỏ ở hai bên khung, cách nhau vừa phải, không Mặt Trời, không lớp nước phồng (giấy cắt style E, cùng nền chàm). Cần vẽ lại một hình; hình tư duy tương tự, `alt` đã đổi ("Earth and the Moon alone in space"). Không còn hình nào khác đổi.

**[CẦN KIỂM] mới:** không. Bỏ [CẦN KIỂM] điểm cận địa của 05 q5 (không còn câu nói tới).

**chưa chắc:** (1) 05 đoạn năm VI sát 260 ký tự, nhờ máy đếm; (2) mọi số từ đếm tay, đặc biệt các câu 14–15 từ ở bài 06–08 có thể bị máy bắt nếu coi từ gạch nối ("red-brown") là hai từ; (3) 07 q6 giải thích dùng so sánh "cây nhìn từ xe" (có ở hint, không có trong đoạn đọc, đoạn ba dùng xe vượt xe): nếu tester coi là K10 thì đổi sang so sánh xe của đoạn ba.

### content-editor A vòng 2 (08/12, nháp AI)
Sửa bài 01–04 và đoạn ghi chú; không chạy lệnh (không có shell), mọi số từ/ký tự là đếm tay. `_topic.md`: không đổi gì (các `note` correction bài 2, 4 vẫn đúng với chữ mới; xem mục 3). Không đổi `id`, không thêm/bỏ khối.

**1. Bài 02** (`02-trong-luc-giu-ta-tren-mat-dat.md`)
- K5 đoạn bốn (`read_p4`): "Many people think heavy things fall faster." → "Do heavy things fall faster? Many people think so." (VI: "Vật nặng có rơi nhanh hơn không? Nhiều người nghĩ vậy."). Câu hỏi dẫn nằm ngay sau Dừng lại nghĩ; ghép ý ba (heavy, thing, fall) giữ.
- K4 đoạn năm (`read_p5`): thêm so sánh "Like a ball thrown very fast, the station keeps missing the ground." (VI: "Như quả bóng ném thật nhanh, trạm cứ rơi hụt mặt đất."), 12 từ; bỏ nửa "It reaches far into space and" khỏi câu hai để đoạn còn "It holds the Moon near Earth." (EN ≈ 257, VI ≈ 253 ký tự, sát 260). Dòng `> [CẦN KIỂM]` so sánh mới (đại bác của Niu-tơn) thêm trong khối `read_p5`. q6 `explanation_correct`: "…They float because they fall around Earth with the station." → "…They and the station keep falling, so they float." (VI "Họ và trạm cứ rơi mãi, nên họ lơ lửng."), không còn chép câu đoạn năm.
- K1 đoạn hai: đảo thứ tự hai câu đầu, nay mở bằng "A big tug-of-war team pulls harder than a small one." (điều bé quen), câu "Everything pulls on everything else, and more stuff pulls harder." xuống câu hai. **Câu đầu đoạn đổi** (ghép ý hai chỉ còn 2 từ chung: pull, harder; ngưỡng tối thiểu): dev chạy lại `validate --key-points`. Nếu máy báo `key_point_picture`, trả lại thứ tự cũ (chỉ tốn một dòng, K1 nhẹ).
- K1 02:165: thêm `> K1: "gravity" ở câu đầu đã học ở đoạn một…` trong khối `read_p5`; câu đầu giữ.
- K12 hint q2 (02:465): "Compare how much mass the Moon and Earth have." → "Which has more stuff in it, Earth or the Moon?" (VI đổi theo).
- `age_words_en` (≈ 6 chỗ, cũ → mới): w1 explanation_wrong 16 → 13 từ ("…so a far ship's bottom goes out of sight first."); q1 bank `q1_mass` feedback 16 → 13; `q1_horizon` feedback 18 → hai câu 10 và 5 ("The horizon is where sea and sky seem to meet. It is not a pull."); q2 explanation_correct 16 → 13 ("The Moon has less mass, so it pulls less and you weigh less."); q2 explanation_wrong 15 → 14; q3 explanation_wrong 16 → 12; q5 explanation_wrong 16 → 13. Giữ "so/because" ở các `explanation_correct`.
- Ghi chú đổi chữ để không thành lệnh miễn: 02:35 "> K8: …" → "> Soát K8: …" (và "K4:" giữa dòng → "Soát K4:"), 02:96 "> K16: …" → "> Soát K16: …". Dòng `> K10: dựa trên …` giữ. Câu đầu đoạn ghi ở dòng 36 cập nhật theo chữ mới, kèm dòng "Vòng 2" tóm tắt.

**2. Bài 04** (`04-vi-sao-co-mua.md`): K5 đoạn một: "Many people guess that Earth is closer to the Sun in summer." → "Is Earth closer to the Sun in summer? Many people guess so." (VI: "Mùa hè, Trái Đất có gần Mặt Trời hơn không? Nhiều người đoán là có."). Câu đầu "Every year, the seasons come back." không đổi; ghép ý ba giữ. Đoạn một EN ≈ 205, VI ≈ 222 ký tự. Khung SK-101 (năm đoạn, một Dừng lại nghĩ, thí nghiệm, câu hỏi mở) giữ. `age_words_en` (3 chỗ): w2 explanation_correct 16 → 14; w3 explanation_wrong 16 → 13 ("The answer is a loop, because speed and pull together make an orbit."); q5 feedback 16 → 10 ("Australia and Japan are about the same distance from the Sun."). Dòng "K4:" ở 04:159 đổi thành "Soát K4 và K5 (vòng 2…)". Các câu 14–15 từ còn lại (04:526, 04:702) không > 15.

**3. Bài 01, 03 tự soát.** K5: bài 01 có "So how do we know Earth is round?" (đoạn một), "Then why does the ground look flat?" (đoạn năm), đoạn cuối trả lời trục; bài 03 có "So why does it not fly away into space?" (đoạn một), đoạn cuối "So gravity is why planets keep circling the Sun." Đạt, không đổi chữ đoạn. K10 Khởi động/Quiz: đạt cả hai bài (mọi câu dựa đoạn đã đọc hoặc `recall_from`; q5 bài 01 "a flat plate can cast a round shadow too" dựa đoạn ba + Dừng lại nghĩ đồng xu). Chỉ sửa `age_words_en` (đều `feedback`/`explanation`, không đổi đáp án, giữ `version`): bài 01 (7 chỗ: feedback_true w2 17 → 13; q1 bank `q1_curve` 19 → 13, `q1_shadow` 18 → 12; q3 feedback 16 → 14 hai chỗ; q4 feedback 16 → 13; q5 feedback 17 → 12; VI các chỗ đổi theo); bài 03 (4 chỗ: q1 `q1_galaxy` feedback 17 → 14, explanation_wrong 17 → 12; w2 explanation_correct 15 → 14; q6 explanation_wrong 16 → 14; và câu 14 từ ở multi_choice "Only the Moon circles Earth…" → 13 cho chắc). Bài 01: đổi dòng 37 "> K4:" → "> Soát K4:"; bài 03: 03:96 "> K16:" → "> Soát K16:". Thêm một dòng "Vòng 2 (08/12)" dưới `## Ý chính` của bài 01, 03; bài 02 có dòng "Vòng 2" kèm "tự chấm 0/16"; bài 04 ghi vòng 2 ở dòng "Soát K4 và K5".

**4. Máy nguồn cuối:** số từ đếm tay; nếu `age_words_en` còn báo, dev ghi file:dòng cho tôi (mục dev pha A chỉ ghi số theo bài, không có danh sách file:dòng nên tôi tìm bằng cách đọc từng câu `hint`/`feedback`/`explanation_*`).

**5. Nợ SK-135 (Scientist #2):** `content/scientist/cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau.md`: dòng "SK-130 vòng 2, cảnh báo `rubric_lead_sentence`…" (cũ ở dưới `read_p3`, ~169) dời lên khối `read_p2` (sau dòng ghi chú alt, ~159), mở bằng `> K1:`. Không đổi chữ trẻ đọc, không đổi clip.

**6. Hình (đề xuất designer):** `arrange_apple` (bài 02) brief ghi ảnh đã chọn ("Apple (1).jpg", Renee Comet/NCI, PD, nền trắng); bỏ nhắc `arrange_pebble` ở brief `q4_pebble`. Bài 03 `q1_force`/`q1_mass`: brief ghi "giữ ảnh thật dùng lại (designer 08/12)", không vẽ giấy cắt. Không có hình mới.

**version đổi (vòng 2):** không có (chỉ đổi chữ cùng nghĩa; hai bản tăng của vòng 1 giữ: 02 `arrange` 2, 03 `q1` 2). **Câu đầu đoạn đổi:** chỉ 02 `read_p2` (và 02 `read_p4` thành câu hỏi, cùng các từ ghép) cho dev chạy lại `--key-points`; 04 `read_p1` giữ câu đầu. **[CẦN KIỂM] mới:** bài 02 đoạn năm (trạm vũ trụ như quả bóng ném thật nhanh, cứ rơi hụt mặt đất; đại bác Niu-tơn).

**chưa chắc:** (1) 02 `read_p5` EN ≈ 257 ký tự và VI ≈ 253, sát 260, nhờ máy đếm (nếu vượt, bỏ câu "It holds the Moon near Earth." nhưng q6 hint đang dựa vào nó, nên sửa hint thay); (2) ghép ý hai ↔ `read_p2` còn 2 từ chung; (3) q6 giải thích mới "They and the station keep falling" ngắn hơn câu đoạn năm, tester xem còn đủ K13 và K4 không; (4) VI "trạm cứ rơi hụt mặt đất" cần nghe thử khi TTS.

### designer vòng 2 (08/12)
- **Hình vẽ lại:** bài 05 `q5.q5_only_moon` (lựa chọn "Only the Moon makes tides", version 2): Trái Đất ở trái, Mặt Trăng nhỏ ở phải khung, cách nhau vừa phải, nền chàm, không Mặt Trời, không nước phồng, không chữ/số/mũi tên. Khớp brief và `alt` mới ("Earth and the Moon alone in space"). Cùng khung 820×1024 và nền với ba lựa chọn q5 còn lại.
- **File đổi:** `design/illustrations/he-mat-troi-va-trong-luc/bai5.mjs` (hàm `q5OnlyMoon`), `design/illustrations/he-mat-troi-va-trong-luc/svg/mat-trang-va-thuy-trieu.q5.q5_only_moon.svg`, `content/images/own/he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu.q5.q5_only_moon.jpg` (giữ tên, ghi đè), `content/images/scientist/he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu.json` (đổi `title`, `note` mục `q5.q5_only_moon`). Khoá không đổi tên nên không gỡ khoá/file nào.
- **Kiểm (bản chép cache ở scratchpad, không đụng `content/.images`):** khoá md ↔ file chọn ảnh bài 05: 44/44, thiếu 0, thừa 0, không trỏ chết. `images fetch` 0 lỗi (1 hình xử lý mới); `images check`: lệch khung 0, image_small 0, image_reused 0 (như lượt trước). Mỗi ảnh hiện một lần trong lượt.
- **Dev trước build:** `images fetch content/images/scientist/he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu.json` (để cache `content/.images` nhận ảnh mới; ảnh cũ của khoá này chỉ còn là mục thừa trong cache, không ai trỏ).

### tester kiểm vòng 2 rubric (08/12)
Kết luận: **ĐẠT RUBRIC** (không còn lỗi nặng; 3 góp ý nhẹ). Chỉ đọc + `validate --key-points` + `terms`; không chạy `tts`/`build`, không sửa `content/`. Máy: `validate` chủ đề 0 lỗi, 29 cảnh báo, **0 `key_point_picture`**, `rubric_*` chỉ còn 1 miễn có chủ đích (02:174); `terms` K14 bài 01..08 = 4·4·3·4·2·2·2·4, 0 bài vượt trần.
- **Lỗi nặng lượt trước, hết:** 02 K5 (02:~150 "Do heavy things fall faster? Many people think so." mở đoạn bốn, đúng sau Dừng lại nghĩ); 02 K4 (02:~165 "Like a ball thrown very fast, the station keeps missing the ground." + `> [CẦN KIỂM]` đại bác Niu-tơn; q6 `explanation_correct` không còn chép đoạn năm); 04 K5 (04:21 "Is Earth closer to the Sun in summer? Many people guess so."). 02 `read_p5` không còn cảnh báo độ dài.
- **Lỗi nhẹ lượt trước, hết:** 02 K1 (đoạn hai mở "A big tug-of-war team…", `--key-points` vẫn ý 2 → ô 2, 3 từ chung), 02 K12 (hint q2 "Which has more stuff in it…"), 02 K13 (q6), 05 K2/K5 (đoạn năm kết "Two bulges and a spinning Earth keep the sea moving."), 05 K11 q4/q5, 05 K10 feedback, 08 K8/K9 ý 2 ("Earth's distance from the Sun and thick air keep water liquid.").
- **K5 cả 8 bài:** có trục EN+VI dạng câu hỏi, có câu hỏi dẫn (01 "So how do we know…?", 02, 03 "So why does it not fly away…?", 04, 05, 06 "How far is the Moon…?", 07 "But is that true?", 08 "Is any other planet like Earth?"), đoạn cuối trả lời trục (06 "So they are not drawn to scale", 08 "A planet needs liquid water and gentle warmth"). Đạt.
- **K10 nhanh 01, 03, 06, 07, 08:** mọi câu Khởi động/Quiz dựa đoạn đọc hoặc `recall_from`. Đạt, trừ một góp ý nhẹ dưới.
- `> K<số>:` : chỉ 1 lệnh miễn, **02:174 `> K1:`** (có lý do: "gravity" đã học đoạn một). Các dòng `> K10:` là ghi chú, không phải mã miễn. 02:35, 02:96, 03:96 đã thành "Soát …".
- `id`: `git diff -U0` ba chủ đề chỉ đúng 12 dòng `-id:` (974a995c, 7d5302f8, 8e81f91a, 9f0a1bc2, b1617910, 2b7c6984, a85f89ce, 6f26ac1b, a9f03420, cfa7ba5c, af5f9337, 4ea8ebab) + 2 `+id:` (`bd938b91` squeeze; `a1e58b1d` food_pipe, bài 02 Hô hấp). `version` tăng đúng: 02 `arrange`, 03 q1, 05 q3, q4, q5; không chỗ nào khác (kiểm theo `git diff` dòng `version:`).

Còn lại (nhẹ, không chặn):
1. **K10 (nhẹ), 07:616–618 (q6, "Is Na right?"):** hint và giải thích dùng "trees seen from a moving car", đoạn ba (07:179) dùng "a fast car passing a slow one". Cùng ý chuyển động tương đối nhưng so sánh mới. Đạt vì q6 là DOK 3 áp ý vào cảnh mới và "Earth spins" đã ở w1; nếu muốn chặt: "Like a slow car that seems to slide back, the Sun only seems to move." (dùng lại hình đoạn ba).
2. **age_words_en (nhẹ, máy báo, không chặn build):** 01:627 (16 từ), 06:471 (16 từ), 07:495 (16 từ), trần 15; còn 3 chỗ sau vòng sửa, cắt một vế.
3. **image_brief_keywords (nhẹ), 02:232** `arrange.arrange_apple` thiếu "Từ khoá tìm ảnh (EN): …" (designer chọn ảnh rồi, việc ghi chú).

### dev pha B1 (08/12; validate, terms, TTS; không build; swap lúc bắt đầu 13,65 / 14 GB, free 0,67 GB; TTS tuần tự)

**Danh sách từ thường (pm quyết, SK-134):** `tools/content-cli/data/non-concept-words-en.txt` thêm `dust`, `sunlight`, `clue`, `fast`, `faster`, `rest`, `skip`, `skipping`. Danh sách chỉ nhận **từng từ** (khoá gốc), mà `plant`, `rock`, `space`, `race`, `running` là từ mang khái niệm ở chủ đề khác, nên **không** thêm từ lẻ: thêm hỗ trợ **dòng nhiều từ = miễn đúng nhãn đó** (dòng có dấu cách; `words.ts` `nonConceptPhrases`, `analyze.ts` một điều kiện) với ba dòng `plant eater`, `space rock`, `running race`. Không thêm `fern`, `mammoth`. `test/terms.test.ts` 13 pass. Chạy `terms` cả nhóm Discoverer + Scientist trước/sau: bài ngoài lô đổi K14 chỉ một: `discoverer/nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao` 4 → 3 (bỏ "melting faster"; trần 3, giảm). Scientist: không bài nào đổi. Không từ nào thành mất khái niệm (kiểm tay: bản đầu thêm "plant" lẻ làm nhãn "leafy plant" ở `cay-song-the-nao/08` mất chữ plant, nên đã bỏ).
**`ids`:** ba chủ đề 0 id mới. `git diff -U0` `^[-+]id:` ba chủ đề: 12 dòng `-` (id đã báo bỏ) + 2 dòng `+` (`a1e58b1d…`, `bd938b91…`), không id cũ nào đổi giá trị.
**`validate` toàn kho:** 0 lỗi, 1310 cảnh báo, rubric miễn 11 chỗ (rubric_lead_sentence 10, rubric_number_density 1). Từng chủ đề `--min-app-version 0.4.0 --key-points`: exit 0, **`key_point_picture` = 0** cả ba.
**Cảnh báo theo mã, HEAD → pha A → sau vòng 2 (ba chủ đề cộng, mã còn khác 0):** `rubric_axis_question` 17 → 0 → 0 · `rubric_lead_sentence` 23 → 3 → 0 (nay miễn 2: Scientist `02:174`, Discoverer khung-long `01:157`; ho-hap `03:156` dòng `>` không còn cần, máy không báo) · `rubric_term_ceiling` 9 → 4 → 1 · `rubric_number_density` 2 → 0 → 0 · `rubric_sentence_length` 23 → 0 → 0 · `rubric_key_point_name` 0 → 0 → 0 · `age_words_en` 0 → 44 → 3 · `hint_too_long` 3 → 6 → 1 · `read_paragraph_chars` 6 → 0 → 0 · `key_point_picture` 2 → 1 → 0.
**Còn lại (file:dòng):** `rubric_term_ceiling` khung-long/01:209 (4 > 3: dinosaurs, fern, timeline, mammoth); `age_words_en` he-mat-troi-va-trong-luc 01:627, 06:471, 07:495 (câu `explanation_wrong` 16 từ, tối đa 15); `hint_too_long` khung-long/03:408 (q1 hint 11 từ, 2 câu); ngoài ra `image_brief_keywords` he-mat-troi-va-trong-luc/02:232 (brief hình `arrange.arrange_apple` thiếu "Từ khoá tìm ảnh (EN)"). Không còn `rubric_*` nào khác, không `read_paragraph_chars`.
**K14 máy cuối (trần):** Scientist #1: 4, 4, 3, 4, 2, 2, 2, 4 (trần 4). khung-long: 4 (vượt, trần 3), 3, 3, 3, 3. ho-hap: 1, 3, 3, 2 (cộng bài lưu kho `04-giu-phoi-khoe` không đổi). `cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau` `read_p2`: **nay được miễn** (validate chủ đề đó: 0 lỗi, rubric miễn 6 chỗ; dòng `>` ở 159 đã đúng khối).
**Dòng `^> K[0-9]+:`:** các dòng `> K10:` (scientist/he-mat-troi 01, 02, 03, 04, nhiều dòng) là ghi chú giải thích K10/K13, **không** là lệnh miễn (máy chỉ đọc K1 và K9 như miễn). Dòng miễn có hiệu lực: scientist/he-mat-troi 02:174 (K1), discoverer/khung-long 01:157 (K1), scientist/cac-vi-sao-va-vu-tru 02:159 (K1); dòng thừa vô hại: discoverer/ho-hap 03:156 (K1; "faster" nay là từ thường nên máy không báo).
**Bảng ghép ý chính (ý 1, 2, 3 → đoạn; * sát ngưỡng: điểm ≤ 3 hoặc hơn đoạn kế ≤ 1 từ). Đổi so với HEAD: chỉ bài 02 (`[3, 2, 4]` → `[1, 2, 4]`); bảy bài kia giữ.**
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| 01 | đoạn 2 (4) | đoạn 3 (3) | đoạn 5 (2)* |
| 02 | đoạn 1 (3) | đoạn 2 (2)* | đoạn 4 (3) |
| 03 | đoạn 3 (3) | đoạn 4 (3)* | đoạn 5 (3)* |
| 04 | đoạn 2 (3)* | đoạn 3 (4)* | đoạn 1 (2)* |
| 05 | đoạn 2 (3) | đoạn 3 (3) | đoạn 4 (4) |
| 06 | đoạn 2 (3)* | đoạn 4 (4) | đoạn 5 (3) |
| 07 | đoạn 2 (5) | đoạn 4 (4) | đoạn 5 (3) |
| 08 | đoạn 1 (4) | đoạn 2 (3) | đoạn 4 (4) |
**TTS (cache giữ clip cũ, `--no-review`, VI tự kiểm ASR, chưa build):** EN **249 clip mới** (986 khác nhau, dùng lại 737), 9 phút 8 s. VI **243 clip mới** (974 khác nhau, dùng lại 731), 203 phút (tự kiểm 186 phút; máy chậm vì swap đầy). Tự kiểm: bị đánh dấu lần đầu 102, đổi seed 38, **còn đánh dấu 65 trong cả chủ đề; trong 243 clip mới: 29 còn cờ (28 `asr`, 1 `long_pause`)**. Báo cáo (ngoài git): `content/.audio/report-he-mat-troi-va-trong-luc-01_02_03_04_05_06_07_08-vi.json` (EN: `…-01_02_03_04_05_06_07_08.json`). Đáng nghe nhất (máy nghe khác chữ): "Rồi người ta nhìn trời bằng một dụng cụ mới… kính thiên văn" (đoạn 4 bài 07, nghe "kín"); "Biển có dâng cùng giờ mỗi ngày không? Không, triều lên…" (bài 05, nghe "dân", "chiều"); "Gần đường chạy quanh giữa Trái Đất… xích đạo" (bài 04); "Hơn hai nghìn năm trước, A-rít-tác…" (bài 07); "Ga-ni-mét" và câu "Ga-ni-mét là mặt trăng lớn nhất…" (bài 06, nghe "ganymed"); "Đúng rồi. Gỉ có màu đỏ nâu…" (bài 08, nghe "dĩ"); "Ngày nay, Sao Hoả trông như một sa mạc lạnh…" (bài 08, `long_pause`); "Các vì sao di chuyển trên trời đêm" (nghe "vị sao"); "Trong mô hình tỉ lệ của ta…" (bài 06); "Em hãy để ý bầu trời suốt một ngày…" (bài 02, nghe "lặng"). **File git theo dõi bị TTS đổi:** `tools/content-cli/tts-vi/variants.json` (+2395 dòng, cả ba chủ đề). `content/.build` và `content/.audio` ngoài git.
Chưa chạy `build`, `check-pack`, `images fetch` (chờ designer vẽ `q5_only_moon` bài 05 và đổi ảnh `q2_sky` khung-long/02). Sửa `tools/content-cli` (words.ts, analyze.ts, data) cần tester xem lại; đề xuất thêm test cho dòng nhiều từ.

### content-editor vòng 3 (08/12, nháp AI; sửa chữ cùng nghĩa, `id` và `version` giữ)
1. **01:627 `explanation_wrong`** (16 → 12 từ). EN: "Each place you see is a tiny part of a giant ball, so it looks flat." → "You see a tiny part of a giant ball, so it looks flat." VI: "Mỗi nơi em nhìn thấy chỉ là một phần nhỏ xíu của quả bóng khổng lồ, nên trông phẳng." → "Em chỉ thấy một phần nhỏ xíu của quả bóng khổng lồ, nên trông phẳng."
2. **06:471 `explanation_wrong`** (câu hai 16 → 12 từ). EN: "It is the width straight across the middle, like the row of Earths across the Sun." → "It is the width across the middle, like the row of Earths." VI: "Đó là bề rộng đo thẳng qua chính giữa, như hàng Trái Đất ngang qua Mặt Trời." → "Đó là bề rộng đo qua chính giữa, như hàng Trái Đất." (câu "The word is diameter." / "Từ cần điền là đường kính." giữ.)
3. **07:495 `explanation_wrong`** (16 → 12 từ). EN: "Venus changes shape like the Moon, and that only happens when it goes around the Sun." → "Venus changes shape like the Moon, because it goes around the Sun." VI: "Sao Kim đổi hình như Mặt Trăng, và điều đó chỉ xảy ra khi nó đi quanh Mặt Trời." → "Sao Kim đổi hình như Mặt Trăng, vì nó đi quanh Mặt Trời."
4. **07 q6 (K10: bỏ "cây nhìn từ xe", theo hình xe nhanh vượt xe chậm của đoạn ba).** hint EN: "Think about how trees seem to move past when you ride in a car." → "Think of a fast car passing a slow car. How does the slow car look?" · VI: "Em nghĩ xem khi ngồi trên ô tô, hàng cây bên đường như đang chạy lùi thế nào." → "Em nghĩ tới chiếc xe nhanh vượt chiếc xe chậm. Chiếc xe chậm trông thế nào?" `explanation_correct` EN: "…like trees from a car." → "Earth spins, so the Sun seems to move, like a car you pass." · VI: "Trái Đất tự quay, nên Mặt Trời chỉ trông như di chuyển, như chiếc xe em vừa vượt qua." `explanation_wrong` EN: "Earth's spin makes the Sun seem to move, like a slow car you pass." · VI: "Trái Đất tự quay làm Mặt Trời trông như di chuyển, như chiếc xe chậm em vừa vượt qua." Ghi chú DOK 3 cùng bài đã đổi theo.
5. **02:232 brief `arrange_apple`:** thêm "Từ khoá tìm ảnh (EN): red apple white background." trước "Ảnh đã chọn". Không đổi ảnh.
Cần sinh lại clip: 01:627, 06:471, 07:495, 07 q6 hint + hai `explanation`. Chữ trẻ đọc ở 02:232 không đổi (brief chỉ cho hoạ sĩ).

### dev pha B2 (08/12; sau vòng 3 content-editor và vòng 2 designer: TTS, images, build, check-pack; swap đầu lượt 14,8 / 16 GB, free 1,56 GB (cuối lượt 14,2 / 15 GB, free 1,15 GB); chạy tuần tự)
- **Kiểm:** `ids` 0 id mới. `validate` toàn kho 0 lỗi (1305 cảnh báo). `validate he-mat-troi-va-trong-luc --min-app-version 0.4.0 --key-points`: exit 0, **`key_point_picture` 0**, bảng ghép ý chính **không đổi** so với pha B1 (8 bài đúng bảng B1). Cảnh báo cuối của chủ đề: `arrange_label_long` 16, `md_needs_check` 9, `rubric_lead_sentence` 1 (miễn 02:174). **`age_words_en` 0, `hint_too_long` 0, `image_brief_keywords` 0, `rubric_*` khác 0.**
- **TTS vòng 3 (cache dùng lại, `--no-review`):** EN **6 clip mới** (01:627, 06:471, 07:495, q6 hint + hai explanation), VI **6 clip mới**; cờ ASR trong 6 clip mới VI: **1** (`asr`: "Từ cần điền là đường kính. Đó là bề rộng đo qua chính giữa, như hàng Trái Đất." máy nghe "cân điền" ở một seed; chữ đúng ở seed kia, lành). **Cả lượt (B1 + B2): EN 255 clip mới, VI 249 clip mới**; cờ ASR còn trong cả chủ đề VI: 66 (65 → 66, thêm câu trên). Báo cáo: `content/.audio/report-he-mat-troi-va-trong-luc-01_02_03_04_05_06_07_08-vi.json` (EN không hậu tố).
- **Ảnh:** `images fetch` cả `content/images/scientist/he-mat-troi-va-trong-luc` (8 file) cùng hai chủ đề Discoverer: 18 file, 229 ảnh khác nhau, **2 tải mới** (ảnh táo `arrange_apple` Commons, và `q2_sky` khung-long), **1 hình tự vẽ xử lý mới** (`q5_only_moon`), 0 lỗi. `images check` Scientist: **lệch khung 0, image_small 0, image_reused 0**.
- **Build:** bash, `--min-app-version 0.4.0 --require-lang en,vi`; phẳng `--out content/.build/pack` exit 0, `--split --out content/.build/pack-split` exit 0, `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` exit 0 (55087 file, 480,8 MB, không mạng). **`check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5658`) exit 0**, `check-pack.sh pack-split/remote` exit 0, **`check-bundle.sh pack-split` exit 0** (6561 file, 86 488 KB, sha256 đủ, 0 chủ đề tải về lọt vào).
- **`content_version`:** phẳng `be8983b93a53` → **`090476bfe185`**; tách (bundle và remote giống nhau) `33818473a2de` → **`2cddbfc529c1`**. 34 chủ đề. Asset 55077 → **55018**; ảnh WebP 5659 → **5658** (số mới đặt vào `CHECK_PACK_IMAGE_COUNT`; giảm vì khay `tray_armoured` bỏ và các hình thay). `version` chủ đề này `faedb64bf9b4` → **`2c6091bb3235`**.
- **`terms` test:** `tools/content-cli/test/terms.test.ts` thêm 1 test cho dòng nhiều từ (`space rock` được miễn đúng nhãn; `space` và `rock` đứng riêng vẫn là thuật ngữ; nhãn `giant space rock` không khớp thì không miễn). Trước 13 pass, **sau 14 pass, 0 fail**; `tsc -p tsconfig.json` exit 0. Không chạy `npm test` toàn bộ.
- **File git theo dõi do dev đổi trong B1 + B2:** `tools/content-cli/data/non-concept-words-en.txt`, `tools/content-cli/src/terms/analyze.ts`, `tools/content-cli/src/terms/words.ts`, `tools/content-cli/test/terms.test.ts`, `tools/content-cli/tts-vi/variants.json`. `content/.build`, `content/.audio`, `content/.images` ngoài git.
- **Cho ios-dev:** bundle mới `content/.build/pack-split/bundle` (`content_version` `2cddbfc529c1`); chủ đề đổi chữ và hình nên build lại app trước `BundledContentTests`. Không đổi cấu trúc gói, key, chữ ký nào. Không commit, không upload R2.

### ios-dev 08/12 (chung SK-132, SK-133, SK-134)
Test theo gói phẳng `090476bfe185` / tách `2cddbfc529c1`. Không sửa code app, `content/`, `tools/`, `packages/`; không đụng 4 file chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`). Không boot simulator, không chạy test. Chưa commit.

**File đổi (lượt này)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` (SK-133 + SK-134)
- `apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift` (SK-133)
- `apps/ios/ScienceKidsUITests/SK103ScientistTopic2UITests.swift` (SK-133: thân test fit dời sang helper chung, ý kiểm không đổi)
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (SK-134)
- SK-132 (sửa 08/12 sớm hơn, nay đã biên dịch): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/PlayPackTests.swift`, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/WordFitLayoutTests.swift`, `apps/ios/Packages/SKKit/Tests/ContentKitTests/LessonCoversTests.swift`

**1. `KeyPointPicturesTests`.** `keyPointPictures` của `reference-engine.mjs` trên 228 bài đang hiện của gói phẳng (đường của app: ô Học, không có thì câu đầu từng đoạn đọc): **177 bài lệch**, so bảng Swift sau sửa **0 dòng khác** (177 dòng, không trùng khoá; luật `moved == table.count` giữ). Đổi đúng 3 dòng như dev báo: `he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat` [3, 2, 4] → **[1, 2, 4]** (ý 1 "Everything falls towards the centre of Earth" ghép đoạn 1 "Let go of a ball, and it falls to Earth's centre", {fall, centre, earth}); thêm `khung-long/khung-long-an-gi-song-ra-sao` **[1, 2, 4]** (ý 3 ghép ô Staying safe, {show, footprint, walk, herd}); thêm `ho-hap/tho-khi-chay-nhay` **[1, 2, 4]** (ô Học đổi thứ tự, ý 3 ghép ô Muscles, {work, leg, need, oxygen}). Tám dòng Scientist #1 (bảy dòng ở khối SK-116, `vi-sao-co-mua` ở khối SK-101) và `khung-long/hoa-thach-ke-chuyen-khung-long` [1, 3, 4] dời xuống một khối chú thích SK-133/SK-134 cuối bảng, chỗ cũ để một dòng trỏ. Khớp bảng `--key-points` của dev pha B1 từng ô. Ô yếu nhưng không sai (ghi trong chú thích): `lam-sao-biet-trai-dat-tron` ý 3 {clue, agree}; `trong-luc-giu-ta-tren-mat-dat` ý 2 {pull, harder}; `vi-sao-co-mua` ý 3 {season, come}; `khung-long-an-gi-song-ra-sao` ý 2 hoà 3–3 giữa Plant-eaters và Meat-eaters, ô đứng trước thắng (→ content-editor: sửa câu đầu đoạn hay câu chính ô ở các bài này thì chạy lại `validate --key-points`).

**2. Test ghi cứng chữ.** Đối chiếu từng test với gói mới:
- `QuizWaveOneTests` `RecapTests.mythCardsOfTheTicketLessons` (`ho-hap/01`): đổi 2 giá trị mong đợi theo chữ mới: giải thích q6 "Your breath out is warmer, wetter and has less oxygen." → **"You keep some oxygen, so the air out has less."**; mục tiêu "I can say why my body needs air." → **"I can say what each breath does for me."** Giữ nguyên câu Na (sai), bốn từ breathe, oxygen, chest, gills (gói giữ), `ho-hap/03` Na đúng (gói: `true_false` answer true, speaker na). `SeededOrderTests.twoAttemptsShowAnotherOrder` (`ho-hap/01`) không ghi chữ, bài còn 3 câu một lựa chọn: không đổi.
- Không sửa (đọc từ gói, cấu trúc giữ, đã kiểm trên gói): `SK047FlowUITests` (`ho-hap/01` q4 vẫn có gợi ý; Tổng kết so với gói; `ho-hap/03` Na đúng; `khung-long/01` q1 có gợi ý), `SK047ShotsUITests` (`ho-hap/03` q2 bank vẫn có `q2_jumps`; `giu-phoi-khoe` lưu kho nên `testBreathing04` skip như trước; `khung-long/01` còn từ `million` như chú thích), `SK117DiscovererPlayUITests` (`khung-long/05` vẫn `axis` 6 ô), `SK101ScientistUITests` (bài mẫu: chỉ test fixture chạm từ in đậm đoạn một; bài 04 thật vẫn 5 đoạn, Dừng lại nghĩ sau đoạn 3, "Did you know?" đoạn 4, Chơi `row`, có thí nghiệm, câu hỏi mở 3 ý), `SK102ScientistTopic1UITests` (bài 2 có thí nghiệm, bài 3 có `order_sequence`, bài 4 năm đoạn), `ContentPackTests` (Scientist #1 vẫn 8 bài), `BundledContentTests` (bundle 4 chủ đề, `khung-long` 5 bài, `ho-hap` 4 bài đang hiện).
- Grep khoá/chữ cũ trong mọi test (`arrange_pebble`, `q1_horizon`/`q1_shadow`, `sphere`, `astronaut`, `path`, `season`, `slant`, `neap`, `kilometre`, `frozen`, `palaeontologist`, `nostril`, `ribs`, `exercise`, `pebble`, "Bottom hidden", "Tilted axis", `q5_only_moon`, `q5_crested`, `q2_sky`, `food_pipe`): 0 chỗ ghi cứng ngoài `WordFitTests` ("PALAEONTOLOGISTS" là chữ đo, không đọc gói).

**3. Test chơi trọn và đo fit.** Hai bài đề xuất đã có test chơi trọn đọc từ gói, nên không viết trùng: Scientist #1 bài 02 = `SK102.testLesson2WithExperimentToReward` (Chơi `axis` 6 ô có thẻ táo, thí nghiệm, quiz, câu hỏi mở, Thưởng); `khung-long/05` = `SK117.testDinosaursLesson5AxisSixToReward`; `ho-hap/01` = `SK047Flow.testDiscovererGoldenFlowWithHintAndRecap` (Tổng kết so với gói). Viết thêm cho bài khác của lô (Khởi động → Thưởng):
- `SK102ScientistTopic1UITests.testLesson5ToReward`: bài 5 *Mặt Trăng và thuỷ triều* (q3, q4, q5 đổi lựa chọn, `version` 2; hình `q5_only_moon` vẽ lại; Chơi `stack`).
- `SK117DiscovererPlayUITests.testDinosaursLesson2BasketsToReward`: `khung-long/02` (3 giỏ; q5 đổi đáp án đúng, `version` 2; q2 ảnh trời riêng) và `testBreathingLesson2RowToReward`: `ho-hap/02` (`row` 3 ô; từ mới `food_pipe`, bỏ `nostril`, `ribs`). Helper mới `playToRewardCheckingRecap`: Tổng kết so với gói (nhãn từng thẻ ý chính = ý chính EN, không thừa thẻ; trang 2 đúng tập từ mới của `word_list`, không từ nào khác; mục tiêu).
- **Đo fit Scientist #1:** `SK102ScientistTopic1UITests.testEveryParagraphWithVIFits` (40 đoạn, bật VI; mỗi đoạn một dòng `SK102 fit … gap x pt`, bảng tóm tắt `sk133-fit-summary`; **đỏ** nếu đoạn nào phải cuộn, cùng ba điều kiện của `testLesson4Paragraph5WithVIFits`). Thân test fit của SK103 dời thành `PackPlay.expectEveryParagraphFits` (SK102 file), SK103 gọi lại helper với tên đính kèm cũ (`sk130-fit-…`). Dự đoán: đoạn dài nhất bài 2 đoạn 5 (EN 256 / VI 252), bài 7 đoạn 4 (252 / 254), bài 7 đoạn 5 (235 / 260), bài 5 đoạn 5 (247 / 256); lô 1 đo 254/253 còn dư 40,7 pt, nên dự đoán mọi đoạn dư ≥ 30 pt.

**4. Build.** `sysctl vm.swapusage` trước: free 1 168 MB (sau build 1 232 MB). `cd apps/ios && xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData` → **`** TEST BUILD SUCCEEDED **`, exit 0** (07:01:57–07:02:20; log `apps/ios/build/sk133-134-build.log`). Biên dịch đủ 7 file test đổi (3 file SK-132 + 4 file lượt này), 0 lỗi, 0 cảnh báo ở các file đó (5 cảnh báo `appintentsmetadataprocessor` có sẵn). Bước nhúng: "Content pack embedded from …/content/.build/pack-split/bundle (6562 files)"; `ScienceKids.app/pack` `content_version` **`2cddbfc529c1`**, 4 chủ đề: `he-mat-troi-va-trong-luc` `2c6091bb3235`, `khung-long` `393f11cbc343`, `be-mat-trai-dat`, `goi-ten-va-nhom-dong-vat`. Simulator không boot.

**5. Lệnh cho tester (một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, không iPhone 16 Pro).**
1. `sysctl vm.swapusage` (free < 0,5 GB thì hoãn). Không chạy `content-cli build`/`tts` trong lượt. Gói hay code đổi sau 07:02 08/12 thì chạy lại lệnh build ở mục 4 trước.
2. `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì bấm VOLUME_DOWN 20 lần. Tắt tiếng SK-113: UI test tự bật qua `SKApp.make()`.
3. Từ `apps/ios` (không cần server):
```
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk133-134.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/SeededOrderTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsUITests/SK101ScientistUITests \
  -only-testing:ScienceKidsUITests/SK102ScientistTopic1UITests \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testLearnWaitsForTheVoice \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testDiscovererGoldenFlowWithHintAndRecap \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testClosingAtRecapKeepsTheLesson \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testOneLessonOfEveryOtherDiscovererTopic \
  -only-testing:ScienceKidsUITests/SK047ShotsUITests/testBreathing03 \
  -only-testing:ScienceKidsUITests/SK047ShotsUITests/testBreathing04 \
  -only-testing:ScienceKidsUITests/SK047ShotsUITests/testDinosaurs01 \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testDinosaursLesson5AxisSixToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testDinosaursLesson2BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testBreathingLesson2RowToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryBatch4LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/LessonUITests/testGoldenPathAllRight \
  2>&1 | tee build/sk133-134.log
```
   `SK102ScientistTopic1UITests` cả lớp = bản đồ 8 bài, bài 2 (chơi trọn, thí nghiệm), 3, 8, 5 (mới) tới Thưởng, bài 4 đoạn 5, **đo fit 40 đoạn** (mới). `SK047FlowUITests` chỉ 4 test chạm hai chủ đề (`ho-hap/01` cổng nghe + chơi trọn, `ho-hap/03`, `khung-long/01`); các test còn lại của lớp không chạm lô. `RecapTests` chứa test chữ `ho-hap/01`, `ho-hap/03`.
4. **Thời lượng ước tính:** unit ~3 phút; SK101 ~4; SK102 ~15 (đo fit ~5, như SK103 lô 1 292 s); SK047Flow 4 test ~10; SK047Shots ~3; SK117 4 test ~10; LessonUITests ~2. **Tổng ≈ 45–55 phút.**
5. **Đo fit:** `grep "SK102 fit" build/sk133-134.log` (hoặc đính kèm `sk133-fit-summary`). Đạt khi không dòng nào "DOES NOT FIT"; ghi 5 dòng chặt nhất vào Thảo luận. Đỏ ở đây là lỗi nội dung (→ content-editor rút đoạn), không phải lỗi test.
6. **SK-132:** `PlayPackTests`, `WordFitLayoutTests`, `LessonCoversTests` chạy trong lệnh trên; mong đợi in `PlayPackTests: 0 lessons without play, …`, `WordFitLayoutTests: N Discoverer fill_blank_bank, 2N banks`, `LessonCoversTests: … lessons of … topics; …`. Tester review: không làm yếu ý kiểm (SK-132 mục ios-dev 08/12).
7. Xong: `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

**Commit theo ticket (đề xuất cho tester):** SK-132: ba file SK-132 ở trên + ticket. SK-133/SK-134 (một commit chung hay hai): `QuizWaveOneTests.swift` (bảng có dòng cả hai ticket, chữ `ho-hap/01` của SK-134), `SK102ScientistTopic1UITests.swift`, `SK103ScientistTopic2UITests.swift` (SK-133), `SK117DiscovererPlayUITests.swift` (SK-134). Không lẫn 4 file chờ Duy.

**Chưa chắc.** (1) Ba test chơi trọn mới, test fit Scientist #1 và helper `playToRewardCheckingRecap` mới chỉ biên dịch, chưa chạy lần nào. (2) Phép so tập từ ở trang 2 Tổng kết dựa vào lưới từ Discoverer không lười (SK047 golden flow đã dùng `.exists` cho 4 từ `ho-hap/01`); nếu đỏ vì từ dưới mép màn chưa dựng thì báo, tôi đổi sang cuộn trước khi đếm. (3) Build kèm 4 file sửa dở của Duy (bay thẻ vào giỏ): `testDinosaursLesson2BasketsToReward` (3 giỏ) và `ho-hap/01` golden flow (2 giỏ) kéo thẻ vào giỏ, chạy qua code đó; đỏ ở bước giỏ thì xem có phải do phần sửa dở trước khi quy cho nội dung. (4) `build/DerivedData/Build/Products` có hai `.xctestrun` (bản `arm64-x86_64` cũ 06/12 và `arm64`); lệnh `-scheme` + `-destination id` dùng bản vừa build; nếu nghi, thay `-project/-scheme` bằng `-xctestrun build/DerivedData/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun`.

### tester 08/12 (nghiệm thu): KHÔNG ĐẠT, chưa commit
Không cần simulator: `validate` toàn kho exit 0, 0 lỗi (1305 cảnh báo); `--key-points` 0 `key_point_picture`; `terms` Scientist #1 đủ 4/4/3/4/2/2/2/4, không bài vượt trần 4; `git diff -U0 | grep '^[-+]id:'` 14 dòng, mọi id đều có trong khối "bỏ/thay" của hai ticket; vòng 3 (01:627, 06:471, 07:495, 07 q6) cùng nghĩa, không lộ đáp án, K10 ổn (07 q6 theo hình xe nhanh vượt xe chậm của đoạn ba); ảnh: `arrange_apple` Commons "Apple (1).jpg" Renee Comet, API Commons trả "Public domain" (đã kiểm trực tuyến), `q2_sky` CC0 có credit, `q5_only_moon` giấy cắt chỉ Trái Đất và Mặt Trăng, không chữ/số/mũi tên, không AI; `terms.test.ts` 14/14 pass, `tsc` exit 0; diff `tools/content-cli` đúng: dòng nhiều từ chỉ miễn đúng nhãn (`nonConceptPhrases`), danh sách chung không đổi.
Simulator (iPhone 16, một lượt, 07:06–07:40): unit 100% pass (KeyPointPictures, Recap, SeededOrder, PlayPack, WordFit, PackVoice, ArrangeFit/Pack, ContentPack, LessonCovers, BundledContent). UI pass: SK101 3/3; SK102: bản đồ, bài 2, 3, 5, 8, bài 4 đoạn 5; SK047Flow `testLearnWaitsForTheVoice`, `testDiscovererGoldenFlowWithHintAndRecap`; SK117 4/4; `LessonUITests` golden. **Đỏ: `SK102ScientistTopic1UITests.testEveryParagraphWithVIFits`.**
**Lỗi (→ content-editor):** bài 05 `mat-trang-va-thuy-trieu` đoạn 5 (EN 247 / VI 256 ký tự), bật VI trên iPhone 16: `card 174–753, subtitle bottom 735, bottom row top 745, gap 10.0 pt, DOES NOT FIT`. Phụ đề VI vẫn trên hàng nút (gap 10 ≥ 0) nhưng thẻ đoạn tràn xuống hàng nút 8 pt (753 > 745), phải cuộn. 39 đoạn còn lại vừa, hầu hết gap 30,3 pt (bài 1 đoạn 3, 4; bài 2 đoạn 5; bài 3 đoạn 5; bài 4 đoạn 5; bài 5 đoạn 4 đều 30,3). Năm dòng chặt nhất: bài 5 đoạn 5 gap 10,0 (đỏ); rồi các dòng gap 30,0–30,3 (bài 4 đoạn 5 của test cũ 30; bài 1 đoạn 3, bài 1 đoạn 4, bài 2 đoạn 5 30,3). Tái hiện: `SK102 fit` trong `apps/ios/build/sk133-134.log`. Mong đợi: rút đoạn 5 bài 05 cho vừa như các đoạn 246–256 ký tự khác (đoạn đó cao hơn một dòng; có lẽ do một dòng ảnh/EN tách dòng thêm). Sửa chữ thì phải qua TTS + build lại.
Chưa kiểm: bước kéo thẻ vào giỏ không phải nguyên nhân (không đỏ ở đó). Tiêu chí còn tick sau khi sửa xong đoạn trên.

### content-editor vòng 4 (08/12, fit)
Bài 05 `mat-trang-va-thuy-trieu`, đoạn `read_p5`; sửa chữ, `id`, `version`, ý chính giữ. Gộp hai câu đỡ giữa đoạn thành một, đếm tay.
- EN cũ (247): Does the sea rise at the same time each day? No, high tide comes about fifty minutes later. The Moon moves along its path while Earth spins. So Earth must turn a bit more to face the Moon again. Two bulges and a spinning Earth keep the sea moving.
- EN mới (200): Does the sea rise at the same time each day? No, high tide comes about fifty minutes later. The Moon moves along its path, so Earth must turn more. Two bulges and a spinning Earth keep the sea moving.
- VI cũ (256): Biển có dâng cùng giờ mỗi ngày không? Không, triều lên muộn hơn chừng năm mươi phút. Mặt Trăng đi dần trên đường của nó khi Trái Đất quay. Nên Trái Đất phải quay thêm một chút mới hướng về Mặt Trăng. Hai khối nước phồng và Trái Đất quay giữ biển lên xuống.
- VI mới (208): Biển có dâng cùng giờ mỗi ngày không? Không, triều lên muộn hơn chừng năm mươi phút. Mặt Trăng đi dần trên đường của nó, nên Trái Đất phải quay thêm. Hai khối nước phồng và Trái Đất quay giữ biển lên xuống.
- Giữ: câu đầu (không ghép ý chính, đoạn năm vốn không ghép), câu "fifty minutes" (K16), câu trả lời câu hỏi trục (câu cuối), một câu đỡ (K15), câu dài nhất 11 từ. Bỏ: "to face the Moon again" và "while Earth spins" (đã nói ở đoạn ba).
- K10: không dòng `> K10` nào dựa vào đoạn năm. q3 dựa vào đoạn ba (hình dùng lại `read_p5`, không đổi). `q2_moon_twice` (feedback "Mặt Trăng chỉ đi thêm một chút trên đường của nó") vẫn có căn cứ ở câu "The Moon moves along its path". Ảnh `read_p5` vẫn khớp.
- Cần làm lại: TTS đoạn `read_p5` (EN + VI), build, rồi đo lại `testEveryParagraphWithVIFits`. Dòng ghi chú đầu mục Đọc (EN dài nhất 250, VI dài nhất 254 ở đoạn năm) nay lỗi thời: VI dài nhất chuyển sang đoạn khác; máy đếm lại.

### dev vòng 4 (08/12; sau content-editor vòng 4 rút `read_p5` bài 05; swap đầu lượt 13,5 / 15 GB, free 1,54 GB; trước build free 0,69 GB; chạy tuần tự, không xcodebuild)
- **Kiểm:** `validate` toàn kho exit 0, 0 lỗi (1305 cảnh báo, rubric miễn 11 chỗ). `validate he-mat-troi-va-trong-luc --min-app-version 0.4.0 --key-points`: exit 0, **`key_point_picture` 0**; bảng ghép ý chính bài 05 **không đổi** (ý 1 → đoạn 2, ý 2 → đoạn 3, ý 3 → đoạn 4). Bài 05 không còn `read_paragraph_chars`, không `rubric_*` (còn `rubric_lead_sentence` 1 miễn đã có ở bài 02). Cảnh báo bài 05 chỉ `md_needs_check` 12, `arrange_label_long` 4.
- **Ký tự `read_p5` (máy đếm trên markdown):** EN **200** (cũ 247), VI **206** (cũ 256; editor đếm tay 208).
- **TTS (`import` lại chủ đề → `tts` EN rồi VI, `--no-review`, cache dùng lại):** EN **1 clip mới** (cả đoạn `read_p5`), VI **1 clip mới** (đoạn `read_p5`, 15,5 s). Cờ ASR clip mới VI: **1 `asr`** (máy nghe "dân / chiều lên / phòng" thay cho "dâng / triều lên / phồng": đúng kiểu nhầm đã gặp ở các clip khác, chữ đúng, lành). Cả chủ đề VI còn 66 cờ như B2 (không đổi). Lưu ý: `import` ghi JSON lồng `content/.build/json/scientist/he-mat-troi-va-trong-luc/scientist/he-mat-troi-va-trong-luc/`; lần đầu tôi lỡ trỏ `tts` vào bản JSON cũ (0 clip mới, đầu ra TTS bị ghi lại bản cũ), đã chạy lại đúng input mới.
- **Build:** bash, `--min-app-version 0.4.0 --require-lang en,vi`; phẳng exit 0, `--split` exit 0, `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` exit 0 (55087 file, 480,8 MB, không mạng). `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5658`) exit 0, `check-pack.sh pack-split/remote` exit 0, `check-bundle.sh pack-split` exit 0 (bundle 86 476 KB, 0 chủ đề tải về lọt vào).
- **`content_version`:** phẳng `090476bfe185` → **`38b2872f7752`**; tách (bundle và remote giống nhau) `2cddbfc529c1` → **`005edad8ddf5`**. `version` chủ đề `2c6091bb3235` → **`9716dcd053fc`**. Số ảnh 5658 không đổi.
- **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`content_version` `005edad8ddf5`); build lại app trước `BundledContentTests` rồi đo lại `testEveryParagraphWithVIFits`. Không đổi cấu trúc gói, key, chữ ký. Không sửa `content/`, `apps/ios`; không commit, không R2.

### tester vòng 2 (08/12)
Máy iPhone 16 (3E0435D8), swap free 1,16 GB. `build-for-testing` exit 0, app nhúng bundle `005edad8ddf5`. Một lượt `test-without-building` (result `apps/ios/build/sk133-134-r2.xcresult`): `SK102ScientistTopic1UITests/testEveryParagraphWithVIFits` pass, `testLesson5ToReward` pass; `BundledContentTests` 11 pass, `KeyPointPicturesTests` pass, `ContentPackTests` 16 pass (hai nhóm Swift Testing phải gọi riêng theo target nên chạy ở lệnh thứ hai/ba, cùng máy, không chạy lại test nào).
Fit (`SK102 fit`): 40 đoạn, 0 đoạn gap âm; bài 05 đoạn 5 (EN 200 / VI 206) gap 58,0 pt (vòng 1 đỏ). Chặt nhất 30,3 pt (bài 1 đoạn 3 và 4, bài 2 đoạn 5, bài 3 đoạn 5, bài 4 đoạn 5, bài 5 đoạn 4). Kết luận: đạt, đóng ticket.
