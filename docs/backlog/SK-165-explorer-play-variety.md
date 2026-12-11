# SK-165 · Đa dạng dạng Chơi Explorer (ưu tiên Cây quanh em, Thời tiết, Lớn lên)

Trạng thái: done (phiên chính nghiệm thu 11/12; commit `dc8a0a2`) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, chọn bài) → content-editor ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester
Nguồn: `docs/autopilot.md` dòng A5b; quyết định bước 0 [SK-164](SK-164-explorer-debt-after-review.md) (nhận nợ `topic_play_*`, mở ticket riêng); bảng `topic_play_*` mười chủ đề ở Thảo luận SK-164 (dev số trước, mục 3); `docs/learning-philosophy.md` 6.6; `content/TEMPLATE.md`.

## Mục tiêu
Bé Explorer (5–7 tuổi) không phải chơi phân loại giỏ gần như mọi bài: đổi một số bài phân loại sang dạng xếp (`arrange_board` `row`/`cycle`/`axis`) ở những bài có thứ tự, chu kỳ hay trục thật, để mỗi chủ đề có nhiều dạng Chơi hơn và ít lặp liền nhau.

## Bối cảnh (số máy trên HEAD sau SK-163, ghi ở SK-164)
- 64 bài Explorer: phân loại giỏ (`sort_into_groups`/`one_group`) **53 bài (83%)**, `arrange_board` 11 bài (17%).
- **9/10 chủ đề có dưới 3 dạng Chơi** (chỉ *Gọi tên và nhóm động vật* đủ 3); `topic_play_repeat` 38 lặp liền nhau, `topic_play_variety` 9 cảnh báo. Bốn chủ đề thuần một dạng: *Sinh vật sống ở đâu?*, *Những nơi sống trên Trái Đất*, *Cơ thể của em*, *Núi, sông và biển*.
- Engine đã có `row`, `cycle`, `axis`: đổi một bài là đổi `type:` Chơi + lời + ảnh thẻ của bài đó, không phải sửa app. Nhưng bài phải có thứ tự, chu kỳ hay trục thật.

## Phạm vi
- Ưu tiên theo đề xuất dev SK-164: `cay-quanh-em` (07 hay 05 có thể thành `row` hay `cycle` ra hoa → quả), `thoi-tiet-va-cac-mua` (đã có 2 AB), `lon-len`.
- Bước 0: pm cùng content-editor chọn bài đổi (mỗi bài ghi lý do có thứ tự/chu kỳ/trục thật), designer liệt kê ảnh thẻ cần; chưa sửa.
- Mỗi bài đổi: khối Chơi mới, lời mascot, ảnh thẻ (CC0/PD/CC BY hoặc giấy cắt style E), `_topic.md` khối `## Lộ trình`; câu Quiz dựa vào Chơi kiểm lại K10.
- Pipeline như lô soi: `validate`, `images check`, `tts` EN + VI một bản `run-vi.sh`, `build` 6 bước; một lượt iPhone 16.

## Ngoài phạm vi
- Dạng Chơi mới mà engine chưa có (cần sửa app): ticket riêng.
- Chủ đề thuần phân loại (`sv`, `noi`, `ct`, `nui`) nếu không có bài nào có thứ tự thật: ghi lý do, không ép.
- Đổi thứ tự/tên/số bài; Discoverer, Scientist.

## Tiêu chí nghiệm thu
- [x] Bước 0: Thảo luận có bảng bài đổi (chủ đề · bài · dạng cũ → mới · thứ tự/chu kỳ/trục thật là gì) và pm chốt ở Quyết định.
- [x] `validate` Explorer: `topic_play_variety` ở ba chủ đề `cay`, `tt`, `lon` = 0 (mỗi chủ đề ≥ 3 dạng) hoặc có lý do pm nhận; `topic_play_repeat` toàn Explorer giảm so 38 (dán số trước → sau); 0 lỗi toàn kho.
- [x] Mỗi bài đổi: tester chấm đủ K1–K16 và chơi trọn tới Thưởng trên iPhone 16 (UI test mới), lời mascot không cắt chữ VI.
- [x] Lượt iPhone 16 chạy lại quét SK161/162/163 EveryLessonOpensItsPlay (`SK161ExplorerE1UITests`, `SK162ExplorerE2UITests`, `SK163ExplorerE3UITests` `…EveryE{1,2,3}LessonOpensItsPlay`) xanh, `grep moves=1` = 0; kèm xem `lon-len/02` `q2_calf` trong app (nợ SK-164, Quyết định (b), (d)).
- [x] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E; `images check` `twice_in_run` 0, `option_and_card` 0.
- [x] Một bản `run-vi.sh` có dòng PID; sáu bước build exit 0; ghi hash gói trước → sau.
- [x] Commit một lần, message có `SK-165`; không push.

## Phụ thuộc
- SK-164 commit trước (số trước đo trên HEAD sau commit đó).
- Không chạy `build`/`tts` khi ios-dev đang build hay tester đang test; một simulator iPhone 16.

## Quyết định đã ghi
- (pm 11/12) Mở ticket riêng thay vì đổi Chơi ở SK-164. Lý do: đổi Chơi là dựng lại màn (lời, ảnh thẻ, test), SK-164 là nợ nhẹ; cả hai mã `topic_play_*` là `warning`, không chặn phát hành.

- (phiên chính 11/12, nghiệm thu) Đạt cả 7 tiêu chí. Số máy: `validate` toàn kho 0 lỗi; `topic_play_variety` 9 → 6 (`cay`, `tt`, `lon` mỗi chủ đề 3 dạng); `topic_play_repeat` 38 → 34. Hai lượt iPhone 16: lượt 1 10/10 UI (SK165 6, quét SK161/162/163, SK164 hoa), `moves=1` 0, `q2_calf` xem đạt; lượt 2 (sau sửa ảnh) 302/302 (296 `LessonPlayerTests` + 6 SK165), `OneBasketBubbleFitTests` 50 bài giỏ. Gói phẳng `60fd33fc3a33` → `5e90f0221637` → `cd2abadcdee5`, tách `fa523b3710ac` → `37a6d3e400a0` → `8c3a62baeff6`. `option_and_card` toàn Explorer 2 là `tt/06` đã nhận ở SK-164 (c); ba bài SK-165 bằng 0.
- (phiên chính 11/12) `tt/03` lật trục lạnh → nóng (phương án B ios-dev): nêm Explorer không chữ, mỏng → dày là ít → nhiều như `gn/02`, `gn/05`, `gn/07`.
- (phiên chính 11/12) Nhận nhẹ, không chặn: thẻ ếch con `lon/04` ảnh mới (*Wood frog early metamorph*) chỉ còn mẩu đuôi rất ngắn, tester thấy khó nhìn; feedback "short tail" giữ (designer xác nhận ảnh có mẩu đuôi). Hạt xoài bổ đôi giữ (chốt trước). Góp ý tester (chrysalis, hàng 3 + 2, chữ "now") theo dõi khi có trẻ chơi thật.
- (phiên chính 11/12) Sửa thêm ngoài ba bài: `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho.json` `learn.explore.explore_flowers` chép nguyên mục `tray.tray_butterfly` cũ (cùng ảnh, crop), vì `lon/04` bỏ khoá đó làm `same_as` chết (chỉ `build` bắt, `images check` không bắt; nên thêm kiểm `same_as` chết vào `images check`: ghi nợ A5).

## Nợ không chặn (từ SK-164)
- Khoảng trống ~57 pt giữa bong bóng mascot và miệng giỏ ở màn phân loại một giỏ: `gap` 12 + `openTop` 22 của canvas + vành nắp giỏ (ios-dev đo, SK-164 "ios-dev sửa vòng 2"). Không thuộc SK-165; nếu muốn giảm thì giao designer xem lại `openTop` trên canvas `Explorer-Play-OneBasket` (ghi ở `autopilot.md` A5). Không sửa trong ticket này trừ khi bài đổi sang `arrange_board` cần.

## Câu hỏi còn mở
- (→ content-editor) Bài nào trong `cay`, `tt`, `lon` có thứ tự/chu kỳ/trục thật để đổi?
- (→ designer) Ảnh thẻ xếp cần thêm bao nhiêu?

## Thảo luận

### content-editor bước 0 (11/12)

*(Nháp AI, chỉ đề xuất, chưa sửa file `content/`. Đã đọc ba `_topic.md` và `## Lộ trình`, các bài `cay/01, 04, 07`, `tt/03, 04`, `lon/03, 04`; lướt `sv`, `noi`, `ct`, `nui`.)*

**1. Số trước.** Phiên này không có công cụ chạy lệnh nên **chưa chạy lại `validate`**. Số dưới đây lấy từ bảng dev A1 ở SK-164 (HEAD sau SK-163), content-editor đếm tay lại theo `## Lộ trình` của từng chủ đề, khớp từng dòng. → dev hay pm dán số máy `grep topic_play` vào đây trước khi sửa.

| Chủ đề | Dạng Chơi bài 01 → hết | Số dạng | `topic_play_variety` | `topic_play_repeat` |
| --- | --- | --- | --- | --- |
| `cay` | row · giỏ ×6 | 2 | 1 | 5 (03–07) |
| `tt` | giỏ ×4 · cycle · cycle | 2 | 1 | 4 (02, 03, 04, 06) |
| `lon` | cycle · giỏ ×3 · cycle · giỏ | 2 | 1 | 2 (03, 04) |
| Cả Explorer | | | 9 | **38** |

**2. Bảng bài đề xuất đổi** (ba bài, mỗi chủ đề một bài; thêm một bài nữa vào `cay` hay `tt` chỉ thấy thứ tự giả, xem mục 3).

