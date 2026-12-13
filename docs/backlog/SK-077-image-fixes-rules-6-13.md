# SK-077 · Sửa ảnh theo luật 6–13: mục máy báo, ảnh mượn lỗi, lượt #10, rà bằng mắt 37 bài pilot

Trạng thái: hết hiệu lực (pm 13/12: phần Explorer gộp SK-111 `df9c230`, SK-114, SK-164; phần Discoverer, Scientist trả ở SK-166–SK-170, lệch khung cả kho 0; `docs/autopilot.md` P0 dòng 8) · Ghi cũ: todo (27/11 lượt 2: có số máy báo của SK-069 mục 8; PM chốt Quyết định 6–8) · Ngày: 2026-11-27 · Phụ trách: designer (ảnh, `content/images/`), content-editor (`alt`, brief trong bài), tester (rà mắt cùng designer, kiểm lại); phiên chính (`images fetch`, build, `check-pack`, chạy thử) · Tester: tester
Nguồn: `docs/audit-template-2026-11-27.md` mục 2 (T12, T13), 5 (ưu tiên 6, 9), 8 (câu 2, 3); `content/TEMPLATE.md` "Khung ảnh" luật 6–12; [SK-069](SK-069-content-cli-image-warnings.md) mục 8 (danh sách máy báo); `docs/tasks.md` mục 4 cũ (lượt sửa ảnh #10, ảnh mượn có lỗi); [SK-068](SK-068-discoverer-10-rivers-lakes-water-cycle.md) Quyết định 15–16; kế hoạch [SK-074](SK-074-update-old-lessons-to-template.md) đợt 6 và 11.

## Mục tiêu

Mọi ảnh trong 20 chủ đề đang chơi được qua các luật ảnh máy kiểm được. 37 bài pilot Discoverer qua cả các luật phải xem bằng mắt (người, tay, chữ, đúng khoa học) trước mốc nội dung 16/1/2027.

## Quyết định đã ghi (PM 27/11, chế độ auto; Duy không trả lời câu 2, 3 của bản rà)

1. **Phạm vi (b):**
   - sửa mọi mục SK-069 báo trên cả `content/`;
   - rà bằng mắt luật 9–12 cho 37 bài pilot Discoverer #1–#6;
   - với Explorer và Discoverer #7–#10, chỉ sửa mục máy báo và các lỗi đã biết. Không rà mắt toàn bộ 131 bài.
2. **Ngoại lệ luật 9 cho chủ đề cơ thể người** (Explorer #6, Discoverer #3, #4). Bộ phận cơ thể được làm chủ thể khi đó là điều bài dạy. Không thấy mặt người nhận ra được, nhất là trẻ em. Không chữ, nhãn; không vết thương, bệnh. Luật 10 vẫn áp. Chữ của luật ghi vào TEMPLATE ở SK-075 mục B5; ticket này áp luật đó khi rà.
3. **Lỗi ở ảnh mượn sửa tại chủ đề gốc**, vì mọi chỗ "Dùng lại hình" sẽ hưởng theo. Đây là trường hợp riêng của ticket này, khác luật 11 ("làm mục riêng trong chủ đề đang soạn"): ở đây không soạn chủ đề mới mà sửa ngược. Sửa ở gốc thì kiểm lại mọi chỗ trỏ tới.
4. **Ảnh ô Học đổi** thì designer báo tên ô. Ô đó đã có `fact` (Explorer, hay Discoverer sau SK-076) thì content-editor kiểm lại câu `fact` với ảnh mới, trong lượt này.
5. **Explorer: làm cùng SK-071 bước 2.** Designer sửa ảnh ở `content/images/explorer/` bất kỳ lúc nào. Còn `alt`, brief trong file bài thì content-editor sửa trong lượt SK-071 của chủ đề đó, để mỗi bài chỉ mở một lần.
6. *(27/11 lượt 2)* **Luật 11 ở Explorer: một ảnh hiện tối đa hai lần trong một lượt Khởi động + Quiz** ([SK-069](SK-069-content-cli-image-warnings.md) Quyết định 9). Discoverer giữ một lần. Ảnh vừa là lựa chọn vừa là thẻ (`option_and_card`) thì sửa ở mọi nhóm tuổi. Phần C sửa theo số máy báo sau khi dev xong SK-069 mục 9.
7. *(27/11 lượt 2)* **Phần A, B chia theo chủ đề, đi ngay trước lô `fact` của chủ đề đó** ([SK-076](SK-076-discoverer-learn-fact.md) Quyết định 10):
   - designer làm phần ảnh (`content/images/`, rà mắt, bảng) trước lô;
   - content-editor sửa `alt`, brief **trong** lô `fact`, không mở bài riêng cho ticket này;
   - designer lấy ảnh cho brief mới trong lô.
   Thứ tự: #1 trước D0; #2–#4 trước D1; #5 và #6 file 01–07 trước D2; #6 file 08–14 trước D3; #7–#10 (phần B) trước D4, D5.
9. **Duy 29/11 sáng: theo đề xuất PM** (Chờ Duy 12, `docs/overnight-2026-11-29.md`): sáu chỗ ảnh bẫy khay cũ thành ảnh mới ở câu hỏi (trái Quy ước hình 3) — `explorer/nui-song-va-bien/04` q3, `/06` q5, `explorer/bau-troi-ngay-va-dem/01` q1, q3, `/04` q5, `explorer/cay-quanh-em/02` w2 — **chấp nhận tạm, sửa trong lượt ảnh của ticket này** cho chủ đề đó. Thêm vào danh sách phần C khi mở lượt.
8. *(27/11 lượt 2)* **Bước đầu mỗi chủ đề là `images fetch --larger <thư mục chủ đề>`** (SK-069 Quyết định dev 6), rồi `images check`. Chỉ sửa tay những dòng còn lại. Ảnh StockSnap không tải bản lớn được (SK-069 Quyết định dev 7): crop còn dưới 1000 px thì đổi ảnh.

## Phạm vi

**Phần A · pilot Discoverer #1–#6 (37 bài), trước 16/1/2027.** Làm theo chủ đề, #1 → #6.
1. Sửa mục SK-069 báo cho chủ đề đó.
2. Sửa sáu ảnh mượn có lỗi đã biết, tại chủ đề gốc:
   - `be-mat-trai-dat/nui-lua` `tray_red_soil`: cắt còn 499×228; *Đá và đất* dùng ở 4 chỗ;
   - `da-va-dat/da-bi-bao-mon-theo-thoi-gian` `q4` (Elwha): khung còn nhà, ruộng, cột ăng-ten;
   - `thoi-tiet-va-thien-tai/giong-sam-va-set` `explore_ice`: mưa đá trông như hoa trắng;
   - `thoi-tiet-va-thien-tai/nang-mua-gio-may` `explore_cloudy`: có turbine gió, cắt bỏ khoảng 15 % bên trái;
   - `da-va-dat/cac-loai-dat-o-viet-nam` `sandy_soil`: 800×460;
   - `dai-duong/song-va-thuy-trieu` `tray_waterfall`: StockSnap 960w, cắt vuông còn 639 px. Ảnh này thuộc #8 nhưng #8 không phải pilot; làm ở phần B, trừ khi một bài pilot mượn nó.
3. Designer và tester rà bằng mắt luật 9–12 mọi ảnh của chủ đề: người hay tay làm chủ thể (có ngoại lệ ở Quyết định 2), nhãn, chữ, ảnh đúng khoa học, một ảnh không hiện hai lần trong một lượt Quiz, `alt` khớp ảnh thật. Mở ảnh trong gói, đúng khung bé thấy.
4. Ghi bảng cho từng chủ đề: ảnh, luật, lỗi, cách sửa (đổi ảnh, cắt lại, vẽ giấy cắt, giữ kèm lý do), "câu tả ảnh thật" EN · VI (luật 12).
5. Content-editor sửa `alt` và brief ở chỗ gốc và mọi chỗ "Dùng lại hình" theo cột "câu tả ảnh thật".
6. Phiên chính chạy `images fetch`, `build`, `check-pack`, rồi mở một bài của chủ đề trên iPhone 16.

**Phần B · Discoverer #7–#10, sau phần A.**
1. Sửa mục SK-069 báo.
2. Lượt sửa ảnh #10: 10 mục ở `docs/tasks.md` mục 4 cũ (SK-068 Quyết định 15–16), theo đúng thứ tự đã ghi ở đó. Mục 3 (Lower Twin) chờ SK-069 mục 5 tải bản lớn.
3. `dai-duong/song-va-thuy-trieu` `tray_waterfall` (mục A2).

**Phần C · Explorer, cùng SK-071 bước 1 (#1, đợt 4) và bước 2 (#2–#10, đợt 10).** Chỉ sửa mục SK-069 báo, theo luật 11 nới cho Explorer (Quyết định 6). Ảnh nằm ở chủ đề Explorer #6 *Cơ thể của em* thì áp ngoại lệ ở Quyết định 2.

**Số máy báo 27/11** (SK-069 mục 8, trước khi nới luật 11 cho Explorer; danh sách từng dòng ở `SK-069-canh-bao.tsv`):

| Phần | Chủ đề | `image_small` | `places_in_lesson` | `twice_in_run` | `alt_words_en` | Bài có cảnh báo ảnh hay ý chính |
| --- | --- | --- | --- | --- | --- | --- |
| A | pilot #1–#6 | 46 | 33 | 52 | 11 | 34/37 |
| B | #7–#10 | 11 | 45 | 63 | 6 | 20/30 |
| C | Explorer #1 | 10 | 13 | 27 | 0 | 8/8 |
| C | Explorer #2–#10 | 78 | 166 | 171 | 3 | 56/56 |
| | **Tổng** | **145** | **257** | **313** | **20** | 118/131 |

Số theo từng lô ở [SK-074](SK-074-update-old-lessons-to-template.md) "Phân cảnh báo máy vào đợt".

**Phần C · #1 đợt 4, designer 27/11** (`images fetch --larger` trên `content/images/explorer/goi-ten-va-nhom-dong-vat/`, rồi `images check content/images`; ngưỡng Explorer của SK-069 mục 9)

| #1 | `image_small` | `places_in_lesson` | `option_and_card` | `twice_in_run` | lệch khung |
| --- | --- | --- | --- | --- | --- |
| Trước | 10 | 13 | 7 | 4 | 0 |
| Sau | 0 | 13 | 7 | 4 | 0 |

- `fetch --larger`: 192 ảnh khác nhau, 82 tải lại bản Commons lớn hơn (1920/3840 px), 110 đã có, 0 lỗi; 7 lần HTTP 429, đều qua khi thử lại. Cả 82 ảnh: tỉ lệ bản gốc trùng bản cũ, credit và giấy phép không đổi (CC0, PD, CC BY 2.0–4.0). Designer xem cặp cũ/mới của cả 82 ảnh: crop đúng chủ thể như cũ, chỉ nét hơn.
- Hai ảnh Openverse/Flickr không tải bản lớn hơn được (Openverse chỉ cho bản `_b` 1024 px): nới crop vuông lên 602 px, ảnh vẫn trọn con vật hoặc ghế. Đó là `co-the-cac-con-vat` `tray.tray_stool` (573 → 602) và `con-vat-nuoi-trong-nha` `tray.tray_parakeet` (494 → 601). Hình ghép ghế đẩu ở #6 (`stool-5x2`, `stool-17x10`) chép phần riêng nên không đổi. Phải mở hai trang Flickr để kiểm tay CC0 trước khi phát hành.
- Ảnh dùng chung nên chủ đề khác cũng bớt cảnh báo: `image_small` toàn bộ giảm từ 145 xuống 128. Có 7 dòng ngoài #1: `tray_buffalo` ở `chuoi-thuc-an/01`, `co-the-cua-em/01` (thêm `explore_needs`), `noi-song-tren-trai-dat/06`, `/08`; `tray_starfish` ở `sinh-vat-song-o-dau/04`; `tray_spider` ở `sinh-vat-song-o-dau/06`.
- Còn 24 dòng `image_reused` của #1. Muốn sửa phải đổi chỗ dùng hình trong file bài (thẻ, lựa chọn, `same_as`) hoặc thêm ảnh khác, nên để content-editor xử lý trong lượt 8 bài (Quyết định 5). Ảnh mới thì designer tìm theo brief.

**Phần C · #1 đợt 4 bước 5, designer 27/11 lượt 2** (sau lượt 8 bài của content-editor, SK-071 mục "Content-editor bước 1 (đợt 4)"; chi tiết ở SK-071 mục "Designer bước 5 (đợt 4)")

| #1 | `image_small` | `places_in_lesson` | `option_and_card` | `twice_in_run` | lệch khung |
| --- | --- | --- | --- | --- | --- |
| Trước lượt này (bài đã đổi, file ảnh chưa đổi) | 0 | 8 | 3 | 2 | 0 |
| Sau | **0** | **0** | **0** | **0** | **0** |

- `images fetch content/images/explorer/goi-ten-va-nhom-dong-vat`: 191 ảnh khác nhau, 17 tải mới, 0 lỗi. `images check content/images`: toàn bộ `image_reused` 438 → 424 (places 252 → 243, option_and_card 89 → 86, twice 97 → 95), `image_small` 128, lệch khung 30 (không đổi). #1 không còn dòng nào.
- 8 ảnh mới, đều Commons, không ảnh Flickr cần kiểm tay: 5 CC BY (2.0, 4.0), 3 Public domain (2 của NOAA). Danh sách ở SK-071.
- Một dòng giảm ngoài #1 (`sinh-vat-song-o-dau` places 24 → 23) là **tác dụng phụ chưa muốn**: bốn mục ở chủ đề #2 dùng lại khoá của #1 mà khoá đó nay đổi ảnh. Phải sửa bốn mục đó trước build (SK-071, mục "Việc phải làm ngoài thư mục #1").
- Lỗi cũ thấy khi rà (không thuộc máy báo, ghi để PM xếp lô): ảnh `dong-vat-co-vu` `learn.explore.explore_people` còn thấy mặt em bé ngủ (mờ, nửa trên khung), dù `note` ghi "cắt bỏ mặt em bé". Trái luật 9. Đề xuất cắt lại như `vocab.omnivore` của `con-vat-an-gi` (chỉ còn hai bàn tay); ô Học đổi ảnh thì content-editor kiểm lại `fact` (Quyết định 4). Ảnh này còn dùng ở `con-vat-an-gi` w3 và `sinh-vat-song-o-dau/vat-song-hay-khong-song`.

## Ngoài phạm vi

- Rà bằng mắt toàn bộ Explorer và Discoverer #7–#10 (chỉ khi Duy muốn: phương án (c) của bản rà).
- Vẽ lại hình nét cũ Discoverer #1–#6 (SK-065 Quyết định 1–3: giữ nét cũ).
- Bản đồ `explore_vietnam` (#1 bài 2): chờ Duy, nguồn bản đồ nhà nước.
- Hình câu hỏi giữ chỗ "hàng rào tre": không sửa (SK-054).

## Tiêu chí nghiệm thu

- [ ] Sau phần A: `validate` hoặc `check-pack` trên 37 bài pilot có 0 cảnh báo `image_small`, `image_reused`, `alt_words_en`. Cảnh báo nào giữ lại thì có lý do ghi trong ticket.
- [ ] Sáu ảnh mượn đã sửa ở chủ đề gốc. Mọi chỗ trỏ tới được kiểm lại (danh sách trong ticket).
- [ ] Mỗi chủ đề pilot có bảng rà mắt mục A4. Tester đối chiếu bằng ảnh trong gói, 0 lỗi chặn.
- [ ] Ảnh có tay hay người trong *Hô hấp*, *Não bộ và giác quan* đúng ngoại lệ ở Quyết định 2: không mặt nhận ra được, không chữ.
- [ ] `alt` của mọi ảnh đã đổi khớp ảnh thật. Tester đọc `alt` cạnh ảnh.
- [ ] Phần B: 10 mục lượt #10 đã làm, hoặc có lý do giữ. Lower Twin có cạnh dài ≥ 1000 px.
- [ ] Phần C: Explorer có 0 cảnh báo ảnh (theo ngưỡng Explorer của SK-069 mục 9) khi SK-071 bước 2 xong, hoặc có lý do.
- [ ] Mỗi phần: `check-pack` OK; mở một bài mỗi chủ đề trên iPhone 16; giấy phép mọi ảnh mới là CC0, PD hoặc CC BY, không BY-SA, NC, ND.

## Phụ thuộc · Câu hỏi còn mở

**Phụ thuộc**
- Mục 1 (máy báo) của phần A, B, C cần SK-069 mục 8. Mục A2–A4 (ảnh mượn đã biết, rà mắt) làm được ngay, không chờ SK-069.
- Ngoại lệ luật 9 cần chữ TEMPLATE của SK-075 mục B5; rà mắt dùng chữ ở Quyết định 2 trong lúc chờ.
- Không sửa cùng file bài với lô `fact` SK-076 của cùng chủ đề. Thứ tự gợi ý: rà ảnh chủ đề nào xong thì lô `fact` của chủ đề đó mới vào.

**Câu hỏi còn mở**
- Không có câu cho Duy. Ảnh nào designer không tìm được bản thay đạt luật thì ghi "giữ kèm lý do" và PM quyết.

**Phiên chính (27/11): kiểm tay giấy phép hai ảnh Flickr của phần C.** Agent web mở cả hai trang (HTTP 200). `127283891@N07/55457069064` ("Untitled", The Man-Machine) và `197474085@N03/52653656559` ("Curious Budgerigar", Yang Han) đều ghi "Public domain", link tới CC0 1.0. Đạt luật ảnh. Chủ thể ảnh (ghế đẩu, vẹt) do designer đã xem bằng mắt.
