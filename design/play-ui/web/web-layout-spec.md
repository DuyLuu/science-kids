# Spec bố cục web · Science Kids (SK-202 phần A)

Ngày: 22/12/2026 · designer. Đơn vị là px CSS, trùng số pt của canvas. Token ở `packages/design-tokens/tokens.json` (`layout.web.*`, `layout.ipad.*`, token phone). Artboard web ở cùng thư mục này (`Web-*.dc.html`, mỗi file một trạng thái, mở thẳng bằng Chrome đúng cỡ ghi trong tên). Chữ web: `content/ui/SK-202-web-strings.md`.

Nguyên tắc: web **không có bố cục máy tính riêng**. Laptop dùng bố cục iPad ngang đã kiểm (SK-112); chỉ khác ở màn thấp, chuột, bàn phím và mạng. Không dùng bảng dữ liệu, thanh trên kiểu trang quản trị, breadcrumb hay thẻ thống kê.

## 1. Khung và điểm gãy

| Cỡ | Bề rộng cửa sổ | Canvas gốc | Lề trái/phải | Cột | Điều hướng Hành trình · Thẻ · Huy hiệu · Từ vựng |
| --- | --- | --- | --- | --- | --- |
| Điện thoại | < 744 | board 390 × 844 | 20 (`screen_padding_x`); dưới 375 dùng 16 (`margin_x_narrow`) | 1 | Thanh đáy (như `Discoverer-Home`), rộng hết màn |
| Tablet dọc | 744–1023 | `iPad-*-Portrait` 820 × 1180 | 32 (`layout.ipad.margin_x`) | dải lời trên, nội dung dưới; lưới theo canvas | Dải tab đáy 600 canh giữa |
| Ngang | ≥ 1024 | `iPad-*-Landscape` 1180 × 820 | 32 | cột lời, khe 32, nội dung | Thanh bên 300 (`sidebar_width`) |

- Chỉ xét **bề rộng** để chọn bố cục; xét **chiều cao** để chọn số đo thấp. Không xét `orientation` hay loại thiết bị. Đổi cỡ cửa sổ giữa bài chỉ đổi hướng flex: không mất trạng thái, không phát lại lời đọc.
- Bố cục ngang: khung `width: min(100%, 1280px)`, canh giữa (`content_max_width`). Cửa sổ rộng hơn thì hai bên là nền điệp. Ở Trang chủ và Bộ sưu tập, thanh bên 300 nằm trong khung 1280 (nền thanh bên kéo tới mép trái cửa sổ).
- Cột lời khi ngang: `clamp(340px, 31.5% bề rộng khung, 420px)`. Ở 1280 là 403, nội dung còn 781; ở 1024 là 340 và 588. Chơi dùng cột 452 (`play_column_width`); dưới 1180 thì cột này co về 40 % khung.
- Ô trong lưới co theo chỗ: `min(cỡ token, (rộng vùng − khe) / số cột)`. Chữ và vùng chạm không co: 72 / 56 / 48 (Explorer / Discoverer / Scientist). Người lớn (Cài đặt, Nguồn hình) ≥ 48 và dòng chữ ≤ 640.
- Bán kính 20 / 10 / 6 theo `data-age`. Màu thế giới: gỉ đồng / đủ bộ / chàm.
- Không vẽ status bar giả. Điện thoại: chừa `env(safe-area-inset-*)`, dùng `100dvh`.

### 1.1 Chiều cao

| Chiều cao cửa sổ (bố cục ngang) | Cách làm |
| --- | --- |
| ≥ 760 | Số đo `layout.ipad.*` |
| 640–759 (dưới `short_height`) | Số đo thấp ở bảng dưới; trang **không** cuộn, nút chính luôn thấy |
| < 640 (`min_height`) | Cả trang cuộn; không cắt, không thu nhỏ thêm. Gồm cả trường hợp phóng trình duyệt 200 % |

