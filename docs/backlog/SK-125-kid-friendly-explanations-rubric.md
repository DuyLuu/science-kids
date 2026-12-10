# SK-125 · Giải thích cho trẻ: nguyên tắc "học sinh lớp 5", rubric K1–K16, rà mẫu, bài mẫu trước/sau

Trạng thái: **done** (11/12: giai đoạn 1 và giai đoạn 2 xong; viết lại 164/164, soi Explorer **64/64**; nợ còn lại ở `autopilot.md` A5, phần Explorer [SK-164](SK-164-explorer-debt-after-review.md)) · **giai đoạn 1 done `4806a59`** (07/12, Duy "Đúng, sửa hàng loạt") · **giai đoạn 2 done 11/12**: bước 0 xong (SK-126 `5320488`, SK-127 `fcefa58`, SK-128 + SK-129 `7dd9a71`), lô 1 xong (SK-130 `87c40a0`, SK-131 `100c039`); lô 2 xong 08/12 (SK-133 `e390a26`, SK-134 `29cedbd`; kèm SK-132 `e91cb76`, SK-135 `503c519`); lô 3 xong 08/12 (SK-136 `703ba65`, SK-137 `802f204`); lô 4 xong 08/12 (SK-138 `8c4d063`, SK-139 `dee6e31`, SK-140 `0fe51ca`; kèm SK-141 `097c02c`, SK-142 `5fe9210`); lô 5 xong 08–09/12 (SK-143 `623ab12`, SK-144 `8c0fe35`; kèm SK-145 `7e917fc`); lô 6 xong 09/12 (SK-147 `1e3a240`, SK-148 `18555ff`; kèm SK-149 `e3537cd`, SK-146 `b792845`); lô 7 xong 09/12 (SK-151 `3c5f095`, SK-152 `7374c3c`; kèm SK-150 `87e3a7b`, SK-153 `1609111`, nợ SK-147 `fd89440`); lô 8 xong 10/12 (SK-154 `99593bb`, SK-155 `f48adec`); lô 9 xong 10/12 (SK-156 `d0fc8f2`, SK-157 `ea57788`); lô 10 xong 10/12 ([SK-158](SK-158-rewrite-discoverer-12-light-shadows-rainbows.md) Discoverer #12 *Ánh sáng, bóng và cầu vồng* `63cbedc`, [SK-159](SK-159-rewrite-discoverer-13-sounds.md) Discoverer #13 *Âm thanh quanh ta* `6f4a264`); lô 11 xong 10/12 ([SK-160](SK-160-rewrite-discoverer-14-protecting-nature.md) Discoverer #14 *Bảo vệ thiên nhiên* `2e12b42`); **phần viết lại XONG 164/164 bài** (Scientist **67/67**, Discoverer **97/97**); **bước soi Explorer** (64 bài, 3 lô): lô E1 xong 10/12 ([SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md) Explorer #1–#3, 19 bài, commit `59ad5cc`); lô E2 xong 11/12 ([SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md) Explorer #4–#6, 20 bài, commit `eada77a`; Explorer 39/64); lô E3 xong 11/12 ([SK-163](SK-163-review-explorer-7-10-plants-growing-land-sky.md) Explorer #7–#10, 25 bài, commit `3ec02c9`); **bước soi Explorer XONG 64/64, giai đoạn 2 đóng** · Ngày: 2026-12-07 · Sửa: 2026-12-11 · Phụ trách: pm (triết lý, rubric, điều phối), content-editor (rà mẫu, bài mẫu) · Tester: pm nghiệm thu giai đoạn 1 (chỉ tài liệu, không có gì để chạy); tester từ giai đoạn 2
Nguồn: Duy 07/12 (nguyên văn dưới); [docs/learning-philosophy.md](../learning-philosophy.md) mục 1.3, 3.2, 3.3, 4, 6; `content/TEMPLATE.md` mục A; `syllabus-progression.md` mục 7, 8; bài `content/scientist/cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di.md`.

> Duy 07/12, sau khi đọc bài trên máy thật: "cần review lại tất những bài học, đặc biệt là bên discover vs scientist. t thấy những giải thích, cách dẫn dắt đang khó hiểu? phải đặt vô ngữ cảnh là cho trẻ em, phải update vô philosophy là ngữ cảnh là có giải thích những thứ phức tạp cho học sinh lớp 5. cách dẫn truyện, xây dựng quiz, nội dung được đưa ra phải phù hợp."

## Mục tiêu
Bé Discoverer và Scientist tự đọc là hiểu lời giải thích trong bài. Để vậy, team cần một nguyên tắc và một bộ tiêu chí kiểm được, Duy xem và gật giọng viết mới trên hai bài mẫu, rồi team mới sửa hàng loạt 164 bài (Explorer soi sau).

## Chẩn đoán ban đầu (phiên chính 07/12, bài sao Scientist #2 bài 1)
Bài đúng khoa học nhưng viết kiểu bách khoa:
- câu nào cũng là một sự kiện nối nhau;
- một bài dồn 5–6 thuật ngữ;
- ý chính nêu tên thay vì nêu ý ("Ngôi sao toả sáng nhờ phản ứng tổng hợp hạt nhân…");
- gần như không so sánh với thứ trẻ biết, không câu hỏi dẫn hay mạch kể;
- lời giải thích quiz nhắc lại định nghĩa.

## Phạm vi giai đoạn 1 (ticket này)
- **pm**: thêm nguyên tắc 8 vào `docs/learning-philosophy.md` mục 1.3; sửa "Bé là ai" 3.2, 3.3; đưa nguyên tắc 8 vào thứ tự ưu tiên mục 4; viết rubric K1–K16 (mục 6), sửa thành bản 1.1 theo kết quả rà; ghi chỗ cần sửa ở `content/TEMPLATE.md`, `syllabus-progression.md` (mục 6.5); `prd.md` mục 3, 4 thêm một dòng; ước lượng giai đoạn 2; `autopilot.md`, `cho-duy.md`.
- **content-editor (a)**: rà mẫu 6 bài Discoverer + 6 bài Scientist theo rubric, trải nhiều chủ đề, ưu tiên bài trừu tượng; kết quả thành bảng ở `docs/audit/`.
- **content-editor (b)**: viết lại 2 bài mẫu (Scientist bài sao, Discoverer bài trăng) dạng trước/sau ở `docs/audit/sk-125-mau-truoc-sau.md`: lời đọc EN + VI, ý chính, 2–3 câu quiz kèm gợi ý và giải thích.

## Ngoài phạm vi giai đoạn 1
- Sửa bất kỳ file nào trong `content/` (kể cả `TEMPLATE.md`, `_topic.md`) và `syllabus-progression.md`: làm ở bước 0 giai đoạn 2, sau khi Duy gật.
- `content-cli build`, `tts`, ảnh mới, `apps/`.
- Explorer (soi ở cuối giai đoạn 2).
- Mở ticket giai đoạn 2 (mở sau khi Duy gật; dùng mã kế tiếp, đề xuất SK-126 bước 0, rồi một ticket mỗi lô).

## Tiêu chí nghiệm thu giai đoạn 1
- [x] `docs/learning-philosophy.md` mục 1.3 có nguyên tắc 8 ghi "Duy 07/12"; 3.2, 3.3 "Bé là ai" sửa, có ghi bản cũ; mục 4 có nguyên tắc 8 trong thứ tự ưu tiên; mục 6 có K1–K16, mỗi tiêu chí có cách kiểm, ngưỡng theo lứa và ví dụ trượt trích từ bài thật. Kiểm: mở file, tìm "K16", "Duy 07/12".
- [x] Rubric có luật phân loại (giữ / sửa tại chỗ / viết lại chữ / dựng lại) và chỗ cần sửa ở `TEMPLATE.md`, `syllabus-progression.md` (mục 6.5). Kiểm: mục 6, 6.5.
- [x] `docs/audit/sk-125-ra-mau-discoverer.md`, `docs/audit/sk-125-ra-mau-scientist.md` mỗi file 6 bài, ≥ 4 chủ đề khác nhau; mỗi dòng trượt có mã K, trích nguyên văn, `file:dòng`; có bảng tổng theo tiêu chí. Kiểm: Discoverer 6 bài / 6 chủ đề, Scientist 6 bài / 6 chủ đề; bảng tổng ở cả hai file.
- [x] `docs/audit/sk-125-mau-truoc-sau.md` có 2 bài, mỗi bài: chấm K trước và sau, lời đọc trước | sau EN + VI, ý chính trước | sau, 2–3 câu quiz trước | sau (câu hỏi, lựa chọn, gợi ý, `feedback`, giải thích), số liệu trước → sau, bảng ghép ý chính, việc kéo theo, `[CẦN KIỂM]`. Kiểm: mở file; bài sao 3 câu quiz (q2, q4, q6), bài trăng có mục tương ứng.
- [x] Bản mẫu sau giữ luật: không "fire", "lửa", "cháy", "burn" cho sao (pm grep file mẫu: chỉ còn một chỗ ở dòng `[CẦN KIỂM]` số 5, giải thích vì sao tránh); đoạn đọc Scientist 5 đoạn, 236 từ EN, đoạn dài nhất 266 ký tự EN / 264 VI (trần 290 / 270; số đếm tay của content-editor, máy chưa đếm); K14 bài sao 3, bài trăng 2.
- [x] Không file nào trong `content/` bị sửa trong lượt này. Ba content-editor báo không sửa; `git status` đầu phiên 07/12 lượt 2 không có dòng nào dưới `content/`; tester kiểm lại `git status --porcelain content/` ngay trước commit GĐ 1 (kết quả ở Thảo luận).
- [x] `cho-duy.md` có mục chờ Duy gật giọng viết (mục 13), `autopilot.md` có dòng SK-125.
- [x] Ticket có ước lượng giai đoạn 2: chia lô, phần kéo theo TTS và ảnh, phần ảnh hưởng `validate --key-points` và test app.
- [x] Duy trả lời `cho-duy.md` mục 13 (gật giọng viết, hoặc chỉ chỗ sửa). Khi gật: pm đánh dấu done giai đoạn 1, mở ticket giai đoạn 2. **Duy 07/12, nguyên văn: "Đúng, sửa hàng loạt".** 13a gật; 13b–13e team quyết theo khuyến nghị, Duy đổi được (`cho-duy.md` mục 13, nay ở "Xác nhận không chặn"). Ticket giai đoạn 2 đã mở: SK-126–SK-131.

## Kết quả giai đoạn 1 (07/12)

### Rà mẫu theo rubric 1.0 (12 bài)
Chi tiết: [docs/audit/sk-125-ra-mau-discoverer.md](../audit/sk-125-ra-mau-discoverer.md), [docs/audit/sk-125-ra-mau-scientist.md](../audit/sk-125-ra-mau-scientist.md).

| | Discoverer (6 bài, 3 pilot) | Scientist (6 bài) |
| --- | --- | --- |
| Bài | *Đá và đất* 14 (lõi Trái Đất), *Não bộ* 02 (dây thần kinh), *Thời tiết* 03 (mùa mưa bão), *Cây sống thế nào?* 03 (lá làm thức ăn), *Nước đổi dạng* 05 (bay hơi), *Âm thanh* 05 (âm cao, thấp) | #1 03 (trọng lực giữ hành tinh), #3 07 (chu trình đá), #4 06 (dòng hải lưu), #8 05 (vi sinh vật), #6 06 (thích nghi), #9 02 (khí nhà kính) |
| Lượt trượt | 51 / 96, trung bình 8,5 tiêu chí mỗi bài (6–12) | 72 / 96, trung bình 12 (10–14) |
| Trượt cả 6 bài | K12 gợi ý, K13 giải thích, K15 mật độ | K2 một ý, K3 tên trước ý, K6 câu, K11 bẫy, K12, K13, K15 (17/30 đoạn) |
| Trượt 4–5 bài | K4 so sánh 5, K11 5, K2 4, K5 câu hỏi dẫn 4, K10 hỏi điều chưa dạy 4 | K4 5, K16 số 5, K1 mở bằng định nghĩa 4, K5 4, K9 4 |
| Thuật ngữ mới (K14) | trung bình 3,0; vượt trần 1 bài (*Mùa mưa bão*: 6) | trung bình 3,2 chắc (4,8 kể cả chưa chắc); vượt trần 1 bài chắc (*Thích nghi*: 5), 4 bài chưa chấm được vì chưa tra được "đã học" |
| So sánh đời thường | thiếu ở 5/6 bài | 0–2 mỗi bài; *Chu trình đá* không có chữ "like" nào |

Phát hiện chính:
1. **Cả hai nhóm cùng bệnh, Scientist nặng hơn.** Bệnh chung không nằm ở số thuật ngữ (trừ bài sao 8, *Mùa mưa bão* 6, *Thích nghi* 5) mà ở **mật độ** (đoạn nào cũng 4–5 sự kiện, không câu đỡ: K15 12/12 bài), **tên trước ý** (Scientist K3 6/6, ví dụ `khi-hau-tren-trai-dat/06:130` "**Cold currents** flow from the poles towards the equator."), **thiếu so sánh** (K4 10/12) và **thiếu câu hỏi dẫn** (K5 8/12).
2. **Quiz yếu đồng loạt ở cả 12 bài** (K12, K13 trượt 12/12): gợi ý chép câu chính hoặc lộ đáp án (`trai-dat-chuyen-dong/07:604` "Think about igneous rock that melts again, or gets worn away."; `am-thanh-quanh-ta/05:548` "Is high the same as loud?" là câu có/không quyết định đáp án); giải thích chép lại câu chính (`nuoc-doi-dang/05:384` "The water turns into water vapour in the air."); lời Na dùng "always" báo trước đáp án (`trai-dat-dang-nong-len/02:556`). K10 trượt 7/12: quiz hỏi điều Học chưa nói (*Mùa mưa bão* q3 đáp án "big waves").
3. **Có chỗ tốt để giữ:** "tấm chăn" (`trai-dat-dang-nong-len/02:145`), câu hỏi dẫn "So why does it not fly away into space?" (`he-mat-troi-va-trong-luc/03:105`), "but where did the water go?" (`nuoc-doi-dang/05:146`), "high or low is called pitch" (đặt tên sau ý, `am-thanh-quanh-ta/05:141`), gợi ý "Think of the egg white in the egg model." (`da-va-dat/14:58`).
4. **Phân loại** theo luật 1.1 (pm áp lại 07/12): Discoverer 1 dựng lại (*Mùa mưa bão*), 5 viết lại chữ; Scientist 3 dựng lại (*Chu trình đá*, *Dòng hải lưu*, *Thích nghi*), 3 viết lại chữ. Không bài nào "giữ" hay chỉ "sửa tại chỗ" (content-editor xếp *Lá làm thức ăn* là sửa tại chỗ).

### Bài mẫu trước/sau
[docs/audit/sk-125-mau-truoc-sau.md](../audit/sk-125-mau-truoc-sau.md) (nháp AI, content-editor 07/12; số đếm tay, chưa `validate`).

| | Bài sao (Scientist #2 bài 1) | Bài trăng (Discoverer #7 bài 4) |
| --- | --- | --- |
| K trượt trước → sau | 16 → 0 (K4, K15 đạt có điều kiện) | 11 → 0 (K10 đạt khi sửa thêm q2, q4) |
| Thuật ngữ mới | 8 → 3 (nebula, red giant, supernova) | 4 → 2 (new Moon, phase) |
| So sánh đời thường | 0 → 4 (bơm xe đạp, dung nham, xe hết xăng, xe tải) + 1 ở q6 (cây) | 1 → 3 (đèn pin và quả bóng, người chạy quanh sân, đi vòng quanh quả bóng dưới đèn) |
| Câu hỏi trục / câu hỏi dẫn | không → "Do stars last forever? · Sao có sống mãi không?" + 1 câu hỏi dẫn | 1 → "Vì sao trăng đổi hình?" + bản VI cũng là câu hỏi |
| Đoạn | 211 → 236 từ EN; đoạn dài nhất EN 262 → 266, VI 245 → 264 ký tự | ô Học ~189 → ~150 từ; bỏ ô "Đá Mặt Trăng" |
| Con số "tỉ năm" | 3 → 0 | không có |
| Ảnh | giữ 5 ảnh đoạn + 3 hình Dừng lại nghĩ; cần 3 hình giấy cắt mới (q3 ×2, q4 ×1) | không cần ảnh mới |

Cái giá (ghi ở đầu file mẫu cho Duy): bỏ "phản ứng tổng hợp hạt nhân", "sao lùn trắng", ô "Đá Mặt Trăng" và các con số "tỉ năm"; chữ đoạn đọc tăng nhẹ, ký tự VI sát trần.

## Giai đoạn 2 (mở 07/12 sau khi Duy gật; ước lượng gốc giữ dưới đây)

Ticket đã mở (07/12):
| Ticket | Việc | Agent |
| --- | --- | --- |
| [SK-126](SK-126-template-kid-friendly-rubric.md) | Bước 0: `content/TEMPLATE.md` theo 6.5 + hạ mức dưới core (13e) | content-editor |
| [SK-127](SK-127-progression-rubric-language.md) | Bước 0: `syllabus-progression.md` mục 7, 8 (K3, K4, K14, K6, 13e) | pm |
| [SK-128](SK-128-content-cli-terms-report-rubric-warnings.md) | Bước 0: báo cáo thuật ngữ theo thứ tự học (K14) + cảnh báo `validate` (câu dài, trần thuật ngữ, câu đầu đoạn, câu hỏi trục) | dev |
| [SK-129](SK-129-scientist-read-vi-char-ceiling.md) | Bước 0: đo lại trần ký tự VI đoạn đọc Scientist (~280) | designer |
| [SK-130](SK-130-rewrite-scientist-2-stars.md) | Lô 1 Scientist: #2 *Các vì sao và vũ trụ*, 8 bài, bắt đầu từ bài sao theo bản mẫu | content-editor, designer, dev, ios-dev, tester |
| [SK-131](SK-131-rewrite-discoverer-1-earth-surface.md) | Lô 1 Discoverer: #1 *Bề mặt Trái Đất*, 5 bài | content-editor, designer, dev, ios-dev, tester |
| [SK-132](SK-132-red-tests-after-sk124.md) | Nợ: 3 test đỏ nghi từ SK-124 (`PlayPackTests` 2, `WordFitLayoutTests` 1) + `LessonCoversTests` từ SK-120 | tester xác nhận → ios-dev |

### Kết quả lượt 07/12 (bước 0 + lô 1)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| SK-126 TEMPLATE | `5320488` | K1–K16, câu hỏi trục, core 2–4 / 3–5, trần ký tự 260/260 |
| SK-127 progression | `fcefa58` | mục 7 (K3, K4), mục 8 (K14 2·3·4, core, câu Scientist) |
| SK-128 `content-cli terms` + 5 cảnh báo `rubric_*` (warning) | `7dd9a71` | tester 2 vòng; npm test 722/722; `rules.json` trần ký tự en 270 / vi 265 |
| SK-129 trần ký tự | `7dd9a71` | EN ≈ ≤ 260, VI ≈ ≤ 260; máy thật 40/40 đoạn vừa |
| SK-130 Scientist #2 (8 bài) | `87c40a0` | tester 1 vòng; iPhone 16 UI 16 pass / 0 fail / 1 skip |
| SK-131 Discoverer #1 (5 bài) | `100c039` | tester 2 vòng (K8 ý chính 2 bài 04) |

- **Bài đã sửa: 13 / 164** (Scientist 8/67, Discoverer 5/97). Explorer chưa soi.
- **Rubric trước → sau** (tự chấm content-editor, tester chấm lại 4 bài):
  - Scientist #2: trượt 88/128 (trung bình 11,0/16) → 2/128 (hai K11 nhẹ: bài 06 thẻ `years`, bài 07 `q4_daytime`). K14 máy 24 → 21 (bài 01: 5 → 3; đếm tay 8 → 3). Cảnh báo: `read_paragraph_chars` 5 → 0, `rubric_axis_question` 8 → 0, `rubric_sentence_length` 17 → 0, `rubric_term_ceiling` 1 → 0, `rubric_lead_sentence` 15 → 5, `rubric_number_density` 5 → 1 (6 chỗ còn lại pm miễn, có dòng `>`).
  - Discoverer #1: trượt 43/80 (8,6/16) → 0/80. K14 máy 21 → 13 (bài 03: 7 → 3, bài 04: 7 → 3). Cảnh báo: `rubric_axis_question` 5 → 0, `rubric_term_ceiling` 2 → 0, `rubric_lead_sentence` 4 → 3 (pm miễn).
  - Tester chấm lại: Scientist 01, 05 đạt 16/16 (nhẹ: K2 đoạn 5 hai bài, K11 q1 + q2 bài 05 cùng kiểu định nghĩa, K16 "thousands" bài 05); Discoverer 02 đạt sau khi sửa K13 q1, q3; Discoverer 04 trượt K8 ở vòng 1, đạt vòng 2.
- **TTS:** EN 306, VI 306 clip mới (Scientist 199 / 198, VI 92 phút; Discoverer 107 / 108). 27 clip VI mới còn cờ ASR (`cho-duy.md` mục 8).
- **Ảnh:** 6 hình giấy cắt mới (bài sao `q3_wind`, `q3_magnet`, `q4_new`, thẻ từ `fuel`; bài màu sao `w2_dark`, `w2_same`), bỏ 3 hình và 1 ảnh CC BY (`q3_lmc`); Discoverer 0 ảnh mới (1 ảnh Commons CC0 dùng lại). Lệch khung 0.
- **Gói:** phẳng `be8983b93a53`, tách `33818473a2de` (bundle đổi vì *Bề mặt Trái Đất* đóng sẵn); check-pack, remote, bundle exit 0.
- **Bài học cho các lô sau:**
  - tự chấm của content-editor lạc quan (bài 04 tự chấm 0/16 vẫn trượt K8) → giữ tester chấm lại 2 bài mỗi lô; thêm cảnh báo máy K8 (nợ SK-128);
  - một lô Scientist 8 bài: TTS VI ~1,5 giờ, check-pack + check-bundle ~55 phút khi máy thiếu swap; mỗi lượt nên gom các lô vào **một** lần build;
  - trần ký tự 260/260 dư thật ~30 pt trên iPhone 16, có thể nới nhẹ sau nếu cần (chưa đổi).

### Kết quả lượt 08/12 (lô 2)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-135](SK-135-content-cli-rubric-exemptions-k8.md) nợ SK-128 | `503c519` | miễn bằng `> K1:`/`> K3:`/`> K16:`/`> K8:` hoặc dòng `>` nhắc tên mã; mã K8 `rubric_key_point_name` (warning); npm test 722 → 731 |
| [SK-132](SK-132-red-tests-after-sk124.md) test đỏ | `e91cb76` | PlayPack, WordFitLayout, LessonCovers không còn ghim số/sha theo gói |
| [SK-133](SK-133-rewrite-scientist-1-solar-system-gravity.md) Scientist #1 (8 bài) | `e390a26` | tester 2 vòng (fit bài 05 đoạn 5) |
| [SK-134](SK-134-rewrite-discoverer-2-3-dinosaurs-breathing.md) Discoverer #2 + #3 (9 bài) | `29cedbd` | tester 2 vòng (4 UI test cũ chưa theo bảng kéo SK-117); `non-concept-words-en.txt` nhận nhãn nhiều từ |

- **Bài đã sửa: 30 / 164** (Scientist 16/67, Discoverer 14/97). Explorer chưa soi.
- **Rubric trước → sau** (tự chấm; tester chấm đủ 6 bài, soát K8 11 bài, K5 17/17, K10 nhanh 10 bài): Scientist #1 68/128 → 1/128 (K11 nhẹ bài 01 `q4_none`); *Khủng long* 40/80 → 0/80; *Hô hấp* 30/64 → 0/64.
- **K14 máy:** Scientist #1 6·5·4·7·3·2·2·4 → 4·4·3·4·2·2·2·4 (vượt trần 3 → 0); *Khủng long* 4·3·4·5·6 → 4·3·3·3·3 (bài 01 còn 4 vì `fern`, `mammoth`, pm nhận); *Hô hấp* 1·4·7·2 → 1·3·3·2.
- **Cảnh báo máy ba chủ đề (HEAD → sau):** `rubric_axis_question` 17 → 0, `rubric_lead_sentence` 23 → 0 (3 chỗ miễn có lý do), `rubric_sentence_length` 23 → 0, `rubric_term_ceiling` 9 → 1 (đã nhận), `rubric_number_density` 2 → 0, `read_paragraph_chars` 6 → 0, `hint_too_long` 3 → 0, `rubric_key_point_name` 0 → 0. `age_words_en` lên 44 ở bản nháp đầu (giải thích, gợi ý quá dài) rồi về 0 trước TTS.
- **TTS:** EN 485, VI 480 clip mới (Scientist #1 256 / 250, *Khủng long* 137 / 136, *Hô hấp* 92 / 94); VI Scientist chạy 203 phút vì máy đầy swap. Khoảng 60 clip VI mới còn cờ (`cho-duy.md` mục 8).
- **Ảnh:** 1 ảnh thật mới (táo, Commons, public domain), 1 ảnh CC0 chép từ mục có sẵn (`q2_sky`, hết nợ `image_reuse_target_missing`), 1 hình giấy cắt mới (`q5_only_moon`); gỡ 2 hình giấy cắt, 1 ảnh own (`ribs`), 13 khoá ảnh mồ côi. Lệch khung 0.
- **Gói:** phẳng `38b2872f7752`, tách `005edad8ddf5`; check-pack (phẳng, remote), check-bundle, dry-run exit 0. iPhone 16: fit Scientist #1 40/40 đoạn (gap nhỏ nhất 30,3 pt).
- **Bài học cho lô sau:**
  - tester chấm lại **trước TTS** bắt được lỗi nặng ở 4/6 bài (K5 nhiều nhất: thiếu câu hỏi dẫn, ô/đoạn cuối không trả lời câu hỏi trục). Giữ nhịp này; content-editor tự soát K5 từng bài;
  - bản nháp đầu hay viết giải thích quá 15 từ (Scientist) hay 10 từ (Discoverer): content-editor đếm từ `explanation_*`, `hint`, `feedback` trước khi giao;
  - dòng `>` mở bằng `K<số>:` là lệnh miễn máy; ghi chú viết `> Soát K…`;
  - fit: đoạn EN 247 / VI 256 vẫn có thể tràn tuỳ chỗ xuống dòng; đoạn sát 250 nên đo trước;
  - bỏ từ vựng ở chủ đề trước thì kiểm `same_as` của chủ đề sau (`palaeontologist` ở *Đá và đất* còn trỏ ảnh *Khủng long*).

### Kết quả lượt 08/12 (lô 3)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-136](SK-136-rewrite-scientist-3-moving-earth.md) Scientist #3 *Trái Đất chuyển động* (7 bài) | `703ba65` | rubric 2 vòng, chữ 3 vòng; nghiệm thu vòng 1; fit 35 đoạn |
| [SK-137](SK-137-rewrite-discoverer-4-5-brain-weather.md) Discoverer #4 *Não bộ* (4 bài) + #5 *Thời tiết* (5 bài) | `802f204` | rubric 2 vòng; nghiệm thu vòng 1 |

- **Bài đã sửa: 46 / 164** (Scientist 23/67, Discoverer 23/97). Explorer chưa soi.
- **Rubric trước → sau** (tự chấm; tester chấm lại 2 bài Scientist, 4 bài Discoverer trước TTS, soát K5, K8, K10 mọi bài): Scientist #3 45/112 → 1/112 (K11 nhẹ 07 q5); *Não bộ* 28/64 → 0/64; *Thời tiết* 31/80 → 2/80 (K11 nhẹ q3 bài 03, 05; cần ảnh mới, nợ).
- **K14 máy:** Scientist #3 5·2·4·4·5·5·5 → 3·4·4·4·4·4·4 (vượt trần 4 → 0); *Não bộ* 2·5·1·5 → 2·5·1·4 (thật 2·3·1·3 sau khi pm nhận `mosquito`, `scratches`, `owl`); *Thời tiết* 3·3·2·4·5 → 3·3·2·4·4 (thật 3·3·2·2·3 sau khi nhận `crop`, `store`, `steep`). Ngoài lô chỉ `lich-su-trai-dat-va-su-song/04` 3 → 4 (do `plate` giờ dạy ở Scientist #3 bài 1; nhận). Bài vượt trần cả nhóm (máy): Scientist 19 → 15, Discoverer 25 → 25.
- **Cảnh báo máy (HEAD → sau):** Scientist #3 `rubric_*` 48 → 0, `read_paragraph_chars` 3 → 0, tổng 73 → 24; *Não bộ* `rubric_*` 7 → 2 (`term_ceiling`, đã nhận), `key_point_picture` 2 → 0, tổng 24 → 16; *Thời tiết* `rubric_*` 11 → 2 (đã nhận), `rubric_lead_sentence` 4 → 0 (3 chỗ miễn `> K1:`), tổng 28 → 17. Toàn kho 1305 → 1237, miễn 11 → 14. `age_words_en` lên 3, `hint_names_position` lên 2 ở bản nháp, về 0 trước TTS.
- **TTS:** EN 354, VI 360 clip mới (Scientist #3 181 / 194, *Não bộ* 81 / 76, *Thời tiết* 92 / 90); cờ ASR trong clip mới khoảng 45 (≤ 29 / 10 / 6), `cho-duy.md` mục 8. VI Scientist 86 phút + 8 phút bù.
- **Ảnh:** 1 ảnh thật mới (`q2_metamorphic`, gneiss, Commons, CC BY 2.0), 5 hình giấy cắt mới (`q3_hill`, `vocab.magma`, `vocab.core`, `vocab.fossil`, `vocab.plate`); *Não bộ* `q2_veins` chuyển chỗ; gỡ khoá mồ côi Scientist 25 + `q2_erosion`, Discoverer 4; `reward.big_cloud` tách mục riêng. Lệch khung 0.
- **Gói:** phẳng `38b2872f7752` → `f4a748d74ea9`, tách `005edad8ddf5` → `a3ae0e1fc31b`; bốn chủ đề đóng sẵn không đổi `version`. check-pack (phẳng, remote), check-bundle, dry-run exit 0. iPhone 16: 15 UI test + 10 suite pass, fit Scientist #3 35/35 đoạn (gap nhỏ nhất 30,3 pt).
- **Bài học cho lô sau:**
  - `tts` VI phải chạy trên **đầu ra của `tts` EN**, không chạy từ JSON `import` (lô này mất `audio.en` ở hai chủ đề Discoverer, build báo 1542 lỗi, chạy lại mới qua);
  - content-editor đếm từ trước khi giao đã có tác dụng: `age_words_en` bản nháp 44 (lô 2) → 3 (lô 3);
  - K14 máy đếm cả tên sinh vật và từ đời thường; pm quyết từng từ (nhận ở mức bài hay thêm vào `non-concept-words-en.txt`) trước khi content-editor sửa, đỡ một vòng;
  - thuật ngữ dùng ở nhiều bài (`plate`) thì dạy ở bài đầu tiên dùng nó, đừng để bài sau in đậm khi chưa có vocab (`md_ref_unknown`);
  - chữ VI ASR nghe sai ở mọi seed ("trườn" → "trường") thì đổi từ đồng nghĩa sớm, đừng để người nghe tay;
  - build gói xong swap còn khoảng 0,3 GB: chờ hoặc đóng app khác trước khi ios-dev biên dịch.
- **Nợ mới:** K11 nhẹ Sci 07 q5, thoi 03 q3, thoi 05 q3; `alt_words_en` 4 chỗ *Não bộ*; thoi 01 ý chính 1 hai câu (K9 nhẹ); *Thời tiết* 05 bỏ ví dụ nối *Đá và đất* bài 6 (nối lại ở lô D4); `plate` có trong `common-words-en.txt` nên máy không đếm (dev xem lại); `image_small` 6, `image_reused` 22 (*Não bộ* 16); `OnboardingUITests.testEveryGroupAndAnUnwrittenTopic` nghi đỏ từ trước vì cả 33 chủ đề đã soạn (cần ticket riêng).

### Kết quả lượt 08/12 (lô 4)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-141](SK-141-content-cli-plate-k8-no-article.md) content-cli bỏ `plate` khỏi từ thường; K8 bắt "X is/are <thuật ngữ>" không mạo từ | `097c02c` | nợ đếm lô 3; chạy trước lô để số "trước" đúng |
| [SK-138](SK-138-rewrite-scientist-4-climates.md) Scientist #4 *Khí hậu trên Trái Đất* (7 bài) | `8c4d063` | rubric 2 vòng, chữ 5 vòng (vòng 4, 5 chỉ rút ký tự và câu); nghiệm thu vòng 1 |
| [SK-139](SK-139-rewrite-discoverer-6a-rocks-fossils.md) Discoverer #6a *Đá và đất* bài 01–07 | `dee6e31` | nối lại *Thời tiết* 05 ở bài 06; `palaeontologist` về bài lưu kho; nghiệm thu vòng 1 |
| [SK-140](SK-140-rewrite-discoverer-6b-soils-inside-earth.md) Discoverer #6b *Đá và đất* bài 08–14 | `0fe51ca` | G4 với *Bề mặt Trái Đất* 03 ở bài 13, 14; nghiệm thu vòng 1 |
| [SK-142](SK-142-onboarding-unwritten-topic-test.md) `OnboardingUITests` "Sắp có" đỏ từ 03/12 | `5fe9210` | đỏ từ `6d72a21` (SK-103); sửa bằng cờ DEBUG `-SKUnwrittenTopics` + unit test `Journey` |

- **Bài đã sửa: 67 / 164** (Scientist 30/67, Discoverer 37/97). **Discoverer pilot #1–#6 (37 bài) đã viết lại hết**, kịp mốc nội dung 16/1/2027. Explorer chưa soi.
- **Rubric trước → sau** (tự chấm; tester chấm lại 2 bài mỗi ticket trước TTS, soát K5, K8, K10, K13 mọi bài): Scientist #4 58/112 → 4/112 (nhẹ, K11 cần ảnh mới); *Đá và đất* 01–07 51/112 → 0/112; 08–14 khoảng 38/112 → khoảng 3/112 (nhẹ). Lỗi nặng tester bắt trước TTS (K4, K10, K8, K1/K3, K5, gợi ý lộ đáp án) đều sửa ở vòng 3.
- **K14 máy:** Scientist #4 4·3·5·4·3·4·3 → 3·2·5·4·3·4·3 (bài 03 máy 5 / thật 4 do nhãn "Temperate: mild", nhận); *Đá và đất* 4·3·3·4·2·3·6·4·4·3·3·3·1·4 → 3·3·2·1·2·3·3·3·2·2·3·3·1·4 (bài 14 máy 4 / thật 3 do `earthquake waves`, nhận). Ngoài lô: Scientist không đổi; Discoverer 4 bài đổi trong trần (nhận). Bài vượt trần cả nhóm (máy): Scientist 15 → 15, Discoverer 25 → 20.
- **Cảnh báo máy:** `rubric_*` Scientist #4 39 → 1, *Đá và đất* 26 → 1; `rubric_axis_question`, `age_words_en`, `hint_too_long`, `hint_names_position` của lô = 0 trước TTS. Toàn kho 959 → 884, 0 lỗi, miễn giữ 14.
- **TTS:** EN 692, VI 669 clip mới (Scientist #4 249 / 247, *Đá và đất* 443 / 422); clip VI mới còn cờ 60 (Scientist 30 `asr` + 1 `long_pause`; *Đá và đất* 29 `asr`), `cho-duy.md` mục 8. VI Scientist 101 phút, VI *Đá và đất* 80 phút.
- **Ảnh:** 2 ảnh Commons mới, Public domain (USDAgov nhựa cây cho `tray_amber_group`, BLMUtah cho `vocab.palaeontologist`); 6 hình giấy cắt mới + `q3_dry_river` vẽ lại (Scientist #4); `q3_biome` đổi khoá; `resin` thôi là khối từ vựng. Lệch khung 0, `same_as` chết 0.
- **Gói:** phẳng `f4a748d74ea9` → `09a78b6c9f47`, tách `a3ae0e1fc31b` → `951240b8d1cd`; `khi-hau-tren-trai-dat` → `909a2fddab95`, `da-va-dat` → `0db442ffbe82`; bốn chủ đề đóng sẵn không đổi `version`, bundle 0 byte đổi ngoài manifest. Build, dry-run, check-pack (phẳng, remote), check-bundle exit 0. iPhone 16 (swap trống 1,38 GB trước boot): 17 UI test + 13 suite pass, fit Scientist #4 35/35 đoạn (gap nhỏ nhất 30,3 pt), SK116 0 lỗi; **không nợ simulator**.
- **Bài học cho lô sau:**
  - vòng sửa nhỏ (câu, nhãn) có thể đẩy đoạn qua 250 ký tự: đếm lại ký tự sau **mọi** vòng chữ, trước khi dev chạy TTS (lô này B1 dừng một lần vì 01:190 VI 255, 02:156 EN 251);
  - chạy content-editor vòng 2 (lỗi máy) song song tester chấm rubric đỡ một vòng;
  - `**` trong `text.vi:` là lỗi `md_bad_value`: content-editor soát trước khi giao;
  - cùng một ảnh Commons phải cùng một `title` ở mọi file chọn ảnh (build lỗi một lần vì Torrey Pines hai tên);
  - TTS VI Scientist ~100 phút mỗi chủ đề 7 bài: xếp TTS chạy nền sớm, test iOS chuẩn bị song song.
- **Nợ mới:** K11 cần ảnh mới `khi-hau` 02:454, 04:611, 04:620, 05:450, 06:432 và `da-va-dat/14` q5; `da-va-dat/08:159` K4 (`explore_rock_bits`), `13:433` K9/K13; `image_small` 8, `image_reused` 14 ở *Đá và đất*; dev: cụm nhiều từ mà mọi từ đã gặp thì không tính K14; `trai-dat-chuyen-dong/01` máy 3 / thật 4 (`plates` đã gặp nghĩa "cái đĩa" ở Scientist #1); `discoverer/he-mat-troi/05:28` K8 ("The four nearest the Sun are rocky planets.") làm ở lô D5; phiên chạy test không có tool bấm VOLUME_DOWN (chỉ tắt tiếng bằng cờ SK-113).

### Kết quả lượt 08–09/12 (lô 5)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-145](SK-145-terms-compound-of-seen-words.md) máy đếm: cụm nhiều từ toàn từ đã gặp, không phải từ được dạy thì không tính K14 | `7e917fc` | 12 bài đổi K14 (14 cụm nhãn, pm nhận); `da-va-dat/14` 4 → 3; npm test 735 → 739 |
| [SK-143](SK-143-rewrite-scientist-7-life-cycles.md) Scientist #7 *Vòng đời và sinh sản* (8 bài) | `623ab12` | rubric 2 vòng, chữ 4 vòng; giữ `sensitive: false` + mục An toàn; nghiệm thu vòng 1 |
| [SK-144](SK-144-rewrite-discoverer-7-solar-system.md) Discoverer #7 *Hệ Mặt Trời* (8 bài) | `8c0fe35` | bài trăng theo bản mẫu (bỏ ô "Đá Mặt Trăng"), `crater` dạy ở bài 07, K8 `05:28`; nghiệm thu vòng 1 |

- **Bài đã sửa: 83 / 164** (Scientist 38/67, Discoverer 45/97). Explorer chưa soi.
- **Rubric trước → sau** (tự chấm; tester chấm đủ 4 bài trước TTS: Scientist 01, 08; Discoverer 04, 07; soát K5, K8, K10, K13 mọi bài; đọc luật nhạy cảm cả 8 bài *Vòng đời*): *Vòng đời* 64/128 → 0 nặng, nợ nhẹ (K11 lựa chọn lấp chỗ cần ảnh mới ở 6 bài, K15 bài 02); *Hệ Mặt Trời* 57/128 → 0 nặng, nợ nhẹ (K13 câu Từ mới bài 04, K16 thẻ thưởng bài 07, K8 biên bài 02). Lỗi nặng tester bắt vòng 1: thẻ q3 bài 08 và lựa chọn q3 bài 05 *Vòng đời* chưa có trong đoạn đọc (K10); câu chính ô Sao chổi tên trước ý (K1/K3); ý chính bài 02 *Hệ Mặt Trời* (K8).
- **K14 máy (bản sau SK-145):** *Vòng đời* 4·5·2·3·4·4·3·3 → 2·4·2·4·4·4·3·3 (vượt trần 1 → 0); *Hệ Mặt Trời* 5·1·1·4·0·1·5·2 → 5·1·1·2·0·1·4·2 (bài 01 máy 5 / thật 1, bài 07 máy 4 / thật 3, pm nhận: nhãn đời thường và hai lỗi máy cũ). Ngoài lô: `trai-dat-dang-nong-len/07` 2 → 3 (`rapids`), `cay-song-the-nao/08` 3 → 2, nhận. Bài vượt trần cả nhóm (máy): Scientist 15 → 12, Discoverer 19 → 18.
- **Cảnh báo máy:** `rubric_*` *Vòng đời* 44 → 0, *Hệ Mặt Trời* 12 → 2 (đã nhận); `age_words_en`, `hint_*`, `key_point_picture` = 0 trước TTS; đoạn đọc *Vòng đời* lớn nhất EN 243 / VI 242 ký tự. Toàn kho 884 → 823, 0 lỗi, miễn giữ 14.
- **TTS:** EN 440, VI 436 clip mới (*Vòng đời* 298 / 295, *Hệ Mặt Trời* 142 / 141); 22 clip VI mới còn cờ (21 / 1, đều `asr`), `cho-duy.md` mục 8. VI *Vòng đời* 114 phút, *Hệ Mặt Trời* 24 phút.
- **Ảnh:** 6 hình giấy cắt mới hoặc vẽ lại (*Vòng đời* bài 06 `q2_rot`, `q2_shrink`, `q2_rest`; bài 07 `q1_feed`, `q1_grow`; bài 08 `q3_few_calves` bỏ voi con); *Hệ Mặt Trời* 0 ảnh mới, gỡ 9 khoá (ô Đá Mặt Trăng, `q2_craters`, `q4_gibbous`, thẻ từ `moon_rock`…), thẻ mới dùng lại ảnh có sẵn. Lệch khung 0, `image_small` 0, `image_reused` *Vòng đời* 0, *Hệ Mặt Trời* 54 (bằng HEAD).
- **Gói:** phẳng `09a78b6c9f47` → `aeb8a949a3d1`, tách `951240b8d1cd` → `1d69e08a6037`; `vong-doi-va-sinh-san` → `275d574c27ba`, `he-mat-troi` → `db29c6a5a17d`; bốn chủ đề đóng sẵn không đổi `version`. Build, dry-run, check-pack (phẳng, remote), check-bundle exit 0. iPhone 16 (swap trống 1,16 GB trước boot): UI 12/12 + 13 suite pass, fit *Vòng đời* 40/40 đoạn (gap nhỏ nhất 30,3 pt); **không nợ simulator**. Ngoài lô: `SyllabusTests` đỏ 2 test do giả định cũ về `lessonId` → SK-146.
- **Bài học cho lô sau:**
  - chủ đề nhạy cảm: đưa "Luật nội dung nhạy cảm" thành mục riêng trong ticket và cho tester đọc cả chủ đề (không chỉ 2 bài) là đủ, không phát sinh lỗi;
  - sửa nhỏ vòng 4 trước TTS (lựa chọn gần trùng, feedback theo nhãn cũ) rẻ hơn sinh clip hai lần;
  - designer báo số `image_reused` sai một lần: số đo do dev chạy `images check`, không lấy số tự đếm.

### Kết quả lượt 09/12 (lô 6)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-149](SK-149-terms-comma-labels-compound-parts-seen-scope.md) máy đếm: nhãn có dấu phẩy, từ lẻ cạnh cụm, "đã gặp" của luật cụm chỉ tính phần dạy | `e3537cd` | tester 2 vòng (vòng 1 test dùng danh sách thật); npm test 751/751; 15 bài đổi K14, pm nhận; `shooting star` vào non-concept |
| [SK-146](SK-146-syllabus-tests-red-lesson-ids.md) `SyllabusTests` đỏ 2 test | `b792845` | đỏ từ `2180eec`; assert theo luật, không ghim số; 6/6 trên iPhone 16 |
| [SK-148](SK-148-rewrite-discoverer-8-oceans.md) Discoverer #8 *Đại dương* (8 bài) | `18555ff` | rubric 2 vòng, chữ 4 vòng; bỏ 4 khối từ (`plain`, `crystal`, `algae`, `magnify`); ảnh muối chuyển sang *Ánh sáng* `q2_salty`; nghiệm thu vòng 1 |
| [SK-147](SK-147-rewrite-scientist-8-variety-of-life.md) Scientist #8 *Đa dạng sự sống* (8 bài) | `1e3a240` | rubric 2 vòng, chữ 5 vòng; hai bài vi sinh vật đúng mức Oak, không doạ trẻ; nghiệm thu vòng 2 (vòng 1 đỏ fit bài 06 đoạn 2) |

- **Bài đã sửa: 99 / 164** (Scientist 46/67, Discoverer 53/97). Explorer chưa soi.
- **Rubric trước → sau:** *Đại dương* tự chấm 51/128 → 0; tester vòng 1 bắt 1 nặng (K10 Khởi động bài 07) + 2 nhẹ, vòng 2 đạt. *Đa dạng sự sống*: tester vòng 1 bắt **11 lỗi nặng** dù tự chấm 0 (K8 ý chính hai thuật ngữ ở 03, 07; K3 tên trước ý ở 01, 03, 05; K10 đáp án Quiz chưa có trong đoạn đọc ở 01 "sea sponge", 03 "centipede", 04 "cactus"; feedback sai dữ kiện 05; K5 bài 08 trục không được trả lời; luật vi sinh vật "gây bệnh" hai câu ở 06) + 23 K13; vòng 2 0 nặng. Sau đó pm tự phát hiện K14/K8 bài 02 (`amphibian`, `reptile` là từ mới trong Scientist nhưng máy không đếm vì không in đậm) → vòng 4 bỏ `blowhole`, dạy `amphibian`, ý 1 không còn thuật ngữ.
- **K14 máy (bản SK-149):** *Đa dạng sự sống* 6·4·5·3·3·1·3·3 → 5·4·4·3·2·2·3·3 (bài 01 máy 5 / thật 4, `eagle` nhãn thẻ, pm nhận); *Đại dương* 3·1·2·3·4·4·5·4 sau sửa (bài 05–08 vượt do tên sinh vật và cụm mô tả: `hatchetfish`, `humpback whales`, `barnacle`, `hermit crab`, `krill`, `light fades`, `air breathers`; `migration`/`drifters` máy tách gốc sai; pm nhận ở mức bài). Bài vượt trần cả nhóm (máy): Scientist 12 → 11, Discoverer 18 → 16; ngoài lô tăng 0 (chỉ `song-ho…/07` 2 → 3 đã nhận).
- **Cảnh báo máy:** `rubric_*` *Đa dạng sự sống* 38 → 1 (đã nhận), *Đại dương* 15 → 4 (đã nhận); `age_words_en`, `hint_*`, `key_point_picture` = 0 trước TTS; toàn kho 823 → 771, 0 lỗi. Đoạn đọc *Đa dạng sự sống* lớn nhất EN 240 / VI 240 ký tự (sau vòng 5).
- **TTS:** EN 275, VI 291 clip mới (*Đa dạng sự sống* 112 / 129, *Đại dương* 163 / 162); 27 clip VI mới còn cờ (16 / 11, đều `asr`), `cho-duy.md` mục 8. VI *Đa dạng sự sống* 78 phút, *Đại dương* 36 phút.
- **Ảnh:** *Đa dạng sự sống* 4 hình giấy cắt mới/vẽ lại (thẻ Chơi bò, hạt cát; q3 bài 07 nảy mầm, gà con), gỡ 4 khoá (`q4_sponge`, `q4_centipede`, `arrange_alga`, `arrange_yeast`), `image_reused` 0; *Đại dương* 0 ảnh mới, bỏ 4 thẻ từ, ảnh muối chuyển chủ sang *Ánh sáng* bài 01, `image_small` 2 và `image_reused` 38 (nợ cũ, HEAD 40).
- **Gói:** phẳng `aeb8a949a3d1` → `44f9b2226d69`, tách `1d69e08a6037` → `0da566c33437`; `da-dang-su-song` → `e105dcb97e49`, `dai-duong` → `d0c4f56253f8`; bốn chủ đề đóng sẵn không đổi. Build, dry-run, check-pack (phẳng, remote), check-bundle exit 0 (hai lần). iPhone 16 (swap trống 0,76 GB lượt 1, 1,15 GB lượt 2): 19 suite pass, UI 9/9 sau vòng 2, fit *Đa dạng sự sống* 40/40 (gap nhỏ nhất 30,3 pt); **không nợ simulator**.
- **Bài học cho lô sau:**
  - K14 "đã học" tính trong nhóm: từ nhóm dưới dùng không in đậm (`amphibian`, `reptile`, `gills`) vẫn là từ mới; máy chỉ đếm từ in đậm/từ vựng/nhãn, nên pm và tester phải đếm tay các tên nhóm, bộ phận dùng không in đậm trước khi nhận K14;
  - đoạn EN 245 vẫn có thể tràn khi bản VI nhiều chữ dài: soạn ≤ 235 nếu đoạn VI ≥ 235;
  - `version` mỗi khối chỉ tăng một lần so HEAD trong một lô (HEAD + 1);
  - TTS VI dài hơn một phiên agent: chạy tách phiên (`nohup` + `disown`) và chờ bằng lệnh chặn theo sự kiện, không `sleep`;
  - hình ghép chép nguyên sang chủ đề khác: đổi `title` một nơi phải đổi mọi nơi (build chặn).

### Kết quả lượt 09/12 (lô 7)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-150](SK-150-terms-unbolded-stems-common-words.md) máy đếm: thuật ngữ dùng không in đậm (phạm vi chủ đề), gốc từ theo bảng tay `same-root-en.txt`, `tail` vào từ thường | `87e3a7b` | npm test 771/771; `rubric_term_ceiling` 47 → 53; bài vượt trần Explorer 20 → 23, Discoverer 16 → 19, Scientist 11 → 11; từ lô 7 dev chạy thêm `--unbold group` để soi phần chênh |
| [SK-153](SK-153-terms-scientist-learning-order.md) máy đếm: thứ tự học Scientist theo trường `order` (danh sách "1, 2, 3, 4, 7, 8, 5, 6, 9" là theo mã chủ đề, áp nhầm từ SK-128) | `1609111` | npm test 772/772; 15 bài Scientist đổi K14, Discoverer/Explorer 0; Scientist vượt trần 11 → 13 (pm nhận, nợ A5) |
| [SK-151](SK-151-rewrite-scientist-5-earth-history.md) Scientist #5 *Lịch sử Trái Đất và sự sống* (7 bài) | `3c5f095` | rubric 2 vòng, chữ 4 vòng (+4b); luật nhạy cảm (tuyệt chủng, người cổ, số năm); nghiệm thu vòng 1 |
| [SK-152](SK-152-rewrite-discoverer-9-changing-states.md) Discoverer #9 *Nước đổi dạng* (7 bài) | `7374c3c` | rubric 2 vòng, chữ 4 vòng; 4 chỗ `image_reused` đổi ảnh có sẵn; ghép ý 4 bài thành [2, 3, 5]; nghiệm thu vòng 1 |
| [SK-147](SK-147-rewrite-scientist-8-variety-of-life.md) nợ nhẹ lô 6 | `fd89440` | câu ôn cá voi bài 03, 05; "sên" → "sên trần"; dòng ghi chú |

- **Bài đã sửa: 113 / 164** (Scientist 53/67, Discoverer 60/97). Explorer chưa soi.
- **Rubric trước → sau:** *Lịch sử Trái Đất* tự chấm 56/112 → 0; tester vòng 1 (cả 7 bài) bắt **16 lỗi nặng** (K4 so sánh thiếu ở 01, 04, 07; K10 đáp án/feedback ngoài đoạn ở 01, 02, 05, 06, 07; `ice sheet` chưa dạy ở gợi ý và alt 05; K8 bài 07 ý 3) + 4 góp ý nhạy cảm; vòng 2 bắt **1 nặng mới** (feedback 06 q6, 07 w2 "those people lived at the same time as us" đọc thành "ngày nay", trái đoạn 3) → vòng 4 sửa, nghiệm thu đạt. *Nước đổi dạng* tự chấm 48/112 → 0; tester vòng 1 bắt 1 nặng (`04` q5, q6 hỏi luật thí nghiệm công bằng chưa có ở ô Học), vòng 2 đạt; chữ cấm 0.
- **K14 máy (bản SK-150 + SK-153):** *Lịch sử Trái Đất* 2·4·2·3·3·4·2, *Nước đổi dạng* 1·1·1·2·1·2·2; 0 bài vượt trần. Ngoài lô: `trai-dat-dang-nong-len/03` 3 → 5 (`sea ice`, `glaciers`, do thứ tự học đúng), `da-dang-su-song/05` 5 (từ SK-153, như HEAD) → nợ A5. Bài vượt trần cả nhóm (máy, sau lô): Scientist 13 → 11, Discoverer 19 → 18, Explorer 23.
- **Cảnh báo máy:** lô 7 `rubric_*`, `read_paragraph_chars`, `age_words_en`, `hint_*`, `alt_words_en`, `key_point_picture` = 0 trước TTS (`rubric_*` HEAD → sau: *Lịch sử Trái Đất* 39 → 0, *Nước đổi dạng* 7 → 0); toàn kho 782 → 732, 0 lỗi. Đoạn đọc chặt nhất EN 234 (07 đoạn 4), VI 235 (01 đoạn 2).
- **TTS:** EN 474, VI 466 clip mới (*Lịch sử Trái Đất* 329 / 322, *Nước đổi dạng* 143 / 140, nợ SK-147 2 / 4); **44 clip VI mới còn cờ** (35 / 9 / 0, đều `asr`), `cho-duy.md` mục 8. VI *Lịch sử Trái Đất* 125 phút, chạy tách phiên một lần, không đứt.
- **Ảnh:** *Lịch sử Trái Đất* 17 hình giấy cắt mới theo danh sách E, F, thêm vòng 3 vẽ lại `read_p4` bài 04 (bỏ nửa băng) và `vocab.fossil` bài 06 bản 4:3, bỏ `ammonite`, `hand axe`, `braincase`, `brow ridge`, `tusk`; `images check` 0 / 0 / 0. *Nước đổi dạng* 0 ảnh mới, 4 chỗ `image_reused` đổi sang ảnh có sẵn (hết nợ); 5 nhãn K11 cần ảnh mới để nợ. `images fetch` dev chạy để build (chỉ tải 4 ảnh Commons đã chọn).
- **Gói:** phẳng `44f9b2226d69` → `9214f26ca30d`, tách `0da566c33437` → `8016008f0063`; `lich-su-trai-dat-va-su-song` → `efdc18f9b42f`, `nuoc-doi-dang` → `b78f288457ed`, `da-dang-su-song` → `d6f1a0ed61b1`; 31 chủ đề khác giữ mã. Build, dry-run, check-pack (phẳng 20 phút, remote 34 phút), check-bundle exit 0.
- **iPhone 16** (swap trống 1,13 GB lúc boot; tắt tiếng): build-for-testing đạt, 156 test 0 fail; 21 suite Swift Testing (gồm `KeyPointPicturesTests` trên gói, `BasketFlightTests`), UI 14/14 (SK108 5, SK117 2, SK116 2, SK071 3, SK089 2); fit 35/35, gap nhỏ nhất 30,3 pt; SK116 Scientist 7 bảng, Discoverer 4 bảng 0 problems; bản animation thẻ bay vào chậu (`ac525b2`) xanh trên iPhone 16. **Không nợ simulator**; iPad chưa chạy.
- **Bài học cho lô sau:**
  - tester chấm cả 7 bài Scientist trước TTS là đáng: bắt 16 nặng ở vòng 1; **vòng 2 vẫn phải đọc lại mọi chữ đổi** vì sửa feedback có thể sinh lỗi dữ kiện mới (lô này 1 nặng mới);
  - kiểm chéo thứ tự học của máy đếm với ticket trước khi nhận K14 (SK-153 lộ ra lỗi áp từ SK-128);
  - tách nhỏ vòng cuối (4, 4b) và cho dev A3 chặn trước TTS giữ TTS chỉ chạy một lần;
  - `images fetch` phải nằm trong lệnh pha build khi có ảnh mới, kể cả hình tự vẽ đổi `title`.

### Kết quả lượt 09–10/12 (lô 8)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-154](SK-154-rewrite-scientist-6-inheritance-adaptation.md) Scientist #6 *Di truyền và thích nghi* (6 bài) | `99593bb` | rubric 2 vòng (vòng 2 đạt 6/6), chữ 3 vòng; bài 03 dựng lại; luật nhạy cảm (không ví dụ người, không Lamarck, không "mạnh nhất") đạt; nghiệm thu vòng 1 |
| [SK-155](SK-155-rewrite-discoverer-10-rivers-lakes-water-cycle.md) Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (7 bài) | `f48adec` | tester chấm 5 bài (05, 07 dựng lại); ý 6 Oak trở lại bài 06; ghép ý 05, 06, 07 → [2, 3, 5]; nghiệm thu vòng 1 |

- **Bài đã sửa: 126 / 164** (Scientist 59/67, Discoverer 67/97). Explorer chưa soi.
- **K14 máy:** *Di truyền* 2·3·5·5·1·3 → 2·3·3·3·1·3, *Sông hồ* 1·1·1·2·1·1·3; 0 bài vượt trần. Ngoài lô: `vong-doi-va-sinh-san/08` `--unbold group` 5 → 6 (`drought`), pm nhận, nợ A5. Bài Scientist vượt trần 10 → 8, Discoverer 18.
- **TTS:** EN 527, VI 518 clip mới; **30 clip VI mới còn cờ** (17 / 13, đều `asr`), `cho-duy.md` mục 8. VI 8 821 s + 4 855 s. Sự cố hai `run-vi.sh` chạy trùng, dừng kịp trước khi ghi clip.
- **Gói:** phẳng `9214f26ca30d` → `56527c6a175e`, tách `8016008f0063` → `11c1b0575cde`; sáu bước exit 0.
- **iPhone 16** (swap trống 775 MB): 137 test 0 fail, UI 9/9, fit 30/30, gap nhỏ nhất 30,3 pt. **Không nợ simulator.**
- **Bài học cho lô sau:** tester dán bảng chấm vòng 2 vào Thảo luận; dev A3 ghi rõ chỗ đỏ lần đầu; kiểm `pgrep run-vi.sh` rỗng trước khi chạy TTS VI tách phiên (đề xuất dev thêm khoá). Chi tiết: [progress-2026-12-10.md](../progress-2026-12-10.md).

### Kết quả lượt 10/12 (lô 9)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-156](SK-156-rewrite-scientist-9-warming-planet.md) Scientist #9 *Trái Đất đang nóng lên* (8 bài) | `d0fc8f2` | rubric 2 vòng (vòng 2 đạt 8/8, 0 nặng), chữ 2 vòng; luật nhạy cảm (không doạ, không đổ lỗi, không tên nước, "We can" chỉ ở ô cuối 08) đạt; số khí hậu trong chữ bé đọc chỉ còn "about half" (IPCC, NASA); nghiệm thu vòng 1, pm 12/14 ô |
| [SK-157](SK-157-rewrite-discoverer-11-how-plants-live.md) Discoverer #11 *Cây sống thế nào?* (9 bài) | `ea57788` | tester chấm 5 bài (01 dựng lại nhẹ), vòng 1 nặng ở 03, 06, 09 → vòng 2 đạt; ≥ 5 châu lục, Lamarck 0, bài 06 không doạ; ghép ý 05 → [1, 2, 4]; nghiệm thu vòng 1, pm 12/14 ô |

- **Bài đã sửa: 143 / 164** (Scientist **67/67 xong**, Discoverer 76/97). Explorer chưa soi.
- **K14 máy:** *Trái Đất nóng lên* 5·3·5·2·1·6·3·3 → 4·3·4·1·2·4·3·3; *Cây sống* 6·1·1·2·3·3·2·2·2 → 3·3·1·2·3·3·2·2·2 (07 = 3 ở `group`); 0 bài vượt trần. `coal`, `wild` vào `non-concept-words-en.txt`. Ngoài lô ở `--unbold group`: `vong-doi-va-sinh-san/08` 6 → 7, `da-dang-su-song/06` 4 → 5 (khối ôn `coral`, `habitat`), phiên chính nhận, nợ A5.
- **TTS:** EN 276, VI 267 clip mới; **48 clip VI mới còn cờ** (Scientist 40 `asr` + 1 `long_pause`, *Cây sống* 7 `asr`), `cho-duy.md` mục 8. VI 6 838 s + 745 s, một bản `run-vi.sh`.
- **Gói:** phẳng `56527c6a175e` → `5d6310d0fd43`, tách `11c1b0575cde` → `66e95ee210cd`; sáu bước exit 0.
- **iPhone 16** (swap trống ≥ 1,1 GB): 140/140 test, UI 12/12, fit 40/40. **Không nợ simulator.**
- **Thiếu bằng chứng:** ô `run-vi.sh` của cả hai ticket (thiếu PID, thiếu `pgrep content-cli|cli.ts`, dòng ghi tên viết sau khi chạy); chờ phiên chính xác nhận.
- **Phát hiện lúc nghiệm thu:** hình `trai-dat-dang-nong-len/02` `read_p4` vẽ 2 → 7 bóng, phóng đại mức tăng khí các-bô-níc (thật khoảng 1,5 lần); nợ A5 và `cho-duy.md` mục 9.
- **Bài học cho lô sau** (đã ghi vào tiêu chí SK-158, SK-159): bảng tester vòng 2 phải là lưới bài × K1–K16; đổi thứ tự ô Học = dựng lại; dev ghi ký tự dài nhất ô Học và bảng số liệu; `run-vi.sh` ghi PID và `pgrep` ngay khi khởi động; grep chữ cấm cả `alt`; ảnh ngoài mới mở trang gốc trước khi giao.

### Kết quả lượt 10/12 (lô 10)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-158](SK-158-rewrite-discoverer-12-light-shadows-rainbows.md) Discoverer #12 *Ánh sáng, bóng và cầu vồng* (8 bài) | `63cbedc` | tester chấm lưới cả 8 bài; vòng 1 nặng ở 07 ("Light bounces off everything" sai với nguồn sáng → "most things") và 08 (K4: thêm "giọt mưa như lăng kính tí hon") → vòng 2 đạt, 0 nặng; An toàn Mặt Trời đúng chỗ, đèn pin chỉ bài 05; nghiệm thu vòng 1, pm 13/14 ô |
| [SK-159](SK-159-rewrite-discoverer-13-sounds.md) Discoverer #13 *Âm thanh quanh ta* (7 bài) | `6f4a264` | bài 05 dựng lại theo bảng B6 (câu trục, thước kẻ, ô "High is not loud", "độ cao của tiếng"); tester chấm lưới cả 7 bài, vòng 1 nặng 05 K5 → vòng 2 đạt; 0 chỗ lẫn cao với to; nghiệm thu vòng 1, pm 13/14 ô |

- **Bài đã sửa: 158 / 164** (Scientist **67/67**, Discoverer 91/97). Lô này 15 bài. Explorer chưa soi.
- **K14 máy:** *Ánh sáng* 3·1·2·3·2·1·1·1 → 2·1·2·3·2·1·1·1 (05 = 3 ở `group` vì `moth`, nhận); *Âm thanh* 6·2·1·0·2·2·0 → 3·2·1·1·2·3·0; 0 bài vượt trần. Discoverer vượt trần cả nhóm 17 → 16 (mặc định), 34 → 33 (`group`); ngoài lô không tăng.
- **Cảnh báo máy:** chủ đề *Ánh sáng* 28 → 9, *Âm thanh* 29 → 8 (chỉ còn `md_needs_check`); một lệnh miễn (`04:147`); validate toàn kho 0 lỗi, 624 → 584 cảnh báo.
- **TTS:** EN 272, VI 258 clip mới (*Ánh sáng* 101 / 100, *Âm thanh* 171 / 158); **30 clip VI mới còn cờ** (10 / 20, đều `asr`; "ễnh ương" 8 clip), `cho-duy.md` mục 8. VI 2 381 s + 3 739 s. **Một bản `run-vi.sh`, đủ ba bằng chứng** (pgrep rỗng, PID 30763 ghi trước khi xong, `VIDONE` 12:57:32).
- **Gói:** phẳng `5d6310d0fd43` → `7ccc7932621c`, tách `66e95ee210cd` → `dadf1abd4498`; `anh-sang-bong-va-cau-vong` `20e7ad17f689`, `am-thanh-quanh-ta` `96684ce314a3`; sáu bước exit 0.
- **iPhone 16:** 138/138 test (~19 phút), UI 10/10 (SK096 3, SK097 3, SK116 1 với 9 bảng, SK117 3: bài 07 *Ánh sáng* và bài 05 *Âm thanh* tới Thưởng, mở Chơi 15 bài). **Không nợ simulator.**
- **Phát hiện lúc nghiệm thu:** *Ánh sáng* `01:33`, `01:223` VI "hắt lại từ **mọi** vật" nói quá (EN đúng); cùng kiểu lỗi tester bắt nặng ở 07 nhưng sót ở 01. Xếp nhẹ, nợ A5.
- **Bài học cho lô sau:**
  - Sửa một lỗi dữ kiện ở một bài thì grep cùng ý ở mọi bài và mọi ngôn ngữ của chủ đề (lô này sửa "everything" ở 07, còn sót "mọi vật" ở 01 VI).
  - Dev A3 vẫn chưa lập bảng dòng đỏ theo cột: brief dev A3 lô 11 ghi rõ mẫu bảng.
  - Tester ghi swap trong mục lượt simulator.
  - Phiên chính sửa chữ sau tester vòng 2 (lô này `fact` cá voi xanh) thì ghi rõ để pm biết bản cuối chưa qua tester.

### Kết quả lượt 10/12 (lô 11, lô cuối phần viết lại)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-160](SK-160-rewrite-discoverer-14-protecting-nature.md) Discoverer #14 *Bảo vệ thiên nhiên* (6 bài) | `2e12b42` | chủ đề nhạy cảm; tester chấm lưới cả 6 bài, vòng 1 nặng 8 ô (K5 04, 05, 06; K10 thiếu dòng `> dựa trên ô` 04, 05, 06; K1 02, 03) → vòng 2 đạt, 0 nặng; chữ cấm 0, "We can" chỉ ô cuối 06, 0 tên nước cạnh việc hại, 0 dự báo; ≥ 6 vùng; kèm nợ *Ánh sáng* `01:33`, `:223` VI "các vật"; nghiệm thu vòng 1, pm 16/17 ô |

- **Bài đã sửa: 164 / 164** (Scientist **67/67**, Discoverer **97/97**). Lô này 6 bài. **Phần viết lại của giai đoạn 2 xong.** Explorer chưa soi.
- **K14 máy:** 5·3·2·4·2·4 → 3·3·3·3·2·3 (mặc định = `--unbold group`); 0 bài vượt trần. Discoverer vượt trần cả nhóm 16 → 13 (mặc định), 33 → 30 (`group`); ngoài lô chỉ `ho-hap/03` `group` 7 → 8 (từ `bare`, phiên chính nhận, nợ A5).
- **Cảnh báo máy:** chủ đề 21 → 7 (chỉ `md_needs_check`); một lệnh miễn (`02:138`, "hare"); validate toàn kho 0 lỗi, 584 → 570 cảnh báo.
- **TTS:** EN 113, VI 111 + 1 (*Ánh sáng* "các vật") clip mới; **14 clip VI mới còn cờ** (đều `asr`), `cho-duy.md` mục 8. VI 2 904 s + 38 s. **Một bản `run-vi.sh`, đủ ba bằng chứng, đúng thứ tự** (pgrep rỗng 15:36, PID 19269 ghi trước khi xong, `VIDONE` 16:25:35).
- **Gói:** phẳng `7ccc7932621c` → **`a11dcdffb83d`**, tách `dadf1abd4498` → **`1b8e75e57a36`**; sáu bước exit 0.
- **iPhone 16:** 136/136 test (UI: SK098 3, SK117 3 với bài 01 tới Thưởng và mở Chơi 6 bài, SK116 2); swap trống ≥ 1,2 GB. **Không nợ simulator.**
- **Bài học cho lô sau:**
  - `images check` phải kèm thư mục JSON ảnh; lượt chỉ có thư mục md in "0 file chọn ảnh" là kiểm trống. Lô này ba lượt "0" trước A3 đều trống, nên hai `image_reused` do con trỏ pha A chỉ lộ ở A3. Ai báo `image_reused 0` phải dán số file đã kiểm.
  - Đếm khối bump `version` bằng grep (A2, A3 ghi "7 khối" cho danh sách 6).
  - Dev A3 lập bảng dòng đỏ theo cột đúng mẫu: giữ.

### Kết quả lượt 10/12 (soi Explorer lô E1)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md) Explorer #1 *Gọi tên và nhóm động vật* (8), #2 *Sinh vật sống ở đâu?* (7), #3 *Chuỗi thức ăn* (4) | `59ad5cc` | lô soi Explorer đầu: pm chốt bảng ngưỡng Explorer K1–K16 sau phản biện S, T (nay `learning-philosophy.md` mục 6.6); dev pha 0 mở máy rubric cho Explorer, danh sách `explorer-picture-names-en.txt` + `explorer-common-words-en.txt`, `rubric_basis_missing`, `measure-explorer`; gn/06 dựng lại (bỏ `omnivore`), còn lại sửa tại chỗ; tester lưới 19 bài × 16 cột ba vòng (vòng 3 đạt, 0 nặng); nghiệm thu vòng 1, pm 24/26 ô |

- **Explorer đã soi: 19 / 64.** Phần viết lại Discoverer + Scientist vẫn 164/164.
- **K14 máy (Explorer, mặc định, thuật ngữ khái niệm):** lô vượt trần 1 → **0/19** (gn/06 4 → 2). Ngoài lô 12 → 13 bài vượt (`co-the-cua-em/03` 1 → 3 vì gn/08 bỏ hearts, brain: pm nhận, xử lý ở SK-162); Discoverer, Scientist 0 bài đổi.
- **Cảnh báo máy:** ba chủ đề 55 → 31 (chỉ `md_needs_check`, `topic_play_*`); `rubric_axis_question` 19 → 0, `rubric_basis_missing` 162 → 0, `key_point_picture` 9 → 0; validate toàn kho 0 lỗi, 1 172 (mốc pha 0, đã gồm mã Explorer mới) → 977 cảnh báo.
- **Ảnh:** `twice_in_run` 4 → 0, `option_and_card` 9 → 0, `places_in_lesson` 34 → 29, lệch khung 2 → 0; 6 ảnh Commons mới, 1 StockSnap CC0 chưa mở trang gốc (`cho-duy.md` mục 8), 1 hình giấy cắt.
- **TTS:** EN 303, VI 300 + 1 (#14 "Cô-xta Ri-ca") clip mới; tổng cờ chủ đề gn 65, sv 31, ct 12 (`cho-duy.md` mục 8; số clip mới còn cờ chưa tách). **Một bản `run-vi.sh`, đủ ba bằng chứng** (PID 43479, 20:01 → VIDONE 21:38). Build sáu bước exit 0 (ALLDONE 23:00); hash gói A3 không in.
- **iPhone 16:** 138/138 (UI SK161 3/3: gn/06 tới Thưởng, mở Chơi 19 bài); swap trước 830 MB.
- **Nợ chuyển SK-162:** T1–T5 TEMPLATE + P3 `syllabus-progression.md`; ba chỗ lệch "không dùng" `_topic.md` (`gn/04:448`, `:467` "hatch", `ct/04:388` "sâu bọ"); `definitionShape` "is the place where…". **Nợ A5:** mascot giỏ nhãn dài cắt dòng VI, `SK071RealLessonUITests.testShotsLesson2And5`, góp ý G5 tester `gn/01:495`, `gn/04:552`, `audio-opus` chập chờn; `topic_play_*` `sv`, `ct` xét sau E3.
- **Bài học cho lô sau** (đã ghi vào tiêu chí SK-162): tester review diff khi dev đổi code; tester mục riêng chữ cấm `_topic.md` (lô này pm kiểm thay, bắt 3 chỗ); A3 bảng dòng đỏ bắt buộc (lần thứ hai thiếu); ghi swap trước/sau, số clip mới còn cờ, hash gói; bỏ khoá hay từ thì grep cả nhóm tuổi và brief "Dùng lại hình".

### Kết quả lượt 11/12 (soi Explorer lô E2)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md) Explorer #4 *Những nơi sống trên Trái Đất* (8), #5 *Thời tiết và các mùa* (6), #6 *Cơ thể của em* (6) | `eada77a` | bước 0: T1–T5 TEMPLATE + P3, danh sách từ (+39 tên thấy được, +7 chữ thường Explorer-only), `co-the-cua-em/03` nhận K14 3 ở mức bài (lựa chọn (c), 5 điều kiện); dev D0 (`definitionShape` "is the place where"), tester review diff đạt; `noi/06`, `tt/02` dựng lại, còn lại sửa tại chỗ; tester lưới 20 bài × 16 cột hai vòng (vòng 1 nặng K8 `ct/03`, K3 `ct/05`; vòng 2 đạt, 0 nặng); kèm ba dòng nợ E1; nghiệm thu vòng 1, pm 24/26 ô (ô Ảnh: `option_and_card` `tt/06` còn 2) |

- **Explorer đã soi: 39 / 64.** Phần viết lại Discoverer + Scientist vẫn 164/164.
- **K14 máy (Explorer, mặc định):** lô vượt trần 9 (HEAD) → 4 (sau nạp từ) → **1/20** (`ct/03` = 3, nhận). Ngoài lô: `lon-len/02` 2 → 3 (`hatch`, do nợ E1 bỏ "hatch" ở `gn/04`) giao E3; `cay-quanh-em/04` 0 → 1 (trong trần); `nui-song-va-bien/06` 3 → 2. Explorer vượt trần cả nhóm còn 5 bài (`ct/03` nhận; `cay-quanh-em/01`, `bau-troi-ngay-va-dem/03`, `05`, `lon-len/02` thuộc E3). Discoverer, Scientist 0 bài đổi.
- **Cảnh báo máy:** ba chủ đề `rubric_axis_question` 20 → 0, `rubric_basis_missing` 164 → 0, `rubric_lead_sentence` 5 → 0 (4 miễn), `key_point_picture` 16 → 6 (nhận); validate toàn kho 0 lỗi, 977 → 761 cảnh báo.
- **Ảnh:** `twice_in_run` 8 → 0, `option_and_card` 6 → 2 (`tt/06`, nợ), `places_in_lesson` 50 → 49, lệch khung 25 → 24; 0 / 4 399 con trỏ `same_as` chết; ảnh mới Commons (CC0, PD, CC BY 2.0/4.0) + 1 hình giấy cắt `explore_heart` (`cho-duy.md` mục 8).
- **TTS:** EN 197, VI 186 clip mới; **11 clip VI mới còn cờ**; tổng cờ chủ đề noi 79, tt 23, ct 43, gn 66, chuoi 12 (`cho-duy.md` mục 8). **Một bản `run-vi.sh`, đủ ba bằng chứng** (PID 35738, 00:41 → VIDONE 01:05). Build sáu bước exit 0 (ALLDONE 02:02); gói phẳng `6f29ed8686af` → **`ecb4a621b882`**, tách `7be10ebeab85` → **`294171f395ae`**.
- **iPhone 16:** 136/136 (UI SK162 3/3: `tt/02` tới Thưởng, mở Chơi 20 bài); swap trước 1,5 GB (sau không ghi).
- **Nợ chuyển SK-163:** `lon-len/02` K14 3 (`hatch`); 11 dòng `recall_from` E3 → E2 cần soát lại sau khi E2 đổi chữ. **Nợ A5:** 6 `key_point_picture` đã nhận; `tt/06` `option_and_card`; ảnh `noi/05` `q4_deep` giống tuyết; `noi/05:184` hai ý; `ct/01:192` bats/whales; `ct/05` thẻ "Red light"; `ct/06` ví dụ phở; `_topic.md` #5, #6 đồng bộ ý chính; mascot giỏ nhãn dài cắt dòng VI (nợ E1, gặp lại "EATS LEAVES"); lệch khung #4 24; tiêu đề mục TEMPLATE "Lời đọc ở `## Học`" chưa nhắc Explorer.
- **Bài học cho lô sau** (đã ghi vào SK-163): content-editor ≤ 7 bài mỗi phiên (E2 phiên 12 bài hết ngân sách, phải chia V1/V2); bỏ khoá JSON thì grep `same_as` toàn `content/images/` (designer bỏ `tray_lotus`, `tray_cicada` mà E3 mượn); vòng chờ dùng `pgrep -x xcodebuild` (`pgrep -f` tự khớp chính dòng lệnh chờ); A3 kẻ lại bảng dòng đỏ; tester ghi swap sau; `_topic.md` đổi cùng vòng với ý chính.

### Kết quả lượt 11/12 (soi Explorer lô E3, lô cuối)
| Ticket | Commit | Ghi chú |
| --- | --- | --- |
| [SK-163](SK-163-review-explorer-7-10-plants-growing-land-sky.md) Explorer #7 *Cây quanh em* (7), #8 *Lớn lên* (6), #9 *Núi, sông và biển* (6), #10 *Bầu trời ngày và đêm* (6) | `3ec02c9` | bước 0: +12 tên thấy được (`piglet`, `shoot`, `seedling`, `chrysalis`, `bean pod`, `fansipan`…) + `streetlight`, +5 chữ thường Explorer-only (`noon`, `sunset`, `sunrise`, `countryside`, `steep`); `lon-len/02` (a) + (a2) nạp `piglet`, giỏ "Hatches" dùng hình gà con nở; **không nhận vượt mới**; bốn content-editor (mỗi phiên một chủ đề) không phiên nào hết ngân sách; `nui/06` q5 dựng lại (bỏ `tunnel`); tester lưới 25 × 16 hai vòng (vòng 1 không đạt vì máy, chữ cấm, ảnh; vòng 2 đạt, 0 nặng) + R3 việc nhẹ; nghiệm thu vòng 1, pm 23/25 ô (ô tester: `cay/01`, `bau/01` chỉ chấm nhanh, nợ SK-164) |

- **Explorer đã soi: 64 / 64. Bước soi Explorer xong; giai đoạn 2 đóng** (viết lại Discoverer + Scientist 164/164, soi Explorer 64/64: cả 228 bài đã qua rubric K1–K16).
- **K14 máy (Explorer, mặc định):** lô vượt trần 4 (`cay/01` 3, `lon/02` 3, `bau/03` 4, `bau/05` 3) → **0/25** sau nạp từ và bỏ từ. **Explorer vượt trần cả nhóm: 1/64** (`co-the-cua-em/03` = 3, nhận (c) ở SK-162). Discoverer, Scientist 0 bài đổi (trùng byte 4/4).
- **Cảnh báo máy:** bốn chủ đề `rubric_axis_question` 25 → 0, `rubric_basis_missing` 206 → 0, `rubric_lead_sentence` 3 → 0, `rubric_key_point_name` 4 → 0 (3 miễn `> K8:`), `key_point_picture` 8 → 1 (`cay/07:33`, nhận); validate toàn kho 0 lỗi, 761 → 508 cảnh báo.
- **Ảnh:** `twice_in_run` 12 → **0**, `option_and_card` 13 → **0**, `places_in_lesson` 70 → 66, lệch khung 0; 0 / 4 375 con trỏ chết; khoảng 33 ảnh mới/thay (Commons CC0, PD, CC BY; không AI). Luật #9 "không hình bờ biển Việt Nam" giải nghĩa: hình đường bờ dạng bản đồ, vệ tinh; ảnh chụp bãi biển Việt Nam được (`cho-duy.md` mục 15).
- **TTS:** EN 167, VI 158 clip mới; **8 clip VI mới còn cờ**; tổng cờ chủ đề cay 18, lon 21, nui 18, bau 51 (`cho-duy.md` mục 8). **Một bản `run-vi.sh`, đủ ba bằng chứng** (PID 18011, 04:02 → VIDONE 04:21). Build sáu bước exit 0 (ALLDONE 05:17); gói phẳng `ecb4a621b882` → **`8313538f1163`**, tách `294171f395ae` → **`607c3bca0032`**.
- **iPhone 16:** 139/139 (UI SK163 3/3: `nui/06` tới Thưởng, mở Chơi 25 bài); swap trước 1 304 MB, sau 1 392 MB free.
- **Nợ chuyển SK-164 (A5 phần Explorer):** nợ nhẹ ba lô E1–E3 (7 `key_point_picture` đã nhận, gồm `cay/07` ý 3 lời dặn; K3 nợ cũ `cay/01`, `cay/05`, `cay/07`, `lon/03`, `ct/01`; G1/G5 `ct/05` "Red light", `ct/06` phở, hai `fact` dặn an toàn #9; `tt/06` `option_and_card`; `q4_deep`; lệch khung #4 24; 2 chuỗi `same_as` Explorer; mascot giỏ nhãn dài cắt VI; `SK071…testShotsLesson2And5`); tester chấm đủ `cay/01`, `bau/01`; **`topic_play_*` `sv`, `ct` (nợ "xét sau E3") xét ở bước 0 SK-164.** Nợ Discoverer, Scientist (17 chuỗi `same_as`…) giữ ở A5.
- **Bài học** (đã ghi vào SK-164): designer thay ảnh thì bàn giao kèm `alt`/chữ bé nghe tả ảnh cũ; sau mọi lượt sửa chữ kiểm K10 câu Quiz dựa vào câu vừa sửa (R3 lỡ bỏ "Bright"); brief tester liệt kê tên bài bắt buộc; designer đo tỉ lệ sau crop.

**Giai đoạn 2, bước soi Explorer (pm 10/12; sửa 11/12).** 64 bài, ngưỡng Explorer (`learning-philosophy.md` mục 6.6), 3 lô theo `order` chủ đề (K14 "đã học" đi theo thứ tự học): **E1** #1–#3 (19 bài, [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md), **done** 10/12, commit `59ad5cc`), **E2** #4–#6 (20 bài, [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md), **done** 11/12, commit `eada77a`), **E3** #7–#10 (25 bài, [SK-163](SK-163-review-explorer-7-10-plants-growing-land-sky.md), **done** 11/12, commit `3ec02c9`). **Explorer 64/64; giai đoạn 2 đóng 11/12.** 6.6 không đổi qua ba lô (chỉ nhận ở mức bài: `ct/03` (c)).

**Chia lô sau Scientist (pm 10/12).** Scientist xong ở lô 9, nên từ lô 10 mỗi lượt chạy hai ticket Discoverer song song thay cho "một Discoverer + một Scientist": lô 10 = #12 *Ánh sáng* (SK-158) + #13 *Âm thanh* (SK-159), vì cùng Mức 3, cùng mạch năng lượng, và #13 cần #12 làm bài trước (SK-159 chốt Khởi động trỏ #12 sau SK-158); lô 11 = #14 *Bảo vệ thiên nhiên* (6 bài, chủ đề nhạy cảm) một mình ([SK-160](SK-160-rewrite-discoverer-14-protecting-nature.md), việc kế sau lô 10); sau đó soi Explorer.

Lô Discoverer chia lại (pm 07/12): lô đầu của bảng dưới (#1 + #2 + #3) tách thành lô D1 = #1 (SK-131), lô D2 = #2 + #3. Lý do: lượt đầu kiểm cả quy trình (bước 0, pipeline, test) nên giữ lô nhỏ; chủ đề #1 nằm trong bundle đóng sẵn (SK-123) nên sửa sớm.

### Bước 0 (một lượt, trước mọi lô)
- content-editor: sửa `content/TEMPLATE.md` theo `learning-philosophy.md` mục 6.5.
- pm: sửa `syllabus-progression.md` mục 7, 8 theo 6.5; chốt hai việc còn mở của 6.5.
- dev: thêm báo cáo `content-cli` liệt kê, theo thứ tự học, các từ EN ngoài Starters/Movers chưa xuất hiện ở bài trước. K14 cần báo cáo này; thiếu nó, đợt rà mẫu phải ghi "chưa chắc" ở 4/6 bài Scientist. Tuỳ chọn: cảnh báo khi thiếu dòng `> Câu hỏi trục:`.
- designer: đo lại mức ký tự VI ~280 cho đoạn đọc Scientist (K15 thêm câu đỡ làm đoạn dài ra).

### Chia lô
| Thứ tự | Lô | Bài | Lý do |
| --- | --- | --- | --- |
| 1 | Discoverer pilot #1–#6, 3 lô: (#1 + #2 + #3), (#4 + #5), (#6 *Đá và đất*, 14 bài) | 37 | Mốc nội dung pilot 16/1/2027; pilot là thứ phát trước |
| 1 song song | Scientist #2 *Các vì sao* (có bài mẫu), rồi theo thứ tự học 1, 3, 4, 7, 8, 5, 6, 9; một chủ đề mỗi lô | 67 (9 lô) | Duy nêu Scientist nặng nhất; bài mẫu ở #2 nên lô đầu kiểm luôn giọng viết |
| 2 | Discoverer #7–#14, một chủ đề mỗi lô, #7 trước (có bài mẫu trăng) | 60 (8 lô) | |
| 3 | Explorer: soi theo rubric với ngưỡng Explorer, 2–3 lô, phần lớn sửa tại chỗ (gợi ý, giải thích) | 64 | Duy chưa nêu Explorer; luật Explorer đã chặt hơn (≤ 8 từ, nghe và nhìn) |

Khoảng 23 lô. Chạy một lô Discoverer song song một lô Scientist mỗi lượt thì khoảng 12 lượt. Nút thắt là TTS VI (dưới đây) và luật "không chạy `tts`/`build` khi ios-dev đang build".

Khối lượng theo đợt rà (12 bài trừu tượng + 2 mẫu, nên số dưới đây là **trần trên**; chủ đề cụ thể như con vật, khủng long có thể nhẹ hơn):
- Scientist: khoảng 55% dựng lại, 45% viết lại chữ.
- Discoverer: khoảng 30% dựng lại, 70% viết lại chữ.
- Bài nào cũng phải viết lại gợi ý và giải thích Quiz (K12, K13 trượt 14/14).

Nhịp một lô:
1. content-editor tự chấm K1–K16 từng bài, ghi dòng `>` dưới `## Ý chính`.
2. pm chạy `validate` và `validate --key-points` (0 lỗi, 0 `key_point_picture`), cộng báo cáo thuật ngữ.
3. designer làm ảnh mới, nếu lô cần.
4. dev chạy `ids`, `tts` EN + VI, `build`, `check-pack`.
5. ios-dev sửa bảng test ghép ý chính.
6. tester chấm lại 2 bài mỗi lô theo rubric, rồi chơi trọn 1 bài trên iPhone 16 (tắt tiếng SK-113).
7. Đạt thì commit một lần.

### TTS (kéo theo ở mọi lô)
- Gói hiện có khoảng 103 clip mỗi bài mỗi thứ tiếng (gói `7880853e65ce`: VI 23.871, EN 23.459 cho 231 bài).
- Phần phải sinh lại (chuỗi không đổi được cache dùng lại):
  - dựng lại: khoảng 75% số clip;
  - viết lại chữ: khoảng 60%;
  - sửa tại chỗ: khoảng 35% (chỉ gợi ý, giải thích).
- Ước tính số clip mỗi thứ tiếng: Scientist khoảng 4.600, Discoverer khoảng 5.300, Explorer khoảng 1.600. Tổng khoảng **11.500 clip EN + 11.500 clip VI**.
- Thời gian theo đo SK-028 (VI khoảng 7 giây mỗi clip kể cả tự kiểm ASR; EN khoảng 0,7 giây):
  - **VI khoảng 22 giờ máy**, EN khoảng 2–3 giờ;
  - mỗi lô Scientist khoảng 1–1,5 giờ VI.
- Cờ ASR khoảng 12% clip VI (SK-110: 113 / 896), tức khoảng **1.400 clip VI mới cần người nghe**, cộng vào `cho-duy.md` mục 8.
- Opus + cắt lặng (SK-119) chạy kèm, không tốn thêm đáng kể.

### Ảnh (kéo theo ở một phần lô)
- Luật đề xuất: **chữ đổi, ảnh giữ.** So sánh nói bằng lời; ảnh đoạn và ô vẫn là hiện tượng thật. Bài trăng không cần ảnh mới nào.
- Cần ảnh mới khi:
  - lựa chọn Quiz bị thay vì K10, K11 (bài sao: 3 hình giấy cắt);
  - bỏ hoặc thêm thẻ `order_sequence`;
  - một ô hay đoạn đổi hẳn chủ thể.
- Ảnh và thẻ từ của thuật ngữ bị bỏ thì gỡ khỏi bài (`fusion`, `white_dwarf`, `crater`…).
- Ước tính: Scientist 1–2 hình mỗi bài dựng lại (phần lớn giấy cắt, designer), Discoverer khoảng 0,5. Tổng khoảng **80–150 hình mới**.
- Luật "một ảnh hiện một lần trong lượt" phải kiểm lại khi đổi lựa chọn.
- `alt` phần lớn giữ.

### `validate --key-points`, test app, chỗ khác bị ảnh hưởng
- **Ghép ý chính** (cảnh báo `key_point_picture`):
  - Scientist ghép ý chính với **câu đầu mỗi đoạn** (`leadSentence`, `tools/content-cli/src/validate/age-rules.ts:1318`);
  - Discoverer ghép với nhãn + câu chính của ô.
  - Mọi lô đổi ý chính và câu mở đoạn, nên phải chạy lại, rồi dán bảng ghép mới vào `_topic.md` và dòng `>` mỗi bài.
  - K1, K5 (mở đoạn bằng thứ quen hay câu hỏi) va với luật ghép. Cách xử đã thử ở bản mẫu: câu đầu đoạn là câu khẳng định quen chứa ≥ 2 từ của ý chính; ý chính soạn sau. Đã ghi vào rubric cuối 6.2.
  - Phương án khác (ghép cả đoạn thay câu đầu) phải sửa `LessonRecap.swift`, `key-points.ts`, vector chung và bảng test của 231 bài. Không đề xuất.
- **Test iOS**:
  - `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift › KeyPointPicturesTests` giữ bảng ghép ý chính theo bài, đọc từ gói. Mỗi lô ios-dev cập nhật các dòng của bài đổi.
  - Cùng file có test kiểm từ cụ thể ở `ho-hap/01`, `ho-hap/03` và vài bài Explorer: lô #3 *Hô hấp* phải sửa.
  - Tester grep chuỗi nội dung trong UI test trước mỗi lô.
- **`_topic.md`**: `correction` của misconception đổi theo (bản mẫu: `stars_never_change`, `moon_phases_earth_shadow`); bảng Lộ trình nếu đổi Chơi hay câu 5.
- **Bài sau trong chủ đề**: bỏ thuật ngữ ở bài trước thì bài sau phải tự dạy. Ví dụ: bỏ ô "Đá Mặt Trăng" thì bài 7 *Hệ Mặt Trời* phải dạy `crater`. Khởi động trỏ `recall_from` tới ý đã bỏ thì phải đổi (bản mẫu: w2 bài trăng).
- **`[CẦN KIỂM]`**: mỗi so sánh mới thêm một dòng; danh sách chuyên môn ở `cho-duy.md` mục 9 sẽ dài thêm (bản mẫu: 10 + 7 dòng).
- **Gói tải theo chủ đề** (SK-123/124): mỗi chủ đề đổi thì ra `version` mới. Chưa phát hành R2, nên chưa ảnh hưởng người dùng.

### Tiêu chí nghiệm thu dự kiến mỗi lô (chép vào ticket lô)
- Mọi bài của lô có dòng `>` tự chấm K1–K16 và dòng `> Câu hỏi trục:`; tester chấm lại 2 bài, không trượt tiêu chí nặng.
- K14 theo báo cáo thuật ngữ của `content-cli`: không bài nào vượt trần.
- `validate` 0 lỗi; `validate --key-points` 0 `key_point_picture`; không chữ "fire", "lửa", "cháy" cho sao (chủ đề vũ trụ).
- `tts` EN + VI, `build`, `check-pack` exit 0; clip VI có cờ ASR ghi vào `cho-duy.md` mục 8.
- `KeyPointPicturesTests` và bộ UI liên quan xanh; iPhone 16 chơi trọn 1 bài của lô.

## Phụ thuộc
- ~~Giai đoạn 2 chờ Duy gật (`cho-duy.md` mục 13).~~ Duy gật 07/12.
- Bước 0 trước pipeline của mọi lô: báo cáo thuật ngữ của dev (SK-128) để kiểm K14; `TEMPLATE.md` sửa (SK-126). Lô 1 (SK-130, SK-131) được soạn song song bước 0 vì content-editor soạn theo rubric mục 6 trực tiếp; K14 của lô 1 kiểm lại bằng báo cáo SK-128 trước khi build.
- Không chặn và không bị chặn bởi SK-121 (R2) hay SK-088 (Premium).

## Quyết định đã ghi
- (pm 07/12) **Nguyên tắc 8 viết thành "lớp 5 là trần của cả app"**: Scientist viết cho lớp 5 tự đọc hiểu, Discoverer và Explorer thấp hơn. Lý do: Duy nói "giải thích những thứ phức tạp cho học sinh lớp 5"; Discoverer (lớp 2–4) không thể cao hơn mức đó.
- (pm 07/12) **"Bé là ai" Scientist bỏ "tư duy trừu tượng bắt đầu"**, thay bằng "tư duy phần lớn vẫn cụ thể (thao tác cụ thể tới khoảng 11 tuổi), ý trừu tượng phải neo vào thứ quen". Lý do: đây đúng là giả định làm bài viết kiểu bách khoa. `prd.md` mục 3 sửa theo.
- (pm 07/12) **Nguyên tắc 8 đứng thứ hai trong thứ tự ưu tiên**, sau nguyên tắc 2, trên nguyên tắc 6. Đánh dấu (đ), Duy xem cùng mục 4.
- (pm 07/12) **Rubric bản 1.1**, nhận góp ý của hai content-editor rà mẫu và content-editor viết mẫu:
  - phân loại bốn bậc theo tiêu chí nặng (K1, K3, K4, K5, K8, K10, K14) thay luật "từ ba tiêu chí là viết lại". Bản 1.0 đẩy 14/14 bài vào "viết lại", không dùng được để chia việc;
  - luật đếm K14: cùng gốc tính một; từ thường như fuel, squeeze không tính; lựa chọn sai vẫn tính; tên riêng chỉ tính khi bị hỏi;
  - K4 có lối thoát khi không có so sánh an toàn (hạt nhân ghép lại): tả kết quả, ghi `>`;
  - K5 có dòng đánh dấu `> Câu hỏi trục:` và chấp nhận mạch kể ở cả hai lứa;
  - K8 kiểm bằng đếm (≤ 1 thuật ngữ mỗi ý, đứng sau phần tả), phép "che thuật ngữ" thành phép thử phụ;
  - K9 Scientist "soạn ≤ 12, trần 15" cho khớp TEMPLATE;
  - K11 chỉ áp câu hỏi và lựa chọn; lời Na được tuyệt đối khi đó là quan niệm sai, nhưng không để chữ tuyệt đối luôn báo trước đáp án; tối đa hai câu "định nghĩa → tên" mỗi lượt (câu Từ mới DOK 1 có ở mọi bài);
  - K12 từ DOK 2; DOK 1 được trỏ ô Học;
  - K13 kiểm bằng dấu hiệu (có vì/nên hoặc so sánh, không chép nguyên câu);
  - K15 tính câu đặt tên là câu đỡ, Discoverer nên ≤ 3 ví dụ mỗi ô; ví dụ Việt Nam đứng cạnh theo G5 không tính sự kiện mới;
  - K16 tính cả số đo có đơn vị khó hình dung (km mỗi giây, độ âm), số "không ngờ" đưa vào `fact` kèm mốc.
- (pm 07/12) **Không nhận** đề xuất gộp K2 vào K15 ở Discoverer. Lý do: K2 đo "một ý", K15 đo "bao nhiêu sự kiện"; một ô có thể một ý mà vẫn dồn bốn ví dụ. Đã nới bằng dòng "ví dụ Việt Nam theo G5 không tính".
- (pm 07/12) **Không nhận** "K12 chỉ áp từ DOK 2" trọn vẹn: DOK 1 được trỏ ô Học (như TEMPLATE) nhưng vẫn không chép câu chính.
- (pm 07/12) **Ô "Cùng người lớn" ở *Mùa mưa bão* không trái G3.** content-editor rà Discoverer nêu ô này trái G3. TEMPLATE G3 cho phép câu an toàn nằm trong một ô "Cùng người lớn" của bài tự nhiên. Không sửa vì lý do G3; rubric vẫn soi chữ trong ô.
- (pm 07/12) **Dùng đồ vật làm so sánh trong bài tự nhiên được phép** (xe đạp, đèn pin, xe tải). Lý do: G2, G3 nói về tên bài, Mục tiêu, ý chính và bài về dụng cụ; so sánh trong đoạn không làm bài thành bài về đồ vật. Riêng so sánh "nhiên liệu xe" với sao còn `[CẦN KIỂM]` (rủi ro bé suy ra "sao cháy như xăng"); nêu với Duy ở mục 13.
- (pm 07/12) **Bài mẫu Discoverer là bài trăng** (`he-mat-troi/04`), không phải bài pilot. Lý do: trăng tròn, trăng khuyết là ý trừu tượng kinh điển, cùng mảng vũ trụ với bài sao nên Duy thấy khác biệt hai lứa trên một mảng. Ba bài pilot nằm trong đợt rà.
- (content-editor 07/12, bài mẫu) Bài sao: bỏ `fusion`, `white_dwarf` khỏi từ vựng, thêm `fuel` (tier extra, từ thường); q3 bỏ lựa chọn `q3_fusion`, `q3_spin`, đề xuất gió và nam châm; q4 xếp "đám mây, sao lớn, vụ nổ, sao mới". Bài trăng: bỏ ô `explore_moon_rock`, core `new_moon`, `phase`. pm nhận làm hướng mẫu; áp vào file thật ở lô tương ứng.
- (Duy 07/12) **"Đúng, sửa hàng loạt"** trả lời `cho-duy.md` mục 13. Cách ghi (phiên chính 07/12): 13a Duy gật giọng viết; 13b–13e Duy không nói riêng, **team quyết theo khuyến nghị, Duy đổi được** (bỏ "phản ứng tổng hợp hạt nhân", "sao lùn trắng", ô "Đá Mặt Trăng"; giữ so sánh đồ vật có `[CẦN KIỂM]`; thứ tự pilot Discoverer song song Scientist; hạ mức dưới core Discoverer 2–4, Scientist 3–5). Giai đoạn 1 done.
- (pm 07/12) **Quy ước `version` khi sửa hàng loạt** (theo SK-047): giữ mọi `id:` của bài, khối, câu, lựa chọn còn dùng. Câu Khởi động/Quiz đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng `version` câu đó (1 → 2…). Chỉ đổi chữ cùng nghĩa (diễn đạt câu hỏi, gợi ý, giải thích, `feedback`) thì giữ `version`. Khối mới (lựa chọn, thẻ, ô) để `id:` trống cho `content-cli ids` điền. `version` chủ đề trong gói do `build` tính từ hash, không sửa tay.
- (pm 07/12) **"Đã học" của K14 tính trong cùng nhóm tuổi theo thứ tự học** (Scientist 1, 2, 3, 4, 7, 8, 5, 6, 9; Discoverer và Explorer theo `order` chủ đề, rồi thứ tự bài), không tính bài của nhóm dưới. Lý do: bé có thể vào thẳng Scientist không qua Discoverer; danh sách Starters/Movers đã phủ từ thường. Dev có thể thêm cờ tính cả nhóm dưới để tham khảo (SK-128).

## Câu hỏi còn mở
- ~~(→ Duy, `cho-duy.md` mục 13) Gật giọng viết của bản mẫu? Thứ tự lô? Hạ mức dưới từ core? Bỏ "sao lùn trắng", "phản ứng tổng hợp hạt nhân", ô "Đá Mặt Trăng"?~~ **Đã trả lời 07/12:** Duy "Đúng, sửa hàng loạt". 13a gật; 13b–13e team quyết theo khuyến nghị, Duy đổi được.
- (→ designer, SK-129) Mức ký tự VI 280 cho đoạn đọc Scientist có tràn trên iPhone 16 bật VI không? Bản mẫu bài sao VI đoạn 3, 5 khoảng 264/270.
- (→ dev, SK-128) Báo cáo thuật ngữ theo thứ tự học: dựa trên danh sách từ Starters/Movers sẵn có của `age_words_*` hay cần danh sách mới?
- (→ content-editor, lô *Âm thanh*) "cao độ" hay "độ cao của âm" cho `pitch` `[CẦN KIỂM]`.
- (pm, sau bản mẫu) Nếu Duy vẫn thấy Scientist khó sau giọng viết mới, xem lại mặc định "VI chạm để xem" của Scientist (progression mục 8). Đây là quyết định thiết kế, chưa đề xuất đổi.

## Thảo luận
- (pm 07/12) Góp ý rubric của ba content-editor: xem mục 6 file rà Discoverer, mục 5 file rà Scientist, mục "Góp ý rubric → pm" của file mẫu. pm đã trả lời bằng bản 1.1 (Quyết định đã ghi). Còn mở: K15 và trần ký tự (designer), báo cáo K14 (dev).
- (tester 07/12) git status --porcelain content/ trước commit GĐ 1: rỗng.
