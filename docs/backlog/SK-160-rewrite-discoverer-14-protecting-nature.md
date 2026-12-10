# SK-160 · Lô D12 Discoverer: viết lại #14 *Bảo vệ thiên nhiên* theo rubric K1–K16 (SK-125 giai đoạn 2, lô cuối)

Trạng thái: done (pm nghiệm thu 10/12, 16/17 ô; ô commit chờ hash `2e12b42`) · Ngày: 2026-12-10 · Phụ trách: content-editor (Q: bài 01–03 + phần chung `_topic.md`; R: bài 04–06) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester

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
- [x] 6/6 bài có dòng tự chấm và `> Câu hỏi trục:`.
  - **Tester chấm lại đủ K1–K16 ≥ 4 bài trước TTS:** 01 (mở chủ đề, K14 máy 5), 04 (rác, chặt rừng: giọng không doạ, không đổ lỗi; K14 4), 05 (loài gặp nguy hiểm, Na nói đúng, nhiều số liệu), 06 (capstone, K14 4, trả lời Câu hỏi lớn), **cộng mọi bài dựng lại** (kể cả bài chỉ đổi thứ tự ô). Bài còn lại (02, 03) soát K3, K5, K8, K10, K13.
  - Không trượt tiêu chí nặng.
  - **Tester dán bảng chấm rubric vòng 2 dạng lưới** vào Thảo luận (mục "tester rubric vòng 2"): mỗi bài đã chấm một dòng × 16 cột K1–K16, ô ghi Đ/T, mỗi ô T có `file:dòng`, cuối có kết luận. Thiếu hàng, thiếu cột hay bảng theo bài (không lưới) thì pm không tick ô này.

**Nội dung**
- [x] **Chữ cấm** của `_topic.md` (cả phần Q thêm): tester grep cả chủ đề (chữ bé đọc, nghe **kể cả `alt`**; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú) và đọc từng chỗ còn lại.
- [x] **Giọng (không doạ, không đổ lỗi, không giao việc):** tester đọc cả 6 bài, dán ở Thảo luận:
  - bảng "ô hy vọng" mỗi bài có mất mát (03, 04, 05) có `file:dòng`, và chữ ô cuối từng bài;
  - grep "you", "your", "em ", "we ", "chúng ta", "must", "should", "phải", "nên" trong chữ bé đọc: mỗi chỗ còn lại kèm lý do (không quy lỗi, không giao việc);
  - 0 câu bảo bé nhặt rác, xuống sông, vào rừng, tự trồng cây, bắt, nuôi, cho ăn con vật hoang dã, mua, quyên góp; "We can" / "Em có thể" chỉ ở chỗ Quyết định cho phép;
  - 0 tên nước đi cạnh việc hại thiên nhiên; 0 dự báo tương lai.
- [x] **Ví dụ khắp thế giới:** bảng châu lục ≥ 4 ở Thảo luận; 0 ô, thẻ, câu chỉ có ví dụ Việt Nam.
- [x] **Số liệu:** tester grep chữ số và từ số (one…ten, dozens, half, most, thickest, whole, every) trong chữ bé đọc; mỗi chỗ có mốc quen hoặc dòng `> [CẦN KIỂM]` có nguồn; `fact` 0 chữ số, ≤ 10 từ EN.

**Máy kiểm**
- [x] `content-cli terms content/discoverer/bao-ve-thien-nhien` (chạy **sau** khi lô 10 commit, vì #12, #13 là "đã học"):
  - Không bài nào có K14 máy > 3, trừ phần vượt chỉ gồm từ đời thường hoặc tên cụ thể mà pm nhận có lý do.
  - Bảng trước (HEAD lúc mở lô) → sau đặt ở Thảo luận, in cả phần chênh `--unbold group`.
  - `terms` cả nhóm Discoverer (và Scientist ở `group`): không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate --min-app-version 0.4.0` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề.
  - `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `rubric_term_ceiling` = 0 ở chủ đề.
  - `age_words_en`, `hint_too_long`, `hint_names_position`, `fact_numbers` mới = 0 **trước TTS**.
  - 0 `image_reuse_target_missing` ở chủ đề và ở hai bài Scientist trỏ vào (`vong-doi-va-sinh-san/08`, `trai-dat-dang-nong-len/08`).
  - Mọi lệnh miễn `> K<số>:` có lý do và pm đã nhận.
- [x] **Dev A3 ghi bảng dòng đỏ lần đầu** (cột: lần đầu ở pha nào · `file:dòng` · mã · ai sửa · kết quả chạy lại), gồm cả dòng đỏ ngoài lô. Không ghi gộp kiểu "N chỗ đã sửa".
- [x] **Ô Học đo lại sau mỗi vòng sửa chữ, trước TTS:** câu chính ≤ 10 từ; **dev ghi ký tự EN, VI dài nhất của ô Học** ở Thảo luận; không chỗ nào > 235.
- [x] Không `id:` cũ bị đổi hay xoá, ngoài khối bỏ có lý do; `version` theo quy ước HEAD + 1 (dev in bảng khối đổi `version`).

**Ảnh**
- [x] Ảnh mới (nếu có) chỉ CC0/PD/PDM/CC BY, có credit, không AI; trang gốc đã mở, hoặc ghi tên vào Thảo luận để pm đưa `cho-duy.md`.
  - 0 ảnh thuộc danh sách "Không dùng" của `_topic.md` (tester mở từng ảnh mới).
  - Ảnh bỏ đã grep `same_as` chéo chủ đề (*Đại dương* 08 `tray_grass`, Scientist `trai-dat-dang-nong-len/08` `explore_plant`).
  - Không khoá mồ côi, không con trỏ chết.

**TTS và build**
- [x] **Một bản `run-vi.sh` cho lô:** trước khi chạy, người khởi động dán vào Thảo luận ticket này: (1) kết quả `pgrep -fl 'content-cli|cli.ts|run-vi'` (rỗng); (2) dòng `TTS VI: <agent/phiên>, bắt đầu <giờ>, PID <n>` ghi **ngay sau khi khởi động**, trước khi chờ xong; (3) giờ `VIDONE`. Thiếu một trong ba thì pm không tick. Người khác không chạy.
- [x] `tts` EN + VI (VI chạy trên đầu ra EN), `build` (phẳng + `--split`), `publish --dry-run`, `check-pack` (phẳng + remote), `check-bundle` đều exit 0.
  - Số clip mới EN/VI và thời gian TTS VI ghi ở Thảo luận.
  - Cờ ASR VI: pm cộng vào `docs/cho-duy.md` mục 8, thay dòng 62 clip SK-098 cho phần đã sinh lại.

**Test iOS**
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `bao-ve-thien-nhien/*` trong `QuizWaveOneTests.swift`), `SK098NatureUITests`, `ContentPackTests`, `InfoPlistTests` (bộ thẻ `nature_keepers`), `SK116ArrangeLabelsUITests` bảng Discoverer, cùng test khác grep được theo slug và khoá chủ đề.
  - iPhone 16 (tắt tiếng SK-113) chơi trọn **một bài** của lô (nên là bài 04 hoặc 06), và mở Chơi cả 6 bài.
  - Swap < 0,5 GB thì ghi nợ.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng vào `cho-duy.md` mục 9.
- [x] Commit một lần bằng `git commit -- <đường dẫn>`. Message có `SK-160`; dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. (`2e12b42`; phiên chính tick sau khi commit.)
- [x] pm cập nhật SK-125 (164/164, bước kế soi Explorer), `autopilot.md`, `progress-<ngày>.md`.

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
- (pm nghiệm thu 10/12, nhận lại quyết định của phiên chính) **Miễn K1 `02:138`** (`rubric_lead_sentence` vì "hare"): câu chính chỉ tả cảnh, "hare" là tên con vật cụ thể có ảnh, ý chính một cần nói con gì săn con gì. **`bare` làm `ho-hap/03` `--unbold group` 7 → 8**: nhận, nợ nhẹ (bài ngoài lô đã vượt sẵn, chế độ mặc định không đổi). **Vocab 04 `shelter` → `bare` id mới** `ce9cd1e5-…`. **02 q1 không bump** (câu điền mới, cùng đáp án `prey`, cùng điều hỏi).

## Câu hỏi còn mở

## Thảo luận

### phiên chính 10/12 (sau chốt lô 10)
- Lô 10 đã commit: SK-158 `63cbedc`, SK-159 `6f4a264`. Dev đo "số trước" trên HEAD sau commit chốt lượt lô 10.
- Đi kèm lượt TTS lô 11 (nợ nhẹ SK-158 pm 10/12): `anh-sang-bong-va-cau-vong/01:33` và `:223` bản VI "…hắt lại từ **mọi** vật…" → "…hắt lại từ các vật…" (EN giữ). content-editor Q sửa hai dòng này ở vòng 1; dev A3 lô 11 sinh lại clip VI liên quan cùng lượt `run-vi.sh` và build lại cả kho như thường lệ. Tiêu đề đổi "Lô D11" → "Lô D12" (trùng SK-159).

### dev số trước (10/12)
(dev 10/12, HEAD `3da20cf`, cây làm việc sạch; lô 10 đã commit.) Chỉ lệnh đọc: `terms` (mặc định và `--unbold group`, và `--group discoverer` / `--group scientist`), `validate --min-app-version 0.4.0 --key-points` (chủ đề, và hai bài Scientist trỏ vào), `ids`, `images check`, `kp.mjs` với `reference-engine.mjs`, script đo chữ và grep trên md. Không `tts`, `build`, `run-vi.sh`, không sửa `content/`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|run-vi'` rỗng lúc đo. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/L11/` (`terms-topic.txt`, `terms-group.txt`, `terms-discoverer-all{,-group}.txt`, `terms-scientist-all-group.txt`, `validate.txt`, `ids.txt`, `images.txt`, `measure.py`, `measure.json`).

