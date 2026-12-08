# Cho Duy · việc cần Duy quyết hoặc tự làm

Cập nhật: 08/12/2026 lô 3 (SK-125 lô 3 xong: mục 8 thêm ~45 clip VI mới còn cờ, mục 9 thêm `[CẦN KIỂM]` của SK-136, SK-137, mục 13 tiến độ 46/164) · 08/12/2026 (SK-125 lô 2 xong: mục 8 thêm ~60 clip VI còn cờ, mục 9 thêm `[CẦN KIỂM]` của SK-133, SK-134, mục 13 tiến độ 30/164) · 07/12/2026 lượt 2 (Duy trả lời mục 13 "Đúng, sửa hàng loạt": 13a gật, 13b–13e team quyết theo khuyến nghị; mục 13 chuyển xuống "Xác nhận không chặn"; SK-125 giai đoạn 2 bắt đầu) · 07/12/2026 (thêm mục 13: SK-125 chờ Duy gật giọng viết; chặn sửa hàng loạt bài) · 06/12/2026 (lượt 13: mục 1c đã chốt R2, có việc Duy làm) · PM · Hàng đợi team: [autopilot.md](autopilot.md)

Chỉ gồm việc thuộc danh sách "Phải hỏi Duy" (tiền, pháp lý, Apple, production) và việc chỉ người làm được (nghe clip, thử máy thật, chuyên môn). Team không đứng chờ các mục này. Trả lời bằng số mục là đủ, ví dụ "1a, 2 theo khuyến nghị".

## Gấp (có hạn)

### 1. Profile ký `QR744Y44FV` hết hạn 5/12/2026
- Bản cài trên iPhone Luu ký bằng team `QR744Y44FV` (Apple ID cá nhân, profile 7 ngày). Sau 5/12 app trên máy không mở được tới khi ký lại.
- Lựa chọn: (a) Duy mở Xcode ngày 4–5/12, build lại lên máy (Xcode tự gia hạn profile); (b) đăng ký Apple Developer Program (99 USD/năm) để có profile 1 năm và TestFlight (mục 2).
- **Khuyến nghị:** (a) ngay bây giờ; quyết (b) cùng mục 2.
- Ticket: SK-020.

### 2. Apple Developer Program và TestFlight (SK-020)
- Câu hỏi: đăng ký Developer Program (cá nhân hay tổ chức) và chọn bundle id chính thức chưa?
- Lựa chọn: (a) cá nhân, 99 USD/năm, tên người bán là tên Duy; (b) tổ chức (cần D-U-N-S), tên công ty hiện trên App Store; (c) chưa, tiếp tục Apple ID cá nhân tới beta.
- **Khuyến nghị:** (b) nếu định bán Premium dưới tên công ty; (c) nếu chưa có pháp nhân. App cho trẻ em (Kids Category) nên dùng tên tổ chức để chính sách quyền riêng tư rõ người chịu trách nhiệm.
- Team làm trước phần không tốn tiền (scheme Release, privacy manifest, tài liệu bước) ở autopilot dòng 27.

### 1b. iPhone 16 Pro của Duy bị tắt khi CoreSimulator chết (06/12, lượt 11)
- Lúc tester chạy lượt SK-118 trên iPhone 16 (`3E0435D8…`), CoreSimulator chết (Mach error -308, máy thiếu RAM: free swap 0,8–1,0 GB). iPhone 16 Pro `C8DEBDCD-…` trước đó Booted, sau đó Shutdown. Tester không gọi shutdown máy này; nhiều khả năng do CoreSimulator chết kéo theo. Duy kiểm lại phiên test app khác trên máy đó.
- Đề nghị: khởi động lại Mac khi tiện (xem mục SK-118 bên dưới). Team đã hoãn lượt chạy lại SK-118 và gộp vào lượt test của ticket audio (SK-119) để chỉ dùng simulator một lần.

### 1d. Nghe clip Opus trên máy thật (SK-119, không chặn)
- Gói `5689896353cb` dùng Opus 16 kbps + cắt lặng như mẫu Duy duyệt. Simulator chỉ chứng minh giải mã được (chạy tắt tiếng). Duy nghe vài bài EN và VI trên iPhone thật khi build lại máy. 3 clip mẫu EN không trùng bit với mẫu Duy đã nghe (cùng thông số, cùng thời lượng, lệch 0,2–0,6% kích thước); VI trùng. Nếu nghe EN thấy khác mẫu, báo để dev rà.

### 1c. Hosting gói tải theo chủ đề (SK-121) · **ĐÃ CHỐT 06/12: Cloudflare R2**
- ~~Chọn (a) Supabase Storage, (b) Cloudflare R2, (c) giữ hết trong bản cài.~~ **Duy chốt 06/12: (b) Cloudflare R2.** Team đang làm SK-123 (tách gói + `content-cli publish` cho R2, chỉ chạy thử) và SK-124 (app tải theo chủ đề), test bằng server local. Chưa gửi gì lên Cloudflare.
- **Việc Duy tự làm (agent không tạo tài khoản, không nhập secret):**
  1. Tạo tài khoản Cloudflare (dash.cloudflare.com), vào **R2 Object Storage**, bật R2 (gói free 10 GB, egress 0; Cloudflare có thể đòi thẻ thanh toán để bật R2).
  2. **Create bucket**: tên gợi ý `science-kids-content`, location Automatic (hoặc gợi ý APAC).
  3. Bật đọc công khai: bucket → Settings → **Public access** → bật **R2.dev subdomain** (dùng thử được ngay) hoặc **Custom Domains** (ví dụ `content.<domain của Duy>`, nên dùng khi lên store vì r2.dev có giới hạn tốc độ). Ghi lại URL công khai, ví dụ `https://pub-xxxx.r2.dev`.
  4. R2 → **Manage R2 API Tokens** → Create API token: quyền **Object Read & Write**, **chỉ áp cho bucket vừa tạo**, không đặt hạn hoặc hạn dài. Chép Access Key ID và Secret Access Key (secret chỉ hiện một lần). Account ID ở trang tổng quan R2.
  5. Tạo file `tools/content-cli/.env` (đã gitignore, không commit; mẫu ở `tools/content-cli/.env.example` sau SK-123) với đúng 5 biến:
     ```
     R2_ACCOUNT_ID=<account id>
     R2_ACCESS_KEY_ID=<access key id>
     R2_SECRET_ACCESS_KEY=<secret access key>
     R2_BUCKET=science-kids-content
     R2_PUBLIC_BASE_URL=https://pub-xxxx.r2.dev
     ```
  6. Báo team bằng cách ghi một dòng ngay dưới đây: "R2 xong, cho upload lần đầu" (kèm ngày). Khi đó dev chạy `content-cli publish --confirm` lần đầu, rồi điền `SK_CONTENT_BASE_URL = <R2_PUBLIC_BASE_URL>` vào `apps/ios/Config/Local.xcconfig` để app tải thật.
