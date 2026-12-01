# SK-111 · Explorer: dọn `[CẦN KIỂM]` có nguồn, ảnh nhỏ, lộ trình #1

Trạng thái: done · Ngày: 2026-12-01 · Phụ trách: content-editor (A, D), designer (B, C) · dev (build, mục E) · Tester: tester · PM nghiệm thu
Nguồn: `docs/explorer-device-review.md` mục 4–5; `docs/progress-2026-11-29.md` "Việc kế tiếp" 2; SK-077 (phần Explorer); SK-081 (5 `topic_route_mismatch` Explorer #1); `docs/cho-duy.md` mục 6 (Openverse).

## Mục tiêu
Bản Explorer kế tiếp có ít cờ hơn và ảnh sắc hơn, để Duy và người chuyên môn chỉ còn đọc những dòng thật sự cần người.

## Phạm vi
- **A (content-editor):** ~226 dòng `[CẦN KIỂM]` Explorer đã có nguồn dẫn trong bài: mở lại nguồn trong file (không cần web nếu câu trích đã có), đổi nhãn thành "Đã kiểm SK-111 (<nguồn>)" khi nguồn đỡ đúng câu; không đỡ thì giữ cờ, ghi lý do. Không xoá cờ của dòng số liệu, tên loài, an toàn khi chưa có người kiểm.
- **B (designer):** `image_small` Explorer 49: lấy bản lớn (`images fetch --larger` hoặc chọn ảnh khác cùng giấy phép); 3 hình vẽ bình minh / trưa / tối *Bầu trời* 03 câu 4 cho khung 5:2 (giấy cắt style E). Ảnh CC0/PD/CC BY, không AI.
- **C (designer):** 4 ảnh Openverse thiếu hoặc lệch tác giả: thay bằng ảnh rõ tác giả (khuyến nghị PM ở `cho-duy.md` mục 6).
- **D (content-editor):** 5 `topic_route_mismatch` Explorer #1: sửa bài hoặc dòng `## Lộ trình` cho khớp (dạng `axis` để đích sau, ghi lý do).
- **E (dev):** `validate`, `images check`, `tts` (dòng đổi), `build`, `check-pack`, `npm test`, vector — **chỉ khi không có ios-dev đang build/test** (hỏi pm trước khi chạy).

## Ngoài phạm vi
Bản đồ Việt Nam; dòng cần chuyên gia; soạn câu mới.

## Tiêu chí nghiệm thu
- [x] A: số dòng `[CẦN KIỂM]` Explorer trước/sau (đếm bằng `grep -c`), danh sách dòng giữ cờ có lý do. *(tester 01/12: 799 → **653** dòng; 80/80 dòng giữ cờ đều có "SK-111 giữ cờ: <lý do>".)*
- [x] B: `images check` Explorer `image_small` giảm (số trước/sau); 3 hình vẽ 5:2 có trên canvas và trong `content/images/`. *(tester chạy lại `images check`: `image_small` **0**; "trước 49" theo designer, không đo lại được vì cache đã thay bản lớn. 3 JPEG 1280×512 có thật, board `Art-BauTroi03-Q4-Wide.dc.html` có trong `boards` và `order` của `canvas.json`.)*
- [x] C: 0 ảnh Openverse thiếu tác giả trong Explorer. *(tester: 88 mục Openverse trong `content/images/explorer`, **0** mục thiếu `author`; 3 ảnh lệch tên đã ra khỏi Explorer.)*
- [x] D: `validate` Explorer `topic_route_mismatch` 0 hoặc có lý do ở `_topic.md`. *(tester chạy lại: **3**, đều ở `goi-ten-va-nhom-dong-vat/_topic.md:114, :143, :162`, mỗi dòng có lý do ở dòng `>`.)*
- [x] E: `validate` 0 lỗi; `check-pack` OK; số test thật; `content_version` mới. *(vòng 1 — tester: validate Explorer **0 lỗi · 171 cảnh báo**; `check-pack` **OK, exit 0**; content-cli 588/588, content-schema 208/208, `check-vectors` 10 file · 221 case · 111/111, `run-reference` 221/221. **Vòng 2 — tester chạy lại trên gói `674f5b5283b2`: `check-pack` OK, exit 0 (29649 file khớp manifest = 21 pack.json + 29628 asset; 2417 ảnh kiểm JPEG/metadata/kích thước/credit/giấy phép, lỗi 0); validate Explorer exit 0 · 0 lỗi · 171 cảnh báo.**)*
- [x] Tester rà mẫu 20 dòng A và mọi ảnh mới (giấy phép, credit). *(20/20 dòng có nguồn đỡ đúng câu; 11 ảnh đổi vòng 1 đều CC0/PD/PDM/CC BY, tác giả khớp trang gốc. Lỗi chặn T1 và lỗi T2 đã sửa bằng 2 ảnh Commons mới, tester vòng 2 xem lại 3 ảnh: không mặt người, không núi, credit khớp Commons.)*

## Thảo luận

- **designer → content-editor (01/12, mục C):** ba ảnh gốc của chủ đề *Núi, sông và biển* đã đổi, `alt` không cần sửa (ảnh mới khớp `alt` cũ), nhưng các dòng ghi chú và brief trong bài còn tả ảnh cũ. Đề xuất sửa (chỉ ghi chú/brief, không đụng chữ bé nghe):
  - `05-bai-bien-dao-va-vinh.md` `explore_sandy` `image.brief`: "Ảnh đã chọn … bãi biển Quy Nhơn (Flickr, CC BY 2.0), vài thanh gỗ trôi dạt" → bãi cát vàng nhạt bên nước xanh trong, hàng dừa nghiêng (Commons, Vyacheslav Argenberg, CC BY 4.0). Từ khoá "Quy Nhon beach" có thể bỏ.
  - `01-dat-lien-va-bien.md` dòng `>` dưới `tray_hill` ("Ảnh đã chọn (designer 19/11, lệch 11): đồi chè Long Cốc…") → nhiều quả đồi cỏ tròn, có sương (Commons, Jay Huang, CC BY 2.0). Các câu số nhiều "these hills" · "những quả đồi này" vẫn đúng.
  - `02-nui-va-doi.md` ô `explore_hill`: ghi chú luật 7 nói "ảnh ô là đồi chè Long Cốc, thấy hàng chè thấp". Ảnh mới là đồi cỏ, không thấy chè. `fact` "Tea plants can grow into tall trees." và ví dụ một "tea grows on green hills" không trái ảnh (ảnh không thấy chè), nhưng mất chỗ bám vào ảnh. content-editor chọn: giữ, hay đổi `fact` sang ý về đồi (soạn câu mới, ngoài phạm vi SK-111). Designer không tìm được ảnh đồi chè hợp giấy phép mà không có người hái chè hay núi nhọn (đã xem Thái Nguyên CC0 có người hái chè; Mộc Châu CC0 có núi đá nhọn; đồi chè Kenya, Ấn Độ không tròn).
  - `02-nui-va-doi.md` ô `explore_cool` dòng `>` "Ảnh đã chọn (designer 19/11): biển mây chụp từ đỉnh Phan Xi Păng (Flickr, PDM 1.0)…" → biển mây, các đỉnh núi tối nhô lên (Commons, Graham Lewis, CC BY 2.0; không phải Việt Nam). Brief ghi "ưu tiên cảnh núi Việt Nam" chỉ là ưu tiên; `alt` không nêu nơi.
  - `03-dong-bang-va-ruong-lua.md` dòng 309 và 561 nói "ảnh đồi chè `tray_hill` có luống chè giống ruộng": nay `tray_hill` là đồi cỏ, hết nước đôi với ruộng lúa; bài 3 có thể trỏ lại `tray_hill` nếu muốn (không bắt buộc).
- **pm chốt (01/12) ảnh T1 mới (Gadjoboy, trẻ Amish nhìn từ sau):** giữ. Thẻ chỉ cần đọc ra "các bạn nhỏ đi bộ ngoài trời ban ngày"; không thấy mặt, không chữ; G1–G5 không cấm bối cảnh cụ thể ngoài Việt Nam. Nếu lượt ảnh sau tìm được ảnh trung tính hơn ≥ 1200 px thì thay ở SK-111 F, không bắt buộc.
- **pm chốt (01/12) các điểm chưa chắc của content-editor:** (1) `fact` "Tea plants can grow into tall trees." giữ trong SK-111 (không sai, đổi là soạn câu mới, ngoài phạm vi); chuyển sang SK-111 F. (2) `tray_hill` và `tray_grass_hills` giống nhau ở bài 2: tester nhìn ở lượt rà ảnh; nếu khó phân biệt thì đưa vào SK-111 F cùng việc đổi bài 2 sang `arrange_board/axis`. (3) `alt.vi` `explore_sandy` "trắng" → sửa ở SK-111 F (kèm clip nếu `alt` có clip). (4) `tray_hat` số ít/số nhiều: tester xem ảnh; lệch thì SK-111 F. (5) Nhịp tim chuột: giữ cờ `[CẦN KIỂM]`, không ghi số trẻ em khi chưa có nguồn.

## Kết quả content-editor A, D (01/12)

Chế độ tự chạy, nháp AI (mọi bài vẫn `ai_draft: true`, ghi chú đều ghi "nháp AI"). Chỉ sửa `content/explorer/`. Không chạy `content-cli` (phiên không có shell; dev chạy ở E). Không commit.

### A · `[CẦN KIỂM]` có nguồn dẫn

- **Đếm** (số lần xuất hiện chuỗi `[CẦN KIỂM]` trong `content/explorer/**`, công cụ Grep đếm như `grep -o | wc -l`): **trước 799, sau 653** (giảm 146).
- **Tập xét:** các dòng có `[CẦN KIỂM]` và có URL hoặc chữ "Nguồn": đúng **226** dòng ở 60 file (khớp số ~226 của review). Đã đổi nhãn **146**, giữ cờ **80**.
- **Cách đổi nhãn:** `[CẦN KIỂM]` → `Đã kiểm SK-111 (<tổ chức nguồn>)`, phần còn lại của dòng giữ nguyên. Chỉ đổi khi câu trích (hoặc lời trang mà agent web đã ghi "trang nói …" sau khi mở) đỡ trọn ý của câu bé nghe. Dòng đổi nhờ lời trang thay cho câu trích có thêm chữ "dòng ghi lại lời trang" trong nhãn (13 dòng, đều ở *Những nơi sống*), để tester ưu tiên rà mẫu.
- **Dòng giữ cờ:** cuối dòng có thêm "SK-111 giữ cờ: <lý do>". Tìm bằng `grep -n "SK-111 giữ cờ" content/explorer -r`. Theo loại:
  - *Số liệu* (23; nguồn đỡ đúng số nhưng theo luật chưa có người kiểm thì không gỡ): `cay-quanh-em/01:132` (hạt dừa biển), `:176` (cây xoài cao), `/07:149` (sen ba ngày); `chuoi-thuc-an/03:163` (khe chuột); `co-the-cua-em/03:146` (nhịp tim chuột; **số ghi chú "năm trăm tới bảy trăm" lệch Merck "450 to 600"**, câu bé nghe không có số); `lon-len/01:109, :151`, `/02:209`, `/04:174`, `/05:125, :168`, `/06:189`; `noi-song…/07:150`, `/08:199, :221` (hai dòng sau còn không có câu trích); `nui-song-va-bien/04:155`, `/06:195`; `sinh-vat-song-o-dau/05:121, :183`; `thoi-tiet…/02:128`, `/04:129`, `/05:129` (tháng Hai, nên gỡ sớm), `/06:152`.
  - *An toàn* (14): `bau-troi…/06:167`; `cay-quanh-em/03:130`, `/05:169`; `co-the-cua-em/04:186`, `/05:186`, `/06:216`; `goi-ten…/08:219` (sứa); `lon-len/02:183`; `noi-song…/03:206` (ếch độc, không câu trích); `nui-song-va-bien/04:110`, `/05:169`, `/06:148`; `thoi-tiet…/01:127`; `sinh-vat…/07:191` (ong, SK-082 xếp nhóm an toàn).
  - *Nguồn đỡ một phần hoặc yếu* (20): `cay-quanh-em/04:189` (hoa ớt "trắng tới tím"); `chuoi-thuc-an/03:144`; `co-the-cua-em/02:123` (nguồn uy tín trung bình), `/05:143` (một nghiên cứu nhỏ); `goi-ten…/01:161`, `/02:181`, `/03:121`; `noi-song…/01:170`, `/02:177`, `/03:133` (cũng là dòng **tên loài**: vượn má trắng hay vượn đen má vàng), `/04:152, :198`, `/05:134`, `/06:185`, `/07:197` (cách so "hộp cơm" chờ chuyên môn), `/08:176`; `sinh-vat…/05:141`; `thoi-tiet…/03:175`, `/05:154` (mai vàng), `/06:220`. Tám dòng "đỡ một phần" SK-082 đã liệt kê đều nằm ở đây.
  - *Nguồn chỉ có tên trang, không câu trích hay lời trang* (7, cần mở trang): `noi-song…/01:125`, `/02:201`, `/03:184`, `/04:129`, `/05:112, :179`, `/07:220`.
  - *Quan niệm, đối chiếu chương trình, cần người chuyên môn* (16): `cay-quanh-em/_topic.md:41, :77`; `lon-len/_topic.md:74`; `nui-song-va-bien/_topic.md:40, :49, :58, :67, :76, :85`; `thoi-tiet…/05:526`; `thoi-tiet…/_topic.md:40, :49, :58, :76, :85, :715`. Các dòng này khớp bộ lọc vì có chữ "Nguồn quan niệm", không phải nguồn dẫn.
- **Luật tự đặt cho "số liệu":** giữ cờ khi chính ý được kiểm trên dòng nêu một con số (cỡ, ngày, độ, phần trăm, số lần), kể cả khi câu bé nghe không có số. Ý chỉ so sánh hay "nhất" (xương đùi dài nhất, mít là quả to nhất, Nam Cực lạnh hơn Bắc Cực) thì đổi nhãn.
- **File đã sửa (A, 60):** `bau-troi-ngay-va-dem/06`; `cay-quanh-em/01–07`, `_topic.md`; `chuoi-thuc-an/01–04`; `co-the-cua-em/01–06`; `goi-ten-va-nhom-dong-vat/01, 02, 03, 04, 05, 08`; `lon-len/01–06`, `_topic.md`; `noi-song-tren-trai-dat/01–08`; `nui-song-va-bien/02–06`, `_topic.md`; `sinh-vat-song-o-dau/01–07`; `thoi-tiet-va-cac-mua/01–06`, `_topic.md`. Không đổi chữ bé đọc hay nghe, nên **không cần `tts`** cho phần A.

### D · `topic_route_mismatch` Explorer #1

Sửa `content/explorer/goi-ten-va-nhom-dong-vat/_topic.md` `## Lộ trình` (chỉ dòng lộ trình và dòng `>`, không sửa bài):
- **Bài 3, bài 8:** `q5: arrange_board/row` → `single_choice` (khớp bài). Lý do: `rules.json` Explorer không có câu Quiz `arrange_board` (SK-080 T12 (b); PM 30/11 "đợt 2"). Trả lại đích cũ khi đợt 2 mở.
- **Bài 2:** `q5: true_false` → `single_choice` (khớp bài; đổi sang TF là soạn câu mới). `play: arrange_board/axis` giữ.
- **Bài 2, 5, 7:** `play: arrange_board/axis` **giữ là đích, cảnh báo còn có chủ ý**, lý do ghi ở dòng `>` từng khối: app 0.3.0 đã có `axis`, nhưng đổi Chơi là soạn khối mới (ô, thẻ, ảnh, lời), ngoài phạm vi SK-111; nếu khai báo giỏ theo bài thật thì sinh `topic_play_repeat` (bài 1–2–3, 5–6, 6–7–8 cùng giỏ) và `topic_play_variety` (còn 2 dạng, cần 3).
- **Dự tính sau khi dev chạy `validate`:** `topic_route_mismatch` Explorer #1 từ 5 còn **3** (bài 2, 5, 7, đều có lý do). Đã soát tay R2 (không bài liền nhau cùng Chơi trong bảng; 3 dạng) và R3 (không cặp bài liền nhau cùng dãy 6 format sau khi đổi `q5`). Chưa chạy máy.

### Chưa chắc / cho PM

- Đề xuất ticket riêng: đổi Chơi *Gọi tên* bài 2, 5, 7 sang `arrange_board/axis` (content-editor soạn khối, designer ảnh), để `topic_route_mismatch` về 0.
- Luật "dòng số liệu" ở trên chặt hơn lượt E2 (E2 đã đổi nhãn dòng "sáu tiếng nắng" *Bầu trời* 01). PM chọn: giữ chặt như lượt này, hay cho đổi nhãn dòng số liệu khi câu trích có đúng con số.
- 13 dòng đổi nhờ "lời trang" (không phải câu trích nguyên văn): tester rà mẫu nên lấy từ nhóm này.
- `co-the-cua-em/03:146`: số trên dòng ghi chú lệch nguồn (xem trên); không đổi câu bé nghe.

## Kết quả designer B, C (01/12)

Chế độ tự chạy. Chỉ sửa `content/images/**` (file chọn ảnh, ba hình tự vẽ), `design/**` và ticket này. Đã chạy `content-cli images search` (Commons), `images fetch` (có `--larger` theo từng chủ đề và một file chọn tạm trong scratchpad cho đúng các ảnh nhỏ), `images check`. Không chạy `build`, `tts`; không mở simulator; không commit.

### Số đo (`images check content/images/explorer`)

| | Trước | Sau |
| --- | --- | --- |
| `image_small` | **49** | **0** |
| lệch khung | 30 | 27 (còn lại đúng 27 thẻ từ vựng cũ 1:1 trong khung 2:1, ngoài phạm vi) |
| `image_reused` | 209 | 209 (không đổi) |
| Ảnh Openverse thiếu/lệch tác giả (so `author` file chọn với `verified.author_at_source` trong cache) | 5 mục, 3 ảnh | 0 / 88 mục Openverse |

### B · `image_small` 49 → 0 (31 mục gốc, theo `same_as`)

- **Tải bản Commons lớn hơn, giữ ảnh và crop** (`images fetch --larger`; 20 mục gốc): `explore_crescent` (7 chỗ), `q4_butterfly` (4), `tray_straw`, `tray_mouse` (2), `explore_legs`, `w2_buffalo`, `w3` gà (*Cơ thể* 06), `explore_ask`, `tray_siren`, `tray_banana`, `tray_tadpole_legs`, `tray_balloon` và `w2` (*Sinh vật* 04) cùng ảnh, `tray_penguin`, `tray_reindeer`, `explore_swamp` (3), `explore_sea_food`, `explore_dark` (3), `vocab.dark`, `q4_yellow`. Không đổi nguồn, tác giả, giấy phép.
- **Nới crop, cùng ảnh** (Flickr qua Openverse chỉ có bản 1024 px; hai ảnh Commons gốc chỉ 1024 px): `tray_school` 635×637, `q4_school` 635×422 (*Bầu trời* 02); `tray_fish` 614×614 (*Gọi tên* 08); `tray_wind` 614×615 (*Lớn lên* 06); `tray_owl` 614×614 (*Nơi sống* 01, 02); `explore_huddle` 614×614 (*Nơi sống* 02); `explore_village` 614×294, `tray_village` 612×612 (*Núi sông* 03, ảnh chỉ cao 612 nên ô vuông lấy hết chiều cao); `q3_tubes` 601×240 (*Sinh vật* 07, dừng trước mép biển chữ "Native Bee House"); `tray_hat` 614×613 (*Thời tiết* 01, 03, 04; khung rộng hơn nên thấy nhiều nón lá đồ chơi treo, vẫn đọc là "nón"). Ghi chú từng mục ở `note` của file chọn ảnh.
- **Thay ảnh** (cùng mục C): `q4_hill` (*Núi sông* 02) nay 800×1000.
- Các lượt `--larger` theo chủ đề (*Bầu trời*, *Chuỗi thức ăn*, *Cơ thể*, một phần *Lớn lên*) cũng tải lại bản lớn cho các ảnh crop khác dưới 1000 px (SK-069 mục 5), nên nhiều asset trong cache đổi bytes: dev cần `build` lại toàn bộ Explorer ở mục E. Lượt dừng giữa *Lớn lên* vì Commons trả HTTP 429 liên tục (Retry-After 600 s); các ảnh còn lại không nhỏ, để sau.
- Lưu ý `images fetch` in "Kiểm tay" cho 5 ảnh Flickr đổi crop (cá trên cát, khăn bay, cú tuyết, làng ven ruộng, ống tre nhà ong): giấy phép không đổi so với lần designer kiểm trang gốc trước đây; tester có thể mở lại trang Flickr khi rà.

### B · 3 hình vẽ 5:2 (*Bầu trời* 03 câu 4)

- `content/images/own/bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan.q4.q4_morning.jpg`, `….q4_noon.jpg`, `….q4_evening.jpg`: JPEG 1280×512 (cache 1024×410, khung 5:2, hết lệch ×2,5). Tên file, `title`, `method: drawn` giữ, nên file chọn ảnh chỉ thêm ghi chú.
- Cách làm: không vẽ cảnh mới; dùng đúng các lớp giấy của bản vuông 19/11 (cùng nhà mái ngói, cau, chuối, chum, hàng rào, rặng tre, ruộng như `explore_day` bài 2) và dựng lại theo chiều ngang. Dải nền kéo ngang, rặng tre lặp (không méo lá), cụm nhà thu 0,56 đặt giữa, Mặt Trời thu 0,72 (to hơn cụm nhà để thẻ nhỏ vẫn đọc được) và đặt theo giờ: sáng sớm khuất nửa ở mép trái thấp, trưa ở giữa phía trên, chiều tối khuất nửa ở mép phải thấp. Chi tiết theo brief giữ nguyên: gà trống gáy và sương (sáng), nón lá ở hiên (trưa), cửa sổ sáng đèn và năm con chim (chiều tối). Không nét viền, không gradient, không chữ; bóng giấy nướng sẵn.
- Nguồn: `design/illustrations/bau-troi-ngay-va-dem/q4-wide.mjs` (chạy `node design/illustrations/bau-troi-ngay-va-dem/q4-wide.mjs --repo` từ gốc repo), SVG 5:2 ở `design/illustrations/bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan.q4.q4_*.svg`, bản vuông cũ chuyển sang `design/illustrations/bau-troi-ngay-va-dem/square-1x1/`.
- Canvas: artboard mới `design/play-ui/project/Art-BauTroi03-Q4-Wide.dc.html` (1300×660, x 1880, y 21600, cạnh hàng *Danh sách bài*): ba hình lớn kèm ghi chú và ba thẻ lựa chọn Explorer 340×136 như trong app. Đã thêm vào `boards` và `order` của `canvas.json`. Chưa publish.

### C · Ảnh Openverse lệch tác giả → ảnh Commons rõ tác giả

Bốn cảnh báo cũ (SK-058) là 4 mục của 2 ảnh; khi rà thêm thấy mục thứ năm lệch tên mà không có cảnh báo (`explore_cool`: file ghi "Oliver Nguyen", Openverse ghi "Son Hoa Nguyen"). Thay cả ba ảnh. Tác giả và giấy phép đã được `images fetch` kiểm lại ở trang Commons (extmetadata, `Restrictions` trống).

| Khoá (file chọn ảnh) | Ảnh cũ | Ảnh mới · nguồn · giấy phép · tác giả | Crop |
| --- | --- | --- | --- |
| `nui-song-va-bien/bai-bien-dao-va-vinh` `learn.explore.explore_sandy` (kéo theo `w3`, `tray_sand_beach`, `q1_sandy`, `q4_sandy`, bài 6 `q4_beach`) | Qui Nhon Beach, Openverse/Flickr, "Loi Nguyen Duc" / "Nguyen Duc Loi" | [Koh Mak (island), Thailand, Palm trees on the beach](https://commons.wikimedia.org/wiki/File:Koh_Mak_(island),_Thailand,_Palm_trees_on_the_beach.jpg) · Wikimedia Commons · CC BY 4.0 · Vyacheslav Argenberg | 1,5:1, bỏ mép phải có người rất nhỏ ở xa |
| cùng file `vocab.beach` (kéo theo `vocab.sand`) | cùng ảnh cũ | cùng ảnh mới | 2:1 |
| `nui-song-va-bien/dat-lien-va-bien` `tray.tray_hill` (kéo theo mọi `same_as` ở bài 1, 2, 3, 6) | Long Coc tea hill, Openverse/Flickr, "Oliver Nguyen" / "Oliver Nguyễn" | [Rolling Hills - Flickr - Jaykhuang](https://commons.wikimedia.org/wiki/File:Rolling_Hills_-_Flickr_-_Jaykhuang.jpg) · Wikimedia Commons · CC BY 2.0 · Jay Huang from Pleasanton, USA | 1,6:1 (960×600) dùng chung thẻ vuông và thẻ lựa chọn 5:2; bỏ cụm nhà |
| `nui-song-va-bien/nui-va-doi` `q4.q4_hill` | cùng ảnh đồi chè | cùng ảnh đồi cỏ | 0,8:1 (800×1000) cho thẻ xếp thứ tự |
| `nui-song-va-bien/nui-va-doi` `learn.explore.explore_cool` (kéo theo `q5_cool`, `tray_mountains`, bài 1 `tray_high`, bài 3 `tray_highland`, bài 6 `w2`, `tray_high`) | cloud hunting, Openverse/Flickr, PDM, "Oliver Nguyen" / "Son Hoa Nguyen" | [Temperature Inversion - Flickr - Graham Grinner Lewis](https://commons.wikimedia.org/wiki/File:Temperature_Inversion_-_Flickr_-_Graham_Grinner_Lewis.jpg) · Wikimedia Commons · CC BY 2.0 · Graham Lewis | 1,54:1 |

- Ảnh mới đều khớp `alt` hiện có ("Soft, pale sand by calm water", "A low, round, green slope", "Clouds below the mountain tops"); không bản đồ, không chữ, không mặt người nhận ra được, không ảnh AI. Ảnh đồi giữ ý số nhiều ("these hills") như SK-058 đã đổi; không còn luống chè giống ruộng.
- Ghi chú/brief trong bài còn tả ảnh cũ, và ô `explore_hill` bài 2 có `fact` về cây chè: chuyển content-editor ở mục Thảo luận.

### File đã sửa

- File chọn ảnh (12): `content/images/explorer/bau-troi-ngay-va-dem/{mat-troi-moc-mat-troi-lan,ngay-va-dem}.json`, `chuoi-thuc-an/chuoi-thuc-an-la-gi.json`, `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien.json`, `lon-len/muon-lon-len-con-vat-can-gi.json`, `noi-song-tren-trai-dat/{bac-cuc,nam-cuc}.json`, `nui-song-va-bien/{bai-bien-dao-va-vinh,dat-lien-va-bien,dong-bang-va-ruong-lua,nui-va-doi}.json`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho.json`.
- Hình tự vẽ: 3 JPEG ở `content/images/own/bau-troi-ngay-va-dem/`.
- Design: `design/illustrations/bau-troi-ngay-va-dem/q4-wide.mjs` (mới), 3 SVG 5:2 (ghi đè), `square-1x1/` (3 SVG vuông cũ, chuyển chỗ), `design/play-ui/project/Art-BauTroi03-Q4-Wide.dc.html` (mới), `design/play-ui/project/canvas.json` (thêm 1 board và 1 dòng `order`).
- Cache `content/.images/` (ngoài git) đã có mọi ảnh trên.

### Còn lại / chưa chắc

- Chưa `build`: dev chạy ở E (nhiều asset Explorer đổi bytes, xem trên). `validate` không đổi vì không sửa `.md`.
- `tray_hat`: khung rộng hơn thấy nhiều nón treo thay vì một chiếc; nếu tester thấy rối thì cần ảnh nón lá khác (Commons, ≥ 600 px).
- 27 thẻ từ vựng vuông trong khung 2:1 (*Chuỗi thức ăn* 2, *Nơi sống* 25) chưa làm: ngoài SK-111.

## Kết quả content-editor, theo ảnh mới của designer (01/12)

Chế độ tự chạy, nháp AI (`ai_draft: true` giữ). Chỉ sửa ghi chú, brief, dòng `>` trong `content/explorer/`; **không đổi chữ bé đọc hay nghe, không đổi `alt`**, nên không cần `tts`. Không chạy `content-cli`, không commit.

- `nui-song-va-bien/01-dat-lien-va-bien.md`: ghi chú ảnh giỏ (bỏ "thẻ quả đồi cũng là đồi chè", "đồi chè tròn"; thêm tả ảnh `explore_cool` mới); brief `tray_hill` bỏ "hàng chè", bỏ ưu tiên đồi chè Việt Nam (G5), thêm "không luống cây trông như ruộng bậc thang"; dòng "Ảnh đã chọn" tả ảnh đồi cỏ Jay Huang thay đồi chè Long Cốc.
- `nui-song-va-bien/02-nui-va-doi.md`: luật 7 ô `explore_hill` tả ảnh đồi cỏ, ghi `fact` chè không còn chỗ bám ảnh; ô `explore_cool` dòng "Ảnh đã chọn" tả ảnh Graham Lewis thay biển mây Phan Xi Păng, brief bỏ ưu tiên núi Việt Nam (G5), ghi chú Quyết định 51 ghi ảnh mới vẫn khớp `fact`; ghi chú giỏ `tray_grass_hills` bỏ "đồi chè, nhiều hàng chè".
- `nui-song-va-bien/03-dong-bang-va-ruong-lua.md`: dòng 309 ghi `tray_hill` nay hết luống chè (giữ `tray_grass_hills`, không đổi chữ); dòng 561 bỏ chữ "đồi chè".
- `nui-song-va-bien/05-bai-bien-dao-va-vinh.md`: brief `explore_sandy` tả ảnh Koh Mak (Argenberg, CC BY 4.0) thay Quy Nhơn, từ khoá bỏ "Vietnam", "Quy Nhon beach"; ghi chú "Khớp ảnh" nói cát vàng nhạt; ảnh giỏ `tray_sandy`, Ghi chú cho hoạ sĩ (hai dòng) bỏ "Quy Nhơn".
- `nui-song-va-bien/_topic.md`: bảng hình `tray_hill`, `explore_cool`, `explore_sandy` ghi ảnh mới; dòng "Đếm hình" ghi ba ảnh đổi giấy phép (`explore_cool` PDM thành CC BY 2.0), số đếm chờ designer; Quy ước hình 13 (bối cảnh Việt Nam) ghi chỉ là lựa chọn, không ưu tiên (G5).
- `co-the-cua-em/03-bo-phan-ben-trong-co-the.md` dòng 146: số tim chuột theo nguồn (Merck "450 to 600", nguồn khác 400–800); bỏ số trẻ em "bảy mươi tới một trăm hai mươi" (trang AHA chỉ nói người lớn 60–100); **giữ cờ `[CẦN KIỂM]`** (PM quyết định 7); chữ bé nghe không đổi.

Không sửa: ô `explore_fansipan`, `explore_high` (đồi chè Mộc Châu) vì ảnh không đổi; brief hình vẽ *Bầu trời* 03 câu 4 đã khớp ba hình 5:2 mới (giữ chi tiết).

### Chưa chắc / cho PM, designer

- `02-nui-va-doi` ô `explore_hill` `fact` "Tea plants can grow into tall trees.": giữ (đổi là soạn câu mới, phải sinh clip). Đề xuất lượt sau đổi sang một ý về đồi; PM chọn.
- `02-nui-va-doi` màn Chơi: thẻ "Round hill" (`tray_hill`) và ảnh giỏ "Hill" (`tray_grass_hills`) nay đều là đồi cỏ tròn (khác ảnh). Đúng loại giỏ, nhưng designer nên xem hai ảnh đứng cạnh có quá giống không.
- `alt.vi` `explore_sandy` "Bãi cát trắng mịn…" trong khi ảnh mới cát vàng nhạt (EN "pale" vẫn đúng). Không sửa vì `alt` có thể đã có clip và designer báo khớp; nếu sửa thì "Bãi cát mịn, màu nhạt bên làn nước lặng".
- `tray_hat` (*Thời tiết* 01, 03, 04): crop mới thấy nhiều nón treo, nhãn và `alt` vẫn số ít "A conical hat" · "Chiếc nón lá". Chưa sửa; chờ tester xem ảnh.

## Kết quả dev E (01/12)

Chế độ tự chạy (phiên chính giao; ios-dev không build trong lúc chạy). Không sửa content, không sửa `tools/` (không có lỗi pipeline), không DB, không simulator, không commit. Log ở thư mục tạm của phiên (`scratchpad/sk111e/`).

1. **`ids content/explorer content/discoverer`:** 0 id mới, 163 file, không file nào đổi.
2. **`validate content --min-app-version 0.3.0`:** exit 0 · 163 file (21 topic, 142 bài) · **0 lỗi · 335 cảnh báo** (E3 30/11: 337): `md_needs_check` 151 · `key_point_picture` 42 · `topic_play_repeat` 38 · `play_legacy_tray` 36 · `alt_words_en` 20 · `topic_route_missing` 9 · `topic_route_mismatch` 9 · `topic_play_variety` 9 · `hint_too_long` 9 · `age_words_en` 8 · `hint_reveals_answer` 3 · `arrange_layout_mismatch` 1.
   - **Riêng `content/explorer` (`--topic-summary`): 0 lỗi · 171 cảnh báo** (E3: 173): `md_needs_check` 74 · `topic_play_repeat` 38 · `key_point_picture` 33 · `topic_play_variety` 9 · `age_words_en` 7 · `hint_too_long` 4 · **`topic_route_mismatch` 3** (E3: 5) · `alt_words_en` 3. Ba dòng còn lại đúng như content-editor dự tính ở D: *Gọi tên* `_topic.md:114` (bài 2), `:143` (bài 5), `:162` (bài 7), đều "Chơi khai báo `arrange_board/axis`, bài là `sort_into_groups/one_group`", có lý do ở dòng `>`. Không còn mismatch câu 5.
   - Đếm `[CẦN KIỂM]` (`grep -ro | wc -l` trên `content/explorer`) lúc chạy: **657** (content-editor ghi 653 sau A; chênh 4, có thể do lượt sửa ghi chú theo ảnh mới; tester đếm lại). "SK-111 giữ cờ" 80 dòng, "Đã kiểm SK-111" 146 dòng, khớp A.
3. **`images check content/images`:** exit 0 · 140 file · lệch khung 30 · `image_small` 48 · `image_reused` 380. **Explorer (`content/images/explorer`, 64 file): `image_small` 0** (trước 49) · lệch khung 27 · `image_reused` 209 (`places_in_lesson` 154, `option_and_card` 30, `twice_in_run` 25). Tổng `image_small` 100 → 48: Explorer −49, Discoverer 51 → 48 (ảnh Discoverer dùng chung nguồn với ảnh Explorer được `--larger` tải lại, xem 5).
4. **`import` + `tts --lang en` + `tts --lang vi`, 21 chủ đề:** mọi lượt exit 0, chuẩn hoá EN 0 cảnh báo. **Sinh mới 0 clip EN, 0 clip VI** (A, D và lượt ghi chú không đổi chữ bé nghe; đúng dự tính). `tts-vi/variants.json` không đổi.
5. **`build <163 file tts> --min-app-version 0.3.0`:** exit 0 · **`content_version 10839ad31a21`** (trước `6357551c56ee`) · 21 chủ đề, 142 bài · `min_app_version` 0.3.0 ở cả 21 · asset 29628 (audio vi 13784, en 13427, ảnh 2417: 101 hình ghép, 669 hình tự vẽ) cho 5463 Image · 58 Image chưa có ảnh (đều Discoverer, Explorer 0) · gói 914,6 MB · 897 cảnh báo (`image_reused` 380, `image_small` 48, `key_point_picture` 42, `alt_words_en` 20, `hint_too_long` 9, `age_words_en` 8, `hint_reveals_answer` 3, `arrange_layout_mismatch` 1, còn lại lệch khung và dòng `ai_draft`).
   - So manifest cũ: audio không đổi hash nào; ảnh **93 hash đổi** (93 bỏ, 93 thêm, cùng số file). Phiên bản chủ đề đổi: Explorer 9/10 (mọi chủ đề trừ *Cây quanh em*) và **Discoverer 4** (*Khủng long*, *Hô hấp*, *Não bộ và giác quan*, *Đá và đất*). Discoverer đổi vì dùng cùng ảnh nguồn với Explorer (trâu uống nước, "Loneliness", bé đá bóng, cú vọ, bát lớn) mà cache nay là bản lớn hơn; cùng ảnh, cùng tác giả, cùng giấy phép.
6. **`check-pack.sh content/.build/pack`:** **chưa có kết quả** lúc dev báo (đang chạy nền, lần E3 mất khoảng 3 giờ; log `scratchpad/sk111e/check-pack.log`, dòng cuối `exit <mã>`). Tester hoặc phiên chính đọc log hay chạy lại rồi ghi số vào đây trước khi tick tiêu chí E.
7. **Test:** content-cli `npm test` **588/588 pass**, 80 suite · content-schema **208/208** · `check-vectors` OK 10 file, 221 case, tình huống bắt buộc 111/111 · `run-reference` **221/221**.

**File đổi bởi lượt E:** chỉ mục này. Sản phẩm ngoài git: `content/.build/{json,tts,pack}`, `content/.audio` (report). Không file `tools/`, `packages/` nào đổi.

**Cho ios-dev:** gói nhúng mới `10839ad31a21` ở `content/.build/pack`, cùng `min_app_version` 0.3.0, không đổi định dạng hay RPC.

## Kết quả tester (01/12)

Chế độ tự chạy. Không simulator (ios-dev đang dùng cho SK-112). Chỉ sửa ticket này; không sửa `content/`, `design/`, `apps/`. **Không commit** (có 1 lỗi chặn, xem dưới). Log ở thư mục tạm của phiên (`scratchpad/sk111e/`).

### Số đã chạy lại (không lấy lại số của dev)

| Việc | Lệnh | Kết quả |
| --- | --- | --- |
| `check-pack` (chạy lại, lần dev bị ngắt giữa chừng) | `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` | **exit 0 · OK**. 29649 file thật khớp manifest (21 pack.json + 29628 asset), không thừa thiếu; tên asset = sha256; 21/21 pack.json `"brief"` = 0, 0 audio thiếu file; `assets/` 29628 = 27211 audio + 2417 ảnh; en 13427, vi 13784 khớp; **2417 ảnh kiểm JPEG, metadata, kích thước, credit, giấy phép (101 hình ghép, 669 hình tự vẽ) · lỗi 0** |
| `validate` Explorer | `node src/cli.ts validate ../../content/explorer --min-app-version 0.3.0 --topic-summary` | exit 0 · **0 lỗi · 171 cảnh báo** (`md_needs_check` 74, `topic_play_repeat` 38, `key_point_picture` 33, `topic_play_variety` 9, `age_words_en` 7, `hint_too_long` 4, **`topic_route_mismatch` 3**, `alt_words_en` 3) |
| `images check` Explorer | `node src/cli.ts images check ../../content/images/explorer` | exit 0 · 64 file · **`image_small` 0** · lệch khung 27 · `image_reused` 209 |
| Test | `node --test` ×2, `check-vectors.mjs`, `run-reference.mjs` | content-cli **588/588** (80 suite) · content-schema **208/208** · vector **10 file, 221 case, 111/111 tình huống bắt buộc** · reference **221/221** |
| `content_version` | `jq` trên `catalog/v1/manifest.json` | **10839ad31a21**, 21 chủ đề, 29628 asset |

### Chênh 657 / 653 `[CẦN KIỂM]` — giải thích

Hai số đều đúng, khác cách đếm:

- `grep -ro '\[CẦN KIỂM\]' content/explorer | wc -l` = **657** (đếm *số lần xuất hiện*, cách dev dùng).
- `grep -c` theo dòng, cộng lại = **653 dòng** ở **74 file**. Chính `validate` cũng đếm 653 (cộng mọi "còn N dòng [CẦN KIỂM]" của `md_needs_check` = 653, 74 file), nên **653 là số dùng cho tiêu chí A**.
- Chênh **4** là 4 dòng có chuỗi xuất hiện hai lần, lần thứ hai nằm trong dấu nháy ngược để trỏ tới dòng khác: `noi-song-tren-trai-dat/04:104`, `noi-song-tren-trai-dat/05:432`, `goi-ten-va-nhom-dong-vat/_topic.md:56`, `thoi-tiet-va-cac-mua/02:391`.
- Trước lượt A (ở `HEAD`): 803 lần xuất hiện / **799 dòng**. Giảm **146** dòng, khớp 146 dòng "Đã kiểm SK-111". 146 + 80 "SK-111 giữ cờ" = 226, khớp tập xét.
- Góp ý: để khỏi chênh lần sau, ghi số theo `grep -c` (theo dòng) vì `validate` đếm theo dòng.

### Rà mẫu 20 dòng mục A — 20/20 nguồn đỡ đúng câu

13 dòng "ghi lại lời trang" (`grep -rn 'Đã kiểm SK-111.*lời trang' content/explorer`) + 7 dòng có câu trích lấy cách quãng. Tester mở lại trang gốc và đối chiếu từng câu:

- **16 URL của 13 dòng lời trang:** 15 trả 200, 1 trả 403 cho bot (`noaa.gov/resource-collections/marine-mammals`, trang vẫn sống). Câu của trang khớp đúng ý dòng, ví dụ nguyên văn: ADFG "Walruses use their tusks to help pull themselves onto rocks or ice"; NPS Fort Matanzas "Even when high tides inundate the crab colony, the crabs retreat to their burrows and plug them up with mud"; NatGeo Education "Underground water sources called aquifers supply most oases"; AAD "Penguins are only found in the Southern Hemisphere"; WHOI Polar Discovery "polar bears are only found in the Arctic and penguins only in the Antarctic"; NASA Kids "The South Pole is a lot colder than the North Pole"; SDZWA "Much of a lion's life is spent sleeping and resting… total up to 21 hours"; ElephantVoices "dig a well to access water beneath the surface of sandy [riverbeds]"; NatGeo "During the dry season, elephants are also able to dig into the soil to expose underground springs"; NASA Earth Observatory "following the rains and the lush grasses they help sprout"; WHOI "Emperor penguins slide around on their bellies or 'toboggan'"; GCF "a prehensile tongue that works like a hand"; NOAA Fisheries "Whales and dolphins still need to breathe air"; NatGeo "males can be pink" (cá heo A-ma-dôn).
- **7 dòng có câu trích:** tìm lại nguyên văn trên trang, **7/7 khớp**: MDC "Only birds have feathers"; Will County "only birds have them"; Illinois Extension "food making factories"; NPS bullfrog "jelly-like mass"; Brooklyn Botanic Garden "bud scales"; NOAA Ocean Service "downward slope of the beach"; Lumen/SUNY "The first civilizations formed on the banks of rivers".
- Góp ý nhỏ (không chặn): `noi-song-tren-trai-dat/05:157` ghi tên bài NOAA là "11 cool cetacean facts"; tên thật trên trang là "11 Cool Facts About Whales, Dolphins, and Porpoises".

### Ảnh — giấy phép, credit, nhìn ảnh

- **11 ảnh có ghi chú SK-111** trong `content/images/explorer/**` (12 file JSON đổi). Giấy phép và tác giả đối chiếu **trang gốc**: 3 ảnh mới mục C qua Commons API (`extmetadata`) — Koh Mak CC BY 4.0 / Vyacheslav Argenberg, Rolling Hills CC BY 2.0 / Jay Huang from Pleasanton USA, Temperature Inversion CC BY 2.0 / Graham Lewis, `Restrictions` trống, khớp từng chữ với file chọn ảnh; 6 ảnh Flickr "Kiểm tay" mở trang Flickr — `by/2.0` ×4, `publicdomain/mark/1.0` (USFWS), `publicdomain/zero/1.0`, tên tác giả khớp `realname`/`username`. Không ảnh AI (quét credit cả gói: 0; "Firefly" là con đom đóm).
- **Cả gói 10839ad31a21:** 2417 ảnh, giấy phép chỉ gồm CC0 1.0 (448), Public domain (329), PDM 1.0 (5), CC BY 2.0/2.5/3.0/3.0 us/4.0 (956), Science Kids (679). Không giấy phép NC/ND/SA.
- **3 hình vẽ 5:2:** JPEG 1280×512 (cache 1024×410), credit `source`/`author`/`license` = "Science Kids", `changes: ["drawn"]`, không `license_url`, không `parts` — `check-pack` mục 5 kiểm và báo 0 lỗi. Có `alt` đủ `en` + `vi` trong pack. Nhìn ba ảnh: giấy cắt phẳng, không nét viền, không chữ; Mặt Trời trái thấp / giữa trên / phải thấp đọc được ở thẻ nhỏ; chi tiết theo brief đủ (gà trống + dải sương; nón lá ở hiên; cửa sổ sáng đèn + 5 con chim).
- **`q3_tubes` 601×240:** crop mới đã bỏ hết chữ "Native Bee House" ở mép, đúng như designer ghi.

### Lỗi chặn (1)

**T1 · `tray_school` và `q4_school` (*Bầu trời ngày và đêm* bài 2): crop nới của SK-111 B làm lộ lại mặt hai bé, đúng chỗ lượt trước đã cố tình cắt bỏ.**

- File: `content/images/explorer/bau-troi-ngay-va-dem/ngay-va-dem.json` dòng 80 (`tray.tray_school`) và dòng 118 (`q4.q4_school`).
- Tái hiện: `git diff` hai mục → crop `tray_school` đổi `{left 0.0, top 0.3, w 0.45, h 0.6}` → `{left 0.1, top 0.17, w 0.62, h 0.83}`; `q4_school` đổi `{0.0, 0.33, 0.45, 0.5}` → `{0.1, 0.22, 0.62, 0.55}`. Ảnh gốc rộng 1024 px: khung cũ lấy x 0–461, khung mới lấy x 102–737, tức thêm 276 px bên phải. Mở asset trong gói: `assets/57b510c106d20548b66d4b0ae09070acf2eaedcd1562a886fa9195c6a6ca604a.jpg` (635×637) và `assets/585715fab4d7f5544fd3227d2dcb3b1ce875b6da40b74b616d7309885f1bf4c5.jpg` (635×422).
- Mong đợi: ảnh chỉ thấy các bé **từ phía sau**. Chính dòng `note` cũ ghi: "cắt lấy nửa trái (hai bạn quay lưng, áo hoa, áo kẻ), **bỏ hai bạn quay mặt bên phải (tester A2)**"; `image.brief` của bài ghi từ khoá "children walking daytime **from behind**"; `02-ngay-va-dem.md:567` ghi "`tray_school` chụp từ phía sau".
- Thực tế: hai bé bên phải (bé áo ba lỗ xanh quay mặt cười, bé áo trắng bên phải nhìn nghiêng) nay nằm trọn trong khung; khung 5:2 `q4_school` thấy mặt rõ nhất. Mặt nhận ra được.
- Vì sao chặn: `tools/content-cli/src/images/candidates-html.ts:145` và `.../search.ts:247` đặt luật chọn ảnh là "không có mặt người nhận ra được (**nhất là trẻ em**)". Lượt này âm thầm bỏ một quyết định tester đã chốt, và ảnh đi thẳng vào gói phát hành.
- Đề nghị (designer): ảnh Flickr chỉ có bản 1024 px nên không nới crop được mà vẫn ≥ 600 px; chọn ảnh khác (bé đi bộ ban ngày, chụp từ sau, Commons/Flickr ≥ 1200 px) hoặc chấp nhận `image_small` cho riêng hai mục này và ghi lý do. Sau khi sửa cần `build` lại (đổi `content_version`).

### Lỗi (không chặn)

**T2 · `tray_village` (*Núi, sông và biển* bài 3): crop nới đưa dãy núi trở lại, trái với lý do crop cũ.**
`content/images/explorer/nui-song-va-bien/dong-bang-va-ruong-lua.json` `tray.tray_village`: crop `{0.52, 0.47, 0.33, 0.33}` → `{0.36, 0.0, 0.598, 1.0}` (612×612). Ghi chú cũ: "Crop bỏ dải núi mờ phía sau (**để không lẫn với nhóm bẫy đất cao**)". Ảnh mới có dãy núi chiếm gần 1/3 phía trên. Trong Chơi bài 3, thẻ "Village" · "Làng quê" phải xếp vào giỏ **"On a plain" · "Trên đồng bằng"**, còn giỏ kia là **"Up high" · "Trên cao"** — ảnh nay gợi sai về giỏ "Trên cao". Mong đợi: thẻ Làng quê không có núi nổi rõ. (Ảnh Học `explore_village` 614×294 thì vẫn không có núi, đúng.) Ảnh gốc chỉ cao 612 px nên muốn vừa ≥ 600 vừa bỏ núi thì phải đổi ảnh.

**T3 · Brief `explore_sandy` tự mâu thuẫn.**
`content/explorer/nui-song-va-bien/05-bai-bien-dao-va-vinh.md` dòng `image.brief` mở đầu vẫn "Một bãi cát khô, **trắng**, mịn…" trong khi phần "Ảnh đã chọn" ngay sau đó (đã sửa 01/12) ghi "bãi cát **vàng nhạt**". Sửa vế đầu cho khớp.

content-editor sửa T3 01/12: `image.brief` `explore_sandy` (dòng 150) "trắng" → "vàng nhạt"; không đổi `alt`, `alt.vi` để SK-111 F. Kèm: `noi-song-tren-trai-dat/05-bien-va-dai-duong.md:157` tên bài NOAA → "11 Cool Facts About Whales, Dolphins, and Porpoises".

### Trả lời bốn điểm PM chuyển cho tester → SK-111 F

1. **`tray_hill` vs `tray_grass_hills` (bài 2):** **có, quá giống.** Cả hai là đồi cỏ xanh, đỉnh tròn, chụp ngang từ xa; chỉ khác ánh sáng và dải sương. `tray_hill` (960×600, Jay Huang) là **thẻ** "Round hill" · "Đồi tròn"; `tray_grass_hills` (1024×683, Roman Bozhko) là **ảnh giỏ** "Hill" · "Đồi". Đứng cạnh nhau trên màn Chơi, bé khó thấy đây là hai hình khác nhau. Đề nghị SK-111 F: đổi một trong hai sang ảnh đồi khác chất (đồi trọc nâu, đồi có cây lẻ, đồi mùa khô), hoặc gộp vào việc đổi bài 2 sang `arrange_board/axis` như PM nêu.
2. **`tray_hat` (*Thời tiết* 01, 03, 04):** **có lệch.** Crop 614×613 thấy khoảng mười hai chiếc nón lá đồ chơi treo trên dây đỏ, không có chiếc nào là chủ thể; nhãn "Conical hat" · "Nón lá" và `alt` "A conical hat" · "Chiếc nón lá" đều số ít. Ảnh gốc Commons chỉ 1024×681 nên crop chặt vào một chiếc sẽ lại `image_small`. Đề nghị SK-111 F: tìm ảnh một chiếc nón lá (Commons, cạnh dài ≥ 1200 px); nếu không có thì đổi nhãn và `alt` sang số nhiều (phải sinh lại clip).
3. **`alt.vi` `explore_sandy` "trắng":** **sai với ảnh mới.** Ảnh Koh Mak là cát vàng nhạt / be, không trắng; `alt.en` "Soft, pale sand" vẫn đúng. `alt.vi` "Bãi cát trắng mịn bên làn nước lặng" có ở 3 chỗ trong `05-bai-bien-dao-va-vinh.md` (`explore_sandy` và hai mục chép theo). Đề nghị "Bãi cát mịn, màu nhạt bên làn nước lặng" — đổi `alt` thì phải sinh lại clip `alt` tiếng Việt.
4. **`fact` "Tea plants can grow into tall trees." (`explore_hill` bài 2):** không trái ảnh mới (ảnh đồi cỏ, không thấy chè), đúng như PM chốt; chỉ mất chỗ bám vào ảnh. Không chặn.

### Ghi chú khác (ngoài phạm vi SK-111, cho PM)

- **Ảnh "Qui Nhon Beach" lệch tên tác giả vẫn còn ở Discoverer:** `content/images/discoverer/dai-duong/bien-sau-toi-tam.json:252`, `dai-duong/ca-voi-va-rua-bien-di-xa.json:383`, `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao.json:144` (file ghi "Loi Nguyen Duc", Openverse ghi "Nguyen Duc Loi"). Mục C chỉ nhận Explorer nên đúng phạm vi, nhưng ảnh này vẫn đi vào gói. Đề nghị ticket riêng cho Discoverer.
- `design/play-ui/project/Art-BauTroi03-Q4-Wide.dc.html` và `canvas.json` **đã được commit kèm** trong `8e5dda9` (SK-112 B) ngày 01/12, không còn nằm trong vùng chưa commit.
- `tray_fish` (*Gọi tên* 08, 614×614): sau khi nới crop, con cá rất nhỏ và gần như cùng màu với cát; khó đọc ra "cá" ở ô kệ. Không chặn, nhưng nên xem lại ở lượt ảnh sau.

## Designer sửa T1, T2 (01/12)

Chế độ tự chạy. Chỉ sửa `content/images/**` và ticket. Không `build`/`tts`, không simulator, không commit. Cả hai lỗi đều **đổi ảnh** (tìm được ảnh hợp luật trong một lượt tìm), không phải trả crop cũ, nên không có `image_small` nào phải chấp nhận.

| Khoá | Ảnh mới | Tác giả · giấy phép | Gốc → crop | Ảnh trong cache |
| --- | --- | --- | --- | --- |
| `bau-troi-ngay-va-dem/ngay-va-dem.json` `tray.tray_school` | [Amish - On the way to school by Gadjoboy](https://commons.wikimedia.org/wiki/File:Amish_-_On_the_way_to_school_by_Gadjoboy.jpg) (Commons, gốc Flickr gadjoboy/247410559) | Gadjoboy · CC BY 2.0 (Commons `extmetadata`, `Restrictions` trống) | 3456×2304 → `{0.29, 0.31, 0.33, 0.495}` = 1140×1140 | `8870278395a1…` 1024×1024 |
| `…/ngay-va-dem.json` `q4.q4_school` | cùng ảnh | như trên | `{0.29, 0.41, 0.6, 0.36}` = 2074×829 (5:2, khung `choice_3` Explorer) | `d15472976e3c…` 1024×410 |
| `nui-song-va-bien/dong-bang-va-ruong-lua.json` `tray.tray_village` | [Rural Paddy Field Path Bangladesh](https://commons.wikimedia.org/wiki/File:Rural_Paddy_Field_Path_Bangladesh.jpg) | Ramim Hosain · CC BY 4.0 (Commons `extmetadata`, `Restrictions` trống) | 5793×3863 → `{0.08, 0.14, 0.24, 0.36}` = 1390×1390 | `3c6bce34fe10…` 1023×1024 |

- **T1:** ba bạn nhỏ đi trên đường làng ban ngày, chụp hẳn từ phía sau (mũ rơm, xách hộp cơm). Đã mở cả hai ảnh sau crop: **không thấy mặt ai**, chỉ thấy lưng, mũ, tóc búi. Hai crop bỏ hòm thư bên trái ảnh gốc (có chữ tên một gia đình). Ảnh cũ (Flickr lhepler, 1024 px) bỏ hẳn, không còn mục nào dùng. `alt` hiện có "Children walking outside, from behind" · "Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau" vẫn đúng với ảnh mới.
- **T2:** đồng bằng phẳng, không núi, không đồi. Crop vuông lấy cụm nhà mái tôn giữa cây và cây thốt nốt ở nửa trên, ruộng lúa phẳng nửa dưới; nhà là chủ thể để thẻ Làng quê không lẫn thẻ Ruộng lúa (`tray_fields` là ảnh khác, Gonzo Gooner). Không người, không chữ. Ảnh Học `explore_village` (614×294, không núi) giữ nguyên.
- **Đã chạy:** `images fetch` hai file → 3 tải mới, 0 lỗi, không ghi chú lệch tác giả. `images check` hai file → lệch khung 0, `image_small` 0. `images check content/images/explorer` → 64 file, `image_small` 0, lệch khung 27, `image_reused` 209 (như số tester trước khi sửa).
- **Cần làm tiếp (dev):** `build` lại gói Explorer (đổi `content_version`); không cần `tts` (nhãn, `alt` không đổi).
- **Đề xuất cho content-editor (vùng `content/`, designer không sửa):** `03-dong-bang-va-ruong-lua.md` `tray_village` `image.brief` còn ghi "Dùng lại hình `explore_village`" — nay là ảnh riêng; đề nghị ghi "Ảnh riêng: làng nhà mái tôn giữa cây trên đồng bằng phẳng, không núi (SK-111 T2)". `02-ngay-va-dem.md:313` tả ảnh cũ "nhóm trẻ đi bộ ban ngày cùng người lớn, không cặp" — ảnh mới là ba bạn nhỏ không có người lớn, xách hộp cơm; chỉ là ghi chú lịch sử, sửa hay không tuỳ content-editor.
- **Chưa chắc:** ảnh T1 là trẻ em Amish (trang phục riêng của một cộng đồng); trong thẻ nhỏ đọc ra "các bạn nhỏ đi bộ ngoài trời", nhưng nếu PM thấy lệch tiêu chí G (ví dụ chung thế giới) thì cần một lượt tìm khác. Khung 5:2 `q4_school` có nửa phải là mặt đường trống; ba bạn nằm ở một phần ba trái.

content-editor sửa ghi chú ảnh T1/T2 01/12: `03-dong-bang-va-ruong-lua.md` `tray_village` `image.brief` (dòng 273) thành ảnh riêng, kèm ghi chú hoạ sĩ dòng 560 và bảng số chỗ dùng dòng 572–573 (`explore_village` 3 → 2, `tray_village` 1); `02-ngay-va-dem.md` `tray_school` `image.brief` (dòng 308), ghi chú mới dòng 314 (giữ dòng 313 làm lịch sử), `q4_school` brief (dòng 445), ghi chú hoạ sĩ dòng 565. `alt` cả hai ảnh vẫn khớp ảnh mới, không có gì chuyển SK-111 F. Nhãn, lời bé nghe không đổi.

## Kết quả dev E vòng 2 (01/12)

Chế độ tự chạy, mọi lệnh foreground từ `tools/content-cli`. Không sửa content, `tools/`, `packages/`; không DB, không simulator, không commit. **Chưa chạy `check-pack`** (để tester). Log ở thư mục tạm của phiên (`scratchpad/sk111e2/`).

1. **`validate ../../content --min-app-version 0.3.0`:** exit 0 · 163 file (21 topic, 142 bài) · **0 lỗi · 335 cảnh báo** (như vòng 1; cùng phân bố mã: `md_needs_check` 151, `key_point_picture` 42, `topic_play_repeat` 38, `play_legacy_tray` 36, `alt_words_en` 20, `topic_route_missing` 9, `topic_route_mismatch` 9, `topic_play_variety` 9, `hint_too_long` 9, `age_words_en` 8, `hint_reveals_answer` 3, `arrange_layout_mismatch` 1).
   - **Explorer `--topic-summary`:** exit 0 · 74 file (10 topic, 64 bài) · **0 lỗi · 171 cảnh báo** · **`topic_route_mismatch` 3** (vẫn ba dòng *Gọi tên* `_topic.md:114`, `:143`, `:162`, đã có lý do).
2. **`images check ../../content/images/explorer`:** exit 0 · 64 file · **`image_small` 0** · lệch khung 27 · `image_reused` 209 (`places_in_lesson` 154, `option_and_card` 30, `twice_in_run` 25).
3. **`import` + `tts --lang en` + `tts --lang vi` chỉ cho *Bầu trời ngày và đêm* và *Núi, sông và biển*:** mọi lượt exit 0, **sinh mới 0 clip** (EN 589 + 545 dùng lại, VI 580 + 547 dùng lại). Lý do chạy: JSON tts cũ còn brief trước lượt content-editor (vd `tray_village` "Dùng lại hình `explore_village`"); làm mới để `build` đọc đúng markdown hiện tại. Ảnh vẫn lấy từ file chọn ảnh, brief bị bỏ khỏi gói.
4. **`build <163 file tts> --min-app-version 0.3.0`:** exit 0 · **`content_version 674f5b5283b2`** (trước `10839ad31a21`) · 21 chủ đề, 142 bài · `min_app_version` 0.3.0 ở cả 21 · asset 29628 (audio vi 13784, en 13427, ảnh 2417: 101 hình ghép, 669 hình tự vẽ) cho 5463 Image · 58 Image chưa có ảnh (Discoverer, như cũ) · gói 914,8 MB · 897 cảnh báo (`image_reused` 380, `image_small` 48, `key_point_picture` 42, `alt_words_en` 20, `hint_too_long` 9, `age_words_en` 8, `hint_reveals_answer` 3, `arrange_layout_mismatch` 1, còn lại lệch khung và `ai_draft`). Không báo thiếu clip.
5. **So manifest `10839ad31a21`:** audio **0** hash đổi. Ảnh **3 bỏ, 3 thêm**, đúng ba ảnh designer:
   - thêm `3c6bce34fe10…` (1023×1024) → *Núi, sông và biển* bài 3 `play/items/1` (`tray_village`); `8870278395a1…` (1024×1024) → *Bầu trời* bài 2 `play/items/5` (`tray_school`); `d15472976e3c…` (1024×410) → *Bầu trời* bài 2 `quiz/3/options/2` (`q4_school`).
   - bỏ `57b510c106d2…`, `585715fab4d7…` (hai ảnh T1 tester nêu) và `44310bc108bf…` (ảnh `tray_village` cũ).
   - Phiên bản chủ đề đổi: chỉ **2**: `bau-troi-ngay-va-dem` `070772045706` → `b17baae224b6`, `nui-song-va-bien` `8ba0fab2cdcc` → `056a987cb9bf`. 19 chủ đề còn lại giữ nguyên version.

**Cho tester:** chạy `sh tools/content-cli/scripts/check-pack.sh content/.build/pack`; nhìn ba asset mới trong `content/.build/pack/assets/` (không mặt trẻ ở `tray_school`/`q4_school`, không núi ở `tray_village`).
**Cho ios-dev:** gói nhúng mới `674f5b5283b2`, cùng `min_app_version` 0.3.0, không đổi định dạng hay RPC.

## Kết quả tester vòng 2 (01/12)

Chế độ tự chạy, mọi lệnh foreground, chờ xong. **Không simulator** (tester khác đang chạy SK-112 trên máy). Chỉ sửa ticket này. Log ở thư mục tạm của phiên (`scratchpad/sk111t2/`). **0 lỗi chặn → commit một lần, chỉ file SK-111.**

### Số đã chạy lại trên gói `674f5b5283b2`

| Việc | Lệnh | Kết quả |
| --- | --- | --- |
| `check-pack` | `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` | **exit 0 · OK**. sha256 + size: **29649 file thật khớp manifest** (21 pack.json + 29628 asset), không thừa thiếu; tên asset = sha256 đúng cho mọi file; 21/21 pack.json `"brief"` = 0, audio thiếu file 0; `assets/` 29628 = 27211 audio + 2417 ảnh; en 13427 / vi 13784 khớp manifest; **2417 ảnh kiểm JPEG, metadata, kích thước, credit, giấy phép (101 hình ghép kiểm cả `parts`, 669 hình tự vẽ) · lỗi 0** |
| `validate` Explorer | `node src/cli.ts validate ../../content/explorer --min-app-version 0.3.0 --topic-summary` | **exit 0 · 74 file (10 topic, 64 bài) · 0 lỗi · 171 cảnh báo**; `topic_route_mismatch` **3** (vẫn *Gọi tên* `_topic.md:114, :143, :162`, có lý do) |
| `content_version` | `jq` trên `catalog/v1/manifest.json` | **674f5b5283b2**, 21 chủ đề (đúng gói dev vòng 2) |
| Đếm cờ | `grep -ro` / `grep -rc` trên `content/explorer` | 657 lần xuất hiện · **653 dòng**; "Đã kiểm SK-111" 146 · "SK-111 giữ cờ" 80 (146 + 80 = 226, khớp tập xét) |

### T1 đã sửa — ảnh `tray_school`, `q4_school`

- Mở hai asset trong gói: `assets/8870278395a1…jpg` (1024×1024) và `assets/d15472976e3c…jpg` (1024×410). Ba bạn nhỏ đi trên đường làng, **chụp hẳn từ sau**: chỉ thấy lưng, hai mũ rơm, một búi tóc, hai hộp cơm. **Không mặt người nào nhận ra được**, không chữ, không logo, không hòm thư. Khớp `alt` "Children walking outside, from behind" · "Các bạn nhỏ đi bộ ngoài trời, nhìn từ phía sau".
- Giấy phép/credit đối chiếu Commons API (`extmetadata`) ngày 01/12: `File:Amish - On the way to school by Gadjoboy.jpg` · 3456×2304 · `LicenseShortName` **CC BY 2.0** · `LicenseUrl` https://creativecommons.org/licenses/by/2.0 · `Artist` **Gadjoboy** (from flickr.com) · `Restrictions` trống. Khớp từng chữ với `content/images/explorer/bau-troi-ngay-va-dem/ngay-va-dem.json` và với `credit` trong `catalog/v1/manifest.json` (`changes: ["cropped","resized"]`).
- Ảnh cũ đã ra khỏi gói: `57b510c106d2…`, `585715fab4d7…` không còn trong `assets/`.
- Nối đúng chỗ: trong `topics/87892746…/b17baae224b6/pack.json`, `8870278395a1…` là thẻ Chơi "Walking outside"; `d15472976e3c…` là lựa chọn đúng của Quiz câu 4.

### T2 đã sửa — ảnh `tray_village`

- `assets/3c6bce34fe10…jpg` (1023×1024): đồng bằng phẳng, **không núi, không đồi**; nửa trên là cụm nhà mái tôn giữa cây và cây thốt nốt, nửa dưới là ruộng lúa phẳng; không người, không chữ. Khớp `alt` "Houses among trees and fields" · "Nhà cửa giữa cây xanh và ruộng" và `feedback` "Look at the ground around the houses." Thẻ "Village" nay không còn gợi giỏ "Up high".
- Commons API: `File:Rural Paddy Field Path Bangladesh.jpg` · 5793×3863 · **CC BY 4.0** · `Artist` **Ramim Hosain** · `Restrictions` trống — khớp file chọn ảnh và `credit` trong manifest.
- Ảnh `tray_village` cũ `44310bc108bf…` không còn trong `assets/`; ảnh Học `explore_village` giữ nguyên (614×294, không núi).

### T3 đã sửa

`content/explorer/nui-song-va-bien/05-bai-bien-dao-va-vinh.md:150` `image.brief` nay mở đầu "Một bãi cát khô, **vàng nhạt**, mịn…", khớp phần "Ảnh đã chọn" ngay dưới. Kèm: `noi-song-tren-trai-dat/05-bien-va-dai-duong.md:157` đã ghi đúng tên bài NOAA.

### Góp ý (không chặn, đề nghị gộp SK-111 F)

- **G1 · `feedback` thẻ `tray_school` nói tới bầu trời mà ảnh không có trời.** `02-ngay-va-dem.md:311` `feedback.en` "Look! Is the sky bright here?" — khung ảnh mới chỉ có đường, cỏ và tường nhà, **không thấy mảnh trời nào**, lại là trời râm nên cảm giác "sáng" yếu hơn ảnh cũ. Bé xếp sai thẻ sẽ nghe một gợi ý không soi được vào ảnh. Ảnh cũ cũng không có trời nên đây không phải lỗi mới, nhưng nên đổi `feedback` sang điều thấy được (ví dụ ý "các bạn đang đi ra ngoài lúc nào?") — đổi thì phải sinh lại clip.
- **G2 · Thẻ "Village" và thẻ "Rice field" (bài 3) cùng một nền lúa xanh.** `tray_village` mới có ~45% dưới là ruộng lúa, `tray_fields` (`a6332f82bac8…`) là ruộng lúa toàn khung; ghi chú crop cũ đặt mục tiêu "bỏ gần hết ruộng lúa phía trước để món không lẫn với nhóm Ruộng lúa", nay mục tiêu đó chỉ còn đúng một nửa. Không sai đáp án (cả hai thẻ cùng vào giỏ "On a plain"), chỉ là hai ô nhìn hơi giống nhau ở kệ.
- **G3 · Khung 5:2 `q4_school` trống nửa phải.** Ba bạn nhỏ nằm ở một phần ba trái, phần còn lại là mặt đường; trên thẻ lựa chọn 340×136 chủ thể còn khá nhỏ. Designer đã ghi nhận; nếu đổi được crop lệch trái thì ô dễ đọc hơn.
- **G4 · Nhãn thẻ "White sand" · "Cát trắng"** (`05-bai-bien-dao-va-vinh.md:312`) cùng cảnh với `alt.vi` "Bãi cát trắng mịn…" đã chuyển SK-111 F: ảnh Koh Mak là cát vàng nhạt. Nhãn là chữ bé nghe nên nếu SK-111 F sửa `alt` thì xem luôn nhãn này.

### Chưa kiểm

- Mọi phần cần máy: không chạy simulator vòng này (tester khác đang dùng cho SK-112). Chưa kiểm ba ảnh mới trên thiết bị thật (độ đọc được của thẻ nhỏ, vùng chạm, VoiceOver) — để lượt chạy máy kế tiếp.
- Không chạy lại `npm test` / vector vòng 2: dev không đụng `tools/`, `packages/`; số vòng 1 vẫn dùng được.