**1. K14 máy (`terms`, trần 3): 3 bài vượt (01, 04, 06); mặc định và `--unbold group` giống nhau cả 6 bài**
| Bài | mặc định | `group` | Từ (dòng) | Đẩy vượt / việc |
| --- | --- | --- | --- | --- |
| 01 | **5 (!)** | **5 (!)** | food web `:15`, producers `:27`, consumers `:29`, `kelp` `:178`, `predator` `:421` | `kelp` và `predator` là hai từ **không in đậm**, của bài 03 và 02. Về 3: bỏ cả hai. `kelp` nằm ở `01:178` (`fact`), `:182`/`:260`/`:408` (`alt`), `:188` (ví dụ 3 ô Producers) → "seaweed"/"sea plant"; `predator` ở bank `q2_predator` `01:420`–`:423` → thay lựa chọn khác (đồng thời sửa K10: bài 01 chưa dạy predator). |
| 02 | 3 | 3 | prey `:15`, fewer hares `:161`, fewer lynx `:246` | `predator` hiện là "đã gặp ở bài trước" **chỉ vì 01:421**. Bỏ nó ở 01 thì 02 thành **4** (prey, fewer hares, fewer lynx, predator) → Q cần: đổi nhãn thẻ Chơi `fewer hares`/`fewer lynx` (`02:161`, `:246`) sang lời thường, hoặc pm nhận "fewer + tên con vật" là từ thường. Từ vựng ở khối vẫn phải có `predator` ở bài 02 vì đây là bài dạy. |
| 03 | 2 | 2 | species `:15`, sea urchin `:148` | `kelp` hiện "đã gặp" nhờ 01:178; bỏ ở 01 thì `kelp` thành từ mới ở 03 → **3** (species, sea urchin, kelp): chạm trần, không thêm từ nào nữa. |
| 04 | **4 (!)** | **4 (!)** | habitats `:15`, shelter `:27`, litter `:317`, pollution `:546` | Cần bỏ 1. `shelter` (kế hoạch gốc `extra`) nói bằng "a safe place to hide", khối từ vựng đủ 4 bằng từ thường. Lưu ý `shelter` ở 05 hiện là "đã gặp ở bài trước"; nếu 04 bỏ khối từ vựng `shelter` mà 05 vẫn dùng chữ "shelter" (`05:59`) thì ở 05 nó thành từ mới → 05 = 3 (orchid, endangered, shelter), vẫn ≤ 3. Còn `habitats` (nhãn `explore_habitat` `04:130`, ô đầu cũng bị `rubric_lead_sentence`) giữ. |
| 05 | 2 | 2 | orchid `:169`, endangered `:373` | Còn 1 chỗ trống. Chú ý `shelter` ở trên. |
| 06 | **4 (!)** | **4 (!)** | nature reserve `:27`, native `:29`, replant `:150`, `seed carriers` `:164` | `seed carriers` là nhãn ô `explore_seeds` (không có trong từ vựng): đổi nhãn "Birds and bats help" (như ticket gợi ý) → 3. |
| ghi chú | | | `terms` "từ lạ khác" (không tính): 01 seaweeds, oak, munching, ladybirds · 02 wolves, elk, beavers, aphids, dozens, wild… · 04 rubbish, harm, orangutans, mistake, dropped, builder, dams · 05 saola, langurs, pangolin, koalas, slipper, pandas, hammerhead, bluefin… · 06 hornbill, swallows, fig, cassowary, gardener. Tên con vật có ảnh: pm xét nhận ở mức bài nếu thêm. |
Toàn nhóm (HEAD `3da20cf`): `terms --group discoverer` **97 bài, 16 bài vượt trần** (3 trong chủ đề này, **13 ngoài lô**: #1 01; #2 01, 02, 03; #4 02, 04; #5 04, 05; #6 01, 02; #7 01; #8 05, 07); `--unbold group`: **33 bài vượt**. `--group scientist --unbold group`: 67 bài, **17 vượt**. Đây là mốc "trước" cho tiêu chí "không bài ngoài lô tăng K14".

**2. `validate`: 0 lỗi, 21 cảnh báo** (6 bài + `_topic`; 0 `key_point_picture`). Theo mã: `md_needs_check` 7 (6 bài + `_topic`) · `rubric_axis_question` **6** (mọi bài) · `rubric_lead_sentence` **4** · `rubric_term_ceiling` **3** · `arrange_label_long` **1**. **0** `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `alt_words_en`, `image_reuse_target_missing`, `md_bad_value`, `md_ref_unknown`. Hai bài Scientist trỏ vào (`vong-doi-va-sinh-san/08`, `trai-dat-dang-nong-len/08`): 0 lỗi, **0** `image_reuse_target_missing` (cảnh báo còn: `md_needs_check`, `rubric_lead_sentence` `08:224` của Scientist, ngoài lô).
| Dòng | Mã | Nội dung | Ai |
| --- | --- | --- | --- |
| `01:136`, `02:113`, `03:112`, `04:112`, `05:113`, `06:112` | rubric_axis_question | thiếu `> Câu hỏi trục:` dưới `## Học` | Q (01–03), R (04–06) |
| `02:130` | rubric_lead_sentence | ô đầu `explore_hunt`: "Predators hunt animals for food. Those animals are prey." (prey mới + dạng định nghĩa) | Q |
| `03:129` | rubric_lead_sentence | ô đầu `explore_species`: "A species is one kind of living thing." | Q |
| `04:130` | rubric_lead_sentence | ô đầu `explore_habitat`: "A habitat gives living things food, water and shelter." (habitats, shelter) | R |
| `06:129` | rubric_lead_sentence | ô đầu `explore_reserve`: "A nature reserve keeps wild habitats safe." | R |
| `01:178` | rubric_term_ceiling | K14 5 > 3 | Q |
| `04:546` | rubric_term_ceiling | K14 4 > 3 | R |
| `06:164` | rubric_term_ceiling | K14 4 > 3 | R |
| `04:274` | arrange_label_long | thẻ Chơi `arrange_field` label.vi 24 > 21 ký tự (cũng là ảnh mượn của 05, 06: `arrange_field`; đổi khoá thì sửa cả hai chỗ) | R |
`[CẦN KIỂM]` máy đếm: 01 **8** · 02 **7** · 03 **8** · 04 **9** · 05 **10** · 06 **7** · `_topic` 9. Tổng 6 bài: **49 dòng** (cộng `_topic` 58, khớp `cho-duy.md` mục 9). `ids`: 0 id trống, 0 id mới. `images check`: 0 file chọn ảnh lỗi · lệch khung **0** · `image_small` **0** · `image_reused` **0**.

**3. Ô Học (Discoverer không có đoạn đọc; đo trên md) và câu > 10 từ**
| Bài | EN dài nhất ô Học (ký tự) | VI dài nhất (ký tự) | câu chính (từ, từng ô) | ví dụ > 8 từ |
| --- | --- | --- | --- | --- |
| 01 | 60 (`sentence.en` `:176`) | 63 (`:177`) | 7 · 10 · 9 · 10 | 0 |
| 02 | **68** (`sentence.en` `:168`) | **73** (`fact.vi` `:133`) | 9 · 10 · **11 (hai câu)** · 8 | 0 |
| 03 | 54 (`:167`) | 62 (`:168`) | 8 · 8 · 10 · 8 | 0 |
| 04 | 61 (`fact.en` `:170`) | 67 (`fact.vi` `:133`) | 9 · 9 · 9 · 7 | 1 (`:180` 9 từ) |
| 05 | 60 (`:150`) | 58 (`:151`) | 10 · **11 (hai câu)** · 10 · 7 | 4 (`:140`, `:142` 10 từ; `:196`, `:198` 9 từ) |
| 06 | 56 (`fact.en` `:131`) | 64 (`sentence.vi` `:130`) | 7 · 8 · 8 · 9 | 2 (`:160`, `:194` 9 từ) |
Không chuỗi ô Học nào > 73 ký tự (trần 235). **Câu EN > 10 từ trong chữ bé đọc hay nghe (kể cả hint, feedback, explanation, alt, fact, ví dụ, từ vựng, nhãn): 0** (gạch nối tính hai). Hai ô câu chính có hai câu (02 `:168` "With predators around, prey cannot eat every plant. That is balance." 11 từ cộng; 05 `:150`) mỗi câu ≤ 10. Ví dụ > 8 từ, nên rút: `04:180` "dirty water makes it hard for fish to breathe"; `05:140` "the shy saola lives in forests of Vietnam and Laos" (10); `05:142` "very few Cat Ba langurs are left on their island" (10); `05:196`, `05:198`; `06:160`, `06:194`.

**4. Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`; hai nguồn khớp; 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | gap (điểm ô chọn − ô kế) | `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift` 794–797) |
| --- | --- | --- | --- |
| 01 | [2,3,4] | 4, 3, 4 | khớp (797) |
| 02 | [1,2,3] | **2**, 3, 5 | không có dòng (mặc định [1,2,3]) |
| 03 | [1,3,4] | 3, 4, **2** | khớp (795) |
| 04 | [1,2,3] | 6, 6, 5 | không có dòng (mặc định [1,2,3]) |
| 05 | [1,2,4] | 3, 6, 3 | khớp (796) |
| 06 | [1,2,4] | 5, 6, 4 | khớp (794) |
Gần hoà (gap 2): **02 ý 1** (ô 1 "Predator and prey" 5 từ chung vs ô 2 "Up and down" 3 vì có prey/predator/food) và **03 ý 3** (ô 4 "Coming back" 4 vs ô 3 2). Q: nếu đổi câu chính ô 1 bài 02 (ô đầu đang `rubric_lead_sentence`) thì chạy lại `--key-points`; ý 1 nên giữ ít nhất 2 điểm cách biệt. → ios-dev: đổi ô ghép thì báo; 02, 04 hiện không có dòng trong bảng.

**5. Khối từ vựng, `version`, `id` (từ `ids.txt` và md)**: mọi khối `warmup`/`learn`/`quiz` hiện `version: 1` (HEAD + 1 = 2 khi đổi nghĩa). Mỗi bài đúng 4 khối từ vựng (sàn schema `/vocab ≥ 4`); bỏ một khối thì thay khối khác bằng từ thường. Bỏ `shelter` ở 04: khối `vocab.shelter` đang trả đủ 4; thay bằng từ thường (`home`, `safe`, `rubbish`) giữ ≥ 4.

**6. `id` ảnh** (khoá `image`): `images check` sạch. Chỗ mượn cần để ý (đổi khoá thì sửa cả hai chỗ):
- Chủ đề khác mượn của chủ đề này: Scientist `trai-dat-dang-nong-len/08:136` mượn `explore_plant` của bài 06 (xác nhận còn: `06:144` group `explore_plant`, `06:353`, `:546` dùng lại; `images/discoverer/bao-ve-thien-nhien/giu-thien-nhien.json` có 3 chỗ, `rung-va-bien-giu-carbon.json` 1 chỗ); Đại dương 08 `tray_grass` gốc ở thẻ `tray_grass` bài 01 (SK-117; `dai-duong/08:261`, `:710` nói rõ).
- Mượn trong chủ đề: 02 ← 01 (`tray_grass` ×2, `tray_lily`, `tray_caterpillar`, `tray_heron`, `explore_producers`, `q4_zebra`, `explore_consumers`, `explore_recall`, `q6`); 03 ← 02 (`explore_hunt`, `explore_numbers`, `explore_balance`, `explore_small`) và 01 (`tray_grass`, `explore_producers`); 04 ← 03 (`explore_species`); 05 ← 04 (`explore_better`, `arrange_wild`, `arrange_bare`, `arrange_field`, `explore_habitat`, `q3_litter`, `explore_forest`), 01 (`tray_oak`), 02 (`explore_small`); 06 ← 05 (`explore_help`, `tray_orchid`, `tray_koala`, `tray_tuna`), 04 (`arrange_field`). Gỡ `kelp` ở 01 không đổi khoá ảnh (chỉ chữ `alt` và `fact`).
- Mượn của #12, #13 (12 chỗ, 0 `image_reuse_target_missing`, khoá đích còn hết): bài 01 ← `am-thanh-quanh-ta` bài 07 `explore_soft` (`01:52`), bài 01 `am-thanh-sinh-ra-tu-rung-dong` `explore_animal` (`01:369`), `q3_owl` (`:379`), `tray_wolf` (`:425`), `tray_lion` (`:508`); 02 ← `explore_vibration` (`02:374`); 04 ← `explore_animal` (`04:415`); 05 ← `q3_eagle` (`05:354`), `explore_air` (`05:466`); 06 ← `anh-sang-bong-va-cau-vong/mat-ho-guong…` `explore_everything` (`06:371`), `q3_snow` của `to-va-nho-gan-va-xa` (`06:419`), `explore_reef` của `am-thanh-duoi-nuoc` (`06:480`). SK-158/159 không gỡ khoá nào; ảnh bỏ ở chủ đề này không ảnh hưởng chiều ngược lại.

**7. Chữ cấm (grep chữ bé đọc, nghe kể cả `alt`; trừ dòng `>`, `image.brief`, `note`, Ghi chú)**
| Chữ | Kết quả | `file:dòng` | Ai |
| --- | --- | --- | --- |
| Toàn bảng `_topic.md` "Chữ cấm" (extinct, tuyệt chủng, chết hết, kill, giết, die out, doom, thảm hoạ, climate change, global warming, biến đổi khí hậu, nóng lên toàn cầu, recycle, tái chế, bad people, người xấu, your fault, lỗi của em, buy, mua, donate, quyên góp, ecosystem, hệ sinh thái, biodiversity, đa dạng sinh học, trophic, bậc dinh dưỡng, photosynthesis, quang hợp, IUCN, Sách Đỏ, nguy cấp, map, bản đồ) | **0** | | |
| Q thêm: poach, poacher, săn trộm, trade, buôn bán, dead, chết, dying, because of us, our fault, tại chúng ta, do con người gây ra | **0** | (các chỗ khớp đều ở dòng `>` hay Ghi chú: `03:24`, `05:25`, `:603`, `04:24`) | |
| "hunt" / "săn" trong chữ bé đọc | giữ, không phải vi phạm | `05:198`–`:199` "humpback whales came back when people stopped hunting them" · "cá voi lưng gù quay lại khi người ta thôi săn chúng" (người săn cá voi; không tả bạo lực; R cân nhắc "when people stopped catching them" cho khớp ý "bị bắt"); `06:139`–`:140` "no one cuts trees or hunts there" · "không ai chặt cây hay săn bắt ở đó"; `06:269`–`:270`, `:321`–`:322` (hunters = con săn mồi, đúng nghĩa; không phải người) | R |
**Giọng, G3 (grep "you/your/we/em/must/should/phải/nên" trong chữ bé đọc):**
| Chỗ | Chữ | Việc |
| --- | --- | --- |
| **`05:226`** `messages.done.en` | "Great! When we know why, we can help." (VI `:227`: "Biết vì sao rồi, ta sẽ biết cách giúp.") | **Vi phạm luật "We can" chỉ ở ô cuối bài 06.** Bài 05 phải đổi (ví dụ "Great! People can help when they know why."). R. |
| `01:441` hint.en | "Look for living things that must find food." (VI `:442` "phải đi tìm thức ăn"); `01:446` VI "Chúng phải ăn để sống" | "must" chỉ chuyện sinh vật, không hướng vào bé; Q nên đổi "need to find food" cho khỏi dính grep tester |
| `06:252` feedback.en | "Trees need time to grow. What must come first?" (VI `:253` "phải có trước") | "must" về thứ tự, không hướng vào bé; R đổi "What comes first?" |
| `06:380`–`:381` prompt | "Which trees should people plant?" · "Người ta nên trồng cây nào?" | "should" về people (việc tốt), không hướng vào bé; R cân nhắc "Which trees help a forest grow back?" |
| `06:516`, `:522` | "our game" | "our" = trò chơi trong app; giữ (không phải chủ thể việc hại) |
| "Em" | 60 chỗ, hầu hết `hint.vi`/`feedback.vi`/`prompt.vi` ("Em nhớ…", "Em nghĩ xem…", "Em xếp…") và mục tiêu bài `:20`–`:21` | Em là người đọc hướng dẫn, không phải chủ thể việc hại thiên nhiên; không có "Em" đứng cạnh chặt rừng, xả rác, bắt, hái. Tester kiểm cả hint `04:345`, `05:281` ("Em nghĩ tới những tàu đánh cá lớn"), `05:488` (đều trung tính). |
| "chúng ta", "your", "bố mẹ", "bạn" | **0** | | |
**Số liệu / từ số trong chữ bé đọc (K16)** — cần mốc quen hoặc dòng `> [CẦN KIỂM]` có nguồn: `fact` có từ số hoặc từ cực đoan: `02:189` "dozens of aphids in a day"; `03:131` "thickest fur of any animal"; `04:132` "One rainforest tree can be home to many insects"; `05:132` "about eight years" (số + đơn vị năm: K16, `fact` không được số kèm đơn vị trừ mốc quen); `06:150` "In Vietnam, people replanted a whole mangrove forest" ("whole"); `06:169` "most birds sleep". Khác: `01:570` "Most animals eat many kinds of food"; `01:634` tag "a whole sea"; `02:168`, `:178`, `:248`, `:481` "every"; `03:167`, `:225` "one species… whole kelp forest"; `04:231` "the most life"; `05:50`, `:57`, `:59` "the most animals"; `06:186`, `:227` "the whole food web". `fact_numbers` máy: 0 (không chữ số trong `fact`). 0 số đo, nhiệt độ.

**8. G1–G5: ví dụ theo châu lục và chỗ chỉ có Việt Nam** (chữ bé đọc; mỗi bài một dòng; đếm tay trên ô Học, Quiz, Chơi)
| Bài | Châu lục có ví dụ | Chỉ Việt Nam / thiếu |
| --- | --- | --- |
| 01 | Châu Phi (hươu cao cổ, thảo nguyên, ngựa vằn), Nam Cực (krill), châu Á (cây lúa `:186`), Thái Bình Dương (tảo bẹ), Bắc Mỹ/châu Âu (thỏ, cáo, cú, sồi) | 0 |
| 02 | Bắc Mỹ (linh miêu, thỏ tuyết, Yellowstone), Châu Phi (ngựa vằn q), châu Á (ếch ở ruộng lúa `:199`), vườn (bọ rùa: chung) | 0 |
| 03 | Bắc Mỹ bờ Thái Bình Dương (rái cá, nhím biển, tảo bẹ), Châu Phi (sư tử `:138`; rắn, chuột), châu Á (lúa) | 0 |
| 04 | Rừng mưa châu Á (đười ươi), sông, hồ chim sếu, rạn san hô, chim bói cá (chung); chưa có tên nơi | 0 (không có tên nước; đúng luật: việc hại không đi cạnh tên nước) |
| 05 | Châu Á (đười ươi, **sao la ở Việt Nam và Lào `:140`**, **voọc Cát Bà `:142`**, tê tê, hổ, gấu trúc), Úc (gấu túi), biển (cá voi lưng gù, cá ngừ, cá đầu búa) | **Ô `explore_few`: hai trên ba ví dụ là Việt Nam (`:140`, `:142`)**; đứng cạnh đười ươi (ví dụ 1) nên chưa "duy nhất", nhưng nghiêng; R cân nhắc thay ví dụ 3 bằng loài ở châu lục khác (ví dụ vẹt, voi) hoặc thêm ví dụ châu Phi/Mỹ. |
| 06 | Châu Á (ngập mặn **Việt Nam `:150`**), Trung Mỹ (Costa Rica `:194`), Úc (đà điểu đầu mào), rạn san hô dưới biển | **`explore_plant` `:150` fact chỉ nêu Việt Nam** (3 ví dụ ô còn lại là chung); Scientist `trai-dat-dang-nong-len/08` mượn ảnh `explore_plant` (rừng ngập mặn); R có thể thêm một nơi ngoài Việt Nam ở q/Chơi để "không chỉ Việt Nam". |
Cả chủ đề: Châu Phi, Châu Á, Bắc Mỹ, Trung Mỹ, Úc, Nam Cực, biển: **≥ 6 vùng** (đạt ≥ 4 châu lục). 04 chưa có tên nơi nào; không thiếu luật.

**9. Tham chiếu chéo (xác nhận sau lô 10)**
- **Scientist `vong-doi-va-sinh-san/08-loai-de-it.md:97`** (w3 "When is a species endangered?", đáp án "when very few are left"): bài 05 còn ý đúng: ô `explore_few` `05:130` "A species is in danger when very few are left." + `05:368` "Very few tigers are left in the wild. Tigers are {1}" (từ `endangered`). **Còn đúng.** R giữ ý "gặp nguy hiểm khi còn rất ít" và từ VI "đang gặp nguy hiểm".
- **Scientist `trai-dat-dang-nong-len/08-rung-va-bien-giu-carbon.md:133`** (w3 "A forest that has been cut down can never grow back.", Sai): bài 06 còn ý rừng mọc lại (ô `explore_plant` `06:144`: "Planting native trees helps a forest grow back."). **Khoá `explore_plant` còn** (3 chỗ trong `giu-thien-nhien.json`, 1 chỗ ở `rung-va-bien-giu-carbon.json`; `validate` 0 `image_reuse_target_missing`). Giữ khoá và ý "rừng mọc lại được"; ảnh là cây ngập mặn trồng trên bãi bùn.
- **`recall_from` của chủ đề này** (dòng `recall_from.lesson:`): 01 w1 `01:49` → `am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui` ("Soft snow soaks up sound." Đúng): **còn đúng** sau lô 10: `am-thanh-quanh-ta/07:191` group `explore_soft` còn ("Soft snow and leaves soak up sound. Echoes fade."), `07:365` ảnh `explore_soft` còn; explanation 01 w1 `01:59` "so echoes fade" khớp. 01 w2 `01:71` → `cay-song-the-nao/la-lam-thuc-an-cho-cay` (lô 9, không đổi từ lô 10; `03:204` "Leaves use sunlight, water and air to make food"). 01 w3 `01:119` → `dai-duong/sinh-vat-phu-du` (`08:233` "Many sea animals eat plankton, even the biggest whale"). 02 w2 `02:96` → `dai-duong/ca-voi-va-rua-bien-di-xa` (`06:195`). 03 w2 `03:96` → `cay-song-the-nao/ong-buom-giup-hoa`. 04 w2 `04:70` → `song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc`. 05 w2 `05:97` → `dai-duong/ca-voi-va-rua-bien-di-xa` (`06:213`). 06 w2 `06:96` → `cay-song-the-nao/hat-di-xa`. Lô 10 chỉ đổi `anh-sang-bong-va-cau-vong` và `am-thanh-quanh-ta` (git diff `16ec959~1..HEAD`), nên mọi mục trên (ngoài 01 w1) không đổi từ khi pm rà. Không chỗ nào trong chủ đề trỏ vào #12.
- w1 trong chủ đề: 02 `02:48` → 01; 03 `03:48` → 02; 04 `04:48` → 03; 05 `05:49` → 04; 06 `06:48` → 05. Soát lại sau khi Q, R chốt chữ (04 w1 "Sea otters eat kelp." Sai phải khớp chuỗi bài 03).
- Nợ đã giao Q ở "phiên chính 10/12": `anh-sang-bong-va-cau-vong/01:33` ("1.vi"/ ý 3 `3.vi` "Ánh sáng hắt lại từ **mọi** vật rồi đi vào mắt ta.") và `:223` (`sentence.vi`, cùng câu) → "các vật". Xác nhận cả hai dòng đang còn "mọi vật" ở HEAD. (Cùng chữ "mọi vật" còn ở `01:29`, `:165`, `:332`: các câu "nhìn thấy mọi vật", ngoài phạm vi nợ; pm quyết có sửa không.)

**Đề xuất chia việc**
- **Q (01–03 + `_topic.md` + nợ #12):** (1) 01 về K14 ≤ 3: bỏ `kelp` (`01:178`, `:182`, `:188`, `:260`, `:408`) và `predator` (`01:420`–`:423` bank q2; thay lựa chọn, sửa K10); (2) 02: nhãn thẻ Chơi "Fewer hares"/"Fewer lynx" (`02:161`, `:246`) về lời thường, vì bỏ `predator` ở 01 thì 02 = 4; (3) 03: sẽ = 3 sau khi bỏ `kelp` ở 01, không thêm từ nào; (4) `> Câu hỏi trục:` 01–03 (`01:136`, `02:113`, `03:112`); (5) ô đầu 02, 03 `rubric_lead_sentence` (`02:130`, `03:129`) và các chỗ pm đã nêu (01 fact răng thỏ `:159` không nối ý ô; 02 q1 `:296` "…is called {1}"; 03 q1 `:299`); (6) ghi chú ý chính: gap 2 ở 02 ý 1 và 03 ý 3 (chạy lại `--key-points`); (7) `_topic.md`: thêm chữ cấm của pm, xoá "Còn mở" 1, 2 và bảng "Tiến độ (03/12)", dòng đầu "nháp do AI soạn", cập nhật dòng "Discoverer #1 tới #13 có chín mươi mốt bài" nếu số khác; (8) `[CẦN KIỂM]` mới cho `02:189` dozens, `03:131` thickest (đã có dòng nguồn; soát lại mức "any animal"); (9) sửa nợ #12: `anh-sang-bong-va-cau-vong/01:33`, `:223` VI "mọi vật" → "các vật" (EN giữ). Gợi ý chung: `01:441`–`:442` "must" → "need to".
- **R (04–06):** (1) `> Câu hỏi trục:` 04–06 (`04:112`, `05:113`, `06:112`); (2) 04 K14 4 → 3 (bỏ `shelter` bằng lời thường; `05` kiểm lại); `04:130` ô đầu `rubric_lead_sentence`; `04:274` `arrange_field` VI 24 → ≤ 21; (3) 06 K14 4 → 3 (`06:164` nhãn "Birds and bats help"); `06:129` ô đầu `rubric_lead_sentence`; `06:313` q1 chép câu chính ô đầu (K12); (4) **`05:226` "we can help" → bỏ** (chỉ bài 06 ô cuối được "We can"); (5) `05:132` fact "about eight years" → bỏ số (K16); `06:252`, `06:380` đổi "must"/"should"; (6) G5: `05:140`, `:142` hai ví dụ Việt Nam cạnh nhau; `06:150` fact chỉ có Việt Nam; (7) `05:198` "stopped hunting" → "stopped catching"/giữ; (8) ví dụ > 8 từ: `04:180`, `05:140`, `:142`, `:196`, `:198`, `06:160`, `:194`; (9) `> Câu hỏi trục` ô cuối trả lời câu trục; ô cuối 06 "We can…" tối đa một câu, một chỗ (Quyết định pm). Giữ ý và khoá `endangered`/"rất ít" (Scientist 08:97) và `explore_plant` + "rừng mọc lại" (Scientist 08:133).
- Cùng nhau: câu w1 bài 02–06 và `recall_from` chốt sau khi Q, R báo; 04 w1 "Sea otters eat kelp." Sai ↔ bài 03.
- → designer: nếu Q/R thay lựa chọn q2 bài 01 (bank `predator`) hay nhãn thẻ Chơi 02 thì ảnh mới theo "Quy ước hình"; hiện `images check` 0 nợ và 0 `image_reuse_target_missing`.
- → ios-dev: 02, 04 không có dòng trong `KeyPointPicturesTests.table` (mặc định [1,2,3]); 01 [2,3,4], 03 [1,3,4], 05 [1,2,4], 06 [1,2,4] khớp. Lô 11 đổi ô ghép thì báo.

### content-editor R vòng 1 (10/12)
Bài 04–06 (không Bash, đếm tay; dev đo lại). Không đổi `id:`, không đổi thứ tự ô, không thêm/bỏ ô (không "dựng lại"). Cả ba bài đã có `> Câu hỏi trục:` và dòng `> K1–K16 (SK-160, 10/12)`.

| Bài | Đã đổi | K14 dự kiến | Từ mới |
| --- | --- | --- | --- |
| 04 | Ô `explore_habitat`: câu chính nay tả cái ao ("A pond gives frogs food, water and a hiding place.") trước, tên "habitat" ở ví dụ 1; ý chính 1 đổi theo ("A habitat gives food, water and a hiding place."); bỏ `shelter` ở mọi chỗ (nói "a hiding place" / "chỗ nấp"), khối từ vựng thứ tư `shelter` → `bare` (giữ `id:` khối cũ, tier extra); fact cây rừng mưa bỏ "One" ("A big rainforest tree…"); ví dụ `:180` còn 8 từ; thẻ `arrange_field` VI "Ruộng một loại cây" (18 ký tự); q1 explanation theo "hiding place". | 3 (habitat, litter, pollution) | `bare` (từ thường, tier extra, không in đậm) |
| 05 | Bỏ "we can help" ở `tray` done ("Great! People can help when they know why."); fact `explore_few` bỏ "eight years" ("Orangutans have babies slowly, so numbers grow slowly."); ví dụ `explore_few`: bỏ sao la, thêm khỉ đột núi (châu Phi), giữ voọc Cát Bà rút còn 8 từ → ba ví dụ ba nơi; ví dụ `explore_help` ≤ 8 từ, "stopped hunting" → "whales came back when fewer were caught"; w1 bỏ `shelter` ("hiding place"). Giữ ý "gặp nguy hiểm khi còn rất ít" và `endangered` (Scientist `vong-doi-va-sinh-san/08:97`). | 2 (orchid, endangered); `shelter` hết | `gorillas` (tên con vật, ví dụ) |
| 06 | Ô đầu `explore_reserve` không còn định nghĩa ("People keep wild places safe for animals and plants."), tên "nature reserve" ở ví dụ 1; nhãn ô `explore_seeds` "Seed carriers" → "Birds and bats help" (VI "Chim và dơi giúp"); fact `explore_plant` thành "People replanted mangrove forests on muddy shores in many places." (bỏ Việt Nam, bỏ "whole"); fact `explore_seeds` bỏ "most"; ví dụ `:160`, `:194` ≤ 8 từ; ví dụ `explore_reserve` "hunts" → "catches animals"; "must" ở `arrange_tall` → "What comes first?"; q3 "should plant" → "help it grow back best"; ô cuối `explore_return` ví dụ 3 là câu mời duy nhất ("We can enjoy nature and leave it be." · "Em có thể ngắm nhìn thiên nhiên và để cây cỏ, con vật được yên."). | 3 (nature reserve, native, replant) | không |

**Version bump (1 khối):** 06 q1 `version` 1 → 2 (`> \`version\` 1 → 2 (SK-160 …)` có trong file): trước chép câu chính ô đầu (K12, đáp án Đúng); nay "People cut down the forest in a nature reserve." đáp án **Sai**. → ios-dev: đổi đáp án q1 bài 06 (ví dụ `QuizWaveOneTests`, `SK098NatureUITests` nếu có tap q1). Các khối khác chỉ đổi chữ cùng nghĩa nên giữ `version` 1 (ô `explore_habitat`/`explore_reserve`, ví dụ, fact, nhãn).

**[CẦN KIỂM] mới (đã ghi trong file):** 05 khỉ đột núi (chỉ còn ít, số đã tăng; chữ không nêu số); 05 cá voi "fewer were caught"; 06 rừng ngập mặn trồng lại ở nhiều nước (Indonesia, Philippines, Kenya, Việt Nam; nguồn FAO, Global Mangrove Alliance); 06 dơi mang hạt ban đêm, chim ban ngày. Câu "whole food web" (ý chính 3, 06) và "most animals" (04, 05) giữ, đã có nguồn ở dòng cũ.

**Việc cần người khác:**
- → Q: 04 w1 "Sea otters eat kelp." Sai vẫn khớp bài 03 (R không đổi). 05 w1 và 06 w1 trỏ bài trước, R không đổi chữ nên không cần Q báo. 04 dùng `explore_species` của 03: không đổi.
- → pm: (1) vị trí câu mời "We can…" của 06 đang ở ví dụ 3 của ô `explore_return` (ô Học cuối); nếu muốn nó ở `messages.done` của Chơi thì báo, R chuyển. (2) 06 q1 đổi Đúng → Sai, chấm là "sửa chữ + đổi đáp án" chứ không dựng lại. (3) 04 vocab `shelter` → `bare` giữ `id:` cũ; nếu pm muốn id mới thì nói.
- → designer: `explore_habitat` đổi câu nhưng ảnh (suối trong rừng mưa) vẫn hợp, ví dụ 1 của ô nay là đười ươi trong rừng mưa; `arrange_wild` brief đổi "hai chỗ" (bỏ từ `shelter`); ảnh `arrange_bare` thêm dùng cho từ `bare` (ba chỗ, trong trần); 05 bỏ ví dụ sao la nên ảnh không đổi (ví dụ không có ảnh riêng). Không ảnh mới.
- → dev: `term_keys` 04 giữ habitat, pollution, litter; khối `shelter` đã đổi thành `bare`. Chạy lại `--key-points` cho 04 ý một, 06 ý một (đổi câu ô, nguy cơ gap < 2). Đo lại ký tự ô Học. Grep "hunt" ở 06 còn `arrange_hunters` (thẻ con săn mồi) và id, không phải người săn.
- Chưa sửa vì ngoài phạm vi R: `_topic.md` (Q).

### content-editor Q vòng 1 (10/12)
Bài 01–03, `_topic.md`, nợ #12 (không Bash, đếm tay; dev đo lại). Không đổi `id:`, không đổi thứ tự ô, không thêm bớt ô: 01 sửa tại chỗ, 02 và 03 viết lại chữ (không dựng lại). Cả ba bài có `> Câu hỏi trục:`, dòng `> K1–K16 (SK-160, 10/12)` dưới `## Ý chính`, và dòng `> dựa trên ô <nhãn>` ở mọi câu Quiz.

| Bài | Đã đổi | K14 dự kiến | Từ mới | Bump `version` |
| --- | --- | --- | --- | --- |
| 01 | Câu trục "How are food chains joined together?". `kelp` → "seaweed" (fact, ví dụ 3 ô Producers, `alt` ba chỗ; VI "rong biển"). Bank q2: bỏ `predator`, thêm `q2_chain` "food chain" (ô Who eats what). fact ô đầu: răng thỏ → "A rabbit nibbles grass many times a day." (K15). Ô Food web: ví dụ 1 thành câu hỏi "who hunts rabbits? foxes, owls and eagles", ví dụ 2 "a fox eats mice and berries too" (cho q5, q6 đúng ô, K10). q1 feedback ếch, cú: bỏ sâu bọ, chuột (K10). q3 hint, giải thích "must/phải" → "need/cần". Tag thẻ krill bỏ "a whole sea". q1 hình ẩn đổi sang `q1_sunflower`. | 3 (food web, producers, consumers) | không | q2 1 → 2 |
| 02 | Câu trục "How do predators help nature?". Ô đầu hết dạng định nghĩa: "A lynx hunts hares for food. It is a predator, and they are prey." (ý chính 1 đổi theo); ví dụ 1 là câu hỏi "who hunts hares in the snow? lynx do"; ví dụ 2 "an eagle hunts snakes and fish" (khớp q2). Ô Balance bỏ "every": "Predators keep prey from eating too many plants. That is balance." (ý chính 3 đổi theo). Nhãn thẻ Chơi EN: "Fewer lynx" → "Lynx go down", "Fewer hares" → "Hares go down", "More lynx" → "Lynx go up" (VI, ảnh giữ); ví dụ 3 ô Up and down "fewer hares" → "the hares go down again". fact bọ rùa bỏ "dozens". q1 hết "…is called {1}": "The lynx hunts the hare. The hare is its {1}." q3, q6 đổi thỏ, cáo thành thỏ, linh miêu (K10). q2 giải thích "đại bàng săn rắn và cá". | 2 (predator, prey) | `predator` (mới ở bài này vì 01 đã bỏ), `prey` | q3 1 → 2, q6 1 → 2 |
| 03 | Câu trục "What happens when one species disappears?" (mạch kể rái cá, ô cuối hồi phục). Ô đầu "All sea otters are one kind of animal. That kind is a species." (ý chính 1 đổi theo); ví dụ ô One kind: sư tử, lúa, diệc. fact "thickest" → "very thick, soft fur". Ô Kelp forest ví dụ 3 là câu hỏi "who eats the urchins?". q1 hết chép định nghĩa: "Which of these is one species?" (đáp án "all the sea otters"; sai: nơi ở, hòn đá). q3 thẻ sai "The Moon gets brighter" → "More fruits grow". q4 đề nêu sẵn "snakes eat rats" (K10). Chơi `done` bỏ "whole". | 3 (species, sea urchin, kelp), chạm trần | không | q1 1 → 2, q3 1 → 2 |

**`_topic.md`:** dòng trạng thái đầu; bỏ bảng "Tiến độ (03/12)"; xoá "Còn mở" 1, 2 (đánh số lại 1, 2); thêm chữ cấm của pm (poach, săn trộm, trade, buôn bán, dead, chết, dying; quy lỗi) vào mục "Chữ cấm"; bảng tên gọi (predator, kelp); đáp án Đúng/Sai 02 q6; tag thẻ krill; ghi chú SK-160 ở Lộ trình 01–03. "Khởi động" "chín mươi mốt bài" giữ (97 − 6). Không đổi Câu hỏi lớn, Chấm Mức (tải từ vẫn ba core mỗi bài).

