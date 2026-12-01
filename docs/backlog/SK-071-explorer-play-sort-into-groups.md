# SK-071 · Dạng Chơi dễ hơn cho Explorer: xếp vào giỏ (`sort_into_groups`) thay khay "mỗi nhóm một món"

Trạng thái: in_progress (*29/11 sáng, PM:* **bước 2 gần xong**: vector, `play_mode`, app từng giỏ một, 49 bài đổi giỏ (57/64), 10/10 chủ đề chơi trọn trên iPhone 16; còn 7 bài chờ SK-080, 12 ảnh mới, Duy duyệt màn một giỏ và các chốt qua đêm; bước 1 vẫn chờ Duy ba tiêu chí máy thật. Chi tiết `docs/overnight-2026-11-29.md`) · Trước: review (**28/11 chiều: Duy đã thử mẫu #1 và chốt quyết định 8, 9, 10 của [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md): bước 2 gộp thêm chế độ "từng giỏ một" (xem "Quyết định đã ghi", mục 28/11 chiều). Khay `build_tray` bỏ trước ở [SK-078](SK-078-remove-build-tray.md); bước 2 (đợt 10 của SK-074) mở `in_progress` sau SK-078. Ba tiêu chí máy thật (Giảm chuyển động, VoiceOver, iPad) vẫn chờ Duy.** Trước đó 28/11: PM nghiệm thu bước 1 trừ phần của Duy, xem "Nghiệm thu PM bước 1 (28/11)" cuối ticket) · Lịch sử: (27/11 lượt 3: PM nghiệm thu phần đợt 2; Duy chốt 25/11: hướng B, bỏ món bẫy, làm mẫu Explorer #1 trước; xem "Quyết định đã ghi". 27/11: bước 1 phần máy và màn ở đợt 2, nội dung #1 ở đợt 4 của [SK-074](SK-074-update-old-lessons-to-template.md); bước 2 là đợt 10, chạy sau SK-075 G1–G5. 27/11: dev, tester, designer, ios-dev xong phần đợt 2, chưa chạy simulator; PM chốt `play_types` vào `rules.json` ở đợt 4, Quyết định 16–18) · Ngày: 2026-11-25 · Phụ trách: designer → dev, ios-dev → content-editor · Tester: tester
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

**Bước 2: đổi 56 bài còn lại**, mỗi lô một chủ đề. ~~App vẫn đọc được `build_tray` ở Explorer cho tới khi đổi xong, để không bài nào hỏng giữa chừng.~~ *(28/11 chiều: hết hiệu lực. Duy chốt bỏ khay trước ở SK-078; 56 bài chưa đổi tạm không có Chơi, đi Học → Quiz, tới khi đổi giỏ. Bước 2 còn gộp chế độ "từng giỏ một", xem Quyết định đã ghi.)*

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
- Khay Discoverer và Scientist: ~~giữ `build_tray`~~ *(28/11 chiều: Duy bỏ khay ở mọi nhóm, SK-078; Chơi mới cho Discoverer ở [SK-079](SK-079-discoverer-play-by-topic-route.md), vẫn ngoài ticket này)*.
- Dạng E (ghép hình với hình), `hotspot_image`, `label_diagram`.
- Android.
- Màn Học Explorer và câu "Bé có biết?" (SK-070, phiên khác đang làm). Ticket này không đụng `ExplorerLearnStep`.
- Nội dung Discoverer #10 (SK-068, chưa commit).

## Tiêu chí nghiệm thu

Bước 1:
- [x] **Vector:** `sort-into-groups.json` có ít nhất 12 ca và đủ các ca ở mục Phạm vi › tester. Swift `sortIntoGroups` qua 100% số ca. Chạy unit test SKKit trên iPhone 16 (chỉ máy đó). *(27 case; Swift 27/27; LessonEngine 24 test xanh trên iPhone 16, phiên chính 27/11. PM 27/11)*
- [x] **Schema:** fixture `sort_into_groups` hợp lệ thì qua; fixture 4 giỏ, 1 giỏ hay 7 thẻ thì `validate` báo lỗi. Khay `build_tray` cũ ở Explorer chỉ cho cảnh báo `explorer_play_legacy`, `build` vẫn ra gói. *(content-schema 196/196; fixture mẫu sau lượt 2 qua `validate` 0 lỗi ở chủ đề Explorer; 64 cảnh báo `explorer_play_legacy`. PM 27/11)*
- [x] **Luật Explorer:** bỏ `feedback` ở một thẻ, hoặc dùng ảnh giỏ trùng ảnh thẻ, thì `validate` báo lỗi đúng mã. *(tester đợt 2 dựng trên bản chép `goi-ten-va-nhom-dong-vat/01`: `sort_feedback_required`, `sort_image_required`, `sort_image_reused` hai kiểu, đúng dòng. PM 27/11)*
- [x] **Nội dung #1:** 8 bài của *Gọi tên và nhóm động vật* dùng `sort_into_groups`. *(tester đợt 4: 8/8 bài, 35/35 thẻ có `feedback` ≤ 8 từ; phiên chính 28/11 sau lượt sửa: `validate` 0 lỗi, `explorer_play_legacy` 56, `check-pack` OK. PM 28/11)*
  - Mỗi bài có 2–3 giỏ và 4–6 thẻ; mọi thẻ có `feedback` ≤ 8 từ EN và không chứa tên đáp án.
  - `validate` 0 lỗi; `check-pack` OK.
- [x] **Chơi trên iPhone 16, bài `goi-ten-va-nhom-dong-vat/01`:** *(`SK071RealLessonUITests.testPlayOnRealLesson` pass 28/11; dấu gấp góc đo bằng đầu dò `refused`. Duy vẫn thử trên máy thật. PM 28/11)*
  - Chạm con chim rồi chạm giỏ "Biết bơi": thẻ nảy về, linh vật đọc gợi ý của con chim; dấu phản hồi sai theo cách Explorer của SK-044.
  - Chạm lại con chim rồi chạm giỏ "Biết bơi" lần nữa: giỏ "Biết bay" sáng lên. Nhấc một thẻ khác chưa sai lần nào thì giỏ tắt sáng; nhấc lại con chim thì giỏ sáng lại (Quyết định 10, 27/11).
  - Xếp đúng hết các thẻ: hiện câu khen và mũi tên sang Quiz.
  - Chạm giỏ khi chưa nhấc thẻ: nghe câu nhắc.
- [x] **Sai không vào giỏ (luật cốt lõi):** trên bài `goi-ten-va-nhom-dong-vat/01` sau khi đổi (giỏ đi, bay, bơi; bỏ bẫy thì còn 4 thẻ: chó, mèo, vẹt yến phụng, cá vàng). Bài `sinh-vat-song-o-dau/02` kiểm lại ở bước 2. *(`testWrongNeverGoesIn` pass 28/11. PM 28/11)*
  - chạm con mèo rồi chạm giỏ "Biết bay": con mèo không xuất hiện trong giỏ lúc nào, trượt về đúng chỗ cũ trên kệ;
  - kéo con mèo thả vào giỏ "Biết bay": kết quả như trên;
  - xếp đúng con mèo vào "Biết đi", rồi chạm con mèo trong giỏ: chỉ nghe tên, con mèo vẫn ở trong giỏ; giữ và kéo con mèo trong giỏ: không nhấc ra được;
  - không màn nào có câu "Hết chỗ rồi", "Em chạm vào để bỏ ra" hay nút bỏ ra.
- [x] **Kéo:** kéo một thẻ vào giỏ đúng thì thẻ được xếp; thả ra ngoài giỏ thì thẻ trượt về kệ, không đọc gợi ý, không có dấu sai, không tính lần sai (Quyết định 11, 27/11). Luật kéo và khoá chạm theo [SK-073](SK-073-play-tray-pick-button-and-drag.md) mục A, B, không theo "giữ 0,3 giây" cũ (sửa 27/11). *(`testDrag` pass 28/11. PM 28/11)*
- [ ] **Giảm chuyển động:** bật Reduce Motion thì thẻ về chỗ không nảy, giỏ sáng không nhấp nháy. *(28/11: phần máy đo được đạt, `testReduceMotionIsImmediate` (thẻ về và vào ≤ 0,5 s). "Không nảy, không nhấp nháy" chỉ thấy bằng mắt: **Duy** kiểm khi thử mẫu)*
- [ ] **VoiceOver:** mỗi thẻ đọc tên và có action "Xếp vào …" cho từng giỏ. Nhãn thẻ không lộ tên giỏ (đối chiếu SK-054). Thẻ đã vào giỏ không có action nào. *(28/11: nhãn giỏ và nút giỏ mini "Put in …" có assert trong XCUITest (`SK071SortUITests`, pass); thẻ đã xếp không có action: tester đọc code ở đợt 2; máy quét `alt` SK-054 trên #1: 0 dòng. Nghe bằng VoiceOver thật: **Duy**)*
- [ ] **iPad:** 3 giỏ và 6 thẻ vừa một màn, không phải cuộn. *(**Duy** kiểm máy thật; bài 5 là bài 3 giỏ 6 thẻ. iPhone 16 đã vừa một màn, ảnh `sk071r-20-lesson5-baskets`)*
- [x] **Không hỏng bài cũ:** một bài Explorer chưa đổi (ví dụ `cay-quanh-em/01`) vẫn chơi khay cũ tới Quiz. Một bài Discoverer vẫn dùng `build_tray` như trước. *(`testOldTrayLessonToQuiz` pass; khay Discoverer qua `SK047FlowUITests` và SK073. PM 28/11)*
- [x] **Tài liệu:** `technical-plan.md`, `content/TEMPLATE.md`, SK-026, SK-047 câu 4 đã ghi kết luận. *(`technical-plan.md` B4.2 PM 27/11; `TEMPLATE.md` khung `sort_into_groups` content-editor đợt 4; SK-026, SK-040, SK-043, SK-047 câu 4 PM 28/11)*

Bước 2 (*28/11 chiều: thêm phần "từng giỏ một", làm phần máy trước rồi mới đổi 56 bài*):
- [x] **Vector từng giỏ một** *(ios-dev 29/11: Swift `sortIntoGroups` qua **34/34** case, `LessonEngineTests` xanh trên iPhone 16; xem "Kết quả ios-dev bước 2 (29/11)". 29/11: phần vector đạt — tester gộp 7 ca 028–034 `confirmed`, T5–T8 ghi ở README test-vectors; `check-vectors` 8 file 177 case, tình huống bắt buộc 84/84; `run-reference` 177/177. Swift chưa có `current_group`: 3 test `LessonEngineTests` đỏ trên iPhone 16 lượt SK-078, chờ ios-dev bước 2)*: `sort-into-groups.json` thêm khoảng 6 ca cho chế độ `one_group_at_a_time` (`current_group` trong trạng thái; xếp đúng; xếp sai; giỏ đủ → đóng và mở giỏ kế; sai 2 lần cộng dồn trong một giỏ → các thẻ đúng của giỏ sáng; giỏ cuối bé vẫn chạm từng thẻ, không thể sai; mọi giỏ đóng → `done`). 27 ca cũ không đổi. Swift qua 100%.
- [x] **`rules.json › explorer.authoring.play_mode: "one_group_at_a_time"`** (đ); Discoverer không có khoá này (3 giỏ cùng lúc, SK-079). *(dev 29/11, dev chốt qua đêm, Duy xem lại: đặt ở **`explorer.play_mode`** (cấp nhóm tuổi), không trong `authoring`, vì `authoring` chỉ content-cli đọc; app (`LessonRules.load`) đọc khoá phẳng của `rules.<nhóm>` như `max_tries_by_format` và bỏ qua khoá lạ, engine nhận `rules` phẳng nên vector truyền `rules.play_mode`. `rules.schema.json` nhận `one_group_at_a_time | all_at_once`; thiếu khoá = `all_at_once`; vector gọi giá trị mặc định là `free` (cùng nghĩa). `npm test` content-cli 518/518)*
- [ ] **Màn một giỏ mở** (designer, biến thể `Explorer-Play`): giỏ đang mở to ở giữa có hình và tên; giỏ còn lại thu nhỏ, mờ, đánh số 1/3, 2/3, 3/3; trạng thái giỏ đủ → đóng, khen ngắn, giỏ kế mở; không nút Xong; Reduce Motion. Duy duyệt.
- [x] **App, iPhone 16, bài `goi-ten-va-nhom-dong-vat/01` (nội dung không đổi trường):** *(PM 29/11: hai chỗ thiếu bên dưới đã hết — dev sinh clip `ui-voice` cho `pick_group`, `group_done`, `hint.first/again.sort` (01:32); `testDragAndMotion` xanh ở lượt SK-084 (UI 12/12) và lượt gói thật (UI 67/67 không đỏ). Ghi chú: chữ `pick_group` thật là "app đọc tên giỏ rồi 'Tap the pictures for this basket'" theo mục "Chữ chế độ từng giỏ một", không phải câu mẫu trong tiêu chí; báo sai là "nhảy về" theo designer, không "lắc" — Duy xem lại. Nghe bằng tai trên máy thật: Duy)* *(ios-dev 29/11: phần app đạt, `SK071OneBasketUITests.testOneBasketAtATime` pass; còn thiếu giọng của hai câu app `pick_group`, `group_done` (chưa có clip `ui-voice`, hiện chỉ in chữ) và `testDragAndMotion` đỏ, xem "Kết quả ios-dev bước 2")* mở màn nghe `messages.start` rồi câu chung "Em bỏ **<tên giỏ>** vào giỏ nhé" (chuỗi `pick_group` EN và VI trong `Localizable`, không phải trường của bài); chỉ một giỏ nhận thẻ; chạm thẻ đúng giỏ đang mở → vào giỏ, đọc tên thẻ; thẻ không thuộc giỏ → lắc, về kệ, đọc `feedback`; giỏ đủ → app tự đóng, giỏ kế mở; sai 2 lần trong một giỏ → thẻ đúng của giỏ sáng; giỏ cuối: chạm từng thẻ còn lại, app đọc tên; mọi giỏ đóng → mũi tên sang Quiz, `xp_game_complete` như cũ. Thứ tự giỏ = thứ tự `#### group` trong file.
- [ ] *(PM 29/11: **57/64** bài dùng giỏ (8 bài #1 + 49 bài đêm 28–29/11); **7 bài để khay, chờ SK-080** theo đúng điều khoản "không ép thành giỏ": `chuoi-thuc-an/03` `row`, `thoi-tiet-va-cac-mua/05`, `/06` `cycle`, `lon-len/01`, `/05` `cycle`, `bau-troi-ngay-va-dem/03` `row`, `cay-quanh-em/01` `row`; `play_legacy_tray` Explorer = 7; `validate` 0 lỗi; `check-pack` OK. Chưa tick vì 7 bài chờ SK-080 đợt 1. Nhiều lệch luật "nhóm `required` thành giỏ" do PM chốt qua đêm (nhóm `limit` là ý chính → giỏ thật), Duy xem lại; 12 ảnh mới thật sự chưa có)* Cả 64 bài Explorer dùng `sort_into_groups`; `validate` không còn cảnh báo `play_legacy_tray` (tên mới của `explorer_play_legacy` từ SK-078) ở `content/explorer`; `check-pack` OK. Content-editor đặt giỏ có đặc điểm dễ thấy nhất lên đầu mỗi bài; bài nào ý "nhóm" hợp với `arrange_board` hơn (ví dụ `chuoi-thuc-an/03` xếp thứ tự, `lon-len/01` vòng đời) thì ghi vào bảng lộ trình SK-081 và chờ SK-080, không ép thành giỏ.
- [x] Chơi trọn ít nhất 1 bài mỗi chủ đề trên iPhone 16 (một lượt, một máy). *(PM 29/11: `SK071PackPlayThroughUITests` trên gói thật `63dac8bca3f4`, chế độ từng giỏ một lấy từ manifest, 10/10 chủ đề (bài 02 mỗi chủ đề) chơi trọn tới mũi tên sang Quiz, `playCompleted` = true; lượt gộp UI 67 pass, 0 đỏ, 12 bỏ qua; unit 556/558, 2 đỏ do kỳ vọng theo gói cũ, sửa và chạy lại riêng: pass. Ảnh giỏ khi đó còn thiếu ở nhiều bài (app vẽ ô giấy giữ chỗ, không crash); gói build lại sau đó `75420d125114` còn thiếu 11 ảnh Chơi, chưa chạy lại app)*
- *(rà 28/11 tối)* **Thứ tự sửa `SortStep`** (ba ticket cùng đụng): **SK-071 bước 2 → SK-084 → SK-079**; hai phiên không mở `SortStep` cùng lúc. Đầu vào thêm cho bước 2, nếu đã có: bảng rà SK-082 (`docs/audit/quiz-summary.md`) và bảng lộ trình SK-081 của chủ đề; không chặn.

## Vector xếp vào giỏ (tester, 27/11 — đợt 2 của SK-074)

**File:** `packages/content-schema/test-vectors/sort-into-groups.json`, **27 case** (SK-071 đòi ≥ 12). Viết trước khi có code nên ban đầu mọi case để `status: proposed` kèm `decision` T1–T4 dưới đây. **Chốt 27/11 (tester, theo Quyết định 5–15):** cả 27 case đã đổi sang `status: confirmed` và xoá `decision`, theo README mục "Khi Duy chốt một quyết định". Không case nào phải sửa `expected`: đối chiếu từng Quyết định 5–14 với vector cho thấy không có mâu thuẫn (xem "Kết quả chạy lại" ở cuối mục này).

**Hàm:** `sort_into_groups(block, placed, held, actions, rules) -> {placed[], held, wrong_counts, hinted[], done, message} | {error}`. Swift là `sortIntoGroups` trong LessonEngine; chỉ chạy ở app (`platforms: ["app"]`), không có luật ở server.
- `block` chỉ là phần luật: `groups[].key` theo thứ tự hiện trên màn, `items[].key` và `items[].group`. Không có `capacity`, không có `role`, không có nhóm `limit`. Chữ hiển thị (`label`, `image`, `feedback`, `messages`) bỏ khỏi vector.
- `placed` là các thẻ đã trong giỏ lúc bắt đầu theo thứ tự đã xếp, `held` là thẻ đang nhấc (null khi không có). Hai trường này khác rỗng khi app khôi phục trạng thái (case 019).
- `actions` là chuỗi thao tác, mỗi thao tác là `{"pick": "<thẻ>"}`, `{"basket": "<giỏ>"}` hoặc `{"drag": "<thẻ>", "to": "<giỏ>|null"}`. **Không có thao tác bỏ thẻ ra khỏi giỏ** — `check-vectors` bắt lỗi nếu ai thêm.
- Bản cài tham chiếu: `sortIntoGroups` trong `test-vectors/tools/reference-engine.mjs` (khoảng 45 dòng, để ios-dev đối chiếu khi viết Swift).

**Quyết định tạm của tester (case liên quan để `proposed`; cần dev/ios-dev hoặc Duy chốt)**
- **T1 · Hình dạng hàm và trạng thái trả về.** `placed` là mảng `{item, group}` **theo thứ tự bé xếp** (không phải map), nên hai lượt chơi cùng kết quả mà khác thứ tự là hai expected khác nhau (case 009 và 010). `wrong_counts` chỉ liệt kê thẻ đã sai ít nhất một lần (SK-071: "số lần sai lưu cục bộ"). Hàm nhận `placed` và `held` khởi đầu để app khôi phục được màn. Case: tất cả.
- **T2 · Khoá lời nhắn.** `start` (chưa thao tác), `pick.<thẻ>` (nhấc lên, đọc tên thẻ), `locked.<thẻ>` (chạm hay kéo thẻ đã trong giỏ: chỉ đọc lại tên), `pick_first` (chạm giỏ khi chưa nhấc thẻ), `right.<giỏ>` (xếp đúng, đọc tên giỏ), `wrong.<thẻ>` (xếp sai, linh vật đọc `feedback` của thẻ), `shelf.<thẻ>` (kéo thả ra ngoài mọi giỏ), `done`. `done` thắng mọi khoá khác, kể cả `right.<giỏ>` của lần xếp cuối. Case: tất cả trừ case lỗi.
- **T3 · Ngưỡng sáng giỏ lấy từ `rules.max_tries`,** không khoá cứng số 2: `hinted` là các thẻ **chưa xếp** đã sai ≥ `max_tries` lần, theo thứ tự thẻ trong block; thẻ vào giỏ rồi thì rời `hinted`. Vector không nói giỏ sáng bao lâu hay sáng cả khi thẻ khác đang được nhấc — đó là việc của màn. Case: 005, 006, 016, 017, 020, 021.
- **T4 · Dữ liệu hỏng trả lỗi, không đoán:** khoá thẻ lạ (ở `placed`, `held` hay `actions`) → `unknown_item`; khoá giỏ lạ → `unknown_group`; trạng thái khởi đầu hỏng → `invalid_placed` (thẻ trùng trong giỏ, thẻ nằm trong giỏ không phải giỏ của nó, hoặc `held` là thẻ đã trong giỏ). Mỗi case lỗi chỉ có đúng một lỗi. Case: 023–027.

**Phủ (danh sách ca bắt buộc ở mục Phạm vi › tester → case):** xếp đúng 003, 012; xếp sai 004, 013; sai hai lần thì giỏ sáng 005; chạm giỏ khi chưa nhấc thẻ 007; nhấc thẻ khác thay thẻ đang nhấc 008; xong 009, 010, 016, 018, 019, 022; khoá lạ 023, 024. Ca cho luật cốt lõi: xếp sai thì `placed` không đổi 004, 013; thẻ đã trong giỏ xếp sang giỏ khác không đổi gì 011, 015; mười lần sai rồi vẫn tới `done` 016; không có hành động "bỏ ra" trong bất kỳ case nào (máy kiểm, không phải một case riêng). Thêm: thứ tự xếp 009 ↔ 010; kéo thả ra ngoài giỏ 014; giỏ không giới hạn số thẻ 018; chơi tiếp từ trạng thái đã lưu 019; `max_tries` = 3 có 020, 021; block 2 giỏ/5 thẻ và 3 giỏ/6 thẻ 018, 022.

`check-vectors` kiểm thêm bằng bất biến (không chạy engine): thẻ trong `placed` luôn nằm đúng giỏ của nó; `placed` khởi đầu là tiền tố của `placed` cuối (không bỏ ra được); `done` ⇔ mọi thẻ đã xếp; `hinted` đúng bằng thẻ chưa xếp có `wrong_counts ≥ max_tries`; mỗi giỏ có ít nhất một thẻ; 2–3 giỏ và 4–6 thẻ.

**Cách chạy** (từ `packages/content-schema`, không cần simulator):
```sh
node test-vectors/tools/check-vectors.mjs
node test-vectors/tools/run-reference.mjs
```

**Chỗ spec còn mơ hồ, tester tự chọn một cách và ghi lại — dev/ios-dev hoặc Duy chốt:**
1. Xếp sai thì thẻ có còn được nhấc không? Ticket chỉ nói "thẻ trượt về chỗ cũ trên kệ… bé chạm lại thẻ đó để thử tiếp". Vector chọn: `held` về `null` sau mỗi lần xếp sai (bé phải chạm lại thẻ).
2. Chạm thẻ đã nằm trong giỏ là một sự kiện gì? Ticket nói "chỉ đọc lại tên". Vector chọn: có lời nhắn riêng `locked.<thẻ>`, thẻ không được nhấc.
3. Giỏ sáng sau hai lần sai thì sáng bao lâu, và sáng cả khi bé đang cầm thẻ khác hay chỉ khi cầm đúng thẻ đó? Vector chỉ trả danh sách `hinted`; phần còn lại để spec của designer và màn quyết.
4. Kéo rồi thả ra ngoài mọi giỏ có tính một lần sai không? Vector chọn: **không** tính (chỉ `shelf.<thẻ>`), vì phần lớn là hụt tay chứ không phải trả lời sai.
5. Số lần sai có được khôi phục khi bé quay lại màn không? Vector **không** nhận `wrong_counts` ở đầu vào: vào lại màn thì đếm lại từ 0 (và giỏ hết sáng). Nếu ios-dev muốn giữ thì phải thêm trường vào input và tester sẽ thêm case.
6. Ngưỡng sáng giỏ: vector lấy `rules.max_tries` (SK-071 nói "giống `max_tries: 2`"). Nếu dev muốn một khoá riêng trong `rules.json` thì báo để tester đổi.

**Kết quả chạy lại sau khi chốt (tester, 27/11)** — từ `packages/content-schema`, không dùng simulator:

```
$ node test-vectors/tools/check-vectors.mjs
  Số case ≥ tối thiểu     … sort-into-groups 27/12 · key-point-pictures 14/8
  decision có trong ticket                   13 mã: 3/D1…3/T6, 12/T4   (không còn mã 71/T1–T4)
  Tình huống bắt buộc của ticket             100/100
OK: 9 file vector, 225 case, không có lỗi hình dạng hay nhất quán        (exit 0)

$ node test-vectors/tools/run-reference.mjs
  sort-into-groups   27/27 khớp
OK: 225/225 case khớp bản cài tham chiếu                                  (exit 0)
```

Đối chiếu Quyết định 5–14 với 27 `expected`: **không mâu thuẫn**, không case nào phải sửa.
- QĐ 5 (T1): `placed` là mảng `{item, group}` theo thứ tự xếp — case 009 ↔ 010 ghim đúng điều này; `wrong_counts` chỉ ghi thẻ đã sai (001, 004); hàm nhận `placed`/`held` khởi đầu (019).
- QĐ 6 (T2): đủ 8 khoá lời nhắn và `done` thắng mọi khoá khác (009, 010, 016, 018, 019, 022). Riêng cách **nói** từng khoá là việc của màn, vector không ghim.
- QĐ 7: xếp sai thì `held` về `null` — 004, 005, 013, 020, 021.
- QĐ 8: `locked.<thẻ>` khi chạm (011) hay kéo (015) thẻ đã trong giỏ. Bản tham chiếu giữ nguyên thẻ đang nhấc khi gặp thẻ khoá (`reference-engine.mjs` dòng 258 và 263), nhưng **chưa case nào phủ** tình huống "đang nhấc thẻ A rồi chạm thẻ B đã trong giỏ". Đúng QĐ 15 ("không cần thêm case mới") nên tester không thêm; ios-dev viết Swift theo bản tham chiếu, đây là chỗ dễ lệch.
- QĐ 9 (T3): ngưỡng đọc từ `rules.max_tries`, vector truyền số đã tính — 005 (2), 020/021 (3). Không thêm khoá mới vào `rules.json`.
- QĐ 10: luật giỏ sáng trên màn — không đưa vào vector (kiểm ở test UI bước 1), đúng QĐ 15.
- QĐ 11: thả ra ngoài giỏ không tính sai — 014 (`shelf.sort_cat`, `wrong_counts` rỗng).
- QĐ 12: input không có `wrong_counts` — `vector.schema.json` cấm trường lạ trong `input`, nên không ai thêm nhầm được.
- QĐ 13 (T4): ba mã `unknown_item` (023), `unknown_group` (024), `invalid_placed` (025–027); mỗi case đúng một lỗi.
- QĐ 14: khoá do biên tập đặt — engine chỉ dùng cấu trúc; phần `validate` kiểm khoá trùng và `item.group` có thật là việc của dev, ngoài vector.

**Việc còn lại của người khác:** ios-dev viết `sortIntoGroups` rồi chạy file này trong `SKKitTests` (cách đọc file ở README mục "Dùng chung trên từng nền tảng"). Khoá thẻ và giỏ trong vector (`sort_dog`, `sort_walk`…) là khoá tự đặt: engine chỉ dùng cấu trúc, không dựa vào tên, nên content-editor đặt tiền tố nào cũng được.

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

- *(PM 27/11)* [SK-073](SK-073-play-tray-pick-button-and-drag.md) sửa kệ `build_tray` theo góp ý của Duy: "bấm giữ khá khó xài"; kéo thì chạm nhầm ô khác mở xem to; màn xem to cần nút chọn. Designer dựng màn `sort_into_groups` thì dùng lại các luật đó:
  - khoá chạm từ lúc nhấc tới 0,3 s sau khi thẻ yên chỗ;
  - chạm lệch từ 12 pt trở lên không phải chạm;
  - kéo ngay khi trang vừa một màn, trang phải cuộn thì giữ 0,2 s;
  - nếu còn màn xem to thì có nút hành động trong đó;
  - bàn tay gợi ý chỉ diễn đúng thao tác câu gợi ý nói: câu không nói kéo thì bàn tay chỉ chạm (SK-073 nghiệm thu PM 27/11).

## Quyết định đã ghi

- 25/11 (phiên nghiên cứu): câu Duy nhắc là khay Chơi, không phải Quiz. Quiz Explorer không có `multi_choice` và giữ nguyên.
- **Duy chốt 25/11:**
  1. Hướng B, xếp vào giỏ `sort_into_groups`. Không làm A, C, A0.
  2. Bỏ món bẫy ở Chơi Explorer, cả `sinh-vat-song-o-dau/01` và `/03`.
  3. Làm mẫu Explorer #1 (8 bài) trước, Duy thử xong mới đổi 56 bài.
  4. Luật cốt lõi: thẻ sai không vào giỏ; thẻ đã vào giỏ không phải bỏ ra ("bỏ vô rồi phải uncheck thì trẻ không biết chơi"). Ghi ở mục Khuyến nghị và có tiêu chí nghiệm thu riêng.
- **Duy 28/11 (sau khi thử mẫu #1, ghi ở phiên chính):** bỏ hẳn khay ở Explorer (đúng kế hoạch bước 2). Giỏ còn khó khi ba giỏ mở cùng lúc → đổi sang **từng giỏ một**: mỗi lúc chỉ một giỏ mở, xếp đủ giỏ 1 mới tới giỏ 2, rồi giỏ 3. Spec đề xuất (màn, engine `current_group`, vector, nội dung không đổi trường) ở [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 9.2; Duy chốt ở trang review (quyết định 8, 9) rồi PM gộp vào bước 2 trước khi đổi 56 bài. Câu hỏi cũ số 4: đề xuất **không** đem giỏ vào Quiz, dùng `single_choice` có hình giỏ (quyết định 10).
- ~~Câu hỏi cũ số 4 (đưa `sort_into_groups` vào Quiz Explorer) Duy chưa trả lời. Theo khuyến nghị: để sau khi Duy thử mẫu #1, mở ticket riêng nếu cần.~~ *(28/11 chiều: Duy trả lời, quyết định 10: không đem giỏ vào Quiz Explorer; xem mục dưới.)*
- **27/11 (PM, sau khi Duy trả lời bản rà `docs/audit-template-2026-11-27.md`; kế hoạch ở [SK-074](SK-074-update-old-lessons-to-template.md)):**
  1. **G1–G5 áp ngược cho Explorer** (Duy: "có"). Làm ở [SK-075](SK-075-explorer-g1-g5-and-template.md) với 7 bài: `sinh-vat-song-o-dau/07`, `noi-song-tren-trai-dat/03`, `thoi-tiet-va-cac-mua/02`–`05`, `nui-song-va-bien/03`. SK-075 chạy **trước** bước 2, để giỏ dựng trên ý chính đã chốt. Bước 2 không sửa tên bài hay ý chính. Thấy lệch G1–G5 mới thì ghi vào SK-075.
  2. **Bước 2 gộp thêm ba việc**, để mỗi bài Explorer chỉ mở thêm một lần:
     - sửa ý chính hay ô Học ở các bài mà cảnh báo ghép ý chính báo (SK-069 mục 7);
     - sửa `alt` và brief ở các chỗ SK-069 báo ảnh nhỏ hay dùng lại quá ba chỗ. Designer đổi ảnh ở `content/images/` theo [SK-077](SK-077-image-fixes-rules-6-13.md) phần Explorer;
     - sửa `alt` lựa chọn lộ đáp án mà máy quét của SK-054 báo.
  3. **Bước 1 (#1) cũng làm ba việc trên cho 8 bài #1**, nếu SK-069 và máy quét SK-054 đã có kết quả lúc content-editor mở bài. Chưa có thì để bước 2.
  4. Khung `sort_into_groups` ghi vào `content/TEMPLATE.md` ở bước 1 (như phạm vi content-editor). SK-075 sửa các đoạn khác của TEMPLATE; hai lượt không sửa TEMPLATE cùng lúc.
- **27/11 (PM, chế độ auto): chốt các chỗ tester để `proposed` ở mục "Vector xếp vào giỏ".** Theo đúng lựa chọn của tester và bản cài tham chiếu `sortIntoGroups` trong `reference-engine.mjs`, trừ phần ghi thêm. Các quyết định có đánh dấu **[designer]** ảnh hưởng tới màn designer đang dựng: designer đọc và làm theo trong spec. Nếu spec đã vẽ khác thì ghi lý do vào mục designer, PM xem lại; không tự đổi engine.
  5. **T1, hình dạng hàm:** chốt.
     - `placed` là mảng `{item, group}` theo thứ tự bé xếp.
     - `wrong_counts` chỉ ghi thẻ đã sai ít nhất một lần.
     - Hàm nhận `placed` và `held` khởi đầu.
  6. **T2, khoá lời nhắn:** chốt 8 khoá. `done` thắng mọi khoá khác. Cách app nói theo từng khoá:
     - `start`: `messages.start`.
     - `pick.<thẻ>`: đọc tên thẻ.
     - `locked.<thẻ>`: đọc lại tên thẻ.
     - `pick_first`: câu nhắc "Em chạm một hình trước nhé". Đây là chuỗi chung của app (ios-dev thêm vào `Localizable`, có EN và VI), không phải trường của bài.
     - `right.<giỏ>`: đọc tên giỏ.
     - `wrong.<thẻ>`: linh vật đọc `feedback` của thẻ.
     - `shelf.<thẻ>`: **không** đọc gì, không có dấu sai, không có âm báo sai. Thẻ chỉ trượt về chỗ cũ. **[designer]** Trạng thái "thả ra ngoài giỏ" khác trạng thái "xếp sai nảy về".
     - `done`: `messages.done` và mũi tên sang Quiz.
  7. **Xếp sai thì `held` về `null`** (chỗ mơ hồ 1). Bé phải chạm lại thẻ để thử tiếp, đúng câu "bé chạm lại thẻ đó để thử tiếp" ở mục Luật chơi. **[designer]** Sau khi trượt về kệ, thẻ ở trạng thái thường, không còn nhấc.
  8. **Chạm hay kéo thẻ đã trong giỏ trả `locked.<thẻ>`** (chỗ mơ hồ 2). Thẻ không được nhấc. Thẻ khác đang nhấc (nếu có) vẫn giữ nguyên, như bản tham chiếu.
  9. **Ngưỡng giỏ sáng** (T3, chỗ mơ hồ 6) lấy theo `rules.json` của nhóm tuổi: dùng `max_tries_by_format.sort_into_groups` nếu có, không có thì dùng `max_tries`. Explorer hiện là 2. Không thêm khoá mới vào `rules.json`. Vector truyền con số đã tính vào `rules.max_tries`, giữ nguyên như tester viết. Dev ghi cách tính này vào mô tả `max_tries_by_format` trong `rules.schema.json` khi thêm block.
  10. **Giỏ sáng trên màn** (chỗ mơ hồ 3), **[designer]**:
      - Chỉ sáng **một** giỏ mỗi lúc: giỏ đúng của thẻ đang nhấc, nếu thẻ đó có trong `hinted`. Khi không nhấc thẻ nào, sáng giỏ đúng của thẻ vừa xếp sai, nếu thẻ đó có trong `hinted`. Như vậy giỏ sáng ngay sau lần sai thứ 2, khớp tiêu chí nghiệm thu "giỏ Biết bay sáng lên".
      - Nhấc một thẻ không có trong `hinted` thì tắt sáng.
      - Thẻ vào giỏ thì tắt sáng.
      - Sáng không có thời hạn và không nhấp nháy khi bật Reduce Motion.
      - Lý do: nếu sáng giỏ của thẻ A trong lúc bé cầm thẻ B, bé sẽ hiểu là giỏ đó dành cho thẻ B.
  11. **Thả ra ngoài mọi giỏ không tính là sai** (chỗ mơ hồ 4). Chỉ trả `shelf.<thẻ>`, xem quyết định 6.
  12. **Số lần sai không khôi phục khi vào lại màn** (chỗ mơ hồ 5). Vào lại thì đếm lại từ 0 và giỏ hết sáng. Input của vector không thêm `wrong_counts`.
      - Nhật ký playtest ("số lần sai lưu cục bộ", mục Luật chơi) là việc riêng của app: mỗi lần sai ghi một dòng, tách khỏi trạng thái engine, nên vào lại màn không mất số liệu.
      - Có khôi phục `placed` khi vào lại hay không: ios-dev làm như khay hiện tại và ghi cách làm vào ticket. Không khôi phục `held`.
  13. **T4, dữ liệu hỏng:** chốt ba mã `unknown_item`, `unknown_group`, `invalid_placed`. Cách app xử lý:
      - `invalid_placed` khi khôi phục: bỏ trạng thái đã lưu, chơi lại từ đầu.
      - `unknown_*` từ thao tác trên màn là lỗi code: assert ở bản debug, bỏ qua thao tác ở bản phát hành.
      - Khoá lạ trong nội dung do `validate` chặn trước khi build.
  14. **Khoá thẻ và giỏ do biên tập tự đặt** (ghi chú cuối mục vector): chốt.
      - Engine chỉ dùng cấu trúc, không có quy ước tiền tố.
      - `validate` chỉ kiểm khoá không trùng trong block và `item.group` trỏ tới một giỏ có thật.
  15. **Việc của tester:** đổi 27 case từ `proposed` sang `confirmed` và xoá `decision`, theo README mục "Khi Duy chốt một quyết định". Đổi xong chạy lại `check-vectors` và `run-reference`, rồi ghi kết quả vào mục vector. Không cần thêm case mới. Riêng quyết định 6 (`shelf`) và 10 (giỏ sáng) là luật của màn, tester kiểm ở test UI bước 1, không đưa vào vector.
- **27/11 lượt 2 (PM, chế độ auto, sau khi dev xong đợt 2 của SK-074):**
  16. **`play_types` ghi vào `content/rules.json` thật** (sửa Quyết định dev 1), không chỉ để mặc định trong code.
      - Lý do: `quiz_formats` của từng nhóm tuổi đã nằm ở `rules.json`; dạng Chơi cùng loại luật soạn bài, nên để cùng một chỗ cho content-editor và tester đọc. Mặc định `PLAY_TYPES_BY_AGE` trong code giữ làm dự phòng khi thiếu khoá.
      - Làm ở **đợt 4** (bước 1, nội dung #1), trước khi content-editor đổi bài đầu tiên. Phiên chính thêm `"play_types": ["sort_into_groups"]` vào `explorer.authoring`, `["build_tray"]` vào `discoverer.authoring` và `scientist.authoring`. Cùng lượt, dev sửa bảng `AUTHORING` trong `tools/content-cli/test/rules.test.ts` và thêm một test: `PLAY_TYPES_BY_AGE` trùng giá trị trong `rules.json`.
      - Kiểm: `validate` cho ra đúng số cảnh báo như trước khi thêm khoá; `build`, `check-pack` OK; app mở một bài Explorer và một bài Discoverer như cũ (gói mang `rules.json` mới).
  17. **Ngưỡng luật ảnh 11 ở Explorer là 2 lần mỗi lượt** ([SK-069](SK-069-content-cli-image-warnings.md) Quyết định 9). Ảnh vừa là lựa chọn vừa là thẻ vẫn phải sửa (`option_and_card`). Bước 1 và bước 2 sửa theo số máy báo **sau khi** dev xong SK-069 mục 9; content-editor kiểm bằng mắt rằng hai lần hiện của một ảnh hỏi hai điều khác nhau.
  18. **Số máy báo (27/11, trước mục 9 của SK-069) cho phần gộp ở Quyết định 27/11 điểm 2–3:**

      | Phần | Bài | `image_small` | `places_in_lesson` | `twice_in_run` (trước khi nới) | `alt_words_en` | `no_shared_words` | `same_best_group` | Bài có cảnh báo |
      | --- | --- | --- | --- | --- | --- | --- | --- | --- |
      | Bước 1 · #1 *Gọi tên và nhóm động vật* (đợt 4) | 8 | 10 | 13 | 27 | 0 | 2 | 2 | 8/8 |
      | Bước 2 · #2–#10 (đợt 10) | 56 | 78 | 166 | 171 | 3 (*Cơ thể của em*) | 37 | 4 | 56/56 |

      - Số `twice_in_run` sẽ giảm khi chạy lại với ngưỡng 2 (52 dòng Explorer hiện từ 3 lần, cộng các ca lựa chọn–thẻ).
      - `places_in_lesson` phải chạy lại **sau khi** đổi giỏ: ảnh giỏ lấy từ ô Học là thêm một chỗ dùng (luật 7, tối đa 3). Content-editor chạy `images check` sau khi đổi khối Chơi, rồi mới chốt bảng "số chỗ dùng mỗi ảnh".
      - Thứ tự trong lượt mỗi chủ đề: designer chạy `images fetch --larger` cho chủ đề và `images check` (SK-077 phần C) → content-editor đổi giỏ, sửa ý chính, `alt`, brief → designer lấy ảnh cho brief mới → `validate --key-points`, `images check` → tester.
- **27/11 lượt 3 (PM, chế độ auto, nghiệm thu đợt 2):** Quyết định 19–22, chi tiết ở "Nghiệm thu PM đợt 2" cuối ticket.
  19. Hướng chạm 1 (hàng giỏ mini trong tờ xem to) chốt tạm theo designer; Duy chưa trả lời.
  20. Nhãn VoiceOver có chèn tên nội dung: nhận cách của ios-dev (khung câu theo ngôn ngữ máy; tên đọc EN trước, rồi tên đang hiện nếu khác), dùng chung hàm `LanguageMode.spokenName`.
  21. Ba câu app của màn giỏ: nhận chữ chốt của content-editor; clip `ui-voice` đã sinh.
  22. Số máy báo của #1 sau SK-069 mục 9 thay bảng Quyết định 18 cho đợt 4.
- **28/11 (PM, chế độ auto, nghiệm thu bước 1):** Quyết định 23–28 nằm ở "Nghiệm thu PM bước 1 (28/11)" mục 2: ba bài hai giỏ; ảnh giỏ không lấy từ ô Học (luật cho đợt 10); giỏ vịt và chó ở bài 5; giỏ sóng biển ở bài 2; tên VI #1/01; không thêm câu Quiz cho ý bẫy cũ.
- **28/11 chiều (Duy chốt, [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 12; spec ở mục 9.2):**
  29. **Quyết định 8: từng giỏ một cho cả 64 bài Explorer**, gồm 8 bài #1 đã đổi. Mỗi lúc chỉ một giỏ mở; xếp đủ giỏ 1 mới tới giỏ 2, rồi giỏ 3. Nội dung **không đổi trường nào**; thứ tự `#### group` trong file là thứ tự giỏ mở. Lý do: mỗi chạm chỉ còn một câu có/không ("hình này có phải chim không?"), bé không phải so ba giỏ, không phải nhớ hình đang nhấc, không phải quyết "xong chưa".
  30. **Quyết định 9: giỏ cuối bé vẫn chạm** từng hình còn lại (không thể sai, app đọc tên), app không tự đổ vào giỏ: giữ nhịp, thêm một lần nghe từ.
  31. **Quyết định 10: không đem `sort_into_groups` vào Quiz Explorer.** Phân nhóm trong Quiz dùng `single_choice` có hình giỏ làm hình câu hỏi ("Hình nào vào giỏ chim?", 1 trong 3), chấm như mọi câu `single_choice`. Đóng câu hỏi cũ số 4 và câu 4 của SK-047 cho Explorer. Discoverer, Scientist phân nhóm trong Quiz bằng `arrange_board` `groups`/`venn` ([SK-080](SK-080-arrange-board-and-thinking-tool.md)).
  32. **Bước 2 gộp thêm** (trước khi đổi 56 bài; không mở ticket mới): engine `sortIntoGroups` thêm `current_group` vào trạng thái, luật "giỏ đóng khi đủ" (app đếm thẻ thuộc nhóm), app gọi `place(item, current_group)`; tester thêm khoảng 6 ca vector; designer biến thể màn một giỏ mở; ios-dev chế độ `one_group_at_a_time` trong `SortStep`, chuỗi `pick_group` EN và VI trong `Localizable` ("Em bỏ **chim** vào giỏ nhé"); dev `rules.json › explorer.authoring.play_mode` (đ). Luật cốt lõi (Quyết định 4) và 27 ca vector cũ giữ nguyên. Sai 2 lần cộng dồn trong một giỏ → các thẻ đúng của giỏ sáng (giống `max_tries: 2`). Tiêu chí ở mục "Tiêu chí nghiệm thu › Bước 2".
  33. **Khay `build_tray` bỏ trước ở [SK-078](SK-078-remove-build-tray.md)** (quyết định 12): 56 bài Explorer chưa đổi tạm không có Chơi; không còn "app vẫn đọc `build_tray` tới khi xong"; cảnh báo `explorer_play_legacy` đổi tên thành `play_legacy_tray` (mọi nhóm). Bước 2 mở sau SK-078. Lộ trình dạng Chơi của từng bài Explorer (giỏ hay `arrange_board`) lấy từ bảng `## Lộ trình` của [SK-081](SK-081-topic-quiz-route-rules.md); lộ trình mẫu Explorer #1 (đề xuất 11.3) đổi Chơi bài 2, 4, 5, 7 sang `axis`/`cycle` sau SK-080, nên #1 sẽ mở lại một lần nữa (ghi ở SK-081 Câu hỏi còn mở).

- **Duy 29/11 sáng: theo đề xuất PM** ("ok theo đề xuất tiếp tục làm"; `docs/overnight-2026-11-29.md` Chờ Duy, ghi ở `docs/progress-2026-11-29.md`):
  34. **Hình màn một giỏ mở** (Chờ Duy 5): duyệt theo đề xuất designer: báo sai "nhảy về" thay lắc, chạm thẻ là thả, bỏ tờ xem to ở chế độ này, nhún thẻ không nhún giỏ. Duy vẫn xem lại khi mở canvas `Explorer-Play-OneBasket.dc.html`. Hướng chạm 1 (Quyết định 19) giữ.
  35. **Nhóm `limit` cũ thành giỏ thật** (Chờ Duy 7): giữ như đã áp ở ~15 bài (PM chốt qua đêm mục 6): mọi thẻ có giỏ, không bẫy; không đổi lại theo chữ "nhóm `required` thành giỏ, bỏ bẫy".
  36. **Ảnh bẫy cũ thành ảnh mới ở câu hỏi** (Chờ Duy 12; trái Quy ước hình 3) ở `nui-song-va-bien/04` q3, `/06` q5, `bau-troi-ngay-va-dem/01` q1, q3, `/04` q5, `cay-quanh-em/02` w2: **chấp nhận tới lượt sửa ảnh SK-077**, ghi ở SK-077.
  37. **Câu Quiz đề xuất** (Chờ Duy 13): thêm câu ở `noi-song-tren-trai-dat/08` ("hoang dã khác vật nuôi") và `cay-quanh-em/05` ("Eggs come from plants." Sai), theo luật nhóm tuổi Explorer (format trong `quiz_formats`, có hình, khung 6 vai và `dok_mix` giữ); thay câu cùng vai nếu bài đã đủ 6 câu. `validate` sau khi thêm. (Quyết định 28 "không thêm câu Quiz cho ý bẫy cũ" thay bằng mục này cho ba bài đã nêu.)

## Câu hỏi còn mở

- ~~(designer, không chờ Duy) Ở dạng mới, chạm thẻ trên kệ là nhấc lên. Xem to (SK-059) chuyển sang nút kính lúp hay giữ lâu: designer chốt và ghi spec.~~ Đã trả lời 27/11 (designer): giữ như khay SK-059/SK-073. Chạm thẻ là xem to. Trong màn xem to, nút "Chọn" đổi thành hàng giỏ mini. Không dùng kính lúp, vì nút ≥ 72 không vừa ô 160 × 104. Xem mục Designer, hướng 1.
- (Duy, không chặn bước 1) Chọn hướng chạm 1, 2 hay 3 ở mục Designer. Designer khuyến nghị hướng 1. Theo chế độ auto, PM chốt theo khuyến nghị nếu Duy không trả lời. *(27/11: PM chốt tạm hướng 1, Quyết định 19; app đã làm hướng 1. Duy đổi ý khi thử mẫu #1 thì ios-dev chỉ sửa `zoomChoices` và thao tác chạm giỏ, ios-dev Quyết định 11.)*

## Designer (27/11)

Canvas (chưa publish): `design/play-ui/options/lesson-less-text/Explorer-A.html`, mục "Chơi · xếp vào giỏ `sort_into_groups` (SK-071)", ngay sau mục SK-059. Khung dựng 393 × 852, tức iPhone 16 thật, cùng lề với SK-070. Dưới mỗi khung có dòng đo tự động. Chụp từng khung bằng `?shot=<id>`. PNG nằm ở scratchpad phiên designer (`shots/`). Ảnh thẻ chép từ gói (`img/sk071-*.jpg`). Ảnh giỏ và mọi câu trong bong bóng là chữ tạm.

### Màn nút "Chọn" khi có nhiều giỏ: ba hướng

| Id | Hướng | Bé làm gì | Nhận xét |
| --- | --- | --- | --- |
| `x71-zoom` | **1 · Hàng giỏ trong xem to (khuyến nghị)** | Chạm thẻ để xem to, rồi chạm một giỏ mini trong tờ | Nút hành động chính là các giỏ, nên trả lời đúng câu hỏi của màn ("vào giỏ nào"). Mỗi lần chạm là một quyết định, không có nút "Chọn" rồi phải hỏi tiếp. Giỏ mini giống hệt giỏ trên màn. |
| `x71-h2-zoom`, `x71-lifted` | 2 · Giữ nút "Pick it · Chọn" của SK-073 | Bấm Chọn thì tờ tắt, thẻ nổi trên kệ, mọi miệng giỏ vàng hoè nhạt; bé chạm tiếp một giỏ | Giống khay nhất. Nhưng mất hai bước, nút "Chọn" không quyết định gì, và cần thêm câu app "Giờ em chạm vào nhóm của nó nhé". |
| `x71-lifted` | 3 · Chạm là nhấc (bản gốc SK-071/SK-026), không có xem to | Chạm thẻ, rồi chạm giỏ | Ít bước nhất, nhưng ngược với khay, nơi chạm là xem to. Muốn xem to thì phải có kính lúp, mà không đủ chỗ. |

Khung trạng thái (vẽ theo hướng 1):
- `x71-start`: bắt đầu, 3 giỏ, 4 thẻ, chế độ Cả hai.
- `x71-drag`: đang kéo.
- `x71-wrong`: xếp sai.
- `x71-hint2`: sai lần 2.
- `x71-right`: xếp đúng.
- `x71-done`: xong.
- `x71-six`: 3 giỏ, 6 thẻ, tên dài nhất, chế độ Tiếng Việt.
- `x71-two`: 2 giỏ, 4 thẻ, chế độ English.
- `x71-states`: bảng trạng thái giỏ và thẻ, kèm luật giảm chuyển động.
- `x71-ipad`, `x71-ipad-zoom`: iPad.

### Spec cho ios-dev (`ExplorerSortStep`)

Spec đầy đủ nằm ở cuối mục canvas. Phần chính:

**1. Bố cục iPhone** (nội dung 353 × 719):
- Thứ tự từ trên: header 72, có bạn đồng hành ở ô phải như `PlayStep` → khe 10 → hàng lời (`PlayBubbleRow`, cao 112 ở Cả hai, tối thiểu 72 khi một thứ tiếng) → khe 10 → hàng giỏ → khe 12 → kệ lấy phần còn lại. Không có thanh dưới.
- **Hàng giỏ:** 2–3 giỏ trên một hàng, rộng bằng nhau, khe 10, chừa lề phải 5 (`gridTrailingInset`). Giỏ 3 cột cỡ 109 × 174; giỏ 2 cột cỡ 169 × 190.
- **Kệ:** dùng nguyên `PlayShelfLayout`: tối đa 6 thẻ thì 2 cột, ô tối đa 132; ô dưới 96 thì chuyển 3 cột. Số đo:
  - 4 thẻ, Cả hai: ô 169 × 132;
  - 6 thẻ, Tiếng Việt: ô 116; Cả hai: khoảng 103.
- Thẻ đã vào giỏ để lại một lỗ lõm (`surface_sunken`, `shadow.sunken`, bo 20). Kệ không dồn lại.
- Ở mọi ca thường trang vừa một màn, nên kéo dùng chế độ "ngay" (SK-073 B1).

**2. Giỏ** (một `Button` ≥ 72, một `Shape`, không viền):
- **Miệng giỏ:** hình bầu dục rộng bằng giỏ, cao 2·`dip`, màu `giay_lom_deep`, bóng `shadow.sunken`. `dip` = 18 trên iPhone, 22 trên iPad, 12 ở giỏ mini.
- **Thân giỏ:** bắt đầu từ y = `dip`. Mép trên lõm theo nửa dưới hình bầu dục (thành vành trước), hai góc dưới bo 20.
  - Màu: `group.color`. Chữ: `text_on_content.<màu>`, đủ ≥ 5:1 với cả 5 màu nhóm.
  - Dải tối 8 % cao 34 ở đáy, như khay. Bóng `drop_sheet`.
- **Ảnh mẫu:** ảnh dán trên thân giỏ, đặt trên giấy sáng có lề 4, bo 12; ảnh bo 8. Chiều cao ảnh: 74 khi 3 giỏ, 90 khi 2 giỏ, 120 trên iPad.
- **Tên giỏ:** `mode.name(group.label)`, tức một thứ tiếng như nhãn trang Học. Chữ `label` (Phudu 15/18), luôn giữ chỗ cho 2 dòng (cao 36). iPad dùng `button_s` 19/23.
- **Thẻ trong giỏ:** đĩa 48 (iPad 56), viền giấy 3, nằm trong miệng giỏ, đỉnh đĩa cao hơn đỉnh giỏ 4. Vành trước che phần đáy đĩa. Các đĩa chồng lên nhau −14 khi có tối đa 3 đĩa, −22 khi có từ 4 đĩa.
- Đĩa trong giỏ không phải nút riêng và không kéo ra được.

**3. Trạng thái và màu**
- **Kéo qua giỏ:** giỏ nào cũng như nhau, không lộ đúng sai.
  - Miệng giỏ chuyển `vang_hoe_light`, có lớp vàng hoè lệch 7/8 (`litOffset`), phóng ×1,03, trong 120 ms.
  - Rung `.selection` khi thẻ vào một giỏ mới.
  - Thẻ co ×0,7 khi đang ở trên giỏ.
- **Đúng:**
  - Thẻ bay vào miệng giỏ trong 220 ms (`flyIn`), rồi `pop`.
  - Đĩa mới có viền `la_tre` trong 0,9 s.
  - Đọc tên giỏ. Bạn đồng hành vui.
- **Sai:** thẻ không bao giờ hiện trong giỏ.
  - Nếu kéo thả: thẻ trượt về ô cũ trong 280 ms. Về tới ô thì hiện mẩu gấp góc và ảnh nhạt trong 0,9 s (`refusedFlash`).
  - Đọc và in `feedback` của thẻ. Bạn đồng hành nghĩ.
  - Không có dấu X, không rung, không màu đỏ.
- **Sai lần 2:**
  - Các giỏ khác mờ còn 40 %. Giỏ đúng có lớp vàng hoè lệch và nhún một lần 380 ms.
  - Lý do dùng mờ: lớp vàng hoè không thấy được trên giỏ màu vàng hoè.
  - Giỏ mờ vẫn nhận chạm.
  - Luật sáng theo PM Quyết định 10: mỗi lúc chỉ một giỏ sáng. Đó là giỏ đúng của thẻ đang kéo hoặc đang xem to, nếu thẻ đó nằm trong `hinted`. Nếu không có thẻ nào đang kéo hay xem to, đó là giỏ đúng của thẻ vừa xếp sai. Nhấc hoặc mở xem to một thẻ không nằm trong `hinted` thì tắt sáng. Thẻ vào giỏ thì tắt sáng.
  - Thẻ đang xem to được tính như thẻ đang nhấc. Khi xem to, hàng giỏ mini mờ giống hệt hàng giỏ trên màn.

**4. Chạm, kéo, xem to (hướng 1)**
- **Chạm sạch một thẻ:** mở `PlayZoomSheet`, tự đọc tên.
  - Thay `pickButton` bằng hàng giỏ mini: rộng bằng nhau, khe 8, mỗi giỏ khoảng 104 × 130, ảnh 50, tên 15/18.
  - Không có chữ "Chọn" và không có dấu tích.
  - Ảnh vuông kẹp ở 300. iPad: tờ 520, giỏ mini ảnh 80.
  - Lần mở xem to đầu tiên trong lượt: hàng giỏ nhún một lần (như SK-073 C6).
- **Chạm một giỏ mini:** chỉ nhận một lần bấm. Tờ mờ dần và tắt hẳn (`zoomClose`) rồi mới phản hồi:
  - đúng: thẻ bay từ ô kệ vào giỏ;
  - sai: ô kệ hiện gấp góc, không có đoạn trượt.
- **Kéo:** theo SK-073 A, B. Khoá chạm mọi nút (giỏ, ô, loa, mũi tên, header) từ lúc nhấc tới 0,3 s sau khi thẻ yên chỗ. Chỉ chạm sạch (lệch dưới 12 pt) mới mở xem to.
- **Chạm giỏ trên màn khi không kéo gì:**
  - Đọc tên giỏ.
  - Giỏ đã có thẻ: đọc tiếp tên các thẻ trong giỏ.
  - Giỏ rỗng: đọc và in lời nhắc `pick_first` (PM Quyết định 6).
  - Engine chỉ trả `pick_first`. Đọc tên giỏ và tên các thẻ là việc của màn, designer thêm vào để bé nghe được tên giỏ mà không phải xếp thử.
- **Ánh xạ sang thao tác của vector** (hướng 1):
  - mở xem to: không gọi engine; màn tự đọc tên thẻ, như xem to ở khay;
  - chạm giỏ mini = `{"drag": thẻ, "to": giỏ}`. Đây là một thao tác trọn, nên đóng tờ không để lại thẻ đang nhấc;
  - kéo rồi thả = `{"drag": thẻ, "to": giỏ | null}`; thả ra ngoài trả `shelf.<thẻ>`: thẻ chỉ trượt về, không gấp góc, không lời (PM Quyết định 6);
  - chạm giỏ trên màn = `{"basket": giỏ}`. Ở hướng 1 lúc đó không có thẻ nào đang nhấc, nên engine trả `pick_first`;
  - action VoiceOver "Xếp vào …" = `{"drag": thẻ, "to": giỏ}`.

  Hướng 2 và 3 mới dùng `{"pick": thẻ}` rồi `{"basket": giỏ}`. Không có thao tác "bỏ ra".

**5. Xong**
- Thẻ cuối vào giỏ thì các lỗ mờ đi trong 160 ms.
- Nút → hai lớp đỏ son (72 + 7) hiện ngay dưới hàng giỏ, khe 12, rộng hết bề ngang nội dung. Nút `pop` 380 ms, sau 1,2 s thì `nudge`. Id `lesson.play.done`.
- Bong bóng in và đọc `messages.done`. Nhận XP `xp_game_complete`, không có sao.

**6. Giảm chuyển động**
- Giỏ kéo qua chỉ đổi màu, không phóng.
- Thẻ đúng hiện ngay trong giỏ. Viền lá tre vẫn hiện 0,9 s.
- Thẻ sai hiện lại ngay ở ô, chỉ còn mẩu gấp góc.
- Gợi ý sai lần 2: lớp vàng hoè và độ mờ đổi ngay, không nhún, không nhấp nháy.
- Tờ xem to mờ dần trong 150 ms.
- Nút → hiện ngay, không nhún.

**7. VoiceOver**
- **Thẻ trên kệ:**
  - Chỉ đọc tên thẻ, không lộ giỏ (SK-054).
  - Chạm đúp để xem to.
  - Có action "Xếp vào <giỏ>" cho từng giỏ (`lesson.play.a11y.sort_into`).
- **Giỏ:** là một phần tử, nhãn "<tên>, có <các thẻ>" hoặc "<tên>, chưa có hình nào".
- **Trong tờ xem to:** thứ tự ảnh → loa → các giỏ mini ("Xếp vào …") → Đóng.
- **Thẻ đã vào giỏ:** không còn action nào.

**8. iPad** (khung 600, nội dung 544)
- Giỏ rộng 173, cao 244.
- Kệ 3 cột, ô 150: 6 thẻ nằm trong hai hàng, vừa một màn, không phải cuộn.

**9. Chuỗi app mới:** content-editor viết EN/VI, phiên chính sinh clip.
- Câu `pick_first`: "Tap a picture first." · "Em chạm một hình trước nhé." (chuỗi chung của app, PM Quyết định 6).
- `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort`: ý là "chạm hình, rồi chạm nhóm của nó". Bàn tay gợi ý chỉ chạm, không kéo (SK-073 D2).
- Chuỗi VoiceOver `lesson.play.a11y.sort_into`, và nhãn giỏ.
- Nếu chọn hướng 2 thì thêm `lesson.play.sort.tap_group`.

### Cho content-editor (bước 1)
- **Ảnh giỏ:** lấy từ ô Học. Con vật trong ảnh phải **khác loài với mọi thẻ** và trông không giống thẻ nào. Ví dụ `x71-ipad`: giỏ "Tám chân" là nhện trong mạng, thẻ cũng là nhện, nên bé chỉ cần ghép hai hình giống nhau. Ghi yêu cầu này vào brief ảnh.
- **Màu nhóm:** dùng được cả 5 màu, kể cả `vang_hoe`.
- **Tên giỏ:** dài tối đa khoảng 20 ký tự (hai dòng trong giỏ 109). "Nhiều hơn tám chân" vừa.
- **Câu gợi ý cho lần sai thứ hai:** schema chỉ có một `feedback` cho mỗi thẻ, nên lần 2 đọc lại câu đó.

### Quyết định designer
1. Khuyến nghị hướng 1. Nút "Chọn" của SK-073 trở thành hàng giỏ mini, trả lời câu hỏi của caller: "khi nhiều giỏ, nút chọn giỏ nào".
2. Chạm thẻ là xem to, giống khay. Không dùng kính lúp. Đóng câu hỏi mở cũ.
3. Hàng giỏ đặt trên kệ, giống khay hiện tại: kéo đi lên, bàn tay gợi ý đi cùng đường. Nút → hiện ngay dưới giỏ, giống mũi tên cạnh khay.
4. Gợi ý sai lần 2 làm mờ các giỏ khác, không chỉ dùng lớp vàng hoè.
5. Tên giỏ chỉ in một thứ tiếng (`mode.name`), giống nhãn trang Học, để giỏ 109 vẫn vừa hai dòng.
6. Không vẽ hình mới. Giỏ dựng bằng `Shape` và token sẵn có, không cần token mới.
7. **Đối chiếu ba quyết định của PM có đánh dấu [designer]:** spec khớp cả ba, không cần đổi engine.
   - **QĐ 6:** thả ra ngoài mọi giỏ (`shelf.<thẻ>`) thì thẻ chỉ trượt về ô cũ trong 280 ms: không gấp góc, không lời, không âm báo. Chỉ khi thả lên một giỏ sai (`wrong.<thẻ>`) thì ô mới gấp góc 0,9 s và linh vật đọc `feedback`.
   - **QĐ 7:** sau khi sai, thẻ về kệ ở trạng thái thường; mẩu gấp góc chỉ là phản hồi 0,9 s. Bé chạm lại thẻ để xem to, hoặc kéo lại. Ở hướng 1 không có trạng thái "đang nhấc" nằm ngoài lúc kéo.
   - **QĐ 10:** mỗi lúc chỉ sáng một giỏ, không có thời hạn, không nhấp nháy. Màn có thêm một lớp hình: các giỏ khác mờ còn 40 %. Lớp này không đổi luật chọn giỏ sáng của engine; lý do ở mục 4.

**Còn chưa chắc**
- Số đo do trình duyệt tính bằng font web, SwiftUI có thể lệch vài pt.
- Chưa dựng khung iPhone SE.
- Canvas cũ `design/play-ui/project/Explorer-Play.dc.html` (giỏ chim, cá, thú vẽ SVG) không sửa và đã cũ so với mục này.

## Dev (27/11) · schema, `validate`, `build` (bước 1, phần dev)

**Hình dạng chốt** (`packages/content-schema/schema/block.schema.json` + zod `src/block.ts`, `$defs` mới `SortIntoGroups`, `SortGroup`, `SortItem`, `SortMessages`; `PlayBlock` và `Block` thêm nhánh `sort_into_groups`):

```
type: sort_into_groups           (chỉ ở lesson.play)
prompt: Spoken
groups[2..3]: { key, label: Spoken, color: ColorToken, image?: Image }     giỏ, theo thứ tự trên màn
items[4..6]:  { key, label: Spoken, group: Key, image?: Image, feedback?: Spoken }   thẻ
messages: { start: Spoken, done: Spoken }
```
Không có `capacity`, `role`, `success_when`, nhóm `limit`, `messages.full/missing`. Thêm trường lạ là lỗi schema (Ajv và zod).

**Cú pháp markdown** (khối `### tray` như cũ, chỉ đổi `type`): `type: sort_into_groups`, `prompt.*`, `messages.start.*`, `messages.done.*`; giỏ là `#### group <key>` (`label.*`, `color`, `image.*`); thẻ là `#### item <key>` (`label.*`, `group:`, `image.*`, `feedback.*`). Ghi ở `tools/content-cli/README.md` mục "Đọc markdown" để content-editor chép vào `content/TEMPLATE.md` ở bước 1.

**Luật và mã** (đúng phạm vi dev; Quyết định 14):
| Kiểm | Ở đâu | Mã |
| --- | --- | --- |
| 2–3 giỏ, 4–6 thẻ | schema (`minItems`/`maxItems`) | lỗi `schema` |
| `item.group` trỏ giỏ có thật | content-schema refs; markdown báo đúng dòng `group:` | refs / `md_ref_unknown` |
| mỗi giỏ ít nhất 1 thẻ | content-schema refs | refs |
| khoá không trùng | luật khoá toàn bài sẵn có của content-schema | refs |
| giỏ và thẻ có `image` | `content-cli validate` | `sort_image_required` (lỗi) |
| thẻ có `feedback` | `content-cli validate` | `sort_feedback_required` (lỗi) |
| ảnh giỏ khác ảnh thẻ | `validate` (brief "Dùng lại hình" dẫn tới ảnh thẻ, hai brief cùng dùng lại một hình, hoặc cùng `alt.en`); `build` so asset sau khi điền ảnh | `sort_image_reused` (lỗi) |
| `feedback`, `prompt` ≤ 8 từ EN | `age_words_en` sẵn có (mọi Spoken) | cảnh báo |
| Explorer còn `build_tray` | `validate`, `build` | `explorer_play_legacy` (cảnh báo, không chặn) |
| `sort_into_groups` ở Discoverer/Scientist | `validate`, `build` | `play_type_not_allowed` (lỗi) |

**Quyết định dev** (ghi theo luật "chọn cách đơn giản nhất"):
1. **`play_types` không ghi vào `content/rules.json` ở lượt này** (phiên dev không được sửa `content/`). `rules.schema.json` có khoá tuỳ chọn `authoring.play_types`; thiếu khoá thì dùng `PLAY_TYPES_BY_AGE` trong `tools/content-cli/src/validate/age-rules.ts` (Explorer `sort_into_groups`; Discoverer, Scientist `build_tray`), cùng cách `TRAY_RULE_BY_AGE` của SK-072. Kết quả giống hệt ticket yêu cầu. Muốn ghi khoá vào `rules.json` thì phiên chính thêm `"play_types": ["sort_into_groups"]` vào `explorer.authoring`; khi đó sửa luôn bảng `AUTHORING` trong `tools/content-cli/test/rules.test.ts` (test so `authoring` với bảng SK-026).
2. **Quyết định 9:** `max_tries_by_format` của `rules.schema.json` nhận thêm khoá `sort_into_groups` (mô tả ghi cách tính: có khoá thì dùng, không thì `max_tries`; Explorer hiện 2). Không thêm khoá vào `rules.json`.
3. **Ảnh và `feedback` tuỳ chọn ở schema, bắt buộc ở `validate`**, như mọi `image` khác của schema (lúc soạn chỉ có brief) và để mã lỗi nói rõ chỗ thiếu.
4. **Ảnh giỏ kiểm tỉ lệ theo khung `tray_item` (1:1)**: ảnh mẫu trên giỏ ~93×74 (spec designer), gần vuông. Không thêm khung mới vào `image-slots.json`.
5. **Không thêm `min_app_version` hay bảng "block → bản app"**: app hiện tại giải `type` lạ của `play` thành `PlayBlock.unknown` (`ContentModel/Blocks.swift:67`), không crash. Gói có `sort_into_groups` mở trên app chưa có màn giỏ thì phần Chơi bị bỏ qua; ios-dev quyết cách bỏ qua (đi thẳng sang Quiz).
6. **Không viết engine TypeScript**: vector `sort-into-groups.json` là `platforms: ["app"]`, ticket không đòi TS; bản tham chiếu JS của tester (`reference-engine.mjs`) đã chạy 27/27.

**Fixture cho ios-dev:** `packages/content-schema/fixtures/variants/play-sort-into-groups.json` (bài mẫu với Chơi là `sort_into_groups`: 3 giỏ có ảnh, 6 thẻ có ảnh và `feedback`, không món bẫy). Fixture sai: `fixtures/invalid/sort-*.json` (giỏ lạ, giỏ rỗng, 4 giỏ, 7 thẻ, `role`, thiếu `done`).

**Test:**
- `packages/content-schema`: `npm test` **196/196** pass (trước 182): hợp đồng 4 `$defs` mới, 2 test format (hợp lệ 2/3 giỏ, 4/6 thẻ, không ảnh; 13 đột biến sai + đặt ở `learn`), 1 test refs, 6 fixture sai + 1 variant. `npm run typecheck` sạch. `check-vectors` OK (225 case), `run-reference` OK.
- `tools/content-cli`: `npm test` **455/455** pass. Mới: 6 test markdown (import đúng thứ tự khoá; `explorer_play_legacy`; `play_type_not_allowed`; `sort_image_required`/`sort_feedback_required`; `sort_image_reused` ba kiểu; `md_ref_unknown`, 4 giỏ, 7 thẻ), 1 test build (gói có ảnh giỏ, ảnh và `feedback` kèm audio, `check-pack.sh` OK; cùng asset → exit 1 `[sort_image_reused]`), 1 test `rules.schema.json`. `npm run typecheck` sạch. Ghi chú: test "validate cả thư mục content/ dưới 2 giây" có lần đỏ (2,25 s) khi máy tải nặng (load ~6); đo riêng bản trước và sau sửa đều 1,7 s.

**`validate content`** sau phần này: 0 lỗi, 216 cảnh báo = 151 `md_needs_check` + 1 `age_words_en` + **64 `explorer_play_legacy`** (mới, đúng 64 bài Explorer; về 0 khi xong bước 2).

**File đã sửa:** `packages/content-schema/schema/block.schema.json`, `src/block.ts`, `scripts/lib/refs.mjs`, `scripts/make-invalid-fixtures.mjs`, `test/contract.test.mjs`, `test/formats.test.mjs`, `test/refs.test.mjs`, `test/helpers.mjs`, `test/invalid-fixtures.json`, `test/variant-fixtures.json`, `fixtures/invalid/sort-*.json` (6 file mới), `fixtures/variants/play-sort-into-groups.json` (mới), `README.md`; `tools/content-cli/src/markdown/convert.ts`, `src/markdown/check.ts`, `src/validate/age-rules.ts`, `src/build/command.ts`, `src/build/rules.ts`, `src/images/aspect.ts`, `schema/rules.schema.json`, `test/markdown.test.ts`, `test/build.test.ts`, `test/rules.test.ts`, `test/age-rules.test.ts`, `test/helpers.ts`, `README.md`.

**Cho ios-dev:** giải `SortIntoGroups` theo hình dạng trên (thứ tự giỏ = thứ tự hiện); ngưỡng sáng = `rules.<nhóm>.max_tries_by_format.sort_into_groups ?? max_tries`. `messages.done` là khoá mới (`build_tray` không có).

## ios-dev (27/11) · `SortIntoGroups`, `sortIntoGroups`, màn giỏ hướng 1 (bước 1, phần app)

**Đã làm**
- **ContentModel:** `PlayBlock.sortIntoGroups(SortIntoGroups)` với `SortGroup`, `SortItem`, `SortMessages` (`Blocks.swift`), khớp đúng hình dạng dev chốt ở trên. `image`, `feedback` là tuỳ chọn khi giải (app đọc lỏng; `validate` bắt buộc). Giải được fixture `fixtures/variants/play-sort-into-groups.json`. Trong 6 fixture sai `sort-*.json`: app từ chối `sort-missing-done` đúng con trỏ CLI `/play/messages/done`; 5 cái còn lại giải được, không crash.
- **LessonEngine:** `sortIntoGroups(block:placed:held:actions:rules:)` (`SortIntoGroups.swift`), chép theo bản tham chiếu `reference-engine.mjs`. Chạy qua `VectorHarness` như các vector khác (`engineSuites` thêm `sort-into-groups`, tối thiểu 12). **Kết quả: 27/27 case khớp** (chạy bằng `swiftc` ngoài simulator; cả 7 bộ vector, 184/184 case, vẫn khớp). QĐ 8 (đang cầm A, chạm hay kéo B đã trong giỏ → `locked.B`, `held` vẫn là A) có unit test Swift riêng `SortIntoGroupsExtra` (`Tests/LessonEngineTests/SortIntoGroupsTests.swift`).
- **LessonSession:** thêm `sort`, `sortShelfItems` (xáo theo lượt, cùng khoá `play` như khay), `sortState`, `sortMove`, `sortPreview`, `sortBubble`, `sortMoveUtterance`, `tapSortBasket`, `sortLitGroup`, `hasPlay`. Bước Chơi có khi bài có khay **hoặc** giỏ. Xong giỏ thì `playCompleted` như khay.
- **Màn `SortStep`** (`Views/SortStep.swift`, `Views/SortBasket.swift`), hướng 1 theo spec designer: giỏ dựng bằng `Shape` và token (miệng bầu dục, thân lõm theo nửa dưới bầu dục, dải tối 8 %, ảnh mẫu, tên một thứ tiếng), đĩa thẻ trong miệng giỏ chồng −14/−22. Chạm thẻ thì xem to (`PlayZoomSheet` nhận `choices` = hàng giỏ mini thay nút Chọn). Kéo theo `PlayTouchGate`, `PlayDragMode` của SK-073. Một giỏ sáng mỗi lúc, các giỏ khác mờ 40 %, nhún 1 lần. Thẻ đã xếp để lại lỗ lõm. Xong thì lỗ mờ, nút → rộng hết nội dung hiện dưới giỏ. Giảm chuyển động tắt bay, trượt, nhún, phóng.
- `LessonPlayerView` chọn `PlayStep` khi có khay, `SortStep` khi có giỏ. Khay `build_tray` không đổi code đường đi; nút → của Học dùng `hasPlay`.

**Quyết định ios-dev**
1. **Ánh xạ thao tác (hướng 1):** mở xem to không gọi engine. Giỏ mini, kéo thả, action VoiceOver đều là `drag(card, to: giỏ | nil)`. Chạm giỏ rỗng là `basket(giỏ)` → `pick_first`. **Chạm giỏ đã có thẻ không gọi engine** (chỉ đọc tên giỏ rồi tên các thẻ), vì engine sẽ trả `pick_first` mà màn không nói câu đó với giỏ có thẻ.
2. **Số lần sai** (QĐ 12): session giữ `placed` lúc mở Chơi cộng chuỗi thao tác từ lúc đó, và engine chạy lại cả chuỗi. Vào lại Chơi (mở lại bài, hoặc Học → Chơi) thì đếm lại từ 0.
3. **Khôi phục `placed`** như khay: lưu `AttemptProgress.sortPlaced` (khoá `sort_placed`, tuỳ chọn, file cũ vẫn đọc được). Không lưu `held`, không lưu số lần sai. Nếu engine từ chối trạng thái đã lưu (`invalid_placed`, `unknown_*`) thì bỏ nó, chơi lại từ đầu, ghi log (QĐ 13).
4. **Lỗi `unknown_*` từ thao tác trên màn:** `assertionFailure` ở bản debug, bỏ qua ở bản phát hành (QĐ 13).
5. **Bài có thẻ trỏ tới giỏ không có thật** (`validate` chặn; app vẫn giải được `sort-item-unknown-group.json`): bỏ bước Chơi, ghi log, không để bé kẹt.
6. **Nhật ký sai cho playtest:** mỗi lần thả sai giỏ ghi một dòng JSON vào `play_sort_mistakes.jsonl`, cạnh file lượt học (`at`, `lesson_id`, `attempt_id`, `item`, `group`). Không có id của bé, không gửi lên server. Thả ra ngoài giỏ không ghi.
7. **Giỏ sáng (QĐ 10):** tiêu điểm là thẻ đang kéo hoặc đang xem to. Không có tiêu điểm thì dùng "thẻ chạm cuối", tức thẻ vừa nhấc, mở xem to hoặc vừa xếp sai. Nhờ vậy nhấc một thẻ không có trong `hinted` thì tắt sáng, và sáng không quay lại cho tới khi bé nhấc lại thẻ có trong `hinted`.
8. **Lời và giọng:**
   - Bong bóng: `start`; khi sai là `feedback` của thẻ; khi đúng về `start`; chạm giỏ rỗng là câu `pick_first`; khi xong là `done`.
   - Giọng: khi đúng đọc tên giỏ; khi xong đọc tên giỏ rồi `done`; khi sai đọc `feedback`; thả ra ngoài thì im.
   - Mở Chơi tự đọc `prompt` rồi bong bóng, như khay.
   - Bạn đồng hành: vui khi đúng và khi xong, nghĩ khi sai.
9. **Gợi ý lần đầu của giỏ có cờ riêng** `play_sort_hint_seen.json` (`PlayHintStore(directory:fileName:)`). Đây là trò khác: bé đã thấy gợi ý khay vẫn thấy gợi ý giỏ một lần. Bàn tay chỉ chạm thẻ đầu tiên còn trên kệ.
10. **Thả trúng giỏ:** khung giỏ nới 5 pt (nửa khe giữa hai giỏ) để hai giỏ không chung điểm. Không nới 16 như khay.
11. **Đổi sang hướng 2:** chỉ phải đổi `zoomChoices` (thành nút Chọn) và thao tác chạm giỏ (`pick` rồi `basket`). Phần còn lại của màn giữ nguyên.

**Chuỗi app mới** (`Localizable.xcstrings`, EN + VI):
- `lesson.play.sort.pick_first`: lấy câu của designer.
- `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort`: **chữ tạm của ios-dev**, chờ content-editor viết lại. Phiên chính sinh clip `ui-voice`; chưa có clip thì chỉ in chữ.
- `lesson.play.a11y.sort_into %@`, `lesson.play.a11y.basket_with %@ %@`, `lesson.play.a11y.basket_empty %@`.

**Bài thử:** `apps/ios/TestContent/explorer/fixture-explorer-sort/`
- Bài lấy từ fixture Explorer iOS: bỏ Khởi động; Chơi có 3 giỏ (đi, bay, bơi) và 4 thẻ (chó, mèo, vẹt, cá vàng), có `feedback`, không ảnh thật.
- Mở bằng `-SKContentFolder <repo>/apps/ios/TestContent -SKOpenLesson 00000000-0000-4000-8000-0000000007a2 -SKTestProfile YES -SKResetProfile YES`.
- Chưa chạy `content-cli validate` trên thư mục này.

**Test viết thêm**
- `ContentModelTests/SortIntoGroupsModelTests`. `ContentModelTests.invalidFixturesNeverCrash` thêm `sort-missing-done.json`.
- `LessonEngineTests`: vector `sort-into-groups` trong `SharedVectors`, cộng `SortIntoGroupsExtra`.
- `LessonPlayerTests/SortSessionTests`.
- UI: `ScienceKidsUITests/SK071SortUITests` (`testSortIntoBaskets`, `testDropOutsideSaysNothing`), chụp `sk071-01…07`.

**Chưa chắc / chưa kiểm**
- Chưa chạy trên simulator, chưa so màn với `x71-*.png`. Phiên chính chạy một lần trên iPhone 16. Số đo giỏ (174/190/244, mini 130) đặt cứng theo spec; tên giỏ dài có thể co tới 0,85.
- iPad chưa kiểm (tiêu chí "3 giỏ 6 thẻ vừa một màn").
- VoiceOver action "Xếp vào …" mới qua build, chưa thử bằng VoiceOver thật.
- Chưa có bài thật nào dùng giỏ (content-editor đổi ở đợt 4).

## Tester đợt 2 (27/11) · rà diff dev + ios-dev bước 1

Chạy một lần. Log app (ios-dev chạy, iPhone 16): `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-d2/test.log`; ảnh `…/sk074-d2/shots/sk071-*.png`. Phần pipeline tester tự chạy, không simulator.

**Lỗi chặn:** không có.

**Nên sửa**

1. **Fixture mẫu `play-sort-into-groups.json` vi phạm chính luật `sort_image_reused`.** Ảnh giỏ `tray_carb` ("Carbohydrates") và ảnh thẻ `tray_rice` ("Rice") cùng `alt.en` = "A bowl of rice", tức đúng cái mà designer cấm ("ảnh giỏ phải khác mọi thẻ, bé chỉ cần ghép hai hình giống nhau").
   - Tái hiện: `npm --prefix tools/content-cli run validate -- packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/topic.json packages/content-schema/fixtures/variants/play-sort-into-groups.json`
   - Thực tế: `/play/groups/2/image [sort_image_reused] ảnh giỏ tray_carb trùng ảnh thẻ tray_rice (cùng alt.en "A bowl of rice")` và `/play/type [play_type_not_allowed] … nhóm discoverer` (fixture nằm trong chủ đề Discoverer `an-uong-lanh-manh`).
   - Mong đợi: bài mẫu mà ios-dev và content-editor chép theo thì phải qua được chính `validate` của ticket. Đề nghị đổi ảnh giỏ `tray_carb` (ví dụ bó lúa / ổ bánh mì) và ghi rõ trong `README` rằng fixture nằm ở chủ đề Discoverer nên `play_type_not_allowed` là cố ý (hoặc chuyển fixture sang một topic Explorer).

2. **Tiêu chí "Chơi trên iPhone 16" chưa có bằng chứng: UI test đỏ ở lượt chạy, và file test đã bị sửa sau lượt chạy nên chưa chạy lại.**
   - Lượt chạy 16:24–16:25: `SK071SortUITests` 1/2, `testSortIntoBaskets` đỏ: `SK071SortUITests.swift:101: XCTAssertTrue failed - Biết đi, has con mèo`.
   - Nguyên nhân: assert so nhãn giỏ với chữ tiếng Anh, trong khi màn in tên giỏ và tên thẻ theo `mode.name` (tiếng Việt ở chế độ Song ngữ). Là lỗi của test, không phải của màn.
   - `apps/ios/ScienceKidsUITests/SK071SortUITests.swift` có mtime 16:26:46, tức **sau** khi lượt chạy kết thúc (16:25:30); bản hiện tại đã nhận cả hai thứ tiếng (`says(_:_:)`). Theo luật "test một lần", tester **không chạy lại**: trạng thái đúng là **chưa kiểm**, cần ios-dev chạy lại một lượt khi đóng bước 1.
   - Mã app không đổi sau lượt chạy (mtime `SortStep.swift` 16:03, `LessonSession.swift` 16:11), nên các kết quả khác của lượt đó vẫn dùng được.

3. **Nhãn VoiceOver của giỏ trộn hai thứ tiếng.** Khung chuỗi lấy theo ngôn ngữ máy (`lesson.play.a11y.basket_with %1$@, has %2$@`), còn tên giỏ và tên thẻ lấy theo chế độ ngôn ngữ của hồ sơ (`mode.name`, tiếng Việt). Kết quả thật trong log: **"Biết đi, has con mèo"**. Bé dùng VoiceOver nghe một câu lai, giọng đọc cũng sai ngôn ngữ. Cùng vấn đề ở `basket_empty` và `lesson.play.a11y.sort_into`.
   - Chỗ: `Views/SortStep.swift` `basketLabel(name:cards:)` và `zoomChoices`.
   - Đề nghị: chọn một ngôn ngữ cho cả câu (theo `mode`, như SK-054 Quyết định 4 đã làm với `alt`), hoặc PM chốt luật chung cho mọi chuỗi a11y có chèn tên nội dung.

4. **Ba chuỗi app mới của màn giỏ chưa có trong `content/ui-voice/strings.json`** (`lesson.play.sort.pick_first`, `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort`); file đó mới có 4 khoá gợi ý của SK-059. Vì vậy chưa có clip: câu nhắc "Em chạm một hình trước nhé" và câu gợi ý **chỉ in chữ, không đọc**. Bé 5–7 chưa đọc được chữ, nên tiêu chí "Chạm giỏ khi chưa nhấc thẻ: nghe câu nhắc" chưa đạt cho tới khi phiên chính sinh clip `ui-voice`.

5. **Chữ tạm `lesson.play.hint.first.sort` EN 10 từ** ("Tap a picture. Then tap the group it goes in."), trên mức 8 từ EN của Explorer, và là hai câu. Content-editor viết lại như ios-dev đã ghi.

6. **Ảnh chụp chưa chứng minh được dấu phản hồi sai (SK-044).** `sk071-03-wrong.png` và `sk071-04-hint2.png` không thấy mẩu gấp góc vì `shot` chụp sau `sleep(1)` trong `sortFromZoom`, còn `refusedFlash` chỉ 0,9 s. Đề nghị chụp ngay sau thao tác, hoặc thêm một assert vào test.

**Ghi chú (đã kiểm, đạt)**

- **Engine.** Đọc `Sources/LessonEngine/SortIntoGroups.swift` đối chiếu từng nhánh với bản tham chiếu `reference-engine.mjs`: cùng thứ tự kiểm lỗi (`unknown_item` → `unknown_group` → `invalid_placed`), cùng xử lý `pick`/`basket`/`drag`, `held` về `nil` sau mỗi lần thả, `locked` giữ nguyên thẻ đang nhấc, `done` thắng mọi khoá, `hinted` theo `rules.max_tries`. Không thấy chỗ lệch. Trên máy: `vectors sort-into-groups: 27/27 pass · confirmed 27/27`, tổng `vectors all: 184/184`; `SortIntoGroupsExtra`, `SortIntoGroupsModelTests`, `SortSessionTests` xanh; tổng unit 248 pass.
- **Ngưỡng giỏ sáng (QĐ 9) đúng:** `LessonSession.sortScoringRules` = `rules.scoring(forFormat: "sort_into_groups")`; `content/rules.json › explorer.max_tries_by_format` chỉ có `true_false`, nên rơi về `max_tries` = 2.
- **Luật cốt lõi** đúng ở cả hai tầng: engine `continue` khi thẻ đã trong giỏ (`pick` và `drag`); màn vẽ ô đã xếp thành lỗ lõm `accessibilityHidden(true)`, không có `accessibilityActions`, không có nút bỏ ra (test cũng quét `label CONTAINS 'remove' OR 'bỏ'` = 0).
- **Khoá chạm SK-073 còn nguyên** trong màn giỏ: `PlayTouchGate` dùng đủ (`lifted`/`settled`/`dropped`/`fingerMoved`/`fingerUp`), `touchOpen` khoá hit-test ở header, bong bóng, hàng giỏ và nút →, `acceptsTap(.shelfCell)` cho chạm sạch, `PlayDragMode` cho chế độ kéo. Cùng khuôn với `PlayStep`.
- **Mã `validate` kiểm bằng fixture** (bản chép `content/` trong scratchpad, dựng một khối `sort_into_groups` thật trên `goi-ten-va-nhom-dong-vat/01`):
  - bài đổi sang giỏ → mất `explorer_play_legacy`, 0 lỗi; 64 bài Explorer còn khay vẫn ra đúng 64 cảnh báo;
  - bỏ `feedback` một thẻ → `sort_feedback_required` ở `/play/items/1`;
  - bỏ `image` một giỏ → `sort_image_required` ở `/play/groups/1`;
  - brief giỏ "Dùng lại hình `sort_dog`" → `sort_image_reused` (cùng một hình);
  - giỏ và thẻ cùng `alt.en` → `sort_image_reused` (cùng alt.en);
  - 7 thẻ → lỗi `schema` "tối đa 6 #### item";
  - đặt khối giỏ vào một bài Discoverer → `play_type_not_allowed`.
  Mọi dòng đúng số dòng markdown và đúng JSON pointer.
- **Ảnh so canvas** (`x71-start`, `x71-zoom`, `x71-hint2`): khớp bố cục — 3 giỏ một hàng, miệng giỏ bầu dục, tên giỏ một thứ tiếng viết hoa, kệ 2 cột, tờ xem to có hàng giỏ mini thay nút "Chọn" (không có nút `lesson.play.zoom.pick`), sai lần 2 thì giỏ đúng có lớp vàng hoè lệch và hai giỏ kia mờ. Bạn đồng hành đổi mặt khi sai (so hai ảnh: vùng mặt khác nhau ở `01-start` so với `03-wrong`, và `03-wrong` = `04-hint2`).
- Màu và số đo của `SortStep`/`SortBasket` đều lấy từ token, không có màu hay chuỗi hard-code.
- `Localizable.xcstrings`: 7 khoá mới đều có đủ `en` và `vi`.

**Chưa kiểm**
- iPad (tiêu chí "3 giỏ 6 thẻ vừa một màn"); VoiceOver thật; bài thật (chưa bài nào dùng giỏ); `content-cli validate` trên `apps/ios/TestContent/explorer/fixture-explorer-sort`; `testSortIntoBaskets` sau khi ios-dev sửa test (mục "Nên sửa" 2).

## ios-dev (27/11, lượt 2) · sửa theo tester đợt 2

**Nên sửa 3 · nhãn VoiceOver giỏ một quy tắc.** Quyết định (ios-dev, theo quy ước SK-012 của khay): khung câu là chuỗi giao diện, theo ngôn ngữ máy như mọi chuỗi giao diện khác; **tên nội dung chèn vào luôn đọc tên EN trước, rồi tên đang hiện trên màn nếu khác** ("Walks, Biết đi"). Hàm chung `LanguageMode.spokenName(_:)` (`LessonPlayer/Language.swift`); `spokenLabel` của khay (`PlayStep`) và của giỏ (`SortStep`) đều gọi nó.
- Áp cho: `SortStep.basketLabel` (tên giỏ và từng thẻ, các thẻ cách nhau bằng `; ` vì mỗi tên đã có dấu phẩy), nút giỏ nhỏ trong `zoomChoices` ("Put in Flies, Biết bay"), action "Put in…" của ô kệ, và lời báo VoiceOver khi xếp đúng (trước chỉ đọc tên giỏ theo `mode.name`).
- Ví dụ máy EN, Song ngữ: "Walks, Biết đi, has cat, con mèo" (trước: "Biết đi, has con mèo"). Chế độ English: "Walks, has cat". Câu cả dòng (`wrong`, `done`, `pick_first`) vẫn đọc theo `mode.sentence`, không đổi.
- Lý do không chọn "cả câu theo `mode`": mọi chuỗi giao diện khác của app đọc theo ngôn ngữ máy (giọng VoiceOver cũng theo máy); đổi riêng nhãn giỏ thì lệch với khay và nút. Nếu PM muốn luật khác cho mọi nhãn có chèn tên, chỉ sửa một hàm `spokenName`.
- Test: `SpokenNameTests` (unit, `ChoiceAccessibilityTests.swift`); `SK071SortUITests.testSortIntoBaskets` thêm assert nhãn giỏ bắt đầu bằng "Walks" và chứa "has cat", nhãn giỏ nhỏ bắt đầu bằng "Put in Flies".

**Nên sửa 2 + lỗi phiên chính báo (test2.log, dòng 133).** Quiz Explorer không có `lesson.prompt` nên `A2Lesson.waitQuiz` (của Discoverer) báo "Quiz did not open" dù các nút `lesson.choice.q1_*` đã hiện. Thêm `waitExplorerQuiz` riêng trong `SK071SortUITests` (đợi nút `lesson.choice.*` hoặc `lesson.tf.*`, không có `lesson.warmup.tag`); không đổi `waitQuiz` chung để các test Discoverer giữ nguyên độ chặt.

**Nên sửa 6 · dấu gấp góc SK-044.** UI test chụp ngay sau cú chạm giỏ sai, trước `waitForNonExistence` và `sleep(1)`: `sk071-03a-wrong-mark`, `sk071-04a-hint2-mark` (ở chế độ giảm chuyển động, `answer` chạy ngay khi chạm nên ảnh rơi trong 0,9 s của `refusedFlash`). Không thêm assert: dấu chỉ là hình (`PaperChoiceStyle(.wrong)`), không lộ ra cây trợ năng, và thêm `accessibilityValue` "sai" chỉ để test thì đổi lời VoiceOver. Nếu ảnh vẫn không thấy mẩu gấp góc thì **kiểm bằng mắt khi Duy thử**.

**Nên sửa 4 · ba câu màn giỏ.** Chép chữ chốt của content-editor (`content/ui-voice/strings.json`) sang `Localizable.xcstrings` cho `lesson.play.sort.pick_first`, `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort`, bỏ comment "Temporary words…". Đối chiếu bằng script: 14/14 giá trị (7 khoá × EN, VI) trùng từng ký tự. Thêm unit test `UIVoiceStringsTests` để giữ điều này: mọi khoá trong `strings.json` có trong catalog với đúng chữ, và mọi khoá màn Chơi đọc qua `UIVoiceCatalog` (khay 4 + giỏ 3) có câu trong `strings.json`.
- Phát clip: màn giỏ đã đi cùng đường với gợi ý khay SK-073 (`SortAppLine.spoken(key)` lấy `UIVoiceCatalog.main.hash(for:language:)` theo khoá; gợi ý `first` phát khi hiện, `again` phát khi nhắc, `pick_first` phát sau tên giỏ khi chạm giỏ rỗng). Không cần sửa mã: khi phiên chính chạy xong `ui-voice build`, build kế tiếp nhúng `content/.build/ui-voice/` và ba câu có giọng. Chưa nghe trên máy.
- Nên sửa 5 (EN 10 từ) hết theo chữ mới: "Tap a picture, then tap its basket." (7 từ).

**Mục 5 của phiên chính (fixture dev có thể đổi).** `SortIntoGroupsModelTests.schemaVariantFixture` chỉ đếm (3 giỏ, 6 thẻ, đủ ảnh và `feedback`, nhóm của thẻ ⊂ khoá giỏ), không đọc khoá hay tên nên đổi ảnh `tray_carb` hay đổi khoá không phải sửa; chỉ phải sửa nếu dev đổi số giỏ/thẻ. Fixture lúc kiểm (mtime 15:54) chưa đổi.

**Build:** `xcodebuild build-for-testing -scheme ScienceKids -destination 'generic/platform=iOS Simulator'` exit 0, không lỗi (app, `ScienceKidsUITests`, mọi test target SKKit). Không boot simulator, không chạy test.

**Cần chạy một lần (iPhone 16):** `LessonPlayerTests/KeyPointPicturesVectorTests`, `LessonPlayerTests/KeyPointPicturesTests`, `LessonPlayerTests/SpokenNameTests`, `LessonPlayerTests/UIVoiceStringsTests`, `LessonPlayerTests/ChoiceAccessibilityTests`, `LessonPlayerTests/SortSessionTests`, `ScienceKidsUITests/SK071SortUITests` (cả hai test). Nên chạy cả `SK047FlowUITests` hoặc test khay có nhãn "Remove …" vì `spokenLabel` của khay giờ gọi hàm chung (cùng kết quả, chỉ đổi chỗ).

## Dev (27/11, lượt 2) · fixture `play-sort-into-groups.json` theo tester đợt 2 mục 1

**Đã làm** (`packages/content-schema`, sinh lại bằng `node scripts/make-invalid-fixtures.mjs`):
1. **Ảnh giỏ khác mọi thẻ:** giỏ `tray_carb` không còn chép ảnh ô Học `explore_carb` ("A bowl of rice", trùng thẻ `tray_rice`). Ảnh giỏ mới: `alt` "A bundle of ripe rice plants" / "Bó lúa chín", brief bó lúa chín buộc lạt, có "Từ khoá tìm ảnh (EN)". Hai giỏ còn lại giữ ảnh ô Học.
2. **Fixture sang chủ đề Explorer:** thêm `fixtures/variants/explorer/an-uong-lanh-manh/topic.json` (bản chép chủ đề mẫu, `age_group: explorer`, `id` `00000000-0000-4000-8000-000000000071`; thư mục mang tên slug vì `validate` buộc slug trùng tên thư mục). Bài `play-sort-into-groups.json` trỏ `topic_id` sang chủ đề đó; `test/variant-fixtures.json` ghi context là topic Explorer này. Không đặt trong `fixtures/valid` (app iOS đóng gói nguyên thư mục đó).
3. **Bài theo luật Explorer** (nếu không thì 8 lỗi tuổi): `w1` và `q2` từ `fill_blank_bank` thành `true_false` có hình; `q5` từ `multi_choice` thành `single_choice` 3 lựa chọn (cá đúng, cơm, chuối); lựa chọn `q4` thêm hình; `q1`, `q5`, `q6` thêm hình câu; DOK 1·1·1·2·2·2; vài câu EN rút còn ≤ 8 từ (`q3.prompt`, `q6.explanation_correct`, `key_points[2]`). `id`, `key` mọi câu giữ nguyên.
4. **Không đổi với ios-dev:** tên file, khoá `play` (`tray`), khoá 3 giỏ và 6 thẻ, `feedback`, `messages` giữ nguyên; `SortIntoGroupsModelTests.schemaVariantFixture` (3 giỏ, 6 thẻ, đủ ảnh và `feedback`, `skipped` rỗng) không cần sửa. Chỉ khác: `topic_id`, ảnh giỏ `tray_carb`, và format/hình các câu Khởi động, Quiz nói trên (app vẫn giải mã được: `true_false`, `single_choice`). ios-dev chạy lại test này ở lượt kế để chắc.

**Kết quả:** `npm --prefix tools/content-cli run validate -- packages/content-schema/fixtures/variants/explorer/an-uong-lanh-manh/topic.json packages/content-schema/fixtures/variants/play-sort-into-groups.json` → nhóm explorer, **0 lỗi**, exit 0; còn cảnh báo kế thừa từ bài mẫu (`image_brief_keywords` ở các brief cũ, 3 `key_point_picture` `no_shared_words` như bài mẫu gốc). Không còn `sort_image_reused`, `play_type_not_allowed`. `packages/content-schema` `npm test`: **196/196 pass**.

**File đã sửa:** `packages/content-schema/scripts/make-invalid-fixtures.mjs` (`BASKET_IMAGE`, `toExplorer`, `toExplorerTopic`, context theo từng variant), sinh lại `fixtures/variants/play-sort-into-groups.json`, `fixtures/variants/explorer/an-uong-lanh-manh/topic.json` (mới), `test/variant-fixtures.json`, các `fixtures/invalid/sort-*.json` (ảnh giỏ `tray_carb` mới, lỗi ghim không đổi); `packages/content-schema/README.md`.

**Việc tester cần kiểm:** chạy lại lệnh `validate` trên (0 lỗi); ios-dev chạy `SortIntoGroupsModelTests` một lần.

### Tester kiểm dev lượt 2 (27/11, đợt 3)

Chạy một lần, 27/11 khoảng 20:10. Lúc chạy, `content/rules.json` **đã có** `play_types` (phiên chính thêm ở đợt 4).

```
npm --prefix tools/content-cli run validate -- \
  packages/content-schema/fixtures/variants/explorer/an-uong-lanh-manh/topic.json \
  packages/content-schema/fixtures/variants/play-sort-into-groups.json
→ validate: 2 file (1 topic, 1 lesson) · nhóm explorer · 0 lỗi · 28 cảnh báo · luật content/rules.json · app 0.1.0   (exit 0)
```

28 cảnh báo = **25 `image_brief_keywords`** (brief cũ của bài mẫu thiếu "Từ khoá tìm ảnh (EN)"; brief ảnh giỏ mới `tray_carb` **có** từ khoá) + **3 `key_point_picture` `no_shared_words`** (ý 1, 2, 3, như bài mẫu gốc). **Không còn** `sort_image_reused`, `play_type_not_allowed`: khớp báo cáo của dev. `packages/content-schema` `npm test`: **196/196 pass** (chạy sau khi ghim ba case `key_point_warnings`, xem dưới).

**Lỗi 1 (không chặn đợt 4, nhưng sửa trước khi content-editor chép mẫu): cả ba giỏ của fixture vẫn dùng ảnh cùng chủ thể với một thẻ của chính giỏ đó.**

| Giỏ | `alt.en` ảnh giỏ | Thẻ cùng giỏ | `alt.en` thẻ |
| --- | --- | --- | --- |
| `tray_carb` | A bundle of ripe rice plants (bó lúa chín) | `tray_rice` | A bowl of rice (bát cơm) |
| `tray_protein` | A fried egg (trứng ốp la) | `tray_egg` | Boiled eggs (trứng luộc) |
| `tray_veg` | An orange and some vegetables (brief: "Quả cam sành bổ đôi đặt cạnh **bó rau muống** buộc lạt") | `tray_greens` | A plate of boiled water spinach (đĩa **rau muống** luộc) |

- Bước tái hiện: `python3 -c` đọc `packages/content-schema/fixtures/variants/play-sort-into-groups.json`, in `play.groups[].image.alt.en`, `play.groups[].image.brief` và `play.items[].image.alt.en` theo `items[].group`.
- Mong đợi: luật của designer và brief đợt 4 — "ảnh giỏ lấy từ ô Học, **khác loài với mọi thẻ** và không giống thẻ nào", để bé phải xếp theo *nhóm thức ăn* chứ không ghép hai hình giống nhau.
- Thực tế: lúa ↔ cơm là cùng một cây; trứng ốp la ↔ trứng luộc là cùng một món; rau muống có mặt ở **cả hai** ảnh của giỏ rau. Lượt sửa 1 của dev mới gỡ được chỗ trùng *y hệt* (cùng `alt.en`), chưa gỡ chỗ *nhìn là giống*.
- Vì sao máy không bắt: `sort_image_reused` chỉ so **cùng asset** hoặc **`alt.en` giống hệt nhau** (`tools/content-cli/src/validate/age-rules.ts:436`). Giống về chủ thể thì chỉ người thấy.
- Đề nghị (dev chọn, không tự sửa): (a) đổi ảnh giỏ sang một món **không phải thẻ nào** — ví dụ giỏ Chất bột đường dùng củ khoai (chú ý `q3` đang có khoai lang), giỏ Chất đạm dùng miếng thịt hoặc hạt đậu, giỏ Rau quả dùng quả táo hay bó cà rốt; (b) nếu giữ, ghi lý do vào fixture và **viết thẳng vào brief đợt 4** rằng mẫu này không phải mẫu để chép phần ảnh giỏ. Cân nhắc thêm một cảnh báo máy (so danh từ chính của `alt.en` hoặc từ khoá brief của giỏ với từng thẻ) ở lượt dev sau; chưa có thì tiêu chí "ảnh giỏ khác mọi thẻ" của đợt 4 phải kiểm bằng mắt và ghi vào ticket.

**Góp ý:** 25 cảnh báo `image_brief_keywords` là của bài mẫu cũ, không phải việc của SK-071; nhưng fixture này là mẫu cú pháp cho content-editor đợt 4, nên để nguyên thì người soạn dễ chép lại brief thiếu từ khoá. Thêm "Từ khoá tìm ảnh (EN): …" cho các brief trong fixture là việc nhỏ, làm cùng lượt sửa ảnh giỏ thì fixture sạch cảnh báo ảnh.

**Ngoài ra (SK-069 Quyết định 12, làm cùng lượt):** đã ghim `derived.key_point_warnings` cho ba case còn lại của `packages/content-schema/test-vectors/key-point-pictures.json` — 004 (`no_shared_words` ý 0,1,2), 007 (ý 0), 013 (ý 1) — và sửa dòng `notes` tương ứng. `node test-vectors/tools/run-reference.mjs`: 225/225 case khớp, "**6 case ghim cảnh báo, khớp**"; `node test-vectors/tools/check-vectors.mjs`: OK, 9 file, 225 case, 0 lỗi; `npm test` của `content-schema`: 196/196.

## Content-editor màn giỏ (27/11) · ba câu app của `SortStep` *(nháp AI, chờ PM/Duy duyệt)*

Trả lời mục "Nên sửa" 4 và 5 của tester đợt 2. Đã thêm ba khoá vào `content/ui-voice/strings.json` (đúng định dạng `science-kids/ui-voice-strings@1`, mỗi khoá có `ticket`, `note`, `en`, `vi`).

| Khoá | Lúc phát | Chữ tạm (ios-dev) | Chữ chốt EN | Chữ chốt VI |
| --- | --- | --- | --- | --- |
| `lesson.play.sort.pick_first` | Chạm giỏ rỗng khi chưa chọn hình (engine trả `pick_first`); app đọc tên giỏ rồi đọc câu này | Tap a picture first. · Em chạm một hình trước nhé. | **Tap a picture first.** | **Em chạm một hình trước nhé.** |
| `lesson.play.hint.first.sort` | Gợi ý lần đầu của màn giỏ, phát trước lời mở màn | Tap a picture. Then tap the group it goes in. · Em chạm một hình. Rồi chạm vào nhóm của nó nhé. | **Tap a picture, then tap its basket.** | **Em chạm một hình, rồi chạm vào giỏ của nó nhé.** |
| `lesson.play.hint.again.sort` | Nhắc lại sau ba lần xem to mà chưa xếp hình nào | Look at the picture, then tap its group. · Em nhìn hình, rồi chạm vào nhóm của nó nhé. | **Let's fill the baskets! Tap a picture, then tap its basket.** | **Xếp hình vào giỏ thôi nào! Em chạm một hình, rồi chạm vào giỏ của nó nhé.** |

**Số từ EN (Explorer ≤ 8 mỗi câu):** `pick_first` 4; `first.sort` 7, một câu; `again.sort` 4 + 7.

**Lý do**
- **Giữ câu `pick_first` của designer.** Câu ngắn, nói đúng việc cần làm tiếp. Ở hướng 1, chạm hình sẽ mở xem to có hàng giỏ mini, nên làm theo câu này là bé tự tới đúng chỗ xếp.
- **`first.sort` gộp thành một câu 7 từ.** Chữ tạm dài 10 từ và tách hai câu. Clip này phát trước lời mở màn, nên càng ngắn càng tốt (bài học T5 của SK-073).
- **Không nói "xem to".** Màn xem to tự mở khi bé chạm hình, và hàng giỏ mini nhún một lần ở lần mở đầu (SK-073 C6). Câu chỉ cần dẫn bé tới việc chạm giỏ.
- **"basket · giỏ" thay cho "group · nhóm".** Bé 5–7 tuổi thấy một cái giỏ có hình và tên, không thấy một "nhóm". Gọi đúng cái bé nhìn thấy, như "tick · dấu tích" và "circle · ô tròn" ở SK-073. Luật "lời nhắn không gọi tên vật chứa" ở `content/TEMPLATE.md` là cho `messages.*` của từng bài, vì khay mỗi bài vẽ một kiểu (mâm, khay…). Giỏ thì app vẽ cùng một `Shape` ở mọi bài, nên chữ chung của app gọi tên giỏ được.
- **"its basket · giỏ của nó"** nói ý "giỏ hợp với hình" bằng từ dễ nhất, không lộ đáp án. VI không dùng "xếp hình" đứng một mình vì dễ hiểu thành đồ chơi xếp hình; "xếp hình vào giỏ" thì rõ.
- **Không câu nào nói kéo.** Bàn tay gợi ý của màn giỏ chỉ chạm ở cả `first` lẫn `again` (`SortStep.hintHand`, `drags: false`; designer mục 9; ios-dev Quyết định 9). Chữ và hình phải nói cùng một điều (SK-073 D2). Bé vẫn kéo được, chỉ là gợi ý không dạy cách đó. Nếu sau này `again` của giỏ cho bàn tay kéo thì content-editor viết lại vế "Or drag it into a basket." · "Hoặc em kéo hình vào giỏ nhé."
- **`again.sort` mở bằng một câu nêu mục tiêu**, giống "Let's pick now! · Chọn thôi nào!" của `again.explorer`, rồi nhắc lại đúng câu `first`. Nhắc lại y hệt giúp bé nhận ra thao tác.

**Việc của người khác**
- **ios-dev:** chép đúng **từng ký tự** sáu câu ở cột "Chữ chốt" (lấy từ `content/ui-voice/strings.json`, không gõ lại) vào `apps/ios/ScienceKids/Resources/Localizable.xcstrings` cùng khoá. Câu `pick_first` không đổi chữ, chỉ cần bỏ "content-editor to confirm" trong `comment`. Bỏ chữ "Temporary words" trong `comment` của hai khoá gợi ý. So bằng script như SK-073 (6/6 khớp). UI test nào so chữ gợi ý thì đọc câu từ `Localizable.xcstrings`, không viết cứng.
- **Phiên chính:** chạy `npm --prefix tools/content-cli run ui-voice -- build` để sinh sáu clip mới. Có clip thì tiêu chí "Chạm giỏ khi chưa nhấc thẻ: nghe câu nhắc" mới kiểm được.
- **Tester:** kiểm lại "Nên sửa" 4 và 5 sau khi có clip.

**Còn chưa chắc:** chưa nghe clip TTS; độ dài clip `again.sort` VI ước khoảng 5–6 giây, sẽ biết khi chạy `ui-voice build`.

## Nghiệm thu PM đợt 2 (27/11, lượt 3, chế độ auto)

Phạm vi: phần bước 1 không đụng `content/` (dev, tester vector, designer, ios-dev; SK-074 đợt 2). PM đọc các mục Designer, Dev (hai lượt), ios-dev (hai lượt), Tester đợt 2, Content-editor màn giỏ, và kết quả chạy một lần của phiên chính. Tester dev lượt 2 ghi ở SK-069, SK-076 (0 lỗi chặn, `content-schema` 196/196); lệnh `validate` riêng trên fixture lượt 2 của ticket này chưa ai chạy lại (mục 3).

**Kết luận: phần đợt 2 đạt.** Ticket vẫn `in_progress`: bước 1 còn nội dung #1 (đợt 4), rồi Duy thử mẫu; bước 2 là đợt 10.

### 1. Bằng chứng

| Việc | Kết quả |
| --- | --- |
| Vector | 27 case `confirmed`; JS 27/27, Swift 27/27 |
| Unit trên iPhone 16 (một lượt, phiên chính 27/11) | ContentModel 33, LessonEngine 24 (gồm `sort-into-groups` 27/27, `SortIntoGroupsExtra`), LessonPlayer 196 (gồm `SortSessionTests`, `SpokenNameTests`, `UIVoiceStringsTests`, `ChoiceAccessibilityTests`, `KeyPointPicturesVectorTests`): pass |
| UI trên iPhone 16 | `SK071SortUITests` 2/2 (`testSortIntoBaskets`, `testDropOutsideSaysNothing`, bài thử `fixture-explorer-sort`); khay cũ không hỏng: `SK047FlowUITests` (`LearnWaits`, `SK062RunThrough`, `SK072`, `SK073 Pick`, `ShelfTapZooms`) pass |
| Pipeline | `content-cli` 493/493, `content-schema` 196/196, `validate content` 0 lỗi |
| Tester đợt 2 | 0 lỗi chặn. Sáu "Nên sửa" xử lý ở bảng 2 |
| Câu app | `content/ui-voice/strings.json` có 3 khoá giỏ; catalog trùng 14/14 ký tự (`UIVoiceStringsTests`); `ui-voice build` xong (EN 1,8–4,2 s, VI 2,1–6,2 s) |
| Tài liệu | `technical-plan.md` B4.2 đã ghi `sort_into_groups` là Chơi Explorer ở GĐ 0 (PM 27/11) |

### 2. "Nên sửa" của tester đợt 2

| Mục | Kết |
| --- | --- |
| 1 · fixture mẫu trái `sort_image_reused`, nằm ở chủ đề Discoverer | Đã sửa (dev lượt 2): ảnh giỏ bó lúa, fixture sang chủ đề Explorer, `validate` 0 lỗi |
| 2 · UI test đỏ do so chữ EN, sửa sau lượt chạy | Đã sửa, đã chạy lại: 2/2 pass |
| 3 · nhãn VoiceOver giỏ lai hai thứ tiếng | Đã sửa theo một luật chung (Quyết định 20). Nghe bằng VoiceOver thật: Duy |
| 4 · ba câu giỏ chưa có trong `ui-voice` | Đã sửa: content-editor viết, ios-dev chép, phiên chính sinh clip. Chưa ai nghe |
| 5 · câu gợi ý EN 10 từ | Đã sửa: "Tap a picture, then tap its basket." (7 từ) |
| 6 · ảnh chưa thấy dấu gấp góc SK-044 | Chưa đạt bằng ảnh: ảnh chụp ngay sau chạm vẫn không thấy mẩu gấp góc. Kiểm bằng mắt khi Duy thử mẫu #1. Không chặn |

### 3. Còn lại

**Chưa kiểm, agent làm ở đợt 4:**
- Tiêu chí "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo", "Giảm chuyển động", "Không hỏng bài cũ" (mở `cay-quanh-em/01` tới Quiz) trên **bài thật** `goi-ten-va-nhom-dong-vat/01`. Lượt đợt 2 chỉ có bài thử.
- iPad: 3 giỏ, 6 thẻ vừa một màn.
- `content-cli validate` trên `apps/ios/TestContent/explorer/fixture-explorer-sort` (ios-dev ghi chưa chạy).
- Tester chạy lại lệnh `validate` của dev lượt 2 trên fixture `play-sort-into-groups.json` (việc nhỏ, giao ở đợt 3).

**Chờ Duy, không chặn đợt 3–4:** chọn hướng chạm (đang chốt tạm hướng 1); nghe 6 clip câu giỏ; VoiceOver thật; dấu gấp góc; publish canvas màn giỏ.

**Chờ Duy, có chặn:** thử mẫu #1 sau đợt 4, rồi mới làm bước 2 (đợt 10).

### 4. Số máy báo của #1 cho đợt 4 (Quyết định 22)

Chạy lại sau SK-069 mục 9 (`SK-069-canh-bao.tsv`, 27/11 lượt 2), chủ đề `goi-ten-va-nhom-dong-vat`:

| `image_small` | `places_in_lesson` | `option_and_card` | `twice_in_run` | `alt_words_en` | `no_shared_words` | `same_best_group` | `explorer_play_legacy` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 13 | 7 | 4 | 0 | 2 (bài 7, ý 1 và ý 3) | 2 (bài 5, bài 6) | 8 |

`places_in_lesson` chạy lại sau khi đổi giỏ, vì ảnh giỏ lấy từ ô Học là thêm một chỗ dùng.

## Dev (27/11, đợt 4 bước 1) · `play_types` trong `rules.json`, test

Phiên chính đã thêm `play_types` vào `content/rules.json` (Explorer `["sort_into_groups"]`, Discoverer và Scientist `["build_tray"]`). Dev không sửa `content/`.

**Đã làm** (`tools/content-cli`):
- `test/rules.test.ts`: bảng `AUTHORING` thêm `play_types` cho ba nhóm, khớp `rules.json` mới; test mới "`PLAY_TYPES_BY_AGE` trùng `play_types` của `rules.json`" (bảng mặc định trong `src/validate/age-rules.ts` phải bằng khoá của `rules.json` ở cả ba nhóm, và có đúng ba nhóm). Nếu sau này đổi một bên mà quên bên kia, test đỏ.
- Gộp cùng lượt: `images check` và `images fetch` nhận `--rules` (SK-069 mục 10, xem ticket đó). Hai sửa nhỏ còn lại của SK-069 mục 10 (pointer `option_and_card`, tóm tắt theo `reason`, TSV) và SK-076 B5 (đơn vị viết liền số) đã làm ở lượt dev 27/11 lượt 3, có trong commit `624d55f`.

**Kết quả:**
- `npm test` (`tools/content-cli`): **498/498 pass** (trước 497); `npm run typecheck` sạch.
- `node tools/content-cli/src/cli.ts validate content` (từ gốc repo): 163 file markdown (21 chủ đề, 142 bài) · **0 lỗi · 290 cảnh báo** ở lần chạy đầu sau khi sửa. Lần chạy cuối: **0 lỗi · 289 cảnh báo**; chênh 1 do content-editor đợt 3 đang sửa `content/explorer/thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he.md` (dọn "Dùng lại hình"), không do lượt dev này (code validate không đổi). Explorer còn `build_tray` vẫn chỉ là cảnh báo `explorer_play_legacy` (không thành `play_type_not_allowed`).
- `images check content/images/explorer/goi-ten-va-nhom-dong-vat` có và không có `--rules content/rules.json` ra cùng một dòng: 8 file · lệch khung 0 · `image_small` 9 · `image_reused` 24 (`places_in_lesson` 13, `option_and_card` 7, `twice_in_run` 4). `image_small` 9 thay vì 10 ở bảng mục 4 (có thể designer đã `--larger` một ảnh; dev không kiểm).
- Không chạy `build`, `tts`, `check-pack` (phiên chính chạy).

**File đã sửa:** `tools/content-cli/test/rules.test.ts`; (SK-069) `src/images/aspect-report.ts`, `src/images/check.ts`, `src/images/fetch.ts`, `src/cli.ts`, `README.md`, `test/aspect.test.ts`.

## Content-editor bước 1 (đợt 4, 27/11) · giỏ cho 8 bài #1, máy báo của #1 *(nháp AI, chờ tester và PM)*

Gộp ba việc trong một lượt mở bài (SK-074 đợt 4 bước 4): SK-071 bước 1 (giỏ), SK-077 phần C cho #1 (ảnh máy báo), SK-054 (`alt` máy quét). Chưa chạy lệnh nào (content-editor không chạy được); mọi số ở đây tính tay, phiên chính chạy `validate --key-points`, `images check` để chốt.

**File đã sửa:** `content/explorer/goi-ten-va-nhom-dong-vat/01-con-vat-nuoi-trong-nha.md` … `08-oc-bach-tuoc-va-con-vat-bien.md` (8 bài), `_topic.md`; `content/TEMPLATE.md` (khung `sort_into_groups` ở mục C, đoạn "Chơi Explorer: xếp vào giỏ" sau "Luật khay", một chú thích ở khung mục B, một dòng ở mục A "Chỗ phải có `image`"; làm sau mốc "Mục B TEMPLATE xong 27/11" của SK-075). Không sửa `content/images/` (brief ảnh mới nằm trong bài, liệt kê ở mục 8). Không đổi id, không đổi `w1_lotus` của bài 1.

### 1. Giỏ và thẻ từng bài

`prompt` cả tám bài: "Put each … in its basket." · "Em xếp mỗi … vào đúng giỏ nhé." (bài 1 "pet", bài 2 "mammal", còn lại "animal"). Khoá block `tray` và id giữ nguyên, chỉ đổi `type`.

| Bài | Giỏ · màu · ảnh giỏ | Thẻ (giỏ) | Bỏ (bẫy và thẻ cũ) | `start` · `done` |
| --- | --- | --- | --- | --- |
| 1 | Walks · Biết đi · `gi_dong` · trâu gặm cỏ (`explore_plants` bài 6); Flies · Biết bay · `vang_hoe` · cò bay (`tray_egret` *Hô hấp*); Swims · Biết bơi · `cham` · cá heo (`tray_dolphin` bài 2) | chó, mèo (đi); vẹt yến phụng (bay); cá vàng (bơi) | voọc, cò, cá sấu (bẫy) | How does each pet move? · Great! Pets can walk, fly or swim. |
| 2 | On land · Trên cạn · góc vườn (`w1` bài 1); In the air · Trên trời · trời chiều (`w2`); In water · Dưới nước · ao làng (`q1` bài 4) | trâu (ảnh gặm cỏ), mèo; dơi; cá heo | chim sẻ, thằn lằn, cá vàng (bẫy) | Where does each mammal live? · Great! Mammals live in many places. |
| 3 | Bird · Chim · `vang_hoe` · vịt (`explore_birds`); Reptile · Bò sát · `nau_dat` · cá sấu (`q1_reptiles` *Khủng long*) | chim sẻ, cò, chim cánh cụt; thạch sùng, rùa | dơi, ếch (bẫy) | Is it a bird or a reptile? · Great! Birds have feathers. Reptiles have scales. |
| 4 | Fish · Cá · `cham` · cá chép (`explore_fish`); Amphibian · Lưỡng cư · `vang_hoe` · đàn nòng nọc (`explore_tadpoles`) | cá rô đồng, cá vàng; ếch, cóc | cá heo, thằn lằn, vịt (bẫy); cá chép (thành ảnh giỏ) | Is it a fish or an amphibian? · Great! You sorted fish and amphibians. |
| 5 | No legs · Không có chân · `cham` · cá heo (`tray_dolphin` bài 2); Two legs · Hai chân · `vang_hoe` · vẹt yến phụng (`tray_parakeet` bài 1); Four legs · Bốn chân · `gi_dong` · voi (`explore_special`) | rắn, cá chép; gà mái, cò; mèo, ếch | ghế đẩu, vịt cao su (bẫy) | Count the legs on each animal. · Great! Not every animal has four legs. |
| 6 | Plant-eater · Ăn thực vật · trâu gặm cỏ (`explore_plants`); Meat-eater · Ăn thịt · cò ngậm cá (`explore_meat`); Eats both · Ăn tạp · đĩa cơm (`explore_both`) | thỏ, voi (mới); cá sấu; vịt | tượng sư tử đá, cánh diều (bẫy); trâu, cò (thành ảnh giỏ); gà mái (để câu q4) | What does each animal eat? · Great! Animals eat different foods. |
| 7 | Six legs · Sáu chân · `vang_hoe` · châu chấu (`explore_insects`); More than six legs · Nhiều hơn sáu chân · `gi_dong` · cuốn chiếu (`explore_millipedes`) | kiến, bướm; nhện, tôm | chim sẻ, thằn lằn (bẫy); cua (ảnh quá ba chỗ), cuốn chiếu (thành ảnh giỏ) | Count the legs on each one. · Great! Insects have six legs. Spiders have eight. |
| 8 | Soft body · Thân mềm · `vang_hoe` · bạch tuộc (`explore_soft`); Spiny skin · Da có gai · `nau_dat` · sao biển (`explore_spiny`) | ốc sên, con mực (mới); nhím biển, hải sâm (mới) | cá ngựa, cá heo (bẫy); bạch tuộc, sao biển (thành ảnh giỏ); bọt biển (bỏ giỏ "Full of holes") | Is its body soft or spiny? · Great! None of them has a backbone. |

Số giỏ · thẻ: bài 1 3·4, bài 2 3·4, bài 3 2·5, bài 4 2·4, bài 5 3·6, bài 6 3·4, bài 7 2·4, bài 8 2·4. Bài 5 là bài 3 giỏ 6 thẻ, dùng kiểm tiêu chí iPad. Bài 1 giữ đúng giỏ đi, bay, bơi và bốn thẻ chó, mèo, vẹt yến phụng, cá vàng của tiêu chí "Sai không vào giỏ".

**`feedback`** (mỗi thẻ, 4–8 từ EN, chỉ chỗ cần nhìn hay việc cần làm, không nói đáp án, không gọi tên giỏ; VI dùng "nó" thay tên vì app vừa đọc tên thẻ). Câu dài nhất tám từ: bài 3 chim cánh cụt "Look! Does it have feathers and a beak?", bài 6 voi "What does it pick up with its trunk?", bài 8 ốc sên "Look at the part out of its shell.", nhím biển "Look at the long points all over it.". Đủ câu ở khối `### tray` từng bài.

**Lệch luật "mỗi nhóm `required` thành một giỏ" (ba bài hai giỏ), lý do:**
- Bài 3: khay cũ có "Bird that flies", "Bird that swims", "Reptile". Giỏ "Bird that swims" chỉ có chim cánh cụt, nên bé xếp được mà không cần biết chim cánh cụt là chim: ý `all_birds_fly` lại mất. Không có ảnh giỏ hợp lệ cho hai giỏ chim (ảnh ô Học là chim cánh cụt và vịt; chim sẻ, cò là thẻ). Gộp thành "Bird": chim cánh cụt phải vào cùng giỏ với chim sẻ, cò đang bay.
- Bài 7: con tám chân duy nhất là nhện, mà nhện phải là thẻ; ảnh giỏ nhện với thẻ nhện là đúng ví dụ designer cấm (`x71-ipad`). Gộp "Eight legs" với "More than eight legs" thành "More than six legs": bé vẫn đếm chân, ranh giới hai giỏ vẫn là "côn trùng sáu chân, nhện không phải côn trùng" (câu q3).
- Bài 8: nhóm "Full of holes" chỉ có bọt biển, cùng lý do. Ý "bọt biển thân đầy lỗ" còn ở ô Học và câu q3.

**Ảnh giỏ không lấy từ ô Học (lý do ghi dòng `>` mục Chơi từng bài):** bài 1 (ô Học không có con bay, con bơi; ảnh trâu ô Học khuất chân sau), bài 2 (giỏ là nơi sống, dùng ảnh cảnh; ảnh voi dưới nước sẽ làm bé hiểu voi sống dưới nước), bài 3 giỏ "Reptile" (ảnh ô Học là thằn lằn, gần giống thẻ thạch sùng; cá sấu là con mà `fact` ô đó nói tới), bài 5 giỏ "No legs", "Two legs" (ảnh ô Học là thẻ). Sáu bài còn lại và giỏ "Four legs" bài 5 lấy ảnh ô Học. Đã xem bằng mắt theo brief: ảnh giỏ khác loài với mọi thẻ cùng bài và không giống thẻ nào (không chép kiểu chọn ảnh của fixture `play-sort-into-groups.json`). Cặp gần nhau nhất, nhờ tester xem trên ảnh thật: bài 4 giỏ cá chép với thẻ cá vàng, cá rô đồng (đều là cá, khác loài, khác dáng màu); bài 8 giỏ bạch tuộc với thẻ con mực (cùng thân mềm, có xúc tu; dáng khác).

### 2. Ý chính SK-072 làm mất, và ý của bẫy cũ

- **`all_birds_fly` (bài 3):** lấy lại: chim cánh cụt vào giỏ "Bird" (xem trên). `_topic.md` cập nhật `note` của misconception.
- **Bài 6 (ba kiểu ăn, ý của cả bài):** lấy lại: ba giỏ ăn thực vật, ăn thịt, ăn tạp, ảnh giỏ là ảnh có thức ăn. Bỏ thẻ gà mái để câu q4 (gà ăn tạp) vẫn là DOK 2: bé xếp vịt, rồi tự suy sang gà.
- Bài 1, 2, 4, 5, 7, 8 (mất một phần ở SK-072): giỏ lấy lại việc xếp theo nhóm (bảng trên).
- **Ý phân biệt của bẫy cũ chưa có câu Quiz hỏi (đề xuất, không thêm câu):**
  - Bài 5 "đồ vật có chân, đồ vật giống con vật thì không phải con vật" (ghế đẩu, vịt cao su). Đề xuất: không thêm câu ở #1; ý "vật sống, không sống" là bài 1 của *Sinh vật sống ở đâu?* (Explorer #2). Nếu PM muốn giữ ở bài 5 thì đổi lựa chọn sai của một câu `single_choice` sang ghế đẩu (ví dụ q6 "con nào có hai chân" thêm ghế đẩu bốn chân), làm ở đợt 10.
  - Bài 6 "vật không sống thì không ăn" (tượng sư tử đá, cánh diều). Như trên, để *Sinh vật sống ở đâu?* bài 1 lo.
  - Bài 1, 2, 3, 4, 7, 8: ý của bẫy đã có câu Quiz (ghi ở dòng `>` từng bài).

### 3. Bảng hệ quả

| Đổi | Ảnh hưởng | Đã xử lý |
| --- | --- | --- |
| Bỏ thẻ `tray_stool`, `tray_rubber_duck` (bài 5) | Hai khoá là hình gốc; `chuoi-thuc-an/01`, `co-the-cua-em/01`, `/02`, `lon-len/01` "Dùng lại hình" hai khoá này ở bài `co-the-cac-con-vat` | Brief gốc chép vào dòng `>` mục Chơi bài 5. **Designer giữ nguyên hai mục `tray.tray_stool`, `tray.tray_rubber_duck` trong `content/images/explorer/goi-ten-va-nhom-dong-vat/co-the-cac-con-vat.json`.** Đợt 10 (khi mở bốn bài kia) chuyển hình gốc sang một bài đang dùng. Nếu `validate` hay `images check` báo vì khoá không còn trong bài 5, phiên chính báo lại; content-editor không mở bài chủ đề khác |
| Bỏ thẻ `tray_seahorse` (bài 8) | Hình gốc của q4_seahorse, q5_seahorse (chỉ trong bài 8) | Brief gốc chuyển sang `q4_seahorse`; designer đổi khoá mục ảnh `tray.tray_seahorse` → `q4.q4_seahorse` |
| Bỏ thẻ `tray_stone_lion` (bài 6) | Hình gốc, không chỗ nào khác dùng | Designer bỏ mục ảnh được |
| Thẻ giữ làm hình gốc cho chủ đề khác | `tray_goldfish` (bài 1), `tray_bat`, `tray_dolphin` (bài 2), `tray_sparrow`, `tray_penguin` (bài 3), `tray_perch` (bài 4), `tray_ant`, `tray_butterfly` (bài 7), `tray_snail` (bài 8) | Giữ nguyên khoá, brief, `alt` |
| Câu chính ô "Backbone" bài 7 đổi | Khởi động ở `chuoi-thuc-an/01`, `sinh-vat-song-o-dau/04`, `/06`, `/07` trỏ vào bài 7 | Ý không đổi (chỉ thêm "along the back"); không cần sửa bài kia |
| Ý chính bài 5, 6, 7 đổi chữ | Thẻ Tổng kết | Ý không đổi; xem mục 4 |
| Bài 6 w2 đáp án cá sấu → thằn lằn | `_topic.md` bảng Khởi động | Đã sửa |
| Bài 2 q4 mèo → mèo con; bài 5 q4 cá vàng → cá rô đồng; bài 7 q4 kiến → bướm | `answer:` và giải thích sai của ba câu | Đã sửa `answer`, khoá thẻ (`q4_kitten`, `q4_perch`, `q4_butterfly`), giải thích |
| Bài 1, 4, 5, 6, 7, 8 đổi ảnh từ vựng, thẻ thưởng, hình câu hỏi | Câu ví dụ từ vựng | Đổi câu ví dụ khi ảnh đổi con vật: bài 1 `pet` (vẹt), `wild_animal` (cá sấu), bài 7 `arthropod` (tôm). Các chỗ khác cùng con vật, chỉ đổi ảnh |
| `alt` ảnh trâu bên suối trong cả #1 | `_topic.md` dòng "Hình dùng chung" ghi `alt` của chủ đề | Đã sửa (mục 4) |
| Tên VI bài 1 | `content/syllabus.json` | Phiên chính sửa (mục 7) |
| `_topic.md` | Khuôn chung "Chơi", bảng "Phần Chơi tám bài", bảng "Hình dùng chung", `note` hai misconception, "Lệch so với sườn", "Còn mở" 4 | Đã sửa |
| `fact` ô có câu chính đổi | Chỉ ô "Backbone" bài 7 | Kiểm theo luật SK-070: bảy từ, không trùng câu chính, không số, hợp ảnh. Không đổi `fact` |

### 4. Máy báo của #1: đã sửa hay để lại

**Ghép ý chính** (tính tay theo `tools/content-cli/src/validate/key-points.ts`; phiên chính in `validate --key-points` để chốt):

| Bài | Máy báo | Sửa | Ghép sau sửa (tính tay) |
| --- | --- | --- | --- |
| 5 | `same_best_group`: ý 1, 2, 3 cùng ô "Special parts" | Ý 2 "Each body part has a job. Fins help fish swim." · "Mỗi bộ phận cơ thể làm một việc. Vây giúp cá bơi."; ý 3 "We can group animals by counting legs." · "Mình đếm chân để xếp nhóm các con vật." Ý 1 giữ | ý 1 → "Special parts" (2 từ); ý 2 → "Fins and tail" (4); ý 3 → "Legs" (2) |
| 6 | `same_best_group`: ý 2, 3 cùng ô "Eat both" | Ý 2 "Herbivores eat only plants. Carnivores eat meat." · "Con vật ăn thực vật chỉ ăn cây cỏ. Con vật ăn thịt ăn các con vật khác." | ý 1 → "Different food" (4); ý 2 → "Plant-eaters" (3); ý 3 → "Eat both" (4) |
| 7 | `no_shared_words`: ý 1, ý 3 | Không đổi ý (điều kiện 2 của SK-074). Câu chính ô "Backbone": "Many animals have a backbone along the back." · "Nhiều con vật có xương sống chạy dọc lưng." Ý 3 "many" → "lots of" (VI giữ) | ý 1 → "Backbone" (2: backbone, back); ý 2 → "Insects" (2); ý 3 → "Lots of legs" (2: lots, legs) |

**`alt` (SK-054), cả tám dòng đã sửa:**

| Bài · câu | Cũ | Mới |
| --- | --- | --- |
| 01 `w1_hat` | A conical hat · Chiếc nón lá | A hat with a pointed top · Chiếc nón lá có chóp nhọn |
| 02 `w2_buffalo` (P1) | A water buffalo · Con trâu | A buffalo drinking at a stream · Con trâu uống nước bên suối |
| 03 `q5_turtle` (P1) | `alt.vi` Con rùa đang bò | Con rùa đang đi |
| 03 `q6_penguin` (P1) | `alt.vi` Chim cánh cụt đứng trên tảng đá | Con vật đen trắng đứng trên tảng đá |
| 04 `q1_perch` (P1) | `alt.vi` Cá rô đồng dưới nước | Con rô đồng dưới nước |
| 05 `q5_carp` (P1) | `alt.vi` Con cá chép đang bơi | Con chép dưới nước |
| 06 `q3_buffalo` | A water buffalo · Con trâu | A buffalo drinking at a stream · Con trâu uống nước bên suối |
| 06 `q6_grass` | Fresh green grass · Cỏ tươi | Thin green leaves in a glass box · Lá xanh mảnh trong hộp kính |

Bốn dòng P1 chỉ sửa `alt.vi` như brief, trừ `w2_buffalo` (`alt_is_label` cả hai thứ tiếng đều nghèo nên đổi cả EN). Ảnh trâu bên suối: đổi `alt` ở mọi chỗ dùng trong #1 cho đồng bộ (bài 1 `explore_farm`, w2, từ `farm_animal`; bài 2 w2; bài 6 q1, q3, thẻ thưởng; bài 8 w3). Chỗ khác ngoài #1 ghi ở SK-054. Dòng `order`, `play` của máy quét không sửa (ngoài SK-054); các thẻ khay cũ bị báo (`tray_buffalo`, `tray_turtle`) nay đã đổi hoặc là thẻ giỏ, app đọc tên thẻ.

**Ảnh (SK-077 phần C), 24 dòng `image_reused` của #1:**

| Dòng máy báo | Sửa |
| --- | --- |
| 01 `explore_pets` 5 chỗ | q3 → ảnh mèo con (`q4`); từ `pet` → ảnh vẹt. Còn 3 |
| 01 `explore_wild` 6 chỗ | bỏ thẻ voọc (bẫy); từ `wild_animal` → ảnh cá sấu; thẻ thưởng → ảnh voọc mới (brief). Còn 3 |
| 02 `option_and_card` w2_buffalo/q4_buffalo | q4_buffalo → ảnh trâu gặm cỏ (`explore_plants` bài 6) |
| 02 `tray_cat` 4 chỗ; `option_and_card` q1_cat/q4_cat | q4 thẻ mèo → mèo con (`q4_kitten`). Còn 3 |
| 04 `explore_amphibians` 6 chỗ; `option_and_card` q1_frog/q4_frog | q4_frog, từ `amphibian`, thẻ thưởng → ảnh ếch đang kêu (brief). Còn 3 |
| 04 `explore_tadpoles` 4 chỗ; `option_and_card` q3_tadpole/q4_tadpole | q4_tadpole, từ `tadpole` → ảnh nòng nọc có chân (brief). Còn 3, kể cả ảnh giỏ |
| 05 `w1_cat` 4 chỗ, `twice_in_run` (w1, w2, q6) | w2 → ảnh mèo con. Còn 3 chỗ, 2 lần |
| 05 `option_and_card` w1_goldfish/q4_goldfish | q4 thẻ cá vàng → cá rô đồng (`q4_perch`) |
| 05 `twice_in_run` thằn lằn (q1, q3, q6) | q1 lựa chọn thằn lằn → con cóc (`q1_toad`). Còn 2 |
| 06 `w2_croc` 4 chỗ, `twice_in_run` (w2, q3, q4) | w2 đáp án cá sấu → thằn lằn. Còn 3 chỗ, 2 lần |
| 07 `explore_spiders` 6 chỗ; `option_and_card` q1_spider/q4_spider | q1 lựa chọn nhện → tôm; q4 thẻ nhện, từ `spider` → ảnh nhện thứ hai (brief). Còn 3 |
| 07 `explore_crabs` 4 chỗ | bỏ thẻ cua. Còn 3 |
| 07 `tray_ant` 4 chỗ; `option_and_card` q1_ant/q4_ant | q4 thẻ kiến → bướm. Còn 3 |
| 08 `explore_soft` 6 chỗ | bỏ thẻ; q1, q5, từ `octopus` → ảnh bạch tuộc thứ hai (brief). Còn 3, kể cả ảnh giỏ |
| 08 `explore_spiny` 6 chỗ, `twice_in_run` (q3, q5, q6) | bỏ thẻ; q3, q5, từ `starfish` → ảnh sao biển thứ hai (brief). Còn 3 chỗ, 1 lần |
| 08 `explore_sponge` 4 chỗ | bỏ thẻ bọt biển. Còn 3 |

Ảnh giỏ thêm chỗ dùng ở các ảnh khác; đã cân để không ảnh nào vượt ba chỗ (thêm các đổi: bài 4 từ `fish` giữ, bài 6 thẻ thưởng → ảnh trâu bên suối, từ `omnivore` → ảnh bàn tay em bé, bài 7 từ `arthropod` → ảnh tôm). Bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ từng bài (dự kiến; chốt sau `images check`).

**Để lại, có lý do (kiểm bằng mắt "hai lần, hai điều khác nhau"):** mọi ảnh hiện hai lần trong lượt được ghi ở cột "Hiện trong lượt" của bảng từng bài. Một cặp gần một điều: bài 8 cá ngựa (q4 lựa chọn sai của "không có xương sống", q5 đáp án "có xương sống"). Giữ vì rà chữ tester 13/11 N5 cố ý đặt cá ngựa ở q4 để dọn đường cho q5, và đáp án q4 là nhím biển. Tester đợt 4 xem; thấy không đạt thì đổi lựa chọn q4 sang cá vàng (ghi ở câu q4).

### 5. Chuỗi đổi (cho TTS)

EN và VI, trừ khi ghi khác. `alt` không có clip (VoiceOver đọc), không liệt kê.
- **Bài 1:** `title.vi`; `tray.prompt`, `messages.start`, `messages.done` (chữ `done` giống `balanced` cũ); `feedback` 4 thẻ; ví dụ từ `pet`, `wild_animal`.
- **Bài 2:** `tray.prompt`, `start`, `done` (chữ `balanced` cũ); `feedback` 4 thẻ; q4 thẻ `q4_kitten` (label "kitten" · "mèo con"), `explanation_correct`, `explanation_wrong`.
- **Bài 3:** `tray.prompt`, `start`, `done`; nhãn giỏ "Bird" · "Chim" (mới), "Reptile" · "Bò sát" (có sẵn); `feedback` 5 thẻ.
- **Bài 4:** `tray.prompt`, `start`, `done`; `feedback` 4 thẻ; nhãn thẻ "Goldfish" · "Cá vàng" (có ở bài 1).
- **Bài 5:** ý chính 2, 3; `tray.prompt`, `start`, `done` (chữ `balanced` cũ); `feedback` 6 thẻ; q1 lựa chọn `q1_toad` (label, `feedback`); q4 thẻ `q4_perch` (label "climbing perch" · "cá rô đồng"), `explanation_wrong`.
- **Bài 6:** ý chính 2; w2 lựa chọn `w2_lizard` (label), `explanation_correct`, `explanation_wrong`; `tray.prompt`, `start`, `done` (chữ `balanced` cũ); thẻ "Elephant" · "Con voi"; `feedback` 4 thẻ.
- **Bài 7:** ý chính 3 (chỉ EN); câu chính ô "Backbone"; `tray.prompt`, `start`, `done`; nhãn giỏ "More than six legs" · "Nhiều hơn sáu chân"; `feedback` 4 thẻ; q1 lựa chọn `q1_shrimp` (label, `feedback`); q4 thẻ `q4_butterfly` (label), `explanation_wrong`; ví dụ từ `arthropod`.
- **Bài 8:** `tray.prompt`, `start`, `done` (chữ `balanced` cũ); thẻ "Squid" · "Con mực", "Sea cucumber" · "Hải sâm"; `feedback` 4 thẻ.

### 6. Chữ VI nên nghe

- Bài 1 tên "Những con vật quen thuộc".
- Bài 5 ý chính 3 "Mình đếm chân để xếp nhóm các con vật."; ý chính 2 "Mỗi bộ phận cơ thể làm một việc. Vây giúp cá bơi."
- Bài 6 ý chính 2 "Con vật ăn thực vật chỉ ăn cây cỏ. Con vật ăn thịt ăn các con vật khác." (hai chữ "ăn" liền nhau ở vế sau; nghe thử).
- Bài 7 câu chính "Nhiều con vật có xương sống chạy dọc lưng."; nhãn giỏ "Nhiều hơn sáu chân".
- Bài 8 "Hải sâm"; `feedback` nhím biển "Em nhìn những mũi nhọn dài khắp mình nó nhé."
- Bài 6 `feedback` voi "Nó dùng vòi lấy gì để ăn nhỉ?", thỏ "Nó thích gặm gì nhỉ?" (câu ngắn, giọng hỏi).
- Bài 2 `feedback` trâu "Em nhìn chân và móng của nó nhé." ("móng" nghe có rõ là móng chân không).

### 7. Tên bài #1/01 (đề xuất, PM chốt theo chế độ auto)

Tester: EN "Naming and grouping familiar animals" và VI "Con vật nuôi trong nhà" không cùng nghĩa. **Đề xuất: giữ EN, VI thành "Những con vật quen thuộc".**
- EN là tên lesson Oak (memory "follow Oak": giữ đúng tên); `oak_lessons` của syllabus trỏ vào nó.
- VI cũ chỉ nói thú cưng, mà bài có thú cưng, vật nuôi trong chuồng, động vật hoang dã. "Những con vật quen thuộc" khớp "familiar animals".
- Bỏ vế "gọi tên và xếp nhóm" như bài 2–4 (EN "Naming mammals" · VI "Động vật có vú"); tên chủ đề đã có "Gọi tên và nhóm động vật".
- Phương án khác (không chọn): đổi cả hai thành "Pets and wild animals" · "Thú cưng và động vật hoang dã" (khớp Mục tiêu, nhưng lệch tên Oak).
- Đã sửa `## Tiêu đề` vi của bài (slug giữ). **Phiên chính sửa `content/syllabus.json`** (`naming-and-grouping-animals`, bài 1, `title.vi`). PM sửa `syllabus.md` nếu có tên VI ở đó.

### 8. Brief ảnh mới cho designer (8 ảnh, brief đầy đủ ở chỗ gốc trong bài)

| # | Bài · chỗ gốc | Ảnh | Dùng ở |
| --- | --- | --- | --- |
| 1 | 01 thẻ thưởng `douc_card` | voọc chà vá chân nâu thấy rõ đôi chân nâu đỏ, khác ảnh ô Học | thẻ thưởng |
| 2 | 04 thẻ `q4_frog` | ếch trưởng thành đang kêu, phồng túi kêu, ở mép nước (thay thế: ếch ngồi trên lá sen) | q4, từ `amphibian`, thẻ thưởng |
| 3 | 04 thẻ `q4_tadpole` | một nòng nọc đã mọc hai chân sau, đuôi còn dài | q4, từ `tadpole` |
| 4 | 07 thẻ `q4_spider` | nhện nhỏ trên lá xanh, thấy rõ tám chân, không gây sợ | q4, từ `spider` |
| 5 | 08 lựa chọn `q1_octopus` | bạch tuộc khác ảnh ô Học, len khe đá hay đang bơi | q1, q5, từ `octopus` |
| 6 | 08 lựa chọn `q3_starfish` | sao biển khác màu, trên cát | q3, q5, từ `starfish` |
| 7 | 08 thẻ `tray_squid` | con mực còn sống bơi dưới biển, thấy thân dài | thẻ giỏ |
| 8 | 08 thẻ `tray_sea_cucumber` | hải sâm thấy rõ gai (ví dụ hải sâm dứa); không có thì báo PM, đừng chọn hải sâm da trơn | thẻ giỏ |

Việc file chọn ảnh (designer, `content/images/explorer/goi-ten-va-nhom-dong-vat/*.json`):
- thêm mục ảnh giỏ `tray.<khoá giỏ>` cho 20 giỏ (đều "Dùng lại hình", không ảnh mới), khung `tray_item` 1:1;
- trỏ lại các chỗ đổi ảnh (bảng mục 4 và dòng `>` "SK-077 phần C" trong bài);
- đổi khoá `tray.tray_seahorse` → `q4.q4_seahorse`;
- giữ `tray.tray_stool`, `tray.tray_rubber_duck` (mục 3);
- mục ảnh của các thẻ đã bỏ thì bỏ được, trừ khi máy báo cần;
- kiểm các điều ảnh giỏ phải thấy: trâu gặm cỏ thấy bốn chân (bài 1 giỏ, bài 2 thẻ); vẹt thấy hai chân, voi thấy bốn chân (bài 5; phương án thay ghi dưới giỏ); ảnh ao bài 2 cắt lấy mặt nước; ảnh cò ngậm cá, trâu gặm cỏ cắt vuông còn thấy thức ăn (bài 6).

### 9. Còn chưa chắc

- Chưa chạy `validate`: cú pháp khối mới theo README "Đọc markdown" và fixture; khoá `messages.done` mới, nhãn giỏ, `feedback` có thể còn lỗi gõ. Số ghép ý chính và số chỗ dùng ảnh là tính tay; máy dùng ảnh thật (vd gà mái bài 5 có hai ảnh), có thể lệch bảng.
- `validate` hay `images check` có báo gì khi khoá `tray_stool`, `tray_rubber_duck` không còn trong bài 5 mà chủ đề khác còn trỏ tới hay không: chưa biết.
- Ba bài hai giỏ và ảnh giỏ không từ ô Học ở bài 1, 2, 3, 5: lệch brief có lý do; PM xem.
- Hải sâm "da có gai": [CẦN KIỂM], phụ thuộc ảnh designer tìm được.
- Bài 8 cặp cá ngựa q4/q5 (mục 4).
- Bài 1 giỏ "Flies" dùng ảnh cò bay, cũng là đáp án câu q5 (con nào tự tìm thức ăn); ảnh giỏ không nói gì về thức ăn, nên tính là không lộ. Tester xem.

## Designer bước 5 (đợt 4, 27/11) · ảnh giỏ, 8 ảnh mới, máy báo ảnh của #1

**File đã sửa:** 8 file `content/images/explorer/goi-ten-va-nhom-dong-vat/*.json`; cache `content/.images/` (17 ảnh mới xử lý). Không sửa `.md`, không chạy build, tts.

**Lệnh:** `images fetch content/images/explorer/goi-ten-va-nhom-dong-vat` (191 ảnh, 17 tải mới, 0 lỗi); `images check content/images`: #1 **0 cảnh báo** (`image_small` 0, `image_reused` 0, lệch khung 0; trước lượt này 13). Số toàn bộ ở SK-077 phần C.

### 1. 8 ảnh mới (đều Wikimedia Commons, không ảnh Flickr cần kiểm tay)

| # | Khoá | Ảnh | Tác giả | Giấy phép |
| --- | --- | --- | --- | --- |
| 1 | 01 `reward.douc_card` | [Pygathrix nemaeus 99593716](https://commons.wikimedia.org/wiki/File:Pygathrix_nemaeus_99593716.jpg): voọc hoang dã giữa tán lá | Long Vu | CC BY 4.0 |
| 2 | 04 `q4.q4_frog` (+ `vocab.amphibian`, `reward.frog_card`) | [Dendropsophus microcephalus - calling male (Cope, 1886) 2](https://commons.wikimedia.org/wiki/File:Dendropsophus_microcephalus_-_calling_male_(Cope,_1886)_2.jpg): ếch cây đực phồng túi kêu, nhìn ngang, đủ bốn chân | Brian Gratwicke | CC BY 2.0 |
| 3 | 04 `q4.q4_tadpole` (+ `vocab.tadpole`) | [Tadpole - Flickr - GregTheBusker](https://commons.wikimedia.org/wiki/File:Tadpole_-_Flickr_-_GregTheBusker.jpg): một nòng nọc có hai chân sau, đuôi dài, nhìn từ trên xuống | Greg Schechter | CC BY 2.0 |
| 4 | 07 `q4.q4_spider` (+ `vocab.spider`) | [Oxyopes shweta 08065](https://commons.wikimedia.org/wiki/File:Oxyopes_shweta_08065.jpg): nhện linh miêu nhỏ trên lá xanh, rõ tám chân, không thấy nanh | Vengolis | CC BY 4.0 |
| 5 | 08 `q1.q1_octopus` (+ q5, `vocab.octopus`) | [Octopus pacific](https://commons.wikimedia.org/wiki/File:Octopus_pacific.jpg): bạch tuộc bò len giữa rạn đá | NOAA's National Ocean Service | Public domain |
| 6 | 08 `q3.q3_starfish` (+ q5, `vocab.starfish`) | [Protoreaster Nodosus](https://commons.wikimedia.org/wiki/File:Protoreaster_Nodosus.jpg): sao biển hồng gai đen trên cát | Jacintomacaraig (en.wikipedia) | Public domain |
| 7 | 08 `tray.tray_squid` | [Bigfin Reef Squid 2](https://commons.wikimedia.org/wiki/File:Bigfin_Reef_Squid_2.jpg): mực ống bơi trên rạn san hô, thấy thân dài | Silke Baron | CC BY 2.0 |
| 8 | 08 `tray.tray_sea_cucumber` | [Reef1104 - NOAA Photo Library](https://commons.wikimedia.org/wiki/File:Reef1104_-_Flickr_-_NOAA_Photo_Library.jpg): hải sâm dứa *Thelenota ananas*, **gai nhọn rõ khắp lưng** | David Burdick (NOAA) | Public domain |

Xem bằng mắt cả 8 ảnh sau xử lý, đúng khung bé thấy: không người, tay, chữ, logo; đúng loài. Hải sâm thấy rõ gai nên không cần báo PM. Lệch brief nhỏ, không cần sửa chữ: ếch đang kêu ngồi trên lá khô (không có ảnh ếch đang kêu ở mép nước hợp lệ), `alt` "A frog calling by the water" nên thành "A frog calling" (content-editor xem). Sao biển ở thẻ 5:2 bị cắt đầu hai cánh trên dưới (ảnh nào cũng vậy ở khung này). Voọc: thấy rõ đùi và gối nâu đỏ, cẳng chân dưới khuất lá; ảnh voọc thấy trọn chân chỉ có ở sở thú.

### 2. 20 ảnh giỏ (đều dùng lại ảnh có sẵn)

Giỏ trên máy là khung ~93×74 (gần 4:3), nên phần lớn giỏ trỏ thẳng ảnh 4:3 của ô Học. Ảnh 4:3 thấy trọn con vật hơn bản cắt vuông: trâu gặm cỏ thấy đủ bốn chân, voi thấy chân. Chỉ một mục mới là bản cắt lại: ao bài 2.

| Bài | Giỏ → ảnh |
| --- | --- |
| 01 | walk → trâu gặm cỏ (`con-vat-an-gi` explore_plants) · fly → cò bay (đổi tên mục `tray.tray_egret`, thẻ đã bỏ) · swim → cá heo (`dong-vat-co-vu` tray_dolphin) |
| 02 | land → hàng rào (`con-vat-nuoi-trong-nha` w1) · air → trời chiều (w2) · water → **mục mới**, chép `ca-va-luong-cu` q1, cắt lấy mặt ao |
| 03 | bird → vịt (explore_birds) · reptile → cá sấu (q2) |
| 04 | fish → cá chép (explore_fish) · amph → đàn nòng nọc (explore_tadpoles) |
| 05 | none → cá heo · two → vẹt (`con-vat-nuoi-trong-nha` tray_parakeet) · four → voi (`dong-vat-co-vu` explore_big_small) |
| 06 | plants → trâu gặm cỏ · meat → cò ngậm cá · both → đĩa cơm (ô Học, 4:3, thấy thức ăn) |
| 07 | six → châu chấu · more → cuốn chiếu (ô Học) |
| 08 | soft → bạch tuộc (explore_soft) · spiny → sao biển cam (q6) |

**Xem bằng mắt giỏ với thẻ cùng bài:** mọi ảnh giỏ khác loài với mọi thẻ, không giống thẻ nào. Hai cặp content-editor nhờ xem:
- Bài 4, cá chép (giỏ) với cá vàng (thẻ): cá chép xám bạc vảy to, nền tối; cá vàng đầu đỏ, thân trắng, đuôi voan. Không lẫn. Cá chép với cá rô đồng (thẻ) cũng khác màu, khác dáng.
- Bài 8, bạch tuộc (giỏ) với mực (thẻ): bạch tuộc cam nâu trên nền cát xanh ngọc, đầu tròn, tám tay xoè; mực đỏ thân thon dài có vây, nền rạn san hô. Không lẫn.

**Một cặp cần content-editor quyết (chỉ sửa được ở `.md`): bài 5 giỏ "Two legs".** Ảnh vẹt cắt vuông **không** thấy rõ hai chân: chỉ thấy lờ mờ một bàn chân bám dây thừng (ghi chú dưới giỏ yêu cầu báo). Đề xuất, theo thứ tự:
1. Chim cánh cụt đứng trên đá (`tray_penguin` ở `chim-va-bo-sat`): thấy rõ hai chân, không giống gà mái hay cò (hai thẻ của giỏ). Ảnh này đã là thẻ q4 của bài 5, thành 2 chỗ, không thành cảnh báo. Nếu lo ảnh giỏ gợi ý câu q4 thì dùng phương án 2.
2. Vịt `w1_duck`, phương án content-editor đã ghi (thấy rõ hai chân, nhưng gần gà mái).

Đổi thì content-editor sửa `image.brief`, `alt` của `#### group tray_two`; designer đổi một dòng `same_as`. Hiện file ảnh vẫn trỏ vẹt, đúng brief đang có.

### 3. Trỏ lại ảnh, đổi khoá, giữ, bỏ

- Trỏ lại theo brief mới: 01 q3 (mèo con), `vocab.pet` (vẹt), `vocab.wild_animal` (cá sấu); 02 `tray_buffalo`, `q4_buffalo` (trâu gặm cỏ vuông, `co-the-cac-con-vat` q4_buffalo), `q4_kitten`; 05 w2 (mèo con), `q1_toad`, `q4_perch`; 06 `w2_lizard` (mục mới, khung 17:10), `tray_elephant`, `vocab.omnivore` (mục mới: chỉ hai bàn tay, không thấy mặt em bé), `reward.buffalo_card` (trâu bên suối); 07 `q1_shrimp` (mục mới 5:2), `q4_butterfly`, `vocab.arthropod` (tôm).
- **`tray.tray_seahorse` → `q4.q4_seahorse`:** khoá `q4.q4_seahorse` đã có sẵn với cùng ảnh, crop 5:2 đúng khung thẻ lựa chọn. Nếu đổi tên thật thì mục vuông 1:1 vào khung 5:2 sẽ lệch ×2,5 (cảnh báo lệch khung). Nên bỏ mục `tray.tray_seahorse` và ghi vào `note` của `q4.q4_seahorse` rằng đây là hình gốc. Kết quả như đổi khoá, chỉ khác crop.
- **Giữ nguyên** `tray.tray_stool`, `tray.tray_rubber_duck` (bài 5). Cũng giữ các khoá không còn trong bài nhưng chủ đề khác trỏ tới: 01 `tray_douc`, `tray_croc`; 04 `tray_carp`, `tray_duck`; 06 `w2_croc`, `tray_buffalo`, `tray_kite`; 07 `q4_ant`; 08 `tray_starfish`.
- Bỏ các mục của thẻ đã bỏ mà không chỗ nào trỏ tới: 02 `tray_sparrow`, `tray_lizard`, `tray_goldfish`, `q4_cat`; 03 `tray_bat`, `tray_frog`; 04 `tray_dolphin`, `tray_lizard`; 05 `q1_lizard`, `q4_goldfish`; 06 `tray_stone_lion`, `tray_hen`, `tray_egret`; 07 `q1_spider`, `tray_sparrow`, `tray_crab`, `tray_lizard`, `tray_millipede`; 08 `tray_dolphin`, `tray_sponge`. Hai mục được chuyển khoá: 07 orb weaver vuông `q4.q4_spider` → `tray.tray_spider`; 08 `tray.tray_octopus` → `reward.octopus_card`.

### 4. Việc phải làm ngoài thư mục #1, **trước build** (designer không được sửa ở lượt này)

Có bốn mục ở chủ đề #2 `sinh-vat-song-o-dau` dùng `same_as` trỏ đúng tên khoá của #1. Các khoá đó nay mang ảnh mới, nên bốn hình này đổi theo mà `alt` của chúng vẫn tả ảnh cũ. Trường hợp nặng nhất: voọc thành cá sấu. Cách sửa không làm đổi ảnh bé thấy: chép nguyên mục cũ (cùng `file_url`, cùng `crop`, nên ra cùng sha256). Lấy mục cũ bằng `git show HEAD:content/images/explorer/goi-ten-va-nhom-dong-vat/<bài>.json`.

| File `content/images/explorer/sinh-vat-song-o-dau/…` | Mục | Đang trỏ | Ảnh đang ra (sai) | Sửa |
| --- | --- | --- | --- | --- |
| `noi-song-cua-cay.json` | `w1.w1_douc` | `con-vat-nuoi-trong-nha` `vocab.wild_animal` | cá sấu | chép mục `vocab.wild_animal` cũ (voọc, crop 2:1) của bản HEAD |
| `vat-song-hay-khong-song.json` | `vocab.living_thing` | `ca-va-luong-cu` `vocab.amphibian` | ếch đang kêu | chép mục `vocab.amphibian` cũ (ếch nhìn thẳng, 2:1) của bản HEAD |
| `nhung-noi-song-nho-xiu.json` | `tray.tray_spider` | `con-trung-va-con-vat-nhieu-chan` `q4.q4_spider` | nhện trên lá | đổi `same_as` thành `"tray.tray_spider"` (cùng bài; mục đó nay là đúng orb weaver vuông cũ) |
| `noi-song-cua-con-vat.json` | `q1.q1_starfish` | `oc-bach-tuoc-va-con-vat-bien` `q3.q3_starfish` | sao biển hồng | chép mục `q3.q3_starfish` cũ (sao biển cam, 5:2) của bản HEAD |

Sửa xong thì chạy lại `images fetch content/images/explorer/sinh-vat-song-o-dau` (ảnh đã có trong cache, không tải) và `images check`. Khi đó `sinh-vat-song-o-dau` trở về `places_in_lesson` 24 như trước. Đợt 10 (mở #2) có thể chọn giữ ảnh mới nếu hợp bài, nhưng phải sửa `alt` cùng lúc.

### 5. Còn chưa chắc

- Ảnh giỏ dùng ảnh 4:3 của ô Học. Chưa xem trên máy ở khung giỏ thật (~93×74, iPad lớn hơn); ios-dev hoặc tester mở bài 1, 5 để kiểm.
- Bài 2 giỏ "In water": mặt ao phủ bèo tấm, nhìn nhỏ có thể giống bãi cỏ. Bản cắt đã giữ phần nước tối và khúc gỗ; tester xem trên máy. Không đạt thì dùng biển (`oc-bach-tuoc-va-con-vat-bien` q3, bãi biển vắng), cần content-editor đổi brief.

## Nguồn tham khảo ngoài

- Vatavu, Cramariuc & Schipor (2015), *Touch interaction for children aged 3 to 6 years*, IJHCS 74: [dblp](https://dblp.org/rec/journals/ijmms/VatavuCS15.html), [bộ dữ liệu](https://raduvatavu.usv.ro/projects/ChildrenTouchInput).
- Smith & Kemler (1977), về việc trẻ nhỏ xếp loại theo nét giống tổng thể: [PDF](https://cogdev.sitehost.iu.edu/labwork/smith_kemler1977.pdf).
- Chiến lược xếp loại hai chiều theo tuổi (4–6, 6–8.5): [PMC3307002](https://pmc.ncbi.nlm.nih.gov/articles/PMC3307002).

## ios-dev đợt 4 (28/11) · UI test bài thật #1/01, một lượt trên iPhone 16 (SK-074 đợt 4 bước 7, gộp chạy thử đợt 3)

**Lượt 2 (28/11, sau khi âm thanh Mac chạy lại): ba tiêu chí bài thật đạt, xem mục 6.** Mục 1–5 dưới đây là lượt 1. Kết luận lượt 1: chưa đạt, lượt UI bị chặn bởi máy Mac. Unit chạy xong (3 test đỏ do dữ liệu test cũ, không do app). Lượt UI treo ngay test đầu vì âm thanh của máy Mac không chạy, nên **không tiêu chí UI nào có kết quả**. Không chạy lại (luật một lần); cần Duy sửa âm thanh máy rồi cho một lượt UI.

### 1. Đã làm
- **UI test mới** `apps/ios/ScienceKidsUITests/SK071RealLessonUITests.swift`, chạy trên bài thật `con-vat-nuoi-trong-nha` của gói nhúng (đọc khoá, tên, `feedback`, giỏ đúng từ `content/.build/pack`, không chép):
  - `testPlayOnRealLesson` (Chơi trên iPhone 16): vẹt yến phụng vào "Biết bơi" thì nảy về, bong bóng in `feedback`, giọng đọc `feedback` (`debug.audio`), dấu gấp góc; sai lần 2 thì "Biết bay" sáng; mở và đóng mèo thì tắt sáng, mở lại vẹt thì sáng lại; chạm giỏ rỗng thì in và nghe câu `pick_first`; xếp đủ 4 thẻ thì có câu khen, mũi tên, vào Quiz.
  - `testWrongNeverGoesIn` (Sai không vào giỏ): mèo qua giỏ mini "Biết bay", rồi kéo thả vào "Biết bay". Nhãn giỏ được đọc liên tục 1,5 s, không lúc nào có mèo, mèo về đúng khung cũ. Sau khi xếp mèo vào "Biết đi": chạm đĩa mèo trong miệng giỏ chỉ đọc tên (utterance `play.sort.basket.tray_walk.*`), giữ và kéo đĩa ra kệ thì không ra. Không có "Hết chỗ", "bỏ ra", "take it off", "Remove".
  - `testDrag` (Kéo, bật chuyển động): thả ra ngoài giỏ 2 lần thì thẻ về chỗ, bong bóng không đổi, không dấu, không đọc `feedback`. Sau đó thả sai 1 lần thì chưa giỏ nào sáng, tức 2 lần thả ra ngoài không tính lần sai. Thả vào giỏ đúng thì thẻ vào giỏ.
  - `testReduceMotionIsImmediate`: bật giảm chuyển động thì thẻ sai về ngay, thẻ đúng vào ngay (≤ 0,5 s).
  - `testShotsLesson2And5`: chụp màn giỏ và tờ xem to của bài 2 ("In water") và bài 5 ("Two legs").
  - `testOldTrayLessonToQuiz`: `cay-quanh-em/01` (`cay-moc-len-tu-hat`) chơi khay cũ tới Quiz.
  - `testRound3TitlesAndWeather02`: chủ đề #9 dòng bài 3 là "Đồng bằng"/"Plains", không còn tên cũ; mở `thoi-tiet-va-cac-mua/02` tới Chơi.
- **Đầu dò debug** (chỉ bản Debug, khi có `-SKPlayProbe YES`) trong `PlayProbe` (`PlayStep.swift`), `SortStep` truyền vào. Có hai đầu dò:
  - `lesson.play.sort.lit`: giá trị là khoá giỏ đang sáng.
  - `lesson.play.sort.refused`: số lần đã hiện dấu gấp góc. Dùng bộ đếm vì chớp 0,9 s quá ngắn để test bắt kịp.

  Cả hai là phần tử vô hình, nằm ngoài nhãn VoiceOver của giỏ và thẻ. Bản Release không có. Cách này đóng được "Nên sửa 6" của tester đợt 2 bằng assert thay vì ảnh, khi lượt UI chạy được.

### 2. `content-cli validate` trên bài thử iOS
`node tools/content-cli/src/cli.ts validate apps/ios/TestContent/explorer/fixture-explorer-sort/topic.json apps/ios/TestContent/explorer/fixture-explorer-sort/01-fixture-explorer-sort-lesson.json` (đưa thư mục thì CLI báo "không có thư mục chủ đề nào", vì đây là JSON):
- Kết quả: **0 lỗi · 31 cảnh báo**, gồm `image_brief_keywords` 24, `image_missing` 4, `key_point_picture` 3 (`no_shared_words`).
- Đây là bài thử với ảnh giả, nên các cảnh báo này đúng như mong đợi và không chặn.

### 3. Lượt chạy một lần trên iPhone 16 (`3E0435D8-…`)
Build: `xcodebuild build-for-testing` exit 0. Log và kết quả: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-r4/` (`unit.log`, `unit.xcresult`, `ui.log`, `ui.xcresult`).

**Unit** (exit 65):

| Bộ | Kết quả |
| --- | --- |
| ScienceKidsTests | 98/98 pass |
| ContentModelTests | 33/33 pass |
| LessonEngineTests | 24/24 pass (`sort-into-groups` 27/27, vector tổng 184/184) |
| ContentKitTests | 55/55 pass |
| LessonPlayerTests | **193/196 pass, 3 fail** (10 issue). Pass gồm `KeyPointPicturesVectorTests` **14/14 case** (có 004, 007, 013 tester vừa ghim), `SortSessionTests`, `SortIntoGroupsModelTests`, `SpokenNameTests`, `UIVoiceStringsTests` |

Không test unit nào bị skip. Ba test đỏ đều do số liệu chụp từ gói cũ, không do app:
1. `PlayTrayPackTests.insectTrayBalancesWithOneOfEachRequiredGroup`: `session.tray` = nil, vì #1/07 nay là giỏ.
2. `PlayTrayPackTests.everyPackTrayBalancesWithOneOfEachRequiredGroup`: số khay 123 ≠ 131 và Explorer 56 ≠ 64. Chênh đúng 8 bài #1 đã sang giỏ.
3. `KeyPointPicturesTests.designerTableOnThePack`: 6 bài lệch bảng, số bài lệch 86 ≠ 83. Đó là `co-the-cac-con-vat` [4,3,1], `con-trung-va-con-vat-nhieu-chan` [1,2,5], `bao-ve-nhung-noi-song-nho` [1,3,4], `mua-xuan-va-mua-he` [1,2,4], `mua-mua-va-mua-kho` [1,2,3], `mua-lai-ve` [1,4,3]. Đối chiếu `validate --key-points` của content-cli cho 6 bài này thì ra **đúng từng ô như app**, tức bảng trong test đã cũ, còn bộ ghép không sai.

**Đã sửa số liệu test sau lượt chạy, CHƯA chạy lại:**
- `PlayTrayPackTests`: bài không có khay thì kiểm có giỏ 2·4; đổi số thành 123 và 56.
- `QuizWaveOneTests.table`: cập nhật theo `--key-points`, bảng 86 dòng.
- Chỉ qua `build-for-testing` (exit 0). Lượt sau phải chạy lại `LessonPlayerTests`.

**UI** (SK071 cũ, SK071 bài thật, SK054, SK047), có watchdog 70 phút:
- **Bị chặn, 0 kết quả dùng được.** Test đầu tiên (`SK047FlowUITests.testChartQuestionShowsItsBars`) treo 1019 s rồi fail với "Failed to get matching snapshots: Timed out while evaluating UI query". Test thứ hai cũng treo y như vậy. Phiên chính dừng lượt chạy (BUILD INTERRUPTED) và tắt simulator.
- Nguyên nhân: attach `lldb` vào app thì thấy luồng chính kẹt trong `-[AVAudioPlayer play]` → `AudioQueueStart` → `AQMEIO_Base::AwaitIOCycle`, chờ chu kỳ IO của thiết bị âm thanh mà không bao giờ tới. Trên máy Mac, `afplay /System/Library/Sounds/Tink.aiff` cũng treo quá 15 s (rc 142). Như vậy **coreaudio của máy Mac đang kẹt**, không phải lỗi của app hay test. Loa mặc định là MacBook Pro Speakers, máy không gập.
- Chưa test nào trong `SK071SortUITests`, `SK071RealLessonUITests`, `SK054ChoiceVoiceOverUITests` được chạy. Các tiêu chí "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo", "Giảm chuyển động", "Không hỏng bài cũ", cùng hai mục đợt 3 (tên bài #9/3, mở #5/02) đều **chưa kiểm**.
- Ảnh chụp: **chưa có** (`…/sk074-r4/shots/` trống). Chưa xem được ảnh giỏ "In water" bài 2 hay "Two legs" bài 5.

### 4. Ghi nhận phụ (không chặn)
`AVClipBackend.play` gọi `AVAudioPlayer.play()` trên luồng chính. Khi CoreAudio kẹt thì cả app đứng, kể cả màn hình. Trên máy thật hiếm gặp; đề xuất PM cân nhắc ticket nhỏ cho ios-dev: chuyển `prepareToPlay`/`play` sang hàng đợi nền, hoặc có hẹn giờ. Lượt này không sửa.

### 5. Việc cần làm
- **Duy:** khởi động lại âm thanh máy Mac (`sudo killall coreaudiod`, hoặc khởi động lại máy), thử `afplay /System/Library/Sounds/Tink.aiff` phải kêu ngay. Rồi cho phép **một** lượt UI: SK071 (cả hai lớp), SK054, SK047, cộng `LessonPlayerTests` đã sửa số liệu. Lệnh có sẵn ở `…/sk074-r4/run.sh`; gỡ app trước khi chạy đã nằm trong script.
- **tester:** rà diff các file dưới đây; sau lượt UI thì xem ảnh `sk071r-*` (bài 2 "In water", bài 5 "Two legs"). Kiểm bảng `QuizWaveOneTests.table` mới khớp `validate --key-points`.

**File đã đổi (apps/ios):**
- `ScienceKidsUITests/SK071RealLessonUITests.swift` (mới);
- `Packages/SKKit/Sources/LessonPlayer/Views/PlayStep.swift` (`PlayProbe` thêm `sortLit`, `sortRefused`);
- `Packages/SKKit/Sources/LessonPlayer/Views/SortStep.swift` (truyền hai đầu dò);
- `Packages/SKKit/Tests/LessonPlayerTests/PlayTrayPackTests.swift`;
- `Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`.

## Tester đợt 4 (28/11) · nội dung #1, ảnh giỏ, máy báo

Chạy trên gói `content/.build/pack` (build 27/11 21:27); không file nội dung nào mới hơn gói. **Không mở simulator** (ios-dev đang giữ iPhone 16) → mọi tiêu chí "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo", "Giảm chuyển động", "VoiceOver", "iPad" ở ticket này **chưa kiểm** trong lượt của tôi. Mỗi lệnh chạy một lần.

**Kết luận: 0 lỗi chặn. 7 lỗi không chặn. 7 góp ý.** Hai việc designer để ngỏ: cả hai **không đạt**, xem mục 4.

### 1. Máy đã chạy

| Lệnh | Kết quả |
| --- | --- |
| `validate content` | 163 file · **0 lỗi** · 270 cảnh báo · `explorer_play_legacy` **56** (đúng 64 − 8) |
| `validate content/explorer/goi-ten-va-nhom-dong-vat --key-points` | 9 file · **0 lỗi · 9 cảnh báo**, cả 9 đều là `md_needs_check`. **0 cảnh báo ghép ý chính** ở cả 8 bài (bài 5, 6 hết `same_best_group`; bài 7 hết `no_shared_words`); bảng máy trùng bảng tay mục 4 của content-editor từng ô |
| `images check content/images` | #1 **0 dòng** (0 cảnh báo), đúng số designer báo. Toàn bộ: 140 file · lệch khung 30 · `image_small` 128 · `image_reused` 425 |
| `SK-054-alt-scan.py` (chạy lại trên markdown hiện tại) | 64 bài · 244 câu `single_choice` · 1200 ảnh. **#1: 0 dòng thẻ lựa chọn → 0 dòng P1** (trước: 10 dòng, 5 P1) và **0 dòng khay/giỏ Chơi** (trước 3). Còn 3 dòng `order` `reveal_prompt` ở #1 (app đọc `label`, không đọc `alt` — ngoài SK-054) |
| `reuse.py` trên `content/explorer` | 1949 tham chiếu · **5 hỏng** · 15 hai chặng, trong đó **2 chỗ hai chặng mới của #1** (lỗi 5, 6 dưới) |
| `npm test` (`tools/content-cli`) | **503/503 pass**, 0 fail (dev ghi 498 lúc chạy sớm hơn) |

Log: `…/scratchpad/sk074-r34/` (`validate.txt`, `kp-r4.txt`, `imgcheck.txt`, `alt-scan.tsv`, `reuse-explorer.txt`, `cli-test.log`).

### 2. Tiêu chí "Nội dung #1"

| Điều | Kết quả |
| --- | --- |
| 8/8 bài dùng `sort_into_groups` | **Đạt** (đọc JSON `import` của cả 8 bài) |
| Mỗi bài 2–3 giỏ, 4–6 thẻ, mỗi giỏ ≥ 1 thẻ | **Đạt**: 3·4, 3·4, 2·5, 2·4, 3·6, 3·4, 2·4, 2·4 |
| Mọi thẻ có `feedback` ≤ 8 từ EN | **Đạt**: 35/35 thẻ có `feedback`, dài nhất 8 từ (bài 3 chim cánh cụt, bài 6 voi, bài 8 ốc sên và nhím biển) |
| `feedback` không chứa tên đáp án | **Đạt.** Bốn thẻ bài 5 và bài 7 có chữ "legs", bài 8 `tray_squid` có "body", `tray_sea_cucumber` có "skin" — nhưng các chữ đó có ở **mọi** giỏ của bài ("No/Two/Four legs"; "Six legs / More than six legs"; "Soft body / Spiny skin") nên không khoanh được giỏ nào. Xem góp ý 6 cho `tray_sea_cucumber` |
| `prompt`, `messages.start`, `messages.done` có đủ en/vi | **Đạt**, `prompt` 6 từ EN ở cả 8 bài |
| Ảnh giỏ không trùng ảnh thẻ cùng bài | **Đạt** (so sha256 trong gói: không giỏ nào trùng thẻ nào trong cùng bài) |
| Ảnh giỏ khác loài với mọi thẻ cùng bài | **Đạt 7/8**, xem góp ý 1 (bài 4 giỏ "Amphibian" là đàn nòng nọc) |
| Lấy lại ý chính SK-072 làm mất | **Đạt.** Bài 3: chim cánh cụt nay phải vào giỏ "Bird" cùng chim sẻ và cò → `all_birds_fly` quay lại, khớp `correction` ở `_topic.md:54`. Bài 6: ba giỏ ăn thực vật, ăn thịt, ăn tạp; bỏ thẻ gà mái nên q4 vẫn là suy luận |
| `validate` 0 lỗi; `check-pack` OK | **Đạt** |
| Ba bài hai giỏ (3, 7, 8) — lý do | **Nhận cả ba**, xem mục 3 |
| Ảnh giỏ không lấy từ ô Học (bài 1, 2, 3, 5) — lý do | **Nhận 3/4**, xem mục 3 |

### 3. Đánh giá các lý do content-editor ghi

**Ba bài hai giỏ — nhận cả ba.**
- Bài 3 (gộp hai giỏ chim thành "Bird"): **lý do đúng và là lý do mạnh nhất trong ba**. Giữ "Bird that swims" riêng thì chim cánh cụt vào giỏ của chính nó, bé xếp đúng mà vẫn giữ nguyên ý "chim nào cũng bay" — đúng cái SK-072 đã làm mất. Gộp lại thì chim cánh cụt buộc phải đứng cùng chim sẻ và cò. Lý do phụ (không còn ảnh giỏ hợp lệ) cũng đúng: ô Học chỉ có vịt và chim cánh cụt, mà chim cánh cụt là thẻ.
- Bài 7 (gộp "Eight legs" + "More than eight legs"): **nhận**. Con tám chân duy nhất của bài là nhện, mà nhện phải là thẻ; ảnh giỏ nhện cạnh thẻ nhện đúng là ví dụ designer cấm. Ranh giới hai giỏ vẫn là điều bài dạy ("sáu chân là côn trùng"), và `messages.done` nói rõ "Insects have six legs. Spiders have eight." nên ý tám chân không mất.
- Bài 8 (bỏ giỏ "Full of holes"): **nhận**, cùng lý do một thẻ một giỏ. Ý bọt biển còn ở ô Học và q3; `messages.done` "None of them has a backbone." gom cả hai giỏ về ý của bài.

**Ảnh giỏ không lấy từ ô Học.**
- Bài 1 (ô Học không có con bay, con bơi): **nhận**. Ba giỏ là ba cách di chuyển, ô Học chỉ có thú cưng và động vật hoang dã.
- Bài 3 giỏ "Reptile" dùng cá sấu thay thằn lằn ô Học: **nhận**. Thằn lằn ô Học gần giống thẻ thạch sùng thật; cá sấu là con `fact` ô đó nói tới nên vẫn "ở trong bài".
- Bài 5 giỏ "No legs" (cá heo) và "Two legs" (vẹt) vì ảnh ô Học là thẻ: **nhận lý do, nhưng ảnh vẹt không đạt** (lỗi 2).
- Bài 2 (giỏ là nơi sống nên dùng ảnh cảnh): **nhận lý do, nhưng hai trong ba ảnh cảnh không đạt** (lỗi 7).

### 4. Hai việc designer để ngỏ

1. **Giỏ "Two legs" bài 5 (ảnh vẹt): đồng ý với designer, phải đổi.** Mở ảnh thật (601×602, bản vuông): chỉ thấy **một** bàn chân bám dây thừng, chân kia khuất sau thân; bé không đếm được hai chân, mà đếm chân chính là việc của bài. → lỗi 2 dưới.
   - **Phương án 1 (chim cánh cụt) — không nên.** Ảnh rất rõ hai chân và khác hẳn gà mái, cò; **nhưng** chim cánh cụt là một trong ba lựa chọn của chính câu q4 bài 5 ("Tap from no legs to four legs", thẻ giữa là chim cánh cụt). Chơi đứng trước Quiz, nên giỏ "Two legs" mang ảnh chim cánh cụt là dạy thẳng đáp án giữa của q4; q4 tụt từ đếm chân xuống nhớ lại.
   - **Phương án 2 (vịt `w1_duck`) — tạm được.** Ảnh thấy hai chân cam, vịt không có trong Quiz bài 5. Nhược điểm designer nêu là thật: vịt và gà mái (thẻ cùng giỏ) đều là chim nâu xám, nhưng ở cỡ giỏ vẫn phân biệt được (vịt cổ dài, mỏ bẹt; gà mái mào đỏ).
   - **Đề xuất của tester: phương án 2**, hoặc phương án 3 — đổi lựa chọn chim cánh cụt ở q4 sang một con hai chân khác rồi mới dùng chim cánh cụt làm ảnh giỏ. PM chọn; cả hai chỉ sửa `image.brief` + `alt` của `#### group tray_two` và một dòng `same_as`.
2. **`alt` con ếch bài 4: đồng ý với designer, phải sửa, và sửa ở ba chỗ chứ không phải một.** Mở ảnh thật trong gói: ếch cây vàng phồng túi kêu, ngồi trên **lá khô**, nền tối, **không thấy nước**. `alt` hiện là "A frog calling by the water" · "Con ếch kêu bên mép nước" ở cả `q4.q4_frog` (dòng 455–456), `vocab.amphibian` (566–567) và thẻ thưởng (608–609). → lỗi 3.

### 5. Lỗi không chặn

| # | Chỗ | Việc | Người sửa |
| --- | --- | --- | --- |
| 1 | `05-co-the-cac-con-vat.md:262` giỏ `tray_four` "Four legs" | Ảnh giỏ là **hai con voi đứng dưới nước**, nước ngập quá nửa chân: không đếm được bốn chân, lại có hai con (cộng một con non lấp ló) nên càng rối ở một giỏ tên "Bốn chân". Chính dòng `>` của content-editor đặt điều kiện "Designer kiểm ảnh voi cắt vuông thấy đủ bốn chân… Không thấy rõ thì báo" — điều kiện **không đạt**. Dùng phương án thay đã ghi sẵn (ảnh chó nằm `explore_pets` bài 1, thấy bốn chân) hay tìm ảnh voi đứng trên cạn. Kèm theo: `alt` "An elephant in the water" · "Con voi dưới nước" tả **một** con, ảnh có hai | designer + content-editor |
| 2 | `05-co-the-cac-con-vat.md` giỏ `tray_two` "Two legs" | Ảnh vẹt chỉ thấy một bàn chân (mục 4.1) | designer + content-editor |
| 3 | `04-ca-va-luong-cu.md:455, 566, 608` | `alt` ếch nói "by the water" · "bên mép nước"; ảnh là ếch trên lá khô, không có nước (mục 4.2). VoiceOver đọc `alt` của lựa chọn q4 **trước khi bé trả lời** (SK-054), nên đây là chữ bé nghe | content-editor |
| 4 | `08-oc-bach-tuoc-va-con-vat-bien.md` cặp cá ngựa q4/q5 | **Không đạt** luật ảnh 11 "hai lần, hai điều khác nhau". q4 hỏi "Which animal has no backbone?" (cá ngựa là lựa chọn sai), q5 hỏi "Which one has a backbone?" (cá ngựa là đáp án) — cùng một ảnh, cùng một điều, hỏi ngược nhau; bé trả lời q5 bằng cách nhớ q4 đúng như câu luật cấm. Máy không báo vì chỉ hai lần. Dùng phương án dự phòng content-editor đã ghi: đổi lựa chọn cá ngựa ở q4 sang cá vàng (cũng có xương sống), q5 giữ nguyên | content-editor |
| 5 | `03-chim-va-bo-sat.md:240` giỏ `tray_bird` | "Dùng lại hình `explore_birds`", mà `explore_birds` tự nó là "Dùng lại hình `w1_duck` ở bài `con-vat-nuoi-trong-nha`" → **trỏ hai chặng mới**, đúng loại SK-070 Quyết định 52 đang dọn. Sửa: trỏ thẳng `w1_duck` ở `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` | content-editor |
| 6 | `05-co-the-cac-con-vat.md:262` giỏ `tray_four` | "Dùng lại hình `explore_special`", mà `explore_special` là "Dùng lại hình `explore_big_small` ở bài `dong-vat-co-vu`" → **trỏ hai chặng mới**. Sửa cùng lúc với lỗi 1 (đổi ảnh thì dòng này viết lại) | content-editor |
| 7 | `02-dong-vat-co-vu.md` giỏ `tray_land` và `tray_water` | Hai ảnh giỏ không đọc ra được ở cỡ giỏ. **"In water"**: mặt ao phủ kín bèo tấm; thu về 186×148 thì là một mảng xanh, giống bãi cỏ — đúng điều designer tự ngờ ở mục "Còn chưa chắc" 2, tôi xác nhận **không đạt**. **"On land"**: dùng đúng ảnh hàng rào tre vốn là hình giữ chỗ trung tính của hình câu hỏi bị ẩn ở rất nhiều bài (SK-070 Quyết định 42 dặn không đụng tới nó); ở đây nó mang nghĩa "trên cạn", trong khi bé gặp lại chính ảnh đó như hình nền câu hỏi ở bài khác. Hai giỏ đều ngả xanh lá nên cặp "trên cạn / dưới nước" càng khó tách. Đề xuất: "In water" dùng ảnh biển (`oc-bach-tuoc-va-con-vat-bien` q3, bãi biển vắng) hay ảnh ao thấy mặt nước tối; "On land" dùng một ảnh cảnh đồng cỏ hay sân vườn khác ảnh giữ chỗ. Cần content-editor đổi `image.brief`, `alt` rồi designer lấy ảnh | content-editor + designer |

### 6. Góp ý

1. **Bài 4 giỏ "Amphibian" = đàn nòng nọc.** "Khác loài với mọi thẻ" không đúng theo nghĩa chặt: nòng nọc là giai đoạn non của chính con ếch và con cóc (hai thẻ của giỏ đó). Nhìn thì không lẫn được (đàn nòng nọc đen nhỏ dưới nước), và ô "Baby frogs" của bài dạy đúng điều đó, nên **giữ được**; ghi ra để đợt 10 đừng chép cách này sang bài khác một cách máy móc.
2. **Hai cặp content-editor nhờ xem — kết quả.** Bài 8 bạch tuộc (giỏ) với mực (thẻ): **khác rõ** (bạch tuộc cam nâu, đầu tròn, tám tay xoè, nền cát xanh ngọc; mực đỏ thân thon có vây, nền rạn). Bài 4 cá chép (giỏ) với cá vàng (thẻ): **khác rõ**. Bài 4 cá chép với cá rô đồng (thẻ): **gần giống nhau** — hai con cá xám ô liu nhìn ngang, chỉ khác nền (cá chép nền tối, cá rô nền rong xanh); tôi đã xem ở cỡ 186×148. Không gây xếp sai (cá rô vào giỏ cá là đúng) nên **giữ được**, nhưng nếu đổi được một ảnh cá chép có màu khác thì tốt hơn.
3. **Bài 1 giỏ "Flies" = ảnh cò bay, cũng là đáp án q5 (câu hỏi 9.6 của content-editor): không lộ đáp án, giữ.** Giỏ dạy "cò biết bay", q5 hỏi "con nào tự đi tìm thức ăn" — hai điều khác nhau. Có một gợi ý phụ: trong ba lựa chọn q5 (vẹt, cò, chó) thì cò là con duy nhất **không** phải thẻ thú cưng ở Chơi; nhưng đó đúng là kiến thức bài đang kiểm (thú cưng được cho ăn, con hoang dã tự kiếm), nên chấp nhận được.
4. **Bài 6 giỏ "Eats both" = đĩa cơm người.** Ba giỏ còn lại là con vật đang ăn, giỏ này là một đĩa cơm có rau và cá. Đúng ảnh ô Học, hợp luật, và `alt` tả đúng; chỉ hơi lệch nhịp so với hai giỏ kia. Không đề nghị sửa ở bước 1.
5. **Quét A′ của đợt 3 báo ý chính 2 mới của bài 5** (`goi-ten-va-nhom-dong-vat/05:27` "Each body part has a job.") vào nhóm "nghề–dụng cụ". Là **báo nhầm**, cùng loại với `co-the-cua-em/02`, `/03` đã kết luận ở SK-075: "job" ở đây là việc của một bộ phận cơ thể. Không đề nghị sửa.
6. **`feedback` thẻ hải sâm bài 8** ("Look closely at its bumpy skin." · "Em nhìn kỹ lớp da sần của nó nhé.") gần nghĩa tên giỏ "Spiny skin" · "Da có gai". Không gọi đúng tên giỏ nên không phạm luật, nhưng là câu gợi ý "gần đáp án" nhất trong 35 thẻ. Để nguyên được; nếu đổi thì nói chỗ nhìn mà không nói da (ví dụ "Look at its back." ).
7. **Dòng `[CẦN KIỂM]` "hải sâm da có gai" vẫn mở** nhưng ảnh designer chọn (hải sâm dứa) **thấy rõ các mấu gai nhọn khắp lưng**, hợp tên giỏ; chuyên môn chỉ cần xác nhận cách gọi, không phải đổi ảnh.

### 7. Bốn mục ảnh trả về bản cũ ở `sinh-vat-song-o-dau` — kiểm trong gói: **đúng cả bốn**

Mở ảnh thật trong `content/.build/pack/assets`:

| Mục | Ảnh trong gói | Đạt |
| --- | --- | --- |
| `noi-song-cua-cay` `w1.w1_douc` | voọc chà vá giữa tán lá (không phải cá sấu) | ✓ |
| `vat-song-hay-khong-song` `vocab.living_thing` | ếch nhìn thẳng (không phải ếch đang kêu) | ✓ |
| `nhung-noi-song-nho-xiu` `tray.tray_spider` | nhện orb weaver trên mạng (không phải nhện linh miêu trên lá); cùng sha với `tray_spider` của `con-trung-va-con-vat-nhieu-chan` | ✓ |
| `noi-song-cua-con-vat` `q1.q1_starfish` | sao biển cam trên khúc gỗ (không phải sao biển hồng) | ✓ |

`alt` của bốn mục này vẫn khớp ảnh. `images check` không báo dòng nào cho `sinh-vat-song-o-dau` trong lượt này.

### 8. Diff `tools/content-cli/test/rules.test.ts` — đạt

- Bảng `AUTHORING` thêm `play_types` cho đúng ba nhóm, **trùng từng chữ** với `content/rules.json` (Explorer `["sort_into_groups"]`, Discoverer và Scientist `["build_tray"]`).
- Test mới so `PLAY_TYPES_BY_AGE` với `rules.json` ở **cả ba nhóm** và so cả tập khoá (`Object.keys(...).sort()` = `AGE_GROUPS`), nên sửa một bên mà quên bên kia thì đỏ — đúng điều Quyết định 16 muốn.
- `play_types` **có khai trong** `tools/content-cli/schema/rules.schema.json:137` (`enum` hai giá trị, `minItems` 1, `uniqueItems`), và `authoring` là `additionalProperties: false`, nên khoá gõ sai sẽ bị chặn. Mô tả `max_tries_by_format` đã ghi cách tính ngưỡng giỏ sáng theo Quyết định 9, đúng yêu cầu.
- Không thấy chỗ nào trong diff sửa code sản phẩm để test qua.

### 9. Trả lời câu "còn chưa chắc" 9.2 của content-editor: bỏ `tray_stool`, `tray_rubber_duck` khỏi bài 5 có làm máy báo gì không

**`validate` và `images check` không báo gì** (cả hai 0 lỗi; #1 0 cảnh báo ảnh). Lý do: designer đã giữ nguyên hai mục `tray.tray_stool`, `tray.tray_rubber_duck` trong `content/images/.../co-the-cac-con-vat.json` (dòng 116, 181), và bốn bài chủ đề khác trỏ tới chúng bằng `same_as` hoặc bằng mục chép, không qua markdown.

**Nhưng máy `reuse.py` báo 5 dòng hỏng**, vì brief trong markdown của bốn bài kia vẫn viết "Dùng lại hình `<khoá>` ở bài `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`" mà khối đó không còn trong bài 5:

| File : dòng | Khoá |
| --- | --- |
| `content/explorer/chuoi-thuc-an/01-con-vat-kiem-an-the-nao.md:323` | `tray_rubber_duck` |
| `content/explorer/co-the-cua-em/01-con-nguoi-cung-la-dong-vat.md:344` | `tray_rubber_duck` |
| `content/explorer/co-the-cua-em/01-con-nguoi-cung-la-dong-vat.md:362` | `tray_stool` |
| `content/explorer/co-the-cua-em/02-bo-phan-ben-ngoai-co-the.md:65` | `tray_stool` |
| `content/explorer/lon-len/01-vat-song-nao-cung-co-vong-doi.md:314` | `tray_rubber_duck` |

Ảnh bé thấy **không đổi**; đây là chỗ truy nguồn cho người chọn ảnh sau này. Đúng như bảng hệ quả mục 3 đã hẹn: sửa ở **đợt 10** khi mở bốn bài đó (chuyển brief gốc sang một bài đang dùng, hay trỏ thẳng vào mục ảnh). Không phải mở thêm lượt nào ở bước 1. Tester đợt 10 chạy lại `reuse.py` để kiểm 5 dòng này về 0.

**`check-pack` (tester chạy lại một lượt, 28/11):** `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` → **OK**, exit 0. 30921 file thật khớp manifest (21 `pack.json`, 30900 asset), không thừa không thiếu; tên asset = sha256 nội dung; 0 chỗ `"brief"` lọt vào gói; audio thiếu file 0 ở cả 21 chủ đề; 2520 ảnh kiểm JPEG, metadata, kích thước, credit, giấy phép — **0 lỗi**.

## Content-editor sửa sau tester (28/11) *(nháp AI, chờ designer, tester, PM)*

Sửa bảy lỗi không chặn của "Tester đợt 4" mục 5, theo PM chốt (chế độ auto). Chỉ sửa trong `content/explorer/goi-ten-va-nhom-dong-vat/`. Không sửa file json ảnh. Không đổi id nào (kể cả `w1_lotus` bài 1). Agent không chạy lệnh: `validate`, `images check`, `reuse.py` chưa chạy lại.

**Danh sách sửa**

| # (tester) | Bài · khối | Việc |
| --- | --- | --- |
| 2 | 05 `#### group tray_two` "Two legs" | Ảnh vẹt (chỉ thấy một chân) → vịt: brief trỏ thẳng `w1_duck` ở `con-vat-nuoi-trong-nha`, thêm yêu cầu cắt; `alt` đổi; dòng `>` mới ghi lý do, lý do không dùng chim cánh cụt (thẻ q4) |
| 1, 6 | 05 `#### group tray_four` "Four legs" | Ảnh voi (ngập nước, hai con; trỏ hai chặng qua `explore_special`) → chó nằm: brief trỏ thẳng `explore_pets` ở `con-vat-nuoi-trong-nha`; `alt` đổi (không còn "An elephant"); dòng `>` mới. Chó không là thẻ của bài (thẻ: rắn, cá chép, gà mái, cò, mèo, ếch). Dự phòng ghi sẵn: rùa đang bò `q3_turtle` (*Khủng long*), không dùng trâu (thẻ q4), cóc (giống thẻ ếch) |
| 3 | 04 `q4.q4_frog`, `vocab.amphibian`, thẻ thưởng | `alt` ba chỗ bỏ "by the water" · "bên mép nước", tả ảnh thật (ếch trên lá khô); dòng `>` dưới mỗi chỗ |
| 4 | 08 q4 lựa chọn cá ngựa | Đổi sang cá vàng: khối `#### option q4_seahorse` → `#### option q4_goldfish` (nhãn, `feedback`, brief trỏ `tray_goldfish` bài 1, `alt`). Brief gốc ảnh cá ngựa chuyển xuống `q5_seahorse` (ảnh không đổi). Dòng `>` q4, q5, Ghi chú cho hoạ sĩ, bảng số chỗ dùng ảnh cập nhật. Câu q4 vẫn đúng ý: cá vàng có xương sống → lựa chọn sai; đáp án vẫn nhím biển. Cá vàng: w2 (cách bơi) và q4 (xương sống) là hai điều khác nhau → đạt luật 11 |
| 5 | 03 `#### group tray_bird` | Brief trỏ thẳng `w1_duck` ở `con-vat-nuoi-trong-nha` (bỏ hai chặng qua `explore_birds`); ảnh, `alt` không đổi |
| 7 | 02 `#### group tray_land` "On land" | Hàng rào tre (hình giữ chỗ của hình câu hỏi ẩn) → đồng cỏ khô vàng `explore_dry` ở `noi-song-tren-trai-dat/dong-co-xavan`; `alt` đổi; dự phòng ghi sẵn: con đường đất đỏ khô `explore_dry_season` ở `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` |
| 7 | 02 `#### group tray_water` "In water" | Ao phủ bèo → mặt biển xanh `q3` ở `oc-bach-tuoc-va-con-vat-bien` (bãi biển vắng), cắt lấy mặt nước; `alt` đổi. Ba giỏ nay khác màu: vàng (cỏ khô), cam chiều (trời), xanh biển |
| — | 05, 02, 08 Ghi chú cho hoạ sĩ; 01 dòng `>` dưới `w1_duck`, `explore_pets`, `tray_parakeet`; `_topic.md` bảng "Hình dùng chung" | Cập nhật số chỗ dùng ảnh và đoạn "Màn giỏ"; `_topic.md` thêm một đoạn tóm tắt lượt 28/11 dưới bảng, bỏ dòng cá ngựa (nay một chỗ), thêm dòng đồng cỏ khô |

**Chuỗi đổi (để chạy TTS).** Chỉ hai chuỗi mới app đọc thành tiếng (bài 08, lựa chọn q4):

| Khoá | EN | VI |
| --- | --- | --- |
| `q4.q4_goldfish.label` | goldfish | cá vàng |
| `q4.q4_goldfish.feedback` | A goldfish has a backbone, like all fish. | Cá vàng có xương sống, như mọi loài cá. |

Hai chuỗi bỏ (không cần clip nữa): `q4.q4_seahorse.label` "seahorse" · "cá ngựa", `q4.q4_seahorse.feedback` "A seahorse has fins, like a fish." · "Cá ngựa có vây, giống các loài cá." (`q5_seahorse` giữ nguyên chữ). Nhãn "goldfish" · "cá vàng" đã có clip ở bài khác trong chủ đề; pipeline tự dùng lại nếu khớp chữ.

`alt` đổi (VoiceOver đọc, không phải clip TTS; ghi để tester quét SK-054):

| Bài · khoá | EN | VI |
| --- | --- | --- |
| 02 `tray.tray_land` | A field of dry yellow grass | Cánh đồng cỏ khô vàng |
| 02 `tray.tray_water` | The blue sea by a beach | Mặt biển xanh bên bãi cát |
| 04 `q4.q4_frog`, `vocab.amphibian`, thẻ thưởng (ba chỗ) | A frog calling on dry leaves | Con ếch kêu trên lá khô |
| 05 `tray.tray_two` | A duck standing on the grass | Con vịt đứng trên bãi cỏ |
| 05 `tray.tray_four` | A dog lying on the floor | Chú chó nằm trên sàn nhà |
| 08 `q4.q4_goldfish` | A goldfish in a tank | Cá vàng trong bể |

**Ảnh designer cần làm** (sửa json trong `content/images/explorer/goi-ten-va-nhom-dong-vat/`; tên khoá mục ảnh ở cột hai theo kiểu `<khối>.<khoá>` đang dùng, designer giữ đúng cách ghi của file):

| File json | Mục | Trỏ tới ảnh nguồn | Cắt |
| --- | --- | --- | --- |
| `dong-vat-co-vu.json` | `tray.tray_land` | `noi-song-tren-trai-dat/dong-co-xavan` mục ô Học `explore_dry` (đồng cỏ khô vàng) | Vuông 1:1, lấy đồng cỏ và mặt đất, ít trời. **Không con vật trong khung**; có mà không cắt được thì dùng dự phòng `thoi-tiet-va-cac-mua/mua-mua-va-mua-kho` `explore_dry_season` (con đường đất đỏ) và báo content-editor sửa `alt` thành "A dry dirt road" · "Con đường đất khô" |
| `dong-vat-co-vu.json` | `tray.tray_water` | `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` hình câu hỏi `q3` (bãi biển vắng) | Vuông 1:1, mặt biển xanh chiếm khoảng hai phần ba khung trở lên, chỉ giữ dải cát mỏng ở mép dưới hoặc bỏ cát |
| `co-the-cac-con-vat.json` | `tray.tray_two` | `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1.w1_duck` | Vuông 1:1, cả con vịt, thấy rõ hai bàn chân cam; không cắt mất chân |
| `co-the-cac-con-vat.json` | `tray.tray_four` | `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `explore.explore_pets` (chó nằm), trỏ thẳng, không qua `explore_special` | Vuông 1:1, cả con chó, **thấy đủ bốn chân**. Không thấy đủ thì dùng dự phòng `khung-long/vi-sao-khung-long-bien-mat` `q3.q3_turtle` (rùa đang bò) và báo content-editor sửa `alt` |
| `chim-va-bo-sat.json` | `tray.tray_bird` | `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1.w1_duck`, trỏ thẳng (nếu `same_as` đang trỏ `explore.explore_birds`) | Giữ crop hiện tại |
| `oc-bach-tuoc-va-con-vat-bien.json` | đổi khoá `q4.q4_seahorse` → `q5.q5_seahorse` | Cùng ảnh cá ngựa, giữ credit, giấy phép; mục `q5.q5_seahorse` cũ (nếu là `same_as` trỏ `q4_seahorse`) bỏ đi | Giữ crop hiện tại |
| `oc-bach-tuoc-va-con-vat-bien.json` | thêm `q4.q4_goldfish` | `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `tray.tray_goldfish` | Cùng khung thẻ lựa chọn như `q4_dolphin`, `q4_urchin` |
| `ca-va-luong-cu.json` | — | Không đổi ảnh; chỉ `alt` trong markdown đổi | — |

Mục `tray.tray_parakeet` (bài 1) và `explore.explore_big_small` (bài 2) không phải sửa: chỉ bớt một chỗ dùng.

**Còn chưa chắc**
1. **Vịt có trong Quiz bài 5.** Tester mục 4.1 viết "vịt không có trong Quiz bài 5", nhưng `w1_duck` là lựa chọn q1 (đáp án "Which animal has wings?") và q5 (lựa chọn sai "Which one swims with fins?"). Tôi vẫn làm theo PM vì giỏ dạy "vịt có hai chân", còn q1, q5 hỏi điều khác (có cánh; bơi bằng gì), nên không lộ đáp án; giỏ không tính vào lượt nên ảnh vịt vẫn hai lần trong lượt. Nhưng ảnh vịt nay ba chỗ trong bài 5 (q1, q5, giỏ) và bé thấy vịt ngay trước q1. PM xem lại; phương án khác là phương án 3 của tester (đổi chim cánh cụt q4 sang con hai chân khác rồi dùng chim cánh cụt làm giỏ).
2. **Chó cũng là lựa chọn q1 bài 5** (lựa chọn sai, `feedback` "A dog has four legs, no wings."). Giỏ "Four legs" dạy đúng điều `feedback` đó nói, không lộ đáp án. Hai ảnh giỏ mới (vịt, chó) đều là lựa chọn q1; tester xem có thành "nhớ ảnh" ở q1 không.
3. **Ảnh xavan `explore_dry` chưa xem được** (ngoài vùng tôi mở lượt này): không biết trong ảnh có con vật hay không. Designer kiểm theo điều kiện ở bảng trên.
4. **Bài 8 q5: cá ngựa nay là ảnh mới lần đầu bé gặp.** Câu vẫn DOK 2 (bé nhìn vây, nhận ra cá, nối "cá có xương sống"); hai lựa chọn sai là ảnh đã gặp, nên đáp án là ảnh lạ duy nhất. Nếu luật "đáp án không là ảnh mới duy nhất" áp cho câu này thì cần PM quyết (giữ, vì đó chính là điểm DOK 2 của câu; hoặc đổi một lựa chọn sai sang ảnh lạ). Tôi chưa đổi.
5. **Clip "goldfish" · "cá vàng":** tôi giả định nhãn này đã có clip ở bài 1, 4, 5; dev xác nhận khi chạy TTS.

## Designer sau tester (28/11) · bảy việc ảnh của "Content-editor sửa sau tester"

**File đã sửa:** 4 file `content/images/explorer/goi-ten-va-nhom-dong-vat/`: `dong-vat-co-vu.json`, `co-the-cac-con-vat.json`, `chim-va-bo-sat.json`, `oc-bach-tuoc-va-con-vat-bien.json`. Cache `content/.images/` có thêm 4 ảnh. Không sửa `.md`, không build, không tts.

**Lệnh (từ gốc repo, mỗi lệnh một lần):** `images fetch content/images/explorer/goi-ten-va-nhom-dong-vat`: 194 ảnh, 4 tải mới, 0 lỗi. `images check content/images`: #1 **0 dòng**. Tổng: 140 file · lệch khung 30 · `image_small` 128 · `image_reused` 425. Bốn số này **trùng từng số** với lượt Tester đợt 4, nên không mục nào ngoài #1 thêm hay bớt cảnh báo.

### 1. Từng mục

| Bài · khoá | Ảnh | Cắt | Xem bằng mắt (ảnh đã xử lý, thu về 93×74 và 186×148) |
| --- | --- | --- | --- |
| 02 `tray.tray_land` | Chép mục `learn.explore.explore_dry` của `noi-song-tren-trai-dat/dong-co-xavan` (Savanna Grasslands, Javier Puig Ochoa, CC BY 3.0) | Góc trái dưới, 737×599 (~5:4) | Đã mở **cả ảnh gốc** 2048×1152: **không có con vật**, không người. Trong khung có bụi cây thấp, cỏ khô vàng, đất và một dải trời mỏng. Ở cỡ giỏ đọc ra mặt đất vàng. Không cần dùng ảnh dự phòng (con đường đất đỏ) |
| 02 `tray.tray_water` | **Lệch brief.** Chép mục `q2` của `noi-song-tren-trai-dat/bien-va-dai-duong` (Atlantic Ocean Waves, Michael Gaylard, CC BY 2.0) | 1024×820 (~5:4): mặt biển xanh xám ở trên, một con sóng bạc đầu ở dưới | Ảnh brief chỉ định (`q3` bãi biển vắng của bài 8) **không đạt**. Mặt biển thật chỉ là một dải hẹp ở chân trời; phần lớn khung là cát ướt bóng. Cắt kiểu nào thì ở cỡ 93×74 cũng ra một mảng xám, trông như bãi bùn, và không thể có "mặt biển ≥ 2/3 khung". Ảnh sóng biển thì ở 93×74 vẫn rõ là nước: nước sẫm và bọt sóng trắng. Không con vật, người, tàu. Khác loài với mọi thẻ (cá heo là thẻ, nhưng ảnh sóng không có con vật) |
| 05 `tray.tray_two` | Ảnh gốc của `w1.w1_duck` (`con-vat-nuoi-trong-nha`, CC0), viết đủ mục với crop riêng | 1024×820 (~5:4) | Thấy cả con vịt, **hai chân và hai bàn chân cam rõ** trên cỏ, kể cả ở 93×74. Không trỏ `same_as` tới `w1_duck` vì mục đó crop 5:2, cắt mất chân |
| 05 `tray.tray_four` | Ảnh gốc của `learn.explore.explore_pets` (`con-vat-nuoi-trong-nha`, JazTan, CC BY 3.0), trỏ thẳng, không qua `explore_special` | 1024×791 (~1,29:1), gần trọn ảnh 4:3 | **Thấy đủ bốn chân**: chân trước trái duỗi, chân trước phải gập dưới ngực, hai chân sau duỗi. **Lệch brief "cắt vuông":** chó nằm duỗi ngang, cắt vuông thì mất chân trước hoặc chân sau. Khung giữ tỉ lệ gần khung giỏ 93×74 (1,26:1), nên app gần như không cắt thêm. Góc trên phải có chân ghế đen, đã có ở ảnh ô Học, không phải người. Không cần ảnh dự phòng (rùa) |
| 03 `tray.tray_bird` | Trỏ thẳng ảnh gốc `w1.w1_duck` (chép nguồn, giấy phép), giữ crop 1:1 hiện tại | Không đổi | Ảnh bé thấy **không đổi**: cùng file và cùng crop với `learn.explore.explore_birds`, nên không có ảnh mới trong cache. Bản JSON cũ không trỏ hai chặng (`explore_birds` là mục có ảnh, không phải `same_as`). Hai chặng chỉ nằm ở brief markdown, nay content-editor đã sửa. Không dùng `same_as` tới `w1_duck` vì mục đó crop 5:2, vào giỏ sẽ lệch khung ×2,5 |
| 08 `q4.q4_seahorse` → `q5.q5_seahorse` | Cùng ảnh, cùng credit, cùng crop 5:2 | Không đổi | Mục `q5.q5_seahorse` cũ (`same_as` trỏ `q4.q4_seahorse`) bị thay bằng mục đầy đủ; khoá `q4.q4_seahorse` không còn |
| 08 `q4.q4_goldfish` (mới) | `same_as` `q6.q6_goldfish` ở `con-vat-nuoi-trong-nha` | 5:2 (có sẵn) | Cùng ảnh cá vàng với `tray_goldfish` mà brief nêu. Trỏ bản crop 5:2 của chính ảnh đó để đúng khung thẻ 3 lựa chọn như `q4_dolphin`, `q4_urchin`. `tray_goldfish` crop 1:1 nên sẽ lệch ×2,5. Bài 8 `w2` cũng là cá vàng nhưng crop 4:3, khác sha, máy không báo |

Ảnh giỏ khác loài với mọi thẻ cùng bài. Bài 5: thẻ là rắn, gà mái, cá chép, mèo, cò, ếch; vịt và chó không là thẻ. Bài 2: hai giỏ cảnh không có con vật. Ba giỏ bài 2 nay khác màu nhau: vàng (cỏ khô), cam chiều (trời), xanh xám (biển).

### 2. Kiểm `same_as` từ thư mục khác trỏ vào #1

Đã quét đệ quy mọi file trong `content/images` ngoài thư mục #1 (kể cả phần của hình ghép). Có **440 tham chiếu** `lesson: goi-ten-va-nhom-dong-vat/…`, trong đó **0 tham chiếu** trỏ vào các khoá đã đổi hoặc xoá: `tray_land`, `tray_water`, `tray_two`, `tray_four`, `tray_bird`, `q4_seahorse`, `q5_seahorse`, `seahorse`. Khoá mới `q4.q4_goldfish` không làm tham chiếu nào bị mơ hồ (không ai trỏ đuôi `q4_goldfish` vào bài 8). Bốn tham chiếu `q3` vào bài 8 (`nui-song-va-bien/dat-lien-va-bien` `w1`; `thoi-tiet-va-cac-mua` `mua-lai-ve` `w1.w1_holiday`, `muoi-hai-thang` `q5.q5_holiday`, `vocab.holiday`) vẫn ra ảnh bãi biển cũ, vì mục `q3` không đổi. Bằng chứng thêm: tổng `images check` không đổi (mục trên). **Không có hình nào ngoài #1 đổi ảnh hay mất khoá.**

### 3. Việc cho content-editor (chỉ sửa được ở `.md`)

1. **02 `#### group tray_water`:** brief và `alt` đang tả ảnh bãi biển `q3`. Đổi brief thành "Dùng lại hình `q2` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`, cắt lấy mặt biển và một con sóng". `alt` đề xuất: "Waves on the sea" · "Sóng trên mặt biển", vì ảnh không có bãi cát. Dòng `>` bỏ ý "bãi biển vắng".
2. **05 `#### group tray_four`:** brief ghi "Cắt vuông"; ảnh thật cắt gần 4:3 (lý do ở bảng trên). Nên sửa chữ "Cắt vuông" thành "cắt gần trọn ảnh". `alt` "A dog lying on the floor" đúng ảnh.
3. **05 `#### group tray_two`:** brief ghi "Cắt vuông"; ảnh cắt ~5:4 cho vừa giỏ. Đây chỉ là chữ, không bắt buộc sửa.

### 4. Còn chưa chắc

- Chưa xem trên máy ở khung giỏ thật. Bốn ảnh giỏ mới cắt ~5:4 (1,23–1,29:1) để gần khung 93×74. iPad chưa đo khung giỏ.
- Ảnh sóng biển đang là hình câu đúng/sai `q2` của `bien-va-dai-duong` (chủ đề `noi-song-tren-trai-dat`). Bé sẽ gặp lại ảnh này ở chủ đề đó, nhưng khác bài nên không thành cảnh báo dùng lại.

### 6. Lượt 2 (28/11): gói build lại, một lượt trên iPhone 16

Gói mới có các thay đổi sau tester: #1/2 đổi ảnh giỏ (sóng biển, đồng cỏ khô); #1/5 đổi ảnh giỏ (vịt, chó nằm); #1/8 đổi lựa chọn q4/q5; #1/4 đổi `alt` ếch.
- Bài 1 không đổi khoá hay tên, nên test bài thật không phải sửa.
- Bài 2 và bài 5 chỉ đọc số giỏ và thẻ đầu tiên từ gói.
- Đã `build-for-testing` lại (exit 0) và chạy `run.sh` đúng một lần: unit trước, rồi gỡ app, rồi UI.
- `afplay` kêu ngay. Không test nào treo vì âm thanh.
- Simulator đã tắt sau lượt chạy.

Log, kết quả, ảnh: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-r4/` (`unit.log`, `ui.log`, `*.xcresult`, `shots/`). Lượt 1 đã chuyển sang `run1/`.

**Unit: 406/406 pass, 0 skip.**

| Bộ | Kết quả |
| --- | --- |
| ScienceKidsTests | 98/98 |
| ContentModel | 33/33 |
| LessonEngine | 24/24 |
| ContentKit | 55/55 |
| LessonPlayer | 196/196, gồm `KeyPointPicturesVectorTests` 14/14 case và ba test đã sửa số liệu sau lượt 1 |

**UI: 29/30 pass, 1 fail, 0 skip.**

| Lớp | Kết quả |
| --- | --- |
| `SK071RealLessonUITests` | **7/7 pass** |
| `SK071SortUITests` (bài thử) | 2/2 pass |
| `SK054ChoiceVoiceOverUITests` | 2/2 pass |
| `SK047FlowUITests` | 18/19 pass |

`SK071RealLessonUITests`, từng test:
- `testPlayOnRealLesson`: Chơi trên iPhone 16.
- `testWrongNeverGoesIn`: Sai không vào giỏ.
- `testDrag`: Kéo.
- `testReduceMotionIsImmediate`: giảm chuyển động.
- `testOldTrayLessonToQuiz`: `cay-quanh-em/01` chơi khay cũ tới Quiz.
- `testRound3TitlesAndWeather02`: chủ đề #9 dòng 3 là "Đồng bằng"; mở #5/02 tới Chơi.
- `testShotsLesson2And5`: chụp bài 2 và bài 5.

`SK047FlowUITests` có 18 pass, gồm `SK062RunThrough`, `SK072`, các `SK073`, `ShelfTapZooms`, `LearnWaits`, `HoldMode`. Test fail:
- **`testExplorerRecapWithAndWithoutMythCard`**: "no button lesson.choice.q1_octopus". Màn vẫn đứng ở Chơi của #1/8, có nút `lesson.sort.basket.tray_soft`.
- Nguyên nhân: hàm `playWarmupLearnPlay` của SK047 chỉ chơi khay. #1/8 và #1/6 nay là giỏ, nên hàm bỏ qua bước Chơi rồi chờ Quiz. Đây là lỗi của test, không phải của app.
- **Đã sửa sau lượt chạy, CHƯA chạy lại:** `playWarmupLearnPlay` gặp bài giỏ thì mở từng thẻ, chạm giỏ mini đúng, rồi chạm mũi tên. Thêm `Pack.Lesson.sortCards`. Lượt sau chỉ cần chạy lại test này.

**Tiêu chí bước 1, đề nghị tick theo bằng chứng UI test (Duy vẫn thử mẫu trên máy thật):**
- **Chơi trên iPhone 16**: đạt.
  - Sai thì thẻ nảy về; bong bóng in `feedback` của vẹt.
  - Giọng đọc `feedback` (`debug.audio` ghi nhận clip đã phát).
  - Dấu gấp góc: đầu dò `refused` đếm 1, rồi 2.
  - Sai lần 2 thì "Biết bay" sáng. Mở mèo thì tắt sáng, mở lại vẹt thì sáng lại.
  - Chạm giỏ rỗng thì in và nghe câu nhắc.
  - Xếp đủ thì có câu khen, mũi tên, vào Quiz.
- **Sai không vào giỏ**: đạt.
  - Đọc nhãn giỏ liên tục 1,5 s, không lúc nào có mèo; mèo về đúng khung cũ, cả khi chạm lẫn khi kéo.
  - Chạm mèo trong giỏ chỉ đọc tên; kéo ra không được.
  - Không có chữ "Hết chỗ", "bỏ ra" hay nút bỏ ra.
- **Kéo**: đạt.
  - Thả ra ngoài giỏ 2 lần: thẻ về chỗ, không dấu, không đọc gợi ý, không tính lần sai.
  - Thả vào giỏ đúng thì thẻ vào giỏ.
- **Giảm chuyển động**: đạt phần UI test thấy được (thẻ về ngay, vào ngay). Việc "không nảy, không nhấp nháy" chỉ thấy bằng mắt.
- **Không hỏng bài cũ**: đạt phần `cay-quanh-em/01`. Bài Discoverer dùng `build_tray` đã có các test SK047/SK073 pass.

**Ảnh chụp** (`shots/sk071r-*.png`, 19 ảnh). Nhận xét khi tự xem:
- `sk071r-01-lesson1-start`: 3 giỏ một hàng, kệ 2 cột 4 thẻ, vừa một màn, khớp spec.
- `sk071r-04-lesson1-hint2-lit`: "Biết bay" có lớp vàng hoè lệch; hai giỏ kia mờ; bạn đồng hành mặt nghĩ.
- `sk071r-08-lesson1-cat-locked`: đĩa mèo nằm trong miệng "Biết đi"; ô kệ thành lỗ lõm.
- **`sk071r-20-lesson2-baskets` (bài 2)**:
  - "Dưới nước" nay là sóng biển trắng trên nước xanh, nhìn ra nước rõ, kể cả ở giỏ mini của tờ xem to (`sk071r-21-lesson2-zoom`). Lo ngại "bèo giống bãi cỏ" đã hết.
  - "Trên cạn" là đồng cỏ khô vàng, đọc được là đất.
  - "Trên trời" là trời chiều cam với bóng cây đen; nhỏ nhưng đọc được.
- **`sk071r-20-lesson5-baskets` (bài 5)**:
  - "Hai chân" là con vịt đứng, thấy rõ hai chân.
  - "Bốn chân" là chó nằm. Bốn chân hơi khuất do nằm duỗi, nhưng vẫn thấy chân trước.
  - 3 giỏ và 6 thẻ (kệ 3 cột) vừa một màn trên iPhone 16.
  - Thẻ cò bay khó đếm chân (chân duỗi sau thân). Ếch chụp cận, chỉ thấy rõ chân trước. Ghi cho designer, không chặn.
- **Chung, cho designer**: miệng giỏ bầu dục che mép trên của ảnh mẫu khoảng 8–10 pt, ví dụ cánh cò bài 1, mép trời bài 2. Có thể đúng ý "ảnh dán trên thân giỏ dưới miệng", nhưng nên so lại với `x71-start`.
- Chưa kiểm: iPad (Duy kiểm máy thật), VoiceOver thật.

**File đổi thêm ở lượt 2:** `apps/ios/ScienceKidsUITests/SK047FlowUITests.swift` (`playWarmupLearnPlay` chơi giỏ, `Pack.Lesson.sortCards`).

## Nghiệm thu PM bước 1 (28/11, chế độ auto; SK-074 đợt 4)

**Kết luận: bước 1 đạt, trừ phần của Duy.** Ticket sang `review`. Còn ba tiêu chí cần Duy: Giảm chuyển động (phần nhìn bằng mắt), VoiceOver thật, iPad. Duy thử mẫu #1 xong thì mới mở bước 2 (đợt 10).

### 1. Đối chiếu "Xong là" của đợt 4 (SK-074)

| Điều | Kết quả |
| --- | --- |
| 8/8 bài #1 dùng giỏ | Đạt (tester đợt 4) |
| `validate` 0 lỗi; `explorer_play_legacy` còn 56; `check-pack` OK | Đạt. Phiên chính chạy 28/11, sau lượt sửa: 0 lỗi, 270 cảnh báo; `check-pack` 2523 ảnh, 0 lỗi |
| #1 có 0 cảnh báo ảnh theo ngưỡng Explorer | Đạt. `images check`: #1 0 dòng (designer sau tester, phiên chính 28/11) |
| Tiêu chí bước 1 đã tick, trừ phần cần Duy | Đạt: 8/11 tick, 3 dòng chờ Duy (Giảm chuyển động phần mắt, VoiceOver thật, iPad) |
| Bản Release cài trên iPhone Duy | Đạt (phiên chính 28/11) |

Lượt chạy một lần trên iPhone 16 (28/11, lượt 2): unit 406/406; UI 29/30. Test đỏ `SK047FlowUITests.testExplorerRecapWithAndWithoutMythCard` là lỗi của test: hàm chơi khay chưa biết giỏ. ios-dev đã sửa test, phiên chính chạy lại riêng test đó và đạt, nên **UI 30/30**. Pipeline: TTS EN, VI cho `goi-ten-va-nhom-dong-vat` (có `q4_goldfish` mới); `build --require-lang en,vi`.

Lượt sửa sau tester (content-editor, designer 28/11) **không** qua tester lượt hai. Phần máy đã kiểm lại: `validate`, `images check`, `check-pack`, UI test trên gói mới, ảnh chụp giỏ bài 2, bài 5. Hai chỗ "hai chặng" (lỗi 5, 6 của tester) đã sửa trong brief. Tester chạy lại `reuse.py` trên #1 ở đầu đợt 10.

### 2. Quyết định PM đã ghi (chế độ auto; Duy đổi được khi thử mẫu)

23. **Ba bài hai giỏ** (bài 3 "Bird"/"Reptile", bài 7 "Six legs"/"More than six legs", bài 8 bỏ giỏ "Full of holes"): nhận. Đây là lệch luật "mỗi nhóm `required` một giỏ", có lý do: một giỏ chỉ có một thẻ thì ảnh giỏ trùng thẻ, hoặc mất ý chính (`all_birds_fly`). Tester nhận cả ba lý do.
24. **Ảnh giỏ không lấy từ ô Học** ở bài 1 (ba giỏ), bài 2 (ba giỏ cảnh), bài 3 giỏ "Reptile", bài 5 (ba giỏ): nhận. Luật mới cho đợt 10: ảnh giỏ **ưu tiên** ô Học; được lấy ảnh khác của chủ đề, hoặc ảnh cảnh của chủ đề khác, khi ô Học không có ảnh hợp lệ (trùng thẻ, giống thẻ, không thấy điều giỏ hỏi). Lý do ghi bằng dòng `>`. Đợt 10 đừng chép kiểu giỏ "Amphibian" = đàn nòng nọc sang bài khác một cách máy móc (tester góp ý 1).
25. **Bài 5 giỏ "Two legs" = vịt, "Four legs" = chó nằm:** giữ. Vịt và chó cũng là lựa chọn q1 (con nào có cánh). Giỏ hỏi số chân, q1 hỏi có cánh, nên giỏ không lộ đáp án. Ảnh vịt nay có ba chỗ trong bài (q1, q5, giỏ), đúng luật 7. Duy thấy giỏ gợi ý q1 thì dùng phương án 3 của tester: đổi chim cánh cụt q4, rồi lấy chim cánh cụt làm ảnh giỏ.
26. **Bài 2 giỏ "In water" = sóng biển** (ảnh `q2` của `noi-song-tren-trai-dat/bien-va-dai-duong`, lệch brief của content-editor): nhận. Ảnh bãi biển `q3` thu nhỏ chỉ còn một mảng xám. Content-editor đã sửa brief và `alt` theo ảnh thật.
27. **Tên VI #1/01 "Những con vật quen thuộc"**, giữ tên EN theo Oak (mục 7): nhận. `content/syllabus.json` đã đổi. PM sửa `syllabus-lessons.md`, `docs/oak/naming-and-grouping-animals.md`.
28. **Ý bẫy cũ chưa có câu Quiz** (bài 5 ghế đẩu, vịt cao su; bài 6 tượng sư tử đá, cánh diều): không thêm câu. Ý "vật sống, không sống" đã do *Sinh vật sống ở đâu?* bài 1 dạy.

### 3. Dời sang đợt 10 (ghi ở SK-074)

- **Bài 8 q5 cá ngựa:** cá ngựa nay là ảnh lạ duy nhất, mà lại là đáp án. Câu có thể vướng luật "đáp án không là ảnh mới duy nhất" (content-editor, mục "Còn chưa chắc" 4). Đợt 10 chọn một trong hai cách: giữ và ghi lý do DOK 2, hoặc đổi một lựa chọn sai sang ảnh lạ. Không chặn mẫu.
- **Miệng giỏ che mép trên của ảnh 8–10 pt** (cánh cò bài 1, mép trời bài 2): designer so với `x71-start`. Nếu lệch canvas thì ghi spec cho ios-dev.
- 5 dòng "Dùng lại hình" hỏng ở `chuoi-thuc-an/01`, `co-the-cua-em/01`, `/02`, `lon-len/01` (`tray_stool`, `tray_rubber_duck`): sửa khi mở bốn bài đó.
- Góp ý nhỏ của tester: `feedback` hải sâm gần tên giỏ; cá chép giỏ gần màu cá rô; thẻ cò bay khó đếm chân, ếch chụp cận (bài 5).

### 4. Đề xuất ticket mới (ios-dev, không chặn)

`AVClipBackend.play` gọi `AVAudioPlayer.prepareToPlay`/`play` trên luồng chính. Khi CoreAudio kẹt (đã gặp trên Mac 28/11), cả app đứng, kể cả màn hình. PM đề xuất mở một ticket nhỏ cho ios-dev: chuyển `prepareToPlay`/`play` sang hàng đợi nền, hoặc thêm hẹn giờ bỏ qua clip. Tiêu chí: giả lập backend treo thì màn vẫn chạm được và bài đi tiếp không tiếng. PM mở ticket khi phiên chính đồng ý; ghi ở `docs/tasks.md` mục 4.

### 5. Việc của Duy

- Thử mẫu giỏ #1 trên iPhone thật (bản Release đã cài) và so với khay SK-072, SK-073. Xem thêm: dấu gấp góc khi xếp sai, hướng chạm 1 (giỏ mini trong tờ xem to), ảnh giỏ bài 2 và bài 5.
- Giảm chuyển động (nhìn bằng mắt), VoiceOver thật ("Put in …", thẻ đã xếp không có action), iPad (bài 5: 3 giỏ, 6 thẻ).
- Nghe clip: danh sách ở `docs/tasks.md` mục 5.
- Quyết định 23–28 ở trên chốt tạm theo PM.
- Commit.

## Spec màn một giỏ mở (designer, 28–29/11)

Canvas (chưa publish; phiên chính publish khi Duy chốt): `design/play-ui/project/Explorer-Play-OneBasket.dc.html` (board "Explorer 3b · Chơi · một giỏ mở") và `Explorer-Play-OneBasket-RM.dc.html` (cùng màn, tweak `reduceMotion` bật sẵn). Tweak `state` có 8 trạng thái: 1 mở màn, 2 chạm thẻ đúng, 3 thẻ sai về kệ, 4 sai lần 2 (thẻ đúng sáng), 5 giỏ đủ (đóng, khen), 6 giỏ kế mở, 7 giỏ cuối, 8 xong. Chạm thẻ trên board để chơi tiếp từ trạng thái đó. Tweak `wrongStyle` so hai cách báo sai (xem Quyết định 2). Nội dung là bài `goi-ten-va-nhom-dong-vat/01` (giỏ Biết đi, Biết bay, Biết bơi; thẻ vẹt yến phụng, chó, cá vàng, mèo). Trên canvas, thẻ và ảnh giỏ là hình giấy cắt tạm, app dùng ảnh của gói. Màn bước 1 (`Explorer-Play.dc.html`) không sửa. Đo bằng Chrome theo font web: cả 8 trạng thái vừa 844, kể cả câu `messages.done` ở chế độ Cả hai.

### 1. Bố cục iPhone (nội dung 350 × 804, lề 18/20/22, khe 12)
- Từ trên xuống: header 72 (nút quay lại 72, ô bước) → khe 12 → hàng lời **cao cố định 122** (linh vật 88, bong bóng là nút nghe lại, EN 18/22 đậm, VI 14/18,5) → khe 12 → **sân giỏ 350 × 322** → khe 12 → kệ 252. Không có thanh dưới, không có nút Xong.
- Hàng lời cao cố định để câu dài nhất (`messages.done` VI 3 dòng + EN 2 dòng) không đẩy giỏ và kệ khi lời đổi.
- **Sân giỏ** (toạ độ trong sân):
  - Giỏ đang mở: x 80, y 22, **190 × 300**.
  - Cột trái x 0 (giỏ đã đủ) và cột phải x 280 (giỏ chờ). Giỏ thu nhỏ **70 × 110** (= giỏ mở × 0,368), đáy chạm đáy sân. Hai giỏ trong một cột: y 90 và y 212 (khe 12). Một giỏ: y 212.
  - Cột phải: giỏ kế tiếp ở trên. Cột trái: giỏ đã đủ trước ở trên.
  - Bài 2 giỏ: dùng nguyên vị trí, một cột để trống. Nhãn thành 1/2, 2/2.
- **Kệ:**
  - 4 thẻ: 2 cột, ô 169 × 120, khe 12, ảnh 96.
  - 5–6 thẻ: 3 cột, ô 109 × 120, ảnh 80, vẫn 2 hàng.
  - Ô thẻ đã vào giỏ là lỗ lõm (`surface_sunken`, `shadow.sunken`, bo 20). Kệ không dồn.

### 2. Giỏ (cùng một `Shape` với bước 1, vẽ theo khung 190 × 300, thu nhỏ đều)
- Miệng: bầu dục 186 × 44, tâm y 50, màu `giay_lom_deep`. Lòng miệng là bầu dục 164 × 30 cùng màu, phủ `than_tre` 10 %.
- Thân: từ y 50, mép trên lõm theo nửa dưới bầu dục, hai góc dưới bo 20.
  - Màu `group.color`, bóng `drop_sheet`.
  - Vành trước cao 10 theo đường cong miệng, màu nhóm phủ `than_tre` 20 %. Màu nhóm nào cũng dùng được, kể cả `nau_dat` (chưa có token `_deep`). Canvas dùng `<màu>_deep`, nhìn gần như nhau.
  - Dải tối 8 % cao 34 ở đáy.
- Ảnh mẫu: tờ giấy sáng 140 × 112, bo 12, ở (25, 86). Ảnh 132 × 104, bo 8, lấp kín khung (`fill`).
- **Tên** (chỉ ở giỏ mở), vùng y 204–262, chữ `text_on_content.<màu>`:
  - Cả hai: EN `title_l` (Phudu 26/900), dưới là VI 15/600.
  - Một thứ tiếng: một dòng `title_l`.
  - Giỏ thu nhỏ không có tên. Tên có trong nhãn VoiceOver.
- **Nhãn số** `n/N`: mẩu giấy sáng, bo `radius.tag` 3, nghiêng −2°, bóng `drop_tag`, không mờ theo giỏ.
  - Giỏ mở: Phudu 19/700 ở (−10, 66).
  - Giỏ thu: 15/700 ở (−6, −6).
  - Màn xong: 17/700.
- **Đĩa thẻ trong giỏ mở:** đĩa 54, giấy sáng, ảnh 44, đỉnh đĩa ở y 6. Vành trước che phần dưới đĩa. Chồng −7 mỗi bên khi có 2–3 đĩa, −11 khi có từ 4 đĩa. Đĩa không phải nút.
- **Độ mờ:**
  - Giỏ chờ: **45 %** cả giỏ, trừ nhãn số.
  - Giỏ đã đủ: 100 %, có nắp và triện, để bé thấy mình đã làm được bao nhiêu.
- **Nắp** (giỏ đủ):
  - Bầu dục dưới 196 × 50, màu nhóm phủ 20 %; bầu dục trên 180 × 40, màu nhóm; núm 38 × 16, bo 8.
  - Nắp che hết đĩa.
  - Triện tròn `la_tre` có dấu tích, nghiêng −8°: 50 ở góc phải trên tờ ảnh của giỏ mở; 28 ở giỏ thu; 38 ở màn xong.
- **Màn xong:** ba giỏ đóng 110 × 174, y 140, x 0 / 120 / 240. Kệ được thay bằng mũi tên hai lớp đỏ son cao 84, chỉ có hình mũi tên, `aria-label` "Sang phần Quiz", id `lesson.play.done`.

### 3. Chạm, kéo, lời
- **Chạm thẻ = thả vào giỏ đang mở.** Chế độ này không có tờ xem to, không có giỏ mini. Ô 169 × 120 với ảnh 96 đủ để nhìn, và chạm là một câu có/không (đề xuất 9.2, nguyên tắc 9.3). *Designer chốt qua đêm, Duy xem lại.*
- **Kéo:** vẫn kéo được vào giỏ mở, theo SK-073 A, B. Kéo ngay, khoá chạm tới 0,3 s sau khi thẻ yên chỗ, lệch từ 12 pt không phải chạm.
  - Thả lên giỏ thu hay ra ngoài: thẻ trượt về 280 ms, không lời, không tính sai.
  - Giỏ mở sáng khi thẻ kéo qua: miệng `vang_hoe_light`, ×1,03, 120 ms. Giỏ thu không sáng.
- **Chạm giỏ mở:** đọc lại câu `pick_group`, rồi tên các thẻ đã vào giỏ. Chế độ này không dùng `pick_first`, vì bé không phải nhấc thẻ trước.
- **Chạm giỏ thu:** không phải nút, không phản hồi. VoiceOver vẫn đọc nhãn.
- **Lời:**
  - Lần đầu vào màn: `messages.start`, rồi `pick_group` với tên giỏ 1. Ở bong bóng, tên giỏ là một mảnh giấy màu nhóm, chữ `text_on_content`, bo 3.
  - Mỗi giỏ kế: chỉ `pick_group`.
  - Đúng: tên thẻ. Sai: `feedback` của thẻ.
  - Giỏ đủ: câu khen ngắn của app. Chuỗi mới `lesson.play.sort.group_done`; chữ tạm "Full basket! Well done." · "Đầy giỏ rồi, giỏi quá!", content-editor viết.
  - Xong: `messages.done`.

### 4. Trạng thái và thời lượng (ms)
| Lúc | Bản thường | Giảm chuyển động |
| --- | --- | --- |
| Mở màn | Một lượt hiện `lay`: header 0, lời 60, sân giỏ 120, thẻ 180 + 40 × i (thẻ cuối ≤ 500). Linh vật đung đưa khi nói | Hiện ngay; linh vật đứng yên |
| Thẻ đúng | Thẻ bay vào miệng giỏ 220 (`flyIn`, cong (.2,.8,.2,1)), đĩa `pop` 380. Đĩa mới có lớp `offset_correct` (lá tre lệch 3/4) trong 900. Ô kệ thành lỗ ngay lúc chạm. Đọc tên thẻ ngay lúc chạm | Đĩa hiện ngay trong giỏ, lớp lá tre vẫn 900 |
| Thẻ sai (A, khuyến nghị) | Thẻ nhảy về phía giỏ: tới 36 % (≈ 160) lệch (±30, −30), về ô lúc 440. Từ 440 có mẩu gấp góc 44 ở góc phải trên, ảnh mờ 45 %, trong 900 (`refusedFlash`). `feedback` bắt đầu lúc 440. Không lắc, không đỏ, không dấu X | Mẩu gấp góc và ảnh mờ hiện ngay 900, không nhảy |
| Sai lần 2 cộng dồn trong giỏ | Đọc xong `feedback` thì **mọi thẻ đúng của giỏ còn trên kệ sáng**: nền `vang_hoe_light` 160 (`paperStateAnimation`), lớp dưới `vang_hoe` lệch y 7 (hình học `shadow.button_under`), bóng rơi `muc_bong` (0, 10, 10, α 0,25), nâng −6 trong 220. Rồi nhún nhẹ **một lần** theo bậc 1 của SK-084 (1 → 1,06 → 1, hai nhịp 300, cách 150; tổng 750). Thẻ sáng tới khi vào giỏ hoặc giỏ đóng. Sai thêm vẫn đọc `feedback`, không nhún lại | Đổi màu, lớp dưới, nâng 6 ngay; không nhún |
| Giỏ đủ | Đĩa cuối `pop` xong → nghỉ 200 → nắp rơi 280 (từ −36, mờ → rõ, (.2,.8,.2,1)), đĩa mờ đi 120 lúc nắp chạm → triện `stamp` 520, bắt đầu 120 sau khi nắp chạm. Câu khen bắt đầu cùng nắp | Nắp và triện hiện ngay; vẫn khen |
| Chuyển giỏ | Khi câu khen xong + 300 (ít nhất 1200 sau khi nắp bắt đầu rơi): **480**, (.2,.8,.2,1), gốc là đáy giữa. Giỏ vừa đủ thu về cột trái (×0,368). Giỏ kế lớn lên từ chỗ của nó ở cột phải (×2,71, mờ 45 % → 100 %). Giỏ đã ở cột trái dời từ y 212 lên y 90 cùng lúc. Xong thì đọc `pick_group`. Khoá chạm từ lúc nắp rơi tới khi chuyển xong | Đổi chỗ ngay, không mờ dần; vẫn khen rồi đọc `pick_group` |
| Giỏ cuối | Như mọi giỏ. Thẻ còn lại đều đúng; bé chạm từng thẻ, app đọc tên | Như trên |
| Xong | Giỏ cuối đóng như "Giỏ đủ"; ba giỏ xếp thành hàng 480; kệ mờ đi 160; mũi tên `rise` 440 (trễ 160), rồi `nudge` sau 1,2 s. Đây là chuyển động lặp duy nhất, nên linh vật không đung đưa. `messages.done`, XP `xp_game_complete`, không sao | Mũi tên hiện ngay, không nhún |

### 5. VoiceOver
- **Thẻ:** nhãn chỉ là tên thẻ (SK-054), không lộ giỏ. Chạm đúp = thả vào giỏ đang mở. `accessibilityHint` "Bỏ vào giỏ <tên giỏ>" (chuỗi mới `lesson.play.a11y.sort_into_open`; không lộ đúng sai). Bỏ action "Xếp vào …" của từng giỏ.
- **Giỏ mở:** một nút, nhãn "Giỏ 2 trên 3, đang mở: Biết bay, có vẹt yến phụng" hoặc "…, chưa có hình nào".
- **Giỏ thu:** phần tử ảnh, nhãn "Giỏ 1 trên 3: Biết đi, đã đủ" hoặc "Giỏ 3 trên 3: Biết bơi, chưa mở".
- **Chuyển giỏ:** gửi `layoutChanged` về giỏ mở mới.

### 6. iPad (ghi chú, chưa dựng artboard)
- Khung giấy 600, nội dung 544, canh giữa.
- Giỏ mở 240 × 360. Giỏ thu 88 × 138, cột trái và cột phải cách giỏ mở 24. Ảnh mẫu 176 × 140. Tên `title_xl` 34.
- Kệ 3 cột, ô 150; 6 thẻ nằm trong 2 hàng.
- Tổng khoảng 1000 pt, vừa 1194 không cuộn. Vùng chạm không co.

### 7. Quyết định designer (chốt qua đêm theo chế độ auto, Duy xem lại)
1. Giỏ đã đủ nằm bên trái, giỏ chờ bên phải. Thứ tự đọc trái → phải là thứ tự giỏ. Giỏ đủ không mờ (có nắp và triện), chỉ giỏ chờ mờ 45 %.
2. **Báo sai bằng "nhảy về phía giỏ rồi về" thay cho "lắc".** Đề xuất 9.2 và tiêu chí có chữ "lắc", nhưng luật style chốt `motion.rules.wrong_answer_shake = false`. Cái nhảy cho bé thấy thẻ "không vào được" mà không giống bị mắng. Tweak `wrongStyle` B (nghiêng ±4°, 300) để Duy so. Nếu Duy chọn B thì phải đổi luật style.
3. Chế độ này bỏ tờ xem to và giỏ mini. Chạm là thả.
4. Thẻ sáng khi sai 2 lần dùng bậc 2 của SK-084 (màu, lớp dưới, nâng) cộng với nhún bậc 1 **một lần, không lặp**. Có thể nhiều thẻ cùng sáng, mà mỗi màn chỉ được một chuyển động lặp.
5. Không cần token mới. Lớp sẫm của vành, nắp: màu nhóm phủ `than_tre` 20 %. Lớp dưới của thẻ sáng: hình học `shadow.button_under`, màu `vang_hoe`.

### 8. Còn chưa chắc / cần người khác
- **Chữ `pick_group` (content-editor, PM):** "Em bỏ **<tên giỏ>** vào giỏ nhé" đọc trơn khi tên giỏ là danh từ ("chim"). Ở bài #1/01, tên giỏ là "Biết đi / Walks", nên câu thành "Em bỏ Biết đi vào giỏ nhé" · "Put Walks in the basket" (xem canvas). Đề xuất content-editor viết lại câu chung cho hợp cả danh từ lẫn tính từ, ví dụ "Giỏ **Biết đi** nè. Em tìm hình cho giỏ này nhé." Canvas đang để nguyên câu của đề xuất.
- **Câu gợi ý lần đầu `lesson.play.hint.first.sort`, `again.sort`:** đang nói "chạm hình rồi chạm giỏ", không còn đúng ở chế độ một giỏ (chỉ cần chạm hình). Content-editor viết lại. Bàn tay gợi ý: chạm thẻ đầu kệ, không chạm giỏ.
- Câu khen `group_done` là chữ tạm.
- Số đo đo bằng font web; SwiftUI có thể lệch vài pt. Hàng lời cố định 122 là giả định câu dài nhất của #1; bài khác có `messages.done` dài hơn thì content-editor giữ trong 3 dòng VI ở bề rộng 206.
- Duy duyệt hình: tiêu chí "Màn một giỏ mở" vẫn để [ ].

## Chữ chế độ từng giỏ một (content-editor 28–29/11)

*(Nháp AI, PM chốt qua đêm, Duy xem lại.)* Trả lời mục 8 "Còn chưa chắc" của spec designer ngay trên. Chuỗi chung của app, không phải trường của bài. Content-editor không sửa `content/ui-voice/strings.json` lượt này (ngoài vùng được giao): **phiên chính hoặc ios-dev** chép đúng từng ký tự các câu dưới vào `strings.json` (định dạng `science-kids/ui-voice-strings@1`, `ticket: SK-071`) và `Localizable.xcstrings`, rồi chạy `ui-voice build`.

### 1. Câu `pick_group`: tên giỏ đứng riêng, câu chung theo sau

Clip `ui-voice` là câu trọn, không có chỗ chèn; tên giỏ là clip TTS của bài (`label` của `#### group`). Vì vậy **không chèn tên vào giữa câu**. App phát hai clip liền nhau: **tên giỏ trước, câu chung sau**, nghỉ khoảng 300 ms giữa hai clip (ios-dev chọn số). Bong bóng in tên giỏ thành mảnh giấy màu nhóm (spec mục 3), rồi câu chung.

| Khoá | EN | VI | Từ EN |
| --- | --- | --- | --- |
| `lesson.play.sort.pick_group` | Tap the pictures for this basket. | Em chạm vào những hình hợp với giỏ này nhé. | 6 |

Đọc thử với tên giỏ thật (#1 và lô bước 2): "Walks. Tap the pictures for this basket." · "Biết đi. Em chạm vào những hình hợp với giỏ này nhé."; "Two legs." · "Hai chân."; "Bird." · "Chim."; "On land." · "Trên cạn."; "Plant-eater." · "Ăn thực vật."; "Helps tiny animals." · "Giúp con vật nhỏ.". Mọi kiểu tên (danh từ, tính từ, cụm động từ, cụm chỉ nơi) đều đọc trơn, vì tên đứng một mình như tấm biển trên giỏ.

Lý do:
- "Em bỏ **X** vào giỏ nhé" chỉ hợp danh từ. "Giỏ **X** nè" hợp VI nhưng EN không có dạng tự nhiên ("the Walks basket").
- "Những hình" báo trước giỏ có thể nhận nhiều hình: bé không dừng sau hình đầu.
- "Hợp với giỏ này" không lộ đáp án và không cần gọi lại tên.
- "Tap": chế độ này chạm hình là thả vào giỏ, bé không chạm giỏ (spec mục 3).
- Đã cân nhắc câu hỏi "Which pictures go here?" · "Hình nào vào giỏ này nhỉ?". Không chọn vì câu hỏi không nói việc bé cần làm, mà bé năm tuổi chưa đọc được.

Chạm giỏ đang mở: đọc lại tên giỏ, rồi `pick_group`, rồi tên các thẻ đã vào (đúng spec).

### 2. Câu khen khi giỏ đóng `lesson.play.sort.group_done`

| Khoá | EN | VI | Từ EN |
| --- | --- | --- | --- |
| `lesson.play.sort.group_done` | Basket done! Great job! | Xong một giỏ rồi! Em giỏi lắm! | 4 |

- Không dùng "Full basket" · "Đầy giỏ" (chữ tạm): giỏ không giới hạn số thẻ (luật cốt lõi 3), và giỏ một thẻ trông không đầy. "Xong" khớp cái nắp và triện.
- **Đề xuất cho ios-dev, designer:** giỏ cuối **không** đọc `group_done`; nắp và triện vẫn có, rồi đọc thẳng `messages.done`. Như vậy không có hai câu khen liền nhau, và không nói "xong một giỏ" khi cả màn đã xong. Spec mục 4, dòng "Xong", ghi "giỏ cuối đóng như Giỏ đủ": chỉ bỏ câu khen.

### 3. Hai câu gợi ý (thay chữ 27/11)

| Khoá | EN | VI | Từ EN |
| --- | --- | --- | --- |
| `lesson.play.hint.first.sort` | Look at the basket. Tap a picture that fits. | Em nhìn cái giỏ nhé. Rồi chạm vào hình hợp với giỏ. | 4 + 5 |
| `lesson.play.hint.again.sort` | Your turn! Look at the basket. Tap a picture that fits. | Đến lượt em rồi! Em nhìn cái giỏ, rồi chạm vào hình hợp với giỏ nhé. | 2 + 4 + 5 |

- Câu cũ "Tap a picture, then tap its basket." sai với chế độ mới: bé không chạm giỏ.
- `first` nói hai bước: nhìn giỏ (hình và tên), rồi chạm hình. `again` mở bằng một câu ngắn nêu việc, rồi nhắc lại đúng câu `first`, như cách `again.explorer` đang làm.
- Không câu nào nói kéo: bàn tay gợi ý chỉ chạm (SK-073 D2).
- **Bàn tay gợi ý** nên chạm **một thẻ thuộc giỏ đang mở**, không phải thẻ đầu kệ. Thẻ đầu kệ có thể thuộc giỏ khác: bàn tay chỉ vào đó là dạy sai, và bé làm theo sẽ bị từ chối ngay lần đầu. Bàn tay chỉ diễn, không xếp hộ. Ở lần đầu, cách này lộ một thẻ của giỏ một; với bài hướng dẫn thì chấp nhận được.
- **Lúc phát `again`:** câu cũ phát sau "ba lần xem to mà chưa xếp hình nào", nhưng chế độ này không còn xem to. Đề xuất: phát khi giỏ đang mở chưa nhận thêm hình nào sau một khoảng bé không chạm, theo cách nhắc khi bé ngồi yên ở màn Explorer khác. ios-dev chọn số giây và ghi vào ticket.

### 4. VoiceOver `lesson.play.a11y.sort_into_open` (góp ý cho designer)

Spec ghi "Bỏ vào giỏ <tên giỏ>". VI đọc được ("Bỏ vào giỏ Biết đi"), nhưng EN vụng ("Put in the Walks basket"). Nhãn của giỏ đang mở đã đọc tên giỏ, nên đề xuất **không chèn tên**:

| Khoá | EN | VI |
| --- | --- | --- |
| `lesson.play.a11y.sort_into_open` | Puts it in the open basket. | Bỏ vào giỏ đang mở. |

### 5. Quy ước tên giỏ (cho mọi lô bước 2)

Tên giỏ là một cụm **đứng riêng**, đọc được như tấm biển trên giỏ. Đọc riêng phải hiểu, và đọc sau chữ "Giỏ" trong nhãn VoiceOver cũng phải trơn ("Giỏ hai trên ba, đang mở: Biết bay").
1. EN: nên 1–3 từ, viết hoa chữ đầu, không mạo từ ở đầu ("Bird", không viết "A bird"), không dấu chấm, khoảng 20 ký tự trở xuống (TEMPLATE). VI: viết hoa chữ đầu, khoảng 1–5 tiếng. Ngoại lệ đã duyệt: #1/07 "More than six legs".
2. Không chứa "basket", "group", "giỏ", "nhóm": câu chung đã nói "giỏ này".
3. Không viết thành câu: không dấu hỏi, không động từ mệnh lệnh ("Find birds").
4. Gọi điều bé kiểm được bằng một câu có/không, ở dạng nào cũng được: loại ("Bird" · "Chim"), đặc điểm ("Six legs" · "Sáu chân"), việc làm ("Walks" · "Biết đi"), nơi ("On land" · "Trên cạn").
5. Các giỏ trong một bài cùng một dạng ngữ pháp ("Walks / Flies / Swims"; "Alive / Dead / Never alive"), để bé so được.
6. Không gọi tên một thẻ. Số trong tên VI viết bằng chữ ("Sáu chân").
7. Giỏ đầu là giỏ có đặc điểm dễ thấy nhất.

## Lô bước 2 (content-editor 28–29/11)

*(Nháp AI, chờ tester và PM. Chỗ lệch luật ticket: PM chốt qua đêm, Duy xem lại.)* Làm theo `syllabus.md` mục 3. Bỏ qua #1 (đã xong) và `cay-quanh-em` (chưa mở đêm nay). Content-editor không chạy được `content-cli`; đã tự đối chiếu luật `checkSort` (`age-rules.ts`):
- mỗi giỏ và mỗi thẻ có `image`;
- mỗi thẻ có `feedback`;
- ảnh giỏ không trùng ảnh thẻ, kể cả qua chuỗi "Dùng lại hình", và không trùng `alt.en`;
- khoá ảnh gốc mà bài khác còn dùng lại (`tray_car`, `tray_stick`, `tray_marble`, `tray_rice`, `tray_cricket`, `tray_fire`, `tray_flower_bed`, `tray_water_dish`, `tray_tubes`) giữ nguyên;
- đã grep: không bài nào dùng lại một thẻ đã bỏ.

### Chủ đề #2 `sinh-vat-song-o-dau` (7/7 bài đổi, 0 bài chờ SK-080)

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | Alive (3) · Not alive (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` thành giỏ, hai nhóm `required` gộp |
| 02 | Swims (1) · Flies (1) · Walks (2) | 3 giỏ, 4 thẻ | theo luật: ba nhóm `required`; bỏ ba bẫy |
| 03 | Alive (2) · Dead (1) · Never alive (2) | 3 giỏ, 5 thẻ | lệch: nhóm `limit` thành giỏ |
| 04 | Forest (1) · Pond (2) · Sea (2) | 3 giỏ, 5 thẻ | lệch: giỏ theo nơi sống; ba bẫy thành thẻ |
| 05 | In water (2) · On land (2) | 2 giỏ, 4 thẻ | lệch: ba nhóm ngập nước gộp, nhóm `limit` thành giỏ |
| 06 | Insect (2) · Not an insect (2) | 2 giỏ, 4 thẻ | lệch: tám chân và không có chân gộp; bỏ ba bẫy |
| 07 | Helps tiny animals (3) · Harms tiny animals (2) | 2 giỏ, 5 thẻ | lệch: nhóm `limit` thành giỏ, ba nhóm cần gộp |

- **Quyết định cần Duy xem lại (PM chốt qua đêm):** ở 5/7 bài, nhóm `limit` cũ chính là ý chính hay mục tiêu của bài. Ví dụ: bài 1 "Em xếp được vật sống và vật không sống"; bài 7, ý một "Rác và lửa làm hại". Vì vậy nhóm đó **thành giỏ thật** thay vì bị bỏ. Mọi thẻ đều có giỏ, nên vẫn không có món bẫy (Quyết định 2), và luật cốt lõi giữ nguyên. Căn cứ: TEMPLATE "giữ ý chính của bài ở ranh giới giữa các giỏ". Nếu Duy muốn theo đúng chữ "nhóm `required` thành giỏ", thì bài 1, 3, 4, 5, 7 mất ý chính khỏi Chơi; khi đó content-editor đổi lại, mỗi bài khoảng 15 phút.
- Bài 2 có ba giỏ đi, bay, bơi, trùng #1/01. Lộ trình mẫu #1 (SK-081) sẽ đổi giỏ #1/01, nên chấp nhận.
- `_topic.md`: đổi "Khuôn chung › Chơi"; thêm bảng giỏ bảy bài (giữ bảng khay cũ làm lịch sử); sửa `note` của năm misconception có nhắc khay; sửa các dòng `>` ngoài khối khay còn tả kệ (bài 1, 2, 3, 6, 7).
- **Ảnh:** không cần ảnh mới. Ảnh giỏ dùng lại ảnh có sẵn. Ưu tiên ô Học khi ảnh đó không phải thẻ và chưa dùng quá ba chỗ. Có ba ảnh giỏ lấy từ chủ đề khác:
  - rừng A-ma-dôn (`noi-song-tren-trai-dat/explore_amazon`) cho giỏ "Forest" bài 4. Designer xem khung vuông: nếu sông nổi rõ thì tìm ảnh mới theo brief ở Ghi chú cho hoạ sĩ bài 4 (ảnh thật miễn phí cho phép thương mại, không AI);
  - châu chấu và cuốn chiếu (#1/07) cho bài 6.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm tăng số chỗ quá ba. Các ảnh đổi từ thẻ sang giỏ giữ nguyên số chỗ. Một số ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077:
  - bóng (bài 1, 6 chỗ);
  - lá khô (bài 3, 7 chỗ);
  - cá chép (bài 2, 4 chỗ);
  - ao làng, rừng (bài 4, 4 chỗ mỗi ảnh);
  - xương rồng (bài 5, 5 chỗ);
  - giun, dế (bài 6, 4 chỗ mỗi ảnh);
  - sen (bài 5), đống cành, rác (bài 7): 4 chỗ mỗi ảnh.

  Bảng chỗ dùng nằm ở Ghi chú cho hoạ sĩ từng bài; chốt sau khi chạy `images check`.
- **Kiểm Quiz cho ý của bẫy cũ:** cả bảy bài đã có câu hỏi, nên **không đề xuất câu mới**:
  - bài 2: q6 (bóng bay, ô tô đồ chơi);
  - bài 4: q3, q5 (sao biển, cá heo không sống ở ao);
  - bài 6: q3 (trâu là lựa chọn sai);
  - các bài còn lại: ý bẫy cũ nay là giỏ.
- **Cần kiểm:** bài 4 `feedback` thẻ ếch "Its skin must stay wet." (ếch thở một phần qua da ẩm) có dòng `[CẦN KIỂM]`.
- **Việc của tester:** `validate`, `images check`, `tts` (EN, VI cho 7 bài), `build`, `check-pack`; đếm `feedback` ≤ 8 từ EN (cả 33 thẻ là 4–8 từ). Trên iPhone 16, bài nên chơi thử là `sinh-vat-song-o-dau/02`: tiêu chí "Sai không vào giỏ" ghi kiểm lại bài này.
- **Chủ đề kế:** `chuoi-thuc-an` (4 bài). Riêng `/03` là bài xếp thứ tự, dự kiến chờ SK-080 (`arrange_board`, layout `row`). `/01`, `/02` nằm trong danh sách lấy lại ý "đủ nhóm"; `/02` ghép con với thức ăn, cần xem có hợp giỏ không.

### Chủ đề #3 `chuoi-thuc-an` (3/4 bài đổi, 1 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | Fed by people (2) · Grazes (1) · Hunts (2) | 3 giỏ, 5 thẻ | theo luật: ba nhóm `required`; bỏ hai bẫy (diều, vịt cao su). Lệch nhỏ: thẻ trâu, cú đổi thành ngựa vằn, cá sấu (thỏ → ngựa vằn và thứ tự giỏ mới theo tester 29/11, xem "Sửa theo tester 29/11") |
| 02 | Food for frogs (2) · Food for caterpillars (1) · Food for buffaloes (2) | 3 giỏ, 5 thẻ | theo luật: ba nhóm `required`; bỏ hai bẫy (nón lá, châu chấu lá dừa) |
| 03 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/row`), không vào gói từ SK-078** |
| 04 | Eats rice (3) · Eats only meat (2) | 2 giỏ, 5 thẻ | lệch: nhóm `limit` thành giỏ, ba nhóm `required` gộp; bỏ thẻ gà, vịt |

- **Bài 1 (PM chốt qua đêm, Duy xem lại):** ba ảnh giỏ lấy đúng ba ô Học (trâu gặm cỏ, cú, bàn tay rải thóc). TEMPLATE đòi con trong ảnh giỏ khác loài với mọi thẻ, nên thẻ trâu thay bằng thỏ (thỏ là con gặm cỏ ở w1, q4 của bài), thẻ cú thay bằng cá sấu (con săn mồi ở w1). Nhóm `limit` "Không phải vật sống" không phải ý của bài, nên bỏ, không thành giỏ. "Grazes" mở trước: thỏ nuôi cũng được người cho ăn, nhưng thỏ đã vào giỏ đầu trước khi giỏ "Fed by people" mở, nên không có lần từ chối nào trái với ý có lý của bé.
- **Bài 2:** đáp câu hỏi phiên trước: hợp giỏ, mỗi giỏ một con vật ăn, thẻ là thức ăn của nó (cách đọc "là thức ăn của"). Ranh giới giỏ ếch với hai giỏ kia cũng là ý chính một (ăn cây hay ăn con vật). Thứ tự ếch, sâu, trâu: lá cải vào giỏ sâu trước khi giỏ trâu mở (trâu cũng có thể ăn lá rau). Tên giỏ bỏ mạo từ ("Food for frogs"); "Food for caterpillars" hai mươi mốt ký tự, sát ngưỡng khoảng hai mươi của TEMPLATE.
- **Bài 3 (đề xuất cách làm, như ticket hỏi):** không ép thành giỏ "Start / Middle / End": ba ảnh ô Học đều là thẻ (lúa, chuột, cú), và "giữa chuỗi" chỉ có nghĩa trong một chuỗi cụ thể. Đề xuất cho bảng lộ trình SK-081 (PM ghi, content-editor không sửa SK-081): `arrange_board/row`, ba ô, thẻ lúa, chuột, cú; cỏ, châu chấu làm thẻ thừa nếu SK-080 cho kho có thẻ thừa; bỏ hai món bẫy (chuột đồ chơi, tượng cú gỗ) khi soạn lại. Dòng `>` ở mục Chơi và Ghi chú cho dev đã ghi "Chờ SK-080 (arrange_board/row), không vào gói từ SK-078".
- **Bài 4 (lệch luật, PM chốt qua đêm, Duy xem lại):** ba nhóm `required` (côn trùng, thú, chim) chỉ là phần ôn chủ đề số một, mọi con đều ăn lúa; chia giỏ theo chúng thì Chơi mất ý "lúa là thức ăn của nhiều con". Nhóm `limit` "Chỉ ăn thịt" là ranh giới của ý đó, nên thành giỏ thật. Giỏ lúa mở trước (chim sẻ non ăn côn trùng: chim sẻ vào giỏ lúa trước khi giỏ thịt mở).
- **SK-081 R2 (cho PM):** bài 1, 2, 4 cùng `sort_into_groups`, bài 3 `arrange_board/row`: bài 1 và 2 liền nhau cùng dạng, cả chủ đề hai dạng (dưới mức ba). Bài 2 có mục tiêu "xếp chuỗi theo thứ tự", cũng hợp `arrange_board/row`; giỏ dùng được tới khi PM lập lộ trình.
- **`_topic.md`:** đổi "Khuôn chung › Chơi"; thêm bảng giỏ (bảng khay cũ giữ, ghi "lịch sử trước 29/11"); thêm ghi chú dưới bảng "Hình dùng chung"; đánh dấu hết đúng các dòng tả kệ, bẫy, nhóm "Not alive" (Khởi động, Luật rút kinh nghiệm, An toàn, Để dành, Lệch so với sườn). `note` của bốn misconception không tả khay (chỉ `people_feed_all_animals` nói "phần Chơi", vẫn đúng với giỏ "Hunts" và "Fed by people"), không sửa. Bài 4 sửa ba dòng `>` ngoài khối khay (ô "Food for many" hai dòng, q5 một dòng).
- **Ảnh:**
  - **Một ảnh mới:** sâu xanh bướm cải trắng cho giỏ "Food for caterpillars" (bài 2). Ảnh sâu duy nhất của bài đã dùng bốn chỗ và có lá cải (giống thẻ lá cải). Brief ở `#### group tray_caterpillar` (ảnh thật miễn phí cho phép thương mại, không AI; lá chỉ là vệt nhỏ).
  - Còn lại dùng lại ảnh có sẵn. Ảnh giỏ không lấy từ ô Học ở hai chỗ, có dòng `>` lý do: bài 2 giỏ trâu (ô Học không có trâu; dùng trâu bên suối của q5); bài 4 giỏ "Eats rice" (ảnh bông lúa ô Học đã bốn chỗ; dùng ruộng lúa `ho-hap` w1, như bài 1 q3, bài 2 q5).
  - **Việc designer (mục ảnh `content/images/explorer/chuoi-thuc-an/`):** thêm mục giỏ `tray.tray_graze`, `tray.tray_hunt`, `tray.tray_fed`, `tray.tray_rabbit`, `tray.tray_croc` (bài 1); `tray.tray_frog`, `tray.tray_buffalo`, `tray.tray_caterpillar` (bài 2, mục cuối là ảnh mới); `tray.tray_eats_rice`, `tray.tray_meat` (bài 4). **Giữ** `tray.tray_owl` bài 1 (`reward.owl_card` và bài 3, 4 trỏ tới), `tray.tray_hat` bài 2 (bốn bài *Thời tiết và các mùa* trỏ tới). Bỏ nếu không chỗ nào trỏ tới: bài 1 `tray_kite`, `tray_rubber_duck`, `tray_buffalo`; bài 2 `tray_toy_grasshopper`; bài 4 `tray_hen`, `tray_duck`. Đã grep: không bài nào trong `content/` dùng lại (bằng brief) một thẻ đã bỏ; `tray_cabbage`, `tray_straw`, `tray_grass` (bài 2), `tray_mouse`, `tray_rice` (bài 3) còn nguyên.
  - Ảnh giỏ bài 1 "Fed by people" là bàn tay rải thóc (hai bàn tay làm chủ thể, trái luật hình 9 ra sau ảnh này). Nếu SK-077 thay ảnh ô Học đó, giỏ đổi theo.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: cú (bài 1 tám chỗ; thẻ cú cũ thành ảnh giỏ nên không tăng; bài 4 năm chỗ), cá vàng (bài 1, bốn), sâu trên lá cải, lá cải, châu chấu (bài 2, bốn mỗi ảnh), bông lúa, châu chấu (bài 4, bốn mỗi ảnh). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc `age-rules.ts`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình", và `alt.en` khác nhau); 2–3 giỏ, 5 thẻ mỗi bài; mỗi giỏ ít nhất một thẻ. `feedback` 15 thẻ: sáu tới tám từ EN, không gọi tên giỏ.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới.
  - Bài 1: ý "thứ không sống thì không ăn" không câu nào hỏi; đó là ý của *Sinh vật sống ở đâu?* bài một (đã có câu), không phải ý bài này.
  - Bài 2: ý "đồ vật không phải thức ăn" không câu nào hỏi; không là ý chính.
  - Bài 4: ý bẫy cũ (cú, cò không ăn lúa) nay là giỏ; câu q3 vẫn hỏi (lựa chọn sai cú, cò).
  - Góp ý nhỏ (không sửa): bài 1 câu q4 "Which one gets food like an owl?" (đáp án cò, DOK 2) dễ hơn một chút vì ở Chơi bé vừa bỏ thẻ cò vào giỏ có ảnh cú. Khay cũ cũng xếp cú, cò cùng nhóm, nên không mới.
- **Cần kiểm:** bài 1 `feedback` cá sấu "Look at its teeth. What does it eat?" cần ảnh thấy răng (nếu không, dòng `>` có câu thay); bài 4 ảnh giỏ "Eats only meat" là ếch (ếch trưởng thành ăn côn trùng, giun: `[CẦN KIỂM]` đã ghi).
- **Việc của tester:** `validate`, `images check`, `tts` (EN, VI bài 1, 2, 4), `build`, `check-pack`. Bài 3 vẫn là `build_tray`: `validate` báo `play_legacy_tray`, đúng (chờ SK-080). Trên iPhone 16, bài nên chơi thử là `chuoi-thuc-an/01` (ba giỏ, đủ ba lần từ chối có `feedback`).
- **Chủ đề kế:** `noi-song-tren-trai-dat` (#4, 8 bài). Dừng ở đây vì ngữ cảnh đã nặng; phiên sau mở. Nhắc: SK-070 lô 0 có bảng hệ quả dựa vào khay cũ của #4 (chim cánh cụt bài 1, gấu trắng bài 2, cá voi bài 2, vượn và hồng hoàng bài 3, cò bài 4, cá hề bài 5); mục Phụ thuộc còn dòng `>` tả khay ở `noi-song-tren-trai-dat/05`, `/08` và `note` của `animals_live_anywhere`; `/08` nằm trong danh sách lấy lại ý "đủ nhóm".

### Chủ đề #4 `noi-song-tren-trai-dat` (8/8 bài đổi, 0 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | In the Arctic (3) · Not in the Arctic (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` thành giỏ (mục tiêu, ý chính ba gấu trắng / chim cánh cụt); ba nhóm giữ ấm không có ảnh giỏ khác loài |
| 02 | In the Antarctic (3) · In the Arctic (3) | 2 giỏ, 6 thẻ | lệch: ba bẫy Bắc Cực của bài 1 thành giỏ "In the Arctic" (misconception `polar_bears_in_antarctic`); bỏ thẻ Adélie (ảnh thành ảnh giỏ) |
| 03 | Up in the trees (3) · On the ground (1) | 2 giỏ, 4 thẻ | gộp "Climbs trees" và "Flies"; lệch "chia đều": ba và một (rừng mưa của bài chỉ có một con trên mặt đất, chính là ý chính ba) |
| 04 | Bird (1) · Fish (2) · Crab (1) | 3 giỏ, 4 thẻ | theo luật: ba nhóm `required`; bỏ ba bẫy và thẻ cò (ảnh cò thành ảnh giỏ "Bird") |
| 05 | Coral reef (2) · Open sea (1) · Deep sea (1) | 3 giỏ, 4 thẻ | theo luật; bỏ ba bẫy nước ngọt và thẻ cá voi (ảnh ô Học thành ảnh giỏ "Open sea") |
| 06 | Eats leaves (2) · Eats grass (2) · Eats meat (1) | 3 giỏ, 5 thẻ | theo luật; bỏ ba bẫy; giỏ lá mở trước để voi (ăn cả lá lẫn cỏ) không bị từ chối |
| 07 | In the desert (2) · In the Arctic (2) | 2 giỏ, 4 thẻ | lệch: ba nhóm `required` mỗi nhóm một con, không có con có bướu khác làm ảnh giỏ; hai bẫy Bắc Cực thành giỏ (so cáo fennec, cáo Bắc Cực như câu q5); bỏ hươu cao cổ, cá sấu, thẻ lạc đà (ảnh thành ảnh giỏ) |
| 08 | Cold (2) · Hot and dry (2) · Hot and wet (2) | 3 giỏ, 6 thẻ | theo luật; bỏ nhóm `limit` "Farm animal" dù gần ý chính ba (đã đủ ba giỏ) |

- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - bài 1, 2, 7 lệch luật "mỗi nhóm `required` một giỏ" (lý do ở bảng; dòng `>` đầu mục Chơi từng bài). Bài 2, 7 không dùng giỏ phủ định mà gọi đúng nơi của các bẫy cũ ("In the Arctic"): bé ôn bài 1, so hai nơi. Bài 1 là giỏ phủ định duy nhất ("Not in the Arctic"), vì chim cánh cụt, voọc, cá sấu không chung một nơi;
  - bài 3 lệch "chia đều" (ba và một);
  - ảnh giỏ khác loài thẻ nhưng cùng loại ở bài 2 (chim cánh cụt Adélie với chim cánh cụt hoàng đế) và bài 4 (cò với sếu, cá chép với cá rô, cua đồng với còng): tên giỏ chính là loại con vật; chỗ bé cần nghĩ không nằm ở các thẻ đó (bài 2 là ba con Bắc Cực; bài 4 là cá thòi lòi).
- **Ý SK-072 làm mất, giỏ lấy lại:** bài 3 (tầng rừng), bài 5 (`sea_same_everywhere`, ba vùng biển), bài 8 (ý chính một, ba kiểu nơi; `/08` thuộc danh sách 17 bài lấy lại ý "đủ nhóm": xong). `done` của mỗi bài nói lại ý chính hay câu sửa misconception.
- **Dòng `>` tả khay ngoài khối khay (mục Phụ thuộc):** đã sửa ở `/05` (dòng SK-070 ô Học nhắc `missing.tray_reef`; ghi chú q6 "ba nhóm ở kệ Chơi"), `/08` (Mục tiêu, Ghi chú cho hoạ sĩ), `note` của `animals_live_anywhere` và năm `note` khác có nhắc Chơi (`polar_bears_eat_penguins`, `polar_bears_in_antarctic`, `forest_animals_on_ground`, `swamps_have_no_life`, `lions_live_in_jungle`), cùng các dòng `>` ở Mục tiêu, Học, Quiz của bài 1, 2, 3, 4, 6, 7 còn nói "món bẫy", "nhóm ở kệ Chơi". Dòng "Ảnh dùng lại … (kệ Chơi)" ở Ghi chú cho hoạ sĩ để nguyên (danh sách chỗ dùng, bảng số chỗ mới ngay dưới).
- **`_topic.md`:** đổi "Khuôn chung › Chơi" (bản khay giữ, ghi lịch sử); thêm mục "Phần Chơi tám bài (giỏ)" (bảng khay cũ giữ, ghi lịch sử trước 29/11); thêm ghi chú dưới bảng "Hình dùng chung" (khoá giữ, khoá bỏ, thẻ thành ảnh giỏ, ảnh giỏ dùng lại mới); Còn mở 7, 8 hết vướng; thêm Còn mở 10 (các chỗ lệch ở trên).
- **Bảng hệ quả SK-070 lô 0 dựa vào khay #4 (rà từng dòng):** chim cánh cụt bài 1 và gấu trắng bài 2 vẫn là thẻ, bị từ chối ở giỏ đầu, `feedback` gợi `fact` ô Học: vẫn đúng. Cá voi bài 2 vẫn là thẻ (giỏ "In the Antarctic"): bé vẫn gặp ảnh cá voi ở Chơi. Vượn, hồng hoàng bài 3 vẫn là thẻ (giỏ "Up in the trees"): q4, `fact` ô Việt Nam vẫn có chỗ dựa. Cò bài 4 không còn là thẻ, là ảnh giỏ "Bird": dòng đó hết việc. Cá hề bài 5 vẫn là thẻ giỏ "Coral reef" (mở đầu), `feedback` trỏ màu sắc rực rỡ: vẫn đúng. Không dòng nào cần sửa Học, Quiz.
- **Khoá ảnh và brief (luật mới của phiên này):**
  - Mọi khoá gốc bài khác còn "Dùng lại hình `tray_x`" đều giữ là thẻ: bài 1 `tray_owl`, `tray_reindeer`, `tray_croc`; bài 2 `tray_emperor`; bài 3 `tray_gibbon`, `tray_hornbill`; bài 5 `tray_clownfish`, `tray_sea_turtle`, `tray_dolphin`; bài 7 `tray_lizard`. Không brief gốc nào phải chuyển chỗ.
  - **Một khoá bỏ mà chủ đề khác còn trỏ tới:** bài 5 `tray_carp` (thẻ cá chép; chính nó là ảnh dùng lại `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `explore_fish`). `content/discoverer/dai-duong/07-bo-bien-va-vung-trieu.md` dòng 335 trỏ "Dùng lại hình `tray_carp` ở bài `noi-song-tren-trai-dat/bien-va-dai-duong`". Không giữ được là thẻ (không giỏ vùng biển nào nhận cá chép), content-editor không sửa Discoverer. **Đề xuất PM** (một dòng ở Discoverer): đổi thành "Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`", cùng từ khoá; tới lúc đó designer giữ mục ảnh `tray.tray_carp` của bài 5 (như `tray_owl`, `tray_hat` của *Chuỗi thức ăn*).
  - Việc designer (mục ảnh `content/images/explorer/noi-song-tren-trai-dat/`): thẻ thành ảnh giỏ, cùng ảnh, cùng crop, đổi mục: bài 2 `tray.tray_adelie` → `tray.tray_in_antarctic`; bài 3 `tray.tray_sloth` → `tray.tray_up`; bài 4 `tray.tray_egret` → `tray.tray_bird`; bài 5 `tray.tray_whale` → `tray.tray_open`; bài 7 `tray.tray_camel` → `tray.tray_in_desert`. Thêm mục giỏ dùng lại ảnh có sẵn: bài 1 `tray_in_arctic`, `tray_not_arctic`; bài 2 `tray_in_arctic`; bài 3 `tray_ground`; bài 4 `tray_fish`, `tray_crab`; bài 5 `tray_reef`, `tray_deep`; bài 6 `tray_leaves`, `tray_grass`, `tray_meat`; bài 7 `tray_in_arctic`; bài 8 `tray_cold`, `tray_hot_dry`, `tray_hot_wet`. Bỏ nếu không chỗ nào trỏ tới: bài 1 `tray_walrus`, `tray_fox`; bài 3 `tray_owl`, `tray_fox`, `tray_emperor`; bài 4 `tray_dolphin`, `tray_hornbill`, `tray_emperor`; bài 5 `tray_frog`, `tray_croc`; bài 6 `tray_sloth`, `tray_buffalo`, `tray_bear`; bài 7 `tray_giraffe`, `tray_croc`; bài 8 `tray_buffalo`, `tray_hen`. Đã grep cả `content/`: không bài nào dùng lại các khoá bỏ này (trừ `tray_carp` ở trên).
- **Ảnh:** không cần ảnh mới. Ảnh giỏ không lấy ô Học ở nhiều chỗ, mỗi chỗ có dòng `>` lý do (ô Học đã ba chỗ trở lên, hoặc là thẻ): ảnh có sẵn của chủ đề, của #1, #2, và hai ảnh ô Học Discoverer cho bài 5 (`dai-duong/ran-san-ho` `explore_warm`, `dai-duong/bien-sau-toi-tam` `explore_cold`). Tránh ảnh món kệ của Discoverer (khay Discoverer sẽ đổi ở SK-079, ảnh có thể mồ côi). Một brief dự phòng: bài 3 giỏ "On the ground" dùng đống lá khô của *Sinh vật sống ở đâu?* bài sáu; nếu khung vuông trông giống vườn nhà quá, designer tìm ảnh mặt đất rừng mưa theo brief ở Ghi chú cho hoạ sĩ bài 3 (ảnh thật miễn phí cho phép thương mại, không AI).
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh đổi từ thẻ sang giỏ giữ nguyên số chỗ (bài 2, 3, 4, 5, 7). Bài 1 bớt chỗ (cáo, hải mã từ bốn xuống ba). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: gấu trắng (bài 1, sáu), hải cẩu, chim cánh cụt hoàng đế (bài 2, bốn, năm), hồng hoàng (bài 3, bốn), còng, sếu, rừng ngập mặn, đầm lầy (bài 4), cá voi, rùa biển, sứa, rạn san hô (bài 5), ngựa vằn, linh dương, hươu cao cổ (bài 6), lạc đà, cáo fennec, Xa-ha-ra (bài 7), con lười, Xa-ha-ra (bài 8). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` khác nhau; 2–3 giỏ, 4–6 thẻ mỗi bài; mỗi giỏ ít nhất một thẻ; key thẻ khác key giỏ. `feedback` 39 thẻ: năm tới tám từ EN, không gọi tên giỏ.
- **Kiểm Quiz cho ý của bẫy cũ:**
  - Bài 1 tới 7: đã có câu hỏi, không đề xuất. Bài 1: q1 (voọc, cá thòi lòi), q6. Bài 2: q6, q1 (voọc, trâu). Bài 3: q1 (chim cánh cụt hoàng đế), q4 (cáo Bắc Cực, hải cẩu). Bài 4: q1 (chim cánh cụt hoàng đế, cú tuyết). Bài 5: q1 (cá chép, cá thòi lòi). Bài 6: q1 (chim cánh cụt hoàng đế, con lười), q6. Bài 7: q1 (hải mã, rùa biển); ý "hươu cao cổ, cá sấu không sống ở sa mạc" không là ý chính.
  - **Bài 8: đề xuất câu mới (PM quyết, content-editor không tự thêm).** Ý của nhóm bẫy "Farm animal" (con vật hoang dã cần nơi sống hoang dã, khác vật nuôi trong chuồng) gần ý chính ba, nay không câu nào hỏi. Gợi ý: `single_choice` DOK 1 "Which one needs a wild place to live?" · "Con nào cần nơi sống hoang dã?", ba lựa chọn cáo fennec ✓, con gà mái (`khung-long` `w3_hen`), con trâu (`khung-long` `w1_buffalo`); thay q2 hoặc q5, hoặc thành câu Khởi động của chủ đề kế tiếp có ôn bài 8.
- **Cần kiểm:** bài 2 cá voi lưng gù cũng bơi tới vùng biển phía bắc (dòng `[CẦN KIỂM]` dưới khối `### tray`; giỏ "In the Antarctic" mở trước nên không có lần từ chối sai); bài 4 con còng là một loài cua, cá thòi lòi là cá; bài 6 voi ăn cả lá lẫn cỏ (giỏ lá mở trước).
- **Việc của tester:** `validate`, `images check`, `tts` (EN, VI tám bài: `prompt`, `start`, `done`, tên giỏ, `feedback`), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `noi-song-tren-trai-dat/08` (ba giỏ, sáu thẻ, hai lần từ chối có `feedback`; cũng là bài kiểm iPad ba giỏ sáu thẻ) hoặc `/02` (gấu trắng bị từ chối ở giỏ "In the Antarctic").
- **Chủ đề kế:** `thoi-tiet-va-cac-mua` (#5, 6 bài, `syllabus.md` mục 3). Nhắc: SK-071 mục Hiện trạng ghi `/05`, `/06` có câu mở đầu không nêu nhóm; `/02`–`/05` đã sửa G1–G5 ở SK-075; khoá `tray_hat` của `chuoi-thuc-an/02` được bốn bài *Thời tiết và các mùa* trỏ tới (mục ảnh designer giữ). Dừng ở đây vì ngữ cảnh đã nặng; phiên sau mở.

### Chủ đề #5 `thoi-tiet-va-cac-mua` (4/6 bài đổi, 2 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | Sunny (2) · Rainy (2) · Cold (1) | 3 giỏ, 5 thẻ | theo luật: ba nhóm `required`; bỏ hai bẫy (gối, quả bóng) và thẻ áo khoác (ảnh thành ảnh giỏ "Cold") |
| 02 | Spring (1) · Summer (3) | 2 giỏ, 4 thẻ | lệch: giỏ theo mùa thay "Flowers / Animal / Tet food"; lệch "chia đều"; bỏ hai bẫy và thẻ hoa đào (ảnh thành ảnh giỏ "Spring") |
| 03 | Cold days (3) · Hot days (3) | 2 giỏ, 6 thẻ | lệch: ba nhóm đồ ấm gộp, nhóm `limit` "For hot days" thành giỏ; thẻ áo khoác thành ảnh giỏ |
| 04 | Dry season (2) · Rainy season (2) | 2 giỏ, 4 thẻ | lệch: giỏ theo hai mùa (mục tiêu bài) thay ba việc của đồ vật; bỏ ba bẫy đồ mùa đông |
| 05 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/cycle`), không vào gói từ SK-078** |
| 06 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/cycle`), không vào gói từ SK-078** |

- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - **Bài 2, 3, 4 lệch "mỗi nhóm `required` một giỏ".** Nhóm cũ chia đồ theo loại hay việc ("Flowers / Animal / Tet food"; "Warm clothes / Scarf / Warm bed"; "Keeps rain off / Keeps sun off / Waters plants"), nhiều nhóm một thẻ, tên giỏ gọi đúng tên thẻ (trái quy ước tên giỏ số sáu) và không có ảnh giỏ khác thẻ. Giỏ mới đặt mục tiêu hay ý chính ở ranh giới: bài 2 "Spring / Summer" (sửa `flowers_only_in_spring`: hoa phượng, hoa sen phải vào giỏ hè); bài 3 "Cold days / Hot days" (ý chính hai; nhóm `limit` cũ thành giỏ, như PM chốt); bài 4 "Dry season / Rainy season" (mục tiêu "tell rainy and dry seasons apart"). Dòng `>` đầu mục Chơi từng bài ghi lý do.
  - **Bài 2 lệch "chia đều" (một và ba).** Ảnh giỏ "Spring" là ảnh ô Học (cành đào), nên thẻ hoa đào bỏ; hai dấu hiệu xuân khác không thêm được (lộc non đã ba chỗ; hoa mai không đứng cạnh hoa đào). Nếu Duy muốn hai và ba: thêm **một ảnh mới** làm ảnh giỏ "Spring" (cây ra lộc xanh non chụp cả tán; ảnh thật miễn phí cho phép thương mại, không AI), giữ thẻ hoa đào. Content-editor chưa viết brief này vì chưa cần.
  - **Bài 5, 6 chờ SK-080 (`arrange_board/cycle`)**, không ép thành giỏ (tiêu chí Bước 2). Bài 5: bài `apply` về năm quay vòng (ý chính hai, `months_stop_after_december`); giỏ "Tet" không có ảnh giỏ hợp lệ (hai ảnh Tết đều là thẻ, hoa đào không cạnh hoa mai), giỏ "Back to school" chỉ có một ảnh và là thẻ duy nhất; ô "Tet" còn chờ PM về G5 (`_topic.md` Còn mở 8). Bài 6: bài `review` "Mùa lại về" (ý chính hai, `same_weather_all_year`), đúng ví dụ "chu kỳ mùa → `cycle`"; giỏ theo mùa sẽ gần trùng bài 1 (cùng năm thẻ). **Đề xuất cho bảng lộ trình SK-081 (PM ghi, content-editor không sửa SK-081):** bài 5 `arrange_board/cycle` ba ô trên vòng năm (Tết, nghỉ hè, khai giảng), thẻ bánh chưng, bãi biển hay xô xẻng, cặp sách; bài 6 `arrange_board/cycle` bốn ô (xuân, hè, thu, đông), thẻ hoa đào hay lộc non, hoa phượng, lá vàng, áo phao. Bỏ bẫy (bàn chải, bát cơm; gối, quả bóng) khi soạn lại. Hai khay "câu mở đầu không nêu nhóm" (`/05`, `/06`, mục Hiện trạng) hết vướng khi soạn lại.
  - **SK-081 R2 (cho PM):** bài 1 đến 4 cùng `sort_into_groups` (bốn bài liền nhau cùng dạng), bài 5, 6 cùng `arrange_board/cycle`: chủ đề hai dạng.
  - **Ảnh giỏ cùng loại với thẻ ở bài 2:** cành hoa đào (giỏ "Spring") với hoa phượng, hoa sen (thẻ giỏ "Summer"), khác loài, khác màu, khác dáng. Chỗ bé cần nghĩ chính là đây (hoa không chỉ của mùa xuân).
- **Thứ tự giỏ:** giỏ có đặc điểm dễ thấy nhất đầu, trừ một ràng buộc: **nón lá cũng dùng khi mưa** (`_topic.md` mục Lệch, bài 1 q1), nên ở bài 1 giỏ "Sunny" mở trước "Rainy", ở bài 4 giỏ "Dry season" mở trước "Rainy season": nón lá vào giỏ nắng trước khi giỏ mưa mở, không có lần từ chối nào trái với điều bé thấy ở nhà. Bài 2 "Spring" trước (thứ tự mùa; bé còn misconception chạm hoa phượng sẽ nghe `feedback`); bài 3 "Cold days" trước (ý của bài).
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi"; thêm mục "Phần Chơi (giỏ, SK-071)" (bảng khay cũ giữ, ghi "lịch sử trước 29/11"); sửa `note` của `flowers_only_in_spring` (nhắc kệ Chơi); ghi kết quả bài 5 vào Còn mở 8. Các bài: dòng `>` ngoài khối khay còn tả kệ, nhóm, bẫy đã sửa hay thêm dòng SK-071 (bài 1 Học, q1, ô "Cold"; bài 2 Mục tiêu, Khởi động, Học, q2, q4; bài 3 ô "Winter", q5; bài 4 q1, q3, q5). Dòng "Ảnh dùng lại … (kệ Chơi)" ở Ghi chú cho hoạ sĩ để nguyên; bảng số chỗ mới ngay dưới.
- **Khoá ảnh và brief (luật tester lô trước):**
  - **Khoá bỏ mà chỗ khác còn trỏ tới:** bài 1 `tray_ball` (gốc; `cay-quanh-em/cay-moc-len-tu-hat`, `cay-quanh-em/cay-can-gi-de-lon`, `lon-len/muon-lon-len-con-vat-can-gi`, bài 6 trỏ tới) và `tray_pillow` (gốc; bài 6 trỏ tới). Không giữ được là thẻ (không giỏ thời tiết nào nhận gối, bóng); không chuyển được brief gốc (chỗ đang dùng lại thuộc `cay-quanh-em`, `lon-len`, ngoài vùng lượt này; bài 6 chờ SK-080 nên cũng bỏ hai món đó khi soạn lại). Cách xử lý như `tray_carp`: **designer giữ** hai mục `tray.tray_ball`, `tray.tray_pillow` trong `content/images/explorer/thoi-tiet-va-cac-mua/thoi-tiet-hom-nay.json`; brief gốc chép nguyên văn vào dòng `>` cuối khối giỏ bài 1. **Đề xuất PM:** lô bước 2 của `cay-quanh-em` và `lon-len` (chỗ trỏ `tray_ball`) chép brief gốc đó sang chỗ dùng nếu vẫn giữ quả bóng, hoặc đổi chỗ trỏ; tới lúc đó designer không xoá hai mục ảnh. Nếu `validate`/`images check` báo brief ở các bài đó trỏ khoá không còn trong md bài 1, tester ghi lại để PM chọn.
  - Mọi khoá gốc khác còn là thẻ: `tray_scarf`, `tray_tshirt`, `tray_raincoat`, `tray_boots` (bài 1), `tray_banh_chung`, `tray_cicada` (bài 2), `tray_quilt` (bài 3), `tray_watering_can` (bài 4). Đã grep cả `content/` (`.md`): không bài nào trỏ các khoá bỏ còn lại (`tray_coat` bài 1, 2, 3, 4; `tray_peach`, `tray_scarf` bài 2; `tray_scarf`, `tray_quilt` bài 4).
  - Việc designer (mục ảnh `content/images/explorer/thoi-tiet-va-cac-mua/`): thẻ thành ảnh giỏ, cùng ảnh, cùng crop, đổi mục: bài 1 `tray.tray_coat` → `tray.tray_cold`; bài 2 `tray.tray_peach` → `tray.tray_spring`; bài 3 `tray.tray_coat` → `tray.tray_cold`. Thêm mục giỏ dùng lại ảnh có sẵn: bài 1 `tray_sunny` (`mua-mua-va-mua-kho` `explore_dry_season`), `tray_rainy` (`mua-mua-va-mua-kho` `explore_rainy_season`); bài 2 `tray_summer` (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`); bài 3 `tray_hot` (`thoi-tiet-hom-nay` `explore_sunny`); bài 4 `tray_dry` (`thoi-tiet-hom-nay` `explore_sunny`), `tray_rainy` (`thoi-tiet-hom-nay` `explore_rainy`). Bỏ nếu không chỗ nào trỏ tới: bài 2 `tray_coat`, `tray_scarf`; bài 4 `tray_coat`, `tray_scarf`, `tray_quilt`. **Giữ** bài 1 `tray_pillow`, `tray_ball` (ở trên). Bài 5, 6 không đổi mục ảnh.
- **Ảnh:** không cần ảnh mới (trừ phương án hai và ba của bài 2, nếu Duy chọn). Ảnh giỏ lấy ô Học bài mình ở ba chỗ (bài 1 "Cold", bài 2 "Spring", cả hai là thẻ cũ thành giỏ); các giỏ khác lấy ô Học bài khác cùng chủ đề (ô Học bài mình đã ba chỗ trở lên hoặc là thẻ), một giỏ lấy ảnh #1 (bãi biển, cũng là ô Học bài 5). Kiểm khung vuông: bài 1 giỏ "Rainy" (phố mưa) không lộ người mặc áo mưa (giống thẻ áo mưa); ảnh Mặt Trời ở bài 3, 4 chỉ là ảnh giỏ, không câu nào bảo bé nhìn Mặt Trời.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba (ảnh giỏ mới mỗi ảnh một chỗ; thẻ thành giỏ giữ nguyên số chỗ). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: Mặt Trời (bài 1, năm), mưa trên nhà gỗ (bài 1, bốn), hoa đào (bài 2, bốn), cây phượng (bài 2, bảy; bài 3, bốn), đường nắng (bài 4, bốn). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` khác nhau; 2–3 giỏ, 4–6 thẻ mỗi bài; mỗi giỏ ít nhất một thẻ; key thẻ khác key giỏ. `feedback` 19 thẻ: năm tới tám từ EN, không chứa từ của nhãn giỏ đúng ở cả EN lẫn VI (kể cả "trời", "mùa", "ngày", "days", "season"); câu áo mưa, ủng không nói "dry" · "khô" để khỏi kéo bé sang giỏ nắng, giỏ khô. `messages.*`: `prompt` sáu từ, `start` sáu tới tám từ, `done` sáu tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới.
  - Bài 1: ý "đồ không giúp gì khi nắng, mưa, lạnh" (gối, bóng) không câu nào hỏi; không là ý chính.
  - Bài 2: ý bẫy cũ (áo khoác, khăn len là đồ ngày lạnh) có ở q4 (hai lựa chọn sai), q5 (lựa chọn mùa đông).
  - Bài 3: ý bẫy cũ (đồ ngày nóng) nay là giỏ "Hot days".
  - Bài 4: ý bẫy cũ (nơi ấm áp không cần đồ mùa đông) có ở w1, q1 (khăn len là lựa chọn sai), q6 (`four_seasons_everywhere`).
  - **Góp ý nhỏ (PM quyết, không sửa):** bài 4 câu q5 "Plants need watering in the dry season." (DOK 2) gần nhớ lại hơn trước, vì thẻ bình tưới cây nay vào giỏ tên "Dry season" (khay cũ để bình tưới ở nhóm "Waters plants", không gắn tên mùa). Dòng `>` dưới q5 đã ghi. Nếu PM muốn giữ DOK 2 thật: đổi q5 sang một ý suy luận khác của mùa khô, hoặc đổi thẻ bình tưới ở Chơi (nhưng giỏ khô khi đó chỉ còn nón lá).
- **Việc còn treo của chủ đề, không làm lượt này (luật "không sửa Học, ý chính"):** `_topic.md` mục "Ghép ý chính" ghi bài 1 máy báo `no_shared_words` ở ý một, ý ba và "để đợt 10 SK-071 bước 2". Sửa cần đổi ý chính hay câu chính ô Học bài 1, ngoài phạm vi lượt này: **PM giao lại** (SK-074 hoặc SK-075).
- **Cần kiểm:** bài 2 thẻ bánh chưng vào giỏ "Spring" dựa vào "Tết là mùa xuân" (`[CẦN KIỂM]` như q5, `_topic.md` Còn mở 2); thẻ con ve vào giỏ "Summer" (ve kêu mùa hè, `[CẦN KIỂM]` đã có).
- **Việc của tester:** `validate` (bài 5, 6 báo `play_legacy_tray`, đúng: chờ SK-080), `images check`, `tts` (EN, VI bài 1 đến 4: `prompt`, `start`, `done`, tên giỏ, `feedback`), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `thoi-tiet-va-cac-mua/01` (ba giỏ, có lần từ chối ở giỏ đầu và giỏ hai) hoặc `/02` (từ chối hoa phượng ở giỏ "Spring": chỗ sửa misconception).
- **Chủ đề kế:** theo `syllabus.md` mục 3, bỏ qua `co-the-cua-em` (#6) và `cay-quanh-em` (#7) theo lệnh lượt này: **`lon-len` (#8, 6 bài)**. Nhắc: `/01`, `/05`, `/06` nằm trong danh sách lấy lại ý "đủ nhóm"; `/01` (vòng đời) và `/05` (vòng đời của cây) có thể hợp `arrange_board/cycle` hơn giỏ; `/06` trỏ `tray_ball` của *Thời tiết và các mùa* bài 1 (xem trên). Dừng ở đây vì ngữ cảnh đã nặng; phiên sau mở.

**Sửa theo tester 29/11** *(content-editor, nháp AI; chung một lượt với SK-079 mục "Lô giỏ pilot")*:
- **Brief trỏ khoá đã bỏ (phần Explorer, mười hai dòng):** `tray_forest` → `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (`noi-song-tren-trai-dat/01`, `/02`, `/03`; `sinh-vat-song-o-dau/04` bốn dòng, `/06`); `tray_rainbow` → `q1_rainbow` ở bài `co-the-cua-em/nhin-ngui-va-nghe` (nơi giữ brief đầy đủ; `co-the-cua-em/04`, `/05` món kệ, `bau-troi-ngay-va-dem/06`). Không đổi ảnh, không đổi chữ câu hỏi. `tray_carp`: Discoverer `dai-duong/07` nay trỏ `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` (đề xuất ở trên đã làm); designer **bỏ được** mục `tray.tray_carp` của `noi-song-tren-trai-dat/bien-va-dai-duong` nếu `images check` không còn chỗ trỏ.
- **`sinh-vat-song-o-dau/04`:** `done` mới tám từ "Great! Each habitat gives animals what they need." · "Tuyệt! Mỗi nơi sống cho con vật đủ thứ chúng cần."; `feedback` sao biển mới "Look at the rock it holds on to." · "Em nhìn tảng đá mà nó đang bám vào nhé." (câu VI cũ có chữ "sao biển", nghe như tên giỏ "Biển").
- **`chuoi-thuc-an/01` (PM chốt qua đêm, Duy xem lại):** thứ tự giỏ mới "Fed by people" · "Grazes" · "Hunts". Giỏ người cho ăn mở đầu thì thẻ thỏ (thỏ nuôi cũng được người cho ăn) sẽ bị từ chối dù bé nghĩ có lý, nên **thẻ thỏ đổi thành ngựa vằn** (`tray_zebra`, dùng lại ảnh `noi-song-tren-trai-dat/dong-co-xavan`); câu cũ "nibble" · "gặm" (lộ "Gặm cỏ") bỏ theo; `feedback` ngựa vằn "Look around it. Is anyone bringing it food?" · "Em nhìn quanh nó. Có ai mang thức ăn tới cho nó không?". Designer: thêm `tray.tray_zebra`, bỏ `tray.tray_rabbit`. Còn lại: bảng giỏ ở `chuoi-thuc-an/_topic.md` và bảng chủ đề #3 ở trên (dòng 01: "Grazes (1) · Hunts (2) · Fed by people (2)") chưa đổi theo; content-editor không sửa `_topic.md` lượt này.
- **`sinh-vat-song-o-dau/03`:** ba câu `feedback` VI không còn kết bằng "chưa?" hay chứa "đang lớn" (trùng chữ nhãn giỏ "Chưa từng sống", "Đang sống"); EN không đổi.
- **Chạy lại `tts`:** `chuoi-thuc-an/01` (nhãn "Zebra" · "Ngựa vằn", `feedback` ngựa vằn); `sinh-vat-song-o-dau/04` (`done`, `feedback` sao biển); `sinh-vat-song-o-dau/03` (ba câu VI).

### Chủ đề #8 `lon-len` (4/6 bài đổi, 2 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/cycle`), không vào gói từ SK-078** |
| 02 | Drinks milk (3) · Hatches from an egg (2) | 2 giỏ, 5 thẻ | lệch: nhóm `limit` "From an egg" thành giỏ; ba nhóm tên loài (Kitten / Calf / Piglet) gộp |
| 03 | Hatches from an egg (3) · Drinks milk (2) | 2 giỏ, 5 thẻ | lệch: nhóm `limit` "Born, not hatched" thành giỏ; ba nhóm tên loài gộp; giỏ như bài 2, đảo thứ tự |
| 04 | Looks like mum (2) · Becomes a frog (2) · Becomes a butterfly (2) | 3 giỏ, 6 thẻ | lệch: sâu, nhộng gộp; nhóm `limit` "Like mum" thành giỏ |
| 05 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/cycle`), không vào gói từ SK-078** |
| 06 | Food (2) · Water (1) · Air (1) | 3 giỏ, 4 thẻ | theo luật: ba nhóm `required`; bỏ nhóm `limit` "Toys" |

- **Ý "đủ nhóm" SK-072 làm mất (`lon-len/01`, `/05`, `/06`):** `/06` giỏ lấy lại (đủ thức ăn, nước, không khí). `/01`, `/05` chờ SK-080: mục tiêu là "name / order the life cycle", ý chính là một vòng; giỏ chặng chỉ phân loại, mất ý vòng, và mọi ảnh chặng của bài đều là thẻ (không có ảnh giỏ hợp lệ). Thêm: `/04` lấy lại ý "ếch **và** bướm" (khay cũ cho chọn ba chặng ếch, bỏ qua bướm).
- **Đề xuất cho bảng lộ trình SK-081 (PM ghi, content-editor không sửa SK-081):**
  - `/01` `arrange_board/cycle` bốn ô: chó con mới sinh, chó con chơi, chó mẹ với đàn con, chó già (ảnh ô Học `explore_born`, `explore_grow`, `explore_young`, `explore_old`), mũi tên về chó con mới sinh; gà con, gà mái, cây già làm thẻ thừa nếu có. Bỏ hai bẫy (khủng long đồ chơi, vịt cao su).
  - `/05` `arrange_board/cycle` năm ô cây đậu: hạt, cây con, hoa, quả có hạt, cây khô; hạt mít, cà chua làm thẻ thừa nếu có. Bỏ hai bẫy (bi, đá cuội). Câu q4 (`order_sequence` hạt, cây con, hoa) gần phần đầu vòng: vòng đủ năm ô thì khác q4.
  - R2: bài 2, 3, 4, 6 `sort_into_groups`, bài 1, 5 `arrange_board/cycle`: cả chủ đề hai dạng; bài 2, 3, 4 liền nhau cùng dạng (dưới mức ba của R2 nếu PM đếm bài 2–4 là ba liền: khi đó đổi `/03` sang `arrange_board/cycle` vòng gà, mục tiêu bài 3 là "order a hen's life cycle"; giỏ dùng được tới lúc đó).
- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - Bài 2, 3, 4 lệch "mỗi nhóm `required` một giỏ": nhóm cũ là tên loài hay tên chặng (gọi đúng tên thẻ, trái quy ước tên giỏ số sáu); nhóm `limit` cũ là ý chính (đẻ con / nở từ trứng; giống mẹ / đổi hình dạng) nên thành giỏ thật, như PM chốt.
  - Bài 2 và 3 cùng hai giỏ "Drinks milk / Hatches from an egg", đảo thứ tự (giữ ý cũ "bẫy ngược nhau để bé so"). Tên giỏ VI "Bú sữa" (không "Bú sữa mẹ") để `feedback` nói được "mèo mẹ", "lợn mẹ".
  - **Bài 4: ảnh giỏ là con lớn mà thẻ sẽ thành** (ếch `q4_frog` cho nòng nọc mọc chân, ếch con; bướm trên hoa `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan` `tray_butterfly` cho sâu, nhộng). Khác loài (ếch: designer ghi năm ảnh ếch khác loài 19/11; bướm giỏ phải không phải bướm cải trắng, **designer kiểm**), trông khác hẳn thẻ; bé chỉ xếp được khi biết con non đổi hình dạng, đúng ý bài. Ảnh `q4_butterfly` (bướm cải trắng) đã bốn chỗ, không dùng được.
  - Bài 3: ảnh giỏ trứng là trứng vịt `q4_egg` của câu q4 (ba ảnh ô Học hợp đều là gà, cùng loài thẻ gà con, hai ảnh đã ba chỗ), nên thẻ vịt con bỏ. Câu q4 nói sẵn "Start with the duck eggs", ảnh giỏ không lộ thứ tự. `same_as` trỏ khoá `q4_egg` nằm dưới trong file: nếu `images check` đòi khoá gốc đứng trước, báo content-editor.
  - Bài 6: ô Học "Water", "Air" đã ba chỗ, nên hai thẻ cũ (cốc nước, khăn phơi `tray_wind`) thành ảnh giỏ; thẻ mới: ao làng (`goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1`), bóng bay (`ho-hap/vi-sao-ta-phai-tho` `w1_balloon`, chép mục như *Sinh vật sống ở đâu?* bài một, hai). `[CẦN KIỂM]` bóng bay thổi là đầy không khí (bóng heli không phải không khí).
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi" (khuôn khay cũ giữ, ghi lịch sử); thêm mục "Phần Chơi (giỏ, SK-071)" (bảng khay cũ giữ, ghi "lịch sử trước 29/11"); sửa `note` của `animals_need_different_things`; dòng `tray_ball` ở bảng "Hình của chủ đề khác" ghi không còn dùng. `note` của `seeds_not_from_plants` nhắc "kệ Chơi (nhóm Quả)" bài 5: vẫn đúng tới SK-080. Các bài: dòng `>` ngoài khối khay đã sửa (bài 2 q1; bài 4 q5; bài 6 q1); bài 3 dòng SK-070 ở Học nhắc "rùa con trên cát ở kệ Chơi" vẫn đúng (rùa vẫn là thẻ).
- **Khoá ảnh và brief (luật tester):**
  - Đã grep cả `content/` (`.md`) mọi "Dùng lại hình `…` ở bài `lon-len/…`" và "Dùng lại hình `tray_…`." trong chủ đề: chỉ `tray_turtles` (bài 3; *Núi, sông và biển* bài 5, Discoverer *Đại dương* bài 6), `tray_chrysalis`, `tray_tadpole_legs` (bài 4), `tray_tomato` (bài 5) được trỏ tới, đều còn là thẻ hay ở khay chưa đổi. `tray_wind` (bài 6, từ `air` trỏ) giữ làm **khoá giỏ**. `tray_froglet` (bài 4, phần hình ghép) giữ là thẻ. Không chuyển brief gốc nào.
  - Thẻ bỏ đều là "Dùng lại hình" (không phải gốc), không chỗ nào trỏ: bài 2 `tray_chick`, `tray_calf_milk`, `tray_calf_field`; bài 3 `tray_ducklings`; bài 4 `tray_tadpoles`, `tray_calf`; bài 6 `tray_car`, `tray_ball`, `tray_glass`.
  - Bài 6 bỏ bóng cao su: hết một chỗ `lon-len` trỏ `tray_ball` của *Thời tiết và các mùa* bài một (đề xuất PM lô #5). Còn `cay-quanh-em/01`, `/02` và `thoi-tiet-va-cac-mua/06` trỏ.
  - Bài 1 (chờ SK-080) vẫn trỏ `tray_rubber_duck` ở bài `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat` (khối đã bỏ; `reuse.py` báo, tester đợt 4 mục 9). Không sửa: món này bỏ khi soạn SK-080; designer giữ mục ảnh `tray.tray_rubber_duck` tới lúc đó. Dòng `>` đầu mục Chơi bài 1 đã ghi.
  - **Việc designer (mục ảnh `content/images/explorer/lon-len/`):** thẻ thành ảnh giỏ, cùng ảnh, cùng crop: bài 6 `tray.tray_glass` → `tray.tray_water`; `tray.tray_wind` (giữ khoá, đổi từ thẻ sang giỏ). Thêm mục giỏ dùng lại ảnh có sẵn: bài 2 `tray_milk` (`explore_calf`), `tray_hatch` (`goi-ten-va-nhom-dong-vat/chim-va-bo-sat` `explore_eggs`); bài 3 `tray_hatch` (`q4_egg`), `tray_milk` (`lon-len/con-vat-de-con` `explore_calf`); bài 4 `tray_like_mum` (`explore_like`), `tray_frog` (`khung-long/khung-long-la-gi` `q4_frog`, chép mục), `tray_butterfly` (`goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan` `tray_butterfly`); bài 6 `tray_food` (`goi-ten-va-nhom-dong-vat/con-vat-an-gi` `explore_plants`). Thêm mục thẻ: bài 2 `tray_ducklings` (`lon-len/con-vat-de-trung` `explore_ducklings`); bài 4 `tray_piglets` (`lon-len/con-vat-de-con` `explore_piglets`); bài 6 `tray_pond` (`goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1`), `tray_balloon` (`ho-hap/vi-sao-ta-phai-tho` `w1_balloon`, chép mục). Bỏ nếu không chỗ nào trỏ: các thẻ bỏ ở trên. Bài 1, 5 không đổi mục ảnh.
- **Ảnh:** không cần ảnh mới. Không dùng ảnh món kệ Discoverer (trừ `w1_balloon`, ảnh câu Khởi động, không phải món kệ).
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba (bài 4 `q4_frog`: w1, giỏ, q6 = ba; phần trong hình ghép là ảnh khác, không tính). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: lợn con `explore_piglets` (bài 2, sáu), vịt con `explore_ducklings` (bài 3, năm; trước sáu), sâu `explore_plant_food` (bài 4, sáu), nòng nọc `explore_tadpoles` (bài 4, bốn; trước năm). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` khác nhau; 2–3 giỏ, 4–6 thẻ mỗi bài; mỗi giỏ ít nhất một thẻ; key thẻ khác key giỏ. `feedback` 20 thẻ: bốn tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (kể cả "drink", "mẹ" ở giỏ "Giống mẹ", "ra", "từ" ở giỏ "Nở ra từ trứng", "ăn" ở giỏ "Thức ăn"). `messages.*`: `prompt` sáu từ, `start` sáu tới bảy từ, `done` bảy tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới.
  - Bài 2, 3, 4: ý bẫy cũ nay là giỏ.
  - Bài 6: ý "con vật không cần đồ chơi" có ở q1 (ô tô đồ chơi là lựa chọn sai); không là ý chính.
  - Bài 1, 5: khay chưa đổi; khi soạn SK-080 bỏ bẫy: ý "đồ chơi không lớn" có ở bài 1 w1; ý "không phải của cây" không là ý chính bài 5.
  - **Góp ý nhỏ (PM quyết, không sửa):** bài 3 q5 (rùa con nở từ trứng, DOK 2) và bài 4 q5 (mèo con giống mẹ, DOK 2) gần nhớ lại hơn vì thẻ cùng ảnh vừa vào giỏ cùng tên; khay cũ cũng xếp như vậy, không mới. Bài 6 `done` ("Animals need food, water and air.") gần câu `correction` của q6; `balanced` cũ đã như vậy.
- **Cần kiểm:** bài 6 bóng bay đầy không khí (dòng `[CẦN KIỂM]` dưới thẻ); bài 4 loài bướm của ảnh `tray_butterfly` (#1 bài 7) không phải *Pieris rapae*.
- **Việc của tester:** `validate` (bài 1, 5 báo `play_legacy_tray`, đúng: chờ SK-080), `images check`, `tts` (EN, VI bài 2, 3, 4, 6: `prompt`, `start`, `done`, tên giỏ, `feedback`), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `lon-len/04` (ba giỏ, sáu thẻ, từ chối ở giỏ một và giỏ hai; cũng dùng được kiểm iPad) hoặc `/06`.

**Chủ đề `nui-song-va-bien` (#9): chưa làm, dừng vì ngữ cảnh đã nặng.** Ghi cho phiên sau (đã rà sơ bộ, chưa sửa file nào):
- Khay sáu bài: `/01` High land · Flat land · Water + `limit` "Made by people" (toà nhà, bể bơi); `/02` Mountains · Hills · Flat + `limit` "Made by people" (đống rơm, toà nhà); `/03` Rice fields · Villages · Rivers + `limit` highland (núi, đồi); `/04` Rivers · Lakes · Seas + `limit` "Made by people" (bể bơi, bể cá); `/05` Sandy · Rocky · Islands + `limit` inland (sông, hồ); `/06` Caves · High · Water + `limit` "Made by people" (đường hầm, bể bơi). Bài lấy lại ý "đủ nhóm": `/01`, `/02`, `/04`, `/06`.
- **Khoá gốc nằm ở khay bài 1, nhiều bài trỏ:** `tray_mountain`, `tray_hill`, `tray_sea`, `tray_building`, `tray_pool` (dòng `>` "Hình gốc của cả chủ đề" dưới mỗi thẻ bài 1). Nếu bỏ nhóm "Made by people" ở bài 1 thì `tray_building`, `tray_pool` mất khối: phải chuyển brief gốc sang một chỗ đang dùng (ví dụ lựa chọn câu q3 bài 1) và đổi mọi chỗ trỏ trong chủ đề, hoặc giữ thẻ bằng cách cho nhóm đó thành giỏ nếu là ý chính (nguyên tắc N1 "núi, sông, biển là của tự nhiên"; xem `_topic.md`). Grep cả `content/` trước khi bỏ.
- `/05` có `tray_turtles` trỏ sang `lon-len/con-vat-de-trung` (khoá vẫn còn, sau lô này).
- *(29/11, sau: bảng giỏ `chuoi-thuc-an/_topic.md` và dòng 01 bảng chủ đề #3 ở trên đã đổi theo: "Fed by people" mở đầu, thẻ ngựa vằn.)*

**Sửa `image_reuse_target_missing` 29/11** *(content-editor, nháp AI; dev chạy lúc 01:39, 25 cảnh báo; chung một lượt với SK-079 "Lượt 4")*. Không đổi ảnh, không đổi chữ bé đọc hay nghe; chỉ dòng `image.brief` và ghi chú. Theo PM phương án (2) của SK-079: khoá khay đã thay không còn được máy đếm, nên mỗi ảnh có một nơi giữ brief đầy đủ là khoá đang còn, chỗ khác trỏ về đó.

| Khoá máy báo (bài gốc) | Nơi giữ brief đầy đủ (mới) | Dòng đã sửa |
| --- | --- | --- |
| `tray_dry_leaf` (Discoverer `da-va-dat/hoa-thach-hinh-thanh-the-nao`, giỏ SK-079 đã bỏ món) | `explore_dead` ở `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song` (brief gốc lấy từ `content/.build/images`) | 9: `sinh-vat-song-o-dau/03` (ô Học thành nơi giữ; q1, q2, q3, q4, từ `dead` trỏ `explore_dead`), `/04` w1; `thoi-tiet-va-cac-mua/02` q3; Discoverer `da-va-dat/10` thẻ `q2_leaves` |
| `tray_honey` (`da-va-dat/hoa-thach-hinh-thanh-the-nao`) | `w1_honey` ở `da-va-dat/dat-gom-nhung-gi` (chỗ dùng lại duy nhất; brief viết lại theo từ khoá cũ) | 1 |
| `tray_ball` (`thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`) | `q1_ball` ở `cay-quanh-em/cay-can-gi-de-lon` (brief gốc chép từ dòng `>` của bài một) | 1 |
| `tray_rubber_duck`, `tray_stool` (`goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`) | `q1_duck`, `q1_stool` ở `co-the-cua-em/con-nguoi-cung-la-dong-vat` (brief gốc chép từ dòng `>` của bài năm) | 3: `co-the-cua-em/01` q1 hai lựa chọn (nơi giữ), `/02` w1_stool trỏ `q1_stool` |
| `tray_dark` (Discoverer `thoi-tiet-va-thien-tai/mua-mua-bao` bản cũ) | `q2_clouds` ở `thoi-tiet-va-thien-tai/nang-mua-gio-may` (hình đã vẽ) | 2: thẻ `q2_clouds` (nơi giữ), hình câu q3 trỏ `q2_clouds` |
| `<bài>/<khoá>` thiếu chủ đề trong brief ghép (`chuoi-thuc-an/02` ba hình, `/04` hai hình) | thêm chủ đề: `goi-ten-va-nhom-dong-vat/…/q4_grass`, `…/explore_insects`, `khung-long/khung-long-la-gi/q4_frog`, `ho-hap/vi-sao-ta-phai-tho/tray_sparrow`, `khung-long/khung-long-la-gi/w3_cat` | 5 dòng (9 cảnh báo, mỗi khoá một cảnh báo) |

- Tổng 25 cảnh báo, sửa cả 25 (16 dòng "bài không còn khoá" + 9 "không có bài"). Số dòng trong danh sách của dev đã dịch ở `thoi-tiet-va-cac-mua/02` (cảnh báo ghi dòng 436, brief `tray_dry_leaf` ở dòng 413).
- **Việc designer (file chọn ảnh, không đổi ảnh):** chuyển mục sang nơi giữ mới: `discoverer/da-va-dat/hoa-thach-hinh-thanh-the-nao` `tray.tray_dry_leaf` → `explorer/sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song` `explore.explore_dead` (Discoverer `da-va-dat/10` `q2_leaves` trỏ `same_as` sang đó, hoặc chép mục nếu `same_as` không sang được nhóm tuổi khác); `tray.tray_honey` → `dat-gom-nhung-gi` `w1.w1_honey`; `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` `tray.tray_ball` → `cay-quanh-em/cay-can-gi-de-lon` `q1.q1_ball`; `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat` `tray.tray_rubber_duck`, `tray.tray_stool` → `co-the-cua-em/con-nguoi-cung-la-dong-vat` `q1.q1_duck`, `q1.q1_stool`; `thoi-tiet-va-thien-tai/mua-mua-bao` `tray.tray_dark` (`own`) → `nang-mua-gio-may` `q2.q2_clouds`. Giữ mục cũ tới khi các khay chưa đổi còn trỏ (dưới đây).
- **Còn trỏ khoá cũ, máy không báo** (khay `build_tray` chưa đổi, máy không đọc ảnh của khay đã bỏ; hoặc bài lưu kho): `tray_ball` ở `cay-quanh-em/01`, `thoi-tiet-va-cac-mua/06`, `lon-len/06` (khay); `tray_rubber_duck` ở `lon-len/01` (khay); `tray_dry_leaf` ở Discoverer bài lưu kho `da-va-dat/09` w1. Khi đổi khay sang giỏ, trỏ về nơi giữ mới ở bảng trên. Không mở `lon-len` lượt này (phiên khác).
- **Chưa sửa (ngoài phạm vi file lượt này):** bảng Hình dùng chung ở `sinh-vat-song-o-dau/_topic.md` (dòng `tray_dry_leaf`), `co-the-cua-em/_topic.md` (hai dòng `tray_rubber_duck`, `tray_stool`), `da-va-dat/_topic.md` (dòng `tray_dry_leaf`) vẫn ghi nơi gốc cũ; `goi-ten-va-nhom-dong-vat/05` dòng `>` "brief gốc chép ở đây để các bài đó trỏ lại ở đợt 10" nay đã trỏ xong (phần `co-the-cua-em`). PM giao khi mở các file đó.
- **Không chạy được máy:** content-editor không có `content-cli`; nhờ tester chạy lại `validate` toàn `content/` để thấy `image_reuse_target_missing` = 0.

### Chủ đề #6 `co-the-cua-em` (6/6 bài đổi, 0 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | Hair or fur (3) · No hair or fur (2) | 2 giỏ, 5 thẻ | lệch: nhóm `limit` thành giỏ, ba nhóm Pet / Farm / People gộp; lấy lại `humans_not_animals` (thẻ con người vào cùng giỏ mèo, trâu); bỏ cá chép (giống ảnh giỏ cá vàng), thẻ chó thành ảnh giỏ |
| 02 | For holding (2) · For bending (2) · For walking (1) | 3 giỏ, 5 thẻ | theo luật: ba nhóm `required`; bỏ hai bẫy (găng tay, đôi dép) và thẻ đôi chân (giống ảnh giỏ đá bóng) |
| 03 | Outside (3) · Inside (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` "On the outside" thành giỏ (ý chính một, `body_parts_only_outside`), ba nhóm chỗ gộp; bỏ phổi |
| 04 | Hear (2) · Taste (2) · Smell (1) | 3 giỏ, 5 thẻ | theo luật; bỏ hai bẫy (cầu vồng, mây), thẻ sả thành ảnh giỏ "Smell" |
| 05 | Danger (3) · Safe (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` "Not a danger" thành giỏ (ý chính hai, `senses_not_for_safety`), ba nhóm giác quan (mỗi nhóm một thẻ) gộp; bỏ hoa nhài |
| 06 | Sweet (2) · Sour (1) · Salty (1) | 3 giỏ, 4 thẻ | theo luật; bỏ hai bẫy (bi thuỷ tinh, xà phòng), thẻ chanh thành ảnh giỏ "Sour" |

- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - Bài 1, 3, 5 lệch "mỗi nhóm `required` một giỏ": nhóm `limit` cũ là ý chính hay misconception của bài, nên thành giỏ thật (như PM chốt); ba nhóm `required` cũ (nơi nuôi; chỗ trong cơ thể; giác quan) không phải ranh giới bé cần nghĩ. Bài 3, 5 giữ "bẫy cùng chỗ, cùng giác quan" của khay cũ ở dạng giỏ: tai, mũi ở đầu như bộ não; mỗi giác quan có một thẻ nguy hiểm và một thẻ an toàn.
  - Bài 1 tên giỏ VI "Không lông, không tóc" (thay nhãn cũ sáu tiếng "Không có lông hay tóc").
  - Bài 2 tên giỏ "For holding / For bending / For walking" · "Để cầm nắm / Để co duỗi / Để đi lại" thay "Hold / Bend / Walk" (đọc như lời bảo, trái quy ước tên giỏ số ba).
  - Bài 4 nhãn thẻ bỏ chữ giác quan ("Jasmine smell" → "Jasmine", "Sour lime" → "Lime", "Sweet sugar" → "Sugar"; VI "Tiếng gà gáy" → "Gà trống gáy", "Tiếng mưa trên mái nhà" → "Mưa trên mái nhà"): nhãn cũ nói luôn giác quan, tức nói đáp án. Thứ tự "Hear, Taste, Smell": chanh có mùi, nên giỏ "Taste" phải mở trước "Smell".
  - Bài 6 hai giỏ một thẻ (chua, mặn): kệ chỉ có một món mặn; bát đường không làm ảnh giỏ "Sweet" vì giống thẻ muối hột.
  - **Ngoại lệ ảnh chủ đề cơ thể người** (TEMPLATE luật 9): bài 2 ảnh giỏ là cảnh bộ phận đang làm việc ở ô Học (đôi tay ghép tranh, hình vẽ bước lên bậc, đôi chân đá bóng), thẻ là bộ phận vẽ riêng; bài 3 ảnh giỏ "Inside" là hình cơ thể như trong suốt của ô Inside you (có bộ não, tim, dạ dày nhỏ đúng chỗ), thẻ là từng bộ phận vẽ to. Cùng loại bộ phận, không trùng ảnh; chỗ bé cần nghĩ không nằm ở việc ghép hình.
  - **Ảnh giỏ khác loại hình với kệ** (kệ thẻ vẫn một loại): bài 2 giỏ "For bending" là hình vẽ giữa hai ảnh chụp; bài 4 giỏ "Hear" là hình vẽ trống trường giữa hai ảnh chụp. Designer xem ba giỏ cạnh nhau; lệch thì bài 4 có phương án ảnh chụp trống hay chuông (dòng `>` dưới khối giỏ).
- **Ý SK-072 làm mất, giỏ lấy lại:** `/01` (`humans_not_animals`: con người phải vào cùng giỏ mèo, trâu thì giỏ mới đóng; trong danh sách 17 bài: xong), `/02` (ba việc), `/04` (ba giác quan), `/06` (ba vị). `done` mỗi bài nói lại ý chính.
- **Câu mở đầu không nêu nhóm (`/02`, mục Hiện trạng):** hết vướng; `start` mới "What job does each part do?".
- **Khoá ảnh và brief (luật tester):** đã grep cả `content/` (`.md`) mọi "Dùng lại hình `…` ở bài `co-the-cua-em/…`" và khoá khay của sáu bài.
  - Khoá gốc còn được trỏ tới, **giữ là thẻ**: `tray_elbow`, `tray_knee` (bài 2; bài 3, 5 trỏ), `tray_lime` (bài 4; `cay-quanh-em/05` trỏ), `tray_sugar` (bài 4; bài 6 trỏ), `tray_burnt`, `tray_siren` (bài 5; bài 5, 6 trỏ), `tray_green_mango` (bài 6; `cay-quanh-em/04`, `/05`, `/06`, `lon-len/05` trỏ). `q1_rainbow` (bài 5) vẫn là nơi giữ brief cầu vồng; `q1_duck`, `q1_stool` (bài 1) không đổi. Không brief gốc nào phải chuyển chỗ (trừ bó sả: brief gốc đi theo ảnh từ thẻ `tray_lemongrass` sang giỏ `tray_smell` cùng bài; không chỗ nào trỏ).
  - Thẻ bỏ, không chỗ nào trỏ: bài 1 `tray_carp`, `tray_dog`; bài 2 `tray_glove`, `tray_sandals` (hình vẽ gốc), `tray_legs`; bài 3 `tray_lungs`; bài 4 `tray_rainbow`, `tray_clouds`, `tray_lemongrass`; bài 5 `tray_jasmine`; bài 6 `tray_marbles`, `tray_soap` (ảnh gốc), `tray_lime`.
  - Ghi chú ngoài vùng: `bau-troi-ngay-va-dem/06` Ghi chú cho hoạ sĩ và `bau-troi-ngay-va-dem/_topic.md` (bảng Hình của chủ đề khác) còn nhắc `co-the-cua-em/nam-giac-quan-cua-em` `tray_rainbow` (chữ, không phải brief; brief câu q1 đã trỏ `q1_rainbow` bài năm). Sửa khi mở chủ đề đó (lượt này, phần #10).
- **Việc designer (mục ảnh `content/images/explorer/co-the-cua-em/`):** thẻ thành ảnh giỏ, cùng ảnh, cùng crop: bài 1 `tray.tray_dog` → `tray.tray_hair`; bài 4 `tray.tray_lemongrass` → `tray.tray_smell`; bài 6 `tray.tray_lime` → `tray.tray_sour`. Thêm mục giỏ dùng lại ảnh có sẵn: bài 1 `tray_no_hair` (`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `tray_goldfish`); bài 2 `tray_hold` (`nao-bo-va-giac-quan/nao-dieu-khien-co-the` `explore_think`), `tray_bend` (`explore_bend`), `tray_walk` (`nao-bo-va-giac-quan/nao-dieu-khien-co-the` `explore_move`); bài 3 `tray_outside` (`nao-bo-va-giac-quan/nao-dieu-khien-co-the` `w1_eye`), `tray_inside` (`explore_inside`); bài 4 `tray_hear` (`nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao` `explore_send`), `tray_taste` (cùng bài, `explore_taste`); bài 5 `tray_danger` (`ho-hap/giu-phoi-khoe` `explore_smoke`), `tray_safe` (`nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao` `explore_join`); bài 6 `tray_sweet` (`cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay` `q2`), `tray_salty` (`be-mat-trai-dat/cac-chau-luc-va-dai-duong` `salty`, Discoverer: chép mục nếu `same_as` không sang được nhóm tuổi khác). Bỏ nếu không chỗ nào trỏ: các thẻ bỏ ở trên.
- **Ảnh:** không cần ảnh mới. Hai ảnh giỏ lấy ngoài Explorer #6: ô Học Discoverer (`explore_send`, `explore_taste`, `explore_join`, `explore_think`, `explore_move`, `w1_eye`; không phải món kệ) và từ `salty` (Discoverer, cánh đồng muối). Ảnh mía (bài 6) là ảnh câu q2 của `cay-quanh-em/05`; phiên đang đổi `cay-quanh-em` không đổi Quiz, nhưng nếu khoá `q2` đổi thì phải đổi brief giỏ "Sweet".
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba. Ảnh ô Học thành ảnh giỏ: hai hay ba chỗ (bài 2 `explore_think`, `explore_bend`, `explore_move` hai; bài 3 `explore_inside` ba; bài 5 `explore_smoke`, `explore_join` ba). Bài 4 không dùng ảnh tai, mũi, lưỡi làm ảnh giỏ vì cả ba đã ba chỗ trở lên. Thẻ thành ảnh giỏ giữ nguyên số chỗ. Bớt chỗ: `explore_fish` bài 1 (hai xuống một), `tray_lungs` bài 3 (ba xuống hai), `w2` hoa nhài bài 5 (ba xuống hai). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: `explore_humans` (bài 1, bốn), `tray_knee` (bài 2, bốn), `q5_toe` (bài 2, sáu), `q2_brain`, `tray_heart`, `tray_stomach` (bài 3, bốn mỗi ảnh), `w1_ear`, `tray_nose`, `q1_tongue`, `w1_eye` (bài 4), `explore_bread`, `w1` gà trống (bài 5, bốn mỗi ảnh), `q1` chanh (bài 6, năm). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` khác nhau; 2–3 giỏ, 4–6 thẻ mỗi bài; mỗi giỏ ít nhất một thẻ; key thẻ khác key giỏ. `feedback` 31 thẻ: bốn tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (kể cả "có", "không" ở bài 1; "để", "đi", "lại", "co" ở bài 2; "trong", "ngoài" ở bài 3; "nghe", "nếm", "ngửi" ở bài 4). `messages.*`: `prompt` sáu tới bảy từ, `start` năm tới tám từ, `done` bảy tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới.
  - Bài 1, 3, 5: ý bẫy cũ nay là giỏ.
  - Bài 2: ý "găng tay, đôi dép không phải bộ phận cơ thể" không câu nào hỏi; không là ý chính (ý chính là bộ phận và việc của chúng).
  - Bài 4: ý "cầu vồng, mây chỉ nhìn thấy" không câu nào hỏi; không là ý chính; câu q1 hỏi bộ phận để nhìn.
  - Bài 6: ý "không phải đồ ăn thì không cho vào miệng" không câu nào hỏi; không là ý chính (ý chính là bốn vị, da, nhiều giác quan), còn ở ô "Ask first". Không đề xuất câu an toàn mới (G1: không thêm nội dung an toàn).
  - **Góp ý nhỏ (PM quyết, không sửa):** bài 1 câu q3 ("Which animal has hair or fur, like you?", đáp án thỏ, DOK 1) có lựa chọn sai cá vàng, nay là ảnh giỏ "No hair or fur": câu dễ hơn một chút, vẫn DOK 1. Bài 6 câu q4 (chuối ngọt như đường, DOK 2) gần nhớ lại vì thẻ chuối vừa vào giỏ "Sweet"; khay cũ cũng xếp chuối ở nhóm "Sweet", không mới.
- **Cần kiểm:** bài 6 xoài xanh có vị chua (`[CẦN KIỂM]` đã có); bài 6 ảnh cánh đồng muối có người làm muối ở xa (designer kiểm khung vuông). Không thêm số liệu mới.
- **Việc của tester:** `validate`, `images check`, `tts` (EN, VI sáu bài: `prompt`, `start`, `done`, tên giỏ, `feedback`; bài 4 năm nhãn thẻ mới), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `co-the-cua-em/05` (hai giỏ, sáu thẻ, ba lần từ chối có `feedback` ở giỏ đầu) hoặc `/04` (ba giỏ, từ chối ở giỏ một và giỏ hai).
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi" (khuôn khay cũ giữ, ghi lịch sử); thêm mục "Phần Chơi sáu bài (giỏ, SK-071)" (bảng khay cũ giữ, ghi "lịch sử trước 29/11"); sửa `note` của bốn misconception nhắc Chơi (`humans_not_animals`, `body_is_one_part`, `body_parts_only_outside`, `senses_not_for_safety`). Các bài: dòng `>` ngoài khối khay còn tả kệ, bẫy, nhóm đã sửa (bài 1 Mục tiêu, ô Needs, ô Mammals; bài 3 Mục tiêu, ô Học, q5; bài 4 ô Touch; bài 5 ô Keep safe; bài 6 dòng An toàn, ô Ask first, q1, q4). Dòng "Ảnh mới", "Hình dùng lại … (kệ)" ở Ghi chú cho hoạ sĩ để nguyên (lịch sử); bảng số chỗ mới ngay dưới.

**Chủ đề `bau-troi-ngay-va-dem` (#10): chưa làm, dừng vì ngữ cảnh đã nặng.** *(29/11: đã làm, xem "Chủ đề #10 `bau-troi-ngay-va-dem`" ngay dưới mục #9; `/04` chốt giỏ, không chờ SK-080.)* Ghi cho phiên sau (đã rà sơ bộ nhãn khay, chưa sửa file nào):
- `/01` Dried by the sun · Helps plants · Keeps warm + `limit` "Uses electricity" (đèn bàn, máy sấy). Ý chính là Mặt Trời cho ánh sáng, hơi ấm: xem nhóm `limit` có phải ranh giới ý chính không (giỏ "Sunshine" / "Electricity"?) hay chỉ ba giỏ việc của nắng. `tray_cat`, `tray_rice` là hình gốc của chủ đề (bài 2 trỏ `tray_cat`; `tray_rice` nhiều bài trỏ): giữ là thẻ.
- `/02` Big night eyes · Sleeps upside down · Glows in the dark + `limit` "Awake by day" (gà trống, bướm, người đi dạo). Một trong 11 khay câu mở đầu không nêu nhóm; ba nhóm mỗi nhóm một con (tên giỏ gọi đúng tên thẻ). Ý chính ngày và đêm: hướng "Awake at night" / "Awake by day" (nhóm `limit` thành giỏ).
- `/03` Morning · Evening + `limit` "Midday" (khay hai nhóm ba chỗ). Ba giỏ Morning / Midday / Evening, hoặc `arrange_board/row` (bình minh → trưa → hoàng hôn là chuỗi): cân nhắc như `chuoi-thuc-an/03`.
- `/04` Round Moon · Thin Moon + `limit` "Near us" (đèn lồng tròn, quả chuối). Bài pha Mặt Trăng: theo PM, hợp `arrange_board/cycle` hay `row` → để khay, dòng `>` "Chờ SK-080 (arrange_board/cycle), không vào gói từ SK-078" (phiên sau kiểm lại mục tiêu bài trước khi chốt).
- `/05` Stars · Moon + `limit` "Near us" (đom đóm, đèn đường, pháo hoa). Ý chính sao ở rất xa: nhóm `limit` thành giỏ ("Far up in the sky" / "Near us").
- `/06` Day sky · Night sky + `limit` "Made by people" (đèn ông sao, đèn lồng tròn; kệ hình vẽ giấy cắt). Xem ô "Near us / Far away" để chọn ranh giới. `q1` trỏ `q1_rainbow` ở `co-the-cua-em/nhin-ngui-va-nghe` (đúng); Ghi chú cho hoạ sĩ `/06` và `_topic.md` (bảng Hình của chủ đề khác, dòng `tray_rainbow`) còn ghi `co-the-cua-em/nam-giac-quan-cua-em` `tray_rainbow`: đổi thành `q1_rainbow` ở `co-the-cua-em/nhin-ngui-va-nghe`. `tray_banana` (`/04`) là ảnh gốc: grep trước khi bỏ.

### Chủ đề #9 `nui-song-va-bien` (6/6 bài đổi, 0 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | High land (2) · Flat land (1) · Water (2) | 3 giỏ, 5 thẻ | theo luật; bỏ bẫy "Made by people" (toà nhà, bể bơi); lấy lại ý "đủ nhóm" |
| 02 | Mountain (2) · Hill (1) · Flat land (1) | 3 giỏ, 4 thẻ | theo luật; bỏ bẫy (đống rơm, toà nhà); thẻ đồi cỏ thành ảnh giỏ "Hill"; lấy lại ý "đủ nhóm" |
| 03 | On a plain (3) · Up high (2) | 2 giỏ, 5 thẻ | lệch: ba nhóm `required` gộp, nhóm `limit` "Not on a plain" thành giỏ; bỏ thẻ lúa non |
| 04 | Sea (1) · River (2) · Lake (1) | 3 giỏ, 4 thẻ | theo luật; bỏ bẫy (bể bơi, bể cá); thẻ hồ lặng thành ảnh giỏ "Lake"; lấy lại ý "đủ nhóm" |
| 05 | Island (2) · Sandy beach (1) · Rocky beach (1) | 3 giỏ, 4 thẻ | theo luật; bỏ bẫy "River or lake"; thẻ đảo đá Hạ Long thành ảnh giỏ "Island"; thêm thẻ đảo nhỏ |
| 06 | Cave (2) · High land (2) · Water (2) | 3 giỏ, 6 thẻ | theo luật; bỏ bẫy (đường hầm, bể bơi); lấy lại ý "đủ nhóm" |

- **Ý "đủ nhóm" SK-072 làm mất (`/01`, `/02`, `/04`, `/06`):** cả bốn lấy lại bằng ba nhóm `required` thành ba giỏ. Thêm `/03` (ruộng, làng, sông cùng vào giỏ đồng bằng: `plain_is_one_field`) và `/05` (bãi cát tách bãi đá).
- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - **Bài 3 lệch "mỗi nhóm `required` một giỏ":** tên ba nhóm cũ gọi đúng tên thẻ, ảnh ô Học của chúng đều là thẻ; nhóm `limit` "Not on a plain" là ý chính một (đồng bằng phẳng khác đất cao) nên thành giỏ thật "Up high" · "Trên cao" (cùng dạng chỉ nơi với "On a plain"; không dùng "High land" theo tester n10 19/11).
  - **Nhóm bẫy "Made by people" (bài 1, 2, 4, 6) bỏ, không thành giỏ:** nguyên tắc N1 không là ý chính bài nào; mỗi bài đã đủ ba giỏ ý chính. N1 còn ở bài 1 q3, q5; bài 6 q5; `done` bài 6.
  - **Ảnh giỏ cùng loại với thẻ, khác cảnh** (tên giỏ là loại địa hình): bài 2 (biển mây với đỉnh núi, đồi cỏ với đồi chè), bài 4 (sông Mê Kông với sông Lô; bãi biển với biển khơi), bài 5 (đảo đá Hạ Long với đảo xanh; bãi biển vắng với bãi cát Quy Nhơn), như cò với sếu ở `noi-song-tren-trai-dat/04`. Ba ảnh giỏ dùng lại nhiều bài: biển mây `nui-va-doi/explore_cool` (bài 1, 2, 3, 6), đồng cỏ xavan `noi-song-tren-trai-dat/dong-co-xavan/explore_savanna` (bài 1, 2, 3), hồ lặng `song-va-ho/explore_lake` (bài 1, 4, 6).
  - **Bài 5 thẻ mới "Small island" · "Đảo nhỏ"** (chép mục Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `q3_island`, lựa chọn câu hỏi, không phải món kệ), để đủ bốn thẻ khi ảnh Hạ Long thành ảnh giỏ. Nhãn thẻ bài 5 "Sandy beach", "Rocky beach" trùng tên giỏ (quy ước tên giỏ số sáu); giữ, PM chọn nếu muốn đổi ("White sand" · "Cát trắng", "Round rocks" · "Đá tròn"). Bài 4 thẻ biển đã đổi nhãn "Open sea" · "Biển khơi" cho khỏi trùng giỏ "Sea".
- **Thứ tự giỏ:** giỏ dễ thấy nhất đầu, trừ ràng buộc "thẻ có thể thuộc hai giỏ thì giỏ đúng của nó mở trước": bài 1 ruộng lúa (có nước) vào "Flat land" trước khi "Water" mở; bài 3 làng, sông (cũng có ở vùng núi) vào "On a plain" trước "Up high"; bài 6 cửa hang (trong vách núi) vào "Cave" trước "High land".
- **Khoá ảnh và brief (luật grep):** đã grep cả `content/` (`.md`): không chủ đề nào khác trỏ khoá `tray_` của chủ đề này.
  - **Hình gốc chuyển chỗ (brief chép nguyên văn):** `tray_building` (bài 1) → lựa chọn `q3_building` bài 1 (q5 bài 1 trỏ về đó); `tray_pool` (bài 1) → lựa chọn `q3_pool` bài 4; `tray_tunnel` (bài 6) → lựa chọn `q5_tunnel` bài 6. Chỗ trỏ cũ ở bài 2 (`tray_building`), bài 4, bài 6 (`tray_pool`) bỏ theo thẻ.
  - **Khoá thẻ cũ giữ làm khoá giỏ:** `tray_grass_hills` (bài 2; bài 3 và từ `hill` trỏ tới, Discoverer `sat-lo-dat-va-lu-quet` chép mục), `tray_rock_islands` (bài 5; thẻ thưởng `ha_long_bay_card` trỏ tới), `tray_highland` (bài 3, khoá nhóm bẫy cũ). Mọi khoá gốc khác (`tray_mountain`, `tray_hill`, `tray_sea`, `tray_ba_be`) còn là thẻ.
  - **Việc designer (mục ảnh `content/images/explorer/nui-song-va-bien/`):** chuyển `dat-lien-va-bien.json` `tray.tray_building` → `q3.q3_building`; `dat-lien-va-bien.json` `tray.tray_pool` → `song-va-ho.json` `q3.q3_pool`; `hang-dong.json` `tray.tray_tunnel` → `q5.q5_tunnel` (cùng ảnh, cùng crop). Thẻ thành giỏ, cùng ảnh: bài 2 `tray.tray_grass_hills`; bài 4 `tray.tray_lake` → `tray.tray_lakes`; bài 5 `tray.tray_rock_islands`. Thêm mục giỏ dùng lại ảnh có sẵn: bài 1 `tray_high` (`nui-va-doi` `explore_cool`), `tray_flat` (`noi-song-tren-trai-dat/dong-co-xavan` `explore_savanna`), `tray_water` (`song-va-ho` `explore_lake`); bài 2 `tray_mountains` (`explore_cool`), `tray_flat` (`explore_savanna`); bài 3 `tray_on_plain` (`explore_savanna`), `tray_highland` (`explore_cool`); bài 4 `tray_seas` (`goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` `q3`), `tray_rivers` (`explore_mekong`); bài 5 `tray_sandy` (như bài 4 giỏ biển), `tray_rocky` (ảnh `vocab.wave`, mục cắt vuông); bài 6 `tray_caves` (`explore_big_cave`), `tray_high`, `tray_water` (như bài 1). Thêm thẻ: bài 5 `tray_small_island` (chép mục Discoverer `q3_island`; phải khác file với `explore_island`). Bỏ nếu không chỗ nào trỏ: bài 1 `tray_building`, `tray_pool` (sau khi chuyển); bài 2 `tray_straw`, `tray_building`; bài 3 `tray_young_rice`; bài 4 `tray_pool`, `tray_fishtank`; bài 5 `tray_river`, `tray_lake`; bài 6 `tray_pool` (sau khi chuyển `tray_tunnel`).
- **Ảnh:** không cần ảnh mới. Kiểm khung vuông (designer): giỏ biển mây thấy rõ đỉnh núi; giỏ đồng cỏ xavan crop sao cho đồi xa không nổi; giỏ lòng hang (bài 6) thấy lòng hang và người bé xíu, không chỉ khối đá rủ xuống (giống thẻ nhũ đá); giỏ bãi đá (bài 5) mục cắt vuông từ ảnh thẻ từ 2:1.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba (ảnh giỏ mới một tới hai chỗ; thẻ thành giỏ giữ nguyên số chỗ). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: `q2_rice` (bài 1, 3: năm; bài 2: bốn), `tray_mountain` (bài 2, 3), `explore_fansipan`, `tray_hill` (bài 2), `explore_lake`, `explore_river` (bài 4), `explore_island`, `explore_sandy`, `explore_rocky` (bài 5), `explore_cave` (bài 6). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` giỏ khác `alt.en` mọi thẻ; 2–3 giỏ, 4–6 thẻ; mỗi giỏ ít nhất một thẻ; khoá thẻ khác khoá giỏ. `feedback` 28 thẻ: sáu tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (kể cả "đất", "nơi", "trên", "bằng", "đồng", "bãi"). `messages.*`: `prompt` sáu từ, `start` sáu tới tám từ, `done` sáu tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới (ý N1 còn ở bài 1 q3, q5; bài 6 q5; ý "hồ khác đảo" ở bài 5 q5, w1; bài 2, 4 ý bẫy không là ý chính). **Hai câu cần PM chọn (không sửa Quiz):**
  - **Bài 4 q3** ("Where can a boat carry people?", hai lựa chọn: bờ sông ✓, bể bơi) và **bài 6 q5** ("Which one did people make?", hai lựa chọn: cửa hang, đường hầm ✓): ảnh bể bơi, đường hầm trước có ở kệ Chơi, nay bé gặp lần đầu ở câu hỏi. Bài 4: đáp án là ảnh quen duy nhất cạnh một ảnh mới; bài 6: đáp án là ảnh mới duy nhất cạnh ảnh quen (`_topic.md` Quy ước hình số ba). Lựa chọn: (a) chấp nhận (bể bơi, đường hầm là vật quen ngoài đời; DOK của câu không đổi); (b) bài 6 đổi lựa chọn sai `q5_cave` sang ảnh lối vào hang khác bé chưa gặp (cần một ảnh mới, ảnh thật miễn phí cho phép thương mại, không AI), để cả hai lựa chọn cùng mới; bài 4 đổi `q3_pool` sang một ảnh mới khác mà thuyền không đi được (ví dụ một vũng nước nhỏ trên đường). Content-editor nghiêng về (a).
  - **Góp ý nhỏ (PM quyết, không sửa):** bài 4 q5 ("From up high, which one is a river?", DOK 2) gần nhớ lại hơn vì thẻ cùng ảnh vừa vào giỏ "River"; khay cũ cũng xếp như vậy, không mới.
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi" (khuôn khay giữ, ghi lịch sử); thay bảng "Phần Chơi sáu bài" bằng bảng giỏ (bảng khay cũ giữ, ghi lịch sử trước 29/11); sửa hai dòng `tray_building`, `tray_pool` ở "Hình dùng chung" (nơi giữ brief mới); sửa `note` của `land_all_flat`, `plain_is_one_field`. Các bài: dòng `>` ngoài khối khay còn tả kệ, bẫy đã thêm dòng SK-071 (bài 1 q3, q5; bài 4 q3, q5; bài 6 q5, ô Cave).
- **Việc của tester:** `validate`, `images check`, `tts` (EN, VI sáu bài: `prompt`, `start`, `done`, tên giỏ, `feedback`; bài 4 nhãn thẻ "Open sea" · "Biển khơi"; bài 5 nhãn thẻ mới "Small island" · "Đảo nhỏ"), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `nui-song-va-bien/06` (ba giỏ, sáu thẻ, từ chối ở giỏ một và giỏ hai; cũng dùng được kiểm iPad) hoặc `/01`.
- **Chủ đề kế:** `cay-quanh-em` (#7): **chưa làm, dừng vì ngữ cảnh đã nặng.** *(29/11: đã làm, xem "Chủ đề #7 `cay-quanh-em`" ngay trên mục "Kết quả ios-dev bước 2".)* Nhắc cho phiên sau: `/01`–`/05` thuộc danh sách lấy lại ý "đủ nhóm"; dòng `>` còn tả khay ở `cay-quanh-em/02` và `_topic.md`; `/01`, `/02` còn trỏ `tray_ball` (nơi giữ brief gốc nay là `q1_ball` ở `cay-quanh-em/cay-can-gi-de-lon`, giữ nguyên); mục Hiện trạng ghi `/02`, `/03`, `/04`, `/06` có câu mở đầu không nêu nhóm.

### Chủ đề #10 `bau-troi-ngay-va-dem` (5/6 bài đổi, 1 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | Dries things (1) · Helps plants grow (2) · Warms animals (1) | 3 giỏ, 4 thẻ | theo luật: ba nhóm `required` (đổi tên cho cùng dạng); bỏ bẫy "Uses electricity"; thẻ quần áo, vườn rau thành ảnh giỏ; thêm thẻ chậu cây, lúa non (ảnh có sẵn) |
| 02 | Awake by day (3) · Awake at night (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` thành giỏ (ý chính ba, `everyone_sleeps_at_night`), ba nhóm một con gộp |
| 03 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/row`), không vào gói từ SK-078** |
| 04 | Round Moon (2) · Thin Moon (2) | 2 giỏ, 4 thẻ | theo luật; bỏ bẫy "Near us"; **giỏ, không chờ SK-080** |
| 05 | Far away (3) · Near us (3) | 2 giỏ, 6 thẻ | lệch: nhóm `limit` thành giỏ (ý chính ba, `stars_are_tiny`), sao và trăng gộp |
| 06 | Night sky (2) · Day sky (2) | 2 giỏ, 4 thẻ | theo luật; bỏ bẫy "Made by people"; giỏ đêm mở trước |

- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - **Bài 2, 5 lệch "mỗi nhóm `required` một giỏ":** nhóm `limit` cũ ("Awake by day", "Near us") là ranh giới của ý chính ba và misconception, nên thành giỏ thật; nhóm `required` cũ chia theo dấu hiệu từng con (bài 2, mỗi nhóm một con) hay sao và trăng (bài 5, không có ảnh giỏ trăng khác thẻ).
  - **Bài 4 làm giỏ, không chờ SK-080** (bản rà sơ bộ ghi tạm "`cycle`", dặn kiểm lại mục tiêu): mục tiêu "I can spot full and thin Moons." là nhận hai hình dạng; bài cấm tên pha và chiều đổi hình (`_topic.md` Ranh giới, Discoverer #7 bài 4), nên bảng vòng dạy đúng điều bài tránh. Ví dụ "pha Mặt Trăng" của PM hợp Discoverer #7 bài 4 hơn bài này.
  - **Bài 3 chờ SK-080 (`arrange_board/row`)**: chuỗi sáng → trưa → chiều tối (ý chính một tới ba, `sun_stays_still`, câu q4 `order_sequence`); không có ảnh giỏ hợp lệ (ô Học là bản chụp của chính thẻ hình vẽ; ảnh hoàng hôn không được đứng cùng màn với ảnh bình minh). **Đề xuất cho bảng lộ trình SK-081 (PM ghi):** `arrange_board/row`, ba ô sáng, trưa, chiều tối (ô đầu đặt sẵn), thẻ là sáu hình vẽ kệ cũ, mỗi ô hai thẻ nếu SK-080 cho; không bẫy.
  - **Ảnh giỏ cùng vật với thẻ ở bài 4** (trăng giấy `q4_full`, `q4_thin` với bốn ảnh chụp trăng thật): tên giỏ chính là hình dạng; như cò với sếu ở `noi-song-tren-trai-dat/04`. Bài 6 ảnh giỏ là cảnh (nhà ban đêm, ban ngày của bài 2) có trăng, Mặt Trời nhỏ trong cảnh: "ảnh cảnh khi giỏ nói nơi" (TEMPLATE).
  - **Ảnh giỏ khác loại hình với kệ:** bài 4 (hai hình vẽ, kệ ảnh), bài 5 (giỏ "Far away" hình vẽ `explore_far`, giỏ "Near us" ảnh đèn lồng). Kệ vẫn một loại hình. Designer xem giỏ cạnh nhau; bài 4 có phương án hai ảnh trăng mới (dòng `>` dưới khối giỏ, brief viết khi cần).
  - **Bài 6 nền thẻ** (ngày xanh nhạt, đêm xanh than) cho bé đoán bằng màu nền; giữ vì đó là ý chính bài 2 mà bài ôn nhắc lại. Muốn khó hơn: bốn thẻ cùng nền kem (designer vẽ lại nền, content-editor sửa brief).
- **Thứ tự giỏ:** giỏ dễ thấy nhất đầu, trừ ràng buộc "thẻ có thể thuộc hai giỏ thì giỏ đúng của nó mở trước": bài 6 "Night sky" trước vì trăng cũng thấy ban ngày (`moon_only_at_night` bài 4). Bài 2 "Awake by day" trước để bé còn misconception chạm cú, dơi lúc giỏ ngày mở và nghe `feedback` dấu hiệu đêm.
- **Câu mở đầu không nêu nhóm (`/02`, mục Hiện trạng):** hết vướng; `start` "Is it awake by day or at night?".
- **Nhãn thẻ trùng tên giỏ, đã đổi** (app đọc nhãn khi nhấc thẻ): bài 2 "Walking by day" → "Walking outside" · "Đi bộ ngoài trời" (đúng chữ lựa chọn q4); bài 4 "Full Moon" → "Moon at night" · "Trăng giữa đêm", "Thin Moon" → "Moon at dusk" · "Trăng lúc chạng vạng". `alt` hai hình gốc bỏ chữ tên giỏ (SK-054): bài 2 `tray_school` "Children walking outside, from behind"; bài 4 `tray_crescent_palm` "A curve of light above dark trees". Còn một `alt` không sửa được ở đây: bài 1 thẻ chậu cây dùng `alt` gốc *Cây quanh em* "A green plant by a sunny window" (có "plant" của giỏ "Helps plants grow"); tester chạy máy quét `alt`, PM chọn.
- **Khoá ảnh và brief (luật grep, đã grep cả `content/` `.md`):**
  - **Giữ là thẻ** (chỗ khác trỏ tới): `tray_cat`, `tray_rice` (bài 1; bài 2 trỏ), `tray_firefly_item` (bài 2; bài 5 trỏ), `tray_fireworks` (bài 5; Discoverer `he-mat-troi/sao-choi-thien-thach-va-sao-bang` trỏ).
  - **Hình gốc chuyển chỗ (brief chép nguyên văn):** bài 1 `tray_lamp` → `q1_lamp` (q3 trỏ về), `tray_dryer` → `q3_dryer`; bài 4 `tray_lantern` → `q1_lantern` (q5, từ `lantern`, giỏ "Near us" bài 5 trỏ về), `tray_banana` → `q5_banana`. Chỉ trỏ trong chủ đề.
  - **Thẻ bỏ, không chỗ nào trỏ:** bài 1 `tray_clothes`, `tray_veg`; bài 6 `tray_star_lantern`, `tray_round_lantern`. Khoá nhóm cũ bỏ: bài 2 `tray_owl`, `tray_bat`, `tray_firefly`; bài 5 `tray_stars`, `tray_moon`; bài 1 `tray_power`; bài 4 `tray_near`; bài 6 `tray_made` (không có ảnh).
  - Ghi chú ngoài vùng ở mục #6 (`tray_rainbow` của `co-the-cua-em/nam-giac-quan-cua-em` còn ghi ở bài 6 Ghi chú cho hoạ sĩ và `_topic.md`): đã sửa thành `q1_rainbow` ở `co-the-cua-em/nhin-ngui-va-nghe`. Brief câu q1 bài 6 giữ nguyên.
- **Việc designer (mục ảnh `content/images/explorer/bau-troi-ngay-va-dem/`):**
  - bài 1 `mat-troi-cho-anh-sang-va-hoi-am.json`: chuyển `tray.tray_lamp` → `q1.q1_lamp`, `tray.tray_dryer` → `q3.q3_dryer`; thêm giỏ `tray_dry` (`explore_warm`), `tray_grow` (`explore_plants`), `tray_warm` (Discoverer `khung-long/khung-long-la-gi` `w3_lizard`; chép mục nếu `same_as` không sang được nhóm tuổi khác); thêm thẻ `tray_window` (`cay-quanh-em/cay-can-gi-de-lon` `explore_needs`), `tray_young_rice` (`sinh-vat-song-o-dau/noi-song-cua-cay` `tray_rice`); bỏ `tray.tray_clothes`, `tray.tray_veg`;
  - bài 2 `ngay-va-dem.json`: thêm giỏ `tray_day` (bài 1 `explore_light`), `tray_night` (`night_sky_card`); sửa `alt` `tray.tray_school`;
  - bài 4 `mat-trang-doi-hinh.json`: chuyển `tray.tray_lantern` → `q1.q1_lantern`, `tray.tray_banana` → `q5.q5_banana`; thêm giỏ `tray_round` (`q4_full`), `tray_thin` (`q4_thin`); sửa `alt` `tray.tray_crescent_palm`;
  - bài 5 `cac-vi-sao.json`: thêm giỏ `tray_far` (`explore_far`), `tray_near` (bài 4 `q1_lantern`);
  - bài 6 `tren-bau-troi-co-gi.json`: thêm giỏ `tray_night`, `tray_day` (bài 2 `explore_night`, `explore_day`); bỏ `tray.tray_star_lantern`, `tray.tray_round_lantern`;
  - bài 3: không đổi.
  - Kiểm khung vuông: thằn lằn (bài 1) thấy nắng trên đá, nếu không thì dùng cá sấu Xiêm phơi nắng `q1_reptiles` cùng bài Discoverer, báo content-editor; dơi (bài 2) chụp ban ngày hay đêm; hình nhà (bài 6) thấy cả trời.
- **Ảnh:** không cần ảnh mới.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba (thẻ thành giỏ giữ nguyên số chỗ; ảnh giỏ mới một tới ba chỗ: `explore_far` bài 5 lên đúng ba). Bớt chỗ: đèn bàn bài 1 (ba xuống hai), đèn lồng bài 4 (bốn xuống ba), chuối bài 4 (hai xuống một). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: `explore_light` (bài 1, năm), `explore_owl` (bài 2, sáu), `explore_day`, `explore_night` (bài 2, bốn mỗi hình), `explore_full` (bài 4, năm), `explore_crescent` (bài 4, sáu), `explore_starry` (bài 5, sáu), `explore_twinkle` (bài 5, năm), `explore_cloudy`, `explore_near` (bài 6, năm, sáu). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` giỏ khác `alt.en` mọi thẻ; 2–3 giỏ, 4–6 thẻ; mỗi giỏ ít nhất một thẻ; khoá thẻ khác khoá giỏ. `feedback` 24 thẻ: sáu tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (kể cả "Moon" · "trăng" ở bài 4; "sky" · "trời" ở bài 6; "mình" ở thẻ giỏ "Near us" bài 5). `messages.*`: `prompt` sáu từ, `start` sáu tới tám từ, `done` sáu tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:** không đề xuất câu mới.
  - Bài 1 (nắng khác điện): q1 (đèn bàn), q3 (đèn bàn, máy sấy tóc) là lựa chọn sai.
  - Bài 4 (đèn lồng, chuối ở gần): q1 (đèn lồng), q5 (đèn lồng, chuối).
  - Bài 6 ("do người làm ra"): không là ý chính bài 6; bài 4 q1 (`feedback` "A lantern is made by people.").
  - Bài 2, 5: ý bẫy cũ nay là giỏ.
  - **Ba câu cần PM chọn (không sửa Quiz):** ảnh bẫy cũ nay bé gặp lần đầu ở câu hỏi. Bài 1 q1 (đáp án ảnh ô Học cạnh đèn bàn mới), q3 (đáp án vườn rau là ảnh quen duy nhất, cạnh đèn bàn, máy sấy mới; cũng dễ hơn một chút vì vườn rau vừa là ảnh giỏ cây), bài 4 q5 (đáp án trăng lưỡi liềm quen, cạnh chuối mới). Lựa chọn: (a) chấp nhận (vật quen ngoài đời; DOK không đổi); (b) đổi lựa chọn sai sang ảnh đã có trong bài. Content-editor nghiêng về (a). Dòng `>` dưới từng câu đã ghi.
  - **Góp ý nhỏ (PM quyết, không sửa):** bài 4 q1 (DOK 1) và q4 (DOK 2: hai trong ba thẻ là ảnh giỏ) quen hơn trước; việc của câu không đổi.
- **Cần kiểm:** bài 1 giỏ "Warms animals" dựa vào `fact` thằn lằn phơi nắng (đã có nguồn); bài 2 dơi ngủ treo ban ngày, bay ra lúc chập tối (`[CẦN KIỂM]` đã có ở ô Night animals). Không thêm số liệu mới.
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi" (khuôn khay giữ, ghi lịch sử); thêm mục "Phần Chơi (giỏ, SK-071)" (bảng khay cũ giữ, ghi lịch sử trước 29/11); ghi chú dưới bảng "Hình dùng chung" (khoá giữ, chuyển, bỏ; ảnh giỏ); sửa dòng `tray_lantern` → `q1_lantern`, dòng cầu vồng → `q1_rainbow`, dòng `star_lantern_card` (không dùng); thêm ba hình của chủ đề khác; sửa `note` của `everyone_sleeps_at_night`; Quy ước hình số ba (ảnh giỏ khác loại hình); An toàn (pháo hoa là thẻ). Các bài: dòng `>` ngoài khối khay đã thêm dòng SK-071 (bài 1 q1, q3; bài 2 w1, Học; bài 3 Quiz; bài 4 Học, q1, q4, q5; bài 6 ô Night sky).
- **SK-081 R2 (cho PM):** bài 1, 2 và bài 4, 5, 6 cùng `sort_into_groups`, bài 3 `arrange_board/row`: chủ đề hai dạng, dưới mức ba. Khi lập lộ trình, PM xem bài 2 hay bài 6 (gần tới xa, như câu q4) có hợp dạng khác không.
- **Việc của tester:** `validate` (bài 3 báo `play_legacy_tray`, đúng: chờ SK-080), `images check`, `tts` (EN, VI bài 1, 2, 4, 5, 6: `prompt`, `start`, `done`, tên giỏ, `feedback`; nhãn thẻ mới: bài 1 "Pot by the window" · "Chậu bên cửa sổ", "Young rice" · "Lúa non"; bài 2 "Walking outside" · "Đi bộ ngoài trời"; bài 4 "Moon at night" · "Trăng giữa đêm", "Moon at dusk" · "Trăng lúc chạng vạng"), `build`, `check-pack`, máy quét `alt` SK-054. Trên iPhone 16, bài nên chơi thử là `bau-troi-ngay-va-dem/02` (hai giỏ, sáu thẻ, từ chối cú ở giỏ ngày: chỗ sửa misconception) hoặc `/01` (ba giỏ, từ chối ở giỏ một và giỏ hai).

### Chủ đề #7 `cay-quanh-em` (6/7 bài đổi, 1 bài chờ SK-080) *(content-editor 29/11, nháp AI)*

| Bài | Giỏ, theo thứ tự mở (số thẻ) | Tổng | Ghi chú |
| --- | --- | --- | --- |
| 01 | (khay cũ để nguyên) | — | **chờ SK-080 (`arrange_board/row`), không vào gói từ SK-078** |
| 02 | Healthy (2) · No water (1) · No light (1) | 3 giỏ, 4 thẻ | theo luật; bỏ nhóm `limit` Not alive (cành khô, ô tô); giá đỗ thành ảnh giỏ, thêm thẻ cây non vàng nhợt (ảnh mới) |
| 03 | Leaves (2) · Roots (1) · Trunk (1) | 3 giỏ, 4 thẻ | theo luật; bỏ nhóm `limit` Animals on trees (chim sẻ, con ve); thẻ thân cây to thành ảnh giỏ |
| 04 | Fruit (2) · Bud (1) · Flower (2) | 3 giỏ, 5 thẻ | theo luật; bỏ nhóm `limit` Not from a plant (trứng, bi); ảnh giỏ "Bud" mới (nụ sen) |
| 05 | Root (2) · Flower (2) · Seed (2) | 3 giỏ, 6 thẻ | theo luật; bỏ nhóm `limit` From animals (trứng, cá) |
| 06 | Long leaves (1) · Round leaves (2) · Tiny leaves (1) | 3 giỏ, 4 thẻ | theo luật; bỏ nhóm `limit` Not a leaf (hoa sen, xoài xanh); lá chuối, lá phượng thành ảnh giỏ; ảnh giỏ "Round leaves" mới (lá sen), thẻ lá ngô mới |
| 07 | No flowers (1) · Pink flowers (2) · Yellow flowers (1) | 3 giỏ, 4 thẻ | lệch: nhóm `limit` No flowers thành giỏ thật, mở đầu; bỏ nhóm Red (hoa phượng) và thẻ hoa mai |

- **Ý "đủ nhóm" SK-072 làm mất (`/01`–`/05`):** `/02`–`/05` lấy lại bằng ba nhóm `required` thành ba giỏ (cây thiếu nước, thiếu ánh sáng; rễ, thân, lá; nụ, hoa, quả; ăn rễ, hoa, hạt). `/01` lấy lại khi soạn SK-080 (hàng ba ô). Thêm `/06` (ba hình lá), `/07` (thêm giỏ "No flowers", hai màu).
- **Quyết định cần Duy xem lại (PM chốt qua đêm):**
  - **`/01` chờ SK-080 (`arrange_board/row`):** khay là cây lớn dần (hạt → hạt nảy mầm → cây non), đúng ví dụ PM "cây lớn lên → `row`"; giỏ chặng mất ý "lớn dần" và mọi ảnh chặng của bài là thẻ. **Đề xuất cho bảng lộ trình SK-081 (PM ghi, content-editor không sửa SK-081):** `arrange_board/row` ba ô hạt xoài → cây xoài non → cây xoài to (`explore_big_tree`): khác câu q4 (chuỗi đậu) và *Lớn lên* bài 5 (vòng đậu, `cycle`), đúng chỗ sửa `trees_not_from_seeds`; cần hai ảnh mới (hạt xoài, cây xoài non); hạt mít, cây đậu con làm thẻ thừa nếu có. Bỏ hai bẫy (bi thuỷ tinh, bóng cao su) khi soạn lại.
  - **`/04` xếp giỏ, không chờ SK-080:** nụ, hoa, quả cũng là chuỗi, nhưng chuỗi đã có ở câu q4 (cùng ba ảnh bí) và mục tiêu bài là gọi tên bộ phận. PM đổi sang chờ SK-080 (`arrange_board/row`) nếu muốn bài 1 và 4 cùng dạng. Thứ tự giỏ "Fruit · Bud · Flower" cố ý không theo chuỗi (khỏi làm sẵn câu q4); "Bud" mở trước "Flower" vì nụ là hoa còn khép (bé chạm nụ khi giỏ "Flower" mở là ý có lý). `done` đổi từ `balanced` cũ "A bud becomes a flower, then fruit." (nói sẵn đáp án q4) thành "Great! Fruit, buds and flowers grow on plants."
  - **`/07` nhóm `limit` "No flowers" thành giỏ thật, mở đầu** (ý chính một, `all_plants_have_flowers`): đặt cuối thì thẻ rêu tự vào giỏ cuối. Ba màu cũ còn hai giỏ (tối đa ba giỏ): bỏ "Red" (một thẻ, không có ảnh hoa đỏ khác loài). Bỏ thẻ hoa mai: nhãn EN "Yellow apricot blossoms" chứa đúng tên giỏ "Yellow flowers" và không bỏ được chữ "yellow". Tên giỏ VI "Hoa màu hồng" (không "Hoa hồng": trùng tên hoa).
  - **`/02` tên giỏ "Healthy" khác dạng ngữ pháp "No water", "No light"** (quy ước tên giỏ số năm): giữ để trùng nhãn ô Học "No water", "No light" (một ý một nhãn). PM đổi được "Healthy" thành "Gets everything" · "Đủ cả".
  - **`/05` thứ tự "Root · Flower · Seed":** giỏ "Root" không để cuối để thẻ cà rốt (misconception `food_not_from_plants`) không tự vào giỏ cuối. Hạt lạc bị từ chối ở giỏ "Root" là chỗ sửa ý "củ lạc", không phải ý có lý bị từ chối.
  - **Ảnh giỏ cùng loại bộ phận với thẻ, khác cây** (tên giỏ chính là bộ phận hay hình lá, như cò với sếu ở *Nơi sống trên Trái Đất* bài 4): `/03` rễ giữ bờ đất với rễ to ở gốc, thân cây to với vỏ cây; `/06` lá phượng với lá trinh nữ, lá chuối với lá ngô; `/04` nụ sen với nụ bí.
  - **Ảnh giỏ hình vẽ giữa ảnh chụp:** `/02` giỏ "No water" là chậu cây khô `q4_dry` (bộ chậu vẽ của câu q4; ô Học `explore_wilt` đã bốn chỗ). Kệ thẻ vẫn toàn ảnh chụp (như *Cơ thể của em* bài 2, 4); designer xem ba giỏ cạnh nhau.
  - **Nhãn thẻ có chữ của tên giỏ** (`/03` "Green leaves", "Big roots"; `/04` "Ten o'clock flowers", "Pumpkin bud", VI "Quả xoài xanh"; `/05` "Lotus seeds", VI "Hạt lạc"): tên gọi thường của vật hay chính từ bộ phận bé cần nghe. Giữ, như "Sandy beach" ở *Núi, sông và biển* bài 5. Thẻ cỏ `/02` đổi nhãn "Thirsty grass" · "Cỏ thiếu nước" → "Dry season grass" · "Cỏ mùa khô" (nhãn cũ chứa đúng tên giỏ "Thiếu nước").
- **Câu mở đầu không nêu nhóm (`/02`, `/03`, `/04`, `/06`, mục Hiện trạng):** hết vướng; `start` mới nói cách nghĩ ("Look at each plant's leaves and colour."; "Which part of a tree?"; "Look closely at what grows on each plant."; "Look closely at each leaf's shape.").
- **Khoá ảnh và brief (luật grep):** đã grep cả `content/` (`.md`) mọi "Dùng lại hình `…` ở bài `cay-quanh-em/…`" và mọi khoá Chơi của bảy bài.
  - Mọi thẻ bỏ đều là "Dùng lại hình", gốc ở chủ đề khác vẫn còn, không chỗ nào trỏ khoá của chủ đề này: `/02` `tray_stick`, `tray_car`; `/03` `tray_sparrow`, `tray_cicada`; `/04` `tray_eggs`, `tray_marble`; `/05` `tray_eggs`, `tray_fish`; `/06` `tray_lotus`, `tray_mango`; `/07` `tray_flame`, `tray_apricot`.
  - Khoá gốc của chủ đề vẫn là thẻ (không chuyển brief): `tray_bark` (`/03`), `tray_bud`, `tray_pumpkin_flower` (`/04`; `/05` và *Lớn lên* bài 5 trỏ), `tray_peanuts`, `tray_radish`, `tray_lotus_seeds` (`/05`), `tray_mimosa` (`/06`), `tray_seedling` (`/01` khay chờ; *Lớn lên* bài 5 trỏ). `q1_ball` (`/02`, nơi giữ brief bóng cao su) giữ nguyên.
  - **`tray_ball`:** `/01` (khay chờ SK-080) nay trỏ `q1_ball` ở `cay-quanh-em/cay-can-gi-de-lon` thay `tray_ball` của *Thời tiết và các mùa* bài một. Chỗ trỏ `tray_ball` cũ còn lại duy nhất: `thoi-tiet-va-cac-mua/06` (khay chờ SK-080).
  - **Việc designer (mục ảnh `content/images/explorer/cay-quanh-em/`):** thẻ thành ảnh giỏ, cùng ảnh, cùng crop: `/02` `tray.tray_sprouts` → `tray.tray_no_light`; `/03` `tray.tray_big_trunk` → `tray.tray_trunk`; `/06` `tray.tray_banana_leaf` → `tray.tray_long`, `tray.tray_flame` → `tray.tray_tiny`; `/07` `tray.tray_fern` → `tray.tray_no_flowers`. Thêm mục giỏ dùng lại ảnh có sẵn: `/02` `tray_healthy` (`cay-moc-len-tu-hat` `explore_big_tree`), `tray_no_water` (`q4_dry`, cắt vuông); `/03` `tray_leaves` (`la-cay-nhieu-hinh-nhieu-co` `explore_flame_leaf`), `tray_root` (Discoverer `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` `explore_roots`, **chép mục**); `/04` `tray_fruits` (`rau-qua-ta-an-la-phan-nao-cua-cay` `explore_eat_fruits`), `tray_flowers` (`goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1_lotus`); `/05` `tray_roots` (`cay-to-re-than-canh-la` `explore_roots`), `tray_flowers` (`cay-co-hoa-re-than-la-hoa` `explore_look`), `tray_seeds` (`cay-moc-len-tu-hat` `explore_seeds`); `/07` `tray_pink` (`cay-co-hoa-re-than-la-hoa` `explore_look`), `tray_yellow` (`cay-co-hoa-re-than-la-hoa` `tray_pumpkin_flower`). `/01` mục `tray.tray_ball` đổi `same_as` sang `cay-can-gi-de-lon` `q1.q1_ball`. Bỏ nếu không chỗ nào trỏ: các thẻ bỏ ở trên.
- **Ảnh mới (bốn; ảnh thật miễn phí cho phép thương mại, CC0, PD, CC BY; không AI; brief đầy đủ ở chỗ dùng):** `/02` thẻ `tray_pale` (cây non vàng nhợt mọc trong tối, loài khác đậu xanh, có đất; từ khoá "etiolated seedlings"); `/04` giỏ `tray_buds` (nụ sen hồng còn khép; "lotus bud"); `/06` giỏ `tray_round` (lá sen tròn; "lotus leaf"), thẻ `tray_corn` (cây ngô thấy lá dài, hẹp; "corn leaves"). Lý do: `/02` giá đỗ là ảnh "thiếu ánh sáng" duy nhất; `/04` nụ bí là ảnh nụ duy nhất và là thẻ gốc; `/06` ô Học lá tròn là lá bàng (cùng loài hai thẻ), lá chuối là ảnh lá dài duy nhất.
- **Luật 7 (≤ 3 chỗ):** không ảnh giỏ nào làm số chỗ vượt ba (ảnh giỏ mới một tới hai chỗ; thẻ thành giỏ giữ nguyên số chỗ). Ảnh đã quá ba chỗ từ trước, không do giỏ, chuyển SK-077: `explore_dark`, `explore_needs` (`/02`, bốn mỗi ảnh), `explore_tree_trunk` (`/03`, năm), `explore_roots` (`/03`, bốn), `explore_look` (`/04`, sáu), `tray_bud` (`/04`, bốn), `explore_eat_roots`, `explore_eat_flowers` (`/05`, sáu, năm), `explore_banana_leaf`, `explore_flame_leaf`, `explore_alive` (`/06`, năm, bốn, bảy), `explore_no_flowers`, `w1_lotus`, `explore_sunflower`, `explore_bougainvillea` (`/07`, bốn, sáu, bảy, bốn). Bảng chỗ dùng ở Ghi chú cho hoạ sĩ từng bài; chốt sau `images check`.
- **Đối chiếu `checkSort` (tự đọc, không chạy được `content-cli`):** mọi giỏ và thẻ có `image`; mọi thẻ có `feedback`; ảnh giỏ không trùng ảnh thẻ (qua chuỗi "Dùng lại hình") và `alt.en` giỏ khác `alt.en` mọi thẻ; 2–3 giỏ, 4–6 thẻ; mỗi giỏ ít nhất một thẻ; khoá thẻ khác khoá giỏ (`tray_root` / `tray_roots` ở `/03`, `tray_buds` / `tray_bud` ở `/04` là khoá cũ, khác nhau). `feedback` 27 thẻ: năm tới tám từ EN, không chứa chữ của tên giỏ đúng ở EN lẫn VI (kể cả "lá", "dài", "tròn", "li ti" ở `/06`; "thiếu", "nước", "ánh sáng", "khoẻ", "mạnh" ở `/02`; "hoa", "màu", "hồng", "vàng", "không", "có" ở `/07`; "thân", "cây" ở thẻ vỏ cây `/03`). `messages.*`: `prompt` sáu từ, `start` sáu tới tám từ, `done` sáu tới tám từ EN.
- **Kiểm Quiz cho ý của bẫy cũ:**
  - `/02` "Not alive": có ở w2 (bi thuỷ tinh, `feedback` "not alive"); không là ý chính.
  - `/03` "con vật đến chơi trên cây", `/04` "trứng, bi không phải của cây", `/06` "hoa, quả không phải lá": không câu nào hỏi; không là ý chính. Không đề xuất.
  - `/07`: ý bẫy cũ nay là giỏ. Màu đỏ (hoa phượng) còn ở q4 (lựa chọn sai).
  - **`/05`: đề xuất câu mới (PM quyết, content-editor không tự thêm).** Ý "trứng, cá có từ con vật, không từ cây" là ranh giới của ý chính một ("Vegetables and fruit come from plants", không viết "food" vì chính ý này), nay không câu nào hỏi. Gợi ý: `true_false` DOK 1 "Eggs come from plants." · "Trứng có từ cây." (Sai; hình `explore_eggs` ở `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`; `explanation_correct` "Eggs come from hens and ducks." · "Trứng có từ gà, vịt."), thay q2 hoặc làm câu Khởi động của bài sau có ôn bài 5 (bài 6 w1 đang ôn bài 5).
  - **Bài 2 câu w2 (Khởi động, PM chọn):** Chơi bài 1 không vào gói, nên bi thuỷ tinh (lựa chọn sai) nay là ảnh mới với bé trong chủ đề, cạnh đáp án quen (đậu xanh). (a) giữ (bi là đồ vật quen; content-editor nghiêng về a); (b) đổi lựa chọn sai sang ảnh đã gặp trong chủ đề. Dòng `>` đầu Khởi động bài 2 đã ghi.
  - **Góp ý nhỏ (PM quyết, không sửa):** `/02` q5 (giá đỗ lớn trong tối, DOK 2) và `/06` q5 (lá nào giống lá phượng, DOK 2) gần nhớ lại hơn vì ảnh đáp án hay ảnh để so vừa là ảnh giỏ cùng tên ("No light"; "Tiny leaves" có ảnh lá phượng, thẻ trinh nữ); khay cũ cũng xếp như vậy, không mới.
- **`_topic.md`:** thêm đoạn SK-071 ở "Khuôn chung › Chơi" (khuôn khay giữ, ghi lịch sử); thêm mục "Phần Chơi (giỏ, SK-071)" (bảng khay cũ giữ, ghi lịch sử trước 29/11); ghi chú dưới hai bảng "Hình dùng chung" (thẻ bỏ, thẻ thành giỏ, ảnh giỏ dùng lại, khoá giữ); sửa `note` của `all_leaves_look_same`, `all_plants_have_flowers`; thêm dòng `[CẦN KIỂM]` mới ở Đúng khoa học (bài 2, 4, 6); thêm Còn mở 9. Các bài: dòng `>` ngoài khối khay đã thêm dòng SK-071 (`/02` Khởi động, q5, Ghi chú cho hoạ sĩ dòng `q1_ball`; `/05` Ý chính; `/07` Mục tiêu). Dòng "Ảnh dùng lại … (món Chơi)" ở Ghi chú cho hoạ sĩ để nguyên (lịch sử); bảng số chỗ mới ngay dưới.
- **Cần kiểm:** `/02` cây non mọc trong tối thân dài, lá vàng nhợt (ảnh mới; designer ghi loài); `/04` nụ sen là hoa chưa nở, quả bí non có hạt non; `/06` lá sen gần tròn, lá ngô dài hẹp (VI miền Nam "lá bắp"). Không số liệu mới.
- **Việc của tester:** `validate` (`/01` báo `play_legacy_tray`, đúng: chờ SK-080), `images check`, `tts` (EN, VI `/02`–`/07`: `prompt`, `start`, `done`, tên giỏ, `feedback`; nhãn thẻ mới: `/02` "Dry season grass" · "Cỏ mùa khô", "Pale young plants" · "Cây non vàng nhợt"; `/06` "Corn leaves" · "Lá ngô"; tên giỏ mới `/07` "Pink flowers" · "Hoa màu hồng", "Yellow flowers" · "Hoa màu vàng"), `build`, `check-pack`. Trên iPhone 16, bài nên chơi thử là `cay-quanh-em/05` (ba giỏ, sáu thẻ, từ chối ở giỏ một và giỏ hai; cũng dùng được kiểm iPad) hoặc `/07` (từ chối hoa ở giỏ "No flowers": chỗ sửa misconception).

## Kết quả ios-dev bước 2 (29/11)

*(ios-dev, chế độ auto qua đêm; chỗ nhỏ ghi "ios-dev chốt qua đêm, Duy xem lại".)*

### 1. Đã làm
- **Engine** (`LessonEngine/SortIntoGroups.swift`, `Rules.swift`): `Rules.playMode` đọc `play_mode` (`SortPlayMode`: chỉ `one_group_at_a_time` bật chế độ mới; vắng, `free`, `all_at_once` hay giá trị lạ đều là cả giỏ cùng lúc). Nhánh `one_group_at_a_time` theo bản tham chiếu: `current_group` suy từ `placed`, lời nhắn `placed.<thẻ>`, `group_done.<giỏ>`, `held` luôn `nil`, đếm sai theo giỏ (về 0 khi mở giỏ mới), kéo vào giỏ không mở / ra ngoài = `shelf`. `held` khác `null` ở đầu vào: bỏ qua như bản tham chiếu (README "Chưa phủ, cố ý"). Harness chỉ trả `current_group` ở chế độ mới. **34/34 case** (chạy cả bằng `swiftc` ngoài simulator lẫn trên iPhone 16). Thêm `SortOneGroupAtATimeExtra` (5 test: đọc `play_mode`, kéo/chạm, `held` bị bỏ qua, `hinted` co lại khi thẻ vào giỏ).
- **Chỗ đặt khoá:** `LessonRules.load` đọc `explorer.play_mode` qua `Rules` (khoá phẳng, như dev chốt). Discoverer không có khoá → giữ `SortStep` 3 giỏ cùng lúc (SK-079 làm sau).
- **Session** (`LessonSession.swift`, `LessonSpeech.swift`): `sortOneAtATime`, `sortOpenGroup`, `sortOneBasketLine` (bong bóng: tên giỏ + `pick_group` / tên thẻ / `feedback` / `group_done` / `messages.done`), `sortPickGroupUtterance` (tên giỏ rồi `pick_group`, **gom theo ngôn ngữ**: EN tên + EN câu, rồi VI tên + VI câu, theo content-editor §1), `sortOneBasketUtterance`, `sortOpenNextBasket`, `tapOpenBasket`, `sortLitCards`. Mở màn tự đọc `messages.start` → tên giỏ 1 → `pick_group` (bỏ `prompt` ở chế độ này). Nhật ký sai playtest ghi giỏ đang mở cho lần chạm sai.
- **Màn mới `OneBasketSortStep`** (`Views/OneBasketSortStep.swift`), `LessonPlayerView` chọn màn theo `sortOneAtATime`. Theo spec designer: giỏ mở to giữa (vẽ trên tờ 190 × 300 rồi co theo trang), giỏ đủ bên trái có nắp + triện, giỏ chờ bên phải mờ 45 %, nhãn `n/N`; chạm thẻ = thả vào giỏ mở (bay vào 220 ms); sai → nhảy về phía giỏ rồi về (440 ms, kiểu A), mẩu gấp góc + ảnh mờ 900 ms, đọc `feedback`; sai 2 lần trong giỏ → mọi thẻ đúng của giỏ sáng (vàng hoè nhạt, lớp dưới, nâng 6, nhún 1 lần); giỏ đủ → nắp rơi, triện, `group_done`, chờ câu khen xong (+300, ít nhất 1,2 s) rồi chuyển giỏ 480 ms và đọc `pick_group`; giỏ cuối đọc thẳng `messages.done` (không `group_done`), ba giỏ đóng thành hàng, mũi tên `rise`. Không nút Xong, không tờ xem to. Kéo: vào giỏ mở = chạm; thả lên giỏ thu hay ra ngoài = trượt về, không lời. Chạm giỏ mở: tên giỏ, `pick_group`, tên thẻ đã vào. Reduce Motion: không bay, nhảy, nắp rơi, nhún, chuyển giỏ trượt. Bố cục `OneBasketLayout` (thuần, có unit test): số đo canvas khi đủ chỗ; trang thấp hơn thì ô kệ co 120 → 104, rồi hàng lời 122 → 108, rồi giỏ (tối thiểu 200); iPad: giỏ 240 × 360, thu 88 × 138, kệ 3 cột 150.
- **VoiceOver:** thẻ chỉ đọc tên (SK-054) + hint `lesson.play.a11y.sort_into_open`, chạm đúp = thả; giỏ mở là nút "Basket 2 of 3, open: Flies, …, has …"; giỏ thu là ảnh "Basket 1 of 3: Walks, …, done" / "…, not open yet"; chuyển giỏ dời tiêu điểm VoiceOver về giỏ mở mới.
- **Chuỗi** (`Localizable.xcstrings`, EN + VI, chép đúng chữ content-editor): `lesson.play.sort.pick_group`, `lesson.play.sort.group_done`, `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort` (thay chữ 27/11), `lesson.play.a11y.sort_into_open`, `lesson.play.a11y.basket_open_empty`, `…basket_open_with`, `…basket_done`, `…basket_waiting`.
- **Clip cũ nói sai chữ:** `UIVoiceCatalog.hash(for:language:saying:)` chỉ phát clip `ui-voice` khi `text` trong manifest trùng chữ đang in. Hai câu gợi ý đã đổi chữ nên clip 27/11 **không phát** (in chữ, im lặng) tới khi sinh clip mới.
- **Bật chế độ trong UI test:** gói `content/.build/pack` (build 28/11 22:01) chưa có `play_mode` trong manifest. Thêm cờ debug `-SKPlayMode one_group_at_a_time | all_at_once` (`LaunchOptions`, chỉ bản Debug) ghi đè `play_mode` của rules. `SK071RealLessonUITests`, `SK071SortUITests` ghim `all_at_once` (màn bước 1, SK-079 sẽ dùng lại); test mới ghim `one_group_at_a_time`. Bài thử `-SKContentFolder` đọc `content/rules.json` của bundle nên tự vào chế độ mới (có test). `PlayDrag.sortAll` và `SK047FlowUITests` chơi được cả hai màn. Không chạy `content-cli build`.

### 2. ios-dev chốt qua đêm, Duy xem lại
1. Nhắc lại `hint.again.sort`: khi giỏ mở không nhận thêm hình **10 s** và bé không chạm; một lần mỗi lượt vào màn; tắt bằng `-SKNoPlayHint` như gợi ý đầu.
2. Hai clip tên giỏ và `pick_group` phát liền nhau, **không thêm khoảng nghỉ 300 ms** (AudioKit chưa có khoảng lặng; clip TTS đã có lặng cuối).
3. Bong bóng hiện `pick_group` ngay từ đầu (như canvas trạng thái 1); `messages.start` chỉ đọc, không in.
4. Tên giỏ trong bong bóng: mảnh màu nhóm chèn đầu dòng EN (nền màu theo chữ, không bo góc vì dùng `AttributedString`); dòng VI bắt đầu bằng tên VI.
5. Linh vật không đung đưa (mỗi màn tối đa một chuyển động lặp; mũi tên `nudge` lúc xong chưa làm). Ảnh thẻ lấp kín ô như kệ bước 1, không phải ảnh 96 giữa ô.
6. Câu khen `group_done` bắt đầu cùng lúc thẻ cuối vào giỏ, không chờ nắp.

### 3. Lượt chạy một lần trên iPhone 16 (`3E0435D8-…`, 29/11 00:58–01:18)
Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/run1/test.log`.
- Unit: **536/536 pass** (ScienceKidsTests 97; SKKit 61 + 33 + 28 + 55 + 199 + 23 + 22 + 18; gồm vector `sort-into-groups` 34/34, `OneBasketSessionTests` 9 test).
- UI: 13 test, **11 pass, 2 đỏ**. Pass: `SK071RealLessonUITests` 7/7, `SK071SortUITests` 2/2 (đã ghim `all_at_once`), `SK047FlowUITests/testExplorerRecapWithAndWithoutMythCard`, `SK071OneBasketUITests/testRulesFileTurnsItOn`. Đỏ: `testOneBasketAtATime` (assert tìm phần tử tên giỏ bên trong nút bong bóng — lỗi test, nhãn nút gộp con), `testDragAndMotion` (XCUITest: giỏ mở "Not hittable" khi làm đích kéo).
- Chạy lại riêng hai test đỏ một lần (log `…/scratchpad/run2/test.log`): **`testOneBasketAtATime` pass**; **`testDragAndMotion` vẫn đỏ, cùng lỗi → dừng**, không chạy thêm.
- Sau lượt chạy lại, ảnh cho thấy trang cao quá màn (kệ lấn vùng home indicator, header bị đẩy lên): khung đo chiều cao lớn theo nội dung. Đã sửa (`.frame(minHeight: 0, …)`), build lại, **mở app bằng tay trên iPhone 16** (không chạy test): vừa một màn (`sk071b-13-fit-after-fix`); kéo con vẹt vào giỏ Biết đi bằng tay thì thẻ về kệ, đọc `feedback` (`sk071b-14-drag-wrong-by-hand`), tức kéo chạy trên máy. `testDragAndMotion` đổi sang kéo theo toạ độ, **chưa chạy lại** (đã hết lượt). Nghi nguyên nhân "Not hittable" là khung trợ năng lệch do trang tràn nói trên; tester chạy lại. **Cập nhật 29/11 (lượt ios-dev SK-084, iPhone 16, một lần):** `SK071OneBasketUITests` **3/3 pass, gồm `testDragAndMotion`** (45 s), và `SK071RealLessonUITests` 7/7 pass; log `…/scratchpad/sk084/run1/test.log`, ảnh `…/scratchpad/sk084/run1/shots/sk071b-*` (sau bản sửa bố cục). Khoá `lesson.play.sort.pick_group`, `lesson.play.sort.group_done` có đủ EN + VI trong `Localizable.xcstrings` và đã nằm trong danh sách của `UIVoiceStringsTests.everyKeyTheScreensReadHasWords` (test pass).
- Ảnh (12): `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/shots-final/` — `sk071b-01…09` (mở màn, sai, sáng, đúng, giỏ đủ, giỏ kế, giỏ cuối, xong, Quiz; chụp **trước** bản sửa bố cục), `sk071b-12` (bài thử, rules file), `sk071b-13`, `sk071b-14` (sau sửa).
- Simulator đã tắt. Máy chưa kiểm: iPhone 16e, 16 Pro Max, iPad (chỉ unit test `OneBasketLayout`), VoiceOver thật, máy thật.
- **Lượt gói thật 29/11** (gói `63dac8bca3f4`, iPhone 16 `3E0435D8-…`, một lượt gộp 06:12–07:52; log `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/run1.log`): `-SKPlayMode one_group_at_a_time` đã bỏ (manifest có `explorer.play_mode`; giữ `all_at_once` cho test màn bước 1); test mới `SK071PackPlayThroughUITests.testOneExplorerLessonPerTopicPlaysThrough` chơi trọn **10/10 chủ đề** tới mũi tên sang Quiz, chế độ từng giỏ một, đầu dò `lesson.play.completed` = true sau mũi tên: `goi-ten-va-nhom-dong-vat/02` dong-vat-co-vu · `sinh-vat-song-o-dau/02` vat-song-nao-cung-cu-dong · `chuoi-thuc-an/02` chuoi-thuc-an-la-gi · `noi-song-tren-trai-dat/02` nam-cuc · `thoi-tiet-va-cac-mua/02` mua-xuan-va-mua-he · `co-the-cua-em/02` bo-phan-ben-ngoai-co-the · `cay-quanh-em/02` cay-can-gi-de-lon · `lon-len/02` con-vat-de-con · `nui-song-va-bien/02` nui-va-doi · `bau-troi-ngay-va-dem/02` ngay-va-dem (cả 10 đều là bài 02); UI 67 pass · 0 đỏ · 12 bỏ qua (cần `SK_SHOT_DIR`/máy iPad/Reduce Motion hệ thống), unit 556/558, hai test đỏ là kỳ vọng cũ theo gói SK-078 (`PlayPackTests` chờ 8 bài giỏ, `PackVoiceTests` coi câu app `pick_first` như clip của gói), sửa rồi chạy lại riêng hai test một lần: pass; ảnh thiếu (giỏ của 9/10 bài trên, thẻ `tray_pale`, `tray_ducklings`) vẽ ô giấy giữ chỗ, không crash, nhưng thẻ Explorer thiếu ảnh không có chữ nên bé không biết là hình gì; ảnh `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/shots/pack-e01…e10-*`; simulator đã tắt.

### 4. Việc cho người khác
- **Phiên chính / dev:** chép vào `content/ui-voice/strings.json` rồi `ui-voice build` các khoá cần clip: `lesson.play.sort.pick_group`, `lesson.play.sort.group_done` (mới) và `lesson.play.hint.first.sort`, `lesson.play.hint.again.sort` (chữ mới). Chữ trong `Localizable.xcstrings` = bảng content-editor 28–29/11. Khi xong, bỏ hai danh sách tạm `rewrittenInStep2`, `awaitingClips` trong `UIVoiceStringsTests`.
- **Dev:** build lại gói (`content/.build/pack`) để manifest mang `explorer.play_mode`; khi đó app thật vào chế độ mới không cần `-SKPlayMode`.
- **Tester:** chạy lại `SK071OneBasketUITests` (cả 3) và `SK071RealLessonUITests` sau bản sửa bố cục; so `sk071b-*` với `Explorer-Play-OneBasket.dc.html` trạng thái 1–8.
- **Duy:** duyệt màn (tiêu chí "Màn một giỏ mở"), các mục ở phần 2; nghe trên máy thật.

## Tester 29/11 ngày (bước 2: engine, cờ, màn một giỏ; lô nội dung 2)

Phiên chỉ đọc; không mở simulator, không `xcodebuild`, không `content-cli build`/`tts`.

### Số đã chạy thật

| Lệnh | Kết quả |
| --- | --- |
| `sort-into-groups` vector qua **engine Swift** (biên dịch `apps/ios/.../LessonEngine/*.swift` bằng `swiftc` trên macOS, driver riêng của tester, không qua simulator) | **34/34 pass, 0 fail** |
| `node tools/check-vectors.mjs` | 9 file, **214 case**, 0 lỗi hình dạng; `sort-into-groups` 34/12 tối thiểu; tình huống bắt buộc 107/107 |
| `node tools/run-reference.mjs` | **214/214 khớp** bản tham chiếu (`sort-into-groups` 34/34) |
| `npm --prefix tools/content-cli run validate -- content` | **0 lỗi · 297 cảnh báo** (151 `md_needs_check`, 49 `play_legacy_tray`, 42 `key_point_picture`, 20 `topic_route_missing`, 19 `alt_words_en`, 6 `age_words_en`, 5 `hint_too_long`, 5 `hint_reveals_answer`) |
| `npm test` (content-cli) | **563 pass / 4 fail / 567** |

**Lỗi chặn (dev):** 4 test đỏ của content-cli, đều do `arrange_board` (SK-080) đã vào `content/rules.json › explorer.authoring.play_types` và vào enum content-schema, nhưng bảng kỳ vọng chưa sửa:
- `test/age-rules.test.ts:88` "mỗi format của content-schema có một dòng" — thừa `arrange_board`;
- `test/age-rules.test.ts:96` "cột Explorer (SK-040)";
- `test/markdown.test.ts:450` "format và type của convert.ts đúng enum của content-schema";
- `test/rules.test.ts:303` "PLAY_TYPES_BY_AGE trùng play_types của rules.json" — `actual ['sort_into_groups','arrange_board']` vs `expected ['sort_into_groups']`.

Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/npmtest.txt`.

### Engine và cờ: đạt
- Nhánh `sortOneGroupAtATime` (`apps/ios/Packages/SKKit/Sources/LessonEngine/SortIntoGroups.swift:285-345`) cho đúng cả 7 ca 028–034 và không làm hỏng 27 ca cũ: `current_group` suy từ `placed`, `held` luôn `nil`, đếm sai theo giỏ và về 0 khi mở giỏ mới, `done` thắng `group_done`.
- `SortPlayMode(rawValue:)` (`Rules.swift:48-50`) coi mọi giá trị lạ là `all_at_once` — đúng chủ ý "giá trị mới không làm hỏng app cũ". **Góp ý:** cùng hàm đó cũng nuốt lỗi gõ của cờ debug `-SKPlayMode` (`LaunchOptions.swift:75`): `-SKPlayMode one_group` im lặng chạy màn ba giỏ và test vẫn "xanh" ở màn sai. Đề xuất: cờ debug dùng `SortPlayMode(rawValue:)` của `RawRepresentable` (trả `nil`) và log cảnh báo.
- `rules.scoring(forFormat:)` giữ `playMode` khi ghi đè `maxTries` (`LessonRules.swift:31-36`) — `sortOneAtATime` đọc đúng.
- Cờ `-SKPlayMode` nằm trong `#if DEBUG` (`LaunchOptions.swift:66-86`), chỉ ghi đè `rules.scoring.playMode` (`BundledContent.swift:77-81`). Không rò ra bản Release.

### Lỗi app (không chặn, ios-dev)
Thang gợi ý và màn một giỏ: xem **SK-084 mục "Tester 29/11 ngày"** (mục 1, 2, 6, 7, 8). Riêng bước 2:
- `OneBasketFace` đổi mờ đĩa thẻ không kiểm Giảm chuyển động — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift:970` (`.animation(.easeOut(duration: 0.12), value: lidDown)`). Chỗ khác trong file đều có `reduced ? nil : …`; chỉ chỗ này không. Nhỏ (120 ms mờ), nhưng tiêu chí "Giảm chuyển động" nên sạch.
- `close(_:last:)` dự phòng `shownOpen ?? state.placed.last?.group ?? ""` (`OneBasketSortStep.swift:607`): chuỗi rỗng không khớp giỏ nào nên nắp không rơi. Thực tế không tới được, nhưng nên `guard let` để lỗi hiện ra thay vì im lặng.

### Lô nội dung 2 — kiểm bằng mắt + máy (content-editor sửa)

Đã quét **82 bài có khối `sort_into_groups`** (57 Explorer · 25 Discoverer; 99 file có chữ `sort_into_groups`, 17 file chỉ nhắc trong dòng `>`). Máy `validate` **không** kiểm các luật dưới đây (chúng là luật chữ của `content/TEMPLATE.md` dòng 678–695), nên ghi tay:

**a. Ảnh giỏ giống thẻ (TEMPLATE: "khác loài với mọi thẻ và trông không giống thẻ nào"; `sort_image_reused` chỉ bắt trùng hẳn)**
| Bài : dòng | Giỏ | Thẻ | Vì sao |
| --- | --- | --- | --- |
| `content/explorer/noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md:274` | `tray_crab` "A crab on the mud" | `tray_fiddler_crab` "A fiddler crab on the mud" | cùng loài cua, cùng nền bùn — đúng ví dụ phản diện của TEMPLATE |
| `content/explorer/cay-quanh-em/03-cay-to-re-than-canh-la.md:252` | `tray_root` "Tree roots holding soil on a bank" | `tray_roots` "Big roots at the bottom of a tree" | cùng vật (rễ cây) |
| `content/explorer/nui-song-va-bien/04-song-va-ho.md:262` | `tray_rivers` "A small boat on a brown river" | `tray_river` "A wide river with ripples" | cùng vật (sông) |
| `content/explorer/lon-len/04-con-vat-doi-hinh-dang.md:319` | `tray_frog` "A frog seen from the front" | `tray_froglet` "A young frog with a short tail" | cùng loài ếch |
| `content/explorer/noi-song-tren-trai-dat/02-nam-cuc.md:260` | `tray_in_antarctic` "A penguin at the edge of the sea" | `tray_emperor` "An emperor penguin on the ice" | cùng loài chim cánh cụt |
| `content/explorer/co-the-cua-em/02-bo-phan-ben-ngoai-co-the.md:261,292` | `tray_bend` "A child with the elbow and knee shaded" | `tray_elbow` "An elbow", `tray_knee` "A knee" | ảnh giỏ chứa đúng hai thẻ của nó |
| `content/explorer/lon-len/02-con-vat-de-con.md:309`, `03-con-vat-de-trung.md:280` | `tray_milk` "A buffalo calf drinking milk" | `tray_piglets` "Piglets drinking milk" | khác loài nhưng cùng cảnh bú sữa |
| `content/discoverer/da-va-dat/07-hoa-thach-hinh-thanh-the-nao.md:294,314` | `tray_amber_group` "Pieces of amber" | `tray_amber_insect`, `tray_amber_spider` | cùng vật (hổ phách) |
| `content/discoverer/da-va-dat/07-…md:262` | `tray_rock_group` "Many shells in a slab of rock" | `tray_ammonite` "A spiral shell in rock" | cùng vật (vỏ sò trong đá) |
| `content/discoverer/da-va-dat/10-the-nao-la-dat-tot.md:329` | `tray_roots_group` "Plant roots spreading through soil" | `tray_tree_roots` "Tree roots spreading in the soil" | gần như cùng một ảnh |
| `content/discoverer/da-va-dat/10-…md:349` | `tray_diggers_group` "A mound of soil dug up by ants" | `tray_ants` "Ants by their nest in the soil" | cùng loài kiến |
| `content/discoverer/da-va-dat/11-nuoc-tham-qua-dat-nao-nhanh-hon.md:267` | `tray_change_group` "Pale sandy soil next to a lump of clay" | `tray_sand_clay` "A pile of sandy soil and a pile of clay" | gần như cùng một ảnh |

**b. Vi phạm chính sách ảnh**
- `content/discoverer/da-va-dat/07-hoa-thach-hinh-thanh-the-nao.md` giỏ `tray_imprint_group`, alt "Hands pressing a shell into play dough": **bàn tay làm chủ thể**, TEMPLATE luật 9 cấm (ngoại lệ chỉ cho ba chủ đề cơ thể người, `da-va-dat` không thuộc).
- `content/discoverer/khung-long/02-khung-long-la-gi.md`: **kệ trộn hai kiểu hình** (TEMPLATE dòng 82) — giỏ `tray_small` brief `[ảnh]`, cả 8 thẻ brief `[tranh phục dựng]`.

**c. Tên giỏ lệch quy ước (TEMPLATE dòng 684–688)**
- EN quá 3 từ: `content/explorer/co-the-cua-em/01-…md:238` "No hair or fur"; `goi-ten-va-nhom-dong-vat/07-…md:297` "More than six legs"; `lon-len/02-…md:260` và `03-…md:231` "Hatches from an egg"; `noi-song-tren-trai-dat/01-bac-cuc.md:240` "Not in the Arctic"; `03-rung-mua-nhiet-doi.md:248` "Up in the trees".
- Quá 20 ký tự: `discoverer/khung-long/02-…md:302` VI "Không phải khủng long" (21); `explorer/chuoi-thuc-an/02-…md:236` EN "Food for caterpillars" (21); `explorer/co-the-cua-em/01-…md:238` VI "Không lông, không tóc" (21).
- Mạo từ ở đầu: `discoverer/da-va-dat/11-…md:240` EN "The one change".
- **Tên giỏ gọi tên một thẻ:** `content/explorer/nui-song-va-bien/05-bai-bien-dao-va-vinh.md:310,320` — giỏ "Sandy beach" / "Rocky beach" trùng y hệt nhãn thẻ `tray_sandy_beach` / `tray_rocky_beach`.

**d. Thứ tự giỏ Explorer ("giỏ dễ thấy nhất đứng đầu", TEMPLATE dòng 681)**
- Giỏ phủ định đứng đầu (khó thấy nhất): `content/explorer/cay-quanh-em/07-hoa-nhieu-mau-nhieu-hinh.md:258` "No flowers" trước "Pink flowers · Yellow flowers"; `content/explorer/goi-ten-va-nhom-dong-vat/05-co-the-cac-con-vat.md:240` "No legs" trước "Two legs · Four legs".
- **12/57 bài Explorer không có dòng `>` nào giải thích thứ tự giỏ** (các bài khác đều có): `cay-quanh-em/07`, `goi-ten-va-nhom-dong-vat/01`–`/07`, `noi-song-tren-trai-dat/01`, `/03`, `/07`, `sinh-vat-song-o-dau/01`. Không phải lỗi tự thân, nhưng không có căn cứ để PM duyệt thứ tự.

**e. Số thẻ mỗi giỏ (TEMPLATE: 2 giỏ → 2–3 thẻ mỗi giỏ)**
- `content/explorer/noi-song-tren-trai-dat/03-rung-mua-nhiet-doi.md`: "Up in the trees" 3 thẻ · "On the ground" **1 thẻ**.
- `content/explorer/thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he.md`: "Spring" **1 thẻ** · "Summer" 3 thẻ (và giỏ 1 chỉ một thao tác rồi đóng).

**f. `feedback` gọi tên giỏ (TEMPLATE dòng 691: "không gọi tên giỏ")**
- `content/explorer/cay-quanh-em/04-cay-co-hoa-re-than-la-hoa.md:280` thẻ `tray_mango` (giỏ "Fruit") — `feedback` "What did the flower turn into?" gọi tên giỏ khác "Flower".
Ngoài hai chỗ này (xem thêm mục Discoverer ở SK-079), không bài nào còn `feedback` chứa nguyên cụm tên giỏ của chính nó. Các chỗ chung một từ ("legs" với giỏ "Two legs", "soil" với giỏ "Red soil") là gợi ý hợp lệ, không phải lộ đáp án.

**g. Đạt**
- Số giỏ 2–3 và số thẻ 4–6 (Explorer) / 4–8 (Discoverer): **82/82 bài trong khoảng `rules.json`** (`validate` cũng 0 `sort_count`).
- `prompt`, `messages.start`, `messages.done`, `feedback` theo **câu**: chỉ 5 câu quá hạn, đúng 5 dòng mà `validate` đã báo (`age_words_en`) — tester đếm lại độc lập và ra cùng kết quả: `explorer/co-the-cua-em/04:241`, `explorer/noi-song-tren-trai-dat/04:232` và `:234`, `/05:217`, `/06:222`. Không có câu nào máy bỏ sót.
- Mọi giỏ và mọi thẻ có `image` và `feedback` (0 `sort_image_required`, 0 `sort_feedback_required`).
- `play_legacy_tray` còn **49** bài (cả hai nhóm) — đúng là phần chưa đổi, không phải hồi quy.

## content-editor 29/11 ngày

*(Nháp AI, chế độ auto, PM điều phối; Duy 29/11 sáng: theo đề xuất PM. Không commit. Không chạy `content-cli`: **chưa validate, chưa `images check`**.)*

**2. Explorer #1 bài 8 (`content/explorer/goi-ten-va-nhom-dong-vat/08-oc-bach-tuoc-va-con-vat-bien.md`): bài ráp hình lớn, từng giỏ một.**
- Ba giỏ theo thứ tự mở: "Bird" · "Chim" (ảnh vịt, cùng ảnh giỏ "Bird" bài 3), "Fish" · "Cá" (đàn cá nhỏ, bài 1 `q4_fish`, bản cắt vuông có sẵn ở `cay-quanh-em`), "Soft body" · "Thân mềm" (con mực: ảnh thẻ mực cũ chuyển lên giỏ, vì mực có vây sẽ làm bé lẫn ở giỏ "Fish"). Sáu thẻ 2·2·2: chim cánh cụt, chim sẻ (bài 3); cá chép, cá rô đồng (bài 4); bạch tuộc (ảnh ô Học), ốc sên (bài 8). Không ảnh mới.
- `feedback` sáu thẻ 6–8 từ EN, không gọi tên giỏ; mới: cá chép "Look! Does it have fins and scales?", bạch tuộc "Look! Does it have feathers or fins?". `start` "Look for feathers, fins or a soft body.", `done` "Great! You know so many animal groups." (cũ "None of them has a backbone." sai với bộ thẻ mới).
- Tên giỏ: "Soft body" là đặc điểm, "Bird", "Fish" là loại; lệch nhẹ "cùng dạng ngữ pháp", ghi lý do ở bài (không có tên loại ngắn hơn cho bé năm đến bảy tuổi).
- Grep khoá trước khi bỏ (luật TEMPLATE): `tray_urchin` là hình gốc của `q1_urchin`, `q4_urchin` trong bài, không bài khác trỏ → brief gốc chuyển xuống `q1_urchin`, `q4_urchin` trỏ `q1_urchin` (mục chọn ảnh `q1.q1_urchin` đã có ảnh riêng). `tray_sea_cucumber`, `tray_spiny`, `tray_squid` không chỗ nào khác trỏ (`dai-duong/05` có `tray_sea_cucumber` riêng). `tray_snail` giữ khoá (`sinh-vat-song-o-dau/02`, `/03` trỏ tới).
- Mục chọn ảnh `content/images/explorer/goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien.json`: thêm `tray.tray_bird`, `tray.tray_fish` (chép mục có crop vuông), `tray.tray_penguin`, `tray.tray_sparrow`, `tray.tray_carp`, `tray.tray_perch` (`same_as` bài 3, 4), `tray.tray_octopus` (`same_as` `reward.octopus_card`); `tray.tray_soft` nay là ảnh mực (chuyển từ `tray.tray_squid`); bỏ `tray.tray_spiny`, `tray.tray_urchin`, `tray.tray_sea_cucumber` (ảnh hải sâm NOAA Reef1104 không còn chỗ dùng). Mục `tray.tray_starfish` thừa có từ trước, không đụng.
- Số chỗ mỗi ảnh trong bài (tính tay): ảnh bạch tuộc ô Học 3 (ô Học, thẻ, thẻ thưởng); ốc sên 3; sao biển ô Học 2; nhím biển 2; sáu ảnh giỏ, thẻ mới 1 mỗi ảnh. Không thêm `places_in_lesson`.
- `_topic.md` cập nhật bảng "Phần Chơi tám bài" dòng 8, bảng hình dùng chung, `note` `all_birds_fly`.
- Ví dụ để kiểm ở Ghi chú cho dev của bài. UI test của ios-dev dùng bài 1, không dùng bài 8.

**5. Câu Quiz mới (Chờ Duy 13): chưa làm lượt này.** `thoi-tiet-va-thien-tai/01`, `noi-song-tren-trai-dat/08`, `cay-quanh-em/05`, (tuỳ chọn) `nao-bo-va-giac-quan/01`: mỗi bài phải đọc cả Quiz để chọn câu cùng vai yếu nhất và ảnh không lặp trong lượt; để lượt kế, không thay câu nào.

**6. Cân lại 9 `places_in_lesson` mới do giỏ: chưa làm.** Không chạy được `images check`; file so sánh của designer (`/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/images-fix/check-before.txt`, `check-after.txt`) không gắn nhãn chín dòng mới, đọc tay không tách được. **Cần dev:** chạy `images check` hai lần (trước/sau lượt "dùng lại" của designer, hoặc trên gói hiện tại) và in riêng các dòng `places_in_lesson` có `tray.` mà bản trước không có; content-editor sửa bằng đổi ảnh giỏ sang ảnh có sẵn khác hoặc viết brief.

## content-editor 29/11 chiều, lô 2

*(Nháp AI, chế độ auto, PM điều phối. Không commit. Không có shell: **chưa validate, chưa `images check`**, không `build`/`tts`; dev chạy. Không mở `song-ho-va-vong-tuan-hoan-nuoc/`, bảy bài Explorer của phiên kia, `content/TEMPLATE.md`. Phần Discoverer ghi chi tiết ở SK-079 mục cùng tên.)* Sửa theo "Tester 29/11 ngày" mục "Lô nội dung 2" (a tới f) và câu Quiz mới (Quyết định 37). Lý do từng chỗ ở dòng `>` ngay dưới khối sửa trong bài; mục chọn ảnh `content/images/…json` sửa theo.

### 1. Ảnh giỏ giống thẻ (mục a) và chính sách ảnh (mục b)

| Bài : khoá | Trước | Sau | Ghi chú |
| --- | --- | --- | --- |
| `explorer/noi-song-tren-trai-dat/04` : `tray_crab` | cua đồng trên bùn | cua đá ló ra từ khe đá (Discoverer `dai-duong/bo-bien-va-vung-trieu` `tray_crab`) | chép mục (khác nhóm tuổi) |
| `explorer/cay-quanh-em/03` : `tray_root` | rễ cây giữ bờ đất (Discoverer) | rễ đước trên bùn (`sinh-vat-song-o-dau/noi-song-cua-cay` `tray.tray_mangrove`, crop vuông có sẵn) | `alt` riêng "Mangrove roots in the mud" |
| `explorer/nui-song-va-bien/04` : `tray_rivers` | sông Mê Kông (giống thẻ sông rộng) | nước chảy qua đá (Discoverer `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `tray_stream`) | chép mục; crop chép y (dải ngang), **designer cắt vuông** |
| `explorer/lon-len/04` : thẻ `tray_froglet` → `tray_frog_eggs` | thẻ ếch con còn đuôi (giống giỏ con ếch) | thẻ trứng ếch (`goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q4_eggs`) | đổi thẻ, không đổi giỏ; mục `tray.tray_froglet` giữ (phần của hình ghép `explore_frog`); brief gốc ếch con chép vào dòng `>`. Grep: không bài nào khác trỏ `tray_froglet` |
| `explorer/noi-song-tren-trai-dat/02` : `tray_in_antarctic` | chim cánh cụt Adélie | ô Học "Icy land" `explore_land` (núi tuyết, không con vật) | theo `.md` ảnh này bốn chỗ (có hình câu q4, app ẩn); mục chọn ảnh `q4` vẫn trỏ hàng rào tre, nên `images check` chắc ra ba |
| `explorer/co-the-cua-em/02` : `tray_bend` | hình ô Học tô vàng khuỷu tay, đầu gối | **brief hình vẽ mới**: bạn nhỏ ngồi xổm ôm gối, không tô màu | mục chọn ảnh tạm vẫn trỏ ô Học (`note` TẠM) |
| `explorer/lon-len/02`, `/03` : thẻ `tray_piglets` → `tray_puppies` | thẻ đàn lợn con đang bú (cùng cảnh giỏ nghé bú) | thẻ chó con mới sinh, mắt nhắm (`lon-len/vat-song-nao-cung-co-vong-doi` `explore_born`) | đổi thẻ; bài 2 ảnh này đã là w2 (hai chỗ). Grep: khoá `tray_piglets` của hai bài không chỗ nào trỏ; mục `tray.tray_piglets` bài 2 (crop vuông) giữ, designer dọn |

Discoverer (`da-va-dat/07` ba giỏ, có giỏ bàn tay; `/10` hai giỏ; `/11` một giỏ chờ hình mới; `khung-long/02` kệ trộn kiểu hình): xem SK-079.

### 2. Tên giỏ (mục c)

| Bài : khoá | Trước | Sau |
| --- | --- | --- |
| `co-the-cua-em/01` : `tray_no_hair` | No hair or fur · Không lông, không tóc | No hair · Không có lông |
| `lon-len/02`, `/03` : `tray_hatch` | Hatches from an egg · Nở ra từ trứng | Hatches · Nở từ trứng |
| `noi-song-tren-trai-dat/01` : `tray_not_arctic` | Not in the Arctic · Không ở Bắc Cực | Other places · Nơi khác (hết dạng phủ định) |
| `noi-song-tren-trai-dat/03` : `tray_up` | Up in the trees | In the trees (VI giữ); `start` EN đổi theo: "In the trees, or on the ground?" |
| `chuoi-thuc-an/02` : ba giỏ | Food for frogs / caterpillars / buffaloes | Frog food / Caterpillar food / Buffalo food (VI giữ) |
| `nui-song-va-bien/05` : thẻ `tray_sand_beach`, `tray_rock_beach` | nhãn thẻ trùng tên giỏ "Sandy beach", "Rocky beach" | nhãn thẻ White sand · Cát trắng, Round rocks · Đá tròn (tên giỏ giữ) |

**Không sửa:** `goi-ten-va-nhom-dong-vat/07` "More than six legs": ngoại lệ đã duyệt (mục "Quy ước tên giỏ" 1); ghi lại ở dòng `>` của bài.

### 3. Thứ tự giỏ (mục d)

- `cay-quanh-em/07`: "No flowers" chuyển xuống cuối; thứ tự mở Pink flowers, Yellow flowers, No flowers (đổi chỗ khối `#### group` trong file). Rêu vẫn bị từ chối ở hai giỏ màu, nghe `feedback` "Can you find any petals?".
- `goi-ten-va-nhom-dong-vat/05`: "No legs" chuyển xuống cuối; thứ tự mở Two legs, Four legs, No legs.
- Dòng `>` **Thứ tự giỏ** thêm hoặc ghi rõ nhãn ở 12 bài: `cay-quanh-em/07`, `goi-ten-va-nhom-dong-vat/01`–`/07`, `noi-song-tren-trai-dat/01`, `/03`, `/07`, `sinh-vat-song-o-dau/01` (bài 1–4, 6, 7 của #1 thứ tự không đổi; chỉ ghi lý do). Thêm nhãn ở `noi-song-tren-trai-dat/02`.

### 4. Số thẻ mỗi giỏ (mục e)

- `noi-song-tren-trai-dat/03`: thêm thẻ `tray_millipede` (cuốn chiếu trên lá khô, `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan` `explore_millipedes`) vào giỏ "On the ground": ba và hai.
- `thoi-tiet-va-cac-mua/02`: thẻ hoa đào `tray_peach` trở lại (ảnh ô Học `explore_spring`); ảnh giỏ "Spring" đổi sang **brief ảnh mới** cây ra lộc non cả tán, không hoa. Tạm thời mục `tray.tray_spring` chép cây anh đào của Discoverer `he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam` `q3_blossom` (để không trùng ảnh thẻ hoa đào; vẫn là hoa hồng, designer thay). Hai và ba.

### 5. `feedback` gọi tên giỏ (mục f)

- `cay-quanh-em/04` : `tray_mango`: "What did the flower turn into?" → "Which part of a mango tree do we eat?" · "Mình ăn phần nào của cây xoài nhỉ?".
- `ho-hap/04` (Discoverer): xem SK-079.

### 6. Câu Quiz mới (Quyết định 37; Duy 29/11 sáng)

| Bài | Câu mới | Câu bị thay (id cũ) | Lý do chọn câu thay |
| --- | --- | --- | --- |
| `explorer/noi-song-tren-trai-dat/08` | q2 TF DOK 1 "A buffalo is a wild animal." · "Con trâu là động vật hoang dã." Sai; hình trâu bên suối (`khung-long/w1_buffalo` qua `goi-ten…/explore_farm`) | q2 TF DOK 1 "A sloth lives high in rainforest trees." (`ef6ccd85-…`) | cùng vai; nhắc gần đúng câu chính ô bài 3 (ý 3.3 đã hỏi ở bài 3); ảnh con lười bốn chỗ trong bài (nay ba). Audit: ý 8.3 hỏi 0 lần |
| `explorer/cay-quanh-em/05` | q1 TF DOK 1 "Eggs come from plants." · "Trứng có từ cây cối." Sai; hình ổ trứng rơm (`goi-ten…/chim-va-bo-sat` `explore_eggs`) | q1 SC DOK 1 "Which one is a root we eat?" (`7a153058-…`) | ý "ăn rễ" hỏi ba lần (q1, q4, q6); ảnh cà rốt bốn câu. Không thay q2 (câu thân cây duy nhất) hay q6 (misconception). **Lệch nhỏ:** vị trí một đổi SC → TF (Explorer cho cả hai; `dok_mix` 3·3·0, `first_item_dok` 1 giữ) |
| `discoverer/thoi-tiet-va-thien-tai/01` | q5 TF DOK 2: xem SK-079 | | |

Câu mới để `id:` trống (nội dung khác, cần `id` mới; chạy `ids`). Mọi câu có hình; ảnh mới của câu không lặp trong lượt. **Không làm** câu tuỳ chọn `nao-bo-va-giac-quan/01` lượt này (tuỳ chọn; dồn thời gian cho phần bắt buộc).

### 7. Khoá cần `tts` (sau khi `validate` sạch)

- `co-the-cua-em/01`: nhãn giỏ `tray_no_hair` EN, VI.
- `lon-len/02`, `/03`: nhãn giỏ `tray_hatch` EN, VI; nhãn và `feedback` thẻ mới `tray_puppies` EN, VI.
- `lon-len/04`: nhãn và `feedback` thẻ mới `tray_frog_eggs` EN, VI.
- `noi-song-tren-trai-dat/01`: nhãn giỏ `tray_not_arctic` EN, VI.
- `noi-song-tren-trai-dat/03`: nhãn giỏ `tray_up` EN; `play.messages.start` EN; nhãn và `feedback` thẻ mới `tray_millipede` EN, VI.
- `noi-song-tren-trai-dat/08`: câu q2 mới (`prompt`, `hint`, `explanation_correct`, `explanation_wrong`, `feedback_true`, EN và VI).
- `chuoi-thuc-an/02`: nhãn ba giỏ `tray_frog`, `tray_caterpillar`, `tray_buffalo` EN.
- `nui-song-va-bien/05`: nhãn thẻ `tray_sand_beach`, `tray_rock_beach` EN, VI.
- `thoi-tiet-va-cac-mua/02`: nhãn và `feedback` thẻ mới `tray_peach` EN, VI.
- `cay-quanh-em/04`: `feedback` thẻ `tray_mango` EN, VI.
- `cay-quanh-em/05`: câu q1 mới (như trên).
- `cay-quanh-em/03`, `nui-song-va-bien/04`, `noi-song-tren-trai-dat/02`, `/04`: `alt` giỏ mới (chỉ nếu `alt` có clip).
- Thứ tự giỏ đổi ở `cay-quanh-em/07`, `goi-ten-va-nhom-dong-vat/05`: không chữ mới.

### 8. Brief ảnh mới (không tải, không AI; brief đầy đủ ở chỗ gốc trong bài)

1. `explorer/co-the-cua-em/02` giỏ `tray_bend`: hình vẽ cùng khuôn ô Học `explore_bend`, bạn nhỏ ngồi xổm ôm hai gối, không tô màu, không vẽ riêng tay hay chân.
2. `explorer/thoi-tiet-va-cac-mua/02` giỏ `tray_spring`: ảnh cả tán một cây lớn ra lộc non xanh nhạt, không hoa, chụp xa vừa (CC0, PD, CC BY).
3. Discoverer (chi tiết ở SK-079): `da-va-dat/11` giỏ "What we change" (hình vẽ ba thìa đất trên chiếc chai rỗng); `khung-long/02` giỏ "Small dinosaurs" (tranh phục dựng khủng long nhỏ ăn cỏ, ví dụ Hypsilophodon) và giỏ "Not dinosaurs" (tranh cá sấu khổng lồ thời khủng long, ví dụ Deinosuchus).
4. Tuỳ PM: `da-va-dat/10` giỏ "Diggers" hình vẽ dế dũi đào đất (nếu không chấp nhận cua cát đào hang).

### 9. Còn chưa chắc

1. Chưa có số `validate`, `images check` cho mọi thay đổi; mục chọn ảnh chép từ Discoverer (`cua đá`, `nước chảy qua đá`, `cây anh đào`) chưa chạy `images check`.
2. Crop: giỏ "River" (`nui-song-va-bien/04`) chép crop dải ngang của thẻ Discoverer, cần cắt vuông; các `same_as` mới (`tray_frog_eggs`, `tray_puppies`, `tray_millipede`, `tray_in_antarctic`, q2 trâu, q1 trứng) dùng crop của mục gốc, designer xem khung.
3. `tray_puppies` trỏ `lon-len/vat-song-nao-cung-co-vong-doi` `learn.explore.explore_born`; phiên kia đang sửa `lon-len/01`: nếu khoá đó đổi thì hai bài 2, 3 phải trỏ lại.
4. Đã sửa `_topic.md` của `cay-quanh-em`, `lon-len`, `thoi-tiet-va-cac-mua`, `noi-song-tren-trai-dat`, `nui-song-va-bien`, `co-the-cua-em`, `chuoi-thuc-an` (bảng giỏ, bảng Đúng/Sai): phiên kia có bài trong ba chủ đề đầu; nếu cùng sửa `_topic.md` thì cần xem lại khi gộp.
5. `cay-quanh-em/05` vị trí một đổi format SC → TF: PM xác nhận "cùng vai" chấp nhận.
6. Ba giỏ tạm (`co-the-cua-em/02` `tray_bend`, `thoi-tiet-va-cac-mua/02` `tray_spring`, `da-va-dat/11` `tray_change_group`) còn giống thẻ hoặc giống loại thẻ tới khi có hình mới; tester sẽ thấy lại ba chỗ này.

## ios-dev 29/11 ngày

*(Không mở simulator; `build-for-testing` sạch.)* Lỗi tester bước 2: `OneBasketFace` mờ đĩa theo Giảm chuyển động; `close(_:last:)` dùng `guard let` + log, không còn `""`. Góp ý: `-SKPlayMode` sai giá trị → log lỗi + `assertionFailure` (bản Debug dừng, test đỏ rõ), dùng `SortPlayMode.exactly`; chú thích "free" ở `Rules.swift` → `all_at_once`. Chi tiết thang gợi ý ở SK-084 mục "ios-dev 29/11 ngày".

## designer 29/11 chiều (lô 2, ảnh)

Chi tiết ở SK-080 mục "designer 29/11 chiều" phần C, D.
- `nui-song-va-bien/04` giỏ `tray_rivers`: crop dải ngang đổi sang vuông `{0.17, 0.35, 0.667, 0.5}`.
- Các `same_as` mới (`tray_frog_eggs`, `tray_puppies`, `tray_millipede`, `tray_in_antarctic`, q2 trâu, q1 trứng): `images check` không báo lệch khung.
- `tray_bend`, `tray_spring` vào danh sách ảnh mới cho Duy. Mục `tray.tray_piglets` cũ của `lon-len/02` chưa dọn (ngoài 11 bài lượt này).

## Tester 29/11 tối · Explorer (E1e)

> Chế độ auto, PM điều phối (`docs/explorer-device-plan.md` E1e). Chỉ đọc `content/`; không commit, không `build`/`tts`, không simulator. Script đọc markdown nằm trong thư mục tạm của phiên. **Giờ:** `validate` chạy 14:49, đọc file 14:50–15:00; content-editor có thể còn đang sửa `content/explorer/`, nên các số là của lúc đó. Phần app ghi ở SK-080 mục "Tester 29/11 tối · Explorer (E1e)". **20 bài và `_topic.md` Explorer bị sửa sau 14:45** (`chuoi-thuc-an` 4, `goi-ten-va-nhom-dong-vat` 4, `noi-song-tren-trai-dat` 4, `sinh-vat-song-o-dau` 8): số dòng trích ở những chủ đề đó có thể lệch vài dòng; các chỗ lỗi dưới đây nằm ở chủ đề **không** bị sửa, trừ mục 1 (đã kiểm lại lúc 15:03).

### Số thật (chạy một lần)

| Lệnh | Giờ | Kết quả |
| --- | --- | --- |
| `node src/cli.ts validate ../../content --min-app-version 0.3.0` | 14:49 | **exit 0 · 163 file (21 topic, 142 bài) · 0 lỗi · 297 cảnh báo**. Mã: `md_needs_check` 151 · `key_point_picture` 42 · `play_legacy_tray` 36 · `alt_words_en` 20 · `topic_route_missing` 18 · `topic_route_mismatch` 12 · `age_words_en` 7 · `hint_too_long` 5 · `hint_reveals_answer` 5 · `arrange_layout_mismatch` 1 (khớp số dev 29/11 tối) |
| Riêng `content/explorer` | 14:49 | `md_needs_check` 74 · `key_point_picture` 33 · `topic_route_missing` 9 · `topic_route_mismatch` 6 · `age_words_en` 6 · `alt_words_en` 3 · `hint_reveals_answer` 2 · **`play_legacy_tray` 0** |

Đếm trên 64 bài Explorer (đọc markdown, không qua `import`):

- **Chơi:** 57 `sort_into_groups` + 7 `arrange_board` (4 `cycle`, 3 `row`) = 64/64 bài có Chơi; không còn bài nào dùng khay.
- **Giỏ:** 2 giỏ ở 25 bài, 3 giỏ ở 32 bài. Số thẻ mỗi giỏ 1–3; **0 vi phạm** TEMPLATE (2 giỏ → 2–3 thẻ, 3 giỏ → 1–2 thẻ): hai chỗ tester lượt trước báo (`noi-song-tren-trai-dat/03`, `thoi-tiet-va-cac-mua/02`) đã thành 3·2 và 2·3.
- **Tên giỏ:** chỉ còn ngoại lệ đã duyệt `goi-ten-va-nhom-dong-vat/07:299` "More than six legs"; không giỏ nào quá 20 ký tự; **không giỏ phủ định nào đứng đầu** (`cay-quanh-em/07`, `goi-ten-va-nhom-dong-vat/05` đã chuyển xuống cuối).
- **Thứ tự giỏ:** 57/57 bài có dòng `>` giải thích (12 bài thiếu ở lượt trước đã thêm).
- **`feedback` lộ giỏ:** **0** thẻ chứa nguyên tên giỏ của chính nó ở EN hay VI (chỗ `cay-quanh-em/04` `tray_mango` đã sửa). Các chỗ chung một từ với tên giỏ ("legs" ↔ "Two legs", "chân" ↔ "Không có chân") là gợi ý hợp lệ, giữ.
- **Quiz:** 384 câu (185 `single_choice`, 162 `true_false`, 37 `order_sequence`) + 148 câu Khởi động. **0 chỗ thiếu hình**: mọi câu có hình cấp câu, 536 `#### option` và 111 `#### item` của `order_sequence` đều có `image`. Độ dài: đếm theo **câu** như `validate` thì không `prompt` nào quá 8 từ EN; 10 `prompt` dài 9–11 từ đều là hai câu ghép, hợp luật.
- **`arrange_board` (7 bảng):** số thẻ bé đặt 3 · 3 · 3 · 3 · 3 · 3 · 4, đều trong `arrange_card_count` [3, 5]; 4 bảng `cycle` đều có đúng một ô mốc; mọi thẻ bé đặt có `feedback` và `alt` EN + VI; không `label` ô nào (không lộ đáp án); thứ tự ô đúng khoa học ở cả 7 (vòng đời chó, vòng đời đậu, một ngày, hạt → cây con, chuỗi lúa → chuột → cú, vòng năm, vòng bốn mùa).
- **`[CẦN KIỂM]`:** **706 dòng ở 64/64 bài** (không bài nào sạch; nhiều nhất `noi-song-tren-trai-dat/03` 21, `/02` 20, `/06` 18) + **175 dòng ở 10 `_topic.md`** = 881 dòng Explorer.

### Lỗi cho content-editor (không chặn phát hành kỹ thuật, nhưng là chữ trẻ đọc)

1. **`chuoi-thuc-an/02-chuoi-thuc-an-la-gi.md:525` (dòng 524 lúc đọc 14:50; content-editor sửa file lúc 14:5x, câu vẫn y nguyên lúc 15:03) — câu q6 EN lệch VI và lệch chính bài.** `prompt.en` "The arrow starts at the food." với `answer: false`, trong khi bài dạy đúng câu đó là **đúng**: ý chính ba (`:29` "The arrow goes from food to eater.") và ví dụ một ô "Arrow" (`:170` "the arrow starts at the food"). VI có chữ chỉ định ("Mũi tên **này** bắt đầu từ thức ăn.") nên chỉ nói về hình chuỗi đảo ngược; EN thiếu "This", thành một luật chung mà đáp án lại là Sai. Bé nghe EN trả lời Đúng sẽ bị chấm sai. Đề xuất: `prompt.en` "This arrow starts at the food." (cần clip EN mới). Đã có hai lượt rà chữ (14/11, 26/11) không bắt chỗ này.
2. **EN "Green beans" cho hạt đậu xanh.** Trong tiếng Anh "green beans" là đậu que (quả), hạt đậu xanh là "mung beans". Chỗ dùng: `cay-quanh-em/01-cay-moc-len-tu-hat.md:227` (thẻ bảng ráp `arrange_seeds`), `:291` (lựa chọn q1), `:384` (thẻ q4), `:112/:230/:294/:475` (`alt`), `cay-quanh-em/02:95,98`, `cay-quanh-em/05:255`, `lon-len/05:253,:321,:415`, `cay-quanh-em/_topic.md:234`, `lon-len/_topic.md:273`. Đổi thì phải sinh lại clip EN của nhãn và lựa chọn; PM quyết trước khi E2 chạy `tts`.
3. **Một ảnh dạy hai ý ngược nhau trong một chủ đề.** `cay-quanh-em/01:235-238` thẻ `arrange_sprouts` của bảng ráp dùng `explore_dark` (giá đỗ — cây mọc **trong tối**) làm chặng "nảy mầm" bình thường; đúng ảnh đó ở `cay-quanh-em/02:216` là ảnh giỏ "No light" và là đáp án đúng câu q5 "Which plant grew in the dark?" (`02:473`). Bài 1 học trước bài 2, nên bé gặp ảnh này lần đầu với nghĩa "mầm khoẻ". Đề xuất: thẻ bảng dùng hình vẽ `explore_sprout` (đã có ở câu q4 cùng bài) — nhưng khi đó cả ba thẻ của bảng phải cùng kiểu hình — hoặc một ảnh hạt nảy mầm trong đất.
4. **Ảnh giỏ cùng vật / cùng loài với thẻ của chính giỏ đó** (TEMPLATE dòng 746 "khác loài với mọi thẻ và trông không giống thẻ nào"), 6 chỗ còn lại sau lô 2:
   - `bau-troi-ngay-va-dem/04-mat-trang-doi-hinh.md:217` giỏ `tray_round` (trăng tròn) với hai thẻ trăng tròn và `:226` giỏ `tray_thin` (trăng lưỡi liềm) với hai thẻ trăng lưỡi liềm — bé chỉ ghép hai hình giống nhau.
   - `cay-quanh-em/03-cay-to-re-than-canh-la.md:224` giỏ `tray_root` "Mangrove roots in the mud" với thẻ `tray_roots` "Big roots at the bottom of a tree" (lô 2 đổi rễ này sang rễ khác, vẫn là rễ).
   - `cay-quanh-em/06-la-cay-nhieu-hinh-nhieu-co.md:251` giỏ `tray_tiny` "A leaf made of tiny leaves" với thẻ `tray_mimosa` "Tiny leaves on a branch".
   - `co-the-cua-em/06-nem-va-so.md:273` giỏ `tray_salty` "Salt fields by the sea" với thẻ `tray_salt` "Coarse salt".
   - `lon-len/04-con-vat-doi-hinh-dang.md:249` giỏ `tray_frog` (con ếch) với thẻ `tray_frog_eggs` (trứng ếch) — cùng loài.
   - `lon-len/06-muon-lon-len-con-vat-can-gi.md:241` giỏ `tray_food` "A buffalo eating grass" với thẻ `tray_grass` "Fresh green grass" (ảnh giỏ chứa luôn thứ của thẻ).
5. **Trộn kiểu hình trên một màn Chơi** (TEMPLATE dòng 82: "trên một kệ Chơi chỉ dùng một kiểu hình"), 3 bài, đều là **ảnh giỏ hình vẽ giữa các thẻ ảnh chụp**: `bau-troi-ngay-va-dem/04:206` (2 giỏ vẽ, 4 thẻ ảnh), `bau-troi-ngay-va-dem/05:243` (`tray_far` vẽ, 3 thẻ ảnh), `cay-quanh-em/02:223` (`tray_no_water` vẽ, 3 thẻ ảnh; bài đã tự ghi `>` ở `:216` và nhờ designer xem). **Cần PM chốt** luật này có áp cho ảnh giỏ không; nếu có thì ba chỗ này phải đổi.

### Góp ý

6. **4/7 bảng ráp lặp đúng thứ tự của câu `order_sequence` ngay sau đó** (TEMPLATE "Kiểm trùng với Quiz"): `bau-troi-ngay-va-dem/03` (sáng → trưa → tối; đã có `>` ở `:231` "cần PM xem"), `cay-quanh-em/01` (hạt → mầm → cây con; `>` ở `:201`), `lon-len/05` (vòng 5 ô chứa trọn q4 3 thẻ; `>` ở `:216` giải thích đã nới ra 5 ô), `thoi-tiet-va-cac-mua/05` (Tết → nghỉ hè → khai giảng trùng y hệt q4; chỉ ghi ở `:108`, không ghi ở khối `### arrange`). Bé làm đúng một việc hai lần cách nhau một bước. PM quyết đổi câu q4 của hai bài đầu khi mở lại Quiz; content-editor thêm dòng `>` cho `thoi-tiet/05`.
7. `thoi-tiet-va-cac-mua/06-mua-lai-ve.md:290, :299, :308` — `feedback` ba thẻ mùa ("Summer days are hot and long.", "Autumn days are cool, with blue skies.", "Winter days are cold and short.") chỉ nhắc lại tên thẻ, không chỉ điều nhìn thấy trong ảnh hay cách nghĩ như TEMPLATE đòi. Không lộ ô đúng nên không chặn; câu dạng "Mùa nào đến sau mùa xuân nhỉ?" hợp hơn với chỗ bé vừa đặt sai.
8. 6 cảnh báo `age_words_en` Explorer (9 từ, trần 8) vẫn y như lượt trước, chưa sửa: `co-the-cua-em/04:241`, `noi-song-tren-trai-dat/04:232` và `:234`, `/05:217`, `/06:222`, `cay-quanh-em/04:287`.
9. Đã kiểm và **không phải lỗi**: `noi-song-tren-trai-dat/05` q5 "sứa ở biển sâu" — brief ảnh (`:180`) chỉ định đúng sứa biển sâu NOAA, không phải sứa nước nông.

### Chưa kiểm

- Ảnh thật (chỉ đọc `alt` và `image.brief`): "ảnh giỏ khác loài với thẻ" ở trên là đọc `alt` và chuỗi "Dùng lại hình", chưa nhìn file ảnh; `images check`, `images fetch` không chạy lượt này (dev chạy ở E3).
- 881 dòng `[CẦN KIỂM]` Explorer: chưa phân loại "kiểm được / cần chuyên gia" (việc E2 của content-editor).
- Đúng/sai khoa học của 384 câu: đọc lướt toàn bộ `prompt` + đáp án; chỉ dừng lại ở các chỗ ghi trên. Không đọc `explanation_*`, `hint` của từng câu.

## designer 29/11 tối · ảnh Explorer

> Kế hoạch `docs/explorer-device-plan.md` E1c, chế độ auto. Duy 29/11 cho lấy ảnh mới qua `images search` → chọn → `images fetch` (Commons/Openverse, CC0/PD/PDM/CC BY; không AI). Chỉ sửa `content/images/explorer/`; không sửa `.md`, không `build`/`tts`, không simulator. Tìm thêm bằng API Commons/Openverse (cùng luật giấy phép) khi `images search` bị HTTP 429 hoặc không ra ứng viên; mọi ảnh vẫn đi qua `images fetch` (kiểm giấy phép ở nguồn).

### Ảnh mới

| Bài · khoá | Ảnh | Nguồn | Giấy phép | Tác giả | Crop |
| --- | --- | --- | --- | --- | --- |
| `cay-quanh-em/04` `tray.tray_buds` | nụ sen hồng khép, lá sen sau | [Commons LotusBud0048a](https://commons.wikimedia.org/wiki/File:LotusBud0048a.jpg) | Public domain | Frank "Fg2" Gualtieri | vuông 1000 px |
| `cay-quanh-em/06` `tray.tray_round` | một lá sen tròn nổi, giọt nước (hồ sen Shinobazu) | [Commons Shinobazu pond @ Ueno Park (14089044089)](https://commons.wikimedia.org/wiki/File:Shinobazu_pond_@_Ueno_Park_(14089044089).jpg) | CC BY 2.0 | Guilhem Vellut | vuông 1016 px |
| `cay-quanh-em/06` `tray.tray_corn` | cây ngô lá dài hẹp, trời xanh | [Commons Green leaves corn field](https://commons.wikimedia.org/wiki/File:Green_leaves_corn_field.jpg) | Public domain | Rosendahl | vuông 960 px |
| `chuoi-thuc-an/02` `tray.tray_caterpillar` | sâu bướm cải trắng nằm ngang trên cuống tím, nền mờ | [Commons Kleiner Kohlweißling Pieris rapae](https://commons.wikimedia.org/wiki/File:Kleiner_Kohlwei%C3%9Fling_Pieris_rapae.jpg) | CC BY 3.0 | Holger Krisp | 4:3 1024×768 |
| `thoi-tiet-va-cac-mua/02` `tray.tray_spring` (thay mục TẠM) | cả tán cây sồi ra lá non xanh nhạt, không hoa | [Flickr 4600566712](https://www.flickr.com/photos/89181244@N00/4600566712) qua Openverse | CC BY 2.0 (trang Flickr ghi license 4 = CC BY 2.0, designer xem 29/11) | IngaMun | vuông 768 px |
| `co-the-cua-em/02` `tray.tray_bend` (thay mục TẠM) | bạn nhỏ ngồi xổm trên cỏ, chụp xa, mặt khuất dưới mũ; gối, khuỷu tay gập | [Commons A child finds a four-leafed clover; 2010](https://commons.wikimedia.org/wiki/File:A_child_finds_a_four-leafed_clover;_2010.jpg) | CC BY 2.0 | MIKI Yoshihito | vuông 1024 px |

**Không tìm được:** `cay-quanh-em/02` `tray.tray_pale` (cây non nhợt mọc trong tối). Đã thử Commons (`etiolated seedlings`, `etiolation`, `Category:Etiolated plants`, `Vergeilung`, `étiolement`, `seedlings in the dark`…) và Openverse: chỉ có giá đỗ/khoai mọc mầm trong hầm, hình vẽ có chữ (Arabidopsis "Dark/Light"), cây úa vàng do thiếu sắt (sai khoa học: không phải do thiếu sáng). Phương án: (a) giữ hình giữ chỗ; (b) content-editor đổi thẻ sang ảnh khoai tây mọc mầm dài nhợt trong hầm (`Sprouted potato boxes basement`, CC0, có sẵn ứng viên) nếu ý "thiếu sáng thì cây nhợt" vẫn đúng với thẻ; (c) Duy chụp tự làm (`own` `method: photo` chưa có). Cần PM/Duy chọn.

### Lấp các chỗ "Dùng lại hình" mới (content-editor E1a thêm Chơi)

41 chỗ trống mới (brief "Dùng lại hình") ở 8 bài (`cay-quanh-em/07`, `chuoi-thuc-an/04`, `co-the-cua-em/nem-va-so`, `goi-ten-va-nhom-dong-vat/04`, `lon-len/02`, `lon-len/04`, `lon-len/06`, `sinh-vat-song-o-dau/07`): ghi `same_as` theo brief. Brief trỏ bài **Discoverer** (`ho-hap/…`, `nao-bo-va-giac-quan/…`; `same_as` không qua nhóm tuổi) thì **chép mục ảnh** của bài Discoverer (có `note` ghi nguồn): `tray_plants`, `tray_hear`, `tray_taste`, `tray_rooster`, `tray_jasmine`, `tray_rain` (hai bài), `w3_lungs`, `w3_stomach`, `tray_sea`. `chuoi-thuc-an/04` `tray_eats_plants`: brief trỏ `explore_graze` bài một, mục đó lại `same_as` sang bài khác (hai bước, `fetch` lỗi), nên trỏ thẳng ảnh gốc `goi-ten-va-nhom-dong-vat/con-vat-an-gi` `explore_plants`.

Sửa khung (crop theo chỗ dùng, không đổi ảnh): `lon-len/02` `q2_calf` (crop 5:2 riêng thấy cả trâu mẹ và nghé), `q2_kitten` → bản 5:2 `ca-va-luong-cu` `q3_kitten`; `lon-len/04` `q3_cabbage` → bản 5:2 `q1_cabbage` bài `chuoi-thuc-an/02`, `q3_nest` → `ca-va-luong-cu` `q4_hen_eggs` (5:2); `chuoi-thuc-an/04` `tray_grass` → bản vuông `tray_grass` bài `chuoi-thuc-an/02` (brief trỏ `q4_grass` là bản 5:2).

### Vòng đời ếch `arrange_board` `cycle` (`goi-ten-va-nhom-dong-vat/04`, khung `arrange_card` 1:1)

Theo Ghi chú cho hoạ sĩ của bài: `q4.q4_tadpole` → `arrange.arrange_legs`, `q4.q4_frog` → `arrange.arrange_frog` (cùng ảnh, crop vuông có sẵn); `arrange.arrange_eggs` (ảnh `q4_eggs`, cắt cận đám trứng), `arrange.arrange_tadpole` (ảnh `explore_tadpoles`, cắt cận ba con thấy đầu và đuôi): mục riêng, crop vuông. `reward.frog_card` → `arrange_frog`. `vocab.amphibian`, `vocab.tadpole` giữ mục 2:1 cũ. Câu q4 (nay `single_choice` 3 lựa chọn, khung 5:2): `q4_eggs` crop 5:2 mới, `q4_hen_eggs` mục riêng crop 5:2 (ảnh `explore_eggs` bài `chim-va-bo-sat`). Vì `q4_eggs` đổi crop, `lon-len/04` `tray_frog_eggs` trỏ sang `arrange_eggs` (vuông). Bỏ `tray.tray_fish`, `tray.tray_amph`, `tray.tray_goldfish` (không chỗ nào trỏ). **Giữ** `tray.tray_perch`, `tray_toad`, `tray_frog`, `tray_carp`, `tray_duck`: còn nhiều bài khác `same_as` sang (vd `noi-song-cua-con-vat`, `oc-bach-tuoc-va-con-vat-bien`, `rung-ngap-man-va-dam-lay`, `bien-va-dai-duong`); `build` có thể cảnh báo "khoá lạ" ở bài này, không chặn.

### `--larger` (giảm `image_small`)

Chạy `images fetch --larger` cho `thoi-tiet-va-cac-mua` và `cay-quanh-em` (một lần HTTP 429, chờ 45 s rồi qua). Tám chủ đề còn lại chưa chạy; lượt fetch cuối báo còn 47 ảnh Commons có thể tải bản lớn hơn (trong các file vừa fetch).

### Số `images check content/images/explorer` (cuối lượt)

| | Đầu lượt | Cuối lượt |
| --- | --- | --- |
| Hình Explorer chưa có ảnh (đếm bằng `images search --cache-only`, mục chọn ảnh trống) | 5 (đều ở Chơi); giữa lượt 44 vì content-editor thêm Chơi mới | **1** (`tray_pale`, Chơi) |
| Lệch khung | 27 | 27 (đều là thẻ từ `vocab` cũ; không còn chỗ lệch ngoài `vocab`) |
| `image_small` | 62 | 50 (19 ở Chơi) |
| `image_reused` | 226 | 219 |

### Đề xuất cho content-editor (không sửa `.md`)

1. `co-the-cua-em/02` giỏ `tray_bend`: brief còn `[hình vẽ] … khuôn người nhìn nghiêng …`; đổi thành `[ảnh]` theo ảnh thật: bạn nhỏ ngồi xổm trên cỏ chụp xa, mặt khuất dưới mũ, đội mũ trắng đỏ, áo hồng; thêm "Từ khoá tìm ảnh (EN): child squatting on grass from a distance". `alt` "A child squatting down" · "Bạn nhỏ ngồi xổm" vẫn đúng.
2. `thoi-tiet-va-cac-mua/02` giỏ `tray_spring`: ảnh là cây sồi (oak), không phải bàng/xoan/sấu; brief nêu ví dụ cây có thể ghi "ví dụ cây sồi"; `alt` "A tree full of new green leaves" vẫn đúng.
3. `cay-quanh-em/06` `tray_round`: ảnh hồ sen Shinobazu (Tokyo), lá nổi có mép lượn sóng; `alt` "A big round leaf on a pond" đúng. `[CẦN KIỂM]` loài: lá có giọt nước tròn (hiệu ứng lá sen), hồ nổi tiếng trồng sen, designer cho là *Nelumbo nucifera*.
4. `chuoi-thuc-an/04` `tray_eats_plants`: sửa brief trỏ thẳng `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi` (brief hiện trỏ `explore_graze` bài một, một mục đã là `same_as`). `chuoi-thuc-an/04` `tray_grass`, `lon-len/02` `q2_kitten`, `lon-len/04` `q3_cabbage`, `q3_nest`: brief trỏ bản crop khác khung; có thể giữ chữ (ảnh như nhau), mục chọn ảnh đã trỏ bản đúng khung.
5. `cay-quanh-em/02` `tray_pale`: chọn phương án ở trên.

### Còn chưa chắc

- `lon-len/04` hình ghép `explore_frog` có phần `q4_eggs`; ảnh đó nay crop 5:2. `images fetch` báo hình ghép "đã có" (không lỗi); nếu `build` báo phần ghép đổi thì chạy lại `images fetch` cho file đó, hoặc đổi phần sang `arrange_eggs`.
- Các bài Explorer content-editor đang sửa (E1a): khoá đổi tên sau lượt này sẽ thành chỗ trống mới; chạy lại `images search --cache-only` để đếm.

## Spec đường bay vào giỏ (SK-090)

*designer 01/12, duyệt số ios-dev đặt ở commit `0696bc3`. Bảng này giống hệt ở SK-071 và SK-079; nguồn số trong code: `PlayDragMetrics` (`Views/PlayDragParts.swift`), `FlightPath`, `BasketNod`, `SortBasketLook.discShift`, `OneBasketMetrics.discShift`. Áp cho cả màn một giỏ (Explorer, `OneBasketSortStep`) và màn hàng giỏ (Discoverer, `SortStep`). Thay dòng "thẻ bay vào miệng giỏ 220 ms rồi `pop`" của spec cũ.*

| Thông số | App hiện tại (`0696bc3`) | Spec duyệt | Lý do |
| --- | --- | --- | --- |
| Hình đường bay | Một cung bậc hai; điểm khống chế ở giữa theo chiều ngang, cao hơn đầu cao hơn của hai đầu | **Giữ** | Một cung, không gãy, không đi ngược sang ngang: mắt bé 5–7 bám được một đường. Giống tay đặt mảnh giấy vào giỏ, hợp style E |
| Độ cao cung | 22 % khoảng cách, tối đa 56 pt (`flightArc`, `flightArcMost`) | **Giữ 22 %, tối đa 56 pt** | Từ kệ lên giỏ (~350–450 pt) cung chạm trần 56: thẻ nhô lên khỏi miệng giỏ rồi rơi vào, đọc ra là "bỏ vào giỏ". Thả gần giỏ (~60–120 pt) cung chỉ 13–26 pt, không vòng vô ích. Cao hơn 56 thì thẻ đè lên hàng lời và linh vật |
| Thời lượng bay khi chạm (từ ô kệ hoặc xem to) | 340 ms (`flight`) | **Giữ 340 ms trên iPhone (compact). Đổi: 420 ms trên iPad (regular width)** | iPhone: ~1,0–1,3 pt/ms trung bình, mắt bé theo kịp; 220 ms cũ là nguyên nhân Duy thấy "nhảy". 8 thẻ × 340 ms ≈ 2,7 s chuyển động cả lượt, không chậm. iPad đường dài ~550–700 pt: 340 ms là ~2 pt/ms, đỉnh tốc độ gần gấp đôi, lại thành "nhảy"; 420 ms đưa về ~1,5 pt/ms. 8 thẻ ≈ 3,4 s, vẫn ổn |
| Thời lượng bay khi thả (ngón tay đã ở gần giỏ) | 260 ms (`flightFromDrop`) | **Giữ 260 ms, mọi cỡ màn** | Đường ngắn, bé đã tự đưa thẻ tới; dài hơn thì thấy trễ sau khi nhấc tay |
| Đường cong thời gian | `timingCurve(0.45, 0, 0.25, 1)`, ease-in-out | **Giữ** | Khởi đầu êm, frame đầu chỉ nhích ít (sửa lỗi "đi nửa đường trong frame đầu" của đường cong 0.2/0.8 cũ), cuối đặt xuống nhẹ như tờ giấy |
| Cỡ và độ nghiêng khi bay | Co tuyến tính theo tiến độ từ cỡ lúc bay (1 khi chạm; 1,08 nhấc hoặc 0,7 trên giỏ khi thả) về cỡ đĩa; nghiêng −3° về 0° | **Giữ** | Tới miệng giỏ thẻ đã đúng cỡ đĩa, không đổi cỡ sau khi đáp |
| Đĩa nhường chỗ | Các đĩa trong giỏ dịch sang chỗ mới trong lúc thẻ bay, 240 ms ease-in-out (`discShift`) | **Giữ** | Xong trước khi thẻ đáp (240 < 260 < 340), nên không có gì dịch ngang sau khi đáp |
| Đĩa hiện khi thẻ đáp | Đĩa mới chạy `pop` (380 ms, cỡ 0,4 → 1,12 → 1, mờ → rõ) ngay khi thẻ bay biến mất | **Đổi: đĩa đến bằng đường bay thì hiện ngay đúng cỡ, không `pop`.** `pop` chỉ giữ cho đường không có cú bay (thiếu khung, nhánh dự phòng) | Thẻ bay đã co đúng cỡ đĩa; `pop` bắt đầu từ 0,4 nên đĩa co lại rồi nở ra lần nữa, thành "đáp hai lần", đúng kiểu lỗi Duy chê 30/11. Đánh dấu đáp đã có nảy giỏ và vòng lá tre 0,9 s. *(Đọc từ code, chưa xem trên máy)* |
| Nảy giỏ khi đáp | Scale 1,04, neo đáy giỏ (`basketNod`) | **Giữ 1,04, neo đáy** | Giỏ giấy "nhận" thẻ, đủ thấy mà không thành nhún; neo đáy nên giỏ không bay lên |
| Thời lượng nảy | 300 ms: lên 120 ms (cubic), về 180 ms (`SpringKeyframe`, `basketNodDuration` 0.3) | **Giữ 300 ms** (ticket ghi 260 ms là nhầm: 260 ms là bay khi thả) | Chạy sau khi đáp, không khoá chạm, không làm chậm lượt kế. Giấy không đàn hồi: tester xem lúc về không lún dưới 1 |
| Trượt về chỗ (thả ngoài giỏ, xếp sai) | 280 ms, `timingCurve(0.2, 0.8, 0.2, 1)` (`slideBack`) | **Giữ** | Khớp spec SK-071/SK-079 (280 ms). Ngoài phạm vi đường bay, ghi để một nguồn |
| Giảm chuyển động | Không bay, không nảy, đĩa không dịch, không `pop`; đĩa hiện ngay ở chỗ mới | **Giữ** | Vẫn còn vòng lá tre 0,9 s và lời đọc, đủ báo đúng. Trượt về chỗ cũng tắt (thẻ về ngay) |
