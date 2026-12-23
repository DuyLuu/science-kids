# SK-198 · Bản vẽ cảnh động khớp với app sau SK-196 và SK-197

Trạng thái: done (23/12, chưa mở trên canvas Claude Design) · Ngày: 2026-12-23 · Phụ trách: designer · Tester: phiên chính xem ảnh (chỉ file thiết kế, không đổi app)
Nguồn: designer nêu khi làm [SK-196](SK-196-ios-scene-label-size.md); lời Mặt Trăng ở [SK-197](SK-197-scene-label-room.md)

## Mục tiêu
Người làm sau mở `design/play-ui/project/Discoverer-Scene.dc.html` thì thấy đúng màn đang chạy trên iPhone.

## Hiện trạng
Bản vẽ dừng ở SK-188: trang chạy còn thẻ "Em đoán · You guessed", nhãn trong hình cỡ cũ, hình 350 × 292 và 300 × 250, tờ giải thích còn lời cũ của cảnh Mặt Trăng.

## Phạm vi / Ngoài phạm vi
- Trong: trang chạy và trang giải thích của artboard này (thẻ "Em đoán", cỡ và màu nhãn, cỡ hình, cách chia chỗ, lời giải thích khi đoán sai).
- Ngoài: đổi thiết kế, đổi app hoặc web, các artboard khác, publish canvas.

## Tiêu chí nghiệm thu
- [x] Trang chạy không còn thẻ "Em đoán"; tờ giải thích vẫn nhắc lại bé đã đoán gì.
- [x] Nhãn 13 u, khoảng cách dòng 1,1, dòng hai của nhãn sáng màu `giay`; hình trang chạy khoảng 273 × 227, trang giải thích 264 × 220.
- [x] Lời giải thích khi đoán sai (EN, VI) đúng như trong gói `5cb80af4d78c`.
- [x] Ba trạng thái `predict`, `run`, `done` vừa 390 × 844, không tràn, không đè; so với ảnh iPhone 16 thì cùng bố cục.

## Quyết định đã ghi

- (23/12, designer) Artboard chép màn iPhone 16 đang chạy, không thiết kế lại. Ngoài bốn mục của ticket, chép luôn phần khung đã lệch: đầu trang chỉ còn nút lùi và bốn ô bước (bỏ tên bài và nhãn bước); câu đoán và câu nhắc khoá đúng chữ trong gói; loa và nút VI xếp dọc ở thẻ câu hỏi, lời đọc và tờ giải thích; chấm trang "4/6" và thanh lùi/tới của bài (nút tới chỉ có mũi tên); nút Chạy chỉ một thứ tiếng.
- (23/12, designer) Chữ 6 mốc và `alt` lấy từ `content/discoverer/he-mat-troi/04-mat-trang-trang-tron-trang-khuyet.md` (bản cũ trong artboard đã lỗi thời).
- (23/12, designer) Trạng thái mặc định để so với ảnh thật: `run` ở mốc 3/6 (t 7,38), `done` với lựa chọn đoán sai "Earth's shadow covers it". Đoán đúng vẫn xem được bằng cách bấm ở `predict` rồi kéo tới cuối.
- (23/12, designer) Trang chạy và trang giải thích là một bố cục như app: hình đứng yên, phần dưới là một vùng; ở `done` vùng này đứng ở cuối nên hàng tên trục ẩn. Lề trên 69 và dưới 41 chừa vùng an toàn, không vẽ status bar.
- (23/12, designer) Kiểm ở 390 × 844 bằng Chrome headless và một trình dựng tạm thay `support.js` (file này không có trong repo): ba trạng thái và thêm trạng thái đoán đúng đều cao đúng 844, không đè; hình 273 × 227 (`run`), 264 × 220 (`done`). Chưa mở trên canvas Claude Design.

## Thảo luận

- (23/12, designer) → pm, tester: nút sang trang. Ảnh thật ở `predict` và `run` có nút đỏ son, còn artboard giữ nút khoá (giấy lõm) theo `LessonSession.sceneOpens` (mở khi đã đoán và đã tới mốc cuối). Designer đoán ảnh chụp ở máy đã học trang này hoặc trong chế độ test mở sẵn, chưa kiểm được. Nếu người học mới cũng thấy nút đỏ ở `predict` thì là lỗi app cần ticket riêng.
- (23/12, designer) Khác ảnh có chủ ý: nút vàng ở artboard ghi "Play" (mặc định cho phép chuyển động); ảnh thật ghi "Next step" vì chụp khi bật giảm chuyển động. Tweak `reduceMotion` cho ra "Next step".
- (23/12, designer) Khác nhỏ còn lại: khung 390 × 844 thay vì 393 × 852 nên lệch vài pt; câu hỏi ở `predict` xuống dòng khác một chữ; mép giấy trong hình ở artboard răng cưa rõ hơn app do bộ lọc `paperD` chạy trực tiếp; hình ở thẻ lựa chọn là SVG của artboard, không phải ảnh WebP trong gói.
- (23/12, designer) → pm: `design/play-ui/web/web-layout-spec.md` dòng 64 và 85 dẫn tới `Discoverer-Scene` cho bố cục một cột dưới 1024. Không có số cũ nào phải sửa, nhưng artboard nay không còn đầu trang có tên bài và có thanh bài kiểu iPhone; web không nên chép hai phần đó từ board này. Không sửa file đó trong ticket này.

### Phiên chính chốt (23/12)
- Đã xem ba ảnh đặt cạnh ảnh iPhone 16: cùng bố cục, không tràn, không đè. 24/24 câu chữ của cảnh (câu đoán, lựa chọn, lời giải thích, 6 mốc) khớp với gói đang chạy.
- **Nút sang trang màu đỏ trong ảnh thật không phải lỗi app.** UI test chạy với cờ `-SKLearnGateOff` nên nút mở sẵn. Bé thật thì nút khoá tới khi đã đoán và đã xem tới mốc cuối (`ExplorerLearnStep.swift`, `held`; có test ở `SK188MotionSceneUITests`). Bản vẽ giữ nút khoá là đúng.