**Nợ #12 (`anh-sang-bong-va-cau-vong/01-can-anh-sang-de-nhin-thay.md`):** đã đổi bản VI, EN giữ, không bump:
- `:33` (ý chính 3.vi) và `:223` (`sentence.vi`): "hắt lại từ **mọi** vật" → "hắt lại từ **các** vật".
- `:29`, `:165`, `:332` ("Ta cần ánh sáng để nhìn thấy mọi vật", "Ta cần gì để nhìn thấy mọi vật?"): **không đổi**, vì các câu này nói "nhìn thấy mọi vật" (cần ánh sáng để thấy), không nói ánh sáng hắt lại từ mọi vật, nên không cùng lỗi sự thật. `:236` là ghi chú. → pm: nếu vẫn muốn đổi ba dòng này thành "các vật" thì báo, Q sửa (dev A3 sinh lại clip VI thêm ba dòng).

**[CẦN KIỂM] mới (đã ghi trong file):** 01 fact thỏ ăn cỏ; 02 q3 suy luận thỏ rừng không có thú săn (chưa có nguồn riêng cho thỏ tuyết); 03 fact "very thick". Số liệu cũ giữ nguyên, 02 `fact` bọ rùa bỏ "dozens" nhưng giữ ghi chú nguồn.

**Việc cần người khác:**
- → designer (ảnh): (1) 01: khoá bank `q2_predator` (ảnh sói `tray_wolf` của #13/1) bỏ, thêm `q2_chain` trỏ `explore_recall` (thỏ gặm cỏ); hình ẩn q1 trỏ `q1_sunflower`; `explore_recall` còn ba chỗ (ô Học, hình q5, `q2_chain`). (2) 03: khoá `q3_moon` (ảnh `q1_moon` của #4) bỏ, thêm `q3_more` trỏ `tray_makes` của `cay-song-the-nao/la-lam-thuc-an-cho-cay` (xoài chín treo giữa lá). (3) 02: q3 hình ẩn trỏ `arrange_many_hares`, q6 trỏ `explore_hunt` (thay `explore_recall`, `q6` cáo đỏ của 01); `explore_hunt` ba chỗ, `arrange_many_hares` ba chỗ. (4) `alt` của `explore_producers` đổi "kelp" → "seaweed" ở 01 (ba chỗ), 02 `q1_producer`, 03 q5; nếu file chọn ảnh lưu `alt` thì cập nhật. Không ảnh mới cần tìm.
- → dev: `term_keys` 01, 02, 03 không đổi. Chạy lại `--key-points` cho 01 (không đổi ô ghép), 02 ý 1 (câu mới, ô 1 và ý 1 nguyên câu) và ý 3 (đổi câu), 03 ý 1 (đổi câu; gap 2 ở ý 3 giữ nguyên). Đo lại K14: kỳ vọng 01 = 3, 02 = 2 (hoặc 3 nếu `lynx`, `hares` thành thuật ngữ), 03 = 3. Lưu ý 03 vẫn có cụm "fewer fruits", "fewer flowers", "fewer fish" (q3 label, ví dụ ô Up and down của 02 đã đổi): máy HEAD không đếm ở 03, nếu đếm sau lượt này báo Q. Đo lại ký tự ô Học (02, 03 câu chính mới).
- → ios-dev: 02 nhãn EN ba thẻ Chơi đổi (VI giữ); q3, q6 của 02 `version` 2, q1, q3 của 03 `version` 2, q2 của 01 `version` 2; 03 q1 đổi đề và đáp án đúng ("all the sea otters"): đổi test nếu dò chữ lựa chọn (`QuizWaveOneTests`, `SK098NatureUITests`); 01 bank q2 đổi khoá thẻ sai `q2_predator` → `q2_chain`.
- → R: 04 w1 "Sea otters eat kelp." Sai vẫn đúng với bài 03 (không đổi). 04 dùng `explore_species` của 03: ảnh giữ, chỉ đổi câu ô (không ảnh hưởng). Không có `predator`, `kelp` mới ở 04–06 từ phía Q.
- → pm: (1) quyết ba dòng `:29`, `:165`, `:332` của #12 (xem trên). (2) 02 chấm "viết lại chữ" (không đổi thứ tự ô, không thêm bớt ô); 03 cũng vậy. (3) 03 q4: đề nêu sẵn "snakes eat rats" thay vì thêm rắn, chuột vào ô Học (giữ K14 ở 3 và ô Học gọn); nếu muốn ô Học có rắn thì báo.

### phiên chính sau content-editor vòng 1 (10/12)
- **04 vocab `shelter` → `bare`:** KHÔNG giữ `id:` cũ. Từ khác thì id mới (khuôn lô 10: bỏ `croak`, thêm `shake` id mới). Dev pha A xoá dòng `id:` của khối `bare` rồi chạy `ids` để cấp id mới; ghi id vào đây.
- **Nợ #12 `:29`, `:165`, `:332`:** nhận lập luận Q (các câu đó nói "nhìn thấy mọi vật", không nói ánh sáng hắt lại từ mọi vật) → không sửa. Chỉ `:33`, `:223` đổi, clip VI tương ứng sinh lại ở A3.
- **Câu mời "We can…" ở ví dụ 3 ô cuối `explore_return` bài 06:** nhận, đúng quyết định pm (ô cuối capstone), không chuyển sang `messages.done`.
- **Bump version** vòng 1 nhận: 01 q2; 02 q3, q6; 03 q1, q3; 06 q1 (đáp án Đúng → Sai). Dev kiểm ≤ HEAD + 1.
- **03 q4 đề nêu sẵn "snakes eat rats"**, 02 và 03 chấm "viết lại chữ": nhận.
- Kế: dev pha A (đo máy, ids, key-points, images check, ký tự ô Học) → tester rubric vòng 1 + designer (khoá ảnh Q và R liệt kê) song song.

### dev pha A (10/12)
(dev, so với HEAD `3da20cf`; cây làm việc có vòng 1 của Q và R. Chỉ lệnh đọc + `ids` + sửa cơ khí `content/` do phiên chính giao (id `bare`) + sửa một con trỏ trong JSON chọn ảnh của pipeline. Không `tts`, `build`, `run-vi.sh`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|run-vi'` rỗng lúc đo. Số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/L11b/` (`validate.txt`, `terms-topic-*.txt`, `terms-disc-all*.txt`, `kp.txt`, `reuse-{head,now}.txt`, `measure.json`).)

**Kết luận: 0 lỗi validate, K14 0 bài vượt trần (6/6 ≤ 3), 0 câu EN > 10 từ, 0 ví dụ > 8 từ, 0 fact có chữ số, 0 version vượt HEAD + 1, 0 chữ cấm. Còn 2 cảnh báo đỏ `rubric_lead_sentence` (02, 03, của Q) và 5 việc ảnh cho designer (01, 02, 03).**

**1. Vocab 04 `shelter` → `bare` (phiên chính: id mới)**
- Đã xoá dòng `id:` của khối `### bare` (`04:569`, đang mang id cũ của `shelter` `bf629d8e-e8de-491f-9d99-7825e6911318`), chạy `ids`: **1 id mới = `ce9cd1e5-acb9-497e-9b00-1edb497f34ed`** (`04:569`). 0 id trống.
- Id cũ `bf629d8e…` **không còn chỗ nào** (grep cả repo, trừ `node_modules`, `.git`: 0).
- **JSON chọn ảnh (dev sửa, chuyển con trỏ, không chọn ảnh mới):** `content/images/discoverer/bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song.json` gỡ `vocab.shelter` (→ `arrange.arrange_wild`), thêm `vocab.bare` → `same_as arrange.arrange_bare` (đúng brief `04:575`). `arrange_bare` nay ba chỗ (thẻ Chơi, từ `bare`, 05 `w1_bare`) = trần; `arrange_wild` còn hai chỗ + 05 mượn.
- Nhẹ (R): `04:618` ghi chú "Từ EN có thể ngoài Starters/Movers" còn liệt kê `shelter`; ghi chú không vào pack, không chặn.

**2. K14 máy (`terms`, trần 3): mặc định = `--unbold group` ở cả 6 bài**
| Bài | HEAD | nay | Từ |
| --- | --- | --- | --- |
| 01 | 5 | **3** | food web `:15`, producers `:27`, consumers `:29` |
| 02 | 3 | **3** (chạm trần) | predator `:15`, prey `:15`, hare `:27` (`lynx` máy không tính) |
| 03 | 2 | **3** (chạm trần) | species `:15`, kelp `:148`, sea urchin `:151` (`kelp` mới ở 03 vì 01 bỏ; đúng dự đoán Q) |
| 04 | 4 | **3** | habitats `:15`, litter `:320`, pollution `:549` (`bare` đã gặp, không tính) |
| 05 | 2 | 2 | orchid `:172`, endangered `:377` (`shelter` hết; `gorillas` "từ lạ", không tính) |
| 06 | 4 | **3** (chạm trần) | nature reserve `:27`, native `:29`, replant `:153` |
Cả kho Discoverer: mặc định **13 bài vượt** (HEAD 16: hết 01, 04, 06 của chủ đề này), `--unbold group` **30** (HEAD 33). Scientist `--unbold group` 17 (không đổi). So bảng từng bài với HEAD: chỉ đổi hàng #14, **một chỗ ngoài lô ở chế độ `group`: `ho-hap` bài 03 từ 7 → 8** (thêm `bar`; xem dưới). Mặc định không bài ngoài lô nào đổi.
| Chỗ | Việc | Ai |
| --- | --- | --- |
| `ho-hap/03-tho-khi-chay-nhay.md:466,469,473` ("bar", "bar chart") | Khối vocab `bare` mới (`04:568`) có gốc từ `bar`; máy `group` coi "bar" ở bài 03 #3 là từ mới của nhóm. #3 bài 03 đã vượt sẵn (7); không phải vi phạm mới ở mốc mặc định, chỉ nhích ở số `group`. Nếu pm không muốn: R đổi từ vựng thứ tư 04 sang từ khác (`wild` đã trong `non-concept-words`) hoặc thêm `bar` vào `tools/content-cli/data/non-concept-words-en.txt` (dev làm nếu pm chọn). | pm quyết; R hoặc dev |
Bốn bài chạm trần (02, 03, 06 = 3; 01 = 3): vòng sửa sau **không thêm** từ in đậm, nhãn hay từ vựng mới.

**3. `validate --min-app-version 0.4.0 --key-points`** (chủ đề + `vong-doi-va-sinh-san/08` + `trai-dat-dang-nong-len/08` + `anh-sang-bong-va-cau-vong`; 20 file): **0 lỗi, 25 cảnh báo** (HEAD chủ đề 21). Toàn kho: 0 lỗi, 572 cảnh báo (trước lô 11: 584 sau lô 10; HEAD lô này 21 ở chủ đề). `rubric_axis_question` hết (6 → 0), `rubric_term_ceiling` hết (3 → 0), `arrange_label_long` hết (1 → 0), `rubric_lead_sentence` 4 → **2**. 0 `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `alt_words_en`, `md_bad_value`, `md_ref_unknown`, `key_point_picture`.
| Dòng | Mã | Nội dung | Ai |
| --- | --- | --- | --- |
| `02:133` | rubric_lead_sentence | `explore_hunt`: "A lynx hunts hares for food. It is a predator, and they are prey." (còn thuật ngữ mới predator, prey, hare và dạng định nghĩa "is a predator…") | Q: sửa chữ ô đầu (ví dụ tả cái lynx đi săn rồi đặt tên ở ví dụ), hoặc dòng `>` miễn `K1`/`K3` có lý do để pm nhận; sửa chữ thì chạy lại `--key-points` (ý 1 nay 6 vs 3) |
| `03:132` | rubric_lead_sentence | `explore_species`: "All sea otters are one kind of animal. That kind is a species." (thuật ngữ mới species + dạng định nghĩa) | Q: như trên; ý 1 nay 5 vs 2 |
| `01:34`–`06:35` | md_needs_check | 7 dòng `[CẦN KIỂM]` mỗi bài như số trước: 01 8, 02 7, 03 8, 04 9, 05 **11** (số trước 10; +1 do R thêm khỉ đột núi / cá voi), 06 7, `_topic` 9 → tổng 6 bài **50** (HEAD 49) | không chặn; người duyệt chuyên môn |
`rubric: miễn 1 chỗ bằng dòng ">"` là của Scientist `trai-dat-dang-nong-len/08`, không của chủ đề này. Hai `image_reuse_target_missing` còn trong kho nằm ở `song-ho-va-vong-tuan-hoan-nuoc/01:410` và `/06:330` (đích `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `q2_cloud`), **ngoài chủ đề này**, có từ trước (không phải do lô 11; designer lô 3 hay pm xử).

**4. Câu EN > 10 từ, ví dụ > 8 từ, fact, ký tự ô Học** (đo `measure.py` trên md, gồm `alt`, hint, feedback, explanation, nhãn, từ vựng)
- Câu EN > 10 từ: **0** (HEAD 0). Ví dụ > 8 từ: **0** (HEAD 7, R và Q đã rút hết `04:180`, `05:140/142/196/198`, `06:160/194`).
- `fact.en` (30 câu, mọi ô Học + thẻ): **0 chữ số**, mọi câu ≤ **10 từ** (dài nhất 10 từ: 01 `:219`, 02 `:154`, 03 `:609`, 04 `:135`, `:192`, `:591`, 05 `:174`, `:619`, 06 `:153`, `:191`; không câu nào 11). Chữ "many", "few", "very" ở fact đều là lượng mơ hồ, không số đo: 01 `:162`, 03 `:134` `:153`, 04 `:135` `:192`, 05 `:174`, 06 `:153`. Hết `eight years` (05), `dozens` (02), `thickest` (03), `whole`, `most` ở fact.
- Ô Học dài nhất (ký tự EN / VI; trần 235): 01 60 / 63 · 02 65 / **73** (`fact.vi` `:136`) · 03 62 / 66 · 04 61 / 66 · 05 60 / 58 · 06 65 / 71. Không ô nào gần trần. Nhãn thẻ Chơi VI ≤ 21: 0 vi phạm (`arrange_label_long` hết).
- `version` (so `git show HEAD:<file>`): đổi đúng 6 khối, mỗi khối HEAD + 1: **01 q2 · 02 q3, q6 · 03 q1, q3 · 06 q1** (1 → 2); 04, 05 và `anh-sang-bong-va-cau-vong/01` không đổi version. **0 khối vượt HEAD + 1**, 0 khối mất.
- **Chữ cấm** (bảng `_topic.md` + phần Q thêm, grep chữ bé đọc, nghe, `alt`; trừ `>`, `image.brief`, `note`, Ghi chú): **0**. `hunt`/`săn`: chỉ còn thẻ `arrange_hunters` (con săn mồi) `06:251,270,274`; hết "stopped hunting" và "hunts there". Chủ đề nói "We can…" / "Em có thể…" **một chỗ**: `06:201–202` (ví dụ 3 `explore_return`), đúng quyết định pm. "our" ở `06:521`, `:527` ("our game") giữ như số trước.
- Nợ `anh-sang-bong-va-cau-vong/01`: `:33` và `:223`, VI "mọi vật" → "các vật", EN giữ; `git diff` chỉ hai dòng đó; `:29`, `:165`, `:332` giữ theo phiên chính. Version không đổi. → **A3: sinh lại clip VI cho hai câu này** (và `01:33` là ý chính 3.vi).

**5. Ghép ý chính (`--key-points` và `kp.mjs` + `reference-engine.mjs`: khớp nhau 6/6, 0 `key_point_picture`, không hoà)**
| Bài | ô ghép | điểm ô chọn − ô kế (gap) | HEAD | `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift`) |
| --- | --- | --- | --- | --- |
| 01 | [2,3,4] | 6-2 · 4-1 · 6-2 (4, 3, 4) | [2,3,4] | **giữ nguyên dòng `:797`** |
| 02 | [1,2,3] | 6-3 · 6-3 · 6-2 (3, 3, 4) | [1,2,3] | không có dòng (mặc định): **không thêm** |
| 03 | [1,3,4] | 5-2 · 6-2 · 4-2 (3, 4, 2) | [1,3,4] | **giữ nguyên dòng `:795`** |
| 04 | [1,2,3] | 6-1 · 6-0 · 6-1 (5, 6, 5) | [1,2,3] | không có dòng (mặc định): **không thêm** |
| 05 | [1,2,4] | 4-1 · 6-0 · 4-1 (3, 6, 3) | [1,2,4] | **giữ nguyên dòng `:796`** |
| 06 | [1,2,4] | 3-1 · 7-2 · 5-0 (**2**, 5, 5) | [1,2,4] | **giữ nguyên dòng `:794`** |
→ **ios-dev: không thêm, sửa, xoá dòng nào trong `KeyPointPicturesTests.table` cho #14.** Chỗ Q hỏi: 02 ý 1 nay gap 3 (trước 2: ổn), 02 ý 3 và 04 ý 1 rộng hơn; **03 ý 3 vẫn gap 2** (ô 4 "Coming back" 4 vs ô 2 là 2) và **06 ý 1 gap 2** (ô 1 "Safe places" 3 từ chung: keep, wild, safe; trước 5 vì câu cũ chứa "nature reserve" · "habitat"). Cả hai chưa hoà; R đổi chữ ý 1 hay ô đầu 06 thì chạy lại, giữ ≥ 2 từ chung cách biệt.

**6. Khoá ảnh và `reuse`/`recall_from`** (`images check`: 0 file lỗi · lệch khung 0 · `image_small` 0 · `image_reused` 0; `image_reuse_target_missing` ở chủ đề này và hai bài Scientist trỏ vào = **0**; so `keys.ts`/`reuse.ts` giữa md và JSON chọn ảnh)
- Khoá mới/gỡ của Q khớp đúng dự đoán: md đã đổi, **JSON chọn ảnh chưa** (việc designer, 5 mục dưới). Sau sửa của dev, `04` hết lệch (0 thiếu, 0 mồ côi); `02`, `05`, `06`: 0 thiếu, 0 mồ côi.
| `file:dòng` md | Lệch với JSON `content/images/discoverer/bao-ve-thien-nhien/…` | Việc (con trỏ, không ảnh mới) | Ai |
| --- | --- | --- | --- |
| `01:426` bank `q2_chain` | **thiếu** `q2.q2_chain`; còn mồ côi `q2.q2_predator` (`luoi-thuc-an.json`: → `tray.tray_wolf` của `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`) | gỡ `q2.q2_predator`, thêm `q2.q2_chain` → `same_as learn.explore.explore_recall` (cùng file) | designer |
| `01:347` hình ẩn q1 (brief `q1_sunflower`) | `q1` đang `same_as learn.explore.explore_recall` | đổi `q1` → `same_as q1.q1_sunflower`; xong thì `explore_recall` còn ba chỗ (ô Học, hình q5, `q2_chain`) | designer |
| `03:423` option `q3_more` | **thiếu** `q3.q3_more`; còn mồ côi `q3.q3_moon` (`khi-mot-loai-bien-mat.json`: → `q1.q1_moon` của `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`) | gỡ `q3.q3_moon`, thêm `q3.q3_more` → `same_as tray.tray_makes`, `lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay` (khoá `tray.tray_makes` có ở `:97` của file đó, là ảnh riêng của nhóm Chơi, đúng) | designer |
| `02` hình ẩn q3 (brief `arrange_many_hares`) | `q3` đang `same_as learn.explore.explore_recall` (lesson `luoi-thuc-an`) | đổi `q3` → `same_as arrange.arrange_many_hares` (cùng bài, bỏ `lesson`) | designer |
| `02` hình ẩn q6 (brief `explore_hunt`) | `q6` đang `same_as q6` (lesson `luoi-thuc-an`, cáo đỏ) | đổi `q6` → `same_as learn.explore.explore_hunt` (cùng bài, bỏ `lesson`) | designer |
- Số chỗ dùng sau khi sửa (trần 3): `explore_recall` 3 (ô Học 01, hình q5, `q2_chain`); `explore_hunt` 3 (ô Học `02:129`, `02:323`, hình q6 `02:517`); `arrange_many_hares` 3; `tray_makes` thêm một chỗ ở 03 (dev chưa đếm chủ đề `cay-song-the-nao`; `reuse` mới ở bài khác, designer kiểm trần).
- Ảnh vì đổi chữ: `alt` "kelp" → "seaweed" ở `explore_producers` (01 ba chỗ, 02 `q1_producer`, 03 `q5`): `alt` chỉ nằm ở md; JSON chọn ảnh không lưu `alt`. Không việc.
- **`reuse` còn ghi chú từ trước (đối chiếu HEAD: giống hệt, không do lô 11):** `OWN-vs-REUSE` 02 `w1_lily/caterpillar/heron`, `q2_giraffe`, `q3_grass`; 03 `w1_hare/wolf/ladybird`, `q1_kind`; 04 `w2_wetland/glacier`, `q2_food`, `q2_rain`; 05 `q1_fly`; 06 `native`; `TOKEN-DIFF` 03 `q2_swim`, 05 `w2` (brief → `explore_turtle` của `ca-voi-va-rua-bien-di-xa`, JSON → `tray.tray_turtle` của `ho-hap/moi-loai-tho-mot-kieu`). Ảnh vẫn đúng chủ thể (không lỗi build); designer xét nếu muốn brief khớp JSON. Không bắt buộc.
- Hai bài Scientist trỏ vào: **`explore_plant` của 06 còn** (`06:147`; `giu-thien-nhien.json` 3 chỗ, `rung-va-bien-giu-carbon.json` 1); ý "rừng mọc lại" còn (`06:151` "Planting native trees helps a forest grow back"). **`vong-doi-va-sinh-san/08:97`** → 05: ô `explore_few` `05:133` "A species is in danger when very few are left." còn; `endangered` còn (`05:377`). Không đổi.
- `recall_from` trong chủ đề (w1): 02 → 01, 03 → 02, 04 → 03, 05 → 04, 06 → 05 còn trỏ bài trước; 04 w1 "Sea otters eat kelp." Sai khớp bài 03 (`03:148`, `:151` kelp, nhím biển). 0 `md_ref_unknown`.

**7. Việc theo người**
| Người | Việc |
| --- | --- |
| Q | `02:133` và `03:132` `rubric_lead_sentence` (sửa chữ hoặc dòng `>` miễn có lý do); ghi nhận 02, 03, 06, 01 ở trần K14 = 3 |
| R | (tuỳ chọn) `04:618` ghi chú còn `shelter`; ý 1 bài 06 (`06:28`, ô đầu `06:132`) gap 2, đổi chữ thì chạy lại `--key-points`; nếu pm không nhận `bar` ở #3 thì đổi từ vựng 04 thứ tư |
| designer | 5 con trỏ JSON ảnh ở mục 6 (01 `q2_chain`, `q1`; 03 `q3_more`; 02 `q3`, `q6`); kiểm trần ba chỗ của `tray_makes`, `explore_hunt`, `explore_recall` |
| ios-dev | **không** đổi `KeyPointPicturesTests.table`; đổi đáp án 06 q1 (Đúng → Sai), 03 q1 ("all the sea otters"), nhãn thẻ Chơi EN 02 (ba thẻ), khoá thẻ sai 01 q2 `q2_predator` → `q2_chain`, 03 q3 `q3_moon` → `q3_more` nếu test dò chữ/khoá (`QuizWaveOneTests`, `SK098NatureUITests`) |
| pm | quyết `bar` ở #3 `ho-hap/03` (mục 2); nhận 02, 03 `rubric_lead_sentence` bằng sửa chữ hay miễn |
| dev A3 (trước TTS) | sinh lại clip VI: `anh-sang-bong-va-cau-vong/01:33` + `:223`, mọi khối đổi chữ của 6 bài; id mới `bare` `ce9cd1e5…`; build lại cả kho; `terms` sau khi Q sửa 02, 03 |

