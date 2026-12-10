# SK-160 · Lô D12 Discoverer: viết lại #14 *Bảo vệ thiên nhiên* theo rubric K1–K16 (SK-125 giai đoạn 2, lô cuối)

Trạng thái: todo · Ngày: 2026-12-10 · Phụ trách: content-editor (Q: bài 01–03 + phần chung `_topic.md`; R: bài 04–06) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

Nguồn:
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1).
- `content/discoverer/bao-ve-thien-nhien/_topic.md`: Câu hỏi lớn, Misconceptions, Lộ trình, Bảng map bài → lesson Oak, Kế hoạch sáu bài, Luật chung, **Tên gọi thống nhất**, Ranh giới, **Chữ cấm trong chữ bé nghe**, **An toàn (G3)**, Quy ước hình (mục 5 "Không dùng"), Khởi động, Đáp án Đúng/Sai, `multi_choice`, Thẻ thưởng (`nature_keepers`), Còn mở. Giọng gốc (SK-098): hy vọng, có việc làm được; không doạ, không cảnh thảm; không đổ lỗi cho bé hay gia đình; không kêu gọi mua bán, quyên góp.
- Oak unit Y4 *Living things and the environment* (`living-things-and-the-environment`): đối chiếu `syllabus.md` mục 4 (#14, 6 bài) và `content/syllabus.json`.
- `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8.
- `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer). Chủ đề này không có bài trong bản rà mẫu.
- SK-158, SK-159 (lô 10, khuôn ticket và luật soạn mới nhất); SK-157 (sửa brief ảnh ở bài 01, 04 của chủ đề này; `wild`); SK-156 (luật chủ đề nhạy cảm: không doạ, không đổ lỗi, "We can" một chỗ); SK-098 (soạn gốc chủ đề); SK-150 (máy đếm K14).
- Memory `feedback-generic-nature-content` (G1–G5) và `feedback-explain-like-grade-5`.

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 6 bài *Bảo vệ thiên nhiên* là hiểu, và ra khỏi chủ đề với cảm giác hy vọng chứ không sợ hay thấy có lỗi. Mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, nói ý trước rồi mới đặt tên.

Các ý khó thấy cần có so sánh đời thường đúng khoa học:
- cây làm ra thức ăn, con vật ăn cây hoặc ăn con khác; nhiều chuỗi nối thành lưới; phần lớn con vật ăn nhiều món;
- con săn mồi và con mồi lên xuống theo nhau; có con săn mồi thì cây cỏ không bị ăn trụi;
- mất một loài thì nhiều loài khác đổi theo, kể cả loài không bị ăn; loài quay về thì loài khác hồi phục;
- nơi sống cho thức ăn, nước, chỗ trú; chặt rừng thì con vật mất nhà; rác trôi theo sông ra biển, không tự biến mất;
- một loài gặp nguy hiểm khi còn rất ít; hai nguyên nhân chính (mất nơi sống; bị bắt, hái quá nhiều); cây cũng có thể gặp nguy hiểm;
- khu bảo tồn và trồng lại cây bản địa giúp rừng mọc lại; nơi sống quay về thì cả lưới quay về.

Gợi ý và giải thích Quiz nói vì sao, đúng dữ kiện.

## Danh sách bài (6; thứ tự học)

| Bài | File | EN · VI | Oak (`syllabus.json`) | `stage` | Người |
| --- | --- | --- | --- | --- | --- |
| 01 | `01-luoi-thuc-an` | Food webs · Lưới thức ăn | `simple-food-chains`, `producers-…`, `consumers-…`, `creating-…`, `comparing-…`, `presenting-food-chains` | `opener` | Q |
| 02 | `02-san-moi-va-can-bang-tu-nhien` | Predators, prey and balance · Săn mồi và cân bằng tự nhiên | `predators-and-prey-in-a-food-chain` | `core` | Q |
| 03 | `03-khi-mot-loai-bien-mat` | When a species disappears · Khi một loài biến mất | `changes-in-food-chains-…`, `dangers-to-food-chains-…` (không bắt buộc) | `core` | Q |
| 04 | `04-con-nguoi-thay-doi-noi-song` | People change habitats · Con người thay đổi nơi sống: rừng, sông, biển | `changing-environments-land-development-and-deforestation`, `-waste-creation-and-pollution` | `core` | R |
| 05 | `05-loai-dang-gap-nguy-hiem` | Living things in danger · Loài đang gặp nguy hiểm | `animals-in-danger`, `protecting-animals-in-decline-…`, `changing-environments-plants-in-danger` | `apply` | R |
| 06 | `06-giu-thien-nhien` | Protecting nature · Giữ thiên nhiên: khu bảo tồn và trồng rừng | `changing-environments-nature-reserves`, `-reforestation-and-recycling`, `protecting-food-chains` | `review` (capstone) | R |

