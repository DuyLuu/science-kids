# SK-075 · Explorer theo G1–G5 (7 bài) và sửa chữ `content/TEMPLATE.md`

Trạng thái: review (**28/11: PM nghiệm thu đợt 3 của SK-074, 11/11 tiêu chí; chỉ còn phần của Duy, xem "Nghiệm thu PM (28/11)" cuối ticket**) · Lịch sử: (todo 27/11; 27/11 lượt 3: bắt đầu, chạy song song đợt 4 của SK-074, mục B làm trước) · Ngày: 2026-11-27 (nghiệm thu 28/11) · Phụ trách: content-editor; phiên chính (`validate`, TTS, build, danh mục); pm (`syllabus.md` khi đổi tên bài) · Tester: tester
Nguồn: `docs/audit-template-2026-11-27.md` mục 3, 4 (ý 3, 6), 8 (câu 1, 2); `docs/discoverer-review-2026-11-20.md` G1–G5 (dòng 17–21) và mục 8.4 (ghi chú Explorer E5/2–4, E9/3); [SK-063](SK-063-discoverer-pilot-generic-fixes.md) (cách sửa Discoverer theo G1–G5); [SK-070](SK-070-learn-listen-gate-and-fact.md) Quyết định 26–29, 44; [SK-062](SK-062-discoverer-catalog-2026-11-20.md) (bài mẫu chuẩn); kế hoạch [SK-074](SK-074-update-old-lessons-to-template.md) đợt 4.

Duy 27/11 trả lời câu "Có áp G1–G5 ngược cho Explorer không?": "có". Duy kết luận: "tóm lại lại cập nhật lại những bài cũ theo những ý đã chốt mới, những changes mới."

## Mục tiêu

Bé 5–7 học Explorer gặp tên bài, Mục tiêu và ý chính nói về tự nhiên chung của thế giới, giống Discoverer sau SK-063. Biên tập có một `TEMPLATE.md` không còn câu trái với luật hiện hành.

## Phạm vi

### A. Bảy bài Explorer (content-editor)

| Bài | File | Lệch đã thấy (bản rà 27/11) |
| --- | --- | --- |
| #2/7 | `content/explorer/sinh-vat-song-o-dau/07-bao-ve-nhung-noi-song-nho.md` | Tên *Bảo vệ những nơi sống nhỏ*: cần xem theo G3 (bài hành vi, lối sống) |
| #4/3 | `content/explorer/noi-song-tren-trai-dat/03-rung-mua-nhiet-doi.md` | Ý chính 2 "Vietnam has rainforests. The Amazon is huge." (lệch nhẹ G2) |
| #5/2 | `content/explorer/thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he.md` | Ý chính 2 có hoa đào, Tết; mùa nói theo miền |
| #5/3 | `content/explorer/thoi-tiet-va-cac-mua/03-mua-thu-va-mua-dong.md` | Mùa nói theo miền |
| #5/4 | `content/explorer/thoi-tiet-va-cac-mua/04-mua-mua-va-mua-kho.md` | Mùa nói theo miền ("In the south" ở câu chính, SK-070 Quyết định 27) |
| #5/5 | `content/explorer/thoi-tiet-va-cac-mua/05-muoi-hai-thang.md` | Ý chính 3 có Tết, nghỉ hè |
| #9/3 | `content/explorer/nui-song-va-bien/03-dong-bang-va-ruong-lua.md` | Tên bài "Đồng bằng và ruộng lúa"; ý chính 3 |