| Chủ đề | Bài | Cũ → mới | Thứ tự, chu kỳ hay trục thật | Quiz bị ảnh hưởng (K10) |
| --- | --- | --- | --- | --- |
| `cay` | 07 *Hoa nhiều màu, nhiều hình* (bậc 4, capstone) | giỏ Hoa · Quả · Hạt → **`cycle`** | Vòng đời một cây xoài: hạt → cây con → cây to → hoa → quả, rồi quả lại có hạt. Có chu kỳ thật; đúng "ý cả chủ đề" mà dòng Lộ trình 07 đã ghi (hạt mọc thành cây, hoa thành quả, trong quả có hạt). | Không câu nào. Quiz 07 toàn về hoa; không câu nào ghi `dựa trên` giỏ Chơi. |
| `tt` | 03 *Mùa thu và mùa đông* (bậc 2) | giỏ Trời lạnh · Trời nóng → **`axis`** nóng → lạnh | Trục nhiệt độ thật: ngày nắng nóng → ngày thu mát → ngày đông lạnh. Ô Học đã nói "Autumn days are cool", "Winter is cold"; bài 1 nói "Sunny days are bright and often hot". | Không câu nào dựa vào giỏ. Cần để ý q4 (`order_sequence` bốn mùa theo lịch): hai kiểu xếp trong một bài, xem rủi ro bên dưới. |
| `lon` | 04 *Con vật đổi hình dạng* (bậc 3) | giỏ Giống mẹ · Sẽ thành ếch · Sẽ thành bướm → **`row`** | Các chặng đời ếch có thứ tự thật: trứng ếch → nòng nọc → nòng nọc mọc chân → ếch con còn đuôi → ếch. | q5 ("A tadpole grows legs. What will it become?") vẫn dựa trên thẻ "tadpole with legs", giữ nguyên. q4 là `order_sequence` bướm (sâu, nhộng, bướm) nên **không trùng** với hàng ếch. |

**Thẻ dự kiến.** Ảnh thẻ vuông 1:1, một bảng một kiểu hình (cả ba bảng toàn ảnh chụp). Explorer không đọc chữ, nên `label` là tên app đọc sau khi chạm. `feedback` là điều nhìn thấy, không nói thẻ đi ô nào.

**(a) `cay/07`, `cycle`, `thinking_tool: feedback_loop`, bậc 4, năm ô, ô mốc "hạt xoài" đặt sẵn, bốn thẻ bé đặt.**

| Thẻ | EN (nhãn · `feedback`) | VI (nhãn · `feedback`) |
| --- | --- | --- |
| hạt xoài (mốc) | mango seed | hạt xoài |
| cây xoài con | young mango plant · Small, with soft new leaves. | cây xoài con · Nhỏ xíu, có lá non mềm. |
| cây xoài to | big mango tree · It is tall, with a thick trunk. | cây xoài to · Cây cao, thân to. |
| hoa xoài | mango flowers · Tiny flowers grow in a bunch. | hoa xoài · Hoa bé xíu mọc thành chùm. |
| quả xoài xanh | green mango · A green mango hangs down. | quả xoài xanh · Quả xoài xanh treo lủng lẳng. |

- `messages.start`: "The seed comes first. What is next?" · "Hạt đứng đầu. Tiếp theo là gì nhỉ?" `messages.done`: "Great! Fruit holds seeds. Plants start again." · "Tuyệt! Quả có hạt. Cây lại bắt đầu."
- Mũi tên cuối nối quả về hạt; chặng này thật ("trong quả có hạt"). Không đặt chặng "già đi" vào vòng.
- Ảnh có sẵn: cây xoài to (`explore_big_tree` của `cay/01`), quả xoài xanh (`tray_mango` của chính bài 07). **Cần mới ba ảnh:** hạt xoài, cây xoài con, hoa xoài (cùng loài xoài). `[CẦN KIỂM]` hoa xoài mọc thành chùm; hạt xoài là phần "hòn đá" trong quả (bài đã nói "a big stone" ở thẻ xoài xanh).
- Không chọn bí, vì hoa bí đang là lựa chọn ở q5 của chính bài 07 (ảnh trùng, lỗi `option_and_card`). Không chọn đậu xanh, vì `lon/05` đã làm vòng đời cây đậu.

**(b) `tt/03`, `axis`, `thinking_tool: spectrum`, bậc 2, ba thẻ không ô mốc, hai đầu trục "Hot" · "Nóng" và "Cold" · "Lạnh".**

| Thẻ | EN (nhãn · `feedback`) | VI (nhãn · `feedback`) |
| --- | --- | --- |
| ngày nắng | sunny day · The Sun shines bright. | ngày nắng · Mặt Trời chiếu sáng chói. |
| ngày thu | autumn day · Look at the clear blue sky. | ngày thu · Em nhìn bầu trời xanh trong. |
| ngày đông | winter day · Fog hangs over the street. | ngày đông · Sương mù phủ kín con phố. |

- `messages.start`: "Sort these days from hot to cold." · "Em xếp các ngày từ nóng đến lạnh nhé." `messages.done`: "Great! From summer to winter, it gets colder." · "Tuyệt! Từ hè sang đông, trời lạnh dần."
- Ảnh có sẵn, không cần mới: `explore_sunny` (bài 1), `explore_autumn`, `explore_winter` (bài 3). Chỉ cần crop vuông 1:1.
- Vì sao chỉ ba mùa: không đặt xuân vào trục. Mùa xuân đầu năm ở Hà Nội mát, mưa phùn, không chắc ấm hơn thu, nên xếp xuân và thu theo nhiệt độ sẽ thành thứ tự giả. Hè, thu, đông thì đúng ở mọi nơi có bốn mùa.
- Phương án phụ nếu pm không muốn trục theo mùa: trục áo mặc "mỏng → dày" (áo cộc tay · áo len · áo khoác), có sẵn áo cộc tay và áo khoác; **cần một ảnh mới** (áo dài tay hay áo len).

**(c) `lon/04`, `row`, `thinking_tool: sequence`, bậc 3, năm ô, ô mốc "trứng ếch" đặt sẵn, bốn thẻ bé đặt.**

| Thẻ | EN (nhãn · `feedback`) | VI (nhãn · `feedback`) |
| --- | --- | --- |
| trứng ếch (mốc) | frog eggs | trứng ếch |
| nòng nọc | tadpole · It swims with its tail. | nòng nọc · Nó bơi bằng cái đuôi. |
| nòng nọc mọc chân | tadpole with legs · Look! Two back legs have grown. | nòng nọc mọc chân · Nhìn nhé! Hai chân sau đã mọc. |
| ếch con còn đuôi | young frog · Four legs, and a short tail. | ếch con · Đủ bốn chân, đuôi còn ngắn. |
| ếch | frog · It hops on land now. | ếch · Giờ nó nhảy được trên cạn. |

- `messages.start`: "Frog eggs come first. What is next?" · "Trứng ếch đứng đầu. Tiếp theo là gì nhỉ?" `messages.done`: "Great! A frog changes as it grows." · "Tuyệt! Con ếch đổi hình khi lớn lên."
- Cả năm ảnh đã có (chính là năm ảnh của hình vòng ô "Tadpole to frog"); chỉ cần crop vuông. `tray_froglet` quay lại làm thẻ. Trước kia nó bị bỏ vì giống giỏ "Becomes a frog"; trong hàng xếp không còn giỏ nên hết lý do đó.
- Chơi mới nói một việc: ếch đổi hình. Bướm đã có ở ô Học và q4 (`order_sequence` bướm), nên mỗi loài một chỗ: Chơi là ếch, Quiz là bướm.
- Mất khỏi Chơi: cặp đối lập "giống mẹ / không giống mẹ" (key `young_look_like_parents`). Ý đó còn ở ô Học 1 và q6. pm cân.

**3. Không đổi, có lý do** (không ép thứ tự giả).

| Bài | Lý do giữ giỏ |
| --- | --- |
| `cay/04` nụ → hoa → quả | Có thứ tự thật, nhưng q4 là `order_sequence` đúng chuỗi này (cùng ba ảnh bí), và dòng Chơi 04 đã ghi lý do giữ giỏ. Đổi sang `row` thì phải thay q4, kéo theo đổi dãy format Quiz. Không đề xuất. |
| `cay/02, 03, 05, 06` | 02 cây cần gì: nguyên nhân, không phải trình tự. 03 rễ, thân, lá: đây là thứ tự theo vị trí (trên → dưới), hợp `stack` hơn (TEMPLATE có `stack`, cần hình nền). Ngoài ba kiểu của ticket, nên **chỉ hỏi** ios-dev và designer xem Explorer có `stack` chưa, không tính vào số dạng. 05 ăn phần nào của cây: phân loại. 06 lá: "nhỏ → to" không đọc được từ ảnh (không có thước), nên không phải trục thật. |
| `tt/04` mây đen → mưa → vũng nước | Có chuỗi thật, nhưng q4 ("What comes after heavy rain?") hỏi đúng chặng này, và ảnh mây đen, vũng nước đang là lựa chọn q4 (lỗi `option_and_card` nếu làm thẻ). Bài 4 cần giữ cặp đối lập mùa mưa, mùa khô. |
| `tt/01, 02` | Phân loại đồ dùng, dấu hiệu theo mùa. Cặp 01–02 vẫn là giỏ liền nhau (nhận như nhóm giỏ Duy đã chấp nhận). |
| `tt/05, 06` | Cả hai là vòng thật (mười hai tháng, bốn mùa); lặp 05–06 giữ, lý do đã ghi ở Lộ trình. |
| `lon/02, 03, 06` | 02, 03 là hai giỏ gần giống nhau (bú sữa, nở từ trứng); 03 còn cần thẻ rùa cho q5; 02 q4 đã xếp em bé, trẻ em, người lớn. 06 là ba nhu cầu, phân loại. Lặp 02–03 giữ. |
| `sv` | 06 có trục thật (nơi sống nhỏ → lớn) nhưng đã là q5 `order_sequence`; 07 là phân loại con vật theo nơi sống. Còn lại là phân loại (03 đã ghi `axis` không hợp). Không đề xuất. |
| `noi` | 08 có trục thật (ít nước → nhiều nước) nhưng đã là q4 `order_sequence`. Bảy bài còn lại là nơi sống, phân loại. Không đề xuất. |
| `ct` | Lướt sáu bài: bộ phận, giác quan, không thứ tự hay trục. Không đề xuất. |
| `nui` | 02 có trục thật (đất bằng → đồi → núi) nhưng đã là q4 `order_sequence` ("Start with the highest"); đổi Chơi thì lặp Quiz. Các bài còn lại là phân loại. Không đề xuất. |

**4. Ước tính sau khi đổi** (đếm tay theo Lộ trình, chờ máy xác nhận).

| Chủ đề | Dạng sau đổi | Số dạng | `variety` | `repeat` |
| --- | --- | --- | --- | --- |
| `cay` | row · giỏ ×5 · cycle | 3 | 0 | 4 (03–06) |
| `tt` | giỏ · giỏ · axis · giỏ · cycle · cycle | 3 | 0 | 2 (02, 06) |
| `lon` | cycle · giỏ · giỏ · row · cycle · giỏ | 3 | 0 | 1 (03) |

