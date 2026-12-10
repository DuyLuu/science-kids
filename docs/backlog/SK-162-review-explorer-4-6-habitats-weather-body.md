# SK-162 · Lô E2 Explorer: soi #4 *Những nơi sống trên Trái Đất*, #5 *Thời tiết và các mùa*, #6 *Cơ thể của em* theo rubric K1–K16 ngưỡng Explorer (SK-125 giai đoạn 2, bước soi Explorer, lô 2/3)

Trạng thái: in_progress (bước 0: pm, content-editor, dev số trước; chưa chấm) · Ngày: 2026-12-10 · Phụ trách: pm (bước 0, quyết K14 từng từ) → dev số trước + pha 0 nhỏ ∥ content-editor (U: #4, 8 bài; V: #5 + #6, 12 bài) → designer (ảnh nếu lựa chọn đổi) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 3.1 (Explorer 5–7) và **mục 6.6 Ngưỡng Explorer** (chép từ SK-161 khi nghiệm thu 10/12; định nghĩa *tên thấy được*, *thuật ngữ khái niệm* ở đầu mục 6).
- [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md): khuôn lô (bảng ngưỡng, nhịp, tiêu chí), mục "Quyết định đã ghi" (pm nghiệm thu 10/12) và Thảo luận `### pm nghiệm thu (10/12)` (bảng dòng đỏ, nợ, bài học).
- `content/TEMPLATE.md` mục A (Chữ cho trẻ, Luật soạn câu Explorer, `fact` SK-070, Bảng luật theo nhóm tuổi) và luật hình 9 **ngoại lệ chủ đề cơ thể người** (áp cho #6).
- `syllabus.md` mục 3 (Explorer #4 SK-048, #5 SK-050 Duy chốt; #6 Oak Y1 *Human body parts*); `syllabus-progression.md` mục 8.
- `_topic.md` của ba chủ đề (Tên gọi thống nhất, Ranh giới, dòng "không dùng", Quy ước hình). #4: không bản đồ, quả địa cầu, ảnh Trái Đất từ vũ trụ (`noi-song-tren-trai-dat/_topic.md:389`).
- [SK-125](SK-125-kid-friendly-explanations-rubric.md) mục "Chia lô" dòng 3 và "Giai đoạn 2, bước kế: soi Explorer".
- Memory `feedback-generic-nature-content` (G1–G5), `feedback-explain-like-grade-5`, `feedback-follow-oak-literally` (#6 theo Oak Y1).

## Mục tiêu
Bé Explorer (5–7 tuổi, phần lớn chưa đọc được) **nghe và nhìn** 20 bài của #4–#6 là hiểu: mỗi lời đọc, gợi ý, giải thích là một câu ngắn bé nghe một lần là nắm, nói điều bé thấy được trong hình, đặt tên sau khi đã chỉ cho bé thấy.

## Danh sách bài (20; thứ tự học)
| # | Chủ đề · slug | Bài (`order` · slug · tên) | Người |
| --- | --- | --- | --- |
| 4 | *Những nơi sống trên Trái Đất* · `noi-song-tren-trai-dat` (8) | 01 `bac-cuc` *Bắc Cực* · 02 `nam-cuc` *Nam Cực* · 03 `rung-mua-nhiet-doi` *Rừng mưa nhiệt đới* · 04 `rung-ngap-man-va-dam-lay` *Rừng ngập mặn và đầm lầy* · 05 `bien-va-dai-duong` *Biển và đại dương* · 06 `dong-co-xavan` *Đồng cỏ xavan* · 07 `sa-mac` *Sa mạc* · 08 `moi-con-vat-mot-noi-song` *Mỗi con vật một nơi sống* | U |
| 5 | *Thời tiết và các mùa* · `thoi-tiet-va-cac-mua` (6) | 01 `thoi-tiet-hom-nay` *Thời tiết hôm nay* · 02 `mua-xuan-va-mua-he` *Mùa xuân và mùa hè* · 03 `mua-thu-va-mua-dong` *Mùa thu và mùa đông* · 04 `mua-mua-va-mua-kho` *Mùa mưa và mùa khô* · 05 `muoi-hai-thang` *Mười hai tháng* · 06 `mua-lai-ve` *Mùa lại về* | V |
| 6 | *Cơ thể của em* · `co-the-cua-em` (6) | 01 `con-nguoi-cung-la-dong-vat` *Con người cũng là động vật* · 02 `bo-phan-ben-ngoai-co-the` *Bộ phận bên ngoài cơ thể* · 03 `bo-phan-ben-trong-co-the` *Bộ phận bên trong cơ thể* · 04 `nam-giac-quan-cua-em` *Năm giác quan của em* · 05 `nhin-ngui-va-nghe` *Nhìn, ngửi và nghe* · 06 `nem-va-so` *Nếm và sờ* | V |

Chia U 8 / V 12 như E1 (S 8 / T 11): #4 nặng tên con vật (K14, L6 "tên thấy được thiếu hình"), #5, #6 nặng `key_point_picture` (2 + 7) và ngoại lệ cơ thể. Dev số trước thấy lệch nặng thì đề xuất chuyển #6 bài nào sang U, pm chốt.

## Ngưỡng
**Áp nguyên `learning-philosophy.md` mục 6.6** (bảng K1–K16 Explorer, đã chạy ở E1) và các quyết định gom ở SK-161 "Quyết định đã ghi" (pm nghiệm thu 10/12): K14 chỉ đếm thuật ngữ khái niệm; "Remember the X picture" chỉ khi X không là tên đáp án; K12 không áp `feedback` thẻ Chơi; màn Học ≤ 15 từ không tính tên ô; `places_in_lesson` không tăng so mốc HEAD. Chỗ riêng của lô:
- **#6 cơ thể người:** bộ phận **ngoài** cơ thể người có hình đang hiện lúc nói (hand, foot, finger, knee, nose, ear, eye, tongue, skin, hair…) là *tên thấy được*; bộ phận **bên trong** (heart, lungs, stomach, brain) là *thuật ngữ khái niệm* như E1 (bé không thấy được trên mình). Ảnh theo ngoại lệ TEMPLATE luật hình 9 (bộ phận làm chủ thể được; không mặt người nhận ra được; không vết thương). K4 áp cho mọi ý bên trong cơ thể (so sánh bé cảm được: tim đập, ngực phồng khi thở).
- **#5 G5:** chủ đề có mùa mưa, mùa khô, mười hai tháng (Duy chốt SK-050) và thẻ sưu tầm Việt Nam (bánh chưng, đèn ông sao, cây phượng, hoa sữa). Mỗi ô, thẻ, câu có ví dụ nơi khác đứng cạnh hoặc là điều chung; **0 ô, câu chỉ có ví dụ Việt Nam** (thẻ sưu tầm một món Việt Nam được, như thẻ voọc E1). U, V gặp chỗ lệch thì ghi Thảo luận, không tự bỏ ý Duy đã chốt.
- **#4 nơi xa:** "rất xa", "tận phía bắc" bằng lời; không bản đồ (giữ `_topic.md`).

## Bước 0 (trước khi U, V chấm; pm điều phối)
1. **content-editor (một phiên, trước U, V): chép T1–T5 vào `content/TEMPLATE.md`** theo đề xuất ở SK-161 Thảo luận `### pm chốt ngưỡng Explorer (10/12)` (nợ SK-161). Xong là: `grep -n 'SK-161' content/TEMPLATE.md` ra các dòng T1–T5; dòng 64 không còn "≤ 6–8".
2. **pm: P3 `syllabus-progression.md:286`** ô Explorer "≤ 6–8" → "≤ 8"; **`:289`** ô Explorer "2" thêm "(thuật ngữ khái niệm; tên thấy được không tính, SK-161)". (Ngoài `docs/`: pm sửa khi phiên chính cho sửa file gốc; không thì phiên chính sửa, ghi ở Thảo luận.)
3. **pm duyệt danh sách từ cho E2** (bản đầu dưới đây, dev nạp ở pha 0; từ khác phát sinh dev đề xuất, pm duyệt từng từ):
   - Vào `explorer-picture-names-en.txt` (đề xuất dev pha 0 SK-161, phần thuộc #4–#6): polar bear, seal, arctic fox, walrus, emperor penguin, whale, gibbon, hornbill, sloth, fiddler crab, crane, camel, fennec fox, giraffe, cicada; bộ phận ngoài hump; vật cụ thể raincoat, scarf, coat, t-shirt, puddle, torch. Bộ phận ngoài cơ thể người: dev in từ nào máy đang đếm ở #6, pm duyệt từng từ.
   - **Không** vào danh sách nào (vẫn tính): rainforest, savanna, swamp, desert, oasis, ocean, ice, weather, season, spring, summer, autumn, winter, herd, huddle, sense, heart, lungs, stomach, brain.
   - Để E3: stalactite, mung bean, shoot, noon, sunset, twinkle, cave.
4. **pm quyết `co-the-cua-em/03` (K14 mặc định 1 → 3 sau E1: heart, lungs, brain; có thể thêm stomach)** sau số trước của dev và phản biện của V. Lựa chọn:
   - (a) Giữ ≤ 2: hai bộ phận bé cảm được (tim đập, phổi thở) là từ vựng; dạ dày, bộ não tả bằng lời thường ("the part in your head that helps you think"). Bỏ thuật ngữ đang ở Chơi/Quiz = **dựng lại**.
   - (b) Coi bộ phận bên trong có hình cơ thể trong suốt đang hiện là tên thấy được ở chủ đề cơ thể người. Không chọn: trái định nghĩa E1 (gn/08 đã bỏ hearts, brain vì bé không thấy).
   - (c) **Nhận vượt ở mức bài** (3–4) có điều kiện: mỗi bộ phận có hình đang hiện (K3), một việc, một so sánh bé cảm được (K4); `rubric_term_ceiling` còn cảnh báo, pm ghi lý do ở Quyết định.
   - **Đề xuất pm: (c).** Lý do: bài theo Oak Y1 lesson 3 *Body parts on the inside*, mục tiêu chính là gọi tên các bộ phận bên trong (memory "follow Oak": lệch thì phải ghi và hỏi); bỏ hai bộ phận là bỏ nửa mục tiêu bài; ngoại lệ chủ đề cơ thể người đã có ở TEMPLATE. Chốt sau khi V phản biện và dev ra số.

## Dev số trước và pha 0 nhỏ (chạy trên HEAD **sau commit SK-161**; chỉ lệnh đọc trừ D0)
- **Số trước:** `terms --group explorer` (mặc định và `--unbold group`; ba chủ đề và cả nhóm 64 bài), `validate --min-app-version 0.4.0 --key-points` (ba chủ đề và toàn kho, theo mã), `ids`, `images check` **kèm thư mục `content/images/explorer/<chủ đề>` (dán số file đã kiểm, ≥ 20)**, `measure-explorer` ba thư mục, grep phủ định/`hint`/số như SK-161; liệt kê `same_as` và `recall_from` trỏ **vào** ba chủ đề và từ ba chủ đề trỏ **ra** (E2 mượn ảnh E1: 320 mục, gồm `gn/01` `w1`, `ct/02` `tray_hat`).
- Mốc đã biết (pha 0 SK-161 trên HEAD `282398a`, chờ đo lại): axis · basis · ceiling · lead · kp_name · kp_pic = #4 8 · 66 · 6 · 3 · 0 · 7; #5 6 · 49 · 2 · 1 · 1 · 2; #6 6 · 49 · 0 · 1 · 2 · 7. K14 mặc định vượt: #4 01, 02, 03, 04, 06, 07; #5 01, 02; sau E1 thêm `co-the-cua-em/03` (3) và `noi-song-tren-trai-dat/05` 1 → 2. Cảnh báo build `option_and_card` ở `thoi-tiet-va-cac-mua/06` (có từ trước).
- **D0 (pha 0 nhỏ, sửa `tools/content-cli`):** D0.1 nạp từ pm duyệt ở bước 0.3 (`explorer-picture-names-en.txt`; từ thường chỉ Explorer vào `explorer-common-words-en.txt`, không vào danh sách chung). D0.2 (nợ SK-161) `definitionShape` bắt thêm dạng "is the place where…" / "is where…" ở `rubric_lead_sentence`; fixture đạt/trượt; in bài toàn kho đổi số. D0.3 in lại mốc "trước" theo bài cho lô, theo mã cho E3. Xong là `typecheck` sạch, test `content-cli` liên quan xanh (ghi rõ ca `audio-opus` chập chờn có từ trước), lệnh + số ở Thảo luận. **Tester ghi một mục review diff `tools/content-cli` trước A1** (bài học E1).

## Phạm vi
**Soi và sửa 20 bài + ba `_topic.md`.** Chấm K1–K16 từng bài theo 6.6, xếp bậc, sửa theo bậc; bài đổi thứ tự ô, thêm hay bỏ ô, bỏ thuật ngữ đang ở Chơi/Quiz là **dựng lại**, ghi Thảo luận, tester chấm đủ K1–K16 bài đó.
- U: #4 (8 bài) + `_topic.md` #4. V: #5, #6 (12 bài) + hai `_topic.md`.
- **Kèm nợ E1 (U làm ở vòng 1; chỉ chữ, không bump, sinh lại clip trong lượt TTS của lô):** `goi-ten-va-nhom-dong-vat/04-ca-va-luong-cu.md:448` "Frog eggs hatch into tadpoles." và `:467` "Chicks hatch out." (`gn/_topic.md:249`: không dùng "hatch" trong câu cho bé; ví dụ "Frog eggs turn into tadpoles.", "Chicks come out of eggs."); `chuoi-thuc-an/04-so-sanh-cac-chuoi-thuc-an.md:388` VI "sâu bọ" → "côn trùng" hay "sâu nhỏ" (giữ nghĩa câu EN). Grep cùng ý EN lẫn VI trong chủ đề trước khi sửa.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; đổi phần chung thì ghi Thảo luận. Dòng trạng thái "nháp do AI soạn, chưa duyệt" ở đầu file: thay bằng ghi chú lô này.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình TEMPLATE 1–13 (Explorer một ảnh tối đa hai lần trong lượt), SK-044, SK-047, SK-070, SK-071 (Chơi giỏ từng giỏ một), Explorer không lời Na, câu 6 misconception bằng hình, DOK 3·3·0. Không đổi dạng Chơi, `format`, slug, `order`, số bài.

**Chỗ chạm chủ đề khác (giữ ý và khoá; đổi thì ghi Thảo luận → pm):**
- Khoá ảnh ba chủ đề này mà E3, Discoverer (*Hô hấp*, *Não bộ và giác quan*, *Thời tiết và thiên tai*), Scientist mượn: dev số trước liệt kê; không đổi khoá bị mượn, đổi nội dung ảnh khoá bị mượn thì báo designer.
- `recall_from` từ chủ đề khác vào ba chủ đề: đổi nội dung ô được hỏi lại thì báo content-editor chủ đề đó.
- Việc chờ Duy (`cho-duy.md` mục 7 Duy thử bản Explorer trên iPhone; các ảnh chưa mở trang gốc ở mục 8): **không đụng**; rubric đòi sửa mà chạm thì ghi Thảo luận → pm.

**Luật soạn (như SK-161):** `id:` giữ, khối mới để trống; `version` HEAD + 1 khi đổi đáp án, lựa chọn hay điều được hỏi; `text.vi:` không `**`; mỗi so sánh, số đếm mới một dòng `> [CẦN KIỂM]`; tự chấm `> K1–K16 (SK-162, <ngày>): …` dưới `## Ý chính`; `> Câu hỏi trục:` dưới `## Học`; `> dựa trên ô <nhãn>` / `> ôn bài <slug>, ô <nhãn>` mọi câu Khởi động, Quiz; lệnh miễn `> K<số>:` có lý do, pm nhận ở Quyết định. Bỏ một khoá hay một từ: grep cả nhóm tuổi, cả brief "Dùng lại hình" (bài học E1: M1, N2).

**Pipeline riêng:** một lần build, một lượt simulator, một bản `run-vi.sh`, ghi ở Thảo luận ticket này.

## Ngoài phạm vi
- Explorer #1–#3 (trừ ba dòng nợ ở trên), #7–#10 (lô E3). Discoverer, Scientist.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi; thêm lời Na hay nút gợi ý; thêm bản đồ.
- Nợ cũ không thuộc rubric (lệch khung, `image_small`, `topic_play_*`) trừ khi rẻ và chạm chỗ đang sửa.
- Nợ app E1 (→ A5 ios-dev): lời mascot giỏ nhãn dài cắt dòng VI (`sk161-play-gn6`), `SK071RealLessonUITests.testShotsLesson2And5`. Tester ghi lại nếu E2 gặp giỏ nhãn dài, không sửa trong lô.
- Publish R2, production.

## Nhịp lô
1. Bước 0 (pm, content-editor T1–T5) ∥ dev số trước + D0 ∥ U, V đọc bài, phản biện bước 0.4 (V) và chia việc.
2. pm chốt từ danh sách và `co-the-cua-em/03`; U, V chấm và sửa vòng 1 (gửi designer sớm các chỗ ảnh `twice_in_run`, `option_and_card`, tên thấy được thiếu hình).
3. Tester review diff D0 → dev pha A (A1 đo) → pm quyết K14 từng từ → tester rubric vòng 1 (lưới) → U, V vòng 2 → dev A2 → tester vòng 2 (lưới) → vòng 3 nếu cần (tối đa 3).
4. Dev A3 (**bảng dòng đỏ lần đầu theo cột, bắt buộc**) + `tts` EN + VI (một `run-vi.sh`) + `build` 6 bước. ios-dev sửa test (không build khi dev chạy). Tester một lượt iPhone 16.
5. pm nghiệm thu, commit một lần.

## Tiêu chí nghiệm thu
Ký hiệu lệnh: `E2=content/explorer/{noi-song-tren-trai-dat,thoi-tiet-va-cac-mua,co-the-cua-em}`; mọi lệnh máy chạy sau D0.

**Bước 0**
- [ ] T1–T5 trong `content/TEMPLATE.md` (content-editor) và P3 `syllabus-progression.md` xong trước khi U, V chấm; pm chốt danh sách từ và `co-the-cua-em/03` ở Quyết định.
- [ ] D0 xong, **tester có mục review diff `tools/content-cli`** trước A1.

**Rubric**
- [ ] 20/20 bài có dòng tự chấm và `> Câu hỏi trục:`; `rubric_axis_question` = 0 ở ba chủ đề (mốc 20).
- [ ] K10: `rubric_basis_missing` = 0 (mốc 164); đối chiếu tay mỗi file `grep -cE '^### (w|q)[0-9]+'` = `grep -cE '^> (dựa trên ô|ôn bài) '`.
- [ ] K1: `rubric_lead_sentence` = 0 (mốc 5; gồm dạng "is the place where…" sau D0.2); dòng `> K1, K3:` nằm trong khối ô đầu, tester mở `image.brief`.
- [ ] K8, K16: `rubric_key_point_name` = 0 (mốc 3), `rubric_number_density` = 0.
- [ ] Tester chấm đủ K1–K16 **≥ 6 bài** trước TTS (mỗi chủ đề ≥ 2: bài mở chủ đề và bài K14 máy cao nhất; luôn gồm `co-the-cua-em/03`), cộng mọi bài dựng lại; bài còn lại soát K3, K5, K10, K12, K13. Không trượt tiêu chí nặng. **Lưới vòng 2 (và vòng cuối) mỗi bài một dòng × 16 cột**, ô T có `file:dòng`, có kết luận; thiếu thì pm không tick.

**Nội dung**
- [ ] Nghe và nhìn: câu EN ≤ 8 từ (không tính "Yes!", "This is true/false."); gợi ý theo K12, giải thích theo K13; 0 lựa chọn chỉ phân biệt được bằng chữ, 0 cặp lựa chọn cùng mang một dấu hiệu nhìn thấy (bài học M2).
- [ ] Phủ định (K11): `grep -nE '^(prompt|statement|instruction)\.en:.*\b(not|no|never|none|nothing|cannot|can.t|isn.t|doesn.t|don.t|aren.t)\b' $E2/*.md` chỉ còn dòng có `> K11:`; `true_false` 0.
- [ ] Gợi ý (K12): `grep -nE '^hint\.en:.*\?\s*$'` và `grep -nE '^hint\.en:' | grep -iE 'remember: |is (it|a|an) '` mỗi dòng xếp đạt/trượt; 0 trượt.
- [ ] **Tester có mục riêng** grep chữ cấm và dòng "không dùng" của ba `_topic.md` (chữ bé nghe, kể cả `alt`; trừ dòng `>`, `image.brief`, Ghi chú), dán lệnh + kết quả; G5: 0 ô, câu chỉ có ví dụ Việt Nam (#5 soi kỹ).
- [ ] Số liệu (K16): grep số và đơn vị như SK-161 0 dòng; `fact_numbers`, `fact_words_en` = 0.
- [ ] Ba dòng nợ E1 (`gn/04:448`, `:467`, `ct/04:388`) đã sửa, grep "hatch" trong chữ bé nghe ở `goi-ten-va-nhom-dong-vat` 0 dòng.

**Máy kiểm**
- [ ] K14 `terms --group explorer` mặc định: 20/20 bài ≤ 2, trừ bài pm nhận ở Quyết định (bài, từ, lý do; dự kiến `co-the-cua-em/03`). Bảng trước → sau ở Thảo luận, kèm `--unbold group` (tham khảo). Không bài Explorer ngoài lô (#1–#3, #7–#10) tăng K14 mặc định so mốc (hoặc pm nhận); Discoverer/Scientist 0 bài đổi. Mọi từ thêm vào danh sách có pm duyệt.
- [ ] Tên thấy được: tester kiểm ≥ 10 từ (ưu tiên #4 bài K14 máy cao nhất và #6 bộ phận ngoài), mỗi từ có hình của chính nó lúc nói lần đầu (khoá ảnh ghi ở Thảo luận).
- [ ] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở ba chủ đề (mốc 16); `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `fact_words_en` = 0 **trước TTS**; mọi lệnh miễn có lý do, pm nhận.
- [ ] K6 `measure-explorer` ba thư mục: 0 vượt (ô Học ≤ 15 từ, màn ≤ 15 từ, giọng đầu trang ≤ 12 s EN, VI); dev ghi ký tự EN, VI dài nhất và giọng dài nhất sau mỗi vòng sửa chữ, trước TTS.
- [ ] **Dev A3 lập bảng dòng đỏ lần đầu theo cột** (lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả ngoài lô. Không có bảng ở mục A3 thì pm không tick (E1 pm phải gộp hộ).
- [ ] `id:` cũ không đổi hay xoá ngoài khối bỏ có lý do; `version` HEAD + 1; số khối bump **đếm bằng grep** `^version: ` so `git show HEAD:`.

**Ảnh**
- [ ] `images check` kèm thư mục JSON ảnh ba chủ đề, dán số file đã kiểm (≥ 20): `twice_in_run`, `option_and_card` → 0 (kể cả `thoi-tiet-va-cac-mua/06`); `places_in_lesson` không tăng so mốc; lệch khung, `image_small` không tăng. Ảnh mới chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E, có credit, không AI; trang gốc đã mở hoặc ghi tên để pm đưa `cho-duy.md`. #6: ảnh theo ngoại lệ cơ thể người (không mặt người nhận ra được). Không khoá mồ côi, không con trỏ chết (kể cả chủ đề khác trỏ vào).

**TTS và build**
- [ ] Một bản `run-vi.sh`: (1) `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ngay sau khi khởi động; (3) `VIDONE`. Thiếu một thì pm không tick.
- [ ] `tts` EN + VI (gồm clip ba dòng nợ E1), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0. Ghi: số clip mới EN/VI, thời gian TTS VI, **số clip VI mới còn cờ** và tổng cờ chủ đề, **hash gói phẳng và tách trước → sau**.

**Test iOS**
- [ ] `KeyPointPicturesTests` (dòng ba chủ đề), `RecapTests` nếu từ vựng đổi, `ContentPackTests`, `InfoPlistTests`, UI test Explorer chạm ba chủ đề (grep theo slug, khoá), `SK116ArrangeLabelsUITests` nếu có bảng Explorer. iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** (bài dựng lại nếu có, không thì `co-the-cua-em/03`) và mở Chơi cả 20 bài; **ghi swap trước và sau**.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-162`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.
- [ ] pm cập nhật SK-125 (Explorer 39/64), `autopilot.md`, `progress-<ngày>.md`, mục 6.6 nếu ngưỡng đổi; mở ticket lô E3.

## Phụ thuộc
- SK-161 commit trước (E2 đếm "đã học" từ #1–#3 đã soi; mốc `co-the-cua-em/03` đổi do E1). Dev số trước chạy trên HEAD sau commit đó.
- Bước 0.1 (T1–T5) trước khi U, V chấm, để TEMPLATE và 6.6 khớp.
- TTS chạy tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay test.
- Không chặn và không bị chặn bởi việc Duy thử bản Explorer trên máy thật (`cho-duy.md` mục 7).

## Quyết định đã ghi
- (pm 10/12) **Lô E2 = #4–#6, 20 bài, theo `order`** (chia lô SK-161). Lý do: K14 "đã học" đi theo thứ tự học; #4 cần #1–#3.
- (pm 10/12) **Ngưỡng: áp nguyên 6.6** (bản E1), không mở lại bảng. Lý do: bảng đã chạy trọn một lô, tester vòng 3 đạt; chỗ vướng mới ghi Thảo luận, pm sửa 6.6 có ngày.
- (pm 10/12) **#6: bộ phận ngoài cơ thể người có hình là tên thấy được; bộ phận bên trong là thuật ngữ khái niệm.** Lý do: giữ đúng định nghĩa E1 (bé thấy được thì không cần giải thích tên). `co-the-cua-em/03` chốt ở bước 0.4 (đề xuất (c)).
- (pm 10/12) **Ba dòng nợ E1 sửa kèm lô này, U làm, không bump.** Lý do: chỉ chữ phản hồi/giải thích, cần sinh lại clip; gộp vào lượt TTS của lô thay vì mở lượt riêng (như "Cô-xta Ri-ca" ở E1).

## Câu hỏi còn mở
- (→ V) Phản biện bước 0.4 `co-the-cua-em/03` (a)/(b)/(c); bộ phận ngoài nào ở #6 cần vào danh sách tên thấy được.
- (→ dev) Số trước: từ nào ở #4–#6 máy đếm mà là tên con vật, vật, bộ phận ngoài có hình (ngoài bản đầu ở bước 0.3).
- (→ U, V) #5 G5: thẻ, ô nào chỉ có ví dụ Việt Nam.

## Thảo luận

### pm mở lô E2 (10/12)
- SK-161 nghiệm thu 10/12 (24/26 ô; commit chờ hash). Lô này mở ngay sau, chạy khi SK-161 đã commit.
- Bài học E1 đã đưa vào tiêu chí: tester review diff D0; tester mục riêng chữ cấm `_topic.md`; A3 bảng dòng đỏ bắt buộc; ghi swap trước/sau; ghi số clip mới còn cờ và hash gói; bỏ khoá hay từ thì grep cả nhóm tuổi và brief "Dùng lại hình".
- Kế: phiên chính giao song song (1) content-editor T1–T5, (2) dev số trước + D0, (3) U, V đọc bài và phản biện bước 0.4; pm chốt bước 0 rồi U, V chấm.
