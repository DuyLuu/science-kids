# Rà nội dung theo template mới nhất · 27/11/2026

Người rà: PM, chỉ đọc, không sửa file nội dung. Câu hỏi của Duy (27/11): "hiện tại tất cả các topic đã làm có đang follow template mới nhất? hay là vẫn có những topics cũ bị outdate?"

> **Cập nhật 27/11 (sau khi Duy trả lời):** Duy đồng ý áp G1–G5 ngược cho Explorer và thêm "Bé có biết?" cho Discoverer; ba câu còn lại PM chốt theo đề xuất (chế độ auto). Quyết định ở mục 8. Kế hoạch đưa bài cũ lên template ở [SK-074](backlog/SK-074-update-old-lessons-to-template.md). Từ 27/11, T7 áp cả Discoverer (cột T7 Discoverer ở mục 3 đọc là **T**, 0/298 nhóm) và T9 áp cả Explorer.

## 1. Phạm vi và cách rà

- **Phạm vi:** 20 chủ đề đang chơi được, gồm Explorer #1–#10 (64 bài) và Discoverer #1–#10 (67 bài). Không tính *Ăn uống lành mạnh* và 9 bài khác đã lưu kho (`archived: true`, SK-062).
- **Máy:** `npm --prefix tools/content-cli run validate -- content/explorer` và `-- content/discoverer`, chạy 27/11. Kết quả: **0 lỗi**, 152 cảnh báo.
  - 151 cảnh báo là `md_needs_check`, tức các dòng `[CẦN KIỂM]` chờ người chuyên môn (1.699 dòng).
  - Cảnh báo còn lại là một `age_words_en` ở bài lưu kho `an-uong-lanh-manh/02`.
  - Không có cảnh báo nào về hình, `fact`, khay, `multi_choice_correct_spread` hay `vocab_item_uses_lesson_word`.
  - Bản output đầy đủ: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/validate-2026-11-27.txt`.
- **Đếm bằng grep trên markdown:** `fact` ở từng ô Học, `success_when`, `messages.full`/`missing`, `feedback`, lời Na, chữ chỉ vị trí thẻ, ví dụ Việt Nam ở tên bài và ý chính, bảng "Ghép ý chính", bảng "số chỗ dùng mỗi ảnh", hình câu hỏi giữ chỗ.
- **Chưa kiểm được bằng cách này:** luật ảnh cần xem bằng mắt (luật 9–12 của TEMPLATE mục "Khung ảnh"); ảnh Tổng kết ghép có đúng ý chính không (phải tính `KeyPointPictures.match`); thời lượng clip.

## 2. Template hiện hành

Template là `content/TEMPLATE.md` cộng các luật đã chốt trong ticket, tính tới 27/11.

| Mã | Luật | Nguồn | Áp cho | Kiểm bằng |
| --- | --- | --- | --- | --- |
| T1 | Khung mục bắt buộc, schema v1, `id` đủ | SK-001, SK-027 | Mọi bài | `validate` |
| T2 | Mọi câu Khởi động, Quiz và mọi lựa chọn, thẻ, món đều có hình thật hoặc hình vẽ | SK-033, Duy 9/11 và 10/11 | Mọi bài | `validate` |
| T3 | Luật theo nhóm tuổi: format, số lựa chọn, DOK, misconception ở q6, số từ | SK-026, `rules.json` | Mọi bài | `validate` |
| T4 | Mỗi lựa chọn sai có `feedback`; có `hint`, `explanation_correct`, `explanation_wrong` theo tuổi | SK-044 | Mọi bài | grep: số `feedback` lớn hơn hoặc bằng số lựa chọn sai |
| T5 | Quiz đợt 1: app xáo thẻ nên không chữ chỉ vị trí; trải đều số đáp án `multi_choice`; câu Từ mới dùng từ core; lời Na "Challenge: check Na's idea" | SK-047 | Mọi bài (lời Na chỉ Discoverer) | `validate` và grep |
| T6 | Khay: Explorer `success_when: fill_no_limit`, không `messages.full`/`missing`; Discoverer `all_required_and_no_limit`; `has_limited` không nói "bỏ ra" | SK-072 | Mọi bài | grep |
| T7 | Câu "Bé có biết?" (`fact.en`/`fact.vi`) ở mỗi ô `explore_groups`, kèm dòng `[CẦN KIỂM]` có nguồn; tám luật viết | SK-070 mục B, Quyết định 12–41 | **Chỉ Explorer** (Discoverer chưa dùng, Quyết định 14) | grep |
| T8 | Màn Học khoá nút sang trang tới khi nghe hết | SK-070 mục A | Explorer và Discoverer | Phần app, không cần sửa nội dung. Nội dung chỉ phải giữ giọng đầu ≤ 12 s ở trang có `fact` |
| T9 | G1–G5: chủ đề là một phần tự nhiên; tên bài, Mục tiêu, ý chính không xoay quanh người, nghề, dụng cụ, nước; không bài an toàn hay lối sống; mỗi ý dạy một lần; ví dụ chung của thế giới | Bản rà Discoverer 20/11 và 22/11, SK-063 | Discoverer đã áp. Explorer chưa rà chính thức (bản rà mục 8.4 để ngoài phạm vi) | Đọc tên bài, ý chính |
| T10 | Hình vẽ mới là giấy cắt style E, không mũi tên, không chữ | SK-065 Quyết định 1–3 | Discoverer từ #7 và các chỗ đã ghi tên. Discoverer #1–#6 giữ nét cũ: không tính là lệch | Ticket chủ đề |
| T11 | Ý chính chung ít nhất hai từ với ô Học, để Tổng kết ghép đúng ảnh; ghi bảng "Ghép ý chính với ô Học" ở `_topic.md` | TEMPLATE "Khung ảnh" luật 4 (SK-065, ghi ở SK-066) | Viết ra cho chủ đề mới; ảnh hưởng mọi bài | grep bảng |
| T12 | Ảnh cạnh dài ≥ 600 px; một ảnh dùng tối đa ba chỗ một bài; cặp ảnh so sánh cùng cảnh; bảng "số chỗ dùng mỗi ảnh" | Luật 6–8 (SK-067) | Viết ra cho chủ đề mới | grep bảng; SK-069 sẽ cho máy kiểm |
| T13 | Không tay hay người làm chủ thể; không nhãn, chữ; ảnh đúng khoa học; một ảnh không hiện hai lần trong một lượt Quiz; `alt` khớp ảnh thật | Luật 9–12 (SK-068) | Viết ra cho chủ đề mới | Mắt người; SK-069 kiểm một phần |
| T14 | "Dùng lại hình" trỏ thẳng tới ảnh gốc, không trỏ qua bài trung gian | SK-058, `docs/tasks.md` mục 4 | Mọi bài | Danh sách ở tasks.md |
| T15 | *(chốt nhưng chưa có trong schema)* Chơi Explorer đổi sang xếp vào giỏ `sort_into_groups`, không bẫy | SK-071, Duy chốt 25/11 | Explorer, 64 bài | Chưa áp dụng được |

SK-059 và SK-073 (kệ Chơi: chạm xem to, kéo, nút "Chọn") chỉ đổi app, không đổi nội dung bài, nên không có trong bảng.

## 3. Bảng chủ đề × luật

Ký hiệu: **Đ** đạt · **T** thiếu · **L** lệch · **—** không áp · **?** chưa kiểm.

T1–T6 đạt ở cả 20 chủ đề: `validate` 0 lỗi, mọi bài có `feedback` đủ, Explorer 64/64 bài dùng `fill_no_limit`, không có chữ chỉ vị trí thẻ. Bảng dưới chỉ ghi các cột có khác biệt.

### Explorer

| # | Chủ đề (thư mục) | Bài | T7 `fact` | T9 G1–G5 | T11 bảng ghép | T12/T13 ảnh | T14 | T15 giỏ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `goi-ten-va-nhom-dong-vat` | 8 | Đ 33/33 | ? | T | ? | Đ | T (mẫu bước 1) |
| 2 | `sinh-vat-song-o-dau` | 7 | Đ 27/27 | ? (bài 7 *Bảo vệ những nơi sống nhỏ* cần xem theo G3) | T | ? | Đ | T |
| 3 | `chuoi-thuc-an` | 4 | Đ 16/16 | ? | T | ? | Đ | T |
| 4 | `noi-song-tren-trai-dat` | 8 | Đ 32/32 (lô 0: Quyết định 26 có ngoại lệ, không sửa ngược) | L nhẹ: bài 3 ý chính 2 "Vietnam has rainforests. The Amazon is huge." | T | ? | Đ | T |
| 5 | `thoi-tiet-va-cac-mua` | 6 | Đ 24/24 | L: bài 2 ý chính 2 (hoa đào, Tết), bài 5 ý chính 3 (Tết, nghỉ hè), bài 2–4 mùa theo miền (bản rà 8.4) | T (chỉ bài 4 có ghi) | ? | Đ | T |
| 6 | `co-the-cua-em` | 6 | Đ 26/26 | ? | T | ? (luật 9 "không tay, người" mâu thuẫn với chủ đề cơ thể người) | Đ | T |
| 7 | `cay-quanh-em` | 7 | Đ 28/28 (lô 3, chưa commit) | ? | T | ? | Đ | T |
| 8 | `lon-len` | 6 | Đ 25/25 (lô 3, chưa commit) | ? | T | ? | Đ | T |
| 9 | `nui-song-va-bien` | 6 | **T 0/24** (lô 4) | L: bài 3 tên "Đồng bằng và ruộng lúa", ý chính 3 | Đ | ? | **L 18 chỗ** | T |
| 10 | `bau-troi-ngay-va-dem` | 6 | **T 0/24** (lô 4) | Đ | Đ | ? | **L 10 chỗ** | T |

Cả 64 bài Explorer có hình câu hỏi giữ chỗ "hàng rào tre" (`w1` của #1 bài 1, khoảng 240 chỗ). Quy ước này có chủ ý vì app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình. Nhưng VoiceOver vẫn đọc `alt` "A bamboo fence in a garden", là lý do SK-070 Quyết định 24 đã sửa q4 bài Nam Cực. Xem câu hỏi 4 ở mục 6.

### Discoverer

| # | Chủ đề (thư mục) | Bài | T7 `fact` | T9 G1–G5 | T10 nét hình | T11 bảng ghép | T12/T13 ảnh | Lỗi ảnh đã biết |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `be-mat-trai-dat` | 5 | — | Đ (SK-063) | Đ (nét cũ giữ) | T | ? | `nui-lua` `tray_red_soil` 499×228; bản đồ `explore_vietnam` bài 2 còn trống |
| 2 | `khung-long` | 5 | — | Đ | Đ | T | ? | — |
| 3 | `ho-hap` | 4 | — | Đ | Đ | T | ? | — |
| 4 | `nao-bo-va-giac-quan` | 4 | — | Đ | Đ | T | ? | — |
| 5 | `thoi-tiet-va-thien-tai` | 5 | — | Đ | Đ | T | ? | `giong-sam-va-set` `explore_ice`; `nang-mua-gio-may` `explore_cloudy` có turbine gió |
| 6 | `da-va-dat` | 14 | — | Đ | Đ | T | ? | `da-bi-bao-mon` q4 thấy nhà, cột ăng-ten; `cac-loai-dat-o-viet-nam` `sandy_soil` 800×460 |
| 7 | `he-mat-troi` | 8 | — | Đ | Đ | L (bài 1–4 có ghi, bài 5–8 không) | ? (soạn trước luật 6–13) | — |
| 8 | `dai-duong` | 8 | — | Đ | Đ | Đ | ? (soạn trước luật 9–12) | `song-va-thuy-trieu` `tray_waterfall` 639 px |
| 9 | `nuoc-doi-dang` | 7 | — | Đ | Đ | Đ | Đ một phần (bảng số chỗ dùng có ở bài 1–4; luật 9–12 rút từ lỗi của chính chủ đề này và đã sửa) | — |
| 10 | `song-ho-va-vong-tuan-hoan-nuoc` | 7 | — | Đ | Đ | Đ | Đ (10 mục ảnh nên sửa, không chặn) | Lượt sửa ảnh #10, 10 mục ở `docs/tasks.md` mục 4 |

Discoverer không có `fact` vì SK-070 Quyết định 14 chưa áp cho Discoverer, nên không tính là thiếu. Cổng nghe (T8) đã chạy cho Discoverer ở phía app.

## 4. Kết luận

**Theo luật máy kiểm được, mọi chủ đề đều đạt** (T1–T6 cộng T8): `validate` 0 lỗi, hình đủ, phản hồi đủ, khay đúng luật SK-072.

**Theo các luật mới chốt sau khi chủ đề đã soạn, còn chủ đề lỗi thời:**

1. **Explorer #9 *Núi, sông và biển* và #10 *Bầu trời ngày và đêm* lỗi thời nhất.** Hai chủ đề này:
   - chưa có `fact`: 12 bài, 48 ô (SK-070 lô 4, chưa làm);
   - còn 28 chỗ "Dùng lại hình" trỏ qua hai chặng (18 chỗ ở #9, 10 chỗ ở #10);
   - #9 bài 3 lệch G5.
2. **Cả 10 chủ đề Explorer sẽ lỗi thời khi SK-071 áp dụng.** Duy đã chốt dạng Chơi mới là xếp vào giỏ. 19 bài đang mất ý chính ở Chơi kể từ SK-072.
3. **Explorer chưa từng được rà theo G1–G5.** Lệch thấy được qua tên bài và ý chính:
   - #5 bài 2 và bài 5 có Tết trong ý chính; bài 2–4 nói mùa theo miền;
   - #9 bài 3 có tên bài "ruộng lúa";
   - #4 bài 3 có ý chính nhắc Việt Nam (lệch nhẹ).
   - Thêm #2 bài 7 cần xem theo G3.
4. **Discoverer #1–#7 và Explorer #1–#8 chưa có bảng "Ghép ý chính" (T11).** Chưa biết màn Tổng kết có ghép sai ảnh hay không.
5. **Luật ảnh 6–13 mới viết từ SK-067, SK-068.** Discoverer #1–#8 và Explorer #1–#10 chưa được rà ngược theo các luật này, trừ 6 lỗi ảnh mượn đã biết.
6. **Chính `content/TEMPLATE.md` có chỗ cũ:**
   - dòng 3 lấy bài mẫu là *Ăn uống lành mạnh*, nay đã lưu kho; Duy đã chốt bài mẫu chuẩn là *Đất và nước trên Trái Đất* (SK-062);
   - dòng 53 viết "Dùng ví dụ quen với trẻ Việt Nam", ngược với G5;
   - G1–G5 chưa có đoạn riêng, chỉ được nhắc trong luật `fact`;
   - dòng 127 viết "Câu 6 có lời Na … mọi chủ đề", trong khi Explorer không dùng Na (0/64 bài, đúng thiết kế).

**Đúng template mới nhất (trừ T15 và các phần chưa kiểm bằng mắt):**
- Discoverer #10 *Sông, hồ*: đầy đủ nhất. Còn lượt sửa ảnh 10 mục không chặn.
- Discoverer #8, #9: đạt mọi luật máy và bảng ghép.
- Explorer #1–#8: đạt T7 `fact`. #7, #8 (lô 3) chờ Duy commit.

## 5. Việc cần làm để đưa chủ đề cũ lên template

Xếp theo ưu tiên. "Bài" là số bài phải mở ra sửa.

| Ưu tiên | Việc | Chủ đề | Ước số bài | Agent | Ticket | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | SK-070 lô 4: `fact` cho 48 ô; gộp luôn việc dọn 28 chỗ "Dùng lại hình" vì cùng file, cùng người | Explorer #9, #10 | 12 | content-editor, tester; phiên chính TTS, build | SK-070 (đã có); dọn hình hiện chưa có ticket, ghi vào brief lô 4 | Làm #10 bài 3, 6 sau cùng vì SK-061 chờ Duy. Trước đó làm lượt sửa đầu `explore_like` (Quyết định 39) |
| 2 | SK-069: cảnh báo `image_small`, `image_reused` (≤ 3 chỗ, không lặp trong một lượt Quiz), `alt_words_en`; rồi chạy `validate` cả `content/` và lập danh sách | Tất cả | 0 bài (code) | dev, tester | SK-069 (đã có) | Biến một phần T12, T13 thành máy kiểm, khỏi rà tay 131 bài |
| 3 | Thêm cảnh báo máy cho T11: tính `KeyPointPictures.match` theo luật 4, báo ý chính ghép sai ô. Bỏ yêu cầu bảng tay cho chủ đề cũ | Tất cả | 0 bài (code) | dev (đối chiếu `LessonRecap.swift` với ios-dev) | Chưa có: PM mở khi Duy đồng ý | Sau đó chỉ sửa bài máy báo; chưa ước được số bài |
| 4 | SK-071 bước 1: mẫu giỏ cho Explorer #1 | Explorer #1 | 8 | designer → dev, ios-dev → content-editor; tester | SK-071 (đã có) | Duy thử mẫu xong mới làm bước 2 |
| 5 | SK-071 bước 2: 56 bài còn lại; lấy lại ý chính của 17 bài | Explorer #2–#10 | 56 | như trên | SK-071 | Gộp ưu tiên 7 vào lượt này để mỗi bài chỉ mở một lần |
| 6 | Sửa lỗi ảnh từ danh sách SK-069 và 6 ảnh mượn đã biết; lượt sửa ảnh #10 | Pilot Discoverer #1–#6 trước, rồi #7–#10, rồi Explorer | 6 bài đã biết + 5 bài #10 + số máy báo | designer, content-editor (`alt`) | Chưa có ticket gộp; danh sách ở `docs/tasks.md` mục 4 | Pilot trước mốc nội dung 16/1/2027 |
| 7 | Rà Explorer theo G1–G5: #4/3, #5/2, #5/4, #5/5, #9/3, #2/7 | Explorer #2, #4, #5, #9 | khoảng 6 | content-editor, tester | Chưa có: chờ Duy (câu 1) | Làm cùng SK-071 bước 2 nếu Duy đồng ý |
| 8 | Sửa chữ `content/TEMPLATE.md`: bài mẫu, dòng 53 theo G5, thêm đoạn G1–G5, ghi Explorer không dùng Na; sau SK-071 thêm khung `sort_into_groups` | — | 1 file | content-editor (vùng `content/`) | Ghi vào SK-071 hoặc lô 4 SK-070 | Không đổi chữ bé đọc |
| 9 | Rà bằng mắt luật ảnh 9–13 phần máy không bắt được (người, tay, nhãn chữ, đúng khoa học) | Pilot Discoverer #1–#6 (37 bài) trước | 37 | designer, tester | Chưa có: chờ Duy (câu 3) | Sau ưu tiên 2 |
| 10 | Hình câu hỏi giữ chỗ "hàng rào tre" (khoảng 240 chỗ): sửa ở app (VoiceOver bỏ qua hình câu hỏi đang ẩn) thay vì sửa 64 bài | Explorer, cả 64 bài | 0 bài nếu sửa ở app | ios-dev | Gộp vào SK-054 (VoiceOver Explorer) | Chờ Duy chốt SK-054 |

Tổng khối nội dung phải mở lại, chưa tính bài do máy báo ở ưu tiên 2, 3 và 6:
- 12 bài (lô 4);
- 64 bài (SK-071), trong đó có khoảng 6 bài G1–G5;
- 37 bài pilot nếu Duy chọn rà ảnh bằng mắt.

## 6. Câu hỏi cho Duy

1. **G1–G5 có áp ngược cho Explorer không?** Bản rà 22/11 để Explorer ngoài phạm vi.
   - (a) Không áp.
   - (b) Áp cho khoảng 6 bài đã nêu, làm cùng SK-071 bước 2.
   - (c) Rà toàn bộ 64 bài.
   - PM đề xuất **(b)**: mỗi bài chỉ mở một lần, giữ đúng tinh thần "nội dung generic về tự nhiên".
2. **Luật ảnh 9 ("không tay, người làm chủ thể") với Explorer #6 *Cơ thể của em*.** Chủ đề này cần hình bộ phận cơ thể người. PM đề xuất ghi ngoại lệ cho chủ đề cơ thể người vào TEMPLATE: được thấy tay, chân, mũi, không thấy mặt trẻ nhận ra được.
3. **Phạm vi rà ngược luật ảnh 6–13.**
   - (a) Chỉ sửa những gì SK-069 báo.
   - (b) Thêm rà bằng mắt cho 37 bài pilot.
   - (c) Rà bằng mắt toàn bộ 131 bài.
   - PM đề xuất **(b)**, làm trước mốc 16/1/2027.
4. **Hình câu hỏi giữ chỗ "hàng rào tre" ở Explorer.** PM đề xuất sửa ở app: VoiceOver không đọc hình câu hỏi đang ẩn. Gộp vào SK-054, khỏi sửa khoảng 240 chỗ trong 64 bài.
5. **`fact` cho Discoverer.** Câu này mở từ SK-070 và vẫn chờ. Nếu Duy muốn có `fact` cho Discoverer thì 67 bài Discoverer thành lỗi thời theo T7.

*Đã trả lời 27/11:* câu 1 và câu 5 Duy trả lời "có"; câu 2, 3, 4 Duy không trả lời, PM chốt theo đề xuất. Xem mục 8.

## 7. Ghi chú

- Git đang có thay đổi chưa commit ở các file bài sau:
  - `cay-quanh-em/*`, `lon-len/*` (lô 3);
  - `co-the-cua-em/05`, `nui-song-va-bien/05`, `thoi-tiet-va-cac-mua/05` và `_topic.md`.
  - Lần rà này đọc trạng thái hiện tại của file, kể cả phần chưa commit.
- Tên file `da-va-dat/09-cac-loai-dat-o-viet-nam.md` còn chữ Việt Nam, nhưng tên bài đã đổi theo G2 ("Các loại đất: cát, sét, phù sa, đất đỏ"). Slug là khoá nội bộ, đã phát hành thì không đổi. Không coi là lệch.

## 8. Quyết định (27/11)

Duy trả lời ngày 27/11. Kết luận của Duy, nguyên văn: "tóm lại lại cập nhật lại những bài cũ theo những ý đã chốt mới, những changes mới." Câu 2, 3, 4 Duy không trả lời: PM chốt theo đề xuất (chế độ auto, Duy 17/11 và 22/11).

| Câu | Quyết định | Người chốt | Ghi ở |
| --- | --- | --- | --- |
| 1 · G1–G5 cho Explorer | **Có.** Phạm vi (b): 7 bài đã thấy lệch (#2/7, #4/3, #5/2, #5/3, #5/4, #5/5, #9/3), cộng một lượt tester quét bằng máy tên bài, Mục tiêu, ý chính của cả 64 bài để chắc không sót. Bài sót thì báo PM, không tự mở rộng. Làm ở SK-075, **sau** SK-070 lô 4 và **trước** SK-071 bước 2. Đề xuất gốc là "làm cùng SK-071 bước 2"; PM đổi thứ tự vì hai lý do: SK-071 bước 2 còn chờ Duy thử mẫu #1, và giỏ phải dựng trên ý chính đã chốt | Duy ("có"); phạm vi và thứ tự: PM | [SK-075](backlog/SK-075-explorer-g1-g5-and-template.md), SK-071 |
| 2 · Luật ảnh 9 với chủ đề cơ thể người | **Ngoại lệ** cho chủ đề về cơ thể người: Explorer #6 *Cơ thể của em*, Discoverer #3 *Hô hấp*, #4 *Não bộ và giác quan*. Bộ phận cơ thể (tay, chân, mũi, tai, mắt, lưỡi, da) được làm chủ thể khi đó là điều bài dạy. Không thấy mặt người nhận ra được, nhất là trẻ em. Không chữ, nhãn. Không vết thương, bệnh. Luật 10 (đúng khoa học) vẫn áp | PM (auto) | TEMPLATE luật 9 (SK-075 mục B), [SK-077](backlog/SK-077-image-fixes-rules-6-13.md) |
| 3 · Phạm vi rà ảnh theo luật 6–13 | **(b):** sửa mọi mục SK-069 báo trên cả `content/`, cộng rà bằng mắt 37 bài pilot Discoverer #1–#6, xong trước mốc 16/1/2027. Explorer và Discoverer #7–#10: chỉ sửa mục máy báo và các lỗi đã biết (6 ảnh mượn, lượt sửa ảnh #10) | PM (auto) | SK-077, SK-069 |
| 4 · Hàng rào tre | **Không sửa nội dung.** PM đọc code ngày 27/11. Khi mọi lựa chọn có hình, app không vẽ hình câu hỏi: Explorer theo `showsQuestionPicture` (`ExplorerQuestionStep.swift:44`, `:84`), Discoverer theo `questionPictureHeight` (`DiscovererQuestionStep.swift:265`). Hình không vẽ thì không có phần tử accessibility, nên VoiceOver không đọc `alt` "A bamboo fence in a garden". Câu "VoiceOver vẫn đọc" ở mục 3 bản rà này và ở SK-070 Quyết định 24 sai so với code hiện tại. Gộp vào SK-054: ios-dev thêm một test khẳng định điều này. Kèm theo, SK-054 chốt phương án A | PM (auto) | [SK-054](backlog/SK-054-explorer-choice-voiceover-label.md), SK-070 Quyết định 42 |
| 5 · `fact` cho Discoverer | **Có.** Đổi SK-070 Quyết định 14. Ticket mới SK-076 gồm: app hiện và đọc `fact` ở màn Học Discoverer; luật câu theo tuổi; 67 bài, 298 nhóm, chia 6 lô, làm pilot #1–#6 trước | Duy ("có"); luật câu và lô: PM | [SK-076](backlog/SK-076-discoverer-learn-fact.md), SK-070, `technical-plan.md` B4.1, B4.2 |

Ba quyết định kèm theo (PM, auto), suy từ mục 5 của bản rà:
- **T11 (ghép ý chính):** máy kiểm thay cho bảng tay. Dev thêm cảnh báo ở SK-069 mục 7. Chủ đề cũ không phải viết bù bảng "Ghép ý chính"; chỉ sửa bài máy báo, trong lượt sẽ mở bài đó (Explorer: SK-071 bước 2; Discoverer: lô `fact` SK-076 của chủ đề đó).
- **T14 (Dùng lại hình hai chặng):** dọn 28 chỗ ở #9, #10 trong SK-070 lô 4, vì cùng file, cùng người.
- **`content/TEMPLATE.md`:** sửa ở SK-075 mục B (bài mẫu, dòng 53 theo G5, đoạn G1–G5, Explorer không có lời Na, ngoại lệ luật 9). Luật `fact` Discoverer thêm ở SK-076. Khung `sort_into_groups` thêm ở SK-071.

Thứ tự làm và lô đầu tiên: [SK-074](backlog/SK-074-update-old-lessons-to-template.md).
