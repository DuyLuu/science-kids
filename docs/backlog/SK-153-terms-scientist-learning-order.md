# SK-153 · Máy đếm K14: thứ tự học Scientist áp nhầm lên trường `order`

Trạng thái: done (09/12, commit `1609111`; pm nghiệm thu) · Ngày: 2026-12-09 · Phụ trách: dev · Tester: tester
Nguồn: SK-151 `### dev pha A (09/12)` (dev hỏi thứ tự học thật); `tools/content-cli/src/terms/group.ts:13` (`LEARNING_ORDER = { scientist: [1, 2, 3, 4, 7, 8, 5, 6, 9] }`, ghi "pm 02/12, SK-100"); `content/scientist/*/_topic.md` trường `order`; SK-100 (danh mục Scientist, thứ tự học); SK-128 (báo cáo `terms` gốc).

## Mục tiêu
`content-cli terms` tính "đã học" của Scientist đúng thứ tự bé học, để K14 của lô 7 (SK-151) và các lô đã đóng (*Vòng đời*, *Đa dạng sự sống*) không đếm sai.

## Chẩn đoán (pm 09/12)
- Thứ tự học Scientist "1, 2, 3, 4, 7, 8, 5, 6, 9" ở SK-100 là theo **mã chủ đề** (#1…#9). Trường `order` trong `_topic.md` đã là **vị trí học**: `he-mat-troi-va-trong-luc` 1, `cac-vi-sao-va-vu-tru` 2, `trai-dat-chuyen-dong` 3, `khi-hau-tren-trai-dat` 4, `vong-doi-va-sinh-san` 5 (#7), `da-dang-su-song` 6 (#8), `lich-su-trai-dat-va-su-song` 7 (#5), `di-truyen-va-thich-nghi` 8 (#6), `trai-dat-dang-nong-len` 9. Ticket lô ghi đúng như vậy (SK-143 "thứ tự học 5", SK-147 "thứ tự học 6", SK-151 "thứ tự học 7").
- `learningRank` áp danh sách mã lên giá trị `order`, nên máy học theo `order` 1, 2, 3, 4, **7, 8, 5, 6**, 9: coi *Lịch sử Trái Đất* và *Di truyền* học **trước** *Vòng đời* và *Đa dạng sự sống*. Hậu quả: K14 ở *Vòng đời*, *Đa dạng sự sống* có thể đếm thiếu (từ dạy ở *Lịch sử*, *Di truyền* bị coi là đã học); K14 ở *Lịch sử*, *Di truyền* có thể đếm thừa (từ dạy ở *Vòng đời*, *Đa dạng sự sống* như `bacteria`, `genus`, `scientific name`, `relatives`, `sponge` bị coi là mới). Có từ SK-128 (07/12).

## Phạm vi
1. Dev xác nhận chẩn đoán bằng `syllabus.json` (thứ tự chủ đề Scientist app dùng), `syllabus.md` mục 5, và trường `order` chín `_topic.md`. Đúng thì sửa: Scientist học theo `order` (bỏ ánh xạ hay để danh sách đồng nhất), giữ cơ chế cho nhóm khác nếu cần; comment ghi rõ `order` là vị trí học. Sai thì ghi lý do ở Thảo luận và dừng.
2. Test đơn vị: thứ tự Scientist theo `order`; một từ dạy ở chủ đề `order` 6 là "đã gặp" ở chủ đề `order` 7, không ngược lại.
3. Đo trước → sau trên bản chép `git archive HEAD content tools/content-cli/data` (HEAD sau SK-150): mọi bài Scientist đổi K14 (bài, từ, lý do), bài vượt trần trước → sau. Discoverer, Explorer phải không đổi.
4. Chạy lại `terms` (mặc định `topic` và `--unbold group`) trên `content/scientist/lich-su-trai-dat-va-su-song` **cây làm việc hiện tại** (đang viết lại, chỉ đọc) và ghi số mới vào SK-151 mục `### dev SK-153 (K14 lô 7 theo thứ tự đúng)`.
5. `npm test` content-cli trọn một lần (thiếu swap thì theo nhóm, ghi rõ), `tsc --noEmit` sạch; README mục `terms` nếu có nhắc thứ tự.

## Ngoài phạm vi
- Sửa `content/`. Đưa `LEARNING_ORDER` vào `syllabus.json` (nợ SK-128 riêng). `build`, `tts`, `ids`.

## Tiêu chí nghiệm thu
- [x] Chẩn đoán xác nhận (hoặc bác) bằng ba nguồn ở điểm 1, ghi ở Thảo luận.
- [x] Test thứ tự mới xanh; `npm test` pass (số trước → sau), `tsc` sạch.
- [x] Bảng bài Scientist đổi K14 (trước → sau, từ) ở Thảo luận; Discoverer, Explorer 0 bài đổi; pm nhận trước khi đóng. (pm nhận 09/12, Quyết định đã ghi.)
- [x] Số K14 lô 7 theo thứ tự đúng ghi vào SK-151. (dev SK-153 và dev pha A2, A3 trên HEAD `1609111`: 2·4·2·3·3·4·2, 0 bài vượt trần; ngoài lô `trai-dat-dang-nong-len/03` 3 → 5 ghi nợ A5.)
- [x] Tester review diff, chạy lại `npm test` một lần, commit một lần bằng `git commit -- <đường dẫn>` (không simulator), message có `SK-153`, dòng cuối `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.

## Phụ thuộc
- Trước pha A2 của SK-151 (K14 cuối của lô đo bằng bản này). Không chặn content-editor vòng 2.

## Quyết định đã ghi
- (pm 09/12) Thứ tự học thật của Scientist là trường `order` 1–9 (bảng ở Chẩn đoán). Lý do: SK-100 đặt `order` theo thứ tự học; ticket lô 5–7 đều ghi "thứ tự học" bằng `order`; danh sách "1, 2, 3, 4, 7, 8, 5, 6, 9" là mã chủ đề.
- (pm 09/12) Bài đã đóng (*Vòng đời*, *Đa dạng sự sống*) đổi K14 vì sửa này: không sửa nội dung trong lượt này; bài mới vượt trần thì ghi nợ A5, xem lại khi rà sót cuối GĐ 2.
- (pm 09/12, sau dev) **Chẩn đoán đúng** (dev đối chiếu `syllabus.md` mục 5 cột "Thứ tự học", `order` chín `_topic.md`; `content/syllabus.json` không có trường thứ tự học riêng). **Nhận bảng 15 bài Scientist đổi K14**: giảm ở *Lịch sử* 02, 03, 04, 07 và *Di truyền* 01, 05 (từ dạy ở *Vòng đời*, *Đa dạng sự sống* nay là đã học); tăng ở *Vòng đời* 01, 03, 06, 08 và *Đa dạng sự sống* 01, 04, 05, 06, 08 (từ dạy ở *Lịch sử*, *Di truyền* trước đây bị coi là đã học). Vượt trần Scientist 11 → 13: mới vượt `vong-doi-va-sinh-san/01` (5), `da-dang-su-song/05` (5), `/08` (5); `da-dang-su-song/01` 5 → 6. Ghi nợ A5 (rà sót cuối GĐ 2), không sửa bài đã đóng trong lượt này. Ghi chú cho lần đó: `da-dang-su-song/05` đếm `bacteria` và `bacterium` là hai (số ít bất quy tắc) → thêm dòng `bacterium/bacteria` vào `same-root-en.txt` ở ticket máy đếm kế; `herd`, `mammals` ở *Vòng đời* 01 xét từ thường / tên nhóm dùng trước khi dạy.
- (pm 09/12) Discoverer, Explorer 0 bài đổi: đúng kỳ vọng.

## Câu hỏi còn mở

## Thảo luận

### dev 09/12
**Chẩn đoán: ĐÚNG.** Ba nguồn: (1) `syllabus.md` mục 5, bảng có cột "Thứ tự học": mã #7 → 5 (Vòng đời), #8 → 6 (Đa dạng), #5 → 7 (Lịch sử), #6 → 8 (Di truyền), khớp 1, 2, 3, 4, 5, 6, 7, 8, 9 theo vị trí; (2) `order` chín `_topic.md`: he-mat-troi 1, cac-vi-sao 2, trai-dat-chuyen-dong 3, khi-hau 4, vong-doi 5, da-dang 6, lich-su 7, di-truyen 8, trai-dat-dang-nong-len 9; (3) `content/syllabus.json` (không ở gốc repo) không có trường thứ tự học riêng, chỉ `age_group`/mã. `LEARNING_ORDER = {scientist: [1,2,3,4,7,8,5,6,9]}` là danh sách mã chủ đề áp lên `order` nên học Lịch sử, Di truyền trước Vòng đời, Đa dạng.

**Sửa** (chỉ `tools/content-cli/`): `src/terms/group.ts` (`LEARNING_ORDER` rỗng, comment ghi `order` là vị trí học; `learningRank` giữ cơ chế cho nhóm khác), `src/cli.ts` (chữ TERMS_USAGE), `README.md` mục `terms`, `test/terms.test.ts` (sửa 2 test thứ tự sang 1…9; thêm test "từ ở order 6 là đã gặp ở order 7, không ngược lại"). `validate` (`rubric_term_ceiling`) dùng cùng `groupLessons` nên tự theo; không có chỗ khác dùng `learningRank`.

**Đo trước → sau** trên `git archive HEAD content tools/content-cli/data` (HEAD 87e3a7b), `terms --json` từng nhóm: Discoverer 0 bài đổi, Explorer 0 bài đổi, Scientist 15 bài đổi K14.

| Bài | K14 trước → sau | Từ đổi |
| --- | --- | --- |
| lich-su/02 su-song-dau-tien | 6 → 5 | − single-celled |
| lich-su/03 doc-lich-su-trong-lop-da | 4 → 3 | − mammal bones |
| lich-su/04 nhung-lan-tuyet-chung-lon | 4 → 3 | − survivors |
| lich-su/07 sinh-vat-thay-doi | 5 → 4 | − generations |
| di-truyen/01 con-giong-bo-me | 4 → 2 | − litter, variation |
| di-truyen/05 mo-chim-tren-dao | 2 → 1 | − beaks |
| vong-doi/01 dong-vat-co-vu | 2 → 5 | + herd, mammals, offspring |
| vong-doi/03 ech-va-con-trung | 2 → 4 | + larva, metamorphosis |
| vong-doi/06 hat-ngu-cho-nay-mam | 3 → 4 | + germinates |
| vong-doi/08 loai-de-it | 3 → 4 | + generation |
| da-dang/01 vi-sao-xep-nhom | 5 → 6 | + relative |
| da-dang/04 xep-nhom-thuc-vat | 3 → 4 | + fern |
| da-dang/05 vi-sinh-vat | 2 → 5 | + bacteria, bacterium, cell |
| da-dang/06 xep-nhom-vi-sinh-vat | 2 → 4 | + algae, mould |
| da-dang/08 tim-loai-moi | 3 → 5 | + genus, scientific name |

Vượt trần (Scientist, trần 4), mặc định `topic`: trước 11 bài, sau 13 bài. Ra khỏi: lich-su/07 (5 → 4). Vào mới: vong-doi/01 (5), da-dang/05 (5), da-dang/08 (5). Còn lại giữ: he-mat-troi/04 (5), khi-hau/03 (6), lich-su/02 (6 → 5), lich-su/05 (5), lich-su/06 (6), di-truyen/03 (5), di-truyen/04 (5), da-dang/01 (5 → 6), trai-dat-dang-nong-len/01 (5), /06 (6). Theo quyết định pm: không sửa nội dung bài đã đóng; ghi nợ A5 cho vong-doi/01, da-dang/01, da-dang/05, da-dang/08. Bảng JSON trước/sau ở thư mục tạm `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk153/`.

**Test**: `node --test test/terms.test.ts` 51/51 (trước 50). `npm test` trọn một lần: 772 pass, 0 fail (swap trống ~770M, chạy được cả bộ). `npx tsc --noEmit` sạch.

### tester 09/12
**Đạt.** Review diff 4 file (`group.ts`, `cli.ts`, `README.md`, `terms.test.ts`; không file `tools/content-cli` nào khác đổi): Scientist học theo `order` (`LEARNING_ORDER` rỗng, `learningRank` giữ cơ chế); `validate` (`rubric_term_ceiling`) dùng chung `groupLessons` nên theo cùng thứ tự; test mới "order 6 đã gặp ở order 7, không ngược lại" kiểm cả hai chiều. `npm test` một lần, đủ swap (free ~923M): 772 pass, 0 fail; `npx tsc --noEmit` sạch. Ca thật trên bản chép HEAD 87e3a7b: `da-dang-su-song/05` K14 5 (có bacteria, bacterium, cell), `lich-su/07` 4, `da-dang/01` 6, `di-truyen/01` 2; Scientist 13 bài vượt trần; Discoverer K14 giống hệt bảng dev (không đổi). Chưa tick: số K14 lô 7 ghi vào SK-151 (việc dev/pm, ngoài commit này).
