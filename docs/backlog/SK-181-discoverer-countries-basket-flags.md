# SK-181 · Giỏ "Countries" có hình quốc kỳ (Duy cho dùng quốc kỳ, cho-duy mục 20a)

Trạng thái: done (15/12, tester vòng 1 PASS; gói phẳng `2306182faa7f`, tách `055802afc0cf`, check-pack phẳng + remote OK 5753 ảnh, check-bundle rc=0) · Ngày: 2026-12-15 · Phụ trách: dev (ngoại lệ luật giấy phép, test, build gói), designer (hình ghép, manifest), content-editor (brief, ghi chú `.md`) · Tester: tester
Nguồn: `docs/cho-duy.md` mục 20, Duy trả lời 15/12 "Cho dùng quốc kỳ"; [SK-180](SK-180-discoverer-basket-images-and-key-check-debt.md) "Quyết định đã ghi" và Thảo luận (designer, dev 15/12).

## Mục tiêu
Bé Discoverer thấy hình nhiều lá cờ trên giỏ "Countries" ở màn Chơi bài *Các châu lục và đại dương*, như hai giỏ "Continents", "Oceans" bên cạnh. Bé tách được "quốc gia" (có cờ riêng) khỏi "châu lục".

## Hiện trạng
- `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md` nhóm `tray_countries`: có `alt` và clip («Many different flags on poles» / «Nhiều lá cờ khác nhau trên cột cờ»), chưa có ảnh (manifest `content/images/discoverer/be-mat-trai-dat/cac-chau-luc-va-dai-duong.json` không có khoá `tray.tray_countries`).
- Bản nháp SK-180 (ngoài git): `/private/tmp/claude-501/s/235946646309/scratchpad/S180/flags-draft/b02-tray.tray_countries.svg` (nguồn) và `cac-chau-luc-va-dai-duong.tray.tray_countries.jpg` (xuất). 5 lá cờ: Canada, Colombia, Kenya, Thuỵ Điển, Ấn Độ, nhúng nguyên SVG `File:Flag of ….svg` (Commons, Public domain), cột cờ và đồi giấy cắt tự vẽ.
- `tools/content-cli/src/images/license.ts:120–125` loại mọi file Commons có `Restrictions`. 5 file cờ đều có `insignia`; Canada có thêm `trademarked`.

## Phạm vi
1. **dev:** ngoại lệ hẹp trong luật giấy phép, chỉ cho quốc kỳ:
   - Nhận file Commons khi `Restrictions` chỉ gồm `insignia` **và** mục trong manifest khai báo rõ là quốc kỳ (ví dụ trường `national_flag: true` trên phần ghép hay mục ảnh; dev chọn tên, ghi vào schema và README).
   - Mọi hạn chế khác (`trademarked`, `personality`…) vẫn loại, kể cả khi đi kèm `insignia`. File không khai báo quốc kỳ mà có `insignia` vẫn loại.
   - Comment trong code ghi lý do và nguồn quyết định (Duy 15/12, cho-duy mục 20a).
   - Test cho ba trường hợp: nhận, loại vì thiếu khai báo, loại vì có thêm hạn chế khác.
2. **designer:** dựng lại hình ghép từ bản nháp.
   - Thay lá Canada (dính `trademarked`) bằng một quốc kỳ khác mà trang Commons chỉ ghi `insignia`. Kiểm bằng API extmetadata, ghi kết quả vào Thảo luận.
   - Điều kiện cho lá thay: thành viên Liên Hợp Quốc; không cờ Việt Nam, Nhật Bản; không vùng tranh chấp; không chữ; hình đơn giản, bé nhìn rõ ở ô giỏ. Ưu tiên lá giữ cho bộ cờ trải nhiều châu lục.
   - Đưa SVG nguồn vào `content/images/own/be-mat-trai-dat/b02-tray.tray_countries.svg` và JPEG vào `content/images/composed/be-mat-trai-dat/cac-chau-luc-va-dai-duong.tray.tray_countries.jpg`.
   - Thêm mục `tray.tray_countries` vào manifest, có `parts` ghi nguồn từng lá, `note` liệt kê tên nước, URL và giấy phép.