**Thứ tự học:** "đã học" là Discoverer #1–#13 theo `order` (#12, #13 viết lại ở lô 10, SK-158, SK-159), rồi tới các bài trước trong chủ đề này. Không tính Explorer.

**Lô cuối.** Xong ticket này thì SK-125 giai đoạn 2 đạt **164/164 bài** (Scientist 67/67, Discoverer 97/97). Bước kế của SK-125 là **soi Explorer** (64 bài): soi theo rubric với ngưỡng Explorer (câu ≤ 8 từ, nghe và nhìn), 2–3 lô, phần lớn sửa tại chỗ (gợi ý, giải thích); pm mở ticket riêng sau khi chốt lô 11. Không thuộc ticket này.

## Phạm vi

**Viết lại 6 bài trên và `_topic.md`.** Chia việc theo hai vế của Câu hỏi lớn:
- Q (vế "nối với nhau", bài 01–03) sửa phần chung: Câu hỏi lớn nếu cần, "Tên gọi thống nhất", "Ranh giới", "Chữ cấm", "Khởi động", "Đáp án Đúng/Sai", `multi_choice`, "Còn mở", Chấm Mức nếu đổi tải từ; misconception và `## Lộ trình` bài 01–03. Q xoá mục "Còn mở" 1, 2 (đã xong ở SK-098) và bảng "Tiến độ (03/12)" cũ; sửa dòng trạng thái "nháp do AI soạn" ở đầu file thành ghi chú lô này.
- R (vế "giúp được gì", bài 04–06) sửa misconception và `## Lộ trình` bài 04–06.
- Đọc lại file ngay trước mỗi lần sửa; chỉ sửa khối của mình; muốn đổi phần chung thì ghi Thảo luận.

**Chấm và sửa.** Chấm K1–K16 từng bài, xếp bậc (giữ / sửa tại chỗ / viết lại chữ / dựng lại), sửa theo bậc.
- **Đổi thứ tự ô Học, thêm hay bỏ ô tính là "dựng lại"** (pm 10/12): ghi ở Thảo luận, tester chấm đủ K1–K16 bài đó.
- Bài 06 (capstone, `review`) ghép cả chủ đề vào chuỗi đồi trọc → rừng đầy đủ, và trả lời lại cả hai vế Câu hỏi lớn.
- Chỗ pm thấy khi mở lô (gợi ý, content-editor tự chấm lại; không phải danh sách đủ):
  - 01 `:159` fact răng thỏ không nối ý ô (K15); `:421` lựa chọn `predator` ở q2 dùng chữ bài 01 chưa dạy (K10, K14).
  - 02 `:296` q1 "…is called {1}" (K8); q3, q6 nói thỏ và cáo trong khi ô Học nói thỏ tuyết, linh miêu, sói: soát K10.
  - 03 `:129` ô đầu là câu định nghĩa "A species is…" (K8, `rubric_lead_sentence`); `:299` q1 "What is a species?" chép định nghĩa (K12).
  - 06 `:313` q1 `true_false` chép câu chính ô đầu (K12).

**Chữ cấm, tên gọi thống nhất.** Dùng đúng bảng trong `_topic.md`. Tester grep danh sách "Chữ cấm trong chữ bé nghe":
- giọng hy vọng: extinct, tuyệt chủng, chết hết, kill, giết, die out, doom, thảm hoạ;
- ranh giới: climate change, global warming, biến đổi khí hậu, nóng lên toàn cầu, recycle, tái chế;
- G3, đổ lỗi, kêu gọi: bad people, người xấu, your fault, lỗi của em, buy, mua, donate, quyên góp;
- mức hiểu, để sau: ecosystem, hệ sinh thái, biodiversity, đa dạng sinh học, trophic, bậc dinh dưỡng, photosynthesis, quang hợp, IUCN, Sách Đỏ, nguy cấp;
- pháp lý: map, bản đồ.
- **Q thêm vào bảng** (pm 10/12): poach, poacher, săn trộm, trade, buôn bán, dead, chết, dying (trừ "cây chết" nếu thật cần, ghi lý do); "because of us", "our fault", "tại chúng ta", "do con người gây ra" ở dạng quy lỗi. Lý do: bài 05 nói "bị bắt" là đủ ý, chữ săn trộm, buôn bán gợi cảnh bạo lực và chợ thú.

