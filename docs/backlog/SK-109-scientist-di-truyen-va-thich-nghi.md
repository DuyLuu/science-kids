# SK-109 · Scientist #6 *Di truyền và thích nghi* (Inheritance and adaptation, 6 bài)

Trạng thái: in_progress · Ngày: 2026-12-05 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: `syllabus.md` mục 5 (Scientist #6, thứ tự học 8, Mức 5, mạch Thực vật & động vật); `content/scientist/di-truyen-va-thich-nghi/_topic.md` (khung SK-100); `content/syllabus.json`; `content/TEMPLATE.md` Scientist; khuôn [SK-108](SK-108-scientist-lich-su-trai-dat-va-su-song.md), [SK-107](SK-107-scientist-da-dang-su-song.md); chính sách hình; G1–G5.

## Mục tiêu
Bé 9–11 học trọn chủ đề Scientist thứ tám theo thứ tự học (6 bài): con giống bố mẹ nhưng không y hệt, di truyền hay môi trường, động vật thích nghi, thực vật thích nghi, mỏ chim trên đảo, thích nghi tốt thì sống sót; đủ hình và clip EN + VI.

## Phạm vi
- content-editor: `_topic.md` đủ mục như SK-108 (misconception có `statement`, Lộ trình sáu khối `###`, An toàn, Quy ước hình, bộ thẻ); 6 bài theo TEMPLATE Scientist; bài 6 capstone bậc 4; Khởi động ôn Discoverer *Cây sống thế nào?* bài 9, Explorer *Lớn lên*, Scientist *Vòng đời và sinh sản*, *Lịch sử Trái Đất* bài 7 (`recall_from`).
- designer, dev, ios-dev (`SK109ScientistTopic8UITests`), tester: như SK-108.
- **Luật riêng:** không bắt bé vẽ cây gia đình của chính mình, không ví dụ người trong gia đình bé (con nuôi, gia đình một bố/mẹ); ví dụ là con vật và cây. Không gen, ADN chi tiết (chỉ "thông tin truyền từ bố mẹ" mức Oak Y6); không ưu sinh, không xếp hạng chủng tộc người, không đặc điểm người gắn nhóm dân tộc. Bài 5 không xoay quanh Darwin (G2): nhắc một câu trong ô Học. Bài 6 nói chọn lọc tự nhiên qua nhiều thế hệ, không cảnh săn mồi có máu.
- Nhãn thẻ Chơi theo luật SK-116 (`arrange_label_long` EN 22 / VI 21, từ EN ≤ 10).

## Ngoài phạm vi
Biến đổi khí hậu (SK-110); publish; nghe VI, chuyên môn (ghi `cho-duy.md`).

## Tiêu chí nghiệm thu
- [ ] 6/6 bài, tên EN/VI khớp `_topic.md` và `syllabus.json`; có `lesson_id`.
- [ ] `validate --min-app-version 0.4.0 --topic-summary --key-points` 0 lỗi; `experiment_topic_count` không cảnh báo; route 0; bài 6 capstone bậc 4.
- [ ] Mọi câu, lựa chọn, đoạn, bước có hình; CC0/PD/CC BY, không AI, không chữ/nhãn hiệu/dấu ngày giờ; `image_small` 0, `image_reused` 0.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; cờ VI ghi `cho-duy.md` mục 8.
- [ ] Thí nghiệm 1–3/6, an toàn như SK-107 (không nuôi, bắt động vật; không nếm).
- [ ] Quét `fit85` 0 thẻ cắt ở chủ đề này.
- [ ] iPhone 16: chủ đề mở, 6 bài đúng thứ tự; ≥ 2 bài chơi trọn (một thí nghiệm, một capstone); mọi bài decode.

## Phụ thuộc
Soạn và hình không chặn; pipeline sau build chung SK-107 + SK-108 + SK-116 (lượt 9).

## Quyết định đã ghi
- (pm 05/12) Giữ 6 bài như `syllabus.json`, không gộp bài 3 và 4 (theo Oak). Bài 4 góc Scientist: vì sao cây có đặc điểm ấy qua nhiều thế hệ, không lặp ví dụ Discoverer *Cây sống thế nào?* bài 9 (rễ thở, thân trữ nước, lá gai chỉ được ôn ở Khởi động).
- (pm 05/12) Hai content-editor: A `_topic.md` + bài 1–3, B bài 4–6. Dùng lại quyết định SK-102–SK-108.
- (content-editor A 05/12) Viết lại `_topic.md` đủ mục (Misconceptions ba key có `statement`, Lộ trình sáu khối `###`, Ranh giới G4, An toàn, Quy ước hình, Thẻ thưởng, Lệch Oak) và bài 1–3 (`ai_draft: true`, mọi `id:` trống; `id` chủ đề giữ nguyên). Tên và thứ tự sáu bài giữ nguyên như `syllabus.json`; không đề xuất đổi. Khối Lộ trình 04–06 là khung tạm (giá trị hợp lệ để máy đọc được), chờ B đề xuất.
- (content-editor A 05/12) Chơi và bậc bài 1–3:
  - Bài 1 `axis` bậc 1 có mốc (`spectrum`): năm ô "ít trắng → nhiều trắng", mèo mẹ đen trắng đặt sẵn ở **giữa** (ô ba), bé đặt bốn mèo con cùng lứa, hai con ít trắng hơn mẹ, hai con nhiều hơn. Lý do: thấy ngay "cùng bố mẹ mà mỗi con một khác, rải hai bên mẹ" (ý chính hai, từ `variation`). Bỏ `stack` cây gia đình: cây có nhánh không vẽ được bằng `stack` một ô một thẻ, và xếp đời theo tuổi thì quá dễ, không dạy di truyền. Cây gia đình ngựa nằm ở đoạn bốn và câu hỏi mở.
  - Bài 2 `row` bậc 1 có mốc (`causal_chain`): hồng hạc non xám nở ra (mốc) → ăn tôm nhỏ và tảo → chim non ửng hồng → chim lớn hồng tươi → con của nó nở ra màu xám. Lý do: một chuỗi vừa cho thấy đặc điểm do môi trường (thức ăn), vừa bác ý sai "đặc điểm có được thì truyền" ở thẻ cuối; ví dụ chung thế giới, không ví dụ người.
  - Bài 3 `axis` bậc 2 không mốc (`spectrum`): bốn loài cáo "nơi lạnh hơn → nơi nóng hơn" theo cỡ tai và lông (cáo Bắc Cực → cáo đỏ → cáo kit → cáo fennec). Lý do: bé suy nơi sống từ đặc điểm (kỹ năng Scientist), đào sâu cặp hai cáo của Explorer *Nơi sống trên Trái Đất* thành một dải bốn loài.
  - Dãy A: axis · row · axis; bậc 1 · 1 · 2. Bài 4 không được `axis`.
- (content-editor A 05/12) Thí nghiệm: chỉ bài 1, "Measure a handful of beans" · "Đo một nắm hạt đậu" (`seeds`, `ruler`, `squared_paper`, `pencil`; `minutes: 15`; bé đo mười hạt đậu khô cùng loại, xếp ngắn tới dài, thấy biến dị). Lý do: đồ khô, an toàn, không cần người lớn làm thay; nối Chơi bài 1 (cũng xếp từ ít tới nhiều). Không trùng *Đa dạng sự sống* bài 7 (phân loại hạt khác loài) và *Vòng đời* bài 6 (ủ hạt nảy mầm). Bài 2, 3 không thí nghiệm, để B còn chỗ (cả chủ đề tối đa ba).
- (content-editor A 05/12) Misconception (mỗi bài q6 lời Na): bài 1 `offspring_identical` ("mèo con cùng bố mẹ giống hệt nhau"), bài 2 `acquired_traits_inherited` ("cây bị gió uốn cong cho hạt mọc thành cây cong"; đoạn bốn bác bằng ngựa có sẹo và hồng hạc, q6 dùng ví dụ thứ ba để bé tự suy), bài 3 `adapt_by_wanting` ("ao cạn thì cá mọc chân"). Lý do: ba ý sai bền về di truyền và thích nghi, đều có ví dụ không phải người. Ứng viên cho B ghi ở dòng `>` đầu mục Misconceptions.
- (content-editor A 05/12) Dãy format Quiz: bài 1 tf·sc·fbb·mc·sc·tf; bài 2 sc·tf·os·fbb·sc·tf (`order_sequence` bắt buộc của chủ đề: các bước phép thử công bằng, khác chuỗi Chơi); bài 3 tf·fbb·sc·mc·sc·tf. `multi_choice`: bài 1 **hai** đáp án đúng, bài 3 **ba**, bài 2 không có.
- (content-editor A 05/12) Bộ thẻ mới `adaptations`, tên "Adaptation cards" · "Thẻ thích nghi" (khoá chưa có trong `Localizable.xcstrings`). Thẻ bài 1–3: `white_lion` (`rare`, hai sư tử vàng sinh con trắng: di truyền ẩn trong gia đình, nói không cần gen), `hydrangea` (common, cẩm tú cầu đổi màu theo đất: môi trường), `wood_frog` (common, ếch rừng đông cứng qua mùa đông: thích nghi). B còn đúng **một** `rare`.
- (content-editor A 05/12) Luật riêng: không ví dụ người, không cây gia đình của bé (cây gia đình chỉ của ngựa); không gen, ADN (chữ trẻ đọc dùng "information passed from parents"); không chọn giống vật nuôi, không chủng tộc; vết sẹo vẽ là vệt nhạt đã lành, không máu; nguỵ trang nói "trốn khỏi chim đói", không cảnh săn. Ví dụ Việt Nam duy nhất (ếch đồng vùi bùn mùa khô, bài 3 đoạn bốn) đứng cạnh ếch ở Úc (G5).
- (content-editor A 05/12) Theo SK-108: alt EN ≤ 10 từ, `hint` một câu, `statement` ≤ 15 từ, câu hỏi mở ≤ 15 từ; nhãn thẻ Chơi theo SK-116 (EN ≤ 22, VI ≤ 21, từ EN ≤ 10; dài nhất "Kitten in white socks" 21, "Its chick hatches grey" 22, "Mèo con đi tất trắng" 20, "Con nó nở ra màu xám" 20); `feedback`, `messages` Chơi ≤ 78 EN / ≤ 100 VI (dài nhất EN 75, VI 79, đếm tay). Chưa chạy content-cli.
- (content-editor B 05/12) Viết bài 4–6 (`ai_draft: true`, mọi `id:` trống, tên EN/VI khớp `syllabus.json`). Thêm ba key misconception vào cuối mục Misconceptions của `_topic.md` (sau `adapt_by_wanting`); không sửa vùng khác của `_topic.md`.
- (content-editor B 05/12) Chơi và bậc bài 4–6:
  - Bài 4 `stack` bậc 2 không mốc (`layer`): bốn tầng rừng mưa từ trên xuống (cây vươn khỏi tán → lan biểu sinh trên cành → lá mũi nhỏ giọt dưới tán → cây non nền rừng), nền `rainLayers`. Lý do: góc Scientist, mỗi tầng một điều kiện sống nên một đặc điểm thích nghi; không trùng rễ thở, thân trữ nước, lá gai của Discoverer *Cây sống thế nào?* bài 9 (chỉ ôn ở Khởi động w1). Kề bài 3 `axis`, không trùng.
  - Bài 5 `row` bậc 2 sáu ô không mốc (`causal_chain`): hạn hán → hạt nhỏ hết → còn hạt cứng → mỏ to tách được → chim mỏ to sống sót → đẻ con mỏ to. Lý do: chuỗi nhân quả của bằng chứng thật; sáu ô không mốc là bậc 2 (đề xuất hạ từ khung tạm bậc 3 vì `row` không có dạng bậc 3 riêng ở bảng SK-081).
  - Bài 6 `cycle` bậc 4 `capstone: true` (`feedback_loop`): sáu ô, ô một đặt sẵn (nhiều con non → khác nhau chút ít → con hợp nơi sống → sống sót → truyền đặc điểm → cả nhóm đổi dần, rồi lại nhiều con non), nền `selectionRing`, một ví dụ bọ cánh cứng xuyên suốt. Cả chủ đề bốn dạng: axis, row, stack, cycle.
- (content-editor B 05/12) Dãy format Quiz: bài 4 sc·fbb·tf·mc·sc·tf (khác bài 3); bài 5 tf·sc·fbb·mc·sc·tf; bài 6 tf·os·fbb·mc·sc·tf (`order_sequence` bốn thẻ thế hệ bọ). `multi_choice`: bài 4 **ba** đáp án đúng, bài 5 **một**, bài 6 **hai**. Cả chủ đề: hai×2, ba×2, một×1, không số nào quá một nửa.
- (content-editor B 05/12) Thí nghiệm: chỉ bài 6, "Hidden beetles" (`paper`, `crayons`, `soil`, `tray`; `minutes: 15`): bé tô bọ giấy nhiều màu, rải trên khay đất, người nhặt nhanh tới khi còn mười, mỗi con còn lại thêm một con cùng màu, ba vòng. Lý do: mô hình chọn lọc, không động vật thật, không cảnh săn (người nhặt, không phải chim ăn). Bỏ gợi ý "mỏ chim là dụng cụ" ở bài 5 vì kẹp, đũa không có trong `material_ids` và dễ thành trò chơi lấp ý chính. Cả chủ đề hai thí nghiệm trên sáu.
- (content-editor B 05/12) Misconception (q6 lời Na): bài 4 `plants_grow_features_when_needed` ("trồng cây nào vào đất nghèo cũng sẽ bắt côn trùng"; góc cây, không lặp `adapt_by_wanting`), bài 5 `beaks_grew_in_drought` ("mỏ từng con to ra trong mùa hạn"), bài 6 `fittest_means_strongest` ("chỉ con to nhất, khoẻ nhất mới sống sót").
- (content-editor B 05/12) Thẻ thưởng (bộ `adaptations`): `nepenthes_rajah` (common), `woodpecker_finch` (common), `peppered_moth` (**rare**, thẻ capstone). Cả chủ đề hai rare: `white_lion`, `peppered_moth`.
- (content-editor B 05/12) Luật riêng: Darwin đúng một câu ở bài 5 đoạn ba; không ví dụ người; không gen, ADN; không cảnh săn (bướm, bọ "bị chim nhìn thấy", không cảnh chim mổ); ví dụ chung thế giới (rừng mưa, đầm lầy, quần đảo Galápagos, rùa biển, bồ công anh). Từ core B: drip tip, canopy, epiphyte, carnivorous (b4, extra pitcher plant); finch, beak, crack, record (b5); compete, natural selection, pass on, evolution (b6, extra best-suited). Tránh ví dụ A đã dùng làm ví dụ chính.
- (content-editor B 05/12) Theo SK-108, SK-116: alt EN ≤ 10 từ, `hint` một câu ≤ 15 từ, `statement` ≤ 15 từ; nhãn Chơi EN ≤ 22, VI ≤ 21 (dài nhất "More big beaks survive" 22, đúng mức); `feedback`, `messages` ≤ 78 EN / ≤ 100 VI (đếm tay). Chưa chạy content-cli.

- (pm 05/12, lượt 9) Trả lời A, B: (1) Nhận dãy Chơi axis·row·axis·stack·row·cycle, bậc 1·1·2·2·2·4, thí nghiệm bài 1 + 6; bài 5 hạ bậc 2. A chép Lộ trình 04–06 của B vào `_topic.md` và sửa dòng `>` chung. (2) Giữ `litter` ở bài 1 (từ khoá Oak; nghĩa khác đã rõ nhờ hình mèo con), không đổi Discoverer. (3) Bướm đêm: bài 3 chỉ là nguỵ trang (một thẻ), bài 6 bướm sâu đo là bằng chứng chọn lọc; A đổi ví dụ nguỵ trang bài 3 sang loài khác nếu đang cũng là bướm sâu đo. (4) Thuật ngữ VI và số liệu [CẦN KIỂM] giữ cờ, không chặn pipeline; ghi `cho-duy.md` mục 9.
- (content-editor A 05/12, lượt 9) Làm theo pm: (1) `_topic.md` Lộ trình 04–06 chép đúng đề xuất B (bài 5 bậc 2), dòng `>` chung đổi thành Chơi axis·row·axis·stack·row·cycle, bậc 1·1·2·2·2·4, thí nghiệm bài 1 và 6, dãy format và `multi_choice` cả sáu bài; cập nhật luôn Misconceptions (bỏ ứng viên), Ranh giới (24 từ core), An toàn (thí nghiệm bài 6), Quy ước hình (kit của B), Thẻ thưởng. (2) Bài 3 thẻ `q2_camouflage` trước là bướm đêm trên vỏ cây (trùng hình bướm sâu đo bài 6) → đổi sang bướm lá *Kallima* giữa lá khô; sửa brief, alt EN/VI, ghi chú hoạ sĩ, thêm [CẦN KIỂM] tên VI "bướm lá". (3) Rà chéo: sáu thẻ đều `set: adaptations`, hai `rare` (`white_lion`, `peppered_moth`); 24 từ core không trùng giữa bài; mọi `recall_from` trỏ đúng file có thật; key misconception ở q6 sáu bài khớp sáu key `_topic.md`; dãy format, `multi_choice`, `fixed` khớp Lộ trình. Ghi nhận không sửa: `crack` (bài 5) trùng chữ khác nghĩa với Discoverer *Đá và đất* bài 6 (như `litter`); `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian` được ôn ba lần (bài 3 w2, bài 5 w1, bài 6 w2) và `vong-doi-va-sinh-san/hat-hay-canh` hai lần (bài 1 w2, bài 4 w2), câu hỏi khác nhau nên giữ. Chưa chạy content-cli.
- (designer 2 05/12, lượt 9) Hình bài 4–6, làm như SK-108:
  - Kit riêng `design/illustrations/di-truyen-va-thich-nghi/kit46.mjs`. Kit này import mảnh chung từ `lich-su-trai-dat-va-su-song/kit14.mjs` và `kit57.mjs`; không sửa kit nào của người khác, không đụng kit hay file của designer 1.
  - Mỗi bài một script: `bai4.mjs` (31 hình), `bai5.mjs` (36), `bai6.mjs` (43). SVG nằm ở `design/illustrations/di-truyen-va-thich-nghi/svg/`, JPEG ở `content/images/own/di-truyen-va-thich-nghi/`.
  - Script chặn stroke, gradient, chữ và mũi tên.
- (designer 2 05/12) Bốn mẫu mới:
  - `rainLayers`: nền `stack` 5:6, bốn tầng rừng mưa bằng lớp giấy chồng.
  - `islandFinch`: một chú chim sẻ đất nâu sẫm dùng cho mọi hình bài 5. Chỉ đổi mỏ (deep, mid, small, thin, long, flat, hooked) hoặc tô sáng một bộ phận.
  - `selectionRing`: nền `cycle` 5:6, vòng mảnh giấy, không mũi tên.
  - `beetleSoil`: bọ to khoảng 2–3 lần thân chuẩn. Màu `hide` gần màu đất để bọ nâu thật sự lẫn vào đất; xanh, đỏ, vàng thì nổi rõ.
  - Không có cảnh chim mổ: chim chỉ là bóng mờ bay qua hoặc bay đi.
- (designer 2 05/12) Ảnh thật, 13 ảnh khác nhau, đều Commons. Đã xem ảnh lớn: không chữ, nhãn hiệu, dấu ngày giờ, thước, người hay tay; không vòng chân chim.
  - Bài 4:
    - read_p1: cự sam con, NPS, PD.
    - read_p2: giọt nước ở chóp lá, Wilfredor, CC0.
    - read_p3: dương xỉ và rêu trên cành, Eye Steel Film, CC BY 2.0.
    - read_p4 (cũng dùng cho q3 và bài 5 w2): *Nepenthes veitchii*, geoff mckay, CC BY 2.0.
    - q6: bẫy ruồi ở Green Swamp, Judy Gallagher, CC BY 2.0.
    - vocab.canopy: CSIRO, Robert Kerton, CC BY 3.0.
    - reward: *Nepenthes rajah* ở Kinabalu, Dick Culbert, CC BY 2.0.
    - w1: ảnh rễ thở cây mắm của Discoverer, chép nguyên mục vì `same_as` không trỏ sang nhóm tuổi khác.
  - Bài 5:
    - read_p1: *Geospiza fortis*, Andrew Katsis, CC BY 4.0.
    - read_p3: đảo Daphne Major, Inas, CC0. Bỏ bản vẽ dự phòng.
    - q6: chim sẻ đất lớn cận cảnh, Peter Wilton, CC BY 2.0.
  - Bài 6:
    - read_p1: rùa Olive Ridley con, Bethany McCarter, CC BY 4.0.
    - q1: bồ công anh, Phil Sellens, CC BY 2.0.
    - q6: *Xylotrupes*, Donald Hobern, CC BY 2.0. Bọ đứng trên mặt gỗ vì không có ảnh hợp lệ nào chụp bọ đậu trên cành.
- (designer 2 05/12) Ba chỗ vẽ thay ảnh vì không có ảnh hợp lệ:
  - Bài 5 q1, chim sẻ xương rồng trên *Opuntia* có hoa: ảnh CC BY duy nhất chụp chim đậu trên cọc bê tông.
  - Bài 5 `reward.woodpecker_finch`: không ảnh CC0/CC BY nào có chim ngậm que hay gai.
  - Bài 6 `reward.peppered_moth`: không ảnh CC0/CC BY nào có cả hai dạng trong một khung; ảnh CC BY chỉ có một con mỗi ảnh, nhiều ảnh khác là BY-SA. Hình vẽ khác hình đoạn bốn: bố cục vuông, hai bướm cạnh nhau trên vỏ cây trung tính.
- (designer 2 05/12) Kết quả kiểm `images fetch` và `images check`:
  - `images fetch` ba file: 0 lỗi.
  - `images check` chạy trên bản chép đã chạy `ids` (md thật còn `id:` trống), cache `content/.images`: lệch khung 0 · image_small 0 · image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0).
  - Ảnh nhỏ nhất là reward rajah 983×983, vẫn trên 600.