- **Xác nhận upload lần đầu:** (Duy ghi ở đây, team chưa upload khi dòng này trống)
- App chỉ có URL đọc công khai; secret chỉ nằm ở `.env` trên máy Duy. Tải chỉ là `GET` file tĩnh theo hash, không gửi dữ liệu bé.
- Chi phí dự kiến: gói hiện ~470 MB toàn bộ, dưới 10 GB free lưu trữ; egress 0. Thao tác ghi/đọc có hạn mức free hàng tháng (Class A/B), nhiều hơn mức beta cần.

## Tiền và gói Premium

### 3. SK-088 Premium + IAP
- Cần Duy chốt: (a) thời điểm bật gói (beta, v1 hay sau v1); (b) nội dung khoá (theo chủ đề, theo nhóm tuổi, hay mọi thứ trừ chủ đề đầu mỗi nhóm); (c) giá và chu kỳ (tháng / năm / trọn đời); (d) số hồ sơ con của gói; (e) Family Sharing có/không; (f) RevenueCat hay tự làm StoreKit 2 + Edge Function.
- **Khuyến nghị:** (a) sau v1, v1 miễn phí toàn bộ để lấy phản hồi; (b) mỗi nhóm miễn phí 2 chủ đề đầu; (c) gói năm là chính, có gói tháng; (d) 4 hồ sơ; (e) có (phụ huynh nhiều con); (f) tự làm StoreKit 2 + Edge Function (không SDK bên thứ ba, hợp luật dữ liệu trẻ).
- Team làm trước phần kỹ thuật không tốn tiền và tắt bằng cờ (autopilot dòng 28).

## Pháp lý, quyền riêng tư

### 4. Bản đồ Việt Nam (`explore_vietnam`, Explorer #1 bài 2)
- Luật cứng: bản đồ phải từ nguồn nhà nước và có Hoàng Sa, Trường Sa. Agent không tự lấy.
- Lựa chọn: (a) Duy chọn nguồn (ví dụ bản đồ hành chính của Cục Đo đạc, Bản đồ và Thông tin địa lý Việt Nam) và giấy phép dùng; (b) bỏ hình bản đồ khỏi bài, thay bằng ảnh phong cảnh Việt Nam; (c) để trống như hiện nay.
- **Khuyến nghị:** (b) cho v1 (không rủi ro pháp lý), (a) khi có nguồn có giấy phép rõ.

### 5. SK-085 đo bé bỏ quiz giữa chừng
- Phương án A (chỉ đếm trên máy, phụ huynh xem) team làm luôn, không gửi gì ra ngoài.
- Cần Duy: (a) beta có gửi số tổng hợp lên server không (trường `lesson_attempts.status = abandoned`, bước dừng, thời lượng; không thêm định danh)? (b) playtest có quan sát 5–8 bé mỗi nhóm trước beta, ai tổ chức, phụ huynh ký đồng ý?
- **Khuyến nghị:** (a) có, chỉ số tổng hợp theo hồ sơ đã đồng bộ, ghi vào chính sách quyền riêng tư; (b) có, Duy tổ chức qua người quen, không quay mặt bé.

### 6. Openverse: 4 cảnh báo tác giả
- Bốn ảnh Openverse thiếu hoặc lệch tên tác giả (CC BY bắt buộc ghi công). Lựa chọn: (a) designer thay bằng ảnh khác rõ tác giả; (b) Duy xác nhận dùng với ghi "Unknown author".
- **Khuyến nghị:** (a). Team làm (a) trong SK-111 trừ khi Duy nói khác.

## Chỉ người làm được (không chặn team)

### 7. Cài và thử bản Explorer trên iPhone
- Checklist: `docs/explorer-device-review.md`. Bản trên máy Duy đang review là `0696bc3` (danh sách bài có ảnh, thẻ nổi bài kế, ngón cái mới, bay một cung vào giỏ).
- Tester kiểm trên simulator những gì kiểm được (SK-089); phần máy thật còn lại: VoiceOver thật, Giảm chuyển động, iPad thật nếu có.