**Trần K14 = 3 mỗi bài** (Discoverer). Kế hoạch gốc mỗi bài có 3 từ `core` + 1 từ `extra` (xem "Bài dễ vượt trần").

**Nợ mang vào (đã mở, của chủ đề này)**
- **Đã sửa từ lô khác, giữ nguyên trừ khi chữ đổi chạm tới:**
  - SK-157 (lô 9) sửa dòng `image.brief` ở `01:89` (`w2_food`) và `04:366` (`q2_food`): con trỏ cũ `explore_store` của *Cây sống* 03 đã gỡ, nay trỏ `tray_makes` của `cay-song-the-nao/la-lam-thuc-an-cho-cay`. Đổi lựa chọn đó thì soát lại con trỏ.
  - SK-157 thêm `wild` vào `tools/content-cli/data/non-concept-words-en.txt` để bài 02 về K14 3 (trước đó 4 vì `wild`).
  - SK-117: ảnh gốc `tray_grass` nằm ở file chọn ảnh của `luoi-thuc-an` (01); *Đại dương* 08 và ba bài trong chủ đề trỏ theo. Không gỡ khoá này.
  - SK-098 lỗi 1: ảnh `04 explore_water` (dùng lại ở `q1_litter`, `vocab.litter`) đã thay vì có nhãn hiệu đọc được; ảnh rác mới (nếu có) không nhãn, chữ.
- **Chỗ khác trỏ vào chủ đề này (ngoài phạm vi, không sửa phía kia; giữ ý và khoá):**
  - Scientist `vong-doi-va-sinh-san/08:97` Khởi động trỏ bài 05: "When is a species endangered?" → bài 05 phải còn ý "gặp nguy hiểm khi còn rất ít".
  - Scientist `trai-dat-dang-nong-len/08:133` Khởi động trỏ bài 06: "A forest that has been cut down can never grow back." (Sai) và mượn ảnh `explore_plant` của bài 06 → giữ ý "rừng mọc lại được" và khoá `explore_plant`.
  - Đổi ý hay khoá nào ở trên thì ghi Thảo luận → pm (sửa phía kia ở ticket khác).
- **Chủ đề này mượn ảnh của #12, #13** (SK-158 `:300`, SK-159 `:294`): `06` ← `anh-sang…/07 explore_everything`; 01, 02, 04, 05, 06 ← nhiều khoá của *Âm thanh*. Lô 10 đổi hay gỡ khoá thì dev A báo `image_reuse_target_missing`.
- **K14 máy HEAD** (đo 10/12 trước lô 10, `terms --group discoverer`; dev đo lại sau khi lô 10 commit): 01 **5** · 02 3 · 03 2 · 04 **4** · 05 2 · 06 **4**. Ba bài vượt trần; chi tiết ở "Bài dễ vượt trần".
- `_topic.md` "Còn mở" 3 (chuyên môn, 58 dòng `[CẦN KIỂM]` SK-098 ở `cho-duy.md` mục 9): giữ; mục 4 (ảnh khó tìm) chỉ làm khi chữ đổi chạm tới.
- `cho-duy.md` mục 8: 62 clip VI của SK-098 còn cờ ("nhím biển" → "nhiếm biển" ở hầu hết câu, "ong" → "ông", "trảu" → "chẩu", "hươu/hưu", "rệp/rẹp"). Clip sẽ sinh lại; chữ ASR hay nghe sai thì cân nhắc cách nói khác sớm (ví dụ "ong mật" đứng cạnh chữ khác, bỏ "chim trảu" nếu không cần).
- `autopilot.md` A5: lệch khung, `image_small`. Dev pha A liệt kê chỗ nào rơi vào chủ đề này; designer sửa nếu rẻ, không thì để nợ.

**Ảnh: chữ đổi, ảnh giữ.** Chỉ làm ảnh mới khi lựa chọn bị thay, thẻ Chơi hay `order_sequence` đổi, hoặc ô đổi hẳn chủ thể. Chỉ dùng CC0/PD/PDM/CC BY hoặc giấy cắt style E; không AI, không BY-SA, NC, ND, không Pinterest, rawpixel, không bản đồ, không ảnh vệ tinh. Theo "Quy ước hình" của `_topic.md`:
- không người làm chủ thể, không bàn tay; không người bế, cho ăn, chụp cùng con vật;
- **không** xác động vật, con vật bị thương, bị bẫy, mắc lưới, mắc rác; cháy rừng có lửa, khói; bãi rác, biển đầy rác; gốc cây chặt cận cảnh, máy ủi; con vật trong lồng, chuồng, chợ; rác có nhãn hiệu đọc được;
- giấy cắt: không mũi tên, không chữ, không số; thẻ một chuỗi, một vòng cùng cảnh, cùng góc, chỉ khác số con, số cây.