**File dev đã sửa:** `content/discoverer/bao-ve-thien-nhien/04-con-nguoi-thay-doi-noi-song.md` (`id:` khối `bare`, cơ khí do `ids`), `content/images/discoverer/bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song.json` (`vocab.shelter` → `vocab.bare`). Không migration, không đổi schema, không đụng `apps/ios`.

### phiên chính sau dev pha A (10/12)
- **`bare` làm `--unbold group` đếm thêm `bar` ở `ho-hap/03` (7 → 8):** nhận, không đổi gì. Bài đó ngoài lô, đã vượt trần sẵn, chế độ mặc định không đổi, số bài vượt toàn kho không tăng (30). Không thêm `bar` vào `non-concept-words-en.txt` vì "bar" có thể là từ khái niệm ở chỗ khác (thanh nam châm). Ghi nợ cho bước soi lại sau giai đoạn 2.
- 2 `rubric_lead_sentence` (`02:133`, `03:132`) gộp vào vòng 2 của Q cùng kết quả tester vòng 1.
- `04:618` ghi chú còn `shelter`: R dọn ở vòng 2.
- Kế: tester rubric vòng 1 + designer (5 con trỏ JSON dev liệt kê) song song.

### designer (10/12)
Chỉ chuyển con trỏ trong `content/images/discoverer/bao-ve-thien-nhien/`; không ảnh mới, không tải, không tts/build, không đụng md.
- `luoi-thuc-an.json`: gỡ `q2.q2_predator`, thêm `q2.q2_chain` → `same_as learn.explore.explore_recall`; `q1` → `same_as q1.q1_sunflower` (ảnh hướng dương đã có ở `q1.q1_sunflower`). `explore_recall` nay 3 chỗ (ô Học, q5, `q2_chain`).
- `khi-mot-loai-bien-mat.json`: gỡ `q3.q3_moon`, thêm `q3.q3_more` → `tray.tray_makes`, `lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay` (khoá có trong file đích).
- `san-moi-va-can-bang-tu-nhien.json`: `q3` → `same_as arrange.arrange_many_hares`; `q6` → `same_as learn.explore.explore_hunt` (cùng bài, bỏ `lesson`).
- Kiểm: `images check` 0 lỗi, lệch khung 0, image_small 0, image_reused 0; `validate --min-app-version 0.4.0`: 0 lỗi, 9 cảnh báo (đều `md_needs_check`/cũ), 0 `image_reuse_target_missing` ở chủ đề.
- "kelp" → "seaweed": ảnh `explore_producers` (rừng tảo bẹ dưới nước) vẫn đúng chủ thể, tảo bẹ là rong biển; không đổi ảnh, 01 ba chỗ, 02 `q1_producer`, 03 q5 đều hợp.
- `arrange_bare` ba chỗ = trần, không thêm chỗ nào nữa.
- `explore_few` (05): brief vẫn là đười ươi mẹ ôm con; khỉ đột núi chỉ nằm ở ví dụ chữ (`05:143`), không ở brief/alt. Ảnh hiện tại (Baby Orangutan, Ellen Munro, CC BY 2.0) vẫn hợp, không cần ảnh khỉ đột. Nếu R muốn đổi brief sang khỉ đột thì ghi lại, designer chọn ảnh mới.
- Nợ nhẹ chưa làm (không bắt buộc): `reuse` OWN-vs-REUSE/TOKEN-DIFF cũ.

### tester rubric vòng 1 (10/12)
(tester; chỉ đọc. Đọc đủ cả 6 bài + `_topic.md`, so `git diff HEAD`. Tự chạy lại `content-cli terms` và `validate --min-app-version 0.4.0 --key-points` trên chủ đề: khớp dev pha A (K14 3·3·3·3·2·3, 0 bài vượt trần; 0 lỗi, 9 cảnh báo = 7 `md_needs_check` + 2 `rubric_lead_sentence` 02:133, 03:132). Grep chữ bé đọc dựng bằng script lọc (bỏ dòng `>`, `image.brief`, `note`, Ghi chú; giữ `alt`): `/private/tmp/claude-501/s/235946646309/scratchpad/T11/kid.txt` (1916 dòng). Dòng = số dòng file hiện tại. Không `tts`, `build`, simulator, không mở nguồn web `[CẦN KIỂM]` (ghi "chưa kiểm"). Ô: Đ = đạt · T-nhẹ = nên sửa, không chặn · **T-NẶNG** = chặn; mã trong ngoặc trỏ bảng lỗi bên dưới.)

**Lưới K1–K16**
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 (sửa tại chỗ) | Đ | T-nhẹ (O1, O5) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T-nhẹ (O2, O4) | Đ | T-nhẹ (O2, O3) | Đ | Đ (3) | Đ | Đ |
| 02 (viết lại chữ) | **T-NẶNG (N5)** | T-nhẹ (O5) | Đ | T-nhẹ (O33) | Đ | Đ | Đ | T-nhẹ (O6) | T-nhẹ (O6) | T-nhẹ (O7) | T-nhẹ (O30, O31) | T-nhẹ (O7) | T-nhẹ (O32) | Đ (3) | Đ | Đ |
| 03 (viết lại chữ) | **T-NẶNG (N5)** | T-nhẹ (O5) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T-nhẹ (O10, O13) | T-nhẹ (O30) | T-nhẹ (O11) | Đ | Đ (3) | Đ | Đ |
| 04 | Đ | Đ | Đ | T-nhẹ (O33) | **T-NẶNG (N1)** | Đ | Đ | T-nhẹ (O14) | Đ | **T-NẶNG (N4)** | T-nhẹ (O30) | T-nhẹ (O16) | Đ | Đ (3) | Đ | Đ |
| 05 | T-nhẹ (O36) | T-nhẹ (O5) | Đ | Đ | **T-NẶNG (N2)** | Đ | T-nhẹ (O22) | Đ | T-nhẹ (O23) | **T-NẶNG (N4)** | T-nhẹ (O20, O30) | T-nhẹ (O19) | T-nhẹ (O32) | Đ (2) | T-nhẹ (O23) | Đ |
| 06 (capstone) | Đ | Đ | T-nhẹ (O29) | Đ | **T-NẶNG (N3)** | Đ | T-nhẹ (O25) | T-nhẹ (O14) | Đ | **T-NẶNG (N4)** | T-nhẹ (O30, O31) | T-nhẹ (O24) | T-nhẹ (O32) | Đ (3) | Đ | Đ |

**Kết luận: KHÔNG ĐẠT vòng 1.** Không bài nào "dựng lại" (đúng quyết định pm). 01 không có ô T-NẶNG. 8 ô T-NẶNG ở 5 bài, thuộc 3 nhóm lỗi, đều sửa được bằng chữ ngắn, không đổi thứ tự ô: (1) K5 ở 04, 05, 06: ô Học không có câu hỏi dẫn nào (bài học SK-159 N1); (2) K10 ở 04, 05, 06: thiếu dòng `> dựa trên ô <nhãn>`; (3) K1 ở 02, 03: hai cảnh báo `rubric_lead_sentence` còn đỏ (pm đã giao Q vòng 2). Không sai sự thật nặng, không vi phạm nhạy cảm/G3, không chữ cấm, không "We can" ngoài chỗ cho phép. Nợ #12 đạt.

**Lỗi nặng**
| # | file:dòng · trích | Lý do | Đề xuất | Người |
| --- | --- | --- | --- | --- |
| N1 | `04:129–203` (cả `## Học`): grep `?` = 0; không mạch kể một vật qua thời gian; dòng tự chấm `04:34` ghi K5 đạt chỉ nhờ ô cuối | K5 + luật soạn "≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc có mạch kể". 01, 02, 03 có (`01:225`, `02:141`, `03:163`), 04–06 không | `04:141–142` ví dụ 1 ô Habitats đổi thành câu hỏi "where do orangutans live? in a rainforest" (7 từ) · "đười ươi sống ở đâu? trong rừng mưa"; chữ "habitat" đã có ở ví dụ 2 (`04:143`). Sửa `04:34`. `version` giữ | R |
| N2 | `05:129–205`: grep `?` = 0; `05:35` ghi K5 đạt | như N1 | `05:141–142` ví dụ 1 ô Very few left: "how many orangutans are left? only a few" (7) · "còn bao nhiêu đười ươi? chỉ còn ít". Sửa `05:35`. Cũng gỡ O36 | R |
| N3 | `06:113–203`: grep `?` = 0; `06:34` ghi K5 đạt. Thêm: ô cuối `06:185–202` chưa trả lời "bằng việc mọi người làm" như Quyết định pm 10/12 (`06:189` kết quả "habitats return", ví dụ 1 `06:197` ruộng cũ tự thành rừng, chỉ có `06:201` mời) | K5; Quyết định pm "ô cuối bài 06 trả lời bằng việc mọi người làm" | Ô Planting `06:159–160` ví dụ 1 thành câu hỏi "which trees grew here long ago? native trees" (8) · "cây nào vốn mọc ở đây từ lâu? cây bản địa" (cũng sửa O29). Ô Life returns `06:197`: "people let old farms grow into forest again" (8) · "người ta để ruộng cũ mọc lại thành rừng" (nếu R muốn giữ Costa Rica thì đặt ở ví dụ 2). Sửa `06:34` | R |
| N4 | `04` 0/8 khối, `05` 0/8, `06` 1/8 (chỉ q1 `06:332`) có dòng `> dựa trên ô <nhãn>` (grep: 01, 02, 03 mỗi bài 6/6). `06:455` còn gọi "ô Kẻ mang hạt" (nhãn cũ) | K10 "đạt khi mỗi câu có dòng `>` dựa trên ô" + Luật soạn "Bài học D1–D10: mỗi câu có dòng" (lỗi hình thức, không đổi chữ bé đọc, nhưng K10 là tiêu chí nặng). Khi thêm, R tự soát luôn 4 chỗ lệch ô Học đã thấy: `04:491` q5 (rễ giữ đất, bóng mát: chỉ có ở feedback q3 `04:432`), `05:439`, `:458` q3 (bãi biển rùa, hoa dại: ô Học không nói), `05:468` q4 (vượn mới), `06:483` q5 (cá tăng trong khu bảo tồn biển: ô chỉ có fact "reserves under the sea") | thêm 17 dòng (04 q1–q6, 05 q1–q6, 06 q2–q6); chỗ nào ô Học không nói thì thêm một ví dụ vào ô hoặc ghi rõ "DOK 2 áp quy luật cho vật mới" (tiền lệ SK-159 chấp nhận) | R |
| N5 | `02:133–134` (ô đầu) + `02:27–28` (ý 1) và `03:132–133` + `03:27–28`: máy còn báo `rubric_lead_sentence` (K1, K3). Q đã đưa tả-trước-tên-sau nhưng ô đầu vẫn chứa thuật ngữ mới và dạng "It is a predator, and they are prey." / "That kind is a species." (K1 "Ô đầu nhắc lại, câu chính không chứa thuật ngữ mới") | pm đã gộp vào vòng 2 của Q; xếp nặng vì K1 nặng | Cách sạch nhất: câu chính ô đầu chỉ tả, tên chuyển xuống ví dụ 1. 02: câu chính "A lynx hunts hares for food." · ví dụ 1 "the hunter is a predator, the hunted is prey" (8) · "con đi săn là con săn mồi, con bị săn là con mồi"; ý 1 = đúng câu đó (xong K8 O6 luôn). 03: câu chính "All sea otters are one kind of animal." · ví dụ 1 "that kind is a species" (6) · "kiểu đó là một loài"; ý 1 = câu đó. Chạy lại `--key-points` (02 ý 1 nay 6-3, 03 ý 1 5-2). Hoặc dòng `> K1:` miễn có lý do để pm nhận | Q |

**Lỗi nhẹ nên sửa vòng 2**
| # | file:dòng · trích | K | Đề xuất | Người |
| --- | --- | --- | --- | --- |
| O1 | `01:219` "In the Antarctic, whales, seals and penguins all eat krill." (VI `:220` "đều ăn") | K2 · sự thật | "all" + "whales" quá rộng (không phải loài cá voi nào cũng ăn krill). "…some whales, seals and penguins eat krill." (10 từ) · "Ở Nam Cực, có cá voi, hải cẩu và chim cánh cụt ăn tôm krill." Đã có `[CẦN KIỂM]` `:221` | Q |
| O2 | `01:350` q1 hint "Think of what needs only sunlight, water and air." (cùng chữ ở `02:55` w2) | K10, K12 | "water and air" không nằm ở ô Học bài này (là bài *Cây sống*), và hint chép định nghĩa sinh vật sản xuất. "Think of grass in the sun." · "Em nghĩ tới cỏ dưới nắng." | Q |
| O3 | `01:545` q5 hint "Think of all the animals that hunt rabbits." | K12 | "all" gợi sẵn đáp án Đúng. "Think of who comes near a rabbit." (8) · "Em nghĩ xem ai đến gần con thỏ." (khớp ví dụ `01:225`) | Q |
| O4 | `01:513–532` q4 ngựa vằn, sư tử không có ở ô Học | K10 | chấp nhận (DOK 2 áp chuỗi, tiền lệ SK-159); nếu thêm: ví dụ ô Consumers `01:208` "a heron eats fish" → "a lion eats zebras" | Q (tuỳ) |
| O5 | K2 fact lệch ý ô: `01:181` (rong biển cao ngang cây), `01:200` (lưỡi hươu), `02:135` (chân linh miêu), `02:154` (thỏ đổi màu lông), `03:134` (lông rái cá), `05:155` (tê tê liếm kiến); `05:165–166` ví dụ 3 "koalas lose their gum trees" nằm ở ô "Caught or picked" | K2 | góp ý (tiền lệ SK-159 K2); fact "gây bất ngờ" theo SK-076 nên giữ được, riêng `05:165` ví dụ 3 (koala mất cây) là ý "mất nơi sống", lạc ô "bị bắt, bị hái": R đổi sang ví dụ đúng ô hoặc bỏ (ô còn 2 ví dụ vẫn đủ) | Q / R (tuỳ) |
| O6 | `02:27` ý 1 hai thuật ngữ mới (predator, prey) trong một ý | K8, K9 | biên (che hai từ đi câu vẫn nghĩa). Hết khi làm N5 | Q |
| O7 | `02:396–397` q3 hint "what lots of hungry hares eat" chỉ thẳng "cỏ"; `02:391` "Pick all" nhưng một đáp án đúng; `02:410–412` ảnh `q3_bare` "rabbit holes" (hang là của thỏ rừng châu Âu, thỏ tuyết trong rừng thông không đào hang, và cảnh Chơi gặm cành non không phải cỏ) trong câu hỏi về thỏ tuyết và linh miêu | K12, K11, đúng loài | hint: "Think about what happens to the plants." (7) · "Em nghĩ xem cây cỏ sẽ ra sao."; đề `:389–390` nói "plants" thay "grass" cho khớp ô Học `02:171`; ảnh: designer cân nhắc ảnh đất gặm trụi không hang | Q + designer |
| O8 | `02:181–184` ví dụ 2, 3 ô Balance "elk stopped eating too many young trees", "trees grew, and birds and beavers returned" nói như chuyện đã chắc; fact `:173` đã nói "helped" | sự thật (`[CẦN KIỂM]` có `:175`) | giới khoa học còn bàn (hải ly, hạn hán, số nai giảm vì nguyên nhân khác). "elk ate fewer young trees" (6) · "nai ăn ít cây non hơn"; ví dụ 3 bỏ "beavers", "in some places willows grew back" · "ở một số nơi, cây liễu mọc lại". q5 (`02:481` "can eat too many") giữ | Q |
| O9 | q3 (`02:389–401`) và q6 (`02:509–525`) cùng ý "không có linh miêu thì thỏ ăn quá nhiều cỏ" | K10, DOK | q6 thành câu nhớ lại điều q3 vừa giải thích. Góp ý: q6 giữ (Na đúng là thiết kế), chấp nhận | — |
| O10 | `03:360–361` q2 explanation "When none are left anywhere, a species disappears." (VI "ở đâu cả") | K10 · nhất quán | mâu thuẫn ô Coming back (`03:189–201` rái cá quay về một vùng biển). "When none are left in a place, …" · "Khi không còn con nào ở một nơi, …"; câu `03:355` "if none are left" giữ | Q |
| O11 | `03:308` q1 hint "Think of one kind of animal, all together." chép lại câu chính, và loại hai lựa chọn không phải con vật | K12 (SK-047) | "Think of all the lions in the world." (7) · "Em nghĩ tới tất cả sư tử trên thế giới." (khớp ví dụ `03:140`) | Q |
| O12 | `03:228–229` Chơi `done` "Losing one species changed many others." và q6 `03:543` kết bằng mất mát (ô Học cuối `03:185` thì hy vọng) | giọng | "Great! One species changes many. Its return helps them recover." (5 + 6 từ) · "Tuyệt! Một loài làm nhiều loài đổi. Khi nó về, các loài khác hồi phục." | Q |
| O13 | `03:398–413` q3: ong, quả, chim trảu không có ở ô Học (ong ở w2); VI "chim trảu" `03:410`, `:444` còn cờ ASR `cho-duy.md` mục 8 ("chẩu") | K10 (DOK 2, chấp nhận), ASR | đổi nhãn VI "chim ăn ong" (EN giữ "bee-eaters") | Q (tuỳ) |
| O14 | `04:27` ý 1 "A habitat gives…", `06:27` "A nature reserve keeps wild habitats safe." mở bằng thuật ngữ rồi mới tả | K8 | biên (che thuật ngữ vẫn còn nghĩa). Nếu sửa: 04 ý 1 = câu ô đầu + "That is a habitat." (10 + 4 từ; nguyên câu ô `04:133`); 06 ý 1 = "People keep wild places safe for animals and plants. That is a nature reserve." (10 + 5) | R (tuỳ) |
| O15 | `04:453` q4 "Rivers carry rubbish all the way to the sea." và `04:179` "rubbish in rivers flows to the sea" (q6 `04:525` thì "often") | sự thật · nhất quán | rác cũng kẹt ở bờ, hồ, đập. "…carry rubbish on, often to the sea." · "…mang rác đi tiếp, thường ra tới biển."; ví dụ `04:179` thêm "often" | R |
| O16 | `04:395` q3 hint "Which ones would make the water dirty?" gần như chép đề; `04:491` q5 hint "What do tree roots and shade do for a river?" | K12 | q3: "Think of clear water and muddy water." (7) · "Em nghĩ tới nước trong và nước đục."; q5: "Think of a shady river bank." · "Em nghĩ tới bờ sông có bóng cây." | R |
| O18 | giọng nhẹ, dự báo: `05:330` explanation "Then it could disappear.", `:326` hint "…what could make a species disappear", `:305` feedback "What happens to the wild ones?" (VI "Lan mọc hoang sẽ ra sao?") | giọng (ticket "0 dự báo") | `05:330` "The answer is when very few are left."; hint "Think about how many are left." · "Em nghĩ xem còn lại bao nhiêu."; `05:304` "People love its flowers. Are there many wild ones?" · "…Còn nhiều cây mọc hoang không?" | R |
| O19 | `05:520` q5 hint "Remember the giant pandas that came back." gợi sẵn Đúng; prompt `05:514` "Protecting whales helped many whales come back." và `:522` "…are now common in many seas" nói chung cho mọi loài cá voi (cá voi xanh, cá voi right Bắc Đại Tây Dương vẫn gặp nguy hiểm) | K12, sự thật | prompt "Protecting humpback whales helped them come back." (7); explanation "Many humpback whales are back." ; hint "Think of what helped the pandas." · "Em nghĩ xem điều gì đã giúp gấu trúc." (`[CẦN KIỂM]` có `:529`) | R |
| O20 | `05:468–469` q4 đề đã nói nguyên nhân "where forests were cut" nên đáp án hiển nhiên; lựa chọn "The sea got too salty" `:503` vô lý | K11 | đề "Few gibbons live where trees are gone. Why?" ; góp ý | R (tuỳ) |
| O21 | `05:439` "A quiet beach for turtle nests", `:458` "Letting wild flowers grow" không có ở ô Học bài này | K10 | gộp N4 | R |
| O22 | `05:228` messages.start EN "Was its home taken, or was it taken?" đọc khó hiểu (VI `:229` rõ hơn nhưng "nơi sống bị mất") | K7 | "Did it lose its home, or was it taken?" (9) · "Nó mất nơi sống, hay chính nó bị bắt, bị hái?" | R |
| O23 | `05:153` câu chính ô 2 và ý 2 `05:30` hai sự kiện (mất nơi sống; bị bắt hay hái) | K15, K9 | chấp nhận (mỗi câu ≤ 10 từ, cùng một câu hỏi "vì sao"); ghi nhận | — |
| O24 | `06:347` q2 hint "Which word means putting trees back in the ground?" là định nghĩa của đáp án "replant" | K12 (SK-047) | "Think of what people do on a bare hill." (9) · "Em nghĩ tới việc người ta làm trên đồi trọc." | R |
| O25 | `06:375` VI "Ánh sáng hắt lại từ **mọi** vật" (EN "Light bounces off things"): cùng lỗi "mọi vật" của nợ #12 nhưng ngoài hai dòng đã sửa; thêm lựa chọn `q2_bounce` lấp chỗ (`06:371–378`, "People do not bounce trees") | K7, K11 | "…từ các vật…" (giữ EN); đổi lựa chọn → để lô sau (kéo ảnh, version) | R |
| O26 | `06:142–143` ví dụ 2 "no one cuts trees or catches animals there" và q1 `06:318` nói tuyệt đối; khu bảo tồn thật có loại cho khai thác có kiểm soát (IUCN loại IV–VI) | sự thật nhẹ | thêm `> [CẦN KIỂM]` (IUCN, "Protected area categories"); hoặc "people do not cut trees or catch animals there" · "người ta không chặt cây hay bắt con vật ở đó" (câu q1 vẫn Sai) | R |
| O27 | `06:455` ghi chú "ô Kẻ mang hạt"; `04:618` ghi chú còn `shelter` (pm đã giao R) | ghi chú | dọn | R |
| O28 | **`_topic.md` còn cũ** (phần chung, Q): `:326` bảng Đúng/Sai bài 6 q1 vẫn "A nature reserve keeps wild places safe." · Đúng (nay "People cut down the forest in a nature reserve." · **Sai**); `:330` "mười bốn Đúng, sáu Sai" → **mười ba Đúng, bảy Sai**; `:338` "rabbits… foxes" → "hares… lynx"; `:339` "sai: Mặt Trăng" → "More fruits grow"; `:342` "Which trees should people plant?" → "…help it grow back best?"; `:196` hàng bài 4 "· shelter" → "· bare"; `:302` "ôn Discoverer #11" nên "ôn #13" cho khớp w1 `01:50` | nhất quán | sửa 6 dòng | Q (+ R cho `:326`, `:342`, `:196`) |
| O29 | `06:151` câu chính ô Planting "Planting native trees helps…" dùng "native" trước khi tả (ví dụ 1 `:159` mới nói nghĩa) | K3 | biên (câu vẫn hiểu khi che "native"). Hết khi làm N3 | R |
| O30 | K11 lựa chọn lấp chỗ (câu điền từ): `03:383–391` (swim, grow), `04:328` (rock), `05:391–407` (tiny, frozen), `05:499` (sea too salty), `06:362–378` (melt, bounce), `01:410` (producer/consumer/food chain tạm ổn) | K11 | góp ý, đổi kéo ảnh và `version`: để lô sau (tiền lệ SK-159) | — |
| O31 | multi_choice một đáp án đúng nhưng đề "Pick all the right answers": `02:391`, `06:387` | K11 | theo thiết kế SK-047 (`_topic.md` bảng multi_choice); góp ý: đổi `instruction` ở hai câu này thành "Pick the right answer" nếu app cho phép | Q, R (tuỳ) |
| O32 | explanation chỉ nhắc lại ý, không có vì/nên: `02:348` q2, `02:489` q5, `02:522` q6, `05:522` q5, `05:554` q6, `06:326` q1, `06:349` q2 | K13 | góp ý; ví dụ `06:349` → "Replanting gives the forest new trees to grow." | Q, R (tuỳ) |
| O33 | K4: ý "cân bằng", vòng lên xuống (02) và "rác trôi tới biển", "nước bẩn làm cá khó thở" (`04:179–184`) không có so sánh đời thường | K4 | góp ý; nếu thêm: 02 ví dụ "like a seesaw" (cần `[CẦN KIỂM]`), 04 "like a stuffy room" | Q, R (tuỳ) |
| O36 | `05:133` câu chính ô đầu "A species is in danger when very few are left." dạng định nghĩa (từ thường, máy không báo) | K1 | giữ ý vì Scientist `vong-doi-va-sinh-san/08:97` hỏi lại; câu hỏi dẫn ở N2 đủ làm ô đầu bớt khô | R |

