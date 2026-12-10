# SK-163 · Lô E3 Explorer: soi #7 *Cây quanh em*, #8 *Lớn lên*, #9 *Núi, sông và biển*, #10 *Bầu trời ngày và đêm* theo rubric K1–K16 ngưỡng Explorer (SK-125 giai đoạn 2, bước soi Explorer, lô 3/3, lô cuối)

Trạng thái: in_progress (bước 0: dev số trước, content-editor đọc và phản biện; chưa chấm) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, quyết K14 từng từ) → dev số trước ∥ content-editor bốn phiên (W #7 7 bài, X #8 6, Y #9 6, Z #10 6) → designer (ảnh nếu lựa chọn đổi) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 3.1 (Explorer 5–7) và **mục 6.6 Ngưỡng Explorer** (định nghĩa *tên thấy được*, *thuật ngữ khái niệm* ở đầu mục 6).
- [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md) (khuôn lô E2: tiêu chí, nhịp; "Quyết định đã ghi" và Thảo luận `### pm nghiệm thu (11/12)`: bảng dòng đỏ, nợ, bài học) và [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md) (lô E1).
- `content/TEMPLATE.md` mục A (Chữ cho trẻ, Luật soạn câu Explorer, `fact` SK-070, Bảng luật theo nhóm tuổi; T1–T5 SK-161 đã chép).
- `syllabus.md` mục 3 (#7 SK-051 Duy "ok start" 18/11, Oak Y1/Y2 *Plants*; #8 SK-053 Oak Y2 #3 + bài vòng đời của cây; #9 SK-058 chủ đề mới; #10 SK-061 chủ đề mới, mức **thấy**); `syllabus-progression.md` mục 8.
- `_topic.md` của bốn chủ đề (Tên gọi thống nhất, Ranh giới, chữ cấm, dòng "không dùng", Quy ước hình). #9: không bản đồ, không quả địa cầu, không ảnh vệ tinh, không hình bờ biển Việt Nam, chữ cấm `nui-song-va-bien/_topic.md:265`, `:472`; hình giấy cắt chỉ ở bài 1 (Duy cho phép 19/11). #10: mức thấy, không "why/because", không giải thích cơ chế (`bau-troi-ngay-va-dem/_topic.md:155`).
- [SK-125](SK-125-kid-friendly-explanations-rubric.md) mục "Giai đoạn 2, bước soi Explorer".
- Memory `feedback-generic-nature-content` (G1–G5), `feedback-explain-like-grade-5`, `feedback-follow-oak-literally` (#7, #8 theo Oak; #9, #10 chủ đề mới).

## Mục tiêu
Bé Explorer (5–7 tuổi, phần lớn chưa đọc được) **nghe và nhìn** 25 bài của #7–#10 là hiểu: mỗi lời đọc, gợi ý, giải thích là một câu ngắn bé nghe một lần là nắm, nói điều bé thấy được trong hình, đặt tên sau khi đã chỉ cho bé thấy. Xong lô này Explorer soi đủ **64/64**, SK-125 giai đoạn 2 đóng.

## Danh sách bài (25; thứ tự học)
| # | Chủ đề · slug | Bài (`order` · slug · tên) | Người |
| --- | --- | --- | --- |
| 7 | *Cây quanh em* · `cay-quanh-em` (7) | 01 `cay-moc-len-tu-hat` *Cây mọc lên từ hạt* · 02 `cay-can-gi-de-lon` *Cây cần gì để lớn?* · 03 `cay-to-re-than-canh-la` *Cây to: rễ, thân, cành, lá* · 04 `cay-co-hoa-re-than-la-hoa` *Cây có hoa: rễ, thân, lá, hoa* · 05 `rau-qua-ta-an-la-phan-nao-cua-cay` *Rau quả ta ăn là phần nào của cây?* · 06 `la-cay-nhieu-hinh-nhieu-co` *Lá cây nhiều hình, nhiều cỡ* · 07 `hoa-nhieu-mau-nhieu-hinh` *Hoa nhiều màu, nhiều hình* | W |
| 8 | *Lớn lên* · `lon-len` (6) | 01 `vat-song-nao-cung-co-vong-doi` *Vật sống nào cũng có vòng đời* · 02 `con-vat-de-con` *Con vật đẻ con* · 03 `con-vat-de-trung` *Con vật đẻ trứng* · 04 `con-vat-doi-hinh-dang` *Con vật đổi hình dạng* · 05 `vong-doi-cua-cay` *Vòng đời của cây* · 06 `muon-lon-len-con-vat-can-gi` *Muốn lớn lên, con vật cần gì?* | X |
| 9 | *Núi, sông và biển* · `nui-song-va-bien` (6) | 01 `dat-lien-va-bien` *Đất liền và biển* · 02 `nui-va-doi` *Núi và đồi* · 03 `dong-bang-va-ruong-lua` *Đồng bằng* · 04 `song-va-ho` *Sông và hồ* · 05 `bai-bien-dao-va-vinh` *Bãi biển, đảo và vịnh* · 06 `hang-dong` *Hang động* | Y |
| 10 | *Bầu trời ngày và đêm* · `bau-troi-ngay-va-dem` (6) | 01 `mat-troi-cho-anh-sang-va-hoi-am` *Mặt Trời cho ánh sáng và hơi ấm* · 02 `ngay-va-dem` *Ngày và đêm* · 03 `mat-troi-moc-mat-troi-lan` *Mặt Trời mọc, Mặt Trời lặn* · 04 `mat-trang-doi-hinh` *Mặt Trăng đổi hình* · 05 `cac-vi-sao` *Các vì sao* · 06 `tren-bau-troi-co-gi` *Trên bầu trời có gì?* | Z |

**Chia bốn phiên content-editor, mỗi phiên một chủ đề, ≤ 7 bài** (bài học E2: một phiên 12 bài hết ngân sách giữa chừng). Mỗi phiên làm trọn vòng của chủ đề mình (đọc, phản biện bước 0, vòng 1, vòng 2) và `_topic.md` của chủ đề đó. Phiên chính chạy tối đa hai phiên song song nếu máy đủ; thứ tự ưu tiên X (#8, có nợ `lon-len/02`) và Z (#10, hai bài vượt K14) trước, rồi W, Y.

## Ngưỡng
**Áp nguyên `learning-philosophy.md` mục 6.6** và các quyết định gom ở SK-161, SK-162 "Quyết định đã ghi" (K14 chỉ đếm thuật ngữ khái niệm; "Remember the X picture" chỉ khi X không là tên đáp án; K12 không áp `feedback` thẻ Chơi; màn Học ≤ 15 từ không tính tên ô; `places_in_lesson` không tăng so mốc HEAD; chỉ đổi lời thì không bump, ghi `> version giữ 1`). Chỗ riêng của lô (pm chốt ở bước 0 sau phản biện W, X, Y, Z):
- **#7 cây:** bộ phận ngoài của cây có hình đang hiện lúc nói (root, stem, trunk, branch, leaf, flower, petal, seed, fruit, bark) là *tên thấy được*, như E1 (stem, roots, bark ở 6.6). Quá trình (grow, sprout, germinate) và nhu cầu nói như khái niệm là *thuật ngữ khái niệm*. G5: bài 05 rau quả, bài 07 hoa có ví dụ nơi khác đứng cạnh món Việt Nam.
- **#8 vòng đời:** giai đoạn có hình của chính nó đang hiện (egg, tadpole, froglet, caterpillar, chrysalis, butterfly, chick, seedling, piglet…) là *tên thấy được*; "life cycle", "hatch", "adult" là *thuật ngữ khái niệm* (như "food chain" ở E1). Giữ luật `_topic.md` (không cảnh sinh nở, không người mang thai).
- **#9 dạng đất:** tên nơi chốn chung (mountain, hill, plain, river, lake, island, bay, cave) theo luật E2: tính nếu máy đếm (không phải chữ thường), như rainforest, desert ở E2. **Luật cứng không đổi:** không bản đồ, không quả địa cầu, không ảnh vệ tinh, không hình bờ biển Việt Nam; ảnh có tên "Biển Đông", "Hoàng Sa", "Trường Sa"… ở nguồn thì loại (`_topic.md:251`).
- **#10 bầu trời:** mức thấy; không "why/because" trong chữ bé nghe; K4 cho ý rất xa (sao, Mặt Trăng) bằng so sánh bé thấy được.

## Bước 0 (gọn hơn E2: T1–T5, danh sách từ khung đã có)
1. **Dev số trước** (mục dưới) in từ máy đếm ở 25 bài mà là tên con vật, cây, bộ phận, vật, giai đoạn có hình; **pm (hoặc phiên chính thay pm) duyệt từng từ** trước khi W, X, Y, Z chấm. Các từ để dành từ SK-162 bước 0.3: `stalactite`, `mung bean`, `shoot`, `noon`, `sunset`, `twinkle`, `cave`: dev in chỗ xuất hiện, pm xếp (tên thấy được / chữ thường Explorer-only / giữ tính).
2. **pm quyết `lon-len/02` (K14 2 → 3 sau E2: piglet, hatch, adult; `hatch` hết "đã gặp" vì nợ E1 bỏ "hatch" ở `gn/04`).** Lựa chọn:
   - (a) `piglet` vào `explorer-picture-names-en.txt` (tên con vật, có hình `explore_piglets` lúc nói ở câu chính `:135`) → K14 = 2 (hatch, adult); `hatch` giữ vì là từ của chủ đề (giỏ Chơi "Hatches", q1, q4), X kiểm K3: lần nói đầu có hình gà con hay nòng nọc ra khỏi trứng.
   - (b) Bỏ `hatch` khỏi bài 2, nói "come out of eggs" như quy ước `gn/_topic.md:249`; giỏ "Hatches" đổi nhãn = **dựng lại**, `hatch` dạy ở bài 3 *Con vật đẻ trứng*.
   - (c) Nhận vượt ở mức bài (3), như `ct/03`.
   - **Đề xuất pm: (a).** Lý do: rẻ nhất, đúng định nghĩa tên thấy được đã dùng ở E2 (wildebeest, camel…); giữ dạng Chơi và câu hỏi của bài; không lập tiền lệ nhận vượt. Chốt sau khi X phản biện và dev ra số.
3. **Bài vượt trần đã biết ở mốc** (K14 mặc định, sau D0.1 SK-162): `cay-quanh-em/01` 3, `bau-troi-ngay-va-dem/03` 4, `bau-troi-ngay-va-dem/05` 3 (cùng `lon-len/02` 3). W, Z đề xuất đưa về ≤ 2 (bỏ thuật ngữ khỏi Chơi/Quiz là dựng lại) hoặc xin nhận có lý do; pm chốt sau số trước. Ngoài ra `cay-quanh-em/04` 0 → 1 (`petals`, do `tt/05` bỏ "petals"; trong trần).

## Dev số trước (chạy trên HEAD **sau commit SK-162**; chỉ lệnh đọc)
- `terms --group explorer` (mặc định và `--unbold group`; bốn chủ đề và cả nhóm 64 bài), `validate --min-app-version 0.4.0 --key-points` (bốn chủ đề và toàn kho, theo mã), `ids`, `images check` **kèm thư mục `content/images/explorer/<chủ đề>` (dán số file đã kiểm, ≥ 25)**, `measure-explorer` bốn thư mục, grep phủ định/`hint`/số như SK-162; liệt kê `same_as`, `recall_from` và brief "Dùng lại hình" trỏ **vào** bốn chủ đề (Discoverer *Cây sống thế nào?*, *Hệ Mặt Trời*, *Sông hồ*, *Bề mặt Trái Đất*, Scientist mượn) và từ bốn chủ đề trỏ **ra**.
- **Mốc đã biết** (SK-162 D0.3, HEAD `cf528f2` + D0; axis · basis · ceiling · lead · kp_name · kp_pic): `cay-quanh-em` 7 · 57 · 1 · 1 · 1 · 6; `bau-troi-ngay-va-dem` 6 · 50 · 2 · 0 · 0 · 0; `lon-len` 6 · 49 · 0 (sau E2: **1**, `lon-len/02`) · 1 · 1 · 2; `nui-song-va-bien` 6 · 50 · 0 · 1 · 2 · 0. `age_words_en` bau-troi 2; `hint_too_long` lon-len 1, nui-song 1. Chờ đo lại trên HEAD sau SK-162.
- **Chỗ chạm E2 cần soát** (SK-162 dev số trước, `file:dòng` theo HEAD `cf528f2`): `recall_from` từ E3 vào E2 **11 dòng**: `bau-troi/01:45` và `nui-song/02:68` → `tt/thoi-tiet-hom-nay`; `bau-troi/03:84` → `ct/nam-giac-quan-cua-em`; `cay-quanh-em/01:70`, `05:86` → `ct/nem-va-so`; `cay-quanh-em/07:109` → `tt/mua-xuan-va-mua-he` (E2 bỏ "bloom", ý chính 2 đổi); `lon-len/06:94` → `ct/bo-phan-ben-trong-co-the` (E2 đổi ý chính, `fact`); `nui-song/01:47` → `noi/bien-va-dai-duong`, `:70` → `noi/nam-cuc`; `nui-song/03:88` → `tt/mua-mua-va-mua-kho`; `nui-song/04:69` → `noi/rung-ngap-man-va-dam-lay`. Mỗi dòng: ô được hỏi lại còn đúng chữ sau E2 không. `same_as` từ E3 vào E2: cay-quanh-em 15, bau-troi 9, nui-song-va-bien 7, lon-len 2 (gồm `tray_lotus`, `tray_cicada` phiên chính khôi phục ở SK-162: giữ).
- Không đổi code `tools/content-cli` trừ khi bước 0 cần (nạp từ); có đổi thì tester ghi mục review diff trước A1.

## Phạm vi
**Soi và sửa 25 bài + bốn `_topic.md`.** Chấm K1–K16 từng bài theo 6.6, xếp bậc, sửa theo bậc; bài đổi thứ tự ô, thêm hay bỏ ô, bỏ thuật ngữ đang ở Chơi/Quiz là **dựng lại**, ghi Thảo luận, tester chấm đủ K1–K16 bài đó.
- W: #7 (7 bài) + `_topic.md` #7. X: #8 (6) + `_topic.md` #8. Y: #9 (6) + `_topic.md` #9. Z: #10 (6) + `_topic.md` #10.
- Ý chính đổi thì `_topic.md` của chủ đề đổi **cùng vòng** (bài học E2, L30).
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; dòng trạng thái "nháp do AI soạn, chưa duyệt" ở đầu file: thay bằng ghi chú lô này.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình TEMPLATE 1–13 (Explorer một ảnh tối đa hai lần trong lượt), SK-044, SK-047, SK-070, SK-071 (Chơi giỏ từng giỏ một), Explorer không lời Na, câu 6 misconception bằng hình, DOK 3·3·0. Không đổi dạng Chơi, `format`, slug, `order`, số bài. Bài #9 bài 1: hình giấy cắt giữ (Duy cho phép riêng).

**Chỗ chạm chủ đề khác (giữ ý và khoá; đổi thì ghi Thảo luận → pm):**
- Khoá ảnh bốn chủ đề này mà chủ đề khác mượn: dev số trước liệt kê; không đổi khoá bị mượn. **Bỏ hay đổi một khoá: grep `same_as` và brief "Dùng lại hình" toàn `content/images/` và toàn `content/`**, không chỉ thư mục lô (bài học E2: `tray_lotus`, `tray_cicada`).
- `recall_from` vào bốn chủ đề từ chủ đề khác: đổi nội dung ô được hỏi lại thì báo người phụ trách chủ đề đó.
- Việc chờ Duy (`autopilot.md` dòng "Agent xong, chờ Duy": SK-051, SK-053, SK-058, SK-061 chờ Duy review tên/ảnh; `cho-duy.md` mục 7, 8): **không đụng**; rubric đòi sửa mà chạm thì ghi Thảo luận → pm.

**Luật soạn (như SK-162):** `id:` giữ, khối mới để trống; `version` HEAD + 1 khi đổi đáp án, lựa chọn hay điều được hỏi, chỉ đổi lời thì ghi `> version giữ 1 (SK-163): …`; `text.vi:` không `**`; mỗi so sánh, số đếm mới một dòng `> [CẦN KIỂM]`; tự chấm `> K1–K16 (SK-163, <ngày>): …` dưới `## Ý chính`; `> Câu hỏi trục:` dưới `## Học`; `> dựa trên ô` / `> ôn bài` ngay trước `prompt.en` mọi câu Khởi động, Quiz; dòng miễn đúng tiền tố `> K1, K3:` (máy chỉ đọc dạng này); lệnh miễn `> K<số>:` có lý do, pm nhận ở Quyết định.

**Pipeline riêng:** một lần build, một lượt simulator, một bản `run-vi.sh`, ghi ở Thảo luận ticket này.

## Ngoài phạm vi
- Explorer #1–#6 (trừ chỗ chạm ghi ở trên), Discoverer, Scientist.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi; thêm lời Na hay nút gợi ý; thêm bản đồ.
- Nợ cũ không thuộc rubric (lệch khung, `image_small`, `topic_play_*`) trừ khi rẻ và chạm chỗ đang sửa. Nợ E2 ở A5 (`tt/06` `option_and_card`, `q4_deep`, mascot giỏ nhãn dài cắt dòng VI).
- Publish R2, production.

## Nhịp lô
1. Dev số trước ∥ W, X, Y, Z đọc bài, phản biện bước 0 (X: `lon-len/02`; W, Z: bài vượt trần) và lập kế hoạch (chưa sửa).
2. pm chốt từ và ba mục bước 0; W, X, Y, Z chấm và sửa vòng 1 (gửi designer sớm các chỗ ảnh `twice_in_run`, `option_and_card`, tên thấy được thiếu hình).
3. Dev A1 đo (bảng dòng đỏ theo cột) → pm quyết K14 từng từ → tester rubric vòng 1 (lưới) → vòng 2 → dev A2 → tester vòng 2 (lưới) → vòng 3 nếu cần (tối đa 3).
4. Dev A3 (**kẻ lại bảng dòng đỏ có cột A3**, không viết đoạn) + `tts` EN + VI (một `run-vi.sh`) + `build` 6 bước. ios-dev sửa test (không build khi dev chạy). Tester một lượt iPhone 16.
5. pm nghiệm thu, commit một lần; pm đóng bước soi Explorer ở SK-125 (64/64).

## Tiêu chí nghiệm thu
Ký hiệu lệnh: `E3=content/explorer/{cay-quanh-em,lon-len,nui-song-va-bien,bau-troi-ngay-va-dem}`.

**Bước 0**
- [ ] pm chốt danh sách từ E3 (gồm bảy từ để dành) và ba mục bước 0 (`lon-len/02`; `cay-quanh-em/01`, `bau-troi/03`, `05`) ở Quyết định trước khi W, X, Y, Z sửa vòng 1. Có đổi code `tools/content-cli` thì tester có mục review diff trước A1.

**Rubric**
- [ ] 25/25 bài có dòng tự chấm và `> Câu hỏi trục:`; `rubric_axis_question` = 0 ở bốn chủ đề (mốc 25).
- [ ] K10: `rubric_basis_missing` = 0 (mốc 206); đối chiếu tay mỗi file `grep -cE '^### (w|q)[0-9]+'` với `grep -cE '^> (dựa trên ô|ôn bài) '` (lệch chỉ được khi nhiều dòng hơn câu).
- [ ] K1: `rubric_lead_sentence` = 0 (mốc 3); dòng `> K1, K3:` trong khối ô đầu, tester mở `image.brief`.
- [ ] K8, K16: `rubric_key_point_name` = 0 (mốc 4), `rubric_number_density` = 0.
- [ ] Tester chấm đủ K1–K16 **≥ 8 bài** trước TTS (mỗi chủ đề ≥ 2: bài mở chủ đề và bài K14 máy cao nhất; luôn gồm `lon-len/02`, `bau-troi-ngay-va-dem/03`, `05`, `cay-quanh-em/01`), cộng mọi bài dựng lại; bài còn lại soát K3, K5, K10, K12, K13. Không trượt tiêu chí nặng. **Lưới vòng 2 (và vòng cuối) mỗi bài một dòng × 16 cột** (25 hàng), ô T có `file:dòng`, có kết luận; thiếu thì pm không tick.

**Nội dung**
- [ ] Nghe và nhìn: câu EN ≤ 8 từ (không tính "Yes!", "This is true/false."); gợi ý theo K12, giải thích theo K13; 0 lựa chọn chỉ phân biệt được bằng chữ, 0 cặp lựa chọn cùng mang một dấu hiệu nhìn thấy.
- [ ] Phủ định (K11): `grep -nE '^(prompt|statement|instruction)\.en:.*\b(not|no|never|none|nothing|cannot|can.t|isn.t|doesn.t|don.t|aren.t)\b' $E3/*.md` chỉ còn dòng có `> K11:` (vd `lon-len/02:332` "born, not hatched" phải xét); `true_false` 0.
- [ ] Gợi ý (K12): `grep -nE '^hint\.en:.*\?\s*$'` và `grep -nE '^hint\.en:' | grep -iE 'remember: |is (it|a|an) '` mỗi dòng xếp đạt/trượt; 0 trượt.
- [ ] **Tester có mục riêng** grep chữ cấm và dòng "không dùng" của bốn `_topic.md` (chữ bé nghe, kể cả `alt`; trừ dòng `>`, `image.brief`, Ghi chú), dán lệnh + kết quả; #9 dùng nguyên danh sách `nui-song-va-bien/_topic.md:472`; #10 0 "why/because" trong chữ bé nghe; G5: 0 ô, câu chỉ có ví dụ Việt Nam (#7 bài 05, 07 và #9 soi kỹ).
- [ ] Số liệu (K16): grep số và đơn vị như SK-162 0 dòng; `fact_numbers`, `fact_words_en` = 0.
- [ ] `recall_from` từ E3 vào E2 (11 dòng ở mục Dev số trước): mỗi dòng có kết luận "ô còn đúng" hoặc đã sửa câu E3.

**Máy kiểm**
- [ ] K14 `terms --group explorer` mặc định: 25/25 bài ≤ 2, trừ bài pm nhận ở Quyết định (bài, từ, lý do). Bảng trước → sau ở Thảo luận, kèm `--unbold group`. Explorer #1–#6 không bài nào tăng K14 mặc định so mốc (hoặc pm nhận); Discoverer/Scientist 0 bài đổi. Mọi từ thêm vào danh sách có pm duyệt. Cuối lô in tổng số bài Explorer vượt trần (mốc sau E2: 5, gồm `ct/03` đã nhận).
- [ ] Tên thấy được: tester kiểm ≥ 10 từ (ưu tiên #8 giai đoạn vòng đời, #7 bộ phận cây), mỗi từ có hình của chính nó lúc nói lần đầu (khoá ảnh ghi ở Thảo luận).
- [ ] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `--key-points` 0 `key_point_picture` ở bốn chủ đề (mốc 8); `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `fact_words_en` = 0 **trước TTS**; mọi lệnh miễn có lý do, pm nhận.
- [ ] K6 `measure-explorer` bốn thư mục: 0 vượt; dev ghi ký tự EN, VI dài nhất và giọng dài nhất sau mỗi vòng sửa chữ, trước TTS.
- [ ] **Dev lập bảng dòng đỏ theo cột ở A1 và kẻ lại ở A3 có cột A3** (lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả ngoài lô. A3 chỉ có đoạn văn thì pm không tick.
- [ ] `id:` cũ không đổi hay xoá ngoài khối bỏ có lý do; `version` HEAD + 1; số khối bump **đếm bằng grep** `^version: ` so `git show HEAD:`; câu chỉ đổi lời có dòng `> version giữ 1`.

**Ảnh**
- [ ] `images check` kèm thư mục JSON ảnh bốn chủ đề, dán số file đã kiểm (≥ 25): `twice_in_run`, `option_and_card` → 0; `places_in_lesson` không tăng so mốc; lệch khung, `image_small` không tăng. Ảnh mới chỉ CC0/PD/PDM/CC BY hoặc giấy cắt style E, có credit, không AI; trang gốc đã mở hoặc ghi tên để pm đưa `cho-duy.md`. #9: 0 bản đồ, quả địa cầu, ảnh vệ tinh, hình bờ biển Việt Nam; tên ảnh ở nguồn không có các tên cấm. **0 con trỏ `same_as` chết toàn `content/images/`** (script quét toàn kho, không chỉ bốn thư mục), 0 khoá mồ côi mới.

**TTS và build**
- [ ] Một bản `run-vi.sh`: (1) `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ngay sau khi khởi động; (3) `VIDONE`. Thiếu một thì pm không tick.
- [ ] `tts` EN + VI, `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` exit 0. Ghi: số clip mới EN/VI, thời gian TTS VI, **số clip VI mới còn cờ** và tổng cờ chủ đề, **hash gói phẳng và tách trước → sau**.

**Test iOS**
- [ ] `KeyPointPicturesTests` (dòng bốn chủ đề, theo số máy A3), `RecapTests` nếu từ vựng đổi, `ContentPackTests`, `InfoPlistTests`, UI test Explorer chạm bốn chủ đề (grep theo slug, khoá), `SK116ArrangeLabelsUITests` nếu có bảng Explorer. iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** (bài dựng lại nếu có, không thì `lon-len/02`) và mở Chơi cả 25 bài; **ghi swap trước và sau**. Vòng chờ build/test dùng `pgrep -x xcodebuild` (không `pgrep -f`).

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-163`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.
- [ ] pm cập nhật SK-125 (Explorer **64/64**, đóng bước soi Explorer; xét nợ `topic_play_*` `sv`, `ct` để sau E3), `autopilot.md`, `progress-<ngày>.md`, mục 6.6 nếu ngưỡng đổi.

## Phụ thuộc
- SK-162 commit trước (K14 "đã học" của #7–#10 đếm từ #1–#6 đã soi; `lon-len/02` đổi do E2). Dev số trước chạy trên HEAD sau commit đó.
- TTS chạy tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay test.
- Không chặn và không bị chặn bởi việc Duy review #7–#10 (dòng "Agent xong, chờ Duy") hay thử bản Explorer trên máy thật (`cho-duy.md` mục 7).

## Quyết định đã ghi
- (pm 11/12) **Lô E3 = #7–#10, 25 bài, theo `order`** (chia lô SK-161). Lý do: lô cuối của bước soi Explorer; K14 "đã học" đi theo thứ tự học.
- (pm 11/12) **Ngưỡng: áp nguyên 6.6** và các quyết định E1, E2. Lý do: bảng đã chạy hai lô, E2 không phải đổi 6.6; chỗ vướng mới ghi Thảo luận, pm sửa 6.6 có ngày.
- (pm 11/12) **Bốn phiên content-editor, mỗi phiên một chủ đề ≤ 7 bài.** Lý do: E2 phiên V (12 bài) hết ngân sách giữa vòng 1, phải chia V1, V2 và để lại khối dở dang.
- (pm 11/12) **`lon-len/02` K14 (`hatch`) là việc của lô này** (giao từ SK-162 L18). Đề xuất (a) ở bước 0.2, chốt sau X và dev.

## Câu hỏi còn mở
- (→ X) Phản biện bước 0.2 `lon-len/02` (a)/(b)/(c); các giai đoạn vòng đời nào cần vào danh sách tên thấy được.
- (→ W, Z) Cách đưa `cay-quanh-em/01` (3), `bau-troi-ngay-va-dem/03` (4), `05` (3) về ≤ 2, hay lý do xin nhận.
- (→ dev) Số trước: từ máy đếm ở #7–#10 là tên có hình; chỗ xuất hiện bảy từ để dành.
- (→ W, Y) G5: ô, thẻ, câu nào chỉ có ví dụ Việt Nam (#7 bài 05 rau quả, #9 đảo, ruộng lúa).

## Thảo luận

### pm mở lô E3 (11/12)
- SK-162 nghiệm thu 11/12 (24/26 ô; commit chờ hash). Lô này mở ngay sau, chạy khi SK-162 đã commit.
- Bài học E2 đã đưa vào phạm vi và tiêu chí: content-editor ≤ 7 bài mỗi phiên; bỏ khoá thì grep `same_as` toàn `content/images/`; dev quét con trỏ chết toàn kho; A3 kẻ lại bảng dòng đỏ; tester ghi swap sau; vòng chờ dùng `pgrep -x xcodebuild`; `_topic.md` đổi cùng vòng với ý chính; dòng miễn đúng tiền tố `> K1, K3:`.
- Kế: phiên chính giao song song (1) dev số trước, (2) X và Z đọc bài, phản biện bước 0 (rồi W, Y); pm chốt bước 0 rồi các phiên sửa vòng 1.
