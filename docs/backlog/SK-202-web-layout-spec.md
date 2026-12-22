# SK-202 · Layout web ba cỡ màn và chữ riêng của web

Trạng thái: done (22/12, tester PASS có điều kiện, 3 lỗi đã sửa) · Ngày: 2026-12-22 · Phụ trách: designer (A), content-editor (B) · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 3, 7; canvas `design/play-ui/project/` (màn 390 và `iPad-*`); `packages/design-tokens/tokens.json`; Duy giao 22/12

## Mục tiêu
Dev dựng được mọi màn trên laptop, tablet và điện thoại mà không phải đoán bố cục, trạng thái chuột hay bàn phím.

## Phạm vi
### A. Designer
**Được sửa:** `design/play-ui/web/` (mới), `packages/design-tokens/tokens.json` chỉ để **thêm** nhóm `layout.web.*` và token focus/hover (không đổi token cũ; chạy lại script Swift để `check:swift` xanh).

1. **`design/play-ui/web/web-layout-spec.md`**: điểm gãy 744 và 1024, nội dung tối đa 1280, lề, cột, thanh điều hướng (dưới đáy ở điện thoại, sidebar 300 khi ngang), chiều cao tối thiểu 640. Một bảng: màn → file canvas gốc cho từng cỡ → chỗ khác. Màn nào iPad dùng nguyên được thì chỉ ghi vậy, không vẽ lại.
2. **Trạng thái mới, app iOS không có:** con trỏ rê qua, vòng focus bàn phím (thấy rõ trên mọi màu nền, đạt tương phản 3:1, hợp style giấy cắt không viền), đang nhấc thẻ, chỗ thả hợp lệ, đang tải bài, ảnh lỗi, mất mạng.
3. **Artboard mới** (`.dc.html`, cùng cách làm canvas hiện có), chỉ các màn thật sự khác:
   - Nút bắt đầu bài (cử chỉ mở tiếng) cho Explorer, Discoverer, Scientist; cỡ 390 và 1280 × 720;
   - Trang chủ 1280 × 720;
   - Học 1280 × 640 và Quiz 1280 × 640 (màn thấp);
   - Chơi xếp giỏ và bảng sắp xếp 1280 × 640, có trạng thái chọn thẻ bằng bàn phím;
   - Cài đặt web (giọng đọc, tự đọc, nơi lưu tiến độ, xoá dữ liệu).
4. Giữ luật cũ: vùng chạm 72 / 56 / 48, bán kính 20 / 10 / 6, một lượt hiện mỗi màn, giấy vụn chỉ ở Thưởng, sai không rung.

### B. Content-editor
**Được sửa:** `content/ui/SK-202-web-strings.md` (mới, mẫu như `content/ui/SK-185-parent-report-strings.md`).
Chữ EN/VI cho chỗ xcstrings chưa có: nút bắt đầu bài, công tắc tự đọc, "tiến độ lưu trên trình duyệt này", xoá dữ liệu của bé (hai bước), đang tải, mất mạng, không tìm thấy bài, trình duyệt quá cũ, mẹo bàn phím cho màn Chơi. Tìm khoá có sẵn trước khi viết mới. Không tạo clip mới; câu nào cần đọc to thì dùng câu `ui-voice` đã có. Câu về lưu và xoá dữ liệu gắn `[CẦN DUY DUYỆT pháp lý]`.

## Ngoài phạm vi
Vẽ lại màn đã có, trang giới thiệu, logo, đổi style E, viết code.

## Tiêu chí nghiệm thu
- [x] Bảng màn × 3 cỡ đủ mọi route ở `web-plan.md` mục 5 và mọi bước bài (kể cả Đọc, Thí nghiệm, Câu hỏi mở, cảnh động); không ô nào để trống.
- [x] Mỗi artboard mở bằng Chrome ở đúng cỡ ghi: không cuộn ngang, nút chính thấy được không cần cuộn ở 1280 × 640.
- [x] Màu và chữ chỉ lấy từ token; token mới có tên, giá trị, chỗ dùng trong spec; `npm test`, `check:swift` của `design-tokens` xanh, `Tokens.swift` chỉ thêm dòng.
- [x] Vòng focus có số tương phản đo trên nền giấy, nền chàm và nền ảnh, đều từ 3:1.
- [x] Danh sách chữ web đủ EN/VI, có khoá, chỗ dùng; không trùng khoá đang có trong `Localizable.xcstrings`.