**Giọng (không doạ, không đổ lỗi, không giao việc): bằng chứng theo yêu cầu ticket**
- **Bảng ô hy vọng** (3 bài mất mát, 3 bài còn lại để so):
| Bài | Ô hy vọng | Chữ ô cuối (EN) | Còn kết bằng mất mát? |
| --- | --- | --- | --- |
| 03 | `explore_return` `03:185–202` (cuối `## Học`) | "When a species returns, others can recover too." · "Where sea otters came back, kelp forests grew again." · ví dụ "otters swim back to the coast / they eat the urchins / kelp and fish come back" | ô Học: không. Chơi `done` `03:228` và q6 `03:543` kết bằng "changed many others" (O12, nhẹ) |
| 04 | `explore_better` `04:186–203` (cuối `## Học`) | "Clean rivers bring fish and birds back." · "Otters returned to many rivers once the water was cleaned." · ví dụ "trees are planted along the banks / rubbish is picked out of the water / fish, otters and kingfishers come back" | không (Chơi `done` `04:234` "Wild places are home to the most life"; q5 `04:480` hy vọng, q6 là câu Na bắt lỗi) |
| 05 | `explore_help` `05:187–205` (cuối `## Học`) | "With help, some species have come back." · "There are more wild giant pandas now than before." · ví dụ pandas, whales, tigers "coming back" | không (Chơi `done` `05:230` "People can help when they know why."; q2 explanation `05:377` "but people are helping them") |
| 06 | `explore_return` `06:185–202` | "When habitats return, the whole food web returns too." · "Insects often come back first, then birds that eat them." · `06:201` "We can enjoy nature and leave it be." | không (Chơi `done` `06:231` "Trees came back, then the whole food web.") |
- **Grep "you / your / em / we / chúng ta / must / should / phải / nên" trong chữ bé đọc** (script `kid.py`): `you|your` **0** (khớp "young" bị loại); `we` **1** = `06:201` (câu mời duy nhất, đúng Quyết định pm); `our` **2** = `06:521`, `06:527` "our game" (trò chơi trong app, không phải chủ thể việc hại); `chúng ta` **0**; `must|should` **0** (hết `01:441`, `06:252`, `06:380`); `phải` **7**, cả 7 là "không phải" (phủ định, vd `04:323` "Rác không phải là nhà"); `nên` **14**, cả 14 là liên từ "vì… nên" (vd `05:136`); "Em" **61**, đều trong `hint.vi`/`feedback.vi`/`prompt.vi`/mục tiêu bài (người đọc hướng dẫn), 0 lần đứng cạnh chặt, rác, bắt, hái, săn, nhặt, xuống, mua, nuôi. Riêng "Em có thể" **1** = `06:202`. `_topic.md` Câu hỏi lớn có "how can we help?" (`_topic.md:29`): là câu hỏi tổng của chủ đề, không phải câu mời; pm đã duyệt ở Quyết định "Em giúp được gì".
- **0 câu bảo bé** nhặt rác ở sông, xuống sông, vào rừng, tự trồng cây, bắt, nuôi, cho ăn con vật hoang dã, mua, quyên góp: đọc cả 6 bài + `_topic`, **0**. Việc "pick/plant/clean" chỉ xuất hiện ở thể bị động hoặc "people" (`04:198–201`, `05:180`, `06:344`, `06:549`). Hai lựa chọn nêu việc hại ở dạng tên việc (`04:406` "Rubbish thrown in", `05:449` "Leaving rubbish by rivers") là đáp án sai/đúng của câu "việc nào…", không hướng vào bé. `06:143`–`:145` "visitors walk quietly and look": người lớn tham quan, không giao việc.
- **0 tên nước/vùng chính trị cạnh việc hại:** tên nơi trong chữ bé đọc: Antarctic (krill, `01:219`), Yellowstone (`02:173`, việc tốt), Africa (khỉ đột `05:143`, việc "very few"), Costa Rica (`06:197`, việc tốt: rừng mọc lại). 04 không có tên nơi nào. "Cat Ba" (`05:145`) là tên đảo đứng cạnh "very few", không tên nước. 
- **0 dự báo tương lai nặng**; còn 3 chỗ nhẹ về "could/sẽ ra sao" gần chủ thể thật: O18 (`05:305`, `:326`, `:330`). Các câu "What could happen?" ở `02:389`, `03:398`, `03:456`, `04:343` là suy luận trong quiz về tình huống giả định (một thung lũng, một đồng hoa), không phải dự báo về thế giới.
- **Chữ cấm** (toàn bảng `_topic.md` + phần Q thêm, grep cả `alt`): **0**. `hunt/săn` chỉ ở nghĩa con săn mồi (02, 06 `arrange_hunters`) hoặc "săn thỏ", không có người săn; "bị bắt" ở `05`, `06:84`, `:143`: trung tính, không cảnh. 0 digit trong giá trị chữ bé đọc (trừ `{1}`). 

**Ví dụ khắp thế giới (bảng châu lục, chữ bé đọc, mỗi bài một dòng)**
| Bài | Châu lục / vùng có ví dụ | Ô, thẻ, câu chỉ có Việt Nam |
| --- | --- | --- |
| 01 | Châu Phi (hươu cao cổ `:200`, ngựa vằn, sư tử `q4`), Nam Cực (krill `:219`), châu Á (cây lúa `:189`), biển (rong biển `:181`), thỏ, cáo, cú, sồi (ôn đới) | 0 |
| 02 | Bắc Mỹ (linh miêu, thỏ tuyết, Yellowstone `:173`), châu Á (ếch ruộng lúa `:202`), vườn (bọ rùa), diệc, đại bàng (chung) | 0 |
| 03 | Bắc Mỹ bờ Thái Bình Dương (rái cá, nhím biển, tảo bẹ), châu Phi (sư tử `:140`), châu Á (lúa, rắn và chuột `:455`), chung (ong, diệc) | 0 |
| 04 | Rừng mưa (đười ươi, châu Á), rạn san hô, sông ôn đới (rái cá, bói cá), hải ly (Bắc Mỹ), ao, ruộng (chung); **không tên nơi nào** | 0 |
| 05 | Châu Á (đười ươi, tê tê, hổ, gấu trúc, sếu đầu đỏ, vượn), châu Phi (khỉ đột núi `:143`), Úc (gấu túi), biển (cá voi, cá ngừ, cá mập), đảo Cát Bà (một trong ba ví dụ `:145`) | 0 (hết 2/3 ví dụ Việt Nam; `explore_few` nay Á · Phi · Cát Bà) |
| 06 | Châu Á (rừng ngập mặn "in many places" `:153`), Trung Mỹ (Costa Rica `:197`, tu-căng), Úc (đà điểu đầu mào), dưới biển (rạn san hô `:134`), sa mạc, rừng thông tuyết (q3) | 0 (fact `:153` hết "Việt Nam") |
Cả chủ đề: châu Phi, châu Á, Bắc Mỹ, Trung Mỹ, Úc, Nam Cực, biển: **≥ 6 vùng** (đạt ≥ 4 châu lục).

**Sự thật sinh học và sinh thái (đúng chưa, `[CẦN KIỂM]`)**
- Đúng ở mức bài, đã có `> [CẦN KIỂM]` đúng chỗ: chuỗi/lưới thức ăn (01), linh miêu–thỏ tuyết lên xuống (02, chu kỳ còn do thức ăn của thỏ, đã ghi `02:34`), rái cá–nhím biển–tảo bẹ (03; Estes, "Where sea otters came back" đủ hedge), rùa nhầm túi nhựa với sứa (04), rác "thường ra tới biển" (misconception, `_topic.md:66`), hổ, gấu trúc, khỉ đột núi, cá voi lưng gù, voọc Cát Bà, lan hài (05), rừng ngập mặn trồng lại "in many places", dơi mang hạt ban đêm, côn trùng về trước (06), cá tăng trong khu bảo tồn biển (06 q5 "can grow").
- **Cần chỉnh chữ dù đã có `[CẦN KIỂM]`:** sói Yellowstone: ví dụ 2, 3 `02:181`, `:183` mạnh hơn fact (O8). Cần thêm `[CẦN KIỂM]` mới: O1 (krill, "all whales"), O26 (khu bảo tồn "no one cuts"), 06 ví dụ `06:153` "in many places" (đã có).
- **"Sea otters eat kelp." (04 w1, đáp án Sai) `04:50–63`: ĐÚNG là Sai, không gây hiểu lầm đáng kể.** Rái cá biển ăn nhím biển, cua, sò, ốc; không ăn tảo bẹ. Giải thích `04:58–61` ("eat sea urchins. Urchins eat kelp"/"so the kelp can grow") khớp 03 (`03:151`, `:164`). Chỉ một lưu ý nhẹ (không bắt sửa): `03:151` và `04:58` chỉ nêu nhím biển nên bé dễ nghĩ rái cá chỉ ăn nhím (nối `one_food_only` của bài 01); thêm "and crabs" ở một ví dụ nếu muốn.
- Chơi 04 trục "bãi trống < ruộng một loại cây < công viên có ao < rừng": hợp lý, `[CẦN KIỂM]` có `04:218`; ô Học không nói "ruộng ít loài hơn công viên" (K10 Chơi, chấp nhận).
- Chưa kiểm (không mở web): mọi nguồn `[CẦN KIỂM]` mới của vòng 1 (01 thỏ gặm cỏ, 02 q3 thỏ không thú săn, 03 "very thick", 05 khỉ đột núi/cá voi, 06 rừng ngập mặn/dơi).

**Câu bump version: kiểm riêng**
| Khối | Đáp án | Hint không lộ | Dựa trên ô Học | Kết quả |
| --- | --- | --- | --- | --- |
| 01 q2 `:388–433` | producer ✓ | ✓ `:401` | ✓ ô Producers, Who eats what | Đạt |
| 02 q3 `:383–433` | "The grass gets eaten down" ✓ (một đáp án) | T-nhẹ `:396` (O7) | ✓ ô Balance, Up and down; "grass" lệch "plants" | Đạt, sửa nhẹ O7 |
| 02 q6 `:498–528` | Đúng ✓ (đúng ý misconception `predators_are_bad`) | ✓ (`:520` hơi nghiêng) | ✓ | Đạt (O9 góp ý) |
| 03 q1 `:297–343` | "all the sea otters" ✓ | T-nhẹ `:308` (O11) | ✓ ô One kind | Đạt, sửa nhẹ O11 |
| 03 q3 `:392–448` | ba đúng (fruits, flowers, bee-eaters), "More fruits grow" sai ✓ | ✓ `:405` | T-nhẹ (ong ở w2; O13) | Đạt |
| 06 q1 `:312–332` | **Sai** ✓ (`06:327` khớp ô `06:142`) | ✓ `:324` | ✓ ô Safe places (có dòng `dựa trên` `:332`) | Đạt (O26) |
Các câu khác đổi chữ giữ `version` 1: không thấy câu nào đổi nghĩa/đáp án mà `version` giữ (đối chiếu `git diff`: 01 q1 hình, 01 q3 hint/giải thích, 03 q4 đề "snakes eat rats" nêu sẵn, 02 q1 đề "…is its {1}": cùng đáp án, cùng điều được hỏi).

**Nợ #12 (`anh-sang-bong-va-cau-vong/01-can-anh-sang-de-nhin-thay.md`)** — **Đạt.** `:33` (ý 3 VI) và `:223` (`sentence.vi`) nay "Ánh sáng hắt lại từ **các** vật rồi đi vào mắt ta." khớp EN `:32`, `:222` "Light bounces off **things** and goes into our eyes."; `git diff` chỉ hai dòng này, EN và `version` giữ. `:29`, `:165`, `:332` ("nhìn thấy mọi vật") giữ theo quyết định phiên chính. Ngoài nợ: O25 (`bao-ve-thien-nhien/06:375` còn "mọi vật").

**Danh sách việc theo người**
- **Q (01–03 + `_topic.md`):** N5 (02, 03: ô đầu + ý 1; chạy lại `--key-points`); O1, O2, O3 (01); O7, O8 (02; hint, đề, ví dụ Yellowstone); O10, O11, O12, O13 (03); O28 (`_topic.md` sáu dòng: `:196`, `:302`, `:326`, `:330`, `:338`, `:339`, `:342` — hai dòng `:326`, `:342` là R, nhưng bảng thuộc phần chung nên Q sửa cả bảng cho thống nhất). Tuỳ: O4, O5, O6 (hết khi làm N5), O31, O33.
- **R (04–06):** N1, N2, N3 (một câu hỏi dẫn mỗi bài + sửa dòng tự chấm K5), N4 (17 dòng `> dựa trên ô`, và đọc lại 5 chỗ lệch ô Học đã nêu); O15, O16, O18, O19, O22, O24, O25, O26, O27; tuỳ O14, O20, O21, O29 (hết khi làm N3), O30.
- **designer:** O7 (ảnh `q3_bare` hang thỏ cho câu hỏi thỏ tuyết: tìm ảnh đất gặm trụi không hang, hoặc đổi alt; không bắt buộc cho vòng 2).
- **dev:** chạy lại `terms`, `validate --key-points` sau khi Q, R sửa (02 ý 1, 03 ý 1 đổi câu; 04 ý 1, 06 ý 1 nếu theo O14); đo lại ký tự ô Học; không việc mới.
- **pm:** (1) xác nhận N4 xếp NẶNG (lỗi hình thức nhưng K10 là tiêu chí nặng; tester đề xuất giữ nặng vì ticket yêu cầu rõ). (2) 02, 03 `rubric_lead_sentence`: nhận sửa chữ (N5) hay miễn `> K1:`. (3) Nhận O23 (ghi nhận K15, không sửa). (4) `[CẦN KIỂM]` mới đề xuất thêm: O1, O26.
- **Vòng 2 (lưới):** chấm lại 02, 03 (K1, K8, K10, K12), 04, 05, 06 (K5, K10, K3/K8 nếu đổi ý chính), cùng 01 nếu Q đổi hint; tester không chấm lại 01–03 đủ 16 cột trừ khi Q "dựng lại".

### phiên chính sau tester vòng 1 (10/12)
- **N4 (K10 thiếu dòng `> dựa trên ô <nhãn>` ở 04, 05, 06):** giữ mức **nặng** như tester đề xuất; R thêm đủ 8/8 mỗi bài.
- **K1 02, 03 (`rubric_lead_sentence`):** **sửa chữ**, không miễn. Câu chính ô đầu chỉ tả, tên (predator/prey, species) chuyển xuống ví dụ 1. Q chạy lại tay ý chính ô 1 cho khớp; dev đo lại `--key-points`.
- **K5 04, 05, 06:** R thêm câu hỏi dẫn ở ví dụ 1 theo chữ tester đề xuất (hoặc tương đương); ô cuối 06 phải nói người ta làm gì (khu bảo tồn, trồng lại, làm sạch sông) trước câu mời "We can…".
- **Sự thật:** sói Yellowstone (`02:181`, `02:183`) làm nhẹ ("may", "scientists think" / "có thể"); krill `01:219` bỏ "all whales" → "many whales". O1, O26 nhận là `[CẦN KIỂM]` mới.
- **Giọng nhẹ:** 03 Chơi `done` và q6 kết bằng hồi phục/hy vọng; 05 ba chỗ dự báo (`05:305`, `:326`, `:330`) làm nhẹ.
- **`06:375` "mọi vật":** R sửa nếu là cùng kiểu nói quá; `_topic.md` 7 dòng cũ: Q cập nhật (bảng Đúng/Sai 13/7).
- **Designer `q3_bare` (hang thỏ):** không bắt buộc, bỏ qua lô này.
- Không đổi id; đổi điều câu hỏi hỏi thì bump version (tối đa HEAD + 1, câu đã bump ở vòng 1 không bump thêm).

### content-editor Q vòng 2 (10/12)
Sửa theo tester vòng 1 (N5, O1–O3, O7, O8, O10–O13, O28) và quyết định phiên chính. Không đổi `id:`, không bump thêm `version`, không thêm từ in đậm, nhãn hay từ vựng mới (K14 vẫn 3·2·3).
- **N5 (K1, 02):** câu chính ô đầu và ý chính 1 = "A lynx hunts hares for food." · "Linh miêu săn thỏ để ăn."; tên chuyển xuống ví dụ 1 "the hunter is a predator, the hunted is prey" · "con đi săn là con săn mồi, con bị săn là con mồi". Câu hỏi dẫn dời sang ví dụ 2 "who else hunts? eagles hunt snakes and fish" (K5 vẫn đạt; vẫn là ví dụ đại bàng khớp q2). → dev: chạy lại `--key-points` 02 ý 1 (ý 1 và câu ô khớp nguyên câu).
- **N5 (K1, 03):** câu chính ô đầu và ý chính 1 = "All sea otters are one kind of animal." · "Mọi con rái cá biển là cùng một kiểu con vật."; ví dụ 1 "that kind is a species" · "kiểu đó là một loài", ví dụ 2 sư tử, ví dụ 3 lúa (bỏ diệc). → dev: chạy lại `--key-points` 03 ý 1. Không miễn `> K1:`.
- **O7 (02 q3):** hint → "Think about what happens to the plants." · "Em nghĩ xem cây cỏ sẽ ra sao." (đề không đổi, giữ `version` 2 của vòng 1). Chưa đổi `instruction` "Pick all" (O31, tuỳ); ảnh `q3_bare` bỏ qua theo phiên chính.
- **O8 (02, sói Yellowstone):** fact → "Scientists think wolves helped Yellowstone's willows grow back." · "Các nhà khoa học cho rằng sói đã giúp cây liễu ở Yellowstone mọc lại."; ví dụ 2 "elk may eat young trees less often" · "nai sừng tấm có thể ăn cây non ít hơn"; ví dụ 3 "in some places, willows grew back" · "ở một số nơi, cây liễu mọc lại" (bỏ hải ly, bỏ "fewer" để không thêm thuật ngữ cho K14). q5 giải thích thêm "may". `[CẦN KIỂM]` giữ, thêm dòng ghi lý do làm nhẹ.
- **O1 (01 krill):** "In the Antarctic, many whales, seals and penguins eat krill." (10 từ) · "Ở Nam Cực, nhiều loài cá voi, hải cẩu và chim cánh cụt ăn tôm krill." `[CẦN KIỂM]` có sẵn.
- **O2, O3 (01):** q1 hint → "Think of grass in the sun."; q5 hint → "Think of who comes near a rabbit." (VI theo). Hint đổi chữ, giữ `version`.
- **O10, O11, O12, O13 (03):** q2 explanation "When none are left in a place, a species disappears there."; q1 hint "Think of all the lions in the world." (khớp ví dụ 2 ô đầu); Chơi `done` "Great! One species changes many. Its return helps them recover." và q6 `explanation_correct` thêm "Its return helps them recover." (câu đầu vẫn đúng chữ `correction`), `explanation_wrong` "Na mixed it up. When otters return, kelp grows again."; nhãn VI "chim trảu" → "chim ăn ong" ở q3 (nhãn, giải thích, alt; EN giữ "bee-eaters").
- **O28 (`_topic.md`):** `:196` "· shelter" → "· bare"; `:302` "ôn #11" → w1 #13 bài 07, w2 *Cây sống*, w3 *Đại dương*; `:326` 06 q1 → "People cut down the forest in a nature reserve." · **Sai**; `:330` "mười ba Đúng, bảy Sai"; `:338` hares, lynx; `:339` "More fruits grow", "chim ăn ong"; `:342` "Which trees help it grow back best?".
- **Không làm (tuỳ):** O4, O5, O31, O33. O6 hết cùng N5.
- **[CẦN KIỂM] mới:** không thêm ngoài ghi chú Yellowstone làm nhẹ; krill giữ dòng cũ.

### content-editor R vòng 2 (10/12)
Sửa 04, 05, 06 theo tester vòng 1 và quyết định phiên chính. Không đổi `id:`, không bump thêm (06 q1 giữ `version` 2 của vòng 1; mọi câu khác chỉ đổi chữ cùng điều được hỏi nên giữ `version` 1), không thêm từ in đậm, nhãn hay từ vựng mới (K14 vẫn 3·2·3, đếm tay).
- **N4 (K10):** đủ 6/6 dòng `> dựa trên ô <nhãn>` ở mỗi bài 04, 05, 06 (06 q1 nằm trong dòng `> DOK 1 … Dựa trên ô Safe places`). Chỗ ô Học không nói thẳng thì ghi rõ là DOK 2 áp quy luật cho cảnh mới (tiền lệ SK-159): 05 q3 (bãi biển rùa nối w2, hoa dại), 05 q4 (vượn), 06 q3 (xương rồng, thông, một loại cây), 06 q5 (cá tăng trong khu bảo tồn biển, nối bài 5). Hai chỗ lệch thật đã sửa bằng chữ: 04 q5 (ví dụ 1 ô Getting better nay "trees planted on the banks hold the soil"; giải thích bỏ "bóng mát": "Roots hold the soil, so the water stays clean."), 05 ví dụ koala (lạc ô) bỏ.
- **N1, N2, N3 (K5):** 04 ví dụ 1 ô Habitats "where do orangutans live? in a rainforest"; 05 ví dụ 1 ô Very few left "how many orangutans are left? only a few"; 06 ví dụ 1 ô Planting trees "which trees grew here long ago? native trees" (hết O29). Ô cuối 06 `explore_return`: ví dụ 1 "people keep places safe, plant trees, clean rivers" (việc mọi người làm), ví dụ 2 Costa Rica "old farms … became forest again", ví dụ 3 "We can enjoy nature and leave it be." (câu mời vẫn duy nhất, đứng sau). Dòng tự chấm K5 ở cả ba bài đã sửa.
- **05 giọng nhẹ (O18):** feedback lan "Are there many wild ones?"; hint q1 "Think about how many are left."; explanation_wrong q1 "The answer is when very few are left."; start Chơi "Did it lose its home, or was it taken?" (O22).
- **05 O19:** q5 đề "Protecting humpback whales helped them come back."; giải thích "Many humpback whales are back."; hint "Think of what helped the pandas."; ví dụ 2 ô With help "humpback whales came back when fewer were caught". Giữ `version` 1 (cùng điều hỏi, chỉ chính xác hơn). 05 ví dụ 3 ô Caught or picked: koala (lạc ô) → "too many sharks are caught by fishing boats" (O5, 8 từ).
- **04:** O15 ví dụ ô Rivers and seas "often flows to the sea", q4 giải thích "carry rubbish on, often to the sea"; O16 hint q3 "Think of clear water and muddy water.", hint q5 "Think of what roots do to the soil."; O27 dọn `shelter` ở ghi chú (Chơi, `chỗ trú` → `chỗ nấp`, danh sách từ EN `shelter` → `bare`).
- **06:** O24 hint q2 "Think of what people do on a bare hill."; O32 q2 giải thích "Replanting gives the forest new trees to grow."; O25 `q2_bounce` feedback.vi "từ các vật" (EN giữ; lựa chọn giữ, để lô sau); O26 ví dụ 2 ô Safe places "people do not cut trees or catch animals" (8 từ) + `> [CẦN KIỂM]` IUCN loại IV–VI; O27 ghi chú "ô Kẻ mang hạt" → "Birds and bats help".
- **Không làm (tuỳ):** O14, O20, O21 (gộp N4), O30, O31, O33; O23 ghi nhận. `05` còn Cat Ba + đười ươi + khỉ đột núi ở ô Very few left, giữ.
- **[CẦN KIỂM] mới:** 06 khu bảo tồn "people do not cut… " (IUCN loại IV–VI, đã ghi trong file). Không thêm khác.
- → dev: đo lại ký tự ô Học 04, 05, 06 (ví dụ 1 và ô cuối 06 đổi), K14 (không thêm từ), `--key-points` (không đổi câu chính ở vòng 2 ngoài ví dụ). → tester: chấm lại K5, K10 (04, 05, 06).

