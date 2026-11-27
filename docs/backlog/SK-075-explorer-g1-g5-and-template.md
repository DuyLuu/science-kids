# SK-075 · Explorer theo G1–G5 (7 bài) và sửa chữ `content/TEMPLATE.md`

Trạng thái: todo · **27/11 lượt 3: bắt đầu được ngay (SK-070 lô 4 đã nghiệm thu); chạy song song đợt 4 của SK-074, mục B làm trước tiên, brief ở SK-074 "Đợt 3 và đợt 4 · brief"** · Ngày: 2026-11-27 · Phụ trách: content-editor; phiên chính (`validate`, TTS, build, danh mục); pm (`syllabus.md` khi đổi tên bài) · Tester: tester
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

- [ ] Tên bài, Mục tiêu, ba ý chính của 7 bài không còn "Vietnam", "Việt Nam", "Tết", "miền", "ruộng lúa". Kiểm bằng grep trên phần đầu mỗi bài.
- [ ] Mỗi ô Học có ví dụ Việt Nam thì ô đó, hoặc ô cùng ý, có thêm ít nhất một ví dụ ở nơi khác. Tester đối chiếu, liệt kê từng ô.
- [ ] Bảng hệ quả (mục A3) có trong ticket. Mọi câu quiz, Khởi động trỏ tới ý đã đổi vẫn có căn cứ ở chỗ bé nghe được (đối chiếu như bảng B4 của SK-070).
- [ ] `fact` đổi (nếu có) có 2 nguồn mở được, ≤ 8 từ EN, tester mở link.
- [ ] Ghép ý chính của 7 bài: mỗi ý chính ghép đúng ô của mình (máy SK-069 mục 7, hoặc bảng tính tay có trong ticket).
- [ ] Kết quả quét A′ có trong ticket.
- [ ] `TEMPLATE.md` đã sửa đủ các điểm 1–5, 7, 8 ở mục B. Tester đọc lại, không còn câu trái với G1–G5 hay với luật ảnh hiện hành.
- [ ] `validate` 0 lỗi; `check-pack` OK; clip VI đổi có trong danh sách nghe cho Duy (`docs/tasks.md` mục 5).
- [ ] `content/syllabus.json`, `syllabus.md` khớp tên bài mới. App hiện tên mới ở Chủ đề #9 trên iPhone 16.
- [ ] Tester 0 lỗi chặn.
- [ ] *(27/11 lượt 3)* `reuse.py` trên `thoi-tiet-va-cac-mua/`: 0 chỗ hai chặng ở bài 02.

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