- (designer 1 05/12, lượt 9) Hình bài 1–3, làm như SK-108:
  - Kit riêng `design/illustrations/di-truyen-va-thich-nghi/kit13.mjs` cùng ba script `bai1.mjs` (41 hình), `bai2.mjs` (38), `bai3.mjs` (37). Tổng 116 hình vẽ. Không import hay sửa `kit46.mjs` và bai4–6 của designer 2. Chỉ import, không sửa, mảnh đã có từ `vong-doi-va-sinh-san/kit14.mjs`, `kit58.mjs`, `lich-su-trai-dat-va-su-song/kit57.mjs` (ngựa), `anh-sang-bong-va-cau-vong/kit14.mjs` (cú), `khi-hau-tren-trai-dat/kit14.mjs` (chim cánh cụt), `kit57.mjs` (linh dương), `bao-ve-thien-nhien/kit14.mjs` (chim nhỏ). `run()` chặn stroke, gradient, chữ, marker.
  - Mẫu theo `_topic.md`: `kittenLitter` (`catSit` / `catLie`, mảng trắng cắt trong khuôn thân nên các mèo con chỉ khác lượng lông trắng), `horseTree` (đầu ngựa trong ô tròn, dải giấy nối, không mũi tên), `beanPaper`, `flamingoStory` (cùng nền hồ, năm chặng xám → hồng nhạt → hồng), `twoPots`, `foxFour` (bốn đầu cáo nhìn thẳng, cùng cỡ đầu; tai cao 64 · 140 · 220 · 330 nên mỗi bậc tăng rõ; cáo Bắc Cực lông xù và cổ lông trắng).
  - Mẫu mới bài 3: `polarBear` (một dáng gấu cho w1, q5: lông dày, tai to, gầy lông ngắn, da hồng, mặt cắt lông và mỡ), `camel`, `jerboa` (ngồi, chạy, cuộn ngủ, chui hang), `seal` (có mặt cắt lớp mỡ kem), `walrus`, `muskOx`, `pika`, `jackrabbit`, `leafInsect`, `kallima`, `lizardLift`. Không cảnh săn: thằn lằn chỉ nhìn bọ, gấu chỉ nóng, hải cẩu nằm một mình.
  - Vẽ thay ảnh: bài 1 `w2` (cành giâm ra rễ trong cốc nước). Không tìm được ảnh CC0/CC BY nào không có chữ, không tay, nên vẽ `cuttingGlass`.