## Phụ thuộc
Không. Chạy song song SK-200, SK-201. Làm mục 1–2 trước vì đợt 1 cần; artboard mục 3 theo thứ tự ticket: bắt đầu bài, Học, Quiz, Chơi, Trang chủ, Cài đặt.

## Quyết định đã ghi
- (22/12, pm) Laptop dùng lại bố cục iPad ngang thay vì thiết kế màn máy tính riêng: 28 artboard iPad đã qua kiểm (SK-112), khác biệt thật chỉ là màn thấp, chuột và bàn phím.
- (22/12, pm) `Tokens.swift` do script sinh, đổi theo `tokens.json` ở ticket này; ngoài file sinh ra đó không đụng `apps/ios`.

- (22/12, content-editor) Phần B ở `content/ui/SK-202-web-strings.md`, khoá mới tiền tố `web.`, đặt ở `features/<tên>/strings.json`. Không tạo clip; chỉ màn lỗi và không tìm thấy đọc `gate.child_hint` (phải hiện đúng nguyên văn thì mới phát được).
- (22/12, content-editor) Luồng xoá hai bước dùng lại khoá `guest.delete.*` và `profile.delete.step*`, chỉ viết mới nút, thân bước một và câu lỗi: câu cũ nói về tài khoản và máy chủ, web v1 không có.
- (22/12, content-editor) Câu `ui-voice` có chữ "chạm" giữ nguyên trên laptop để khớp clip.
- (22/12, designer, A) Màn mới và màn khác iPad nằm ở `design/play-ui/web/` (20 artboard `Web-*`, sinh bằng `gen_web.py`, mỗi file một trạng thái để mở thẳng bằng Chrome; `canvas.json` riêng). Không sửa `design/play-ui/project/` vì ngoài vùng được sửa của ticket.
- (22/12, designer) Màn thấp 640: chọn 2–3 ảnh xếp một hàng thay vì một cột; kho bảng sắp xếp 3 cột; nút Kiểm tra của bảng chuyển xuống dưới bảng; linh vật đứng cạnh bong bóng. Lý do: số đo iPad cao hơn vùng 528 còn lại.
- (22/12, designer) Gói hiện tại bảng nhiều nhất **6 ô**, giỏ tối đa 3, thẻ tối đa 8, nhãn thẻ dài nhất 42 ký tự; câu hỏi của SK-206 về bảng 8 ô không xảy ra. Số đo ở spec mục 1.2.
- (22/12, designer) Tờ xem to ở Chơi Discoverer trên web có hàng giỏ nhỏ ở mọi cỡ và lớp mờ phủ cả màn (iPad không có hàng giỏ nhỏ), để làm được bằng bàn phím trong một `dialog` (theo bảng "Ba cách chơi" của SK-206).
- (22/12, designer) Vòng focus là giấy `#FBF6EA` 3 px và chàm sẫm `#24395A` tới 7 px; xấu nhất 3,28:1 trên mọi màu. `cham` thường chỉ đạt 2,90 nên không dùng.

## Câu hỏi còn mở
Không.

