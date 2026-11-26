# SK-071 · Dạng Chơi dễ hơn cho Explorer: xếp vào giỏ (`sort_into_groups`) thay khay "mỗi nhóm một món"

Trạng thái: todo (Duy chốt 25/11: hướng B, bỏ món bẫy, làm mẫu Explorer #1 trước; xem "Quyết định đã ghi") · Ngày: 2026-11-25 · Phụ trách: designer → dev, ios-dev → content-editor · Tester: tester
Nguồn: Duy nhận xét 25/11 ("bắt chọn 3 đáp án, một con biết bay, một con biết đi, một con biết bơi, hơi khó cho 5–7 tuổi"); [SK-026](SK-026-quiz-formats-by-age.md) mục `sort_into_groups`; [SK-040](SK-040-ios-explorer-mode.md) dòng 34; [SK-043](SK-043-lesson-screens-picture-book.md) dòng 8; [SK-047](SK-047-quiz-system-wave-1.md) câu hỏi mở 4; [SK-059](SK-059-play-shelf-zoom-drag.md); `technical-plan.md` bảng block (dòng "Chơi · `sort_into_groups` · Explorer Chơi"); canvas `design/play-ui/project/Explorer-Play.dc.html`; [docs/quiz-system-proposal.md](../quiz-system-proposal.md) câu 5.

## Mục tiêu

Bé 5–7 tuổi chưa đọc được làm trọn phần Chơi của mọi bài Explorer bằng một quyết định mỗi lần chạm, có phản hồi ngay từng hình. Muốn vậy, Chơi Explorer đổi từ khay `build_tray` (chọn đủ một món mỗi nhóm) sang xếp hình vào giỏ có hình (`sort_into_groups`), đúng như canvas `Explorer-Play` đã vẽ.

## Hiện trạng (rà ngày 25/11)

**Câu Duy thấy nằm ở phần Chơi, không ở Quiz.** Quiz Explorer không có câu `multi_choice` nào. Luật `rules.json › explorer.authoring.quiz_formats` chỉ cho `single_choice`, `true_false`, `order_sequence`. Đếm trên 64 bài: 244 `single_choice`, 251 `true_false`, 37 `order_sequence`. Luật `multi_choice_correct_spread` chỉ áp cho Discoverer và Scientist. Câu "một con biết đi, một con biết bơi, một con biết bay" là khay Chơi của `sinh-vat-song-o-dau/02` ("Chọn ba con vật di chuyển khác nhau"). `goi-ten-va-nhom-dong-vat/01` cũng dùng ba nhóm đi, bay, bơi.

**Cả 64 bài Explorer đều dùng cùng một kiểu khay:**

| Kiểu | Số bài | Luật đạt |
| --- | --- | --- |
| 3 nhóm bắt buộc, khay 3 chỗ | 57 | đủ ba nhóm, mỗi nhóm ít nhất một món, không có món bẫy |
| 2 nhóm bắt buộc, khay 3 chỗ | 4 (`bau-troi-ngay-va-dem/03`–`06`) | đủ hai nhóm, chỗ thứ ba là món bất kỳ không phải bẫy |
| 2 nhóm bắt buộc, khay 2 chỗ | 3 (`goi-ten…/04`, `sinh-vat…/01`, `/03`) | đủ hai nhóm, không có món bẫy |

Mỗi kệ có 6–8 hình, trong đó 2–4 món bẫy thuộc nhóm `limit`. Mọi khay dùng `success_when: all_required_and_no_limit`. Khay phải đạt thì mới hiện mũi tên sang Quiz (`PlayStep.trayRow`). Khay không tính vào sao; khi xong được cộng XP `xp_game_complete`.

**Vì sao khó với bé 5–7 tuổi.** Một khay buộc bé làm sáu việc cùng lúc:
1. Nghe một câu nêu ba điều kiện. Ví dụ `messages.start`: "Em tìm một con biết đi, một con biết bơi, một con biết bay nhé."
2. Nhìn 6–8 hình trên kệ trung tính (SK-031). Kệ không gợi ý hình nào thuộc nhóm nào.
3. Tự xếp từng hình vào nhóm trong đầu.
4. Nhớ nhóm nào đã có, nhóm nào còn thiếu. Có chip nhóm giúp, nhưng chip là chữ kèm chấm màu.
5. Lập kế hoạch cho 3 chỗ: hai con cùng biết đi là mất một chỗ.
6. Tự sửa khi khay đầy. App chỉ báo "Hết chỗ rồi!" hoặc "Em còn thiếu một con biết bay". App không chỉ ra con nào bị thừa, nên bé phải tự đoán con nào cần bỏ ra.

Bước 4 tới 6 là phần khó nhất. Đó là xếp loại theo nhiều nhóm cùng lúc, cộng thêm một bài toán phủ đủ nhóm dưới giới hạn số chỗ. Chúng không phải kiến thức khoa học của bài.

Ở khoảng 11 khay, câu mở đầu không nêu tên các nhóm, dù luật đạt vẫn đòi đủ từng nhóm. Đó là `bau-troi…/02`, `cay-quanh-em/02`, `/03`, `/04`, `/06`, `co-the-cua-em/02`, `noi-song-tren-trai-dat/03`, `/05`, `/08`, `thoi-tiet-va-cac-mua/05`, `/06`. Ví dụ `bau-troi…/02` nói "chọn ba con vật thức ban đêm", nhưng luật đòi một con mắt to, một con ngủ treo ngược và một con phát sáng.

**Kế hoạch ban đầu đã là xếp vào nhóm.** `technical-plan.md` ghi Chơi Explorer dùng `sort_into_groups`. SK-026 đã định cách chơi: chạm thẻ rồi chạm nhóm, mỗi nhóm có hình đại diện, thẻ sai nảy về và linh vật đọc gợi ý. Canvas `Explorer-Play` đã vẽ màn này: 4 con vật, 3 giỏ chim, cá, thú, dòng "Đã xếp n/4". SK-040 tạm dùng `build_tray` của Discoverer vì schema v1 chưa có `sort_into_groups`. Sau đó SK-043 để `sort_into_groups` tới sau beta. SK-047 câu 4 ("giữ sau beta hay kéo lên Đợt 2") vẫn mở.

## Các dạng đã cân nhắc

| | Dạng | Bé làm gì | Tải nhận thức | Chấm, engine, test vector | Công app iOS | Công nội dung (64 bài) | DOK |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **B** (khuyến nghị) | **Xếp vào giỏ** `sort_into_groups` | Chạm một hình (app đọc tên) rồi chạm giỏ có hình, hoặc giữ kéo hình vào giỏ. Đúng thì hình nằm lại trong giỏ, sai thì hình nảy về và linh vật nói gợi ý. Xong khi xếp hết 4–6 hình | **Thấp–vừa.** Mỗi lần chỉ một quyết định: hình này vào giỏ nào. Không phải nhớ chỗ trống, không phải bỏ hình ra. Mỗi hình có phản hồi ngay | Hàm mới `sortIntoGroups` và vector mới `sort-into-groups.json` (~12 ca). Không đụng điểm Quiz; Chơi vẫn chỉ cho XP khi xong | **Vừa–lớn.** Block mới trong ContentModel, màn mới dựng từ canvas, dùng lại kéo, xem to, gợi ý tay của SK-059 | **Vừa.** Phần lớn đổi máy móc: nhóm `required` thành giỏ, món thành thẻ. Phải viết thêm một câu gợi ý cho mỗi thẻ (~320 câu) và chọn hình giỏ (lấy ảnh ví dụ ở ô Học) | 1–2, như khay hiện tại |
| A | Giữ khay, thêm **ô có tên nhóm** | Khay có 3 ô đã gắn hình và tên nhóm. Thả hình vào thì hình tự rơi vào ô của nhóm nó. Ô đã có hình thì hình mới nảy về, kèm câu "Đã có con biết đi rồi" | Vừa. Bé không phải nhớ nhóm nào còn thiếu, nhưng vẫn phải tìm đủ ba nhóm trên một kệ có bẫy | Sửa `buildTray` (thêm luật "ô nhóm đã đầy"), thêm ca vào vector `build-tray` | Vừa | Thấp: thêm hình ô nhóm, sửa vài câu nhắn | 1–2 |
| C | **Tách thành chuỗi câu chọn một** | Ba lượt liền: "Con nào biết bay?", rồi "biết bơi", rồi "biết đi"; mỗi lượt chọn 1 trong 3 hình | **Thấp nhất** | Dùng lại cách chấm `single_choice` | Thấp: dùng lại `ExplorerQuestionStep` trong Chơi | Cao: soạn lại 64 × 3 lượt và chọn mồi sai cho từng lượt | 1 |
| D | **Có/không từng hình** | App hỏi một nhóm ("Con này biết bay không?"); bé chạm ✓ hoặc ✗ cho từng hình | Thấp, nhưng mỗi kệ thành 6–8 câu Đúng/Sai | Như `true_false` lặp lại | Thấp–vừa | Vừa: một câu cho mỗi hình, ba nhóm thì ba vòng | 1 |
| E | **Ghép hình với hình** | Nối con với thức ăn, hoặc mẹ với con, bằng chạm–chạm | Vừa | Engine mới | Vừa | Chỉ hợp vài bài (`chuoi-thuc-an/02`, `lon-len/02`) | 1–2 |
| A0 | Chỉ sửa nội dung (tạm thời) | Hạ mọi khay xuống 2 nhóm và 2 chỗ; nêu tên nhóm trong câu mở đầu | Vừa: bớt một nhóm nhưng vẫn phải lập kế hoạch và tự bỏ hình ra | Không đổi | Không | Thấp–vừa | 1–2 |

"Nghe rồi chọn" (app đọc tên nhóm, bé chạm hình) là C cộng phần nghe. Explorer đã tự đọc ở mọi màn nên không tách thành một dạng riêng.

**Vì sao chọn B:**
- Dồn sức của bé vào đúng kiến thức của bài là xếp loại. Bỏ phần nhớ chỗ, lập kế hoạch và tự sửa trên khay.
- Phản hồi từng hình ngay khi chạm, như D4 của SK-026 ("chạm là trả lời, chấm ngay"). Câu gợi ý gắn với đúng hình bé vừa xếp sai, nên bé biết mình sai ở đâu.
- Đúng kế hoạch gốc (technical-plan, SK-026, canvas `Explorer-Play`) nên không lệch tài liệu. Đóng luôn câu hỏi mở 4 của SK-047 cho phần Chơi.
- Phần lớn dữ liệu khay hiện có đổi thẳng sang được: nhóm, món, hình, nhãn EN/VI đều giữ lại.
- C và D dễ hơn nhưng trùng Quiz (đã có 244 `single_choice` và 251 `true_false`), nên phần Chơi mất tính "chơi". A rẻ hơn B nhưng giữ kệ có bẫy và luật "đủ nhóm", tức vẫn còn bước 2 và 5 ở mục Hiện trạng.

**Cơ sở tham khảo.** Đây là nguyên tắc chung, không chép thiết kế của app nào.
- Trẻ dưới khoảng 6 tuổi thường gom đồ theo nét giống nhau tổng thể. Khả năng xếp theo một tiêu chí, rồi phối hợp nhiều tiêu chí, tăng dần từ 6 đến 8 tuổi (Smith & Kemler 1977; nghiên cứu xếp loại hai chiều ở trẻ 4–8.5 tuổi). B hỏi một tiêu chí cho mỗi hình. Khay hiện tại đòi phối hợp ba nhóm cùng lúc.
- Bộ nhớ làm việc của trẻ 5–7 tuổi nhỏ. Câu mở đầu nêu ba điều kiện, cộng việc theo dõi ba chỗ, là quá nhiều.
- Trẻ 3–6 tuổi chạm và kéo một tay trên máy tính bảng khá tốt, độ chính xác tăng theo tuổi (Vatavu, Cramariuc & Schipor 2015). Vì vậy B giữ cả chạm–chạm lẫn giữ–kéo như SK-059.

## Khuyến nghị (B), làm theo hai bước

**Bước 1: format, app và một chủ đề mẫu.**
- Làm block `sort_into_groups` cho Chơi.
- Đổi chủ đề Explorer #1 *Gọi tên và nhóm động vật* (8 bài, có khay đi, bay, bơi) sang dạng mới.
- Chạy trên iPhone 16. Duy chơi thử (và cho bé chơi thử nếu được) rồi chốt.

**Bước 2: đổi 56 bài còn lại**, mỗi lô một chủ đề. App vẫn đọc được `build_tray` ở Explorer cho tới khi đổi xong, để không bài nào hỏng giữa chừng.

**Hình dạng đề xuất** (dev chốt và ghi vào ticket):

```
type: sort_into_groups
prompt.*            một câu ≤ 8 từ EN, ví dụ "Put each animal in its home."
messages.start.*    câu mở đầu; nêu cách chơi, không cần nêu tên từng giỏ (giỏ có hình và tự đọc tên)
messages.done.*     câu khen khi xếp xong
#### group <key>    2–3 giỏ: label.* · color · image.* (bắt buộc ở Explorer)
#### item <key>     4–6 thẻ: label.* · group · image.* · feedback.* (gợi ý khi xếp sai, không nói đáp án)
```

**Luật cốt lõi (Duy 25/11): thẻ sai không bao giờ vào giỏ, và bé không bao giờ phải bỏ thẻ ra.**

Duy: "khi chọn câu sai không bỏ vô giỏ, bỏ vô rồi phải uncheck thì nó sẽ confuse, trẻ không biết chơi". Từ đó có bốn luật:
1. Giỏ chỉ nhận thẻ đúng nhóm. Chạm giỏ sai, hay kéo thả vào giỏ sai, thì thẻ trượt về chỗ cũ trên kệ. Thẻ không nằm trong giỏ dù chỉ một khoảnh khắc.
2. Thẻ đã vào giỏ là xong, bị khoá. Chạm thẻ trong giỏ chỉ đọc lại tên. Không có cách bỏ thẻ ra: không chạm để bỏ, không kéo ra, không có action VoiceOver "Bỏ ra".
3. Giỏ không giới hạn số thẻ. Không có thông báo "Hết chỗ rồi". Không có luật "đủ mỗi nhóm một món".
4. Bé không bao giờ bị kẹt. Mọi thẻ đều có đúng một giỏ, nên cứ xếp đúng từng thẻ là sẽ xong.

Khác với khay `build_tray` hiện tại: ở khay, món sai vẫn lên khay, và bé phải tự nhận ra rồi chạm để bỏ ra. Khay Discoverer giữ nguyên cách cũ.

**Luật chơi và chấm** (tester viết vector; Swift chạy vector):
- Chạm một thẻ thì thẻ được nhấc lên và app đọc tên thẻ. Chạm một giỏ thì xếp thẻ đang nhấc vào giỏ đó. Kéo thẻ thả vào giỏ cũng xếp như vậy.
- Xếp đúng: thẻ vào giỏ và khoá ở đó, app đọc tên giỏ.
- Xếp sai: thẻ không vào giỏ mà trượt về chỗ cũ trên kệ, linh vật đọc `feedback` của thẻ, số lần sai của thẻ tăng 1. Thẻ vẫn ở trạng thái chưa xếp; bé chạm lại thẻ đó để thử tiếp.
- Một thẻ sai lần thứ 2: giỏ đúng sáng lên. Bé vẫn phải tự xếp; giống `max_tries: 2`.
- Chạm giỏ khi chưa nhấc thẻ nào: nhắc "Em chạm một hình trước nhé".
- Xong khi mọi thẻ đã vào giỏ. Lúc đó hiện mũi tên sang Quiz.
- Không tính sao. XP `xp_game_complete` như cũ. Số lần sai lưu cục bộ để PM xem lại sau playtest, không gửi đi.
- Không có món bẫy (Duy 25/11), ở mọi bài Explorer. Khay hiện tại dùng bẫy để phân biệt "vật sống / không sống", "do người làm ra"…; ý đó để Quiz lo. Khi đổi một bài, content-editor kiểm Quiz của bài: nếu ý phân biệt đó chưa có câu nào hỏi thì ghi đề xuất vào ticket; không tự thêm câu trong ticket này. Schema `sort_into_groups` không có `role` và không có nhóm `limit`.

**Câu `feedback` của thẻ:** một câu ≤ 8 từ EN, chỉ chỗ cần nhìn và không nói đáp án. Đúng kiểu `hint` hiện có, ví dụ "Look! Does it have feathers?" trong canvas.

**Hình giỏ:** lấy một ảnh ví dụ ở ô Học của bài (cách đối chiếu với mẫu). Ảnh đó không được là một trong các thẻ. Mỗi ảnh vẫn dùng tối đa ba chỗ trong một bài (TEMPLATE luật 7). Không cần vẽ hình mới.

## Phạm vi

**designer**
- Dựng màn Chơi Explorer `sort_into_groups` từ canvas `Explorer-Play`, theo bộ A2 và SK-059, cho iPhone 16 (844) và iPad.
- Vẽ đủ các trạng thái: bắt đầu, thẻ đang nhấc, đang kéo, xếp đúng, xếp sai nảy về, giỏ sáng sau hai lần sai, xong, chế độ giảm chuyển động.
- Giỏ có hình và tên; 2 giỏ và 3 giỏ cùng vừa một hàng.
- Chốt việc chạm thẻ là "nhấc lên" hay "xem to" như SK-059, rồi ghi vào spec. Đề xuất: chạm là nhấc lên và đọc tên; xem to bằng một nút kính lúp nhỏ trên thẻ.
- Giữ kệ trung tính: không có màu nhóm trên thẻ trước khi bé xếp.

**tester**
- Viết vector `packages/content-schema/test-vectors/sort-into-groups.json`, ít nhất 12 ca.
- Phải có các ca: xếp đúng; xếp sai; sai hai lần thì giỏ sáng; chạm giỏ khi chưa nhấc thẻ; nhấc thẻ khác thay thẻ đang nhấc; xong; khoá không có trong block thì báo lỗi `unknown_item` hoặc `unknown_group`.
- Ca cho luật cốt lõi:
  - xếp sai thì `placed` không đổi và thẻ vẫn chưa xếp;
  - xếp một thẻ đã nằm trong giỏ vào giỏ khác thì không đổi gì (thẻ khoá);
  - chuỗi mười lần xếp sai rồi mới xếp đúng vẫn tới `done`;
  - không có hành động "bỏ ra" trong đầu vào của vector.

**dev**
- Thêm block `sort_into_groups` vào `block.schema.json`, zod, contract test và fixture, theo README content-schema mục "Thêm một block type mới".
- Thêm `rules.json › explorer.authoring.play_types: ["sort_into_groups"]`. Discoverer và Scientist giữ `build_tray`.
- `content-cli validate` kiểm ở Explorer:
  - 2–3 giỏ, 4–6 thẻ, mỗi giỏ có ít nhất 1 thẻ;
  - giỏ và thẻ đều có `image`;
  - mọi thẻ có `feedback`;
  - ảnh giỏ không trùng ảnh thẻ.
- Trong lúc chuyển dần, `build_tray` ở Explorer chỉ là cảnh báo `explorer_play_legacy`, không chặn build.
- `build` xuất block mới vào gói.

**ios-dev**
- Thêm `SortIntoGroups` vào ContentModel.
- Thêm `sortIntoGroups` vào LessonEngine; hàm phải chạy qua vector chung.
- Viết màn `ExplorerSortStep` theo spec của designer. Dùng lại phần kéo, xem to và gợi ý tay của SK-059.
- Tự đọc theo `voice_mode` và D4: đọc tên thẻ khi nhấc, tên giỏ khi xếp đúng, `feedback` khi xếp sai.
- VoiceOver: mỗi thẻ có action "Xếp vào <tên giỏ>" cho từng giỏ.
- Màn Chơi Explorer chọn view theo kiểu block. Màn `build_tray` của Discoverer không đổi.

**content-editor**
- Bước 1: đổi 8 khay của Explorer #1 sang `sort_into_groups`.
  - Nhóm `required` thành giỏ; món của các nhóm đó thành thẻ, giữ 4–6 thẻ và chia đều giữa các giỏ.
  - Bỏ món bẫy và ghi lý do bằng dòng `>`.
  - Viết `feedback` cho từng thẻ.
  - Chọn ảnh giỏ từ ô Học.
  - Sửa `messages.*` và mục Ghi chú cho hoạ sĩ (bảng số chỗ dùng mỗi ảnh).
- Bước 2: làm như vậy với 56 bài còn lại, mỗi lô một chủ đề.
- Cập nhật mục `build_tray` / Chơi của `content/TEMPLATE.md` cho Explorer.

**pm**
- Sửa `technical-plan.md` (bảng block: Explorer Chơi = `sort_into_groups`, có ở GĐ 0).
- Ghi kết luận vào SK-026, SK-040, SK-043 và câu 4 của SK-047.
- Nghiệm thu sau tester.

## Ngoài phạm vi

- Dùng `sort_into_groups` trong **Quiz** Explorer (SK-026 để GĐ 2). Chờ playtest phần Chơi rồi mới quyết (câu hỏi 4).
- Khay Discoverer và Scientist: giữ `build_tray`.
- Dạng E (ghép hình với hình), `hotspot_image`, `label_diagram`.
- Android.
- Màn Học Explorer và câu "Bé có biết?" (SK-070, phiên khác đang làm). Ticket này không đụng `ExplorerLearnStep`.
- Nội dung Discoverer #10 (SK-068, chưa commit).

## Tiêu chí nghiệm thu

Bước 1:
- [ ] **Vector:** `sort-into-groups.json` có ít nhất 12 ca và đủ các ca ở mục Phạm vi › tester. Swift `sortIntoGroups` qua 100% số ca. Chạy unit test SKKit trên iPhone 16 (chỉ máy đó).
- [ ] **Schema:** fixture `sort_into_groups` hợp lệ thì qua; fixture 4 giỏ, 1 giỏ hay 7 thẻ thì `validate` báo lỗi. Khay `build_tray` cũ ở Explorer chỉ cho cảnh báo `explorer_play_legacy`, `build` vẫn ra gói.
- [ ] **Luật Explorer:** bỏ `feedback` ở một thẻ, hoặc dùng ảnh giỏ trùng ảnh thẻ, thì `validate` báo lỗi đúng mã.
- [ ] **Nội dung #1:** 8 bài của *Gọi tên và nhóm động vật* dùng `sort_into_groups`.
  - Mỗi bài có 2–3 giỏ và 4–6 thẻ; mọi thẻ có `feedback` ≤ 8 từ EN và không chứa tên đáp án.
  - `validate` 0 lỗi; `check-pack` OK.
- [ ] **Chơi trên iPhone 16, bài `goi-ten-va-nhom-dong-vat/01`:**
  - Chạm con chim rồi chạm giỏ "Biết bơi": thẻ nảy về, linh vật đọc gợi ý của con chim; dấu phản hồi sai theo cách Explorer của SK-044.
  - Chạm lại con chim rồi chạm giỏ "Biết bơi" lần nữa: giỏ "Biết bay" sáng lên.
  - Xếp đúng hết các thẻ: hiện câu khen và mũi tên sang Quiz.
  - Chạm giỏ khi chưa nhấc thẻ: nghe câu nhắc.
- [ ] **Sai không vào giỏ (luật cốt lõi):** trên bài `goi-ten-va-nhom-dong-vat/01` sau khi đổi (giỏ đi, bay, bơi; bỏ bẫy thì còn 4 thẻ: chó, mèo, vẹt yến phụng, cá vàng). Bài `sinh-vat-song-o-dau/02` kiểm lại ở bước 2.
  - chạm con mèo rồi chạm giỏ "Biết bay": con mèo không xuất hiện trong giỏ lúc nào, trượt về đúng chỗ cũ trên kệ;
  - kéo con mèo thả vào giỏ "Biết bay": kết quả như trên;
  - xếp đúng con mèo vào "Biết đi", rồi chạm con mèo trong giỏ: chỉ nghe tên, con mèo vẫn ở trong giỏ; giữ và kéo con mèo trong giỏ: không nhấc ra được;
  - không màn nào có câu "Hết chỗ rồi", "Em chạm vào để bỏ ra" hay nút bỏ ra.
- [ ] **Kéo:** giữ 0,3 giây rồi kéo một thẻ vào giỏ đúng thì thẻ được xếp; thả ra ngoài giỏ thì thẻ trượt về kệ.
- [ ] **Giảm chuyển động:** bật Reduce Motion thì thẻ về chỗ không nảy, giỏ sáng không nhấp nháy.
- [ ] **VoiceOver:** mỗi thẻ đọc tên và có action "Xếp vào …" cho từng giỏ. Nhãn thẻ không lộ tên giỏ (đối chiếu SK-054). Thẻ đã vào giỏ không có action nào.
- [ ] **iPad:** 3 giỏ và 6 thẻ vừa một màn, không phải cuộn.
- [ ] **Không hỏng bài cũ:** một bài Explorer chưa đổi (ví dụ `cay-quanh-em/01`) vẫn chơi khay cũ tới Quiz. Một bài Discoverer vẫn dùng `build_tray` như trước.
- [ ] **Tài liệu:** `technical-plan.md`, `content/TEMPLATE.md`, SK-026, SK-047 câu 4 đã ghi kết luận.

Bước 2:
- [ ] Cả 64 bài Explorer dùng `sort_into_groups`, `validate` không còn cảnh báo `explorer_play_legacy`, `check-pack` OK.
- [ ] Chơi trọn ít nhất 1 bài mỗi chủ đề trên iPhone 16.

## Phụ thuộc

- SK-059 (kéo và xem to ở kệ Chơi; đã có trong app).
- SK-054 (nhãn VoiceOver lộ đáp án) dùng chung cách xử lý.
- Không phụ thuộc SK-069, SK-070. Có thể làm song song, nhưng không sửa chung file `ExplorerLearnStep`.
- *(PM 25/11, nghiệm thu SK-070 lô 0)* SK-070 lô 1 cũng sửa 8 file bài của #1 (mục Học, `fact`). Hai phiên không sửa cùng một file một lúc: SK-070 lô 1 làm #2 trước, #1 sau khi bước 1 ở đây soạn xong #1 (hoặc ngược lại, ai vào trước ghi vào ticket mình). Bảng hệ quả SK-070 lô 0 có dòng dựa vào khay Chơi cũ của #4 (món bẫy chim cánh cụt bài 1, gấu trắng bài 2; lời nhắn cá voi bài 2; nhóm vượn, hồng hoàng bài 3; món cò bài 4; cá hề bài 5): khi bước 2 đổi Chơi của #4, content-editor rà lại các dòng đó.

- *(content-editor 25/11)* SK-070 lô 1 đã sửa mục Học (thêm `fact`, dòng `>`; không đụng khối `### tray`) của 8 bài `goi-ten-va-nhom-dong-vat/01`–`08` ngày 25/11 (thêm gợi ý câu q2 bài 07).
- *(PM 25/11)* [SK-072](SK-072-play-tray-refuse-wrong-fade-zoom.md) đã làm khay Explorer hiện tại chỉ cần chọn đủ món đúng (`success_when: fill_no_limit`, không đòi mỗi nhóm một món, bỏ chip nhóm); món sai (`limit`) không vào khay ở mọi nhóm tuổi. Khi Duy thử mẫu #1 của SK-071, so với khay SK-072. SK-071 vẫn giữ, không huỷ. Phần sửa khay #1 của SK-072 sẽ bị bước 1 ở đây thay.
- *(PM 25/11, nghiệm thu SK-072)* Bỏ luật "đủ nhóm" làm Chơi mất ý chính ở **19 bài Explorer**; danh sách đầy đủ ở SK-072 mục "Nghiệm thu PM (25/11)". Dạng giỏ phải lấy lại ý đó: mỗi nhóm `required` thành một giỏ.
  - Bước 1 lấy lại `goi-ten-va-nhom-dong-vat/03` (`all_birds_fly`), `/06`.
  - Bước 2 lấy lại 17 bài:
    - `cay-quanh-em/01`–`05`;
    - `chuoi-thuc-an/01`–`03`. Riêng `/03` hợp với dạng xếp thứ tự hơn: content-editor đề xuất cách làm khi tới chủ đề này;
    - `co-the-cua-em/01` (`humans_not_animals`);
    - `lon-len/01`, `/05`, `/06`;
    - `noi-song-tren-trai-dat/08`;
    - `nui-song-va-bien/01`, `/02`, `/04`, `/06`.
  - Mỗi lô cũng rà các dòng `>` ngoài khối khay còn tả Chơi theo nhóm. SK-072 để lại các dòng này ở `cay-quanh-em/02` và `_topic.md`, `sinh-vat-song-o-dau/06`, `noi-song-tren-trai-dat/05`, `/08`, `note` của `animals_live_anywhere`.

## Quyết định đã ghi

- 25/11 (phiên nghiên cứu): câu Duy nhắc là khay Chơi, không phải Quiz. Quiz Explorer không có `multi_choice` và giữ nguyên.
- **Duy chốt 25/11:**
  1. Hướng B, xếp vào giỏ `sort_into_groups`. Không làm A, C, A0.
  2. Bỏ món bẫy ở Chơi Explorer, cả `sinh-vat-song-o-dau/01` và `/03`.
  3. Làm mẫu Explorer #1 (8 bài) trước, Duy thử xong mới đổi 56 bài.
  4. Luật cốt lõi: thẻ sai không vào giỏ; thẻ đã vào giỏ không phải bỏ ra ("bỏ vô rồi phải uncheck thì trẻ không biết chơi"). Ghi ở mục Khuyến nghị và có tiêu chí nghiệm thu riêng.
- Câu hỏi cũ số 4 (đưa `sort_into_groups` vào Quiz Explorer) Duy chưa trả lời. Theo khuyến nghị: để sau khi Duy thử mẫu #1, mở ticket riêng nếu cần.

## Câu hỏi còn mở

- (designer, không chờ Duy) Ở dạng mới, chạm thẻ trên kệ là nhấc lên. Xem to (SK-059) chuyển sang nút kính lúp hay giữ lâu: designer chốt và ghi spec.

## Nguồn tham khảo ngoài

- Vatavu, Cramariuc & Schipor (2015), *Touch interaction for children aged 3 to 6 years*, IJHCS 74: [dblp](https://dblp.org/rec/journals/ijmms/VatavuCS15.html), [bộ dữ liệu](https://raduvatavu.usv.ro/projects/ChildrenTouchInput).
- Smith & Kemler (1977), về việc trẻ nhỏ xếp loại theo nét giống tổng thể: [PDF](https://cogdev.sitehost.iu.edu/labwork/smith_kemler1977.pdf).
- Chiến lược xếp loại hai chiều theo tuổi (4–6, 6–8.5): [PMC3307002](https://pmc.ncbi.nlm.nih.gov/articles/PMC3307002).
