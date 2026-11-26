# Tasks · việc đang dở và còn mở

Cập nhật: 26/11/2026 (commit SK-070 lô 1, mở lô 2). File này chỉ theo dõi việc **chưa xong**. Chi tiết, bằng chứng và lịch sử nằm trong từng ticket ở [backlog/](backlog/README.md). Xong việc nào thì xoá dòng đó ở đây và cập nhật trạng thái trong ticket.

Ký hiệu: **[Duy]** cần Duy quyết hoặc tự làm · **[agent]** agent làm được, chờ Duy giao · **[chặn]** chặn phát hành.

## 1. Chờ Duy review (code và nội dung đã xong)

| Ticket | Việc | Còn lại |
| --- | --- | --- |
| [SK-051](backlog/SK-051-explorer-7-plants-around-us.md) | Explorer #7 *Cây quanh em* | Bài đã soạn, tester đã rà, đã vào gói; dòng trạng thái trong ticket còn ghi `todo`. **[agent]** PM nghiệm thu và đổi trạng thái |
| [SK-053](backlog/SK-053-explorer-8-life-cycles.md) | Explorer #8 *Lớn lên* | **[Duy]** tên EN, bài mở rộng 3 và 5, `level`, hai ảnh c12 và c15 |
| [SK-057](backlog/SK-057-explorer-catalog-earth-sky.md) | Danh mục Explorer theo lộ trình 18/11 | **[agent]** đổi các chỗ ghi "khi SK-057/SK-061 xong" trong `prd.md`, `technical-plan.md`, `syllabus.md` mục 0 thành "hiện hành" sau khi Duy duyệt |
| [SK-058](backlog/SK-058-explorer-9-mountains-rivers-seas.md) | Explorer #9 *Núi, sông và biển* | **[Duy]** ảnh làng bài 3 (đề xuất vẽ giấy cắt), khung c1/c7, xác nhận bỏ tên Phong Nha |
| [SK-059](backlog/SK-059-play-shelf-zoom-drag.md) | Kệ Chơi: chạm xem to, giữ kéo vào giỏ | **[Duy]** chốt để publish canvas `Explorer-A.html`, `Discoverer-A2.html` |
| [SK-060](backlog/SK-060-ui-tests-a2-flow.md) | UI test theo luồng A2 và 9 lỗi app | **[agent]** chạy lại cả bộ UI một lần; lỗi 6 (chạm đáp án đầu không phát lời) chập chờn, chưa tái hiện |
| [SK-061](backlog/SK-061-explorer-10-sky-day-and-night.md) | Bỏ *Nước quanh em*; Explorer #10 *Bầu trời ngày và đêm* | **[Duy]** giữ hay đổi 2 bài PM thay (bài 3, bài 6). **[agent]** chơi bài 1, 4, 5, 6 trên iPhone 16; xem tab Thẻ "Thẻ bầu trời"; content-editor sửa alt B8, B10 |
| [SK-062](backlog/SK-062-discoverer-catalog-2026-11-20.md) | Danh mục Discoverer 14 / 97, cả app 40 / 317; lưu kho 9 bài và *Ăn uống lành mạnh*; 40 icon | PM nghiệm thu 22/11; Duy commit 23/11 (`2a13db4`). **[Duy]** tên EN PM đặt cho các bài (23/11: bài 7 của #7 đổi EN ở SK-065). Chưa chạy `IPadLayoutUITests` |
| [SK-063](backlog/SK-063-discoverer-pilot-generic-fixes.md) | Sửa 6 chủ đề pilot: 8 bài mới, 8 bài sửa, G1–G5; 37 bài chơi được | PM nghiệm thu 22/11; Duy commit 23/11 (`2a13db4`). Nét hình vẽ đã chốt ở SK-065. **[Duy]** file hình cũ không dùng (commit 23/11 chưa xoá; đề xuất xoá). Tester chưa rà lại lượt sửa N1–N5. Lượt sửa nhỏ (#5 bài 2, #6 bài 14) chuyển sang SK-065 |
| [SK-064](backlog/SK-064-journey-stages-even-split.md) | Chặng bản đồ chia đều, tối đa 5 chủ đề: Discoverer 3, Explorer 2, Scientist 4 | PM nghiệm thu 22/11; Duy commit 23/11 (`2a13db4`). **[Duy]** Explorer #4 hết chặng riêng (thay ý 16/11); publish canvas 4 artboard khi chốt. **[agent]** tester mở artboard so với app; chụp bản đồ Scientist |
| [SK-068](backlog/SK-068-discoverer-10-rivers-lakes-water-cycle.md) | Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*: 7 bài, bộ thẻ `rivers_lakes`; Discoverer 67 bài chơi được | PM nghiệm thu 25/11, 34/35 tiêu chí; ticket `done`. **[Duy]** commit. **[Duy]** không chặn: thác Bản Giốc (PM đề xuất không dùng); dấu Oak lesson 14 trong danh mục (PM đề xuất giữ ở `_topic.md`); chữ "precipitation" (PM đề xuất không dạy). Clip VI và `[CẦN KIỂM]` ghi ở mục 5. Mục K của dev chuyển sang SK-069 (mục 3). Lượt sửa ảnh ghi ở mục 4 |

## 2. Đang làm dở

| Ticket | Trạng thái | Còn lại |
| --- | --- | --- |
| [SK-043](backlog/SK-043-lesson-screens-picture-book.md) | in_progress | Màn Học, Chơi, Quiz hướng A Sách tranh: app đã chạy theo A2; ticket cần PM rà lại và đóng |
| [SK-044](backlog/SK-044-answer-feedback.md) | in_progress | Phản hồi đáp án theo tuổi: đã dùng ở mọi bài Explorer; PM rà tiêu chí còn lại và đóng |
| [SK-034](backlog/SK-034-journey-roadmap.md) | in_progress | Bản đồ Hành trình: app chia chặng đều (SK-064, 22/11), 40 icon; PM rà và đóng sau khi Duy duyệt SK-064 |
| [SK-070](backlog/SK-070-learn-listen-gate-and-fact.md) | in_progress · lô 0 done (commit `935e278`) · **lô 1 done 25/11** (commit 26/11) · lô 2 đang làm | Màn Học nghe hết mới sang trang và "Bé có biết?" (`fact`): Explorer #4, #1, #2 xong (92 `fact`). Lô 0 25/29 tiêu chí; 4 còn lại cần máy thật của Duy. **[agent]** lô 2 (#3, #5, #6, 16 bài; brief ở "Nghiệm thu PM lô 1" mục 7). **[Duy]** không chặn: nghe clip VI lô 0 và lô 1; chữ khung ở chế độ Tiếng Việt (A/B/C, PM đề xuất B); xem trên iPhone (bản Release lô 0 + 1); bạn đồng hành lên header; `fact` cho Discoverer |
| [SK-072](backlog/SK-072-play-tray-refuse-wrong-fade-zoom.md) | review · PM nghiệm thu 25/11, 29/33 tiêu chí · commit `1861f74`, đã cài iPhone Duy | Khay Chơi sửa nhanh: món sai không vào khay (mọi tuổi), Explorer chỉ cần đủ món đúng (`fill_no_limit`, bỏ chip), xem to chỉ mờ dần. **[Duy]** thử trên iPhone thật, tắt Reduce Motion: món sai nảy về, xem to mờ dần; VoiceOver "Chọn" trên món sai. Xem vài bài trong 19 bài mất ý chính ở Chơi (danh sách trong ticket), đọc các câu mới đánh dấu cần duyệt. Sau đó so với mẫu #1 SK-071. **[agent]** designer sửa canvas sau khi Duy thử |

## 3. Todo (đã có ticket, chưa làm)

| Ticket | Việc | Chờ |
| --- | --- | --- |
| [SK-069](backlog/SK-069-content-cli-image-warnings.md) | `content-cli`: cảnh báo `image_small`, `image_reused`, `alt_words_en`; tải bản lớn khi `crop` nhỏ (Lower Twin, StockSnap 960w). Tách từ SK-067 và SK-068 mục K, mở 25/11 | Không chặn. **[agent]** dev; nên làm trước lượt sửa ảnh #10 |
| [SK-071](backlog/SK-071-explorer-play-sort-into-groups.md) | Chơi Explorer: đổi khay "mỗi nhóm một món" (64 bài) sang xếp vào giỏ có hình `sort_into_groups`, như canvas `Explorer-Play`; mẫu Explorer #1 trước, rồi 56 bài. Mở 25/11 theo nhận xét của Duy | Duy chốt 25/11: B, bỏ bẫy, mẫu #1 trước; thẻ sai không vào giỏ, không phải bỏ thẻ ra. **[agent]** bước 1: designer, tester (vector), dev, ios-dev, content-editor (8 bài #1). **[Duy]** thử mẫu #1 rồi mới đổi 56 bài. *(25/11, SK-072)* Dạng giỏ phải lấy lại ý chính của 19 bài Explorer mà khay SK-072 làm mất: bước 1 lấy lại 2 bài, bước 2 lấy lại 17 bài (danh sách ở ticket) |
| [SK-054](backlog/SK-054-explorer-choice-voiceover-label.md) | VoiceOver thẻ lựa chọn Explorer đọc `label` nên lộ đáp án | **[Duy]** chốt phương án A/B/C |
| [SK-055](backlog/SK-055-vocab-card-crops.md) | Mục cắt khung cho thẻ từ dùng ảnh vuông | Nên làm sau SK-056 |
| [SK-056](backlog/SK-056-images-fetch-commons-small-thumb.md) | `images fetch` tải thumbnail Commons để tránh HTTP 429 | Không |
| [SK-019](backlog/SK-019-ios-golden-path-test.md) | Luồng vàng trên 5 simulator | **[Duy]** mâu thuẫn luật "1 simulator"; cần chốt lại phạm vi |
| [SK-020](backlog/SK-020-ios-device-install.md) | Lên máy thật, TestFlight | **[Duy]** Apple ID hay Developer Program, bundle id |

## 4. Chưa có ticket

- **Nhãn VoiceOver thẻ thưởng ở hồ sơ song ngữ** ghép câu VI với tên EN ("Sticker mới: Sunrise…"). Có từ trước SK-061; gộp với SK-058 n7. **[agent]** PM mở ticket cho ios-dev.
- **Chữ khung app ở chế độ chỉ Tiếng Việt** (SK-070 lô 1, 25/11): nhãn "Did you know?", câu dẫn Đúng/Sai… theo ngôn ngữ máy (quy ước từ SK-005), nên máy tiếng Anh thấy chữ khung EN cạnh chữ bài VI. **[Duy]** chọn A giữ nguyên / B chữ khung trong màn bài học theo chế độ học, như tiền lệ SK-059 / C cả app. PM đề xuất B, mở ticket ios-dev khi Duy đồng ý. Chi tiết: SK-070 "Nghiệm thu PM lô 1" mục 4.
- **Dọn "Dùng lại hình" trỏ qua hai chặng**: 18 chỗ ở *Núi, sông và biển*, 10 chỗ ở *Bầu trời ngày và đêm*. **[agent]** content-editor.
- **Bố cục chip nhóm trên kệ Chơi** (từ SK-072, 25/11, chỉ còn ở Discoverer; Explorer đã bỏ chip): chấm nhỏ hơn hoặc chip rộng hơn để tên nhóm hai dòng còn chỗ lớn lên theo Dynamic Type (SK-060). **[agent]** designer. *(25/11, SK-068)* Gộp vào đây: kệ sức chứa 4 (từ #7, có ở #10 bài 6) khi khay đúng thì nút mũi tên làm hàng khay lấn lề phải, chỉ còn khoảng 7 pt thay vì 20 pt; không bị cắt. **[agent]** ios-dev.
- **Lượt sửa ảnh Discoverer #10** (SK-068, PM chốt 25/11, Quyết định 15–16; không chặn, #10 ngoài pilot). **[agent]** designer sửa, content-editor sửa `alt` theo ảnh mới, phiên chính đóng gói lại, tester xem lại. Nên làm sau SK-069 mục 5. Làm theo thứ tự:
  1. bài 4 `q4_lower`/`q4_pools` khác nhau rõ hơn (vũng khô hẳn hơn, đất nứt hoặc lau ngả vàng);
  2. bài 5 `q3_clay` dùng ảnh sét mờ, không bóng, có mốc cỡ; không có ảnh thì vẽ giấy cắt cả bốn lựa chọn;
  3. bài 4 `explore_recall` Lower Twin: lấy bản lớn rồi xem lại khung;
  4. bài 5 `tray_seep`: cắt sát chỗ nước rỉ, hoặc dùng một khung Niagara Springs khác `q1_spring`;
  5. ảnh mây mượn của #5 `explore_cloudy` (#10 bài 6 `tray_cloud`, `vocab.condense`, `q1_clouds`) có turbine gió: làm mục riêng ở #10, cắt bỏ 15 % bên trái;
  6. bài 6 `tray_snow`: xem lại, vì trông như sương muối hơn tuyết;
  7. bài 1 `q4_plain`/`q4_mouth`: vệt loang ở cửa sông to và sáng hơn;
  8. bài 5 `q1_puddle`/`tray_puddle`: đổi sang vũng nước không có đường, không rào;
  9. bài 1 hình câu q4 (app ẩn): xuất lại theo bốn thẻ mới;
  10. ảnh I-goa-xu bài 2: cắt thêm 1–2 % mép phải.
- **Ảnh mượn có lỗi ở chủ đề gốc** (SK-068 designer, mục 7). **[agent]** designer sửa ở chủ đề gốc, ghi ticket khi làm:
  - `be-mat-trai-dat/nui-lua` `tray_red_soil`: cắt còn 499×228, *Đá và đất* dùng ở 4 chỗ;
  - `da-va-dat/da-bi-bao-mon-theo-thoi-gian` `q4` (Elwha): khung còn nhà, ruộng, cột ăng-ten;
  - `dai-duong/song-va-thuy-trieu` `tray_waterfall`: StockSnap 960w, cắt vuông còn 639 px;
  - `thoi-tiet-va-thien-tai/giong-sam-va-set` `explore_ice`: mưa đá trông như hoa trắng;
  - `da-va-dat/cac-loai-dat-o-viet-nam` `sandy_soil`: 800×460;
  - thêm `thoi-tiet-va-thien-tai/nang-mua-gio-may` `explore_cloudy`: có turbine gió.
- **Ghi công ảnh ghép CC BY** (SK-068 tester vòng 2, góp ý 1). Ảnh `composed` ghi `author: "Science Kids"`, tác giả thật nằm trong `credit.parts`. **[agent]** ios-dev kiểm màn Nguồn hình có hiện tác giả trong `parts` không. Nếu không hiện thì dev hoặc ios-dev sửa trước khi phát hành, vì giấy phép CC BY đòi ghi công tác giả.
- **Lộ trình Scientist** (bản rà 18/11 mục 4.3). **[Duy]** chốt trước khi soạn Scientist; danh mục Scientist hiện còn trùng ý Discoverer #7 (SK-065 Câu hỏi còn mở 2). Discoverer đã chốt 20/11 và 22/11 (hai dòng dưới).
- ~~**Rà Discoverer theo tiêu chí "generic về tự nhiên"**~~ **Duy chốt 20/11** ([discoverer-review-2026-11-20.md](discoverer-review-2026-11-20.md)): cả mục 6 theo đề xuất PM; lộ trình Discoverer coi như đã chốt, 14 chủ đề, 97 bài. An toàn gần nước là ô "Cùng người lớn" ở Discoverer #10 *Sông, hồ* bài 2, 4 (số mới từ 22/11). Đã có ticket: [SK-062](backlog/SK-062-discoverer-catalog-2026-11-20.md) (danh mục), [SK-063](backlog/SK-063-discoverer-pilot-generic-fixes.md) (sửa 6 chủ đề đã soạn), nay chờ Duy review (mục 1). Xoá dòng này khi Duy đọc.
- ~~**Rà Discoverer lượt 3: trùng ý, kế thừa Explorer, ví dụ chung**~~ **Duy chốt 22/11** ([discoverer-review-2026-11-20.md](discoverer-review-2026-11-20.md) mục 8, cả 8.1–8.6): đổi góc 5 bài trùng Explorer, đổi chỗ #9 và #10 (#9 *Nước đổi dạng*, #10 *Sông, hồ*), thêm tiêu chí G5 (ví dụ chung của thế giới), "Nổi hay chìm" không thành bài, chỉ còn ý băng nổi ở #9 bài 7. Vẫn 97 bài. PM đã sửa [SK-062](backlog/SK-062-discoverer-catalog-2026-11-20.md), [SK-063](backlog/SK-063-discoverer-pilot-generic-fixes.md), `syllabus.md`. Xoá dòng này khi Duy đọc.

## 5. Chờ Duy hoặc chuyên môn trước khi phát hành

- **[chặn] [CẦN KIỂM]:** mọi chủ đề Explorer và Discoverer đã soạn đều có dòng `[CẦN KIỂM]` cần người chuyên môn đọc. Ví dụ: *Bầu trời* 50 dòng, *Núi, sông và biển* 51 dòng. SK-070 lô 0 thêm 32 dòng `fact` và nguồn thẻ hươu cao cổ ở Explorer #4; tester vòng 2 đã mở 40 link và tìm được câu đỡ cho mọi câu (6 câu ghi "đỡ một phần"), còn chờ người chuyên môn. SK-070 lô 1 (25/11) thêm 62 dòng ở Explorer #1, #2 (60 `fact`, câu ví dụ `gibbon`, giải thích q4 Nam Cực). Tester đã mở 88 link; nguồn đã thay cho hai câu thỏ, nhím biển. Vài dòng ghi "đỡ một phần" (cua, vịt, cá heo con, xương rồng, trứng ếch). Chuyên môn nên xem: "Most fish have no eyelids", "A bat flies with its hands!", "Earthworms … feel light", "Leaves turn to face the light", "Ferns are older than the dinosaurs". SK-063 thêm dòng mới ở 8 bài mới và các ví dụ G5 (tester đã đối chiếu nguồn mở cho #6 bài 13–14).
- **[chặn] Nghe clip VI:** chưa ai nghe các clip của SK-048, SK-049, SK-050, SK-053, SK-058, SK-061, SK-063 (8 bài mới, các dòng sửa; tên riêng mới "Bra-xin", "Na Uy", "Hy Lạp", "sông Nin", "Ai Cập", "Vê-nê-xu-ê-la"), SK-065 (8 bài #7; tên hành tinh, "Diêm Vương", "Na-mi-bi-a", "Sao Mai", "Sao Hôm", "bán nguyệt", "nhật thực", "nguyệt thực"), SK-066 (8 bài #8; tester đã lọc 62 clip máy nghe sai từ khoá: "thềm", "san hô", "sóng", "rạn", "pô-líp", "cá rìu", "Dumbo"…), SK-067 (7 bài #9; 30 clip: "sương" → "xương", "đọng" → "động", "cuội", "dung nham"…), SK-068 (7 bài #10; 58 clip, danh sách ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk068-t2/nghe-thu/00-danh-sach.txt`: "Crây-tơ", "khoét", "giếng", "sỏi cuội", "chuồn chuồn", "khe nứt" → "khe nước", clip "mây" có thể câm; cộng các clip sinh lại 25/11: "Mạch nước sườn đồi", ví dụ từ `spring`, `hint` q3 bài 5), SK-070 lô 0 (Explorer #4, 15 clip ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-nghe-vi/`, có `README.txt`: "còng", "nước triều" bài 4, "hươu" ở `fact` ô Giraffe và thẻ hươu cao cổ, "vượn" bài 3, "đôi tai" bài 1, "bướu lạc đà" bài 7, "hải cẩu" bài 2). SK-070 lô 1 (Explorer #1, #2): 22 clip ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk070-l1-nghe-vi/` (có `README.txt`; đã cắt lại theo 5 câu VI đổi ở lượt sửa tester). Chữ đáng nghe: "voọc" (14 clip), "lớp vảy", "nhím biển", "tuần lộc", "gà con".
- **SK-065 (Discoverer #7 *Hệ Mặt Trời*) đã commit 23/11 (`edcae64`)**, ticket `done`; Discoverer 45 bài chơi được. Còn lại: hai dòng `[chặn]` ngay dưới (chuyên môn, clip VI ở dòng trên); mở #5 bài 2 màn Học xem ảnh mây mới trên máy (phần tiêu chí chưa tick); ảnh lệch brief PM đã nhận (ticket "Còn mở cho Duy" câu 4). Dọn nhỏ (`_topic.md`, `tray_lantern`, `alt` `q1_tall`) và lượt `chk.py`, `ban.py` của tester chuyển sang [SK-066](backlog/SK-066-discoverer-8-oceans.md) mục F, J.
- **SK-066 (Discoverer #8 *Đại dương*) và SK-067 (Discoverer #9 *Nước đổi dạng*) đã commit 24/11 (`cceed3a`)**, hai ticket `done`; Discoverer 60 bài chơi được. Còn lại: clip VI (dòng "Nghe clip VI" ở trên), `[CẦN KIỂM]` của #8, #9 (hai dòng `[chặn]` dưới). **[Duy]** SK-066: ảnh PM đã nhận (hai ô phát sáng giống nhau, ảnh sứa 227 px, vết xước thẻ Dumbo). **[Duy]** SK-067: tách #9 thêm bài theo Oak không (PM đề xuất giữ 7 bài), giữ hai mốc độ C và câu cầu nối băng tan không. Tiêu chí ghi công Hubble của SK-066 đã đóng 24/11 (kiểm bằng manifest và code màn Nguồn hình). Cảnh báo `image_small`, `image_reused` và ảnh StockSnap 960 px của SK-067 mục K chuyển sang [SK-068](backlog/SK-068-discoverer-10-rivers-lakes-water-cycle.md) mục K. SK-068 cũng chưa làm, nên 25/11 tách thành [SK-069](backlog/SK-069-content-cli-image-warnings.md).
- **[chặn] [CẦN KIỂM] của #7** (SK-065): 100 chỗ; tester đã đối chiếu NASA Science phần lớn số liệu. Chưa đối chiếu: Hoba, Meteor Crater, Halley, ISO 12312-2, cận nhật đầu tháng Một, cách dùng chữ "thiên thạch", nguồn cho các quan niệm sai bài 1–4.
- **[chặn] [CẦN KIỂM] của #8** (SK-066): 82 dòng; tester vòng 3 đối chiếu NOAA, USGS: 36 khớp, 19 khớp một phần, 4 lệch (đã sửa dòng `>`), 19 chưa đối chiếu (nặng nhất `02-vi-sao-nuoc-bien-man.md:685`, trích USGS lớp muối).
- **[chặn] [CẦN KIỂM] của #9** (SK-067): 33 dòng; tester vòng 1 đối chiếu NOAA, NSIDC, NASA, NWS: 8 khớp, 6 khớp một phần, 0 lệch, 19 chưa đối chiếu (usgs.gov chặn `curl`).
- **SK-068 (Discoverer #10 *Sông, hồ và vòng tuần hoàn nước*)**: PM nghiệm thu 25/11, ticket `done`, chờ Duy commit. Discoverer có 67 bài chơi được. Còn lại: clip VI (dòng "Nghe clip VI" ở trên), `[CẦN KIỂM]` của #10 (dòng `[chặn]` ngay dưới), ba câu của Duy ở mục 1. Lượt sửa ảnh #10 ở mục 4. SK-069 ở mục 3.
- **[chặn] [CẦN KIỂM] của #10** (SK-068): 56 dòng. Tester vòng 1 đối chiếu USGS (bản lưu), NPS, UNESCO, EPA, NOAA: 14 khớp, 5 khớp một phần, 3 lệch (đã sửa dòng `>`), 34 chưa đối chiếu. Chưa đối chiếu có Đray Nur, Biển Hồ, Tràm Chim, Ni-a-ga-ra, mưa đá, nguồn của 7 quan niệm sai.
- ~~**[Duy] Nét hình vẽ** (SK-063)~~ **Đã chốt ở [SK-065](backlog/SK-065-discoverer-7-solar-system.md) (PM, chế độ auto, 23/11):** hình vẽ mới từ Discoverer #7 là giấy cắt style E, không mũi tên; hình vẽ cũ của #1–#6 giữ nguyên nét (14 hình giấy cắt #5 giữ, nét cũ #1 bài 5 và #6 giữ). #7 đã vẽ xong 31 hình theo luật này. #8 (SK-066) theo cùng luật; Duy muốn đổi thì nói trước khi designer vẽ #8.
- **[Duy] File hình cũ không dùng** (SK-063): 8 file `mua-mua-bao.*` của #5 và nhóm file `b01-…`, `b08-…`, `b13-…` của #6. Commit 23/11 (`2a13db4`) chưa xoá; PM vẫn đề xuất xoá ở lần commit sau.
- **[Duy] Bản đồ `explore_vietnam`** (#1 bài 2): trống từ SK-033, chờ cách dùng bản đồ nhà nước.
- **[Duy] Explorer #4 hết chặng riêng** (SK-064 Quyết định 6): PM đề xuất giữ một luật cho cả ba nhóm.
- **[Duy] Kiểm trên máy thật:** VoiceOver, iPad, iPhone SE. *(25/11, SK-070)* Thêm: màn Học có VoiceOver thì nút → mở ngay; trang *Hải mã* (*Bắc Cực* trang 4) trên iPad; bật Giảm chuyển động rồi chạm nút → đang khoá: không lắc (làm cùng lượt Giảm chuyển động của SK-072). Phần xuống nền đã đạt trên simulator ở lượt chạy thử lô 1 (25/11). *(25/11, SK-072)* Thêm: khay Chơi trên iPad (Explorer không chip, món sai nảy về); VoiceOver action "Chọn" trên món sai.
- **[Duy] Openverse:** 4 cảnh báo tác giả.
- **[Duy] Mục ảnh nhỏ không chặn** của SK-061 (C1 trăng nền đen, C2, C3, B11, B13–B22): PM đề xuất chấp nhận cả nhóm.