| Số đo | iPad | Màn thấp |
| --- | --- | --- |
| Lề trên / dưới | 32 / 28 | 20 / 16 |
| Header tới hai vùng | 20 | 12 |
| Header (Discoverer, Scientist / Explorer) | 64 / 72 | không đổi |
| Vùng còn lại ở cao 640 | | 528 (Explorer 520) |
| Linh vật ở cột lời | 96 / 112, đứng trên bong bóng | 72, đứng bên trái bong bóng |
| Khoang đáy Quiz | 140 | 112 |
| Chọn ảnh, 2–3 lựa chọn | một cột thẻ 334 × 148 | **một hàng** 249 × 230 (2 lựa chọn: 340 × 230) |
| Chọn ảnh, 4 (Discoverer) | hàng 4 ô 184 × 230 | 183 × 230 |
| Chọn ảnh, 5–8 | 3 hoặc 4 cột × 2 | cao mỗi ô ≤ 190 |
| Ảnh Học | ≤ 600 | co giãn (`flex: 1`, `object-fit: cover`), ở 640 còn 450 |
| Ảnh trong câu hỏi | cao 300 / 380 | phần còn lại, giữ tỉ lệ, canh giữa (không kéo hết bề ngang rồi cắt) |
| Đúng/Sai: ảnh | ≤ 360 / 440 | ≤ 240 |
| `picture_bar_chart`: biểu đồ | 360 | 220 |
| `order_sequence`: ô khay | 150 | 130 |

Chữ dài hơn mẫu: **cột lời cuộn trong chính nó** (đệm 8 cho vòng focus); vùng nội dung và nút chính đứng yên.

Điện thoại cao dưới 720 (Safari có thanh địa chỉ): linh vật 72, ảnh co trước, nội dung cuộn, nút chính `position: sticky; bottom: 0` trên nền điệp.

### 1.2 Số đo màn thấp theo màn

| Màn | Ở 1280 × 640 |
| --- | --- |
| Nút bắt đầu (board vẽ ở 720) | Header 72, hai trang cao bằng phần còn lại (536 ở 640; 530 ở 720), ảnh cắt đầy co theo trang; linh vật 96, khoảng cách dọc 12. Rộng dưới 1280: trang phải giữ 420–470, ảnh lấy phần còn lại |
| Chơi một giỏ (Explorer) | Cột 452: lời (linh vật 72) rồi giỏ mở **200 × 316** (`basket_open_explorer_short`), giỏ chờ và giỏ đủ 88 × 139; kệ 3 cột ô 190 × 180 |
| Chơi mọi giỏ (Discoverer) | Cột 452: lời, 3 giỏ 136 × 215, mẹo bàn phím dưới giỏ; kệ 4 cột ô 146 × 170 |
| Bảng sắp xếp | Cột trái: lời, kho **3 cột** (thẻ 123 × 150 có tên; Explorer ô vuông 123). Vùng bảng: **Kiểm tra 220 chuyển xuống góc dưới phải** (iPad đặt ở cột trái), cùng hàng với mẹo bàn phím; bảng 781 × 448 (Explorer không có nút: 520). Ô: ≤ 5 ô là 120, 6 ô là `min(120, (rộng − 5 × 24) / 6)`, không dưới 96. `cycle`: bán kính `min(W, H)/2 − ô/2 − 10`. `stack`: cao tầng `(H − 8 × (n − 1)) / n` |
| Tổng kết | Hai tờ mở cao 450, hàng ảnh ý 96 (iPad 120); tờ nào dài hơn thì cuộn trong tờ; mũi tên ngoài tờ, luôn thấy |
| Thưởng | Linh vật 80, "Well done!" 36, sao 48, ô số 64; ảnh thẻ mới cao 260 |
| Đọc (Scientist) | Ảnh phải cao `min(420, còn lại − 78)`; đoạn đọc cuộn trong thẻ sổ |
| Thí nghiệm | Ảnh bước cao `min(460, còn lại − 78)`; danh sách bước cuộn trong cột trái |
| Câu hỏi mở | Hai cột cuộn riêng; nút đi tiếp ghim dưới cột phải |
| Cảnh động | Trái: cảnh khung 360:300 cao tối đa 440 (rộng 528), thanh kéo ngay dưới (cao 56). Phải (cột 340–420): câu đoán, phụ đề hoặc giải thích (cuộn riêng), ba nút 56, nút sang trang. Cảnh, lời và thanh kéo thấy cùng lúc. Dưới 1024: một cột như `Discoverer-Scene` |
| Trang chủ | Thanh bên cố định, mục cao 56; chỉ cột phải cuộn. Thẻ Học tiếp ảnh 195 × 150 |
| Chủ đề | Cột trái cố định: bìa cao 180 (iPad 230); lưới bài cuộn |
| Chào mừng, Hồ sơ | Cảnh giấy `min(560, còn lại)`; form cuộn, nút ghim dưới form |
| Bộ sưu tập, Nguồn hình | Cột phải cuộn |