- (designer 1 05/12) Ảnh thật, 32 ảnh khác nhau, đều Commons. Đã xem ảnh lớn: không chữ, nhãn hiệu, dấu ngày giờ, thước, người hay tay; con vật hoang dã không chuồng, lưới.
  - Bài 1 (14): w1 đồng cỏ ven nước (USFWS, PD); w1_foal (Ben Stephenson, CC BY 2.0); w1_tadpole (USFWS, PD); w1_caterpillar (USFWS, PD); w1_ladybird_larva (gailhampshire, CC BY 2.0); read_p1 ngựa mẹ, ngựa con (Bernard Spragg, CC0); read_p3 bốn mèo con (Pieter Lanser, CC BY 2.0); read_p5 ngựa vằn (safaritravelplus, CC0); q1 vịt mẹ, vịt con (Mark Harkin, CC BY 2.0); q6 mèo đen trắng (999real, CC0); vocab.inherit (Jeanne Menjoulet, CC BY 2.0); vocab.variation tám bọ rùa châu Á khác màu, khác chấm (Pbech, CC0); vocab.litter cáo con (Mike Baird, CC BY 2.0); reward.white_lion (Tony Hisgett, CC BY 2.0). `exp_obs_*` dùng `same_as` `exp_pred_*`.
  - Bài 2 (8): w2 chậu cây bậu cửa (Nathan Fertig, CC0, cắt bỏ ấm trà); read_p1 hổ mẹ, hổ con (Mathias Appel, CC0); read_p2 hồng hạc con xám cạnh hồng hạc lớn (Martin Pettitt, CC BY 2.0, vòng chân không có chữ đọc được); q6 cây gió uốn (Margaret Anne Clarke, CC BY 2.0); vocab.environment ếch trên lá súng (John Tann, CC BY 2.0); vocab.diet gấu trúc (Chen Wu, CC BY 2.0); vocab.pigment cà rốt (woodleywonderworks, CC BY 2.0); reward.hydrangea (Gustamons, CC0). `q2` dùng `same_as` `learn.read.read_p3`.
  - Bài 3 (10): w2 đàn ngựa hoang Mông Cổ (A. Omer Karamollaoglu, CC BY 2.0); read_p1 lạc đà một bướu (Tamar Assaf, PD); read_p3 bọ que trên cành (DSIR/NZAC, CC BY 4.0); q1 báo tuyết hoang dã (USAID, PD, cắt viền); q6 vũng cạn bùn nứt (Forest & Kim Starr, CC BY 3.0 us); vocab.adaptation chân lạc đà trên cát (Lunna Campos, CC BY 2.0); vocab.blubber hải cẩu râu trên băng (David Stanley, CC BY 2.0); vocab.camouflage cú sừng lớn lẫn vào vỏ cây (NPS, PD); vocab.behaviour đàn chồn đất ở Kalahari (Amada44, PD); reward.wood_frog (Judy Gallagher, CC BY 2.0).
  - Ví dụ nguỵ trang bài 3 đã đọc lại bản cuối của A trước khi vẽ: bọ que (ảnh), bọ lá (q2), bướm lá *Kallima* giữa lá khô (`q2_camouflage`, không vỏ cây, không bướm đêm), cú trên thân cây (q3 vẽ, vocab ảnh). Không trùng bướm sâu đo bài 6.