### dev pha A2 (10/12)
(dev, đo lại sau Q và R vòng 2, so HEAD `3da20cf`. Chỉ lệnh đọc + `ids`; không sửa `content/`, không `tts`, `build`, không đụng `apps/ios`. `pgrep -fl 'xcodebuild|content-cli|run-vi'` rỗng. Số liệu: `/private/tmp/claude-501/s/235946646309/scratchpad/L11c/`.)

**Kết luận: 0 lỗi validate; K14 0 bài vượt; `ids` 0 id mới/trống; khoá ảnh khớp 6/6 (0 thiếu, 0 mồ côi, `image_reuse_target_missing` = 0); version ≤ HEAD + 1; 0 chữ cấm. Còn 3 dòng đỏ nhẹ (bảng dưới), đều của Q.**

| Dòng | Mã / luật | Nội dung | Ai |
| --- | --- | --- | --- |
| `02:133` | `rubric_lead_sentence` (cảnh báo) | Ô đầu "A lynx hunts hares for food." hết dạng định nghĩa, hết predator/prey, **còn `hare`** (từ vựng bài, thuật ngữ mới) | Q: bỏ "hares" khỏi câu chính ("hunts other animals for food"?) hoặc `> K1:` miễn có lý do; đổi thì chạy lại `--key-points` (ý 1 nay 4 vs 1) |
| `03:360` | câu EN > 10 từ | `explanation_correct.en` q2: "When none are left in a place, a species disappears there." = **11 từ** | Q: rút ≤ 10 (ví dụ "When none are left in a place, the species is gone there.") |
| `02:141` | ví dụ > 8 từ (mềm) | `examples.1.en`: "the hunter is a predator, the hunted is prey" = **9 từ** | Q: rút ≤ 8 hoặc tester nhận (không chặn) |
`03:132` hết cảnh báo (K1 03 đạt). `validate`: **0 lỗi, 25 cảnh báo** (HEAD chủ đề 21): `md_needs_check` 7 (6 bài + `_topic`; 01 8, 02 7, 03 8, 04 9, 05 11, 06 **8** (+1 IUCN loại IV–VI của R), `_topic` 9; tổng 6 bài **51**), `rubric_lead_sentence` 1 (`02:133`) ở chủ đề, 1 của Scientist `trai-dat-dang-nong-len/08:224` (ngoài lô), 2 `experiment_topic_count` Scientist (ngoài lô). `rubric: miễn 1 chỗ bằng dòng ">"` là Scientist. 0 `age_words_en`, `hint_too_long`, `hint_names_position`, `hint_reveals_answer`, `fact_numbers`, `alt_words_en`, `md_bad_value`, `md_ref_unknown`, `key_point_picture`, `arrange_label_long`, `rubric_axis_question`, `rubric_term_ceiling`. Hai `image_reuse_target_missing` còn trong kho ở `song-ho-va-vong-tuan-hoan-nuoc/01:410`, `/06:330` (ngoài chủ đề, từ trước).

**K14 máy (`terms`, mặc định = `--unbold group`, không đổi so với pha A)**
| Bài | HEAD | A | A2 | Từ |
| --- | --- | --- | --- | --- |
| 01 | 5 | 3 | **3** | food web, producers, consumers |
| 02 | 3 | 3 | **3** | predator, prey, hare |
| 03 | 2 | 3 | **3** | species, kelp, sea urchin |
| 04 | 4 | 3 | **3** | habitats, litter, pollution |
| 05 | 2 | 2 | **2** | orchid, endangered |
| 06 | 4 | 3 | **3** | nature reserve, native, replant |
Cả kho Discoverer: mặc định **13 vượt**, `group` **30** (như pha A); hàng nào ngoài chủ đề cũng giống pha A (vẫn `ho-hap` 03 `group` 8, vì `bare`; chờ pm quyết mục pha A). Ví dụ đổi vòng 2 (Q "predator/prey" xuống ví dụ 1; hết `kelp` cũ; R "sharks", "humpback") không thêm từ nào.

**Số từ, fact, ô Học, version, chữ cấm**
- Câu EN > 10 từ (gồm `alt`, hint, feedback, explanation, ví dụ, nhãn): **1** (`03:360`, bảng trên). Ví dụ > 8 từ: **1** (`02:141`, 9 từ). Còn lại 0.
- `fact.en` (30 câu): 0 chữ số, tối đa **10 từ**; hết `all whales`, "elk", sói đã làm nhẹ ("Scientists think wolves helped Yellowstone's willows grow back." 9 từ).
- Ô Học dài nhất (ký tự EN / VI; trần 235): 01 60 / **68** (`01:220` `fact.vi`, krill nay dài hơn) · 02 65 / 73 · 03 54 / 62 · 04 61 / 66 · 05 60 / 58 · 06 65 / 71. Không ô nào gần trần.
- `version` (so `git show HEAD:`): chỉ 7 khối đổi, mỗi khối HEAD + 1: 01 q2 · 02 q3, q6 · 03 q1, q3 · 06 q1; 04, 05 và `anh-sang-bong-va-cau-vong/01` không đổi. **0 khối vượt, 0 khối mất.** Khớp "không bump thêm" của Q và R vòng 2.
- Chữ cấm (bảng `_topic.md` + phần Q thêm; trừ `>`, `image.brief`, `note`, Ghi chú): **0**. "chim trảu" chỉ còn ở dòng `>`, `image.brief`, `note` (`03:413`, `:445`, `:622`, `:635`; `khi-mot-loai-bien-mat.json:235`), **0 ở chữ bé nghe**; nhãn, giải thích, `alt` VI nay là "chim ăn ong" (`03:410`, `:447`). Ghi chú `03:635` "nghe thử VI 'chim trảu'" cũ (Q, không chặn).
- "We can" / "Em có thể": **đúng một chỗ**, `06:202`–`203` (ví dụ 3 ô cuối). Không "you/your/chúng ta/bố mẹ/bạn" trong chữ bé đọc; "our" ở `06:526`, `:532` ("our game", giữ). "Em" còn lại đều trong hint/feedback/prompt/messages (người đọc, không chủ thể việc hại).

**Ghép ý chính** (`--key-points` và `kp.mjs` + `reference-engine.mjs` khớp nhau 6/6; 0 `key_point_picture`; không hoà)
| Bài | ô ghép | điểm (chọn − kế) | gap | HEAD | pha A | `KeyPointPicturesTests.table` |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | [2,3,4] | 6-2 · 4-1 · 6-2 | 4, 3, 4 | [2,3,4] | = | giữ `:797` |
| 02 | [1,2,3] | **4-1** · 6-3 · 6-2 | **3**, 3, 4 | [1,2,3] | = | không có dòng, không thêm |
| 03 | [1,3,4] | **4-2** · 6-2 · 4-2 | **2**, 4, 2 | [1,3,4] | = | giữ `:795` |
| 04 | [1,2,3] | 6-1 · 6-0 · 6-1 | 5, 6, 5 | [1,2,3] | = | không có dòng, không thêm |
| 05 | [1,2,4] | 4-1 · 6-0 · 4-1 | 3, 6, 3 | [1,2,4] | = | giữ `:796` |
| 06 | [1,2,4] | 3-1 · 7-2 · 5-0 | **2**, 5, 5 | [1,2,4] | = | giữ `:794` |
→ **ios-dev: không thêm, sửa, xoá dòng nào trong `KeyPointPicturesTests.table` cho #14** (6/6 giống bảng hiện có). 02 ý 1 (ô 1 4 từ chung, gap 3) và 03 ý 1 (ô 1 4 vs ô kế 2, gap 2) giữ ô ghép; 03 ý 1 và ý 3, 06 ý 1 gap 2: chưa hoà nhưng sát; đổi chữ các ý này hay ô đầu thì chạy lại.

**Khoá ảnh và `reuse`** (`images check`: 0 file lỗi · lệch khung 0 · `image_small` 0 · `image_reused` 0)
- md ↔ JSON `content/images/discoverer/bao-ve-thien-nhien/`: **6/6 bài 0 thiếu, 0 mồ côi** (hết 5 chỗ của pha A sau designer: 01 `q2_chain`, `q1`; 02 `q3`, `q6`; 03 `q3_more`). `reuse` (brief ↔ `same_as`) **giống hệt HEAD** (không `TOKEN-DIFF` mới; chỉ còn `OWN-vs-REUSE`/`TOKEN-DIFF` cũ: 02 `w1_*`, `q2_giraffe`, `q3_grass`; 03 `w1_*`, `q1_kind`, `q2_swim`; 04 `w2_*`, `q2_food`, `q2_rain`; 05 `q1_fly`, `w2`; 06 `native`; designer ghi "nợ nhẹ", không bắt buộc).
- Q đổi alt/nhãn VI "chim trảu" → "chim ăn ong" (03): chỉ chữ; JSON chọn ảnh không lưu `alt` (không việc). R đổi ví dụ cá mập, humpback (05): ví dụ không có ảnh riêng, khoá không đổi; `image_reuse_target_missing` ở chủ đề và hai bài Scientist trỏ vào = **0**.
- Hai bài Scientist: `trai-dat-dang-nong-len/08` còn mượn `explore_plant` (`06:147`) và ý rừng mọc lại (`06:151`); `vong-doi-va-sinh-san/08:97` còn ý "gặp nguy hiểm khi còn rất ít" (`05:133`, `:377`). Không đổi.
- `anh-sang-bong-va-cau-vong/01`: `:33`, `:223` "các vật" (EN giữ, không bump); validate 0 lỗi cho cả chủ đề (8 cảnh báo `md_needs_check` + `_topic`).

**Việc theo người**
| Người | Việc |
| --- | --- |
| Q | `02:133` (bỏ `hares` khỏi câu chính hoặc miễn), `03:360` (11 → ≤ 10 từ), `02:141` (9 → ≤ 8, mềm), `03:635` ghi chú "chim trảu" |
| pm | quyết `bar` ở `ho-hap/03` (từ pha A) |
| ios-dev | KHÔNG sửa `KeyPointPicturesTests.table`; các đổi đáp án/khoá ở pha A giữ nguyên (06 q1 Đúng → Sai, 03 q1, 03 q3 `q3_more`, 01 q2 `q2_chain`, nhãn EN 3 thẻ Chơi 02); chữ vòng 2 đổi ở hint, giải thích, ví dụ nên không thêm test |
| dev A3 | sinh lại clip VI các khối đổi chữ vòng 2 (gồm "chim ăn ong", `06 q2_bounce` feedback.vi "từ các vật", `anh-sang/01:33`, `:223`); `terms`, `validate` đo lại sau khi Q sửa 3 dòng trên |

### tester rubric vòng 2 (10/12)
(tester; chỉ đọc. Chấm lại đủ K1–K16 cả 6 bài trên bản sau Q, R vòng 2, đọc lại từng chỗ đổi bằng `git diff`/đọc file. Dòng = số dòng file hiện tại. Không `tts`, `build`, simulator; không mở nguồn web `[CẦN KIỂM]` (chưa kiểm). Chạy lại: `content-cli terms` trên chủ đề: K14 máy **3 · 3 · 3 · 3 · 2 · 3, 0 bài vượt trần** (01 food web, producers, consumers · 02 predator, prey, hare · 03 species, kelp, sea urchin · 04 habitats, litter, pollution · 05 orchid, endangered · 06 nature reserve, native, replant). `validate --min-app-version 0.4.0 --key-points`: **0 lỗi, 9 cảnh báo** = 7 `md_needs_check` + `rubric_lead_sentence` `02:133` (còn) + **`age_words_en` mới `03:360`**; `--key-points` 0 `key_point_picture`, ghép 01 [2,3,4] · 02 [1,2,3] (ý 1 nay 4-1) · 03 [1,3,4] (ý 1 nay 4-2, ý 3 gap 2 như cũ) · 04 [1,2,3] · 05 [1,2,4] · 06 [1,2,4] (ý 1 gap 2 như cũ), không hoà. Grep chữ bé đọc (script lọc `kid.py`, cả `alt`) trong `/private/tmp/claude-501/s/235946646309/scratchpad/T11/kid2.txt`.)

**Lưới K1–K16 (vòng 2)**
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Đ | T-nhẹ (`01:181`, `:200` fact lệch ý, O5 tuỳ) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (3) | Đ | Đ |
| 02 | T-nhẹ (`02:133` máy còn báo vì "hare", tên con vật; câu chính nay chỉ tả) | T-nhẹ (`02:135`, `:154` fact lệch ý) | Đ | T-nhẹ (O33 tuỳ) | Đ | Đ | Đ | Đ | Đ | T-nhẹ (`02:389` đề còn "grass" vs ô "plants"; ảnh `q3_bare` hang thỏ chưa đổi) | T-nhẹ (`02:391` "Pick all" một đáp án) | Đ | T-nhẹ (`02:348`, `:522` chưa có vì/nên, O32 tuỳ) | Đ (3) | Đ | Đ |
| 03 | Đ | T-nhẹ (`03:134` fact lệch ý) | Đ | Đ | Đ | **T-nhẹ, chặn TTS (`03:360` EN 11 từ)** | Đ | Đ | Đ | T-nhẹ (q3 premise ong ở w2) | T-nhẹ (`03:383–391` swim/grow lấp chỗ) | Đ | Đ | Đ (3) | Đ | Đ |
| 04 | Đ | Đ | Đ | T-nhẹ (O33 tuỳ) | Đ | Đ | Đ | T-nhẹ (`04:27` ý 1 tên đứng đầu, O14 tuỳ) | Đ | Đ | T-nhẹ (`04:328` rock) | T-nhẹ (`04:491` hint q5 hơi nghiêng) | Đ | Đ (3) | Đ | Đ |
| 05 | Đ | T-nhẹ (`05:155` fact lệch ý) | Đ | Đ | Đ | Đ | Đ | Đ | T-nhẹ (`05:30` ý 2 hai điều, O23) | Đ | T-nhẹ (`05:391`, `:499` lấp chỗ) | T-nhẹ (`05:165` ví dụ 3 "sharks" lộ thẻ Chơi `tray_shark`) | Đ | Đ (2) | T-nhẹ (`05:165` lặp ý ví dụ 2 `:163`; `05:153` hai sự kiện) | Đ |
| 06 | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T-nhẹ (`06:27` ý 1 tên đứng đầu, O14 tuỳ) | Đ | Đ | T-nhẹ (`06:362–378` melt/bounce; `06:387` "Pick all" một đáp án) | Đ | T-nhẹ (`06:326` q1 chép ý) | Đ (3) | Đ | Đ |

**Kết luận: ĐẠT vòng 2** (không còn ô T-NẶNG; 8 ô nặng vòng 1 đều đã hết, xem bảng dưới). Còn **1 việc bắt buộc trước TTS** (tiêu chí `age_words_en` mới = 0): `03:360`. Còn **1 cảnh báo máy cần pm nhận**: `02:133` `rubric_lead_sentence`. Còn lại là lỗi nhẹ, không chặn. Không sai sự thật nặng, không vi phạm nhạy cảm/G3.

**Đối chiếu từng mục vòng 1**
| Mục | Kết quả | Kiểm |
| --- | --- | --- |
| N1 K5 04 | **Đã sửa** | `04:141` ví dụ 1 "where do orangutans live? in a rainforest"; ô Học có `?` |
| N2 K5 05 | **Đã sửa** | `05:141` "how many orangutans are left? only a few" |
| N3 K5 06 | **Đã sửa** | `06:159` "which trees grew here long ago? native trees"; ô cuối `06:197` ví dụ 1 "people keep places safe, plant trees, clean rivers" (việc mọi người làm), ví dụ 3 `06:201` "We can…" đứng sau |
| N4 K10 04–06 | **Đã sửa** | dòng `> dựa trên ô` 04 q1–q6 (+1), 05 q1–q6, 06 q1–q6 (+1); `06:458` đã gọi "Birds and bats help"; chỗ ô Học không nói thẳng ghi "DOK 2 áp quy luật" (05 q3, q4; 06 q3, q5) |
| N5 K1 02, 03 | **Đã sửa (03), còn cảnh báo máy (02)** | 03: `03:132` câu chính "All sea otters are one kind of animal.", tên ở ví dụ 1 `:140`; máy hết báo. 02: `02:133` "A lynx hunts hares for food.", tên ở `:141`; máy còn báo chỉ vì "hare" (tên con vật, 6 chữ, có ảnh): nhận được, ghi nhận (K1 nhẹ) |
| O1 | Đã sửa | `01:219` "many whales, seals and penguins eat krill." (10 từ) |
| O2, O3 | Đã sửa | `01:350` "Think of grass in the sun."; `01:545` "Think of who comes near a rabbit." |
| O4, O5, O6 | O6 hết cùng N5; O4, O5 không làm (tuỳ) | O5: `05:165` koala đã thay (xem "Lỗi mới" bên dưới) |
| O7 | Đã sửa một phần | hint `02:397` "what happens to the plants"; đề `02:389` vẫn "grass", ảnh hang thỏ bỏ (đã quyết) |
| O8 | Đã sửa | `02:173` "Scientists think wolves helped Yellowstone's willows grow back."; ví dụ 2 `:181` "elk may eat young trees less often"; ví dụ 3 `:183` "in some places, willows grew back" (bỏ hải ly); dòng `[CẦN KIỂM]` có ghi lý do |
| O9 | Không làm (góp ý) | |
| O10 | Đã sửa, **kèm lỗi mới** | `03:360` "When none are left in a place, a species disappears there." **11 từ** → `age_words_en` |
| O11, O12, O13 | Đã sửa | `03:308` "Think of all the lions in the world."; Chơi `done` `03:228` "One species changes many. Its return helps them recover."; q6 `:543`–`:547` thêm "Its return helps them recover.", wrong "When otters return, kelp grows again."; "chim ăn ong" thay "chim trảu" ở chữ bé đọc (còn ở ghi chú/brief/Ghi chú dev, không vào pack) |
| O14 | Không làm (tuỳ) | `04:27`, `06:27` giữ |
| O15, O16 | Đã sửa | `04:179` "often flows to the sea"; `:456` "carry rubbish on, often to the sea"; hint q3 `:397` "clear water and muddy water"; q5 `:491` "what roots do to the soil" (còn hơi nghiêng, nhẹ) |
| O18, O22 | Đã sửa | `05:304` "Are there many wild ones?"; `:326` "Think about how many are left."; `:330` "The answer is when very few are left." (hết "could disappear"); `:228` "Did it lose its home, or was it taken?" |
| O19 | Đã sửa | `05:514` "Protecting humpback whales helped them come back."; `:522` "Many humpback whales are back."; `:520` hint pandas, `:202` ví dụ humpback |
| O20, O21 | Không làm (O21 gộp N4) | |
| O24, O25, O26, O27 | Đã sửa | `06:348` hint; `06:377` VI "từ các vật" (grep `mọi vật` trong chủ đề: 0); `06:142` "people do not cut trees or catch animals" + `[CẦN KIỂM]` IUCN loại IV–VI; `04`, `06` ghi chú dọn (còn nhắc `shelter` ở `04:584–585` là ghi chú giải thích, không vào pack) |
| O28 `_topic.md` | **Đã sửa** | `:196` "· bare"; `:302`; `:326` Sai; `:330` mười ba Đúng, bảy Sai (khớp: đếm lại 20 hàng bảng, 13/7); `:338`, `:339`, `:342` |
| O29 | Đã sửa (cùng N3) | |
| O30, O31, O32, O33 | Không làm (tuỳ), O32 làm một phần (`06:350`) | |
| O36 | Đã giải (cùng N2) | |
| Nợ #12 | Giữ đạt | `anh-sang-bong-va-cau-vong/01:33`, `:223` "các vật" |

**Lỗi nhẹ còn lại và lỗi mới của vòng 2**
| # | file:dòng · trích | K | Đề xuất | Người |
| --- | --- | --- | --- | --- |
| **P1 (bắt buộc trước TTS)** | `03:360` explanation_correct.en "Yes! When none are left in a place, a species disappears there." (11 từ; validate `age_words_en` mới, trần 10) | K6 · `age_words_en` | "Yes! When none are left in a place, it disappears there." hoặc "…a species is gone from there." (bỏ chữ để ≤ 10 từ mỗi câu: câu sau "Yes!" gồm 10 từ nếu dùng "it disappears there"); VI giữ | Q |
| P2 | `02:133` máy còn `rubric_lead_sentence` ("hare") | K1 | pm nhận (tên con vật có ảnh, câu chính chỉ tả); hoặc dòng `> K1:` miễn có lý do | pm |
| P3 | `05:165` ví dụ 3 mới "too many sharks are caught by fishing boats" (VI `:166`) | K12, K15 | lặp ý ví dụ 2 `:163` ("big fish caught at sea") và lộ trước thẻ Chơi `tray_shark` (cá mập đầu búa, `05:280`) ở giỏ "Taken too much". Đổi thành loài không có trong Chơi, hoặc bỏ ví dụ (ô còn 2) | R (tuỳ) |
| P4 | `02:389`–`:390` đề q3 còn "grass" trong khi ô Học nói "plants"; hang thỏ ở ảnh `q3_bare` (`02:410`) | K10, đúng loài | đã được phiên chính bỏ qua; nhắc lại cho vòng soi sau | — |
| P5 | O30, O31, O33 (lấp chỗ, "Pick all" một đáp án, so sánh K4) | K11, K4 | tuỳ, để lô sau | — |
Không có lỗi mới về nhạy cảm.