## 2. Màn và canvas gốc theo ba cỡ

Tên board ở `design/play-ui/project/`, bỏ đuôi `.dc.html`; tên bắt đầu bằng `Web-` ở `design/play-ui/web/`. "Như iPad" nghĩa là dựng đúng board iPad, chỉ áp mục 1. Explorer và Scientist lấy board cùng tên nhóm khi có, không thì lấy board Discoverer rồi đổi `data-age`.

| Route / bước | Điện thoại | Tablet dọc 744–1023 | Ngang ≥ 1024 | Khác iPad |
| --- | --- | --- | --- | --- |
| `/` (chuyển hướng) | `Web-States-1280x1100` (đang tải) | như điện thoại | như điện thoại | Chỉ hiện khi quá 300 ms |
| `/welcome` chào mừng | `Discoverer-Welcome` | `iPad-Onboarding-Portrait` | `iPad-Onboarding-Landscape` | Không có nút đăng nhập |
| `/welcome` hồ sơ, giọng đọc | `Discoverer-Profile` | `iPad-Onboarding-Portrait` | `iPad-Onboarding-Landscape` | Ghi chú riêng tư dùng `web.profile.privacy` |
| `/home` | `Discoverer-Home-Roadmap-Full`, `Explorer-Home`, `Scientist-Home` | `iPad-Home-Portrait` | `iPad-Home-Landscape`, `Web-Home-1280x720` | Khung 1280; mục cuối thanh bên là "Cài đặt"; dải đồi giấy ở đáy bản đồ |
| `/topic?key=` | `Topic-Lessons-A` | `iPad-Topic-Portrait` | `iPad-Topic-Landscape` | Không có trạng thái tải theo chủ đề |
| `/lesson` nút bắt đầu | `Web-Start-{Explorer,Discoverer,Scientist}-390x844` | bản 390, cột rộng tối đa 560 canh giữa, ảnh 4:3 | `Web-Start-{…}-1280x720` | Màn mới |
| Khởi động | `Discoverer-Warmup`, `Explorer-Quiz` | `iPad-Warmup-Portrait` | `iPad-Warmup-Landscape` | Theo quy tắc Quiz màn thấp |
| Học `explore_groups` | `Explorer-Learn`, `Discoverer-Learn` | `iPad-Learn-Portrait` | `iPad-Learn-Landscape`, `Web-Learn-1280x640` | Màn thấp: linh vật cạnh bong bóng, ảnh co |
| Học `word_list` | `Discoverer-Learn` (trang Từ mới) | `iPad-Learn-Portrait` | `iPad-Learn-Landscape` | Màn thấp: hàng từ 120 |
| Học `motion_scene` | `Discoverer-Scene` | `Discoverer-Scene`, cảnh rộng tối đa 560 | mục 1.2 "Cảnh động" | Chưa có board iPad; bố cục ghi ở 1.2 |
| Đọc (Scientist) | `Scientist-Read` | `Scientist-Read-iPad-Portrait` | `Scientist-Read-iPad-Landscape` | Như iPad |
| Chơi một giỏ | `Explorer-Play-OneBasket` | `iPad-Play-OneBasket-Portrait` | `iPad-Play-OneBasket-Landscape`, `Web-Play-OneBasket-1280x640` | Giỏ 200 khi thấp; chuột, bàn phím |
| Chơi mọi giỏ | `Discoverer-Play-Sort`, `Scientist-Play` | `iPad-Play-Sort-Portrait` (ô kệ co còn 158 ở 744) | `iPad-Play-Sort-Landscape`, `Web-Play-Sort-1280x640` | Tờ xem to có hàng giỏ nhỏ (mục 5); chuột, bàn phím |
| Chơi `arrange_board` (row, cycle, axis, stack) | `{Explorer,Discoverer}-Arrange-*` | `iPad-Arrange-Portrait` | `iPad-Arrange-Landscape`, `Web-Play-Arrange-1280x640` | Khi thấp: kho 3 cột, Kiểm tra dưới bảng |
| Thí nghiệm | `Scientist-Experiment` | `Scientist-Experiment-iPad-Portrait` | `Scientist-Experiment-iPad-Landscape` | Như iPad |
| Quiz chọn ảnh, chọn nhiều | `Explorer-Quiz`, `Discoverer-Quiz` | `iPad-Quiz-Portrait` | `iPad-Quiz-Landscape`, `Web-Quiz-{Explorer,Discoverer}-1280x640` | Màn thấp: 2–3 ảnh một hàng; số phím trên ô |
| Quiz chọn chữ, điền từ, Đúng/Sai, thứ tự, biểu đồ | `Discoverer-{Quiz,QuizFill,QuizMyth}`, `Explorer-QuizTF`, `Scientist-Quiz` | `iPad-Quiz-Portrait` | `iPad-Quiz-Landscape`, `Web-Quiz-Text-1280x640` | Mục 1.1 |
| Gợi ý, phiếu kết quả | `Explorer-Quiz-Hint`, `Discoverer-Quiz` | `iPad-QuizResult-Portrait` | `iPad-QuizResult-Landscape`, `Web-Quiz-Text-1280x640` | Khoang đáy 112 khi thấp; phiếu cuộn nếu lời dài |
| Câu hỏi mở | `Scientist-OpenResponse` | `Scientist-OpenResponse-iPad-Portrait` | `Scientist-OpenResponse-iPad-Landscape` | Như iPad |
| Tổng kết | `iPad-Recap-Portrait` thu về một cột (ảnh ý 96), theo `RecapStep.swift`; chưa có board 390 | `iPad-Recap-Portrait` | `iPad-Recap-Landscape` | Mục 1.2 |
| Thưởng | `{Explorer,Discoverer,Scientist}-Reward` | `iPad-Reward-Portrait` | `iPad-Reward-Landscape` | Mục 1.2; giấy vụn một lần |
| `/cards` | `Discoverer-Cards` | `iPad-Collection-Portrait` | `iPad-Collection-Landscape` | Như iPad |
| `/badges` | `Discoverer-Badges` | `iPad-Collection-Portrait` | `iPad-Collection-Landscape` | Như iPad |
| `/words` | `Discoverer-Words` | `iPad-Collection-Portrait` | `iPad-Collection-Landscape` | Lật thẻ bằng Enter |
| `/settings` | `Web-Settings-390x1500` (cuộn), `Web-Delete-Step2-390x844` | một cột 640 | `Web-Settings-1280x720`, `Web-Delete-Step1-1280x720` | Màn mới, không tài khoản; xoá dữ liệu đi qua cổng phụ huynh (dòng dưới) |
| `/settings` cổng phụ huynh | `Account-Gate` (purpose `deleteGuest`) | khung giấy 600 canh giữa | khung giấy 600 canh giữa, `Web-Gate-1280x640` | Ô số là input của web; xem mục 4 |
| `/credits` | `iPad-Parent-Portrait` (mục Nguồn hình) thu về một cột | `iPad-Parent-Portrait` | `iPad-Parent-Landscape` | Bỏ danh sách mục bên trái, một cột 640; địa chỉ nguồn là chữ, không phải link |
| Không tìm thấy, trình duyệt cũ, lỗi tải | `Web-States-1280x1100` | như điện thoại | như điện thoại, cột 560 | Trang trình duyệt cũ là HTML tĩnh |