## Thảo luận
- [Đã xử lý 22/12: đã vào SK-203] (content-editor → pm) Xoá dữ liệu trên web không có cổng phụ huynh, bé tự bấm qua hai bước được. iOS đặt việc này sau cổng (`gate.*`, `gate.purpose.delete_guest` đã có sẵn chữ). Đề xuất dùng lại cổng đó ở Cài đặt web (SK-203); chưa có chữ mới nào cần thêm.
- [Đã xử lý 22/12: đã vào SK-206, mục "Ba cách chơi"; chữ đã sửa theo] (content-editor → pm, dev SK-206) Discoverer trên iOS chạm thẻ thì xem to (`lesson.play.a11y.zoom`), còn SK-206 ghi Enter là nhấc thẻ. Mẹo bàn phím đang viết theo SK-206 ("Enter: pick it up"); nếu Enter mở hình to trước thì cần sửa `web.play.keys.lift`.
- (content-editor → designer) Nếu phần A cần chữ chưa có trong `content/ui/SK-202-web-strings.md`, ghi xuống đây. Lúc viết phần B chưa có khoá nào được yêu cầu.
- (22/12, designer) `→ content-editor` artboard còn dùng chữ tạm, cần khoá: (a) công tắc Tự đọc hiện chữ "Bật" / "Tắt" (đề xuất `web.settings.switch.on` / `.off`); (b) tab bìa hồ sơ Scientist ở màn bắt đầu "Hồ sơ · Bài 3" (đề xuất `web.start.dossier %lld`, hoặc chỉ rõ khoá có sẵn). Tên bài, câu hỏi và nhãn thẻ trong artboard là chữ mẫu của designer, không phải nội dung.
- (22/12, content-editor → designer) Đã thêm khoá: (a) `web.settings.switch.on` / `.off` ("Bật" / "Tắt"); (b) `web.start.dossier %lld`, chữ VI là "Hồ sơ khám phá · Bài %lld" (dài hơn chữ tạm, để không lẫn với hồ sơ của bé), EN "Case file · Lesson %lld". Artboard và `gen_web.py` còn ghi "Hồ sơ · Bài 3".
- (22/12, designer) `→ dev` (SK-200 export-css): token mới có `shadow.*` nhiều lớp có `spread`, `motion.preset.hover` và `.lift` kiểu `stateTransition`, `layout.web.loading_delay` kiểu `duration`. Nút hai lớp và nút tròn trên web dựng bằng `box-shadow`, không kéo giãn SVG (spec mục 6).
- (22/12, designer → tester) Đã sửa đợt 0: (1) spec ghi xoá dữ liệu phải qua cổng phụ huynh, thêm mục cổng và board `Web-Gate-1280x640` (từ 744 là khung 600, điện thoại dùng `Account-Gate`). Khoá dùng: `gate.title`, `gate.purpose.delete_guest`, `gate.child_hint`, `gate.subtitle`, `gate.problem_a11y %lld %lld`, `gate.answer.label`, `gate.wrong`, `gate.confirm`, `gate.cancel` (`→ content-editor` chép vào mục 8 của file chữ). (2) Tab Scientist dùng `web.start.dossier`. (3) Thanh bên: Thẻ, Huy hiệu, Từ vựng. (4) "Cài đặt" cao 56. Thêm spec 6.1: vân sợi giấy nền.
- (22/12, designer) `→ pm` muốn publish artboard web lên canvas thì cần chép `Web-*.dc.html` và ghép `web/canvas.json` vào `project/canvas.json`.
- (22/12, tester) **Kết quả đợt 0: PASS có điều kiện** (sửa mục 1 trước khi SK-203 làm Cài đặt).
  - Đạt: bảng màn × 3 cỡ đủ route và bước, không ô trống, board nhắc tới đều có; 20 artboard mở đúng cỡ bằng Chrome: không cuộn ngang, không nút nào ra ngoài khung; 31 token mới, token cũ không đổi, `Tokens.swift` chỉ đổi dòng đếm và thêm dòng, design-tokens 17/17, `check:swift` khớp; tính lại tương phản vòng focus 9,36 / 8,39 / xấu nhất 3,29; 44 khoá `web.*` đủ EN/VI, không trùng `Localizable.xcstrings`, khoá dùng lại đều có.
  - **Lỗi 1** (→ designer): `web-layout-spec.md:100` ghi `/settings` "không cổng phụ huynh", trái quyết định 22/12 ở SK-203 (xoá dữ liệu phải qua cổng `gate.*`). Chưa có bố cục web cho cổng, và `SK-202-web-strings.md` mục 8 chưa liệt kê khoá `gate.*` cho luồng này (→ content-editor).
  - **Lỗi 2** (→ designer): `Web-Start-Scientist-{390,1280}` vẫn là chữ tạm "Hồ sơ · Bài 3"; khoá đã chốt `web.start.dossier` = "Hồ sơ khám phá · Bài %lld" (`gen_web.py` dòng 190). Chữ dài hơn, cần xem tab có vừa.
  - **Lỗi 3** (→ designer, pm): `Web-Home-1280x720` xếp Thẻ · Từ vựng · Huy hiệu (theo canvas iPad); spec, SK-203 và `HomeScreen.swift:66-69` là Thẻ · Huy hiệu · Từ vựng. Chốt một thứ tự.
  - Góp ý: `Web-Home` mục "Cài đặt" cao 48, nhóm Discoverer cần 56 (ghi rõ nếu coi là mục cho người lớn). Màu hình minh hoạ trong artboard là màu vẽ tay ngoài token (chỉ tính là tranh mẫu; dev không chép). Artboard không có `support.js` và tải font Google (chỉ ảnh hưởng khi mở file thiết kế).
  - Chưa kiểm: so từng artboard với canvas iPad, vùng chạm trong các board `Web-States`.