**Kiểm lại giọng, G3, sự thật, số liệu**
- **Chữ cấm** (toàn bảng `_topic.md` + phần pm thêm, cả `alt`): **0**. **Giọng/G3:** `you|your` 0; `must|should` 0; `chúng ta` 0; `we` **1** = `06:202` ví dụ 3 ô cuối (đúng Quyết định pm); `Em có thể` **1** = `06:203`; `our` 2 = "our game" `06:526`, `:532` (trò chơi trong app); "Em" chỉ ở lời hướng dẫn, 0 lần cạnh việc hại. 0 câu bảo bé nhặt rác, xuống sông, vào rừng, trồng cây, bắt, nuôi, mua, quyên góp: đọc lại phần đã đổi (04 ví dụ 1 và q5; 05 ví dụ, feedback, q5; 06 ô cuối, hint, explanation): 0. Ô cuối 06 nay nói việc mọi người làm (`06:197`) rồi mới mời (`:201`). Hết dự báo ở `05:305`, `:326`, `:330`; "could/sẽ ra sao" còn lại chỉ ở câu suy luận quiz (`02:389`, `03:398`, `03:456`, `04:343`, `06:490`). 0 tên nước cạnh việc hại (tên nơi: Antarctic `01:219`, Yellowstone `02:173`, Africa `05:143`, Costa Rica `06:198`, đều việc tốt hoặc trung tính). Ô hy vọng 03, 04, 05 giữ nguyên (`03:185`, `04:186`, `05:187`); 03 nay cả Chơi `done` `03:228` và q6 `03:543` cũng kết bằng hồi phục (O12 đã giải).
- **Sự thật mới thêm:** sói Yellowstone "Scientists think … helped", "may", "in some places": **đúng mức độ, đạt**; ví dụ 1 `02:179` "wolves came back to a big park" và q5 `02:481` "can eat" giữ đạt. Krill "many": đúng. Cá voi lưng gù (`05:514`, `:522`, `:202`): đúng hơn (nói riêng humpback, "many", "when fewer were caught"), `[CẦN KIỂM]` có `05:529`. Cá mập `05:165`: "too many sharks are caught by fishing boats" đúng (đánh bắt quá mức, IUCN: nhiều loài cá mập bị đe doạ), nhưng chưa có dòng `[CẦN KIỂM]` riêng (chỉ có `05:220` cho cá mập đầu búa): nên thêm một dòng nguồn (IUCN, "Sharks and rays"). IUCN loại IV–VI (`06:142` + `[CẦN KIỂM]` trong ghi chú, **không** nằm trong chữ bé đọc; "IUCN" 0 trong chữ bé đọc: đạt). `04:456`, `:179` "often to the sea": nhất quán với q6.
- **Câu EN ≤ 10 từ** (đo lại bằng script cho mọi chữ EN bé đọc, tách câu): **1 câu vượt** = `03:360` (P1). Còn lại 0. **Fact không số, ≤ 10 từ:** `fact.en` 0 chữ số (kiểm cả giá trị chữ bé đọc: chỉ `{1}` của ô trống); fact đổi vòng 2: `01:219` 10 từ, `02:173` "Scientists think wolves helped Yellowstone's willows grow back." 8 từ. `fact_numbers`, `hint_too_long`, `hint_names_position`: 0 (validate).
- **Dòng `> dựa trên ô`:** 01–03 6/6; 04 7, 05 6, 06 7 (≥ 6/6 mỗi bài). Bump version: không còn thay đổi mới ngoài vòng 1.

**Việc còn theo người**
- **Q:** P1 (`03:360`, bắt buộc trước TTS). Tuỳ: O5, O31, O33, `02:389` "grass" → "plants".
- **R:** không việc bắt buộc. Tuỳ: P3 (`05:165`), O14, O20, O30, O32. Nên thêm `[CẦN KIỂM]` cá mập (nguồn IUCN) cho ví dụ `05:165`.
- **dev (A2/A3):** sau khi Q sửa `03:360`: chạy lại `validate` (kỳ vọng 0 `age_words_en`), `terms`; bảng dòng đỏ lần đầu; đo lại ký tự ô Học; sinh lại clip các khối đổi chữ vòng 2 (nhất là `02` ô đầu/ví dụ, `03:308`, `:228`, `:360`, `:543`, `06:197`, `:377`) trong lượt `run-vi.sh` duy nhất.
- **ios-dev:** không đổi gì mới so với vòng 1 (đáp án 06 q1 Sai, 03 q1 "all the sea otters", nhãn thẻ Chơi 02 EN, khoá thẻ sai 01 `q2_chain`, 03 `q3_more`); nhãn VI "chim ăn ong" (03 q3) nếu test dò chữ.
- **pm:** nhận `02:133` cảnh báo máy (P2); `[CẦN KIỂM]` mới cộng `cho-duy.md` mục 9: 01 thỏ gặm cỏ, 02 q3 thỏ không thú săn và Yellowstone làm nhẹ, 03 "very thick", 05 khỉ đột núi/humpback/cá mập, 06 rừng ngập mặn/dơi/IUCN loại IV–VI. Tick tiêu chí "Rubric" khi P1 xong (lưới đủ 6 hàng × 16 cột ở trên).

### phiên chính sau tester vòng 2 + dev A2 (10/12)
- Sửa trực tiếp (dòng chữ ngắn, không đổi điều được hỏi, không bump):
  - `03:360` P1 `explanation_correct.en` → "Yes! With none left in a place, it disappears there." (10 từ; VI giữ).
  - `02:141` ví dụ 1 → "a hunter is a predator; prey gets hunted" (7 từ; VI giữ).
  - `02:133` `rubric_lead_sentence` ("hare"): **nhận miễn** bằng dòng `> K1 (phiên chính 10/12…)` trước `image.brief` của `explore_hunt`. Lý do: câu chính đã chỉ tả cảnh, "hare" là tên con vật cụ thể, ý chính một cần nói con gì săn con gì để nối ô Up and down. Khuôn #12 04:147.
  - `05:165` cá mập: thêm `[CẦN KIỂM]` (IUCN / Pacoureau et al. 2021); giữ ví dụ.
- Đo lại: `validate --min-app-version 0.4.0 --key-points` chủ đề 0 lỗi, 7 cảnh báo (`md_needs_check` hết), miễn 1 chỗ; `terms` 3·3·3·3·2·3, 0 vượt trần; ý chính 6/6 như A2.
- Mục tuỳ chọn còn lại (O4, O5, O14, O20, O30–O33, `02:389` grass) không làm lô này, ghi nợ nhẹ.
- Kế: dev A3 + TTS EN/VI + build (một bản `run-vi.sh`, ghi `pgrep` và dòng PID ở đây); ios-dev soát test (không build) song song.

