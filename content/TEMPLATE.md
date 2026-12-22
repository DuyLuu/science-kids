# Khung một bài (TEMPLATE)

Khung chuẩn cho mỗi bài `content/<age_group>/<topic_slug>/<nn>-<lesson_slug>.md` và mỗi chủ đề `content/<age_group>/<topic_slug>/_topic.md`. Bài mẫu chuẩn chất lượng: `content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md` *Đất và nước trên Trái Đất* (Duy chốt 22/11, SK-062 Quyết định 15). Chủ đề *Ăn uống lành mạnh* đã lưu kho, không dùng làm mẫu. Tên trường theo SK-001 "Hợp đồng trường v1". Bài Scientist (Đọc, Thí nghiệm, Câu hỏi mở): luật ở mục A đoạn **Bài Scientist (SK-101)**, khung ở mục B, mẫu block ở mục C; bài mẫu `content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` *Vì sao có mùa?* (nháp AI 02/12, chưa duyệt).

## A. Hướng dẫn cho biên tập

**Tạo bài mới**
1. Chép khung ở mục B vào file mới, ví dụ `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md`. `nn` là thứ tự bài, hai chữ số; phần sau `nn-` trùng `slug`.
2. Điền từ trên xuống. Không đổi, không thêm, không bỏ tên mục `##`. Mục không dùng (ví dụ Thưởng) thì giữ tiêu đề, để trống. Mọi dòng `id:` để trống (xem đoạn "id và key").
   - Máy bắt buộc mọi mục của khung, trừ các mục Ghi chú: `## Ghi chú cho hoạ sĩ`, `## Ghi chú cho dev` (bài) và `## Ghi chú` (chủ đề). Biên tập vẫn viết đủ các mục Ghi chú.
   - Ngoại lệ: `## Chơi` bỏ hẳn (cả tiêu đề) khi bài chưa có dạng Chơi hợp (SK-078). `## Lộ trình` của chủ đề là mục tuỳ chọn ở `_topic.md`, máy đọc được từ 29/11 (SK-081; luật ở khung `_topic.md` dưới).
   - `## Câu hỏi lớn` của chủ đề phải có tiêu đề, phần dưới được để trống.
3. Kiểm bài bằng máy (`content-cli`, SK-027). Hai lệnh, chạy từ gốc repo:
   ```sh
   npm --prefix tools/content-cli run validate -- content/discoverer/be-mat-trai-dat   # kiểm cả chủ đề, không ghi gì
   npm --prefix tools/content-cli run ids -- content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md   # bài mới: điền id, chạy một lần
   ```
   - `validate` đọc thẳng file markdown. Máy kiểm cú pháp, rồi schema, rồi luật theo nhóm tuổi.
   - Mỗi lỗi in một dòng `<file>:<dòng> <JSON pointer> [<mã>] <thông báo>`. Số dòng là dòng thật trong file `.md`; thông báo gọi theo tên trong markdown và nói cách sửa.
   - Bảng mã lỗi và đường đi đầy đủ ở `tools/content-cli/README.md`, mục "Markdown: validate, import, ids".
   - **Cách làm hiện tại** (SK-027, quyết định 7): agent content-editor không chạy lệnh.
     1. Biên tập viết xong thì báo phiên chính.
     2. Phiên chính chạy `validate` và gửi lại các dòng lỗi.
     3. Biên tập sửa đúng các dòng đó. Lặp bước 2 và 3 tới khi `validate` báo 0 lỗi.
     4. Phiên chính chạy `ids`, `import`, sinh giọng (`tts --lang en`, rồi `tts --lang vi`) và `build`.
   - Cảnh báo (`md_needs_check`, `age_words_en`, `age_dok_order`…) không chặn, nhưng biên tập xem từng cái: sửa, hoặc ghi lý do giữ lại bằng một dòng `>`.
   - Biên tập viên là người thật thì tự chạy hai lệnh trên máy mình, rồi mở pull request. Cần Node `^22.18.0` hoặc `>= 23.6.0`, và chạy `npm install` một lần trong `tools/content-cli`.

**Cú pháp (máy đọc được)**
- Mỗi dòng một trường `tên: giá trị`. Tên trường viết liền, không dấu cách. Giá trị nằm trên một dòng, không cần ngoặc kép.
- Cặp song ngữ luôn là hai dòng: `<tên>.en:` rồi `<tên>.vi:`. Mục chỉ có một chuỗi (Tiêu đề, Mục tiêu, Câu hỏi lớn) thì viết `en:` và `vi:`.
- Hình luôn là ba dòng: `<tên>.brief:` (tả ảnh cần tìm, hay hình cần vẽ với nhãn `[hình vẽ]`; tiếng Việt, một dòng, cuối dòng là từ khoá tìm ảnh trừ hình vẽ; xem đoạn **Hình**), `<tên>.alt.en:`, `<tên>.alt.vi:`.
- Danh sách key viết trên một dòng, cách nhau bằng dấu phẩy: `term_keys: nutrient, protein`.
- Mỗi câu quiz, block, từ vựng, thẻ là một `### <key>`. Phần tử con là `#### <loại> <key>`, loại là `option`, `bank`, `item`, `bar` hoặc `group`.
- Dòng bắt đầu bằng `>` là ghi chú cho người duyệt; máy bỏ qua.

**id và key**
- Bài mới và misconception mới: để trống mọi dòng `id:`, ở frontmatter và ngay dưới mỗi `###`. Không tự đặt, không bịa UUID. Lấy bài khác làm điểm xuất phát thì xoá hết mã sau `id:`.
- Id trống không chặn việc kiểm. `validate` báo một dòng `md_id_missing` cho mỗi file, rồi vẫn kiểm hết phần còn lại.
- Khi bài đã hết các lỗi khác, lệnh `ids` (bước 3) điền UUID vào đúng các dòng `id:` còn trống. Lệnh không đụng chữ nào khác; chạy lần hai không đổi gì.
- `validate` và `import` không bao giờ sửa file. `import` chỉ ghi JSON khi không còn id trống.
- Đã có mã thì không sửa, không xoá, không chép sang bài khác. Id trùng một id khác trong `content/` thì máy báo `md_id_duplicate`, kèm chỗ có id kia. Cách sửa: xoá id ở chỗ mới (để trống), rồi chạy `ids`.
- Câu khởi động trỏ tới bài khác (`recall_from.lesson`) thì bài được trỏ tới phải đã có id.
- `key`: chữ thường không dấu, số và `_`; bắt đầu bằng chữ; tối đa bốn mươi ký tự; không trùng trong cả bài.
- Đặt key: câu quiz `q1`…`q6`; khởi động `w1`…`w3`; từ vựng là chính từ tiếng Anh (`carbohydrate`); key con = key cha + `_` + tên ngắn (`q1_orange`, `tray_rice`).
- Bài đã phát hành thì không đổi key.

**Bài nói về tự nhiên chung (G1–G5)** *(nháp AI, 27/11, SK-075)*

Áp cho mọi nhóm tuổi (Explorer, Discoverer, Scientist). Định nghĩa chép từ `docs/discoverer-review-2026-11-20.md` mục 1 (Duy chốt 20/11, G5 chốt 22/11); Duy 27/11 đồng ý áp ngược cho Explorer (SK-075). Một bài **đạt** khi qua cả năm điều:
- **G1. Chủ đề là một phần của tự nhiên:** một hiện tượng, một nhóm sinh vật, một phần của Trái Đất hay vũ trụ. Kiến thức đúng ở mọi nơi trên Trái Đất.
- **G2. Tên bài, Mục tiêu và ý chính không xoay quanh:** một người, một nghề, một dụng cụ, một thang đo, hay một địa danh hoặc một nước. Ví dụ Việt Nam (sông Hồng, Hạ Long, bão miền Trung) vẫn dùng *bên trong* ô Học và quiz để trẻ thấy gần (nguyên tắc N5 của bản rà 18/11), nhưng không làm tên bài.
- **G3. Không phải bài về an toàn, sức khoẻ, lối sống hay công dụng của đồ vật.** Đây là nguyên tắc N1 áp từ cấp chủ đề xuống cấp bài. Câu an toàn cần cho trẻ giữ thành một ô "Cùng người lớn" trong bài tự nhiên liên quan, như Explorer #9 bài 4–6.
- **G4. Mỗi ý dạy một lần trong nhóm** (N4). Bài trùng ý thì gộp.
- **G5. Ví dụ ưu tiên ví dụ chung của thế giới.** Ví dụ Việt Nam chỉ là một trong nhiều ví dụ, đứng cạnh ví dụ ở nơi khác, không là ví dụ duy nhất của một ý. Bài Discoverer cũng không giả định bé đã học Explorer: ô đầu nhắc lại ngắn, phần còn lại đào sâu.

Cách áp khi soạn (rút từ SK-063 và SK-075):
- Tên bài, Mục tiêu, ba ý chính không có "Vietnam", "Việt Nam", tên miền, tên tỉnh, Tết hay tên một món, một cây chỉ có ở Việt Nam.
- Mùa và thời tiết dạy như một ý chung: có nơi bốn mùa, có nơi mùa mưa và mùa khô. Không chia theo miền Việt Nam ở câu chính hay ý chính.
- Ô Học có ví dụ Việt Nam thì chính ô đó, hoặc một ô cùng ý, có thêm ít nhất một ví dụ ở nơi khác.
- Slug là khoá nội bộ: đổi tên bài thì giữ `slug`, `id`, số bài (ví dụ `da-va-dat/09-cac-loai-dat-o-viet-nam`).

**Chữ cho trẻ (syllabus-progression mục 8)**
- Số từ mỗi câu EN: Explorer ≤ 8 (máy `max_words_en`; SK-161 bỏ mức nhắm thấp hơn, T1), Discoverer ≤ 10, Scientist ≤ 12–15. Tính cả gợi ý, giải thích, lời nhắn.
- Số từ EN trên một màn: Explorer ≤ 15, Discoverer ≤ 30, Scientist ≤ 40–50.
- Mỗi câu một ý. Ngoài từ mới của bài, chỉ dùng từ trong danh sách Cambridge Starters/Movers hoặc từ đã học.
- Từ mới (`tier: core`) mỗi bài: Explorer 2–3, Discoverer 2–4, Scientist 3–5. Từ đọc thêm để `tier: extra`. Tổng 4–8 từ. Mức dưới của Discoverer và Scientist hạ để không phải thêm từ cho đủ số, vì K14 tính cả từ không in đậm (SK-125/SK-126, 07/12; trước đây 3–4 và 4–5).
- **Rubric K1–K16 (SK-125/SK-126, 07/12).** Mọi chữ bé đọc hay nghe viết "cho học sinh lớp 5": quen trước, mới sau; ý trước, tên sau; mỗi ý trừu tượng có một so sánh đời thường. Bộ tiêu chí đầy đủ, cách chấm, ví dụ trượt: `docs/learning-philosophy.md` mục 6 (K1–K16). Trần thuật ngữ mới cả bài (K14; luật đếm ở "Từ dùng trong mục này", mục 6, gồm từ không in đậm, chữ Chơi, Khởi động, Quiz, lựa chọn sai): **Explorer ≤ 2 · Discoverer ≤ 3 · Scientist ≤ 4**. Rubric áp cho Discoverer và Scientist; Explorer áp ngưỡng riêng (`docs/learning-philosophy.md` mục 6.6, bảng Explorer, SK-161, T2): K14 đếm thuật ngữ khái niệm, tên thấy được trong hình không tính (`explorer-picture-names-en.txt`). Luật cũ (G1–G5, luật hình, SK-044, SK-047, `_topic.md`) giữ nguyên, rubric không thay.
- Tiếng Việt là phụ đề và cũng được máy đọc thành tiếng: xưng "em", câu ngắn, số viết bằng chữ, không viết tắt, không ký hiệu (&, /, %, ·). Dấu "—" hạn chế; nếu giữ thì thêm dòng `>` nhắc nghe thử.
- Ví dụ ưu tiên ví dụ chung của thế giới (G5, đoạn ngay trên): con vật, cây, cảnh có ở nhiều nơi. Ví dụ quen với trẻ Việt Nam (rau muống, ếch đồng, mùa mưa) được dùng bên trong ô Học và quiz để bé thấy gần, nhưng đứng cạnh ví dụ ở nơi khác, không là ví dụ duy nhất của một ý, và không lên tên bài, Mục tiêu, ý chính.
- Không chép câu chữ, hình hay ví dụ của Oak; không nhắc tên Oak trong chữ cho trẻ (`oak_unit_ref` là trường nội bộ).

**Lời đọc ở `## Học` (Explorer, Discoverer) và `## Đọc` (Scientist) theo rubric K1–K16** *(SK-125/SK-126, 07/12; chi tiết `docs/learning-philosophy.md` mục 6)*
- **Câu hỏi trục (K5).** Dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học` / `## Đọc`; bài trả lời câu đó ở ô hay đoạn cuối. Ví dụ: `> Câu hỏi trục: Why do stars shine? · Vì sao các ngôi sao toả sáng?` (dòng `>` khác của mục là ghi chú soạn, không tính). Trong bài có thêm câu hỏi bé tự hỏi được đặt trước câu trả lời, hoặc một mạch kể; Scientist nối đoạn bằng từ nối (So, But, Then, First · Vì thế, Nhưng, Rồi, Trước hết), ít nhất hai chỗ.
- **Quen trước, mới sau (K1); ý trước, tên sau (K3).** Câu đầu mỗi đoạn (Scientist) hay câu chính các ô sau ô đầu (Discoverer) mở bằng điều bé đã thấy, đã làm hay đã học, không chứa thuật ngữ mới, không là định nghĩa. Thuật ngữ in đậm chỉ đứng sau câu tả ý bằng lời thường.
- **So sánh đời thường (K4).** Mỗi ý bé không thấy, không chạm được (rất nhỏ, rất lớn, rất xa, rất lâu, ở bên trong, lực, năng lượng) có ít nhất một so sánh với vật hay cảnh quen ("like…" · "giống như…"), đúng ở điểm được so. Mỗi so sánh một dòng `>` `[CẦN KIỂM]` ngay dưới đoạn hay ô chứa nó, kèm nguồn. Ý không có so sánh an toàn thì tả bằng kết quả bé hình dung được và ghi dòng `>` "không có so sánh an toàn".
- **Explorer (SK-161, T5; `docs/learning-philosophy.md` 6.6).** Dòng `> Câu hỏi trục:` (K5); trật tự ô là mạch kể hoặc khuôn song song ("Birds have…" / "Reptiles have…"); mỗi câu Khởi động, Quiz có dòng `> dựa trên ô <nhãn>` (Khởi động: `> ôn bài <slug>, ô <nhãn>`; K10).
- **Mật độ (K15).** Discoverer: câu chính một sự kiện, nên không quá ba ví dụ mỗi ô, ví dụ không mở thuật ngữ hay sự kiện mới. Scientist: mỗi đoạn tối đa ba câu sự kiện mới và ít nhất một câu đỡ (so sánh, câu hỏi dẫn, nối về điều đã nói, ví dụ quen, câu đặt tên cho ý vừa tả). Số có mốc (K16): mỗi đoạn tối đa một con số, số khó hình dung đi kèm mốc quen.
- **Ghép câu đầu đoạn với ý chính.** Tổng kết ghép ý chính với **câu đầu** mỗi đoạn (Scientist) hay nhãn và câu chính của ô (Discoverer). Câu đầu đoạn được là điều quen hay câu hỏi dẫn, nhưng phải chứa ít nhất **hai từ nội dung** của ý chính ghép với đoạn đó. Soạn ý chính **sau** câu đầu đoạn; câu hỏi dẫn đặt ở đoạn một, ở câu thứ hai, hoặc ở Dừng lại nghĩ. Câu đầu là cảnh quen, ý chính là điều bé rút ra, không phải nói kết luận trước.

**Hình (SK-033)** *(nháp AI)*

Duy chốt 9/11: trẻ học chủ yếu bằng hình. Hình là ảnh chụp thật, hoặc hình vẽ khi không có ảnh hợp lệ, từ nguồn miễn phí cho phép dùng thương mại. Không lấy hình AI từ nguồn ngoài; không dùng hình hoạt hình cho hình nội dung. Hình vẽ mới từ Discoverer #7 trở đi là giấy cắt style E; trước #7, giấy cắt chỉ dùng ở chỗ đã ghi theo chủ đề (đoạn ngay dưới; SK-065 Quyết định 1). Nguồn và giấy phép được nhận: SK-033 mục "Giấy phép". Biên tập viết `brief` và `alt`; người chọn ảnh tìm ảnh và kiểm giấy phép.

**Hình vẽ giấy cắt style E cho hình nội dung** (Duy 19/11 ở SK-058, Duy 20/11 ở SK-063; SK-065 Quyết định 1–3, PM chốt 23/11 theo chế độ auto Duy giao) *(nháp AI, 23/11)*:
- Ảnh chụp thật luôn đứng trước. Hình vẽ chỉ dùng khi không có ảnh hợp lệ, hoặc khi hình là sơ đồ mô hình mà ảnh không chụp được (ví dụ vị trí Mặt Trời, Trái Đất, Mặt Trăng; quỹ đạo; vì sao trăng đổi hình).
- **Từ Discoverer #7 *Hệ Mặt Trời* trở đi** (cả #8 tới #14, trừ khi ticket của chủ đề ghi khác), mọi hình vẽ mới là **giấy cắt style E**: lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Không dùng hình vẽ nét cũ (gần thực tế, màu chuyển nhẹ, bóng mềm) trong các chủ đề này. Hình vẽ cũ của Discoverer #1 tới #6 giữ nguyên nét, không vẽ lại.
- Chỗ đã dùng giấy cắt trước #7, ghi trong ticket và mục Quy ước hình của `_topic.md`, từng hình một: Explorer *Núi, sông và biển* bài 1 (toàn cảnh đất liền và biển, SK-058, Duy 19/11); Explorer *Bầu trời ngày và đêm* (SK-061); Discoverer *Thời tiết và thiên tai* bài 2, 3, 5 (SK-063); Discoverer *Đá và đất* bài 12 tới 14 (các lớp Trái Đất, chỉ khi không có ảnh thật hợp lệ, SK-063, Duy 20/11). Đã cho phép cả chủ đề: Discoverer #7 *Hệ Mặt Trời* (SK-065), Discoverer #8 *Đại dương* (SK-066), Discoverer #9 *Nước đổi dạng* (SK-067), Discoverer #10 *Sông, hồ và vòng tuần hoàn nước* (SK-068). Chỗ khác của Explorer và của Discoverer #1 tới #6 muốn dùng thì hỏi PM trước.
- Brief mở đầu bằng nhãn `[hình vẽ]`, rồi ghi rõ "giấy cắt style E" và ticket, ví dụ "giấy cắt style E (SK-065)". Từ #7, mục Quy ước hình của `_topic.md` liệt kê từng hình giấy cắt.
- Luật đi kèm:
  - trong một câu quiz và trên một kệ Chơi chỉ dùng một kiểu hình (cùng là giấy cắt, hoặc cùng là ảnh chụp). Ảnh đen trắng, ảnh gần đơn sắc và hình cắt rời trên nền studio (mẫu vật chụp trên nền trơn) tính là kiểu khác với ảnh màu chụp ngoài trời; không trộn chúng trong một câu, một kệ (lỗi `tray_peak_cloud`, `q3_marble` của SK-067; SK-068 mục E luật 5) *(nháp AI, 24/11)*;
  - đáp án đúng không được là hình vẽ duy nhất giữa các ảnh chụp, và ngược lại;
  - **không mũi tên**, không chữ, không số trong hình giấy cắt (SK-065 Quyết định 2). Chuyển động thể hiện bằng dải quỹ đạo (dải giấy mảnh khép kín), nhiều vị trí trên một hình (bản trước mờ hơn), chuỗi khung (hai tới bốn khung cùng cảnh), dấu "chỗ em đứng". Ô nào designer thấy không đọc được nếu thiếu mũi tên thì ghi lệch vào ticket kèm ảnh, PM quyết; không tự thêm mũi tên;
  - không vẽ hình Trái Đất từ vũ trụ, bản đồ, bờ biển Việt Nam; hình cắt lớp Trái Đất không vẽ châu lục, bản đồ, bờ biển. **Ngoại lệ cho sơ đồ của Discoverer #7** (SK-065 Quyết định 3): được vẽ Trái Đất là quả cầu biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng; vẫn không châu lục thật, không bản đồ, không bờ biển.

