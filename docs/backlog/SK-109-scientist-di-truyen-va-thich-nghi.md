# SK-109 · Scientist #6 *Di truyền và thích nghi* (Inheritance and adaptation, 6 bài)

Trạng thái: done `28e5976` (06/12, lượt 9, tester 2 vòng; gói `7880853e65ce`, `SK109ScientistTopic8UITests` 3/3, fit85 0 cắt) · Ngày: 2026-12-05 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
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

- (dev 05/12, pipeline lượt 9b, chạy chung SK-117 lô 3) Không sửa chữ `.md` nào ngoài `id:`.
  - `ids` theo thứ tự `_topic.md` → bài 1–6: **119 id mới** trong 7 file (`id` chủ đề giữ nguyên).
  - Bài 4 `w1`: file chọn ảnh chép nguyên mục `learn.explore.explore_mangrove` của Discoverer `cay-song-the-nao/cay-thich-nghi-voi-noi-kho` (cùng nguồn Commons, cùng tác giả, giấy phép), không dùng `same_as` khác nhóm tuổi. Xác nhận **không lỗi**: `fetch` dùng lại đúng ảnh trong cache, `check` không báo `image_reused` (luật đếm trong một bài).
  - `validate --min-app-version 0.4.0 --topic-summary --key-points`: **0 lỗi**, 22 cảnh báo = `md_needs_check` 7 file + 14 `alt_words_en` (alt 11–12 từ, bài 2 ×2, bài 4 ×5, bài 5 ×5, bài 6 ×2) + 1 `age_words_en` (bài 5 đoạn một 16 từ). Lộ trình axis · row · axis · stack · row · cycle (4 dạng), bậc 1·1·2·2·2·4, dãy Quiz trùng 0, **0 cảnh báo cấp chủ đề** (route 0, `experiment_topic_count` không báo). `--key-points` 18/18 ghép đúng ô như content-editor đếm tay: ý 1–3 → ô bài 1 2·3·4, bài 2 1·2·4, bài 3 2·3·5, bài 4 2·4·5, bài 5 2·4·5, bài 6 1·3·5. Không dán bảng vào dòng `>` dưới Ý chính (các lượt SK-107/SK-108 cũng chỉ ghi kết quả vào ticket); bảng đủ ở log scratchpad `l9b/val-sk109.txt`.
  - `images fetch` (6 file, 0 lỗi, 0 tải mới) + `images check`: **lệch khung 0 · image_small 0 · image_reused 0**.
  - `import` 7 file; TTS EN `--no-review`: 714 clip khác nhau, **679 sinh mới**; VI `--no-review`: 708 clip khác nhau, **675 sinh mới**, tự kiểm Whisper: cờ lần đầu 135, đổi biến thể 76, **còn cờ 51** (cần nghe tai 51, chỉ khác chính tả 0; gồm 1 clip cache "Từ vựng"). Danh sách: `content/.build/tts/vi-asr-flags-sk109-sk117l3.md`. Phần nhiều là Whisper nghe nhầm dấu (nòng→nồng, ửng→ứng, cằm→cầm, bầy→bày) và "mi-li-mét" → "mm"; → tester/Duy nghe tai, pm ghi `cho-duy.md` mục 8.
  - **Build** (cùng SK-117 lô 3) `--min-app-version 0.4.0`: **`content_version` `a4640f32a8dd`** · **33 chủ đề / 231 bài** (Explorer 10/64, Discoverer 15/108, **Scientist 8/59**) · 52.590 asset (audio vi 23.871, en 23.459, ảnh 5.260) · 1.779,2 MB. Chủ đề này `version` `6adc31257650` (scientist #8). `trai-dat-dang-nong-len` (SK-110) không có `.build/tts` nên nằm ngoài gói (cố ý). 58 Image chưa có ảnh, bằng gói trước. **`check-pack.sh` exit 0**: 52.623 file khớp manifest, audio thiếu 0 ở 33 pack, 5.260 ảnh lỗi 0.
  - Validate cả `content/` (34 topic, 239 bài): 14 lỗi, **tất cả ở `trai-dat-dang-nong-len`** (`id:` trống, `recall_from` chưa có id, đang soạn); 32 chủ đề trong gói + chủ đề này 0 lỗi. `arrange_label_long` 106, `play_message_long` 5, bằng đúng lần validate trước build `cc7854f05ce4` (0 dòng mới từ chủ đề này).
  - → ios-dev: định dạng gói không đổi; sàn `ContentPackTests` nâng được lên ≥ 33 chủ đề / ≥ 231 bài. `KeyPointPicturesTests` (bảng ghim bài lệch 1-2-3) cần thêm **6 dòng** cho chủ đề này: `con-giong-bo-me` [2, 3, 4], `di-truyen-hay-moi-truong` [1, 2, 4], `dong-vat-thich-nghi` [2, 3, 5], `thuc-vat-thich-nghi` [2, 4, 5], `mo-chim-tren-dao` [2, 4, 5], `thich-nghi-tot-thi-song-sot` [1, 3, 5] (đối chiếu bằng `keyPointPictures` của `reference-engine.mjs`). Bộ thẻ mới `adaptations` cần khoá `Localizable.xcstrings` (content-editor A đã ghi).
  - → content-editor (không chặn): 14 alt EN 11–12 từ và câu bài 5 đoạn một 16 từ ở trên; giữ hay rút là việc của content-editor.
- (ios-dev 05/12, lượt 9, gói `a4640f32a8dd`) Phần app:
  - `KeyPointPicturesTests` (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`): thêm 7 dòng SK-108 (`lich-su-trai-dat-va-su-song`) và 6 dòng SK-109, đúng giá trị tester/dev ghi. Đối chiếu lại bằng `keyPointPictures` của `reference-engine.mjs` chạy trên mọi bài của gói (cùng đường app: nhóm Học, không có thì câu đầu mỗi đoạn `read_passage`): 175 bài lệch = 167 dòng bảng + 8 bài archived đã ghi ở chú thích (không vào thư viện). 154 dòng cũ không đổi.
  - `ContentPackTests.builtPackEveryLessonDecodes`: sàn ≥ 33 chủ đề / ≥ 231 bài; thêm kiểm `di-truyen-va-thich-nghi` 6 bài.
  - UI test mới `apps/ios/ScienceKidsUITests/SK109ScientistTopic8UITests.swift` theo khuôn SK108: chủ đề `evolution-and-inheritance` mở trên bản đồ, 6 bài đúng thứ tự syllabus, thí nghiệm ở bài 1 và 6; bài 1 (`axis`, thí nghiệm "Measure a handful of beans", vật liệu seeds/ruler/squared_paper/pencil) và bài 6 (capstone `cycle`, thí nghiệm "Hidden beetles", paper/crayons/soil/tray) chơi trọn tới Thưởng.
  - Khoá `collectible.set.adaptations` đã có và đã có test (`InfoPlistTests.collectibleSetNamesScientistLate`), không đổi. Icon vật liệu: đủ 8 asset `Material-<id>` trong `Assets.xcassets/Art/Materials`, không thiếu. Thêm sẵn `collectible.set.green_planet` ("Green planet cards" · "Thẻ hành tinh xanh") cho SK-110 cùng dòng test.
  - Quyết định: UI test đọc tiêu đề thí nghiệm từ gói và so với chuỗi trong ticket (chuỗi bài, không phải chuỗi giao diện) để bắt khi bài đổi thí nghiệm. Chỉ `build-for-testing` (TEST BUILD SUCCEEDED), chưa chạy test; tester chạy một lượt.
- (content-editor 06/12, vòng 1) Sửa theo góp ý tester. Không đổi khoá, `id:`, DOK, đáp án; chưa chạy content-cli. Chuỗi đổi (dev tts lại; alt không có clip nên chỉ cần validate):
  - **Có clip, cần tts lại:** bài 1 `card arrange_patches` `label.en` "Black-patch kitten" → "Black-spot kitten" (VI "Mèo con đốm đen" giữ nguyên, khớp "spot"). Bài 6 `step exp_s4` `text.en` → "Be the picker: pick up beetles fast, one by one, until ten are left." · `text.vi` → "Em làm người nhặt: nhặt thật nhanh từng con bọ, tới khi chỉ còn mười con." (không đóng vai chim). Bài 5 `paragraph read_p1` `text.en` câu hai → "More than ten kinds live on the Galápagos, islands in the Pacific Ocean." (13 từ; VI không đổi).
  - **Alt EN (không clip), VI giữ trừ khi ghi:** bài 2 `read_p3` và `q2` → "Bushy plant in sun, tall pale copy in shade". Bài 4 `read_p4` và `q3`, bài 5 `w2` → "A pitcher plant with cup traps hanging from its leaves". Bài 4 `q5_seeds` → "A drip-tip plant with many young plants like it" (VI → "Cây lá chóp dài cùng nhiều cây con giống nó"); `q5_all` → "A needle-leaved tree, grass and a drip-tip plant"; `reward nepenthes_rajah` → "A huge reddish-purple pitcher on the forest floor". Bài 5 `read_think_same` → "A deep-beaked finch beside a small-beaked finch"; `read_p4` → "Deep-beaked finch cracking a hard seed on dry ground"; `read_p5` → "Finch parents and chicks with deep beaks in a nest"; `open` → "A dry year, then parents and young with deep beaks". Bài 6 `exp_s2` → "Two piles of paper pieces, one brown, one green" (VI → "Hai đống mảnh giấy, một đống nâu, một đống xanh"); `q3` → "Deep-beaked finches by big seeds; a small-beaked one leaves". Tất cả ≤ 10 từ (gạch nối tính hai), đếm tay.
  - Ghi chú `>` bài 6 (dòng tóm tắt thí nghiệm) đổi "chim đói" → "người nhặt"; ghi chú đếm từ bài 5 đoạn một cập nhật.
- (dev 06/12, lượt 9, vòng 1) Pipeline sau sửa content-editor. Không sửa `.md` nào.
  - `content/syllabus.json`: thêm 6 `lesson_id` vào `groups[2].topics[7]` (`evolution-and-inheritance`), đúng id `validate` in ở `syllabus_unlisted` (đối chiếu frontmatter bài 1–6, thứ tự `number` 1–6). Ghi bằng `JSON.stringify(…, null, 2)` (kiểm trước: file gốc round-trip trùng từng byte), diff chỉ 6 dòng `lesson_id`. Không thêm id cho SK-110. `validate content --min-app-version 0.4.0 --topic-summary`: **0 `syllabus_unlisted`** cả kho; lỗi còn lại 14, tất cả ở `trai-dat-dang-nong-len` (lúc đó chưa `ids`). Test `packages/content-schema` 225/225, `tools/content-cli/test/syllabus.test.ts` 13/13.
  - `validate` chủ đề (`--min-app-version 0.4.0 --topic-summary --key-points`): **0 lỗi**, 8 cảnh báo = `md_needs_check` 7 + **`alt_words_en` 1** (bài 6 `q3` "Deep-beaked finches by big seeds; a small-beaked one leaves" 11 từ vì gạch nối tính hai) · **`age_words_en` 0**. Cấp chủ đề 0 cảnh báo, lộ trình như cũ.
  - `import` 7 file → TTS EN `--no-review`: 714 clip khác nhau, **sinh mới 3** ("Black-spot kitten", bài 5 `read_p1`, bài 6 `exp_s4`). Một cảnh báo chuẩn hoá `non_english` (chữ "á" trong "Galápagos", Kokoro đọc theo âm Anh; không chặn). TTS VI `--no-review`: 708 clip khác nhau, **sinh mới 1** (bài 6 `exp_s4` "Em làm người nhặt…"), tự kiểm Whisper **không cờ**. Danh sách cờ VI cả chủ đề vẫn **51**, so báo cáo trước/sau trùng từng câu; ghi chú cập nhật ở đầu mục SK-109 của `content/.build/tts/vi-asr-flags-sk109-sk117l3.md`.
  - **Build** 264 file `--min-app-version 0.4.0`: **`content_version` `7880853e65ce`** · **33 chủ đề / 231 bài** · 52.590 asset (audio vi 23.871, en 23.459, ảnh 5.260) · 1.779,2 MB. Chủ đề này `version` `76d57ad8791f` (trước `6adc31257650`); các chủ đề khác giữ version. `trai-dat-dang-nong-len` không có `.build/tts` nên ngoài gói (cố ý). 58 Image chưa có ảnh, bằng gói trước. **`check-pack.sh` exit 0** (44 phút): 52.623 file khớp manifest, audio thiếu 0 ở 33 pack, 5.260 ảnh lỗi 0.
  - → ios-dev: định dạng gói không đổi, số chủ đề/bài không đổi; chỉ chữ ba chỗ (UI test SK-109 đọc tiêu đề thí nghiệm, không đổi). Log: scratchpad `l9c/`.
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
- (dev 06/12, vòng 1) → content-editor (không chặn): còn 1 `alt_words_en` bài 6 `q3` (11 từ, "Deep-beaked" và "small-beaked" mỗi từ tính hai). Bài 5 `read_p1` EN có "Galápagos" (chữ á), Kokoro cảnh báo `non_english`; tester nghe clip này khi nghe tai.

## Tester (05/12, vòng 1)

Kết luận: **chưa đạt, không commit** — một **lỗi chặn** của dev (xem dưới), mọi tiêu chí còn lại đã đạt. Gói `a4640f32a8dd`. Một máy iPhone 16 `3E0435D8…`, **một lượt** test chung với SK-117 lô 3 (luật một lượt: không chạy lại sau khi sửa trong lượt này), `simctl shutdown` sau khi xong; iPhone 16 Pro của Duy để nguyên. Swap trống trước lượt **1,24 GB**. Log: `scratchpad/l9t/test.log`, `validate.txt`.

### Lỗi chặn 1 — `content/syllabus.json` thiếu `lesson_id` cho cả 6 bài → 3 UI test đỏ (→ dev)

- **Tái hiện:** `node tools/content-cli/src/cli.ts validate content --min-app-version 0.4.0 --topic-summary`.
- **Mong đợi:** như SK-103…SK-108, mỗi bài mới có `lesson_id` trong `content/syllabus.json` (content-editor A đã dặn ở mục Thảo luận → dev: "Gắn `lesson_id` vào `syllabus.json` khoá `evolution-and-inheritance`").
- **Thực tế:** 6 cảnh báo `syllabus_unlisted` ở `content/syllabus.json` `/groups/2/topics/7/lessons`, mỗi bài một dòng kèm sẵn id cần dán; dòng tổng: "33 chủ đề, 228 bài; **214 bài có lesson_id**" (thiếu 6 bài chủ đề này + 8 bài SK-110 đang soạn). Trong file: `evolution-and-inheritance` có `topic_id` nhưng `lessons[*].lesson_id` không có; 31 chủ đề đã phát hành khác đều đủ.
- **Hậu quả đo được trên máy:** `SK109ScientistTopic8UITests` **0/3 đạt** — `Pack.load()` dựng bảng bài theo `lesson_id` của `syllabus.json` (`apps/ios/ScienceKidsUITests/SK047FlowUITests.swift:791`), nên chủ đề thành rỗng:
  - `SK109ScientistTopic8UITests.swift:34` `XCTAssertEqual failed: ("[]") is not equal to ("[1, 2, 3, 4, 5, 6]") - all 6 lessons in the pack`
  - `SK109ScientistTopic8UITests.swift:69` `XCTUnwrap failed … lesson 1 of evolution-and-inheritance is not in content/.build/pack` (và bài 6 y vậy)
  - Quét nhãn SK-116 (`arrangeLessons()`, cùng bảng `places`) cũng **bỏ qua im lặng** cả 6 bài này.
- **Không phải lỗi app:** gói và `catalog/v1/manifest.json` có đủ chủ đề (`order` 8) và 6 bài; app đọc catalog, không đọc `syllabus.json`. Cũng **không phải lỗi test**: test SK-108 cùng khuôn vẫn xanh.
- **Sửa:** dev chạy bước gắn `lesson_id` như các ticket trước (6 id đã in sẵn trong log validate), rồi báo pm xếp một lượt test lại cho ba test này.

### Tiêu chí nghiệm thu (kiểm trên gói `a4640f32a8dd`)

- [x] **6/6 bài, tên EN/VI khớp `_topic.md` và `syllabus.json`.** Đọc máy gói so với `syllabus.json`: 6/6 tên EN và VI khớp từng chữ, `order` 1–6, slug đúng.
- [ ] **có `lesson_id`** → lỗi chặn 1.
- [x] **`validate` 0 lỗi, route 0, bài 6 capstone bậc 4.** Chủ đề: **0 lỗi**, 22 cảnh báo (`md_needs_check` 7 + `alt_words_en` 14 + `age_words_en` 1) đúng như dev báo; tổng kết chủ đề "cảnh báo: 0" (route 0, `experiment_topic_count` không báo). Chơi trong bài trùng khít lộ trình: axis · row · axis · stack · row · cycle (4 dạng), bậc 1·1·2·2·2·**4**; `_topic.md` khối 06 có `tier: 4` + `capstone: true`. Dãy Quiz trùng bài liền trước 0 cặp. 14 lỗi của cả `content/` đều ở `trai-dat-dang-nong-len` (SK-110, ngoài gói).
- [x] **Mọi câu, lựa chọn, đoạn, bước có hình; `image_small` 0, `image_reused` 0.** Quét máy trên gói: **0 chỗ thiếu hình** (303 chỗ có hình, 280 asset khác nhau) — quiz + Khởi động và mọi lựa chọn, mọi đoạn Đọc, mọi lựa chọn Dừng lại nghĩ, mọi bước thí nghiệm + lựa chọn đoán/quan sát, câu hỏi mở, từ vựng, thẻ thưởng. Alt EN và VI đủ ở 303/303. Giấy phép đọc máy 6 file chọn ảnh: CC BY 2.0 24, CC0 9, PD 8, CC BY 4.0 3, CC BY 3.0 1, CC BY 3.0 us 1 — **0 mục BY-SA / NC / ND**, phần còn lại là hình tự vẽ. `image_small` 0, `image_reused` 0 theo log dev (không chạy lại `images check` lượt này).
- [x] **Clip EN + VI đủ.** 768/768 chuỗi trẻ nghe có `audio.en` và `audio.vi`; chỗ không có clip chỉ là `alt` của hình và `statement`/`correction` của misconception (không đọc), đúng như các chủ đề đã phát hành. `check-pack.sh` exit 0 (chạy lại lượt này trên cả gói).
- [x] **Thí nghiệm 1–3/6, an toàn.** Đúng **2/6**: bài 1 "Measure a handful of beans" (seeds, ruler, squared_paper, pencil; an toàn: "Never put beans in your mouth, nose or ears…") và bài 6 "Hidden beetles" (paper, crayons, soil, tray; "Wash your hands after touching soil…"). Không nuôi, bắt động vật, không nếm, không dụng cụ nguy hiểm.
- [x] **Luật riêng SK-109.** Đọc máy chữ trẻ đọc trong gói: "DNA", "gene(s)" **0** lần (chỉ "generation(s)" 32 lần); "Darwin" **1** lần, đúng đoạn ba bài 5; không ví dụ người trong gia đình bé (hai chỗ nhắc "people" là người cắt lông chó ở bài 2, không phải đặc điểm người); "blood", "kill" 0; một chỗ "hunt" là câu `feedback` "A hooked beak belongs to birds that hunt bigger animals." (lời, không phải cảnh săn). Mỗi bài đúng **một** câu misconception (q6), 6 key khớp `_topic.md`; `multi_choice` đúng 2·3·3·1·2; thẻ thưởng 6 thẻ bộ `adaptations`, đúng 2 `rare` (`white_lion`, `peppered_moth`).
- [x] **Nhãn thẻ Chơi SK-116 (đọc máy).** 0 nhãn vượt EN 22 / VI 21; `feedback` 0 câu quá 78 EN / 100 VI. Dài nhất EN 22 ("More big beaks survive").
- [ ] **Quét `fit85` 0 thẻ cắt ở chủ đề này** — **chưa kiểm được**, bộ quét SK-116 đi qua bảng `places` nên bỏ qua chủ đề khi thiếu `lesson_id` (lỗi chặn 1). Chạy lại cùng lượt test sau khi dev sửa.
- [ ] **iPhone 16: chủ đề mở, 6 bài đúng thứ tự, ≥ 2 bài chơi trọn** — **đỏ vì lỗi chặn 1**, chưa kiểm được phần giao diện. Các bộ chung đều xanh trong cùng lượt: `ContentPackTests.builtPackEveryLessonDecodes` (33 chủ đề / 231 bài, có `di-truyen-va-thich-nghi` 6 bài — **mọi bài decode**), `KeyPointPicturesTests` 2/2 (gồm 6 dòng mới của chủ đề này), `InfoPlistTests` (có `collectible.set.adaptations`) + `MaterialIconTests` 17/17.

### Góp ý (không chặn)

- Bài 6 bước 4 thí nghiệm: "Be a hungry bird: pick up beetles one by one…". Quyết định đã ghi của content-editor B là "người nhặt, **không phải** chim ăn" để tránh cảnh săn; chữ hiện tại vẫn là đóng vai, không có cảnh mổ, nhưng nếu muốn đúng quyết định thì đổi thành "Pick up beetles one by one, as fast as you can." → content-editor.
- Nhãn `arrange_patches` bài 1 "Black-patch kitten": từ "Black-patch" 11 ký tự, trên trần "từ EN ≤ 10" của SK-116; `validate` không báo vì tính hai từ qua gạch nối và SwiftUI ngắt dòng được ở gạch nối. Giữ cũng được, nhưng chưa có kết quả quét `fit85` để chắc (xem trên) → content-editor / ios-dev.
- 14 cảnh báo `alt_words_en` (alt 11–12 từ) và 1 `age_words_en` (bài 5 đoạn một 16 từ) vẫn còn như dev báo; là việc của content-editor, không chặn.
- 54 dòng `[CẦN KIỂM]` trong 7 file (6 + 10 + 8 + 8 + 7 + 8 + 7) và các thuật ngữ VI chờ chuyên môn: giữ nguyên, pm đã ghi `cho-duy.md`.

## Tester (06/12, vòng 2)

Kết luận: **đạt, commit**. Gói `7880853e65ce` (chủ đề `76d57ad8791f`). Một máy **iPhone 16** (`simctl shutdown` sau khi xong; iPhone 16 Pro của Duy để nguyên, không đụng), **một lượt** `xcodebuild test` (`TEST SUCCEEDED`, `EXIT=0`). Swap trống trước lượt **877 MB** (> 0,5 GB nên chạy). Log: scratchpad `l9t2/test.log`.

### Lỗi chặn vòng 1 đã hết

- `content/syllabus.json` `groups[2].topics[7]` (`evolution-and-inheritance`): đủ **6 `lesson_id`**, trùng từng id với 6 bài trong gói, đúng thứ tự 1–6, tên EN khớp. Diff chỉ **6 dòng `lesson_id`** (12 thêm / 6 xoá do dấu phẩy sau `"statutory": true`), không chạm chủ đề khác.
- `validate content --min-app-version 0.4.0`: **0 `syllabus_unlisted`** cho chủ đề này (220/228 bài có `lesson_id`; 8 dòng còn lại đều là `trai-dat-dang-nong-len` của SK-110, ngoài phạm vi). Cả kho `content/`: 0 lỗi.

### Một lượt test (iPhone 16, Debug, `TEST_RUNNER_SK_MUTE_AUDIO=1`)

- `SK109ScientistTopic8UITests` **3/3 đạt**: `testTopicOnTheMapSixLessonsInOrder` (23,5 s), `testLesson1WithExperimentToReward` (156,1 s), `testLesson6CapstoneCycleWithExperimentToReward` (135,2 s) — chủ đề mở trên bản đồ, 6 bài đúng thứ tự, thí nghiệm ở bài 1 và 6, chơi trọn hai bài tới Thưởng.
- `SK116ArrangeLabelsUITests` **8/8 đạt**. Quét `fit85`: discoverer 36 bảng / 284 tên / **0 cắt**; explorer 11 bảng / **0 cắt**; **scientist 59 bảng / 564 tên / 0 cắt** — 59 bảng = đúng 59 bài Scientist của gói, tức có cả 6 bài chủ đề này (vòng 1 bị bỏ qua im lặng vì thiếu `lesson_id`). `SK116 CUT` 0 dòng, kể cả nhãn "Black-spot kitten".
- `ContentKitTests/ContentPackTests` **15/15 đạt** (`builtPackEveryLessonDecodes`: ≥ 33 chủ đề / ≥ 231 bài, `di-truyen-va-thich-nghi` 6 bài, mọi bài decode; `builtPackRefusesAChangedClip`, `…ChangedPackJSON` xanh → asset trong gói khớp manifest).
- `LessonPlayerTests/KeyPointPicturesTests` **2/2 đạt** (bảng ghim có 6 dòng mới của chủ đề này).

### Kiểm lại nội dung trên gói mới

- **Bốn clip mới (ASR Whisper large-v3-turbo, bản trong `tts-vi/.venv-eval`, không phát loa):** EN "Black Spot Kitten" (1,92 s); EN "Be the picker. Pick up beetles fast, one by one, until ten are left." (4,78 s); EN bài 5 đoạn một "…More than 10 kinds live on the Galapagos, islands in the Pacific Ocean…" (13,57 s) — **đọc đúng, cảnh báo `non_english` của Kokoro vô hại**; VI "Em làm người nhặt, nhặt thật nhanh từng con bọ, tới khi chỉ còn 10 con." (5,67 s). Cả bốn khớp chữ trong `.md` (chỉ khác cách máy ghi số và dấu).
- **Ba góp ý vòng 1 đã sửa đúng:** bước 4 bài 6 không còn đóng vai chim ("Be the picker…"); nhãn bài 1 là "Black-spot kitten" (17 ký tự, từ dài nhất 10); 13/14 `alt_words_en` đã rút.
- **Nhãn thẻ Chơi (đọc máy, 30 thẻ/6 bảng):** dài nhất EN 22 ("More big beaks survive", "Its chick hatches grey"), VI 20; **0 nhãn vượt** EN 22 / VI 21; 0 từ EN quá 10 ký tự.
- **Hình và alt:** 301/301 hình có `alt.en` + `alt.vi`; **1** alt EN 11 từ (bài 6 `q3`, gạch nối tính hai) — đúng cảnh báo pm đã nhận, không chặn.
- **Quiz:** mỗi bài 6 câu, DOK 1·2·2·2·3·3 (câu 1 DOK 1, dễ → khó), đúng **một** câu misconception (q6) mỗi bài; lộ trình Chơi axis · row · axis · stack · row · cycle, bậc 1·1·2·2·2·4, bài 6 capstone; thí nghiệm 2/6 (bài 1, 6); 6 thẻ bộ `adaptations`, đúng 2 `rare`.
- **Luật riêng:** "DNA" 0, "gene(s)" 0, "Darwin" 1 (bài 5 đoạn ba), "blood" 0, "kill" 0; "hungry birds" 1 chỗ là câu nguỵ trang bài 3 (đúng quyết định đã ghi), "hunt" 1 chỗ là `feedback` bài 5.
- `validate` chủ đề: **0 lỗi**, 8 cảnh báo (`md_needs_check` 7 + `alt_words_en` 1), cấp chủ đề 0 cảnh báo.

### Chưa kiểm / nhận lại của dev (không chặn)

- `check-pack.sh` exit 0, `images check` (`image_small` 0, `image_reused` 0), số liệu build: nhận theo log dev vòng 1, không chạy lại trong lượt này (gói không đổi sau đó; `ContentPackTests` kiểm băm gói đã xanh).
- 51 cờ ASR tiếng Việt của cả chủ đề và 54 dòng `[CẦN KIỂM]`: chờ người nghe và chuyên môn, pm đã ghi `docs/cho-duy.md`.
- Nghe tai thật (người) và máy khác iPhone 16: **chưa kiểm**.

### Góp ý (không chặn)

- `apps/ios/Packages/SKKit/Tests/ContentKitTests/ContentPackTests.swift:100` ghi chú còn tên gói cũ `a4640f32a8dd`; gói hiện tại là `7880853e65ce` (cùng 33/231). Tương tự ở đầu `apps/ios/ScienceKidsUITests/SK109ScientistTopic8UITests.swift:2`. Chỉ là chú thích → ios-dev sửa khi tiện.
- `InfoPlistTests.collectibleSetNamesScientistLate` và `Localizable.xcstrings` đã thêm sẵn `collectible.set.green_planet` của **SK-110**; đi cùng commit này vì cùng file test, ghi lại để SK-110 không tính công hai lần.