Với mỗi bài:
1. **Sửa theo G1–G5 như SK-063 đã làm với Discoverer.** Tên bài, Mục tiêu, ý chính nói ý chung của thế giới. Ví dụ Việt Nam (Tết, hoa đào, hoa mai, ruộng lúa, mùa theo miền) chỉ được giữ **bên trong** ô Học, quiz, và phải đứng cạnh ví dụ ở nơi khác, không là ví dụ duy nhất của một ý. Mùa: dạy "có nơi bốn mùa, có nơi mùa mưa và mùa khô" như một ý chung, không chia theo miền Việt Nam. #2/7: content-editor đề xuất một trong ba cách: giữ (nếu bài dạy về nơi sống, không dạy hành vi), đổi góc sang một ý tự nhiên, hay chuyển lời dặn thành một ô "Cùng người lớn" (G3). Ghi lý do.
2. **Giữ số bài, `slug`, `id`, `lesson_id`.** Slug là khoá nội bộ, không đổi (như `da-va-dat/09-cac-loai-dat-o-viet-nam`).
3. **Hệ quả phải xử lý trong cùng lượt**, ghi thành bảng (bài, chỗ, đổi gì):
   - ô Học và `fact` của ô liên quan (lô 0–4 của SK-070). Câu `fact` đổi thì theo luật B2 và Quyết định 21–41 của SK-070, có 2 nguồn mở được;
   - quiz, Khởi động trỏ tới (`recall_from.lesson`), `hint`, `feedback`, lời giải thích;
   - khay Chơi: chỉ sửa chữ khi khay nhắc ý bị bỏ. Không đổi cấu trúc khay, vì SK-071 bước 2 sẽ thay khay;
   - bảng ghép ý chính: chạy `validate --key-points` nếu SK-069 mục 7 đã có; chưa có thì tính tay theo TEMPLATE luật 4;
   - `_topic.md` (ví dụ bắt buộc, lời dặn, ghi chú) và `content/syllabus.json` (tên bài, phiên chính sửa);
   - SK-070 Quyết định 27, 28 (Tết, hoa mai ở #5) có thể không còn đúng sau lượt này: ghi rõ cái nào thay.
4. **Không thêm ảnh mới nếu không bắt buộc.** Ví dụ thế giới mới cần ảnh thì ghi brief theo TEMPLATE; designer tìm ảnh trong lượt này (luật ảnh 6–13).
5. *(thêm 27/11 lượt 3, SK-074 luật 2)* **Dọn 3 chỗ "Dùng lại hình" hai chặng ở `thoi-tiet-va-cac-mua/02`** (`w1` dòng 49, `q1_lotus` 369, `q3_dry` 431; tester SK-070 lô 4 đếm), theo cách của SK-070 "Bổ sung brief lô 4" mục 5′. Các cảnh báo ảnh khác của 7 bài để đợt 10. Riêng cảnh báo ghép ý chính (`key_point_picture`) của 7 bài sửa trong lượt này (tiêu chí ghép ý chính).
6. *(thêm 27/11 lượt 3)* **Không sửa `TEMPLATE.md` cùng lúc với đợt 4:** làm mục B trước 7 bài, báo phiên chính khi xong, vì content-editor đợt 4 (SK-071) chờ mốc này để thêm khung `sort_into_groups`.

### A′. Quét không sót (tester)

Quét bằng máy tên bài, Mục tiêu, ý chính của cả 64 bài Explorer. Tìm: Việt Nam, Vietnam, Tết, miền, Hà Nội, Sài Gòn, Huế, ruộng, lúa, mâm cơm, nghề, dụng cụ, an toàn, bảo vệ, giữ gìn, và các tên riêng Việt Nam. Ghi kết quả vào ticket. Thấy bài lệch ngoài 7 bài ở mục A thì báo PM; không tự mở rộng phạm vi (phạm vi (b) PM chốt 27/11).

### B. `content/TEMPLATE.md` (content-editor)

1. Dòng 3: bài mẫu chuẩn là `content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md` (Duy chốt ở SK-062). Bỏ *Ăn uống lành mạnh* (đã lưu kho). Sửa luôn ví dụ ở dòng 8.
2. Dòng 53 "Dùng ví dụ quen với trẻ Việt Nam…": viết lại theo G5.
3. Thêm một đoạn riêng **G1–G5** ở mục A, chép đúng định nghĩa ở `docs/discoverer-review-2026-11-20.md` dòng 17–21. Áp cho mọi nhóm tuổi.
4. Dòng 127 và dòng 506: lời Na và nhãn "Challenge: check Na's idea" chỉ áp cho Discoverer và Scientist. Explorer không có lời Na (0/64 bài, đúng thiết kế).
5. Luật ảnh 9: thêm **ngoại lệ chủ đề cơ thể người** (PM chốt 27/11, bản rà câu 2). Áp cho Explorer #6 *Cơ thể của em*, Discoverer #3 *Hô hấp*, #4 *Não bộ và giác quan*:
   - bộ phận cơ thể (tay, chân, mũi, tai, mắt, lưỡi, da) được làm chủ thể khi đó là điều bài dạy;
   - không thấy mặt người nhận ra được, nhất là trẻ em;
   - không chữ, nhãn; không vết thương, bệnh;
   - luật 10 (đúng khoa học) vẫn áp.
6. Không sửa đoạn `fact` (SK-076 thêm phần Discoverer) và đoạn khay Chơi Explorer (SK-071 thêm `sort_into_groups`). Hai ticket đó sửa TEMPLATE sau ticket này, không sửa cùng lúc.
7. *(thêm 27/11 lượt 2, SK-069 Quyết định 9)* Luật ảnh 11, gạch "Trong một lượt Quiz (sáu câu), một ảnh chỉ hiện một lần…": nói rõ lượt là **Khởi động + Quiz**, và thêm ngưỡng theo nhóm tuổi:
   - Discoverer, Scientist: một ảnh hiện một lần;
   - Explorer: tối đa hai lần, ở hai câu hỏi hai điều khác nhau; lần sau không để bé trả lời bằng cách nhớ đáp án câu trước;
   - mọi nhóm tuổi: ảnh không vừa là lựa chọn câu này vừa là thẻ câu khác (luật 7); máy báo `option_and_card`.
8. *(thêm 27/11 lượt 2, SK-069 Quyết định 8 và 12)* Luật ảnh 4 (ghép ý chính): thêm một câu "Bảng 'Ghép ý chính' lấy từ `validate --key-points`, không đếm tay."

### C. Phiên chính
- `validate` (0 lỗi), `tts` EN và VI cho chuỗi đổi, `build --require-lang en,vi`, `check-pack`.
- Sửa tên bài trong `content/syllabus.json` (#9/3 và bài khác nếu đổi tên).
- Mở một bài đã sửa trên iPhone 16, một lần (luật chạy test của SK-070 mục G).

### D. PM
- Đổi tên bài trong `syllabus.md` (và `syllabus-lessons.md` nếu có tên đó).
- Ghi vào SK-058 (#9), SK-050 (#5), SK-048 (#4) những gì đổi.

## Ngoài phạm vi

- Explorer bài khác ngoài 7 bài, trừ khi tester báo và PM mở thêm.
- Đổi cấu trúc khay Chơi (SK-071).
- Discoverer: đã sửa ở SK-063.
- Sửa ảnh không liên quan đến ví dụ bị đổi (SK-077).

## Tiêu chí nghiệm thu

- [x] Tên bài, Mục tiêu, ba ý chính của 7 bài không còn "Vietnam", "Việt Nam", "Tết", "miền", "ruộng lúa". Kiểm bằng grep trên phần đầu mỗi bài. *(tester đợt 3: A′ lượt 2 còn 5 dòng, đều báo nhầm "job" và "ruộng đồng". PM 28/11)*
- [x] Mỗi ô Học có ví dụ Việt Nam thì ô đó, hoặc ô cùng ý, có thêm ít nhất một ví dụ ở nơi khác. Tester đối chiếu, liệt kê từng ô. *(đạt ở mức "ô cùng ý"; ô Spring #5/2 thêm ví dụ nơi khác trong ô là việc tuỳ chọn ở đợt 10. PM 28/11)*
- [x] Bảng hệ quả (mục A3) có trong ticket. Mọi câu quiz, Khởi động trỏ tới ý đã đổi vẫn có căn cứ ở chỗ bé nghe được (đối chiếu như bảng B4 của SK-070). *(tester đọc tay 13 hàng. PM 28/11)*
- [x] `fact` đổi (nếu có) có 2 nguồn mở được, ≤ 8 từ EN, tester mở link. *(không `fact` nào đổi. PM 28/11)*
- [x] Ghép ý chính của 7 bài: mỗi ý chính ghép đúng ô của mình (máy SK-069 mục 7, hoặc bảng tính tay có trong ticket). *(`--key-points` 0 cảnh báo ở 7 bài + #5/6. PM 28/11)*
- [x] Kết quả quét A′ có trong ticket.
- [x] `TEMPLATE.md` đã sửa đủ các điểm 1–5, 7, 8 ở mục B. Tester đọc lại, không còn câu trái với G1–G5 hay với luật ảnh hiện hành.
- [x] `validate` 0 lỗi; `check-pack` OK; clip VI đổi có trong danh sách nghe cho Duy (`docs/tasks.md` mục 5). *(phiên chính 28/11: `validate` 0 lỗi, 270 cảnh báo; `check-pack` OK, 2523 ảnh, 0 lỗi; 40 clip ở thư mục `sk074-r34-nghe-vi`, PM ghi vào `docs/tasks.md` mục 5. PM 28/11)*
- [x] `content/syllabus.json`, `syllabus.md` khớp tên bài mới. App hiện tên mới ở Chủ đề #9 trên iPhone 16. *(`syllabus.json` khớp; PM sửa `syllabus.md` (nhật ký), `syllabus-lessons.md`, `docs/oak/` 28/11; UI test `testRound3TitlesAndWeather02` pass trên iPhone 16. PM 28/11)*
- [x] Tester 0 lỗi chặn. *(2 lỗi không chặn, content-editor đã sửa 28/11)*
- [x] *(27/11 lượt 3)* `reuse.py` trên `thoi-tiet-va-cac-mua/`: 0 chỗ hai chặng ở bài 02.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- Chạy **sau** SK-070 lô 4, vì lô 4 sửa `nui-song-va-bien/03` (SK-070 Quyết định 44 giữ `fact` bài này không dựa vào lúa, ruộng).
- Chạy **trước** SK-071 bước 2: giỏ phải dựng trên ý chính đã chốt.
- Lô 3 của SK-070 (`thoi-tiet-va-cac-mua/05`, `_topic.md`) chưa commit: content-editor sửa trên bản hiện tại.
- Nên có SK-069 mục 7 trước để kiểm ghép ý chính bằng máy; không chặn.

**Quyết định đã ghi** (PM 27/11, chế độ auto)
1. Phạm vi (b): 7 bài cộng một lượt quét máy. Đề xuất gốc là "làm cùng SK-071 bước 2"; nay tách thành ticket chạy trước, vì bước 2 còn chờ Duy thử mẫu #1, và ý chính phải chốt trước giỏ.
2. Ngoại lệ luật ảnh 9 cho chủ đề cơ thể người như mục B5.
3. Đổi tên bài (#9/3) thuộc tiêu chí Duy đã đồng ý (G1–G5), nên PM chốt tên theo đề xuất của content-editor, như SK-063 đã làm. Duy muốn tên khác thì nói khi review.

**Câu hỏi còn mở**
- (content-editor → PM) Tên mới của #9/3 (EN, VI) và cách xử lý #2/7: đề xuất ghi vào ticket, PM chốt.

## Content-editor (đợt 3)

Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Không chạy lệnh, không mở link, không commit.

**Mục B TEMPLATE xong 27/11** (trước khi mở bảy bài; giờ: phiên chính ghi lúc nhận báo, agent không có đồng hồ). Đã sửa B1, B2, B3, B4, B5, B7, B8. Không đụng đoạn `fact` và đoạn khay Chơi (B6). Content-editor đợt 4 được sửa đoạn khay Chơi từ mốc này.

### 1. `content/TEMPLATE.md` mục B

| Điểm | Chỗ | Đã làm |
| --- | --- | --- |
| B1 | dòng 3, 8, 14–15 | Bài mẫu chuẩn: `discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md` (SK-062 Quyết định 15); bỏ *Ăn uống lành mạnh*; ví dụ file mới và hai lệnh `validate`, `ids` đổi sang `be-mat-trai-dat` |
| B2 | "Chữ cho trẻ" | Câu "Dùng ví dụ quen với trẻ Việt Nam…" viết lại theo G5 (ví dụ chung trước; ví dụ Việt Nam bên trong ô Học, quiz, đứng cạnh nơi khác, không lên tên bài, Mục tiêu, ý chính). Sửa thêm gạch "Bối cảnh Việt Nam khi bài cần" ở đoạn **Hình** cho khỏi trái G5 |
| B3 | mục A, đoạn mới ngay trước "Chữ cho trẻ" | "Bài nói về tự nhiên chung (G1–G5)": chép đúng G1–G5 của `docs/discoverer-review-2026-11-20.md` dòng 17–21, áp mọi nhóm tuổi, kèm bốn dòng "cách áp khi soạn" (rút từ SK-063, SK-075) |
| B4 | Quiz (dòng câu 6 lời Na) và mục C (`instruction` câu `true_false`) | Lời Na và nhãn "Challenge: check Na's idea" chỉ Discoverer, Scientist; thêm dòng "Explorer không có lời Na (0/64 bài, đúng thiết kế)" |
| B5 | luật ảnh 9 | Ngoại lệ chủ đề cơ thể người (Explorer #6, Discoverer #3, #4), bốn gạch như ticket |
| B7 | luật ảnh 11 | Tên luật nói "quá số lần cho phép"; "lượt" là Khởi động + Quiz; Discoverer, Scientist một lần; Explorer tối đa hai lần, hai câu hai điều khác nhau, có ví dụ không đạt; mọi tuổi không vừa lựa chọn vừa thẻ (`option_and_card`); máy chỉ báo Explorer khi từ ba lần |
| B8 | luật ảnh 4 | Thêm "Bảng 'Ghép ý chính' lấy từ `validate --key-points`, không đếm tay.", kèm tên hai cảnh báo `no_shared_words`, `same_best_group` |

### 2. Bảng đổi từng bài

Chuẩn: tên bài, Mục tiêu, ba ý chính không còn "Vietnam", "Việt Nam", "Tết", "miền", "the north/south", "ruộng lúa"; mùa dạy như ý chung (có nơi bốn mùa, có nơi ấm áp có mùa mưa và mùa khô). Mỗi file có dòng `> SK-075 (27/11…)` ghi chữ cũ và lý do.

| Bài | Tên bài | Mục tiêu | Ý chính | Ô Học, câu khác |
| --- | --- | --- | --- | --- |
| #2/7 `sinh-vat-song-o-dau/07` | "Protecting microhabitats" → **"What tiny animals need" · "Con vật nhỏ cần gì"** | "I can help keep tiny habitats safe." → "I can say what tiny animals need." · "Em nói được con vật nhỏ cần gì." | 1 giữ; 2 "We can keep tiny habitats safe." → "Piles of sticks and leaves are hiding places." · "Đống cành và lá khô là chỗ trốn."; 3 "Tiny animals need different kinds of places." → "Worms like damp places. Butterflies like sunny flowers." · "Giun thích chỗ ẩm. Bướm thích hoa đầy nắng." | ô Wild corner "Leave some leaves and sticks for bugs." → "Bugs hide in leaves and sticks." · "Côn trùng trốn trong lá khô và cành cây."; ô Flowers and water "Flowers help butterflies. Water helps birds." → "Butterflies visit sunny flowers. Birds drink water." · "Bướm bay tới hoa đầy nắng. Chim uống nước."; khay: `prompt`, `start`, `balanced` (mục 4) |
| #4/3 `noi-song-tren-trai-dat/03` | giữ | giữ | 2 "Vietnam has rainforests. The Amazon is huge." → "Rainforests grow in many places. The Amazon is huge." · "Rừng mưa nhiệt đới có ở nhiều nơi. Rừng A-ma-dôn rất rộng." | không |
| #5/2 `thoi-tiet-va-cac-mua/02` | giữ | giữ | 1 "In the north, a year has four seasons." → "Some places have four seasons a year." · "Có nơi một năm có bốn mùa."; 2 "Spring gets warmer. Peach trees bloom at Tet." → "Spring gets warmer. Many trees bloom." · "Mùa xuân trời ấm dần. Nhiều cây nở hoa." | ô Four seasons "The north has spring, summer, autumn and winter." → "Some places have spring, summer, autumn and winter." · "Có nơi có mùa xuân, mùa hè, mùa thu và mùa đông."; ô Summer "Flame trees bloom red in summer." → "Flame trees bloom red in the hot summer." · "Hoa phượng nở đỏ vào mùa hè nóng nực." (ghép ý ba); ví dụ một ô Four seasons (không đọc) thêm Luân Đôn; ba dòng "Dùng lại hình" (mục 5) |
| #5/3 `thoi-tiet-va-cac-mua/03` | giữ | giữ | giữ (vốn sạch) | q6 `explanation_correct` "Hanoi winters are cold, without snow." → "Many places have cold winters with no snow." · "Nhiều nơi mùa đông lạnh mà không có tuyết."; `explanation_wrong` "This is false. Hanoi is cold, but has no snow." → "This is false. This winter street has no snow." · "Câu này sai. Phố mùa đông này không có tuyết." |
| #5/4 `thoi-tiet-va-cac-mua/04` | giữ | giữ | 1 "In the south, a year has two seasons." → "Some warm places have rainy and dry seasons." · "Có nơi ấm áp một năm có mùa mưa và mùa khô."; 2 "The rainy season often has afternoon rain." → "Dark clouds often bring rain in the afternoon." · "Chiều chiều, mây đen thường mang mưa tới." (ghép ý) | ô Rainy season "In the south, heavy rain falls, then stops." → "In warm places, heavy rain falls, then stops." · "Ở những nơi ấm áp, mưa to trút xuống rồi tạnh."; ví dụ một (không đọc) "like Ho Chi Minh City or northern Australia"; q6 `hint`, `explanation_correct`, `explanation_wrong`, `feedback_true` thôi nói "the south" (mục 8) |
| #5/5 `thoi-tiet-va-cac-mua/05` | giữ (xem câu 4 mục 10) | giữ | 2 "After December, January comes again." → "After December, the year starts again." · "Hết tháng Mười Hai, một năm lại bắt đầu." (ghép ý); 3 "Every year has Tet and a summer holiday." → "Special times, like summer holidays, come every year." · "Năm nào cũng có những dịp đặc biệt, như nghỉ hè." | ô Back to school "After summer, a new school year starts." → "School starts again when summer ends." · "Hết hè, em lại đi học." (để ý hai không nhắm ô này) |
| #9/3 `nui-song-va-bien/03` | "Plains and rice fields" → **"Plains" · "Đồng bằng"** | giữ | 3 "Rice fields, villages and towns are on plains." → "Farms, villages and towns are on plains." · "Trên đồng bằng có ruộng đồng, làng xóm và phố xá." | không (ô Rice fields giữ bên trong Học) |
| #5/6 `thoi-tiet-va-cac-mua/06` (hệ quả) | giữ | giữ | 3 "We dress to suit each season." → "We dress for hot days and cold days." · "Ngày nóng, ngày lạnh, mình mặc khác nhau." (ghép ý) | ô `explore_north` nhãn "North" · "Miền Bắc" → "Four seasons" · "Bốn mùa", câu → "In some places, the weather has four seasons." · "Có nơi, thời tiết một năm có bốn mùa."; ô `explore_south` nhãn "South" · "Miền Nam" → "Rainy and dry" · "Mùa mưa, mùa khô", câu → "Some warm places have rainy and dry seasons." · "Có nơi ấm áp một năm có mùa mưa và mùa khô."; ô `explore_again` "Peach trees bloom again every spring." → "Spring comes back every year." · "Năm nào mùa xuân cũng quay lại." (ghép ý); khay nhóm "Winter in the north" → "Cold winter" · "Mùa đông lạnh", "Rainy season in the south" → "Rainy season" · "Mùa mưa"; ví dụ (không đọc) thêm Luân Đôn, miền bắc nước Úc |

Key, `id`, slug, số bài, ảnh, `fact` không đổi ở mọi file. Không thêm ảnh mới, không cần designer.

### 3. Đề xuất cho PM (coi như chốt theo Quyết định 3)

- **#9/3: "Plains" · "Đồng bằng".** Lý do: gọi đúng địa hình bài dạy (ý chính một "A plain is wide, flat land."); khuôn một danh từ như bài 6 "Caves" · "Hang động"; bỏ "ruộng lúa" (G2, G5) mà không thêm ý mới. Mục tiêu "I can tell what a plain looks like." đã chung, giữ. Đã cân nhắc "Wide, flat plains" (trùng ý chính một) và "Plains and big rivers" (lấn bài 4 *Sông và hồ*).
- **#2/7: cách (b) đổi góc sang ý tự nhiên, giữ một ô "Cùng người lớn" (ý của cách c).** Lý do không "giữ": bài cũ dạy hành vi (tên, Mục tiêu, ý chính hai, ba trong bốn ô là việc bé làm), trái G3. Lý do không viết lại hẳn: ô Rubbish (điều làm hại) và ô Look gently (lời dặn nhìn cùng người lớn) đã đúng; chỉ cần đổi tên, Mục tiêu, hai ý chính, hai câu chính ô và ba lời khay, không ảnh mới, không đổi Quiz. Tên mới **"What tiny animals need" · "Con vật nhỏ cần gì"**: bài ôn (`review`) gom bài 4–6 ở mức "con vật nhỏ cần chỗ trốn, chỗ ẩm hay chỗ nắng; rác, lửa làm hại". **Lệch sườn có ghi** (lesson nguồn `protecting-microhabitats`): giữ ý điều làm hại, điều con vật cần, bỏ góc "bé bảo vệ"; đã ghi ở bài và `_topic.md`.

### 4. Bảng hệ quả (A3)

| Bài | Chỗ | Ý đổi | Xử lý |
| --- | --- | --- | --- |
| #5/2 | q1 "Which flower blooms at Tet?", q5 "It is Tet. Which season is it?" | Ý chính hai thôi nói hoa đào, Tết | Căn cứ vẫn là câu chính ô Spring ("Peach trees bloom in spring, at Tet."), giữ (ví dụ Việt Nam bên trong Học, đứng cạnh `fact` ong vùng ôn đới). Không đổi |
| #5/2 | q2, q6, `cay-quanh-em/07` w1 (hoa sen mùa hè), `thoi-tiet-va-cac-mua/03` w1 (hoa phượng mùa hè), `/06` w2 (ngày hè dài) | ô Summer thêm "hot"; ý chính ba giữ | Căn cứ còn nguyên (`fact` sen, câu chính phượng, ý chính ba). Không đổi file nào |
| #5/2 | `/05` w2 "Peach trees bloom in summer." (Sai) | ô Spring giữ | Không đổi |
| #5/3 | q6 `winter_means_snow`; `_topic.md` `correction` | Hà Nội là ví dụ duy nhất của ý sửa | `explanation_correct` = `correction` mới "Many places have cold winters with no snow."; `explanation_wrong` trỏ ảnh. Câu vẫn DOK 2 (suy từ ảnh phố không tuyết, gợi ý "Look at the ground") |
| #5/3 | `/04` w1 (khăn len mùa đông) | không đổi ý | Không đổi |
| #5/4 | q6 `four_seasons_everywhere`; `_topic.md` `correction` | "the south" bỏ | `hint` trỏ câu chính ô Rainy season mới ("warm places, heavy rain"), giải thích nói "Some places…"; DOK 2 giữ (bé ghép "Some places have spring, summer…" bài 2 với hai ô mùa mưa, mùa khô) |
| #5/4 | q4 "What comes after heavy rain?" | ý chính hai đổi sang mây đen | Ý chính chỉ đọc ở Tổng kết, sau Quiz. Căn cứ q4 vẫn là câu chính ô Dark clouds, Rainy season. Không đổi |
| #5/4 | `nui-song-va-bien/03` w2 "Rain makes the rice fields dry.", `/05` w1 (bình tưới cây mùa khô) | ô Rice fields, Dry season giữ | Không đổi |
| #5/4 | khay `has_limited` "That one is for cold winters." | ý "miền Nam ấm" thôi nói | Lời khay không có chữ miền; chỉ sửa dòng `>` |
| #5/5 | q4 thứ tự Tết → nghỉ hè → khai giảng | ô Back to school đổi câu | Câu mới vẫn nói "khi hè hết thì đi học", đủ căn cứ. `fact` "after summer" vẫn khớp |
| #5/5 | `/06` w1 "Which comes near the start of the year?" | ô Tet giữ | Không đổi |
| #5/5 | khay (Tết, nghỉ hè, khai giảng) | ý chính ba thôi nói Tết | Khay không nhắc ý bị bỏ ("special times"); không đổi chữ |
| #5/6 | q6 `same_weather_all_year`, q2, q5 | ô North, South, Again đổi | q6: dòng `>` sửa ("ô Rainy and dry"); q2 (DOK 1) nhớ câu chính mới "Spring comes back every year."; q5 (DOK 2) nay suy thật từ bài 2 (hoa đào mùa xuân) |
| #5/6 | khay hai nhóm có chữ miền | ý miền bỏ | Chỉ đổi `label` hai nhóm; key, món giữ |
| #5 | `_topic.md` | mọi chỗ trên | Hai `correction`, hai `note`, bảng Tổng quan, đoạn "Nơi, không chia theo miền" (thay đoạn "Miền"), đoạn câu chính đổi ở bài 2–6, hàng Tên gọi, bảng Chơi bài 6, bảng "Ghép ý chính" mới (dự kiến), mục Đúng khoa học, Còn mở số 8 |
| #4/3 | q3 "Vietnam has rainforests, too.", `noi-song-tren-trai-dat/04` w1 (con nào sống trên cây cao) | ý chính hai thôi nói Việt Nam | q3 dựa vào câu chính ô Rainforest in Vietnam (giữ, đứng cạnh ô The Amazon). `/04` w1 dựa vào ý chính ba (giữ). Không đổi file nào; `_topic.md` sửa dòng ý chính |
| #9/3 | `nui-song-va-bien/04` w1 "A plain is wide, flat land." (giải thích "Many plains have rice fields."), `/06` w3 "Which land is wide and flat?" | tên bài, ý chính ba | Căn cứ là ý chính một, câu chính ô Plain, ô Rice fields (giữ). Không đổi file nào. `_topic.md`: bảng bài, tên bài, bảng ghép, ghi chú G1–G5. Thẻ *Đồng bằng sông Cửu Long* giữ |
| #9/3 | `content/syllabus.json`, `syllabus.md` | tên bài | Phiên chính, PM |
| #2/7 | q3 "What helps butterflies?" | câu chính ô Flowers and water đổi | Câu mới "Butterflies visit sunny flowers." vẫn là căn cứ. Không đổi |
| #2/7 | q4 "Burning dry leaves helps tiny animals." (Sai) | câu chính ô Wild corner đổi | Câu mới "Bugs hide in leaves and sticks." là căn cứ rõ hơn. Không đổi |
| #2/7 | q5 (giun, chỗ tối ẩm), q6 `tiny_animals_same_place` (thằn lằn) | ý chính ba nói giun ẩm, bướm nắng | Ý chính chỉ ở Tổng kết; `fact` ô Look gently không nói "ẩm" (Quyết định 26 SK-070 giữ). q5, q6 vẫn DOK 2. Không đổi |
| #2/7 | q1 `explanation_correct` "Yes! Put rubbish in the bin.", q2 "We put the stone back after looking." | góc "bé bảo vệ" bỏ | Giữ: q2 gắn ô "Cùng người lớn"; q1 là một lời khuyên nhỏ trong quiz, không phải góc của bài (câu hỏi 2 mục 10) |
| #2/7 | khay | ý "cách giúp" bỏ | `prompt`, `start`, `balanced` đổi chữ (mục 2); cấu trúc, món, `has_limited` giữ |
| #2/7 | `content/syllabus.json`, `syllabus.md`, `_topic.md` | tên bài | Phiên chính, PM; `_topic.md` đã ghi |
| Mọi bài | `fact` | — | **Không đổi `fact` nào**; không cần nguồn mới, không cần agent web |

**SK-070 Quyết định 27, 28 sau lượt này:**
- Quyết định 27 (tám ví dụ bắt buộc #5), dòng "Rainy season: 'In the south' chuyển vào câu chính" **không còn đúng**: câu chính nay "In warm places, heavy rain falls, then stops." (G5). Dòng "Tet: … hoa đào ở câu chính bài 2" vẫn đúng (câu chính ô Spring giữ). Các dòng khác không đổi.
- Quyết định 28 (`explore_tet` "đỡ một phần") **vẫn đúng**, `fact` không đổi.

### 5. Dọn "Dùng lại hình" hai chặng ở `thoi-tiet-va-cac-mua/02`

| Chỗ (dòng sau sửa) | Trỏ cũ | Trỏ mới (gốc có ảnh thật) |
| --- | --- | --- |
| `w1` (dòng 51) | `q3_cloudy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay` | `explore_cloudy` ở bài `discoverer/thoi-tiet-va-thien-tai/nang-mua-gio-may` |
| `q1_lotus` (dòng 374) | `tray_lotus` (cùng bài) | `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` |
| `q3_dry` (dòng 436) | `q4_dry` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song` | `tray_dry_leaf` ở bài `discoverer/da-va-dat/hoa-thach-hinh-thanh-the-nao` |

Từ khoá, `alt`, key, `same_as` trong `content/images/` không đổi (`alt` ba chỗ đã trùng `alt` gốc). Ghi chú hoạ sĩ bài 2 sửa theo. Chỉ đọc file `goi-ten-va-nhom-dong-vat/01` để lấy gốc, không sửa.

### 6. Ghép ý chính dự kiến (chờ `validate --key-points`)

Tính theo `KeyPointPictures` (`LessonRecap.swift`, bản chép ở TEMPLATE luật 4). Máy báo 27/11 (`SK-069-canh-bao.tsv`): #5/2 ý 3, #5/5 ý 2, #5/6 ý 1–3 `no_shared_words`; #5/4 ý 1+2, #2/7 ý 1+3 `same_best_group`, #2/7 ý 2 `no_shared_words`. Sau lượt này, dự kiến **0 cảnh báo** ở 8 bài dưới.

| Bài | Ý một → ô (từ chung) | Ý hai → ô | Ý ba → ô |
| --- | --- | --- | --- |
| #2/7 | Rubbish (`rubbish`, `tiny`) | Wild corner (`stick`, `leav`, `hid`) | Flowers and water (`butterfly`, `sunny`, `flower`) |
| #4/3 | Rainforest in Vietnam (`rainforest`, `hot`, `rainy`) | The Amazon (`rainforest`, `amazon`) | Up in the trees (`liv`, `high`, `tre`) |
| #5/2 | Four seasons (`season`, `plac`) | Spring (`spr`, `tre`, `bloom`) | Summer (`summer`, `hot`) |
| #5/3 | Autumn (`autumn`, `cool`) | Winter (`winter`, `cold`) | Short days (6 từ) |
| #5/4 | Rainy season (`warm`, `plac`, `rainy`, `season`) | Dark clouds (`dark`, `cloud`, `often`, `afternoon`) | Dry season (5 từ) |
| #5/5 | Twelve months (`twelve`, `month`, `year`) | Tet (`year`, `start`; ô Back to school hoà 2, không hơn) | Summer holiday (`summer`, `holiday`; ô Tet hoà 2, không hơn) |
| #5/6 | Four seasons (`weather`, `season`) | Again and again (`com`, `back`, `year`) | Clothes (`hot`, `day`, `cold`) |
| #9/3 | Plain (4) | Near rivers (5) | Villages and towns (`villag`, `town`, `plain`) |

**Chỗ mong manh:** #5/5 ý hai và ý ba thắng nhờ luật "ô cùng thứ tự" khi hoà điểm 2–2. Nếu máy in khác bảng này, phiên chính gửi dòng `--key-points`; content-editor sửa câu (không sửa tay bảng). Bảng ở `thoi-tiet-va-cac-mua/_topic.md` (mới) và dòng ghép ở `nui-song-va-bien/_topic.md` ghi "dự kiến", chờ dán đè bằng bảng máy.

### 7. Chuỗi đổi (cho TTS EN và VI)

Mỗi dòng là một cặp `.en` + `.vi` cần sinh lại (trừ khi ghi khác).
- `sinh-vat-song-o-dau/07`: Tiêu đề; Mục tiêu; ý chính 2, 3; `explore_wild_corner.sentence`; `explore_flowers.sentence`; `tray.prompt`; `tray.messages.start`; `tray.messages.balanced`.
- `noi-song-tren-trai-dat/03`: ý chính 2.
- `thoi-tiet-va-cac-mua/02`: ý chính 1, 2; `explore_seasons.sentence`; `explore_summer.sentence`; `explore_seasons.examples.1` (ví dụ không đọc; chỉ sinh nếu pipeline sinh cho ví dụ).
- `thoi-tiet-va-cac-mua/03`: `q6.explanation_correct`, `q6.explanation_wrong`.
- `thoi-tiet-va-cac-mua/04`: ý chính 1, 2; `explore_rainy_season.sentence`; `explore_rainy_season.examples.1` (như trên); `q6.hint`, `q6.explanation_correct`, `q6.explanation_wrong`, `q6.feedback_true`.
- `thoi-tiet-va-cac-mua/05`: ý chính 2, 3; `explore_school.sentence`.
- `thoi-tiet-va-cac-mua/06`: ý chính 3; `explore_north.label`, `.sentence`, `.examples.3`; `explore_south.label`, `.sentence`, `.examples.3`; `explore_again.sentence`; `tray` nhóm `tray_north_winter.label`, `tray_south_rain.label` (nếu nhãn nhóm có clip).
- `nui-song-va-bien/03`: Tiêu đề; ý chính 3.
- `_topic.md` *Thời tiết và các mùa*: `correction` của `winter_means_snow`, `four_seasons_everywhere` (kiểu `Text`; trùng chữ `explanation_correct` q6 bài 3, 4).
- Không đổi: mọi `fact`, `alt`, `image.brief` (ba dòng mục 5 không qua TTS).

Ước tổng: khoảng 40 cặp chuỗi, 80 clip nếu tính cả ví dụ và nhãn nhóm.

### 8. Chữ VI nên nghe (danh sách nghe cho Duy, `docs/tasks.md` mục 5)

1. "Giun thích chỗ ẩm. Bướm thích hoa đầy nắng." (`sinh-vat-song-o-dau/07` ý ba): SK-070 từng gặp máy đọc "giun đất" thành "dùng đất"; nghe chữ "Giun" đầu câu.
2. "Côn trùng trốn trong lá khô và cành cây." và "Đống cành và lá khô là chỗ trốn." (cùng bài).
3. "Bướm bay tới hoa đầy nắng. Chim uống nước." (cùng bài).
4. "Con vật nhỏ cần gì" (tên bài, câu hỏi không dấu hỏi) và "Đồng bằng" (tên #9/3).
5. "Có nơi, thời tiết một năm có bốn mùa." và "Có nơi có mùa xuân, mùa hè, mùa thu và mùa đông." (hai chữ "có" liền nhau; nghe ngắt).
6. "Có nơi ấm áp một năm có mùa mưa và mùa khô." (dài, mười ba âm tiết).
7. "Chiều chiều, mây đen thường mang mưa tới." (láy "chiều chiều").
8. "Hoa phượng nở đỏ vào mùa hè nóng nực."
9. "Ngày nóng, ngày lạnh, mình mặc khác nhau."
10. "Hết hè, em lại đi học."
11. "Nhiều nơi mùa đông lạnh mà không có tuyết."
12. Ví dụ (nếu có clip): "như Hà Nội hay Luân Đôn", "như Thành phố Hồ Chí Minh hay miền bắc nước Úc".
EN nên nghe: "northern Australia", "London" (chỉ ở ví dụ).

### 9. Còn chưa chắc

- Ghép ý chính là tính tay; chờ `validate --key-points` (mục 6).
- Chưa chạy `validate`: số từ EN tự đếm; `note:` của hai misconception #5 dài một dòng (máy nhận một dòng).
- Chưa mở ảnh: câu mới không tả ảnh (luật 7 đã ghi ở từng dòng `>`); "Bugs hide in leaves and sticks." khớp brief ảnh đống cành lá khô.
- Thời lượng trang Học (luật `fact` 8): mọi trang đổi có chữ in EN 12–15 từ; câu VI dài nhất là ô Rainy season bài 4 ("Ở những nơi ấm áp, mưa to trút xuống rồi tạnh.", mười một âm tiết, hơn câu cũ một âm tiết). Phiên chính đo clip.
- `[CẦN KIỂM]` mới (ghi ở bài và `_topic.md`): hai cách chia mùa nói chung (bốn mùa ôn đới; mùa mưa, mùa khô nhiệt đới, ví dụ miền bắc nước Úc); nhiều nơi mùa đông lạnh không tuyết (Hà Nội, Hồng Kông); rừng mưa nhiệt đới có ở nhiều nơi.

### 10. Câu hỏi cho PM (đã chốt tạm theo đề xuất, chế độ auto)

1. **#9/3 tên "Plains" · "Đồng bằng"; #2/7 tên "What tiny animals need" · "Con vật nhỏ cần gì"** (mục 3). Phiên chính sửa `content/syllabus.json` cả hai bài; PM sửa `syllabus.md` (và `syllabus-lessons.md` nếu có). Ticket chỉ nói #9/3 đổi tên; #2/7 đổi tên là hệ quả của cách (b).
2. **#2/7 còn hai chữ hành vi trong quiz** (q1 `explanation_correct` "Put rubbish in the bin.", q2 đặt đá lại) và từ `core` `protect`. Đề xuất giữ (q2 thuộc ô "Cùng người lớn"; q1, `protect` không phải góc bài). Muốn sạch hơn thì đổi ở SK-071 bước 2 khi mở lại bài.
3. **#5/5 tên "Twelve months"** (tester góp ý: tháng là "thang đo"?). Đề xuất **giữ**: tháng ở đây là vòng thời gian tự nhiên của một năm, không phải dụng cụ hay thang đo; Duy 17/11 nói rõ gom "các tháng trong năm" vào chủ đề này.
4. **Ô "Tet" bài 5** vẫn là ví dụ Việt Nam (câu chính, `fact` hoa mai, q1, q3, q4, q5, kệ Chơi), đứng cạnh nghỉ hè, khai giảng. Đề xuất giữ ở SK-075; nếu muốn đổi thành ô "New Year" chung thì làm ở SK-071 bước 2 (cần nguồn `fact` mới). Ghi ở `_topic.md` Còn mở số 8.
5. `thoi-tiet-va-cac-mua/01` (ngoài phạm vi): ý một, ý ba bị máy báo `no_shared_words`; tester nhắc ghi chú `[CẦN KIỂM]` dòng 33 nói theo miền. Để đợt 10.

## Tester · quét A′ (đợt 3)

**Giờ quét: 27/11/2026, 19:45–19:55 (giờ VN).** Quét trên trạng thái repo lúc đó (nhánh `design/play-ui-discoverer`, chưa commit). Content-editor đang sửa 7 bài cùng lúc: lúc quét **cả 7 bài còn nguyên bản cũ** (ví dụ `noi-song-tren-trai-dat/03:29` vẫn là "Vietnam has rainforests."), nên số dưới đây là **số trước lượt sửa**. Quét lại sau khi content-editor xong là việc của mục "Tester đợt 3".

**Máy quét:** `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/scan_aprime.py` (kết quả đầy đủ: `…/scratchpad/aprime-out.txt`). Đọc `## Tiêu đề`, `## Mục tiêu`, `## Ý chính` của **64/64** bài `content/explorer/*/[0-9]*.md`, tách dòng chữ bé đọc (`en:`/`vi:`) khỏi dòng ghi chú `>` của biên tập. Nhóm từ khoá: tên riêng Việt Nam (Việt Nam, Vietnam, Tết/Tet, Hà Nội, Sài Gòn, Huế, Mê Kông, Cửu Long, sông Hồng, Hạ Long, Sa Pa, Đà Nẵng, Hội An, Phong Nha, Fansipan, Trường Sơn, hoa đào, hoa mai, bánh chưng, áo dài, nón lá, phở), vùng miền (miền, in the north/south/central, northern, southern), ruộng–lúa (ruộng, lúa, rice, rice field, paddy), mâm cơm, nghề–dụng cụ (nghề, dụng cụ, job(s), tool(s), worker), an toàn–bảo vệ (an toàn, bảo vệ, giữ gìn, safe, safety, protect\*, take care of). Lượt hai quét mọi chữ viết hoa giữa câu để bắt tên riêng không có trong danh sách.

**Số liệu:** 64 bài · **81 dòng khớp** = **23 dòng chữ bé đọc** + **58 dòng ghi chú `>`**.

| Bài | Dòng chữ bé đọc bị báo | Nhóm | Trong mục A? |
| --- | --- | --- | --- |
| #2/7 `sinh-vat-song-o-dau/07` | 14, 15 (tên bài), 19, 20 (Mục tiêu), 30, 31 (ý 2) | an toàn–bảo vệ (`protecting`, `bảo vệ`, `safe`, `an toàn`) | có |
| #4/3 `noi-song-tren-trai-dat/03` | 29, 30 (ý 2) | VN (`vietnam`, `việt nam`) | có |
| #5/2 `thoi-tiet-va-cac-mua/02` | 27, 28 (ý 1), 29, 30 (ý 2) | vùng miền (`in the north`, `miền`), VN (`tet`, `tết`) | có |
| #5/4 `thoi-tiet-va-cac-mua/04` | 26, 27 (ý 1) | vùng miền (`in the south`, `miền`) | có |
| #5/5 `thoi-tiet-va-cac-mua/05` | 31, 32 (ý 3) | VN (`tet`, `tết`) | có |
| #9/3 `nui-song-va-bien/03` | 14, 15 (tên bài), 29, 30 (ý 3) | ruộng–lúa (`rice field`, `ruộng`) | có |
| #6/2 `co-the-cua-em/02` | 19 (Mục tiêu "their jobs"), 28 (ý 2 "its own job") | nghề–dụng cụ | **không** — máy báo nhầm |
| #6/3 `co-the-cua-em/03` | 31 (ý 3 "its own job") | nghề–dụng cụ | **không** — máy báo nhầm |

- Ba dòng `#6/2`, `#6/3` là **báo nhầm**: "job" ở đây là *việc của một bộ phận cơ thể*, không phải nghề nghiệp (G2 nói nghề của người). Không đề nghị sửa.
- **Không bài nào ngoài bảy bài mục A có chữ Việt Nam, Tết, miền, ruộng lúa, mâm cơm, dụng cụ ở tên bài, Mục tiêu hay ý chính.** Lượt quét tên riêng viết hoa cho cùng kết luận: ngoài bảy bài chỉ còn Arctic · Bắc Cực, Antarctic · Nam Cực, Amazon · A-ma-dôn, Trái Đất, Mặt Trời, Mặt Trăng — đều là vùng hoặc vật tự nhiên của Trái Đất và vũ trụ (G1), không phải địa danh một nước. **Phạm vi (b) 7 bài là đủ**, không đề nghị PM mở thêm bài.

**Ba điều máy không thấy, cần người đọc** (không phải lỗi, để content-editor và PM biết):

1. **#5/3 `thoi-tiet-va-cac-mua/03` sạch hoàn toàn với máy: 0 dòng chữ bé đọc bị báo.** Tên bài "Autumn and winter", Mục tiêu và ba ý chính không có chữ nào trong danh sách. Chỗ lệch của bài này ("Bài core, chỉ nói miền Bắc", `Hanoi` · `Hà Nội`) nằm ở dòng ghi chú `>` dòng 22, 23, 33 và trong ô Học, quiz. **Hệ quả:** tiêu chí nghiệm thu thứ nhất ("Kiểm bằng grep trên phần đầu mỗi bài") **pass #5/3 ngay cả khi bài chưa sửa gì**; muốn chắc thì tiêu chí của bài này phải đọc ô Học và quiz, không grep phần đầu.
2. **#5/6 `thoi-tiet-va-cac-mua/06` và #5/1 `thoi-tiet-hom-nay`** cũng sạch ở phần đầu nhưng ghi chú đặt bài theo hai miền ("miền Bắc bốn mùa, miền Nam mùa mưa và mùa khô", `06:23`; `[CẦN KIỂM]` ở `01:33`). #5/6 đã nằm trong danh sách file của đợt 3 (Khởi động trỏ tới #5/2 và #5/5), nên không phải mở thêm bài; chỉ nhắc để lượt sửa đừng bỏ sót hai chỗ này.
3. **Khởi động trỏ tới bảy bài** (máy `grep recall_from.lesson`, cùng giờ quét): `noi-song-tren-trai-dat/04:47` → #4/3; `cay-quanh-em/07:108`, `thoi-tiet-va-cac-mua/03:45`, `/05:85`, `/06:83` → #5/2; `thoi-tiet-va-cac-mua/04:45` → #5/3; `nui-song-va-bien/03:83`, `thoi-tiet-va-cac-mua/05:46` → #5/4; `thoi-tiet-va-cac-mua/06:45` → #5/5; `nui-song-va-bien/04:45`, `/06:92` → #9/3. #2/7 không bài nào trỏ tới. **Khớp đúng** danh sách file của đợt 3 ở SK-074 (`cay-quanh-em/07`, `noi-song-tren-trai-dat/04`, `nui-song-va-bien/04`, `/06`, `thoi-tiet-va-cac-mua/06`); không phải mở thêm file nào.

**Góp ý (ngoài phạm vi SK-075, gửi PM)**
- `goi-ten-va-nhom-dong-vat/01`: tên EN "Naming and grouping familiar animals" và tên VI "Con vật nuôi trong nhà" **không cùng nghĩa** (EN rộng, VI hẹp về con vật nuôi). Không thuộc danh sách từ khoá A′ nên không tính là lệch G1–G5, nhưng bài này đang mở ở đợt 4 (SK-071 bước 1), sửa cùng lượt thì không tốn thêm một lượt mở bài.
- `thoi-tiet-va-cac-mua/05` tên bài "Twelve months" · "Mười hai tháng" là một **đơn vị lịch**; G2 cấm tên bài xoay quanh "một thang đo". Bài đã ở mục A vì ý chính 3 có Tết; content-editor cân nhắc luôn câu hỏi tên bài khi đề xuất, PM chốt.

## Tester đợt 3 (28/11)

Chạy trên gói `content/.build/pack` (build 27/11 21:27) và trạng thái repo lúc rà; không file nội dung nào mới hơn gói (`find -newer`). **Không mở simulator** (ios-dev đang giữ iPhone 16): mọi tiêu chí cần máy ghi "chưa kiểm". Mỗi lệnh chạy một lần.

**Kết luận: 0 lỗi chặn. 2 lỗi không chặn (content-editor). 4 góp ý.**

### 1. Máy đã chạy (một lượt mỗi lệnh)

| Lệnh | Kết quả |
| --- | --- |
| `validate content` | 163 file (21 chủ đề, 142 bài) · **0 lỗi** · **270 cảnh báo** (trước hai đợt: 290). `explorer_play_legacy` 56 (đúng 64 − 8), `key_point_picture` 42 |
| `validate <7 bài + #5/6> --key-points` | **0 cảnh báo ghép ý chính ở cả 8 bài.** Mỗi ý chính ghép đúng một ô khác nhau |
| `reuse.py` trên `content/explorer` | 1949 tham chiếu "Dùng lại hình" · 5 hỏng · 15 trỏ hai chặng. **`thoi-tiet-va-cac-mua/02`: 0 chỗ hai chặng** (tiêu chí cuối ✓). Tám chỗ hai chặng còn lại của chủ đề #5 đều ở bài `01` (ngoài phạm vi, đợt 10) |
| `scan_aprime.py` (quét A′ lượt 2) | 64/64 bài · **5 dòng chữ bé đọc** (trước lượt sửa: 23) |
| `images check content/images` | 140 file · lệch khung 30 · `image_small` 128 · `image_reused` 425 (places 244, option_and_card 86, twice 95). Bảy bài đợt 3 không sinh dòng mới |

Log: `…/scratchpad/sk074-r34/` (`validate.txt`, `kp-r3.txt`, `reuse-explorer.txt`, `aprime-after.txt`, `imgcheck.txt`).

### 2. Tiêu chí nghiệm thu

| Tiêu chí | Kết quả |
| --- | --- |
| Tên bài, Mục tiêu, ý chính 7 bài không còn "Vietnam", "Việt Nam", "Tết", "miền", "ruộng lúa" | **Đạt.** A′ lượt 2 còn 5 dòng: 4 là báo nhầm "job" (`co-the-cua-em/02` ×2, `/03`, và dòng mới `goi-ten-va-nhom-dong-vat/05:27` "Each body part has a job." — cùng nghĩa "việc của bộ phận cơ thể", như kết luận lượt 1); 1 là `nui-song-va-bien/03:32` "ruộng đồng" (máy bắt chữ `ruộng`; chữ cấm là "ruộng lúa", EN "Farms", đạt) |
| Ô Học có ví dụ Việt Nam thì có thêm ví dụ nơi khác | **Đạt ở mức "ô cùng ý"**, xem mục 4 góp ý 1 |
| Bảng hệ quả A3 có trong ticket; quiz, Khởi động trỏ tới ý đổi vẫn có căn cứ | **Đạt** (đọc tay 13 hàng; q6 bài 3, bài 4 nay dựa vào ảnh và câu chính mới, vẫn DOK 2) |
| `fact` đổi có 2 nguồn | Không `fact` nào đổi — không phải kiểm |
| Ghép ý chính đúng ô | **Đạt**, máy in, 0 cảnh báo |
| Kết quả quét A′ có trong ticket | **Đạt** (mục "Tester · quét A′" + lượt 2 ở trên) |
| `TEMPLATE.md` B1–B5, B7, B8 | **Đạt.** Đọc lại: dòng 3 (bài mẫu `be-mat-trai-dat/01`, bỏ *Ăn uống lành mạnh*), dòng 8, 14–15; đoạn G1–G5 dòng 47–54 chép đúng `discoverer-review-2026-11-20.md`; dòng 68 (ví dụ chung trước, VN bên trong ô Học); dòng 104 (bối cảnh VN); dòng 119 có câu "Bảng 'Ghép ý chính' lấy từ `validate --key-points`, không đếm tay."; dòng 125 ngoại lệ cơ thể người đủ bốn gạch; dòng 150–151 lời Na chỉ Discoverer/Scientist + "Explorer không có lời Na (0/64 bài)"; luật ảnh 11 có đủ "lượt = Khởi động + Quiz", ngưỡng theo tuổi, `option_and_card`. **Không còn câu trái G1–G5 hay luật ảnh hiện hành** |
| `validate` 0 lỗi; `check-pack` OK; clip VI có trong danh sách nghe | **Đạt.** Thư mục nghe: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-r34-nghe-vi/` (40 clip, kèm `README`) |
| `syllabus.json`, `syllabus.md` khớp tên mới; app hiện tên mới | `content/syllabus.json` **khớp từng chữ**: #9/3 "Plains" · "Đồng bằng"; #2/7 "What tiny animals need" · "Con vật nhỏ cần gì"; cả hai khớp `## Tiêu đề` của bài và dòng tên bài ở `_topic.md`. Phần app: **chưa kiểm** (không mở simulator) |
| `reuse.py`: 0 chỗ hai chặng ở bài 02 | **Đạt** |

### 3. Lỗi không chặn (content-editor)

1. **`thoi-tiet-va-cac-mua/_topic.md:178` còn chữ chốt cũ của ô Rainy season.** `_topic.md` là chỗ chốt chữ, nhưng dòng này vẫn ghi câu chính là "In the south, heavy rain falls, then stops." · "Ở miền Nam, mưa to trút xuống rồi tạnh." và ví dụ bắt buộc "in the south, like Ho Chi Minh City". Bài thật (`04-mua-mua-va-mua-kho.md`) nay là "In warm places, heavy rain falls, then stops." và ví dụ "like Ho Chi Minh City or northern Australia". Bảng hệ quả hàng `#5` nói `_topic.md` đã sửa "đoạn câu chính đổi ở bài 2–6"; riêng ô này sót. Sửa: thêm ghi chú SK-075 vào dòng 178 như các ô khác.
2. **`04-mua-mua-va-mua-kho.md` q6, dòng `>` của SK-070 lô 2 nay tự mâu thuẫn.** Dòng cũ viết "bé nghe 'In the south' ở câu chính ô 'Rainy season'"; câu chính đó không còn chữ "In the south". Dòng `>` SK-075 ngay dưới đã nói đúng, nhưng hai dòng đứng cạnh nhau làm người đọc sau này hiểu sai. Sửa: gạch bỏ hay viết lại nửa câu đó.

### 4. Góp ý

1. **Ví dụ "nơi khác" của ô Spring và ô Summer bài #5/2 nằm ở ô bên cạnh, không trong ô.** Ô "Spring" có hoa đào + Tết (câu chính) và bánh chưng (ví dụ 3); `fact` ong không gọi tên nơi nào. Ô "Summer" có hoa phượng + hoa sen + ve. Tiêu chí hai cho phép "ô đó **hoặc ô cùng ý**", và ô "Four seasons" (ví dụ "như Hà Nội hay Luân Đôn", `fact` nước Úc) cùng ý mùa, nên **đạt**. Nếu PM muốn chặt theo nghĩa từng ô thì thêm một ví dụ nơi khác vào ô Spring ở đợt 10 (ví dụ "cherry blossom" ở Nhật đứng cạnh hoa đào).
2. **Ô "Tet" bài #5/5 vẫn chia theo miền trong ví dụ không đọc** ("peach blossoms in the north" · "miền Bắc có hoa đào"; "yellow apricot blossoms in the south"). Đoạn "Nơi, không chia theo miền" ở `_topic.md:138` nói chữ bé nghe không còn "miền"; hai dòng này là `examples` nên app không đọc (SK-070 lô 2) → không trái. Ghi ra để PM biết khi đọc hai đoạn cạnh nhau.
3. **Bảng "Ghép ý chính" ở `thoi-tiet-va-cac-mua/_topic.md:202` và dòng ghép ở `nui-song-va-bien/_topic.md:137` vẫn ghi "dự kiến".** Bảng máy (lượt này) **trùng** bảng tay từng ô, nên nội dung đúng; chỉ cần phiên chính dán đè và bỏ chữ "dự kiến" để đúng TEMPLATE luật 4.
4. **Chỗ mong manh của #5/5 là có thật.** Máy in `ý 2 → ô "Tet"` điểm `[1, 2, 0, 2]` và `ý 3 → ô "Summer holiday"` điểm `[1, 2, 2, 1]`: cả hai đều hoà 2–2, chỉ thắng nhờ luật "ô cùng thứ tự". Đổi một chữ ở ô "Back to school" hay ô "Tet" là bảng lật. Nếu đợt 10 mở lại bài này thì chạy `--key-points` ngay sau khi sửa.
5. **Tên bài cũ còn trong ghi chú biên tập của bài Discoverer** (chữ của biên tập, bé không nghe): `discoverer/song-ho-va-vong-tuan-hoan-nuoc/_topic.md:221`, `/03-song-boi-dat.md:604`, `discoverer/dai-duong/01-day-bien-co-gi.md:696` gọi #9/3 là *Đồng bằng và ruộng lúa*. Ba bài này mở ở đợt 11; sửa trong lượt đó, không mở thêm lượt.

**`check-pack` (tester chạy lại một lượt, 28/11):** `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` → **OK**, exit 0. 30921 file thật khớp manifest (21 `pack.json`, 30900 asset), không thừa không thiếu; tên asset = sha256 nội dung; 0 chỗ `"brief"` lọt vào gói; audio thiếu file 0 ở cả 21 chủ đề; 2520 ảnh kiểm JPEG, metadata, kích thước, credit, giấy phép — **0 lỗi**.

## Content-editor sửa sau tester (28/11)

Sửa hai lỗi không chặn và góp ý 3 của "Tester đợt 3", theo PM chốt (chế độ auto). Chỉ sửa ghi chú biên tập, không đổi chữ bé đọc hay nghe. Agent không chạy lệnh: `validate`, `--key-points` chưa chạy lại sau lượt này.

**Danh sách sửa**

| # | File | Việc |
| --- | --- | --- |
| 1 | `content/explorer/thoi-tiet-va-cac-mua/_topic.md` dòng 178 (ô `explore_rainy_season`) | Thêm đoạn **"SK-075 (27/11, G5), chữ chốt hiện hành"**: câu chính "In warm places, heavy rain falls, then stops." · "Ở những nơi ấm áp, mưa to trút xuống rồi tạnh."; ví dụ một (không đọc) "like Ho Chi Minh City or northern Australia" · "như Thành phố Hồ Chí Minh hay miền bắc nước Úc"; câu q6 không còn "miền Nam". Hai câu lô 2 trong ngoặc ghi là lịch sử (cùng cách các đoạn bài 2–6 khác, xem đoạn "SK-075 (27/11): câu chính ô Học đổi…" dòng 150) |
| 2 | `content/explorer/thoi-tiet-va-cac-mua/04-mua-mua-va-mua-kho.md` q6, dòng `>` thứ hai | Viết lại: bỏ nửa câu "bé nghe 'In the south' ở câu chính ô 'Rainy season'" và câu gợi ý VI cũ nhắc miền Nam; giữ phần hình, hai ô mùa, `fact`; lịch sử gợi ý gom thành một câu trỏ xuống dòng `>` SK-075 ngay dưới (chữ hiện hành) |
| 3a | `content/explorer/thoi-tiet-va-cac-mua/_topic.md` mục "Ghép ý chính với ô Học" | Dòng `>` đầu bảng: bỏ "dự kiến…, phiên chính in… rồi dán đè"; nay ghi "bảng dưới theo `validate --key-points` 28/11 (bài 2 đến 6; tester đợt 3 đối chiếu bảng máy trùng từng ô, 0 cảnh báo ghép ý chính)". Nội dung bảng không đổi |
| 3b | `content/explorer/nui-song-va-bien/_topic.md` dòng 137 (bài 3, ý 3) | "dự kiến, chờ `validate --key-points`" → "theo `validate --key-points` 28/11" |
| 3c | `thoi-tiet-va-cac-mua/02`…`06`, dòng `>` "Ghép ý chính (dự kiến, …)" dưới mục Ý chính | Cùng việc 3a cho dòng ghi chú trong từng bài (năm dòng): "(dự kiến, tính theo `KeyPointPictures`; bảng thật lấy từ…)" → "(theo `validate --key-points` 28/11)". Nội dung ghép không đổi. Làm thêm ngoài ba mục PM giao vì cùng chữ "dự kiến" và cùng căn cứ |

**Chuỗi đổi (TTS):** không có. Cả ba mục chỉ sửa ghi chú biên tập (`_topic.md`, dòng `>`); không chuỗi `en`/`vi` nào app đọc hay hiện bị đổi. Không cần chạy TTS.

**Ảnh designer cần làm:** không có.

**Còn chưa chắc**
- Chưa sửa dòng `>` "Ghép ý chính (dự kiến…)" trong bài `nui-song-va-bien/03-dong-bang-va-ruong-lua.md` (nếu có): file này ngoài vùng được mở ở lượt này. Tester hay phiên chính grep "dự kiến" ở bài đó; nếu còn thì sửa cùng lượt đợt 10.
- Ở `04-mua-mua-va-mua-kho.md`, dòng `>` đầu mục Học (dòng 108, 110) vẫn nhắc "In the south" ở câu chính, nhưng ngay trên đã có dòng SK-075 nói "các dòng `>` lô 2 ngay dưới giữ làm lịch sử", nên không tự mâu thuẫn như dòng q6. Không sửa.

## Nghiệm thu PM (28/11, chế độ auto)

**Kết luận: đạt, 11/11 tiêu chí. Ticket sang `review`, chỉ còn phần của Duy.**

**Bằng chứng** (mục "Tester đợt 3", "Content-editor sửa sau tester (28/11)", và lượt chạy của phiên chính 28/11):
- `validate content`: 0 lỗi, 270 cảnh báo. `--key-points` cho 7 bài và #5/6: 0 cảnh báo ghép ý chính.
- TTS EN, VI; `build --require-lang en,vi`; `check-pack` OK (2523 ảnh, 0 lỗi).
- `content/syllabus.json` đã có ba tên mới: #9/3, #2/7, và tên VI #1/01 của SK-071.
- iPhone 16, một lượt: unit 406/406, UI 30/30. `testRound3TitlesAndWeather02`: Chủ đề #9 hiện "Đồng bằng", mở #5/02 tới Chơi.
- Hai lỗi không chặn của tester đã sửa. Lượt sửa chỉ đụng ghi chú biên tập, không đổi chuỗi TTS.

**Quyết định PM đã ghi** (chế độ auto, Quyết định 3; Duy đổi được khi review):
1. Tên mới: #9/3 "Plains" · "Đồng bằng"; #2/7 "What tiny animals need" · "Con vật nhỏ cần gì". #2/7 đổi góc theo cách (b) và giữ ô "Cùng người lớn".
2. #2/7 giữ hai chữ hành vi trong quiz (q1 `explanation_correct`, q2) và từ `protect` (mục 10 câu 2). Muốn sạch hơn thì sửa ở đợt 10.
3. #5/5 giữ tên "Twelve months": tháng ở đây là vòng thời gian tự nhiên, không phải thang đo (mục 10 câu 3).
4. Ô "Tet" bài #5/5 giữ, đứng cạnh nghỉ hè và khai giảng (mục 10 câu 4). Muốn đổi thành ô "New Year" chung thì làm ở đợt 10, cần nguồn `fact` mới.
5. SK-070 Quyết định 27: dòng "Rainy season: 'In the south'…" hết hiệu lực từ 28/11 (câu chính mới "In warm places…"). Quyết định 28 giữ.

**PM đã sửa (28/11):**
- `syllabus.md`: thêm dòng nhật ký 28/11. File này không có bảng tên bài.
- `syllabus-lessons.md`: dòng 13, bảng #9; ghi chú tên mới cho #2/7 và #1/01.
- `docs/oak/living-things-and-where-they-live.md`, `docs/oak/naming-and-grouping-animals.md`: bảng đối chiếu tên VI.
- Ghi vào SK-048, SK-050, SK-058 (cùng SK-041, SK-046).
- `docs/tasks.md`.

**Dời sang đợt sau** (đã ghi ở SK-074):
- Đợt 10:
  - `thoi-tiet-va-cac-mua/01`: ý một, ý ba bị `no_shared_words`, và ghi chú theo miền.
  - #5/5 ghép ý chính hoà 2–2: chạy `--key-points` ngay sau mỗi lần sửa.
  - Ô Spring #5/2: tuỳ chọn thêm ví dụ nơi khác ngay trong ô.
  - `nui-song-va-bien/03`: grep chữ "dự kiến" ở dòng `>` ghép ý chính.
- Đợt 11: tên bài cũ #9/3 trong ghi chú biên tập ba bài Discoverer (góp ý 5 của tester).

**Còn của Duy:** nghe 40 clip ở thư mục `sk074-r34-nghe-vi` (danh sách ở `docs/tasks.md` mục 5); xem các tên mới và bốn quyết định trên; commit.