### 8. Nghe clip tiếng Việt máy đánh dấu
- `content/.build/tts/vi-asr-flags-explorer.md` (ngoài git): 335 clip Explorer còn cờ, 25 mới xếp đầu. Phần lớn máy nghe sai dấu dù đọc đúng ("lập loè", "vây/vảy", "trâu", "gập", "dương xỉ").
- Thêm 02/12 (SK-114): "Cá vàng có vảy, không có lông." (*Gọi tên* 02, q4, lựa chọn cá vàng) máy nghe thành "vẫy" ở cả 5 seed.
- Thêm 02/12 (SK-101, bài mẫu Scientist *Vì sao có mùa?*, báo cáo `content/.audio/report-he-mat-troi-va-trong-luc-04-vi.json`, ngoài git): 7 clip còn cờ sau 5 seed. (1) đoạn 2 "Trái Đất tự quay quanh một đường tưởng tượng gọi là trục…" (ngắt dài 0,94 s); (2) đoạn 3 "Khi bán cầu của em ngả về phía Mặt Trời…"; (3) đoạn 5 "Gần xích đạo, quanh năm Mặt Trời đều lên cao…" (6 lỗi nghe, đoạn này sẽ rút chữ và sinh lại ở SK-102); (4) "Từ vựng"; (5) "Trục nghiêng làm một nửa Trái Đất ngả về phía Mặt Trời."; (6) "Mây dày che nước Úc suốt tháng Bảy" (máy nghe "Úc" thành "út"); (7) "Mây đến rồi đi. Mây không làm cả một nửa Trái Đất lạnh được." (máy nghe "mây" thành "mày").
- Thêm 03/12 (lượt 6, ngoài git): SK-102 Scientist #1 *Hệ Mặt Trời và trọng lực* **79 clip VI còn cờ** (`content/.build/tts/vi-asr-flags-sk102.md`); SK-095 Discoverer #11 *Cây sống thế nào?* **79 clip** (`content/.build/tts/vi-asr-flags-sk095.md`). Nghe riêng tên thẻ sưu tầm "Ga-ni-mét" (bài 7 Scientist #1): máy đo thanh "ni" hơi thấp, có thể nghe thành "nì"; nếu lệch thì content-editor đổi cách viết. 7 clip bài mẫu SK-101 ở dòng trên: đoạn 5 đã rút chữ và sinh lại.
- Thêm 03/12 (lượt 7, ngoài git): SK-103 Scientist #2 *Các vì sao và vũ trụ* **94 clip VI còn cờ** (`content/.build/tts/vi-asr-flags-sk103.md`; phần lớn máy viết khác chính tả "tỉ/tỷ", "W/v kép", "hiđrô/hydro"; cần người nghe: "thuở" → "thổ" 8 clip không seed nào sạch, "nguội" 6, "vì sao" → "vị sao" 5 gồm tên chủ đề, "về tây" 2, "Bê-tên-giơ"); SK-096 Discoverer #12 *Ánh sáng, bóng và cầu vồng* **65 clip** (`content/.build/tts/vi-asr-flags-sk096.md`; "cầu vồng" → "cầu vòng" 23, "trong" → "trông/trồng" 16, "óng ánh" 4, "Uyuni"). Clip "cầu vồng" dùng chung đã đổi sang biến thể nghe đúng hơn ở cả 3 chủ đề cũ (*Cơ thể của em*, *Bầu trời ngày và đêm*, *Sông hồ*).
- Thêm 04/12 (lượt 7 tiếp, tester ghi hộ, ngoài git): SK-105 Scientist #4 *Khí hậu trên Trái Đất* **52 clip VI còn cờ** (`content/.build/tts/vi-asr-flags-sk105.md`; phần lớn là tên riêng máy nghe kiểu Anh — Xin-ga-po, Xa-ha-ra, A-ta-ca-ma, Ki-li-man-gia-rô; cần người nghe: "Mát-xcơ-va" → "ít cơ va" ở mọi biến thể, "Mum-bai" → "mũng bay", "Mặt đất vẫn lạnh cóng" → "cống"); SK-098 Discoverer #14 *Bảo vệ thiên nhiên* **62 clip** (`content/.build/tts/vi-asr-flags-sk098.md`; cần người nghe: "nhím biển" → "nhiếm biển" ở hầu hết câu, "ong mật/Ong hút mật hoa." → "ông", "Chim trảu ít mồi hơn" → "chẩu"; còn lại là đồng âm "hươu/hưu", "rệp/rẹp"). Hai lô SK-104 *Trái Đất chuyển động* và SK-097 *Âm thanh quanh ta* của lượt trước chưa có dòng ở đây → pm bổ sung.
- Thêm 04/12 (lượt 7, ngoài git): SK-104 *Trái Đất chuyển động* **118 clip** (`content/.build/tts/vi-asr-flags-sk104.md`: "nguội", "cong" → "công", "mác-ma", "ba-dan", "lắng đọng"); SK-097 *Âm thanh quanh ta* **90 clip** (`…-sk097.md`: nhãn "to" → "trâu" cả 9 seed, "ễnh ương", "muỗi", "ruồi", "ong", "coquí", "Chuột chũi vàng").
- Thêm 04/12 (lượt 7 tiếp, lượt 2, tester ghi hộ, ngoài git): SK-106 Scientist #7 *Vòng đời và sinh sản* **61 clip VI còn cờ** (`content/.build/tts/vi-asr-flags-sk106.md`; cần người nghe: "Con muỗi" → "con mũi" (dùng chung với *Âm thanh quanh ta* bài 1, giữ biến thể 0), "cành giâm" → "dâm", "Pan-đô, người khổng lồ run rẩy", "Chim ki-wi" → "ki oai", "Vẹt Ka-ka-pô", "Cúc Na-ma-qua-len", "Ếch đẻ trứng" → "để"; còn lại là đồng âm "hươu/hưu", "lông mao/lông bao", "thụ tinh/thủ tinh").
- Thêm 05/12 (lượt 8, pm): SK-107 Scientist #8 *Đa dạng sự sống* **84 clip VI còn cờ** (`content/.build/tts/vi-asr-flags-sk107.md`; cần nghe: ba câu "Panthera…" (máy nghe "bán te ra"), "Chồn olinguito", "Nấm và tảo sống chung làm một"). SK-117 lô 1–2 *Đại dương*, *Nước đổi dạng*: **170 clip còn cờ**, 49 mới (`vi-asr-flags-sk107-sk117.md`; cần nghe: "Rong biển cao", "Đọng trên cây cỏ", "Nắng sưởi ấm biển"). SK-108 *Lịch sử Trái Đất* (chưa vào gói): **76 clip còn cờ** (`vi-asr-flags-sk108.md`; đáng ngờ nhất "hậu duệ" → "hậu vệ" ở mọi biến thể). Chuyên môn: thuật ngữ VI SK-107 ("hằng nhiệt", "giới", "lớp hình nhện", "giáp xác", "bọ cuộn", "chi", "mẫu vật"), SK-108 ("người cổ" hiểu rộng, hallucigenia vẽ tay, tổ tiên ngựa, họ hàng cá voi).
- Thêm 05/12 (lượt 9, pm): SK-108 *Lịch sử Trái Đất* sau khi sinh lại: **86 clip VI còn cờ** (71 cần nghe tai), SK-116 nhãn mới 2 clip ("Hươu đỏ: năm một con" → "hưu", "Tiếng tru lan ra" → "chù") — `content/.build/tts/vi-asr-flags-sk108-sk116.md` (thay file `…-sk108.md` cũ). SK-109 *Di truyền và thích nghi* **51 clip** (nòng/nồng, ửng/ứng, cằm/cầm, bầy/bày, "mi-li-mét"), SK-117 lô 3 *Hệ Mặt Trời* 3 clip ("Dơi…" → "giời", "Các vì sao" → "vị sao") — `content/.build/tts/vi-asr-flags-sk109-sk117l3.md`.
- Thêm 06/12 (lượt 10, pm): SK-110 *Trái Đất đang nóng lên* **113 clip VI còn cờ** (báo cáo `content/.audio/report-trai-dat-dang-nong-len-*-vi.json`, ngoài git; phần lớn máy nghe "các-bon/các-bô-níc" thành "carbon", "ghềnh" → "gành", "sóng" → "sống"; 2 cảnh báo `loanword` "Grin-len"). SK-117 lô 4–5 (7 chủ đề Discoverer) 124 clip VI mới; cờ cộng dồn cả clip cũ: *Bề mặt Trái Đất* 17, *Đá và đất* 111, *Hô hấp* 25, *Khủng long* 37, *Não bộ* 26, *Sông hồ* 57, *Thời tiết* 44 (báo cáo `content/.audio/report-<chủ đề>-vi.json`).
- Thêm 06/12 (lượt 10): **máy Mac sắp cạn swap** — lượt test 66 phút có lúc swap trống xuống 0,43 GB (dưới ngưỡng 0,5 GB), xong vẫn sạch. Đề nghị Duy khởi động lại máy trước lượt test kế.
- Thêm 05/12 (lượt 9): **ảnh cần mở trang gốc xác nhận giấy phép** trước phát hành: SK-110 ảnh đầm lầy Lahemaa (Openverse/Flickr, ghi CC BY 2.0); thẻ rêu than bùn ghi tác giả "iNaturalist user (no rights reserved)".
- Thêm 04/12 (lượt 2, tester): **2 ảnh SK-106 chưa mở được trang gốc** vì trang chặn lệnh tải tự động (HTTP 403): StockSnap `https://stocksnap.io/photo/acorns-leaves-JBTPKOZVBP` (quả sồi, bài 5) và Rawpixel `https://www.rawpixel.com/image/6017341/english-oak-tree-free-public-domain-cc0-photo` (cây sồi, bài 8). Openverse API ghi cả hai **CC0 1.0**, tên và trang gốc khớp. Nhờ một người mở bằng trình duyệt xác nhận trước phát hành (cùng kiểu hai ảnh iNaturalist của SK-098).
- Thêm 07/12 (SK-125 GĐ 2 lô 1, pm): viết lại sinh **303 clip VI mới** (Scientist #2 *Các vì sao* 198, Discoverer #1 *Bề mặt Trái Đất* 105) và 303 EN. **26 clip VI mới còn cờ** cần nghe trước (Scientist 19: 17 `asr`, 2 `long_pause`; Discoverer 7 `asr`); tổng cờ cả chủ đề gồm clip cũ: Scientist #2 67, Discoverer #1 19. Báo cáo (ngoài git): `content/.audio/report-cac-vi-sao-va-vu-tru-01_02_03_04_05_06_07_08-vi.json`, `content/.audio/report-be-mat-trai-dat-01_02_03_04_05-vi.json` (lọc `status != reused` và `check.flags` khác rỗng). Sau vòng 3 SK-131 (đổi 3 câu): Discoverer #1 vẫn 19 cờ cả chủ đề; nghe riêng câu mới "Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma." (máy nghe "mát ma", "trào" → "chào/trời" ở cả 5 seed; ý chính 2 bài 4 và ô Mác-ma dùng chung clip).
- Thêm 08/12 (SK-125 GĐ 2 lô 2, pm): viết lại sinh **480 clip VI mới** (Scientist #1 *Hệ Mặt Trời và trọng lực* 250, Discoverer #2 *Khủng long* 136, #3 *Hô hấp* 94) và 485 EN. **Khoảng 60 clip VI mới còn cờ** (cận trên, gồm vài clip bị thay ở vòng sau): Scientist #1 ~31 (30 `asr`, 1 `long_pause`), *Khủng long* ~20, *Hô hấp* ~9; tổng cờ cả chủ đề Scientist #1 là 66. Báo cáo (ngoài git): `content/.audio/report-he-mat-troi-va-trong-luc-01_02_03_04_05_06_07_08-vi.json`, `report-khung-long-01_02_03_04_05-vi.json`, `report-ho-hap-01_02_03_04_04-vi.json` (lọc `status != reused` và `check.flags` khác rỗng). Nghe trước: "Voi ma mút ở cuối trục thời gian…" (máy nghe "vòi ma múc"), "Khủng long sống trên cạn… thằn lằn bay…", "Thợ lặn không thể ngừng thở…" ("thở lặng"), "Không khí làm đầy hai túi mềm trong lồng ngực em", "Leo cầu thang làm chân…", "…kính thiên văn" (Scientist #1 bài 7 đoạn 4), "Biển có dâng cùng giờ mỗi ngày không?…" (bài 5 đoạn 5, viết lại vòng 4), "Ga-ni-mét" (bài 6), "Gỉ có màu đỏ nâu…" và "Ngày nay, Sao Hoả… sa mạc lạnh" (`long_pause`, bài 8). Phần lớn cờ còn lại là máy nghe sai dấu ("vảy" → "vẫy", "khủng long" → "khủng lông").
- Thêm 08/12 lô 3 (SK-125 GĐ 2, pm): viết lại sinh **360 clip VI mới** (Scientist #3 *Trái Đất chuyển động* 194, Discoverer #4 *Não bộ và giác quan* 76, #5 *Thời tiết và thiên tai* 90) và 354 EN. **Khoảng 45 clip VI mới còn cờ** (cận trên): Scientist #3 ≤ 29 (gần hết `asr`, 1 có thêm `long_pause`), *Não bộ* 10, *Thời tiết* 6; tổng cờ cả chủ đề gồm clip cũ: 105 / 32 / 46. Báo cáo (ngoài git): `content/.audio/report-trai-dat-chuyen-dong-01_02_03_04_05_06_07-vi.json`, `report-nao-bo-va-giac-quan-01_02_03_04_04-vi.json`, `report-thoi-tiet-va-thien-tai-01_02_02_03_04_05_05-vi.json` (lọc `status != reused` và `check.flags` khác rỗng). Chữ "trườn" (máy nghe "trường" ở mọi seed) đã đổi thành "bò" và sinh lại. Nghe trước:
  - Scientist #3: "Trước hết, sâu trong lòng Trái Đất, đá nóng có thể chảy thành mác-ma…" ("mác-ma nguội" nghe "magma ngụy"); "Một hạt lớn lên khi thêm mẩu nhỏ gắn vào…" (bài 6, "mẩu" → "mẫu"); "Các mảng chìm bao quanh Thái Bình Dương…" ("mảng" → "mãng"); "Khi mảng chìm xuống, nó mang theo nước biển…"; "Đánh dấu mọi núi lửa đang hoạt động lên quả địa cầu…" (`long_pause`); "Mưa, băng và gió từ từ bào mòn núi…" (Hi-ma-lay-a, Áp-pa-lát); "Trong nồi đang đun, nước canh nóng nổi lên…"; "Dưới Đại Tây Dương, một dãy núi dài…" ("dâng" → "dân"); "Đúng rồi. Núi B già hơn…" (nghe "bê"); hai câu mới có "bò chậm" (bài 1, 2).
  - *Não bộ*: "Da cảm thấy muỗi và mưa, nên tin đi lên não." (nghe "gia", "mũi", "tình"); "Như các mảnh ghép, ba tin khớp với quả dâu tây." ("bà tinh"); "…muỗi tìm tới làn da ấm bằng râu"; "Ria cảm nhận làn gió, như lông trên tay mình." ("rìa"); "Vậy ai báo cho não biết về con muỗi?"; "Vấp ngón chân là đau ngay, nên tin đi rất nhanh."
  - *Thời tiết*: "…ao, sông và giếng cạn nước" ("diến cản"); "…gió đẩy lá cây, cánh diều và cả hàng cây" ("dìu"); "Nắng sưởi ấm mặt đất ẩm cả ngày, nên mây dựng cao." ("sụi").
- Cộng 26 clip VI của lượt 28–29/11 (`docs/overnight-2026-11-29.md` mục 9) và các lô cũ ở `docs/tasks.md` mục 5.
- Lựa chọn: (a) Duy nghe 25 clip mới trước; (b) thuê một người đọc tiếng Việt chuẩn nghe cả danh sách (đội ngũ, tốn tiền).
- **Khuyến nghị:** (a) ngay; (b) trước beta.

### 9. Chuyên môn đọc `[CẦN KIỂM]`
- Explorer ~800 dòng, Discoverer #7–#10 ~270 dòng. Team tự đổi nhãn dòng có nguồn đã dẫn (~226 ở Explorer, SK-111); phần còn lại cần người chuyên môn.
- Cập nhật 01/12 (SK-111 `df9c230`): Explorer còn **653 dòng** (146 đã đổi nhãn có nguồn, 80 giữ cờ có lý do). Thêm 2 câu mới của SK-114 chưa có nguồn (phiên agent không mở web): `fact` "Grass roots hold the soil on hills." (*Núi, sông và biển* 02) và `feedback` "cá heo dài hơn người lớn" (*Gọi tên* 02); mỗi câu có sẵn câu thay không cần nguồn ở dòng `>` — người duyệt chọn giữ (khi có nguồn) hay đổi sang câu thay.
- Thêm 03/12 (lượt 7): SK-103 83 dòng, SK-096 65 dòng (danh sách theo bài ở `## Thảo luận` hai ticket: nhiệt độ sao theo màu, số sao Ngân Hà, tuổi vũ trụ, Cận Tinh; chuỗi cầu vồng đơn giản hoá, "sương mù là vật trong mờ", ngày không bóng Lahaina ~21°B). Đang soạn SK-104 *Trái Đất chuyển động* (tốc độ mảng trôi, Pangaea, Ê-vơ-rét cao thêm, Challenger Deep, ảnh hàng rào lệch năm 1906 *Popular Science Monthly*, tên VI "tâm chấn", "sự hút chìm", "quắc-dít") và SK-097 *Âm thanh quanh ta* (thứ tự tiếng vọng vách/rừng/tuyết, voi con kêu cao hơn mẹ, tên "khói biết gầm" của thác Victoria).
- Thêm 04/12 (lượt 7 tiếp, tester ghi hộ): SK-105 *Khí hậu trên Trái Đất* **73 dòng**, SK-098 *Bảo vệ thiên nhiên* **58 dòng** (danh sách theo bài ở `## Thảo luận` hai ticket: khí hậu là trung bình ~30 năm, số liệu biểu đồ Köppen, Mô-xin-ram ~12 m mưa, vòng hải lưu sâu ~1000 năm, các đai Ki-li-man-gia-rô, xương rồng và đại kích; rừng ngập mặn Cần Giờ trồng lại, sói Yellowstone giúp liễu mọc lại, mối đe doạ từng loài ở giỏ bài 5, tên VI "đà điểu đầu mào", "tôm krill", "vùng bóng mưa", "lãnh nguyên", "rừng mây mù").
- Thêm 05/12 (lượt 9): SK-109 *Di truyền và thích nghi* **54 dòng** (thuật ngữ VI "biến dị", "cây gia đình", "tập tính", "đặc điểm thích nghi", "chọn lọc tự nhiên", "tầng tán", "cây biểu sinh", "bướm sâu đo bạch dương", "chim sẻ gõ kiến", "bướm lá"; số liệu đợt hạn 1977 nghiên cứu Grant, số loài chim sẻ Darwin, nắp ấm *Nepenthes rajah*, ếch đồng vùi bùn). SK-110 *Trái Đất đang nóng lên* (nhiệt độ tăng hơn 1 độ, khí các-bô-níc 2 → 3 phần, rừng và biển hút ~một nửa, nước biển dâng ~20 cm, 90 phút nắng = năng lượng cả năm, đầm lầy than bùn ~3 % đất liền; thuật ngữ "bãi lầy mặn", "bị tẩy trắng", "bể chứa các-bon", "sóng lừng", "gió mậu dịch"; câu trung tính về mặt trái của đập). SK-117 lô 3: hố Tenoumer (Mauritania, ~1,9 km), trời tối khi nhật thực toàn phần, quỹ đạo Mặt Trăng nghiêng ~5°, 2–5 lần nhật thực mỗi năm. Danh sách theo bài ở `## Thảo luận` các ticket.
- Thêm 06/12 (lượt 10): SK-117 lô 4–5: rái cá sông và chuồn chuồn non "ở cả sông lẫn ao" (*Sông hồ* 07), thứ tự thở nhanh nhảy dây vs chạy thi (*Hô hấp* 03).
- Thêm 07/12 (SK-125 GĐ 2 lô 1): mỗi so sánh đời thường mới có một dòng `[CẦN KIỂM]` trong bài (danh sách đủ ở Thảo luận SK-130, SK-131). Đáng đọc trước:
  - Scientist #2 *Các vì sao* (SK-130): bài 1 bơm xe đạp nóng lên khi nén khí, dung nham sáng vì nóng, **ô tô / xe tải hết nhiên liệu** (rủi ro bé nghĩ "sao cháy như xăng", mục 13c), "khí là nhiên liệu của sao nên hao dần" (đơn giản hoá); bài 4 hạt thóc trên cánh đồng (chỉ để hình dung, cánh đồng ít hạt hơn số sao); bài 6 ánh sáng sao như ảnh cũ, "trước cả khi các cụ của em ra đời" (Bê-tên-giơ), "có thể sao đã nổ"; bài 7 con bọ trước ngọn đèn (mô hình hành tinh đi ngang sao), "Many are gas giants" thay "Most"; bài 8 vũ trụ xưa "đặc" như xe buýt đông, bát canh nóng nguội dần, `fact` mới "Part of the water you drink is as old as the universe!" (đúng với phần hiđrô; người duyệt không nhận thì phải đưa lại "hydrogen").
  - Discoverer #1 *Bề mặt Trái Đất* (SK-131): bài 1 quả địa cầu như "máy bay đồ chơi của Trái Đất"; bài 3 vỏ trứng / lòng trắng / lòng đỏ như vỏ, manti, nhân; bài 4 sáp nến nóng chảy như đá nóng chảy, kem đánh răng trong tuýp như mác-ma đẩy lên; bài 5 ngăn kéo kẹt bỗng trượt như mảng trượt, bàn tay đẩy nước trong bồn tắm như đáy biển đẩy khối nước.
- Thêm 08/12 (SK-125 GĐ 2 lô 2): so sánh mới, mỗi cái một dòng `[CẦN KIỂM]` trong bài (đủ ở Thảo luận SK-133, SK-134). Đáng đọc trước:
  - Scientist #1 *Hệ Mặt Trời và trọng lực* (SK-133): bài 1 đồi tròn và bạn đi qua đồi, đồng xu quay ngang trước đèn pin, kiến trên quả bóng lớn, `fact` "khoảng một giờ đi bộ" tới đường chân trời; bài 2 đội kéo co đông người kéo mạnh hơn, cặp sách đầy nặng tay hơn, **trạm vũ trụ "như quả bóng ném thật nhanh, cứ rơi hụt mặt đất"** (giải thích vì sao phi hành gia lơ lửng); bài 3 Trái Đất đi nhanh hơn máy bay phản lực nhiều lần (~30 km mỗi giây); bài 4 Trái Đất quay như con quay nghiêng, đèn pin rọi thẳng cho vệt nhỏ sáng hơn; bài 5 quả bóng nước, hai đèn, hai bạn cùng kéo xe; bài 7 xe nhanh vượt xe chậm (đoạn ba và câu q6); bài 8 đống lửa trại. Bỏ khỏi bài (người duyệt xem có cần đưa lại): bài 2 ý "khối lượng không đổi trên Mặt Trăng" và số "sáu lần", bài 4 ví dụ "miền bắc nước Úc".
  - Discoverer #2 *Khủng long* (SK-134): thằn lằn có vảy là bò sát, voi ma mút có lông không có vảy (bài 2); "nhiều ngày hơn em đếm được" cho hàng triệu năm, xương hoá đá dùng lối thoát "không có so sánh an toàn" (bài 3); khủng long cổ dài ăn lá cao, răng khủng long bạo chúa như dao (bài 4); bụi dày như mây che Mặt Trời (bài 5).
  - Discoverer #3 *Hô hấp* (SK-134): đường tan trong trà, nến, ống hút, bọt biển, xe máy hết xăng, xe giao hàng; "mang ở sau mắt" cá; "bộ phận dưới phổi" thay chữ cơ hoành; rùa biển thở bằng phổi, nòng nọc có mang. Dòng cũ "thứ tự thở nhanh nhảy dây vs chạy thi" (bài 3) vẫn chờ.
- Thêm 08/12 lô 3 (SK-125 GĐ 2): so sánh mới, mỗi cái một dòng `[CẦN KIỂM]` trong bài (đủ ở Thảo luận SK-136, SK-137). Đáng đọc trước:
  - Scientist #3 *Trái Đất chuyển động* (SK-136): bài 1 củ hành (các lớp), sông băng và **"manti gần như rắn, bò chậm"**, nồi canh nóng (dòng đối lưu), mảng trôi chậm như móng tay mọc; bài 4 "nước làm đá manti nóng chảy" (cách nói gọn: nước hạ nhiệt độ nóng chảy), "Few happen in the middle of plates" (còn điểm nóng như Ha-oai), "phần lớn động đất" bỏ số 90 %; bài 5 thanh thước cong tích năng lượng rồi bật lại, gợn sóng ao so với sóng địa chấn; bài 6 viên gạch xếp tường cho tinh thể, `fact` đá vỏ chai "không có tinh thể nào"; bài 7 chồng sách (lớp ép lớp), đất sét ấm (đá biến chất), `fact` lớp đá Grand Canyon "cổ hơn cả khủng long".
  - Discoverer #4 *Não bộ và giác quan* (SK-137): bài 1 não như cửa tiệm mở suốt đêm; bài 3 các tin khớp nhau như mảnh ghép, thẻ lưỡi bỏ "hàng nghìn" nụ vị giác; bài 4 mắt to như cửa sổ rộng (con vật đêm), ria mèo như lông trên tay mình.
  - Discoverer #5 *Thời tiết và thiên tai* (SK-137): bài 1 thổi vào tay là một cơn gió nhỏ; bài 2 chà bóng bay vào tóc (tĩnh điện, cho sét), q4 nắng làm nóng đất ẩm cả ngày thì mây dựng cao; bài 3 hơi nước bốc từ nồi, tâm đứng yên của bánh xe quay (mắt bão), giữ các dòng cũ về bão; bài 4 sông như đường ống dài chuyển nước mưa từ xa về; bài 5 đất ngấm nước nặng như bọt biển ướt, rễ cây như tấm lưới giữ đất.
- Lựa chọn: (a) thuê một giáo viên khoa học tiểu học đọc theo danh sách gom loại; (b) Duy đọc mục "cần chuyên gia trước" (khoảng 20 dòng).
- **Khuyến nghị:** (b) ngay, (a) trước phát hành.

## Xác nhận không chặn (team đã làm theo, Duy đổi được)

### 10. Lộ trình Scientist 9 chủ đề / 65 bài
- `syllabus.md` mục 5 ghi "đề xuất, chờ Duy chốt". Duy 01/12 giao "xong hết topics và lessons ở cả 3 category", nên PM coi danh mục mục 5 (bản rà 18/11 mục 4.3) là phạm vi làm và mở SK-100. Duy muốn đổi chủ đề nào thì nói trước khi content-editor soạn chủ đề đó.

### 11. SK-086 thẻ sưu tầm và huy hiệu
- PM chốt (chế độ tự chạy) ghi ở ticket. Duy xem lại khi tiện.

### 12. Danh mục Scientist: lệch Oak và bài bị thay (SK-100, 02/12)
- ~~**Cần Duy trả lời:** chủ đề #8 *Đa dạng sự sống* bỏ hai lesson Oak bắt buộc về vi sinh vật? (a) bỏ; (b) giữ một bài; (c) giữ cả hai, #8 thành 8 bài.~~ **Đã trả lời 02/12: Duy "Giữ cả 2" → (c).** #8 thành 8 bài, Scientist 67 bài, cả app 228. Hai bài vi sinh vật viết theo G1–G5 (kiến thức tự nhiên, không bài an toàn/vệ sinh). #8 soạn theo thứ tự bình thường. Ghi ở SK-100.
- **Xác nhận không chặn:** 16 tên bài đổi theo G1–G5 (bỏ địa danh, tên người, bài dụng cụ/an toàn/lối sống). Bị thay có hai bài Duy từng nhắc ở bản rà 18/11 mục 3.3: "Kính thiên văn" và "Con người bay vào vũ trụ: Phạm Tuân, trạm vũ trụ". Muốn giữ thì nói. Danh sách đủ ở SK-100 mục "Kết quả content-editor".
- **Xác nhận không chặn:** thứ tự học Scientist đổi thành 1, 2, 3, 4, 7, 8, 5, 6, 9 (Mức đi đều, sinh sản trước phân loại và tiến hoá như Oak).

### 13. SK-125 · Giọng viết cho trẻ, sửa hàng loạt · **ĐÃ TRẢ LỜI 07/12**
- Câu hỏi (07/12): giọng viết mới ở [docs/audit/sk-125-mau-truoc-sau.md](audit/sk-125-mau-truoc-sau.md) đã đúng ý Duy chưa, trước khi sửa hàng loạt 164 bài Discoverer + Scientist (Explorer soi sau).
- **Duy trả lời 07/12, nguyên văn: "Đúng, sửa hàng loạt".**
- **(a) Giọng viết: Duy gật.** Rubric K1–K16 bản 1.1 (`docs/learning-philosophy.md` mục 6) áp cho giai đoạn 2.
- (b)–(e) Duy không nói riêng từng câu. **Team quyết theo khuyến nghị, Duy đổi được:**
  - **(b)** Bỏ "phản ứng tổng hợp hạt nhân", "sao lùn trắng" ở bài sao (tả bằng lời thường); bỏ ô "Đá Mặt Trăng" ở bài trăng, bài 7 *Hệ Mặt Trời* tự dạy "hố va chạm". Lý do: giữ thì vượt trần thuật ngữ K14.
  - **(c)** Giữ so sánh bằng đồ vật (bơm xe đạp, xe hết xăng, đèn pin) trong bài tự nhiên; mỗi so sánh có dòng `[CẦN KIỂM]` cho người chuyên môn (mục 9). Riêng "xe hết xăng" cho sao: Duy thấy không ổn thì team đổi.
  - **(d)** Thứ tự: Discoverer pilot #1–#6 song song Scientist (bắt đầu từ #2 *Các vì sao*), rồi Discoverer #7–#14, cuối cùng soi Explorer.
  - **(e)** Hạ mức dưới từ mới (core) mỗi bài: Discoverer 3–4 → **2–4**, Scientist 4–5 → **3–5** (sửa ở `content/TEMPLATE.md` SK-126, `syllabus-progression.md` mục 8 SK-127).
- Chi phí giai đoạn 2 (ước lượng ở ticket SK-125): khoảng 23 lô, 12 lượt; TTS khoảng 11.500 clip mỗi thứ tiếng (VI khoảng 22 giờ máy); khoảng 1.400 clip VI mới cần người nghe (mục 8); 80–150 hình mới; danh sách `[CẦN KIỂM]` (mục 9) dài thêm. Không tốn tiền ngoài, không đụng production.
- Tiến độ 07/12: bước 0 xong (SK-126–SK-129); lô 1 xong và đã commit: Scientist #2 *Các vì sao và vũ trụ* 8 bài (SK-130 `87c40a0`), Discoverer #1 *Bề mặt Trái Đất* 5 bài (SK-131 `100c039`) → **13/164 bài**. Duy muốn xem giọng viết trên máy thật: cài bản mới, mở Scientist #2 bài 1 và Discoverer #1 bài 3. Kế: Scientist #1, Discoverer #2 + #3.
- Tiến độ 08/12: lô 2 xong và đã commit: Scientist #1 *Hệ Mặt Trời và trọng lực* 8 bài (SK-133 `e390a26`), Discoverer #2 *Khủng long* + #3 *Hô hấp* 9 bài (SK-134 `29cedbd`) → **30/164 bài** (Scientist 16/67, Discoverer 14/97). Ba chủ đề đã sửa nằm trong bản cài (*Bề mặt Trái Đất*, *Khủng long*, *Hệ Mặt Trời và trọng lực*), mở được ngay khi cài bản mới. Ticket gốc: [SK-125](backlog/SK-125-kid-friendly-explanations-rubric.md).
- Tiến độ 08/12 lô 3: xong và đã commit: Scientist #3 *Trái Đất chuyển động* 7 bài (SK-136 `703ba65`), Discoverer #4 *Não bộ và giác quan* 4 bài + #5 *Thời tiết và thiên tai* 5 bài (SK-137 `802f204`) → **46/164 bài** (Scientist 23/67, Discoverer 23/97). Ba chủ đề này thuộc phần tải theo chủ đề (không nằm trong 4 chủ đề đóng sẵn của bản cài), nên trên máy thật chỉ mở được sau khi có R2 và upload lần đầu (mục 1c, chưa làm); test của team đã chạy chúng trên iPhone 16 simulator. Kế: Scientist #4 *Khí hậu trên Trái Đất*, Discoverer #6 *Đá và đất* (14 bài, chủ đề pilot cuối). Không có việc mới cần Duy quyết.

### SK-118: lượt simulator hỏng do thiếu RAM (tester 06/12)
- Swap dùng ~12-13 GB / 13-14 GB, free 0,8-1,0 GB; CoreSimulator chết giữa lượt test (Mach error -308). Đề nghị Duy khởi động lại máy (hoặc đóng app nặng) rồi tester chạy lại lượt iPhone 16 cho SK-118. Không chặn việc khác.

### SK-124: lượt simulator chưa chạy do thiếu RAM (tester 06/12)
- `sysctl vm.swapusage` trước lượt: used 10848 MB / total 11264 MB, **free 415 MB** (< 0,5 GB), nên tester không boot simulator, không build. SK-124 chưa commit, chưa kiểm unit/UI/dung lượng .app.
- Đề nghị Duy khởi động lại máy (hoặc đóng app nặng) rồi chạy lại lượt tester SK-124 (một lần `xcodebuild test` gồm TopicDownloaderTests, SK124DownloadUITests, OnboardingUITests, SK047FlowUITests, SK095PlantsUITests).