- `topic_play_variety` ba chủ đề `cay`, `tt`, `lon`: 1 → **0** mỗi chủ đề; toàn Explorer 9 → **6**.
- `topic_play_repeat` toàn Explorer: 38 → **34** (cay −1, tt −2, lon −1). Đạt "giảm so 38".
- Tám cặp giỏ liền nhau còn lại ở ba chủ đề: nhận như nhóm giỏ Duy đã chấp nhận (R2 phương án 1), trừ khi pm muốn thêm đổi.

**5. Rủi ro và việc cho người khác.**
- (→ designer) Ảnh mới: `cay/07` ba ảnh (hạt xoài, cây xoài con, hoa xoài); `tt/03` 0 ảnh mới; `lon/04` 0 ảnh mới (cần crop 1:1; nếu `images check` báo `option_and_card` thì chọn ảnh nòng nọc khác, vì `explore_tadpoles` đang là lựa chọn w2 và q1 của chính bài này).
- (→ designer, dev) Bỏ thẻ giỏ thì các khoá ảnh nguồn (`tray_hat`, `tray_scarf` ở `tt/03`; `tray_chrysalis`, `tray_caterpillar`, `tray_kitten`, `tray_piglets` ở `lon/04`) vẫn có bài khác trỏ tới bằng `same_as`. Làm như tiền lệ `tray_froglet`: giữ mục ảnh trong file chọn ảnh, chạy quét `same_as` chết.
- (→ pm) `cay/07` cycle xoài và `lon/05` cycle đậu cùng dạy vòng đời cây. Khác loài và khác bậc (capstone chủ đề này, rồi áp dụng sang loài khác), nhưng pm cân có thừa không. Nếu thừa thì `cay` ở lại 2 dạng và pm nhận cảnh báo `variety` có lý do.
- (→ tester) `tt/03`: q4 xếp bốn mùa theo lịch, Chơi xếp ngày theo nóng, lạnh. Kiểm bé có lẫn không (chơi thử trên iPhone 16).
- Khi sửa: đổi `thinking_tool` và dòng `play:` trong `## Lộ trình` (máy báo `arrange_layout_mismatch` nếu lệch): `cay/07` → `feedback_loop`, `arrange_board/cycle`; `tt/03` → `spectrum`, `arrange_board/axis`; `lon/04` → `sequence`, `arrange_board/row`. Cập nhật dòng `>` giải thích và đoạn "Phần Chơi" cũ trong ba `_topic.md`.
- Mọi `feedback` trên đã ≤ 8 từ EN và không chứa tên ô; sẽ chạy `age_words_en`, `arrange_feedback_required` khi viết thật.

### phiên chính chốt bước 0 (11/12)
- Số máy trước (`validate` HEAD c074ffd): `topic_play_variety` 9; `topic_play_repeat` 38 (cay 5, tt 4, lon 2), khớp số đếm tay của content-editor.
- **Chốt ba bài đúng đề xuất content-editor:** `cay/07` giỏ → `cycle` vòng đời xoài; `tt/03` giỏ → `axis` nóng → lạnh, ba thẻ, không đặt xuân; `lon/04` giỏ → `row` đời ếch.
- **`cay/07` thay vì `cay/04`.** Đổi `cay/04` thì repeat giảm thêm 1, nhưng q4 đã là `order_sequence` nụ → hoa → quả, Chơi sẽ trùng y câu Quiz. `cay/07` gắn chặng hoa → quả vào việc của hoa, đúng chủ đề bài. Trùng ý vòng đời cây với `lon/05` chấp nhận: hai chủ đề khác nhau, cây khác nhau.
- **`lon/04` mất cặp "giống mẹ / không giống mẹ" khỏi Chơi:** chấp nhận. Ý này còn ở ô Học 1 và q6.
- **Không đổi, nhận lý do của content-editor:** `cay/03` (dạng `stack` ngoài phạm vi), `sv`, `noi`, `nui`, `ct`.
- **Giao việc song song:**
  - content-editor sửa ba bài và `_topic.md`: `## Lộ trình`, `thinking_tool`.
  - designer làm ảnh thẻ: ba ảnh xoài cho `cay/07`, crop cho `tt/03` và `lon/04`. Giữ mục ảnh giỏ cũ nếu còn bài khác trỏ `same_as`; nòng nọc tránh trùng `option_and_card`.
  - Sau đó dev chạy pipeline, ios-dev viết UI test chơi trọn ba bài, tester chấm và chạy lượt máy.

### content-editor sửa (11/12)

*(Nháp AI, chưa duyệt. Người soạn không chạy được lệnh: chưa chạy `validate`, `measure-explorer`, `images check`. Chỉ sửa `content/explorer/...md` và ticket này; không sửa JSON ảnh.)*

**1. File và khối đổi.** Mỗi bài: `## Chơi` đổi từ `### tray` (`sort_into_groups`) sang `### arrange` (`arrange_board`), giữ `id` của khối; `thinking_tool` ở frontmatter; `## Lộ trình` trong `_topic.md` (dòng `thinking_tool`, `play:`, dòng `>`). Không đổi chữ Ý chính, Khởi động, Học, Quiz (chỉ chỉnh dòng `>` ghi K10). Ghi chú cho hoạ sĩ và cho dev trong mỗi bài đã sửa theo khối mới.

| Bài | Chơi mới | `thinking_tool` | `_topic.md` |
| --- | --- | --- | --- |
| `content/explorer/cay-quanh-em/07-hoa-nhieu-mau-nhieu-hinh.md` | `cycle` vòng đời xoài, 5 ô, `fixed: arrange_s1` (hạt xoài), 4 thẻ bé đặt | `cluster` → `feedback_loop` | `cay` khối 07: `arrange_board/cycle` |
| `content/explorer/thoi-tiet-va-cac-mua/03-mua-thu-va-mua-dong.md` | `axis` nóng → lạnh, 3 ô, 3 thẻ, không ô mốc, `axis.low` Hot · Nóng, `axis.high` Cold · Lạnh | `cluster` → `spectrum` | `tt` khối 03: `arrange_board/axis` |
| `content/explorer/lon-len/04-con-vat-doi-hinh-dang.md` | `row` đời ếch, 5 ô, `fixed: arrange_s1` (trứng ếch), 4 thẻ bé đặt | `cluster` → `sequence` | `lon` khối 04: `arrange_board/row` |

Cả ba `_topic.md`: `cay-quanh-em/_topic.md`, `thoi-tiet-va-cac-mua/_topic.md`, `lon-len/_topic.md`. Dòng `>` ở mục "Lộ trình" ghi lý do và số dạng sau đổi. Các đoạn "Phần Chơi (giỏ, SK-071)" cũ trong `_topic.md` để làm lịch sử (chỉ đánh dấu hàng bài 7 của `cay`).

**2. Lời mascot và thẻ (EN ≤ 8 từ).**
- `cay/07`: `prompt` "Make the mango tree's life cycle." · "Em ghép vòng đời cây xoài nhé."; `start` "The seed comes first. What is next?" · "Hạt đứng đầu. Tiếp theo là gì nhỉ?"; `done` "Great! Fruit holds seeds. Plants start again." · "Tuyệt! Quả có hạt. Cây lại bắt đầu." Thẻ: hạt xoài (mốc), cây xoài con, cây xoài to, hoa xoài, xoài xanh; `feedback` bốn thẻ bé đặt, 5–7 từ.
- `tt/03`: `prompt` "Put the days in order."; `start` "Sort these days from hot to cold." · "Em xếp các ngày từ nóng đến lạnh nhé."; `done` "Great! From summer to winter, it gets colder." · "Tuyệt! Từ hè sang đông, trời lạnh dần." Thẻ: ngày nắng, ngày thu, ngày đông; `feedback` 5–6 từ, không có chữ "hot", "cold", "nóng", "lạnh".
- `lon/04`: `prompt` "How does a frog change?" · "Con ếch đổi hình thế nào?"; `start` "Frog eggs come first. What is next?" · "Trứng ếch đứng đầu. Tiếp theo là gì nhỉ?"; `done` "Great! A frog changes as it grows." · "Tuyệt! Con ếch đổi hình khi lớn lên." Thẻ: trứng ếch (mốc), nòng nọc, nòng nọc mọc chân, ếch con, ếch; `feedback` bốn thẻ, 4–6 từ.
- Chữ mới cần `tts` EN và VI (từng bài ghi ở dòng `>` mục Chơi): `prompt`, `start`, `done`, các nhãn thẻ khoá mới, các `feedback`, hai nhãn đầu trục của `tt/03`.

**3. Khoá ảnh mới cho designer gắn ảnh (khoá trong file chọn ảnh, nhóm `arrange`).**
- `cay/07`: **ảnh mới ba cái, cùng loài xoài:** `arrange.arrange_seed` (hạt xoài), `arrange.arrange_young` (cây xoài con), `arrange.arrange_flowers` (hoa xoài). **Dùng lại, crop vuông:** `arrange.arrange_tree` ← `explore_big_tree` (`cay-quanh-em/cay-moc-len-tu-hat`), `arrange.arrange_mango` ← `tray_green_mango` (`co-the-cua-em/nem-va-so`).
- `tt/03`: **0 ảnh mới, crop vuông:** `arrange.arrange_sunny` ← `explore_sunny` (bài 1), `arrange.arrange_autumn` ← `explore_autumn`, `arrange.arrange_winter` ← `explore_winter`.
- `lon/04`: **một ảnh mới:** `arrange.arrange_tadpole` (nòng nọc nhỏ chưa mọc chân, khác `explore_tadpoles` và ảnh q2, để tránh `option_and_card` với w2, q1). Không cần ảnh mới cho phần còn lại: `arrange.arrange_eggs` ← `q4_eggs`, `arrange.arrange_frog` ← `q4_frog` (crop vuông); đổi khoá, ảnh giữ: `arrange.arrange_tadpole_legs` ← mục `tray.tray_tadpole_legs`, `arrange.arrange_froglet` ← mục `tray.tray_froglet` (phần ghép `explore_frog` trỏ theo khoá mới).

