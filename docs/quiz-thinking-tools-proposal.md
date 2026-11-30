# Đề xuất · Quiz theo công cụ tư duy trực quan, chia theo nhóm tuổi

Trạng thái: **Duy chốt 28/11** (bản 3; xem "Quyết định đã chốt" ở mục 12; ticket SK-078 → SK-084; số đếm rà lại 28/11 tối theo tester) · Ngày: 2026-11-28 · Người viết: phiên chính
Nguồn: hình "12 công cụ tư duy trực quan" Duy gửi 28/11; [quiz-system-proposal.md](quiz-system-proposal.md) (hướng B, Đợt 1 = SK-047); [syllabus-progression.md](../syllabus-progression.md) mục 7, 8, 9; `content/rules.json`; SK-026, SK-043, SK-071; đếm format trong `content/` ngày 28/11.
Trang review: [quiz-templates.html](quiz-templates.html) (mở bằng trình duyệt; ghi ý kiến từng template rồi bấm "Chép nhận xét").

Ký hiệu: **(đ)** là số hoặc luật đề xuất, chưa có nguồn, hiệu chỉnh sau playtest. Đề xuất này **chưa đụng code**: review xong trên trang HTML mới viết ticket.

## 0. Tóm tắt

- **Vấn đề:** hệ thống quiz hiện tại (hướng B) chia câu theo *mức nhận thức* (Nhớ, Từ mới, Hiểu, Áp dụng, Kỹ năng, Quan niệm sai) nhưng chưa theo *hình dạng của kiến thức*. 985/1.211 câu (gồm Khởi động; đếm lại 28/11) là `single_choice` hoặc `true_false`. Vòng đời, tầng Trái Đất, thang độ cứng đều bị hỏi bằng "chọn một đáp án".
- **Đề xuất:** mỗi bài có một **hình tư duy** (một trong 12 công cụ). Phần Học cho xem hình đầy đủ, Chơi hoặc Quiz câu 5 cho bé tự ráp lại, Tổng kết hiện lại hình hoàn chỉnh.
- **Không thêm 12 dạng câu.** Gom vào **một dạng mới `arrange_board`** (đ) với 7 kiểu bảng (`layout`), dùng cơ chế 3 "đặt thẻ vào ô" đã có. Thêm 2 dạng riêng cho những gì không phải "ráp": `claim_check` (đã có kế hoạch ở Đợt 2) và `web_effect` cho Scientist.
- **Chia theo nhóm tuổi:** cùng một công cụ, ba nấc: Explorer *nhận ra và ráp lại*, Discoverer *tự dựng và gọi tên*, Scientist *dùng hình để suy luận*.
- **Nhận xét Duy 28/11 (sau khi thử mẫu #1):** bỏ hẳn khay `build_tray` ở Explorer; giỏ `sort_into_groups` đổi sang **từng giỏ một** (mỗi lúc chỉ một giỏ mở). Từ đó rút ra nguyên tắc **"một việc một lúc"** cho mọi template Explorer, mục 9. Độ khó từng template theo nhóm tuổi ở mục 10.
- **Nhận xét Duy 28/11, lần 2:** khay `build_tray` không hay và khó ("phải chọn nhiều đáp án") → **bỏ ở mọi nhóm tuổi**, cả 78 khay Discoverer. Điều quan trọng hơn: **mỗi chủ đề phải có nhiều quiz, độ khó tăng dần, nhiều dạng khác nhau, tránh chán.** Mục 11 đề xuất luật "lộ trình quiz theo chủ đề" và hai lộ trình mẫu.
- **Cần Duy quyết:** mục 8.

## 1. Hiện trạng: 8 template đang chạy

Đếm trong `content/` ngày 28/11, gồm cả Khởi động. Explorer 64 bài, Discoverer 78 file bài (gồm bài lưu kho), Scientist chưa có bài.

| # | Template | Explorer | Discoverer | Cơ chế | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| T01 | `single_choice` | 244 · 2–3 hình, chạm là trả lời | 256 · 3–4 lựa chọn | 1 | Đợt 1 đã xáo lựa chọn |
| T02 | `true_false` | 251 · biểu tượng gật/lắc, có hình | 234 · câu 6 là lời Na (DOK 3) | 1 | Câu 6 Discoverer chuyển `claim_check` ở Đợt 2 |
| T03 | `multi_choice` | — | 77 | 2 | Đợt 1: luật `multi_choice_correct_spread` |
| T04 | `fill_blank_bank` | — | 81 | 3 | Đợt 1: thành câu Từ mới |
| T05 | `order_sequence` | 37 · 3 thẻ | 28 · 3–5 thẻ | 3 | Đợt 1: khoá thẻ đúng, mũi tên. Explorer bài mới: "từng ô một" (mục 9) |
| T06 | `picture_bar_chart` | — | 3 | 1 | Đợt 1: tên cột luôn hiện |
| T07 | Chơi `sort_into_groups` | 8 · 2–3 giỏ | — | 4 | SK-071 bước 1. **Duy 28/11: đổi sang từng giỏ một** (mục 9) |
| T08 | Chơi `build_tray` | 56 (bài cũ) | 78 | 4 | **Bỏ ở mọi nhóm** (Duy 28/11). Explorer: 56 bài đổi sang giỏ ở SK-071 bước 2. Discoverer: 78 khay đổi một lần sang dạng cuối theo lộ trình chủ đề, mục 11.4 |

Đã có kế hoạch, chưa làm: `claim_check` (Đợt 2), `label_diagram` (GĐ 2), `sort_into_groups` trong Quiz (sau beta), `evidence_choice` (gộp vào `claim_check`).

## 2. Ba nấc theo nhóm tuổi

Suy từ luật đã chốt: syllabus-progression mục 7 (DOK, số lựa chọn, chữ trên màn), mục 8 (số từ), mục 9 (kỹ năng khoa học).

| | Explorer 5–7 | Discoverer 7–9 | Scientist 9–11 |
| --- | --- | --- | --- |
| Bé làm gì với hình | **Nhận ra và ráp lại** (khám phá, chỉ mặt gọi tên) | **Hệ thống hoá và tìm quy luật** (Duy 28/11: tự dựng, rồi rút ra cái chung, dự đoán ca tiếp theo) | **Dùng hình để suy luận**: hỏi vì sao, nối mạch (Duy 28/11) |
| DOK của câu ráp hình | 2 | 2 | 2 (ráp) + 3 (câu hỏi trên hình) |
| Bảng | Có hình nền, đặt sẵn 1 thẻ làm mốc | Trống một phần, có mũi tên, trục | Trống, có thẻ thừa gây nhiễu |
| Thẻ | 3 thẻ (đ), chỉ hình, linh vật đọc tên | 3–5 thẻ, hình kèm từ mới của bài | 4–6 thẻ, chữ là chính |
| Sau khi ráp xong | Xong câu | Xong câu | Bước 2: một câu hỏi trên chính hình vừa ráp |
| Ở đâu trong bài | Chủ yếu Chơi; Quiz câu 5 | Quiz câu 5; câu 6 `claim_check` | Quiz câu 5 và 6 |
| Nguyên tắc (mục 9) | **Một việc một lúc:** mỗi chạm là một quyết định, phản hồi ngay, không nút Xong, không phải nhớ hay bỏ ra | Ráp rồi chấm, tối đa 2 lần thử | Ráp, rồi suy luận trên hình |
| Khi sai | Ô hoặc giỏ đang sáng; thẻ sai nảy về, không dấu sai (giống Chơi SK-072). **Gợi ý tự động** (Duy 28/11): đọc `hint`, lựa chọn đúng nhún nhẹ; hết lượt thì nâng lên, đọc tên (SK-084) | Thẻ đúng khoá, thẻ sai về kho (SK-047); gợi ý là nút | Như Discoverer, không đọc gợi ý tự động |
| Số công cụ dùng | 7 (bỏ 4, chưa kể open field) | 10 | 11 (open field không chấm) |

## 3. Mười hai công cụ, từng nhóm tuổi

Trạng thái: **giữ** = có sẵn, không đổi · **đổi** = template cũ đổi cách dùng · **mới** = template mới · **sau beta** · **không** = không dùng cho nhóm này.

| Công cụ | Explorer | Discoverer | Scientist | Template |
| --- | --- | --- | --- | --- |
| sequence (trình tự) | giữ · 3 hình trước–sau | giữ · 3–5 bước có mũi tên | mới · tìm bước sai trong chuỗi | T05 → `arrange_board` `row` |
| cluster (phân nhóm) | đổi · Chơi: từng giỏ một; Quiz câu 5: `single_choice` "hình nào vào giỏ này?" (không cần format mới) | đổi · nhóm theo tiêu chí bé đọc | mới · vòng giao nhau (thuộc cả hai) | T07 (Chơi), T01 (Quiz Explorer) → `arrange_board` `groups`, `venn` |
| feedback loop (vòng) | mới · vòng đời 3–4 hình | mới · vòng nước, gắn tên mũi tên | mới · "chặn bước nào thì vòng dừng?" | `arrange_board` `cycle` |
| spectrum (thang mức độ) | mới · 3 mức nhỏ–vừa–lớn | mới · 4–5 mức có số đo | mới · đặt vật mới vào thang, chọn lý do | `arrange_board` `axis` |
| layer (phân tầng) | mới · 3 tầng, hình nền có sẵn | mới · tầng có nhãn chữ | mới · "đi xuống thì điều gì đổi?" | `arrange_board` `stack` |
| comparison (so sánh) | mới · hai hình: giống hay khác | giữ + mới · biểu đồ cột tranh, bảng 2 cột | mới · bảng nhiều tiêu chí | T06; `arrange_board` `table` |
| timeline (dòng thời gian) | không | mới · trục có mốc trước/sau/rất lâu | mới · trục có tỉ lệ | `arrange_board` `axis` (có mốc) |
| causal chain (nhân quả) | mới · cặp "vì… nên…" 2 hình | mới · chuỗi 3 mắt, điền mắt thiếu | mới · chuỗi rẽ nhánh, dự đoán | `arrange_board` `row` (mắt trống) |
| hierarchy (phân cấp) | không | mới · khoá phân loại có/không, 2 tầng | mới · cây nhiều tầng | `arrange_board` `tree` |
| tension (đánh đổi) | không | đổi · câu 6 TF → `claim_check` | mới · cân hai đĩa ủng hộ/bác bỏ | `claim_check` (+ biến thể `balance`) |
| constellation (mạng lưới) | không | không | mới · lưới thức ăn, "mất một loài thì sao?" | `web_effect` (sau beta) |
| open field (không gian mở) | Khởi động "Em nghĩ sao?", không chấm | như Explorer | dự đoán trước thí nghiệm, không chấm | không phải quiz |

**Vì sao Explorer bỏ 4 công cụ:** dòng thời gian cần khái niệm "rất lâu" mà trẻ 5–7 chưa có; phân cấp và mạng lưới cần giữ nhiều tầng trong đầu cùng lúc; đánh đổi cần DOK 3, mà `dok_mix` Explorer là 3·3·0.

**Vì sao Discoverer chưa dùng mạng lưới:** lưới thức ăn ở Discoverer chỉ là chuỗi (Explorer #3 cũng dạy chuỗi); syllabus đặt "dùng mô hình để giải thích" ở Scientist.

## 4. Một dạng `arrange_board`, bảy kiểu bảng

Bé chỉ học một cách chơi: **chạm thẻ trong kho → chạm ô trên bảng** (kéo cũng được). Bảng đổi hình theo `layout`; máy chấm giống `order_sequence`: mỗi ô có một thẻ đúng.

| `layout` | Hình | Công cụ | Chấm |
| --- | --- | --- | --- |
| `row` | Hàng ngang, mũi tên giữa ô | sequence, causal chain | Mỗi ô một thẻ đúng (như OS) |
| `axis` | Trục có hai đầu (ít → nhiều), mốc tuỳ chọn | spectrum, timeline | Mỗi ô một thẻ đúng |
| `cycle` | Ô xếp vòng tròn, mũi tên vòng | feedback loop | Đúng nếu đúng thứ tự vòng, **xoay vòng vẫn đúng** khi không có ô mốc (đ) |
| `stack` | Ô chồng dọc trên một hình nền | layer | Mỗi ô một thẻ đúng |
| `tree` | Gốc chia nhánh có/không | hierarchy | Mỗi lá một thẻ đúng |
| `table` | Bảng hàng × cột, ô đánh dấu | comparison | Mỗi ô đúng/sai |
| `groups` / `venn` | Giỏ, hoặc hai vòng giao nhau | cluster | Mỗi thẻ về đúng nhóm (dùng lại engine `sort_into_groups`) |

Trường chung (đ, dev chốt):
- `layout`, `slots[]` (mỗi ô: `id`, nhãn tuỳ chọn, `answer` = id thẻ), `cards[]` (kiểu `ChoiceOption`, có `image`), `fixed[]` (ô đặt sẵn làm mốc), `distractors[]` (Scientist), `background_image` (stack, cycle).
- `follow_up` tuỳ chọn: một câu `single_choice` hỏi trên hình vừa ráp (Scientist; Discoverer chỉ ở bài cuối chủ đề nếu Duy chọn).

**Vì sao là format mới,** không mở rộng `order_sequence`: giống lý do của `claim_check` (luật tương thích 3, SK-026), app cũ gặp OS có `layout: cycle` sẽ vẽ thành hàng ngang, thành câu khác nghĩa.

**`order_sequence` giữ nguyên** cho 65 câu đang có; bài mới dùng `arrange_board` `row`. Không chuyển hàng loạt.

## 5. Hình tư duy của bài

- **Trường mới `thinking_tool`** (đ) ở cấp bài: một trong 12 giá trị. Biên tập chọn khi soạn, theo bảng "Câu 5 chọn theo loại bài" mở rộng (bảng dưới).
- **Phần Học:** nhóm Học cuối hiện hình đầy đủ (dùng lại hình của các nhóm trước).
- **Chơi hoặc Quiz câu 5:** bé ráp lại hình đó bằng `arrange_board`.
- **Tổng kết:** Màn 1 hiện hình hoàn chỉnh cạnh 3 ý chính.

| Bài nói về | Công cụ | Ví dụ bài thật |
| --- | --- | --- |
| Quá trình lặp lại | feedback loop | Explorer `lon-len/01` Vật sống nào cũng có vòng đời; Discoverer `song-ho.../06` Vòng tuần hoàn của nước |
| Các bước một chiều | sequence | Discoverer `ho-hap/02` Đường đi của không khí; `da-va-dat/07` Hoá thạch hình thành |
| Mức độ liên tục | spectrum | Discoverer `da-va-dat/04-thang-do-cung-mohs`; Explorer `thoi-tiet.../01` Thời tiết hôm nay (nóng–lạnh) |
| Tầng, lớp | layer | Discoverer `be-mat-trai-dat/03` Bên trong Trái Đất; `dai-duong/05` Biển sâu tối tăm; Explorer `noi-song.../03` Rừng mưa nhiệt đới |
| Thời gian rất dài | timeline | Discoverer `khung-long/01` Trái Đất rất lâu về trước |
| Nguyên nhân → hệ quả | causal chain | Discoverer `thoi-tiet.../04` Lũ lụt và hạn hán; `khung-long/05` Vì sao khủng long biến mất |
| Phân loại | cluster / hierarchy | Explorer `goi-ten-va-nhom-dong-vat/*`; Discoverer `da-va-dat/02` Nhìn kỹ các loại đá |
| Thí nghiệm, đo | comparison | Discoverer `da-va-dat/11` Nước thấm qua đất nào nhanh hơn; `thoi-tiet.../02` Đo thời tiết |
| Quan hệ nhiều chiều | constellation | Scientist (chưa có bài) |

## 6. Ảnh hưởng nếu làm

- **Schema:** chỉ thêm. Format `arrange_board`, `web_effect` (sau beta); trường `thinking_tool` cấp bài. `schema_version` giữ 1. Bảng format → bản app chặn gói mới cho app cũ (đã có).
- **`content/rules.json`:** mỗi nhóm thêm `arrange_layouts` (layout được dùng) và `arrange_card_count` (đ). Ví dụ Explorer `["row", "cycle", "axis", "stack", "groups"]` (không `table`, Quá sức theo mục 10), 3–5 thẻ theo bậc (mục 11.2).
- **App:** một màn `arrange_board` dùng chung component "đặt thẻ vào ô" (đề xuất gộp ở quiz-system mục 4.2), 7 cách vẽ bảng. Đây là phần tốn nhất, nên **làm 3 layout trước** (`cycle`, `axis`, `stack`).
- **Engine và test vector:** chấm theo ô như OS; thêm vector cho `cycle` xoay vòng, `groups` dùng lại vector SK-071.
- **Hình:** dùng lại hình của bài; `stack` và `cycle` cần một hình nền mỗi bài (theo chính sách ảnh thật, không AI). Hình nền tầng Trái Đất, vòng nước khó tìm ảnh thật đúng ý → có thể cần hình giấy cắt SVG của designer (Duy quyết, mục 8).
- **Dữ liệu:** `quiz_answers.answer` thêm hình dạng `{slot_id: card_id}`; không thêm cột.

## 7. Lộ trình đề xuất

| Bước | Việc | Đổi schema | Đổi code |
| --- | --- | --- | --- |
| 0 · Review | Duy review trang HTML, chốt template nào giữ, đổi, bỏ | Không | Không |
| 1 · Gắn hình tư duy | content-editor gắn `thinking_tool` (ghi chú `>` trong markdown) cho 142 bài; chỉ ra bài nào hợp layout nào | Không | Không |
| 2 · Mẫu trên canvas | designer vẽ `cycle`, `axis`, `stack` cho Explorer và Discoverer trên canvas; Duy duyệt hình | Không | Không |
| 3 · Mẫu chạy được | dev schema + vector, ios-dev màn `arrange_board` 3 layout; làm một cặp chủ đề mẫu | v1.1 | Có |
| 4 · Mở rộng | `row` (thay OS ở bài mới), `tree`, `table`, `groups`/`venn` trong Quiz | v1.1 | Có |
| 5 · Sau beta | Scientist: `follow_up`, `balance`, `web_effect` | v1.1+ | Có |

Bước 0–2 không đụng code; Duy thấy được hình và nội dung thật trước khi tốn công app.

**Quan hệ với Đợt 2 của quiz-system** (`claim_check`, `skill`, `key_point`): độc lập về code. Đề xuất làm bước 1–2 ở đây song song với Đợt 2, rồi bước 3 sau `claim_check`, vì cả hai cùng cần gộp component "đặt thẻ vào ô".

## 8. Cần Duy quyết

1. **Hướng chung:** một dạng `arrange_board` nhiều layout, hay mỗi công cụ một dạng riêng? Khuyến nghị một dạng.
2. **Chia theo tuổi ở mục 3:** đồng ý bảng 12 × 3? Đặc biệt: Explorer không dùng timeline, hierarchy, tension, constellation.
3. **Thứ tự:** làm 3 layout đầu (`cycle`, `axis`, `stack`) trước, song song Đợt 2? Hay sau `claim_check`?
4. **Kéo phần "sau beta" lên:** SK-043 chốt `label_diagram` và phân nhóm trong Quiz làm sau beta. `stack` gần với `label_diagram`, `groups` là phân nhóm trong Quiz. Đồng ý kéo lên bước 3–4?
5. **Hình nền cho `stack`, `cycle`:** cho phép hình giấy cắt SVG của designer làm ngoại lệ chính sách ảnh thật (hình sơ đồ, không phải ảnh)?
6. **Chủ đề mẫu:** Explorer #8 Lớn lên (vòng đời) + Discoverer Nước đổi dạng hoặc Sông hồ và vòng tuần hoàn nước?
7. **`cycle` xoay vòng:** vòng không có ô mốc thì bé xếp bắt đầu từ thẻ nào cũng đúng, hay luôn có một ô đặt sẵn? Khuyến nghị luôn đặt sẵn một ô (dễ chấm, dễ hiểu với Explorer).
8. **Từng giỏ một cho cả 64 bài Explorer** (mục 9.2), gồm 8 bài #1 đã đổi? Khuyến nghị: có, gộp vào SK-071 bước 2 trước khi đổi 56 bài; nội dung không đổi trường nào.
9. **Giỏ cuối:** hình còn lại đều đúng. Bé vẫn chạm từng hình (không thể sai, app đọc tên) hay app tự đổ vào giỏ? Khuyến nghị bé chạm: giữ nhịp, thêm một lần nghe từ.
10. **Phân nhóm trong Quiz Explorer:** dùng `single_choice` có hình giỏ ("hình nào vào giỏ chim?"), không đem `sort_into_groups` vào Quiz? Khuyến nghị: có, không cần format mới, không cần luật chấm riêng.
11. **`arrange_board` ở Explorer luôn "từng ô một"** (mục 9.3), không ráp-hết-rồi-chấm? Khuyến nghị: có, cùng nguyên tắc với giỏ.
12. **79 khay Discoverer thay bằng gì, khi nào** (mục 11.4): (a) mỗi bài đổi **một lần** sang dạng cuối theo lộ trình chủ đề, app vẫn đọc `build_tray` tới khi xong; hay (b) đổi máy móc sang giỏ 3 giỏ trước, rồi đổi lần nữa khi có `arrange_board`? Khuyến nghị (a); bài nào khay thực chất là phân nhóm thì đổi sang giỏ ngay được.
13. **`multi_choice`** (77 câu Discoverer, gần như mọi bài ở câu 3 "Hiểu") cũng là "chọn nhiều rồi Xong". Giữ, giới hạn (1 câu/bài, 2 đáp án đúng), hay thay dần bằng giỏ 2 ngăn trong Quiz (`arrange_board` `groups`, mỗi thẻ có phản hồi ngay)? Khuyến nghị: bài mới dùng giỏ 2 ngăn; 77 câu cũ đổi khi mở lại bài.
14. **Luật lộ trình chủ đề R1–R6** (mục 11.2): đồng ý thành luật máy kiểm (`validate` cấp chủ đề)?
15. **Hai lộ trình mẫu** (mục 11.3): content-editor làm Explorer #1 và Discoverer *Sông hồ* trước, Duy xem rồi mới áp cho 21 chủ đề?

## 9. Nhận xét Duy 28/11 và nguyên tắc "một việc một lúc" cho Explorer

### 9.1 Nhận xét

Duy thử mẫu Explorer #1 (SK-071 bước 1) và nói: bỏ hẳn khay `build_tray` ở Explorer, nó khó với 5–7 tuổi. Giỏ `sort_into_groups` cũng còn khó khi ba giỏ mở cùng lúc: bé phải nhấc một hình rồi chọn **một trong ba** giỏ. Đổi sang **mỗi lúc chỉ một giỏ**: xếp xong giỏ 1 mới tới giỏ 2, rồi giỏ 3.

Vì sao dễ hơn: mỗi chạm chỉ còn một câu hỏi có/không ("hình này có phải chim không?"), thay vì phân loại ba chiều. Bé không phải nhớ hình đang nhấc, không phải so ba giỏ, không phải quyết "xong chưa" (app biết khi giỏ đủ).

### 9.2 Chơi `sort_into_groups`, chế độ từng giỏ một (đ)

- **Màn:** kệ 4–6 hình như hiện tại. Một giỏ mở ở giữa, to, có hình và tên. Các giỏ còn lại thu nhỏ, mờ, có thứ tự (1/3, 2/3, 3/3). Designer làm biến thể của màn `Explorer-Play`.
- **Mở giỏ:** linh vật nói `messages.start` lần đầu, rồi câu chung của app + tên giỏ: "Em bỏ **chim** vào giỏ nhé" (chuỗi `pick_group` trong `Localizable`, EN và VI; không thêm trường ở bài).
- **Chạm hình** (hoặc kéo vào giỏ): đúng nhóm → bay vào giỏ, khoá, app đọc tên hình. Sai → hình lắc, trượt về kệ, linh vật đọc `feedback` của hình. Câu `feedback` đang có vẫn đúng, vì nó chỉ đặc điểm của hình ("Look! Does it have fins?"), không nói giỏ.
- **Giỏ đủ:** app tự biết (đếm hình thuộc nhóm), giỏ đóng, khen ngắn, giỏ kế mở. **Không có nút Xong.**
- **Sai 2 lần trong một giỏ** (cộng dồn): các hình đúng của giỏ đó sáng lên. Giống `max_tries: 2`.
- **Giỏ cuối:** hình còn lại đều đúng. Bé vẫn chạm từng hình, app đọc tên (quyết định 9).
- **Xong:** mọi giỏ đóng → mũi tên sang Quiz. Không tính sao, XP `xp_game_complete` như cũ.
- **Luật cốt lõi SK-071 giữ nguyên:** thẻ sai không vào giỏ; không bao giờ bỏ thẻ ra; không món bẫy.

**Ảnh hưởng:**
- *Engine:* giữ `sortIntoGroups`. Thêm `current_group` vào trạng thái, luật "giỏ đóng khi đủ", app gọi `place(item, current_group)`. Vector thêm khoảng 6 ca: đúng, sai, đủ → chuyển giỏ, sai 2 lần → gợi ý, giỏ cuối, xong.
- *Nội dung:* **không đổi trường nào.** Thứ tự `#### group` trong file là thứ tự giỏ mở; content-editor đặt giỏ có đặc điểm dễ thấy nhất lên đầu. 8 bài #1 dùng lại nguyên.
- *Luật:* `rules.json › explorer.authoring.play_mode: "one_group_at_a_time"` (đ). Discoverer không dùng chế độ này (quá dễ, mục 10), trừ khi bài có ≥ 4 nhóm.
- *Ticket:* SK-071 bước 2 (đợt 10 của SK-074) chưa mở → gộp việc này vào, trước khi đổi 56 bài. Không mở ticket mới.

### 9.3 Nguyên tắc chung cho mọi template Explorer

**Một việc một lúc:** mỗi lần chạm là một quyết định (có/không, hoặc 1 trong 2–3), có phản hồi ngay, không nút Xong, không phải nhớ trạng thái, không phải bỏ ra hay đổi chỗ.

Áp cho `arrange_board` Explorer: **từng ô một.** Ô 1 sáng, bé chạm thẻ trong kho → thẻ vào ô 1 (không cần chạm ô). Sai → thẻ nảy về. Đúng → ô 2 sáng. Vòng `cycle` có ô mốc đặt sẵn nên ô sáng đi theo chiều mũi tên; `stack` sáng từ tầng trên xuống; `axis` sáng từ trái sang. Discoverer và Scientist giữ "ráp hết rồi chấm" (tối đa 2 lần thử) vì cần bé tự nhìn cả hình.

Áp cho phân nhóm trong Quiz Explorer: không cần dạng mới. Một câu `single_choice` có hình giỏ làm hình câu hỏi, "Hình nào vào giỏ chim?", 1 trong 3. Chấm như mọi câu `single_choice`.

Hai chỗ đang lệch nguyên tắc này, chưa có nhận xét của Duy: 37 câu `order_sequence` Explorer (ráp 3 thẻ rồi chấm) và 56 khay cũ. Khay sẽ bỏ. `order_sequence` giữ 37 câu, xét lại sau playtest; bài mới dùng `arrange_board` `row` từng ô một.

## 10. Độ khó của từng template theo nhóm tuổi

**Cách chấm (đ):** đếm **số việc bé phải làm cùng lúc** trong một câu, theo cách SK-071 đã đếm 6 việc của khay:

| Ký hiệu | Việc |
| --- | --- |
| C | chọn 1 trong n (luôn có) |
| Đ | đọc chữ, hoặc đọc biểu đồ, trục |
| N | nhớ trạng thái: đã chọn gì, còn thiếu gì, thẻ đang nhấc |
| X | tự quyết "xong chưa" (nút Xong, khay đầy) |
| S | tự tìm lỗi và sửa: bỏ ra, đổi chỗ |
| L | suy luận thêm trên hình vừa ráp |

Ngưỡng theo tuổi (đ): Explorer 1 việc = Dễ, 2 = Vừa, 3 = Khó, ≥ 4 = Quá sức, **có Đ là Quá sức** (chưa đọc được). Discoverer ≤ 2 Dễ, 3 Vừa, 4 Khó, ≥ 5 Quá sức. Scientist ≤ 2 Dễ, 3–4 Vừa, 5 Khó, 6 Quá sức. Vài ô chỉnh tay, có ghi lý do.

| Template | Việc | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- | --- |
| T01 `single_choice` | C | Dễ · 2–3 hình | Dễ | Dễ · độ khó phải đến từ nội dung câu hỏi |
| T02 `true_false` | C | Dễ | Dễ | Dễ · câu 6 DOK 3 quá dễ ở dạng này → `claim_check` |
| T03 `multi_choice` | C N X | Khó · không có trong rules, đúng | Vừa · không báo số đáp án; 5–6 lựa chọn là Khó | Vừa |
| T04 `fill_blank_bank` | C Đ | Quá sức · cần đọc | Dễ | Dễ |
| T05 `order_sequence` (ráp hết rồi chấm) | C N S | Khó · 37 câu đang có, 3 thẻ; bài mới dùng từng ô một | Vừa · 3–5 thẻ | Vừa · 3–6 thẻ |
| T06 `picture_bar_chart` | C Đ | Quá sức · đọc trục, cột | Vừa (chỉnh tay) · đọc biểu đồ là kỹ năng mới ở 7–9 | Dễ |
| T07 `sort_into_groups`, 3 giỏ cùng lúc (SK-071 bước 1) | C N | Vừa · Duy thử #1: còn khó | Dễ | Dễ · quá dễ, dùng `venn`, `table` |
| T07' `sort_into_groups`, **từng giỏ một** (mục 9.2) | C | **Dễ** · mỗi chạm là có/không | Dễ · quá dễ, chỉ khi ≥ 4 nhóm | không dùng |
| T08 `build_tray` (`all_required_and_no_limit`) | C N X S | Quá sức · bỏ | **Khó** · khay 3 chỗ, nhóm bắt buộc, món bẫy, tự bỏ ra · **bỏ** (Duy 28/11) | Vừa · **bỏ** |
| `arrange_board` ráp hết rồi chấm (`row`, `axis`, `cycle`, `stack`) | C N S | Khó · không dùng kiểu này ở Explorer | Vừa | Vừa |
| `arrange_board` **từng ô một** (mục 9.3) | C | **Dễ** · ô sáng lần lượt | Dễ · quá dễ | không dùng |
| `arrange_board` `tree`, `table`, `venn` | C Đ N S | Quá sức | Khó · chỉ bài cuối chủ đề | Vừa |
| `arrange_board` + `follow_up` | C N S L | Quá sức | Khó · chỉ nếu Duy chọn cho bài cuối | Vừa |
| `claim_check` (2 bước) | C Đ N L | Quá sức | Khó · 1 câu/bài ở câu 6, chấp nhận | Vừa |
| `web_effect` | C Đ N L, nhiều mắt | Quá sức | Quá sức | Khó · sau beta |

**Đọc bảng:**
- *(29/11)* Cột "Vừa/Khó" ở đây là mức theo số việc của một dạng; **bậc 1–4 của lộ trình** (11.2) còn tính vị trí trong chủ đề và nhãn: Discoverer `row` có mũi tên không mắt trống là bậc 1 dù ráp rồi chấm là "Vừa"; `stack`/`cycle`/`axis` có nhãn, tên mũi tên hay số đo là bậc 3 (Duy 29/11 sáng: theo đề xuất PM).
- Explorer chỉ còn 4 dạng Dễ: `single_choice`, `true_false`, giỏ từng giỏ một, `arrange_board` từng ô một. Đúng với `rules.json` hiện tại (3 dạng Quiz) cộng thêm cách chơi mới. Mọi dạng Explorer đang chạy mà không nằm trong 4 dạng này (`order_sequence` 37 câu, khay 56 bài) đều là Khó hoặc Quá sức.
- Discoverer: mỗi bài nên có nhiều nhất **một** câu Khó (`claim_check` câu 6, hoặc `tree`/`table` ở bài cuối chủ đề). Khay Discoverer là Khó và Duy đã bỏ (mục 11.4). `multi_choice` cũng là "chọn nhiều rồi Xong", Duy xem quyết định 13.
- Scientist: không có dạng nào Quá sức; dạng Dễ (`single_choice`, `true_false`, `fill_blank_bank`) phải lấy độ khó từ DOK của câu, không từ cơ chế.
## 11. Lộ trình quiz theo chủ đề: tăng dần, đổi dạng, không chán

### 11.1 Hiện trạng: mỗi bài một khuôn, cả chủ đề lặp lại

Đếm trong `content/` ngày 28/11, hai chủ đề:

| Chủ đề | Chơi | Dãy format 6 câu Quiz |
| --- | --- | --- |
| Explorer #1 *Gọi tên và nhóm động vật*, 8 bài | 8/8 cùng một câu "Em xếp mỗi con vật vào đúng giỏ nhé" | 6 câu chỉ dùng SC và TF (5 bài thêm một OS ở câu 4); bài 2–8 đều mở SC rồi TF, bài 1 là TF · SC · TF · SC · SC · SC |
| Discoverer *Sông hồ và vòng tuần hoàn nước*, 7 bài | 7/7 khay; khay bài 6 là "ghép một vòng tuần hoàn, mỗi chặng một hình", tức ráp vòng bị ép vào khay | **5/7 cùng dãy** SC · điền từ · MC · OS · TF · TF; bài 2 câu 3 là SC, bài 7 câu 4 là biểu đồ cột; 3 cặp bài liền nhau trùng y hệt (PM đếm lại 28/11) |

Khung 6 vai (Nhớ, Từ mới, Hiểu, Áp dụng, Kỹ năng, Quan niệm sai) giữ cho mọi bài đều đủ mức nhận thức, nhưng vì mỗi vai gắn gần như cứng với một format, cả chủ đề thành một khuôn lặp 7–8 lần. Độ khó cũng không tăng: bài 1 và bài 7 cùng dạng, cùng số thẻ.

### 11.2 Luật đề xuất (đ), cấp chủ đề

Giữ khung 6 vai và `dok_mix` của mỗi bài. Thêm luật **theo chủ đề**, kiểm ở `_topic.md`:

| | Luật | Kiểm bằng máy |
| --- | --- | --- |
| R1 | **Đường độ khó tăng dần.** Mỗi bài có một *bậc* 1–4 cho Chơi và câu 5 (bảng bậc ở 11.3). Bài 1–2 bậc 1, giữa bậc 2–3, bài cuối bậc 4. Bậc không được giảm | `topic_curve_drop` |
| R2 | **Hai bài liền nhau không cùng dạng Chơi.** Một chủ đề dùng ít nhất 3 dạng hoặc layout Chơi khác nhau | `topic_play_repeat`, `topic_play_variety` |
| R3 | **Dãy format 6 câu không lặp y hệt** ở hai bài liền nhau. Cả chủ đề dùng mỗi format cho phép của nhóm tuổi ít nhất một lần | `topic_quiz_same_sequence`, `topic_format_unused` |
| R4 | **Bài cuối là bài ráp hình lớn:** Chơi hoặc câu 5 ráp hình tư duy của cả chủ đề, thẻ lấy từ các bài trước (vừa ôn vừa khó nhất) | `topic_last_not_capstone` |
| R5 | **Khởi động và ôn tập trộn dạng:** 3 câu Khởi động có ít nhất 2 dạng; ôn tập (mastery) rút câu từ mọi dạng của chủ đề | đã có `warmup_formats`; thêm `warmup_same_format` |
| R6 | **Bậc ghi ở `_topic.md`** (bảng lộ trình: bài, Chơi, câu 5, bậc), không thêm trường vào bài. `rules.json` mỗi nhóm thêm `topic.min_play_types` (3), `topic.curve` (`rising`) (đ) | `validate` đọc bảng |

**Bậc độ khó theo nhóm tuổi** (nối với mục 10):

| Bậc | Explorer (luôn 1 việc) | Discoverer | Scientist |
| --- | --- | --- | --- |
| 1 | 2 lựa chọn · 2 giỏ, 4 thẻ dễ phân biệt · 3 thẻ có ô mốc | Dễ: SC, TF, điền từ · giỏ 3 giỏ ở bài 1–2 · `row` có mũi tên, không mắt trống | Dễ |
| 2 | 3 lựa chọn · 2 giỏ, 4 thẻ gần nhau hơn · 3 thẻ, có hoặc không mốc | Vừa: OS, biểu đồ cột · giỏ ở giữa chủ đề · `row` mắt trống · `stack`, `cycle`, `axis` ráp rồi chấm, không nhãn | Vừa: `arrange_board` |
| 3 | 3 giỏ, 5 thẻ · 3 thẻ không mốc · lựa chọn gần giống nhau | Vừa có thẻ nhiễu · `stack` có nhãn tầng · `cycle` gắn tên mũi tên · `axis` có số đo | `arrange_board` + `follow_up` |
| 4 | Ráp hình lớn: 3 giỏ, 6 thẻ, hoặc 4 thẻ ráp, lấy từ nhiều bài | Khó: `tree`, `table` · ráp hình lớn (`claim_check` Khó nhưng ở câu 6, không tính bậc) | Khó: `balance`, `web_effect` · ráp hình lớn |

(Bậc Explorer sửa 28/11 tối cho khớp lộ trình mẫu ở 11.3; SK-081 chép lại. **Cột Discoverer sửa 29/11** (Duy 29/11 sáng: theo đề xuất PM) cho khớp 11.3 đã duyệt: *Sông hồ* bài 1 `row` bậc 1, bài 5 `stack` có nhãn bậc 3; bản trước để mọi `arrange_board` ráp rồi chấm ở bậc 2. Bậc bài = bậc cao hơn giữa Chơi và câu 5; câu 6 không tính.)

### 11.3 Hai lộ trình mẫu

**Explorer #1 · Gọi tên và nhóm động vật** (8 bài; mọi Chơi là "từng giỏ một" hoặc "từng ô một", mục 9):

| Bài | Chơi | Câu 5 | Bậc |
| --- | --- | --- | --- |
| 1 Những con vật quen thuộc | giỏ, 2 giỏ (nuôi trong nhà / ngoài đồng), 4 thẻ | SC 2 hình | 1 |
| 2 Động vật có vú | `axis` nhỏ → lớn, 3 thú có vú (chuột · chó · voi), ô mốc | TF có hình | 1 |
| 3 Chim và bò sát | giỏ, 2 giỏ (chim / bò sát), 4 thẻ | `row` 3 thẻ: trứng → chim non → chim | 2 |
| 4 Cá và lưỡng cư | `cycle` 3 thẻ vòng đời ếch, ô mốc | SC 3 hình | 2 |
| 5 Cơ thể các con vật | `axis` số chân 0 · 2 · 4 (rắn · chim · chó) | SC có hình giỏ: "hình nào vào giỏ 4 chân?" (quyết định 10) | 2 |
| 6 Con vật ăn gì? | giỏ, 3 giỏ (ăn cỏ / ăn thịt / ăn cả hai), 5 thẻ | TF | 3 |
| 7 Côn trùng và con vật nhiều chân | `axis` số chân 6 · 8 · nhiều, không mốc | SC 3 hình gần giống | 3 |
| 8 Ốc, bạch tuộc và con vật ở biển | **ráp hình lớn:** giỏ 3 giỏ thú · chim · cá, 6 thẻ lấy từ bài 1–7 | `row` 4 thẻ | 4 |

Bốn dạng Chơi (giỏ, `axis`, `cycle`, `row`), không bài nào liền nhau trùng; câu 5 đổi qua 4 format.

**Discoverer · Sông hồ và vòng tuần hoàn nước** (7 bài; thay 7 khay):

| Bài | Chơi (thay khay) | Câu 5 | Câu 6 | Bậc |
| --- | --- | --- | --- | --- |
| 1 Sông bắt đầu từ đâu? | `row` 4 thẻ: nguồn → suối → sông → biển, có mũi tên | TF | TF | 1 |
| 2 Thác nước và hẻm núi | giỏ 3 giỏ cùng lúc (thác / hẻm núi / cả hai) | SC | TF | 1 |
| 3 Sông bồi đất | `row` chuỗi nhân quả, mắt giữa trống: nước chảy chậm → ? → châu thổ | điền từ | TF | 2 |
| 4 Hồ, đầm và vùng ngập nước | giỏ 3 giỏ theo cách hình thành (băng / núi lửa / người đắp) | OS | `claim_check` | 2 |
| 5 Nước ngầm | `stack` 4 tầng có nhãn: mặt đất · đất · tầng nước ngầm · đá | biểu đồ cột | TF | 3 |
| 6 Vòng tuần hoàn của nước | `cycle` 4 bước, gắn tên mũi tên (bay hơi, ngưng tụ, mưa, chảy) | `axis` | `claim_check` | 3 |
| 7 Sinh vật ở sông và hồ | **ráp hình lớn:** `table` nơi sống × sinh vật, thẻ từ bài 1–6 | `tree` khoá có/không | `claim_check` | 4 |

Sáu dạng Chơi; `multi_choice` không còn (quyết định 13); câu 6 đổi giữa TF và `claim_check` thay vì 7 lần TF.

### 11.4 Thay 78 khay Discoverer

- content-editor rà 78 khay khi gắn `thinking_tool` (lộ trình bước 1): khay nào thực chất là **phân nhóm** → giỏ 3 giỏ cùng lúc (engine SK-071 đã có; designer làm biến thể Discoverer có nhãn chữ; ios-dev nhỏ). Khay nào là **vòng, chuỗi, tầng, thang** bị ép vào khay → chờ `arrange_board` (bước 3–4), đổi một lần.
- ~~App và `content-cli` vẫn đọc `build_tray` tới khi đổi xong; cảnh báo `discoverer_play_legacy`.~~ **Thay bởi quyết định 12 (mục 12):** khay rút khỏi gói và app ngay (SK-078); `validate` dùng một mã chung `play_legacy_tray` cho mọi nhóm.
- `rules.json`: bỏ `build_tray` khỏi `play_types` của cả ba nhóm; Scientist chưa có bài nên không tốn gì.
- Ticket: PM mở ticket riêng cho Discoverer khi Duy chốt quyết định 12; không gộp vào SK-071.

## 12. Quyết định đã chốt (Duy, 28/11 chiều)

- **1–11, 13–15: theo khuyến nghị.** Một dạng `arrange_board` nhiều layout; bảng 12 × 3; ba layout đầu song song Đợt 2, code sau `claim_check`; kéo `stack`, `groups` lên trước beta; cho phép hình giấy cắt SVG làm nền `stack`, `cycle`; mẫu Explorer #8 + Discoverer Sông hồ; `cycle` luôn có ô mốc; từng giỏ một cho 64 bài Explorer, giỏ cuối bé vẫn chạm; phân nhóm trong Quiz Explorer dùng `single_choice` có hình giỏ; `arrange_board` Explorer luôn từng ô một; `multi_choice` bài mới thay bằng giỏ 2 ngăn, câu cũ đổi khi mở lại bài; luật R1–R6 thành luật máy kiểm; hai lộ trình mẫu trước.
- **12: "bỏ hẳn trước đi, rồi tạo task để update những phần đó sang dạng mới."** Khay rút khỏi gói và app ngay, không chờ dạng thay thế; 78 bài Discoverer (đếm lại 28/11 tối: 78 file bài, 134 block cả hai nhóm; "79" trước đó đếm nhầm một dòng ghi chú ở `da-va-dat/_topic.md`) và 56 bài Explorer chưa đổi tạm không có Chơi. Cách làm ghi ở ticket SK-078: `play` thành tuỳ chọn trong schema và app, `build` không đóng khay vào gói, markdown giữ block khay (có ghi chú) làm nguyên liệu cho lần đổi.
- **Duy 28/11 tối (sau rà chéo):** mốc 16/1 chọn **giỏ trước** (trước mốc chỉ đổi khay phân nhóm sang giỏ; SK-080 vẫn sau `claim_check`); **`row` vào đợt code đầu** cùng `cycle`, `axis`, `stack` (sửa quyết định 3: bốn layout đầu, không phải ba).
- Ticket (PM viết 28/11): SK-078 bỏ `build_tray` · SK-079 Chơi mới cho Discoverer · SK-080 `arrange_board` và `thinking_tool` · SK-081 lộ trình quiz theo chủ đề. Từng giỏ một gộp vào SK-071 bước 2.