Ảnh ngoài mới phải **mở trang gốc** trước khi giao; không mở được thì ghi tên, URL vào Thảo luận để pm đưa lên `cho-duy.md` mục 8. NOAA, USFWS, NPS, USGS: đọc dòng credit, loại ảnh "Courtesy of" người ngoài.

**Pipeline riêng** (lô 11 một ticket): một lần build, một lượt simulator, một bản `run-vi.sh`, ghi ở Thảo luận ticket này.

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1–#13; Scientist; Explorer). Câu Khởi động trỏ `recall_from` sang chủ đề khác: chỉ sửa phía bài này. Hai câu Scientist trỏ vào chủ đề này: không sửa (xem Nợ mang vào).
- Đổi thứ tự, tên hay số bài. Đổi dạng Chơi (SK-117). Đổi `format`/DOK, trừ khi bài dựng lại cần (ghi lý do).
- Thêm tái chế, biến đổi khí hậu (ranh giới `_topic.md`; Scientist #9).
- Soi Explorer (bước sau của SK-125). Publish R2, production.

## Luật nội dung riêng (bắt buộc; tester đọc cả 6 bài theo mục này)

**Không doạ, giọng hy vọng.**
- Bài có mất mát (03, 04, 05) đều có ô "quay về / hồi phục" (03 `explore_return`, 04 `explore_better`, 05 `explore_help`); ô cuối trả lời câu trục theo hướng hy vọng, không kết bằng mất mát.
- Nói việc xấu bằng lời trung tính, một lần, không phóng đại ("When forests are cut down, animals lose their homes."). Không tả đau đớn, cái chết, xác, con vật đói khát, kêu cứu. Không câu "sắp mất hết", "nếu không… thì sẽ…", không dự báo tương lai.
- Câu chuyện rác (04): ý là "rác không tự biến mất, nó trôi đi tiếp"; giữ một ví dụ về con vật (rùa và túi nhựa) nếu cần, không cảnh con vật mắc rác.

**Không làm bé thấy có lỗi, không răn dạy.**
- Chủ thể là "people" · "con người, mọi người" chung; không "you", "your family", "em", "bố mẹ em" ở câu nói về việc hại thiên nhiên; không "bad people", không quy lỗi.
- Con người xuất hiện ở cả hai phía: có lúc làm thiên nhiên đổi, có lúc giúp thiên nhiên quay về (04, 05, 06).
- Không tên nước, vùng chính trị đi cạnh việc hại thiên nhiên (chặt rừng, rác); nói theo nơi tự nhiên (rừng mưa, con sông, bờ biển). Tên nơi chốn đi với việc tốt (rừng ngập mặn trồng lại, Yellowstone) được giữ.
- Không mệnh lệnh "must", "should", "phải", "nên" hướng vào bé. Không câu Khởi động hay Quiz nào hỏi "em nên làm gì".

**Không giao việc cho bé (G3, `_topic.md` An toàn).** Việc bảo vệ là việc "people" làm (trồng rừng, giữ khu bảo tồn, làm sạch sông); bé ở vai hiểu và quý. Không câu nào bảo bé nhặt rác ở sông, xuống sông, vào rừng, tự trồng cây, bắt, nuôi, cho ăn con vật hoang dã, mua, quyên góp. Ngoại lệ duy nhất: xem Quyết định "Em giúp được gì".

**Ví dụ khắp thế giới, không xoay quanh Việt Nam (G5).** Ví dụ ở nhiều nơi (Nam Cực, Yellowstone, rừng tuyết Canada, rừng tảo bẹ Thái Bình Dương, Bóc-nê-ô, đồng cỏ châu Phi, rừng mưa Úc); ví dụ Việt Nam (rừng ngập mặn trồng lại, sếu đầu đỏ, rắn và chuột ở ruộng lúa, lan hài) đứng cạnh, không là ví dụ duy nhất của một ô, thẻ, câu. Cả chủ đề ≥ 4 châu lục; tester dán bảng ví dụ theo châu lục, mỗi bài một dòng.

**Tự nhiên trước (G1, G2).** Rừng, sông, biển, con vật, cây là chủ thể. Không bài về nghề (kiểm lâm, nhà khoa học), dụng cụ, máy móc; không "an toàn".

**Số liệu (K16, `fact`).**
- `fact`: một câu, ≤ 10 từ EN, không chữ số; không số kèm đơn vị (năm, ki-lô-mét, độ, tấn) trừ khi có mốc quen; không nói lại ý sửa của câu q6.
- ≤ 1 số mỗi ô; số có mốc quen. Không nhiệt độ (ranh giới Scientist #9).
- Mọi câu có số lượng loài, số con, mức rác, "most", "thickest", "whole", "more than before" giữ hoặc thêm dòng `> [CẦN KIỂM]` có nguồn. Chỗ đã biết cần soát lại: thỏ tuyết – linh miêu (02, chu kỳ còn do thức ăn); sói Yellowstone giúp liễu mọc lại (02, giới khoa học còn bàn mức độ); bọ rùa "dozens of aphids" (02 `:189`); rái cá "thickest fur of any animal" (03 `:131`); rùa nhầm túi nhựa là sứa (04 `:170`); rác sông "often to the sea" (misconception `litter_disappears`); đười ươi mẹ "about eight years" (05 `:132`); gấu trúc hoang dã tăng (05 `:190`); hổ "very few left" (05 `:368`, số hổ hoang dã đang tăng ở vài nơi); cá voi được bảo vệ quay về (05 q5); "Some slipper orchids grow only on a few rocky hills" (05 `:171`); "replanted a whole mangrove forest" (06 `:150`, Cần Giờ); cá tăng trong khu bảo tồn biển (06 q5); đà điểu đầu mào rải hạt (thẻ 06).

**So sánh mới không trái Quy ước hình, An toàn và các luật trên.** Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.

## Luật soạn (bắt buộc; chi tiết ở SK-158, SK-159, SK-157)

**`id:` và `version`**
- Giữ `id:`; khối mới để `id:` trống.
- `version` theo SK-047: đổi đáp án, đổi lựa chọn hay hỏi điều khác thì tăng; chỉ đổi chữ cùng nghĩa thì **giữ**.
- Mỗi khối **chỉ HEAD + 1** trong cả lô.

**Trần (Discoverer)**
- K14 ≤ 3 thuật ngữ mới mỗi bài, đếm theo thứ tự học ở trên; máy đếm cả thuật ngữ dùng không in đậm; content-editor vẫn đếm tay trước khi giao.
- Từ core 2–4. Câu chính và ví dụ EN ≤ 10 từ; ví dụ nên ≤ 8 từ.
- K15: câu chính một sự kiện; ≤ 3 ví dụ mỗi ô (ví dụ gần bé theo G5 không tính).
- K16: ≤ 1 số mỗi ô; số phải có mốc quen (xem "Số liệu").

**Bài dễ vượt trần (đọc trước khi soạn; kế hoạch gốc `core` · `extra`; máy HEAD 10/12)**
- 01: food web, producer, consumer · grassland. Máy **5**: food web, producers, consumers, `kelp` (`01:178` fact, không in đậm; `core` bài 03), `predator` (`01:421` lựa chọn q2, không in đậm; `core` bài 02). Cách giảm: fact nói "seaweed" thay "kelp"; bỏ `predator` khỏi bank q2 (cũng sửa K10).
- 02: predator, prey, balance · hare. Máy 3: prey, fewer hares, fewer lynx. **Lưu ý:** bỏ `predator` ở 01 thì `predator` thành từ mới ở 02 → 4; đổi nhãn thẻ Chơi "Fewer hares" · "Fewer lynx" sang cách nói không thành thuật ngữ, hoặc pm xét cụm "fewer + tên con vật" là từ thường.
- 03: species, disappear, kelp · sea urchin. Máy 2: species, sea urchin; bỏ `kelp` ở 01 thì 03 thành 3 (chạm trần, không thêm từ).
- 04: habitat, pollution, litter · shelter. Máy **4**: habitats, shelter, litter, pollution. Cách giảm: `shelter` nói bằng lời thường ("a safe place to hide"); khối từ vựng vẫn ≥ 4 (thay bằng từ thường).
- 05: endangered, rare, wild · orchid. Máy 2: orchid, endangered.
- 06: nature reserve, replant, native · mangrove. Máy **4**: nature reserve, native, replant, `seed carriers` (`06:164` nhãn ô). Cách giảm: đổi nhãn ô sang lời thường ("Birds and bats help").

Cách giảm chung: từ `extra` không cần cho ý chính thì nói bằng lời thường; từ đã học (`food chain` ở Explorer không tính; `habitat` ở Discoverer trước nếu máy xếp "đã gặp") dùng không in đậm; từ thường (fewer, wild, safe) pm xét không tính; tên con vật cụ thể có ảnh (sea urchin, orangutan, pangolin, cassowary) pm xét nhận ở mức bài.

**Giải thích, gợi ý, `feedback`**
- Mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`.
- Không gọi vật theo vị trí trong hình. **Đếm từ** trước khi giao.

**Câu hỏi trục**
- Ghi `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi.
- **Ô cuối trả lời câu trục.** Có ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc có mạch kể.

**Ghép ý chính**
- Ghép với nhãn + câu chính của ô; `validate --key-points` báo 0 `key_point_picture`.
- Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Đổi ô ghép thì ghi → ios-dev.

**Chữ VI và lệnh miễn**
- `text.vi:` không có `**`.
- Dòng `>` mở bằng `K<số>:` là lệnh miễn cảnh báo máy (SK-135). Ưu tiên sửa chữ; mỗi lệnh miễn có lý do, pm nhận ở Quyết định.

**Bài học lô D1–D10** (như SK-158, SK-159): K5 ô cuối trả lời câu trục; K8 tả trước, tên sau, không "X is called Y"; K10 mọi lựa chọn (cả sai) chỉ dùng điều ô Học **của bài này** đã nói, mỗi câu có dòng `> dựa trên ô <nhãn>`; K13 có "vì / nên" hoặc so sánh; K4 gợi ý không lộ đáp án; K11 "chọn tất cả" khớp số đáp án, không lựa chọn vô lý lấp chỗ (03 q3 "The Moon gets brighter" cần xét); feedback đúng dữ kiện câu và hình; từ vựng ≥ 4 khối; grep chữ cấm cả `alt`.

**Câu Khởi động trỏ bài đã viết lại.** Soát mọi `recall_from`; câu nào không còn hỏi đúng điều bài kia **nay** dạy thì đổi và tăng `version`:
- 01 w1 → #13 bài 07 `am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui` ("Soft snow soaks up sound.") — **SK-159 viết lại ở lô 10**; soát với chữ đã commit.
- 01 w2 → *Cây sống* 03 `la-lam-thuc-an-cho-cay` (lô 9; "What do green leaves make with sunlight?").
- 01 w3 → *Đại dương* 08 `sinh-vat-phu-du` (lô 6; "Many sea animals eat plankton, even the biggest whale.").
- 02 w2 → *Đại dương* 06 `ca-voi-va-rua-bien-di-xa` (lô 6; "Humpback whales swim to warm seas to have babies.").
- 03 w2 → *Cây sống* 06 `ong-buom-giup-hoa` (lô 9; "Bees carry pollen from flower to flower.").
- 04 w2 → *Sông hồ* 04 `ho-dam-va-vung-ngap-nuoc` (lô 8; "Where do migrating birds stop to rest and feed?").
- 05 w2 → *Đại dương* 06 `ca-voi-va-rua-bien-di-xa` (lô 6; "Mother sea turtles come to the beach to lay eggs.").
- 06 w2 → *Cây sống* 07 `hat-di-xa` (lô 9; "Hooked seeds float away on the wind.", Sai).
- Các câu w1 bài 02–06 trỏ bài trước trong chủ đề: soát lại sau khi Q và R chốt chữ (04 w1 "Sea otters eat kelp." Sai phải khớp chuỗi bài 03).

**So sánh mới và tự chấm**
- Mỗi so sánh mới có dòng `> [CẦN KIỂM]`.
- Tự chấm ghi `> K1–K16 (SK-160, <ngày>): …` dưới `## Ý chính`.
- Tự soát K3, K5, K8, K10, K13 từng bài.

**Giữ nguyên:** G1–G5, luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047; Na nói đúng ở bài 02 và 05; thẻ `rare` chỉ ở 06.

## Nhịp lô
1. Dev "số trước" trên HEAD **sau khi lô 10 commit** (chỉ lệnh đọc): `terms` (mặc định và `--unbold group`), `validate --min-app-version 0.4.0 --key-points`, `ids`, `images check`, đo ô Học; ghi ở Thảo luận.
2. Q, R tự chấm và sửa; Q chốt phần chung trước khi R chốt câu Khởi động.
3. Dev pha A (A1 đo, A2 sau sửa, A3 trước TTS); pm quyết K14 từng từ ngay sau A1.
4. Tester rubric vòng 1 → Q, R sửa → tester vòng 2 (lưới). Designer làm ảnh nếu cần, song song.
5. Dev `tts` EN + VI, `build`, `check-pack`, `check-bundle`. ios-dev sửa test, chạy test. Tester chơi một bài trên iPhone 16.
6. pm nghiệm thu, commit một lần.

## Tiêu chí nghiệm thu

**Rubric**
- [ ] 6/6 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, K14 máy 5), 04 (rác, chặt rừng: giọng không doạ, không đổ lỗi; K14 4), 05 (loài gặp nguy hiểm, Na nói đúng, nhiều số liệu), 06 (capstone, K14 4, trả lời Câu hỏi lớn), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại (02, 03) soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Thiếu hàng, thiếu cột hay bảng theo bài (không lưới) thì pm không tick ô này.

**Nội dung**
- [ ] **Chữ cấm** của `_topic.md` (cả phần Q thêm): tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại.
- [ ] **Giọng (không doạ, không đổ lỗi, không giao việc):** tester đọc cả 6 bài, dán ở Thảo luận:
  - bảng "ô hy vọng" mỗi bài có mất mát (03, 04, 05) có `file:dòng`, và chữ ô cuối từng bài;
  - grep "you", "your", "em ", "we ", "chúng ta", "must", "should", "phải", "nên" trong chữ bé đọc: mỗi chỗ còn lại kèm lý do (không quy lỗi, không giao việc);
  - 0 câu bảo bé nhặt rác, xuống sông, vào rừng, tự trồng cây, bắt, nuôi, cho ăn con vật hoang dã, mua, quyên góp; "We can" / "Em có thể" chỉ ở chỗ Quyết định cho phép;
  - 0 tên nước đi cạnh việc hại thiên nhiên; 0 dự báo tương lai.
- [ ] **Ví dụ khắp thế giới:** bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
- [ ] **Số liệu:** tester grep chữ số và từ số (one…ten, dozens, half, most, thickest, whole, every) trong chữ bé đọc; mỗi chỗ có mốc quen hoặc dòng `> [CẦN KIỂM]` có nguồn; `fact` 0 chữ số, ≤ 10 từ EN.

**Máy kiểm**
- [ ] `content-cli terms content/discoverer/bao-ve-thien-nhien` (chạy **sau** khi lô 10 commit, vì #12, #13 là "đã học"):
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
- [ ] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `rubric_term_ceiling` = 0 ở chủ đề.
  - `age_words_en`, `hint_too_long`, `hint_names_position`, `fact_numbers` mới = 0 **trước TTS**.
  - 0 `image_reuse_target_missing` ở chủ đề và ở hai bài Scientist trỏ vào (`vong-doi-va-sinh-san/08`, `trai-dat-dang-nong-len/08`).
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
- [ ] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
- [ ] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận; không chỗ nào > 235.
- [ ] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1 (dev in bảng khối đổi `version`).

**Ảnh**
- [ ] Ảnh mới (nếu có) chỉ CC0/PD/PDM/CC BY, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - 0 ảnh thuộc danh sách "Không dùng" của `_topic.md` (tester mở từng ảnh mới).
  - Ảnh bỏ đã grep `same_as` chéo chủ đề (*Đại dương* 08 `tray_grass`, Scientist `trai-dat-dang-nong-len/08` `explore_plant`).
  - Không khoá mồ côi, không con trỏ chết.

**TTS và build**
- [ ] **Một bản `run-vi.sh` cho lô:** trước khi chạy, người khởi động dán vào Thảo luận ticket này: (1) kết quả `pgrep -fl 'content-cli|cli.ts|run-vi'` (rỗng); (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi **ngay sau khi khởi động**, trước khi chờ xong; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick. Người khác không chạy.
- [ ] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 62 clip SK-098 cho phần đã sinh lại.

**Test iOS**
- [ ] Test iOS xanh: `KeyPointPicturesTests` (dòng `bao-ve-thien-nhien/*` trong `QuizWaveOneTests.swift`), `SK098NatureUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `nature_keepers`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô (nên là bài 04 hoặc 06), và mở Chơi cả 6 bài.
  - Swap < 0,5 GB thì ghi nợ.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-160`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.
- [ ] pm cập nhật SK-125 (164/164, bước kế soi Explorer), `autopilot.md`, `progress-<ngày>.md`.

## Phụ thuộc
- **Lô 10 (SK-158, SK-159) commit trước.** Lý do: #12, #13 là "đã học" của K14; bài 01 w1 trỏ #13 bài 07; chủ đề này mượn ảnh của #12, #13. Q, R có thể chấm và soạn nháp trước, nhưng dev đo "số trước" và chốt K14, câu 01 w1 sau commit lô 10.
- SK-157 (*Cây sống*), SK-155 (*Sông hồ*), SK-148 (*Đại dương*) done: các bài được Khởi động trỏ tới đã viết lại.
- SK-150, SK-153 (máy đếm) done.
- TTS chạy tuần tự. Không chạy `build`/`tts` khi ios-dev đang build hay test.

## Quyết định đã ghi
- (pm 10/12) **Lô 11 = SK-160 một mình** (SK-125 "Chia lô sau Scientist"): 6 bài, chủ đề nhạy cảm; là lô cuối của giai đoạn 2 phần Discoverer + Scientist.
- (pm 10/12) **Một ticket 6 bài, hai content-editor theo hai vế Câu hỏi lớn:** Q làm 01–03 ("nối với nhau": lưới, săn mồi, mất một loài) + phần chung; R làm 04–06 ("giúp được gì": nơi sống, loài nguy hiểm, giữ thiên nhiên). Lý do: 01–03 dính nhau bằng chuỗi lưới thức ăn (`predator`, `kelp` dời giữa 01, 02, 03 ảnh hưởng K14 cả ba); 04–06 cùng giọng nhạy cảm, cùng chuyện con người.
- (pm 10/12) **Tester chấm đủ ≥ 4 bài** (01, 04, 05, 06) cộng mọi bài dựng lại. Lý do: 01, 04, 06 vượt trần K14 ở HEAD; 04, 05 là chỗ dễ doạ, đổ lỗi; 05 nhiều số liệu; 06 là capstone.
- (pm 10/12) **"Em giúp được gì" (vế hai Câu hỏi lớn):** ô cuối bài 06 trả lời bằng việc mọi người làm (khu bảo tồn, trồng lại, làm sạch sông) và **được thêm tối đa một câu mời nhẹ** dạng "We can…" · "Em có thể…" về việc quý, ngắm, để yên cây cỏ, con vật quanh mình. Không "must/phải", không phải ý chính, Quiz và Khởi động không hỏi; không trồng cây, nhặt rác, vào rừng (giữ `_topic.md` An toàn). "We can" / "Em có thể" không xuất hiện chỗ khác. Lý do: Câu hỏi lớn hỏi "em giúp được gì" nên capstone phải trả lời; khuôn SK-156 (một câu mời ở ô cuối capstone) đã qua nghiệm thu. Q, R có thể phản biện ở Thảo luận (ví dụ đổi Câu hỏi lớn), pm chốt.
- (pm 10/12) **Thêm chữ cấm** poach, săn trộm, trade, buôn bán, dead, chết và dạng quy lỗi (xem Phạm vi). Lý do: giữ giọng hy vọng ở bài 04, 05.
- (pm 10/12, chép SK-157) K14 máy vượt trần: từ đời thường không gọi tên khái niệm thì không tính; tên con vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm thì nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 10/12) `age_words_en` / `hint_too_long` / `hint_names_position` / `fact_numbers` mới: sửa trước TTS, không miễn.
- (pm 10/12) Đổi thứ tự ô Học, thêm hay bỏ ô = dựng lại (bài học SK-157 bài 05).

## Câu hỏi còn mở

## Thảo luận

### phiên chính 10/12 (sau chốt lô 10)
- Lô 10 đã commit: SK-158 `63cbedc`, SK-159 `6f4a264`. Dev đo "số trước" trên HEAD sau commit chốt lượt lô 10.
- Đi kèm lượt TTS lô 11 (nợ nhẹ SK-158 pm 10/12): `anh-sang-bong-va-cau-vong/01:33` và `:223` bản VI "…hắt lại từ **mọi** vật…" → "…hắt lại từ các vật…" (EN giữ). content-editor Q sửa hai dòng này ở vòng 1; dev A3 lô 11 sinh lại clip VI liên quan cùng lượt `run-vi.sh` và build lại cả kho như thường lệ. Tiêu đề đổi "Lô D11" → "Lô D12" (trùng SK-159).