**4. Khoá giỏ bị bỏ (designer xử lý `same_as`; đã grep `content/` 11/12, không bài ngoài ba bài này trỏ khoá nào dưới đây).**
- `cay/07`: nhóm `tray.tray_flowers`, `tray.tray_fruits`, `tray.tray_seeds`; thẻ `tray.tray_pumpkin`, `tray.tray_lotus`, `tray.tray_peanuts`, `tray.tray_mango`, `tray.tray_bougainvillea`, `tray.tray_beans`. Ảnh nguồn là ảnh của bài 1, 4, 5 nên còn ở đó.
- `tt/03`: nhóm `tray.tray_cold`, `tray.tray_hot`; thẻ `tray.tray_hat`, `tray.tray_scarf`, `tray.tray_tshirt` (đều `same_as`). Ba ảnh gốc **không còn chỗ dùng nào**: `tray.tray_wool_hat`, `tray.tray_fan`, `tray.tray_quilt`; designer quyết giữ hay bỏ file.
- `lon/04`: nhóm `tray.tray_like_mum`, `tray.tray_frog`, `tray.tray_butterfly`; thẻ `tray.tray_kitten`, `tray.tray_piglets`, `tray.tray_caterpillar`, `tray.tray_frog_eggs`. **Khoá đổi chỗ, ảnh giữ** (md đã trỏ khoá mới): `tray.tray_chrysalis` → `q4.q4_chrysalis` (từ `chrysalis`, phần ghép `explore_butterfly` trỏ theo); `tray.tray_tadpole_legs` → `arrange.arrange_tadpole_legs` (từ `tadpole`, phần ghép `explore_frog`); `tray.tray_froglet` → `arrange.arrange_froglet`.

**5. Bump `version` (so HEAD c074ffd).** Ba khối Chơi cùng `id` cũ, `version` 1 → **2** (đổi dạng khối), mỗi khối có một dòng `>` "version 1 thành 2 (SK-165): đổi dạng khối Chơi". Khối khác (Học, Khởi động, Quiz, Từ vựng) không đổi `version` vì không đổi điều được hỏi hay chữ đọc. `dev` chạy `ids`/`validate` kiểm không có hai khối cùng `id`.

**6. K10 (câu Quiz nào dựa vào Chơi).** Không câu nào dựa vào giỏ cũ; đã ghi dòng `>` K10 ở đầu mỗi bài. Hai chỗ đổi dòng `>` vì nhắc Chơi cũ: `tt/03` q5 (ảnh áo khoác từng đỡ bằng giỏ "Cold days"; nay chỉ ý chính hai và từ `coat`), `lon/04` q4 (bỏ chỗ dựa "thẻ Chơi Chrysalis"). `cay/07` q5, q6 sửa dòng `>`. `lon/04` q5 vẫn dựa thẻ Chơi "Tadpole with legs": thẻ còn trong hàng ếch.

**7. Việc cần dev kiểm bằng máy.** `content-cli validate` Explorer (`arrange_layout_mismatch`, `arrange_feedback_required`, `arrange_label_long`, `age_words_en` cho "trunk", "bunch", "hangs", "hops", "seedling"; `play_message_long`; `topic_play_variety`, `topic_play_repeat`: kỳ vọng `variety` 0 ở `cay`, `tt`, `lon`; `repeat` cay 5→4, tt 4→2, lon 2→1; `image_reuse_target_missing` ở các câu "Dùng lại hình `q4_chrysalis`", "`arrange_tadpole_legs`"); `measure-explorer` (độ dài `start`, `done`, nhãn); `--key-points`; `images check` (`option_and_card`, `twice_in_run`, luật 7).

**8. Còn chưa chắc / pm, tester, designer xem.**
- (→ pm) **Mục tiêu bài lệch Chơi:** `cay/07` mục tiêu "so hoa theo màu và hình", Chơi nay là vòng đời xoài (ý cả chủ đề). `tt/03`: ý chính hai "mặc áo ấm" mất chỗ luyện ở Chơi (còn ý chính, q5, từ `coat`). `lon/04`: phần bướm chỉ còn ô Học và q4; "chrysalis" nay nghe lần đầu ở nhãn thẻ q4 (nếu tester thấy bé không xếp được thì thêm chữ vào `fact` ô Butterfly).
- (→ pm) **Luật 7 ở `tt/03`:** `explore_autumn` và `explore_winter` mỗi ảnh 4 chỗ (ô Học, từ vựng, thẻ Chơi, q6 với winter). Nhận cảnh báo hay đổi ảnh từ vựng `cool`.
- (→ pm) `tt/03` `done` nói "summer" mà thẻ ghi "ngày nắng": đề xuất thay nếu thấy lệch (đã ghi ở bài).
- (→ ios-dev, designer) Explorer `axis` có vẽ chữ hai đầu `axis.low`/`axis.high` không (TEMPLATE nói "thường không cần"); nếu app chỉ vẽ cái nêm "nhỏ → to" thì chiều "nóng → lạnh" cần xác nhận không làm bé hiểu ngược.
- (→ tester) `tt/03`: q4 `order_sequence` (xuân, hè, thu) và Chơi `axis` (nắng, thu, đông) cùng "xếp thứ tự" trong một bài: kiểm bé lẫn.
- (→ designer) `cay/07` `arrange_tree`: ảnh cây xoài to có thấy nhiều quả thì crop thân, tán. `lon/04` `arrange_tadpole`: nếu chỉ có ảnh nhiều nòng nọc thì cắt gần một con rồi chạy `images check`.
- `[CẦN KIỂM]` mới ghi trong bài: hoa xoài mọc thành chùm; hạt xoài (hột xoài) mọc thành cây xoài con; ngày nắng nóng hơn ngày thu, thu hơn đông ở nơi có bốn mùa; trứng ếch và nòng nọc, ếch con còn đuôi (đã có sẵn).

### designer ảnh (11/12)

Ba file chọn ảnh đã sửa: `content/images/explorer/cay-quanh-em/hoa-nhieu-mau-nhieu-hinh.json`, `content/images/explorer/lon-len/con-vat-doi-hinh-dang.json`, `content/images/explorer/thoi-tiet-va-cac-mua/mua-thu-va-mua-dong.json`. Đã chạy `images fetch` ba file (ảnh mới vào `content/.images`, không lỗi) và `images check`. Không sửa md.

**`cay/07` cycle xoài** (năm khoá `arrange.*`, thẻ vuông 1:1)
| Khoá | Ảnh | Giấy phép |
| --- | --- | --- |
| `arrange_seed` (mốc) | *Mango kernels* (Commons, User:Mattes): hạt xoài bổ ra, vỏ hạt xanh nhạt, nhân trắng, crop ~1014 px | Public domain |
| `arrange_young` | *Mango sprout* (SYFTV1), cây xoài con lá non trong chậu, crop vuông | CC0 |
| `arrange_tree` | *Mango tree (Mangifera indica)* (Philipola), cùng ảnh `explore_big_tree`, crop vuông thấy tán, thân, gốc | CC0 |
| `arrange_flowers` | *Mangifera indica-- Mango Flowers (27187839673)* (Dick Culbert), chùm hoa xoài | CC BY 2.0 |
| `arrange_mango` | `same_as` `tray.tray_green_mango` (nem-va-so), crop đã vuông | CC BY 3.0 |
- **`arrange_seed` là ảnh tạm, cần pm hay content-editor cân.** Không tìm được ảnh nguyên hạt xoài (hột) hợp luật: Commons mọi ảnh "Mango seed/stone/kernel" đều CC BY-SA (trừ *Mango kernels*, PD, là hạt bổ đôi); các ảnh "Mango seeds" CC0 của Judgefloro là thịt quả. Openverse có hope_art "Mangoes seeds (mangifera indica)" CC BY 2.0, nhiều hột nâu trên nền tối, đẹp đúng ý nhưng Openverse ghi 500×500 (bản Flickr thật 640×640), `fetch` từ chối dưới MIN_EDGE 600. Hướng thay nếu pm muốn: (a) hạ MIN_EDGE cho ảnh này (không nên, sửa tool), (b) hình tự vẽ giấy cắt (cần pm đồng ý như `bean-sprout` của SK-051, nhưng bảng này toàn ảnh chụp), (c) giữ ảnh bổ đôi này. Alt VI "Một hạt xoài" nên đổi thành "Một hạt xoài bổ đôi" nếu giữ (→ content-editor).
- Khoá cũ `tray.*` của giỏ bài này (`tray_lotus`, `tray_seeds`…) giữ nguyên trong JSON vì chưa rõ md còn trỏ; chỗ hiện tại không ai khác trỏ.

**`lon/04` row đời ếch** (khoá đổi theo md của content-editor)
| Khoá | Ảnh | Ghi chú |
| --- | --- | --- |
| `arrange_eggs` | `same_as` `arrange.arrange_eggs` (ca-va-luong-cu), trứng ếch CC0, đã vuông | thay `tray_frog_eggs` |
| `arrange_tadpole` | *Toad tadpole* (NPS Photo), nòng nọc một con, chưa chân, trên nền cát; crop vuông ~2074 px | Public domain; **mới**; khác `explore_tadpoles` (w2, q1) và Viksjoen (q2) |
| `arrange_tadpole_legs` | *Tadpole - Flickr - GregTheBusker*, crop cũ (đã vuông) | đổi khoá từ `tray_tadpole_legs`; CC BY 2.0 |
| `arrange_froglet` | *Fully-formed Tadpole* (Semuasiji), thêm crop vuông `left .21 width .6697`: đầu, bốn chân, đoạn đuôi | đổi khoá từ `tray_froglet`; CC BY 4.0 |
| `arrange_frog` | cùng ảnh `q4_frog` (Chinese Bullfrog, CC BY 2.0), crop vuông thấy mặt và hai chân trước, 684 px | thay `tray_frog` |
- `q4.q4_chrysalis` giờ là mục gốc (trước `same_as` `tray_chrysalis`); `vocab.chrysalis` và phần ghép `explore_butterfly` trỏ theo. Phần ghép `explore_frog` trỏ `arrange_tadpole_legs`, `arrange_froglet`. Ảnh ghép dựng sẵn không đổi.
- Đã bỏ khoá giỏ cũ md nói bỏ: `tray_like_mum`, `tray_frog`, `tray_butterfly`, `tray_kitten`, `tray_piglets`, `tray_caterpillar`, `tray_frog_eggs`, `tray_tadpole_legs`, `tray_froglet`, `tray_chrysalis`. Còn `tray_tadpoles`, `tray_calf` (md không nhắc, không ai trỏ): để dev/pm dọn nếu muốn. Đã grep: không file ảnh nào ngoài bài này trỏ các khoá đã bỏ.
- Nòng nọc là ảnh nòng nọc cóc (trang gốc ghi toad), hình dáng giống nòng nọc ếch ở chặng này; alt EN "A small tadpole swimming" đúng.