## 3. Trạng thái mới của web (mẫu: `Web-States-1280x1100`)

### 3.1 Con trỏ rê qua
Chỉ trong `@media (hover: hover) and (pointer: fine)`. Mảnh bấm được nhấc lên 2 (`motion.preset.hover`) và đổi sang `shadow.hover_lift`. Không đổi màu. Nút chính: mặt nhấc 2, lớp dưới dùng `shadow.button_under_hover`. Ô đang chọn giữ mẩu vàng hoè. Nút tắt, mảnh chỉ để xem: không đổi, con trỏ mặc định. Thẻ kéo được: `cursor: grab`, đang kéo `grabbing`. Ấn giữ vẫn là `press` (+3). Giảm chuyển động: không dịch, chỉ đổi bóng.

### 3.2 Vòng focus bàn phím
Một mảnh giấy lót hai lớp, không nét:

```css
:focus-visible { outline: 3px solid transparent; box-shadow: 0 0 0 3px #FBF6EA, 0 0 0 7px #24395A, 0 4px 6px 7px rgba(91,59,23,.25); } /* shadow.focus_ring */
[aria-pressed="true"]:focus-visible, [aria-checked="true"]:focus-visible { box-shadow: 0 0 0 3px #FBF6EA, 0 0 0 7px #24395A, 12px 13px 0 #E2A52A; } /* shadow.focus_ring_selected */
```