3. **content-editor:** sửa brief và ghi chú `>` của `tray_countries` theo bộ cờ mới. Bỏ trạng thái "chờ Duy", ghi Duy cho dùng quốc kỳ 15/12. **Không đổi `alt`, nhãn, lời mascot** (không `tts`).
4. **dev:** `images fetch` thư mục `be-mat-trai-dat`; `refresh --cache-only` nếu cần; build gói phẳng và `--split` (`--min-app-version 0.4.0 --require-lang en,vi`), `check-pack` cả hai, `check-bundle`; ghi hash.

## Ngoài phạm vi
- Hai thẻ cờ Việt Nam, Nhật Bản (ảnh chụp, giữ nguyên).
- `explore_vietnam` (luật bản đồ, cho-duy mục 4).
- Mọi clip mới.

## Tiêu chí nghiệm thu
- [ ] `npm test` toàn bộ xanh, có test mới cho ngoại lệ (3 trường hợp ở Phạm vi 1); `tsc --noEmit` sạch.
- [ ] `images fetch` nhận đủ các lá cờ của `tray_countries`. Một file cờ có `trademarked|insignia` vẫn bị loại khi thử (test hoặc chạy tay, ghi kết quả).
- [ ] `images check content/images --strict`: exit 0, lỗi 0, `image_key_missing` cảnh báo **2 → 1** (chỉ còn `explore_vietnam`), orphan 0, lệch khung 0, `same_as` chết 0.
- [ ] `validate content`: 0 lỗi, 642 cảnh báo, từng mã khớp mốc trước ticket.
- [ ] Gói phẳng và tách build được, `check-pack` OK cả hai, `check-bundle` rc=0. Không clip mới (cache `index.json` không tăng).
- [ ] Tester mở ảnh `tray_countries` trong gói (`content/.build/pack/assets/…`):
  - mô tả thấy gì và đếm số lá cờ;
  - xác nhận không có cờ Việt Nam, Nhật Bản, không chữ;
  - xác nhận khớp `alt` EN/VI và cùng nét giấy cắt;
  - xác nhận phần giữa vẫn đọc được khi app cắt ô vuông.
- [ ] Manifest ghi nguồn, giấy phép từng lá. README phần "Quy tắc giấy phép" ghi ngoại lệ quốc kỳ.

## Phụ thuộc
Không.

## Quyết định đã ghi
- (phiên chính 15/12) Duy chọn 20(a): cho dùng quốc kỳ.
  - Ngoại lệ chỉ mở cho nhãn `insignia` trên quốc kỳ có khai báo. `trademarked` vẫn loại, vì đó là nhãn hiệu, Duy chưa cho. Vì vậy lá Canada phải đổi.
  - Không vẽ lại cờ thành file `own` để lách luật. Dùng file gốc Commons qua ngoại lệ có ghi lý do, để màn "Nguồn hình" ghi đúng nguồn.

## Câu hỏi còn mở
Không.

## Thảo luận
- (designer 15/12, mục 2 xong) **Lá thay: Jamaica (Bắc Mỹ).** Thành viên LHQ, hình saltire xanh lá, đen, vàng, không chữ, không dính vùng tranh chấp; giữ bộ cờ trải năm châu: Jamaica (Bắc Mỹ), Colombia (Nam Mỹ), Kenya (châu Phi), Thuỵ Điển (châu Âu), Ấn Độ (châu Á).
  - **Kiểm Restrictions bằng API Commons (`prop=imageinfo&iiprop=extmetadata`, 15/12):** `Flag of Jamaica.svg` Public domain, `insignia`; `Flag of Colombia.svg` Public domain, `insignia`; `Flag of Kenya.svg` Public domain, `insignia`; `Flag of Sweden.svg` Public domain, `insignia`; `Flag of India.svg` Public domain, `insignia`. Chứng cứ cho luật "thêm hạn chế khác vẫn loại": `Flag of Canada (Pantone).svg` là `trademarked|insignia`.
  - **Phát hiện đáng lưu ý (→ pm):** bản nháp SK-180 dùng nhầm biến thể *Pantone*. `File:Flag of Canada.svg` (bản thường) Commons chỉ ghi `insignia` (Public domain), tức cũng hợp ngoại lệ. Vẫn làm theo yêu cầu, đã đổi sang Jamaica; nếu muốn lại Canada thì chỉ cần thay URL một phần và ghi lại, không phải vẽ lại gì. Cũng chỉ `insignia`: Chile, Australia (kiểm cùng lượt).
  - **File đã đặt:** `content/images/own/be-mat-trai-dat/b02-tray.tray_countries.svg` (nguồn, cờ nhúng nguyên SVG Commons), `content/images/composed/be-mat-trai-dat/cac-chau-luc-va-dai-duong.tray.tray_countries.jpg` (1024×1024, 37 KB, xuất bằng sharp), mục `tray.tray_countries` trong `content/images/discoverer/be-mat-trai-dat/cac-chau-luc-va-dai-duong.json` (đặt trước `tray.tray_continents`), 5 phần `parts` đều có `"national_flag": true`, `note` liệt kê nước, URL, giấy phép. Chưa chạy `images check`/`fetch` (chờ dev xong ngoại lệ schema).
  - **Đã mở ảnh JPEG:** đếm đúng 5 lá trên 5 cột cờ vàng nhạt có bi vàng hoè, trời xanh trơn, ba lớp đồi xanh; không chữ, không cờ Việt Nam, Nhật Bản. Lá nằm ở dải cao 220–440 của ô vuông. Khi app cắt vuông giữa 80% (x 114–910): Colombia, Kenya, Thuỵ Điển còn trọn; Jamaica còn khoảng 3/4 và Ấn Độ khoảng một nửa, vẫn nhận ra (saltire, cam trắng lục), ảnh gốc đã vuông nên ô vuông đầy đủ thấy trọn cả năm.
