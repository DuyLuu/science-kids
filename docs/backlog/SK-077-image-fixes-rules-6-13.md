# SK-077 · Sửa ảnh theo luật 6–13: mục máy báo, ảnh mượn lỗi, lượt #10, rà bằng mắt 37 bài pilot

Trạng thái: todo (27/11 lượt 2: có số máy báo của SK-069 mục 8; PM chốt Quyết định 6–8) · Ngày: 2026-11-27 · Phụ trách: designer (ảnh, `content/images/`), content-editor (`alt`, brief trong bài), tester (rà mắt cùng designer, kiểm lại); phiên chính (`images fetch`, build, `check-pack`, chạy thử) · Tester: tester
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