- (designer 1 05/12) Kết quả kiểm: `images fetch` ba file `con-giong-bo-me.json`, `di-truyen-hay-moi-truong.json`, `dong-vat-thich-nghi.json` 0 lỗi (32 ảnh, 116 hình vẽ). `images check` trên bản chép đã chạy `ids`, cache `content/.images`: lệch khung 0 · image_small 0 · image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0). Không chạy tts hay build.
- (content-editor 05/12, lượt 9) Áp đề xuất designer 1 và 2 (làm thay A và B): sửa alt EN/VI, brief, ghi chú hoạ sĩ cho khớp hình đã chọn ở bài 1 (`w2` [hình vẽ] `cuttingGlass`, `white_lion` cỏ xanh, `vocab.variation` tường xám, rút `read_p2`), bài 2 (rút alt `read_p3`/`q2`, `read_think_smaller`, `read_p4`, `read_p5` về ≤ 10 từ), bài 3 (`read_p1` sa mạc sỏi, `q1` sườn núi đá không tuyết, `vocab.behaviour` đứng canh), bài 4 (`read_p3` và `vocab.epiphyte` dương xỉ + rêu; câu ví dụ `epiphyte` đổi phong lan → dương xỉ cho khớp hình; thẻ rajah nền rừng), bài 5 (`read_p1` và `vocab.finch` đất núi lửa; `read_p3` ảnh thật; `q1` và `woodpecker_finch` [hình vẽ]), bài 6 (`q6` mặt gỗ; `peppered_moth` [hình vẽ]; ghi chú `camouflage` bài 3 thành khẳng định). Không đổi khoá, `id:`, DOK, đáp án; chưa chạy content-cli.

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor A 05/12) → content-editor B:
  - Lộ trình 04–06 trong `_topic.md` đang là khung tạm của A (04 `stack` bậc 2, 05 `row` bậc 3, 06 `cycle` bậc 4 capstone; q5 sc, q6 tf). B gửi đề xuất ở đây (thinking_tool, play, q5, q6, tier, một dòng tóm tắt), A ghi đúng như B chốt; B không cần sửa vùng Lộ trình.
  - Kề nhau: bài 3 của A là `axis` → bài 4 **không** `axis`; dãy format bài 4 khác tf·fbb·sc·mc·sc·tf. Cả chủ đề cần ít nhất ba dạng: A mới có `axis`, `row`, nên bài 4–6 cần ít nhất một `stack` hoặc `cycle`.
  - `multi_choice` của A: bài 1 hai đáp án đúng, bài 3 ba. B có một câu thì nên là **một** đáp án đúng; có hai câu thì một câu một đáp án, một câu hai hoặc ba (không số nào quá một nửa).
  - Thí nghiệm: A một (bài 1). B được thêm tối đa hai. Gợi ý bài 5 "mỏ chim là dụng cụ" (`spoon`, `straw`, `rice`, `seeds`, `cup`); nếu bài 6 dùng trò "tìm mẩu giấy màu trên nền hoa văn" thì nhớ không có cảnh săn mồi.
  - Thẻ thưởng: bộ `adaptations` ("Adaptation cards" · "Thẻ thích nghi"); A đã dùng một `rare` (`white_lion`), B còn đúng một `rare`.
  - Misconception: A đã dùng `offspring_identical`, `acquired_traits_inherited`, `adapt_by_wanting`. Ứng viên cho B ở dòng `>` đầu mục Misconceptions (bài 6 "kẻ thích nghi tốt nhất là kẻ khoẻ nhất" hợp chữ "fittest"). B thêm key ngay sau `adapt_by_wanting`.
  - Từ core A đã dùng (bài sau không in đậm): inherit, variation, litter, family tree, environment, diet, pigment, scar, adaptation, blubber, camouflage, behaviour. Bài 6 nên dùng lại `variation`, `inherit`, `adaptation` (không in đậm) để nối ba bài đầu.
  - Ví dụ A đã dùng (B tránh lặp làm ví dụ chính): mèo con cùng lứa, bò mẹ bò bố và bê, cây gia đình ngựa, ngựa vằn sọc, hồng hạc, hai cành giâm nắng và râm, hướng dương, lạc đà, hải cẩu, bọ que, bọ lá, bốn loài cáo, ếch vùi bùn, thằn lằn nhấc chân, gấu Bắc Cực, báo tuyết.