Duy chốt 10/11: đồ vật, cảnh không có ảnh miễn phí hợp lệ thì designer vẽ minh hoạ gần thực tế (hình tự vẽ, credit "Science Kids", `changes: ["drawn"]`); cảnh khó thì designer ghép từ ảnh đã có (hình ghép). Hình không có chữ ở mọi nhóm tuổi, kể cả nhãn chữ song ngữ ở phần Học: tên gọi nằm ở câu, món ví dụ và từ vựng.
- **Chỗ phải có `image`** (mọi nhóm tuổi):
  - mọi câu Khởi động và Quiz, ở cấp câu (ba dòng `image.*` ngay sau `prompt.*`), kể cả câu đã có hình ở lựa chọn;
  - mọi `#### option` của `single_choice`, `multi_choice`; mọi `#### bank` của `fill_blank_bank`; mọi `#### group` (giỏ) và `#### item` (thẻ) của `sort_into_groups` (SK-071; thiếu là lỗi `sort_image_required`);
  - ô Học, từ vựng, thẻ thưởng vẫn có hình như trước; `#### item` của `order_sequence` và `#### bar` của `picture_bar_chart` cũng viết hình.
  - Máy: `validate` cảnh báo chỗ thiếu; Duy duyệt xong bài thử thì thành lỗi.
