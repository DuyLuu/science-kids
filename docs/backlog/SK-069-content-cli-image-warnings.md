# SK-069 · Cảnh báo ảnh trong `content-cli` và tải bản gốc khi cắt nhỏ

Trạng thái: todo · Ngày: 2026-11-25 · Phụ trách: dev · Tester: tester
Nguồn:
- [SK-068](SK-068-discoverer-10-rivers-lakes-water-cycle.md): mục K, tiêu chí dev, Quyết định 21 và 23. Mục K mang từ [SK-067](SK-067-discoverer-9-states-of-water.md) mục K.
- Các mục tester của SK-068: vòng 2 lỗi chặn 5, vòng 2 góp ý 5, vòng 3 nên sửa 2 và 10.
- `content/TEMPLATE.md`, đoạn "Khung ảnh, ghép ý chính, nguồn ảnh", luật 1, 2, 5, 11.
- [SK-056](SK-056-images-fetch-commons-small-thumb.md): `images fetch` tải thumbnail Commons để tránh HTTP 429.
- SK-066 "Dev sửa sau vòng 2": tải bản 960 px cho ảnh rộng 961–1280 px.

## Mục tiêu

Máy bắt sẵn các lỗi ảnh mà ba chủ đề Discoverer #8–#10 phải nhờ tester và designer bắt bằng tay. Mục đích: tester mở ảnh để xem nội dung, không phải để đếm, đo hay so khoá. Ảnh cắt nhỏ cũng không còn tụt dưới ngưỡng chỉ vì pipeline tải bản thu nhỏ.

## Phạm vi

Làm trong `tools/content-cli`. Các cảnh báo đặt ở `images fetch`, ở `check-pack`, hoặc ở cả hai; dev chọn chỗ. Mức là **cảnh báo**, không phải lỗi. Mỗi cảnh báo kèm khoá ảnh và bài.

1. **`image_small`:** ảnh sau xử lý có cạnh dài < 600 px.
   - Tính cả các chỗ trỏ tới ảnh qua `same_as`, kể cả `warmup` mượn của bài khác.
   - Ví dụ cần bắt: `w2` của SK-068 bài 3, cỡ 499×228, mượn từ `be-mat-trai-dat/nui-lua`.
2. **`image_reused`:** một asset (cùng `sha256` hoặc cùng `source_url`) rơi vào một trong ba trường hợp sau:
   - dùng từ 4 chỗ trở lên trong một bài. Đếm mọi chỗ khai báo, **kể cả** hình câu hỏi app ẩn (SK-068 Quyết định 21);
   - vừa là lựa chọn của câu này vừa là thẻ của câu khác;
   - hiện hai lần trong một lượt Khởi động + Quiz. Tính cả hình câu `true_false`. **Không** tính hình câu hỏi app ẩn theo `image-slots.json` `hide_question_image_with_picture_choices`.
3. **`alt_words_en`:** `alt.en` dài quá 10 từ. Từ có gạch nối tính là hai từ, như cách content-editor đếm ở SK-068.
4. **Cảnh báo trộn kiểu hình** (làm thì theo luật này, không bắt buộc làm trong ticket này): không phân loại theo `credit.source`.
   - Ảnh chụp đã ghép hay đã chỉnh (`composed` từ ảnh chụp, ví dụ `tray_bien_ho` của SK-068) vẫn là ảnh chụp.
   - Nếu không phân biệt được "ghép từ ảnh chụp" với "hình vẽ hay mẫu vật cắt rời nền studio" thì không làm cảnh báo này; ghi lý do vào ticket.
5. **Tải bản lớn hơn khi `crop` nhỏ:** khi `crop` làm cạnh dài sau cắt < 1000 px mà ảnh nguồn lớn hơn bản đang tải, thì tải bản lớn hơn (bản gốc, hoặc thumbnail Commons cỡ lớn hơn) rồi mới cắt.
   - Gồm ảnh StockSnap: lấy bản gốc thay cho `img-thumbs/960w`.
   - Giữ cách tránh HTTP 429 của SK-056 và SK-066, ví dụ chỉ tải bản lớn cho các mục cần.
   - Ca cần sửa: Lower Twin (SK-068 bài 4 `explore_recall`, nguồn 5025 px, nay 623×623), `q3_hail` 546×683, `vocab.river_mouth` 614×460 (nguồn chỉ 1280 px, nên không khá hơn được).
6. Unit test cho từng cảnh báo và cho phần tải ảnh; `npm test` xanh.

## Ngoài phạm vi

- Sửa ảnh trong `content/`: designer làm ở lượt sửa ảnh #10 (`docs/tasks.md` mục 4).
- Nâng cảnh báo thành lỗi chặn build: PM quyết sau khi có số thật.
- Đổi cách app chọn ảnh, cách app ẩn hình câu hỏi.

## Tiêu chí nghiệm thu

- [ ] Chạy `images fetch` hoặc `check-pack` trên gói của commit `cceed3a` (trước SK-068) và trên gói hiện tại. Ghi vào ticket số cảnh báo theo từng loại và từng chủ đề.
- [ ] `image_small` bắt được `be-mat-trai-dat/nui-lua` `tray_red_soil` (499×228) ở mọi chỗ dùng: chủ đề gốc và bốn chỗ ở *Đá và đất*.
- [ ] `image_reused` bắt được:
  - một ca giả lập "một ảnh ở w3 và q6 cùng bài, cả hai là `true_false`";
  - không báo ca SK-068 bài 4 Lower Twin (ô Học, hình câu q1 bị ẩn, hình câu q6 = 3 chỗ).
- [ ] Chạy trên `nuoc-doi-dang` và ghi số thật vào ticket. Kết quả dự kiến: `Iceberg Ocean` của SK-067 nếu đếm cả chủ đề; trong một bài thì 0.
- [ ] `alt_words_en` báo 0 ở `song-ho-va-vong-tuan-hoan-nuoc`. Ghi số đếm ở các chủ đề khác.
- [ ] Sau khi tải lại, `explore_recall` bài 4 của SK-068 có cạnh dài ≥ 1000 px, với `crop` giữ nguyên.
- [ ] Ghi ở ticket các ảnh StockSnap của #6–#9 đã lấy bản gốc.
- [ ] Không có HTTP 429 trong một lượt `images fetch` cả thư mục `content/images/discoverer`.
- [ ] Có unit test cho từng cảnh báo; `npm test` xanh, ghi số test.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:**
- Không chặn ai. Lượt sửa ảnh #10 nên chạy sau mục 5, để chọn lại khung Lower Twin trên ảnh lớn.
- Liên quan SK-056: cùng chỗ code tải ảnh; đọc trước khi sửa.

**Quyết định đã ghi** (PM, 25/11, chế độ auto):
1. Mức cảnh báo, không chặn build.
2. Hai cách đếm "chỗ" theo SK-068 Quyết định 21: luật 2 tính cả hình bị ẩn; luật 11 không tính hình bị ẩn.

**Câu hỏi còn mở:**
1. *(dev)* Đặt cảnh báo ở `images fetch` (lúc designer làm) hay ở `check-pack` (lúc đóng gói). PM nghiêng về cả hai, dùng chung một hàm.