- (content-editor A 05/12) → pm:
  - Thuật ngữ VI cần người chuyên môn chốt (đều ghi [CẦN KIỂM] trong bài): "biến dị" (`variation`; sách Sinh học lớp chín dùng, có thể nặng với bé chín tới mười một tuổi), "cây gia đình" (`family tree`, thay "sơ đồ phả hệ"), "tập tính" (`behaviour`), "đặc điểm thích nghi" (`adaptation`), "chế độ ăn" (`diet`), "sắc tố", "cáo kit" (*Vulpes macrotis*), "thỏ pika", "ếch rừng", "bò xạ hương", "chồn đất".
  - Số liệu, khẳng định chưa mở nguồn: bê "black baldy", vệt trắng mặt ngựa di truyền, kiểu sọc ngựa vằn, lượng trắng ở mèo hai màu, hồng hạc hồng sau hai tới ba năm, cẩm tú cầu đổi màu theo độ chua của đất, quy tắc Allen cho bốn loài cáo, ếch đồng Việt Nam vùi bùn mùa khô (nếu không xác nhận được, bài 3 đoạn bốn có câu thay "Some frogs in Asia…" ghi sẵn), thằn lằn cát Namib nhấc chân, ếch rừng đông cứng, sư tử trắng do biến thể lặn. Không chặn pipeline.
  - `litter` (lứa con) ở bài 1 trùng chữ với `litter` (rác) ở Discoverer *Bảo vệ thiên nhiên* bài 4; hai nhóm tuổi, hai nghĩa, key riêng mỗi bài. A giữ vì đây là từ khoá Oak Y6 và câu q3 dùng; pm thấy cần thì đổi sang `identical`.