`outline` trong suốt giữ cho chế độ tương phản cao của Windows. Chỉ hiện với bàn phím (`:focus-visible`). Phần tử tròn phải có `border-radius: 50%` trên chính `<button>`. Vùng cuộn hoặc `overflow: hidden` chừa đệm ≥ 8 (`focus_clearance`). Nhãn cắt góc (`clip-path`) thì đặt vòng ở phần tử bọc ngoài.

Tương phản tính theo công thức WCAG (lớp ngoài chàm sẫm `#24395A`, lớp trong giấy `#FBF6EA`; hai lớp với nhau 10,77:1):

| Nền phía sau | Chàm sẫm | Giấy | Đạt nhờ |
| --- | --- | --- | --- |
| Giấy điệp `#F0E6CF` | **9,36** | 1,15 | lớp ngoài |
| Giấy sáng `#FBF6EA` | **10,77** | 1,00 | lớp ngoài |
| Giấy lõm `#E2D4B4` | **7,92** | 1,36 | lớp ngoài |
| Nền chàm `#2E4A6E` | 1,28 | **8,39** | lớp trong |
| Đỏ son `#A93A27` | 1,84 | **5,86** | lớp trong |
| Vàng hoè `#E2A52A` | **5,34** | 2,02 | lớp ngoài |
| Lá tre `#3F7A33` | 2,24 | **4,82** | lớp trong |
| Ảnh, màu bất kỳ | | | ≥ **3,28** với một trong hai lớp (quét mọi độ sáng 0–1) |

Vì vậy không đổi lớp ngoài sang `cham` `#2E4A6E`: trường hợp xấu nhất tụt còn 2,90.

### 3.3 Đang nhấc thẻ và chỗ thả
Trạng thái "đang nhấc" có ở: kéo bằng con trỏ (mọi trò, mọi nhóm) và chạm hoặc Enter ở **bảng sắp xếp Discoverer, Scientist**. Explorer chạm là trả lời; xếp giỏ Discoverer chạm là mở tờ xem to (mục 5).