*(content-editor bổ sung 11/12, vòng chỉnh theo ảnh: `cay/07` `arrange_seed` alt "A mango seed cut in half." · "Một hạt xoài bổ đôi.", nhãn giữ. `tt/03` `arrange_autumn` brief và alt theo lá bạch quả vàng trên trời xanh; `arrange_winter` brief "người mặc áo ấm ngoài trời", alt chung "People in warm clothes on a cold day", `feedback` đổi "Look at the warm clothes." · "Em nhìn những bộ quần áo ấm." (cần `tts` lại, designer báo nếu ảnh chốt không có người mặc áo ấm). `done` đổi "Great! From sunny to winter, it gets colder." · "Tuyệt! Từ ngày nắng sang mùa đông, trời lạnh dần." (cần `tts` lại). `version` Chơi giữ 2. Cả bài không có "mùa xuân".)*

*(content-editor 11/12, lật trục theo phương án B của ios-dev: `tt/03` nay lạnh → nóng. Thứ tự ô: `arrange_winter` → `arrange_autumn` → `arrange_sunny`; `axis.low` Cold · Lạnh, `axis.high` Hot · Nóng; `start` "Sort these days from cold to hot." · "Em xếp các ngày từ lạnh đến nóng nhé."; `done` "Great! Each day gets a bit warmer." · "Tuyệt! Mỗi ngày lại ấm hơn một chút."; `version` giữ 2. Cần `tts` lại `start`, `done`, hai nhãn đầu trục.)*

**`tt/03` axis lạnh → nóng (đã lật; bảng dưới là thẻ, không phụ thuộc chiều)**
| Khoá | Ảnh | Giấy phép |
| --- | --- | --- |
| `arrange_sunny` | `same_as` `explore_sunny` (thoi-tiet-hom-nay), đã vuông | CC0 |
| `arrange_autumn` | lá bạch quả vàng trên trời xanh (cùng ảnh `q4_yellow`, `q2`), crop vuông 2000 px | CC BY 4.0 |
| `arrange_winter` | *Foggy street in Southern California* (Alanthebox), phố vắng trong sương, không tuyết, crop vuông 3008 px | CC0 |
- Lệch brief md ("dùng lại `explore_autumn`, `explore_winter`"): dùng lại thì `explore_autumn` (với `vocab.autumn`, `vocab.cool`) và `explore_winter` (với `vocab.winter`, `q6`) lên 4 chỗ trong bài, `places_in_lesson` 4. Đổi ảnh thì mỗi ảnh còn ≤3 chỗ. (→ content-editor: sửa `image.brief` hai thẻ này thành "ảnh mới khác `explore_*`", alt EN/VI hợp ảnh: "A yellow ginkgo leaf against a blue sky" hay tương đương; "A quiet street in thick fog". Feedback "Look at the clear blue sky" khớp ảnh thu, "Fog hangs over the street" khớp ảnh đông.)

**Kết quả `images check`** (từng file; toàn `content/images/explorer`: 64 file, `image_small` 0, lệch khung 0)
| Bài | `twice_in_run` | `option_and_card` | `places_in_lesson` |
| --- | --- | --- | --- |
| `cay/07` | 0 | 0 | 3 dòng (cũ, không do Chơi): `w1` hàng rào tre 4 chỗ (hình câu bị ẩn), hoa sen 4 chỗ (`explore_petals`, `q1_lotus`, `q4_lotus`, `vocab.petal`), hướng dương 4 chỗ (`explore_sunflower`, `q1_sunflower`, `q2`, `vocab.sunflower`). Trước khi đổi Chơi: 4 dòng, hoa sen 5 chỗ |
| `lon/04` | 0 | 0 | 1 dòng (cũ): `w1` hàng rào tre 5 chỗ, hình câu bị ẩn |
| `tt/03` | 0 | 0 | 1 dòng (cũ): `w1` hàng rào tre 4 chỗ, hình câu bị ẩn |
- Toàn Explorer: `option_and_card` 2, cả hai ở `tt/06` (`q1_coat`/`q4_coat`, `q1_tshirt`/`q4_tshirt`), không thuộc SK-165.
- Mục tiêu "`places_in_lesson` ≤ 3": ba bài đều ≤ 3 chỗ cho ảnh do Chơi mới thêm; còn dòng cũ ở `cay/07` (hoa sen, hướng dương) và `w1` ba bài là ảnh dùng lại ở Khởi động/Quiz/Học, ngoài việc đổi Chơi. Sửa `cay/07` cần đổi md (→ content-editor), không làm trong lượt này.
- `same_as` chết: `images check` toàn Explorer không báo lỗi. Chưa chạy `validate`, `build`, `tts`.

### designer ảnh, bổ sung (11/12, theo phiên chính)
- `arrange_seed` (`cay/07`): giữ ảnh hạt bổ đôi PD, không đổi.
- `tt/03` `arrange_winter`: thay ảnh phố sương bằng *Dry grass with frost 2* (W.carter, CC0), cỏ khô phủ sương giá trắng, ảnh gốc vuông 3283 px không crop; không người, không chữ. Chọn sương giá vì không tìm được ảnh CC0/PD/CC BY người mặc áo ấm ngoài trời không lộ mặt gần. Feedback thẻ đông trong md ("Fog hangs over the street") không còn hợp ảnh (→ content-editor: đổi theo ảnh, ví dụ "White frost covers the grass.", VI "Sương giá trắng phủ cỏ."; alt "Dry grass covered in white frost"). Đã `fetch` OK.
- Dọn `tray.tray_tadpoles`, `tray.tray_calf` khỏi `lon-len/con-vat-doi-hinh-dang.json` (không ai trỏ).
- `images check` sau khi sửa: `lon/04` và `tt/03` đều `twice_in_run` 0, `option_and_card` 0; toàn Explorer không lỗi.

### ios-dev (11/12)

*(Chỉ sửa `apps/ios/`; không sửa app, chỉ test. Chưa boot máy, chưa chạy test; gói trong `content/.build/pack` hiện vẫn là gói cũ, ba bài còn `sort_into_groups` version 1, nên mọi test SK165 chỉ xanh sau khi dev build gói mới.)*

**1. Trả lời câu hỏi `axis` (→ content-editor, designer, pm).**
- **Explorer không vẽ và không đọc chữ hai đầu trục.** `ArrangeBoardView.axisEnds`: Explorer chỉ vẽ cái nêm giấy (`ArrangeWedgeShape`, mỏng ở đầu `low` bên trái, dày ở đầu `high` bên phải) và hai chấm nâu, chấm nhỏ 10 pt bên trái, chấm to 22 pt bên phải. Chữ `ends.low`/`ends.high` chỉ vẽ ở Discoverer/Scientist. Hai nhãn chỉ được tải trước clip (`ArrangeSpeech.boardWords`), không nơi nào phát. Với Explorer, chiều xếp chỉ đến từ lời `start` ("Sort these days from hot to cold.") và ô sáng đầu tiên.
- **Cú pháp md khớp cái app đọc.** `axis.low.en/vi`, `axis.high.en/vi` thành `play.axis.ends.low/high` (schema `common.schema.json`, model `ArrangeAxis.Ends`), giống `TEMPLATE.md` mẫu "Less water / More water". Giữ được: Explorer bỏ qua, không hại, vẫn tốn clip TTS.
- **Chiều trục:** ô theo thứ tự `slots`, trái sang phải: `arrange_s1` ngày nắng (Nóng) ở đầu nêm mỏng, chấm nhỏ; `arrange_s3` ngày đông (Lạnh) ở đầu nêm dày, chấm to.
- **Bé có hiểu ngược không:** khó xếp ngược, vì Explorer chơi từng ô một: ô trái nhất sáng trước, lời nói "từ nóng đến lạnh", chạm sai thì thẻ nảy về, sai hai lần thì thẻ đúng sáng. Chỗ lệch nhỏ là hình: hai bài `axis` Explorer có sẵn (`gn/02` nhỏ → to, `gn/05` `gn/07` ít chân → nhiều chân) dùng nêm theo nghĩa "càng phải càng nhiều". Ở `tt/03` đầu dày, chấm to lại là "Lạnh", nên bé có thể nghĩ đầu to là "nóng hơn". Lời `feedback` không nói nóng hay lạnh, nên bé chọn ngày đông trước chỉ nghe "Sương mù phủ kín con phố", không biết vì sao sai.
- **Đề xuất, ưu tiên nội dung, không sửa app:**
  - (A, khuyên dùng) Giữ nóng → lạnh như bây giờ. Lý do: hè → thu → đông đúng thứ tự lịch, ăn với q4. Tester xem bé chơi thử (đã ghi ở bước 0).
  - (B) Nếu tester thấy bé xếp ngược: content-editor lật thành lạnh → nóng. Ô theo thứ tự `arrange_winter`, `arrange_autumn`, `arrange_sunny`; `axis.low` Cold · Lạnh, `axis.high` Hot · Nóng; `start` "Sort these days from cold to hot." · "Em xếp các ngày từ lạnh đến nóng nhé."; `done` theo chiều mới. Khi đó nêm dày và chấm to rơi vào "nóng" (nhiều nhiệt), đúng nghĩa "ít → nhiều" của TEMPLATE. Đổi xong thì sửa `answers` của `tt/03` trong `SK165…boards`.
  - (C, chỉ khi bắt buộc) Cho Explorer vẽ chữ hai đầu, hay thay chấm bằng hình Mặt Trời và bông tuyết. Việc này đổi app và canvas: ticket riêng, designer dựng trước.

**2. File test.**
- Mới: `apps/ios/ScienceKidsUITests/SK165ExplorerPlayVarietyUITests.swift`.
  - `testPackRebuiltForSK165`: kiểm trên gói, không mở app. Mỗi bài kiểm `type` `arrange_board`, `layout`, `version` 2, không còn `items`/`groups`, đáp án các ô theo thứ tự, `fixed`, mỗi thẻ bé đặt có `feedback` EN và VI. Marker: `start`/`done` EN của `cay/07` và `lon/04`, `start` EN của `tt/03`, `axis.ends` Hot/Nóng và Cold/Lạnh, nhãn thẻ "Mango flowers", "Winter day", "Young frog".
  - `testMangoCycleToReward`, `testHotToColdAxisToReward`, `testFrogRowToReward`: chơi trọn từ Khởi động tới Thưởng, mọi câu đúng ngay lần đầu, có kiểm bong bóng lúc đầu và khi xong bảng. Ảnh `sk165-c7-*`, `sk165-t3-*`, `sk165-l4-*`; màn Chơi là `-01-board` và `-01-board-done`.
  - `testBoardBubblesPrintWholeInVietnamese`: mở thẳng màn Chơi ở chế độ "Cả hai" cho ba bài, thêm `tt/03` ở `vi_first`. Probe có sẵn của màn xếp là `lesson.play.message.first`/`.second`, đạt khi `fit85=whole` (tiêu chí SK-116). Kiểm ở bốn lúc: đầu bảng, sau mỗi lần chạm một trong hai thẻ sai (lời `feedback`), và khi xong (`done`). Ảnh `sk165-play-<c7|t3|l4|t3-vi_first>-start`, `-wrong-<key>`, `-done`.
  - `testGrowingLesson2CalfQuestionShot`: nợ SK-164. Chơi `lon/02` tới q2, chụp `sk165-l2-q2-calf`, kiểm lựa chọn `q2_calf` nằm trên màn.