- **`brief`**: một dòng tiếng Việt tả ảnh cần tìm, đủ để người chọn ảnh loại ứng viên sai.
  - Mở đầu bằng loại hình trong ngoặc vuông: `[ảnh]` (ảnh chụp thật), `[tranh]` (hình vẽ gần thực tế lấy từ nguồn ngoài), `[ảnh hoặc tranh]`, `[bản đồ]`, `[hình vẽ]`, `[sơ đồ ghép ảnh]` (hai nhãn sau xem ngay dưới). Chủ đề được thêm loại riêng, ví dụ Khủng long: `[ảnh mô hình]`, `[tranh phục dựng]`.
  - **`[hình vẽ]`: hình tự vẽ** (Duy 10/11). Chỉ dùng khi không có ảnh miễn phí hợp lệ (đã tìm mà không có, hoặc ảnh có thì lộ mặt trẻ, có logo, sai giấy phép), hoặc khi là sơ đồ mô hình không chụp được; không dùng để khỏi phải tìm ảnh. Designer vẽ minh hoạ gần thực tế (từ Discoverer #7: giấy cắt style E, đoạn ngay trên), xuất JPEG; file chọn ảnh ghi mục `own` (`method: "drawn"`).
    - Nhãn phải đứng đầu brief, đúng chữ `[hình vẽ]` (máy cũng nhận `[hình tự vẽ]`, `[tự vẽ]`): `images search` dựa vào nhãn này để không tìm ảnh mà đề xuất mục `own`; `validate` không đòi dòng từ khoá.
    - Brief tả cần vẽ gì: vật, góc nhìn, nền, điều không được có. Ví dụ: "nền trơn, không có chữ, nhìn nghiêng". Không cần `Từ khoá tìm ảnh (EN)`; ô đã từng tìm ảnh thì giữ dòng từ khoá cũng được.
    - Ví dụ: `image.brief: [hình vẽ] Một cốc nước thuỷ tinh trên bàn gỗ, mặt nước gợn vòng tròn, hai bên cốc có vài nét rung nhỏ; vẽ gần ngang mặt bàn, nền trơn; không có người, không có nhãn hiệu, không có chữ.`
    - Có người trong hình: vẽ từ phía sau, chỉ thấy tay, hoặc mặt cúi, không vẽ nét mặt; như luật ảnh.
    - Khủng long và con vật đã tuyệt chủng vẫn theo Quy ước hình của chủ đề Khủng long (ảnh bộ xương, ảnh mô hình, tranh phục dựng khoa học). Chốt 10/11 nói về đồ vật, nên muốn tự vẽ một con khủng long thì hỏi PM trước, và hình phải qua người chuyên môn như tranh phục dựng.
  - **`[sơ đồ ghép ảnh]`: hình ghép.** Designer ghép từ nhiều ảnh đã có, hay dựng lại một sơ đồ có giấy phép rồi tô lại; file chọn ảnh ghi mục `composed`. Nhãn đứng đầu brief (máy nhận mọi nhãn có chữ "ghép"). Brief nêu từng phần: phần dùng lại ghi key trong backtick (`` `tray_eggshell` ``, `` `<slug bài>/<key>` `` hay "`<key>` ở bài `<slug chủ đề>/<slug bài>`"); phần cần tìm mới ghi ở `Từ khoá tìm ảnh (EN)` hoặc "Từ khoá cho <phần>: …". Chỉ đặt trong backtick những key thật sự là một phần của hình ghép, vì máy đề xuất mọi key trong backtick thành một phần.
  - Một ô chỉ có một nhãn. Brief "Dùng lại hình `<key>`" (đoạn **Dùng lại hình** bên dưới) không cần nhãn, dù hình gốc là hình tự vẽ hay hình ghép.
  - Rồi tới vật chính, cảnh, góc chụp (từ xa, từ trên cao, cận cảnh), nền; điều phải thấy và điều không được có, nhất là chỗ dễ lẫn sang lựa chọn khác ("không thấy sông hay hồ").
  - Không có người nhận ra mặt, nhất là trẻ em; nhân vật trong câu (Mai) chỉ thấy tay hoặc dáng ở xa. Không logo, nhãn hiệu, bao bì có thương hiệu, biển số, tên tàu.
  - Bối cảnh Việt Nam khi ô hay câu nói về một ví dụ Việt Nam (ao làng, đồi chè, cánh đồng muối); ô nói ý chung thì chọn cảnh tự nhiên chung, không buộc là Việt Nam (G5).
  - Kết thúc bằng `Từ khoá tìm ảnh (EN): …` trên cùng dòng (trừ brief `[hình vẽ]`, và brief `[sơ đồ ghép ảnh]` có mọi phần là hình dùng lại): ba đến sáu từ tiếng Anh viết như một câu tìm kiếm, cách nhau bằng dấu cách, từ chung nhất trước. Cụm gọi tên một vật (polar bear, Ha Long Bay) tính là một từ.
  - Ví dụ: `image.brief: [ảnh] Một cái ao nhỏ ở làng quê, mặt nước có lá sen, thấy bờ ao bao quanh; không có người, không có chữ. Từ khoá tìm ảnh (EN): pond village lotus leaves`
- **Hình không lộ đáp án:**
  - hình câu hỏi tả tình huống hoặc vật được hỏi, không tả sẵn đáp án hay bằng chứng của gợi ý: câu "Nước biển có vị ngọt" dùng ảnh biển, không dùng ảnh đống muối;
  - các lựa chọn cùng kiểu ảnh, không ảnh nào nổi bật hơn; không để đáp án đúng là hình vẽ duy nhất giữa các ảnh chụp (hay ảnh chụp duy nhất giữa các hình vẽ); câu hỏi nói về Việt Nam thì lựa chọn đúng không được là ảnh duy nhất trông như quê mình;
  - `alt` của câu hỏi không nói tên đáp án; ảnh không có chữ gọi tên đáp án.
- **Dùng lại hình:** cùng một vật thì dùng một ảnh. `brief` mở đầu bằng "Dùng lại hình `<key>`." (bài khác thì "Dùng lại hình `<key>` ở bài `<slug chủ đề>/<slug bài>`.", viết bài như `recall_from.lesson`), rồi chép nguyên phần từ khoá của chỗ gốc. `alt` chép của chỗ gốc, trừ khi phải sửa để khỏi lộ đáp án.
- **Bản đồ, quả địa cầu** (Duy chốt 9/11): hình thấy vùng Đông Nam Á chỉ dùng bản đồ chính thức của Việt Nam (nguồn nhà nước), có quần đảo Hoàng Sa, Trường Sa; không dùng bản đồ nước ngoài; thêm dòng `> [CẦN KIỂM]` để duyệt pháp lý. Mọi quả địa cầu, ảnh Trái Đất khác không thấy vùng Đông Nam Á, kể cả ở mép ảnh. Tên ảnh ở nguồn hiện ở màn "Nguồn hình", nên ảnh có Biển Đông, Hoàng Sa, Trường Sa thì người chọn ảnh kiểm tên gọi trước khi chọn.
- **Khó tìm ảnh thật** (hai vật hiếm khi cùng khung, vật hay có logo): ghi phương án thay trong `brief` hoặc một dòng `>`. Không đổi chữ trẻ đọc chỉ để dễ tìm ảnh.

**Khung ảnh, ghép ý chính, nguồn ảnh** (luật 1–5 rút từ SK-065, ghi vào đây ở SK-066 mục G; luật 6–8 rút từ SK-066, ghi vào đây ở SK-067 mục G; luật 9–12 rút từ SK-067 (tester vòng 2, designer sửa vòng 2, chạy thử), ghi vào đây ở SK-068 mục G; để chủ đề sau không phải đọc lại ticket) *(nháp AI, 23/11 và 24/11)*:
1. **Hình ghép ở ô Học vừa khung dọc 0,8 tới 0,89 trên 1** (trang Học trên iPhone 16). Ghép hai ảnh thì xếp trên dưới, không xếp cạnh nhau. Hình ghép (hay hình vẽ) ngang hoặc vuông thì mọi chủ thể nằm trong vùng an toàn giữa, khoảng tám mươi phần trăm bề ngang (khung 1024 điểm ảnh: x từ 157 tới 867). Designer xem thử ở khung 0,8 và 0,89 trước khi giao. Chủ thể không chạm mép ở mọi khung mà ảnh được dùng (ô Học, câu hỏi 4:3, thẻ lựa chọn 5:2, thẻ từ 4:3, món Chơi, thẻ thưởng vuông); ảnh dùng ở hai khung quá khác nhau thì brief ghi "cắt riêng bản …".
2. **Thẻ `order_sequence` không trỏ `same_as` tới hình ghép ngang.** Thẻ xếp thứ tự là thẻ dọc khoảng 0,72 trên 1. Cần cùng ảnh thì tách mục riêng, cắt dọc quanh chủ thể; brief của thẻ ghi "thẻ dọc khoảng 0,72:1". Hình ghép, sơ đồ khung dọc của ô Học cũng không dùng thẳng cho thẻ từ 4:3: dùng ảnh khác hoặc ghi "cắt riêng bản 4:3".
3. **`alt` của hình câu hỏi không lộ đáp án.** Ở Discoverer, app ẩn hình câu hỏi khi mọi lựa chọn có hình, nhưng `alt` vẫn có trong gói và VoiceOver vẫn đọc. Dùng lại một hình mà `alt` gốc gọi tên đáp án thì sửa `alt` (đoạn **Dùng lại hình**); designer báo khi ảnh buộc `alt` phải nói tên đáp án. Hình câu hỏi cũng không trùng ảnh một lựa chọn, một thẻ của chính câu đó.
4. **Ý chính chung ít nhất hai từ EN với ô Học tương ứng** (màn Tổng kết ghép ảnh cho ý chính theo từ, `KeyPointPictures.match` trong `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift`). Cách tính: lấy nhãn cộng câu chính của ô; chữ thường; bỏ từ hai chữ cái trở xuống và từ dừng (the, and, of, is, are, very, many, some, one, two, over, under, into, out, there, this…); cắt đuôi `ies` (thành `y`), `es`, `s`, `ed`, `ing` khi còn ít nhất ba chữ; cắt `e` cuối khi còn hơn ba chữ. Ô của ý chính thứ i phải chung ít nhất hai từ, và nhiều từ hơn ô đứng thứ i trong danh sách (ô đầu thường là ô nhắc lại, nên ý chính một phải chung với ô của mình nhiều từ hơn với ô nhắc lại). Biên tập ghi bảng "Ghép ý chính với ô Học" ở `_topic.md` và một dòng `>` ở mục Học mỗi bài; sửa câu ý chính, nhãn hay câu chính ô thì tính lại. Bảng "Ghép ý chính" lấy từ `validate --key-points`, không đếm tay. (SK-069 Quyết định 8; máy báo `key_point_picture` khi một ý không chung đủ hai từ với ô nào, `no_shared_words`, hay hai ý cùng nhắm một ô, `same_best_group`.) Biên tập không chạy lệnh thì nhờ phiên chính in bảng và dán đè bảng cũ.
5. **Không dùng nguồn rawpixel** (chặn máy đọc, không xác minh được trang gốc và giấy phép). Với mọi nguồn khác, mở trang gốc từng ảnh; ảnh cơ quan nhà nước Mỹ (NOAA, NASA, USGS, NPS) đọc dòng credit, loại ảnh credit người hay tổ chức bên ngoài trừ khi trang ghi phạm vi công cộng hay CC BY.
6. **Ảnh đủ lớn** (SK-067 mục E luật 1–2; lỗi ảnh sứa 227 điểm ảnh của SK-066). Ảnh nguồn và ảnh sau khi cắt đều có cạnh dài từ sáu trăm điểm ảnh trở lên (ngưỡng `MIN_EDGE` của `tools/content-cli/src/images/sources.ts`); không dùng ảnh nhỏ hơn. Ảnh Commons rộng từ chín trăm sáu mươi mốt tới một nghìn hai trăm tám mươi điểm ảnh nay được tải bản rộng chín trăm sáu mươi; vì vậy ảnh dùng ở ô Học, hay dùng từ ba chỗ trở lên trong một bài, chọn ảnh nguồn rộng hơn một nghìn hai trăm tám mươi điểm ảnh, hoặc chấp nhận bản chín trăm sáu mươi. Không dùng một ảnh nhỏ cho nhiều chỗ.
7. **Một ảnh, một vai trong câu hỏi; hai đáp án đúng không giống nhau** (SK-067 mục E luật 3–4; lỗi câu q3 bài 5 của SK-066). Một ảnh dùng tối đa ba chỗ trong một bài (ô Học, món Chơi, hình câu hỏi, lựa chọn, thẻ, từ vựng đều tính là một chỗ). Một ảnh không vừa là lựa chọn của câu này vừa là thẻ (thẻ từ, thẻ xếp thứ tự) của câu khác trong cùng một bài. Hai đáp án đúng của một câu không được trông giống nhau (màu, nền, bố cục), để bé phải hiểu mới chọn được; `alt` của các lựa chọn đúng không chung một chữ gọi tên đáp án. Biên tập ghi bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ của bài.
8. **Cặp ảnh so sánh cùng cảnh** (SK-067 mục E luật 5; lỗi cặp ảnh triều Hopewell Rocks của SK-066). Cặp hay chuỗi ảnh so sánh trước và sau (băng trước và sau khi tan, đĩa nước nắng và râm, mặt hồ mùa hè và mùa đông, triều lên và triều xuống) phải cùng cảnh, cùng góc, cùng mùa, cùng ánh sáng, chỉ khác đúng điều được so. Không có ảnh thật như vậy với giấy phép nhận được thì dùng chuỗi khung giấy cắt style E (hai tới bốn khung cùng cảnh), không ghép hai ảnh khác nơi.
9. **Không bàn tay, không người làm chủ thể; không vật có nhãn, chữ** (SK-068 mục E luật 7–8; lỗi ảnh diều có bạn nhỏ, bàn tay cầm đất, chai có nhãn "SALU…" của SK-067). Không ảnh nào có bàn tay hay người làm chủ thể, kể cả chụp từ sau lưng, kể cả bàn tay cầm vật. Ảnh "nắm đất", "nắm cát", "cốc nước trên tay" thay bằng cảnh tự nhiên hay hình giấy cắt. Không vật có nhãn, chữ dù nhỏ hay ở mép ảnh: chai, cốc, biển báo, tên thuyền, cột mốc, bảng tên thác, chữ khắc trên đá. Không cắt bỏ được thì đổi ảnh hoặc vẽ giấy cắt. Brief ghi rõ "không người làm chủ thể, không tay, không chữ, không nhãn". **Ngoại lệ duy nhất:** hình giấy cắt của ô "Cùng người lớn" (ô an toàn, G3) được vẽ một người lớn và một bạn nhỏ làm chủ thể, đúng brief: vẽ từ phía sau, không nét mặt, đứng trên lối đi xa mép nước; không lội, bơi, trèo, đứng mép thác, mép hồ (SK-068 tester vòng 2 góp ý 6). Ảnh chụp ở bài có ô này vẫn theo luật trên, không có người tí hon giữa cảnh.
    - **Ngoại lệ chủ đề cơ thể người** (PM chốt 27/11, bản rà template câu 2; SK-075 mục B5). Áp cho Explorer #6 *Cơ thể của em*, Discoverer #3 *Hô hấp*, Discoverer #4 *Não bộ và giác quan*:
      - bộ phận cơ thể (tay, chân, mũi, tai, mắt, lưỡi, da) được làm chủ thể khi đó là điều bài dạy;
      - không thấy mặt người nhận ra được, nhất là trẻ em;
      - không chữ, nhãn; không vết thương, bệnh;
      - luật 10 (đúng khoa học) vẫn áp.
10. **Ảnh đúng khoa học, không chỉ đúng hình** (SK-068 mục E luật 9; lỗi bọt khí, thác "đóng băng" mà nước vẫn chảy, suối nóng chín mươi ba độ C dùng cho "nước sôi" của SK-067). Ảnh phải đúng điều câu chữ nói, không chỉ trông giống. Ví dụ: "mạch nước" là nước tự trồi lên, không ống, vòi, máng; "châu thổ" là châu thổ thật nhiều nhánh, không phải cửa sông thường; "hồ miệng núi lửa" đúng là miệng núi lửa; "nguồn sông" là suối đầu nguồn, không phải khúc sông giữa đồng; "mưa" thấy rõ hạt hay màn mưa; con vật đúng loài, đúng giai đoạn (ấu trùng chuồn chuồn không nhầm phù du, cà cuống). Brief ghi điều ảnh phải đúng; ảnh nào designer không chắc thì ghi "chưa chắc đúng khoa học" vào ticket để tester đối chiếu.
11. **Ảnh mượn xem lại như ảnh mới; một ảnh không hiện quá số lần cho phép trong một lượt** (SK-068 mục E luật 10–11; lỗi chim cánh cụt có ba du khách, mưa có nhà gỗ làm chủ thể, `q3_sand`/`q6` bài 1, `q2_condense`/`q6` bài 6 của SK-067; ngưỡng theo nhóm tuổi: SK-069 Quyết định 9, 27/11).
    - Ảnh mượn từ chủ đề khác ("Dùng lại hình … ở bài …"): designer mở lại trang gốc và file, phóng to, xét đủ luật như ảnh mới. Lỗi ở ảnh mượn: làm mục riêng trong chủ đề đang soạn, không sửa file chủ đề khác, ghi vào ticket cho PM.
    - **Lượt** là Khởi động cộng Quiz của một bài (tối đa chín câu). Tính mọi chỗ app hiện: hình câu `true_false` (app hiện hình này), lựa chọn, thẻ từ, thẻ xếp thứ tự. Hình câu hỏi app ẩn (mọi lựa chọn có hình) không tính.
    - **Discoverer, Scientist:** một ảnh hiện một lần trong lượt.
    - **Explorer:** một ảnh hiện tối đa hai lần trong lượt, ở hai câu hỏi hai điều khác nhau. Lần sau không được để bé trả lời bằng cách nhớ đáp án câu trước (ví dụ: lần đầu là đáp án "con nào biết bay", lần sau lại là đáp án "con nào có cánh" thì không đạt). Máy chỉ báo khi hiện từ ba lần (`twice_in_run`); điều "hai điều khác nhau" biên tập kiểm bằng mắt.
    - **Mọi nhóm tuổi:** một ảnh không vừa là lựa chọn của câu này vừa là thẻ (thẻ từ, thẻ xếp thứ tự) của câu khác (luật 7), kể cả ở Explorer khi chỉ hiện hai lần. Máy báo `option_and_card`.
    - Hai ô Học của hai bài không chung một ảnh và một `alt`. Một ảnh không làm hình cho hai từ vựng khác nghĩa.
    - Biên tập ghi bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ (luật 7) và kiểm luôn luật này.
12. **`alt` khớp ảnh thật sau khi chọn** (SK-068 mục E luật 12; lỗi "green hills" cho cánh đồng phẳng, "icy land" cho bãi sỏi của SK-067). Ghi chú designer ở ticket có cột "câu tả ảnh thật" (EN · VI) cho **mọi** ảnh lệch brief, kể cả lệch nhỏ. Biên tập sửa `alt` và brief theo cột này (ở chỗ gốc và mọi chỗ "Dùng lại hình") trước tester vòng 2.

**Quiz (syllabus-progression mục 7; luật theo nhóm tuổi: SK-026)**

> Trạng thái phần sửa 1/11/2026: **nháp do AI soạn (content-editor), chưa duyệt** · Ticket: SK-026. Phần nháp gồm hai dòng gắn *(nháp AI)* ngay dưới đây, mục "Luật soạn câu Explorer", "Bảng luật theo nhóm tuổi" và dòng "Máy kiểm". Người duyệt xoá nhãn nháp sau khi duyệt.

- Đúng 6 câu, xếp dễ → khó. Câu 1 luôn DOK 1.
- DOK 1: nhớ lại. DOK 2: so sánh, phân loại, áp dụng vào tình huống quen. DOK 3: suy luận bằng bằng chứng, tình huống mới, bắt lỗi một lời nói.
- Câu bắt misconception ghi `misconception: <key>`; key lấy từ `_topic.md`. Số câu như vậy theo nhóm tuổi ở bảng dưới. *(nháp AI)*
- Format được dùng, số lựa chọn, chỗ bắt buộc có hình, phân bổ DOK, số format khác nhau và số từ mỗi câu: theo "Bảng luật theo nhóm tuổi" dưới đây. Nhóm tuổi lấy theo `age_group` trong `_topic.md` của chủ đề. *(nháp AI)*
- Câu nào cũng đủ `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, cả EN và VI. Gợi ý dẫn đường, không nói thẳng đáp án.
- **Discoverer, Scientist:** câu 6 có lời Na (`speaker: na`): `instruction` là "Challenge: check Na's idea" · "Thử thách: kiểm tra ý của Na"; `labels` là "Yes" · "Na đúng" và "No" · "Na chưa đúng". Nhãn trung tính vì Na có lúc nói đúng; không dùng "spot the mistake", vì nhãn đó báo trước Na sai.
- **Explorer không có lời Na** (0/64 bài, đúng thiết kế): câu 6 là câu misconception bằng hình (bảng luật theo nhóm tuổi), không `speaker`, không `statement`, không `instruction` "Challenge: check Na's idea".
- Khởi động 2–3 câu; câu nào cũng có `recall_from`.

**Phản hồi sau mỗi lần chọn (SK-044)** *(nháp AI, 13/11)*

Duy 13/11: chọn sai thì bé được giải thích để chọn lại; chọn đúng thì bé nghe thêm một ý để hiểu rõ. Cách app dùng bốn loại chữ (SK-044, mục Quyết định):
- **Chọn sai, còn lượt:** app đọc `feedback` của lựa chọn vừa chọn, rồi đọc `hint`. Lựa chọn không có `feedback` thì chỉ đọc `hint`.
- **Chọn sai, hết lượt:** app đọc `explanation_wrong`.
- **Chọn đúng:** app luôn đọc `explanation_correct`.

Bốn trường:
- **`feedback`** (mới, tuỳ chọn nhưng nên có): một câu cho **mỗi lựa chọn sai**, nói vì sao lựa chọn đó chưa đúng. Viết dưới khối `#### option` (cả `#### bank` của `fill_blank_bank`), hai dòng `feedback.en:` / `feedback.vi:`. Lựa chọn đúng không có `feedback`.
  - Câu `true_false`: viết ở cấp câu, cho phía bé chọn nhầm: câu đáp án Đúng viết `feedback_false.en/.vi` (bé chạm "Sai"); câu đáp án Sai viết `feedback_true.en/.vi` (bé chạm "Đúng"). Tên trường tạm, dev chốt ở SK-044.
  - `order_sequence`: chưa có `feedback` (chấm cả chuỗi); dùng `hint`.
  - Nói về **lựa chọn bé vừa chọn**, không nói đáp án đúng là gì, không gọi tên đáp án, không tả dấu hiệu chỉ đáp án mới có theo cách thay cho việc nghĩ.
  - Không chê, không nói "sai", "không đúng", "nhầm rồi"; không "Oops". Mở đầu bằng chính vật đó: "A bat has fur, not feathers." · "Con dơi có lông, không có lông vũ."
- **`hint`**: cách nghĩ để chọn lại (nhìn vào đâu, nhớ ô Học nào, so cái gì). Không nói đáp án, không đọc lại các lựa chọn. Vì app đọc `hint` ngay sau `feedback`, hai câu không lặp ý.
- **`explanation_correct`**: không chỉ "Yes!" · "Đúng rồi!"; luôn nói **vì sao** đúng (K13: có một lý do "because / so · vì / nên", hoặc dùng lại một so sánh của bài; không chép nguyên câu hỏi hay câu của đoạn đọc); điều bé chưa biết chỉ thêm khi lý do đã rõ (SK-125/SK-126, 07/12). Câu `true_false` đáp án Sai: không mở đầu bằng "Yes!".
- **`explanation_wrong`**: nói tên đáp án và một lý do ngắn ("The answer is the hen. It has feathers.").

Theo nhóm tuổi:

| | Explorer 5–7 | Discoverer 7–9 | Scientist 9–11 |
| --- | --- | --- | --- |
| `feedback` | Một câu, tối đa 8 từ EN. Nói điều **nhìn thấy được** trong hình hoặc điều bé đã học bằng hình ("A crab has a hard shell." · "Con cua có vỏ cứng."). Giọng ấm. | Một đến hai câu, mỗi câu tối đa 10 từ. Nêu lý do. Không lộ đáp án. | Một đến hai câu, mỗi câu tối đa 15 từ (soạn nhắm 12). Lời thường trước, thuật ngữ đã học sau (K3; SK-125/SK-126, 07/12). |
| `hint` | Một câu, tối đa 8 từ; chỉ vào điều nhìn thấy, hoặc nhắc tên ô Học khi điều cần biết không nhìn thấy được (main session chốt 12/11). Được nhắc dấu hiệu của câu chính, không chép nguyên câu; không câu hỏi chép lại `prompt` (SK-161, T3; K12). | Một câu, tối đa 10 từ; chỉ chỗ cần nhớ hoặc cách nghĩ. | Một câu; có thể hỏi ngược để bé tự suy. |
| `explanation_correct` | "Yes!" cộng một câu ý thêm, mỗi câu tối đa 8 từ. "Yes!", "This is true/false." không tính vào tám từ; lý do được là dấu hiệu thấy được; `true_false`: "This is true/false." + một câu lý do; `order_sequence`: "The order is …" + một câu quan hệ (SK-161, T4; K13). | Một đến hai câu, tối đa 10 từ mỗi câu. | Một đến hai câu. |
| `explanation_wrong` | "The answer is …" cộng một câu lý do, mỗi câu tối đa 8 từ. | Như Explorer, tối đa 10 từ mỗi câu. | Như Discoverer, tối đa 15 từ. |

Ví dụ Explorer, câu "Which one is a bird?" (dơi, chuồn chuồn, chim cánh cụt; đáp án chim cánh cụt):
- `feedback` của dơi: "A bat has fur, not feathers." · "Con dơi có lông, không có lông vũ."
- `feedback` của chuồn chuồn: "A dragonfly has thin wings, no feathers." · "Chuồn chuồn có cánh mỏng, không có lông vũ."
- `hint`: "Look for feathers and a beak." · "Em tìm con có lông vũ và có mỏ nhé."
- `explanation_correct`: "Yes! A penguin is a bird. It swims." · "Đúng rồi! Chim cánh cụt là chim. Nó bơi, không bay."

**Thứ tự trên màn, câu nhiều đáp án, câu Từ mới, gợi ý (SK-047)** *(nháp AI, 15/11)*

Áp cho mọi nhóm tuổi, cả Khởi động và Quiz.

- **App xáo thứ tự.** Lựa chọn của `single_choice`, `multi_choice`, thẻ trong kho `fill_blank_bank` và thẻ `order_sequence` được xáo mỗi lần hiện câu; iPhone và iPad còn xếp thẻ khác nhau. Vì vậy:
  - Biên tập không cân vị trí đáp án đúng nữa. Các bảng và dòng "Vị trí đáp án đúng" trong `_topic.md` và Ghi chú cho dev hết hiệu lực 15/11.
  - `hint`, `feedback`, `explanation_correct`, `explanation_wrong` không nhắc vị trí thẻ trên màn: không "the first card", "the one on the left", "the last picture", "thẻ đầu", "hình bên trái", "thẻ cuối". Gọi vật bằng tên hoặc bằng điều nhìn thấy.
  - Nhãn lựa chọn tự đứng được, không dựa vào thẻ đứng cạnh: không "both of these", "all of the above", "the one above", "cả hai cái trên".
  - Được tả vị trí **bên trong một hình** ("cột bên trái" của một biểu đồ vẽ sẵn), vì hình không bị xáo. Cột `picture_bar_chart` giữ thứ tự `#### bar` và luôn hiện tên dưới cột.
  - `prompt` tránh kể các lựa chọn theo một thứ tự (bé dễ chọn theo chỗ thẻ trùng thứ tự vừa nghe).
- **`multi_choice`.** Bài mới và mọi bài Scientist dùng chung `instruction` "Pick the right answer or answers." · "Chọn đáp án đúng, có thể hơn một.", kể cả câu chỉ có một đáp án đúng (SK-192: lời cũ "Pick all the right answers." báo trước là có nhiều đáp án đúng). Bài Discoverer và Explorer đã soạn còn lời cũ, đổi ở lượt sửa quiz của nhóm đó. Trong một chủ đề, không số đáp án đúng nào (một, hai, ba) chiếm quá một nửa số câu `multi_choice`; chủ đề có từ hai câu trở lên thì nên có câu một đáp án đúng và câu ba đáp án đúng. Đổi số đáp án thì sửa lời giải thích có chữ "both" · "cả hai". Máy kiểm: `multi_choice_correct_spread`.
- **Câu Từ mới (`fill_blank_bank` ở Quiz).** Ô trống là một từ `tier: core` của chính bài, tức một từ có trong `word_list.term_keys` (dạng số nhiều thêm "-s" vẫn tính). Kho ba đến bốn thẻ cùng loại từ (cùng là danh từ chỉ vật, cùng số ít hay số nhiều); thẻ nào cũng có hình; thẻ sai có `feedback`. Câu không chứa gốc từ của đáp án. Muốn dùng một từ `extra` thì nâng từ đó lên `tier: core` và thêm vào `term_keys`, giữ ngân sách từ core của nhóm tuổi (Discoverer ba đến bốn từ). Máy kiểm: `vocab_item_uses_lesson_word`.
- **`hint` hiện trước khi bé trả lời** (nút gợi ý; câu `true_false` chỉ có một lượt), nên `hint` không được gần như nói đáp án:
  - không trỏ tới một thẻ, ô Học hay vật mà tên hoặc câu của nó chính là phán quyết;
  - không hỏi một câu có hay không, hay một câu hỏi thẳng, mà câu trả lời quyết định đáp án;
  - trỏ tới bằng chứng, một cảnh quen, hoặc cách nghĩ.
  - Không đạt, cho câu Na "Dust is too tiny to hurt your lungs.": "Remember the Tiny dust card." (tên ô đã nói bụi nhỏ vẫn hại). Đạt: "Think of a sunbeam shining into a dark room." · "Em nghĩ tới tia nắng chiếu vào phòng tối nhé."
- **Thẻ ôn "Ý sai → Ý đúng".** Cuối bài, app hiện lại câu bé làm sai: chữ của câu (`statement` hoặc `prompt`) rồi `explanation_correct`. Vì vậy `explanation_correct` của câu 6 lời Na và của mọi câu `true_false` đáp án Sai phải đứng một mình: một câu nói ý đúng, đủ nghĩa khi đọc tách khỏi câu hỏi. Không "Yes!" · "Đúng rồi!", không "Na is not right." · "Na chưa đúng", không "This is false." · "Câu này sai". Đạt (câu Na "Eating only water spinach is enough."): "One food alone cannot give every nutrient we need." · "Một món thôi không cho đủ mọi chất cơ thể cần."

**Luật soạn câu Explorer** *(nháp AI)*

Bé 5–7 tuổi phần lớn chưa đọc được, nên phải làm trọn Khởi động và Quiz chỉ bằng nghe và nhìn (SK-026, quyết định D2 và D4). Ở Explorer:
- app tự đọc câu hỏi khi mở câu;
- bé chạm một thẻ hình là trả lời luôn, không có nút "Kiểm tra";
- app không đọc tên các lựa chọn trước khi bé chọn; chạm xong mới đọc tên hình vừa chọn, rồi phản hồi;
- sai thì app tự đọc gợi ý; xong câu thì tự đọc giải thích.

Bảy luật dưới đây áp cho mọi câu Explorer, ở cả Khởi động và Quiz. Mỗi luật ghi ai kiểm: máy (`validate`, `build`) hay người duyệt. Ví dụ lấy từ chủ đề Explorer số 1 "Gọi tên và nhóm động vật", chỉ để minh hoạ luật, không phải câu của bài.

1. **Nghe và nhìn là đủ.** Chỉ nghe câu hỏi (`prompt`, `instruction`) và nhìn hình là chọn được đáp án. Không hỏi về tên, chữ cái hay cách viết của lựa chọn.
   - Kiểm (người duyệt): che hết chữ trên màn, kể cả phụ đề; đọc to `prompt.en`, nhìn các hình. Vẫn chọn đúng được thì đạt.
   - Đạt: `prompt.en: Which animal can fly?` · `prompt.vi: Con nào biết bay?` · ba thẻ hình: chim sẻ, con trâu, cá rô đồng.
   - Không đạt: `prompt.en: Which animal's name starts with "d"?` · ba thẻ hình: con vịt, con mèo, con trâu. Bé phải biết tên tiếng Anh và chữ cái, mà app chỉ đọc tên sau khi bé đã chọn.
2. **Lựa chọn nhận ra được chỉ bằng hình.** Mỗi lựa chọn và mỗi thẻ sắp thứ tự là hình của một vật cụ thể, vẽ được: một con vật, một bộ phận, một thức ăn. Mỗi hình một vật, nền đơn giản. Không lấy tên nhóm hay ý trừu tượng làm lựa chọn.
   - Kiểm: máy báo `age_image_required` khi lựa chọn hay thẻ thiếu `image`; người duyệt đọc `image.brief`, mỗi hình đúng một vật.
   - Đạt: `prompt.en: What does a buffalo eat?` · `prompt.vi: Con trâu ăn gì?` · ba thẻ hình: bó cỏ, con cá, miếng thịt.
   - Không đạt: `prompt.en: Which group is a hen in?` · ba lựa chọn "bird", "fish", "mammal". Tên nhóm không vẽ được thành một vật; bé phải đọc chữ hoặc nghe tên lựa chọn.
3. **Câu hỏi ngắn, để đọc to.** `prompt.en` tối đa 8 từ mỗi câu: một câu hỏi, một ý, vào thẳng câu hỏi. Cả màn (`prompt`, `instruction`, `statement` nếu có) tối đa 15 từ tiếng Anh. `prompt` tối đa hai câu: một dữ kiện và một câu hỏi (SK-161, T5; K6). `prompt.vi` cũng ngắn, vì app đọc cả hai.
   - Kiểm: máy cảnh báo `age_words_en` khi một câu tiếng Anh quá 8 từ; người duyệt đếm số từ cả màn.
   - Đạt: `prompt.en: Which animal lives in water?` (5 từ) · `prompt.vi: Con nào sống dưới nước?`
   - Không đạt: `prompt.en: Look at all these animals and tap the one that lives in water.` (13 từ, hai việc trong một câu).
4. **Chữ chỉ ở câu hỏi và lời linh vật.** Thẻ lựa chọn, thẻ sắp thứ tự và hình không có chữ. Vẫn viết đủ `label.en` và `label.vi` cho mọi lựa chọn và mọi thẻ: đó là tên app đọc sau khi bé chọn, và là nhãn VoiceOver. `label` là tên ngắn của đúng vật trong hình, không phải lời dặn. `image.brief` ghi rõ "không có chữ".
   - Kiểm: người duyệt đọc `image.brief` và `label` (schema đã bắt buộc có `label`).
   - Đạt: `label.en: duck` · `label.vi: con vịt` · `image.brief: [ảnh] Một con vịt cỏ đứng trên bờ ao, nền đơn giản, không có chữ. Từ khoá tìm ảnh (EN): duck standing pond bank`.
   - Không đạt: `image.brief: Con vịt trên bờ ao, mũi tên chỉ vào cánh kèm chữ "wing · cánh"`. Từ 10/11 (Duy chốt) không nhóm tuổi nào ghi nhãn chữ trong hình; trước đây bài Discoverer được ghi (bài 1, câu w2).
5. **Đúng/Sai bằng biểu tượng.** Ở Explorer, app hiện hai thẻ biểu tượng, không có chữ Đúng/Sai. Vì vậy câu `true_false` luôn có `image` của cả câu, vẽ đúng vật được nói tới. `prompt` là một câu khẳng định ngắn về vật đó. Không dùng câu phủ định ("not", "không"): bé phải nghe kịp thêm chữ "không", và khi đáp án là Sai thì thành phủ định hai lần. Phạm vi phủ định (SK-161, T5; K11): cấm ở `prompt`, `statement`, `instruction` và nhãn lựa chọn, trừ cụm là nhãn nhóm Học hay giỏ Chơi của bài (ghi `> K11:`); `feedback` và giải thích kiểu "X, not Y" được. Để trống `labels.*` *(đề xuất, chờ PM chốt)*, vì Explorer không hiện nhãn chữ.
   - Kiểm: máy báo `age_image_required` khi câu thiếu `image`; người duyệt kiểm câu phủ định và `labels`.
   - Đạt: `image.brief: [ảnh] Một con dơi đang bay lúc chập tối, nền trời đơn giản, không có chữ. Từ khoá tìm ảnh (EN): bat flying dusk sky` · `prompt.en: A bat is a bird.` · `prompt.vi: Con dơi là một loài chim.` · `answer: false`. Câu này cũng hợp làm câu misconception ở câu 6.
   - Không đạt: không có `image` · `prompt.en: A bat is not a bird.` · `answer: true`.
6. **Gợi ý và giải thích viết để app tự đọc.** App tự đọc `hint` khi bé chọn sai, và đọc `explanation_correct` hoặc `explanation_wrong` khi xong câu. Mỗi câu tối đa 8 từ, như câu hỏi. `hint` chỉ vào một điều nhìn thấy trong hình, không nói thẳng đáp án. Không nhắc tới chữ trên màn hay vị trí thẻ ("the second card", "the top one"), vì iPhone xếp thẻ dọc còn iPad xếp một hàng (từ 15/11 luật này áp cho mọi nhóm tuổi và app còn xáo thẻ, xem mục SK-047 ở trên). `explanation_wrong` nói tên đáp án, vì app làm sáng thẻ đúng cùng lúc. Bản tiếng Việt viết để nghe: số bằng chữ, không ký hiệu, không viết tắt.
   - Kiểm: máy cảnh báo `age_words_en`; người duyệt đọc to từng câu.
   - Đạt, cho câu `Which one is a bird?` (ba thẻ: con gà mái, con mèo, cá rô đồng): `hint.en: Look for feathers and a beak.` · `hint.vi: Em tìm con có lông vũ và có mỏ nhé.` · `explanation_wrong.en: The answer is the hen. It has feathers.` · `explanation_wrong.vi: Đáp án là con gà. Gà có lông vũ.`
   - Không đạt: `hint.en: Read the words under the pictures.` · `explanation_wrong.en: Oops! Try the second card next time.`
7. **Không cần đọc nhãn mới phân biệt được.** Các lựa chọn trong một câu phải khác nhau rõ bằng mắt: khác hình dáng, khác nhóm. Không đặt hai hình gần giống nhau mà chỉ có tên là khác. Hỏi điều bé nhìn ra được (bộ phận, chỗ sống, thức ăn), không hỏi tên riêng của những loài trông giống nhau.
   - Kiểm (người duyệt): đặt các `image.brief` cạnh nhau, che `label`: vẫn chỉ ra được thẻ nào là vật nào.
   - Đạt: `prompt.en: Which one is a fish?` · `prompt.vi: Con nào là cá?` · ba thẻ hình: cá rô đồng, ếch đồng, con vịt.
   - Không đạt: `prompt.en: Which one is a carp?` · ba thẻ hình: cá chép, cá rô phi, cá trắm. Ba con cá trông gần giống nhau; chỉ đọc nhãn mới biết thẻ nào là cá chép.

**Câu "Bé có biết?" (`fact`) ở Học Explorer (SK-070)** *(nháp AI, 25/11)*

Duy 25/11: màn Học "thêm hook hay là fact gì đó phù hợp lứa tuổi", và bé phải nghe hết mỗi trang mới bấm sang trang sau. Mỗi `#### group` của block `explore_groups` có thể có một câu `fact`: hai dòng `fact.en:` / `fact.vi:` đặt **ngay sau `sentence.vi`**, rồi một dòng `> [CẦN KIỂM]` có link nguồn. Trường không bắt buộc, nhưng làm theo lô thì mọi ô của bài đều có. Tên `fact` giống `fact.*` của thẻ thưởng; hai trường ở hai chỗ khác nhau (`groups[].fact`, `reward.collectible.fact`) nên không lẫn.

App làm gì với `fact` (Explorer):
- In ra (theo chế độ ngôn ngữ, như câu chính) và đọc lên. Nhãn "Bé có biết?" · "Did you know?" là chữ giao diện, không đọc, không viết vào bài.
- Ô có `fact`: app đọc tên ô, câu chính, rồi `fact`. **`examples` không đọc nữa** (vẫn giữ trong dữ liệu, không in ra). Ô chưa có `fact` đọc như cũ: tên, câu chính, `examples`.
- Nút sang trang chỉ mở khi lượt đọc của trang chạy hết, nên trang dài là bé phải chờ.
- Discoverer, Scientist chưa dùng `fact` ở Học (máy cảnh báo nếu có).

Luật viết:
1. **Một câu.** EN tối đa `max_words_en` của nhóm tuổi (Explorer tám từ, đếm như câu chính), thì hiện tại, từ quen (Starters/Movers cộng từ của chính bài). VI viết tự nhiên để nghe, không cần dịch sát, nhưng **cùng nội dung với EN**: không thêm ý EN không có, không bỏ ý EN có (bé ở chế độ "English" chỉ nghe EN, ở "Tiếng Việt" chỉ nghe VI; câu hỏi cần ý nào thì cả hai thứ tiếng phải có). EN không đủ chỗ cho một ý thì bỏ ý đó ở cả hai (tester SK-070, 25/11).
2. **Gây tò mò.** Một điều bất ngờ, hay một việc con vật làm được, gắn với vật trên trang ("Walruses use their tusks to climb onto ice."). Số đo thì so với vật bé quen (bàn tay em, một chiếc ô tô, quả chuối, áo khoác mùa đông, hộp cơm), không đơn vị lạ (tấn, ki-lô-mét). Tối đa một con số, số đó không quá mười. Không thêm khái niệm mới phải giải thích.
3. **Đúng khoa học.** Mỗi câu có một dòng `> [CẦN KIỂM] <điều cần kiểm>. Nguồn: <tổ chức>, "<tên trang>", <link> (trang nói gì, một câu ngắn)` với link nguồn mở (NOAA, NASA, USGS, USFWS, NPS, NSIDC, Smithsonian, National Geographic, San Diego Zoo, cơ quan Nam Cực Úc, Woods Hole…). Không chắc loài trong ảnh thì viết "some" · "có loài". Thêm từ SK-070 (tester 25/11):
   - Link phải mở được và **trang phải nói đúng ý của câu**, không chỉ nói về con vật đó. Ghi "đã mở <ngày>" khi chính mình đã mở; chưa mở được thì ghi rõ "chưa mở", để tester mở.
   - Britannica, WWF, ocean.si.edu, fws.gov hay chặn máy (403): dùng được làm nguồn phụ, nhưng phải có thêm một nguồn mở được.
   - Nguồn chỉ đỡ một phần (ý suy ra, trang nói loài khác cùng nhóm, trang không phải cơ quan khoa học) thì ghi "**Nguồn đỡ một phần:** …" và nói phần nào là suy ra, để người duyệt chuyên môn xem.
4. **Không lặp.** Không trùng `sentence`, ý chính, `fact` của thẻ thưởng trong bài (để không làm mất bất ngờ của thẻ), không chép lại `examples`. Hai ngoại lệ:
   - ý bé cần cho Khởi động, Chơi, Quiz (kể cả bài sau) mà trước chỉ nằm trong `examples`, theo luật 6; khi đó ghi một dòng `>` nói `fact` mang ý của ví dụ nào và câu nào cần;
   - ý chính mà ở Học trước chỉ nằm trong `examples` (ý chính chỉ đọc ở Tổng kết, sau Quiz), và câu chính của ô không thêm được (đã đủ tám từ, hay phải giữ cho câu hỏi khác). Khi đó `fact` được mang ý chính đó, nói cụ thể hơn (một con vật, một việc), không chép chữ của ý chính; ghi một dòng `> **Ngoại lệ ghi ở TEMPLATE**` nói ý chính nào và vì sao không đổi được. Ví dụ: bài *Sa mạc* (`noi-song-tren-trai-dat/07`) ô "Sahara" ("At night, the sand can get cold." ≈ ý chính hai) và ô "Fennec fox" ("It sleeps under the sand all day." ≈ ý chính ba) (tester SK-070 Nên sửa 2, 25/11). Đổi sang ý khác thì bé không nghe ý chính trước Tổng kết.
5. **An toàn, phù hợp tuổi, G1–G5.** Không bạo lực, máu, cảnh săn mồi chi tiết, cái chết. Không so con vật với người theo kiểu gây sợ ("to hơn bố em", "ăn được người"); so với em, với người lớn theo kiểu vui thì được ("It can be as tall as a grown-up.", thẻ sếu đầu đỏ). Không thảm hoạ, băng tan, biến đổi khí hậu, "sắp tuyệt chủng". Ví dụ chung của thế giới, không xoay quanh Việt Nam. Lời dặn an toàn bắt buộc của chủ đề (ví dụ ếch độc: chỉ nhìn, không chạm) trước nằm ở `examples` thì đưa vào `fact`.
6. **Bảng hệ quả.** Thêm `fact` thì `examples` thôi được đọc. Trước khi giao, rà mọi câu Khởi động, Chơi (món, nhóm, lời nhắn), Quiz, kể cả của các bài sau trong chủ đề và câu Khởi động của chủ đề sau, tìm ý chỉ có ở `examples`. Mỗi ý đó chuyển vào `fact`, vào câu chính (sửa câu chính thì tính lại ghép ý chính, luật 4 đoạn **Khung ảnh**), hoặc ghi rõ ý đã có ở chỗ khác bé nghe, thấy được (ảnh, món Chơi, lời nhắn). Ghi bảng (bài, ô, ý, câu cần, cách xử lý) vào ticket; sửa dòng `>` nhắc "ví dụ …" ở câu hỏi trong bài.
7. **Không trái ảnh.** Không cần ảnh mới. Câu nói điều nhìn thấy được thì phải khớp ảnh đang có; câu nói điều ảnh không thấy (ban đêm, dưới nước) thì ghi một dòng `>`.
8. **Thời lượng.** Giọng đầu của trang (EN ở "Cả hai" và "English", VI ở "Tiếng Việt"), gồm tên ô, câu chính, `fact`, nên tối đa mười hai giây. Ước lượng khi soạn: EN khoảng 0,4 giây mỗi từ, VI khoảng 0,27 giây mỗi âm tiết, cộng 0,4 giây nghỉ mỗi đoạn; số thật đo từ clip sau `tts`. Trang dài hơn thì rút câu. Chữ EN in trên trang (câu chính cộng `fact`, không tính tên ô) giữ tối đa mười lăm từ, như ngân sách một màn của Explorer.

Máy kiểm (`validate`, `build`; SK-070 mục Dev): thiếu `fact.en` hoặc `fact.vi` là lỗi `schema`; khoá lạ (ví dụ `fact.source:`) là lỗi `md_unknown_field`; `fact.en` dài hơn `max_words_en` (đếm cả câu như `age_words_en`) là lỗi `fact_words_en`; `fact` (EN hoặc VI) trùng `sentence` của một ô trong bài là lỗi `fact_same_as_sentence`; trùng `fact` của thẻ thưởng trong bài là cảnh báo `fact_same_as_reward`; có `fact` ở bài không phải Explorer là cảnh báo `fact_not_explorer`. Máy không so với `examples`, ý chính, không kiểm nguồn, không kiểm thời lượng: người duyệt kiểm theo tám luật trên.

Đạt: ô "Walrus", câu chính "Thick fat keeps the walrus warm." · `fact.en: Walruses use their tusks to climb onto ice.` · `fact.vi: Hải mã dùng ngà để kéo mình leo lên băng.` · `> [CẦN KIỂM] … Nguồn (đã mở 25/11): Alaska Department of Fish and Game, "Walrus", https://www.adfg.alaska.gov/index.cfm?adfg=walrus.main (trang nói hải mã dùng ngà để kéo mình lên đá hoặc băng).`

Không đạt:
- `fact.en: A walrus is heavier than two cars.` (con số kèm so sánh khó hình dung, hai ý cân nặng).
- `fact.en: A walrus has two long tusks.` (chép ví dụ, không bất ngờ, không cần cho câu nào).
- `fact.en: Polar bears hunt and eat seals.` (cảnh săn mồi, lặp câu chính).

**Bảng luật theo nhóm tuổi** *(nháp AI)*

Số lấy từ SK-026, mục "Đặc tả theo nhóm tuổi", chỉ với 6 format hiện có. Cột "Khoá" là khoá trong `content/rules.json`, ở `<nhóm>.authoring`, theo hình dạng gợi ý trong SK-026; dev đổi tên khoá thì sửa cột này.

| Luật | Khoá | Explorer 5–7 | Discoverer 7–9 | Scientist 9–11 |
| --- | --- | --- | --- | --- |
| Format ở Khởi động | `warmup_formats` | `single_choice` (chọn hình), `true_false` (biểu tượng) | `single_choice`, `multi_choice`, `true_false`, `fill_blank_bank` | `single_choice`, `multi_choice`, `true_false`, `fill_blank_bank` |
| Format ở Quiz | `quiz_formats` | `single_choice` (chọn hình), `true_false` (biểu tượng), `order_sequence` (sắp hình).<br>Không dùng `multi_choice`, `fill_blank_bank`, `picture_bar_chart` | Cả 6: `single_choice`, `multi_choice`, `true_false`, `fill_blank_bank`, `order_sequence`, `picture_bar_chart` | Cả 6, như Discoverer |
| Số lựa chọn hoặc số thẻ | `option_count` | `single_choice`: 2–3 lựa chọn<br>`order_sequence`: 3 thẻ | `single_choice`: 3–4 lựa chọn<br>`picture_bar_chart`: 3–4 lựa chọn<br>`multi_choice`: tối đa 6 lựa chọn<br>`order_sequence`: 3–5 thẻ | `single_choice`: 4 lựa chọn<br>`multi_choice`: tối đa 6 lựa chọn<br>`order_sequence`: 3–6 thẻ<br>`picture_bar_chart`: 4 lựa chọn |
| Bắt buộc có hình | `image_required` | Mọi `#### option` của `single_choice`.<br>Mọi `#### item` của `order_sequence`.<br>Câu `true_false` có `image` của cả câu.<br>Cộng luật hình SK-033 (đoạn **Hình**) | Theo đoạn **Hình** (SK-033); `rules.json` để trống, máy cảnh báo khi dev bật luật SK-033 | Như Discoverer |
| DOK 1·2·3 trong 6 câu Quiz | `dok_mix` | 3·3·0 | 2·3·1 | 1·3·2 |
| DOK của câu 1 | `first_item_dok` | 1 | 1 | 1 |
| Số câu misconception | `misconception_items` | Đúng 1, đặt ở câu 6, bằng hình | Đúng 1 | 1–2 |
| Số format khác nhau trong 6 câu Quiz, tối thiểu | `min_formats` | 2 | 3 | 3 |
| Số từ EN tối đa mỗi câu | `max_words_en` | 8 | 10 | 15 (soạn nhắm 12) |

- Khoảng "2–3" tính cả hai đầu. "Đúng 1" là không hơn, không kém.
- Số lựa chọn và chỗ bắt buộc có hình áp cho cả Khởi động và Quiz. DOK, số câu misconception và số format chỉ tính 6 câu Quiz.
- `true_false` luôn có đúng 2 lựa chọn (schema), nên bảng không ghi số này.
- Người duyệt kiểm, máy chưa kiểm: câu misconception của Explorer đặt ở câu 6; số từ trên một màn (mục "Chữ cho trẻ" ở trên).
- Chưa có luật theo tuổi, chỉ có giới hạn của schema: số lựa chọn tối thiểu của `multi_choice` (schema: 2), số từ trong ngân hàng `fill_blank_bank`, số cột của `picture_bar_chart`.
- Hai ô của Scientist chốt theo đề xuất của content-editor (phiên chính, 1/11): `picture_bar_chart` 4 lựa chọn; số từ mỗi câu tối đa 15, soạn nhắm 12. Khớp `authoring` trong `content/rules.json`.
- Format của GĐ 2 (`sort_into_groups`, `fill_blank_free`, `evidence_choice`) chưa có trong schema nên chưa vào bảng.

**Máy kiểm (GĐ 0)** *(nháp AI)*: `content-cli validate` và `content-cli build` đọc `<nhóm>.authoring` trong `content/rules.json`, rồi kiểm bảng trên ở từng bài (`validate` đọc thẳng markdown, bước 3 ở trên; `build` đọc JSON), theo `age_group` của chủ đề. Lỗi báo theo mã `age_*` (bảng mã ở SK-026, mục "Phạm vi theo agent › GĐ 0 › dev"); có lỗi thì `build` dừng, không ra gói. `age_words_en` và `age_dok_order` chỉ là cảnh báo, không chặn `build`, nhưng biên tập vẫn sửa, trừ khi ghi lý do giữ lại bằng dòng `>`. `build` còn báo `format_not_rendered` khi bài dùng format mà bản app chưa hiện được: bản 0.1.0 chưa hiện `order_sequence` và `picture_bar_chart`. Bảy luật Explorer ở trên phần lớn do người duyệt kiểm; máy chỉ bắt thiếu hình, sai số lựa chọn, sai format và câu quá dài.

**[CẦN KIỂM]**
- Số liệu hay khẳng định khoa học chưa chắc: thêm dòng `> [CẦN KIỂM] <điều cần kiểm>` ngay dưới trường đó và chép sang ticket. Trường nằm trong frontmatter thì ghi dòng đó ở mục Ghi chú.
- Không bao giờ viết `[CẦN KIỂM]` trong giá trị (trẻ sẽ thấy). Bài còn `[CẦN KIỂM]` thì chưa phát hành.

**`ai_draft`**
- `true` khi AI viết bản nháp hoặc viết lại phần lớn bài.
- Chỉ Duy hoặc người duyệt chuyên môn đổi sang `false`, sau khi đã đọc duyệt cả bài.
- Biên tập tự viết từ đầu thì để `false`.

**Bài Scientist: Đọc, Thí nghiệm, Câu hỏi mở (SK-101)** *(nháp AI, 02/12; cú pháp theo "Hợp đồng markdown Scientist" của dev trong `docs/backlog/SK-101-scientist-lesson-format.md`, PM chốt D1–D7 và Q1–Q5)*

Bé 9–11 học một bài 10–12 phút: đọc một đoạn EN dài, làm một thí nghiệm nhỏ ở nhà cùng người lớn (tuỳ bài), trả lời một câu hỏi mở bằng cách nói to, không gõ chữ. Mọi luật chung ở trên (G1–G5, Hình, Khung ảnh, Quiz, Phản hồi, SK-047) vẫn áp; đoạn này chỉ ghi phần riêng.

*Cấu trúc bài.* Thứ tự mục trong file (máy kiểm thứ tự):

| Mục | Nội dung | Bắt buộc |
| --- | --- | --- |
| `## Tiêu đề`, `## Mục tiêu`, `## Ý chính` | như Discoverer | có |
| `## Khởi động` | 2–3 câu, DOK 1–2 (không DOK 3: `warmup.exclude_dok`), có `recall_from` | có |
| `## Đọc` | `### read` (`read_passage`), rồi `### new_words` (`word_list`, trang Từ vựng cuối Đọc) | có, đúng một `read_passage` |
| `## Chơi` | một `### arrange` (`arrange_board`; Scientist chỉ có dạng này, `play_types`) | như Discoverer: bỏ hẳn mục khi bài chưa có Chơi hợp |
| `## Thí nghiệm` | 0 hoặc 1 `### exp` (`home_experiment`) | tuỳ bài; không có thì bỏ hẳn tiêu đề |
| `## Quiz` | `q1`…`q6` | có, đúng sáu câu |
| `## Câu hỏi mở` | đúng một `### open` (`open_response`); app hiện như câu thứ bảy của Quiz | có |
| `## Từ vựng`, `## Thưởng`, Ghi chú | như Discoverer | có |

- `## Đọc` là tên Scientist của `## Học` (máy nhận cả hai, JSON vẫn là `learn[]`); Explorer, Discoverer giữ `## Học`.
- Trên app, header có năm ô: Khởi động · Đọc · Chơi · Thí nghiệm · Quiz (bài không thí nghiệm bốn ô). Từ vựng là trang cuối của Đọc; câu hỏi mở là câu cuối của Quiz (D1).
- Chữ giao diện không viết trong bài: "Đoạn 2/4", "Dừng lại nghĩ", "Em làm cùng người lớn", "Làm sau", "Xem câu trả lời mẫu", "Em đã nghĩ tới ý nào?", "Did you know?", "Nói to câu trả lời của em cho người lớn nghe".

*Giới hạn chữ* (đếm từ EN; D3, `rules.json › scientist.authoring`; "lỗi" chặn `build`, "cảnh báo" biên tập vẫn sửa hoặc ghi lý do bằng dòng `>`):

| Chỗ | Giới hạn | Mức |
| --- | --- | --- |
| Mỗi câu EN ở mọi chỗ (câu hỏi, gợi ý, giải thích, `feedback`, đoạn đọc, bước) | 15 từ, soạn nhắm 12 | cảnh báo `age_words_en` |
| Đoạn đọc | 3–5 đoạn, tổng 150–250 từ; mỗi đoạn ≤ 55 từ (gần 250 thì phải năm đoạn) | lỗi |
| Ký tự mỗi đoạn đọc (bỏ `**`, `{key}`) | EN ≈ ≤ 260, VI ≈ ≤ 260 ký tự (SK-129: chiều cao chữ EN + VI ≤ 363 pt; EN ≤ 9 dòng và VI ≤ 6 dòng ở iPhone 16; chắc chắn khi EN ≤ 241 hoặc VI ≤ 254; SK-125/SK-126, 07/12) | cảnh báo `read_paragraph_chars` của máy ở en 270 / vi 265 (dev, SK-128); soạn nhắm 260 |
| `image.alt.en` mọi hình | ≤ 10 từ | cảnh báo `alt_words_en` |
| Câu Dừng lại nghĩ · lựa chọn | ≤ 15 từ · ≤ 6 từ, 2–3 lựa chọn | cảnh báo |
| `fact` trong đoạn đọc | tối đa một đoạn mỗi bài | cảnh báo |
| Mục tiêu thí nghiệm · bước (cộng cả `adult`) · giải thích | ≤ 12 · ≤ 22 · ≤ 45 từ | cảnh báo |
| Đồ dùng | 1–6 món, nên ≤ 4 | cảnh báo khi > 4 |
| Câu hỏi mở · câu trả lời mẫu | ≤ 15 · ≤ 40 từ | lỗi |
| Ý chấm của câu mở | 2–3 ý, mỗi ý ≤ 6 từ | cảnh báo |
| Từ mới `tier: core` | 3–5 mỗi bài, tổng từ vựng 4–8 (SK-125/SK-126, 07/12; trần thuật ngữ mới K14 ≤ 4 tính riêng) | |
| Số từ EN trên một màn Quiz | ≤ 40–50 | người duyệt |

Ghi số từ đếm tay vào dòng `>` của mỗi block (máy đếm lại). Dynamic Type lớn thì thẻ cuộn, không cắt chữ, nên không rút chữ chỉ vì cỡ chữ lớn.

**Số ký tự mỗi đoạn đọc** (designer đo 02/12 trên artboard iPhone 390 × 844, bật phụ đề VI, chữ Be Vietnam Pro): giới hạn 55 từ chưa đủ, đoạn tràn khung là do **số ký tự**. Giữ mỗi đoạn **EN khoảng ≤ 260 ký tự**, **VI khoảng ≤ 260 ký tự** (đếm cả dấu cách, bỏ dấu `**` và `{key}`). Mức này do SK-129 đo lại 07/12 (chiều cao chữ EN + VI ≤ 363 pt; EN ≤ 9 dòng và VI ≤ 6 dòng ở iPhone 16; chắc chắn khi EN ≤ 241 hoặc VI ≤ 254); thay mức 290 / 270 cũ (SK-125/SK-126, 07/12). Đoạn có `fact` vẫn theo mức này (iPhone mở `fact` bằng mẩu giấy riêng). Vượt mức thì app co ảnh đoạn (150 xuống tối thiểu 104), quá nữa thì thân thẻ cuộn: rút một mệnh đề phụ thay vì chia câu. Ghi số ký tự đoạn dài nhất vào dòng `>` dưới `## Đọc`. Bài mẫu: đoạn năm của `scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` rút từ 296 xuống khoảng 283 ký tự EN.

*Đọc (`read_passage`).*
- Mỗi đoạn một ý chính, đi từ cụ thể tới trừu tượng; đoạn đầu nhắc ngắn điều bé đã biết (bé có thể chưa học Discoverer, G5), các đoạn sau đào sâu "vì sao, như thế nào". Ý chính của bài phải nằm trong đoạn đọc (bé nghe ý chính ở Tổng kết, sau Quiz).
- Mỗi đoạn có hình (ảnh thật trước; sơ đồ thì giấy cắt style E) và phụ đề VI cùng nội dung, không thêm bớt ý (bé ở chế độ một thứ tiếng chỉ nghe một bản).
- **Từ in đậm** chỉ ở `text.en`: `**axis**` trỏ tới từ ở `## Từ vựng` có `term.en` trùng (nhận đuôi -s, -es, -ed, -ing); dạng khác hẳn thì ghi key ngay sau: `**tilted**{tilt}`. In đậm mỗi từ một lần, ở lần gặp đầu. Không in đậm trong `text.vi`. Mọi từ core phải được in đậm ở phần Đọc; từ `extra` in đậm khi có trong đoạn.
- **Dừng lại nghĩ** (0–1 mỗi bài, khuyến khích có): `stop.after` là số đoạn đứng trước (1 tới số đoạn trừ một), `stop.question.*`, 2–3 `#### think` có hình. Không `correct`, không `feedback`, không chấm (D6). Hỏi một dự đoán mà đoạn ngay sau trả lời ("Mặt Trời thấp thì đất ấm nhanh hay chậm?"), không hỏi lại điều vừa đọc. Hình lựa chọn tả kết quả, không vẽ sẵn gợi ý.
- **`fact`** ("Did you know?", tối đa một đoạn): luật như `fact` Explorer (mục A đoạn `fact`: gây tò mò, đúng khoa học, một dòng `> [CẦN KIỂM]` có nguồn, không trùng `fact` thẻ thưởng), nhưng câu theo giới hạn Scientist (mỗi câu ≤ 15 từ, tối đa hai câu).
- Dòng `>` dưới đoạn: `[CẦN KIỂM]` cho mọi số liệu, khẳng định khoa học chưa có nguồn đã mở; mỗi so sánh đời thường (K4) một dòng `> [CẦN KIỂM]` riêng.
- **Rubric K1–K16 ở Đọc** (SK-125/SK-126, 07/12; luật đầy đủ ở đoạn "Lời đọc theo rubric K1–K16" của mục A, trên): dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc` (K5); mỗi ý trừu tượng một so sánh (K4); mỗi đoạn ≤ 3 câu sự kiện mới và ≥ 1 câu đỡ (K15); câu đầu đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn.
- **Câu 13–15 từ ghi lý do (K6).** Soạn câu EN ≤ 12 từ; câu 13–15 từ chỉ giữ khi tách ra làm mất ý, và phải có dòng `>` **nằm trong khối `#### paragraph` đó** (ngay sau các dòng của đoạn) mà `content-cli` (SK-128) đọc được: trích **ít nhất ba từ liền nhau** của câu, hoặc ghi **số từ** (13, 14 hay 15), rồi lý do. Ví dụ kiểu trích: `> "squeeze together and give out light" giữ liền: tách ra thì bé quên vế đầu.` Ví dụ kiểu số từ: `> 14 từ: một chuỗi động tác, tách ra thì mất ý "vì sao sáng".` (số phải đúng với số từ thật của câu.) Câu 16 từ trở lên là lỗi, không ghi lý do để giữ.

*Thí nghiệm (`home_experiment`).*
- **Cả chủ đề:** ít nhất một bài, nhiều nhất một nửa số bài có thí nghiệm (cảnh báo `experiment_topic_count`). Biên tập ghi kế hoạch thí nghiệm của chủ đề ở `_topic.md`.
- Thí nghiệm mô hình hay đo đơn giản, làm trong 5–15 phút (`minutes`), nối thẳng một đoạn đọc và ít nhất một câu Quiz. Bé không phải làm thí nghiệm mới trả lời được Quiz (có nút "Làm sau").
- **Luật an toàn đồ dùng** (Q3, PM chốt 02/12):
  - Chỉ đồ nhà bếp, đồ học tập phổ biến; `material_id` lấy trong thư viện icon `rules.json › scientist.authoring.home_experiment.material_ids` (id lạ chỉ cảnh báo; cần icon mới thì ghi đề xuất cho designer ở Ghi chú cho hoạ sĩ).
  - **Cấm** (máy chặn bằng lỗi `experiment_material_banned` ở nhãn đồ dùng, `material_id` và chữ của bước): lửa, nến, diêm, bật lửa; dao, lưỡi dao; điện lưới, ổ cắm, phích cắm; nước sôi, nước nóng, bếp, lò; thuỷ tinh vỡ; hoá chất tẩy rửa, cồn, xăng, axit. Danh sách đủ ở `rules.json`.
  - **Được phép:** giấm, muối nở (đồ bếp phổ biến); đèn pin chạy pin; kéo, nhưng ghi rõ "kéo trẻ em đầu tròn" · "safety scissors" ở nhãn, và bước dùng kéo phải có `adult.*`.
  - Dòng `safety.*` bắt buộc, một câu nói điều nguy hiểm riêng của thí nghiệm này ("Never shine it into anyone's eyes."). Ô "Em làm cùng người lớn" là của app, không viết.
  - Bước nào người lớn làm (cầm đèn, cắt, rót nước) thì ghi `adult.*` ở bước đó.
  - Không đưa vào miệng, không nếm, không ngửi hoá chất; thức ăn dùng làm đồ thí nghiệm thì bước cuối không bảo bé ăn.
- **Không lưu gì của bé:** không bước nào bảo bé chụp ảnh, quay phim, ghi âm, gõ chữ vào app hay gửi kết quả cho ai. Ghi chép thì ghi ra giấy ở nhà.
- **Dự đoán và Quan sát** (2–3 lựa chọn mỗi phần, có hình, không `correct`): Quan sát nên dùng lại đúng các hình Dự đoán (brief "Dùng lại hình `exp_pred_…`.") để bé so điều đoán với điều thấy. Kết quả ở nhà có thể khác; `explanation` nói điều thường thấy và vì sao, rồi nối về hiện tượng thật của bài, không nói "nếu em thấy khác là em làm sai".
- Bước 3–6, theo thứ tự, mỗi bước một hình. Đo bằng đơn vị viết chữ ("thirty centimetres" · "ba mươi xăng-ti-mét"), không viết tắt.

*Câu hỏi mở (`open_response`).*
- Đúng một mỗi bài, `dok: 3`. Câu "Vì sao…?", "Điều gì sẽ xảy ra nếu…?" mà bé trả lời bằng cách nối ít nhất hai ý của bài. Không hỏi ý kiến riêng, chuyện nhà, cảm xúc (không thu thập gì về bé).
- `hints.1`…`hints.3` (1–3 câu, đánh số liền): mỗi gợi ý trỏ một nhánh cần nghĩ, không nói kết luận.
- `sample.*` là câu trả lời mẫu ngắn, đúng khoa học; mỗi `#### point` là một ý của câu mẫu (2–3 ý, ≤ 6 từ), viết như mẩu ghi chú để bé tự đánh dấu "em đã nghĩ tới". Ý không trùng chữ gợi ý.
- Không chấm, không vào sao, cộng XP nỗ lực cố định khi bé xem câu mẫu (`xp_open_response`).

*Quiz Scientist* (bảng luật theo nhóm tuổi ở trên): DOK 1·3·2 xếp dễ tới khó (câu 1 DOK 1, câu 5–6 DOK 3); `single_choice` đúng bốn lựa chọn; 1–2 câu misconception; ít nhất ba format; câu 6 lời Na. DOK 3 ở Scientist là "chọn lý do đúng nhất", "điều gì phải giữ nguyên", "bằng chứng nào bác ý này", "bắt lỗi lời Na". Cả chủ đề dùng đủ `single_choice`, `true_false`, `fill_blank_bank`, `order_sequence` (`rules.json › scientist.topic.required_formats`).

*Hình ở bài Scientist* (luật Hình, Khung ảnh ở trên vẫn áp):
- **Mọi lựa chọn có hình**: lựa chọn và thẻ Quiz, Khởi động; `#### think`, `#### predict`, `#### observe`; mọi `#### paragraph`, `#### step`; câu hỏi mở. Máy cảnh báo `image_missing` ở chỗ thiếu.
- Ảnh thật CC0, PD, CC BY trước; chỉ khi không có ảnh hợp lệ, hoặc là sơ đồ mô hình không chụp được, thì `[hình vẽ]` giấy cắt style E do designer vẽ (credit "Science Kids", `changes: ["drawn"]`, không ảnh AI, không chữ, không mũi tên). Brief ghi "giấy cắt style E (SK-101)" hoặc ticket của chủ đề.
- **Đồ dùng thí nghiệm không viết hình**: icon giấy cắt dùng chung theo `material_id` (D4).
- Brief ảnh thật kết thúc bằng `Từ khoá tìm ảnh (EN): …` như mọi nhóm.
- Sơ đồ Trái Đất từ vũ trụ: theo ngoại lệ của Discoverer #7 (bộ mảnh chung, không châu lục thật); chủ đề Scientist muốn dùng thì ghi ở Quy ước hình của `_topic.md` và hỏi PM.
- Bước thí nghiệm không vẽ tay, không vẽ bé; đồ vật trong sơ đồ được "treo" như đang được cầm.

*G1–G5 ở Scientist:* tên bài, Mục tiêu, ý chính, tên thí nghiệm không xoay quanh một người, một nước, một dụng cụ. Thí nghiệm là cách nhìn hiện tượng tự nhiên (đèn pin là mô hình Mặt Trời), không phải bài về cách dùng dụng cụ (G3). Ví dụ Việt Nam trong đoạn đọc, Quiz luôn đứng cạnh ví dụ ở nơi khác.

*Kiểm trước khi giao (biên tập tự rà):* **tự chấm K1–K16** (`docs/learning-philosophy.md` mục 6) và ghi một dòng `>` ngay dưới `## Ý chính`, ví dụ `> K1–K16 (SK-125, 07/12): trượt 0/16; K14 = 3 (nebula, red giant, supernova); K4 lối thoát ở đoạn 3` (SK-125/SK-126, 07/12); tổng từ và từ mỗi đoạn; mọi từ in đậm có ở `## Từ vựng`; `stop.after` nhỏ hơn số đoạn; đồ dùng không có chữ cấm, có `adult.*` ở bước người lớn làm; câu mẫu và ý chấm khớp nhau; mỗi `[CẦN KIỂM]` có nguồn; bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ.

## B. Khung bài

Chép nguyên khối dưới đây. Dấu `…` là chỗ điền. Mẫu theo từng `format` và từng block nằm ở mục C.

````markdown
---
id:
topic: <slug chủ đề, trùng tên thư mục>
slug: <slug bài>
order: 1
stage: opener
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: …
vi: …

## Mục tiêu
en: I can …
vi: Em …

## Ý chính
1.en: …
1.vi: …
2.en: …
2.vi: …
3.en: …
3.vi: …

## Khởi động

### w1
id:
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: …
recall_from.note.vi: …
prompt.en: …
prompt.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …
image.alt.en: …
image.alt.vi: …
answer: false
hint.en: …
hint.vi: …
explanation_correct.en: …
explanation_correct.vi: …
explanation_wrong.en: …
explanation_wrong.vi: …

## Học
> Câu hỏi trục: <EN> · <VI>        (Discoverer, K5; SK-125/SK-126, 07/12)

### explore
id:
type: explore_groups
version: 1
…

## Chơi

> Mô tả ngắn mini-game cho người duyệt.

### tray
id:
type: sort_into_groups      (Explorer và Discoverer; mẫu và luật ở mục C. build_tray đã bỏ (SK-078, 28/11). Bài chưa có dạng Chơi mới thì không viết ## Chơi. Ráp hình: `### arrange` với `type: arrange_board`, SK-080, mẫu ở mục C)
version: 1
…

## Quiz

### q1
id:
format: single_choice
version: 1
dok: 1
prompt.en: …
prompt.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …
image.alt.en: …
image.alt.vi: …
hint.en: …
hint.vi: …
explanation_correct.en: …
explanation_correct.vi: …
explanation_wrong.en: …
explanation_wrong.vi: …

#### option q1_…
correct: true
label.en: …
label.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …
image.alt.en: …
image.alt.vi: …

> … q2 đến q6, mỗi câu một `###`

## Từ vựng

### …
id:
tier: core
term.en: …
term.vi: …
example.en: …
example.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …
image.alt.en: …
image.alt.vi: …

## Thưởng

### …
id:
set: food
rarity: common
name.en: …
name.vi: …
tag.en: …
tag.vi: …
fact.en: …
fact.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …
image.alt.en: …
image.alt.vi: …

## Ghi chú cho hoạ sĩ

Chữ tự do: ảnh cần tìm, hình dùng lại, chỗ khó tìm ảnh thật và phương án thay, đề xuất sửa màn.

## Ghi chú cho dev

Chữ tự do: block type, asset cần, chỗ lệch canvas, đề xuất schema.
````

Khung bài **Scientist** (SK-101): như khung trên, khác ở `## Đọc`, `## Thí nghiệm`, `## Câu hỏi mở`. Mẫu đủ dòng của ba block ở mục C; luật ở mục A đoạn **Bài Scientist**.

````markdown
---
id:
topic: <slug chủ đề Scientist>
slug: <slug bài>
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
## Mục tiêu
## Ý chính
## Khởi động
> 2–3 câu, DOK 1–2, như Discoverer

## Đọc

### read
id:
type: read_passage
version: 1
stop.after: 3
stop.question.en: …
stop.question.vi: …
#### paragraph read_p1          (3–5 đoạn)
#### think read_think_…         (2–3, khi có stop.*)

### new_words
id:
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: …                    (từ core)

## Chơi
### arrange                     (arrange_board; bỏ hẳn mục khi chưa có Chơi hợp)

## Thí nghiệm                    (bỏ hẳn mục khi bài không có thí nghiệm)
### exp

## Quiz
### q1 … ### q6

## Câu hỏi mở
### open

## Từ vựng
## Thưởng
## Ghi chú cho hoạ sĩ
## Ghi chú cho dev
````

Khung `_topic.md`:

````markdown
---
id:
slug: <slug chủ đề, trùng tên thư mục>
age_group: discoverer
order: 1
strand: humans_health
level: 2
difficulty:
  abstraction: 1
  prior_knowledge: 2
  misconception: 2
  vocabulary: 3
  science_skill: 1
prerequisites: []
is_free: false
oak_unit_ref: …
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: …
vi: …

## Câu hỏi lớn
en: …
vi: …

## Misconceptions

### <key>
id:
statement.en: …
statement.vi: …
correction.en: …
correction.vi: …
note: …

## Lộ trình

### 01-<slug bài>
thinking_tool: sequence
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> Đích: … Hiện tại: … (một dòng cho người duyệt)

### <nn>-<slug bài cuối>
thinking_tool: comparison
play: arrange_board/table
q5: arrange_board/tree
q6: claim_check
tier: 4
capstone: true

## Ghi chú

Chữ tự do cho người duyệt và dev.
````

**`## Lộ trình` (SK-081, 29/11)** *(nháp AI; cú pháp dev SK-081 chốt 29/11, README content-cli mục "Markdown")*
- Mục tuỳ chọn, máy đọc được (`validate` cấp chủ đề, mười một mã `topic_*`, đều là cảnh báo). Chủ đề chưa có mục này nhận một dòng `topic_route_missing`. Hai mẫu: `explorer/goi-ten-va-nhom-dong-vat/_topic.md`, `discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md`.
- Đặt sau `## Misconceptions`, ngay trước `## Ghi chú`. Mỗi bài một khối `###`, tên khối là tên file bài không có `.md`, theo thứ tự bài; bài `archived` không có khối. Không có dòng `id:`; mục này không vào `topic.json`.
- Khoá bắt buộc `thinking_tool`, `play`, `q5`, `q6`, `tier`; tuỳ chọn `capstone`. Dòng `>` máy bỏ qua. Dòng gõ sai (khoá lạ, giá trị lạ, thiếu khoá) là cảnh báo `topic_route_invalid`; dòng `tên: giá trị` nằm ngay dưới `## Lộ trình` trước `###` đầu, hay `####` không đúng khuôn, là **lỗi** markdown (chặn cả chủ đề).
- `thinking_tool`: hình tư duy của bài, snake_case (`sequence`, `cluster`, `feedback_loop`, `spectrum`, `layer`, `comparison`, `timeline`, `causal_chain`, `hierarchy`, `tension`, `constellation`, `open_field`; dev chốt danh sách ở SK-080).
- `play`: `sort_into_groups`, `sort_into_groups/one_group` (Explorer, từng giỏ một), `arrange_board/<layout>`, hoặc `none` (bài tạm không có Chơi). `q5`, `q6`: format câu 5 và câu 6.
- `tier` 1–4 theo bảng bậc ở SK-081 (bậc của bài là bậc cao hơn giữa Chơi và câu 5; câu 6 không tính). Bài 1–2 bậc 1, bài giữa bậc 2–3, bài cuối bậc 4 và `capstone: true`; bậc không giảm.
- Hai bài liền nhau không cùng dạng Chơi (dạng = `type` + layout); cả chủ đề ít nhất ba dạng Chơi; dãy format sáu câu không lặp y hệt ở hai bài liền nhau.
- Bảng ghi **dạng đích**. Bài thật chưa tới lượt đổi thì dòng `>` ghi "Đích: … Hiện tại: …", và `validate` báo `topic_route_mismatch` (cảnh báo, đo tiến độ).
- Khi chủ đề đã có bảng: mỗi bài thêm một dòng `>` ở đầu mục Quiz, "Hình tư duy: <thinking_tool> (lộ trình ở `_topic.md`)". Khi bài có trường frontmatter `thinking_tool` (SK-080), chuyển giá trị lên frontmatter và bỏ dòng `>`.

Giá trị cho phép: `age_group` = `explorer` · `discoverer` · `scientist`. `strand` = `plants_animals` · `living_environment` · `humans_health` · `materials` · `energy_forces` · `earth_sky`. `level` 1–5. Mỗi ô `difficulty` 1–3 (rubric syllabus-progression mục 3, thứ tự A-B-C-D-E). `prerequisites` là danh sách slug chủ đề tiên quyết, viết trên một dòng: `prerequisites: []` hoặc `prerequisites: [slug-a, slug-b]` (không viết dạng `- slug` nhiều dòng). `stage` = `opener` · `core` · `apply` · `review`.

## C. Mẫu theo `format` và block

Chỉ ghi phần riêng; phần chung của câu quiz (`id`, `format`, `version`, `dok`, `prompt`, `image` của câu, `hint`, `explanation_*`) như q1 ở mục B. Mỗi `####` con có đủ các dòng ghi dưới nó.

````markdown
### qx
format: single_choice            (multi_choice: y hệt, nhiều option có correct: true)
#### option qx_a
correct: true
label.en: …
label.vi: …
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …   (bắt buộc, đoạn Hình ở mục A)
image.alt.en: …
image.alt.vi: …
#### option qx_b
correct: false
feedback.en: …                   (SK-044: vì sao lựa chọn này chưa đúng; chỉ lựa chọn sai)
feedback.vi: …
label.en: …
label.vi: …
image.brief: …
image.alt.en: …
image.alt.vi: …

### qx
format: true_false
answer: false
instruction.en: Challenge: check Na's idea   (câu 6 có lời Na, mọi chủ đề Discoverer và Scientist; Explorer không có lời Na)
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: …                  (không bắt buộc: lời nhân vật)
statement.vi: …
speaker: na                      (không bắt buộc)
labels.true.en: …                (không bắt buộc: thay nhãn Đúng/Sai mặc định)
labels.true.vi: …
labels.false.en: …
labels.false.vi: …
feedback_true.en: …              (SK-044, tên tạm: khi bé chạm Đúng mà đáp án là Sai)
feedback_true.vi: …
feedback_false.en: …             (khi bé chạm Sai mà đáp án là Đúng; chỉ viết phía bé có thể chọn nhầm)
feedback_false.vi: …

### qx
format: fill_blank_bank
sentence.en: Animals need food, water and {1} to live.
sentence.vi: Động vật cần thức ăn, nước và {1} để sống.   (tiếng Việt cũng để ô trống `{n}` ở đúng chỗ, để phụ đề không lộ đáp án)
answers: qx_air                  (phần tử thứ nhất là đáp án ô {1}, thứ hai cho ô {2}…)
#### bank qx_air
label.en: air
label.vi: không khí
image.brief: [ảnh] Bọt khí nổi trong cốc nước trong, chụp cận, nền trơn, không có chữ. Từ khoá tìm ảnh (EN): air bubbles water glass   (bắt buộc, mỗi thẻ từ một hình)
image.alt.en: Air bubbles in a glass of water
image.alt.vi: Bọt khí trong cốc nước

### qx
format: order_sequence
answer: qx_seed, qx_sprout, qx_plant   (thứ tự đúng)
#### item qx_seed
label.en: …
label.vi: …
image.brief: …                   (viết hình cho mọi item; Explorer bắt buộc)
image.alt.en: …
image.alt.vi: …

### qx
format: picture_bar_chart
chart.title.en: …                (không bắt buộc)
chart.title.vi: …
chart.unit.en: …                 (không bắt buộc)
chart.unit.vi: …
#### bar qx_bar_mango
label.en: …
label.vi: …
value: 7
#### option qx_mango             (như single_choice)
correct: true
label.en: …
label.vi: …

### explore
type: explore_groups
prompt.en: …
prompt.vi: …
complete_when: all_seen
#### group explore_carb           (2–6 nhóm)
label.en: …
label.vi: …
color: vang_hoe                  (do_son · vang_hoe · gi_dong · cham · nau_dat)
sentence.en: …
sentence.vi: …
fact.en: …                       (không bắt buộc; Explorer, câu "Bé có biết?", SK-070; luật ở mục A, đoạn `fact`)
fact.vi: …
> [CẦN KIỂM] … Nguồn: <tên trang>, <link nguồn mở>
image.brief: …
image.alt.en: …
image.alt.vi: …
examples.1.en: …                 (1–4 món, đánh số 1, 2, 3, 4; Explorer: ô có `fact` thì app không đọc `examples`)
examples.1.vi: …

### card
type: sentence_card
text.en: …
text.vi: …
image.brief: …                   (image.* không bắt buộc)
image.alt.en: …
image.alt.vi: …

### scene                         (cảnh chuyển động `motion_scene`, SK-188; chỉ Discoverer, tối đa một cảnh mỗi bài, đứng giữa `### explore` và `### new_words`; mục này viết chữ, phần hình do designer, nhờ dev khi cần hình nguyên thuỷ mới)
id:                              (bài mới để trống)
type: motion_scene
version: 1
min_app_version: 0.5.0           (app vẽ được cảnh từ bản này; app cũ bỏ trang cảnh)
after_group: explore_moon_orbit  (key của một `#### group` trong `### explore` của bài; trang cảnh đứng ngay sau ô đó)
title.en: …                      (tên cảnh, VoiceOver đọc làm nhãn; một cụm danh từ)
title.vi: …
frame.width: 360                 (khung logic của designer; 1 đơn vị = 1 pt, gốc ở góc trên trái; không viết khác nếu designer không đổi)
frame.height: 300
axis.unit: day                   (tên nội bộ của biến `t`: day · second · stage; trẻ không thấy)
axis.min: 0
axis.max: 29.5                   (`t` của mọi mốc và keyframe nằm trong [min, max])
axis.label.en: …                 (nhãn dưới thanh kéo; **không số, không "ngày", không đơn vị đo**: ví dụ "One trip, about a month")
axis.label.vi: …
predict.question.en: …           (câu đoán hỏi trước khi cảnh mở; một câu hỏi bằng lời quen, không thuật ngữ chưa dạy)
predict.question.vi: …
predict.explanation_correct.en: …   (hiện sau mốc cuối khi bé đoán đúng: "Yes! …" + ý chính của cảnh, 2 câu, nói vì sao, không chép câu chính của ô)
predict.explanation_correct.vi: …
predict.explanation_wrong.en: …     (khi bé đoán chưa đúng: "Not quite, and that is fine. Watch it again." + chính ý đó; không "sai", không "wrong"; không trỏ tên lựa chọn bé đã chọn, vì chỉ có một bản cho mọi lựa chọn sai)
predict.explanation_wrong.vi: …
> Câu đoán không tính sao, XP, không vào điểm quiz. 2–3 lựa chọn: đúng một, các lựa chọn sai là ý bé có thể nghĩ thật (quan niệm sai của bài, nếu có), không vô lý, không lựa chọn nào cùng nghĩa với lựa chọn khác.
#### predict guess_shadow          (2–3 lựa chọn; mỗi lựa chọn có hình như mọi lựa chọn khác: image.brief + image.alt, hình vuông 1:1; đúng một lựa chọn `correct: true`)
label.en: …                      (≤ 8 từ EN, cụm danh từ hoặc một mệnh đề ngắn; cùng dạng với các lựa chọn khác)
label.vi: …
image.brief: …
image.alt.en: …
image.alt.vi: …
correct: true                    (chỉ lựa chọn đúng; bỏ dòng này ở lựa chọn sai)
#### layer bg_panels               (lớp hình, thứ tự trong file = thứ tự vẽ, lớp trên cùng ở cuối; mỗi cảnh ≤ 12 lớp hình, không tính nhãn)
image.brief: …                   (lớp ảnh giấy cắt có nền trong suốt; sau khi chọn ảnh cần mục `learn.scene.<key lớp>` trong file chọn ảnh của bài; hai lớp dùng một hình thì lớp sau viết "Dùng lại hình `<key lớp trước>`.")
image.alt.en: …
image.alt.vi: …
x: 180                           (TÂM lớp trong khung logic; lớp đầy khung là x 180, y 150, w 360, h 300)
y: 150
w: 360
h: 300
opacity: 0                       (không bắt buộc: giá trị lúc đầu của lớp, 0..1; track có thể đổi)
#### layer moon_lit               (hình nguyên thuỷ thay cho ảnh: `shape:` thay cho `image.*`; có `lit_disc`, `wave_ring`, `glow_dots`; hình mới cần dev thêm)
shape: lit_disc
color: giay                      (khoá token màu; `dark_color` cho lit_disc; `wave_ring` thêm `angle`, `thickness`, `radius`; `glow_dots` thêm `dots`, `dot_size`, `fill`)
dark_color: cham_deep
x: 278
y: 104
w: 96
h: 96
angle: 0
#### layer lbl_above               (nhãn chữ trên khung: `kind: label` thay cho `image.*` và `shape:`; đặt SAU CÙNG trong danh sách lớp để nằm trên hình; key đặt `lbl_…`; tối đa 4 nhãn mỗi cảnh, không tính vào 12 lớp hình; nhãn không có tiếng đọc; theo ghi chú dev trong ticket SK-188 nếu khác; chỉ dùng từ bài đã dạy)
kind: label
label.en: From above             (EN ≤ 16 ký tự và ≤ 3 từ)
label.vi: Nhìn từ trên           (VI ≤ 20 ký tự)
x: 14                            (đường cơ sở dòng EN trong khung 360 × 300; dòng VI nằm dưới 12 u; `center` canh giữa từng dòng)
y: 24
anchor: leading                  (leading | center)
tone: light                      (light = chữ sáng cho nền tối; dark = chữ tối cho nền sáng)
opacity: 1                       (tuỳ chọn, 0–1)
#### track moon_lit_angle          (keyframe một thuộc tính theo `t`; không biểu thức, không script; mỗi cặp lớp + thuộc tính một track)
layer: moon_lit                  (key của một `#### layer`)
prop: angle                      (x · y · scale · rotation · opacity cho ảnh; nhãn chỉ x · y · opacity; thêm angle cho lit_disc, radius cho wave_ring, fill cho glow_dots)
kf.1: 0 | 0                      (`<t> | <giá trị>` hoặc `<t> | <giá trị> | <easing>`; số viết bằng dấu chấm; `t` tăng dần; easing có thể bỏ, mặc định đều: ví dụ `kf.2: 29.5 | 360 | ease_in_out`)
kf.2: 29.5 | 360
#### cue c_new                     (3–6 mốc lời đọc, `t` tăng dần; key đặt `c_…` để khỏi trùng key lớp)
t: 0
run_seconds: 3                   (từ mốc thứ hai trở đi; 1–4, mặc định 3: số giây app chạy đoạn từ mốc trước tới mốc này khi bé bấm Chạy; mỗi đoạn ≤ 4 s; mốc đầu bỏ dòng này)
say.en: …                        (lời đọc và phụ đề của mốc; **một ý một mốc**, EN ≤ 10 từ và ≤ 60 ký tự, VI ≤ 70 ký tự; viết đúng điều hình đang cho thấy ở mốc đó, câu ngắn, không thuật ngữ chưa dạy; số trong VI viết bằng chữ; không ký hiệu)
say.vi: …
alt.en: …                        (VoiceOver: tả trạng thái hình đang thấy, 1–3 câu, không nhắc lại điều chỉ nghe được)
alt.vi: …
> Luật chữ của cảnh: (1) mốc đầu là điều bé nhìn thấy, mốc cuối là ý chính của cảnh, câu cuối có thể trùng một ý chính của bài; (2) tuân "Không dạy" của bài và K1–K16 như ô Học; (3) không số đo bé khó hình dung, không con số tính ngày; (4) lời giải thích sai cũng nói ý đúng, giọng "không sao, mình xem lại nhé"; (5) mọi chữ có đủ EN và VI (thiếu một thì `scene_lang_missing`).

### new_words
type: word_list
title.en: New words              (không bắt buộc)
title.vi: Từ mới
term_keys: nutrient, carbohydrate

### tray                         (xếp vào giỏ, SK-071; Explorer từng giỏ một, Discoverer các giỏ mở cùng lúc)
type: sort_into_groups
prompt.en: Put each animal in its basket.   (một câu ≤ 8 từ EN)
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Is it a bird or a reptile?   (cách nghĩ để xếp; không cần nêu tên từng giỏ)
messages.start.vi: Con này là chim hay bò sát nhỉ?
messages.done.en: Great! Birds have feathers. Reptiles have scales.   (câu khen khi xếp xong, đúng với cả bộ thẻ)
messages.done.vi: Tuyệt! Chim có lông vũ. Bò sát có vảy.
#### group tray_bird                (2–3 giỏ; thứ tự trong file là thứ tự hiện trên màn, Explorer là thứ tự mở giỏ)
label.en: Bird                   (tên giỏ ≤ khoảng 20 ký tự mỗi thứ tiếng)
label.vi: Chim
color: vang_hoe
image.brief: Dùng lại hình `explore_birds`. Từ khoá tìm ảnh (EN): …   (bắt buộc; ảnh ô Học, khác loài với mọi thẻ)
image.alt.en: …
image.alt.vi: …
#### item tray_penguin             (Explorer 4–6 thẻ, Discoverer 4–8 thẻ; chia đều cho các giỏ; mỗi giỏ ít nhất một thẻ)
label.en: Penguin
label.vi: Chim cánh cụt
group: tray_bird
image.brief: [ảnh] … Từ khoá tìm ảnh (EN): …   (bắt buộc)
image.alt.en: …
image.alt.vi: …
feedback.en: Look! Does it have feathers and a beak?   (bắt buộc; Explorer ≤ 8 từ EN, Discoverer ≤ 10; gợi ý khi xếp sai)
feedback.vi: Em nhìn xem, nó có lông vũ và có mỏ không?

### arrange                      (ráp hình `arrange_board`, SK-080; Chơi Explorer và Discoverer; đúng một `###` trong `## Chơi`)
id:
type: arrange_board
version: 1
layout: cycle                    (đợt 1: row · cycle · axis · stack; phải nằm trong `arrange_layouts` của nhóm; khớp `thinking_tool`)
prompt.en: How does a frog grow?
prompt.vi: Ếch lớn lên thế nào?
fixed: arrange_s1                (key ô đặt sẵn làm mốc, cách nhau dấu phẩy; `cycle` bắt buộc ít nhất một; không có thì bỏ dòng)
axis.low.en: Less water          (chỉ `axis`: chữ hai đầu trục; Explorer thường không cần)
axis.low.vi: Ít nước
axis.high.en: More water
axis.high.vi: Nhiều nước
background_image.brief: [hình vẽ] Nền giấy cắt style E … (chỉ `stack`, `cycle`; khung 5:6; không chữ, không mũi tên)
background_image.alt.en: …
background_image.alt.vi: …
messages.start.en: Tap the next picture.   (cách nghĩ để bắt đầu; app tự đọc)
messages.start.vi: Em chạm hình tiếp theo nhé.
messages.done.en: Yes! Frogs lay eggs again.   (câu khen khi ráp xong, đúng với cả hình)
messages.done.vi: Đúng rồi! Ếch lại đẻ trứng.
#### slot arrange_s1               (theo thứ tự bảng: row, axis trái → phải; stack trên → xuống; cycle theo chiều mũi tên, ô đầu thường là ô mốc)
answer: arrange_eggs
label.en: …                      (tuỳ chọn: chữ trên ô, vd tên tầng `stack`; không lộ đáp án)
label.vi: …
arrow.en: flows back             (tuỳ chọn, row/cycle: nhãn mũi tên ĐI VÀO ô này từ ô trước; ở ô đầu chỉ `cycle`; Discoverer bậc 3)
arrow.vi: chảy về
tick.en: …                       (tuỳ chọn, axis: mốc số đo dưới ô; Discoverer bậc 3)
tick.vi: …
#### card arrange_eggs              (mỗi thẻ là đáp án của đúng một ô; số card = số slot, kể cả thẻ của ô mốc)
label.en: Eggs
label.vi: Trứng
image.brief: Dùng lại hình `…`. Từ khoá tìm ảnh (EN): …   (bắt buộc ở Explorer, Discoverer; thẻ crop vuông 1:1)
image.alt.en: …
image.alt.vi: …
feedback.en: What comes out of the egg?   (bắt buộc ở thẻ bé phải đặt; thẻ ô mốc không cần; không nói ô đúng)
feedback.vi: Cái gì nở ra từ trứng?

### q5                           (câu quiz `arrange_board`, thường câu 5; phần chung như q1 ở mục B, không cần `image.*` của câu)
format: arrange_board
dok: 2
layout: axis
axis.low.en: Less water
axis.low.vi: Ít nước
axis.high.en: More water
axis.high.vi: Nhiều nước
#### slot q5_s1                    (như Chơi; không `messages.*`, không `#### option`)
answer: q5_drops
#### card q5_drops
label.en: Water drops
label.vi: Giọt nước
image.brief: …                   (bắt buộc ở Explorer, Discoverer)
image.alt.en: …
image.alt.vi: …
feedback.en: …                   (tuỳ chọn ở câu quiz: app đọc `hint`)
feedback.vi: …
````

(Ghi chú trong ngoặc ở mục C chỉ để giải thích, không chép vào bài. Mỗi `messages.*` viết thành hai dòng `.en` và `.vi` riêng.)

**Ba block Scientist (SK-101)** *(nháp AI, 02/12; cú pháp đúng "Hợp đồng markdown Scientist" của dev)*. Ví dụ lấy từ bài mẫu *Vì sao có mùa?*; luật ở mục A đoạn **Bài Scientist**.

````markdown
## Đọc
> Câu hỏi trục: Why does Earth have seasons? · Vì sao Trái Đất có các mùa?   (K5; SK-125/SK-126, 07/12)

### read
id:
type: read_passage
version: 1
stop.after: 3                    (tuỳ chọn; 0–1 câu Dừng lại nghĩ mỗi bài; hiện sau đoạn thứ mấy, từ 1 tới số đoạn trừ 1)
stop.question.en: In winter, the Sun stays low. Will the ground warm faster or slower?   (≤ 15 từ)
stop.question.vi: Mùa đông, Mặt Trời ở thấp. Mặt đất sẽ ấm nhanh hơn hay chậm hơn?

#### paragraph read_p1            (3–5 đoạn theo thứ tự đọc; mỗi đoạn ≤ 55 từ EN, EN ≈ ≤ 260 ký tự, VI ≈ ≤ 260 ký tự (SK-129); cả bài 150–250 từ)
text.en: Earth spins around an imaginary line called its **axis**. The axis is **tilted**{tilt}, and it always leans the same way.   (in đậm từ ở ## Từ vựng; dạng khác thì {key})
text.vi: Trái Đất tự quay quanh một đường tưởng tượng gọi là trục. Trục này nghiêng, và luôn nghiêng về cùng một phía.   (không in đậm)
image.brief: [hình vẽ] Giấy cắt style E (SK-101), … Không mũi tên, không chữ, không số.
image.alt.en: …
image.alt.vi: …
> [CẦN KIỂM] So sánh (K4): trục nghiêng giống con quay đang nghiêng. Nguồn: …          (mỗi so sánh một dòng; SK-125/SK-126, 07/12)
> "always leans the same way" giữ liền: tách ra thì mất ý "luôn nghiêng về một phía".   (lý do câu 13–15 từ, kiểu trích ≥ 3 từ liền; dòng `>` nằm trong khối #### paragraph, SK-128)
fact.en: Earth is closest to the Sun in early January. That is winter in the north!   (tuỳ chọn, "Did you know?"; tối đa một đoạn mỗi bài)
fact.vi: Trái Đất ở gần Mặt Trời nhất vào đầu tháng Một. Lúc đó nửa phía bắc đang là mùa đông!
> [CẦN KIỂM] … Nguồn: <tổ chức>, "<tên trang>", <link> (đã mở <ngày> hoặc chưa mở)

#### think read_think_faster      (2–3 lựa chọn Dừng lại nghĩ; viết ngay sau đoạn thứ `stop.after`, như fixture của dev và bài mẫu; không correct, không feedback)
label.en: It warms faster        (≤ 6 từ)
label.vi: Ấm nhanh hơn
image.brief: …                   (bắt buộc; hình tả kết quả)
image.alt.en: …
image.alt.vi: …

### new_words
id:
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: axis, tilt, hemisphere, equator

## Thí nghiệm

### exp
id:
type: home_experiment
version: 1
minutes: 10                      (số phút làm, 1–30)
title.en: Straight and slanted light
title.vi: Nắng thẳng, nắng xiên
goal.en: See how slanted light spreads out.   (≤ 12 từ)
goal.vi: Xem ánh sáng chiếu xiên trải rộng ra thế nào.
safety.en: Use a battery torch only. Never shine it into anyone's eyes.   (bắt buộc; ô "Em làm cùng người lớn" là của app)
safety.vi: Chỉ dùng đèn pin chạy pin. Không bao giờ chiếu vào mắt ai.
predict.question.en: If you tilt the torch, what will happen to the patch of light?
predict.question.vi: Nếu em nghiêng đèn pin, vệt sáng sẽ thế nào?
observe.question.en: What happened to the patch when the torch was tilted?
observe.question.vi: Khi nghiêng đèn pin, vệt sáng đã thế nào?
explanation.en: …                (≤ 45 từ; điều thường thấy, vì sao, nối về hiện tượng thật)
explanation.vi: …

#### material exp_torch           (1–6 món, nên ≤ 4; không viết hình: icon chung theo material_id)
material_id: torch
label.en: torch (battery)
label.vi: đèn pin (chạy pin)

#### predict exp_pred_bigger       (2–3 lựa chọn Dự đoán, có hình, không correct)
label.en: It gets bigger and dimmer
label.vi: To hơn và mờ hơn
image.brief: …
image.alt.en: …
image.alt.vi: …

#### step exp_s2                   (3–6 bước theo thứ tự, mỗi bước có hình; text cộng adult ≤ 22 từ)
text.en: Hold the torch straight down, thirty centimetres above the paper. Draw around the light.
text.vi: Cầm đèn pin chiếu thẳng xuống, cách tờ giấy ba mươi xăng-ti-mét. Vẽ viền quanh vệt sáng.
adult.en: A grown-up holds the torch. You draw.   (tuỳ chọn; bắt buộc ở bước người lớn làm, bước dùng kéo)
adult.vi: Người lớn cầm đèn, em vẽ.
image.brief: …                   (không vẽ tay)
image.alt.en: …
image.alt.vi: …

#### observe exp_obs_bigger        (2–3 lựa chọn Quan sát; nên dùng lại hình Dự đoán)
label.en: It got bigger and dimmer
label.vi: To hơn và mờ hơn
image.brief: Dùng lại hình `exp_pred_bigger`.
image.alt.en: …
image.alt.vi: …

## Câu hỏi mở

### open
id:
type: open_response
version: 1
dok: 3                           (luôn 3)
prompt.en: What would happen to the seasons if Earth's axis were not tilted?   (≤ 15 từ)
prompt.vi: Nếu trục Trái Đất không nghiêng thì các mùa sẽ ra sao?
image.brief: …
image.alt.en: …
image.alt.vi: …
hints.1.en: Think about how sunlight would hit each place all year.   (1–3 gợi ý, đánh số liền)
hints.1.vi: Em nghĩ xem nắng sẽ chiếu xuống mỗi nơi thế nào suốt cả năm.
sample.en: Sunlight would hit each place the same way all year. Days would stay the same length. So summer and winter would almost disappear.   (≤ 40 từ)
sample.vi: …

#### point open_same_light         (2–3 ý, mỗi ý ≤ 6 từ; bé tự đánh dấu, không chấm)
text.en: Same sunlight all year
text.vi: Nắng như nhau cả năm
````

**Khay `build_tray`: đã bỏ (SK-078, 28/11)** *(nháp AI)*
- Không viết khay mới ở nhóm tuổi nào. Luật khay SK-072 (`capacity`, `success_when`, `messages.full`, `has_limited`, `missing`, `balanced`, nhóm `role`) hết hiệu lực.
- Bài cũ còn khối `### tray` `type: build_tray`: giữ nguyên làm nguyên liệu cho lần đổi (SK-071 bước 2 cho Explorer, SK-079 cho Discoverer). Máy đọc qua không lỗi, **không đóng vào gói**, báo cảnh báo `play_legacy_tray`; trong app bài đó đi thẳng từ Học sang Quiz. Bài mới chưa có dạng Chơi hợp thì không viết `## Chơi`.
- **Khi đổi khay sang giỏ:** mỗi nhóm `required` thành một giỏ; nhóm `limit` cũ mà **chính là ý chính của bài** (ví dụ "Alive / Not alive") thành giỏ thật, mọi thẻ có giỏ, vẫn không có bẫy *(PM chốt qua đêm 29/11, Duy xem lại)*; món bẫy khác bỏ, ghi lý do bằng dòng `>`, và kiểm ý của bẫy đã có câu Quiz hỏi chưa (chưa thì ghi đề xuất vào ticket, không tự thêm câu). Khay là vòng, chuỗi, tầng, thang, bảng thì chờ `arrange_board` (SK-080), không ép vào giỏ.
- **Grep khoá trước khi bỏ một món khay.** Ảnh của món sắp bỏ có thể là hình gốc mà bài khác "Dùng lại hình". Grep khoá (vd `tray_rice`) trong cả `content/`: còn bài khác trỏ tới thì giữ ảnh ở một chỗ còn sống của bài (ô Học, câu hỏi) và sửa brief bài kia trỏ sang chỗ đó, hoặc giữ món đó làm thẻ của giỏ với khoá không đổi. Brief "Dùng lại hình" sang bài khác luôn ghi đủ `` `<slug chủ đề>/<slug bài>` ``, không chỉ tên bài. Thiếu chủ đề, hay trỏ khoá đã xoá, máy báo `image_reuse_target_missing`.

**Chơi Explorer: xếp vào giỏ `sort_into_groups`, từng giỏ một (SK-071, 27/11; từng giỏ một 28–29/11)** *(nháp AI)*

Duy chốt 25/11: bé 5–7 tuổi xếp từng hình vào giỏ có hình, mỗi lần chạm một quyết định. Khung ở mục C (`### tray` với `type: sort_into_groups`); cú pháp ở `tools/content-cli/README.md` mục "Đọc markdown".
- **Chế độ từng giỏ một** (Duy 28/11; `rules.json › explorer.play_mode: one_group_at_a_time`): mỗi lúc chỉ một giỏ mở; bé chạm hình là hình vào giỏ đang mở, không chạm giỏ. Giỏ đủ thẻ thì tự đóng, giỏ kế mở; không có nút Xong. **Thứ tự `#### group` trong file là thứ tự mở giỏ: đặt giỏ có đặc điểm dễ thấy nhất lên đầu** (vd "Bird" trước "Reptile" vì lông vũ và mỏ dễ thấy hơn vảy). Mở mỗi giỏ, app đọc tên giỏ rồi câu chung "Tap the pictures for this basket." · "Em chạm vào những hình hợp với giỏ này nhé."; giỏ đóng thì khen "Basket done! Great job!" · "Xong một giỏ rồi! Em giỏi lắm!". Các câu này là chuỗi của app, không viết trong bài.
- **Luật chơi (app lo, biên tập không viết):** thẻ sai không bao giờ vào giỏ, trượt về kệ và app đọc `feedback` của thẻ; thẻ đã vào giỏ là khoá, bé không phải bỏ ra; sai hai lần trong một giỏ thì các thẻ đúng của giỏ đó sáng lên; ở giỏ cuối mọi thẻ còn lại đều đúng, bé vẫn chạm từng thẻ; xếp hết thẻ là xong, không tính sao. Không có "Hết chỗ rồi", không giới hạn số thẻ mỗi giỏ. Câu nhắc chung của màn và bàn tay gợi ý là của app, không viết trong bài.
- **Giỏ:** 2–3 giỏ, mỗi nhóm ý của bài là một giỏ (nhóm `limit` của khay cũ là ý chính thì thành giỏ, đoạn "Khay đã bỏ" ngay trên). `color` là một trong năm màu nhóm, các giỏ khác màu nhau. **Tên giỏ** (quy ước SK-071 mục "Chữ chế độ từng giỏ một", phần 5) là một cụm đứng riêng như tấm biển, vì app đọc tên giỏ một mình rồi mới tới câu chung:
  - EN 1–3 từ, viết hoa chữ đầu, không mạo từ ở đầu, không dấu chấm; VI viết hoa chữ đầu, khoảng 1–5 tiếng; khoảng 20 ký tự trở xuống mỗi thứ tiếng (app chỉ in một thứ tiếng);
  - không chứa "basket", "group", "giỏ", "nhóm"; không viết thành câu (không dấu hỏi, không mệnh lệnh như "Find birds");
  - gọi điều bé kiểm được bằng một câu có/không: loại ("Bird" · "Chim"), đặc điểm ("Six legs" · "Sáu chân"), việc làm ("Walks" · "Biết đi"), nơi ("On land" · "Trên cạn");
  - các giỏ trong một bài cùng một dạng ngữ pháp ("Walks / Flies / Swims"); không gọi tên một thẻ; số trong tên VI viết bằng chữ.
- **Thẻ:** 4–6 thẻ, chia đều cho các giỏ (2 giỏ: 2–3 thẻ mỗi giỏ; 3 giỏ: 1–2 thẻ mỗi giỏ). Mỗi thẻ đúng một giỏ. **Không có món bẫy** (không `role`, không nhóm `limit`). Ý phân biệt mà khay cũ dùng bẫy để dạy ("không phải vật sống", "có xương sống") để Quiz lo, trừ khi đó là ý chính của bài (thì thành giỏ, đoạn "Khay đã bỏ"): Quiz chưa có câu nào hỏi thì ghi đề xuất vào ticket, không tự thêm câu.
- **Ảnh giỏ:** lấy một ảnh ô Học của bài ("Dùng lại hình `explore_…`."). Con vật hay vật trong ảnh giỏ **khác loài với mọi thẻ và trông không giống thẻ nào**: giỏ "Tám chân" là ảnh nhện mà thẻ cũng là nhện thì bé chỉ ghép hai hình giống nhau. Máy chỉ bắt ảnh giỏ trùng hẳn ảnh thẻ (`sort_image_reused`); giống chủ thể thì biên tập kiểm bằng mắt và ghi vào ticket. Ô Học không có ảnh hợp lệ thì dùng lại ảnh có sẵn khác của chủ đề, hoặc ảnh cảnh khi giỏ nói nơi sống (đất, trời, nước), và ghi lý do bằng dòng `>`. Ảnh giỏ là thêm một chỗ dùng (luật 7: tối đa ba chỗ mỗi ảnh trong bài).
- **Không có ảnh giỏ hợp lệ cho một nhóm** (nhóm chỉ có một con, con đó phải là thẻ): gộp nhóm hay bớt nhóm, giữ ý chính của bài ở ranh giới giữa các giỏ, ghi lý do bằng dòng `>` (ví dụ *Gọi tên và nhóm động vật* bài 3, 7, 8).
- **`feedback`** (bắt buộc mỗi thẻ): một câu ≤ 8 từ EN, chỉ chỗ cần nhìn hay việc cần làm ("Look! Does it have wings?", "Count its legs, one by one."), không nói đáp án, không gọi tên giỏ. Lần sai thứ hai app đọc lại câu này. Điều cần biết không nhìn thấy (thức ăn) thì gợi bé nhớ ("What does it like to nibble?").
- **`prompt`** một câu ≤ 8 từ EN. **`messages.start`** nói cách nghĩ để xếp, phát một lần khi mở giỏ đầu; không cần nêu tên từng giỏ (app tự đọc tên giỏ). **`messages.done`** là câu khen khi xếp xong cả màn, đúng với cả bộ thẻ (giỏ cuối không đọc câu khen giỏ mà đọc thẳng `done`).
- **Ghi chú cho hoạ sĩ:** ghi ảnh giỏ của từng giỏ, thẻ nào cùng giỏ, và điều ảnh giỏ phải thấy được (ví dụ "thấy đủ bốn chân" cho giỏ "Four legs"). Bảng "số chỗ dùng mỗi ảnh" tính cả ảnh giỏ.
- **Ghi chú cho dev, "Màn Chơi, ví dụ để kiểm":** giỏ nào mở trước, một thao tác sai ở giỏ đó (thẻ nào, câu `feedback` nào), một thao tác đúng, lúc giỏ đóng và giỏ kế mở, lúc xong (`done`).

**Chơi Discoverer: xếp vào giỏ `sort_into_groups`, các giỏ mở cùng lúc (SK-079, 28/11)** *(nháp AI)*

Khay Discoverer đã bỏ (SK-078). Khay nào thực chất là **phân nhóm** đổi sang giỏ; khay là vòng, chuỗi, tầng, thang, bảng chờ `arrange_board` (SK-080). Khung giống Explorer (mục C, `### tray` với `type: sort_into_groups`), khác ở các điểm dưới.
- **Các giỏ mở cùng lúc**, thường 3 giỏ (lộ trình mẫu dùng 3; `rules.json › discoverer.authoring.sort_group_count` cho 2–3). Không dùng từng giỏ một: với bé 7–9 tuổi chế độ đó quá dễ. Bé nhấc một thẻ rồi chọn giỏ.
- **Luật chơi** giữ như Explorer (app lo): thẻ sai không vào giỏ và nảy về kệ; thẻ đã vào giỏ là khoá; sai lần hai thì giỏ đúng sáng lên (`max_tries` = 2); xếp hết thẻ là xong, không nút Xong, không món bẫy, cộng `xp_game_complete`.
- **Thẻ:** 4–8 thẻ (`sort_item_count`), chia đều cho các giỏ, mỗi thẻ đúng một giỏ. Độ khó đến từ thẻ nằm gần ranh giới hai giỏ, không đến từ việc thêm thẻ.
- **Nhãn chữ hiện trên màn:** giỏ và thẻ có ảnh **và** chữ (bé 7–9 đọc được; Explorer chỉ hình). `label` của giỏ theo quy ước tên giỏ ở đoạn Explorer ngay trên; `label` của thẻ là tên vật, ngắn, không lộ giỏ (thẻ "Hồ móng ngựa" chứ không phải "Hồ do sông để lại" khi giỏ là "Do sông").
- **`feedback`** (bắt buộc mỗi thẻ): một câu ≤ 10 từ EN, không nói đáp án, không gọi tên giỏ. App in câu này và **không tự đọc**; bé bấm loa mới nghe, nên câu phải đọc hiểu được bằng mắt.
- **Ảnh giỏ:** như Explorer, khác loài, khác vật với mọi thẻ; ảnh giỏ không trùng ảnh thẻ (`sort_image_reused`).
- **Bậc trong lộ trình chủ đề** (SK-081): giỏ ở bài 1–2 là bậc 1, giỏ ở giữa chủ đề là bậc 2, nên bộ giỏ giữa chủ đề phải buộc bé nghĩ (theo nguyên nhân, cách hình thành) chứ không chỉ nhìn hình.
- **Tự đọc:** app tự đọc `messages.start`, `messages.done` và tên thẻ khi xem to; không đọc khi nhấc thẻ.

**Ráp hình `arrange_board` (SK-080 đợt 1, 29/11)** *(nháp AI; cú pháp dev SK-080 mục "Kết quả dev đợt 1", README content-cli)*

Bé ráp lại hình tư duy của bài: chạm thẻ trong kho rồi chạm ô (hay kéo). Một dạng, `layout` đổi hình bảng. Khung ở mục C (`### arrange`, `### q5`). Dùng ở Chơi (Explorer, Discoverer) và câu 5 (Discoverer, Scientist; Explorer khi lộ trình ghi).
- **Chọn layout theo hình dạng kiến thức**, khớp `thinking_tool` ở frontmatter (máy cảnh báo `arrange_layout_mismatch`): `sequence`, `causal_chain` → `row` (chuỗi, quá trình một chiều); `feedback_loop` → `cycle` (vòng đời, vòng nước, vòng mùa); `spectrum` → `axis` (ít → nhiều, nhỏ → to); `layer` → `stack` (tầng đất, tầng nước). Đợt 1 chỉ có bốn layout này; `tree`, `table`, `groups` chờ đợt 2. Bài là phân nhóm thì dùng giỏ `sort_into_groups`.
- **Ô và thẻ:** viết `#### slot` theo thứ tự bảng (engine sáng ô theo đúng thứ tự này); mỗi thẻ là đáp án của đúng một ô; số `#### card` bằng số `#### slot`, kể cả thẻ ô mốc. Khoá có tiền tố `arrange_` (Chơi), `q5_` (câu 5), không trùng khoá khác trong bài.
- **Số thẻ bé đặt** (= thẻ trừ ô mốc), `rules.json › <nhóm>.authoring.arrange_card_count`: Explorer 3–5 (bậc 1–2 ba thẻ, bậc 3–4 bốn tới năm thẻ), Discoverer 3–6 (có hình nền thì nên tối đa năm trên iPhone). Vòng hay hàng có ô mốc thì thêm ô cho đủ ba thẻ bé đặt (vd *Sông hồ* bài 3: năm ô, hai ô mốc hai đầu, ba thẻ).
- **`cycle` luôn có ô mốc** (`fixed`, lỗi `cycle_needs_fixed`); mũi tên cuối nối ô cuối về ô đầu, nên chỉ đặt vào vòng những chặng thật sự nối vòng (vd vòng đời chó: sinh ra → lớn dần → trưởng thành → có con; không đặt "già đi" trước ô đầu "mới sinh").
- **Mũi tên:** app luôn vẽ mũi tên giữa các ô liền nhau của `row`, `cycle`. Chỉ viết `arrow.*` khi mũi tên có nhãn (Discoverer bậc 3, vd bay hơi, ngưng tụ). Explorer không nhãn mũi tên.
- **Nhãn ô** (`label` của slot, vd tên tầng `stack` Discoverer): không lộ đáp án. Thẻ là "nước ngầm" thì nhãn tầng không viết "nước ngầm"; đặt thẻ là thứ ở trong tầng (cát ướt) để bé phải nối.
- **Ảnh:** mọi thẻ có ảnh (Explorer, Discoverer bắt buộc), crop vuông 1:1 (khung `arrange_card`); một bảng một kiểu hình (cùng ảnh chụp hay cùng giấy cắt). Hình nền `background_image` chỉ ở `stack`, `cycle`, khung 5:6, được là giấy cắt SVG của designer (`design/play-ui/export/arrange-bg/`; khoá ảnh trong file chọn ảnh là `arrange.background_image`). Thẻ `arrange_board` tính là "thẻ" trong luật dùng lại ảnh (luật khung 7, 11).
- **`feedback`** (bắt buộc ở thẻ Chơi bé phải đặt, lỗi `arrange_feedback_required`; tuỳ chọn ở câu quiz): một câu (Discoverer tối đa hai câu), Explorer ≤ 8 từ EN, Discoverer ≤ 10; nói điều nhìn thấy hay cách nghĩ về chính thẻ đó, không nói ô đúng, không "đặt ở ô hai". Explorer: app tự đọc khi thẻ nảy về. Discoverer: in ra, bé bấm loa "Nghe gợi ý" sau lần kiểm tra một.
- **Chế độ theo nhóm tuổi (app lo, biên tập không viết):** Explorer `one_slot_at_a_time`: ô sáng lần lượt theo thứ tự `slot` (`cycle` từ ô ngay sau ô mốc), bé chạm thẻ là thẻ vào ô đang sáng, sai thì nảy về, sai hai lần thì thẻ đúng sáng, không nút Xong. Discoverer `check_all`: đặt đủ rồi bấm kiểm tra; lần một sai thì ô đúng khoá, thẻ sai về kho; lần hai hiện kết quả. Chơi xong cộng `xp_game_complete`; câu 5 chấm như câu khác (`max_tries` 2, đúng khi xong mà không phải "revealed").
- **`messages.start`** (Chơi) nói cách nghĩ để bắt đầu, không nói đáp án ô đầu; có ô mốc thì nhắc ô mốc ("The sea is set."). **`messages.done`** là câu khen đúng với cả hình. Câu quiz không có `messages.*`.
- **Explorer không đọc chữ:** thẻ chỉ có ảnh; `label` là tên app đọc sau khi chạm và là nhãn VoiceOver. Màn tối đa mười lăm từ EN.
- **Kiểm trùng với Quiz:** bảng ráp ngay trước Quiz; nếu câu `order_sequence` của bài hỏi đúng cùng thứ tự, ghi dòng `>` cho PM (đổi câu đó khi mở lại Quiz). Không tự sửa câu Quiz trong lượt đổi Chơi.
- **Ghi chú cho dev, "Màn Chơi, ví dụ để kiểm":** ô nào sáng trước (Explorer) hay một bản đặt sai cho lần kiểm tra một (Discoverer), câu `feedback` nào được đọc, lúc xong.

## D. Bảng ánh xạ markdown → trường SK-001

"Máy" là lệnh `import` của `content-cli` (SK-027): đọc markdown, ghi JSON schema v1 vào `content/.build/json/`. JSON là sản phẩm dẫn xuất, không sửa tay. Máy chỉ ghi `kind` và `schema_version`, không tự điền giá trị mặc định. `[n]` là số thứ tự trong danh sách.

**Kiểu chung**

| Chỗ trong markdown | Trường SK-001 | Ghi chú |
| --- | --- | --- |
| `<tên>.en:` + `<tên>.vi:` | `Text` / `Spoken` `{ en, vi }` | Cả hai không rỗng |
| (không viết) | `Spoken.audio.en`, `Spoken.audio.vi` | Máy điền khi chạy `tts` |
| `<tên>.brief:` | `Image.brief` | Bỏ đi khi đóng gói |
| `<tên>.alt.en:` + `<tên>.alt.vi:` | `Image.alt` | Bắt buộc khi có hình |
| (không viết) | `Image.asset` | Máy điền khi chạy `assets` |
| `id:` (bài mới để trống) | `id` (`Uuid`) | Lệnh `ids` sinh và ghi vào file; đã có thì không đổi |
| tên sau `###` / sau `#### <loại>` | `key` (`Key`) | Duy nhất trong bài |
| `color:` | `ColorToken` | `do_son` · `vang_hoe` · `gi_dong` · `cham` · `nau_dat` |
| `true` / `false`, số nguyên | boolean, number | Viết thường, không ngoặc kép |
| dòng `> …`, mục Ghi chú | (không có) | Máy bỏ qua |

**Topic** (`_topic.md`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| tên file `_topic.md` | `kind: "topic"` |
| (máy ghi) | `schema_version` = 1 |
| frontmatter `id` · `slug` · `age_group` · `order` · `strand` · `level` · `is_free` · `oak_unit_ref` · `sensitive` · `archived` · `ai_draft` | trường cùng tên |
| frontmatter `difficulty.abstraction` · `.prior_knowledge` · `.misconception` · `.vocabulary` · `.science_skill` | `difficulty.*` cùng tên |
| frontmatter `prerequisites` (danh sách slug) | `prerequisite_topic_ids` (máy đổi slug → `id` của topic đó) |
| `## Tiêu đề` → `en:` / `vi:` | `title` |
| `## Câu hỏi lớn` → `en:` / `vi:` | `question` |
| `## Misconceptions` → mỗi `### <key>` | `misconceptions[]` |

**Misconception** (dưới `## Misconceptions`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| `id:` · `### <key>` | `id` · `key` (duy nhất trong chủ đề) |
| `statement.en/.vi` | `statement` (`Text`) |
| `correction.en/.vi` | `correction` (`Text`) |
| `note:` | `note` (nội bộ, một dòng) |

**Lesson** (`<nn>-<slug>.md`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| tên file `<nn>-<slug>.md` | `kind: "lesson"` |
| (máy ghi) | `schema_version` = 1 |
| frontmatter `id` · `slug` · `order` · `stage` · `est_minutes` · `sensitive` · `archived` · `ai_draft` | trường cùng tên |
| frontmatter `thinking_tool` (tuỳ chọn, đặt sau `ai_draft`; một trong mười hai giá trị ở đoạn `## Lộ trình`, SK-080) | `thinking_tool?` |
| frontmatter `cover_image` (tuỳ chọn, đặt sau `ai_draft`/`thinking_tool`): ảnh thu nhỏ của bài ở danh sách bài, là **khoá hình đầy đủ** của một hình có sẵn trong chính bài, đúng như khoá trong file chọn ảnh `content/images/<nhóm>/<chủ đề>/<slug>.json` (vd `cover_image: learn.explore.explore_insects`, `cover_image: q3.q3_river`, `cover_image: w2`); không viết khoá ngắn `explore_insects`; khoá không có trong bài là lỗi `cover_image_unknown`. Bỏ trống thì app tự chọn ảnh ở phần Học | `cover_image?` (`{ image_key }`; build thêm `asset`) |
| frontmatter `topic` (slug) | `topic_id` (máy lấy `id` trong `_topic.md` cùng thư mục) |
| `## Tiêu đề` → `en:` / `vi:` | `title` |
| `## Mục tiêu` → `en:` / `vi:` | `objective` |
| `## Ý chính` → `1.en` … `3.vi` | `key_points[0..2]` (đúng 3) |
| `## Khởi động` → mỗi `###` | `warmup[]` (0–3 QuizItem) |
| `## Học` → mỗi `###` (Scientist: `## Đọc`, cùng mục) | `learn[]` (≥ 1 block, theo thứ tự trong file) |
| `## Chơi` → một `###` | `play` (đúng 1 block) |
| `## Thí nghiệm` → `###` (0 hoặc 1, SK-101) | `experiment?` |
| `## Quiz` → mỗi `###` | `quiz[]` (đúng 6) |
| `## Câu hỏi mở` → `###` (đúng 1 ở Scientist, SK-101) | `open_response?` |
| `## Từ vựng` → mỗi `###` | `vocab[]` (4–8) |
| `## Thưởng` → `###` (0 hoặc 1) | `reward.collectible` (trống thì `reward: {}`) |
| `## Ghi chú cho hoạ sĩ`, `## Ghi chú cho dev` | (không có) |

**QuizItem, phần chung** (dưới `## Khởi động` và `## Quiz`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| `id:` · `### <key>` | `id` · `key` |
| `format:` · `version:` · `dok:` | `format` · `version` · `dok` |
| `prompt.*` · `instruction.*` · `hint.*` | `prompt` · `instruction?` · `hint` |
| `image.brief` · `image.alt.*` | `image?` |
| `explanation_correct.*` · `explanation_wrong.*` | `explanation_correct` · `explanation_wrong` |
| `misconception: <key>` | `misconception_id` (máy đổi key → `id` của misconception trong `_topic.md`) |
| (không viết) | `p_correct` (điền sau beta) |
| `recall_from.kind:` | `recall_from.kind` (bắt buộc ở Khởi động, cấm ở Quiz) |
| `recall_from.note.en/.vi` | `recall_from.note` (khi kind = `prior_knowledge`) |
| `recall_from.lesson: <slug chủ đề>/<slug bài>` | `recall_from.lesson_id` (khi kind = `lesson`; máy đổi sang `id`) |

**QuizItem, theo `format`**

| `format` | Chỗ trong markdown | Trường SK-001 |
| --- | --- | --- |
| `single_choice` | mỗi `#### option <key>`: `correct:` · `label.*` · `image.*` | `options[]`: `key` · `correct` · `label` · `image?` (đúng 1 `correct: true`) |
| `multi_choice` | như `single_choice` | `options[]` (≥ 1 đúng, ≥ 1 sai) |
| `true_false` | `answer:` · `statement.*` · `speaker:` · `labels.true.*` · `labels.false.*` | `answer` · `statement?` · `speaker?` · `labels?.true` · `labels?.false` |
| `fill_blank_bank` | `sentence.*` (ô trống `{1}`, `{2}` trong `en`, và ở đúng chỗ đó trong `vi`) · `answers: k1, k2` · mỗi `#### bank <key>`: `label.*` · `image.*` | `sentence` · `answers[]` · `bank[]`: `key` · `label` · `image?` |
| `order_sequence` | mỗi `#### item <key>`: `label.*` · `image.*` · `answer: k1, k2, k3` | `items[]`: `key` · `label` · `image?` · `answer[]` |
| `picture_bar_chart` | `chart.title.*` · `chart.unit.*` · mỗi `#### bar <key>`: `label.*` · `image.*` · `value:` · và các `#### option` | `chart.title?` · `chart.unit?` · `chart.bars[]`: `key` · `label` · `image?` · `value` · `options[]` |
| `arrange_board` (SK-080) | `layout:` · `fixed:` · `axis.low.*` · `axis.high.*` · `background_image.*` · mỗi `#### slot <key>`: `answer:` · `label.*` · `arrow.*` · `tick.*` · mỗi `#### card <key>`: `label.*` · `image.*` · `feedback.*` | `layout` · `slots[]`: `key` · `label?` · `answer` · `cards[]`: `key` · `label` · `image?` · `feedback?` · `fixed?` · `axis?` (`ends.low/high`, `ticks[]`) · `arrows?[]` (`from`, `to`, `label`) · `background_image?` (không `options`) |

**Block, phần chung** (dưới `## Học` và `## Chơi`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| `id:` · `### <key>` | `id` · `key` |
| `type:` · `version:` · `min_app_version:` | `type` · `version` · `min_app_version?` |

**Block, theo `type`**

| `type` | Chỗ trong markdown | Trường SK-001 |
| --- | --- | --- |
| `explore_groups` | `prompt.*` · `complete_when:` · mỗi `#### group <key>`: `label.*` · `color:` · `sentence.*` · `fact.*` (không bắt buộc, SK-070) · `image.*` · `examples.<n>.*` | `prompt` · `complete_when` · `groups[]`: `key` · `label` · `color` · `sentence` · `fact?` (cặp `en`/`vi`, có thì đủ hai thứ tiếng) · `image?` · `examples[n-1]` |
| `sentence_card` | `text.*` · `image.*` | `text` · `image?` |
| `arrange_board` (SK-080, `### arrange`) | `prompt.*` · `layout:` · `fixed:` · `axis.*` · `background_image.*` · `messages.start.*` · `messages.done.*` · mỗi `#### slot`, `#### card` như câu quiz `arrange_board` | `prompt` · `layout` · `slots[]` · `cards[]` · `fixed?` · `axis?` · `arrows?[]` · `background_image?` · `messages.start` · `messages.done` |
| `word_list` | `title.*` · `term_keys: k1, k2` | `title?` · `term_keys[]` (key trong `## Từ vựng`) |
| `read_passage` (SK-101, `### read` dưới `## Đọc`) | `stop.after:` · `stop.question.*` · mỗi `#### paragraph <key>`: `text.*` (từ `**…**` hay `**…**{key}` trong `text.en`) · `image.*` · `fact.*` · mỗi `#### think <key>`: `label.*` · `image.*` | `paragraphs[]`: `key` · `text` · `terms?[]` (`term_key`, `start`, `length` theo UTF-16 trên chữ đã bỏ dấu) · `image?` · `fact?` · `stop_and_think?`: `after_paragraph` · `question` · `options[]` (`key`, `label`, `image?`) |
| `home_experiment` (SK-101, `### exp` dưới `## Thí nghiệm`) | `minutes:` · `title.*` · `goal.*` · `safety.*` · `predict.question.*` · `observe.question.*` · `explanation.*` · mỗi `#### material <key>`: `material_id:` · `label.*` · mỗi `#### predict`, `#### observe <key>`: `label.*` · `image.*` · mỗi `#### step <key>`: `text.*` · `adult.*` · `image.*` | `lesson.experiment`: `minutes` · `title` · `goal` · `safety` · `materials[]` (`key`, `material_id`, `label`) · `predict` / `observe` (`question`, `options[]`) · `steps[]` (`key`, `text`, `adult?`, `image?`) · `explanation` |
| `open_response` (SK-101, `### open` dưới `## Câu hỏi mở`) | `dok: 3` · `prompt.*` · `image.*` · `hints.<n>.*` · `sample.*` · mỗi `#### point <key>`: `text.*` | `lesson.open_response`: `dok` · `prompt` · `image?` · `hints[]` · `sample_answer` · `points[]` (`key`, `text`) |
| `build_tray` (**đã bỏ, SK-078 28/11**: máy đọc qua, không đóng vào gói; dòng giữ để đọc bài cũ) | `prompt.*` · `capacity:` · `success_when:` (`all_required_and_no_limit` hoặc `fill_no_limit`, SK-072) · `messages.start.*` · `messages.full.*` (bỏ khi `fill_no_limit`) · `messages.balanced.*` · `messages.has_limited.*` · `messages.missing.<key nhóm>.*` (bỏ khi `fill_no_limit`) · mỗi `#### group <key>`: `label.*` · `color:` · `role:` · mỗi `#### item <key>`: `label.*` · `group:` · `image.*` | `prompt` · `capacity` · `success_when` · `messages.start` · `.full` · `.balanced` · `.has_limited` · `.missing.<key nhóm>` · `groups[]`: `key` · `label` · `color` · `role` · `items[]`: `key` · `label` · `group` · `image?` |

**VocabTerm** (dưới `## Từ vựng`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| `id:` · `### <key>` | `id` · `key` |
| `term.en` (từ tiếng Anh) · `term.vi` (nghĩa) | `term` |
| `example.*` | `example` |
| `image.*` | `image?` |
| `tier:` | `tier` (`core` · `extra`; để trống thì JSON không có trường này, app hiểu là `core`) |

**Collectible** (dưới `## Thưởng`)

| Chỗ trong markdown | Trường SK-001 |
| --- | --- |
| `id:` · `### <key>` | `id` · `key` |
| `set:` | `set` (key của bộ thẻ, ví dụ `food`) |
| `name.*` · `tag.*` · `fact.*` | `name` · `tag?` · `fact` ("Em có biết?") |
| `image.*` | `image` (bắt buộc) |
| `rarity:` | `rarity` (`common` · `rare`; để trống thì JSON không có trường này, app hiểu là `common`) |