- (content-editor 15/12, mục 3 xong) Sửa `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md`, nhóm `tray_countries`: `image.brief` (dòng 287) đổi sang [hình ghép] năm quốc kỳ Jamaica, Colombia, Kenya, Thuỵ Điển, Ấn Độ, giữ các điều cấm (không cờ Việt Nam, Nhật Bản, không vùng tranh chấp, không người, toà nhà, biểu ngữ, logo, chữ); ghi chú `>` (dòng 290) bỏ "chờ Duy", ghi Duy cho dùng quốc kỳ 15/12, SK-181, tên file nguồn và xuất, nguồn Commons Public domain, lý do thay Canada, lý do không dùng ảnh chụp (giữ ngắn). Đồng bộ thêm dòng 813 (danh sách ảnh mới, bỏ [CẦN KIỂM] và "PM hoặc Duy duyệt"). Không đổi `alt`, `label`, lời mascot; không cần `tts`. `_topic.md` không nhắc `tray_countries`, không sửa. Còn lại cho tester: mở ảnh đối chiếu `alt` và đếm lá cờ.

**(dev 15/12) Phạm vi 1 xong (ngoại lệ quốc kỳ trong luật giấy phép).**
- Tên trường: `national_flag` (boolean, tuỳ chọn) trên mục ảnh Commons đơn (`Picked`) và trên phần ghép `parts[]` (cùng định nghĩa `Picked` trong `tools/content-cli/schema/image-selection.schema.json`, nên một chỗ khai báo cho cả hai).
- `classifyCommons(meta, pageUrl, nationalFlag = false)` (`src/images/license.ts`): tách `Restrictions` theo `|`, bỏ khoảng trắng; nhận khi khai báo và mọi nhãn đều là `insignia`. `trademarked`, `personality`… vẫn loại kể cả đi kèm `insignia`; không khai báo thì loại như cũ. Giấy phép (BY-SA, NC…) vẫn kiểm sau đó. `commonsCredit(file, nationalFlag)` chuyển cờ; `fetch` (`checkCommons`) đọc `picked.national_flag`. `search` không đổi (mặc định false).
- Test mới (`test/images.test.ts`, "quốc kỳ (SK-181)"): nhận; loại vì thiếu khai báo; loại vì `trademarked|insignia` dù có khai báo; thêm `personality`, và BY-SA kèm insignia vẫn loại.
- README "Quy tắc giấy phép" có dòng ngoại lệ.
- Kết quả: `tsc --noEmit` sạch; `npm test` 857 test (856 pass, 1 fail là test thời gian `markdown.test.ts` D5 "validate cả thư mục dưới 8 giây": 8,5 s khi máy bận, không liên quan, chạy lại riêng file: 113/113 pass, D5 4,6 s); `test:audio` 20/20.
- Chưa chạy `images fetch`/`build` (chờ designer dựng hình). Lưu ý cho designer: mỗi lá cờ trong `parts` phải có `"national_flag": true`; `source_url` dạng `https://commons.wikimedia.org/wiki/File:Flag_of_….svg` và `file_url` upload.wikimedia.org như mục Commons thường.