- Sửa:
  - `ExplorerBatch.swift`: `playToReward` chơi được cả `arrange_board`; thêm `arrangeBubbleCut`.
  - `PlayDrag.swift`: `arrangeAll` có thêm tham số `tapDone`, mặc định `true`, nên lời gọi cũ không đổi.
  - `SK164ExplorerDebtUITests.testFlowersLesson7ToReward`: không sửa code. Sau khi gói build lại, `cay/07` đi nhánh bảng `cycle`.
  - `SK162`/`SK163`: chỉ sửa chú thích (thêm `tt/03`, `cay/07`, `lon/04` vào danh sách bảng). Không marker cũ nào kiểm chuỗi Chơi của ba bài: grep `tray_` và slug ba bài trong `ScienceKidsUITests` không trúng.
  - `Packages/SKKit/Tests/LessonPlayerTests/OneBasketBubbleFitTests.swift`: ngưỡng `baskets.count >= 50` hạ xuống `>= 45`. Sau SK-165 còn đúng 50 bài giỏ, nếu không hạ thì đổi thêm một bài nữa là đỏ.
- **Kiểm compile:** chạy `./bootstrap.sh` (xcodegen, để file mới vào project), rồi `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator'`: `** TEST BUILD SUCCEEDED **`, exit 0, không cảnh báo ở các file đã sửa. Trước khi chạy đã kiểm `pgrep -x xcodebuild` rỗng, không có `content-cli`.

**3. Lệnh cho lượt máy tester** (sau khi dev build gói mới; iPhone 16; tắt tiếng SK-113 do `SKApp.make()` tự bật; trước đó kiểm `pgrep -x xcodebuild` rỗng và không có `content-cli build`/`tts` đang chạy):
```sh
cd apps/ios && ./bootstrap.sh
TEST_RUNNER_SK_SHOT_DIR=/tmp/sk165-shots xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' \
  -only-testing:ScienceKidsUITests/SK165ExplorerPlayVarietyUITests \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests/testEveryE1LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK162ExplorerE2UITests/testEveryE2LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK163ExplorerE3UITests/testEveryE3LessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests/testFlowersLesson7ToReward \
  2>&1 | tee /tmp/sk165-test.log
grep -c 'moves=1' /tmp/sk165-test.log   # kỳ vọng 0
grep 'SK165 arrange bubble' /tmp/sk165-test.log   # giá trị probe từng lời, để dán vào ticket
xcrun simctl shutdown 'iPhone 16'
```
- Kỳ vọng: SK165 6/6, mỗi quét SK161/162/163 1/1 (vẫn đếm 20 và 25 bài mở được). `SK164…testFlowersLesson7ToReward` có thể bỏ khỏi lượt nếu cần gọn, vì nó trùng với `testMangoCycleToReward`; để trong lệnh là để chứng minh test cũ không vỡ.
- Ảnh cần xem bằng mắt: `sk165-*-01-board` (ba màn Chơi), `sk165-play-t3-start` (nêm và hai chấm của trục nóng → lạnh), `sk165-play-*-wrong-*` (lời `feedback` VI), `sk165-l2-q2-calf`.
- Có thể chạy thêm để chắc, không bắt buộc: `SK116ArrangeLabelsUITests/testEveryExplorerBoard` (quét tên thẻ, có cả ba bảng mới), `LessonPlayerTests` (có `OneBasketBubbleFitTests`).
- (ios-dev 11/12, phương án B) `SK165ExplorerPlayVarietyUITests` theo `tt/03` lạnh → nóng: thứ tự ô `arrange_winter`, `arrange_autumn`, `arrange_sunny`; `axis.ends` Cold/Lạnh, Hot/Nóng; test đổi tên `testColdToHotAxisToReward`. Lúc sửa test, md chưa lật nên bỏ marker `start`/`done` của `tt/03`; chỉ kiểm hai đầu trục và nhãn thẻ. `build-for-testing` generic: TEST BUILD SUCCEEDED. Lệnh lượt máy ở trên giữ nguyên.

### dev pipeline (11/12)
(dev 09:33–09:42; HEAD `c074ffd`; log và số liệu: `/private/tmp/claude-501/s/235946646309/scratchpad/S165/`. Không sửa `content/`, không xcodebuild, không commit. `pgrep` rỗng trước EN, VI và build; memory free 33–48%, đĩa 51–54 GiB.)

**1. Đo (đạt):** `validate content --min-app-version 0.4.0` **0 lỗi**, 499 cảnh báo (273 file); `age_words_en` ở Explorer **0** (4 cảnh báo còn lại đều Discoverer/Scientist, không đổi); grep "trunk", "bunch", "hangs", "hops", "seedling" trong đầu ra validate: không dòng nào. `ids`: 0 id mới, không id trống. `images check content/images/explorer/*/` (64 file): lệch khung 0, `image_small` 0, `twice_in_run` 0, `option_and_card` 2, `places_in_lesson` 142. `terms --group explorer`: 64 bài, chỉ 1 vượt trần (`ct/03`, đã nhận); ba bài đổi: `cay/07` 1 từ (sunflower), `tt/03` 1 từ (autumn), `lon/04` 0.
(Cú pháp `images check` là `content/images/explorer/*/`; truyền chuỗi nhiều đường dẫn trong một biến zsh sẽ báo "không tìm thấy file".)

**2. TTS:** EN 09:34–09:35 (import + 3 chủ đề): **29 clip mới** (tt 10, cay 11, lon 8; có "trunk", "bunch", "hangs", "hops"). TTS VI: dev, bắt đầu 09:35, PID 70680 (`S165/run-vi.sh`), `VIDONE` 09:41: **29 clip mới** (tt 11, cay 11, lon 7). **Cờ ASR trên 29 clip mới: 0** (đối chiếu từng chuỗi mới với danh sách ⚑; các cờ còn lại là clip cũ: tt 21, cay 18, lon 21). `variants.json` +171 dòng so HEAD (tích lũy cả chưa commit từ trước). Cảnh báo chuẩn hoá: "nilon" `cay/02`, "xavan" `tt/04` (clip cũ).

**3. Build: DỪNG ở bước 1 (build phẳng exit 1, 20 s)**, chưa ghi gì vào `content/.build/pack`; `--split`, dry-run, `check-pack`, `check-bundle` chưa chạy, hash chưa đổi (phẳng vẫn `60fd33fc3a33`, tách `fa523b3710ac`).
- Lỗi nội dung (designer): `content/images/explorer/sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho.json:84-87` mục `learn.explore.explore_flowers` có `"same_as": "tray.tray_butterfly"`, `"lesson": "lon-len/con-vat-doi-hinh-dang"`. Khoá `tray.tray_butterfly` đã bị xoá khỏi `lon-len/con-vat-doi-hinh-dang.json` khi `lon/04` đổi sang `arrange_board`. Build: `không có khoá "tray.tray_butterfly"` (bài `sinh-vat-song-o-dau/07` `/learn/0/groups/3/image`). `validate` và `images check` không bắt được lỗi này; chỉ `build` bắt.
- Đề xuất sửa (designer, giữ ảnh bướm đậu trên hoa): `"same_as": "q4.q4_butterfly"`, `"lesson": "goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan"` (mục nguồn đã có ở `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan.json`, `_topic.md:348` ghi bài `sinh-vat-song-o-dau/07` dùng lại). Cần kiểm không còn `same_as` chết khác: quét toàn `content/images/` (SK-163 đã có script).
- Sau khi sửa: chạy lại `S165/run-build.sh` (đã sẵn, 6 bước; hash TTS không đổi nên không cần chạy lại TTS).

**3b. Build lại sau khi phiên chính chép `tray.tray_butterfly` vào `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho.json` (dev 09:43–10:46):** `images check` `sinh-vat-song-o-dau` 7 file: lệch khung 0, `image_small` 0, `option_and_card` 0, `twice_in_run` 0. Chạy lại `import` rồi `run-build.sh` (273 file, `--min-app-version 0.4.0 --require-lang en,vi`); không còn khoá chết nào.
| Bước | Kết quả |
|---|---|
| build phẳng | exit 0 (83 s) |
| build `--split` | exit 0 (45 s) |
| `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` | exit 0 (38 s): 54 707 file, 479,3 MB (502 603 401 byte); không upload |
| `check-pack` phẳng | exit 0 (1 279 s) |
| `check-pack` remote | exit 0 (1 915 s) |
| `check-bundle` | exit 0 (376 s); `ALLDONE` 10:45; bundle 75 296 789 byte |
- **Hash gói (content_version):** phẳng `60fd33fc3a33` → **`5e90f0221637`**; tách `fa523b3710ac` → **`37a6d3e400a0`**. Ảnh trong gói 5 698 → **5 704**. `content/.build/r2-dryrun` đã dựng lại.
- Gói đã build: phẳng `content/.build/pack`, tách `content/.build/pack-split/{remote,bundle}`.

### tester chấm (11/12)

*(tester; chấm giấy theo `docs/learning-philosophy.md` 6.6. Ba bài chỉ đổi khối Chơi, `_topic.md`, ảnh thẻ; Ý chính, Khởi động, Học, Quiz giữ nguyên chữ nên K1–K9, K11–K16 phần ấy kế thừa kết quả SK-162..164 và tôi chỉ kiểm lại chỗ Chơi mới chạm vào. Số `validate`/`terms` lấy từ dev pipeline, tôi không chạy lại `content-cli`.)*

