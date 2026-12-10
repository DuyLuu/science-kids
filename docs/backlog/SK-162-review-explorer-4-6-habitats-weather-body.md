# SK-162 · Lô E2 Explorer: soi #4 *Những nơi sống trên Trái Đất*, #5 *Thời tiết và các mùa*, #6 *Cơ thể của em* theo rubric K1–K16 ngưỡng Explorer (SK-125 giai đoạn 2, bước soi Explorer, lô 2/3)

Trạng thái: done (pm nghiệm thu 11/12, 24/26 ô; ô commit chờ hash, ô Ảnh không tick vì `option_and_card` `tt/06` còn 2 (nợ nhận); xem `### pm nghiệm thu (11/12)`) · commit: `eada77a` · Ngày: 2026-12-10 · Sửa: 2026-12-11 · Phụ trách: pm (bước 0, quyết K14 từng từ) → dev số trước + pha 0 nhỏ ∥ content-editor (U: #4, 8 bài; V: #5 + #6, 12 bài) → designer (ảnh nếu lựa chọn đổi) → dev (pipeline) → ios-dev (test) · Tester: tester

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
- [x] T1–T5 trong `content/TEMPLATE.md` (content-editor) và P3 `syllabus-progression.md` xong trước khi U, V chấm; pm chốt danh sách từ và `co-the-cua-em/03` ở Quyết định. (pm 11/12: T1–T5 `### content-editor T1–T5 (10/12)`, `grep -n 'SK-161' content/TEMPLATE.md` ra 64, 68, 77, 186, 187, 233, 241; P3 `:286`, `:289` phiên chính sửa `### phiên chính 10/12 (bước 0.2 + giao việc)`; bước 0.3, 0.4 chốt ở `### phiên chính chốt bước 0 (10/12)` trước U, V vòng 1; gom ở Quyết định.)
- [x] D0 xong, **tester có mục review diff `tools/content-cli`** trước A1. (D0.1–D0.3 ở `### dev số trước + D0`, `typecheck` sạch, 107 test liên quan xanh; `### tester review diff D0 (10/12)` ĐẠT, 0 lỗi, 3 góp ý; dev làm hai góp ý ở A1 mục 0.)

**Rubric**
- [x] 20/20 bài có dòng tự chấm và `> Câu hỏi trục:`; `rubric_axis_question` = 0 ở ba chủ đề (mốc 20). (axis 20 → 0 (A1) → 0 (A2, A3); tester vòng 1 bảng máy: `> Câu hỏi trục:` 20/20, `> K1–K16` 20/20.)
- [x] K10: `rubric_basis_missing` = 0 (mốc 164); đối chiếu tay mỗi file `grep -cE '^### (w|q)[0-9]+'` = `grep -cE '^> (dựa trên ô|ôn bài) '`. (164 → 1 (A1, `noi/04:395`) → 0 (A2, A3); đối chiếu tay A2: 17/20 khớp, 3 bài lệch đều **nhiều dòng hơn câu** (`noi/03` 8/9, `noi/07` 9/11, `noi/08` 9/11: một câu ghi hai dòng), không câu nào thiếu; pm nhận.)
- [x] K1: `rubric_lead_sentence` = 0 (mốc 5; gồm dạng "is the place where…" sau D0.2); dòng `> K1, K3:` nằm trong khối ô đầu, tester mở `image.brief`. (5 → 2 (A1) → 0 (A2, A3); 4 dòng miễn `> K1, K3:` trong khối ô đầu (`noi/03` `explore_vietnam`, `noi/07` Sahara `:155`, `tt/02` `:133`, `tt/03` `explore_autumn`); tester vòng 1 mục 6, vòng 2 lưới cột K1 Đ 20/20.)
- [x] K8, K16: `rubric_key_point_name` = 0 (mốc 3), `rubric_number_density` = 0. (kp_name 3 → 0 từ A1; number_density 0 suốt; một miễn `> K16:` "twelve" `tt/05`, phiên chính nhận.)
- [x] Tester chấm đủ K1–K16 **≥ 6 bài** trước TTS (mỗi chủ đề ≥ 2: bài mở chủ đề và bài K14 máy cao nhất; luôn gồm `co-the-cua-em/03`), cộng mọi bài dựng lại; bài còn lại soát K3, K5, K10, K12, K13. Không trượt tiêu chí nặng. **Lưới vòng 2 (và vòng cuối) mỗi bài một dòng × 16 cột**, ô T có `file:dòng`, có kết luận; thiếu thì pm không tick. (Tester vòng 1 chấm đủ K1–K16 **10 bài** (`ct/03`, `noi/03`, `noi/06`, `tt/02`, `tt/05`, `noi/08`, `ct/05`, `noi/01`, `tt/01`, `ct/01`; gồm hai bài dựng lại `noi/06`, `tt/02`), lưới **20 hàng × 16 cột** ở cả vòng 1 và vòng 2, ô T có `file:dòng`. Vòng 1 KHÔNG ĐẠT (2 T nặng: K8 `ct/03:30`, K3 `ct/05:168`; L1–L26) → **vòng 2 ĐẠT**, 0 T nặng, 8 T nhẹ. Vòng 3 không mở (phiên chính đóng vòng chấm).)

**Nội dung**
- [x] (A3 `age_words_en` 0, `hint_too_long` 0; tester vòng 1, 2 chấm K12, K13 từng câu 20 bài; K11 hình: tester vòng 2 mở mọi ảnh mới, "ba hình khác nhau rõ" Đ; lựa chọn cùng dấu hiệu: 0.) Nghe và nhìn: câu EN ≤ 8 từ (không tính "Yes!", "This is true/false."); gợi ý theo K12, giải thích theo K13; 0 lựa chọn chỉ phân biệt được bằng chữ, 0 cặp lựa chọn cùng mang một dấu hiệu nhìn thấy (bài học M2).
- [x] (A1, A2 grep: **0 dòng**, không cần `> K11:`; `true_false` 81, 0 phủ định.) Phủ định (K11): `grep -nE '^(prompt|statement|instruction)\.en:.*\b(not|no|never|none|nothing|cannot|can.t|isn.t|doesn.t|don.t|aren.t)\b' $E2/*.md` chỉ còn dòng có `> K11:`; `true_false` 0.
- [x] (hint `?` 5 → 0, "Remember: / is (it|a|an)" 1 → 0 (A1, A2); "Remember the … picture" còn `ct/04:418`, `noi/07:53`, X không là đáp án: đạt, tester vòng 1.) Gợi ý (K12): `grep -nE '^hint\.en:.*\?\s*$'` và `grep -nE '^hint\.en:' | grep -iE 'remember: |is (it|a|an) '` mỗi dòng xếp đạt/trượt; 0 trượt.
- [x] (tester vòng 1 mục "Grep chữ cấm và dòng 'không dùng' của ba `_topic.md`", có lệnh `awk` + `grep -iE` từng chủ đề: #4 chỉ "Earth" bài 8 (được) và `habitat` `noi/01:48` (w1 ôn #2, nhận); #5 chỉ "fall" động từ; #6 `alt` "skull", "fingertip" → V2 vòng 2 sửa (L25), tester vòng 2 Đ. G5 #5: 0 ô, câu chỉ ví dụ Việt Nam.) **Tester có mục riêng** grep chữ cấm và dòng "không dùng" của ba `_topic.md` (chữ bé nghe, kể cả `alt`; trừ dòng `>`, `image.brief`, Ghi chú), dán lệnh + kết quả; G5: 0 ô, câu chỉ có ví dụ Việt Nam (#5 soi kỹ).
- [x] (A1, A2, A3: 0 chữ số, 0 đơn vị ở chữ bé nghe; `fact_numbers`, `fact_words_en` 0.) Số liệu (K16): grep số và đơn vị như SK-161 0 dòng; `fact_numbers`, `fact_words_en` = 0.
- [x] Ba dòng nợ E1 (`gn/04:448`, `:467`, `ct/04:388`) đã sửa, grep "hatch" trong chữ bé nghe ở `goi-ten-va-nhom-dong-vat` 0 dòng. (U vòng 1; tester vòng 1 grep `hatch` 0 dòng; clip sinh lại trong lượt TTS: gn 2 EN + 2 VI, chuoi 1 VI "sâu bọ". Hệ quả ngoài lô: `lon-len/02` K14 2 → 3 (`hatch` hết "đã gặp"), giao E3.)

**Máy kiểm**
- [x] (pm 11/12: lô trước D0 9 bài vượt → sau D0.1 4 → A1, A2, A3 **1/20** (`ct/03` = 3, nhận (c)); A3 noi 0·1·2·2·2·2·1·0, tt 1·2·1·0·0·0, ct 1·0·3·1·2·0; `--unbold group` tham khảo `tt/02` 3 (buds), `ct/03` 3. Bảng trước → sau ở dev A1 mục 2, A2 mục 2. Ngoài lô: `lon-len/02` 2 → 3 (`hatch`, do nợ E1) **giao E3 (SK-163)**, `cay-quanh-em/04` 0 → 1 (trong trần, nhận), `nui-song-va-bien/06` 3 → 2; Discoverer/Scientist trùng byte 4/4 (D0, A1, A2, A3). Từ thêm: 39 tên + 7 chữ thường Explorer-only, duyệt ở bước 0.3 và `### phiên chính chốt bước 0`.) K14 `terms --group explorer` mặc định: 20/20 bài ≤ 2, trừ bài pm nhận ở Quyết định (bài, từ, lý do; dự kiến `co-the-cua-em/03`). Bảng trước → sau ở Thảo luận, kèm `--unbold group` (tham khảo). Không bài Explorer ngoài lô (#1–#3, #7–#10) tăng K14 mặc định so mốc (hoặc pm nhận); Discoverer/Scientist 0 bài đổi. Mọi từ thêm vào danh sách có pm duyệt.
- [x] (tester vòng 1: **16 từ**, khoá ảnh ghi bảng; trượt nhẹ seals, gibbons, lions, bats/whales → vòng 2: seals, gibbons bỏ; lions `noi/06:115` miễn K3 (căn cứ duy nhất q6); bats/whales `ct/01:192` nhận nhẹ, nợ.) Tên thấy được: tester kiểm ≥ 10 từ (ưu tiên #4 bài K14 máy cao nhất và #6 bộ phận ngoài), mỗi từ có hình của chính nó lúc nói lần đầu (khoá ảnh ghi ở Thảo luận).
- [x] (A3: toàn kho 239 bài **0 lỗi**, 761 cảnh báo (mốc 977); ba chủ đề 0 lỗi, 49 cảnh báo; `key_point_picture` 16 → 15 → **6**, cả 6 có lý do và đã nhận: `noi/08:29`, `:33` miễn L6 (bài tổng kết), `ct/03:30`, `:32`, `ct/05:30`, `noi/04:28` nhận cảnh báo (app lấy ảnh ô theo máy, `KeyPointPicturesTests` theo số máy A3); `age_words_en` 2 → 0, `hint_too_long` 1 → 0, `hint_names_position`, `hint_reveals_answer`, `fact_*` 0 trước TTS; lệnh miễn gom ở Quyết định.) `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở ba chủ đề (mốc 16); `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `fact_words_en` = 0 **trước TTS**; mọi lệnh miễn có lý do, pm nhận.
- [x] (số trước 0 → A1 1 (`tt/05:154` 16 từ) → A2, A3 **0 vượt**; dài nhất A3: ô Học 15 từ, màn 9 từ, giọng EN 8,8 s, VI 8,5 s; ký tự ô Học EN 53, VI 61 (A2; A1 VI 86 đã rút). Ghi ở số trước, A1, A2, A3.) K6 `measure-explorer` ba thư mục: 0 vượt (ô Học ≤ 15 từ, màn ≤ 15 từ, giọng đầu trang ≤ 12 s EN, VI); dev ghi ký tự EN, VI dài nhất và giọng dài nhất sau mỗi vòng sửa chữ, trước TTS.
- [x] (Dev kẻ bảng theo cột **từ A1** (26 dòng: lần đầu · `file:dòng` · mã · ai sửa · chạy lại, gồm hai dòng ngoài lô) và cập nhật thành cột A2 (3 dòng mới); A3 ghi cột kết quả bằng một đoạn ở mục A3.2 thay vì kẻ lại bảng. pm nhận vì bảng lần đầu theo cột đã có và đủ kết quả tới A3; bảng cuối pm chép gọn ở `### pm nghiệm thu (11/12)`.) **Dev A3 lập bảng dòng đỏ lần đầu theo cột** (lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả ngoài lô. Không có bảng ở mục A3 thì pm không tick (E1 pm phải gộp hộ).
- [x] (A2, A3: **17 khối bump**, đều HEAD + 1, đếm bằng Σ `^version: ` so `git show HEAD:`; 7 câu chỉ đổi lời giữ `version` có dòng `> version giữ 1 (SK-162…)`, tester vòng 2 kiểm từng câu; `ids` 0 trống; id bỏ có lý do: `noi/06` `herd`, `tt/05` `festival` (Từ vựng); id mới `wildebeest`, `cold`.) `id:` cũ không đổi hay xoá ngoài khối bỏ có lý do; `version` HEAD + 1; số khối bump **đếm bằng grep** `^version: ` so `git show HEAD:`.

**Ảnh**
- [ ] (**pm không tick 11/12**: một phần nêu tên không đạt: `option_and_card` 6 → **2**, cả hai ở `tt/06:351`, `:372` (coat, T-shirt q1/q4; designer không tìm được ảnh dọc đúng, phiên chính nhận nợ). Phần còn lại đạt: A3 **20 file chọn ảnh** · lệch khung 25 → 24 · `image_small` 0 · `twice_in_run` 8 → **0** · `places_in_lesson` 50 → 49 (theo chủ đề ct 10, noi 24 → 23, tt 16: không tăng); `same_as` chết toàn `content/images/` **0 / 4 399** (sau khi phiên chính khôi phục `tray_lotus`, `tray_cicada`); khoá mồ côi 3 như HEAD; ảnh mới chỉ Commons CC0/PD/CC BY + 1 hình giấy cắt `explore_heart`, không AI, tester vòng 2 mở từng ảnh; danh sách ảnh đưa `cho-duy.md` mục 8; `ct/03`, `ct/05` đúng ngoại lệ cơ thể người.) `images check` kèm thư mục JSON ảnh ba chủ đề, dán số file đã kiểm (≥ 20): `twice_in_run`, `option_and_card` → 0 (kể cả `thoi-tiet-va-cac-mua/06`); `places_in_lesson` không tăng so mốc; lệch khung, `image_small` không tăng. Ảnh mới chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E, có credit, không AI; trang gốc đã mở hoặc ghi tên để pm đưa `cho-duy.md`. #6: ảnh theo ngoại lệ cơ thể người (không mặt người nhận ra được). Không khoá mồ côi, không con trỏ chết (kể cả chủ đề khác trỏ vào).

**TTS và build**
- [x] (Đủ ba, đúng thứ tự, `### dev pha A3 (11/12) — TTS VI khởi động` ghi trước khi xong: `pgrep -fl 'content-cli|cli.ts|run-vi|xcodebuild'` rỗng 00:37 và 00:41 → "TTS VI: dev, bắt đầu 00:41, PID 35738" → `VIDONE 01:05` (mục A3.3).) Một bản `run-vi.sh`: (1) `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ngay sau khi khởi động; (3) `VIDONE`. Thiếu một thì pm không tick.
- [x] (A3: EN **197** clip mới (noi 76, tt 70, ct 49, gn 2), VI **186** (noi 69, tt 62, ct 52, gn 2, chuoi 1); TTS VI 00:41 → 01:05 (noi 586 s, tt 455 s, ct 339 s, gn 69 s, chuoi 13 s); **11 clip VI mới còn cờ**, tổng cờ chủ đề noi 79/753, tt 23/552, ct 43/626, gn 66/713, chuoi 12/384; gói phẳng `6f29ed8686af` → **`ecb4a621b882`**, tách `7be10ebeab85` → **`294171f395ae`**; sáu bước exit 0, ALLDONE 02:02 (`### phiên chính: build 6 bước xong`).) `tts` EN + VI (gồm clip ba dòng nợ E1), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0. Ghi: số clip mới EN/VI, thời gian TTS VI, **số clip VI mới còn cờ** và tổng cờ chủ đề, **hash gói phẳng và tách trước → sau**.

**Test iOS**
- [x] (tester simulator: iPhone 16 `3E0435D8`, tắt tiếng; **136/136**, 0 đỏ, 0 bỏ qua; `KeyPointPicturesTests` 6 dòng sửa theo A2, A3 đo 0 lệch; `SK162ExplorerE2UITests` 3/3: kiểm gói, **`tt/02` (bài dựng lại) chơi trọn tới Thưởng**, mở Chơi 20 bài; SK116 2 bảng Explorer; swap trước 1,5 GB, **sau không ghi** (lần thứ hai, ghi bài học).) `KeyPointPicturesTests` (dòng ba chủ đề), `RecapTests` nếu từ vựng đổi, `ContentPackTests`, `InfoPlistTests`, UI test Explorer chạm ba chủ đề (grep theo slug, khoá), `SK116ArrangeLabelsUITests` nếu có bảng Explorer. iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** (bài dựng lại nếu có, không thì `co-the-cua-em/03`) và mở Chơi cả 20 bài; **ghi swap trước và sau**.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9. (tester vòng 1 mục 8: 15 chỗ; vòng 2 không thêm; `cho-duy.md` mục 9 dòng "lô E2" 11/12.)
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-162`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (commit: `eada77a`; phiên chính tick sau khi commit.)
- [x] pm cập nhật SK-125 (Explorer 39/64), `autopilot.md`, `progress-<ngày>.md`, mục 6.6 nếu ngưỡng đổi; mở ticket lô E3. (pm 11/12: SK-125, `autopilot.md` (A6al done, A6am mới), `cho-duy.md`, `progress-2026-12-11.md`; 6.6 **không đổi** (nhận (c) `ct/03` là mức bài, không là luật mới); mở [SK-163](SK-163-review-explorer-7-10-plants-growing-land-sky.md).)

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
- (pm nghiệm thu 11/12, gom quyết định phiên chính đã chốt thay pm trong lô; lý do chi tiết ở mục Thảo luận ghi kèm)
  - **Bước 0.4 `co-the-cua-em/03`: chọn (c), nhận K14 = 3 (heart, lungs, brain) ở mức bài** với 5 điều kiện của V (hình riêng từng bộ phận lúc nói tên, có hình mới `explore_heart`; một việc ≤ 8 từ ở câu chính; một so sánh bé cảm được ở `fact`; Ý chính ≤ 1 tên mỗi ý; không thuật ngữ thứ tư, bỏ skull). Tester vòng 2: 5/5. Lý do: Oak Y1 *Body parts on the inside*, bỏ là bỏ nửa mục tiêu bài; ngoại lệ cơ thể người đã có ở TEMPLATE. **Không là tiền lệ** cho bài khác, 6.6 không đổi; `rubric_term_ceiling` còn một cảnh báo ở bài này, nhận. (`### phiên chính chốt bước 0`)
  - **Từ nạp (bước 0.3 + bổ sung):** `explorer-picture-names-en.txt` +39 (22 bản đầu + 17 addendum: reindeer, snowy owl, wildebeest, lion, elephant, macaw, poison dart frog, egret, climbing perch, lotus, clownfish, sea turtle, lizard, date palm, tusk, flipper, claw); `explorer-common-words-en.txt` +7 (`ice`, `sour`, `salty`, `bitter`, `prickly`, `clothes`, `tummy`; bốn tính từ vị/xúc giác chỉ khi hình vật đang hiện). **Giữ tính:** treetop, siren, feature, festival, danger, sense, huddle, herd, oasis, coral reef. Không từ nào vào danh sách chung (Discoverer/Scientist trùng byte). Lý do: tên có hình bé hiểu khi nhìn; sour, salty, bitter, prickly là anh em của sweet, soft, hard đã là chữ thường; `ct/06` nhờ vậy không phải dựng lại.
  - **`definitionShape`** bắt thêm "is/are (the place) where…" (D0.2), bỏ báo khi chủ ngữ là here/this/that/it/there (A1, góp ý tester). Lý do: chặn tái phát K1 mà không báo thừa câu cảnh.
  - **Dựng lại `noi/06`:** `herd` → "Big group"/"groups" (ô, Ý chính 3, q3, `noi/07` w1), thêm từ `wildebeest`, giữ `season` (đã học ở bài này cho #5); thẻ voi bỏ khỏi giỏ "Eats leaves" (thẻ hai nghĩa), khoá `tray_elephant` giữ trong JSON làm gốc mượn. Lý do: K14 3 → 2 mà không kéo Ý chính 2 và q4.
  - **Dựng lại `tt/02`:** bỏ autumn, winter, bloom khỏi chữ bé nghe (ô đầu "A year has four seasons."); **không đổi thứ tự ô** (ô đầu không nêu tên mùa nên K1, K3 đạt; giữ `KeyPointPicturesTests`); thẻ sen, ve giỏ Summer → "Hot sun", "T-shirt" (khớp "hot summer" ở ô Summer). Lý do: K14 3 → 2; `tt/03` nhận autumn, winter thành 1.
  - **`noi/03`:** "Amazon bigger than Vietnam" **không nhận** (G2/G5: không lấy một nước làm thước đo) → "The Amazon is the biggest rainforest." có `[CẦN KIỂM]`; K14 3 → 2 (bỏ `ocean` khỏi ví dụ). **`noi/05` q4** ba thẻ shallow water → open sea → deep sea (bỏ rạn san hô: không ô nào nói độ sâu rạn), bump. **`noi/07` q4 không miễn K10**: ghi nhiều dòng `> ôn bài`. **`noi/08` ô Cold** dùng `explore_bear` (sửa chữ khớp hình).
  - **`noi/08` q2 con trâu (Duy duyệt 29/11) → con lười** "A sloth climbs tall, leafy trees." (bump). Lý do: ô Học bài 8 không có trâu (K10); nội dung thuộc agent tự quyết; báo Duy ở `cho-duy.md` mục 14, không chặn.
  - **`tt/05` ô Tet (G5):** "A new year starts. We call it Tet." + `fact` "Many places celebrate a new year."; câu Quiz chỉ Tết đổi sang điều chung (w2, q3, q5 bump); bỏ từ `festival`, thêm `cold`; "twelve" miễn K16 (tên bài *Mười hai tháng*, Duy chốt SK-050). Lý do: giữ ý Duy chốt SK-050, mỗi ô có điều chung đứng cạnh.
  - **`ct/05`:** phần an toàn **giữ** (ý chính 3, ô Keep safe, giỏ Danger/Safe, q4–q6) theo pm 26/11 (giác quan báo nguy hiểm, không phải bài an toàn riêng, G3); **bỏ phần giao thông** ở ô See và q3 (đèn đỏ → "Which mango is ripe?", bump); `fact` ô Hear không nêu `siren` (K3). Thẻ "Red light" giỏ Danger **giữ**, nợ G1 nhẹ (không có ảnh tự nhiên sẵn). `ct/04` lời dặn người lớn chỉ còn ở `examples` + ô Ask first bài 6: nhận.
  - **Miễn nhận:** K10 `ct/04` q5 (chỗ mắt, mũi, lưỡi: bé nhìn mặt mình), `tt/01` q1, `tt/04` q1 (áo mưa), `tt/04` q4 (vũng nước): vật hằng ngày có hình rõ, DOK 1. K3 `lions` `noi/06:115` (`fact` là căn cứ duy nhất của q6, tên quen, có hình ở Chơi và q6). L6 `key_point_picture` `noi/08` (bài tổng kết, ý chung cả bốn nơi). `key_point_picture` `ct/03:30`, `:32`, `ct/05:30`, `noi/04:28`: nhận cảnh báo (app lấy ảnh ô theo máy). K1 4 dòng `> K1, K3:`. K16 "twelve". `ct/01:192` "Bats and whales are mammals, like you!": nhận nhẹ (câu phá hiểu lầm, tên quen), nợ.
  - **L17: 7 câu chỉ đổi lời giữ `version` 1**, mỗi câu một dòng `> version giữ 1 (SK-162…)` (`noi/03` q1, `noi/05` q1, `noi/06` q3, `noi/07` w1, `tt/02` q3, q6, `tt/03` q5). Luật như E1: bump khi đổi đáp án, lựa chọn hay điều được hỏi; chỉ đổi lời thì không. Tester vòng 2 kiểm từng câu.
  - **Khôi phục `tray_lotus`, `tray_cicada`** trong `content/images/explorer/thoi-tiet-va-cac-mua/mua-xuan-va-mua-he.json` (nguyên văn HEAD; md `tt/02` không dùng): là gốc `same_as` của 5 mục ở `cay-quanh-em` (E3). Lý do: designer vòng 2 bỏ khoá khi chỉ grep ba chủ đề lô; bỏ thì build E3 hỏng. Cùng cách với `tray_elephant`.
  - **`gn/02` `arrange_elephant`** trỏ lại `tray_elephant` của `goi-ten-va-nhom-dong-vat/con-vat-an-gi`, `alt` khớp ảnh voi mẹ và con.
  - **Không mở vòng 3:** tester vòng 2 ĐẠT, 0 nặng; việc nhẹ còn lại phiên chính sửa (`tt/02:321` feedback 9 → 6 từ, sau tester vòng 2, A3 đo lại và lượt simulator chạy trên bản này) hoặc ghi nợ.
  - **Ngoài lô:** `lon-len/02` K14 2 → 3 (`hatch`) giao lô E3 (SK-163); `cay-quanh-em/04` 0 → 1 (`petals`, trong trần) nhận.
  - **`option_and_card` `tt/06`** (coat, T-shirt q1/q4): nợ (có từ trước lô; designer không tìm được ảnh dọc đúng); ô Ảnh không tick.

## Câu hỏi còn mở
- (→ V) ~~Phản biện bước 0.4 `co-the-cua-em/03`~~ Đã trả lời 10/12: V chọn (c) kèm 5 điều kiện; #6 không bộ phận ngoài nào cần vào danh sách.
- (→ dev) ~~Số trước: từ máy đếm là tên có hình~~ Đã trả lời 10/12 (`### dev số trước + D0`); phiên chính duyệt từng từ.
- (→ U, V) ~~#5 G5~~ Đã trả lời và sửa: `tt/02`, `tt/05`, `tt/06`; tester vòng 1, 2: 0 ô, câu chỉ ví dụ Việt Nam.

## Thảo luận

### pm mở lô E2 (10/12)
- SK-161 nghiệm thu 10/12 (24/26 ô; commit chờ hash). Lô này mở ngay sau, chạy khi SK-161 đã commit.
- Bài học E1 đã đưa vào tiêu chí: tester review diff D0; tester mục riêng chữ cấm `_topic.md`; A3 bảng dòng đỏ bắt buộc; ghi swap trước/sau; ghi số clip mới còn cờ và hash gói; bỏ khoá hay từ thì grep cả nhóm tuổi và brief "Dùng lại hình".
- Kế: phiên chính giao song song (1) content-editor T1–T5, (2) dev số trước + D0, (3) U, V đọc bài và phản biện bước 0.4; pm chốt bước 0 rồi U, V chấm.

### phiên chính 10/12 (bước 0.2 + giao việc)
- **Bước 0.2 (P3) xong, phiên chính sửa:** `syllabus-progression.md:286` ô Explorer "≤ 6–8" → "≤ 8 (SK-161, 10/12/2026; trước ≤ 6–8)"; `:289` ô Explorer "**2**" thêm "(thuật ngữ khái niệm; tên thấy được không tính, SK-161)".
- **Bước 0.3:** danh sách bản đầu coi như pm đã duyệt; dev nạp ở D0.1; từ phát sinh dev đề xuất ở Thảo luận, phiên chính/pm duyệt từng từ.
- Giao song song: content-editor (T1–T5 vào TEMPLATE) ∥ dev số trước + D0 ∥ U (#4), V (#5, #6) đọc bài, phản biện bước 0.4 và lập kế hoạch sửa (chưa sửa bài cho tới khi pm chốt bước 0).

### content-editor T1–T5 (10/12)
Bước 0.1 xong; chỉ sửa `content/TEMPLATE.md` (nháp AI, chưa duyệt). Chữ đối chiếu `learning-philosophy.md` 6.6 (K6, K10, K11, K12, K13). `grep -n 'SK-161' content/TEMPLATE.md` ra 64, 68, 77, 186, 187, 233, 241.
- **T1 (dòng 64):** "Explorer ≤ 6–8" → "Explorer ≤ 8 (máy `max_words_en`; SK-161 bỏ mức nhắm thấp hơn, T1)". Không còn "≤ 6–8" ở dòng này.
- **T2 (dòng 68):** "Explorer soi sau, ngưỡng riêng" → "Explorer áp ngưỡng riêng (`docs/learning-philosophy.md` mục 6.6 … K14 đếm thuật ngữ khái niệm, tên thấy được trong hình không tính (`explorer-picture-names-en.txt`))".
- **T3 (dòng 186, ô `hint` Explorer):** thêm "Được nhắc dấu hiệu của câu chính, không chép nguyên câu; không câu hỏi chép lại `prompt` (K12)".
- **T4 (dòng 187, ô `explanation_correct` Explorer):** thêm "'Yes!', 'This is true/false.' không tính vào tám từ; … `order_sequence`: 'The order is …' + một câu quan hệ (K13)". Ô `explanation_wrong` Explorer (dòng 188) không sửa: bảng 6.6 K13 không nói riêng; nếu pm muốn thì thêm.
- **T5:** (a) luật 3 Explorer (dòng 233): "`prompt` tối đa hai câu: một dữ kiện và một câu hỏi (K6)"; (b) luật 5 (dòng 241): thêm phạm vi phủ định, cấm ở `prompt`, `statement`, `instruction`, nhãn lựa chọn, trừ nhãn nhóm Học hay giỏ Chơi (ghi `> K11:`), `feedback` và "X, not Y" được; (c) mục "Lời đọc ở `## Học`" (dòng 77): thêm gạch Explorer về `> Câu hỏi trục:`, mạch kể hoặc khuôn song song, `> dựa trên ô` (K5, K10).
- Chưa kiểm bằng máy; không chạy lệnh.

### content-editor U đọc + kế hoạch (10/12)
Phạm vi: Explorer #4 `noi-song-tren-trai-dat` 01–08. Chưa sửa bài nào. Không có công cụ chạy lệnh nên **K14 là đếm tay** theo định nghĩa 6.6 và hai file `explorer-picture-names-en.txt`, `explorer-common-words-en.txt` hiện có (chưa gồm danh sách bước 0.3); dev A1 đo lại, số máy thắng. Đọc bằng grep toàn bộ chữ bé nghe EN của 8 bài, đọc trọn 01. `file:dòng` theo HEAD.

**Dấu chung cả 8 bài (T, nặng):** không bài nào có `> Câu hỏi trục:` (K5), không có `> dựa trên ô` / `> ôn bài` nào (grep cả thư mục 0 dòng: K10 máy trượt 8/8, khoảng 16 câu Khởi động + 48 câu Quiz), không có dòng `> K1–K16`. Dòng trạng thái "nháp do AI" (vd `01:22`) đổi sang ghi chú lô. Các ô dưới chỉ ghi chỗ **T thêm**; mọi ô không ghi là Đ theo đọc tay (K7, K16 Đ cả 8: không số đo, không chữ số trong `fact`; K11 phủ định ở `prompt`/`statement`: grep tay 0 dòng).

| Bài | Bậc | T (file:dòng, trích) |
| --- | --- | --- |
| 01 Bắc Cực | sửa tại chỗ | K1/K3 nhẹ: `:122` "The Arctic is icy and very cold." dạng định nghĩa, cần `> K1, K3: explore_ice cho thấy băng nổi, "icy" ở cùng câu`. K9: `:31` ý 3 "Polar bears and penguins live far apart." mà `penguins`, "never meet" chỉ ở `fact` `:145`, câu chính `:143` không có (máy `key_point_picture` dự kiến). K10/K13: `:386` q2 giải thích "Its fluffy tail keeps it warm, too." đuôi xù chỉ ở `examples` `:175` (app không đọc vì ô có `fact`). K12: `:503` q5 hint "Is the Arctic hot or cold?" kết thúc "?" và là câu chọn. K14: Arctic, ice = 2 (+ `tusks` `:190` nếu không vào danh sách tên thấy được = 3). |
| 02 Nam Cực | sửa tại chỗ | K3 (nặng): `:148` "Emperor penguins huddle to keep warm." tên `huddle` đứng trước phần tả; ảnh đàn chim đứng sát nhau nhưng câu không nói "đứng sát". K10: `:437` q4 đáp án flippers/"swims", mà câu chính `:197` chỉ nói mỡ giữ ấm, `fact` `:199` có "swim" nhưng không có "flippers" (nằm ở `examples` `:209`). K5: ô đi land → huddle → sea food → seal, Ý chính đi land → food → huddle (`:28-32`): ô 2 và 3 lệch thứ tự Ý chính. Nhẹ: q2 `:385` và q5 `:482` hỏi trùng ý huddle. K14: Antarctic, huddle = 2 (+ flippers nếu không vào danh sách = 3). |
| 03 Rừng mưa nhiệt đới | sửa tại chỗ (nặng) | K1/K3 (nặng): `:129` "Vietnam has rainforests. They are hot and rainy." ảnh rừng cây cao dày (`:138`) không cho thấy "hot, rainy", tên `rainforest` đứng trước phần tả bằng dấu hiệu thấy được. K4: `:156` "The Amazon is the biggest rainforest of all." ý rất lớn mà so sánh chỉ ở `examples` `:167` ("many times bigger than Vietnam", không đọc). K10 (nặng): `:339` q1 "…rainforest treetops?" mà ô Học không có chữ treetop (`:180` "high in the trees"); `:431` q4 đáp án gibbon (swings, tay dài) mà ô trees chỉ nói sloth (`:180`), gibbon chỉ ở `examples` `:193`. K14: rainforest, treetop = 2. |
| 04 Rừng ngập mặn và đầm lầy | sửa tại chỗ (nặng) | K9/K10 (nặng): `:32` ý 3 "Birds, fish and crabs live in muddy places." mà ô Học không có cá (chỉ chim sếu `:194`, cua `:171`; cá chỉ ở Chơi `:249`). K10 (nặng): `:483` q5 "A crocodile can live in a swamp." mà ô Học không có cá sấu; giải thích `:491` "water and fish to eat" không có ở ô nào. K12: `:395` q3 hint "Where do crabs dig their holes?" kết thúc "?" và gần như nói đáp án (cua đào hang trong bùn). K14: `:173` fact "At high tide…" có `high tide` (thuật ngữ khái niệm, không ở danh sách nào); swamp + high tide = 2, + fresh/salty nếu máy tính. K4 nhẹ: `:97` "The sea comes in, then goes out." chuyển động nước lên xuống không có so sánh. |
| 05 Biển và đại dương | sửa tại chỗ nặng (có thể dựng lại, xem dưới) | K9/K3 (nặng): `:28` ý 1 "The ocean is huge and salty." mà không ô nào nói ocean, huge, salty (nhãn ô `:105-175` toàn "Shallow water, Coral reef, Open sea, Deep sea"); `ocean` chỉ ở `:301` q1 prompt "wide open ocean" và Từ vựng (K10: hỏi chữ chưa dạy). K10 + khoa học: `:413-428` q4 xếp "shallow water → coral reef → deep sea": ô Học không nói độ sâu rạn san hô (`:130`), mà rạn nằm ở nước nông như vùng gần bãi, thứ tự hai thẻ đầu không có căn cứ. K12: `:78` w2 hint "Remember: a dolphin is a mammal." (nói nhóm của đáp án), `:424` q4 hint "Think of a boat leaving the beach." (nêu vị trí đầu). K13: `:428` q4 giải thích sai chỉ "The order is …" thiếu câu quan hệ. K4 (nặng): `:175` "The deep sea is dark and cold." ý bé không thấy mà không so sánh (fact `:177` chỉ so sứa với đèn). K14: ocean, coral reef = 2 (+ deep sea ở Từ vựng extra `:551`, + shallow `:105` nếu máy tính = 4; dev xác nhận). |
| 06 Đồng cỏ xavan | **dựng lại** | K14 (nặng): savanna, herd, season (Ý chính `:29` "rainy and a dry season", ô `:132`, q4 `:412`, Từ vựng `:548`) = 3, mà `season` chưa học (mùa ở #5), `herd` ở Quiz q3 `:390`. Bỏ một trong hai khỏi Quiz = dựng lại. K10: `:412` q4 "The dry season has lots of water." giải thích "ponds dry up" chỉ ở `examples` `:146`, `fact` `:137` nói voi đào cát tìm nước (gián tiếp). K12: `:418` q4 hint "What happens to the grass and ponds?" kết thúc "?". Khoa học `[CẦN KIỂM]`: `:298-305` voi châu Phi xếp giỏ "Eats leaves" mà voi xavan ăn cả cỏ lẫn lá, dễ lẫn với giỏ "Eats grass". |
| 07 Sa mạc | sửa tại chỗ | K1/K3 (nặng): `:146` "The Sahara is a huge, hot, dry desert." dạng định nghĩa, tên `desert` đi với ảnh đồi cát mà "sand" không có trong câu chính (chỉ ở `examples` `:158`). K4 (nặng): `:172` fact oasis "Its water comes from deep under the ground." ý ẩn dưới đất, không so sánh. K10: `:437` q4 xếp desert, savanna, rainforest theo lượng mưa: savanna, rainforest không có ở ô Học bài này (ôn chéo bài 3, 6; cần `> K10:` miễn có lý do, hoặc dựa trên ô đã nêu). K13: `:342` q1 giải thích "This lizard has a spiny tail." không là lý do. Liên đới: `:72` w1 nhãn "wildebeest herd", `:56` giải thích (khoá `herd` của 06). K14: desert, oasis = 2 (camel, fennec fox, hump vào danh sách). |
| 08 Mỗi con vật một nơi sống | sửa tại chỗ nặng | K1/K3 (nặng): `:150` ô đầu Cold "Thick fur, feathers and fat keep animals warm." mà ảnh `explore_ice` là băng biển không có con vật (tên fur, feathers đi cùng hình của chính nó: không). K9/K10 (nặng): `:33` ý 3 "Wild animals need their own wild places." không ô Học nào nói; q2 `:411` "A buffalo is a wild animal." cũng không dựa trên ô nào (ôn chéo gn/01). K12: `:465` q4 hint "Remember how dry the Sahara is." nêu thẻ đầu (hint_names_position). K14: Earth = 1 (habitat đã học ở sv/04; wild animals đã học ở gn/01). |

**Xếp bậc:** dựng lại 1 bài (06). Sửa tại chỗ 7 bài, trong đó 03, 04, 05, 08 có 2–3 dòng nặng (K9, K10, K3) cần đổi chữ Ý chính hoặc câu hỏi nên tester chấm đủ K1–K16 (05 dễ thành dựng lại nếu pm không đồng ý cách q4 ở dưới). Không bài nào trượt ≥ 5 tiêu chí nặng đếm riêng.

**K14 đếm tay (thuật ngữ khái niệm, sau khi tên con vật, vật vào danh sách):**
| Bài | Đếm | Cách đưa về ≤ 2 |
| --- | --- | --- |
| 01 | Arctic, ice (tusks) | Vào danh sách `tusk`; đề xuất `ice` là tên thấy được (xem phản biện). Giữ 2 |
| 02 | Antarctic, huddle (flippers) | Vào danh sách `flipper`; giữ 2 |
| 03 | rainforest, treetop | Giữ 2; chữ `treetop` vào câu chính ô trees ("…high in the treetops.") hoặc đổi q1 về "high in the trees" |
| 04 | swamp, high tide (mangrove, fiddler crab, crane, lotus, egret vào danh sách) | Bỏ `high tide` khỏi `fact` `:173` (không ở Chơi, Quiz) = 1 đến 2 |
| 05 | ocean, coral reef; deep sea, shallow chưa chắc | Dev xác nhận máy có tính `deep sea` (Từ vựng extra), `shallow`. Nếu có: bỏ khối Từ vựng `deep_sea`, ô giữ chữ thường "deep water"; không đụng Chơi |
| 06 | savanna, herd, season = 3 | **Dựng lại:** đổi `herd` thành "group" (ô, Ý chính 3, q3, Từ vựng; bài 07 w1) và giữ `season` (bài #5 sẽ nhắc lại như "đã học"). Cách khác (bỏ `season`) kéo cả Ý chính 2 và q4, không chọn |
| 07 | desert, oasis | Giữ 2 |
| 08 | Earth | Giữ 1 |

**Phản biện danh sách bước 0.3 (#4):**
- **Đúng:** polar bear, seal, arctic fox, walrus, emperor penguin, whale, gibbon, hornbill, sloth, fiddler crab, crane, camel, fennec fox, giraffe; `hump`. `cicada` thuộc #5, không phải #4.
- **Thiếu, đề nghị thêm (tên con vật, vật, bộ phận có hình đang hiện):** reindeer, snowy owl (01), wildebeest, lion, elephant (06), macaw, poison dart frog (03), egret, climbing perch, lotus (04), clownfish, sea turtle (05), lizard, date palm (07), `tusk`, `flipper`, `claw` (bộ phận ngoài của walrus, seal, cua; `claw` ở feedback thẻ `04:284`). Hỏi dev: crocodile, douc, buffalo, carp, lizard đã vào danh sách chung hay đã học ở E1 chưa, vì tôi không tra được.
- **Ở "Không vào" nên khác:** `ice` đề nghị vào danh sách (vật cụ thể bé thấy hằng ngày, ảnh luôn có băng lúc nói); nếu pm không đồng ý thì 01 vẫn 2 (Arctic, ice). Còn lại giữ đúng: rainforest, savanna, swamp, desert, ocean, season, herd, huddle (nơi sống chung, quan hệ, quá trình). `oasis`: giữ tính (nơi chốn chung, không là vật). `mangrove` đã có sẵn trong danh sách.
- Để E3: `stalactite, mung bean, shoot, noon, sunset, twinkle, cave`: không thấy chữ nào ở #4; `cave` không có trong 8 bài.
- Từ phát sinh ở #4 cần pm duyệt: `high tide` (tôi bỏ khỏi chữ, không xin vào danh sách).

**Kế hoạch sửa (vòng 1, sau khi pm chốt bước 0), theo thứ tự:**
1. **Nợ E1** (3 dòng, chỉ chữ, không bump; grep EN lẫn VI cả chủ đề trước khi sửa): `goi-ten-va-nhom-dong-vat/04:448` "Frog eggs turn into tadpoles.", `:467` "Chicks come out of eggs.", `chuoi-thuc-an/04:388` VI "sâu bọ" → "côn trùng"; kèm clip sinh lại.
2. **06 dựng lại:** `herd` → "group" (ô `explore_herd`, Ý chính 3, q3, Từ vựng, 07 w1 và giải thích; grep `herd` cả nhóm tuổi, brief "Dùng lại hình"); ghép `fact` ô dry "Ponds dry up, so elephants dig for water." (K10 q4); q4 hint đổi không "?"; thẻ voi: đề xuất pm (giữ với `feedback` trỏ hình, hoặc đổi sang giỏ khác); ghi K1/K3 cho `explore_savanna`.
3. **08:** Ý chính 3 → "Each animal needs its own kind of place." (khớp `messages.done` `:260`); q2 đổi điều hỏi về ô Học (bump 1 → 2); ô Cold: đổi để fur, fat có hình thật (xem việc designer); q4 hint bỏ "Sahara".
4. **05:** Ý chính 1 nói điều ô dạy ("Near the beach, the sea is shallow."), `ocean` đưa vào câu chính ô open sea ("Whales swim in the wide open ocean.") để q1 hỏi đúng chữ đã dạy; q4 đổi ba thẻ thành shallow water, open sea, deep sea và thêm câu độ sâu vào câu chính open sea (bump 1 → 2; `[CẦN KIỂM]` độ sâu biển khơi, thêm so sánh cho deep sea K4, ví dụ "as dark as night"); w2 hint, q4 hint, giải thích q4.
5. **03:** ô đầu đổi theo K3(b) (nhãn "Hot, rainy forest", câu chính "Hot, rainy forests are called rainforests."); câu chính Amazon "The Amazon rainforest is bigger than Vietnam." `[CẦN KIỂM]`; q1 dùng "high in the trees"; q4 đáp án đổi thành sloth (ô trees đã nói, bump 1 → 2; `places_in_lesson`: gibbon bớt một, sloth thêm một).
6. **04:** Ý chính 3 → "Cranes and crabs live in muddy places."; q5 đổi sang cua hay sếu nơi ô đã dạy (bump); bỏ `high tide` khỏi `fact` ("It shuts its hole when the water comes."); hint q3.
7. **07:** câu chính Sahara nói cát ("Sand covers the Sahara. It is a desert." hoặc tương đương ≤ 8 từ mỗi câu); `fact` oasis thêm so sánh giếng quen ("like a well", `[CẦN KIỂM]`); q4 `> K10:` miễn (ôn chéo ba nơi đã học) chờ pm nhận; giải thích q1; w1 theo 06.
8. **02:** câu chính huddle "Penguins stand close to keep warm." và `fact` "We call it a huddle." (K3, mỗi câu ≤ 8 từ, ô 12 từ); `fact` seal thêm flippers ("Seals swim under ice with flippers."); Ý chính 2, 3 đổi thứ tự cho khớp ô (ios-dev: `KeyPointPicturesTests`); q5 đổi sang tình huống mới.
9. **01:** thêm các dòng chấm; q2 giải thích về lông (không đuôi); hint q5 bỏ "?"; dòng `> K1, K3`.
10. Cả 8 bài: `> Câu hỏi trục:`, `> dựa trên ô` / `> ôn bài`, `> K1–K16 (SK-162, 10/12)`, thay dòng trạng thái; `_topic.md` #4: ghi tên mới nếu thêm; mỗi so sánh, số mới một dòng `> [CẦN KIỂM]`.

**Bump `version` dự kiến:** 03 q4, 04 q5, 05 q4, 08 q2 (đáp án hay điều hỏi đổi); 08 và 06 chữ khác không bump. 7 mục `[CẦN KIỂM]` mới dự kiến: Amazon so Vietnam, độ sâu biển khơi, so sánh deep sea, so sánh oasis, voi xavan ăn gì, hai nhóm voi/hải mã không có số.

**Việc dự kiến cho designer:** (1) 08 ô Cold: đổi ảnh sang cảnh có con vật lông dày trên băng (không dùng thêm `explore_bear` nếu vượt hai lần trong lượt; chọn ảnh mới CC0/PD hoặc ảnh khoá khác có fur), hoặc giữ ảnh băng và pm chấp nhận bỏ chữ fur ở ô; (2) 05 q4: ảnh thẻ "open sea" thay "coral reef" (khoá `explore_open_sea` dùng lại); kiểm ảnh deep sea đủ tối cho K11 ở q5; (3) 06: nếu bỏ thẻ voi, khoá `tray_elephant` mồ côi (dev, designer, grep nơi khác mượn); (4) 03 q4: ảnh đáp án sloth dùng lại `explore_trees`; kiểm `places_in_lesson`; (5) 07: không ảnh mới. Không ảnh mới cho 01, 02, 04. Không bỏ khoá nào bị bài khác mượn nếu chưa grep.

**Câu hỏi cho pm:** (a) `ice`, `tusk`, `flipper`, `claw` và các tên thiếu ở trên vào danh sách; (b) 06 chọn bỏ `herd` (giữ `season`); (c) 05 q4 đổi ba thẻ; (d) 07 q4 `> K10:` miễn; (e) 08 ô Cold: đổi ảnh hay bỏ chữ fur; (f) voi ở giỏ "Eats leaves". (→ dev) máy có tính `deep sea`, `shallow`, `fresh`, `salty`, `Earth`; chạy lại `rubric_lead_sentence` cho 01, 02, 07 (dự kiến trượt).

### dev số trước + D0 (10/12)
(dev 10/12, HEAD `cf528f2`; `pgrep` không có xcodebuild/content-cli đang chạy. Không sửa `content/`, không tts/build, không commit. Số "trước" đo bằng code HEAD (kho nội dung tại lúc đo; chỉ `content/TEMPLATE.md` do content-editor đang sửa). Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/E2/` (`terms-*`, `validate-*`, `images-*`, `measure.txt`, `refs-full.txt`, `table.md`, `k14-table*.txt`). Ký hiệu: `noi` = `noi-song-tren-trai-dat`, `tt` = `thoi-tiet-va-cac-mua`, `ct` = `co-the-cua-em`.)

**Lệnh đã chạy (từ gốc repo)**
```sh
E2="content/explorer/noi-song-tren-trai-dat content/explorer/thoi-tiet-va-cac-mua content/explorer/co-the-cua-em"
node tools/content-cli/src/cli.ts terms $E2 --group explorer [--unbold group] [--json]      # và cả nhóm 64 bài: bỏ $E2
node tools/content-cli/src/cli.ts validate $E2 --min-app-version 0.4.0 --key-points         # và toàn kho: validate content …
node tools/content-cli/src/cli.ts ids $E2
node tools/content-cli/src/cli.ts images check content/images/explorer/{noi-song-tren-trai-dat,thoi-tiet-va-cac-mua,co-the-cua-em}
node tools/content-cli/scripts/measure-explorer.ts $E2
```
- `ids`: **0 id mới, 0 id trống** (đọc 23 file). `validate` ba chủ đề 0 lỗi; toàn kho 0 lỗi.
- **`images check`: 20 file chọn ảnh đã kiểm** (noi 8, tt 6, ct 6) · lệch khung 25 (tất cả `noi`, thẻ `vocab` 1:1 vào khung 2:1; nợ cũ) · `image_small` 0 · `image_reused` 64 (`places_in_lesson` 50, `option_and_card` **6**, `twice_in_run` **8**).
  - `option_and_card` 6: `noi/05:391` (`q3_deep`, `q4_deep`, `q5_jellyfish`), `noi/05:399` (`q3_reef`, `q4_reef`), `tt/06:342` (`q1_coat`, `q4_coat`), `tt/06:363` (`q1_tshirt`, `q4_tshirt`), `tt/03:67` (`w1_flame`, `q1_flame`, `q4_flame`), `tt/03:77` (`w1_peach`, `q4_peach`).
  - `twice_in_run` 8: `ct/02:337` (`q1_foot`, `q3_foot`, `q5_foot`), `noi/03:411` (q3, q5 rainforest, q6), `noi/04:91` (w2, `q3_mangrove`, `q4_mangrove`), `noi/04:370` (q2, `q4_swamp`, q6), `tt/03:90` (w2, q2, `q4_yellow`), `tt/02:347` (`q1_flame`, `q5_summer`, q6), `tt/05:345` (`q1_banh_chung`, `q4_tet`, `q5_tet`), `tt/01:381` (q2, `q3_sunny`, `q4_sunny`).
  - `places_in_lesson` theo chủ đề: ct 10, noi 24, tt 16. Ghi chú: `ct/02:49`, `ct/03:50` ảnh `w1` ở 4–5 chỗ.
- **`measure-explorer` ba thư mục: 20 bài · 82 ô Học · 164 màn · 0 vượt.** Ô Học dài nhất 15 từ (`ct/02:158`); màn dài nhất 9 từ (`ct/02:380`); giọng đầu trang dài nhất EN 8,8 s (`noi/02:169`), VI 8,5 s (`noi/03:125`); ký tự dài nhất ô Học EN 51 (`tt/02:124`), VI 61 (`noi/03:205`).

**Validate theo mã (HEAD; ba chủ đề: noi · tt · ct)**: `rubric_basis_missing` **164** (66 · 49 · 49; khớp 164 câu) · `rubric_axis_question` **20** (8 · 6 · 6, mốc 20) · `key_point_picture` **16** (7 · 2 · 7) · `rubric_lead_sentence` **5** (3 · 1 · 1) · `rubric_key_point_name` **3** (0 · 1 · 2) · `rubric_term_ceiling` 9 (6 · 2 · 1) · `age_words_en` 2 (`noi/02:420`, `:494`) · `hint_too_long` 1 (`noi/07:409`) · `alt_words_en` 3 (ct) · `md_needs_check` 23 (noi 9, tt 7, ct 7) · `topic_play_repeat` 16, `topic_play_variety` 3 (nợ cũ `_topic.md`) · **0** `rubric_number_density`, `fact_numbers`, `fact_words_en`, `hint_names_position`, `hint_reveals_answer`. Toàn kho (HEAD): 0 lỗi, 977 cảnh báo; ngoài lô: `rubric_axis_question` 25, `rubric_basis_missing` 206, `key_point_picture` 8 (cay-quanh-em 6, lon-len 2), `rubric_lead_sentence` 10.
Dòng cụ thể: lead `noi/03:129`, `noi/06:109`, `noi/07:146`, `tt/02:124`, `ct/06:142`; kp_name `tt/03:28`, `ct/03:28`, `ct/03:30`; kp_pic `ct/02:27,29` · `ct/03:28,30` · `ct/04:27,30` · `ct/05:32` · `noi/04:28,32` · `noi/05:28` · `noi/07:29,31` · `noi/08:31,33` · `tt/01:27,31`.

**Bảng theo bài sau D0.1 (mốc "trước" cho lô; xem D0.1 dưới: số K14 đã gồm danh sách tên thấy được và `ice`)** (cột "Học > 15" tính cả nhãn như app đọc; số trong ngoặc là số từ; "EN > 8" là câu EN > 8 từ ở mọi trường, không tính "Yes!", "This is true/false.")
| Bài | K14 mặc định | K14 `group` | thuật ngữ máy đếm (mặc định) | axis | basis | lead | kp_name | kp_pic | EN > 8 từ | Học > 15 (cả nhãn) | màn > 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| co-the-cua-em/01-con-nguoi-cung-la-dong-vat | 1 | 1 | feature:29 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 |
| co-the-cua-em/02-bo-phan-ben-ngoai-co-the | 0 | 0 | - | 1 | 8 | 0 | 0 | 2 | 0 | 3 (136(16),158(18),178(17)) | 0 |
| co-the-cua-em/03-bo-phan-ben-trong-co-the | 3 | 3 | heart:30, lungs:30, brain:30 | 1 | 8 | 0 | 2 | 2 | 1 (149(11)) | 2 (138(16),183(16)) | 0 |
| co-the-cua-em/04-nam-giac-quan-cua-em | 2 | 3 | sense:15, sour:193 | 1 | 8 | 0 | 0 | 2 | 1 (570(11)) | 0 | 0 |
| co-the-cua-em/05-nhin-ngui-va-nghe | 2 | 2 | danger:30, siren:193 | 1 | 8 | 0 | 0 | 1 | 1 (522(11)) | 1 (158(16)) | 0 |
| co-the-cua-em/06-nem-va-so | 2 | 2 | bitter:28, prickly:31 | 1 | 9 | 1 | 0 | 0 | 0 | 2 (161(16),208(16)) | 0 |
| noi-song-tren-trai-dat/01-bac-cuc | 0 | 0 | - | 1 | 8 | 0 | 0 | 0 | 0 | 3 (117(17),139(16),162(17)) | 0 |
| noi-song-tren-trai-dat/02-nam-cuc | 1 | 2 | huddle:32 | 1 | 8 | 0 | 0 | 0 | 2 (420(9),494(9)) | 2 (120(17),169(19)) | 0 |
| noi-song-tren-trai-dat/03-rung-mua-nhiet-doi | 3 | 3 | rainforest:15, treetop:144, ocean:165 | 1 | 8 | 1 | 0 | 0 | 0 | 4 (125(18),152(17),176(18),198(18)) | 0 |
| noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay | 2 | 2 | swamp:15, desert:413 | 1 | 8 | 0 | 0 | 2 | 0 | 1 (167(16)) | 0 |
| noi-song-tren-trai-dat/05-bien-va-dai-duong | 1 | 1 | coral reef:30 | 1 | 8 | 0 | 0 | 1 | 0 | 4 (104(17),126(17),149(17),171(16)) | 0 |
| noi-song-tren-trai-dat/06-dong-co-xavan | 3 | 3 | savanna:15, dry season:29, herd:31 | 1 | 8 | 1 | 0 | 0 | 0 | 3 (105(16),131(17),154(16)) | 0 |
| noi-song-tren-trai-dat/07-sa-mac | 1 | 1 | oasis:167 | 1 | 9 | 1 | 0 | 2 | 1 (409(9)) | 4 (142(16),166(16),189(16),212(17)) | 0 |
| noi-song-tren-trai-dat/08-moi-con-vat-mot-noi-song | 0 | 1 | - | 1 | 9 | 0 | 0 | 2 | 0 | 4 (146(16),168(18),191(17),213(18)) | 0 |
| thoi-tiet-va-cac-mua/01-thoi-tiet-hom-nay | 2 | 3 | weather:15, clothes:136 | 1 | 8 | 0 | 0 | 2 | 0 | 3 (119(16),142(16),187(16)) | 0 |
| thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he | 3 | 4 | spring:15, summer:15, autumn:124 | 1 | 8 | 1 | 0 | 0 | 0 | 3 (120(17),144(16),168(16)) | 0 |
| thoi-tiet-va-cac-mua/03-mua-thu-va-mua-dong | 0 | 1 | - | 1 | 8 | 0 | 1 | 0 | 0 | 4 (120(16),143(16),167(17),189(17)) | 0 |
| thoi-tiet-va-cac-mua/04-mua-mua-va-mua-kho | 0 | 0 | - | 1 | 8 | 0 | 0 | 0 | 0 | 4 (122(17),147(17),170(17),193(16)) | 0 |
| thoi-tiet-va-cac-mua/05-muoi-hai-thang | 1 | 2 | festival:569 | 1 | 8 | 0 | 0 | 0 | 0 | 3 (146(16),173(16),195(16)) | 0 |
| thoi-tiet-va-cac-mua/06-mua-lai-ve | 0 | 0 | - | 1 | 9 | 0 | 0 | 0 | 0 | 2 (144(17),167(16)) | 0 |
- **K14 trước D0.1** (HEAD, mặc định / `group`): noi 01 **5**/7, 02 **3**/4, 03 **6**/6, 04 **4**/4, 05 2/2, 06 **4**/4, 07 **4**/4, 08 0/1 · tt 01 **5**/6, 02 **4**/5, 03 0/1, 04 0/0, 05 1/2, 06 0/0 · ct 01 1/1, 02 0/0, 03 **3**/3, 04 2/3, 05 2/2, 06 2/2. Toàn nhóm 64 bài vượt trần: mặc định **13** (lô 9; ngoài lô 4: `cay-quanh-em/01`, `nui-song-va-bien/06`, `bau-troi-ngay-va-dem/03`, `05`), `--unbold group` **16** (lô 10: noi 01, 02, 03, 04, 06, 07 · tt 01, 02 · ct 03, 04; ngoài lô 6: `gn/04`, `gn/07` của E1, `cay-quanh-em/01`, `nui-song-va-bien/06`, `bau-troi-ngay-va-dem/03`, `05`).
- **K14 sau D0.1 (cuối phần này): mặc định 7 bài vượt toàn nhóm (lô 4: `noi/03` 3, `noi/06` 3, `tt/02` 3, `ct/03` 3; ngoài lô 3: `cay-quanh-em/01`, `bau-troi-ngay-va-dem/03`, `05`)**; `group` 11 (lô 6: `noi/03` 3, `noi/06` 3, `tt/01` 3, `tt/02` 4, `ct/03` 3, `ct/04` 3; ngoài lô 5: `gn/04`, `gn/07`, `cay-quanh-em/01`, `bau-troi-ngay-va-dem/03`, `05`). `nui-song-va-bien/06` **giảm** 3 → 2 (do `torch`, ngoài lô, chỉ giảm).
- Phân tích còn lại sau D0.1: `noi/03` rainforest, treetop, ocean · `noi/06` savanna, dry season, herd · `tt/02` spring, summer, autumn · `ct/03` heart, lungs, brain. Từ "Không vào" (vẫn tính) theo bước 0.3.

**`co-the-cua-em/03` đếm: `heart` (`:30`, label+vocab), `lungs` (`:30`, label+vocab), `brain` (`:30`, label+vocab) = 3.** `stomach` **đã là từ thường** (`common-words-en.txt`, ở dòng "bỏ qua" cùng `inside`, `Inside you`): không phải thêm gì để nó khỏi tính. Không bộ phận ngoài nào ở `ct` bị đếm (`elbow`, `knee`, `toe`, `finger`, `hair`, `tongue`, `skin` đều là từ thường; `ct/02` K14 = 0). Cả ba từ nằm ở nhãn nhóm Học + khối Từ vựng của ô 1, nên chọn (a) = bỏ từ ở Từ vựng và nhãn rồi tả bằng lời thường, hoặc (c) nhận 3 ở mức bài: pm chốt.

**Câu hỏi mở của pm (→ dev): từ máy đếm ở #4–#6 là tên con vật, vật, bộ phận ngoài có hình, ngoài bản đầu**
- **Bộ phận ngoài cơ thể người ở #6: không có từ nào bị đếm** (xem trên). Không đề xuất.
- Đề xuất tên thấy được (chờ duyệt; **chưa nạp**, riêng các từ phiên chính đã duyệt ở addendum dưới thì đã nạp):
  1. `sea turtle` `noi/05:132` (vocab, đã duyệt ở addendum). Ghi chú: lần nói đầu ở `fact` ô `explore_reef` (`:132`), ảnh ô đang hiện = **rạn san hô** (`image.alt` "A coral reef under the sea"); hình rùa là thẻ `tray_sea_turtle` ở kệ Chơi/Từ vựng. Tester kiểm điều kiện "hình của chính nó lúc nói" sẽ **trượt** nếu ô giữ nguyên: U chuyển câu `fact` sang ô có hình rùa hoặc đổi.
  2. `treetop` `noi/03:144` (ví dụ ba của ô `explore_amazon`, ảnh = cây cao trong rừng rậm): vật thấy được trong ảnh (ngọn cây), nhưng là **một phần cảnh**, không phải con vật; đề xuất **giữ tính** (pm quyết). Cùng ô: `gibbon:131`, `hornbill:144` (đã duyệt) nói ở ví dụ hai, ba **không có ảnh riêng** (ảnh ô là rừng): L6 cần U/designer.
  3. `siren` `ct/05:193` (vocab; ví dụ hai của ô "Keep safe", ảnh = khói rơm rạ; thẻ `tray_siren` ở kệ Chơi): vật cụ thể nhưng lúc nói chưa có hình còi → **giữ tính** hoặc dạy sau khi chỉ hình.
  4. `clothes` `tt/01:136` (không in đậm; danh từ chung, không phải vật cụ thể): đề xuất vào **`explorer-common-words-en.txt`** nếu pm coi là chữ thường (bé 5–7 nói "quần áo" hằng ngày), không vào danh sách tên.
  5. Không đề xuất (khái niệm, giữ tính): `feature`, `festival`, `danger`, `sense`, `sour`, `bitter`, `prickly`, `ice`→ (phiên chính đã cho vào common), `huddle`, `herd`, `oasis`, `coral reef`.
- `group`-only (tham khảo; không đếm ở mặc định): `warmth` (`noi/02:397`), `winter` (`noi/08:174`), `sunshine` (`tt/01:385`), `buds` (`tt/02:174`), `lanterns` (`tt/03:135`), `petals` (`tt/05:152`), `shapes` (`ct/04:345`), `t-shirt`/`coat` ở `noi/01:497,505` (đã nằm ở danh sách).

**Trả lời U (crocodile, douc, buffalo, carp; deep sea, shallow, fresh, salty, Earth, high tide, treetop theo #4)**
- `crocodile`, `douc`, `buffalo`, `carp`: **không có ở danh sách nào** (không `picture-names`, không `common-words`). Chúng **không phải thuật ngữ máy đếm**: máy chỉ tính từ in đậm, khối Từ vựng, nhãn thẻ Chơi, nhãn ô Học; bốn từ này ở E1 chỉ nằm ở mục "từ lạ khác" (`gn/01` crocodile, douc, buffalo; `gn/04` carp), nên chưa "đã học" theo máy nhưng cũng không bị tính. Nếu U đưa chúng vào Từ vựng/nhãn ở #4 thì **sẽ bị đếm** (trừ khi nạp tên thấy được).
- `deep sea`: **không tính** (từ thường; `noi/05` "Open sea", "Deep sea" ở mục bỏ qua). `shallow`: không tính (từ lạ khác ở `noi/04:194`; "đã gặp" ở `noi/05`). `Earth`: không tính (từ thường, `noi/08` bỏ qua). `fresh`, `high tide`: **không xuất hiện** ở mục nào của #4 theo máy (`high tide` có trong chữ `noi/04` nhưng không in đậm/không nhãn/không vocab → không đếm); `salty`: không tính (không xuất hiện ở mục đếm, ở E1 `sv/04` chỉ là từ lạ). **`treetop`: có tính** ở `noi/03` (`:144`, nguồn vocab), "đã gặp" ở `noi/06`; muốn không tính thì bỏ khỏi Từ vựng, hoặc pm cho vào tên thấy được (không đề xuất, mục trên).

**D0: sửa `tools/content-cli`**
- **D0.1 (nạp từ):** `data/explorer-picture-names-en.txt` + 22 từ bản đầu bước 0.3 (polar bear, seal, arctic fox, walrus, emperor penguin, whale, gibbon, hornbill, sloth, fiddler crab, crane, camel, fennec fox, giraffe, cicada; raincoat, scarf, coat, t-shirt, puddle, torch; hump) và **addendum phiên chính** 17 từ (reindeer, snowy owl, wildebeest, lion, elephant, macaw, poison dart frog, egret, climbing perch, lotus, clownfish, sea turtle, lizard, date palm; tusk, flipper, claw). `cicada` giữ (thuộc #5). `data/explorer-common-words-en.txt` + `ice` (Explorer-only). Không từ nào vào danh sách chung (Discoverer/Scientist). `torch` có tác dụng ngoài lô: `nui-song-va-bien/06` 3 → 2.
- **D0.2 (`definitionShape`):** `src/validate/rubric.ts` bắt thêm "is/are (the place) where …"; test `test/rubric.test.ts` +2 ca (hàm: trượt "A swamp is the place where…", "An oasis is where…", "Swamps are the place where…"; đạt "Camels live where it is dry.", "Where is the kitten?", "…the place where we eat"; end-to-end K1 Explorer ô đầu trượt/đạt). **Bài toàn kho đổi số `rubric_lead_sentence`: 0** (15 → 15, cùng 15 dòng; không bài nào có "is where/is the place where" ở câu đầu ô đầu): mã không đổi số, chỉ chặn tái phát ở vòng sửa. `test/terms.test.ts` +1 ca (danh sách D0.1 đủ từ, không có từ "Không vào").
- **D0.3 (mốc "trước" theo bài):** bảng trên (`table.md`), K14 trước/sau ở dòng ngay dưới bảng. Mốc E3 theo mã (axis · basis · ceiling · lead · kp_name · kp_pic): `cay-quanh-em` 7 · 57 · 1 · 1 · 1 · 6; `bau-troi-ngay-va-dem` 6 · 50 · 2 · 0 · 0 · 0; `lon-len` 6 · 49 · 0 · 1 · 1 · 2; `nui-song-va-bien` 6 · 50 · 0 (sau `torch`) · 1 · 2 · 0; `age_words_en` bau-troi 2; `hint_too_long` lon-len 1, nui-song 1. Số bài vượt K14 mặc định ngoài lô sau D0.1: 3 (`cay-quanh-em/01`, `bau-troi-ngay-va-dem/03`, `05`).
- **K14 Discoverer, Scientist không đổi so HEAD:** `terms --group discoverer|scientist --json` mặc định và `--unbold group` **trùng từng byte** với bản code HEAD (`cmp` 4/4 identical). Explorer ngoài lô: chỉ `nui-song-va-bien/06` đổi (giảm).
- **Test:** `npm run typecheck` sạch. `node --test test/terms.test.ts test/rubric.test.ts test/measure-explorer.test.ts`: xanh (rubric 40, terms 61, measure 6). `npm test` đủ: **799 test, 796 xanh, 3 đỏ cùng ca `audio-opus.test.ts` "mẫu 1–3 vi: cùng thời lượng với opus16… cùng PCM giải mã"** (có từ trước, chập chờn khi chạy gộp; chạy riêng `audio-opus.test.ts` 20/20 xanh). Tester: review diff `tools/content-cli` (4 file: `data/explorer-picture-names-en.txt`, `data/explorer-common-words-en.txt`, `src/validate/rubric.ts`, `test/rubric.test.ts`, `test/terms.test.ts`).

**Chỗ chạm chủ đề khác (số, chi tiết `refs-full.txt`)**
- `same_as` **vào** ba chủ đề từ chủ đề khác: **39 mục, chỉ từ Explorer** (Discoverer, Scientist không): đích `tt/thoi-tiet-hom-nay` ×8 (`explore_cloudy`, `explore_cold`, `explore_sunny`, `tray_ball`, `tray_tshirt`), `tt/mua-xuan-va-mua-he` ×7 (`tray_lotus`, `tray_cicada`, `explore_summer`, `q1.q1_flame`), `noi/dong-co-xavan` ×6 (`tray_zebra`, `q1_zebra`, `tray_elephant`, `explore_savanna`), `ct/nam-giac-quan-cua-em` ×4, `ct/nem-va-so` ×4, `tt/mua-mua-va-mua-kho` ×2 (`q1_can`, `mango_card`), và 1 mục: `ct/bo-phan-ben-ngoai-co-the` (`q4_ear`), `tt/mua-lai-ve` (`star_lantern_card`), `tt/muoi-hai-thang` (`explore_tet`), `noi/moi-con-vat-mot-noi-song` (`w3`), `noi/bien-va-dai-duong` (`tray_clownfish`), `noi/nam-cuc` (`explore_land`), `noi/rung-ngap-man-va-dam-lay` (`explore_swamp`), `noi/rung-mua-nhiet-doi` (`explore_amazon`). Nguồn mượn: cay-quanh-em 15, bau-troi 9, nui-song-va-bien 7, chuoi-thuc-an 2, gn 2, lon-len 2, sv 2.
- `same_as` **ra** (ba chủ đề mượn chủ đề khác): **131 mục**, 93 vào `gn/con-vat-nuoi-trong-nha` (khoá `w1` chủ yếu, 41 bài gồm E2), 8 `gn/ca-va-luong-cu`, 6 `gn/con-vat-an-gi`, 5 `gn/oc-bach-tuoc…` (`q3`), 4 `sv/noi-song-cua-con-vat`, 3 `sv/noi-song-cua-cay`, 3 `ct/chuoi-thuc-an-la-gi` (`tray_hat`), phần còn lại 1–2. Không đổi khoá đích E1 (đã giữ ở SK-161).
- `recall_from` vào ba chủ đề: **13** (Explorer 11 + Scientist 2: `khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau:48` → `tt/mua-mua-va-mua-kho`; `di-truyen-va-thich-nghi/dong-vat-thich-nghi:48` → `noi/bac-cuc`; còn lại: `tt/thoi-tiet-hom-nay` ← `bau-troi/mat-troi-cho-anh-sang-va-hoi-am:45`, `nui-song-va-bien/nui-va-doi:68`; `ct/nam-giac-quan` ← `bau-troi/mat-troi-moc-mat-troi-lan:84`; `ct/nem-va-so` ← `cay-quanh-em/cay-moc-len-tu-hat:70`, `rau-qua…:86`; `tt/mua-xuan-va-mua-he` ← `cay-quanh-em/hoa-nhieu-mau-nhieu-hinh:109`; `ct/bo-phan-ben-trong` ← `lon-len/muon-lon-len-con-vat-can-gi:94`; `noi/bien-va-dai-duong` ← `nui-song-va-bien/dat-lien-va-bien:47`; `noi/nam-cuc` ← `…dat-lien-va-bien:70`; `tt/mua-mua-va-mua-kho` ← `nui-song-va-bien/dong-bang-va-ruong-lua:88`; `noi/rung-ngap-man` ← `nui-song-va-bien/song-va-ho:69`). Giữ slug và nội dung ô được hỏi lại.
- `recall_from` **ra** từ ba chủ đề: **18**, đều vào gn/sv/ct (E1): `gn/dong-vat-co-vu`, `gn/chim-va-bo-sat` ×4, `gn/con-vat-an-gi` ×2, `sv/noi-song-cua-cay` ×3, `sv/noi-song-cua-con-vat` ×2, `sv/vat-song-hay-khong-song`, `sv/dang-song-da-chet-chua-tung-song`, `ct/con-vat-kiem-an-the-nao`, `gn/co-the-cac-con-vat`, `gn/con-vat-nuoi-trong-nha`.
- Dòng `image.brief` "Dùng lại hình `<khoá>` ở bài `<chủ đề>/<bài>`": **vào** ba chủ đề từ chủ đề khác **59 dòng** (Discoverer nhiều nhất: `dai-duong/*` vào `noi/bien-va-dai-duong` khoá `ocean`, `explore_deep`, `q3_ice`, `tray_sea_turtle`, `tray_clownfish`, `tray_dolphin`, `explore_open_sea`; `am-thanh-quanh-ta`, `ho-hap` vào `noi/sa-mac` `explore_sahara`; `song-ho-…` vào `tt/thoi-tiet-hom-nay` `rainbow_card`); **ra** 310 dòng (chủ yếu vào `gn/con-vat-nuoi-trong-nha` `w1`, `nao-bo-va-giac-quan/*`, `ho-hap/*`, `be-mat-trai-dat/cac-chau-luc-va-dai-duong`). **Khoá được mượn cần giữ** (designer báo nếu đổi nội dung ảnh): `noi/bien-va-dai-duong` `ocean`, `explore_deep`, `q3_ice`, `tray_sea_turtle`, `tray_clownfish`; `noi/dong-co-xavan` `tray_zebra`, `explore_savanna`, `explore_dry`, `tray_elephant`; `noi/sa-mac` `explore_sahara`; `tt/thoi-tiet-hom-nay` `explore_cloudy` (×9 dòng), `explore_cold`, `explore_sunny`, `tray_tshirt`, `rainbow_card`; `tt/mua-xuan-va-mua-he` `explore_summer`, `tray_lotus`, `tray_cicada`, `q1_flame`; `tt/mua-mua-va-mua-kho` `mango_card`, `tray_watering_can`, `q1_can`; `ct/nem-va-so` `tray_green_mango` (×5), `explore_feel`; `ct/nam-giac-quan-cua-em` `tray_lime`, `explore_see`, `tray_rooster`; `ct/nhin-ngui-va-nghe` `q1_rainbow`; `noi/nam-cuc` `explore_land`; `noi/rung-ngap-man` `explore_swamp`; `noi/rung-mua-nhiet-doi` `explore_amazon`; `noi/moi-con-vat-mot-noi-song` `w3`.

**grep theo ticket (ba chủ đề, 20 bài; số trước)**
- K11 `grep -nE '^(prompt|statement|instruction)\.en:.*\b(not|no|never|none|nothing|cannot|can.t|isn.t|doesn.t|don.t|aren.t)\b'`: **0 dòng**. `format: true_false` tổng **81**, 0 phủ định ở `statement.en`.
- K12 hint kết thúc `?`: **5 dòng** (`noi/01:503` "Is the Arctic hot or cold?", `noi/04:395` "Where do crabs dig their holes?", `noi/06:418` "What happens to the grass and ponds?", `noi/08:442` "Look at the ground. What covers it?", `ct/01:364` "Think: do you eat and drink?"). Hint `remember: |is (it|a|an) `: **1 dòng** (`noi/05:78` "Remember: a dolphin is a mammal." lộ đáp án). Tổng 164 hint; "Remember the … picture": 1.
- K16: số có chữ số hoặc đơn vị ở chữ bé nghe (`*.en`, `*.vi`): **0 dòng**. `fact.en` có số bằng chữ ≤ 10: 3 (`tt/06:587` "five points", `tt/05:152` "five petals", `ct/02:142` "one way"); không đơn vị.
- Phủ định nhãn Học/Chơi, hint dài: máy `hint_too_long` 1 (`noi/07:409`), `age_words_en` 2 (`noi/02:420`, `:494`) ở bảng validate trên.

### content-editor V đọc + kế hoạch (10/12)
Phạm vi: Explorer #5 `thoi-tiet-va-cac-mua` 01–06, #6 `co-the-cua-em` 01–06 (12 bài) + hai `_topic.md`. **Chưa sửa bài nào.** V không có công cụ chạy lệnh: K14 là đếm tay theo 6.6 và các file `data/*.txt` (số máy ở bảng dev phía trên thắng). `file:dòng` theo HEAD `cf528f2`. Ký hiệu: `tt` = `thoi-tiet-va-cac-mua`, `ct` = `co-the-cua-em`. Đọc trọn `ct/03`; 11 bài còn lại đọc bằng grep toàn bộ chữ bé nghe EN (nhãn, câu chính, `fact`, `examples`, `prompt`, `hint`, giải thích, `feedback`), chưa đọc hết `explanation_*` của `tt/02`–`tt/06` nên cột K13 của các bài đó còn "chưa soi hết".

**Dấu chung cả 12 bài (T, nặng):** không bài nào có `> Câu hỏi trục:` (K5), `> dựa trên ô` / `> ôn bài` (K10, máy 98 câu), `> K1–K16`; dòng trạng thái "nháp do AI soạn" ở đầu mỗi file (vd `tt/01:22`) đổi sang ghi chú lô. Grep phủ định ở `prompt`/`statement`/`instruction` (regex của ticket): **0 dòng** trong 12 bài (các "only", "always", "all" ở `tt/02:531`, `tt/03:513`, `ct/05:519`, `ct/01:379` là câu misconception hay "Which feature do all birds have?", không phải phủ định). Hint dạng "?": **1 dòng** `ct/01:364` ("Think: do you eat and drink?", T). `ct/04:410` "Remember the five pictures you tapped." Đ (X không là đáp án). Mọi `examples` của ô có `fact` app không đọc: **nhiều câu hỏi ở #5, #6 dựa đúng vào `examples`**, đây là lỗi K10 chung của hai chủ đề (xem cột K10).

**Lưới sơ bộ (T kèm `file:dòng`; ô không ghi là Đ theo đọc tay; "máy" = số dev)**
| Bài | Bậc | K1 · K3 | K4 · K5 | K8 · K9 | K10 | K11 · K12 · K13 | K14 (máy · tay) | K16 · ảnh · G5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tt/01 Thời tiết hôm nay | sửa tại chỗ | Đ · Đ | Đ · Đ (mạch: nắng, mây, mưa, lạnh, mặc đồ) | T máy `kp_pic` `:27`, `:31` (ý 1, ý 3 không chung đủ hai từ với ô) | T nặng `:448` q4 (quần áo khô chỉ ở `examples` `:136`; `fact` `:125` nói mắt); T nhẹ `:484` q5 (khăn len ở `examples` `:200`, có ở Chơi) | Đ · Đ · Đ | máy 2 (weather, clothes); `clothes` vào chữ thường (dev đề xuất, V đồng ý) → 1 | Đ · `twice_in_run` `:381` (`explore_sunny` q2, `q3_sunny`, `q4_sunny`) · G5 Đ |
| tt/02 Mùa xuân và mùa hè | **dựng lại** | T nhẹ `:121`–`:124` ô đầu là ảnh ghép bốn mùa; T nặng K3 `:124` bốn tên mùa trong một câu, ảnh ghép không chỉ từng tên · máy `lead` `:124` | Đ · trật tự ô: Four seasons → Spring → New leaves → Summer | Đ (máy không báo) | Đ (q1 `:328` hỏi theo Tết, xem G5) | Đ · T nhẹ `:333` q1 ("flowers as spring begins" nêu nhóm đáp án) · chưa soi hết | **máy 3** (spring, summer, autumn; `group` 4 + buds `:174`, winter) · tay: + `bloom` (`:30`, `:148`, `:194`), Tet (Quiz hỏi `:328`, `:482`) | Đ · `twice_in_run` `:347` (`q1_flame`, `q5_summer`, q6) · **G5 T** `:194`–`:196` ô Summer (phượng + sen), `:328` q1, `:482` q5 |
| tt/03 Mùa thu và mùa đông | sửa tại chỗ | Đ · Đ | Đ · Đ | T máy `kp_name` `:28` (ý 1 mở bằng tên "Autumn is cool.") | Đ (q6 `:513` có hình đường không tuyết) | Đ · Đ · chưa soi hết | máy 0 (autumn, winter đã tính ở `tt/02`); **sau khi dời hai tên mùa khỏi `tt/02` → 2**; tay: + fog (`:147`, `:149`, q5 `:463`) | Đ · `option_and_card` `:67` (`w1_flame`, `q1_flame`, `q4_flame`), `:77` (`w1_peach`, `q4_peach`); `twice_in_run` `:90` (w2, q2, `q4_yellow`) · G5 Đ (`:171` bàng có `fact` chung) |
| tt/04 Mùa mưa và mùa khô | sửa tại chỗ | Đ · Đ | Đ · Đ | Đ | **T nặng `:461` q5** (tưới cây chỉ ở `examples` `:183`); T nhẹ `:420` q4 (vũng nước ở `examples` `:141`) | Đ · Đ · chưa soi hết | máy 0 · tay: + crop (`:199` "Unlike most crops") | Đ · Đ · G5 T nhẹ `:197` ô Rice fields (chỉ ví dụ lúa) |
| tt/05 Mười hai tháng | sửa tại chỗ (nặng ở G5) | Đ · Đ | Đ · Đ (mạch năm) | Đ | T nhẹ `:307` q1 (đi biển ở `examples` `:186`); `:461` q5 (phượng nở mùa hè: học ở `tt/02`, cần `> ôn bài`) | Đ · Đ · chưa soi hết | máy 1 (festival `:569`) · tay: Tet, December (`:509`) → bỏ `festival` ở Từ vựng | T nhẹ `:125` "twelve" > 10 (cần `> K16:` miễn: vòng mười hai hạt đếm được, Duy chốt SK-050) · `twice_in_run` `:345` (`q1_banh_chung`, `q4_tet`, `q5_tet`) · **G5 T** `:146`–`:164` ô Tet (câu chính, `fact`, ví dụ đều Việt Nam), `:375` q3, `:461` q5, `:89` w2 |
| tt/06 Mùa lại về | sửa tại chỗ | Đ · Đ | Đ · Đ | Đ | Đ | Đ · Đ · chưa soi hết | máy 0 · tay: + reflect (`:196`), swallows (`:218`) | `option_and_card` `:342` (`q1_coat`, `q4_coat`), `:363` (`q1_tshirt`, `q4_tshirt`) · G5 T nhẹ `:458` q5 (hint `:463` Tết), `:63` w1 |
| ct/01 Con người cũng là động vật | sửa tại chỗ | Đ · **T nặng `:143`** ("same features form groups", chưa tả "feature") | Đ · Đ | Đ · Đ (ý 2 `:29` có "features") | **T nặng `:427` q4, `:473` q5** ("bú sữa" chỉ ở hint `:432` và giải thích `:481`, không ô Học nào nói; `fact` `:166`, `:188` nói lông, dơi) | Đ · **T `:364`** (hint có/không quyết đáp án; `:432` nêu "baby mammals") · T nhẹ `:386`, `:481` (nhắc lại kết luận) | máy 1 (feature) · đạt | Đ · Đ (ảnh `:170` bàn tay vuốt mèo: bàn tay không là điều ô dạy → designer xem luật 9) |
| ct/02 Bộ phận bên ngoài | sửa tại chỗ | Đ · Đ | Đ · Đ (khuôn song song) | T máy `kp_pic` `:27`, `:29` | **T nặng `:385` q3** (mắt nhìn đường không ô nào nói; `fact` `:184` nói thăng bằng); **T `:364` q2** (mắt, tai trên đầu: bài không có ô đầu); nhẹ `:432` q4 (tai) | Đ · Đ · T nhẹ `:372` q2 (thêm sự kiện, không lý do) | máy 0 · tay: + bone (`:164`), fingertips (`:121`) | T nhẹ `:164` "longest bone" (bên trong, không so sánh, cần `[CẦN KIỂM]`) · `twice_in_run` `:337` (`q1_foot`, `q3_foot`, `q5_foot`) · hình `:128` |
| ct/03 Bộ phận bên trong | sửa tại chỗ nếu (c); dựng lại nếu (a) | Đ · Đ | **T nặng K4** `:142`–`:146` Heart ("cảm tim đập" chỉ ở `examples` `:153`; `fact` chuột là so với con vật khác), `:209`–`:212` Brain (không so sánh) · Đ | **T máy `kp_name` `:28`, `:30`** (ý 2 có heart, lungs, stomach, brain); `kp_pic` | **T nặng `:432` q4** ("food goes down from your mouth" ở `examples` `:196`); **T `:473` q5** (cảm tim đập chỉ ở `examples` `:153`) | Đ · Đ · T nhẹ `:351` | **máy 3** (heart, lungs, brain); `stomach` đã là chữ thường | Đ · ô Heart `:148` dùng hình `blood` (đường máu), không phải hình quả tim → designer · `fact` `:144` giữ cờ số |
| ct/04 Năm giác quan | sửa tại chỗ | Đ · T nhẹ: "sense" chưa ô nào nói (chỉ Ý chính `:27`, Từ vựng `:565`) | Đ · Đ | T máy `kp_pic` `:27`, `:30` | T nhẹ `:405` q3 (cùng lý do "sense") | Đ · Đ · T nhẹ `:392`, `:459` | máy 2 (sense, sour; `sour` ở `examples` `:193` app không đọc) | `fact` `:184` ("Ask a grown-up…") không phải điều thú vị của ô Taste; `fact` `:204` "sweats" |
| ct/05 Nhìn, ngửi và nghe | sửa tại chỗ (nặng) | Đ · T nhẹ "danger" `:182` (tên đứng trước phần tả) | Đ · Đ | T máy `kp_pic` `:32`; **K8 T** `:30` ý 2 có hai tên (senses, danger) | **T nặng `:387` q3 (đèn đỏ), `:472` q5 (còi xe)**: chỉ ở `examples` `:191`–`:195`; nhẹ `:425` q4 | Đ · T nhẹ `:430` q4 ("cooked for too long" gần lộ) · T `:395`, `:432` (nhắc lại kết luận) | máy 2 (danger, siren; `siren` ở `examples` `:193`) · đạt | T `:594` thẻ "thousands of smells" (K16, thêm `[CẦN KIỂM]`); G3: ba câu Quiz, một ô, một giỏ Chơi về an toàn (đã chấp nhận ở SK-049) |
| ct/06 Nếm và sờ | sửa tại chỗ nếu pm duyệt 4 tính từ vị (mục 3); không thì dựng lại | **T `:142`** (máy `lead`; một câu nêu bốn vị, ảnh `:148` chỉ quả chanh) · T nặng K3 cùng chỗ | Đ · Đ | **T nặng `:28`** ý 1 liệt kê ba vị (sour, salty, bitter) | Đ (nhẹ `:472` q4 chuối ngọt chưa dạy) | Đ · Đ · T nhẹ `:365`, `:433`, `:479` | máy 2 (bitter, prickly); **`sour` máy tính ở `ct/04:193` là câu bé không nghe (ô có `fact`) → tay: sour, bitter, prickly, salty = 3–4** | `:167` "biggest fruit" `[CẦN KIỂM]` · Đ |

**Tóm: 12 bài, 1 dựng lại chắc (`tt/02`), 1 phụ thuộc pm (`ct/06`), 1 theo quyết định (a)/(c) (`ct/03`), còn lại sửa tại chỗ.** Lỗi gốc cần sửa theo họ: (1) **câu Quiz dựa vào `examples` mà app không đọc** (`tt/01:448`, `tt/04:461`, `ct/03:432`, `:473`, `ct/05:387`, `:472`; sửa bằng cách đưa ý vào `fact` hay câu chính của đúng ô: mỗi ô có sẵn một chỗ `fact`, nên đổi `fact` "chuyện lạ" thành `fact` mang điều Quiz hỏi, đúng khuôn E1) (2) bài `ct/01`, `ct/02` Quiz hỏi điều chưa dạy ("bú sữa", "mắt nhìn đường", "mắt, tai trên đầu") (3) `ct/03` thiếu so sánh bé cảm được (K4) (4) G5 ở `tt/02`, `tt/05`, `tt/06` (5) K14 `tt/02` (bốn tên mùa trong một bài).

**G5 (`tt`; mỗi ô, thẻ, câu có ví dụ nơi khác hoặc là điều chung)**
- **T:** `tt/02:328` q1 "Which flower blooms at Tet?" và `:482` q5 "It is Tet. Which season is it?" (chỉ Tết); `tt/02:194`–`:196` ô Summer (phượng, sen: cả hai Việt Nam / châu Á); `tt/05` ô Tet `:146`–`:164` (câu chính, `fact` hoa mai, ba ví dụ đều Việt Nam), `:375` q3 (hoa nào ở Tết), `:461` q5 (phượng + Tết, ba lựa chọn Tết, nghỉ hè, tựu trường), `:89` w2 (hoa đào nở mùa hè); `tt/06:458` q5 (hoa đào nở lại; hint `:463` Tết), `:63` w1 (Tết hay nghỉ hè).
- **Đạt, giữ:** `tt/04` mọi ô có "Ho Chi Minh City or northern Australia" (`:137`, `:184`); `tt/02:134` "Hanoi or London", `:126` Úc; `tt/03:156` "Hanoi is cold, but has no snow" cạnh ô Winter chung; `tt/03:171` bàng có `fact` chung `:173`. Thẻ một món Việt Nam được (phượng, hoa sữa, xoài, bánh chưng, đèn ông sao; thẻ cầu vồng chung).
- **Hướng sửa (không bỏ ý Duy chốt):** giữ Tết, mùa mưa-khô, mười hai tháng, thẻ Việt Nam. Câu hỏi hỏi **điều chung** và để món Việt Nam làm hình: q1 `tt/02` "Which flower blooms in spring?" (đào, giữ ba hình), q5 `tt/02` "Peach trees have flowers. Which season is it?", `tt/05` q3 đổi sang "Which one comes near the start of the year?" (Tết, nghỉ hè, tựu trường) và giữ một câu Tết ở ô Tet với `fact` chung ("People in many places celebrate a new year."); ô Summer `tt/02` đổi `fact` thành "Summer days are long." (chung, đã là ý chính 3). `tt/05` ô Tet: câu chính "A new year starts. We celebrate Tet." (hai câu ≤ 8 từ), các ví dụ Việt Nam đứng cạnh một điều chung. Mỗi câu đổi điều hỏi bump `version`.

**K14 đếm tay và cách về ≤ 2 (#5, #6)**
- **Quan hệ với U:** `season` được tính "đã học" ở `noi/06` nếu U giữ nó (kế hoạch U: bỏ `herd`, giữ `season`); #5 dựa vào đó. Nếu U đổi, báo V.
- `tt/01` (weather, clothes → `clothes` vào `explorer-common-words`: 1). `tt/02` (spring, summer, autumn; + buds, winter ở `group`): **bỏ hai tên autumn, winter khỏi `tt/02`**: ô đầu câu chính "A year has four seasons." (không nêu tên; ảnh ghép giữ), `fact` `:174` "Buds keep baby leaves safe and warm." (hết winter), `q3_autumn` `:423` đổi nhãn "yellow leaf" (cùng hình). Còn spring, summer = 2. `tt/03` thành autumn, winter = 2; **bỏ fog** để không thành 3 khi tester tính tay: câu chính `:147` "Winter is cold. Mornings are often grey.", `fact` `:149` "Winter wind feels cold on your face.", q5 `:463` "Red leaves, grey mornings." (ảnh sương mù giữ). `tt/04` 0: bỏ "crops" ở `:199` ("Rice grows well in water."). `tt/05`: bỏ `festival` khỏi Từ vựng (`:569`); Tet, December tính tay = 2. `tt/06`: `fact` `:196` đổi "Light clothes feel cooler in the sun." (bỏ reflect), `:218` "Many birds come back every year." (bỏ swallows).
- `ct/01` 1 đạt. `ct/02` 0 đạt; bỏ bone, đổi fingertips thành fingers. `ct/04` 2 (sense, sour máy); tay 1 vì sour chưa ai nghe. `ct/05` 2 (danger, siren) đạt. `ct/06`: xem mục 3.

**Phản biện bước 0.4 `ct/03`: V chọn (c), kèm điều kiện chặt hơn đề xuất pm**
- **Không chọn (a):** chữ "the part in your head that helps you think" dài 9 từ, vượt K6 ≤ 8 từ một câu; bỏ heart, lungs, brain khỏi nhãn ô, Từ vựng, Chơi (`tray_brain`, `tray_heart`), Quiz (q1, q3, q5) là bỏ nửa mục tiêu bài (gọi tên bộ phận bên trong, Oak Y1 lesson 3; memory "theo Oak đúng nghĩa"). Bài còn lại không còn gì để Chơi "Bên trong" xếp.
- **Không chọn (b):** hình cơ thể trong suốt là sơ đồ, không phải chính bộ phận; trái định nghĩa E1 (gn/08 bỏ hearts, brain), mở (b) thì "tên thấy được" mất ranh giới.
- **(c), cho `ct/03` duy nhất, trần 3 (heart, lungs, brain).** `stomach` đã là chữ thường (`common-words-en.txt:693`), không cần "thêm". Điều kiện để pm ghi lý do nhận: (1) mỗi bộ phận có **hình của chính nó** đang hiện lúc nói tên ở ô Học; (2) **một việc** ≤ 8 từ ở câu chính; (3) **một so sánh bé cảm được** ở `fact` (K4), không để ở `examples`; (4) Ý chính ≤ 1 tên mỗi ý (K8); (5) không thêm thuật ngữ thứ tư (bỏ skull ở `fact` `:212`; blood chỉ ở ô Heart).
- **Mỗi bộ phận (hình · việc · so sánh bé cảm được):**
  | Ô | Hình | Việc (câu chính, giữ) | `fact` bé nghe (đổi) |
  | --- | --- | --- | --- |
  | Inside you | `explore_inside` (bạn nhỏ cơ thể trong suốt) | "Some body parts are inside you." | giữ: "Tummy rumbles are food and air moving." (bé nghe bụng sôi) |
  | Heart | **`explore_heart` mới**: cùng khuôn `explore_food`/`explore_lungs`, tô quả tim; thay `blood` (đường máu, không thấy tim) | "Your heart pumps blood around your body." | "Feel your heart beat with your hand." (7 từ, bé tự sờ; **không** nói "chest" để q5 vẫn DOK 2); bỏ fact chuột và `[CẦN KIỂM]` số nhịp tim |
  | Lungs | `explore_lungs` (đã tô phổi) | "Your lungs help you breathe." | giữ: "Your lungs are spongy, like a kitchen sponge." (so sánh với đồ quen) |
  | Stomach | `explore_food` (đã tô dạ dày) | "Your stomach holds and mixes your food." | "Food goes from your mouth to it." (cho q4); câu q2 dựa vào ô Inside you (`fact` tummy + hình dạ dày ở bụng) |
  | Brain | `explore_head` (đầu có bộ não trong hộp sọ) | "Your brain helps you think." | "Touch your head. Your brain is inside." (bé sờ đầu; bỏ skull) |
  Ý chính: ý 1 "Some parts are hidden inside you." · ý 2 "You can feel your heart beat in your chest." (một tên; "chest" được vì ô Inside you có hình) · ý 3 "Each part inside does its own job." (0 tên). Quiz: q4 dựa trên ô Stomach (câu chính + `fact`), q5 dựa trên ô Inside you và Heart (`> dựa trên ô`), hint q5 giữ trỏ hình. Không bump (chỉ `fact`, hint, ý chính). Ghi `rubric_term_ceiling` còn cảnh báo cho bài này.
- Rủi ro cho pm: nhận (c) ở `ct/03` không là tiền lệ cho bài khác; Discoverer *Hô hấp*, *Não bộ và giác quan* không đổi (số trước: `nao-bo-va-giac-quan` mượn `explore_head`, `q2_brain`, `tray_*` ở `ct/03`; **không đổi khoá được mượn**).

**Phản biện danh sách bước 0.3 (#5, #6) và bộ phận ngoài cơ thể người**
- **#5:** danh sách bản đầu đủ cho máy (dev: tt/01 chỉ còn weather, clothes). Đồng ý `clothes` vào `explorer-common-words`. Các từ chỉ ở `--unbold group` (buds `tt/02:174`, sunshine `tt/01:385`, lanterns `tt/03:135`, petals `tt/05:152`) không cần nạp; chỉ sửa chữ (buds, petals ở `fact`/ví dụ có hình đang hiện thì tester kiểm). Giữ "Không vào": season (nhưng đã học ở `noi/06`), spring, summer, autumn, winter, weather: đồng ý, đây là từ của bài. Tên thêm có hình lúc nói, dev không đếm nên không nạp: rubber boots, conical hat, watering can, quilt, hand fan, wool hat, flame tree, banh chung (nhãn Chơi, có ảnh riêng).
- **#6: không có bộ phận ngoài nào cần vào danh sách** (dev: máy không đếm từ nào; `elbow`, `knee`, `toe`, `finger`, `hair`, `tongue`, `skin`, `hand`, `eye`, `ear`, `nose`, `chest`, `stomach` đều đã trong `common-words-en.txt:673`–`699`). Chữ ngoài danh sách chung và không bị đếm (vì không in đậm): **fingertips `ct/02:121`** (`fact` ô Hands, ảnh `explore_think` có thấy đầu ngón tay) → đổi "fingers"; **cheeks `ct/04:551`, `:553`** (giải thích, `feedback`; không có ảnh má) → đổi "face"; **skull `ct/03:212`** (`fact` ô Brain, bên trong) → bỏ (bảng trên); **bone `ct/02:164`** (bên trong, không hình, K4) → "Your feet carry you all day." ; **tummy** (`ct/03:122`, `:190`, `:390`, `:502`): chữ hằng ngày, lựa chọn q5 có hình riêng `q1_tummy`; đề xuất thêm vào `explorer-common-words` cho yên tâm (máy không cần).
- **ct/06: bốn tính từ vị và cảm giác** sour, salty, bitter, prickly: **V đề nghị pm cho vào `explorer-common-words`** (chữ thường chỉ Explorer). Lý do: `common-words-en.txt` đã coi sweet (`:667`), soft, hard (`:762`–`:763`), smooth (`:867`), loud, quiet là chữ thường; sour, salty, bitter, prickly là anh em của chúng, bé nếm và sờ ngay trên hình (chanh, muối, mướp đắng, mít) lúc nghe tên, không cần giải thích. Số máy hiện 2 (bitter, prickly) thấp hơn số thật vì `sour` bị tính ở `ct/04:193` (câu bé không nghe). Dev ghi bất đồng ("Không đề xuất, giữ tính"): nếu pm giữ tính thì `ct/06` phải **dựng lại**: ô đầu chỉ "sweet and sour", bỏ salty/bitter khỏi Quiz (q2 `:404`, q4 `:472` mướp đắng), Chơi (`tray_salt`), Từ vựng (`bitter`, `prickly`).

**Kế hoạch sửa vòng 1 (sau khi pm chốt bước 0), theo thứ tự**
1. Cả 12 bài: `> Câu hỏi trục:`, `> dựa trên ô`/`> ôn bài`, `> K1–K16 (SK-162, 10/12)`, thay dòng trạng thái; `> [CẦN KIỂM]` mỗi so sánh, số mới. Hai `_topic.md`: ghi tên mới nếu có (tt: bảng Tên gọi, mục Quy ước hình; ct: ghi (c) và `explore_heart`).
2. `tt/02` (dựng lại): đổi thứ tự ô thành Spring → New leaves → Summer → Four seasons (K1 mở bằng cây đào quen, ô cuối nêu "four seasons" không tên); bỏ autumn, winter, bloom (dùng "have flowers"); q1, q5 hỏi chung (bump); `q3_autumn` đổi nhãn; Ý chính 1 ghép ô cuối (ios-dev cập nhật `KeyPointPicturesTests`).
3. `tt/05`, `tt/06`: G5 như trên (`tt/05` q3, q5, w2 bump; `tt/06` q5, w1 bump), bỏ `festival`; `> K16:` cho "twelve".
4. `tt/01`: `fact` ô Sunny `:125` thành "Wet clothes dry fast in the sun." (cho q4; bỏ "hurt your eyes", an toàn) ; ý chính 1, 3 đổi cho ghép đủ hai từ ("Sunny days are bright. Rainy days are wet." · "On cold days, we wear warm clothes."); `explore_sunny` ba lần: đổi ảnh câu q2 (xem designer). `tt/03`: ý 1 "Some leaves turn yellow in autumn." (tên sau); đổi fog như trên. `tt/04`: `fact` ô Dry `:176` thành "Gardens need watering when it is dry." (cho q5; bỏ ếch), `fact` ô Rice `:199` thành "Rice grows well in water."; hint q4 giữ.
5. `ct/01`: `fact` ô People `:188` thành "Human babies drink milk, like kittens." (cho q4, q5; dơi, cá voi không còn ở bé); câu chính `:143` "Animals with the same signs form groups." hoặc tả feature trước ("Birds have feathers. That is a feature."), hint `:364` bỏ "?", `:432`. `ct/02`: `fact` ô Together `:184` thành "Eyes, hands and feet work together." (cho q3); q2 đổi điều hỏi về ô đã dạy (bump 1 → 2); q5 hoặc q3 đổi lựa chọn sai bớt `foot` (bump); bỏ bone, fingertips; ý chính ghép đủ hai từ.
6. `ct/03` theo bảng (c); `ct/04`: `fact` ô Touch `:204` thành "Eyes, ears, nose, tongue, skin: five senses." (7 từ; nêu tên "sense" sau năm ô, K3) ; thay `fact` ô Taste `:184` (lời dặn an toàn, không phải điều thú vị về lưỡi) bằng "Your tongue helps you eat and talk." (lời dặn người lớn đã nằm ở `examples` `:195` và ô Ask first của `ct/06`); cheeks → face. `ct/05`: đưa ba ý an toàn vào `fact` của đúng ô: ô See "A red light means stop.", ô Smell "A burning smell means danger.", ô Hear "A siren means move out of the way." (thay ba `fact` "chuyện lạ" bee, dog, two ears); ô Keep safe giữ làm câu tổng; ý chính 2 một tên; thẻ `:594` bỏ "thousands" ("Your nose knows many smells."). `ct/06`: theo quyết định mục 3 (`fact` ô Tastes `:144` "Tiny bumps help your tongue taste." giữ); ý chính 1 "Your tongue tastes sweet and sour." nếu dựng lại; nếu sửa tại chỗ thì ý chính 1 "Your tongue tastes four things." hoặc tương đương (một tên), câu chính ô đầu tách mỗi vị một câu ngắn ghép ảnh chanh ("Lime tastes sour.").
7. Bump `version` dự kiến (đếm bằng grep sau): `tt/02` q1, q5; `tt/05` q3, q5, w2; `tt/06` q5, w1; `ct/02` q2 và một câu bỏ `foot` (q3 hoặc q5). Mọi bài khác chỉ chữ (`fact`, hint, giải thích, ý chính), không bump.
8. Bỏ khoá, từ: `q3_autumn` đổi nhãn (giữ khoá); `blood` hết dùng ở ô Heart `ct/03` (grep `blood` cả `discoverer/ho-hap` mượn: không đổi khoá gốc; `explore_heart` là khoá mới); bỏ `festival` (grep brief "Dùng lại hình" và nhóm tuổi); `explorer-common-words`: `clothes`, (đề nghị) `sour`, `salty`, `bitter`, `prickly`, `tummy`.
- **`[CẦN KIỂM]` mới dự kiến:** gần như không (`ct/03` bỏ số nhịp tim chuột nên **giảm** một cờ); giữ cờ cũ ở `tt`, `ct/05` thẻ "smells" nếu giữ chữ "many". Không số liệu mới.

**Việc dự kiến cho designer** (tất cả nằm trong mục chờ pm chốt)
- **Mới:** `ct/03` `explore_heart` (khuôn thân người của `explore_food`, tô quả tim, không đường máu; bản vuông ô Học + thẻ từ 2:1; khoá mới, không đụng khoá bị mượn `blood` ở `ho-hap`).
- **Đổi / chọn khung:** `tt/01` `explore_sunny` hiện ba lần (`:381` q2, q3, q4): đổi ảnh câu q2 (hình cái mũ che nắng hay ảnh khác, chưa phải `explore_sunny`) hoặc báo V đổi lựa chọn q4; `tt/03:67`, `:77` (`w1_flame`, `q1_flame`, `q4_flame`, `w1_peach`, `q4_peach`): thẻ `q4_*` ảnh dọc riêng cho thẻ xếp thứ tự (hai ảnh mới: phượng, đào); `tt/03:90` `q4_yellow` bớt một chỗ; `tt/02:347` (`q1_flame`, `q5_summer`, q6) bớt một; `tt/05:345` (`q1_banh_chung`, `q4_tet`, `q5_tet`) bớt một (V đổi lựa chọn q5 theo hướng chung, thêm ảnh khác nếu cần); `tt/06:342`, `:363` (`q4_coat`, `q4_tshirt`): hai ảnh dọc khác ảnh `q1_coat`, `q1_tshirt` (hoặc V đổi q1 sang `q1_hat`); `ct/02:337` `foot` ba lần: V bỏ một chỗ.
- **Kiểm ảnh theo luật 9 (có thể báo ngay):** `ct/01` ô Mammals `:170` bàn tay vuốt mèo (bàn tay không là điều ô dạy; chủ thể là con mèo); ô People `:192` bạn nhỏ nhìn từ phía sau (đúng ngoại lệ, không mặt); `ct/03` `explore_head` (đầu bạn nhỏ nhìn nghiêng: không nét mặt rõ).
- **Không ảnh mới:** `tt/02` (đổi thứ tự ô, giữ hình), `tt/04`, `ct/04`, `ct/05`, `ct/06` (nếu bốn tính từ vào chữ thường). Không bỏ khoá nào bị chủ đề khác mượn (dev: `tt/thoi-tiet-hom-nay` `explore_cloudy`, `explore_cold`, `explore_sunny`, `tray_tshirt`, `rainbow_card`; `tt/mua-xuan` `explore_summer`, `tray_lotus`, `tray_cicada`, `q1_flame`; `ct/nem-va-so` `tray_green_mango`, `explore_feel`; `ct/nam-giac-quan` `tray_lime`, `explore_see`, `tray_rooster`; `ct/nhin-ngui` `q1_rainbow`): V chỉ đổi chữ, không đổi nội dung ảnh các khoá này.
- **Việc cho ios-dev:** `KeyPointPicturesTests` dòng `tt/01`, `tt/02`, `tt/03`, `ct/02`, `ct/03`, `ct/04`, `ct/05` (ý chính đổi hay ô đổi thứ tự).

**Câu hỏi cho pm:** (1) `ct/03`: nhận (c) với năm điều kiện trên? (2) `ct/06`: cho sour, salty, bitter, prickly vào `explorer-common-words` (dev không đồng ý), hay dựng lại? (3) `tt/02`: dựng lại, đổi thứ tự ô và bỏ tên autumn, winter (kéo theo `tt/03` thành 2)? (4) G5 `tt/05` ô Tet: sửa theo hướng "câu hỏi chung, món Việt Nam làm hình" có đủ với ý Duy chốt không? (5) `ct/05`: thay ba `fact` "chuyện lạ" bằng ba ý an toàn: pm đồng ý, hay giữ `fact` và dựng lại Quiz? (→ U) `season` giữ ở `noi/06`. (→ dev) in lại K14 `ct/04`, `ct/06` khi tính cả `examples` mà app không đọc (số thật thấp/cao hơn máy ở `sour`, `siren`); `rubric_lead_sentence` `tt/02:124`, `ct/06:142` sẽ hết khi sửa.

### tester review diff D0 (10/12)
**Kết luận: ĐẠT** (0 lỗi chặn, 0 lỗi, 3 góp ý). Review `git diff HEAD -- tools/content-cli` (5 file), HEAD `cf528f2`, không sửa code, không simulator.

**(1) Danh sách từ: đạt.**
- `explorer-picture-names-en.txt`: so `git diff -U0` với danh sách duyệt (bản đầu 22 + addendum 17) = **39/39 trùng, `diff` rỗng**, không từ thừa/thiếu, không trùng dòng. `explorer-common-words-en.txt`: chỉ thêm `ice` (dòng 25; không có ở `common-words-en.txt` hay `non-concept-words-en.txt`).
- 20 từ "Không vào" (rainforest … brain): không có ở `picture-names`, `explorer-common` hay `non-concept`. Ghi: `stomach` có sẵn ở `common-words-en.txt:693` từ trước (không thuộc diff; dev đã nêu ở mục `co-the-cua-em/03`).
- `git diff --stat`: `non-concept-words-en.txt`, `common-words-en.txt`, `same-root-en.txt` **không đổi** → không từ nào vào danh sách chung.

**(2) D0.2 `definitionShape` (`src/validate/rubric.ts:110-111`): đạt, có 2 chỗ bắt rộng (góp ý).** Thử tay 18 câu:
- Báo đúng: "The desert is where camels live.", "A swamp is the place where the water stays.", "Swamps are where frogs live.", "Snow is the place where polar bears walk.".
- Không báo đúng: "Camels live where it is dry.", "Where is the kitten? It is here.", "Is it where the bear lives?", "The sun is hot where we play.", "It is cold where penguins live.", "We see sand. Is this where camels live?".
- Báo có thể thừa (cảnh bé thấy, không phải định nghĩa): "Here is the place where we play." · "This is where I sleep." · "Look, here is where we start." · "Frogs are where? Here." (regex `is|are` + `where` không kiểm chủ ngữ). Đã là cách `is a/an` bắt sẵn, hiếm ở câu đầu ô đầu Explorer; hậu quả là cảnh báo K1 thừa, người sửa xem được. Bỏ sót: viết tắt "It's where I live." (không `is`). Không chặn.
- Fixture `test/rubric.test.ts:139-153`: 3 ca trượt + 3 ca đạt ở mức hàm, 4 ca end-to-end K1 Explorer (2 trượt, 2 đạt): có nghĩa, ca đạt đúng là câu gần giống nhất ("live where", "Where is"). Chạy: `validate content` toàn kho `rubric_lead_sentence` = 16 dòng ở cả HEAD và bản mới (cùng số, khớp dev "không đổi số").

**(3) Tự chạy.**
- `npm --prefix tools/content-cli run --silent typecheck`: exit 0, sạch.
- `node --test test/terms.test.ts test/rubric.test.ts test/measure-explorer.test.ts`: **107 test, 107 xanh, 0 đỏ** (khớp dev 40+61+6). Không chạy `npm test` đủ (3 đỏ `audio-opus` đã có từ trước theo dev; ngoài phạm vi diff): **chưa kiểm**.
- `terms content/explorer/{noi-song-tren-trai-dat,thoi-tiet-va-cac-mua,co-the-cua-em} --group explorer`: 20 bài, **4 vượt trần: noi/03 = 3, noi/06 = 3, tt/02 = 3, ct/03 = 3**; các bài còn lại khớp bảng dev (vd noi/02 = 1, noi/04 = 2, tt/01 = 2, ct/04 = 2, ct/05 = 2, ct/06 = 2).
- So HEAD bằng `git worktree` tạm của HEAD (đã xoá; symlink `node_modules`): `terms --group {discoverer,scientist} --unbold {topic,group} --json` **trùng từng byte 4/4** (sau chuẩn hoá đường dẫn). Explorer đổi đúng như dự kiến: `--unbold group` chỉ đổi noi 01–07, tt 01–02 (cả lô E2) và `nui-song-va-bien/06` (3 → 2, giảm); không bài ngoài lô nào tăng. Ví dụ noi/01 7 → 0, tt/02 5 → 4.

**Góp ý (không chặn A1)**
1. `test/terms.test.ts:481-487`: test D0.1 chỉ kiểm 22 từ bản đầu + 20 "không vào"; **17 từ addendum và `ice` ở `explorer-common-words-en.txt` không có assertion**, và không có ca "từ mới không có ở danh sách chung" (Discoverer vẫn đếm). Đề xuất thêm 1 ca; hiện bằng chứng chỉ là tay (đối chiếu trên) và 19 test sẵn có của SK-161 ở danh sách Explorer-only.
2. `rubric.ts:110-111`: nếu muốn bớt cảnh báo thừa, chỉ nhận "is/are (the place) where" khi chủ ngữ không phải "here/this/it"; hoặc để nguyên và coi là cảnh báo mềm.
3. Dev ghi 22 từ bản đầu nhưng diff có 22 + 17 = 39 từ; số khớp, chỉ nhắc để pm ghi 39 khi đối chiếu.

### phiên chính chốt bước 0 (10/12)
(Thay pm; sau khi đọc U, V, dev số trước + D0, tester review diff D0 ĐẠT.)
- **0.4 `co-the-cua-em/03`: chọn (c)** — nhận K14 = 3 (heart, lungs, brain) ở mức bài, đúng 5 điều kiện của V (hình riêng từng bộ phận lúc nói tên; một việc ≤ 8 từ ở câu chính; một so sánh bé cảm được ở `fact`; Ý chính ≤ 1 tên mỗi ý; không thuật ngữ thứ tư — bỏ skull, blood chỉ ở ô Heart). Lý do: Oak Y1 *Body parts on the inside*, bỏ là bỏ nửa mục tiêu; ngoại lệ chủ đề cơ thể người đã có ở TEMPLATE. `rubric_term_ceiling` còn cảnh báo ở bài này, nhận. Designer: hình mới `explore_heart`.
- **Từ (0.3 bổ sung):** `sour`, `salty`, `bitter`, `prickly`, `clothes`, `tummy` vào `explorer-common-words-en.txt` (phiên chính đã nạp; lý do ở dòng đầu file). Điều kiện: bốn tính từ vị/xúc giác nói khi hình vật đang hiện. `ct/06` không phải dựng lại vì lý do này. Giữ tính: treetop, siren, feature, festival, danger, sense, huddle, herd, oasis, coral reef.
- **U:** (b) `noi/06` đổi `herd` → "group" (ô, Ý chính 3, q3, Từ vựng, `noi/07` w1), giữ `season` — dựng lại; (c) `noi/05` q4 đổi ba thẻ, bump, `[CẦN KIỂM]`; (d) `noi/07` q4: KHÔNG miễn K10 — ghi nhiều dòng `> ôn bài <slug>, ô <nhãn>`; (e) `noi/08` ô Cold: sửa chữ khớp hình (bài học L6 E1), chỉ đổi ảnh nếu có ảnh sẵn hợp; (f) thẻ voi giỏ "Eats leaves" `noi/06`: thay bằng thẻ ăn lá rõ ràng (hoặc chuyển giỏ), không để thẻ hai nghĩa; khoá bỏ thì grep cả nhóm và brief. `noi/03` K14 = 3 (rainforest, treetop, ocean): đưa về ≤ 2 (vd. "the tops of the trees"). Bỏ khối Từ vựng `deep_sea` không cần (máy không đếm). `ice` đã vào danh sách thường Explorer.
- **V:** (3) `tt/02` dựng lại theo kế hoạch (bỏ autumn, winter, bloom; ô đầu "A year has four seasons." — `season` đã gặp ở `noi/06`); (4) `tt/05` ô Tet: câu chung về năm mới/lễ hội có ví dụ nơi khác cạnh Tết, món Việt Nam làm hình — đủ G5, không bỏ ý Duy chốt SK-050; câu hỏi chỉ Tết đổi sang hỏi điều chung, bump; (5) `ct/05`: thay `fact` để mang đúng điều Quiz hỏi, viết như điều giác quan nhận ra (không giọng răn dạy an toàn — G1 "không bài an toàn"); câu Quiz nào là luật an toàn thì đổi sang điều giác quan, bump. Đổi chữ fingertips → fingers, cheeks → face, bỏ skull, bone: nhận.
- `content/TEMPLATE.md` T1–T5: nhận; ô `explanation_wrong` Explorer không thêm luật; tiêu đề mục "Lời đọc ở `## Học`" chưa nhắc Explorer: nợ nhẹ, không làm lô này.
- Góp ý tester D0 (assertion 17 từ bổ sung + `ice` + 6 từ mới; `definitionShape` bỏ chủ ngữ here/this/it): dev làm ở pha A1.
- **Kế:** U, V sửa vòng 1 ngay (chạy song song; gửi designer sớm danh sách ảnh); dev A1 đo sau vòng 1.

### designer sớm (10/12)
- **Hình ô Heart `co-the-cua-em/03` xong:** khoá `learn.explore.explore_heart` (khoá có sẵn trong md và JSON, chỉ đổi file ảnh; `blood` ở `ho-hap` không đụng). Hình giấy cắt SVG style E tự vẽ, JPEG 1024×768 (cùng khung `explore_food`): `content/images/own/co-the-cua-em/body-heart.jpg`. Nguồn: `design/illustrations/explorer-e1/co-the-cua-em.mjs`, SVG `design/illustrations/explorer-e1/svg/co-the-cua-em.explore_heart.svg`.
- Nội dung hình: thân trên nhìn thẳng, đầu là mảnh giấy trơn có tóc, **không mặt** (khác `explore_food` cũ vẽ mắt mũi miệng; luật 9 ngoại lệ cơ thể người), không vết thương, không đường máu, không chữ, không mũi tên, không viền. Hai lá phổi nhạt, quả tim đỏ son ở giữa ngực hơi lệch về bên trái của bé, vài mạch ngắn phía trên. Bé thấy được chỗ của tim.
- JSON `content/images/explorer/co-the-cua-em/bo-phan-ben-trong-co-the.json`: mục `learn.explore.explore_heart` trỏ `body-heart.jpg`, `title` "A body drawing with the heart coloured red". **Cần content-editor V** sửa trong md: `image.brief` ô Heart (hiện "Dùng lại hình `blood`...") thành brief hình vẽ mới, `image.alt.en/vi` (hiện "...các đường máu chạy tới tay chân") thành "A body drawing with the heart coloured red" / "Hình vẽ cơ thể, quả tim tô đỏ ở giữa ngực"; bỏ ghi chú "Luật 7: ảnh đường máu".
- Chưa làm: bản 2:1 cho thẻ từ (`vocab.heart` hiện vẫn là hình quả tim riêng `heart.2x1.jpg`, đúng mục đích "tên thấy được"; nếu V muốn thẻ từ dùng hình thân người thì báo, designer cắt 2:1).
- `images check content/images/explorer/co-the-cua-em`: `6 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 11 (places_in_lesson 10, option_and_card 0, twice_in_run 1)`. Không có mục mới liên quan Heart.
- (V đã đổi `image.brief`, `alt` ô Heart `ct/03` sang hình mới, 10/12.)
- Chỉnh quả tim theo phiên chính (10/12): tim một khối tròn hơi nghiêng, đáy nhọn mềm, to hơn ~20 %, bỏ mảng sáng ở giữa, hai mạch rời thay bằng một cung động mạch nối liền đỉnh tim (cùng đỏ đậm); xuất lại `body-heart.jpg`, xem lại, `images check` vẫn `lệch khung 0 · image_small 0 · image_reused 11`.

### content-editor V vòng 1 (10/12) — DỞ DANG, cần người làm tiếp
V hết ngân sách giữa chừng; chỉ có Read/Edit, không chạy máy. Đây là trạng thái thật của 12 bài (nháp AI, chưa duyệt). **Mỗi dòng `> dựa trên`/`> ôn bài` đặt ngay trước `prompt.en` của câu** (cùng khối câu).

**Đã làm**
- Đổi `fact` (EN + VI, để câu Quiz dựa vào chữ bé nghe): `tt/01` ô Sunny "Wet clothes dry fast in the sun." (cho q4; bỏ lời dặn mắt); `tt/03` ô Winter câu chính "…Mornings are often grey." + `fact` "Winter wind feels cold on your face." (bỏ fog); `tt/04` ô Dry "Gardens need watering when it is dry." (cho q5; bỏ ếch); `tt/06` ô Clothes "Light clothes feel cooler in the sun." (bỏ reflect, có `> [CẦN KIỂM]`); `ct/01` ô Groups câu chính "…same signs form groups." + `fact` "Feathers are a feature of birds."; `ct/02` ô Together "Eyes, hands and feet work together." (cho q3); `ct/03` ô Heart "Feel your heart beat with your hand." (bỏ chuột, bỏ cờ số nhịp tim), hình ô Heart đổi sang `explore_heart` (brief, alt mới); `ct/04` ô Touch "Eyes, ears, nose, tongue, skin: five senses."; `ct/05` ô See "A red light means stop."; `ct/06` ô Tastes "Lime tastes sour. Sugar tastes sweet."
- Thêm `> ôn bài <slug>, ô <nhãn>` cho **câu Khởi động đầu (w1) của cả 12 bài**.

**Chưa làm (việc còn lại, đúng kế hoạch mục V đọc)**
1. `> dựa trên ô …`/`> ôn bài …` cho **mọi câu còn lại** (w2, w3, q1–q6 của 12 bài; máy `rubric_basis_missing` vẫn ~86). Ô nên trỏ theo mục K10 của lưới V.
2. `> Câu hỏi trục:` dưới `## Học` và `> K1–K16 (SK-162, 10/12): …` dưới `## Ý chính` cả 12 bài (dòng K1, K3 nằm trong khối ô đầu); thay dòng "nháp do AI soạn" ở đầu file (cả 12 bài còn nguyên).
3. `tt/02` (dựng lại): V quyết **không đổi thứ tự ô** (khối dài, ngân sách), chỉ: câu chính ô Four seasons "A year has four seasons." + `fact` "Some places have only two seasons." (bỏ autumn, winter, Úc); `fact` ô New leaves bỏ winter; `fact` ô Summer "Summer days are long." và q2 đổi theo (bump 1 → 2); q1 "Which flower blooms in spring?", q5 "Peach trees have flowers. Which season is it?" (bump); nhãn `q3_autumn` → "yellow leaf". Dòng `> K1, K3:` cho ô đầu. **Chưa sửa gì ở `tt/02` ngoài `> ôn bài` w1.**
4. `tt/05`: ô Tet câu chính "A new year starts. We call it Tet." (VI "Năm mới bắt đầu. Mình gọi là Tết."), giữ `fact` hoa mai; q3, q5, w2 đổi theo G5 (bump); bỏ `festival` ở Từ vựng; `> K16:` cho "twelve". `tt/06` q5, w1 (bump). `ct/02` q2 + bỏ một `foot` ở q3 hoặc q5 (bump); bỏ bone (`:164`), fingertips (`:121`); `ct/03` `fact` ô Stomach "Food goes from your mouth to it.", ô Brain "Touch your head. Your brain is inside.", ý chính 1–3 theo bảng V; `ct/04` `fact` ô Taste `:184`, cheeks → face; `ct/05` `fact` ô Smell "A burning smell means danger.", ô Hear "A siren means move out of the way.", thẻ "many smells", hint q4; `ct/06` ý chính; `ct/01` hint `:364`, `:432`, giải thích `:481`; `tt/04` `fact` Rice `:199` bỏ "crops"; `tt/01` ý chính 1, 3; `tt/03` ý 1, q5 prompt "Red leaves, grey mornings."
5. Hai `_topic.md` (ghi (c), `explore_heart`, tên mới).
- **`version`:** chưa bump câu nào (chưa đổi câu hỏi). **Bump dự kiến** như mục V đọc.
- **Clip cần sinh lại (EN + VI):** các `fact`/câu chính đã đổi ở danh sách "Đã làm".
- **`[CẦN KIỂM]` mới:** `tt/06` ô Clothes (vải sáng màu mát hơn).
- **Việc designer:** ngoài `explore_heart` (xong), đúng danh sách mục V đọc (ảnh lặp `tt/01:381`, `tt/03:67`, `:77`, `:90`, `tt/02:347`, `tt/05:345`, `tt/06:342`, `:363`, `ct/02:337`).
- Cảnh báo cho người làm tiếp: các ghi chú `>` dài cũ dưới những `fact` đã đổi (nguồn bee, Úc, chuột, bàn tay…) giờ lỗi thời; nên xoá hoặc ghi "đã bỏ".

### content-editor V2 vòng 1 #6 (10/12)
Làm nốt vòng 1 cho `co-the-cua-em` 01–06 + `_topic.md` (nháp AI, chưa duyệt, tự soát chưa chạy máy; V2 không có công cụ chạy lệnh). Mọi bài: thay dòng trạng thái, `> Câu hỏi trục:`, `> dựa trên`/`> ôn bài` cho **mọi** câu w2, w3, q1–q6, dòng `> K1–K16 (SK-162, 10/12)` dưới Ý chính, ghi chú `fact` cũ đánh "[Đã bỏ]".
- **Bài đổi chữ:** `ct/03` (ý chính 1–3 theo (c); `fact` Stomach "Food goes from your mouth to it.", Brain "Touch your head. Your brain is inside."; bỏ skull ở `fact` và q6 `feedback_true`; bỏ `skull` khỏi danh sách từ dev; q4, q5 nay dựa `fact`). `ct/02` (`fact` Hands "each finger", Legs "Your feet carry you all day."). `ct/01` (`fact` Groups "Only birds have feathers today." bỏ `feature`; hint q2, q4; giải thích q3, q5 K13). `ct/04` (`fact` Taste "Your tongue helps you eat and talk."; cheeks → face ở q6 và `examples`; hint w1 hết "skull"). `ct/05` (`fact` See, Smell, Hear; Ý chính 2 "Your senses can warn us."; hint q4; thẻ Nose "many smells"). `ct/06` (Ý chính 1 "Your tongue tastes sweet and sour."). `_topic.md` mục "Cập nhật SK-162".
- **Câu bump `version` 1 → 2:** `ct/02` q2 (hỏi ngón cái chạm từng ngón; hết "mắt, tai trên đầu" vì bài không có ô đầu), `ct/02` q5 (lựa chọn `q5_foot` → `q5_eye`), `ct/05` q3 (đèn đỏ/xanh → "Which mango is ripe?"; lựa chọn `q3_green` xoài xanh, `q3_ripe` xoài vàng; theo G1). Không bump nơi khác (chỉ `fact`, hint, giải thích, ý chính). Chưa so `git show HEAD:` từng file (không có Bash): V2 đối chiếu `version: 1` trong file hiện tại; **tester/dev chạy lại**.
- **`[CẦN KIỂM]` mới:** `ct/05` q3 (xoài chín thường vàng, xoài xanh chưa chín; vài giống chín vẫn xanh). Gỡ: `ct/03` cờ tim chuột (đánh "Đã bỏ"), `ct/05` cờ chó, thẻ Nose "hàng nghìn".
- **Việc designer:** (1) `ct/02` q2 hình `tray_finger` (câu `true_false` khung 4:3; mục chọn `q2` `same_as` `tray_finger`); lựa chọn `q5.q5_foot` → `q5.q5_eye` `same_as` `w1_eye`. (2) `ct/05` q3: `q3_green` đổi sang `tray_green_mango` (của `ct/06`), `q3_ripe` ảnh xoài chín vàng **khác** `explore_join` (ảnh này đã ở ô See, giỏ Safe, q1); ảnh đèn đỏ, đèn xanh hết dùng. (3) Không đổi nội dung khoá bị mượn (`q4_ear` của `ct/02` giữ). Các việc ảnh lặp V đã liệt kê ở mục V đọc cho `ct/02:337` còn lại `q1_foot`, `q3_foot` (hai lần, đạt).
- **Clip cần sinh lại (EN + VI):** `ct/03` ý chính, `fact` Stomach, Brain, q6 `feedback_true`; `ct/02` `fact` Hands, Legs, q2 (cả prompt, hint, giải thích, feedback), q5 `q5_eye` feedback; `ct/01` `fact` Groups, hint q2, q4, giải thích q3, q5; `ct/04` `fact` Taste, hint w1, q6 giải thích sai và `feedback_true`; `ct/05` `fact` See, Smell, Hear, ý chính 2, hint q4, q3 (cả prompt, hint, giải thích, hai nhãn, hai feedback), thẻ Nose; `ct/06` ý chính 1. Cộng với các `fact` V đã đổi ở bài này (heart, ct/01 ô Groups cũ, ct/02, ct/04 Touch, ct/05 See, ct/06 Tastes).
- **Dev:** `KeyPointPicturesTests` dòng `ct/03` (ý chính đổi), `ct/05` (ý 2); `images` đổi khoá `q5.q5_foot` → `q5.q5_eye` (`ct/02`), `q3` của `ct/05`. `images check`, `terms`, `validate` chạy lại sau vòng 1.
- **V2 bổ sung sau designer vòng 1 (11/12):** `ct/01` `explore_mammals` (ô Mammals và từ `mammal`): brief, `alt.en`, `alt.vi` đổi thành "xoa đầu" / "A hand petting a cat's head". `ct/02` q2 (`tray_finger`) khớp; `q5_eye` brief trỏ `q3_eye` cùng bài. `ct/05` `q3_green` brief ghi crop 17:10 của `tray_green_mango`; `q3_ripe` brief và `alt` đổi thành hai quả xoài vàng chín trên nền trắng (Alphonso, CC BY 2.0). Chỉ đổi brief/alt, không đổi chữ bé nghe, không bump thêm.
- **Còn nợ / cần pm:** (a) `ct/05` vẫn là bài an toàn (ô Keep safe, Chơi giỏ Danger/Safe, thẻ "Red light", q4–q6, ý chính 3): chỉ bỏ phần giao thông ở ô See và q3; pm quyết có bỏ nốt theo G1 không (SK-049 và PM 26/11 từng giữ). (b) `ct/04` ô Taste bỏ lời dặn người lớn khỏi `fact`: lệch Luật 5, Quyết định 22; lời dặn còn ở `examples` (app không đọc) và ô Ask first bài 6. (c) `ct/02` q4 (tai) và `ct/04` q5 (chỗ mắt, mũi, lưỡi trên đầu) không ô nào dạy chỗ, bé dựa hình thẻ và gợi ý (ghi ở `> dựa trên`). (d) `kp_pic` `ct/02` ý 1, 3 và `ct/04` ý 1, 3 chưa ghép thêm từ (chờ số dev A1). (e) `ct/05` ô See câu chính 9 từ (K6 ≤ 8, nợ nhẹ). (f) `ct/01` ô Mammals ảnh bàn tay vuốt mèo (luật 9) chưa kiểm, giữ cho designer. (g) Ghi chú hoạ sĩ, bảng dài trong `_topic.md` và vài ghi chú `>` ở `ct/03`, `ct/05` còn nhắc chữ cũ (đã đánh dấu "đã cũ" ở chỗ chính).

### content-editor V1 vòng 1 #5 (10/12)
Làm nốt vòng 1 `thoi-tiet-va-cac-mua` 01–06 + `_topic.md` (nháp AI, chưa duyệt; không có công cụ chạy lệnh, tự soát bằng grep). Mọi bài: dòng trạng thái thay bằng ghi chú lô, `> Câu hỏi trục:` dưới `## Học`, `> K1–K16 (SK-162, 10/12): …` dưới `## Ý chính`, mỗi câu w/q đúng một dòng `> dựa trên ô …` / `> ôn bài …` (grep: số `^### (w|q)` = số dòng `^> (dựa trên ô|ôn bài) ` = 8, 8, 8, 8, 8, 9 cho bài 01–06), ghi chú `fact` cũ đã đánh "đã bỏ".
- **Bài đổi:** `tt/02` DỰNG LẠI (không đổi thứ tự ô, xem Quyết định bên dưới): ô đầu "A year has four seasons." + `fact` "Some places have only two seasons."; Ý chính 2 "…Many trees have flowers."; ô Spring "Peach trees have flowers in spring, at Tet." + `fact` ong rút còn "Bees visit the flowers in spring."; `fact` New leaves "Buds keep baby leaves safe and warm."; ô Summer "Flame trees have red flowers in hot summer." + `fact` "Summer days are long."; q3 giải thích bỏ tên bốn mùa, nhãn `q3_autumn` → "yellow leaf"; q5 nhãn `q5_winter` → "cold season"; bỏ "bloom" khắp chữ bé nghe (q6 "Only spring has flowers."). `tt/05`: ô Tet "A new year starts. We call it Tet." + `fact` "People in many places celebrate a new year."; w2, q3, q5 đổi; bỏ từ `festival` (K14 Tet, December). `tt/06`: w1, q5; `fact` Again and again "Many birds come back every year." (bỏ swallows). `tt/04`: `fact` Rice "Rice grows well in water." `tt/01`: ý chính 1 "Sunny days are bright. Rainy days are wet.", ý 3 "On cold days, we wear warm clothes." `tt/03`: ý 1 "Some leaves turn yellow in autumn.", q5 prompt "Red leaves, grey mornings.", feedback w1 bỏ Tết. `_topic.md`: mục "Soi Explorer lô E2".
- **Câu bump `version` 1 → 2 (8):** `tt/02` q1 (hoa nào mùa xuân, hết "Tết"), q2 (lotus → "Summer days are long.", ảnh đổi), q5 ("Peach trees have flowers. Which season?", nhãn winter → "cold season"); `tt/05` w2 (đổi hẳn sang "Many trees grow new leaves in spring.", đáp án Đúng, ảnh `explore_buds`), q3 ("Which one celebrates a new year?", ba lựa chọn là ba dịp), q5 (lựa chọn Tết → "cold days", bỏ "bloom"); `tt/06` w1 ("Which one celebrates a new year?"), q5 (bỏ "bloom", hint Tết). Mỗi câu có dòng lý do. Chưa so `git show HEAD:` từng file (không có Bash): tester/dev đếm lại bằng grep (kỳ vọng 8 khối bump trong #5).
- **Quyết định V1 cần pm nhận:** (1) `tt/02` KHÔNG đổi thứ tự ô (kế hoạch ghi "nếu cần"): ô đầu mới không nêu tên mùa nên K1, K3 đạt mà không dời ô; dời ô sẽ động `KeyPointPicturesTests` và brief. (2) `tt/05` q3 dùng ba lựa chọn Tết (ảnh hoa mai của ô Tet), nghỉ hè (xô xẻng), khai giảng (cặp sách); `q5_tet` (bánh chưng) thay bằng `q5_cold` (áo khoác) để `twice_in_run` bánh chưng còn hai chỗ. (3) Ô Tet vẫn giữ chữ "Tet" ở câu chính (ý Duy chốt SK-050) cạnh điều chung "many places".
- **`[CẦN KIỂM]` mới:** không có số liệu hay so sánh mới. Đã vô hiệu (ghi "đã bỏ") các cờ cũ: `tt/01` mắt/nhìn Mặt Trời, `tt/02` Úc/nửa cầu, `tt/05` hoa mai năm cánh + q3 mua mai, `tt/06` én, q5 Tết. Giữ `tt/06` cờ "Light clothes feel cooler" (V cũ), cờ `tt/05` "Tháng Hai" và "twelve" (có `> K16:` miễn).
- **Việc designer (cập nhật file chọn ảnh `content/images/explorer/thoi-tiet-va-cac-mua/`):** `tt/05`: bỏ khoá `q3.q3_lotus`, `q3.q3_flame`, `q5.q5_tet`, `vocab.festival`; thêm `q3.q3_holiday` (same_as `q1_bucket`), `q3.q3_tet` (thay `q3_mai`, same_as `explore_tet`), `q3.q3_school` (same_as `explore_school`), `q5.q5_cold` (same_as `explore_cold` bài 1); w2 ảnh đổi sang `explore_buds` (bài 2; kiểm `places_in_lesson`). `tt/02`: q2 dùng `tray_summer` (bãi biển giỏ hè) thay ao làng; `q3_autumn` đổi nhãn, giữ khoá và ảnh; thẻ `q5_winter` đổi nhãn "cold season", giữ ảnh. Ảnh lặp còn lại (`tt/01:381`, `tt/03:67`, `:77`, `:90`, `tt/06:342`, `:363`) chưa làm: designer đổi theo danh sách mục V đọc. `alt`: không đổi alt nào; riêng `explore_tet` alt "Yellow blossoms on a branch" giữ (không có chữ Tet).
- **Clip cần sinh lại (EN + VI):** `tt/02` ý chính 2, ô Four seasons (câu chính, `fact`), Spring (câu chính, `fact`), New leaves `fact`, Summer (câu chính, `fact`), tray_flame/tray_peach feedback, q1–q3, q5, q6 (prompt, hint, giải thích, feedback, nhãn mới), thẻ `flame_tree_card` tag; `tt/05` ô Tet (câu chính, `fact`), w2 trọn câu, q3 trọn câu (prompt, hint, giải thích, ba lựa chọn và feedback), q5 prompt, giải thích, nhãn `q5_cold`; `tt/06` w1 trọn câu, ô Again and again `fact`, q5 prompt, hint, giải thích; `tt/01` ý chính 1, 3; `tt/03` ý chính 1, q5 prompt và giải thích, w1 feedback.
- **Dev/ios-dev:** `KeyPointPicturesTests` dòng `tt/01` (ý 1, 3), `tt/02` (ý 2), `tt/03` (ý 1); `terms`, `validate --key-points`, `measure-explorer` chạy lại (mong: `tt/02` K14 = 2, `tt/03` = 2, `tt/05` = 2, `tt/06` = 0, `tt/01` = 1). Chữ EN `tt/05` ô Tet bảy + tám = mười lăm từ (sát trần 15).
- **Còn nợ / pm:** (a) `tt/02` Chơi giỏ Summer: thẻ hoa sen mất căn cứ ở ô Summer (bài không còn nói sen); thẻ vẫn có `feedback` và `w2` ôn ao; pm quyết giữ hay thay thẻ. (b) `tt/03` w1 và vài `feedback` còn chữ "bloom" (từ thường, có hình, không phải K14). (c) `tt/01` q1 (áo mưa) chưa có chữ ở ô Rainy, `tt/04` q4 (vũng nước) ở `examples`: nợ K10 nhẹ, chưa sửa. (d) `tt/06` ô Four seasons `fact` "colder than a freezer" còn số liệu cũ (đã cờ), giữ.

### phiên chính sau V2 vòng 1 (10/12)
- **`ct/05` phần an toàn còn lại (ý chính 3, ô Keep safe, giỏ Danger/Safe, q4–q6): giữ**, không bỏ thêm. Lý do: G3 cấm *bài riêng* về an toàn; `ct/05` là bài giác quan (Oak Y1 senses), pm 26/11 (sau G1–G5 Duy 20–22/11) đã chốt giữ ba câu an toàn của #6 ở dạng giác quan báo nguy hiểm. Lô này chỉ bỏ phần giao thông thuần (ô See, q3). Thẻ "Red light" ở giỏ Danger: V2 hoặc vòng 2 cân nhắc đổi sang dấu hiệu tự nhiên (khói, lửa) nếu rẻ; không chặn.
- **`ct/04` lời dặn người lớn chỉ còn ở `examples` + ô Ask first bài 6:** nhận (đúng G3 "câu an toàn thành ô Cùng người lớn").
- `version` V2 tự soát không có `git show`: dev A1 đối chiếu HEAD+1.

### phiên chính sau V1 vòng 1 (10/12)
- `tt/02` dựng lại nhưng **không đổi thứ tự ô**: nhận (ô đầu mới không nêu tên mùa, K1/K3 đạt; giữ bảng `KeyPointPicturesTests` ít đổi).
- `tt/02` thẻ hoa sen giỏ Summer mất căn cứ ở ô Summer: vòng 2 thay bằng thẻ khớp chữ ô Summer (ngày dài, nắng, biển) hoặc thêm dấu hiệu vào `fact` — tester vòng 1 ghi vào lưới, V1 làm vòng 2.
- `tt/05` "twelve" miễn K16 (`> K16:`): nhận (tên bài *Mười hai tháng*, Duy chốt SK-050).
- Nợ K10 nhẹ `tt/01` q1 (áo mưa), `tt/04` q4 (vũng nước ở `examples`): làm vòng 2.

### content-editor U vòng 1 (10/12)
Đã sửa vòng 1 cả 8 bài #4 (`content/explorer/noi-song-tren-trai-dat/`) và ba dòng nợ E1. Không chạy được máy (không có Bash): K14, `places_in_lesson`, `twice_in_run`, `option_and_card`, `age_words_en` là tự soát tay, dev A1 đo lại. Mọi bài: thay dòng "nháp do AI soạn" bằng ghi chú lô; thêm `> Câu hỏi trục`, `> dựa trên ô` / `> ôn bài` cho mọi câu Khởi động, Quiz; `> K1–K16 (SK-162, 10/12)` dưới Ý chính; `> K1, K3` trong ô đầu. Hint không còn "?" và không nêu đáp án (đã sửa `noi/01:q5`, `noi/04:q3`, `noi/05:w2`, q3...).

**Nợ E1 (chỉ chữ, không bump):** `gn/04` bỏ "hatch" ×2 (`explanation_correct`, `q4_hen_eggs.feedback`); `ct/04` `feedback.vi` bỏ "sâu bọ".

**Bài đổi và việc chính**
- `noi/06` (dựng lại): từ `herd` bỏ khỏi từ vựng, thay bằng `wildebeest`; `dry_season` thành core; K14 3 → 2 (savanna, dry season). Ô Herd đổi nhãn "Big group" (khoá `explore_herd` giữ). Ý chính 3 "Big groups walk far to find water.". Thẻ voi bỏ khỏi Chơi. q3 prompt "Wildebeest walk far in big groups.", q4 hint/giải thích theo `fact` ô Dry season. Không bump.
- `noi/07`: ô Sahara K1/K3; ô Oasis có so sánh giếng; w1 nhãn "wildebeest"; q1, q3, q4 sửa hint/giải thích; q4 ôn-bài trỏ `dong-co-xavan` ô Dry season và `rung-mua-nhiet-doi` ô "Hot, rainy forest" (nhãn này đã có ở 03). Không bump.
- `noi/08`: ô Cold đổi ảnh sang gấu trắng; ý chính 3 mới; **q2 viết lại (bump 1 → 2)** thành "A sloth climbs tall, leafy trees." (đáp án Đúng): thay câu con trâu Duy duyệt 29/11 vì Học không dạy trâu. **pm báo Duy.**
- `noi/05`: ý chính 1 "Near the beach, the sea is shallow."; `ocean` ra khỏi câu hỏi (chỉ còn ở Từ vựng; K14 = 2); `fact` ô Coral reef bỏ rùa biển (hình rạn không có rùa); ô Open sea có câu độ sâu; ô Deep sea "dark, like night"; **q4 đổi ba thẻ (bump 1 → 2)**: shallow water, open sea, deep sea (bỏ rạn san hô: không ô nào cho biết rạn nông hay sâu hơn vùng gần bờ); q1 prompt "open sea"; q3 giải thích đúng đổi; w2 hint đổi (bỏ lộ nhóm "mammal").
- `noi/03`: ô đầu nhãn "Hot, rainy forest", câu chính "Hot, rainy forests are rainforests. Vietnam has some."; ô Amazon "bigger than Vietnam"; bỏ "ocean" khỏi `examples` ô Amazon (K14 = 2); q1 prompt "high in the trees" (không bump, đáp án hồng hoàng); **q4 đáp án con lười (bump 1 → 2)**, khoá `q4_gibbon` → `q4_sloth`.
- `noi/04`: ý chính 3 "Cranes and crabs live in muddy places."; `fact` ô còng bỏ "high tide"; q3 hint đổi; **q5 đổi câu (bump 1 → 2)**: "Mangrove water and swamp water are both salty." (Sai) thay câu cá sấu; q2 và q4 đổi ảnh (gỡ `twice_in_run`).
- `noi/02`: ý chính 2↔3 đổi chỗ (theo thứ tự ô); `fact` ô Huddle "They take turns standing in the middle."; `fact` ô Seal "Seals swim under ice with flippers."; **q5 đổi câu (bump 1 → 2)**: "Penguins and seals keep warm the same way." (Sai); q3 `feedback_false`, hint giữ; rút phản hồi 9 từ.
- `noi/01`: giải thích q2 nói bàn chân (đúng `fact`), hint q5 bỏ "?", dòng dựa trên + K-line. Không bump.

**Câu bump (đã tăng `version`):** `noi/02` q5, `noi/03` q4, `noi/04` q5, `noi/05` q4, `noi/08` q2 (HEAD+1; dev A1 đối chiếu `git show`). Đổi chữ không bump: `noi/03` q1, `noi/05` q1, q3, `noi/06` q3, q4, `noi/02` q3 (`feedback_false`).

**`[CẦN KIỂM]` mới:** `noi/02` fact Huddle ("thay phiên vào giữa đàn", nguồn WHOI cũ đã bỏ, cần nguồn), q5 (hai cách giữ ấm); `noi/03` Amazon rộng hơn Việt Nam (5,5 triệu km² so 331 nghìn), q4 con lười; `noi/04` q5 nước mặn/ngọt; `noi/05` biển khơi sâu hơn vùng gần bờ (q4), "dark, like night", cá nhỏ trốn giữa san hô; `noi/06` (từ lượt trước) so sánh, `noi/07` giếng cạnh ốc đảo, `noi/08` ô Cold (gấu bắc cực, lông và mỡ).

**Việc cho designer**
- Ảnh mới: `noi/05` `q4_open` (mặt biển khơi, brief trong file), `q4_deep` (nước tối, tuyết biển, không sứa); `noi/04` hình q2 (cận cảnh lá sen), `q4_mangrove` (rễ đước ở mép nước, thay `explore_mangrove`).
- Đổi ảnh dùng lại: `noi/05` `q3_deep` từ `explore_deep` (sứa) sang `explore_cold` bạch tuộc của `dai-duong/bien-sau-toi-tam` (giỏ Deep sea Chơi), để sứa chỉ ở q5; `noi/08` ô Cold → `explore_bear`; `noi/03` `q4_sloth` dùng `explore_trees` (ảnh lười nay 4 chỗ: ô, giỏ, từ, q4; gibbon giảm còn 1 chỗ) — kiểm `places_in_lesson`, nếu vượt thì chọn ảnh lười thứ hai (alt "branch", không "tree").
- Ảnh `explore_herd` (06) giữ khoá, đổi nhãn "Big group"; `tray_elephant` bỏ khỏi Chơi 06 nhưng `gn/02` `arrange_elephant` mượn (`same_as`): dev/designer trỏ lại gốc (đã nêu ở lượt trước; chưa xử lý).
- `alt`: `noi/05` q4_open "Blue water far from land"; q4_deep "Dark water deep under the sea"; `noi/04` q2 "Green lotus leaves on still water"; q4_mangrove "Mangrove roots in the water"; `noi/03` q4_sloth "A sloth hanging from a branch".
- Bảng "Hình dùng chung" ở `_topic.md` cần cập nhật số chỗ (do phiên chính/designer): xem dưới.

**Việc cho pm / phiên chính (`_topic.md`, không thuộc vùng tôi)**
- `_topic.md` bài 2: đổi thứ tự ý chính hai, ba; bài 4: ý chính ba "Cranes and crabs live in muddy places."; bài 5: ý chính 1 mới, q4 ba thẻ (`q4_beach, q4_open, q4_deep`); bài 3: nhãn ô đầu "Hot, rainy forest"; bài 6: nhãn "Big group", bỏ thẻ voi, từ `wildebeest`; bài 8: ý chính 3, ô Cold dùng `explore_bear`.
- `_topic.md:657` còn nhắc ý cũ (hải cẩu thở ở lỗ, đã bỏ khỏi `fact`) — pm rà.
- Dòng "Ghi chú cho hoạ sĩ" ở `noi/04`, `noi/05`, `noi/06` còn nhắc voi, cá sấu, rùa biển (lỗi thời, không ảnh hưởng máy); tôi chưa dọn hết, nhờ vòng 2.

**Bổ sung U sau designer vòng 1 (11/12)**
- `noi/05` `q4_open`: alt "Dark waves far from land" · "Sóng sẫm màu xa bờ", brief khớp ảnh File:Ocean water surface.jpg (mặt nước xám sẫm, cắt 5:2).
- Brief khớp ảnh designer chọn: `noi/04` q2 (lá sen Shinobazu, crop 4:3, chỉ lá, alt "Green lotus leaves on still water" giữ); `noi/04` `q4_mangrove` (rễ đước Laguna de La Restinga); `noi/05` `q4_deep` (tuyết biển NOAA); `noi/03` `q4_sloth` (crop 5:2 của `explore_trees`). `noi/05` `q3_deep` bạch tuộc Dumbo và `noi/08` ô Cold `explore_bear` đã đúng sẵn.
- `noi/03` Amazon: bỏ "bigger than Vietnam"; câu chính "The Amazon is the biggest rainforest." · "Rừng A-ma-dôn là rừng mưa nhiệt đới lớn nhất."; `examples.2` "bigger than any other rainforest"; `[CẦN KIỂM]` giữ (rừng mưa lớn nhất thế giới). Không bump thêm. Clip: câu chính ô Amazon (thay clip tôi báo trước).
- `_topic.md` #4 đã cập nhật: ý chính bài 2 (đổi chỗ), 3 (ô đầu, Amazon, q4 lười), 4 (ý ba, bỏ cá sấu), 5 (ý một, Open sea, Deep sea, `fact` Coral reef, q4), 6 (ý ba "groups", "Big group", bỏ thẻ voi), 8 (ô Cold) và dòng hải cẩu SK-070. Chưa sửa các bảng Hình dùng chung chi tiết (số chỗ ảnh) vì dev A1 sẽ đo; còn nhiều nhắc `herd`, cá sấu, rùa biển trong bảng này ở các mục khác của `_topic.md` (đa số vẫn đúng cho bài khác).
- Dọn ghi chú hoạ sĩ: `noi/04` (cá sấu), `noi/06` (voi) xong; `noi/05` rùa biển vẫn đúng (thẻ Chơi còn).

**Clip cần sinh lại (EN + VI trừ khi ghi khác):** 01 q2 `explanation_correct`, q5 hint; 02 ý chính 2, 3 (nếu có clip ý chính), ô Huddle `fact`, ô Seal `fact`, q3 `feedback_false`, q5 (cả khối: prompt, hint, giải thích, `feedback_true`); 03 ô đầu (nhãn, câu chính), ô Amazon câu chính, q1 prompt + hint, q4 hint + giải thích, q6 hint; 04 ý chính 3, `fact` ô còng, q3 hint, q5 cả khối, q2 và q4 chỉ `alt`; 05 ý chính 1, ô Open sea câu chính + `fact`, ô Deep sea câu chính + `fact`, ô Coral reef `fact`, thẻ rùa `feedback`, w2 hint, q1 prompt + giải thích, q3 giải thích đúng, q4 hint + giải thích; 06 và 07, 08 như báo lượt trước (06: ý chính 3, `fact` Dry season, ô Big group, `fact` Giraffe, `wildebeest` từ, q3, q4; 07: Sahara, Oasis, w1, q1, q3, q4; 08: ô Cold, ô Hot and dry, ý chính 3, q2, q3, q4, q5).

### phiên chính sau U vòng 1 (11/12)
- **`noi/03` "Amazon bigger than Vietnam": không nhận** (G2/G5: không lấy một nước làm thước đo; app song ngữ cho mọi nơi; kèm số km² cần cờ). Vòng 2 U đổi sang so sánh không dùng nước, vd. "The Amazon is the biggest rainforest." (giữ `[CẦN KIỂM]`).
- **`_topic.md` #4 là vùng content-editor (thư mục `content/`)**: U cập nhật ở vòng 2 (thứ tự ý chính bài 2; ý chính bài 4, 5, 8; nhãn ô đầu bài 3; bài 6 "Big group", `wildebeest`, bỏ thẻ voi; bảng Hình dùng chung; dòng 657 hải cẩu) + dọn ghi chú hoạ sĩ `noi/04`, `05`, `06` còn nhắc voi, cá sấu, rùa biển.
- **`noi/08` q2 con trâu (Duy duyệt 29/11) → con lười**: nhận (chế độ tự chạy, nội dung agent tự quyết; trâu không có ở ô Học bài 8). Phiên chính ghi `cho-duy.md` để Duy biết khi nghiệm thu, không chặn.
- **Khoá `tray_elephant` (`noi/06`)**: giữ trong JSON (gốc `same_as` của `gn/02` `arrange_elephant`), như `q5_bat` E1; chỉ md 06 không dùng.
- Designer làm #4 sau #5/#6 theo danh sách U; rồi dev A1 đo cả lô.

### designer vòng 1 #5 #6 #4 (11/12)
Chỉ sửa JSON chọn ảnh, ảnh tự vẽ, script; không đụng md. Chưa commit.

**#6 `co-the-cua-em` (JSON `bo-phan-ben-ngoai-co-the`, `nhin-ngui-va-nghe`)**
- `ct/02`: `q2` nay `same_as` `tray.tray_finger`; `q5.q5_foot` → `q5.q5_eye` `same_as` `q3.q3_eye` (cùng bài, cùng khung 5:2, thay `w1_eye` khác bài để khỏi lệch khung).
- `ct/05` q3: `q3_green` = crop 17:10 của ảnh `tray_green_mango` (Wikimedia, CC BY 3.0; chép nguồn vì khung của `tray_*` là thẻ dọc); `q3_ripe` ảnh MỚI "Alphonso Ripe Mango from north India" (Wikimedia Commons, tác giả umstwit, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Alphonso_Ripe_Mango_from_north_India.jpg), hai quả vàng rõ trên nền trắng, crop 741×436. Bản CC0 "A ripe yellow mango 2025" thử trước nhưng quả còn vàng xanh, lẫn với xoài xanh nên bỏ. Bỏ `q3.q3_red` (đèn giao thông) khỏi JSON.
- Luật 9 ảnh bàn tay vuốt mèo `ct/01` `explore_mammals` (Cat_petted, CC0): đạt (chỉ bàn tay và cẳng tay, không mặt người, không vết thương, không chữ, mèo không vòng cổ). Lệch nhỏ cho V: ảnh là tay xoa **đầu** mèo, md ghi "vuốt lưng"; đổi `image.brief` và `alt.vi` thành "xoa đầu".
- `images check` `co-the-cua-em`: 6 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 10 (places_in_lesson 10, option_and_card 0, twice_in_run 0). Cảnh báo còn lại đều là "hình câu bị ẩn" của khởi động (hình `w1` hàng rào chung); không mới.

**#5 `thoi-tiet-va-cac-mua`**
- `tt/05` (JSON `muoi-hai-thang`): bỏ `q3_lotus`, `q3_flame`, `q5_tet`, `vocab.festival` (grep `content/` ngoài `.build`: chỉ `explore_tet` được `cay-quanh-em` mượn, giữ); `q3_mai` đổi khoá thành `q3_tet` (crop 5:2 sẵn có); thêm `q3_holiday` (`same_as` `q1.q1_bucket`), `q3_school` (`same_as` `q5.q5_school`), `q5_cold` (`same_as` `q1.q1_coat` bài 1); `w2` → `same_as` `explore_buds` của bài 2.
- `tt/02`: `q2` → `same_as` `tray.tray_summer` (bãi biển).
- `tt/01`: `q4.q4_sunny` đổi `same_as` `tray.tray_sunny` (ảnh nắng khác, gỡ `twice_in_run` `explore_sunny` ba lần). **V1 cần đổi** `image.brief` và `alt` của `q4_sunny` theo ảnh `tray_sunny` (mùa khô, bài 4).
- Chưa giải được, cần V1 hoặc phiên chính: (a) `tt/03` `twice_in_run` w2, q2, `q4_yellow` (cùng lá bạch quả vàng) và `option_and_card` `w1_flame`/`q4_flame` (cùng hoa phượng): ảnh dùng lại không còn lựa chọn khác hợp nghĩa; đề xuất V1 đổi q2 sang chữ không cần ảnh lá (hoặc ô q4 bỏ hình thứ ba) hay cho thêm một ảnh lá vàng thứ hai (designer có thể tìm). (b) `tt/05` ảnh `explore_school` ở 5 chỗ sau khi thêm `q3_school` (ô, thẻ Chơi, q3, q5, q4 ẩn): vượt ngưỡng 3; đề xuất V1 bỏ thẻ `arrange_school` hoặc q3 dùng hai lựa chọn khác.
- Ảnh đã đo bằng một bản `thoi-tiet-va-cac-mua` sao ở scratchpad (md thật còn lỗi, xem dưới): trước 15 dòng `image_reused` (option_and_card 3, twice_in_run 2), sau 9 (option_and_card 1, twice_in_run 1). `tt/06` hết hai cặp coat, tshirt (V1 đã đổi md).
- **Chặn:** `validate` `tt` và `images check` thật trên thư mục `tt` đang dừng vì `05-muoi-hai-thang.md:544 /vocab: cần ít nhất 4 từ, đang có 3` (sau khi bỏ `festival`): V1 thêm từ thứ tư hoặc hạ `min`. Dòng tổng `images check` thật của `tt` chưa chạy được.

**#4 `noi-song-tren-trai-dat`**
- Ảnh mới (Wikimedia Commons, không AI): `noi/04` q2 lá sen xanh Shinobazu (tác giả ノボホショコロトソ, CC BY 4.0, File:Nelumbo_nucifera_leaves_in_Lotus_Pond_(Shinobazu_Pond)_01.jpg, crop 4:3 chỉ lá); `noi/04` `q4_mangrove` rễ đước ở mép nước, Laguna de La Restinga (Wilfredo Rodríguez, CC0, File:Mangrove_roots_in_the_Laguna_de_La_Restinga.jpg); `noi/05` `q4_deep` nước sâu có tuyết biển (NOAA, phạm vi công cộng, File:Marinesnow-splash.jpg, 1024×230 sau crop 5:2); `noi/05` `q4_open` chỉ phần mặt nước của File:Ocean water surface.jpg (Florence Lilly, phạm vi công cộng; cắt bỏ chân trời, thuyền và bờ). **Lưu ý màu:** mặt nước `q4_open` xám sẫm, không xanh như alt gợi ý; U đổi `alt` thành "Dark waves far from land" hoặc nhờ designer tìm ảnh biển xanh khác (lượt tìm Commons dừng vì giới hạn tốc độ).
- Đổi trỏ: `noi/05` `q3_deep` = bản chép 5:2 của `explore_cold` (bạch tuộc Dumbo, NOAA) vì `same_as` không qua nhóm tuổi (Discoverer `dai-duong`); sứa chỉ còn `explore_deep` và `q5_jellyfish` (bản crop riêng); bỏ `q4_reef`; `noi/08` ô Cold → `same_as` `explore_bear` của `bac-cuc`; `noi/03` `q4_gibbon` → `q4_sloth` (crop 5:2 của `explore_trees`, lấy mục `q3_sloth` mồ côi ở `noi/04` chuyển sang). Bỏ `q3.q3_sloth` mồ côi ở `noi/04`.
- `tray_elephant` (`noi/06`) giữ trong JSON như phiên chính dặn.
- `images check` thật trên `noi-song-tren-trai-dat`: không chạy được 7 trong 8 file vì md còn lỗi cú pháp của U: `04-rung-ngap-man-va-dam-lay.md:463-477` `q4_mangrove` bị viết hai lần mọi trường (`md_duplicate_field`), `06-dong-co-xavan.md:517` thiếu `id:` của một từ vựng. Sau khi U sửa, chạy lại; `places_in_lesson` của `explore_trees` (con lười) cần đo.
- `validate --min-app-version 0.4.0` ba chủ đề: chưa đạt 0 lỗi vì các lỗi md nêu trên (không thuộc vùng designer).

**Danh sách `brief`/`alt` cần V1, V2, U cập nhật trong md:** V1 `tt/01` `q4_sunny` (ảnh `tray_sunny`); V (ct/01) `explore_mammals` "xoa đầu"; U `noi/05` `q4_open` alt; U sửa các lỗi md đã nêu.

### content-editor V1 sửa nhanh sau designer vòng 1 #5 (11/12)
Không bump thêm câu nào. Tự soát bằng đọc, chưa chạy máy.
- **(1) Chặn `vocab` 3 → 4:** `tt/05` thêm từ `cold` · "lạnh" (tier extra, `id:` trống, brief dùng lại `explore_cold` bài 1; chữ thường đã học ở bài 1, không tính K14). Designer thêm khoá `vocab.cold` (`same_as` `explore_cold`) vào `muoi-hai-thang.json`; `explore_cold` nay ở thẻ `arrange_winter`, `q5_cold`, `vocab.cold`, `q1_coat` (đếm lại `places_in_lesson`; nếu vượt thì dùng `tray_scarf` cho từ `cold`).
- **(2) `explore_school` 5 chỗ:** bỏ lựa chọn `q3_school` ở `tt/05` q3 (q3 còn hai lựa chọn: Tết, nghỉ hè; đã bump 1 → 2 ở vòng này). Designer bỏ khoá `q3.q3_school`; `explore_school` còn ô Học, thẻ `arrange_school`, q4 (ẩn), `q5_school` = 4 (nếu vẫn vượt trần 3, đề xuất bỏ thẻ `arrange_school` hoặc đổi `q5_school`: báo V1).
- **(3) `tt/01` `q4_sunny`:** brief/alt đã đổi theo `tray_sunny` ("A dry road in the sunshine" · "Con đường khô dưới nắng"). Nhãn "sunny day" giữ.
- **(4) `tt/03`** (không đổi lựa chọn, chỉ brief → designer tìm ảnh): `q4_peach`, `q4_flame` brief `[ảnh]` mới, ảnh dọc khác `explore_spring`, `explore_summer` (hết `option_and_card` với `w1_peach`, `w1_flame`); w2 brief `[ảnh]` lá vàng thứ hai khác `q4_yellow` (hết `twice_in_run`: `q4_yellow` còn q2 và thẻ q4). Mỗi ảnh chỉ CC0, PD, CC BY; `alt` mới: "A bunch of red flowers", "A yellow leaf on a tree". Khoá giữ nguyên (khoá w2 mới do designer đặt, vd `w2`).

#### designer vòng 1b #5 (11/12)
- `tt/05`: thêm `vocab.cold` (bản 2:1 của ảnh áo khoác đỏ `explore_cold`, chép từ `vocab.coat` bài 3; `same_as` thẳng sẽ lệch khung 2:1); bỏ `q3.q3_school`. `explore_school` nay 4 chỗ; `places_in_lesson` của bài 05 không còn dòng `explore_school` (chỉ còn hai dòng ảnh `explore_holiday` bốn chỗ và `w1` hình câu ẩn, nợ cũ).
- `tt/03` ảnh mới (Wikimedia Commons, không AI): `q4_peach` = "Peach blossom 2" (Hyunjung Kim, CC0, crop dọc, https://commons.wikimedia.org/wiki/File:Peach_blossom_2.jpg); `q4_flame` = "Flame tree mali" (Robin Taylor, CC BY 2.0, crop dọc tán hoa, https://commons.wikimedia.org/wiki/File:Flame_tree_mali.jpg); **`w2`** = cành dương lá vàng trên nền tối (Titus Tscharntke, phạm vi công cộng, File:Leaf_leaves_branch_poplar_autumn.jpg), ảnh lá bạch quả cũ chuyển sang khoá `q2` (không đổi md). Ảnh lá `w2` là cành nhiều lá vàng nền đen (không phải một lá riêng); V1 chỉnh `alt` thành "Yellow leaves on a branch" nếu cần.
- `tt/02` `q5_summer` đổi thành crop 5:2 của ảnh phượng `Flame tree mali` (khoá giữ), `tt/03` `q5_summer` `same_as` bản này, để gỡ `twice_in_run` phượng ở cả hai bài.
- Sửa lỗi dây chuyền `same_as` do tôi để lại ở vòng 1: `tt/01` `q4_sunny` → `explore_dry_season` (bài 4), `tt/02` `q2` → `q3` của `oc-bach-tuoc-va-con-vat-bien`.
- `images check` ba thư mục JSON E2 (20 file): `thoi-tiet-va-cac-mua` 6 file · lệch khung 0 · image_small 0 · image_reused 19 (places_in_lesson 16, option_and_card 3, twice_in_run 0); `noi-song-tren-trai-dat` 8 file · lệch khung 24 · image_reused 23 (places_in_lesson 22, option_and_card 0, twice_in_run 1); `co-the-cua-em` 6 file · lệch khung 0 · image_reused 10 (option_and_card 0, twice_in_run 0). Gỡ hai lệch khung do tôi tạo (`q4_open`, `q4_deep` là thẻ xếp thứ tự vuông 1:1, nay crop vuông). 24 còn lại là nợ cũ #4 (thẻ từ `vocab.*` hình vuông, khung 2:1), chưa sửa: mỗi thẻ cần một crop 2:1 riêng, không rẻ.
- Còn lại cần V1/pm: (a) `tt/03` `option_and_card` `q4_flame` (thẻ) cạnh `q5_summer` (lựa chọn) vì cùng ảnh gốc phượng: bỏ hình thẻ `q4_flame` hoặc đổi `q5_summer` về `q1_flame` (thì thành `twice_in_run`); (b) `tt/06` `option_and_card` `q1_coat`/`q4_coat` và `q1_tshirt`/`q4_tshirt` (cùng ảnh áo, áo phông); (c) `noi/03` `twice_in_run` q3, `q5_rainforest`, q6 (ảnh rừng).
- `validate --min-app-version 0.4.0` ba chủ đề: 23 file markdown · 1 lỗi: `05-muoi-hai-thang.md:575 /vocab/3/id [md_id_missing]` (từ `cold`, V1 chạy `npm --prefix tools/content-cli run ids -- content/explorer/thoi-tiet-va-cac-mua/05-muoi-hai-thang.md`). Lỗi md #4 cũ (U) đã hết. Còn lại 0 lỗi.

### dev pha A1 (11/12)
(dev 11/12, đo trên **cây làm việc** sau U, V1, V2 vòng 1 (+ sửa nhanh V1) và designer vòng 1, 1b; so mốc `### dev số trước + D0` (HEAD `cf528f2` + D0). Chỉ lệnh đọc, không tts/build, không sửa `content/`, không commit; `pgrep` không có xcodebuild/content-cli. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/E2a1/`. `noi` = `noi-song-tren-trai-dat` (U), `tt` = `thoi-tiet-va-cac-mua` (V1), `ct` = `co-the-cua-em` (V2).) Kết luận: **0 lỗi** (lô và toàn kho); K14 mặc định **1/20 vượt (`ct/03` = 3, đã nhận theo (c))**; còn **23 dòng đỏ** (bảng cuối, đa số `key_point_picture`) và **hai chỗ tăng ngoài lô** (K14 `lon-len/02`, `cay-quanh-em/04`).

**0. Code (góp ý tester D0, `tools/content-cli`)**
- `src/validate/rubric.ts` `definitionShape`: "is/are (the place) where" **không báo khi chủ ngữ là here/this/that/it/there** ("This is where I sleep", "Here is the place where we play"); vẫn báo "Snow is the place where…", "The desert is where…". `test/rubric.test.ts` +5 ca đạt (4 câu cảnh + "It is where…") và 1 ca trượt.
- `test/terms.test.ts` +1 ca: 17 từ bổ sung ở `explorer-picture-names-en.txt`; `ice`, `sour`, `salty`, `bitter`, `prickly`, `clothes`, `tummy` ở `explorer-common-words-en.txt` **và không ở `common-words-en.txt`** (không vào danh sách chung).
- `npm run typecheck` sạch. `node --test` terms + rubric + measure-explorer xanh. `npm test` đủ: **800 test, 797 xanh, 3 đỏ cùng ca `audio-opus.test.ts` "mẫu 1–3 vi: cùng thời lượng… cùng PCM giải mã"** (có từ trước, chập chờn khi chạy gộp; riêng file đó 20/20 xanh).

**1. `validate --min-app-version 0.4.0 --key-points`**: ba chủ đề **0 lỗi, 65 cảnh báo**; toàn kho **0 lỗi, 778 cảnh báo** (mốc 977). `ids`: 0 id trống, 0 id mới (23 file). Theo mã, lô (mốc HEAD → nay): `rubric_axis_question` 20 → **0** · `rubric_basis_missing` 164 → **1** · `rubric_lead_sentence` 5 → **2** · `rubric_key_point_name` 3 → **0** · `key_point_picture` 16 → **15** · `rubric_term_ceiling` 9 → **1** (`ct/03`, nhận) · `age_words_en` 2 → **2** (đổi dòng) · `hint_too_long` 1 → **0** · `alt_words_en` 3 → **2** · `rubric_number_density`, `fact_numbers`, `fact_words_en`, `hint_names_position`, `hint_reveals_answer` **0** · `md_needs_check` 23 (noi 9, tt 7, ct 7) · `topic_play_repeat` 16, `topic_play_variety` 3 (nợ `_topic.md` cũ).
- Theo chủ đề (noi · tt · ct): `key_point_picture` 6 · 2 · 7; `rubric_lead_sentence` 1 · 1 · 0; `age_words_en` 1 · 0 · 1; `alt_words_en` 0 · 0 · 2; `rubric_basis_missing` 1 · 0 · 0; `rubric_term_ceiling` 0 · 0 · 1.
- Đối chiếu tay `grep -cE '^### (w|q)[0-9]+'` với `grep -cE '^> (dựa trên ô|ôn bài) '`: **16/20 bài khớp**; lệch bốn bài: `noi/03` 8/9, `noi/04` 8/7 (thiếu q3, dòng đỏ ở `noi/04:395`), `noi/07` 9/11, `noi/08` 9/11 (nhiều dòng hơn câu: có câu ghi hai dòng; máy không báo). `> Câu hỏi trục:` 20/20 bài.

**2. K14 `terms --group explorer`** (trần 2; "trước" = số trước D0, "D0.1" = sau nạp từ, "A1" = nay). `--unbold group` ở cột cuối.
| Bài | trước | D0.1 | **A1 mặc định** | A1 `group` | thuật ngữ máy đếm (mặc định, `file:dòng`) |
| --- | --- | --- | --- | --- | --- |
| noi/01 | 5 | 0 | **0** | 0 | — |
| noi/02 | 3 | 1 | **1** | 2 | huddle `:30` |
| noi/03 | 6 | 3 | **2** | 2 | rainforest `:15`, treetop `:150` |
| noi/04 | 4 | 2 | **2** | 2 | swamp `:15`, desert `:424` |
| noi/05 | 2 | 1 | **2** | 2 | ocean `:15`, coral reef `:30` |
| noi/06 | 4 | 3 | **2** | 2 | savanna `:15`, dry season `:29` |
| noi/07 | 4 | 1 | **1** | 1 | oasis `:173` |
| noi/08 | 0 | 0 | **0** | 1 | — |
| tt/01 | 5 | 2 | **1** | 2 | weather `:15` |
| tt/02 | 4 | 3 | **2** | 3 (spring, summer, buds) | spring `:15`, summer `:15` |
| tt/03 | 0 | 0 | **1** | 2 | autumn `:15` |
| tt/04 | 0 | 0 | **0** | 0 | — |
| tt/05 | 1 | 1 | **0** | 0 | — |
| tt/06 | 0 | 0 | **0** | 0 | — |
| ct/01 | 1 | 1 | **1** | 1 | feature `:29` |
| ct/02 | 0 | 0 | **0** | 0 | — |
| **ct/03** | 3 | 3 | **3 (nhận (c))** | 3 | heart `:30`, lungs `:168`, brain `:212` |
| ct/04 | 2 | 2 | **1** | 2 | sense `:15` |
| ct/05 | 2 | 2 | **2** | 2 | siren `:168`, danger `:186` |
| ct/06 | 2 | 2 | **0** | 0 | — |
- **Lô: 1/20 vượt mặc định (`ct/03`)**; `--unbold group`: 2/20 (`tt/02` 3 gồm `buds`, `ct/03` 3). Nhắc: `noi/05` 1 → 2 (thêm `ocean` ở ô đầu, vẫn ≤ 2), `tt/03` 0 → 1 (`autumn` chuyển từ `tt/02` sang đây).
- **Ngoài lô so mốc sau D0 (HEAD `cf528f2`):** mặc định vượt (≥ 3) **4 bài, không thêm so mốc nhưng có hai bài đổi số do lô này**: `lon-len/02` **2 → 3** (piglet, **hatch** `:249`, adult): `hatch` không còn "đã gặp" vì nợ E1 `gn/04` đã bỏ "hatch" khỏi `explanation_correct`/`feedback` (dòng `:439`, `:467` của HEAD) → **tăng ngoài lô, cần pm nhận hay content-editor (E3 `lon-len`) đổi/bỏ `hatch` ở `lon-len/02:249`**; `cay-quanh-em/04` **0 → 1** (petals `:266`; `tt/05` bỏ "petals" ở ô Tet nên không còn "đã gặp"; vẫn ≤ 2, không vượt). `nui-song-va-bien/06` 3 → 2 (giảm, `torch`). Hai bài ngoài lô vượt như mốc: `cay-quanh-em/01` 3, `bau-troi-ngay-va-dem/03` 4, `05` 3 (+ `lon-len/02` 3 mới). `--unbold group` ngoài lô: `gn/04` 4 → 3 (giảm), `gn/07` 3, `lon-len/02` 2 → 3, `cay-quanh-em/04` 0 → 1.
- **K14 Discoverer + Scientist so HEAD** (mặc định và `--unbold group`, `--json`): **trùng từng byte 4/4**; 0 bài đổi.

**3. `measure-explorer` ba thư mục: 20 bài · 82 ô Học · 164 màn · 1 vượt**: `tt/05:154` `học_quá_15` (ô `explore_tet`, câu chính 8 + fact 8 = 16 từ EN; mốc 0 vượt). Dài nhất: ô Học 16 từ (`tt/05:154`); màn 9 từ (`ct/02:386`); giọng đầu trang EN 8,8 s (`noi/02:175`), **VI 10,1 s (`noi/03:130`)**, ≤ 12 s; ký tự EN 53 (`noi/03:134`), **VI 86 (`noi/03:135`, mốc 61; cân nhắc rút)**.
- Câu EN > 8 từ (mọi `.en` bé nghe): **4**: `ct/03:30` ý chính 2 "You can feel your heart beat in your chest." 9 từ; `noi/05:443` giải thích sai q4 "The order is shallow water, open sea, deep sea." 9; hai `alt` 11 từ `ct/04:580` (`vocab.sense`) và `ct/05:530` (q6) "An eye, an ear, a nose, a tongue and a hand". Mốc 5.
- Ô Học > 15 từ **tính cả nhãn** (app đọc nhãn): `ct` 6 ô (ct/02 3, ct/05 1, ct/06 2), `noi` 22 ô, `tt` 17 ô; không phải tiêu chí (đo không tính nhãn: 1 ô). Chi tiết `table.md`.
- K11: `prompt|statement|instruction` phủ định **0 dòng**; `true_false` tổng 81, 0 phủ định. K12: hint `?` **0** (mốc 5), hint "Remember: / is (it|a|an)" **0** (mốc 1), "Remember the … picture" 1 (`ct/04:417` "Remember the five pictures you tapped."; không lộ đáp án). K16: 0 chữ số/đơn vị ở chữ bé nghe; `fact` có số bằng chữ ≤ 10 không đơn vị.

**4. `version` so `git show HEAD:` (grep `^version: ` tổng từng file khớp bóc khối: Σ +16)**
- **16 khối bump, tất cả đúng HEAD + 1, 0 khối vượt, 0 khối giảm:** `ct/02` q2, q5 · `ct/05` q3 · `noi/02` q5 · `noi/03` q4 · `noi/04` q5 · `noi/05` q4 · `noi/08` q2 · `tt/02` q1, q2, q5 · `tt/05` w2, q3, q5 · `tt/06` w1, q5. (Σ version Δ: ct/02 +2, ct/05 +1, noi/02, 03, 04, 05, 08 mỗi bài +1, tt/02 +3, tt/05 +3, tt/06 +2.)
- **Câu đổi điều hỏi / lựa chọn / đáp án mà `version` vẫn bằng HEAD (thiếu bump, 7 câu; so chữ `prompt`/`statement`/`instruction`, nhãn lựa chọn, `correct`, thẻ):**
  1. `noi/03:341` q1 `prompt` đổi (HEAD "…treetops?" nay khác) · version 1.
  2. `noi/05:306` q1 `prompt` ("Which one swims in the wide open ocean?") · 1.
  3. `noi/06:382` q3 `prompt` ("Wildebeest walk far in big herds." HEAD; nay đổi) · 1.
  4. `noi/07:41` w1 lựa chọn `w1_herd` nhãn "wildebeest herd" → "wildebeest" · 1.
  5. `tt/02:406` q3 lựa chọn `q3_autumn` "autumn leaf" → "yellow leaf" · 1.
  6. `tt/02:543` q6 `prompt` ("Flowers bloom only in spring." HEAD) · 1.
  7. `tt/03:468` q5 `prompt` ("Red leaves, foggy mornings. Which season is it?" HEAD) · 1.
  → **U: noi/03 q1, noi/05 q1, noi/06 q3, noi/07 w1; V1: tt/02 q3, q6, tt/03 q5: bump 1 → 2 hoặc ghi vì sao không** (so sánh máy theo chữ HEAD; thiếu bump làm cache tiến độ cũ trỏ câu đã khác). Hai ô Học (`noi/03:122` nhãn `explore_vietnam`; `noi/06:101` nhãn `explore_herd` "Herd" → "Big group") và thẻ Chơi `noi/06:222` (bỏ `tray_elephant`, thêm `tray_leaves`) đổi nhãn/thẻ: không có `version`, chỉ báo.
- Khối mới: `noi/06` `### wildebeest` (từ vựng, `id` đã cấp), `tt/05` `### cold`; khối bỏ: `noi/06` `herd` (id `377c325e-…`), `tt/05` `festival` (id `b6d5b2c3-…`), đều khối Từ vựng (không `version`). `ids`: 0 trống.

**5. Ảnh: `images check` ba thư mục JSON: `20 file chọn ảnh · lệch khung 24 · image_small 0 · image_reused 52 (places_in_lesson 48, option_and_card 3, twice_in_run 1)`** (mốc 25 · 0 · 64 (50, 6, 8)). `places_in_lesson` ct 10 · noi 22 · tt 16 (mốc 10 · 24 · 16): **không tăng**; lệch khung 24 (đều `noi`, thẻ `vocab` 1:1 vào 2:1, mốc 25).
- `twice_in_run` **1**: `noi/03:421` (q3, `q5.q5_rainforest`, q6: cùng ảnh rừng 3 lần) → U/designer.
- `option_and_card` **3**: `tt/06:351` (`q1_coat`, `q4_coat`), `tt/06:372` (`q1_tshirt`, `q4_tshirt`) (có từ trước, như mốc E1) và **mới** `tt/03:495` (`q4.q4_flame`, `q5.q5_summer`: ảnh hoa phượng là lựa chọn q4 và thẻ q5) → V1/designer.
- `image_reuse_target_missing` toàn kho **3** (mốc 2): thêm **`gn/02:302`** `arrange.arrange_elephant` có brief "Dùng lại hình `tray_elephant` ở bài `noi/dong-co-xavan`" nhưng md `noi/06` không còn thẻ voi (khoá `tray_elephant` còn trong JSON): U/content-editor sửa brief ở `gn/02` hoặc giữ thẻ; hai dòng còn lại là Discoverer `song-ho-…` cũ.
- **Con trỏ chết (script riêng, `images check` không báo): 2**: `content/images/explorer/noi-song-tren-trai-dat/dong-co-xavan.json` `q1.q1_sloth` và `…/moi-con-vat-mot-noi-song.json` `q1.q1_sloth` có `same_as: q3.q3_sloth` ở bài `noi/rung-ngap-man-va-dam-lay`, nhưng khoá `q3.q3_sloth` đã bị bỏ khỏi JSON `noi/04` (U bỏ q3_sloth). md `noi/06:350` và `noi/08:397` vẫn dùng option `q1_sloth` → **cần trỏ lại** (đề xuất `same_as: q4.q4_sloth` ở `noi/03` hoặc `learn.explore.explore_trees`; dev chuyển con trỏ nếu pm cho). Ngoài hai dòng này: 0 con trỏ chết ở cả 64 file JSON Explorer; khoá mồ côi trong ba chủ đề: 3 như HEAD (`noi/01` `tray.tray_walrus`, `tray.tray_fox`, `ct/04` `q3.q3_tongue`; không do lô).
- Khoá JSON bỏ (10): `ct/02` q5.q5_foot · `ct/05` q3.q3_red · `noi/05` q4.q4_reef · `noi/03` q4.q4_gibbon · `noi/04` q3.q3_sloth · `tt/05` q3.q3_lotus, q3.q3_mai, q3.q3_flame, q5.q5_tet, vocab.festival. Thêm (8): `ct/02` q5.q5_eye · `ct/05` q3.q3_ripe · `noi/05` q4.q4_open · `noi/03` q4.q4_sloth · `tt/05` q3.q3_holiday, q3.q3_tet, q5.q5_cold, vocab.cold. **Không khoá nào bị bỏ còn bị `same_as` hay brief "Dùng lại hình" ở chỗ khác** trừ hai con trỏ `q1_sloth` trên. Đổi ảnh/ghi công có giấy phép (CC0, PD, CC BY 3.0/4.0, CC BY 2.0; bản gốc nằm trong `content/images`): 18 mục đổi, thấy `ct/05` `q3_green` (xoài xanh, CC BY 3.0), `noi/05` `q3_deep`/`q4_deep`/`q5_jellyfish` (PD, Wikimedia), `noi/04` `q2` (CC BY 4.0), `noi/04` `q4_mangrove` (CC0), `tt/03` `w2`, `q4_peach` (CC0), `q4_flame` (CC BY 2.0), `tt/02` `q2` → `same_as` `gn/oc-bach-tuoc… q3`, `tt/01` `q4_sunny` → `same_as` `tt/mua-mua-va-mua-kho explore_dry_season`. Khoá bị bỏ hoặc đổi nội dung mà bài khác mượn (`same_as` vào ba chủ đề): không có (`tt/thoi-tiet-hom-nay` `explore_cloudy`, `explore_cold`, `explore_sunny`, `tray_tshirt`, `noi/dong-co-xavan` `tray_zebra`, `explore_savanna`, `noi/bien-va-dai-duong` `tray_clownfish`… không đổi); `noi/moi-con-vat-mot-noi-song` `explore_cold` đổi `same_as` `explore_ice` → `explore_bear` (khoá được mượn từ chủ đề khác là `w3`, không đổi).
- Stale (chữ cho biên tập, không ảnh hưởng máy): `noi/_topic.md:611`, `noi/06:611–623` còn nhắc `herd`, `tt/_topic.md:326`, `:387`, `tt/05:629` còn nhắc `festival`; `noi/07:76` brief "Dùng lại hình `explore_herd`" vẫn đúng (khoá còn).

**6. Ghép ý chính (`--key-points`) so `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift:617+`)** — 20 bài ghép đủ 3 ô, không bài nào `none`; `key_point_picture` **15 dòng** (mốc 16; tiêu chí 0): ct/02 `:27`, `:29` · ct/03 `:28` (`same_best_group` ý 1, 3 cùng ô "Inside you"), `:30` · ct/04 `:27`, `:30` · ct/05 `:32` · noi/04 `:28`, `:32` · noi/07 `:29`, `:31` · noi/08 `:29` (`same_best_group` ý 1, 2 cùng ô "Hot and dry"), `:33` · tt/01 `:27` (`same_best_group` ý 1, 2 cùng ô "Sunny") · tt/03 `:28` (`declared_mismatch`: dòng `>` ghi ý 1 ô 1, app ô 3). **Dòng ios-dev phải sửa/thêm/bỏ (4):**
| Bài | Hành động | Bảng hiện có | Máy nay |
| --- | --- | --- | --- |
| `noi-song-tren-trai-dat/nam-cuc` | **bỏ dòng** (ra mặc định) | [1, 3, 2] | [1, 2, 3] |
| `noi-song-tren-trai-dat/moi-con-vat-mot-noi-song` | **sửa** | [2, 1, 3] | **[3, 2, 1]** |
| `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` | **sửa** | [2, 1, 3] | **[1, 2, 4]** |
| `thoi-tiet-va-cac-mua/mua-thu-va-mua-dong` | **sửa** | [1, 2, 4] | **[3, 2, 4]** |
Mười sáu bài còn lại **khớp**: `noi/bac-cuc` [1,3,2] · `bien-va-dai-duong` [1,2,4] · `tt/mua-xuan-va-mua-he` [1,2,4] · `mua-lai-ve` [1,4,3] · `ct/bo-phan-ben-ngoai-co-the` [1,2,4] · `nam-giac-quan-cua-em` [1,2,5] · `nhin-ngui-va-nghe` [2,4,3]; mặc định [1,2,3] không có dòng: `noi/rung-mua-nhiet-doi`, `rung-ngap-man-va-dam-lay`, `dong-co-xavan`, `sa-mac`, `tt/mua-mua-va-mua-kho`, `muoi-hai-thang`, `ct/con-nguoi-cung-la-dong-vat`, `bo-phan-ben-trong-co-the`, `nem-va-so`. (Một nguồn: máy `--key-points`; `tt/01` và `tt/03` do V1 sửa chữ nên thay đổi ghép; nếu V1/V2 sửa ý chính ở vòng 2 thì dev đo lại trước khi ios-dev sửa bảng.)

**7. Bảng dòng đỏ lần đầu theo cột (pha A1; ai sửa = người viết khối đó; "chạy lại" = vòng 2/A2)**
| Lần đầu ở | `file:dòng` | Mã | Nội dung | Ai sửa | Chạy lại |
| --- | --- | --- | --- | --- | --- |
| A1 | `ct/03:212` | rubric_term_ceiling | K14 3 (heart `:30`, lungs `:168`, brain `:212`) | pm đã nhận (c) | — nhận |
| A1 | `ct/03:30` | age_words_en | ý chính 2 "You can feel your heart beat in your chest." 9 từ | V2 | chưa |
| A1 | `ct/03:28`, `:30` | key_point_picture | `same_best_group` ý 1, 3 / ý 2 `no_shared_words` | V2 | chưa |
| A1 | `ct/02:27`, `:29` | key_point_picture | ý 1, 2 chung ≤ 1 từ với mọi ô | V2 | chưa |
| A1 | `ct/04:27`, `:30` | key_point_picture | ý 1, 2 chung 0 từ | V2 | chưa |
| A1 | `ct/05:32` | key_point_picture | ý 3 chung 0 từ | V2 | chưa |
| A1 | `ct/04:580`, `ct/05:530` | alt_words_en | alt 11 từ "An eye, an ear, a nose, a tongue and a hand" | V2 | chưa |
| A1 | `noi/03:134` | rubric_lead_sentence | ô đầu `explore_vietnam` "Hot, rainy forests are rainforests." (từ mới rainforest + "gọi là" VI) | U | chưa |
| A1 | `noi/03:421` | twice_in_run | ảnh rừng 3 lần (q3, q5, q6) | U + designer | chưa |
| A1 | `noi/04:395` | rubric_basis_missing | q3 thiếu `> dựa trên ô …` | U | chưa |
| A1 | `noi/04:28`, `:32` | key_point_picture | ý 1 (0 từ), ý 3 (1 từ) | U | chưa |
| A1 | `noi/05:443` | age_words_en | giải thích sai q4 9 từ | U | chưa |
| A1 | `noi/07:29`, `:31` | key_point_picture | ý 2 (1 từ), ý 3 (0 từ) | U | chưa |
| A1 | `noi/08:29`, `:33` | key_point_picture | ý 1, 2 cùng ô "Hot and dry"; ý 3 (1 từ) | U | chưa |
| A1 | `noi/06:350`, `noi/08:397` (JSON `q1.q1_sloth`) | con trỏ chết (không mã máy) | `same_as q3.q3_sloth` ở `noi/04`, khoá đã bỏ | U (chọn khoá) → dev chuyển con trỏ | chưa |
| A1 | `gn/02:302` | image_reuse_target_missing | brief "Dùng lại hình `tray_elephant` ở `noi/dong-co-xavan`", md không còn thẻ voi | U | chưa |
| A1 | `noi/03:341`, `noi/05:306`, `noi/06:382`, `noi/07:41` | thiếu bump (7 câu cùng `tt`) | `prompt`/lựa chọn đổi, `version` 1 | U | chưa |
| A1 | `tt/03:130` | rubric_lead_sentence | ô đầu `explore_autumn` "Autumn days are cool, with blue skies." (từ mới autumn) | V1 | chưa |
| A1 | `tt/03:28` | key_point_picture | `declared_mismatch` (dòng `>` ý 1 ô 1, app ô 3) | V1 | chưa |
| A1 | `tt/01:27` | key_point_picture | `same_best_group` ý 1, 2 cùng ô "Sunny" | V1 | chưa |
| A1 | `tt/05:154` | học_quá_15 (measure) | ô `explore_tet` 16 từ EN (8 + 8) | V1 | chưa |
| A1 | `tt/03:495` | option_and_card | `q4.q4_flame` vừa lựa chọn q4 vừa thẻ q5 | V1 + designer | chưa |
| A1 | `tt/06:351`, `:372` | option_and_card | coat, t-shirt (có từ trước, mốc E1, chưa ai sửa) | V1 + designer | chưa |
| A1 | `tt/02:406`, `:543`, `tt/03:468` | thiếu bump | xem mục 4 | V1 | chưa |
| A1 | `lon-len/02:249` (ngoài lô) | K14 2 → 3 (`hatch`) | do bỏ "hatch" ở `gn/04` (nợ E1) | pm nhận hoặc content-editor `lon-len` | chưa |
| A1 | `cay-quanh-em/04:266` (ngoài lô) | K14 0 → 1 (`petals`) | do `tt/05` bỏ "petals"; vẫn ≤ 2 | không cần sửa | — |
Không dòng đỏ nào ở lần đo pha 0 (pha 0 mở máy). Trong 23 dòng trên không có lỗi (exit 0).

**8. Chưa làm / cần người khác:** (1) 23 dòng đỏ ở bảng; sau vòng 2 dev chạy A2. (2) ios-dev sửa bốn dòng `table` (mục 6) khi chữ chốt. (3) Ba chỗ `[CẦN KIỂM]`, TTS, build: sau A2. (4) Chưa `tts`, `build`, `check-pack`.

### tester rubric vòng 1 (11/12)
(tester 11/12, cây làm việc sau U, V1, V2 vòng 1, designer vòng 1/1b, dev A1; HEAD `cf528f2` + D0; chưa commit. Chỉ đọc và chạy lệnh đọc; không sửa `content/`, không tts/build, không simulator. Đã đọc lại cuối file ngay trước khi ghi: cuối file là `### dev pha A1 (11/12)`. Đầu ra scratchpad `/private/tmp/claude-501/s/235946646309/scratchpad/R/`. Đọc: toàn bộ 20 bài qua bản rút (Ý chính, từng ô Học, mọi câu w/q gồm lựa chọn, gợi ý, giải thích, dòng `> dựa trên`, nhãn giỏ Chơi), đọc nguyên văn `ct/03` và các ô/khối bị nêu; phần `Từ vựng`, `Thưởng`, `Ghi chú` chỉ grep. VI chỉ soát mẫu (K7). **Ảnh mới chưa tải về `content/.images` (`q4_open`, `q4_deep`, `ct/05` `q3_ripe`…) nên tôi chưa mở được: mọi nhận định "ba hình khác nhau rõ" (K11) cho các hình đó ghi "chưa kiểm hình".**)

**Kết luận: KHÔNG ĐẠT vòng 1.** Lý do: (1) hai chỗ trượt tiêu chí nặng: **K8 `ct/03:30`** (ý chính 2 có 9 từ) và **K3 `ct/05:168`** (`siren` nói khi ô hiện ảnh gà trống); (2) hai khoá ảnh hỏng (con trỏ chết `q1_sloth` ở `noi/06`, `noi/08`) làm một lựa chọn quiz mất hình; (3) mốc máy chưa về 0 (`key_point_picture` 15, `rubric_lead_sentence` 2, `rubric_basis_missing` 1, `age_words_en` 2, `alt_words_en` 2, `measure` 1 vượt, `twice_in_run` 1, `option_and_card` 3, `image_reuse_target_missing` +1); (4) 7 câu đổi điều hỏi mà `version` chưa bump; (5) một bài ngoài lô tăng K14 vượt trần (`lon-len/02`). Phần còn lại (K1–K16 tay) đa số đạt; chữ đã đi đúng hướng (K11, K12, K16, K13 phần lớn sạch).

**Máy chạy (cây làm việc)**
| Lệnh | Kết quả |
| --- | --- |
| `terms --group explorer` ba chủ đề | 20 bài, **1 vượt: `ct/03` = 3 (heart, lungs, brain; pm nhận (c))**. Còn lại: noi 0,1,2,2,2,2,1,0 · tt 1,2,1,0,0,0 · ct 1,0,3,1,2,0. `--unbold group`: 2 vượt (`tt/02` 3, `ct/03` 3). Khớp bảng dev A1 từng bài. |
| K14 so mốc (HEAD + D0 trong `git worktree` tạm, đã xoá) | Discoverer 98 bài, Scientist 68 bài: **trùng từng byte** (`--unbold topic|group`). Explorer ngoài lô: **`lon-len/02` 2 → 3 (vượt; từ `hatch`, do `gn/04` bỏ "hatch")**, `cay-quanh-em/04` 0 → 1 (`petals`, ≤ 2), `nui-song-va-bien/06` 3 → 2 (giảm). Ba bài vượt cũ không đổi: `cay-quanh-em/01` 3, `bau-troi/03` 4, `05` 3. |
| `validate E2 --min-app-version 0.4.0 --key-points` | **0 lỗi, 65 cảnh báo**: `key_point_picture` 15, `md_needs_check` 23, `topic_play_repeat` 16, `topic_play_variety` 3 (nợ cũ), `rubric_lead_sentence` 2 (`noi/03:134`, `tt/03:130`), `alt_words_en` 2 (`ct/04:580`, `ct/05:530`), `age_words_en` 2 (`ct/03:30`, `noi/05:443`), `rubric_term_ceiling` 1 (`ct/03:212`, nhận), `rubric_basis_missing` 1 (`noi/04:395`). Toàn kho: 0 lỗi, 778 cảnh báo, 3 `image_reuse_target_missing` (mốc 2: thêm `gn/02:302`). Khớp dev A1. |
| `measure-explorer` ba thư mục | 20 bài · 82 ô Học · 164 màn · **1 vượt: `tt/05:154` ô Tet 16 từ EN (câu chính 8 + `fact` 8)**. Màn dài nhất 9 từ (`ct/02:386`); giọng đầu trang EN 8,8 s, VI 10,1 s (`noi/03:130`) ≤ 12 s; ký tự VI 86 (`noi/03:135`). |
| `images check` ba thư mục JSON | `20 file chọn ảnh · lệch khung 24 · image_small 0 · image_reused 52 (places_in_lesson 48, option_and_card 3, twice_in_run 1)`. Chạy cùng lệnh trên worktree HEAD ra đúng mốc dev (`25 · 0 · 64 (50, 6, 8)`). So từng dòng `places_in_lesson`: **tổng giảm 50 → 48 nhưng thêm 2 dòng mới 4 chỗ**: `noi/03` `explore_trees` (con lười: ô, giỏ, từ, q4) và `tt/05` ảnh áo khoác đỏ (`arrange_winter`, `q1_coat`, `q5_cold`, `vocab.cold`); bốn dòng 5–7 chỗ của HEAD đã hạ xuống. |
| Version so `git show HEAD:` (tự bóc khối) | **16 khối bump, tất cả HEAD + 1**: ct/02 q2, q5 · ct/05 q3 · noi/02 q5, noi/03 q4, noi/04 q5, noi/05 q4, noi/08 q2 · tt/02 q1, q2, q5 · tt/05 w2, q3, q5 · tt/06 w1, q5. `id:` không đổi, không khối nào bị xoá, id mới: `noi/06` `wildebeest`, `tt/05` `cold`. **Thiếu bump 7 câu** (đúng như dev A1 mục 4): `noi/03:341` q1, `noi/05:306` q1, `noi/06:382` q3, `noi/07:41` w1 (nhãn), `tt/02:406` q3 (nhãn), `tt/02:543` q6, `tt/03:468` q5. Tôi xem cả bảy: ý hỏi và đáp án giữ nguyên, chỉ đổi cách nói; bump hay ghi lý do là việc pm/U/V1 chốt (không chặn nếu có dòng lý do). |
| Đối chiếu K10 `grep -c '^### (w\|q)'` với `'^> (dựa trên ô\|ôn bài) '` | 16/20 khớp; lệch bốn bài như dev: `noi/03` 8/9, `noi/07` 9/11, `noi/08` 9/11 (nhiều dòng cho một câu, chấp nhận), **`noi/04` 8/7: q3 dòng `:407` ghi "dựa trên **nhãn và ảnh** ô Mangrove" nên máy không nhận** (lại sau `hint`, không ngay trước `prompt`). `> Câu hỏi trục:` 20/20; `> K1–K16` 20/20. |
| Grep K11, K12, K16 | K11 `prompt\|statement\|instruction` và nhãn lựa chọn có phủ định: **0 dòng**. K12 hint kết thúc `?`: **0** (mốc 5); `Remember:`/`is (it\|a\|an)`: 0; "Remember the…": 2 (`noi/07:53` "Remember the yellow grass of the dry season.", `ct/04:417` "Remember the five pictures you tapped."), X không là đáp án: đạt. K16: 0 chữ số/đơn vị ở chữ bé nghe; số bằng chữ ≤ 10 (four, two, five, twelve); chỉ "twelve" có `> K16:`. Ba dòng nợ E1: `grep hatch` chữ bé nghe `goi-ten-va-nhom-dong-vat` **0 dòng**. |

**Grep chữ cấm và dòng "không dùng" của ba `_topic.md`** (lệnh: `awk` bỏ dòng `>`, `image.brief`, khối `## Ghi chú`, trường kỹ thuật; rồi `grep -iE` theo danh sách từng chủ đề)
- #4: `'khí hậu|climate|xích đạo|bán cầu|equator|hemisphere|thích nghi|adapt|habitat|môi trường sống|antarctica|châu nam cực|wetland|gấu bắc cực|bản đồ|map|globe|quả địa cầu|Hoàng Sa|Trường Sa|Biển Đông|survive|species|breed|Trái Đất|Earth'` → chỉ có: "Trái Đất/Earth" ở `noi/01:135,556`, `noi/02:549`, `noi/08:20,21,29,30,158,227,228,448,449,593-599` (cho phép: `_topic` chỉ cấm bản đồ, quả địa cầu, ảnh Trái Đất từ vũ trụ; "Earth" là chữ thường của bài 8) và **"habitat" ở `noi/01:48,58,60`** (w1 ôn bài #2 *Sinh vật sống ở đâu?*; `_topic` #4 bảng Tên gọi cấm "nhà/môi trường sống" cho nơi sống, `habitat` là từ của #2: chấp nhận, ghi).
- #5: `'bão|lũ|hạn hán|sét|storm|flood|drought|lightning|nhiệt kế|thermometer|gần Mặt Trời|nghiêng|tilt|khí hậu|climate|mùa hạ|cả nước|âm lịch|lunar|tháng Giêng|birthday|sinh nhật|christmas|giáng sinh|fall|royal poinciana'` → chỉ "fall" là động từ (lá rụng) ở `tt/03:99,186,345`, `tt/06:416`: đạt. Không "bloom" ở chữ bé nghe của `tt/02`; `tt/03:~58` w1 có "blooms" (từ thường, V1 đã ghi).
- #6: `'organ|cơ quan|âm thanh|belly|bao tử|dây thần kinh|nerve|skull|hộp sọ|bone|xương|fingertip|cheek|sight|thần kinh|máu nóng|đẻ con'` → **`alt.en` `ct/03:222` "A head with the brain inside the skull" (+ `alt.vi` `:223` "hộp sọ")**, **`alt.en` `ct/02:294,373,593,609` "A fingertip touching a table"** (V2 báo đã bỏ skull, fingertips ở chữ Học nhưng `alt` còn; `alt` là chữ VoiceOver đọc: lỗi nhẹ), `ct/05:15` tiêu đề "More about sight, smell and sound" (tiêu đề bài, `sight`/`sound` chữ chủ đề, chấp nhận).
- **G5 #5: 0 ô/câu chỉ có ví dụ Việt Nam.** Chi tiết bên dưới ở mục `tt/05`.

**Kiểm riêng theo yêu cầu**
1. **`ct/03` đủ 5 điều kiện (c): 4/5, trượt điều kiện 4.** (1) hình riêng từng bộ phận lúc nói tên: **đạt** (Heart `explore_heart` mới "A body drawing with the heart coloured red"; Lungs `explore_lungs`; Stomach `explore_food` tô dạ dày; Brain `explore_head`; thẻ từ `heart` hình riêng). Chưa mở hình `explore_heart` (designer ghi `images check` ct 0 lệch khung). (2) một việc ≤ 8 từ ở câu chính: **đạt** (7, 6, 7, 6 từ). (3) có so sánh bé cảm được ở `fact`: **đạt** (tim: "Feel your heart beat with your hand."; phổi: "spongy, like a kitchen sponge"; não: "Touch your head."; dạ dày "Food goes from your mouth to it." là điều bé biết, không phải so sánh nhưng q4 dựa đúng nó). (4) **Ý chính ≤ 1 tên mỗi ý và mỗi câu ≤ 8 từ: TRƯỢT.** `ct/03:30` ý 2 "You can feel your heart beat in your chest." **9 từ** (K8 nặng; `age_words_en`); và ghép ý chính vẫn đỏ: `:28` `same_best_group` ý 1 và 3 cùng ô "Inside you"; `:30` ý 2 chung ≤ 1 từ với mọi ô (Tổng kết ý 2 vẫn lấy ảnh ô Heart nhưng máy không xác nhận). (5) không thuật ngữ thứ tư: **đạt** (`skull` đã bỏ ở chữ Học, q6, trừ `alt` `:222`; `blood` chỉ ở ô Heart `:147` và giải thích/feedback q3 `:428,:432`, không ở danh sách đếm). K14 = 3 pm nhận (c). Thêm: `ct/03:452` q4 `explanation_wrong` "The order is banana, mouth, then stomach." chỉ liệt kê, không câu quan hệ (K13, nhẹ).
2. **`ct/05` sau đổi G1 và phần an toàn giữ:** xoài chín (q3, bump 1 → 2): **đạt**. "Which mango is ripe?" 2 lựa chọn xoài xanh/vàng; dấu hiệu màu, `fact` ô See "Eyes tell you when a mango is ripe." + ảnh ô xoài chín vàng; hint "Look at the colour of each mango." không lộ; `[CẦN KIỂM]` (vài giống chín vẫn xanh) hợp lý. Ảnh `q3_ripe` (Alphonso, CC BY 2.0) và `q3_green` (CC BY 3.0) là mới, chưa mở. Giao thông đã bỏ ở ô See và q3 (đèn đỏ). **Phần an toàn giữ theo pm (ô Keep safe, giỏ Danger/Safe, q4–q6, ý chính 3) đúng như phiên chính ghi.** Còn sót: thẻ "Red light" ở giỏ Danger (`ct/05:269-270`; V2 đã báo, pm cho "cân nhắc, không chặn"); q6 hint "Think about crossing the street with a grown-up." và q5 "Ambulances need to get by fast." vẫn là cảnh đường phố (G1 nhẹ). **Trượt mới: K3 `ct/05:168` `fact` ô Hear "A siren is a loud warning sound." mà ảnh ô là gà trống gáy (`explore_listen`)**: `siren` là thuật ngữ đếm (K14 = 2: siren, danger) nói khi chưa có hình còi; hình còi chỉ ở Chơi (`tray_siren`) và q5. Đề xuất: đổi `fact` sang gà trống hoặc đổi ảnh ô sang xe cứu thương/còi (khoá mới), giữ K14 ≤ 2.
3. **`tt/02` dựng lại:** không còn `autumn`, `winter`, `bloom` ở chữ bé nghe (grep trên): **đạt**; "A year has four seasons." (ô đầu, không nêu tên mùa; `> K1, K3:` `:133`), K14 = 2 (spring, summer). **Thẻ sen ở giỏ Summer: KHÔNG có căn cứ** trong ô Học: ô Summer chỉ nói phượng và "Summer days are long."; câu sen chỉ nằm ở `examples` (app không đọc vì ô có `fact`) và `feedback` thẻ "Think of ponds on the hottest days." (`tt/02:303`). Thẻ ve (`:313`) cũng không có căn cứ ở Học ("bé dựa vào hiểu biết đời thường", chính V1 ghi). Hai thẻ này rơi vào cùng chỗ: V1 vòng 2 thay bằng thẻ khớp chữ ô Summer (ngày dài, nắng, biển) hoặc thêm dấu hiệu vào `fact`, như phiên chính 10/12 đã chốt. Các câu Quiz còn lại: q1 đáp án đào dựa ô Spring, q5 "Peach trees have flowers. Which season is it?" ba lựa chọn spring/summer/"cold season" đạt (hint "Think of warm days after the cold." không nêu đáp án), q6 "Only spring has flowers." (Sai) dựa ô Summer. G5: ô Spring "Peach trees have flowers in spring, at Tet." có điều chung cạnh (ô New leaves "Many trees…", fact "Bees visit the flowers"): đạt.
4. **`tt/05` ô Tet G5: đạt.** Câu chính "A new year starts. We call it Tet." cạnh `fact` "People in many places celebrate a new year." (`:160`); q3 hỏi điều chung "Which one celebrates a new year?" (summer holiday / Tet); thẻ bánh chưng chỉ là thẻ sưu tầm và lựa chọn sai ở q1. **Trượt K6 (máy): ô `explore_tet` 16 từ EN (câu chính 8 + `fact` 8; trần 15), `tt/05:154`.** V1 ghi 15, thực tế 16. Sửa: rút `fact` còn "Many places celebrate a new year." (6 từ). Thêm nhẹ: `tt/05:188` ô Summer holiday `fact` "Sand is tiny bits of rocks and shells." không cùng ý với câu chính "School stops for the summer holiday." (K2/K15 nhẹ; ảnh bãi biển giúp q1).
5. **`noi/06` dựng lại: đạt phần chữ.** `herd` đã bỏ; ô `explore_herd` nhãn "Big group", câu chính "Wildebeest walk far to find water." (ảnh "Many wildebeest together"); `wildebeest` là tên thấy được (có hình ở ô); K14 = 2 (savanna, dry season); Ý chính 3 "Big groups walk far to find water."; thẻ voi bỏ khỏi Chơi, giỏ Eats leaves/grass/meat có hươu cao cổ; ngựa vằn, linh dương đầu bò; sư tử. q3 đổi chữ ("big groups") giữ đáp án. Trượt: (a) **`gn/02:302` brief `tray_elephant` ở `noi/dong-co-xavan` thành `image_reuse_target_missing` mới** (md `noi/06` không còn khoá; khoá JSON vẫn còn, nhưng brief là chỗ máy kiểm); (b) **K3 `noi/06:115`** `fact` ô Savanna "Lions here sleep most of the day." nói `lions` khi ô hiện cảnh đồng cỏ không con vật (brief của chính V nói "không con vật"); hình sư tử chỉ ở Chơi và q6; (c) **con trỏ chết `q1_sloth`** (`noi/06:350`, `noi/08:397`): JSON `dong-co-xavan.json` và `moi-con-vat-mot-noi-song.json` `q1.q1_sloth` có `same_as: q3.q3_sloth` ở `noi/04`, mà khoá `q3_sloth` đã bị bỏ khỏi `rung-ngap-man-va-dam-lay.json`: tôi tự kiểm bằng script, đúng như dev A1, **lựa chọn "sloth" ở hai câu mất hình** (K11 "mọi lựa chọn có hình", lỗi ảnh nặng).
6. **`noi/03` Amazon:** "bigger than Vietnam" đã bỏ; ô Amazon "The Amazon is the biggest rainforest." (`[CẦN KIỂM]` có; K4/K16 đạt, không số, không lấy nước làm thước); `examples` "bigger than any other rainforest". Đạt. Còn: `noi/03:134` ô đầu máy báo K1 vì dòng miễn ghi sai tiền tố "> K1, K3 (SK-162):" (máy chỉ đọc `> K1, K3:`); về nội dung K3(b) đạt (nhãn "Hot, rainy forest" là phần tả, câu chính gọi tên). **G5/G2 nhẹ `noi/03:427` q3 `explanation_correct` "Yes! Our rainforests are hot and rainy, too."** ("Our" giả định bé ở Việt Nam). K6 VI ô đầu 86 ký tự (`:135`), nằm trong 12 s.
7. **`noi/08` q2 lười: đạt.** "A sloth climbs tall, leafy trees." (Đúng, bump 1 → 2); khớp ô Hot and wet "Rainforest animals climb tall, leafy trees." và `noi/03` (tên đã gặp, có hình ở Chơi); hint "Look where the sloth hangs." không lộ đáp án; DOK 1. Việc thay câu con trâu (Duy duyệt 29/11) đã được phiên chính ghi `cho-duy.md`. Lỗi kèm theo: con trỏ chết ở mục 5(c) (q1, không phải q2). Ghi: `noi/08:151-190` ô Hot and dry ảnh là đồi cát không con vật nhưng câu chính "Big ears help desert animals stay cool." (K3 nhẹ, ô là tổng kết, q5 có hình ba con vật để bé nhìn tai).
8. **`[CẦN KIỂM]` mới** (so `git show HEAD:`): `noi/02` ×3 (chim cánh cụt thay phiên vào giữa, hải cẩu Weddell chèo chân), `noi/03` ×2 (lười bám cành bằng móng, A-ma-dôn rừng mưa lớn nhất), `noi/04` ×1 (nước rừng ngập mặn mặn hoặc lợ, đầm lầy ngọt), `noi/05` ×4 (biển khơi sâu hơn gần bờ, cá nhỏ trú san hô, "dark, like night"), `noi/07` ×1 (giếng cạnh ốc đảo), `noi/08` ×2 (lười, gấu trắng), `tt/06` ×1 (vải sáng màu mát hơn), `ct/05` ×1 (xoài chín vàng, vài giống chín vẫn xanh). Hợp lý, đều là điều cần người duyệt chuyên môn; pm cộng vào `cho-duy.md` mục 9. Không thấy số liệu hay so sánh mới nào thiếu cờ ngoài danh sách trên (soát `five senses`, `two seasons` không có dòng K16 riêng: nhẹ, góp ý).

**Tên thấy được: kiểm 16 từ, "hình của chính nó lúc nói lần đầu"** (khoá ảnh)
| Từ | Chỗ nói lần đầu | Hình lúc đó | Kết quả |
| --- | --- | --- | --- |
| walrus, tusks | `noi/01` ô Walrus `:189,:195` | `explore_walrus` (ngà thấy trong ảnh theo ghi chú) | Đ |
| polar bear, arctic fox | `noi/01` `explore_bear`, `explore_fox` | cùng tên | Đ |
| **seals** | `noi/01:148` câu chính ô Polar bear | `explore_bear` (không có hải cẩu; `explore_seal` ở `noi/02`) | **T nhẹ** |
| emperor penguin | `noi/02` ô Huddle | `explore_huddle` | Đ |
| **gibbons** | `noi/03:137` `fact` ô đầu | `explore_vietnam` (rừng rậm, không vượn) | **T nhẹ** |
| hornbill | `noi/03` Chơi `tray_hornbill`, q1 | thẻ riêng | Đ |
| sloth, poison dart frog | `noi/03` ô Up in the trees, On the ground | `explore_trees`, `explore_ground` | Đ |
| whale, jellyfish | `noi/05` ô Open sea, Deep sea | `explore_open_sea`, `explore_deep` | Đ |
| sea turtle | `noi/05` Chơi `tray_sea_turtle` | thẻ riêng | Đ |
| wildebeest, giraffe | `noi/06` ô Big group, Giraffe | cùng tên | Đ |
| **lions** | `noi/06:115` `fact` ô Savanna | `explore_savanna` (không con vật) | **T nhẹ** |
| camel, hump, fennec fox, date palms | `noi/07` ô Camel, Fennec fox, Oasis | cùng tên (bướu thấy trong ảnh lạc đà) | Đ |
| raincoat, puddle | `tt/01` Chơi / `tt/04` q4 | thẻ, lựa chọn có hình | Đ |
| coat | `tt/01` ô Cold | `explore_cold` (áo khoác trên móc) | Đ |
| **bats, whales** | `ct/01:192` `fact` ô People | "A child seen from behind" | **T nhẹ** |
| heart, lungs, stomach, brain | `ct/03` bốn ô | hình riêng từng bộ phận (xem trên) | Đ |

**Lưới 20 bài × K1–K16.** Ký hiệu: **Đ** đạt; **T** trượt kèm `file:dòng`, mức (nhẹ/nặng); "Khác" = ảnh, G, máy ngoài K. Bài chấm đủ K1–K16 tay: `ct/03` (bắt buộc), `noi/03`, `noi/06`, `tt/02`, `tt/05`, `noi/08`, `ct/05`, `noi/01`, `tt/01`, `ct/01` (mỗi chủ đề ≥ 2, gồm mọi bài dựng lại); bài còn lại soát đủ K3, K5, K10, K11, K12, K13 và máy.
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 | Khác |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| noi/01 | Đ | Đ | **T nhẹ** `:148` seals | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:515` hai câu lý do | Đ (0) | Đ | Đ | `habitat` `:48` ôn #2 (chấp nhận) |
| noi/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| noi/03 | **T nhẹ** `:134` (máy: dòng miễn sai tiền tố; K3(b) đạt) | Đ | **T nhẹ** `:137` gibbons | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:351` "who can fly" | Đ | Đ (2) | Đ | Đ | G5 `:427` "Our"; `:211` "Its bright skin" (chủ ngữ số nhiều "frogs"); `twice_in_run` `:421`; `explore_trees` 4 chỗ (mới); thiếu bump q1 `:341` |
| noi/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:28`, `:32` | **T nhẹ** `:407` (tiền tố "nhãn và ảnh ô"; máy `:395`) | Đ (hình q4 pond/swamp chưa mở) | Đ | Đ | Đ (2) | Đ | Đ | — |
| noi/05 | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:443` 9 từ | Đ | Đ | Đ | Đ | chưa kiểm hình `q4_open`, `q4_deep` (cả hai tối, thẻ xếp thứ tự) | Đ | Đ | Đ (2) | **T nhẹ** `:184` câu chính ô Deep sea hai ý (dark, cold) | Đ | thiếu bump q1 `:306` |
| noi/06 | Đ | Đ | **T nhẹ** `:115` lions | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | `gn/02:302` target missing; `q1_sloth` chết `:350`; thiếu bump q3 `:382` |
| noi/07 | Đ (`> K1, K3:` `:155`) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:29`, `:31` | Đ (q4 ba dòng; `:467` trích "called rainforests" cũ) | Đ | Đ | Đ | Đ (1) | Đ | Đ | thiếu bump w1 `:41` |
| noi/08 | Đ | Đ | Đ (ô Hot and dry `:175` ảnh không con vật: nhẹ) | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:29`, `:33` | Đ (q4 ba dòng) | Đ | Đ | Đ | Đ (0) | Đ | Đ | `q1_sloth` chết `:397` (nặng ảnh); q2 lười Đ |
| tt/01 | Đ | Đ | Đ | Đ (`fact` "tiny water drops" `:152` góp ý) | Đ | Đ | Đ | Đ | **T nhẹ** `:27` | **T nhẹ** `:333` q1 raincoat (ô Rainy không nói áo mưa; Chơi mới có) | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| tt/02 | Đ (`:133`) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** Chơi: thẻ sen `:303`, ve `:313` không căn cứ ở Học | Đ | Đ | Đ | Đ (2) | Đ | Đ | thiếu bump q3 `:406`, q6 `:543` |
| tt/03 | **T nhẹ** `:130` (máy; thiếu `> K1, K3:`; ảnh tán cây xanh dưới trời xanh, "blue skies" thấy được nhưng không phân biệt mùa thu) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:28` `declared_mismatch` | Đ | Đ | Đ | **T nhẹ** `:438` giải thích q4 nói "After autumn, winter comes." mà thứ tự chỉ có xuân, hè, thu | Đ (1) | Đ | Đ | G5 `:58` "Students call it the school flower"; `option_and_card` `:495`; thiếu bump q5 `:468` |
| tt/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:316` q1 raincoat, `:424` q4 puddle (không ở ô Học) | Đ | Đ | Đ | Đ (0) | Đ | Đ | — |
| tt/05 | Đ | Đ (`:188` `fact` lệch, nhẹ) | Đ | Đ | Đ | **T nhẹ** `:154` 16 từ (máy) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ (`> K16` "twelve") | G5 ô Tet Đ; `arrange_winter/q1_coat/q5_cold/vocab.cold` 4 chỗ (mới) |
| tt/06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:531` giải thích nhắc lại kết luận | Đ (0) | Đ | Đ | `option_and_card` `:351`, `:372` |
| ct/01 | Đ | Đ | **T nhẹ** `:192` bats, whales (ô People ảnh "child seen from behind") | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| ct/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:27`, `:29` | **T nhẹ** `:434` q4 (tai không ô nào dạy) | Đ | Đ | Đ | Đ (0) | Đ | Đ | `alt` "fingertip" `:294,373,593,609` |
| ct/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nặng** `:30` 9 từ | **T nhẹ** `:28` (ý 1, 3 cùng ô), `:30` | Đ | Đ | Đ | **T nhẹ** `:452` | Đ (3, pm nhận (c)) | Đ | Đ | `alt` "skull" `:222-223`; K14 nhận |
| ct/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:27`, `:30` | **T nhẹ** `:502` q5 (chỗ mắt, mũi, lưỡi trên đầu không ô nào dạy) | Đ | Đ | Đ | Đ (1) | Đ | Đ | `alt_words_en` `:580` (11 từ) |
| ct/05 | Đ | Đ | **T nặng** `:168` siren/ô Hear ảnh gà trống | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:32` | Đ | Đ | Đ | **T nhẹ** `:96` w2 giải thích nói đầu gối | Đ (2) | Đ | Đ | G1 nhẹ: thẻ "Red light" `:269`, q6 hint; `alt_words_en` `:530` |
| ct/06 | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** (góp ý) `:369`, `:561` ví dụ phở (G2/G5) | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | — |
Tổng: **2 T nặng** (`ct/03` K8, `ct/05` K3); T nhẹ rải 18 chỗ; 0 T ở K2, K4, K5, K11 (trừ hình chưa mở), K15 (một chỗ nhẹ), K16.

**Bảng lỗi (mã L, chia theo người; `file:dòng`; bước tái hiện = chạy lệnh ở bảng máy)**
| Mã | Người | `file:dòng` | Mô tả, mong đợi → thực tế | Mức |
| --- | --- | --- | --- | --- |
| L1 | V2 | `ct/03:30` | ý chính 2 "You can feel your heart beat in your chest." 9 từ (K8 ≤ 8; `age_words_en`); mong đợi ≤ 8 từ, vd "You can feel your heart beat." (khi bỏ "in your chest" thì ý chung "heart" với ô Heart, ghép ảnh tốt hơn) | nặng |
| L2 | V2 | `ct/05:168` | `fact` ô Hear nói `siren` khi ảnh ô là gà trống (K3, K14 đếm siren) → đổi `fact`/ảnh ô, giữ K14 ≤ 2 | nặng |
| L3 | U + dev | `noi/06:350`, `noi/08:397`; JSON `dong-co-xavan.json`, `moi-con-vat-mot-noi-song.json` `q1.q1_sloth` | `same_as q3.q3_sloth` ở `noi/04`, khoá đã bỏ → lựa chọn lười mất hình. Trỏ lại `q4.q4_sloth` hoặc `learn.explore.explore_trees` ở `noi/03` | nặng (ảnh) |
| L4 | U | `gn/02:302` | brief `arrange_elephant` "Dùng lại hình `tray_elephant` ở bài `noi/dong-co-xavan`", md không còn khoá → `image_reuse_target_missing` 3 (mốc 2) | nhẹ |
| L5 | V2 | `ct/02:27,29` · `ct/03:28,30` · `ct/04:27,30` · `ct/05:32` | `key_point_picture` (7 dòng; mốc 0) | nhẹ |
| L6 | U | `noi/04:28,32` · `noi/07:29,31` · `noi/08:29,33` | `key_point_picture` (6 dòng) | nhẹ |
| L7 | V1 | `tt/01:27` · `tt/03:28` | `key_point_picture` (2 dòng; `tt/03` `declared_mismatch`: ý 1 "Some leaves turn yellow in autumn." bị ghép ô Red leaves, Tổng kết sẽ hiện lá đỏ cho lá vàng) | nhẹ |
| L8 | V1 | `tt/05:154` | ô Tet 16 từ EN (> 15), `measure` 1 vượt → rút `fact` | nhẹ |
| L9 | V1 | `tt/03:130` | thiếu `> K1, K3: <khoá ảnh> cho thấy <dấu hiệu>` trong khối ô đầu (`rubric_lead_sentence`); cân nhắc đổi câu chính sang điều thấy được hoặc ảnh có lá vàng | nhẹ |
| L10 | U | `noi/03:134` | dòng miễn K1 viết "> K1, K3 (SK-162):" nên máy không nhận → viết "> K1, K3:" (nội dung K3(b) đạt) | nhẹ |
| L11 | U | `noi/04:407` | `> dựa trên nhãn và ảnh ô Mangrove` sai tiền tố, đặt sau `hint` → `rubric_basis_missing` 1; sửa "> dựa trên ô Mangrove (…)" ngay trước `prompt.en` | nhẹ |
| L12 | U | `noi/05:443` | `explanation_wrong` 9 từ "The order is shallow water, open sea, deep sea." (K6, `age_words_en`) | nhẹ |
| L13 | V2 | `ct/04:580`, `ct/05:530` | `alt.en` 11 từ (≤ 10): rút "An eye, ear, nose, tongue and hand" | nhẹ |
| L14 | U + designer | `noi/03:421` | `twice_in_run`: cùng ảnh rừng ở q3, q5_rainforest, q6 (mốc 8 → 1) | nhẹ |
| L15 | V1 + designer | `tt/06:351,372` · `tt/03:495` | `option_and_card` (coat, T-shirt q1/q4 bài 6; `q4_flame` q4 với `q5_summer` bài 3). Mốc E1 yêu cầu 0 | nhẹ |
| L16 | designer | `noi/03` `explore_trees` (4 chỗ), `tt/05` `explore_cold` (4 chỗ) | hai dòng `places_in_lesson` mới > 3 (tổng 50 → 48 nhưng không "không tăng" theo từng dòng); lệch khung 24 (nợ cũ #4, mốc 25: giảm 1) | nhẹ |
| L17 | U, V1 | `noi/03:341`, `noi/05:306`, `noi/06:382`, `noi/07:41`, `tt/02:406,543`, `tt/03:468` | 7 câu đổi cách nói, `version` giữ 1: bump hoặc ghi lý do (đáp án và ý hỏi giữ nguyên) | nhẹ |
| L18 | pm | `lon-len/02:249` (ngoài lô) | K14 2 → 3 (piglet, **hatch**, adult) do `gn/04` bỏ "hatch" (đã sửa nợ E1): bài E3 vượt trần; `cay-quanh-em/04` 0 → 1 (`petals`, ≤ 2) | pm nhận hoặc content-editor sửa `lon-len/02` (E3) |
| L19 | V1 | `tt/02:303,313` | thẻ sen, ve ở giỏ Summer không có căn cứ ở Học (đúng nợ phiên chính 10/12) | nhẹ |
| L20 | V1 | `tt/01:333`, `tt/04:316,424` | K10 q1 raincoat, q4 puddle không ở ô Học (đúng nợ phiên chính 10/12) | nhẹ |
| L21 | V2 | `ct/02:434`, `ct/04:502` | K10 q4 (tai), q5 (chỗ mắt, mũi, lưỡi): không ô nào dạy (V2 đã ghi nợ) | nhẹ |
| L22 | U | `noi/01:148`, `noi/03:137`, `noi/06:115` · V2 `ct/01:192` | tên thấy được (seals, gibbons, lions, bats, whales) nói khi hình của chính nó chưa hiện (K3) | nhẹ |
| L23 | U | `noi/03:427`, `:351`, `:211`; `noi/01:515` | G5 "Our rainforests" (giả định bé ở Việt Nam); hint "Look at who can fly." đưa dấu hiệu chưa dạy; "Its bright skin" với chủ ngữ số nhiều "frogs"; giải thích đúng q5 hai câu | nhẹ |
| L24 | V1 | `tt/03:438` (giải thích q4 lạc đề), `tt/06:531` (nhắc lại kết luận), `tt/03:58` (G5 "school flower"), `tt/05:188` (fact lệch ô) | nhẹ |
| L25 | V2 | `ct/02:294,373,593,609` · `ct/03:222-223` | `alt` còn "fingertip", "skull"/"hộp sọ" (V2 đã bỏ ở chữ Học); `ct/03:452` (K13); `ct/05:96` (giải thích w2 nói đầu gối); `ct/05:269` thẻ Red light; `ct/06:369,561` ví dụ phở | nhẹ |
| L26 | dev (A2), ios-dev | — | sau vòng 2: chạy lại `validate`, `images`, `terms`, `measure`; ios-dev sửa bốn dòng `KeyPointPicturesTests` (dev A1 mục 6) khi chữ chốt | — |

**Điều chưa kiểm:** hình mới (`noi/04` q2, `q4_mangrove`; `noi/05` `q4_open`, `q4_deep`; `ct/05` `q3_ripe`, `q3_green`; `tt/03` `q4_peach`, `q4_flame`, `w2`; `ct/03` `explore_heart`) chưa nằm trong `content/.images` nên chưa mở: K11 và luật hình 9 cho các hình này ghi "chưa kiểm hình"; trang gốc ghi công của designer chưa mở lại. Không chạy `npm test` đủ, TTS, build, iOS test.

**Việc vòng 2 theo người (tối đa 3 vòng; đây là vòng 1/3)**
- **V2 (`co-the-cua-em`):** L1, L2 (hai tiêu chí nặng) trước; rồi L5, L13, L21, L25.
- **U (`noi-song-tren-trai-dat`):** L3 (cùng dev chuyển con trỏ), L4, L6, L10, L11, L12, L14 (cùng designer), L17 (bốn câu), L22, L23; `noi/03` ô đầu chọn sửa dòng `> K1, K3:`.
- **V1 (`thoi-tiet-va-cac-mua`):** L7, L8, L9, L15 (cùng designer), L17 (ba câu), L19, L20, L24.
- **designer:** L14, L15, L16; mở lại các hình mới ở danh sách "chưa kiểm" để tester soi.
- **dev:** L3 (chuyển con trỏ khi U chọn khoá), A2 đo lại sau vòng 2; bảng dòng đỏ lần đầu đã có (A1 mục 7).
- **pm:** L18 (nhận `lon-len/02` K14 3 hoặc giao E3), quyết bump hay ghi lý do cho L17.

### phiên chính sau tester vòng 1 + dev A1 (11/12)
- **L17 (7 câu đổi chữ chưa bump):** luật giữ như E1 — bump khi đổi đáp án, lựa chọn hay *điều được hỏi*; chỉ đổi lời (cùng điều hỏi, cùng đáp án, cùng lựa chọn) thì KHÔNG bump, ghi dòng `> version giữ 1 (SK-162): chỉ đổi lời, …`. Mỗi editor tự xét câu của mình (U: `noi/03` q1, `noi/05` q1, `noi/06` q3, `noi/07` w1; V1: `tt/02` q3, q6, `tt/03` q5).
- **L18 ngoài lô:** `lon-len/02` K14 2 → 3 (`hatch` hết "đã gặp" vì nợ E1 bỏ "hatch" ở `gn/04`): giao lô E3 (`lon-len` thuộc #7–#10), ghi nợ vào SK-163 khi mở. `cay-quanh-em/04` 0 → 1 (`petals`): trong trần, nhận.
- **L3 con trỏ chết `q1.q1_sloth` (`noi/06`, `noi/08`):** designer trỏ lại sang khoá lười còn sống (`noi/03` `q4.q4_sloth` hoặc gốc đúng khung), dev đo lại.
- **`ct/05` thẻ "Red light" + cảnh đường phố (G1 nhẹ):** V2 đổi thẻ "Red light" ở giỏ Danger sang dấu hiệu tự nhiên có ảnh sẵn (khói/lửa/ong…) nếu rẻ; không thì giữ, ghi lý do.
- Vòng 2: V2, U, V1, designer theo bảng L1–L26 của tester; dev A2 + tester vòng 2 sau đó.

### content-editor V2 vòng 2 (11/12)
Nháp AI, chưa duyệt, chưa chạy máy (V2 không có công cụ chạy lệnh). Làm L1, L2, L5, L13, L21, L25 cho `co-the-cua-em`.
- **L1 `ct/03`:** ý chính 2 "You can feel your heart beat." (6 từ; chung "heart" với ô Heart); ý 3 "Each part does its own job." (bỏ "inside" để khác ý 1). Đủ 5 điều kiện (c) (ý 2 một tên; "chest" còn ở hình ô Inside you và q5).
- **L2 `ct/05`:** `fact` ô Hear đổi "A very loud sound can be a warning." (không nêu `siren`; q5 vẫn hình còi + "move away" ở ô Keep safe, DOK 2). Không cần đổi ảnh ô Hear. Không bump (đổi `fact`).
- **L5 (`key_point_picture`):** viết lại ý chính cho mỗi ý chung ≥ 2 từ với một ô khác nhau: `ct/02` "Hands and fingers are body parts." / "Elbows and knees help you bend." / "Many parts work together."; `ct/04` "Eyes see and ears hear." / "Your nose smells and your tongue tastes." / (ý 3 giữ); `ct/05` ý 3 "Keep safe and tell a grown-up."; `ct/03` như L1. **Chưa đo được: dev A2 chạy `--key-points`, ios-dev sửa `KeyPointPicturesTests` bốn dòng `ct`** (ghép có thể vẫn lệch vì máy chỉ đếm câu chính/nhãn).
- **L13:** `alt.en` "An eye, ear, nose, tongue and hand" (`ct/04` `vocab.sense`, `ct/05` q6).
- **L21:** `ct/02` q4 thẻ `q4_ear` → `q4_elbow` (khuỷu tay, có ở ô Elbows and knees), `prompt` "Order from top to bottom.", đáp án q4_elbow, q4_knee, q4_foot, hint/giải thích đổi, **bump 1 → 2** (câu thứ ba của `ct/02`). `ct/04` q5 (mắt, mũi, lưỡi trên đầu): **miễn K10, giữ**, lý do ghi ở `ct/04` (bé nhìn mặt mình, ba thẻ có hình rõ; pm nhận).
- **L25:** `alt` bỏ "fingertip" (`ct/02`, "A finger touching a table"), bỏ "skull" (`ct/03` `explore_head`); `ct/03` q4 `explanation_wrong` "Food enters your mouth, then your stomach."; `ct/05` w2 giải thích "Your arm folds at the elbow."; `ct/06:369,561` ví dụ phở: chưa sửa (góp ý G2/G5 nhẹ).
- **Thẻ "Red light" `ct/05`:** giữ, ghi lý do và chờ pm (không có ảnh tự nhiên có sẵn hợp; thay cần ảnh mới hoặc bỏ giỏ theo G1).
- **Câu bump `version` (tổng `ct`):** `ct/02` q2, q4, q5; `ct/05` q3. **Không `[CẦN KIỂM]` mới.**
- **Việc designer/dev:** `ct/02` JSON thêm `q4.q4_elbow` `same_as` `tray.tray_elbow` (khoá `q4.q4_ear` giữ vì chủ đề khác mượn; `tray_elbow` thêm một chỗ ở q4, kiểm `places_in_lesson`). Thẻ Red light: nếu pm muốn thay, designer tìm ảnh.
- **Clip sinh lại:** `ct/03` ý chính 2, 3, q4 `explanation_wrong`; `ct/05` `fact` Hear, ý chính 3, w2 `explanation_correct`; `ct/02` ý chính 1–3, q4 (prompt, hint, giải thích, nhãn thẻ); `ct/04` ý chính 1–2.

### content-editor U vòng 2 (11/12)
Sửa đúng dòng theo L3, L4, L6, L10, L11, L12, L14, L17, L22, L23. Tự soát tay; dev A2 đo lại.
- **L10** `noi/03` dòng ô đầu: `> K1, K3: `explore_vietnam` cho thấy rừng rậm xanh, cây cao nhiều tầng; câu chính gọi tên `rainforest` ngay cạnh ảnh.` Câu VI ô đầu rút còn "Rừng nóng, mưa nhiều là rừng mưa nhiệt đới. Việt Nam cũng có." (dưới 61 ký tự).
- **L11** `noi/04` q3: dòng `> dựa trên ô Mangrove (…)` và ô Fiddler crab chuyển lên ngay trước `image.brief`, tiền tố đúng.
- **L12** `noi/05` q4 `explanation_wrong`: "The order is shallow, open, then deep. The water gets deeper." (7 và 4 từ); VI theo.
- **L14** `noi/03` q6: hình đổi từ `explore_vietnam` sang `explore_amazon` (alt "A huge forest with a river"). **Designer:** trỏ `same_as` hình q6 sang `explore_amazon`.
- **L17 không bump (chỉ đổi lời), đã ghi dòng `> version giữ 1`:** `noi/03` q1, `noi/05` q1, `noi/06` q3, `noi/07` w1 (nhãn).
- **L22** `noi/01` ô Polar bear: "Polar bears hunt on the sea ice." (bỏ `seals`); `noi/03` ô đầu `fact` "Some animals here sing loudly at dawn." (bỏ `gibbons`). **Không sửa `lions` `noi/06:115`:** `fact` đó là chỗ duy nhất cho dấu hiệu của q6 (`lions_live_in_jungle`, K10); đổi thì q6 mất căn cứ. Sư tử có hình ở thẻ Chơi và q6; pm nhận ngoại lệ K3 nhẹ này hoặc chọn bỏ q6.
- **L23** `noi/03`: q3 giải thích "Vietnam's rainforests are hot and rainy, too."; q1 hint "Think about who can reach tall branches."; ô On the ground `fact` "Their bright skin says…". `noi/01:515` hai câu lý do: để nguyên (hai câu ngắn, không đưa thêm ý).
- **L6 (`key_point_picture`) viết lại ý chính cho ghép ảnh:** `noi/04` ý một "Mangroves and swamps are wet places.", ý ba "Cranes find food. Crabs dig holes."; `noi/07` ba ý: "A desert is dry and sandy. Rain is rare." / "Camels walk far on hot sand." / "Big ears help desert animals stay cool." (ý "ngày nóng đêm lạnh" ở `fact` ô Sahara, "trốn nắng" ở `fact` ô Fennec fox). **`noi/08` chưa sửa:** ý một "Earth has hot, cold, wet and dry places." chung chữ với cả bốn ô, ý ba "Each animal needs its own kind of place." không chung chữ ô nào; sửa cho ghép được phải đổi nghĩa ý chính bài tổng kết, nhờ pm chọn (hoặc miễn L6 cho bài `review`). Cần `_topic.md` (ý chính bài 4, 7) và `KeyPointPicturesTests` theo; tôi chưa cập nhật `_topic.md` cho hai bài này. Clip: ý chính `noi/04`, `noi/07`.
- **L4** `gn/02:302`: brief `arrange_elephant` nay trỏ `tray_elephant` ở `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (khoá còn trong md). **Designer/dev:** đổi `same_as` của `arrange.arrange_elephant` trong `dong-vat-co-vu.json` sang khoá đó và kiểm `alt` "An African elephant" có đúng loài ảnh (md `con-vat-an-gi` ghi voi châu Á dưới nước nhưng JSON `tray_elephant` ở đó là ảnh voi mẹ và con); nếu không khớp, đổi `alt` hoặc chọn khoá khác.
- Clip cần sinh lại thêm: `noi/01` câu chính ô Polar bear; `noi/03` câu chính và `fact` ô đầu, `fact` ô On the ground, q1 hint, q3 giải thích đúng; `noi/05` q4 `explanation_wrong`.

### content-editor V1 vòng 2 (11/12)
Sửa đúng dòng theo L7, L8, L9, L15, L17, L19, L20, L24 và việc designer báo. Tự soát tay; không chạy máy; không bump thêm.
- **L7** `tt/01` ý chính: ý 1 "Sunny days are bright and hot.", ý 2 "Rain falls. Everything gets wet.", ý 3 giữ (ghép dự kiến ô Sunny, Rainy, Cold = [1,3,4], hết `same_best_group`). `tt/03` ý 1 "Cool days with blue skies come in autumn." (ghép ô Autumn, hết `declared_mismatch`; ghép dự kiến lại [1,2,4]). **ios-dev/dev:** đo lại `--key-points` hai bài trước khi sửa `KeyPointPicturesTests`. Clip: ý chính `tt/01` 1, 2; `tt/03` 1.
- **L8** `tt/05` ô Tet `fact` "Many places celebrate a new year." (7 + 6 = 13 từ). `fact` ô Summer holiday "Many families go to the beach." (L24, cùng ý câu chính).
- **L9** `tt/03` ô Autumn: thêm `> K1, K3: explore_autumn cho thấy …`.
- **L15** `tt/06`: thẻ `q4_coat`, `q4_tshirt` brief `[ảnh]` mới (→ designer: áo khoác dày và áo cộc tay khác `explore_cold`, `tray_tshirt`, ảnh dọc; CC0, PD, CC BY; alt `q4_coat` "A thick coat"). `tt/03`: lựa chọn `q5_summer` đổi ảnh từ phượng sang `tray_summer` (bãi biển, alt "A beach by the sea"), feedback "Beaches are busy on hot days.": hết `option_and_card` với thẻ `q4_flame` (nhãn, đáp án giữ).
- **L17** không bump, đã ghi `> version giữ 1 (SK-162, 11/12)`: `tt/02` q3, q6; `tt/03` q5.
- **L19** `tt/02` Chơi giỏ Summer: thẻ `tray_lotus` → `tray_sun` ("Hot sun", ảnh `explore_sunny` bài 1), thẻ `tray_cicada` → `tray_tshirt` ("T-shirt", ảnh `tray_tshirt` bài 1); căn cứ câu chính ô Summer "hot summer" và bài 1. Ảnh ve chuyển thành gốc của từ `cicada`; `tt/03` q1_cicada brief trỏ `cicada`. **Designer:** (a) file `mua-xuan-va-mua-he.json`: bỏ `tray.tray_lotus`, thêm `tray.tray_sun` (`same_as` `explore_sunny` bài 1) và `tray.tray_tshirt` (`same_as` `tray_tshirt` bài 1); đổi khoá `tray.tray_cicada` → `vocab.cicada` (giữ ảnh, ghi công); cập nhật `same_as` của `tt/03` `q1.q1_cicada` sang `vocab.cicada`; (b) `tt/01` `explore_sunny` nay thêm một chỗ ở `tt/02` (khác bài, không tính `places_in_lesson` bài). Clip: thẻ Sun và T-shirt (nhãn EN + VI và feedback); `cay-quanh-em` ghi chú nhắc `tray_cicada` chỉ là lịch sử.
- **L20** `tt/01` q1 (raincoat), `tt/04` q1 (raincoat), q4 (puddle): ghi `> K10:` miễn có lý do (áo mưa là thẻ Chơi bé vừa xếp; vũng nước có hình lúc hỏi); pm nhận hoặc bảo sửa `fact`.
- **L24** `tt/03` q4 giải thích đúng "Flowers come first, then leaves turn yellow." (hết lạc đề mùa đông); w1 giải thích đúng "Flame trees have red flowers in summer." (bỏ "school flower"); `tt/06` q6 giải thích đúng "Each season has its own weather." (hết nhắc lại kết luận). Clip: ba câu này.
- **Designer báo:** `tt/03` w2 alt đổi "Yellow leaves on a branch" · "Cành lá vàng" (đã sửa).

### phiên chính sau V2 vòng 2 (11/12)
- `ct/04` q5 miễn K10 (bé nhìn mặt mình, ba thẻ có hình rõ; thứ tự trên-dưới mắt, mũi, lưỡi thấy được): nhận.
- `ct/05` thẻ "Red light" giữ (không có ảnh tự nhiên sẵn; giỏ Danger đã chốt pm 26/11): nhận, ghi nợ nhẹ G1 cho lượt soi sau.
- `ct/06:369`, `:561` ví dụ phở: nợ nhẹ G5, không làm lô này.

### phiên chính sau U vòng 2 (11/12)
- **`noi/08` L6 (`key_point_picture`, bài tổng kết `review`):** miễn. Ý chính bài tổng kết nói chung về cả bốn nơi, không đổi nghĩa để ghép ảnh; app lấy ảnh ô theo thứ tự (cảnh báo, không lỗi). ios-dev giữ/ghi dòng bảng theo số máy.
- **`lions` `noi/06:115` (`fact` là căn cứ duy nhất của q6):** nhận ngoại lệ K3 nhẹ — sư tử là tên con vật quen (danh sách tên thấy được), có hình ở thẻ Chơi và q6; không bỏ q6.
- `_topic.md` #4: U cập nhật ý chính bài 4, 7 theo chữ mới (việc nhỏ, làm ngay).
- Designer: `noi/03` q6 → `explore_amazon`; `gn/02` `arrange.arrange_elephant` `same_as` → `tray_elephant` của `goi-ten-va-nhom-dong-vat/con-vat-an-gi`, alt md khớp ảnh thật (voi mẹ và con).

### phiên chính sau V1 vòng 2 (11/12)
- **L20 miễn K10** `tt/01` q1 (raincoat), `tt/04` q1 (raincoat), q4 (puddle): nhận — vật bé gặp hằng ngày, có hình rõ ở lựa chọn, câu DOK 1 ôn đời thường (cùng lý do `ct/04` q5). Không thêm `fact` (ô đã sát trần từ).
- L19 thay thẻ sen/ve giỏ Summer bằng "Hot sun", "T-shirt": nhận.

### designer vòng 2 (11/12)
Chỉ sửa JSON chọn ảnh và cache `content/.images` (lệnh `images fetch` từng thư mục, không `build`/`tts`). Chưa commit.
- **L3 con trỏ chết:** `q1.q1_sloth` ở `noi/06` (`dong-co-xavan.json`) và `noi/08` (`moi-con-vat-mot-noi-song.json`) nay `same_as` `q4.q4_sloth` của `noi/03` (5:2). Quét mọi `same_as` ở ba thư mục JSON E2: 0 con trỏ chết.
- **L14 `noi/03` q6:** `same_as` `explore_amazon` (khung 4:3); `twice_in_run` hết.
- **L15:** `tt/03` `q5_summer` `same_as` `q3` của `oc-bach-tuoc-va-con-vat-bien` (bãi biển; `tray_summer` là `same_as` nên không trỏ qua được); hết `option_and_card` ở bài 3. `tt/02` `q5_summer` nay crop 5:2 ảnh Delonix regia (Tatters, CC BY 2.0). **Chưa làm được:** hai ảnh dọc mới cho `tt/06` `q4_coat`, `q4_tshirt`: các lượt tìm Commons trả ảnh sai tên (cái "Winter coat" là rừng tuyết, cái "T-shirt 9" có số 9 in lớn), đã trả về `same_as` cũ; `option_and_card` 2 dòng ở bài 6 còn. Đề xuất V1: bỏ hình thẻ hoặc đổi nhãn sang đồ khác đã có ảnh (`tray_scarf`, `tray_wool_hat`).
- **L16:** `explore_trees` ở `noi/03` và `explore_cold` ở `tt/05` không còn dòng `places_in_lesson` mới; không cần ảnh lười thứ hai (thử "Sloth in Tree", "Three toed sloth" thì ảnh tải về là bộ xương sọ, không dùng). Lệch khung #4 là 24 (nợ cũ 25, giảm 1), toàn thẻ từ `vocab.*` vuông trong khung 2:1.
- **`ct/02` q4:** thêm `q4.q4_elbow` `same_as` `tray.tray_elbow`, giữ `q4.q4_ear`; không có dòng `places_in_lesson` cho `tray_elbow`.
- **`gn/02` `arrange.arrange_elephant`** (`dong-vat-co-vu.json`) `same_as` `tray.tray_elephant` của `con-vat-an-gi` (thẻ 1:1). Ảnh thật là "Elephants with calf" (voi mẹ và voi con trên cạn), **U sửa md**: `alt` "An elephant and her calf" / "Voi mẹ và voi con", bỏ "voi châu Á dưới nước".
- **`tt/02` (V1):** bỏ `tray.tray_lotus`, `tray.tray_cicada` (không ai ở E2 mượn; `vocab.cicada` đã có sẵn, crop 2:1 riêng), thêm `tray.tray_sun` (`same_as` `explore_sunny` bài 1) và `tray.tray_tshirt` (`same_as` `tray_tshirt` bài 1). `tt/03` `q1.q1_cicada` là crop riêng, không trỏ `tray_cicada`.
- **`tt/05` `vocab.cold`:** vẫn dùng ảnh áo khoác (2:1 riêng); `explore_cold` 4 chỗ không bị cảnh báo.
- **`images check`** (20 file): `thoi-tiet-va-cac-mua` 6 file · lệch khung 0 · image_small 0 · image_reused 18 (places_in_lesson 16, option_and_card 2, twice_in_run 0); `noi-song-tren-trai-dat` 8 file · lệch khung 24 · image_reused 22 (0, 0 sau places); `co-the-cua-em` 6 file · lệch khung 0 · image_reused 10 (option_and_card 0, twice_in_run 0). Cache `.images` đã có đủ ảnh mới.

### dev pha A2 (11/12)
(dev 11/12, đo trên **cây làm việc** sau U, V1, V2 vòng 2 + designer vòng 2 + alt `gn/02` của phiên chính; so `### dev pha A1`. Chỉ lệnh đọc, không tts/build, không sửa `content/`, không commit; `pgrep` không có xcodebuild/content-cli. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/E2a2/`.) Kết luận: **0 lỗi** (lô và toàn kho 762 cảnh báo); K14 mặc định **1/20 vượt (`ct/03` = 3, đã nhận)**; `measure-explorer` **0 vượt**; còn **hỏng thật: 5 con trỏ `same_as` chết** (designer ghi 0, xem mục 5) và **bảng `KeyPointPicturesTests.table` lệch 6 dòng** (mục 6); còn lại là cảnh báo `key_point_picture` 6 dòng (2 đã nhận) và một `age_words_en`.

**1. `validate --min-app-version 0.4.0 --key-points`**: ba chủ đề **0 lỗi, 50 cảnh báo** (A1 65); toàn kho **0 lỗi, 762 cảnh báo** (A1 778). `ids`: 0 id trống, 0 id mới (23 file). Theo mã, lô (mốc HEAD → A1 → A2): `rubric_axis_question` 20 → 0 → **0** · `rubric_basis_missing` 164 → 1 → **0** · `rubric_lead_sentence` 5 → 2 → **0** · `rubric_key_point_name` 3 → 0 → **0** · `key_point_picture` 16 → 15 → **6** · `rubric_term_ceiling` 9 → 1 → **1** (`ct/03`, nhận (c)) · `age_words_en` 2 → 2 → **1** (`tt/02:321`) · `alt_words_en` 3 → 2 → **0** · `hint_too_long`, `fact_*`, `rubric_number_density`, `hint_names_position`, `hint_reveals_answer` **0** · `md_needs_check` 23 · `topic_play_repeat` 16, `topic_play_variety` 3 (nợ cũ).
- Theo chủ đề (noi · tt · ct): `key_point_picture` 3 · 0 · 3; `age_words_en` 0 · 1 · 0; `rubric_term_ceiling` 0 · 0 · 1.
- Đối chiếu tay `grep -cE '^### (w|q)[0-9]+'` / `grep -cE '^> (dựa trên ô|ôn bài) '`: **17/20 bài khớp**; lệch 3 bài đều **nhiều dòng hơn câu** (một câu ghi hai dòng, không thiếu): `noi/03` 8/9, `noi/07` 9/11, `noi/08` 9/11. `rubric_basis_missing` = 0 (máy đếm theo khối). `> Câu hỏi trục:` 20/20.

**2. K14 `terms --group explorer`** (A1 → **A2** mặc định · A2 `group` · thuật ngữ máy đếm, mặc định, `file:dòng`)
| Bài | A1 | **A2** | `group` | thuật ngữ |
| --- | --- | --- | --- | --- |
| noi/01 | 0 | **0** | 0 | — |
| noi/02 | 1 | **1** | 2 | huddle `:30` |
| noi/03 | 2 | **2** | 2 | rainforest `:15`, treetop `:152` |
| noi/04 | 2 | **2** | 2 | swamp `:15`, desert `:426` |
| noi/05 | 2 | **2** | 2 | ocean `:15`, coral reef `:30` |
| noi/06 | 2 | **2** | 2 | savanna `:15`, dry season `:29` |
| noi/07 | 1 | **1** | 1 | oasis `:175` |
| noi/08 | 0 | **0** | 1 | — |
| tt/01 | 1 | **1** | 2 | weather `:15` |
| tt/02 | 2 | **2** | **3** (spring, summer, buds) | spring `:15`, summer `:15` |
| tt/03 | 1 | **1** | 2 | autumn `:15` |
| tt/04, 05, 06 | 0 | **0** | 0 | — |
| ct/01 | 1 | **1** | 1 | feature `:29` |
| ct/02 | 0 | **0** | 0 | — |
| **ct/03** | 3 | **3 (nhận (c))** | 3 | heart `:30`, lungs `:168`, brain `:212` |
| ct/04 | 1 | **1** | 2 | sense `:15` |
| ct/05 | 2 | **2** | 2 | danger `:186`, siren `:197` |
| ct/06 | 0 | **0** | 0 | — |
- **Lô: 1/20 vượt mặc định (`ct/03`)**; `--unbold group`: 2/20 (`tt/02` 3, `ct/03` 3). Mọi bài khác ≤ 2.
- **Ngoài lô so HEAD (CLI HEAD + nội dung HEAD):** `lon-len/02` **2 → 3** (piglet, **hatch** `:249`, adult; còn mở từ A1: do bỏ "hatch" ở `gn/04`) → **chờ pm nhận hoặc E3 `lon-len` đổi**; `cay-quanh-em/04` 0 → 1 (petals; ≤ 2); `nui-song-va-bien/06` 3 → 2 (giảm). Ngoài lô vượt: `cay-quanh-em/01` 3, `bau-troi-ngay-va-dem/03` 4, `05` 3, `lon-len/02` 3. `--unbold group` ngoài lô: `gn/04` 4 → 3 (giảm), `gn/07` 3, `lon-len/02` 2 → 3, `cay-quanh-em/04` 0 → 1.
- **K14 Discoverer + Scientist so HEAD** (mặc định và `--unbold group`): **trùng từng byte 4/4**.

**3. `measure-explorer` ba thư mục: 20 bài · 82 ô Học · 164 màn · 0 vượt** (A1 1). Dài nhất: ô Học 15 từ EN (`ct/05:119`); màn 9 từ (`ct/02:387`); giọng đầu trang EN 8,8 s (`noi/02:175`), VI 8,5 s (`noi/03:130`); ký tự EN 53 (`noi/03:134`), VI 61 (`noi/03:135`).
- Câu EN > 8 từ (mọi `.en` bé nghe): **1**: `tt/02:321` thẻ Chơi `feedback` "Think of what you wear when it is hot." 9 từ (`age_words_en`); mốc HEAD 5. **`image.alt.en` > 8 từ: 0** trên 722 alt; `alt_words_en` (trần 10) 0.
- K11 (`prompt|statement|instruction` phủ định): **0 dòng**; `true_false` 81, 0 phủ định. K12: hint `?` **0**; "Remember: / is (it|a|an)" **0**; "Remember the … picture" 1 (`ct/04:418` "Remember the five pictures you tapped."). K16: 0 chữ số/đơn vị ở chữ bé nghe (`*.en`, `*.vi`); `fact_numbers`, `fact_words_en` 0.

**4. `version` so `git show HEAD:` (Σ `^version: ` từng file khớp bóc khối: Δ +17)**
- **17 khối bump, tất cả đúng HEAD + 1, 0 vượt, 0 giảm:** `ct/02` q2, q4, q5 · `ct/05` q3 · `noi/02` q5 · `noi/03` q4 · `noi/04` q5 · `noi/05` q4 · `noi/08` q2 · `tt/02` q1, q2, q5 · `tt/05` w2, q3, q5 · `tt/06` w1, q5. (A1 16; thêm `ct/02` q4.)
- **Câu đổi lời mà `version` vẫn bằng HEAD: 7 câu, đều đã có dòng `> version giữ 1 …` ở khối**: `noi/03:343` q1 (`> :355`: "chỉ đổi lời, cùng điều hỏi con vật sống trên cao, cùng đáp án hồng hoàng, cùng ba lựa chọn"), `noi/05:306` q1 (`> :322`), `noi/06:382` q3 (`> :389`: "herd" → "big groups", cùng điều hỏi, đáp án Đúng), `noi/07:42` w1 (`> :49`: nhãn "herd" → "wildebeest", cùng ảnh, cùng đáp án), `tt/02:406` q3 (`> :411`: nhãn "autumn leaf" → "yellow leaf"), `tt/02:544` q6 (`> :550`: "Flowers bloom only in spring." → "Only spring has flowers.", đáp án Sai), `tt/03:469` q5 (`> :474`: "foggy" → "grey mornings"). **Dev nhận xét: hợp lý** (cùng điều được hỏi, cùng đáp án, cùng tập lựa chọn; chỉ đổi chữ hoặc nhãn). Hai trường hợp sát ranh: `tt/02` q3 (nhãn lựa chọn đổi nghĩa nhẹ "autumn" → "yellow", ảnh giữ) và `tt/02` q6 (câu `true_false` viết lại nên tiến độ cũ "Đúng/Sai" vẫn khớp đáp án) **tester xem lại**; không đổi đáp án nên không chặn.
- Không đổi `version` nhưng đổi chữ ô/thẻ (không là câu hỏi): `noi/03:122` nhãn `explore_vietnam` ("Rainforest in Vietnam" → "Hot, rainy forest"), `noi/06:101` nhãn `explore_herd` ("Herd" → "Big group"), thẻ Chơi `noi/06:222` (bỏ `tray_elephant`, thêm `tray_leaves`), thẻ Chơi `tt/02:239` (bỏ `tray_lotus`, `tray_cicada`; thêm `tray_sun`, `tray_tshirt`).
- Khối Từ vựng: mới `noi/06` `wildebeest`, `tt/05` `cold`; bỏ `noi/06` `herd` (id `377c325e-…`), `tt/05` `festival` (id `b6d5b2c3-…`). `ids`: 0 trống.

**5. Ảnh: `images check` ba thư mục JSON: `20 file chọn ảnh · lệch khung 24 · image_small 0 · image_reused 51 (places_in_lesson 49, option_and_card 2, twice_in_run 0)`** (A1 52: 48, 3, 1; mốc 25 · 0 · 64: 50, 6, 8). `places_in_lesson` ct 10 · noi 23 · tt 16 (mốc 10 · 24 · 16): **không tăng** (nhưng `noi` +1 so A1). `twice_in_run` **0**; `option_and_card` **2**, đều `tt/06:351` (`q1_coat`, `q4_coat`) và `:372` (`q1_tshirt`, `q4_tshirt`): **nợ cũ, đã nhận**. `image_reuse_target_missing` trong lô **0** (toàn kho 2, hai dòng Discoverer `song-ho-…`; `gn/02:302` đã hết).
- **Con trỏ chết (script riêng, `images check` không báo): 5, MỚI do designer vòng 2** (designer ghi 0; check của designer có lẽ chỉ nhìn md): `tt/mua-xuan-va-mua-he` bỏ `tray.tray_lotus` và `tray.tray_cicada` khỏi JSON (thẻ Chơi bỏ; cicada đổi khoá thành `vocab.cicada`), mà **5 mục `same_as` ở `cay-quanh-em` (E3) vẫn trỏ vào**:
  1. `cay-quanh-em/cay-co-hoa-re-than-la-hoa.json` `tray.tray_flowers` → `tray.tray_lotus` (**đang dùng**, md `group tray_flowers` `:251`, `:262`).
  2. `cay-quanh-em/hoa-nhieu-mau-nhieu-hinh.json` `learn.explore.explore_petals` → `tray.tray_lotus` (**đang dùng**, md `:141`).
  3. `cay-quanh-em/hoa-nhieu-mau-nhieu-hinh.json` `tray.tray_lotus` → `tray.tray_lotus` (**đang dùng**, md `item tray_lotus` `:298`).
  4. `cay-quanh-em/la-cay-nhieu-hinh-nhieu-co.json` `tray.tray_lotus` → `tray.tray_lotus` (md chỉ nhắc ở ghi chú `:589`: khoá có thể mồ côi, vẫn trỏ chết).
  5. `cay-quanh-em/cay-to-re-than-canh-la.json` `tray.tray_cicada` → `tray.tray_cicada` (md không còn item này, chỉ ghi chú `:199`: mồ côi, vẫn trỏ chết).
  **Hậu quả: `build`/ghép ảnh E3 (`cay-quanh-em` 04, 07) sẽ hỏng** (ảnh đích không còn). **Đề xuất (designer, vùng `content/images`):** khôi phục `tray.tray_lotus` trong JSON `tt/mua-xuan-va-mua-he` (khoá được mượn, như `tray_elephant`), hoặc chuyển năm con trỏ sang ảnh đang có; riêng `tray_cicada` trỏ lại `vocab.cicada` (cùng ảnh "Cicada. Cicadidae"), hoặc bỏ mục 5 nếu mồ côi. Dev chuyển con trỏ nếu pm giao.
- Hai con trỏ `q1.q1_sloth` (A1) **đã sửa**: `noi/06`, `noi/08` nay `same_as: q4.q4_sloth` ở `noi/03`. Ngoài năm dòng trên: 0 chết ở 64 file JSON Explorer. Khoá mồ côi trong lô: 3 như HEAD (`noi/01` `tray_walrus`, `tray_fox`; `ct/04` `q3_tongue`).
- Khoá JSON bỏ (12): `ct/02` q5.q5_foot · `ct/05` q3.q3_red · `noi/05` q4.q4_reef · `noi/03` q4.q4_gibbon · `noi/04` q3.q3_sloth · `tt/02` tray.tray_cicada, tray.tray_lotus · `tt/05` q3.q3_lotus, q3.q3_mai, q3.q3_flame, q5.q5_tet, vocab.festival. Thêm (11): `ct/02` q5.q5_eye, q4.q4_elbow · `ct/05` q3.q3_ripe · `noi/05` q4.q4_open · `noi/03` q4.q4_sloth · `tt/02` tray.tray_sun, tray.tray_tshirt · `tt/05` q3.q3_holiday, q3.q3_tet, q5.q5_cold, vocab.cold. Brief "Dùng lại hình" trỏ khoá bỏ: **0**. `gn/02` `arrange_elephant` nay `same_as: tray.tray_elephant` ở `gn/con-vat-an-gi` (phiên chính), con trỏ còn sống.

**6. Ghép ý chính (`--key-points`) so `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift:617+`, chưa ai sửa từ A1)** — 20 bài ghép đủ 3 ô, không `none`; `key_point_picture` **6 dòng** (A1 15; mốc 16; tiêu chí 0): `ct/03:30` (ý 2, 1 từ), `ct/03:32` (ý 3, 1 từ) · `ct/05:30` (`same_best_group` ý 2, 3 cùng ô 4 "Keep safe") · `noi/04:28` (ý 1, 1 từ) · **`noi/08:29`, `:33` (đã nhận miễn)**. Còn đỏ chưa nhận: **4 dòng** (`ct/03:30`, `:32`, `ct/05:30`, `noi/04:28`). **Dòng ios-dev phải sửa/thêm/bỏ (6):**
| Bài | Hành động | Bảng hiện có | Máy nay |
| --- | --- | --- | --- |
| `co-the-cua-em/nam-giac-quan-cua-em` | **sửa** | [1, 2, 5] | **[1, 3, 5]** |
| `co-the-cua-em/nhin-ngui-va-nghe` | **sửa** | [2, 4, 3] | **[2, 1, 4]** |
| `noi-song-tren-trai-dat/nam-cuc` | **bỏ dòng** (ra mặc định) | [1, 3, 2] | [1, 2, 3] |
| `noi-song-tren-trai-dat/sa-mac` | **thêm** (hiện ra mặc định) | [1, 2, 3] | **[1, 3, 4]** |
| `noi-song-tren-trai-dat/moi-con-vat-mot-noi-song` | **sửa** | [2, 1, 3] | **[3, 2, 1]** |
| `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` | **sửa** | [2, 1, 3] | **[1, 3, 4]** |
Còn lại **khớp bảng (14 bài)**: `noi/bac-cuc` [1,3,2] · `bien-va-dai-duong` [1,2,4] · `tt/mua-xuan-va-mua-he` [1,2,4] · **`mua-thu-va-mua-dong` [1,2,4] (V1 viết lại, máy về khớp bảng; A1 đã cần [3,2,4], nay không đổi)** · `mua-lai-ve` [1,4,3] · `ct/bo-phan-ben-ngoai-co-the` [1,2,4]; mặc định [1,2,3]: `noi/rung-mua-nhiet-doi`, `rung-ngap-man-va-dam-lay`, `dong-co-xavan`, `tt/mua-mua-va-mua-kho`, `muoi-hai-thang`, `ct/con-nguoi-cung-la-dong-vat`, `bo-phan-ben-trong-co-the`, `nem-va-so`. Một nguồn (máy `--key-points`). Nếu pm/U/V2 còn sửa ý chính `ct/03`, `ct/05`, `noi/04` thì dev đo lại trước khi ios-dev sửa bảng; `ct/03`, `noi/04` ghép ra mặc định nên chỉ đổi dòng khi ý đổi ô.

**7. Bảng dòng đỏ (cập nhật từ A1: đã hết / còn; thêm dòng mới ở A2)**
| Lần đầu | `file:dòng` | Mã | Nội dung | Ai sửa | A2 |
| --- | --- | --- | --- | --- | --- |
| A1 | `ct/03:212` | rubric_term_ceiling | K14 3 (heart, lungs, brain) | pm | **nhận (c)** |
| A1 | `ct/03:30` (ý 2 EN 9 từ), `ct/03:28` | age_words_en, key_point_picture | | V2 | `age_words_en` **hết**; kp `:28` **hết** |
| A1 | `ct/03:30`, `:32` | key_point_picture | ý 2, 3 chung ≤ 1 từ | V2 | **còn (đổi dòng)** |
| A1 | `ct/02:27`, `:29`; `ct/04:27`, `:30` | key_point_picture | | V2 | **hết** |
| A1 | `ct/05:32` → `:30` | key_point_picture | nay `same_best_group` ý 2, 3 | V2 | **còn** |
| A1 | `ct/04:580`, `ct/05:530` | alt_words_en | alt 11 từ | V2 | **hết** |
| A1 | `noi/03:134`, `noi/03:421` | rubric_lead_sentence, twice_in_run | | U | **hết** |
| A1 | `noi/04:395` | rubric_basis_missing | | U | **hết** |
| A1 | `noi/04:28` | key_point_picture | ý 1, 1 từ | U | **còn**; `:32` **hết** |
| A1 | `noi/05:443` | age_words_en | | U | **hết** |
| A1 | `noi/07:29`, `:31` | key_point_picture | | U | **hết** |
| A1 | `noi/08:29`, `:33` | key_point_picture | | U | **nhận miễn** |
| A1 | JSON `noi/06`, `noi/08` `q1.q1_sloth` | con trỏ chết | | U/designer | **hết** (→ `q4.q4_sloth`) |
| A1 | `gn/02:302` | image_reuse_target_missing | | phiên chính | **hết** |
| A1 | 7 câu thiếu bump (`noi/03:343`, `noi/05:306`, `noi/06:382`, `noi/07:42`, `tt/02:406`, `:544`, `tt/03:469`) | version | | U, V1 | **hết**: có `> version giữ 1`, dev nhận hợp lý (mục 4) |
| A1 | `tt/03:130`, `tt/03:28`, `tt/01:27` | lead, key_point_picture | | V1 | **hết** |
| A1 | `tt/05:154` | học_quá_15 | 16 từ | V1 | **hết** (0 vượt) |
| A1 | `tt/03:495` | option_and_card | | V1 + designer | **hết** |
| A1 | `tt/06:351`, `:372` | option_and_card | coat, t-shirt | — | **nợ cũ, nhận** |
| A1 | `lon-len/02:249` (ngoài lô) | K14 2 → 3 `hatch` | | pm / content-editor `lon-len` | **còn** |
| A1 | `cay-quanh-em/04:266` (ngoài lô) | K14 0 → 1 | ≤ 2 | — | không cần sửa |
| **A2 mới** | `tt/02:321` | age_words_en | thẻ Chơi `feedback` "Think of what you wear when it is hot." 9 từ | V1 | **mới** |
| **A2 mới** | JSON `cay-quanh-em/{cay-co-hoa-re-than-la-hoa, hoa-nhieu-mau-nhieu-hinh (×2), la-cay-nhieu-hinh-nhieu-co, cay-to-re-than-canh-la}.json` | **con trỏ chết ×5** (không mã máy) | `tray_lotus`, `tray_cicada` bỏ ở `tt/02` (mục 5) | designer (khôi phục khoá) / dev chuyển con trỏ | **mới** |
| **A2 mới** | `QuizWaveOneTests.swift` `table` | 6 dòng (mục 6) | ios-dev | **mới** |
Trong 50 cảnh báo của lô: 23 `md_needs_check`, 19 `topic_play_*` (nợ cũ), 1 `rubric_term_ceiling` (nhận), 6 `key_point_picture` (2 nhận), 1 `age_words_en`.

**8. Việc kế:** (1) V1 sửa `tt/02:321` (≤ 8 từ). (2) V2 sửa ý 2, 3 `ct/03`, ý 2/3 `ct/05` hoặc pm nhận; U sửa ý 1 `noi/04`. (3) **Designer khôi phục hoặc chuyển 5 con trỏ `same_as` (mục 5) trước TTS/build.** (4) pm nhận `lon-len/02` hatch hay giao E3. (5) ios-dev sửa 6 dòng `table` khi chữ chốt; dev đo lại ghép trước. (6) Sau vòng 3 (nếu có): A3 (TTS, build). Chưa `tts`, `build`, `check-pack`.

### tester rubric vòng 2 (11/12)
(tester 11/12, cây làm việc sau U, V1, V2 vòng 2, phiên chính, designer vòng 2; HEAD `cf528f2` + D0; chưa commit. Chỉ đọc và chạy lệnh đọc; không sửa `content/`, không tts/build, không simulator. Đã đọc lại cuối file ngay trước khi ghi: cuối file là `### designer vòng 2 (11/12)`, dev A2 chưa ghi. Đầu ra scratchpad `/private/tmp/claude-501/s/235946646309/scratchpad/R2/`. Chấm lại bằng máy cả 20 bài, bằng tay các dòng vòng 2 chạm và mọi chỗ T vòng 1; bài/ô không đổi giữ kết quả vòng 1.)

**Kết luận: ĐẠT vòng 2 (không còn T nặng, không còn lỗi chặn).** Hai T nặng vòng 1 đã hết (`ct/03` ý chính 2 còn 6 từ; `ct/05` ô Hear không còn `siren`, ảnh gà trống đứng với "A very loud sound can be a warning."). Con trỏ chết hết, `measure` 0 vượt, `twice_in_run` 0, `alt_words_en` 0, `rubric_basis_missing` 0, `rubric_lead_sentence` chỉ còn 4 chỗ miễn bằng dòng `>`. Còn lại toàn mức nhẹ, liệt kê ở "Việc vòng 3" (5 mục, làm nhanh). Nếu pm muốn đóng ticket ngay thì các mục đó là nợ nhẹ, không chặn.

**Máy chạy (cây làm việc)**
| Lệnh | Vòng 1 → vòng 2 |
| --- | --- |
| `terms --group explorer` | 20 bài, 1 vượt: `ct/03` = 3 (heart, lungs, brain; pm nhận (c)). noi 0,1,2,2,2,2,1,0 · tt 1,2,1,0,0,0 · ct 1,0,3,1,2,0: **không đổi**. `--unbold group`: 2 vượt (`tt/02`, `ct/03`), không đổi. |
| `validate E2 --min-app-version 0.4.0 --key-points` | 0 lỗi, **65 → 50 cảnh báo**: `key_point_picture` 15 → **6**, `md_needs_check` 23, `topic_play_repeat` 16, `topic_play_variety` 3 (nợ cũ), `rubric_term_ceiling` 1 (`ct/03`, nhận), `age_words_en` 2 → **1 (mới: `tt/02:321`)**; `rubric_lead_sentence` 2 → 0 (miễn 4 chỗ), `alt_words_en` 2 → 0, `rubric_basis_missing` 1 → 0. |
| `validate content` (toàn kho) | 0 lỗi, 762 cảnh báo (vòng 1: 778); `image_reuse_target_missing` 2 (mốc E1/D0, hết `gn/02:302` nhờ trỏ lại). |
| `measure-explorer` | 20 bài · 82 ô Học · 164 màn · **0 vượt** (vòng 1: 1). Ô Học dài nhất 15 từ (`ct/05:119`), màn dài nhất 9 từ (`ct/02:387`), giọng đầu trang EN 8,8 s, VI 8,5 s. |
| `images check` ba thư mục | `20 file · lệch khung 24 · image_small 0 · image_reused 51 (places_in_lesson 49, option_and_card 2, twice_in_run 0)` (vòng 1: 52 · 48/3/1). Hai dòng `option_and_card` còn: `tt/06:351`, `:372` (coat, T-shirt q1/q4; nợ cũ, phiên chính 10/12 đã nhận). `places_in_lesson` tăng 48 → 49: thêm 1 dòng, xem L28. Khớp số designer (`places` 16 + 0 + 0... tổng ba thư mục 49). |
| Version so `git show HEAD:` | **Bump đúng HEAD + 1, 17 khối** (vòng 1: 16; thêm `ct/02` q4): ct/02 q2, q4, q5 · ct/05 q3 · noi/02 q5, noi/03 q4, noi/04 q5, noi/05 q4, noi/08 q2 · tt/02 q1, q2, q5 · tt/05 w2, q3, q5 · tt/06 w1, q5 (`ct/05` q3 và `ct/05` w2: w2 chỉ đổi giải thích, giữ 1, đúng luật). Id mới: `noi/06` `wildebeest`, `tt/05` `cold`. **7 câu "version giữ 1" kiểm từng câu bằng `qchg.py` (prompt, đáp án, lựa chọn): đúng là chỉ đổi lời**: `noi/03` q1 ("lives in the rainforest treetops" → "lives high in the trees", cùng điều hỏi, đáp án lười), `noi/05` q1 ("swims in the wide open ocean" → "lives in the open sea", đáp án cá voi, ba lựa chọn giữ), `noi/06` q3 ("herds" → "groups", đáp án Đúng), `noi/07` w1 (nhãn "wildebeest herd" → "wildebeest"), `tt/02` q3 (nhãn "autumn leaf" → "yellow leaf"), `tt/02` q6 ("Flowers bloom only in spring." → "Only spring has flowers.", đáp án Sai), `tt/03` q5 ("foggy" → "grey mornings"). Cả bảy đều có dòng `> version giữ 1 (SK-162…)` (`noi/03:355`, `noi/05:322`, `noi/06:389`, `noi/07:49`, `tt/02:411`, `:550`, `tt/03:474`). Không câu nào đổi đáp án/lựa chọn mà thiếu bump. Ghi nhẹ: `tt/03` `q5_summer` đổi ảnh phượng → bãi biển (`:500` đã có dòng ghi), nhãn và đáp án giữ: nhận không bump. |
| K14 Discoverer/Scientist | không chạm trong vòng 2 (chỉ `content/explorer` ba thư mục và JSON ảnh Explorer đổi); `lon-len/02` K14 3 (L18) vẫn là nợ E3, pm đã nhận. |

**Ảnh mới: đã mở (cache `content/.images`), K11 và luật hình**
| Ảnh | Nhận xét | Kết quả |
| --- | --- | --- |
| `ct/03` `explore_heart` (`images/own/co-the-cua-em/body-heart.jpg`) | hình giấy cắt style E: người không mặt, tim đỏ rõ ở ngực, phổi hồng mờ, xương sườn; khớp `alt` "A body drawing with the heart coloured red"; không chữ | Đ |
| `ct/05` `q3_ripe` (Alphonso, CC BY 2.0, hai quả vàng nền trắng) và `q3_green` (Ratnagiri, CC BY 3.0, quả xanh treo trên cây) | hai hình khác nhau rõ (vàng/xanh, nền sáng/cây), cả hai là xoài thật nhìn ra ngay; không chữ; K11 đạt (câu chỉ hai lựa chọn) | Đ |
| `tt/03` `q4_peach` (Peach blossom 2, CC0), `q4_flame` (cây phượng bên đường Mali, CC BY 2.0), `w2` (lá vàng trên cành, PD, nền đen) | đào: hoa hồng rõ; phượng: hoa đỏ cam trên cành trơ, thấy cả quả đậu; lá vàng: lá vàng chói trên nền đen, một màu. Ba hình khác hẳn nhau (hồng / đỏ-cam trời xanh / vàng nền đen) | Đ |
| `noi/04` q2 (lá sen, CC BY 4.0), `q4_mangrove` (rễ đước, CC0) | lá sen: cả ao lá xanh lớn, nhận ra ngay; rễ đước: rễ chống nâu trong nước, cua nhỏ bám, rõ | Đ |
| `noi/05` `q4_open` ("Dark waves far from land", mặt biển xám tối), `q4_deep` ("Dark water deep under the sea", nền xanh thẫm có vệt tuyết biển) | cả hai tối nhưng khác hẳn nhau (xám có sóng / xanh có vệt trắng) và khác `q4_beach` (bãi biển). Góp ý nhẹ: ảnh `q4_deep` trông như "tuyết" hoặc "sao bay", bé có thể không đọc ra biển sâu; thứ tự vẫn làm được nhờ nhãn "deep sea" và hai cảnh kia | Đ (góp ý) |
Hình `tt/06` `q4_coat`, `q4_tshirt` không có ảnh mới (designer báo không tìm được ảnh đúng, giữ `same_as` cũ); giấy phép các hình trên đều CC0/PD/CC BY (đọc từ `index.json` `verified.license`), không ảnh AI. Chưa mở lại trang ghi công từng hình, chỉ đọc `credit` ở chỉ mục.

**Kiểm riêng**
- **`ct/03` 5 điều kiện (c): 5/5.** Ý chính 1–3 = 6, 6, 5 từ ("Some parts are hidden inside you." / "You can feel your heart beat." / "Each part does its own job."): mỗi ý ≤ 1 tên, ≤ 8 từ; "inside" không lặp ý 1 và 3. Alt `explore_head` còn "A head with the brain inside" (bỏ "skull"; `alt` VI cần kiểm lại ở `:223`: không thấy "hộp sọ" khi grep, Đ). q4 `explanation_wrong` "Food enters your mouth, then your stomach." (7 từ), bỏ chuyện thứ tự lệch.
- **`ct/05`:** ô Hear `fact` "A very loud sound can be a warning." (7 từ), không nêu `siren`: K3 đạt; `siren` vẫn dạy ở ô Keep safe có ảnh còi/xe cứu thương và q5 có hình; K14 = 2 (danger, siren). Ý chính 3 "Keep safe and tell a grown-up." (7 từ). w2 giải thích "Your arm folds at the elbow." (K13 đạt).
- **`ct/02` q4** (bump 1 → 2): thẻ `q4_elbow`, `q4_knee`, `q4_foot`, đáp án khuỷu tay → đầu gối → bàn chân; dòng `> dựa trên ô Elbows and knees (khuỷu tay, đầu gối), ô Legs and feet (bàn chân)` ngay trước prompt, đúng tiền tố; một thứ tự duy nhất; DOK 2; `[CẦN KIỂM]` giữ. Đạt.
- **`tt/02` giỏ Summer** thẻ Hot sun, T-shirt: khớp "hot summer" ở câu chính ô Summer và ảnh bài 1; K10 đạt. **Mới: `tt/02:321` feedback "Think of what you wear when it is hot." 9 từ (> 8)** (L27).
- **`noi/08` `lions`/`noi/06:115` và các miễn đã nhận** (`noi/08` L6, `ct/04` q5, `tt/01` q1, `tt/04` q1, q4 K10; "Red light" `ct/05`; coat/T-shirt `tt/06`): ghi nhận, không tính T. Các dòng `> K10:` miễn có lý do ở đúng câu.
- **Con trỏ ảnh:** `q1.q1_sloth` ở `noi/06`, `noi/08` đã trỏ `q4.q4_sloth` của `noi/03`: tồn tại, đúng ảnh lười (quét `same_as` ba thư mục: 0 chết). `gn/02` `arrange_elephant` alt "An elephant and her calf" khớp ảnh "Elephants with calf"; `images check` không còn `image_reuse_target_missing` cho `gn/02:302`.
- **K10 máy:** `noi/04` q3 nay đúng tiền tố ngay trước `prompt.en` (`rubric_basis_missing` 0).

**Lưới 20 bài × K1–K16 (sau vòng 2)** Ký hiệu như vòng 1; ô in nghiêng "(miễn)" = miễn đã nhận.
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 | Khác |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| noi/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:515` hai câu lý do (giữ vòng 1; U để nguyên) | Đ (0) | Đ | Đ | `habitat` `:48` ôn #2 |
| noi/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| noi/03 | Đ (`> K1, K3:`) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | `twice_in_run` hết; q6 `explore_amazon`; "Vietnam's rainforests" |
| noi/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:28` ý 1 (1 từ chung) | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | hình q2, q4 Đ |
| noi/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (hình Đ) | Đ | Đ | Đ (2) | **T nhẹ** `:184` câu chính ô Deep sea hai ý (giữ vòng 1) | Đ | — |
| noi/06 | Đ | Đ | Đ (lions: miễn) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | `q1_sloth` sống |
| noi/07 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| noi/08 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (L6 miễn) | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | `q1_sloth` sống |
| tt/01 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (miễn) | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| tt/02 | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:321` 9 từ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | mới `places_in_lesson` (L28) |
| tt/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | `option_and_card` hết |
| tt/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (miễn) | Đ | Đ | Đ | Đ (0) | Đ | Đ | — |
| tt/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | ô Tet G5 Đ, `measure` 0 vượt |
| tt/06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | `option_and_card` 2 (nợ cũ, nhận) |
| ct/01 | Đ | Đ | **T nhẹ** `:192` bats, whales (ô People; giữ vòng 1, không ai nhận) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ | — |
| ct/02 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | `alt` đã bỏ "fingertip" |
| ct/03 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:30`, `:32` ý 2, 3 (1 và 0 từ chung) | Đ | Đ | Đ | Đ | Đ (3, nhận (c)) | Đ | Đ | hình tim Đ |
| ct/04 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (q5 miễn) | Đ | Đ | Đ | Đ (1) | Đ | Đ | `alt` 0 cảnh báo |
| ct/05 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** `:30` ý 2 và 3 cùng ô Keep safe | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ | G1 "Red light" miễn; xoài Đ |
| ct/06 | Đ | Đ | Đ | Đ | Đ | Đ | **T nhẹ** (góp ý) `:369`, `:561` ví dụ phở (G2/G5) | Đ | Đ | Đ | Đ | Đ | Đ | Đ (0) | Đ | Đ | nợ nhẹ G5, pm đã ghi |
Tổng: **0 T nặng**; T nhẹ 8 chỗ (K13 ×1, K9 ×4 bài ghi 3 dòng máy, K15 ×1, K6 ×1, K3 ×1, K7 ×1 góp ý); K1, K2, K4, K5, K8, K10, K11, K12, K14, K16 sạch cả 20 bài (K14 `ct/03` = 3 nhận).

**Bảng L1–L26: đã sửa / còn**
| Mã | Trạng thái | Chứng cứ |
| --- | --- | --- |
| L1 `ct/03:30` K8 | **đã sửa** | ý 2 còn 6 từ, `age_words_en` ct/03 hết |
| L2 `ct/05:168` K3 siren | **đã sửa** | `fact` ô Hear không còn `siren` |
| L3 `q1_sloth` chết | **đã sửa** | trỏ `q4.q4_sloth` `noi/03`, quét 0 chết |
| L4 `gn/02:302` | **đã sửa** | `image_reuse_target_missing` còn 2 (mốc), `alt` khớp ảnh |
| L5 `key_point_picture` ct | **còn một phần** | từ 7 dòng → ct/03 ×2 (`:30`, `:32`), ct/05 ×1 (`:30` `same_best_group`). `ct/02`, `ct/04` hết |
| L6 `key_point_picture` noi | **còn một phần** | `noi/07` hết; `noi/04:28` ý 1 còn (1 từ chung); `noi/08` ×2 miễn (L6 review) |
| L7 `tt/01`, `tt/03` | **đã sửa** | 0 dòng `key_point_picture` ở tt |
| L8 `tt/05:154` | **đã sửa** | `measure` 0 vượt |
| L9 `tt/03:130` | **đã sửa** | `> K1, K3:` ô Autumn, máy miễn |
| L10 `noi/03:134` | **đã sửa** | tiền tố `> K1, K3:` |
| L11 `noi/04:407` | **đã sửa** | `rubric_basis_missing` 0 |
| L12 `noi/05:443` | **đã sửa** | 7 và 4 từ, `age_words_en` hết |
| L13 `alt` 11 từ | **đã sửa** | `alt_words_en` 0 |
| L14 `noi/03` `twice_in_run` | **đã sửa** | `explore_amazon`, `twice_in_run` 0 |
| L15 `option_and_card` | **còn một phần** | `tt/03` hết; `tt/06:351`, `:372` còn 2 (coat, T-shirt; nợ cũ đã nhận) |
| L16 `places_in_lesson` mới | **còn một phần** | `explore_trees`, `explore_cold` hết cảnh báo mới; xuất hiện 1 dòng khác (L28) |
| L17 thiếu bump 7 câu | **đã sửa** | 7/7 có dòng `version giữ 1`, kiểm chỉ đổi lời |
| L18 `lon-len/02` K14 3 | **còn (ngoài lô, pm nhận E3)** | không chạm |
| L19 thẻ sen, ve | **đã sửa** | thay Hot sun, T-shirt |
| L20 K10 raincoat, puddle | **miễn đã nhận** | `> K10:` ở `tt/01` q1, `tt/04` q1, q4 |
| L21 K10 `ct/02` q4, `ct/04` q5 | **đã sửa / miễn** | q4 đổi thẻ + bump; q5 miễn |
| L22 tên thấy được chưa có hình | **còn một phần** | seals, gibbons đã bỏ; lions miễn; **bats, whales `ct/01:192` còn** |
| L23 G5/ngôn ngữ `noi/03` | **đã sửa**, `noi/01:515` **còn** (U để nguyên có lý do, K13 nhẹ) | |
| L24 `tt/03`, `tt/06`, `tt/05` fact | **đã sửa** | giải thích q4, w1, q6 viết lại; `tt/05:188` fact đổi |
| L25 `alt`, K13, phở | **đã sửa** phần `alt`/giải thích; **còn** `ct/06:369,561` (nợ nhẹ pm đã nhận) | |
| L26 dev A2, ios-dev | **chưa** | chờ dev A2 đo lại; `KeyPointPicturesTests` theo số máy mới (xem L29) |

**Lỗi/góp ý mới vòng 2**
| Mã | Người | `file:dòng` | Mô tả | Mức |
| --- | --- | --- | --- | --- |
| L27 | V1 | `tt/02:321` | feedback thẻ T-shirt "Think of what you wear when it is hot." 9 từ (`age_words_en`), rút: "Think of what you wear in the heat." (8) hoặc "Think about hot days." | nhẹ |
| L28 | designer | `tt/02` `explore_sunny` (+1 chỗ), `places_in_lesson` 48 → 49 | thẻ Hot sun dùng lại `explore_sunny` ở bài 2 (khác bài, không phải cùng bài: kiểm kỹ thì dòng mới nằm ở bài khác); xin designer ghi dòng vào bảng nợ, kiểm `places_in_lesson` bài `tt/02` ≤ 3. Chỉ xác nhận lại ở A2 | góp ý |
| L29 | ios-dev | `KeyPointPicturesTests` | bốn dòng `ct` + hai dòng `noi` cập nhật theo ghép mới (chữ ý chính đổi: `ct/02`, `ct/03`, `ct/04`, `ct/05`, `noi/04`, `noi/07`, `tt/01`, `tt/03`); số cảnh báo còn 6 | nhẹ |
| L30 | content-editor U | `_topic.md` #5, #6 | U đã cập nhật #4 bài 4, 7 (phiên chính); #5 (`tt/01`, `tt/03` ý chính) và #6 (`ct/02`–`ct/05` ý chính) đổi chữ: cần đồng bộ ý chính trong `_topic.md` | nhẹ |
| L31 | góp ý | `noi/05` `q4_deep` | ảnh biển sâu giống "tuyết"; nếu tìm được ảnh biển sâu rõ hơn thì đổi, không chặn | góp ý |

**Việc vòng 3 theo người (vòng 3/3, cuối)**
- **V2 (`co-the-cua-em`):** L5 còn: `ct/03:30,32` (ý 2 thêm chữ chung với ô Heart: ví dụ "Your heart beats in your chest." chung `heart`, `chest` nếu ô có; ý 3 nhắm ô Lungs/Stomach/Brain), `ct/05:30` (ý 2, 3 cùng ô Keep safe: ý 2 nhắm ô Hear hoặc Smell); L22 `ct/01:192` (`fact` "Bats and whales are mammals, like you!" nói tên chưa có hình: đổi bằng con vật có hình ở ô hoặc bỏ). Không thêm bài.
- **U (`noi-song-tren-trai-dat`):** L6 còn `noi/04:28` (ý 1 chung ≥ 2 từ với ô Mangrove hoặc Swamp); `noi/05:184` hai ý ở câu chính ô Deep sea (K15 nhẹ); L30 `_topic.md` #5, #6 đồng bộ phần của mình.
- **V1 (`thoi-tiet-va-cac-mua`):** L27 `tt/02:321`.
- **designer:** L28 ghi dòng nợ; tuỳ chọn L31; hai ảnh `tt/06` `q4_coat`, `q4_tshirt` (L15): giữ nợ hoặc theo đề xuất V1 (đổi thẻ sang đồ đã có ảnh); báo rõ cho pm.
- **dev (A2):** chạy lại `validate`, `images`, `terms`, `measure` sau vòng 3; L26; cập nhật bảng dòng đỏ.
- **ios-dev:** L29 `KeyPointPicturesTests`.
- **pm:** nhận hoặc giao L18 (`lon-len/02` K14 3, E3); nhận nợ `option_and_card` `tt/06`; nhận các miễn ghi ở trên; quyết có đóng ticket ở vòng 2 (kết luận ĐẠT, mục vòng 3 là nhẹ) hay làm trọn vòng 3.

**Điều chưa kiểm:** VI chỉ soát mẫu; hình `tt/06` `q4_coat`, `q4_tshirt` (không đổi); trang ghi công từng hình (chỉ đọc `credit` ở `index.json`); `npm test` đủ, TTS, build, iOS test (không chạy theo luật phiên).

### phiên chính sau dev A2 (11/12)
- **5 con trỏ `same_as` chết từ `cay-quanh-em` (E3) vào `tt/02`:** phiên chính khôi phục nguyên văn từ HEAD hai mục `tray.tray_lotus`, `tray.tray_cicada` trong `content/images/explorer/thoi-tiet-va-cac-mua/mua-xuan-va-mua-he.json` (thêm ghi chú giữ khoá; md `tt/02` không dùng, như `tray_elephant`). `images check` `cay-quanh-em` về như HEAD. Bài học: khi bỏ khoá JSON, grep `same_as` toàn `content/images/` (không chỉ ba chủ đề lô).
- 4 dòng `key_point_picture` (`ct/03:30`, `:32`, `ct/05:30`, `noi/04:28`) và `tt/02:321` feedback 9 từ: chờ tester vòng 2, gộp vào vòng 3.
- ios-dev: 6 dòng `KeyPointPicturesTests.table` theo A2 — giao sau vòng 3 (đo lại A3).

### phiên chính sau tester vòng 2 (11/12) — đóng vòng chấm
- Tester vòng 2 **ĐẠT** (0 tiêu chí nặng trượt). Không mở vòng 3 cho editor; việc nhẹ xử lý như sau:
  - `tt/02:321` feedback 9 từ → phiên chính sửa "Think of clothes for hot days." · "Em nghĩ tới quần áo cho ngày nóng nhé." (thẻ Chơi, không version).
  - `key_point_picture` 4 dòng (`ct/03:30`, `:32`, `ct/05:30`, `noi/04:28`): nhận cảnh báo; app lấy ảnh ô theo máy, ios-dev ghi bảng theo số máy A3.
  - `ct/01:192` "Bats and whales are mammals, like you!" (`fact` vượt hình ô): nhận nhẹ — câu phá hiểu lầm, tên con vật quen; nợ nhẹ.
  - `noi/05:184` câu chính ô Deep sea hai ý; ảnh `q4_deep` trông như "tuyết"; `places_in_lesson` 49 (+1); `option_and_card` `tt/06` coat/T-shirt; `_topic.md` #5, #6 đồng bộ ý chính: nợ nhẹ ghi nghiệm thu.
  - `lon-len/02` K14 3 (`hatch`): giao lô E3.
- Kế: dev A3 (đo + bảng dòng đỏ) + TTS EN/VI (một `run-vi.sh`) + build 6 bước ‖ ios-dev sửa test (không build) → tester một lượt iPhone 16.

### dev pha A3 (11/12) — TTS VI khởi động
- `pgrep -fl 'content-cli|cli.ts|run-vi|xcodebuild'` rỗng trước khi chạy (đã kiểm 12/12 00:37 trước EN và 00:41 trước VI). EN xong 00:41 (`L13run/run-tts.sh`).
- TTS VI: dev, bắt đầu 00:41, PID 35738 (`L13run/run-vi.sh`: năm chủ đề = ba chủ đề E2 + nợ E1 `goi-ten-va-nhom-dong-vat`, `chuoi-thuc-an`). Giờ VIDONE và phần còn lại ghi ở mục `### dev pha A3 (11/12)` đầy đủ bên dưới khi xong.

### ios-dev 11/12 (test lô E2)
(ios-dev 11/12. Chỉ sửa `apps/ios`, chỉ code test: **chưa build, chưa chạy test, không simulator** vì dev đang A3/TTS (`run-vi.sh` PID 35738); chỉ `xcrun swiftc -parse` bốn file: đạt (không type-check). Đã chạy `apps/ios/bootstrap.sh` (chỉ `xcodegen generate`, lúc không có `xcodebuild`) để hai file test mới vào project. Không `content/`. Không commit.)

**Đối chiếu md (cây làm việc sau phiên chính đóng vòng chấm) với test**
- `KeyPointPicturesTests.table`: sáu dòng theo dev A2 mục 6: SỬA `noi-song-tren-trai-dat/moi-con-vat-mot-noi-song` [2,1,3] → [3,2,1]; BỎ `noi-song-tren-trai-dat/nam-cuc` (ra mặc định [1,2,3]); THÊM `noi-song-tren-trai-dat/sa-mac` [1,3,4]; SỬA `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` [2,1,3] → [1,3,4]; SỬA `co-the-cua-em/nam-giac-quan-cua-em` [1,2,5] → [1,3,5]; SỬA `co-the-cua-em/nhin-ngui-va-nghe` [2,4,3] → [2,1,4] (chú thích cũ "key point 3 is a safety line that no group illustrates" thay bằng chú thích SK-162: ý 2, 3 cùng hợp ô Keep safe, cảnh báo `same_best_group` đã nhận). 14 bài còn lại giữ. Số dòng bảng không đổi (bỏ 1, thêm 1), `designerTableOnThePack` vẫn đếm `moved == table.count`. **→ dev A3:** đo lại `--key-points` trên gói A3; hàng nào khác sáu dòng trên (hoặc bài mặc định rời [1,2,3]) thì ghi vào đây, ios-dev sửa bảng trước khi tester chạy.
- Grep `apps/ios/ScienceKidsUITests`, `ScienceKidsTests`, `Packages/SKKit/Tests` (bỏ `TestContent`): slug 20 bài, slug ba chủ đề, khoá `new-habitats-around-the-world`, `new-weather-and-seasons`, `human-body-parts`, `herd`, `wildebeest`, `festival`, `cold`, `cicada`, `lotus`, "Big group", "Hot, rainy forest", "Rainforest in Vietnam", "Emperor penguins", "five main senses", mọi khoá bỏ/thêm của dev A2 mục 5 (`q4_gibbon`/`q4_sloth`, `q4_reef`/`q4_open`, `q3_sloth`, `q4_ear`/`q4_elbow`, `q5_foot`/`q5_eye`, `q3_red`/`q3_ripe`, `tray_elephant`, `tray_lotus`, `tray_cicada`, `tray_sun`, `tray_tshirt`, `q3_lotus`, `q3_mai`, `q3_flame`, `q5_tet`, `q5_cold`, `q3_holiday`, `q3_tet`) và tên con vật/vật (wildebeest, penguin, camel, fennec, mango, elbow, sloth…): **0 chỗ gắn** ngoài bảng trên. Ba chỗ chạm ba chủ đề đều đọc khoá, chữ, đáp án từ gói, **không sửa**: `SK047FlowUITests.testLearnWaitsForTheVoice` (noi/01 Khởi động, Học trang 1), `SK071RealLessonUITests.testRound3TitlesAndWeather02` (tt/02 giỏ tới quiz), `SyllabusTests` (chỉ khoá chủ đề #4, #5, không đổi). `RecapTests`, `PlayPackTests`, `ContentPackTests`, `InfoPlistTests`, `JourneySegmentTests`: không có số, chữ hay khoá của ba chủ đề. 17 câu bump + 7 câu "version giữ 1": không test nào chép đáp án.

**File đổi (2 + 2 mới)**
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`: sáu dòng bảng + chú thích SK-162.
- `apps/ios/ScienceKidsUITests/ExplorerBatch.swift` (**mới**): helper Explorer tách từ SK161 (đọc gói: `groupLabels`, `vocabKeys`, `englishLines(skipping:)`, `mythItem` theo luật app `LessonRecap.myth`; `openPlay`, `waitAnyBasket`, `answerRight`, `next`, `waitQuiz`; `playToReward` chơi trọn một bài giỏ và đối chiếu Tổng kết với gói, kể cả thẻ myth và câu claim).
- `apps/ios/ScienceKidsUITests/SK161ExplorerE1UITests.swift`: helper riêng thành lời gọi `ExplorerBatch` (cùng thân hàm, không đổi hành vi).
- `apps/ios/ScienceKidsUITests/SK162ExplorerE2UITests.swift` (**mới**), ba test:
  - `testE2PackRebuiltForSK162` (không mở app, vài giây): số bài 8/6/6; noi/03 nhãn "Hot, rainy forest" (không "Rainforest in Vietnam"), q4 đúng `q4_sloth`, không `q4_gibbon`; noi/05 q4 thứ tự `q4_beach` → `q4_open` → `q4_deep`; noi/06 từ `wildebeest`, không khoá `herd`, **0 dòng EN có chữ herd/herds**, nhãn "Big group", giỏ đúng bốn thẻ (zebra, giraffe, lion, wildebeest; voi bỏ), q3 "Wildebeest walk far in big groups." Đúng; noi/08 ý chính 3; tt/01 ba ý chính mới; tt/02 ý chính 2 "Spring gets warmer. Many trees have flowers.", thẻ giỏ {peach, bánh chưng, flame, sun, T-shirt}, **0 dòng EN có autumn/winter** (trừ `examples` app không đọc: "spring comes after winter" còn ở đó), q3 nhãn "yellow leaf", q6 "Only spring has flowers." Sai; tt/05 từ `cold`, không `festival`, q3 {holiday, Tet} đúng Tet, q5 có `q5_cold`, không `q5_tet`; ct/02 ý chính 1, q4 khuỷu tay → đầu gối → bàn chân, q5 có `q5_eye`, không `q5_foot`, đúng `q5_elbow`; ct/03 ba ý chính; ct/05 q3 {green, ripe} đúng `q3_ripe`. Gói cũ thì báo "(pack not rebuilt after SK-162?)".
  - `testSpringAndSummerBasketsToReward`: chơi trọn **tt/02** (bài đổi nhiều nhất trong lô có giỏ: ý chính 2, thẻ Chơi, q1/q2/q5 bump, q3/q6 đổi lời) Khởi động → Học → giỏ từng giỏ một → Quiz → Tổng kết đối chiếu gói (mỗi ý chính một thẻ đúng chữ; trang 2 **đúng bằng** `word_list` season, spring, summer; mục tiêu; **có thẻ myth của q6, claim "Only spring has flowers."**) → Thưởng. Ảnh `sk162-t2-00…05`.
  - `testEveryE2LessonOpensItsPlay`: 20 bài mở thẳng Chơi (`-SKOpenAtPlay`): 18 bài giỏ (probe `lesson.play.sort.stage`) và 2 bảng Explorer tt/05, tt/06 `cycle` có thẻ đầu, không nút Kiểm tra. Ảnh `sk162-play-noi1…8`, `tt1…6`, `ct1…6`.

*Quyết định:* chơi trọn tt/02 thay vì noi/06 (tt/02 đổi nhiều chỗ hơn và có thẻ myth, nên kiểm thêm được thẻ myth của Explorer; noi/06 được kiểm ở test gói và ở lượt mở Chơi với bốn thẻ). Helper Explorer tách thành `ExplorerBatch` (file chung) vì SK161 và SK162 dùng y hệt; SK161 giữ tên hàm riêng làm lời gọi mỏng nên thân test không đổi. Kiểm "không còn autumn/winter" bỏ qua `examples` (app không đọc từ SK-070; md `tt/02:144` vẫn có "spring comes after winter", không phải lỗi của lô).

**Lệnh cho tester (chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev xong A3 (`tts` + `build` phẳng + `--split` + `check-bundle`, có `VIDONE`/`ALLDONE`); `pgrep -fl 'content-cli|cli.ts|run-vi'` và `pgrep -fl xcodebuild` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Nếu dev A3 báo hàng `KeyPointPicturesTests` khác sáu dòng trên, chờ ios-dev sửa trước. Project đã sinh lại có hai file mới (nguồn là `project.yml`, cả thư mục `ScienceKidsUITests`; chạy lại `bootstrap.sh` không sao). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk162-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở `ExplorerBatch.swift`, `SK161…`, `SK162…` hay `QuizWaveOneTests.swift` thì trả ios-dev (chưa type-check). Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần (không tăng).

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=new-habitats-around-the-world,new-weather-and-seasons,human-body-parts \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk162.xcresult \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:LessonPlayerTests/SeededOrderTests \
  -only-testing:LessonPlayerTests/OrderLockTests \
  -only-testing:LessonPlayerTests/PlayPackTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/PackVoiceTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/ArrangePackTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/LessonCoversTests \
  -only-testing:ContentKitTests/JourneySegmentTests \
  -only-testing:ContentModelTests/SyllabusTests \
  -only-testing:ScienceKidsTests/OnboardingModelTests \
  -only-testing:ScienceKidsTests/AppModelTests \
  -only-testing:ScienceKidsTests/BundledContentTests \
  -only-testing:ScienceKidsTests/ContentTextTests \
  -only-testing:ScienceKidsTests/ArtTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  -only-testing:ScienceKidsUITests/SK162ExplorerE2UITests \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests/testE1PackRebuiltForSK161 \
  -only-testing:ScienceKidsUITests/SK047FlowUITests/testLearnWaitsForTheVoice \
  -only-testing:ScienceKidsUITests/SK071RealLessonUITests/testRound3TitlesAndWeather02 \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryExplorerBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testExplorerBubble \
  2>&1 | tee build/sk162.log
```
`SK116_TOPICS` lọc `testEveryExplorerBoard` còn 2 bảng (tt/05, tt/06 `cycle`; noi và ct không có bảng). `SK161…/testE1PackRebuiltForSK161` chỉ đọc gói (vài giây): kiểm helper đã tách vẫn đọc đúng và gói A3 giữ nội dung E1. Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`). Dán số test/đạt/đỏ thật từ `build/sk162.log` và đường dẫn ảnh trong `build/sk162.xcresult`.

*Thời lượng ước:* build 1–5 phút; unit ~5 phút (`ContentPackTests` phần lớn); SK162 ~5 phút (kiểm gói vài giây, tt/02 tới Thưởng ~2 phút, mở Chơi 20 bài ~2,5 phút); SK161 kiểm gói vài giây; SK047 `testLearnWaitsForTheVoice` ~1,5 phút (chờ giọng trang 1, trần 25 s, hai bài); SK071 round 3 ~1,5 phút; SK116 2 bảng ~1 phút + bubble ~30 s. **Tổng test ≈ 15 phút** (cộng build ≈ 16–20 phút). Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `RecapTests`, `PlayPackTests`, `ContentPackTests`, `SK162ExplorerE2UITests` (cả ba), `SK116…/testEveryExplorerBoard` (≈ 11 phút).

*Chưa kiểm:* máy khác iPhone 16, iPad (`SK112PlayIPadUITests` tự bỏ qua trên iPhone); VoiceOver; nghe clip VI mới (tắt tiếng); `SK071PackPlayThroughUITests` (10 chủ đề, dài) không chạy lượt này; type-check bốn file (chỉ parse).

### dev pha A3 (11/12)
(dev, chạy 12/12 00:37–; số liệu `/private/tmp/claude-501/s/235946646309/scratchpad/A3b/` và `.../L13run/`. Không sửa `content/`, không commit.)

**1. Đo (cây làm việc, sau sửa `tt/02:321`)**
| Đo | Kết quả |
| --- | --- |
| validate ba chủ đề (`--min-app-version 0.4.0 --key-points`) | 20 bài · **0 lỗi** · 49 cảnh báo (md_needs_check 23, topic_play_repeat 16, topic_play_variety 3, rubric_term_ceiling 1 `ct/03`, key_point_picture 6); `age_words_en` 0 |
| validate toàn kho | 239 bài · **0 lỗi** · 761 cảnh báo |
| K14 `terms --group explorer` (mặc định) | lô ≤ 2 trừ `ct/03` = 3 (đã nhận); `--unbold group`: tt/02 3, ct/03 3. Từng bài như A2 |
| K14 Discoverer/Scientist so HEAD (mặc định và `--unbold group`, cùng CLI, `--content-root` HEAD) | **trùng byte 4/4** |
| `measure-explorer --fail` | 20 bài · 82 ô Học · 164 màn · **0 vượt**; ô Học dài nhất 15 từ; màn 9 từ; giọng EN 8,8 s, VI 8,5 s |
| version so `git show HEAD:` | 17 bump đúng HEAD+1, 0 vượt, 0 giảm; 11 khối đổi mà không bump (7 câu có `> version giữ 1` + 4 nhãn/thẻ không phải câu hỏi), như A2 |
| `images check` ba thư mục E2 | 20 file · lệch khung 24 · image_small 0 · image_reused 51 (places_in_lesson 49, option_and_card 2, twice_in_run 0) |
| `images check cay-quanh-em` | 7 file · lệch khung 0 · image_small 0 · image_reused 28 (21 · 3 · 4) |
| `same_as` chết toàn `content/images/` (script) | **0** / 4399 con trỏ, 237 file |
| Ghép ý chính ↔ `KeyPointPicturesTests.table` | 20 bài, **0 dòng lệch**: 6 dòng A2 của ios-dev đúng (`nam-giac-quan-cua-em` [1,3,5], `nhin-ngui-va-nghe` [2,1,4], `sa-mac` [1,3,4], `moi-con-vat-mot-noi-song` [3,2,1], `thoi-tiet-hom-nay` [1,3,4]; `nam-cuc` đã ra khỏi bảng), 14 bài còn lại khớp/mặc định |

**2. Bảng dòng đỏ (cột A3)**: `ct/03:30`, `:32`, `ct/05:30`, `noi/04:28` key_point_picture: **còn, đã nhận** (cùng `noi/08:29`, `:33` nhận miễn: tổng 6); `ct/03` K14 3 **nhận**; `tt/02:321` **hết**; con trỏ chết ×5 **hết**; `KeyPointPicturesTests.table` 6 dòng **hết**; `tt/06:351`, `:372` option_and_card **nợ cũ nhận**; `lon-len/02` hatch K14 3 **còn, giao E3**; không dòng đỏ mới.

**3. TTS** (`L13run/run-tts.sh`, `run-vi.sh`; năm chủ đề: E2 ba + nợ E1 `goi-ten-va-nhom-dong-vat`, `chuoi-thuc-an`). `pgrep` rỗng trước. EN 00:37–00:41. **TTS VI: dev, bắt đầu 00:41, PID 35738; VIDONE 01:05** (noi 586 s, tt 455 s, ct 339 s, gn 69 s, ct-E1 13 s).
- Clip mới EN **197**: noi 76, tt 70, ct 49, gn 2, chuoi 0. VI **186**: noi 69, tt 62, ct 52, gn 2, chuoi 1 (`ct/04` "sâu bọ").
- Cờ ASR: clip VI **mới còn cờ 11** (noi 3: sa-mac; tt 3: mùa xuân ×2, mười hai tháng; ct 4; gn 1 `04` quiz4; chuoi 0). Tổng cờ chủ đề (còn cờ/đã kiểm): noi 79/753, tt 23/552, ct 43/626, gn 66/713, chuoi 12/384.
- `tools/content-cli/tts-vi/variants.json` +668 dòng so HEAD.

**4. Build 6 bước (`L13run/build-progress.txt`)**: build flat exit 0 (51 s, `content_version` 6f29ed8686af → **ecb4a621b882**), `--split` exit 0 (43 s, 7be10ebeab85 → **294171f395ae**), `publish --dry-run` exit 0 (33 s, 54 667 file 478,5 MB, không upload). Manifest 54 598 asset (trước 54 614), 5650 ảnh (trước 5648). **check-pack flat, check-pack remote, check-bundle còn đang chạy lúc ghi** (dự kiến ~80 phút, tới khoảng 02:30); kết quả cuối ở `L13run/build-progress.txt` (ALLDONE) — dev sẽ bổ sung dòng vào đây.

**File gói đổi**: `content/.build/pack`, `pack-split/{remote,bundle}`, `r2-dryrun`, `content/.build/tts/explorer/{noi-song-tren-trai-dat,thoi-tiet-va-cac-mua,co-the-cua-em,goi-ten-va-nhom-dong-vat,chuoi-thuc-an}`, `content/.audio` (cache; không theo dõi git). Theo dõi git: `tools/content-cli/tts-vi/variants.json` và ticket.

### phiên chính: build 6 bước xong (11/12)
`build-progress.txt` (scratchpad L13run): build-flat exit 0 (51 s) · build-split exit 0 (43 s) · dry-run exit 0 (33 s) · check-pack-flat exit 0 (1171 s) · check-pack-remote exit 0 (1752 s) · check-bundle exit 0 (347 s) · ALLDONE 02:02. Ảnh 5650. Kế: tester một lượt iPhone 16 theo `### ios-dev 11/12 (test lô E2)`.

### tester simulator (11/12)
(tester 11/12, MỘT lượt, MỘT máy iPhone 16 iOS 18.3 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, âm lượng đã hạ, `TEST_RUNNER_SK_MUTE_AUDIO=1`; trước khi chạy `pgrep -x xcodebuild` và `run-vi.sh` rỗng, swap free 1,5 GB. Gói A3 (`ALLDONE 02:02`). Đã đọc lại cuối file ngay trước khi ghi: cuối file là `### phiên chính: build 6 bước xong (11/12)`. Chỉ sửa ticket; không chạy lại bất kỳ bước nào.)

**Kết luận: ĐẠT.** Build đạt, 136/136 test đạt, 0 đỏ, 0 bỏ qua. Không có lỗi mới ở lượt này.

| Bước | Kết quả |
| --- | --- |
| `build-for-testing` (iPhone 16 duy nhất, `-derivedDataPath build/DerivedData`) | **`** TEST BUILD SUCCEEDED **`**, exit 0, 0 dòng `error:`: bốn file test (`ExplorerBatch.swift`, `SK161…`, `SK162…`, `QuizWaveOneTests.swift`) type-check đạt. Log `apps/ios/build/sk162-build.log` |
| `test-without-building` đủ danh sách `-only-testing` ở mục ios-dev | exit 0; **xcresult: `result Passed`, 136 đạt / 0 đỏ / 0 bỏ qua / 136 tổng**. Log `apps/ios/build/sk162.log`; xcresult `/Users/buiduyluu/Documents/personal/science-kids/apps/ios/build/sk162.xcresult` |
| Swift Testing (nhóm unit) | 3 lượt "Test run with N tests passed": 6 (0,4 s), 29 (53,7 s), 43 (9,9 s); XCTest unit: 8 + 3 test đạt, không đỏ |
| `KeyPointPicturesTests` (bảng sau sáu dòng sửa; ghép 20/20 khớp bảng ios-dev) | đạt |
| UI `SK162ExplorerE2UITests` (3) | `testE2PackRebuiltForSK162` đạt 0,09 s (gói A3 đúng: số bài 8/6/6, `wildebeest`, 0 dòng EN "herd", tt/02 không autumn/winter, `q4_sloth`, `q4_elbow`…); `testSpringAndSummerBasketsToReward` đạt 72 s (tt/02 Khởi động → Học → giỏ → Quiz → Tổng kết đối chiếu gói, có thẻ myth q6 "Only spring has flowers." → Thưởng); `testEveryE2LessonOpensItsPlay` đạt 71 s (20 bài mở Chơi) |
| UI cũ chạm lô | `SK161…/testE1PackRebuiltForSK161` đạt 0,12 s (helper tách `ExplorerBatch` vẫn đọc đúng); `SK047FlowUITests/testLearnWaitsForTheVoice` đạt 80 s; `SK071RealLessonUITests/testRound3TitlesAndWeather02` đạt 80 s; `SK116ArrangeLabelsUITests/testEveryExplorerBoard` đạt 14 s, `testExplorerBubble` đạt 7 s |
| Simulator | chỉ máy trên; xong đã `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; `simctl list devices booted` rỗng |

**Ảnh chụp đã xem** (xuất từ xcresult ra scratchpad `/private/tmp/claude-501/s/235946646309/scratchpad/att/`; 27 ảnh `sk162-*`: `sk162-t2-00…05`, `sk162-play-noi1…8`, `tt1…6`, `ct1…6`). Mở 4 ảnh:
- `sk162-t2-01-baskets` (tt/02, giỏ Spring): đúng hình. Giỏ Spring (cây xanh), giỏ Summer (bãi biển); năm thẻ: bánh chưng, phượng, **T-shirt, Hot sun** (thẻ mới từ L19), đào. Chữ EN + VI lành, không tràn, đủ hai dòng VI trong bóng thoại.
- `sk162-t2-04-recap2` (Tổng kết trang 2): thẻ myth đúng "Only spring has flowers." gạch ngang, kèm "Flame trees have flowers in summer." trên ảnh phượng; ba thẻ từ season/spring/summer có ảnh riêng, nhãn EN + VI lành; mục tiêu "I can name signs of spring and summer." Không tràn.
- `sk162-play-noi6` (giỏ Eats leaves): đúng bốn thẻ sư tử, ngựa vằn, linh dương đầu bò (đàn), hươu cao cổ; thẻ voi đã bỏ. Hình đúng, không tràn. **Quan sát nợ E1: bóng thoại hướng dẫn cắt dòng VI thành "Ăn lá cây. Em chạm vào những hình…" (ba dòng EN nên chỉ còn một dòng VI, dấu "…")** vì nhãn giỏ dài ("EATS LEAVES"). Bóng thoại giỏ có nhãn ngắn (Spring, Danger) vẫn đủ hai dòng. Không chặn (VI nghe vẫn nguyên); chưa phải lỗi mới.
- `sk162-play-ct5` (giỏ Danger, ct/05): hình đúng cho thẻ Red light, bánh mì, còi, gà trống, bánh cháy, cầu vồng đồng ruộng: giỏ Danger vẫn có thẻ "Red light" (miễn G1 nhẹ đã nhận). Chữ không tràn.
Không mở các ảnh còn lại (23); không phát hiện tràn chữ ở bốn ảnh trên.

**Chưa kiểm (không chạy lượt này):** máy khác iPhone 16, iPad (`SK112PlayIPadUITests`), VoiceOver, nghe clip VI mới (máy tắt tiếng), `SK071PackPlayThroughUITests` (10 chủ đề), hai mươi ba ảnh `sk162-*` còn lại.

### pm nghiệm thu (11/12)
(pm 11/12) Đối chiếu 26 ô tiêu chí: **24/26 tick**. Chưa tick: ô commit (commit: `eada77a`, phiên chính tick sau khi commit) và ô Ảnh (`option_and_card` `tt/06` còn 2, nợ nhận; phần còn lại của ô đạt). Trạng thái `done`. Các quyết định phiên chính đã chốt thay pm trong lô: gom ở "Quyết định đã ghi"; pm đọc lại từng mục, không đổi mục nào.

**Bằng chứng theo nhóm (tóm tắt; số chi tiết ở từng ô)**
- Bước 0: T1–T5 TEMPLATE, P3, danh sách từ, (c) `ct/03` chốt trước U, V vòng 1; D0 có tester review diff ĐẠT.
- Rubric: tester chấm đủ K1–K16 10 bài, lưới **20 × 16** hai vòng; vòng 1 KHÔNG ĐẠT (2 nặng: K8 `ct/03:30`, K3 `ct/05:168`; L1–L26) → **vòng 2 ĐẠT**, 0 nặng. Dựng lại: `noi/06`, `tt/02`. Trục, tự chấm 20/20; `> dựa trên ô` đủ mọi câu.
- Máy: K14 lô 9 → **1/20** (`ct/03` nhận); `rubric_axis_question` 20 → 0, `rubric_basis_missing` 164 → 0, `rubric_lead_sentence` 5 → 0 (4 miễn), `rubric_key_point_name` 3 → 0, `key_point_picture` 16 → 6 (nhận), `age_words_en` + `hint_too_long` 3 → 0; `measure-explorer` 0 vượt; toàn kho 0 lỗi, 977 → 761 cảnh báo; 17 bump đều HEAD + 1.
- Ảnh: `twice_in_run` 8 → 0, `option_and_card` 6 → 2 (`tt/06`, nợ), `places_in_lesson` 50 → 49, lệch khung 25 → 24; 0 / 4 399 con trỏ chết; ảnh mới Commons + 1 giấy cắt (`cho-duy.md` mục 8).
- TTS, build: một `run-vi.sh` đủ ba bằng chứng (PID 35738, 00:41 → VIDONE 01:05); EN 197, VI 186 clip mới, 11 clip VI mới còn cờ; sáu bước exit 0 (ALLDONE 02:02); gói phẳng `ecb4a621b882`, tách `294171f395ae`.
- iPhone 16: 136/136; `tt/02` tới Thưởng, 20 bài mở Chơi.
- **Bản cuối có một sửa sau tester vòng 2** (phiên chính `tt/02:321` feedback thẻ T-shirt "Think of clothes for hot days.", 6 từ, thẻ Chơi, không `version`). pm đọc lại: không đổi điều được hỏi, K14 không đổi; A3 đo lại sau sửa (`age_words_en` 0) và lượt simulator chạy trên gói này (ảnh `sk162-t2-01-baskets` có thẻ T-shirt).

**Bảng dòng đỏ (lần đầu → kết quả A3; gộp từ dev A1 mục 7, A2 mục 7, A3 mục 2, tester)**
| Lần đầu ở | `file:dòng` | Mã | Ai sửa | Kết quả A3 |
| --- | --- | --- | --- | --- |
| số trước | 20 bài | `rubric_axis_question` 20 | U, V1, V2 vòng 1 | 0 (A1) |
| số trước | 164 câu | `rubric_basis_missing` | U, V1, V2 vòng 1 | 1 (A1) → 0 |
| số trước | `noi/03:129`, `noi/06:109`, `noi/07:146`, `tt/02:124`, `ct/06:142` | `rubric_lead_sentence` 5 | U, V1, V2 vòng 1 | 2 (A1) → 0 (4 miễn) |
| số trước | `tt/03:28`, `ct/03:28`, `:30` | `rubric_key_point_name` 3 | V1, V2 vòng 1 | 0 (A1) |
| số trước | 16 ý (noi 7, tt 2, ct 7) | `key_point_picture` | U, V1, V2 vòng 1–2 | 15 (A1) → 6 (A2): nhận |
| số trước | `noi/02:420`, `:494`; `noi/07:409` | `age_words_en`, `hint_too_long` | U vòng 1 | 0 |
| số trước | 9 bài lô | `rubric_term_ceiling` (K14 mặc định) | U, V vòng 1; pm (c) | 4 (D0.1) → 1 (`ct/03`, nhận) |
| số trước | 14 chỗ ảnh | `twice_in_run` 8, `option_and_card` 6 | designer vòng 1–2, V1 | 0 và 2 (`tt/06`, nợ) |
| A1 | `ct/03:30` | `age_words_en` (K8 nặng, tester L1) | V2 vòng 2 | 0 |
| A1 | `ct/05:168` | K3 `siren` (tester L2, nặng) | V2 vòng 2 | Đ (tester vòng 2) |
| A1 | `ct/04:580`, `ct/05:530` | `alt_words_en` | V2 vòng 2 | 0 |
| A1 | `noi/03:134`, `tt/03:130` | `rubric_lead_sentence` (dòng miễn sai tiền tố / thiếu) | U, V1 vòng 2 | 0 |
| A1 | `noi/03:421` | `twice_in_run` | U + designer vòng 2 | 0 |
| A1 | `noi/04:395` | `rubric_basis_missing` | U vòng 2 | 0 |
| A1 | `noi/05:443` | `age_words_en` | U vòng 2 | 0 |
| A1 | `tt/05:154` | `measure` 16 từ | V1 vòng 2 | 0 |
| A1 | `tt/03:495` | `option_and_card` (mới) | V1 + designer vòng 2 | 0 |
| A1 | JSON `noi/06`, `noi/08` `q1.q1_sloth` | con trỏ chết (không mã máy) | designer vòng 2 | 0 (→ `q4.q4_sloth`) |
| A1 | `gn/02:302` | `image_reuse_target_missing` | phiên chính, designer | 0 |
| A1 | 7 câu (`noi/03:343`, `noi/05:306`, `noi/06:382`, `noi/07:42`, `tt/02:406`, `:544`, `tt/03:469`) | `version` chưa bump | U, V1 vòng 2 | dòng `> version giữ 1`, nhận |
| A1 (ngoài lô) | `lon-len/02:249` | K14 2 → 3 (`hatch`) | content-editor E3 | còn → SK-163 |
| A1 (ngoài lô) | `cay-quanh-em/04:266` | K14 0 → 1 (`petals`) | — | trong trần, nhận |
| A2 | `tt/02:321` | `age_words_en` | phiên chính | 0 |
| A2 | 5 JSON `cay-quanh-em` | `same_as` chết ×5 (`tray_lotus`, `tray_cicada`) | phiên chính (khôi phục khoá) | 0 / 4 399 |
| A2 | `QuizWaveOneTests.swift` `table` | 6 dòng lệch ghép ý chính | ios-dev | 0 lệch (A3), test đạt |
| tester vòng 1 | L1–L26 | K3, K6, K8, K9, K10, K12, K13, G5, `alt` | U, V1, V2, designer vòng 2 | tester vòng 2 ĐẠT |
| tester vòng 2 | L27–L31 | K6 `tt/02:321`; `places_in_lesson` +1; ghép ý chính; `_topic.md`; ảnh `q4_deep` | phiên chính; còn lại nợ | xem Nợ |

**`[CẦN KIỂM]` mới của lô** (tester vòng 1 mục 8, so `git show HEAD:`; vòng 2 không thêm; đã cộng `cho-duy.md` mục 9 dòng "lô E2"):
- `noi/02` ×3: chim cánh cụt hoàng đế thay phiên vào giữa đàn (`fact` ô Huddle, nguồn WHOI cũ đã bỏ, cần nguồn mới); hải cẩu Weddell bơi dưới băng bằng chân chèo; q5 hai cách giữ ấm khác nhau.
- `noi/03` ×2: con lười bám cành bằng móng (q4); A-ma-dôn là rừng mưa nhiệt đới lớn nhất thế giới (`:166`).
- `noi/04` ×1: nước rừng ngập mặn mặn hoặc lợ, đầm lầy thường nước ngọt (q5).
- `noi/05` ×4: biển khơi sâu hơn vùng gần bờ (q4); cá nhỏ trú giữa san hô; biển sâu "dark, like night" (`:188`); thứ tự ba vùng.
- `noi/07` ×1: nước ốc đảo "giống nước giếng" (`:182`).
- `noi/08` ×2: con lười leo cây cao nhiều lá (q2); gấu trắng giữ ấm bằng lông dày và mỡ (ô Cold).
- `tt/06` ×1: quần áo sáng màu mặc mát hơn dưới nắng (`:205`).
- `ct/05` ×1: xoài chín thường vàng; vài giống chín vẫn xanh (q3).

**Nợ còn lại**
- → **SK-163 (E3):** `lon-len/02` K14 3 (`hatch` `:249`, do nợ E1 bỏ "hatch" ở `gn/04`); `recall_from` E3 → E2 trỏ ô đã đổi chữ (kiểm lại, nhất là `cay-quanh-em/07:109` → `tt/02` (bỏ "bloom"), `lon-len/06:94` → `ct/03`); `topic_play_*` `sv`, `ct` (E1) xét sau E3.
- → A5 content-editor: 6 `key_point_picture` đã nhận (`ct/03:30`, `:32`, `ct/05:30`, `noi/04:28`; `noi/08:29`, `:33` miễn); `noi/05:184` câu chính ô Deep sea hai ý (K15 nhẹ); `ct/01:192` "Bats and whales…" nói tên chưa có hình; `ct/05` thẻ "Red light" giỏ Danger (G1 nhẹ; cần ảnh dấu hiệu tự nhiên); `ct/06:369`, `:561` ví dụ phở (G2/G5 nhẹ); `_topic.md` #5, #6 đồng bộ ý chính mới (`tt/01`, `tt/03`; `ct/02`–`ct/05`; L30); `noi/01:515` giải thích hai câu lý do (K13 nhẹ); ghi chú `>` cũ còn nhắc `herd`, `festival` (`noi/_topic.md:611`, `tt/_topic.md:326`, `:387`, `tt/05:629`); tiêu đề mục TEMPLATE "Lời đọc ở `## Học`" chưa nhắc Explorer (nợ nhẹ từ bước 0).
- → A5 designer: `tt/06` `option_and_card` coat, T-shirt (hai ảnh dọc mới, hoặc đổi thẻ sang `tray_scarf`, `tray_wool_hat`); ảnh `noi/05` `q4_deep` trông như "tuyết"/"sao bay" (L31, đổi nếu có ảnh biển sâu rõ hơn); `places_in_lesson` +1 dòng (`tt/02` thẻ Hot sun dùng lại `explore_sunny`, L28); lệch khung #4 24 (thẻ `vocab.*` vuông trong khung 2:1, nợ cũ).
- → A5 ios-dev: lời mascot giỏ nhãn dài cắt dòng VI (nợ E1, gặp lại ở `sk162-play-noi6` "EATS LEAVES": "Ăn lá cây. Em chạm vào những hình…").
- → A5 dev: `audio-opus.test.ts` 3 ca đỏ khi chạy gộp (có từ HEAD, chạy riêng 20/20).
- `md_needs_check` 23, `topic_play_repeat` 16, `topic_play_variety` 3 ở ba chủ đề: nợ cũ `_topic.md`, không đổi.

**Bài học lô E2 (chép vào SK-163)**
- **content-editor hết ngân sách** khi một phiên ôm 12 bài (V phải chia V1 #5, V2 #6 giữa chừng, để lại khối dở dang). Lô sau mỗi phiên content-editor ≤ 7 bài, một chủ đề hoặc nhỏ hơn.
- **Designer xoá khoá JSON mà chủ đề khác mượn** (`tray_lotus`, `tray_cicada` → 5 con trỏ chết ở E3), vì chỉ quét `same_as` ba thư mục lô. Bỏ hay đổi khoá: grep `same_as` và brief "Dùng lại hình" **toàn `content/images/`** và toàn `content/`; dev A2/A3 giữ script quét con trỏ chết toàn kho.
- **Vòng chờ `pgrep -f xcodebuild` tự khớp chính nó** (dòng lệnh của vòng chờ chứa chữ "xcodebuild" nên chờ mãi). Dùng `pgrep -x xcodebuild` (khớp đúng tên tiến trình), như tester lượt simulator đã làm.
- Dev A3 ghi kết quả dòng đỏ bằng đoạn văn: lô sau kẻ lại bảng ở A3 (cột A3), không chỉ ở A1, A2.
- Tester lượt simulator vẫn chỉ ghi swap trước (lần thứ hai): brief tester ghi sẵn dòng "swap sau".
- Ý chính đổi chữ ở vòng 2 thì `_topic.md` cũng đổi trong cùng vòng (L30 bị để lại).