| Trạng thái | Hình |
| --- | --- |
| Thẻ đang nhấc | scale 1,06, nghiêng −3° (`motion.preset.lift`), `shadow.drag_lift`, `aria-pressed="true"` |
| Chỗ cũ khi đang kéo bằng con trỏ | ô lõm `surface_sunken` + `shadow.sunken` |
| Giỏ nhận được | nâng 6, mẩu vàng hoè lệch 6/8 (như thẻ xem to iPad) |
| Ô trống nhận được | mặt `color.role.drop_target` (vàng hoè nhạt) |
| Chỗ đang trỏ tới hoặc đang chọn bằng mũi tên | thêm nâng 10 và `shadow.focus_ring` |
| Thả ra ngoài (mọi trò), Esc (bảng) | thẻ về chỗ; đọc `web.play.a11y.cancelled` |

Kéo tính từ 8 px (`drag_threshold`); ít hơn là chạm. Đang kéo thì `touch-action: none` trên thẻ.

### 3.4 Đang tải
Chờ 300 ms (`loading_delay`) rồi mới hiện. Linh vật `m-think` lắc nhẹ (`sway`, chuyển động lặp duy nhất), ba mảnh giấy lõm đúng chỗ ảnh, lời, nút sắp tới; chữ `web.loading.lesson` hoặc `web.loading.page`, vùng có `role="status"`. Không spinner tròn, không vệt sáng chạy, không thanh phần trăm.

### 3.5 Ảnh lỗi
Ô giữ đúng kích thước, mặt giấy lõm, mẩu gấp góc ở góc trên phải (`shape.fold_corner`), hình quả đồi cắt giấy nhỏ, chữ `web.image.missing` và `alt` của ảnh. Ảnh là **lựa chọn trả lời** thì luôn in tên lựa chọn (kể cả Explorer) và nút vẫn bấm được. Không bao giờ để biểu tượng ảnh vỡ của trình duyệt.

### 3.6 Mất mạng và lỗi
- Mất mạng khi bài đã tải: mẩu giấy trượt xuống dưới header (`slide`), `topic.alert.offline.title`, không chặn bài; tự biến mất khi có mạng.
- Không tải được: tờ giấy giữa màn (tối đa 560), linh vật `m-think`, tiêu đề, `gate.child_hint`, nút chính `content.error.retry`, liên kết `lesson.back`.
- Trình duyệt chặn lưu: một dòng `web.storage.blocked` trên mẩu giấy ở đầu Trang chủ và Cài đặt.

## 4. Màn mới

**Nút bắt đầu bài.** Một cử chỉ để mở tiếng. Trông như cuốn sách tranh đặt trên bàn: ảnh bìa trên tập giấy xếp lệch, dải giấy lõm mép xé làm mặt bàn, vài lá cắt giấy (trang trí, `aria-hidden`, không chuyển động). Một nút chính duy nhất, luôn có tam giác phát; bài dở đổi chữ sang `web.start.resume`. Người dùng bàn phím: nút được focus sẵn. Chuyển động lặp duy nhất: `nudge` trên nút.

| Nhóm | Ngang | Điện thoại | Nút |
| --- | --- | --- | --- |
| Explorer | Sách mở hai trang: ảnh trái, linh vật, tên bài, nút phải | ảnh trên, nút dưới | 112 cao, chữ 34, bo 20 |
| Discoverer | Cùng bố cục, thêm dòng chủ đề · bài n/N | như trên | 84 cao, bo 10 |
| Scientist | Bìa hồ sơ sổ có tab chàm `web.start.dossier %lld` ("Hồ sơ khám phá · Bài n", tab rộng theo chữ, một dòng): ảnh trái, tên bài và nút phải | bìa hồ sơ một cột | 66 cao, bo 6 |

**Cài đặt.** Hai tờ giấy (mỗi tờ ≤ 596) khi ngang, một cột 640 khi hẹp: "Ngôn ngữ" (ngôn ngữ và giọng đọc: ba lựa chọn radio; công tắc Tự đọc) và "Trình duyệt này" (nơi lưu tiến độ, Nguồn hình, phiên bản bài học, xoá dữ liệu). Công tắc là `<button role="switch">` hình hai mảnh giấy, có chữ Bật/Tắt bên cạnh. Xoá dữ liệu: **cổng phụ huynh**, rồi hai bước bằng `<dialog>`; ở cả hai bước nút giữ lại đứng trước, được focus sẵn, Esc = giữ lại. Đóng hộp thoại thì focus về nút đã mở.