| Mã | cay/07 (cycle xoài) | tt/03 (axis lạnh → nóng) | lon/04 (row đời ếch) |
| --- | --- | --- | --- |
| K1 | Đạt (ô đầu hoa sen/hướng dương, không đổi) | Đạt (ô Autumn, ảnh trời xanh) | Đạt (ô Like mum, trâu mẹ và nghé) |
| K2 | Đạt | Đạt | Đạt |
| K3 | Đạt: thẻ "Mango flowers", "Big mango tree" đi cùng ảnh của chính nó; `trunk`, `bunch` là tên thấy được | Đạt | Đạt: "Tadpole" có trong từ mới; "Young frog" không dùng "froglet" |
| K4 | Đạt (không ý ẩn) | Đạt | Đạt |
| K5 | Đạt: Chơi là mạch kể hạt → cây → hoa → quả; `start` "The seed comes first" đúng mạch | Đạt: bài 1 ý "mát → lạnh"; trục theo nhiệt độ thật. Ghi chú: ngày nắng ≠ mùa hè (xem Lỗi 2) | Đạt: mạch trứng → nòng nọc → chân → ếch con → ếch đúng thứ tự thật |
| K6 | Đạt: `prompt` 6 từ, `start` 4+3, `done` 7 (≤ 8); `feedback` 5–7 từ | Đạt: `prompt` 5, `start` 7, `done` 7 ("Great! Each day gets a bit warmer."); `feedback` 4–6 | Đạt: `prompt` 5, `start` 4+3, `done` 7; `feedback` 4–6 |
| K7 | Đạt: VI "Hạt đứng đầu. Tiếp theo là gì nhỉ?", "Quả có hạt. Cây lại bắt đầu." nghe tự nhiên | Đạt | Đạt |
| K8, K9 | Đạt (Ý chính không đổi) | Đạt | Đạt |
| K10 | Đạt: q1–q6 dựa ô Học, không câu nào dựa Chơi (dòng `>` có ở đầu bài). `images check` `option_and_card` 0 | Đạt: q1–q6 dựa ô Học, không dựa Chơi | Đạt có điều kiện: q5 dựa thẻ Chơi "Tadpole with legs", thẻ còn trong hàng ếch. q4 `order_sequence` bướm: "chrysalis" nay nghe lần đầu ở nhãn thẻ q4; có hình vòng bướm ở ô Học và từ `chrysalis` ở Từ vựng. Chưa thấy trẻ chơi thật, ghi góp ý 3 |
| K11 | Đạt: không phủ định ở Chơi | Đạt | Đạt |
| K12 | n/a ở Chơi; Quiz không đổi | n/a | n/a |
| K13 | Đạt | Đạt | Đạt |
| K14 | Đạt: `terms` 1 từ (sunflower) | Đạt: 1 từ (autumn) | Đạt: 0 từ |
| K15 | Đạt | Đạt | Đạt |
| K16 | Đạt: không số | Đạt | Đạt |
| Khối Chơi: thứ tự thật | Đạt: hạt → cây con → cây to → hoa → quả (ô 1 `fixed` hạt; mũi tên cuối nối về hạt) | Đạt: đông → thu → nắng. Mặt chữ đúng, ảnh thẻ nắng yếu (Lỗi 2) | Đạt: trứng → nòng nọc → nòng nọc có chân → ếch con → ếch |
| `feedback` không lộ đáp án | Đạt: tả ảnh, không nói ô, không nói chặng kế | Đạt: không có "cold/hot/lạnh/nóng" | Đạt có lưu ý: "It hops on land now" / "Giờ nó nhảy được trên cạn" có chữ "now" ngầm báo chặng cuối (góp ý nhẹ) |
| Ảnh khớp nhãn và alt | Đạt có lưu ý: ảnh hạt bổ đôi nhìn giống một miếng xoài xanh có ruột trắng trên thớt gỗ, bé khó nhận ra "hạt" (Góp ý 1; đã được pm chốt giữ) | **Trượt nhẹ**: thẻ nắng xám, cành trụi, Mặt Trời mờ trong sương (Lỗi 2); thẻ đông là cỏ phủ sương giá, khớp nhãn, alt, feedback | **Trượt nhẹ**: thẻ "Young frog" thấy đuôi dài, không "đuôi ngắn"; thẻ "Tadpole with legs" không thấy chân ở cỡ thẻ (Lỗi 1) |

**Kết luận chấm giấy:** không trượt tiêu chí nặng nào ở ba bài. Hai bài có lỗi ảnh thẻ khớp feedback (nhẹ), cần designer và content-editor xử lý; không chặn nghiệm thu nếu pm nhận ghi chú.

**Lỗi (gửi người sửa)**
1. (→ designer, content-editor) `lon/04` `arrange_froglet` (khối `content/explorer/lon-len/04-con-vat-doi-hinh-dang.md:292-299`): ảnh *Fully-formed Tadpole* (Semuasiji) trên màn `sk165-l4-01-board-done` cho thấy đầu, bốn chân và một **đuôi dài sẫm**, nhưng `feedback` nói "Four legs, and a short tail." · "Đủ bốn chân, đuôi còn ngắn." và alt nói "short tail". Thẻ `arrange_tadpole_legs` (`:283`) ở cỡ thẻ không nhìn thấy chân sau, trong khi feedback nói "Look! Two back legs have grown." Tái hiện: mở bài, chạm sai thẻ ếch con để nghe feedback rồi nhìn ảnh; thẻ ở ô 3 và 4 khó phân biệt "có chân" với "đuôi dài". Mong đợi: ảnh thấy được điều feedback nói. Thực tế: lệch. Đề xuất: crop `arrange_tadpole_legs` sát chân sau hoặc đổi ảnh; sửa `feedback`/alt thẻ ếch con theo ảnh ("Four legs, and a long tail." hay đổi ảnh).
2. (→ designer, content-editor) `tt/03` `arrange_sunny` (`03-mua-thu-va-mua-dong.md`, thẻ `arrange_sunny`): ảnh `explore_sunny` crop vuông là Mặt Trời trắng mờ trên nền xám, cành cây trụi, rào chắn tối, trông như ngày đông sương mù; đây là đầu "Nóng" của trục. Cùng lúc thẻ thu có `feedback` "Look at the clear blue sky." (`:279`) mà trời xanh trong lại là điểm của thẻ thu, không phải thẻ nắng. Bé 5–7 tuổi có thể xếp thẻ nắng về phía lạnh. Tái hiện: ảnh `sk165-t3-01-board`. Đề xuất: ảnh nắng thật rõ (trời xanh, nắng chói, tán lá xanh), `feedback` thu nhắc lá vàng ("Look at the yellow leaves.").

**Góp ý**
1. `cay/07` `arrange_seed`: ảnh hạt bổ đôi đọc như miếng xoài xanh, không như hạt; trẻ chơi có thể không nhận ra ô mốc. pm đã chốt giữ; ghi để nghe phản hồi trẻ.
2. `cay/07`: mục tiêu bài vẫn là "so hoa theo màu và hình" nhưng Chơi là vòng đời xoài (đã ghi ở content-editor 8). Mục ảnh `tray.*` cũ của `cay/07` (`tray_flowers`, `tray_fruits`, `tray_seeds`, `tray_pumpkin`, `tray_peanuts`, `tray_mango`, `tray_beans`) còn trong JSON, không ai trỏ: dọn cho gọn.
3. `lon/04`: nếu bé thật khó xếp q4 chưa nghe tên "chrysalis", đưa chữ vào `fact` ô Butterfly (theo đề xuất content-editor).
4. `lon/04` bảng `row` 5 ô hiện là rắn 3 + 2: hàng dưới đọc phải sang trái, mũi tên có hướng rõ nhưng trẻ 5 tuổi quen đọc trái sang phải; theo dõi khi có trẻ chơi thật.
5. `tt/03`: dòng `>` dưới `arrange_winter` (`:290`) còn nói `done` là "Each day gets a bit colder." trong khi chữ thật là "warmer" (đã lật trục): sửa ghi chú cho khỏi lạc.
6. Số `topic_play_*` chưa đo lại bằng máy trong lượt này. Đếm tay theo `play:` của `_topic.md`: `cay` row · giỏ×5 · cycle (3 dạng, repeat 4), `tt` giỏ×2 · axis · giỏ · cycle×2 (3 dạng, repeat 2), `lon` cycle · giỏ×2 · row · cycle · giỏ (3 dạng, repeat 1): khớp ước tính, tổng repeat 38 → 34. Cần dev dán số `validate`.

### tester lượt máy (11/12)