- (content-editor A 05/12) → designer:
  - Kit giấy cắt mới bài 1–3: `kittenLitter` (mèo mẹ đen trắng, bốn mèo con chỉ khác lượng lông trắng; Chơi và Dừng lại nghĩ bài 1), `horseTree` (cây gia đình ngựa ba đời, dải giấy nối, không mũi tên), `beanPaper` (thí nghiệm bài 1), `flamingoStory` (năm chặng hồng hạc, bài 2), `twoPots` (bài 2), `foxFour` (bốn cáo cùng góc, cùng cỡ đầu, tai tăng dần rõ từng bậc; quan trọng nhất cho Chơi bài 3).
  - Ảnh khó tìm: ấu trùng bọ rùa rõ nét; lứa mèo con nhiều màu không tay người; sư tử trắng không chuồng, hàng rào (không có thì vẽ giấy cắt); hồng hạc con xám cạnh hồng hạc lớn; hổ mẹ và hổ con, báo tuyết, gấu trúc, chồn đất không chuồng; cây bị gió uốn không hàng rào; ao cạn không cá chết.
  - Không người, không tay, không cảnh săn; sẹo là vệt nhạt đã lành; gấu da trần (bài 3 w1) là hình tưởng tượng dễ thương.
- (content-editor A 05/12) → dev:
  - Chạy `ids` theo thứ tự `_topic.md` (ba key misconception mới) → bài 1 → 2 → 3 (bài 2 w1 trỏ bài 1), rồi bài 4–6 của B. Gắn `lesson_id` vào `syllabus.json` khoá `evolution-and-inheritance`.
  - Bold cần máy xác nhận: `**family tree**` (cụm, key `family_tree`), `**pigments**{pigment}`, `**Camouflage**`, `**Behaviour**` (viết hoa đầu câu).
  - Nhờ máy đếm các chỗ sát mức: bài 2 đoạn năm EN (khoảng 273), đoạn hai VI (khoảng 263); bài 1 đoạn ba EN (khoảng 267); câu Dừng lại nghĩ bài 3 (mười lăm từ); nhãn Chơi "Its chick hatches grey" (hai mươi hai ký tự, đúng mức) và lời Chơi bài 2 `arrange_eat` (EN khoảng 75, VI khoảng 79); quét `fit85` ba bảng Chơi.
  - In bảng `validate --key-points` cho bài 1–3 và dán vào dòng `>` dưới Ý chính.