**(tester 15/12, vòng 1) Kết quả: CHƯA ĐỦ để đóng, phần mã và ảnh PASS, phần chờ script nền chưa kiểm.**
- PASS · Ngoại lệ trong `license.ts`: chỉ nhận khi `national_flag` và mọi nhãn Restrictions đều là `insignia`; `trademarked|insignia`, `personality`, thiếu khai báo, BY-SA kèm insignia đều loại; `search` không đổi (mặc định false); `fetch` chỉ đọc `picked.national_flag`. Không nới luật cho file khác. Test "quốc kỳ (SK-181)" đủ 3 trường hợp. `node --test test/images.test.ts`: 72/72 pass.
- PASS · README "Quy tắc giấy phép" có dòng ngoại lệ; schema có `national_flag` ở `Picked` (dùng cho cả `parts[]`).
- PASS · Manifest `tray.tray_countries`: 5 phần, mỗi phần có source_url, file_url, tác giả, Public domain, `national_flag: true`; `note` liệt kê URL. `images fetch` (fetch.log): 0 lỗi, hình ghép 1 xử lý mới, 0 chờ ghép.
- PASS · `images check` (ic.out): lệch khung 0, same_as chết 0, `image_key_missing` lỗi 0 và cảnh báo 1, orphan 0. `validate` (val.out): 0 lỗi, 642 cảnh báo (mốc cũ 642).
- PASS · Ảnh trong gói (`content/.build/pack/assets/869835049c22….webp`, 512x512, alt EN/VI khớp): 5 lá cờ trên 5 cột cờ: Jamaica, Colombia, Kenya, Thuỵ Điển, Ấn Độ. Không cờ Việt Nam, Nhật Bản, không chữ. Cắt vuông giữa 80% (đã thử): Colombia, Kenya, Thuỵ Điển trọn, Jamaica và Ấn Độ mất một phần cạnh nhưng còn nhận ra.
- GÓP Ý · Nét ảnh: hai giỏ bên cạnh (Continents = ảnh vệ tinh Trái Đất, Oceans = ảnh chụp biển) là ảnh thật; giỏ Countries là hình phẳng vẽ (trời, đồi, cột cờ), không cùng chất liệu. Không vi phạm luật, nhưng lệch nhìn tổng thể.
- GÓP Ý · Lá cờ nằm sát mép trái/phải (Jamaica x 77, Ấn Độ x 997 trên 1024); nếu app crop vuông chặt hơn thì mất cờ. Nên dịch vào trong 30–40 px.
- GÓP Ý · Hash cache `.images/11e3a0a2639e.jpg` khác file composed (xử lý lại), không phải lỗi.
- CHƯA KIỂM · `npm test` toàn bộ, `tsc --noEmit`, build tách `--split`, check-pack (flat: build rc=0, cp-flat.rc chưa có), check-bundle, "images check --strict" exit code: script nền S181/run.sh chưa xong (không có all.done). Hash gói phẳng ở build-flat.log: content_version 2306182faa7f. Không có clip mới: chưa so `index.json`.
- (phiên chính 15/12, mục 4 chốt) Script nền `S181/run.sh` xong: build phẳng rc 0 (`2306182faa7f`), check-pack phẳng OK (5753 ảnh, 160.5 MB), build `--split` rc 0 (`055802afc0cf`), check-pack remote OK, check-bundle 0 lỗi (6514 file). Cache clip `index.json` 68470, không đổi (không clip mới). Máy rảnh, chạy lại: `tsc --noEmit` sạch, `npm test` 857/857, `test:audio` 20/20. Tiêu chí còn để ngỏ ở vòng 1 của tester đều đạt; ticket đóng.
  - Góp ý tester không chặn, không làm: giỏ là hình vẽ phẳng, hai giỏ cạnh là ảnh chụp; hai lá ở mép (Jamaica, Ấn Độ). Ảnh vuông nên app không cắt; dịch cờ vào trong thì phải build lại gói (khoảng một giờ), để lần sửa ảnh sau gộp chung.