- Máy: iPhone 16, UDID `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một máy duy nhất. Trước lượt: `memory_pressure` free 28%, đĩa trống 51 GiB, `pgrep -x xcodebuild` rỗng, không có `content-cli`. Gói embed: `content/.build/pack-split/bundle` (`bootstrap.sh` ghi "Content pack found").
- Lệnh: `bootstrap.sh` exit 0; `build-for-testing` **TEST BUILD SUCCEEDED** (exit 0); `test-without-building` với `TEST_RUNNER_SK_MUTE_AUDIO=1`, `-resultBundlePath .../T/ui.xcresult`, exit 0. Chạy một lần, không chạy lại.
- Kết quả từng test (UI, `Executed 10 tests, 0 failures`):

| Test | Kết quả | Thời gian |
| --- | --- | --- |
| `SK165…testPackRebuiltForSK165` | đạt | 0,1 s |
| `SK165…testMangoCycleToReward` | đạt | 69 s |
| `SK165…testColdToHotAxisToReward` | đạt | 67 s |
| `SK165…testFrogRowToReward` | đạt | 70 s |
| `SK165…testBoardBubblesPrintWholeInVietnamese` | đạt | 101 s |
| `SK165…testGrowingLesson2CalfQuestionShot` | đạt | 53 s |
| `SK161…testEveryE1LessonOpensItsPlay` | đạt | 112 s |
| `SK162…testEveryE2LessonOpensItsPlay` | đạt | 111 s |
| `SK163…testEveryE3LessonOpensItsPlay` | đạt | 140 s |
| `SK164…testFlowersLesson7ToReward` | đạt | 72 s |

- **`LessonPlayerTests`: chưa kiểm.** `-only-testing:LessonPlayerTests` trong cùng lệnh ra `Executed 0 tests` (bộ này là package, không khớp định danh); thử `swift test` trên macOS cũng không chạy được (`Sync` yêu cầu macOS 13). Không chạy lại theo luật một lượt; cần ios-dev đưa lệnh đúng (ví dụ `-only-testing:LessonPlayerTests/OneBasketBubbleFitTests` hay scheme riêng của package). Ngưỡng bài giỏ ≥ 45: chưa xác nhận bằng máy.
- `grep -c 'moves=1'` trên `ui.log`: **0**.
- `grep 'SK165 arrange bubble'`: 25 dòng, mọi lời `first whole;fit85=whole`, `second whole` (trừ `vi_first` chỉ một ngôn ngữ, `second none` đúng thiết kế). Lời dài nhất `shown=43 needs=44` (EN, hai dòng), không dòng nào `cut`. Ví dụ: `cay/07 start: first whole;fit85=whole;second=true;shown=43;needs=44 · second whole;...shown=19;needs=19`; `tt/03 vi_first start: first whole;fit85=whole;second=false;shown=43;needs=44 · second none`; `lon/04 done: first whole;...shown=43;needs=44 · second whole;...shown=19;needs=19`.
- Xem bằng mắt (ảnh trong `/private/tmp/claude-501/s/235946646309/scratchpad/S165/T/shots/`):
  - `sk165-c7-01-board.png`: vòng 5 ô, ô hạt có ghim, mũi tên theo chiều kim đồng hồ, 4 thẻ khay; lời hai dòng EN + VI không cắt. Đạt.
  - `sk165-t3-01-board.png`: ba ô trên, cái nêm mỏng bên trái, hai chấm nâu (nhỏ trái, to phải), ô đầu (trái) sáng; thẻ đông (cỏ sương giá) ở khay, ô trái là đầu mỏng "lạnh" đúng chiều start "cold to hot". Hiển thị đúng; ảnh thẻ nắng yếu (Lỗi 2).
  - `sk165-l4-01-board.png`, `-board-done.png`: hàng 3 + 2 có mũi tên, bốn thẻ khay, xong thì có nút tiếp. Thứ tự đúng; ảnh ếch con và nòng nọc có chân lệch feedback (Lỗi 1).
  - `sk165-play-c7-wrong-arrange_flowers`, `sk165-play-l4-wrong-arrange_froglet`, `sk165-play-t3-wrong-arrange_autumn`, `sk165-play-t3-vi_first-wrong-arrange_sunny`: bong bóng `feedback` VI một/hai dòng, không cắt chữ. Đạt.
  - `sk165-l2-q2-calf.png` (nợ SK-164): câu "Which one is all grown up?" có ba ảnh, lựa chọn `q2_calf` (nghé với cò) nằm đủ trên màn, bong bóng không cắt. Đạt.
- xcresult: `/private/tmp/claude-501/s/235946646309/scratchpad/S165/T/ui.xcresult`; log `.../T/ui.log`, `.../T/build.log`, `.../T/bootstrap.log`.
- Đã `xcrun simctl shutdown` UDID trên; `simctl list devices | grep -i booted` rỗng.

### designer sửa ảnh (11/12)
Ba ảnh thẻ mới hoặc crop lại, theo Lỗi 1, 2 của tester. Đã `images fetch` (0 lỗi) và `images check` từng chủ đề: `twice_in_run` 0, `option_and_card` 0 (trừ 2 dòng cũ ở `tt/06`), `image_small` 0, lệch khung 0.
- **`tt/03` `arrange_sunny` (ảnh mới):** *Coconut tree view in summer weather* (Harsh saha, CC0), crop vuông ~2296 px. Thấy: trời xanh đậm, hai cây dừa cao, tán cây xanh sáng dưới nắng; không người, không chữ. Không thấy Mặt Trời. Dùng `feedback` tả trời xanh, nắng, tán lá xanh, không nói "nóng", không dùng "clear blue sky" (thẻ thu đã dùng). Gợi ý: "Palm trees stand in bright light." · "Cây dừa đứng dưới nắng sáng.", alt "Tall coconut palms under a bright blue sky". (→ content-editor)
- **`lon/04` `arrange_froglet` (ảnh mới):** *Wood frog early metamorph* (Brian Gratwicke, CC BY 2.0), crop vuông ~1729 px. Thấy: ếch con nâu, nhìn nghiêng, đủ bốn chân, chỉ còn một mẩu đuôi ngắn, nền trắng. Khớp "Four legs, and a short tail." / "Đủ bốn chân, đuôi còn ngắn." và alt "short tail". Ảnh Semuasiji cũ giữ lại ở khoá `tray.tray_froglet` chỉ để làm credit cho hình ghép dựng sẵn `explore_frog` (ảnh ghép chưa dựng lại; nếu muốn đồng bộ thì dựng lại ghép với ảnh mới, việc riêng).
- **`lon/04` `arrange_tadpole_legs` (crop lại):** cùng ảnh GregTheBusker, crop sát gốc đuôi 922 px: thấy thân nòng nọc ở góc, hai chân sau có bàn chân và đoạn đầu đuôi. Khớp "Look! Two back legs have grown." (`vocab.tadpole` và hình ghép không đổi).
- **Dọn `cay/07`:** đã bỏ bảy khoá `tray.*` (`tray_flowers`, `tray_fruits`, `tray_seeds`, `tray_pumpkin`, `tray_peanuts`, `tray_mango`, `tray_beans`). Đã grep `same_as` và `lesson` trên toàn `content/images` (kể cả Discoverer, Scientist): không chỗ nào trỏ; `arrange_mango` → `tray.tray_green_mango` ở `nem-va-so` còn. Đã chạy script riêng quét `same_as` chết toàn `content/images` (cả phần ghép): 0. Còn các khoá `tray.*` cũ khác của `cay/07` (sunflower, moss, lotus…), không đụng.

### dev pipeline 2 (11/12)
(dev 11:14–12:13; log `S165/`: `progress2.txt`, `tts-en-*.log`, `tts2-vi-*.log`, `build-progress.txt`.)
- Đo: `validate content --min-app-version 0.4.0` 0 lỗi; `images check content/images/explorer/*/` 64 file: lệch khung 0, `image_small` 0, `twice_in_run` 0, `option_and_card` 2, `places_in_lesson` 142.
- TTS (chỉ `tt`): `pgrep` và `pgrep -x xcodebuild` rỗng; EN 11:14, **2 clip mới** ("Palm trees stand in bright sunshine.", "Look at the yellow leaves."). **TTS VI: dev, bắt đầu 11:14, PID 64577** (`S165/run-vi2.sh`), xong 11:14: **2 clip mới** ("Hàng dừa đứng dưới nắng chói.", "Em nhìn những chiếc lá vàng."), cờ ASR 0.
- Build 6 bước đều exit 0: phẳng 47 s, `--split` 43 s, `publish --dry-run` 32 s (54 708 file, 479,4 MB, 502 635 443 byte, không upload), `check-pack` phẳng 1 199 s, remote 1 780 s, `check-bundle` 368 s (bundle 75 297 496 byte); `ALLDONE` 12:12. `r2-dryrun` đã dựng lại.
- **Hash:** phẳng `5e90f0221637` → **`cd2abadcdee5`**; tách `37a6d3e400a0` → **`8c3a62baeff6`**. Ảnh trong gói 5 704 → 5 705.

### tester lượt máy 2 (11/12)

- Gói: phẳng `cd2abadcdee5`, tách `8c3a62baeff6`. Máy iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một lượt. Trước lượt: free 31%, đĩa 56 GiB, `pgrep -x xcodebuild` rỗng.
- Lệnh theo mẫu SK-164 lượt 3: `-derivedDataPath build/DerivedData`, `-only-testing:LessonPlayerTests` và `-only-testing:ScienceKidsUITests/SK165ExplorerPlayVarietyUITests`, `TEST_RUNNER_SK_MUTE_AUDIO=1`. `bootstrap.sh` exit 0, build exit 0, test exit 0.
- **Kết quả: xcresult `Passed`, 302/302 test, 0 lỗi, 0 bỏ qua** (296 `LessonPlayerTests` + 6 SK165). Dòng `Executed 0 tests` trong log là tổng kết một suite rỗng, không phải bộ package; số 302 lấy từ `xcresulttool get test-results summary`.
- `OneBasketBubbleFitTests: 50 baskets, 7443 lines measured` (≥ 45, đạt). `PlayPackTests: 0 lessons without play, 99 with baskets, 129 with a board`.
- SK165 6/6 đạt: `testPackRebuiltForSK165`, `testMangoCycleToReward`, `testColdToHotAxisToReward`, `testFrogRowToReward`, `testBoardBubblesPrintWholeInVietnamese`, `testGrowingLesson2CalfQuestionShot`.
- `grep -c 'moves=1'` = **0**. Quét SK161/162/163 không chạy lại theo yêu cầu (không đổi code app).
- Đã `simctl shutdown`; không còn máy booted.
- xcresult `/private/tmp/claude-501/s/235946646309/scratchpad/S165/T2/ui2.xcresult`; log và ảnh trong cùng thư mục `T2/` (`ui.log`, `shots/`).

**Chấm lại hai lỗi ảnh (xem `sk165-t3-01-board`, `sk165-l4-01-board-done`, `sk165-play-l4-wrong-arrange_tadpole_legs`)**
- Lỗi 2 (`tt/03` thẻ nắng): **đã đạt.** Thẻ nắng nay là hàng dừa dưới trời xanh, đúng đầu "Nóng"; thẻ thu là lá bạch quả vàng, thẻ đông là cỏ sương giá. Ba thẻ khác nhau rõ. Chưa mở riêng ảnh `-wrong-arrange_sunny/autumn` lượt này để đọc feedback mới trên màn; chuỗi mới được `testBoardBubblesPrintWholeInVietnamese` đo `fit85=whole`.
- Lỗi 1 (`lon/04`): **đạt một phần.**
  - Ếch con nay là ảnh ếch con sẫm màu trên nền trắng, không còn đuôi dài sai: hết mâu thuẫn "đuôi dài". Nhưng ảnh **không thấy đuôi nào**, trong khi `feedback` vẫn nói "Four legs, and a short tail." / "Đủ bốn chân, đuôi còn ngắn." Mức nhẹ; đề nghị content-editor bỏ vế "short tail" (ví dụ "It has four legs now.") hoặc designer chọn ảnh thấy đuôi ngắn.
  - Nòng nọc có chân đã crop sát phần chân sau; thấy được một chân, "Two back legs" vẫn chỉ nhận ra khi nhìn kỹ. Chấp nhận, nhẹ.
- Hai việc còn lại không kiểm lại bằng máy: dọn khoá `tray.*` của `cay/07` và ghi chú `tt/03:290` (không ảnh hưởng chạy; đếm tay ở lượt 1 không đổi).