### dev pha A3 + TTS + build (10/12)
- Người chạy: dev pha A3 (phiên con của phiên chính), HEAD `3da20cf`, số liệu ở `/private/tmp/claude-501/s/235946646309/scratchpad/L11run/`. Không commit, không sửa `content/`, không đụng `apps/ios`. **Chưa TTS, chưa build: A3 có 1 dòng đỏ mới (bảng dưới), theo luật "có đỏ → dừng, báo lại, không TTS".**
- **Môi trường (15:30):** `pgrep -fl run-vi.sh` rỗng · `pgrep -fl 'content-cli|cli.ts'` rỗng · `pgrep -fl xcodebuild` rỗng. Swap used/free/total: đầu lượt 12 681 / 1 654 / 14 336 MB; cuối lượt 12 824 / **488** / 13 312 MB (free > 0,3 GB). Không `run-vi.sh` nào đã chạy; chưa có dòng PID.
- **A3 chặn: 1 ĐỎ (`images check`), còn lại đạt.**
  - `ids` (chủ đề + `anh-sang-bong-va-cau-vong`): 0 id mới, 0 id trống (rc 0).
  - `validate content --min-app-version 0.4.0 --key-points`: toàn kho **0 lỗi, 570 cảnh báo** (HEAD lô 11 584 → 572 pha A → 570). Chủ đề #14: 0 lỗi, **7** cảnh báo (6 bài + `_topic`, toàn `md_needs_check`; 1 chỗ `rubric_lead_sentence` miễn bằng dòng `>` = `02:133`). `anh-sang-bong-va-cau-vong`: 0 lỗi, 9 (toàn `md_needs_check`; 1 miễn). Hai bài Scientist trỏ vào (`vong-doi-va-sinh-san/08`, `trai-dat-dang-nong-len/08`): 0 lỗi, 7 cảnh báo (`md_needs_check`, 2 `experiment_topic_count`, 1 `rubric_lead_sentence` `08:224` ngoài lô, từ HEAD). Toàn kho: 2 `image_reuse_target_missing` cũ của *Sông, hồ* `01:410`, `06:330` (ngoài lô, từ HEAD, A5); 33 `key_point_picture` đều ở Explorer (ngoài lô, từ HEAD); **0 `key_point_picture`, `rubric_*`, `arrange_label_long`, `fact_numbers`, `age_words_en`, `hint_*`, `alt_words_en` ở #14 và ở #12**.
  - `terms` (trần 3) mặc định và `--unbold group` giống nhau: 01 **3** (food web, producers, consumers) · 02 **3** (predator, prey, hare) · 03 **3** (species, kelp, sea urchin) · 04 **3** (habitats, litter, pollution) · 05 **2** (orchid, endangered) · 06 **3** (nature reserve, native, replant); **0 bài vượt**. `anh-sang-bong-va-cau-vong`: 0 vượt. Cả kho Discoverer: mặc định **13 vượt**, `group` **30** (như pha A; HEAD 16 / 33; hàng ngoài chủ đề không đổi, trừ `ho-hap/03` `group` 7 → 8 vì `bare`, chờ pm).
  - Câu EN > 10 từ (kể cả `alt`, hint, feedback, explanation, ví dụ, nhãn): **0**; ví dụ > 8 từ: **0**. `fact.en` 0 chữ số. **Ô Học dài nhất (ký tự EN / VI; trần 235): 01 60 / 68 (`01:220` fact.vi) · 02 65 / 73 (`02:136`) · 03 54 / 62 · 04 61 / 66 · 05 60 / 58 · 06 65 / 71**; không ô nào gần trần.
  - Chữ cấm (`_topic.md` + phần Q thêm, chữ bé đọc, kể cả `alt`; trừ `>`, `image.brief`, `note`, Ghi chú): **0**. "you/your/we/chúng ta/bố mẹ/bạn": 0; "our" chỉ `06:526`, `:532` ("our game"); "nên"/"phải" còn lại đều nghĩa "vì vậy" / "không phải" (không giao việc cho bé).
  - `version` so `git show HEAD:`: **0 khối vượt HEAD + 1**, 0 khối mất. Bump (HEAD + 1): 01 q2 · 02 q3, q6 · 03 q1, q3 · 06 q1 (7 khối, khớp A2). Script cũng in `NOBUMP-CHANGED` cho khối đổi chữ hint/prompt/nhãn mà không bump (02 q1 sentence "The lynx hunts the hare. The hare is its {1}."; 03 q4 prompt; 05 q5 "humpback whales"; 06 q3 prompt "Which trees help it grow back best?"; thẻ Chơi 02 nhãn "Lynx go down…"; các khối Học `explore`): theo quy ước chỉ bump khi đổi điều được hỏi/đáp án, nên không phải vi phạm; **pm xem 02 q1 (câu điền mới, cùng đáp án `prey`)** có muốn bump không.
  - Ghép ý chính (`validate --key-points`) so `KeyPointPicturesTests.table`: **14/14 khớp** (#14 01 [2,3,4], 03 [1,3,4], 05 [1,2,4], 06 [1,2,4] có dòng; 02, 04 mặc định [1,2,3]; #12 8/8 giống HEAD). ios-dev không thêm dòng.
  - `anh-sang-bong-va-cau-vong/01`: `:33`, `:223` VI "các vật" (nợ #12) có trong cây làm việc; 0 lỗi; sẽ sinh clip VI khi TTS.
- **Dòng đỏ mới ở A3 (chặn):** `images check content/images/discoverer/bao-ve-thien-nhien content/images/discoverer/anh-sang-bong-va-cau-vong` (rc 0, 14 file chọn ảnh): lệch khung **0**, `image_small` **0**, **`image_reused` 2** (`twice_in_run`, TEMPLATE luật 11: Discoverer tối đa 1 lần/ảnh trong lượt Khởi động + Quiz). Chạy lại ở HEAD `3da20cf` (worktree tạm, cùng lệnh): 0, nên đây là lỗi mới của lô 11.
  - `01:431` bank `q2_chain` ↔ `q5` (`01:541`): cả hai `same_as learn.explore.explore_recall` (thỏ gặm cỏ) trong `luoi-thuc-an.json` (`q2.q2_chain`, `q5`). Ảnh thẻ q2 và ảnh câu q5 cùng lượt.
  - `02:324` bank `q1_predator` ↔ `q6`: cả hai `same_as learn.explore.explore_hunt` (linh miêu) trong `san-moi-va-can-bang-tu-nhien.json` (`q1.q1_predator`, `q6`). Do designer đổi `q6` từ ảnh cáo đỏ sang `explore_hunt` (con trỏ đúng brief q6 nhưng cùng ảnh với thẻ q1).
  - Ghi chú: các lượt `images check` lưu ở dev số trước (`L11/images.txt`) và dev pha A (`L11b/images.txt`) in "0 file chọn ảnh … image_reused 0" (kiểm trống, không có thư mục JSON ảnh trong lệnh); A2 không lưu đầu ra `images check` để đối chiếu; đây là lần đầu chạy đủ 14 file. Mục "designer" cũng báo `image_reused 0` từ lượt rỗng đó.
  - **Việc (designer, vùng `content/images/`; hoặc Q nếu đổi brief md):** (01) đổi `q2.q2_chain` hoặc `q5` sang một ảnh không có trong lượt Khởi động + Quiz của bài 01 (hai nơi dùng chung `explore_recall` phải về còn một); (02) đổi `q6` (hoặc `q1.q1_predator`) sang ảnh khác `explore_hunt`, ví dụ `learn.explore.explore_balance`/`explore_numbers` nếu không có trong lượt, hoặc `q6` về lại ảnh cáo đỏ; không thêm ảnh ngoài giấy phép. Sau đó dev A3 chạy lại (nhanh: `ids`, `images check`, 4 lệnh còn lại không đổi) rồi mới TTS + build. Nếu pm muốn nhận hai chỗ này làm cảnh báo (luật 11 chỉ là cảnh báo, SK-069 quyết định 1), ghi "nhận" và dev A3 chạy TTS ngay.
- **Bảng dòng đỏ lần đầu (dev số trước → A → A2 → A3), gồm ngoài lô** (HEAD `3da20cf` là mốc đầu):
| Lần đầu ở | `file:dòng` (lúc đó) · mã | Ai sửa | Kết quả chạy lại |
| --- | --- | --- | --- |
| dev số trước | `01:136`, `02:113`, `03:112`, `04:112`, `05:113`, `06:112` · `rubric_axis_question` ×6 | Q (01–03), R (04–06) | dev A: 0 |
| dev số trước | `02:130` · `rubric_lead_sentence` (prey mới, dạng định nghĩa) | Q | dev A `02:133` còn (predator, prey, hare) → A2 còn (`hare`) → phiên chính nhận miễn `> K1`; A3: miễn 1 |
| dev số trước | `03:129` · `rubric_lead_sentence` (species) | Q | dev A `03:132` còn → A2 hết; A3 0 |
| dev số trước | `04:130` · `rubric_lead_sentence` (habitats, shelter) | R | dev A: 0 |
| dev số trước | `06:129` · `rubric_lead_sentence` (nature reserve) | R | dev A: 0 |
| dev số trước | `01:178` · `rubric_term_ceiling` 5 > 3 (`kelp`, `predator`) | Q | dev A: 3; A3 3 |
| dev số trước | `04:546` · `rubric_term_ceiling` 4 > 3 (`shelter`) | R (+ phiên chính id mới `bare`, dev chuyển con trỏ ảnh) | dev A: 3; A3 3 |
| dev số trước | `06:164` · `rubric_term_ceiling` 4 > 3 (`seed carriers`) | R | dev A: 3; A3 3 |
| dev số trước | `04:274` · `arrange_label_long` (VI 24 > 21) | R | dev A: 0 |
| dev số trước | `05:226` · "we can help" ngoài ô cuối 06 | R | dev A: 0 |
| dev số trước | `05:132` fact "about eight years"; `06:252` "must"; `06:380` "should"; `02:189` dozens, `03:131` thickest, `06:150` whole (K16) | R, Q | dev A: 0 `fact_numbers`; fact 0 chữ số |
| dev số trước | `04:180`, `05:140`, `:142`, `:196`, `:198`, `06:160`, `:194` · ví dụ > 8 từ | Q, R | dev A: 0; A3 0 |
| dev số trước | `02:168` câu chính ô 3 gồm hai câu 11 từ cộng; `05:150` | Q, R | mỗi câu ≤ 10 từ; A3 câu > 10 từ = 0 |
| dev số trước | `05:140`, `:142` (hai ví dụ Việt Nam), `06:150` chỉ Việt Nam (G5) | R | tester vòng 2 nhận (bảng châu lục) |
| dev số trước | 13 bài Discoverer ngoài lô vượt K14 (mốc `terms`) | không sửa (ngoài lô) | không bài ngoài lô tăng; riêng `ho-hap/03` `group` 7 → 8 (`bare`), pm quyết |
| dev số trước | `anh-sang-bong-va-cau-vong/01:33`, `:223` "mọi vật" (nợ #12) | Q | dev A: "các vật" (EN giữ); A3 0 lỗi |
| dev A | `01:426`, `01:347`, `03:423`, `02` q3, `02` q6 · khoá ảnh lệch md ↔ JSON (thiếu `q2_chain`, `q3_more`; mồ côi `q2_predator`, `q3_moon`) | designer (5 con trỏ) | A2: 0 thiếu, 0 mồ côi; **nhưng chạy A3 thấy 2 `image_reused` mới do chính các con trỏ này (bảng chặn trên)** |
| dev A | `04` vocab `shelter` → `bare` (id mới `ce9cd1e5-acb9-497e-9b00-1edb497f34ed`) | phiên chính (id) + dev (JSON `vocab.shelter` → `vocab.bare`) | A2, A3: 0 id trống, 0 mồ côi |
| A2 | `03:360` câu EN 11 từ; `02:141` ví dụ 9 từ | phiên chính | A3: 0 |
| A2 | `02:133` `rubric_lead_sentence` (`hare`) | phiên chính nhận miễn `> K1` | A3: miễn 1 chỗ |
| A3 | `01` `q2_chain` ↔ `q5`; `02` `q1_predator` ↔ `q6` · `image_reused` `twice_in_run` ×2 | **chờ** designer (hoặc pm nhận) | chưa sửa |
- Không chạy: `import`, `images fetch`, TTS EN, `run-vi.sh` (chưa dán dòng `pgrep` TTS VI, chưa có PID), `build` phẳng/`--split`, `publish --dry-run`, `check-pack`, `check-bundle`. Chưa có `content_version`, mã gói `bao-ve-thien-nhien`, `anh-sang-bong-va-cau-vong`, và `L11run/flags.txt` (cờ nghe lại chưa có).
- → designer: hai cặp trên. → pm: sửa hay nhận; có phát sinh `image_reused` ở lô 10 hay lô 9 không (lượt dev A3 lô 10 đã in 15 file, 0).

### ios-dev 10/12 (test lô 11)
(ios-dev 10/12. Chỉ sửa `apps/ios`, chỉ code test: **chưa build, chưa chạy test, không simulator** vì dev chạy `tts`/`build` song song; chỉ `swiftc -parse` ba file sửa (không biên dịch, không xcodebuild): đạt. Không `content/`. Không commit.)

**Đối chiếu md với test:** ý chính 6/6 khớp `KeyPointPicturesTests.table` theo dev A2 (01 [2,3,4], 03 [1,3,4], 05 [1,2,4], 06 [1,2,4]; 02, 04 mặc định [1,2,3]): **không thêm, sửa, xoá dòng nào**, chỉ thêm chú thích SK-160 trên bốn dòng `bao-ve-thien-nhien/*`. Kiểu Chơi, `layout`, khoá thẻ/giỏ không đổi (01 giỏ, 02 `cycle`, 03 `row`, 04 `axis`, 05 giỏ, 06 `row`); định dạng quiz không đổi (06 q1 vẫn `true_false`, nay đáp án Sai). Gói hiện có trong `content/.build/pack` (topic `e5a6919d…`, version `bae95a434e74`) **còn là bản cũ** (01 q2 còn `q2_predator`, 02 còn "Fewer lynx", 03 q3 còn `q3_moon`, 06 q1 `answer: true`): tester phải chạy sau khi dev build xong.

**Grep `apps/ios` (test, app; bỏ `TestContent`, `.build`, `build/`)**: `q2_predator`, `q2_chain`, `q3_moon`, `q3_more`, `chim trảu`, `chim ăn ong`, `shelter`, `lynx`, `Fewer/More lynx`, `Fewer hares`, `Hares go`, `sea otter`, `one species`, `one kind of living`, `kind of rock`, `Moon gets brighter`, `Seed carriers`, `kẻ mang hạt`, `Ruộng trồng`, `predator`, `kelp`, `urchin`, `beaver`, `pangolin`, slug sáu bài: **0 chỗ gắn** ngoài bảng `KeyPointPicturesTests`. Chỗ chạm chủ đề: `SK098NatureUITests` (bản đồ 6 bài theo `syllabus.json`; bài 5 giỏ `tray_taken` "Taken too much"; bài 6 `row`, thẻ "Birds drop seeds", "New native trees", q1 `true_false`: đều còn trong md, đáp án đọc từ gói) **không sửa test**, chỉ chú thích; `SK116ArrangeLabelsUITests.testSK098Lesson6ShortNamesWhole` (nhãn 06 không đổi) không sửa; `ContentPackTests:115` (6 bài) khớp; `InfoPlistTests` `nature_keepers` "Nature keepers cards"/"Thẻ loài giữ thiên nhiên" khớp `_topic.md:348`; `JourneySegmentTests:83` (oakYear 4) không đổi. `SK116…testEveryDiscovererBoard` lọc theo `SK116_TOPICS`: 4 bảng (02 `cycle`, 03 `row`, 04 `axis`, 06 `row`).

**File đổi (3)**
- `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: hằng `natureKey`; chú thích lô 11; **mới** `testNaturePackRebuiltForSK160` (không mở app: gói có 01 q2 `q2_chain` không `q2_predator`; 02 bảng `cycle` có "Lynx go up", "Hares go down", "Lynx go down"; 03 q1 đáp án đúng "all the sea otters", q3 có `q3_more` không `q3_moon`; 06 q1 `true_false` đáp án Sai; bắt gói chưa build lại), `testNatureLesson1BasketsToReward` (bài 01 *Food webs*: 2 giỏ, 4 ô Học, q2 `fill_blank_bank`, q4 `order_sequence`, Tổng kết đối chiếu gói, `word_list` nên không `grassland`; ảnh `sk160-n1-*`), `testEveryNatureLessonOpensItsPlay` (6 bài mở thẳng Chơi; ảnh `sk117-play-na1…6`).
- `apps/ios/ScienceKidsUITests/SK098NatureUITests.swift`: chỉ chú thích SK-160.
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`: chỉ chú thích SK-160 trên khối #14 (giá trị không đổi).

*Quyết định:* chơi trọn **bài 01** (giỏ) chứ không 05: 05 và 06 đã được `SK098…testLesson5BasketsToReward` / `testLesson6ArrangeRowToReward` chơi tới Thưởng (06 đi qua q1 đổi đáp án); 01 có q2 đổi thẻ sai và chưa test nào chơi tới Thưởng. Brief gợi ý 02 nhưng 02 là bảng `cycle`, không phải giỏ; nhãn mới của 02 do `testNaturePackRebuiltForSK160` (dữ liệu) và `SK116…testEveryDiscovererBoard` (đo chữ trên máy) kiểm. Test kiểm gói tách riêng để báo rõ "gói chưa build lại" thay vì lỗi lạ giữa lượt chơi.

**Lệnh cho tester (chỉ iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`)**

*Trước khi chạy:* dev đã `tts` + `build` xong (phẳng + `--split`), có `VIDONE`; `pgrep -fl "content-cli|cli.ts|run-vi.sh"` và `pgrep -fl xcodebuild` rỗng; swap free ≥ 0,5 GB (không đủ thì ghi nợ "chưa chạy simulator"). Build một lần từ `apps/ios`:
```
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData 2>&1 | tee build/sk160-build.log
```
Mong `** TEST BUILD SUCCEEDED **`; đỏ biên dịch ở 3 file trên thì trả ios-dev. Rồi `xcrun simctl boot 3E0435D8-0B03-460B-B11D-6C953E81D0EA`; có tool simulator thì VOLUME_DOWN 20 lần.

*Test (từ `apps/ios`):*
```
TEST_RUNNER_SK_MUTE_AUDIO=1 \
TEST_RUNNER_SK116_TOPICS=living-things-and-the-environment \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -derivedDataPath build/DerivedData -resultBundlePath build/sk160.xcresult \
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
  -only-testing:ScienceKidsUITests/SK098NatureUITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testNaturePackRebuiltForSK160 \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testNatureLesson1BasketsToReward \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryNatureLessonOpensItsPlay \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK098Lesson6ShortNamesWhole \
  2>&1 | tee build/sk160.log
```
Xong `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA` (không `shutdown all`).

*Thời lượng ước:* build 1–5 phút; unit ~5 phút (lô 10: `ContentPackTests` chiếm phần lớn); SK098 3 test ~4 phút (bản đồ ~30 s, bài 5 giỏ ~95 s, bài 6 `row` ~95 s); SK117 3 test ~2,5 phút (kiểm gói vài giây, bài 01 ~100 s, mở Chơi 6 bài ~35 s); SK116 `testEveryDiscovererBoard` 4 bảng ~2 phút (lô 10: 9 bảng 247 s) cộng `testSK098Lesson6ShortNamesWhole` ~30 s. **Tổng test ≈ 14 phút** (cộng build ≈ 15–19 phút). Thiếu giờ thì tối thiểu: `KeyPointPicturesTests`, `ContentPackTests`, `InfoPlistTests`, ba test SK117 mới, `SK116…/testEveryDiscovererBoard` (≈ 9 phút).

*Chưa kiểm:* máy khác iPhone 16, iPad, VoiceOver; nghe clip VI mới (tắt tiếng).

### designer A3 fix (10/12)
`images check content/images/discoverer/bao-ve-thien-nhien content/images/discoverer/anh-sang-bong-va-cau-vong` (lần trước tôi chạy không kèm thư mục JSON nên kiểm trống; dev đúng). Hai `twice_in_run` do con trỏ pha A, sửa mỗi chỗ một con trỏ, không ảnh mới:
- 01 `luoi-thuc-an.json`: `q2.q2_chain` → `learn.explore.explore_web` (giấy dải nối cây và thú, hợp "chuỗi thức ăn"); `q5` giữ `explore_recall` (thỏ). **Cần Q/R đổi md `01:~431`**: `image.brief`/`alt` của `q2_chain` (hiện "Dùng lại `explore_recall`, thỏ gặm cỏ") sang `explore_web` (alt gợi ý: "Plants and animals joined by many thin paper strips").
- 02 `san-moi-va-can-bang-tu-nhien.json`: `q6` → `arrange.arrange_fewer_lynx` (ảnh giấy cắt riêng, hợp câu "Không có linh miêu"; trong lượt Khởi động + Quiz chưa dùng); `q1_predator` giữ `explore_hunt`. **Cần Q/R đổi md `02:518`** brief/alt `q6` (hiện "Dùng lại `explore_hunt`" linh miêu bước trên tuyết) sang `arrange_fewer_lynx`, và dòng `02:288`, `02:605`, `02:615` nói q6 dùng `explore_hunt`.
- Kết quả: `images check`: 14 file chọn ảnh · lệch khung 0 · image_small 0 · image_reused 0 (twice_in_run 0); `validate --min-app-version 0.4.0`: 0 lỗi, 0 `image_reused`/`image_reuse_target_missing`.

### phiên chính sau designer A3 fix (10/12)
- Md cập nhật theo con trỏ mới (brief, alt, ghi chú số chỗ dùng): 01 `q2_chain` → `explore_web` (alt "Plants and animals joined by many thin paper strips"); 02 q6 → `arrange_fewer_lynx` (alt "One lynx, two hares and young plants"); ghi chú 02 dòng "Ảnh hiện trong lượt", "Số chỗ dùng", "Ghi chú cho dev"; 01 dòng 347, 658. Không đổi chữ câu hỏi, không bump.
- Đo lại: `images check content/images/discoverer/bao-ve-thien-nhien content/images/discoverer/anh-sang-bong-va-cau-vong` → 14 file, `image_reused` 0; `validate --min-app-version 0.4.0` chủ đề 0 lỗi, 7 cảnh báo.
- **Bài học lô 11:** `images check` phải kèm thư mục JSON ảnh (`content/images/...`); chạy chỉ thư mục md in "0 file chọn ảnh" là lượt kiểm trống. Ai báo `image_reused 0` phải dán số file kiểm.
- 02 q1 (câu điền mới, cùng đáp án `prey`): không bump — vẫn hỏi cùng một điều.
- Kế: dev A3 chạy lại từ đầu bước chặn rồi TTS + build.

### dev A3 lượt 2: TTS VI (10/12)
- Chạy lại A3 chặn sau designer fix: `ids` 0 mới, `images check` (kèm thư mục JSON) 14 file, `image_reused` 0, validate #14 0 lỗi 7 cảnh báo, #12 0 lỗi 9, toàn kho 0 lỗi 570, `terms` 0 vượt (mặc định và `group`), ý chính 14/14 khớp, version 0 vượt HEAD + 1, câu > 10 từ 0, chữ cấm 0. TTS EN xong 15:36 (#14 172 s; #12 1 s, EN không đổi).
- `pgrep -fl 'content-cli|cli.ts|run-vi'` lúc 15:36 trước khi khởi động VI: **(rỗng)**; `pgrep -fl xcodebuild` rỗng. Swap used/free/total 14 486 / 874 / 15 360 MB.
- TTS VI: dev A3 lô 11, bắt đầu 15:36:28, PID 19269
- VIDONE 16:25:35 (không FAIL; PID 19269, bắt đầu 15:36:28; #14 2 904 s, `anh-sang-bong-va-cau-vong` 38 s). Swap sau VI 18 698 / 758 / 19 456 MB.
- Clip EN (mới / dùng lại): #14 **113** / 548 (661); #12 0 mới (EN không đổi). Clip VI: #14 **111** / 547 (658); #12 **1** mới / 879 (880) (câu "các vật"). Cảnh báo chuẩn hoá VI: #14 6, #12 1; EN 0. `variants.json` +712 dòng, 0 xoá (139 249 → 139 961).
- Cờ nghe lại (VI mới): **14 `asr`, 0 `long_pause`**, chữ đầy đủ ở `L11run/flags.txt`. Theo bài: 01 ×3 (rong biển) · 02 ×1 · 03 ×2 · 04 ×3 ("trơ trụi") · 05 ×4 ("ít", "voọc Cát Bà") · 06 ×1 ("Cốt-xta Ri-ca"); #12 0.
- Build 6 bước (`L11run/run-build.sh`) đã khởi động 16:26, đang chạy khi ghi dòng này; kết quả `content_version` và mã gói ghi sau.

### phiên chính: kết quả build lô 11 (10/12)
- `L11run/run-build.sh`, 273 file, `--min-app-version 0.4.0 --require-lang en,vi`, ảnh 5 643. Sáu bước exit 0: `build` phẳng (67 s, 16:26:45), `build --split` (59 s), `publish --dry-run` (51 s), `check-pack` phẳng (1 723 s, 16:57:19), `check-pack` remote (2 771 s, 17:43:30), `check-bundle` (457 s, 17:51:07), `ALLDONE`.
- `content_version` gói phẳng `a11dcdffb83d`, gói tách `1b8e75e57a36`. Không publish thật.
- Kế: tester một lượt iPhone 16 theo `### ios-dev 10/12 (test lô 11)`.

### tester lượt simulator (10/12)
- Máy: iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một lượt, không chạy lặp. Trước chạy `pgrep` xcodebuild, run-vi.sh, content-cli/cli.ts đều rỗng.
- Lệnh đúng mục `### ios-dev 10/12 (test lô 11)`: `build-for-testing` (BUILD_RC=0) rồi `test-without-building`, `SK_MUTE_AUDIO=1`, `SK116_TOPICS=living-things-and-the-environment`, danh sách `-only-testing` đầy đủ (không chạy bộ tối thiểu).
- Kết quả (`xcresulttool get test-results summary`): **136 pass · 0 fail · 0 skip** (136 test), `** TEST EXECUTE SUCCEEDED **`. Phần test chạy khoảng 10 phút 20 giây (17:52 → 18:03 gồm cả build).
- Swap trước: used 14 074 / free 1 286 / total 15 360 MB; sau: used 14 889 / free 1 495 / total 16 384 MB.
- Gói đã kiểm: phẳng `a11dcdffb83d` (33 chủ đề, 0 rejected), chủ đề `living-things-and-the-environment`; gói tách `1b8e75e57a36` không kiểm trên máy (dev đã `check-pack` remote).
- Log: `apps/ios/build/sk160-build.log`, `apps/ios/build/sk160.log`; xcresult `apps/ios/build/sk160.xcresult`.
- Chưa kiểm: máy khác iPhone 16, iPad, VoiceOver, nghe clip VI mới (tắt tiếng).
- **Kết luận: ĐẠT.** Đã tick "Test iOS xanh".
- Xác nhận lại từ xcresult: `testNaturePackRebuiltForSK160` pass 0,13 s; `testNatureLesson1BasketsToReward` pass 1 phút 46 s; `testEveryNatureLessonOpensItsPlay` pass 31 s; `SK116…testEveryDiscovererBoard` pass 1 phút 46 s; `testSK098Lesson6ShortNamesWhole` pass 37 s. Simulator đã tắt (0 máy Booted).

### pm nghiệm thu (10/12)
(pm 10/12) Đối chiếu 17 tiêu chí: **16/17 tick**. Chưa tick: ô commit (phiên chính tick sau khi commit `2e12b42`). Trạng thái `done` theo lệnh phiên chính.

**Bằng chứng theo ô (tóm tắt)**
- Rubric: tester vòng 2 dán lưới đủ **6 hàng × 16 cột**, mỗi ô T có `file:dòng`, kết luận ĐẠT, 0 ô nặng (8 ô nặng vòng 1 N1–N5 đều hết). `rubric_axis_question` 6 → 0; dòng tự chấm 6/6.
- Chữ cấm, giọng, châu lục, số liệu: tester vòng 1 và 2 (cả `alt`): chữ cấm 0; "We can" / "Em có thể" đúng một chỗ `06:202–203`; `you/your/chúng ta/must/should` 0; ô hy vọng 03, 04, 05 có `file:dòng`; 0 tên nước cạnh việc hại; 0 dự báo (sau O18); ≥ 6 vùng, 0 ô chỉ Việt Nam; `fact` 0 chữ số, ≤ 10 từ; K16 Đ 6/6.
- Máy: K14 5·3·2·4·2·4 → **3·3·3·3·2·3** (mặc định = `--unbold group`), 0 vượt; Discoverer vượt trần cả nhóm 16 → 13 (mặc định), 33 → 30 (`group`); Scientist 17 không đổi; ngoài lô chỉ `ho-hap/03` `group` 7 → 8 (pm nhận). `validate` toàn kho 0 lỗi, 584 → 570 cảnh báo; chủ đề 21 → 7 (chỉ `md_needs_check`), miễn 1 (`02:138`); 0 `key_point_picture`, 0 `image_reuse_target_missing` ở chủ đề và hai bài Scientist trỏ vào. Ô Học dài nhất 73 ký tự (trần 235).
- `version`: 6 khối HEAD + 1 (01 q2 · 02 q3, q6 · 03 q1, q3 · 06 q1; pm grep `version: 2` ra đúng 6 chỗ; dòng "7 khối" ở A2, A3 là đếm nhầm, danh sách khớp). `id` cũ duy nhất bỏ là khối `shelter` (có lý do), id mới `bare`.
- Ảnh: 0 ảnh ngoài mới; chỉ chuyển con trỏ trong JSON chọn ảnh (designer 5 con trỏ pha A + 2 con trỏ A3). Khoá `tray_grass` (*Đại dương* 08) và `explore_plant` (Scientist `trai-dat-dang-nong-len/08`) còn. `images check` kèm thư mục JSON: 14 file, lệch khung 0, `image_small` 0, `image_reused` 0.
- `run-vi.sh`: đủ ba bằng chứng, **đúng thứ tự** trong mục `### dev A3 lượt 2: TTS VI`: dòng `pgrep` rỗng lúc 15:36 → dòng `TTS VI: dev A3 lô 11, bắt đầu 15:36:28, PID 19269` → dòng `VIDONE 16:25:35` (nhắc lại cùng PID, cùng giờ bắt đầu). Một bản, không chạy trùng. VI 2 904 s (#14) + 38 s (#12).
- TTS và build: EN 113 clip mới (#12 0), VI 111 + 1 (#12 "các vật"); 14 cờ `asr`, 0 `long_pause`; `variants.json` +712 / 0. Sáu bước exit 0; gói phẳng `7ccc7932621c` → **`a11dcdffb83d`**, tách `dadf1abd4498` → **`1b8e75e57a36`**. Không publish thật.
- iPhone 16: 136/136 pass (tester tick); swap trước/sau đã ghi (trống 1 286 / 1 495 MB).
- **Bản cuối chưa qua tester rubric** (phiên chính và designer sửa sau tester vòng 2): `03:360` (10 từ), `02:142` ví dụ 1, dòng miễn `02:138`, `[CẦN KIỂM]` cá mập `05:167`; con trỏ ảnh 01 `q2_chain` → `explore_web`, 02 q6 → `arrange_fewer_lynx` (md brief, `alt` theo). pm đọc lại cả sáu chỗ: không đổi điều được hỏi, không thêm thuật ngữ (A3 đo lại K14 không đổi), ảnh mới trong lượt không trùng; lượt simulator chạy trên bản này.

**Bảng dòng đỏ lần đầu (dev số trước → A → A2 → A3, cộng tester vòng 1)**
| Lần đầu ở | `file:dòng` | Mã | Ai sửa | Kết quả |
| --- | --- | --- | --- | --- |
| dev số trước | `01:136`, `02:113`, `03:112`, `04:112`, `05:113`, `06:112` | `rubric_axis_question` ×6 | Q (01–03), R (04–06) | dev A: 0 |
| dev số trước | `04:130`, `06:129` | `rubric_lead_sentence` | R | dev A: 0 |
| dev số trước | `03:129` | `rubric_lead_sentence` (species) | Q | dev A còn (`03:132`) → Q vòng 2 → A2: 0 |
| dev số trước | `02:130` | `rubric_lead_sentence` (predator, prey) | Q | dev A còn → A2 còn vì "hare" → phiên chính miễn `> K1` `02:138` (pm nhận) → A3: 0 đỏ, miễn 1 |
| dev số trước | `01:178` | `rubric_term_ceiling` 5 > 3 (`kelp`, `predator`) | Q | dev A: 3; A3: 3 |
| dev số trước | `04:546` | `rubric_term_ceiling` 4 > 3 (`shelter`) | R (+ phiên chính id `bare`, dev con trỏ ảnh) | dev A: 3; A3: 3 |
| dev số trước | `06:164` | `rubric_term_ceiling` 4 > 3 (`seed carriers`) | R | dev A: 3; A3: 3 |
| dev số trước | `04:274` | `arrange_label_long` (VI 24 > 21) | R | dev A: 0 |
| dev số trước | `05:226` | luật ticket: "We can" ngoài ô cuối 06 | R | dev A: 0 |
| dev số trước | `05:132`, `02:189`, `03:131`, `06:150` | K16 (số, "dozens", "thickest", "whole" trong `fact`) | R, Q | dev A: 0 chữ số trong `fact` |
| dev số trước | `01:441`, `06:252`, `06:380` | luật ticket: "must", "should" | Q, R | dev A: 0 |
| dev số trước | `04:180`, `05:140`, `:142`, `:196`, `:198`, `06:160`, `:194` | ví dụ > 8 từ | Q, R | dev A: 0; A3: 0 |
| dev số trước | `05:140–142`, `06:150` | G5 (nghiêng Việt Nam) | R | tester vòng 1, 2: 0 ô chỉ Việt Nam |
| dev số trước | `anh-sang-bong-va-cau-vong/01:33`, `:223` | nợ #12 VI "mọi vật" | Q | dev A: "các vật"; tester vòng 1 đạt; 1 clip VI mới |
| dev A | `01` q2, q1; `02` q3, q6; `03` q3 (JSON chọn ảnh) | khoá ảnh md ↔ JSON lệch (thiếu `q2_chain`, `q3_more`; mồ côi `q2_predator`, `q3_moon`) | designer | A2: 0 thiếu, 0 mồ côi (nhưng sinh 2 dòng `image_reused`, xem A3) |
| dev A | `04:569` | vocab `shelter` → `bare`, id | phiên chính + dev | A2, A3: 0 id trống, id cũ 0 chỗ |
| dev A (ngoài lô) | `ho-hap/03-tho-khi-chay-nhay.md:466`, `:469`, `:473` | K14 `--unbold group` 7 → 8 (`bar`) | không sửa, pm nhận | A2, A3: 8 (nợ) |
| tester vòng 1 | `04:129–203`, `05:129–205`, `06:113–203` | K5 (N1, N2, N3) | R | tester vòng 2: Đ |
| tester vòng 1 | Quiz `04`, `05`, `06` (0/8, 0/8, 1/8) | K10 thiếu `> dựa trên ô` (N4) | R | tester vòng 2: Đ (≥ 6/6 mỗi bài) |
| tester vòng 1 | `02:133`, `03:132` | K1 (N5) | Q, phiên chính | như hai dòng `rubric_lead_sentence` trên |
| A2 | `03:360` | `age_words_en` (11 từ) | phiên chính | A3: 0 |
| A2 | `02:141` | ví dụ > 8 từ (9) | phiên chính | A3: 0 |
| A3 lượt 1 | `01:431` ↔ `01:541`; `02:324` ↔ `02:518` | `image_reused` `twice_in_run` ×2 | designer (JSON) + phiên chính (md brief, `alt`) | A3 lượt 2: 14 file, 0 |
| ngoài lô (từ HEAD) | `song-ho-va-vong-tuan-hoan-nuoc/01:410`, `/06:330` | `image_reuse_target_missing` | không sửa | còn (nợ A5 cũ) |

**Nợ nhẹ còn lại (ghi `autopilot.md` A5, soát ở vòng soi lại sau GĐ 2)**
- O4 (`01` q4 ngựa vằn, sư tử không có ở ô Học; DOK 2 chấp nhận), O5 (`fact` lệch ý ô `01:181`, `:200`, `02:135`, `:154`, `03:134`, `05:155`), O14 (`04:27`, `06:27` ý 1 tên đứng đầu), O20 (`05` q4 đề lộ nguyên nhân, lựa chọn "sea too salty").
- O30–O33: K11 lựa chọn lấp chỗ cần ảnh mới (`03:383–391`, `04:328`, `05:391–407`, `:499`, `06:362–378`); `multi_choice` một đáp án mà "Pick all" (`02:391`, `06:387`); giải thích thiếu vì/nên (`02:348`, `:489`, `:522`, `05:522`, `:554`, `06:326`); K4 thiếu so sánh cho "cân bằng" (02) và rác trôi, nước bẩn (04).
- `02:389` đề q3 còn "grass" (ô Học nói "plants"); ảnh `q3_bare` có hang thỏ (thỏ tuyết không đào hang).
- `bare` làm `ho-hap/03` `--unbold group` 7 → 8.
- Thêm từ pm: P3 `05:165` ví dụ cá mập lặp ý ví dụ 2 và lộ thẻ Chơi `tray_shark`; `02:142` ví dụ 1 hai vế nối bằng dấu chấm phẩy (K6 nhẹ); ghi chú `03:635` còn "nghe thử VI 'chim trảu'" (ghi chú, không vào gói); **tên riêng lệch cách viết**: chủ đề này "Cốt-xta Ri-ca" (`06:201`, `:622`, `_topic.md:214`), *Đại dương* 06 và Scientist *Khí hậu* 07 viết "Cô-xta Ri-ca" (`dai-duong/06:223–225`, `khi-hau-tren-trai-dat/07:400`); content-editor thống nhất một cách (đề xuất "Cô-xta Ri-ca", đã có phiên âm) và sinh lại 1 clip VI (đang có cờ `asr`).

**`[CẦN KIỂM]` mới của lô** (dòng cờ 6 bài HEAD 49 → **52**; `_topic` 9 → 9, mục "Còn mở" chỉ đánh số lại): `01:164` thỏ gặm cỏ nhiều lần trong ngày (thay răng thỏ); `01:183` "rong biển khổng lồ" thay "tảo bẹ" (cùng nguồn); `01:219` krill nay "nhiều loài cá voi" (dòng nguồn cũ `:221`); `02:176` sói Yellowstone làm nhẹ, có câu thay sẵn; `02:195` bọ rùa bỏ "hàng chục"; `02:405` thỏ không thú săn gặm trụi (chưa nguồn riêng cho thỏ tuyết); `03:136` lông rái cá "rất dày"; `05:137` đười ươi bỏ số năm; `05:147` khỉ đột núi (thay sao la) và voọc Cát Bà; `05:167` cá mập bị đánh bắt quá mức; `05:196` cá voi lưng gù quay lại khi ít con bị bắt hơn (câu q5 nay riêng cá voi lưng gù, dòng cũ `:535`); `06:144` khu bảo tồn "người ta không chặt cây, bắt con vật" (IUCN loại IV–VI); `06:156` rừng ngập mặn trồng lại "ở nhiều nơi"; `06:175` dơi mang hạt ban đêm, chim ban ngày. Đã cộng `cho-duy.md` mục 9.

**Bài học lô 11**
- **`images check` phải kèm thư mục JSON ảnh** (`content/images/<nhóm>/<chủ đề>`). Chạy chỉ thư mục md in "0 file chọn ảnh … `image_reused` 0": đó là lượt kiểm trống. Lô này hai lượt "0" trước A3 (dev số trước `L11/images.txt`, dev pha A `L11b/images.txt`) và lượt của designer đều trống, nên hai `image_reused` do chính con trỏ pha A sinh ra chỉ lộ ở A3, làm TTS trễ một vòng. Từ lô sau: ai báo `image_reused 0` phải dán **số file đã kiểm**; đổi con trỏ ảnh ở pha nào thì chạy `images check` đủ ngay pha đó.
- Đếm khối bump bằng grep `version: 2` rồi mới ghi số (A2, A3 ghi "7" cho danh sách 6).
- Dev A3 lô này lập bảng dòng đỏ theo cột như brief: giữ mẫu.
- Bản cuối có sửa sau tester vòng 2 thì ghi rõ chỗ (lô này đã ghi), pm đọc lại từng chỗ trước khi tick.