**Cổng phụ huynh trước khi xoá.** Thứ tự: nút `web.delete.button`, cổng, bước một, bước hai, xoá. Không qua được cổng thì không tới được bước xác nhận. Luật lấy nguyên từ `ParentGateScreen.swift`: phép nhân một số 11–19 với một số 3–9; sai thì hiện mẩu báo `gate.wrong`, xoá ô và ra phép tính khác; nút Xác nhận tắt khi ô chưa có chữ số; câu `gate.child_hint` đọc một lần bằng clip có sẵn (không đọc khi công tắc Tự đọc tắt). Cổng là một màn (cùng route `/settings`), không phải hộp thoại: điện thoại đúng như `Account-Gate`, từ 744 trở lên đặt trong khung giấy 600 canh giữa, không cần board iPad riêng; ở cao 640 vừa không cuộn. Ô nhập: `inputmode="numeric"`, `autocomplete="off"`, được focus khi vào; Enter là Xác nhận; Esc hoặc nút quay lại (48) về Cài đặt, focus trả về nút xoá. Mỗi lần bấm xoá đều hỏi lại, không nhớ kết quả cổng.

Khoá dùng trong luồng: `gate.title`, `gate.purpose.delete_guest`, `gate.child_hint`, `gate.subtitle`, `gate.problem_a11y %lld %lld`, `gate.answer.label`, `gate.wrong`, `gate.confirm`, `gate.cancel`.

## 5. Bàn phím và thứ tự đọc
- Thứ tự DOM: header, vùng lời, vùng nội dung, nút chính. Mỗi vùng là `section` có nhãn.
- Lựa chọn quiz: radio hoặc checkbox thật; phím 1–6 chọn, mũi tên đổi, Enter trả lời. Khi focus bàn phím vào nhóm, mỗi ô hiện mẩu giấy số ở góc trên trái (ẩn khi dùng chuột, chạm).
- Chơi: **Enter làm đúng việc cú chạm làm**, theo bảng "Ba cách chơi" ở `docs/backlog/SK-206-web-play.md`:

| Kiểu | Enter trên thẻ | Focus sau đó | Mẹo (`web.play.keys.*`) |
| --- | --- | --- | --- |
| Explorer: giỏ từng giỏ, bảng từng ô | trả lời luôn, không nhấc | ở lại kệ (thẻ kế tiếp) | `reach`, `choose` |
| Discoverer: xếp giỏ | mở tờ xem to có **hàng giỏ nhỏ** | trong tờ, trên một giỏ; Esc đóng, focus về thẻ | kệ: `reach`, `zoom`; trong tờ: `basket`, `close` |
| Discoverer, Scientist: bảng | nhấc thẻ | trên một ô trống; mũi tên đổi ô, Enter đặt, Esc trả | `reach`, `lift`; đang nhấc: `move`, `drop`, `cancel` |

  Khung mẹo chỉ hiện khi focus đến bằng bàn phím; tên phím vẽ thành mảnh giấy nhỏ hình phím, câu vẫn đọc được trọn. Tờ xem to là `role="dialog"`, giữ focus bên trong, lớp điệp mờ phủ cả màn (iPad chỉ phủ kệ), mẹo phím của tờ nằm trong tờ. Hàng giỏ nhỏ trong tờ là chỗ khác board `iPad-Play-Sort` (iPad chạm giỏ thật): web dùng nút thật trong tờ để bàn phím không phải ra ngoài hộp thoại.
- Học: mũi tên trái/phải lật trang. Phiếu kết quả hiện thì focus vào phiếu; đóng thì về chỗ cũ.

## 6. Dựng bằng CSS
- Khối HTML lấy chiều sâu bằng `box-shadow` từ token, **không** đặt `filter: url(#paperE)` lên phần tử HTML (chậm trên máy yếu). `paperE` chỉ dùng trong SVG trang trí nhỏ; hình minh hoạ của bài đã nướng bóng sẵn.
- Nút hai lớp: `border-radius` + `box-shadow: 0 7px 0 #6E2216, 0 9px 6px rgba(91,59,23,.3)`, không kéo giãn SVG.
- Motion chép nguyên bộ CSS của canvas; `prefers-reduced-motion` tắt hết.