- (content-editor A 05/12) → ios-dev: thêm khoá `collectible.set.adaptations` ("Adaptation cards" · "Thẻ thích nghi").
- (content-editor B 05/12) → content-editor A: đề xuất Lộ trình 04–06 (A ghi vào `_topic.md`):
  - `04-thuc-vat-thich-nghi`: thinking_tool `layer`, play `arrange_board/stack`, q5 `single_choice`, q6 `true_false`, tier 2. Tóm tắt: `stack` bốn tầng rừng mưa không mốc; ý: lá mũi nhỏ giọt, cây biểu sinh, cây ăn thịt ở đất nghèo; cây hợp nơi sống cho nhiều hạt nên đặc điểm lan qua nhiều thế hệ. Khởi động w1 ôn Discoverer *Cây sống thế nào?* bài 9 (rừng ngập mặn), w2 ôn *Vòng đời* bài 5. Từ core drip tip, canopy, epiphyte, carnivorous (extra pitcher plant). Misconception `plants_grow_features_when_needed`; `multi_choice` ba đúng. Không thí nghiệm. Thẻ `nepenthes_rajah` (common).
  - `05-mo-chim-tren-dao`: `causal_chain`, `arrange_board/row`, sc, tf, tier **2** (không phải 3). Tóm tắt: `row` sáu ô không mốc, chuỗi mùa hạn trên đảo; ý: mỏ khác hợp thức ăn khác; hạn hán chim mỏ to sống sót và đẻ con; qua nhiều thế hệ một loài thành nhiều loài. Darwin một câu. Khởi động w1 ôn *Lịch sử Trái Đất* bài 7, w2 ôn bài 4. Từ core finch, beak, crack, record. Misconception `beaks_grew_in_drought`; `multi_choice` một đúng. Không thí nghiệm. Thẻ `woodpecker_finch` (common).
  - `06-thich-nghi-tot-thi-song-sot`: `feedback_loop`, `arrange_board/cycle`, sc, tf, tier 4, `capstone: true`. Tóm tắt: `cycle` sáu ô, ô một đặt sẵn, vòng chọn lọc của bọ cánh cứng; ý: sinh nhiều con hơn số sống được, mỗi con khác chút ít; con hợp nhất sống sót và truyền đặc điểm (chọn lọc tự nhiên); qua nhiều thế hệ sinh vật tiến hoá. Khởi động w1 ôn bài 5, w2 ôn *Lịch sử Trái Đất* bài 7, w3 ôn *Vòng đời* bài 8. Từ core compete, natural selection, pass on, evolution (extra best-suited). Misconception `fittest_means_strongest`; `multi_choice` hai đúng; q2 `order_sequence`. **Thí nghiệm** "Hidden beetles". Thẻ `peppered_moth` (**rare**). Câu hỏi mở trả lời lại Câu hỏi lớn.
  - Dòng `>` chung của Lộ trình nên cập nhật: dạng Chơi axis · row · axis · stack · row · cycle (bốn dạng); bậc 1 · 1 · 2 · 2 · 2 · 4; thí nghiệm bài 1, 6; `order_sequence` thêm ở bài 6 q2.
  - A có ví dụ bướm đêm trên vỏ cây (thẻ nguỵ trang bài 3); bài 6 dùng bướm sâu đo bạch dương làm bằng chứng chọn lọc (hai dạng màu đổi tỉ lệ qua thế hệ), không dạy lại nguỵ trang. A thấy trùng thì báo.
- (content-editor B 05/12) → dev:
  - Chạy `ids` sau bài 1–3: `_topic.md` (ba key mới của B) → bài 4 → 5 → 6 (bài 5 w2 trỏ bài 4, bài 6 w1 trỏ bài 5).
  - Bold cần máy xác nhận: `**drip tip**`, `**pitcher plant**` (cụm), `**natural selection**`, `**pass on**`, `**best-suited**` (có gạch nối, key `best_suited`), `{epiphyte}` dạng số nhiều.
  - Nhờ máy đếm chỗ sát mức: nhãn Chơi bài 5 "More big beaks survive" (hai mươi hai ký tự, đúng mức); đoạn đọc dài nhất mỗi bài (đếm tay dưới mức); quét `fit85` ba bảng Chơi (bài 5 sáu ô `row`, bài 6 sáu ô `cycle`).
  - TTS VI: "Sác-lơ Đác-uyn" (Charles Darwin), "Ga-la-pa-gốt" (Galápagos) đã viết phiên âm sẵn trong chữ VI; nhờ nghe thử.