### 6.1 Vân sợi giấy của nền
Dùng đúng filter và độ đậm của canvas, không thêm token mới: `illustration.background_fiber` (độ mờ **0,25**) và, nếu làm cả hạt điệp, `illustration.background_diep` (độ mờ **0,8**) nằm trên lớp sợi. Không tăng, không giảm theo màn hay nhóm tuổi.
- Nướng thành ảnh nền lặp được (ô 512 × 512 trở lên, `stitchTiles="stitch"`), đặt trên màu `#F0E6CF` của nền trang; không chạy `feTurbulence` lúc chạy. Không xoay, không phóng ô ảnh.
- **Chỉ phủ nền trang** (`color.role.bg_screen`): phần nhìn thấy giữa các mảnh giấy, gồm hai bên khung 1280.
- **Không phủ:** mặt giấy sáng `#FBF6EA` (thẻ, ô lựa chọn, bong bóng, phiếu, hộp thoại, khung giấy 600), nút, thanh bên và tờ `#F7EFDD`, ô lõm, dải mặt bàn giấy lõm, ảnh và hình minh hoạ. Các mảnh này đặc và nằm trên lớp vân.
- Vân nằm yên khi cuộn hay chuyển trang; không đặt lên lớp mờ của hộp thoại.

## 7. Token thêm ở ticket này (chỉ thêm, không đổi token cũ)

| Token | Giá trị | Chỗ dùng |
| --- | --- | --- |
| `color.role.focus_ring` | `cham_deep` #24395A | lớp ngoài vòng focus |
| `color.role.focus_gap` | `giay` #FBF6EA | lớp trong vòng focus |
| `color.role.drop_target` | `vang_hoe_light` #F0C873 | ô trống nhận được thẻ |
| `shadow.focus_ring` | 0 0 0 3 giấy; 0 0 0 7 chàm sẫm; 0 4 6 7 mực bóng .25 | `:focus-visible` |
| `shadow.focus_ring_selected` | hai lớp trên; 12 13 0 vàng hoè | focus + đang chọn |
| `shadow.hover_lift` | 0 7 10 mực bóng .24 | rê chuột |
| `shadow.button_under_hover` | 0 9 0 đỏ son sẫm; 0 12 9 mực bóng .28 | rê chuột nút chính |
| `shadow.drag_lift` | 8 10 0 vàng hoè .85; 0 14 18 mực bóng .30 | thẻ đang nhấc |
| `motion.preset.hover` | y 0 tới −2, 120 ms | rê chuột |
| `motion.preset.lift` | scale 1 tới 1,06, xoay −3°, 160 ms | nhấc thẻ |
| `layout.web.breakpoint_tablet`, `breakpoint_landscape` | 744, 1024 | mục 1 |
| `layout.web.content_max_width`, `min_height`, `short_height` | 1280, 640, 760 | mục 1 |
| `layout.web.margin_x_narrow` | 16 | điện thoại dưới 375 |
| `layout.web.margin_top_short`, `margin_bottom_short`, `header_gap_short` | 20, 16, 12 | màn thấp |
| `layout.web.result_dock_height_short`, `mascot_short` | 112, 72 | Quiz, cột lời |
| `layout.web.play_column_width`, `basket_open_explorer_short` | 452, 200 | Chơi |
| `layout.web.tray_card_width_short`, `tray_card_height_short` | 123, 150 | kho bảng sắp xếp |
| `layout.web.slot_size_short`, `slot_size_min` | 120, 96 | ô trên bảng |
| `layout.web.start_column_width` | 560 | màn bắt đầu khi hẹp |
| `layout.web.drag_threshold`, `focus_clearance`, `loading_delay` | 8, 8, 300 ms | Chơi, focus, đang tải |