- (content-editor B 05/12) → designer:
  - Kit giấy cắt mới bài 4–6: `rainLayers` (nền `stack` bốn tầng rừng mưa), `islandFinch` (chuỗi sáu ô mùa hạn, cùng một con chim sẻ đất, mỏ to nhỏ rõ), `selectionRing` (nền `cycle`), `beetleSoil` (bọ cánh cứng nâu, xanh trên đất nâu; Chơi, đoạn hai, thí nghiệm, q2).
  - Ảnh khó tìm: *Nepenthes rajah* ngoài tự nhiên; bướm sâu đo bạch dương hai dạng (nhiều ảnh là CC BY-SA, cần CC0, CC BY hay vẽ); chim sẻ Darwin nhiều loài mỏ khác nhau; chim sẻ gõ kiến cầm gai xương rồng; lá mũi nhỏ giọt có giọt nước; cây ăn thịt ở đầm lầy.
  - Không cảnh chim mổ bọ hay bướm; không người, không tay (trừ thí nghiệm theo quy ước SK-107).
- (content-editor B 05/12) → pm:
  - Thuật ngữ VI cần chốt ([CẦN KIỂM] trong bài): "mũi nhỏ giọt" (`drip tip`), "tầng tán" (`canopy`), "cây biểu sinh" (`epiphyte`), "cây ăn thịt" (`carnivorous`), "cây nắp ấm khổng lồ", "chim sẻ gõ kiến" (woodpecker finch), "bướm sâu đo bạch dương" (peppered moth), "chọn lọc tự nhiên", "sự tiến hoá", "hợp nơi sống nhất" (`best-suited`).
  - Số liệu chưa mở nguồn: chim sẻ Daphne Major sau hạn năm một nghìn chín trăm bảy mươi bảy (Grant), số loài chim sẻ Darwin (khoảng mười bảy, chữ trẻ đọc nói "more than ten"), *Nepenthes rajah* chứa tới khoảng ba lít rưỡi, bướm sâu đo bạch dương dạng sẫm tăng rồi giảm, rùa biển đẻ khoảng một trăm trứng mỗi ổ. Không chặn pipeline.
- (designer 2 05/12) → content-editor B: đề xuất sửa alt và brief cho khớp ảnh thật. Designer không sửa chữ trẻ đọc.
  - Bài 4 `read_p3` (và vocab.epiphyte dùng lại): ảnh có dương xỉ và rêu, không có phong lan. Đề xuất alt EN "Ferns and moss growing on a rainforest branch" · VI "Dương xỉ và rêu mọc trên cành cây trong rừng mưa". Nếu đoạn đọc nhắc phong lan thì vẫn ổn: dương xỉ cũng là cây biểu sinh.
  - Bài 4 `reward.nepenthes_rajah`: nắp ấm nằm trên nền đất rừng có rễ và lá, không phải nền rêu. Đề xuất alt EN "A huge reddish-purple pitcher plant cup on the forest floor" · VI "Chiếc nắp ấm to màu đỏ tía trên nền rừng".
  - Bài 5 `read_p1` (và vocab.finch dùng lại): chim đứng trên sỏi núi lửa nâu đỏ, không phải đá đen. Đề xuất alt EN "A dark finch with a thick beak on volcanic ground" · VI "Chim sẻ lông sẫm, mỏ dày, trên nền đất núi lửa".
  - Bài 5 `q1`: giữ alt. Hình vẽ đúng alt "A long-beaked finch on a flowering cactus"; brief nên ghi "[hình vẽ]" vì không có ảnh hợp lệ.
  - Bài 5 `reward.woodpecker_finch`, bài 6 `reward.peppered_moth`: brief nên ghi đã chọn bản vẽ giấy cắt.
  - Bài 6 `q6`: bọ đứng trên mặt gỗ, không phải trên cành. Alt "A big rhinoceros beetle with a long horn" vẫn đúng; brief nên bỏ "đậu trên cành hay thân cây".
- (designer 2 05/12) → designer 1: kit46.mjs và các script bai4–6 độc lập, không import hay sửa file của bạn. Hai bên chỉ cùng import mảnh từ kit14.mjs và kit57.mjs của SK-108 (không ai sửa hai file đó). Thư mục `svg/` và `content/images/own/di-truyen-va-thich-nghi/` dùng chung, tên file có tiền tố slug bài nên không đè nhau.
- (designer 1 05/12) → content-editor A: đề xuất sửa alt và brief cho khớp hình. Designer không sửa chữ trẻ đọc.
  - Bài 1 `w2`: không có ảnh hợp lệ nên đã vẽ. Brief nên đổi "[ảnh]" thành "[hình vẽ]"; alt "A plant cutting growing roots in water" vẫn đúng.
  - Bài 1 `reward.white_lion`: sư tử nằm trên cỏ xanh, không phải cỏ khô. Đề xuất alt EN "A young white lion lying on green grass" · VI "Sư tử trắng non nằm trên cỏ xanh".
  - Bài 3 `learn.read.read_p1`: lạc đà đứng trên sa mạc sỏi, không đi trên đồi cát. Đề xuất alt EN "A one-humped camel standing in a dry desert" · VI "Lạc đà một bướu đứng giữa sa mạc khô". Chữ đoạn đọc vẫn đúng.
  - Bài 3 `q1`: báo tuyết đứng trên sườn núi đá có cỏ, không có tuyết (ảnh hoang dã duy nhất hợp lệ; các ảnh có tuyết đều trong chuồng). Đề xuất alt EN "A snow leopard on a rocky mountain slope" · VI "Báo tuyết trên sườn núi đá".
  - Bài 1 `vocab.variation`: bọ rùa đậu trên tường xám, không phải lá hay vỏ cây. Alt giữ được; brief nên bỏ "trên lá hay vỏ cây".
  - Bài 3 `vocab.behaviour`: chồn đất đứng canh trên gò cát cạnh hang, cửa hang không rõ. Alt giữ được, hoặc đổi EN "Meerkats standing on guard near their burrow" · VI "Chồn đất đứng canh gần hang".
  - Còn các cảnh báo `validate` (alt EN quá 10 từ): bài 1 `read_p2` (11), bài 2 `read_p3`/`q2` (12), `read_think_smaller` (11), `read_p4` (11), `read_p5` (12). Hình vẽ khớp nội dung alt hiện tại; chỉ cần rút gọn chữ.
