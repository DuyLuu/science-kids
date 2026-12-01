# Danh sách bài có ảnh (màn Chủ đề) và icon Đúng/Sai phẳng · spec cho ios-dev

Designer · 30/11/2026 · Nguồn: góp ý của Duy sau khi xem bản cài trên iPhone 13 Pro Max (30/11): "icon Đúng/Sai quá xấu, làm đơn giản thôi"; "danh sách bài chưa đẹp, mỗi bài nên có hình". Thay cho `OpenLessonRow` / `ComingSoonLessonRow` trong `apps/ios/ScienceKids/Topic/TopicScreen.swift` và asset `ArtExplorerThumbUp` / `ArtExplorerThumbDown`.

**Trạng thái:** đề xuất, chờ Duy chọn A hay B. Canvas chưa publish.

---

## Phần 1 · Icon Đúng/Sai phẳng một màu

| File | Vai trò |
| --- | --- |
| `design/play-ui/export/tf-thumbs/thumb-up.svg`, `thumb-down.svg` | Nguồn, 120×120, có chú thích toạ độ |
| `design/play-ui/export/tf-thumbs/build.mjs` | Sinh hai thư mục imageset (bỏ chú thích, ghi `fill` thẳng lên từng mảnh) |
| `design/play-ui/export/tf-thumbs/ArtExplorerThumbUp.imageset/`, `ArtExplorerThumbDown.imageset/` | **Chép nguyên hai thư mục này** đè lên `apps/ios/ScienceKids/Resources/Assets.xcassets/Art/` |
| `design/play-ui/export/tf-thumbs/preview-flat.png` | Ảnh xem trước ở 120 và 24 pt |
| canvas `Explorer-QuizTF.dc.html`, `Explorer-QuizTF-Icons.dc.html` | Đã thay symbol `ic-up`, `ic-down` |

Hình: đĩa tròn r 54 tâm (60, 61) màu **lá tre `#3F7A33`** (Đúng) / **đỏ son `#A93A27`** (Sai), trên đó một glyph bàn tay **một màu giấy sáng `#FBF6EA`**: cổ tay áo (10×36, bo 3,5), nắm tay (40×40, bo 11), ngón cái (14×31, bo 7, lộ 23 trên nắm tay), ba khe cắt màu đĩa (15×3,2) chia bốn ngón; cụm glyph x 33–87, y 30–93 (bản 3, Duy 30/11 "ngón cái vẫn hơi to"). Bóng: một lớp mực bóng `#5B3B17` α 0,22 lệch y +2 dưới glyph. Không viền, không màu da, không đốt ngón. Ngón cái xuống là ngón cái lên xoay 180° quanh tâm đĩa (toạ độ tính sẵn trong file, không dùng `transform`); bóng vẫn rơi xuống.

Kích thước asset không đổi (120×120, vector, `preserves-vector-representation`), nên `ExplorerQuestionStep`, `DiscovererQuestionStep`, `RecapStep` không phải sửa code. Vẫn giữ `.paperDropShadow(Tokens.Shadow.paper1)` cho bóng ngoài của đĩa.

Kiểm:
- Tương phản glyph: giấy sáng trên lá tre 4,82:1, trên đỏ son 5,86:1.
- Ngón cái của bản "Sai" nằm ở x 55–69 (trong hộp 120), ngoài góc bàn tay gợi ý `.fitted` (x ≥ 74, y ≥ 64), nên bàn tay gợi ý không che ngón cái khi đáp án đúng là "Sai".
- Đọc được ở 24 pt (xem `preview-flat.png`).

Lưu ý: trước đây thẻ chọn cố ý **không** dùng lá tre (để khỏi lẫn với dấu kết quả). Duy yêu cầu nền xanh "đúng" nên đĩa Đúng giờ là lá tre; dấu kết quả vẫn là triện vuông lá tre có dấu tích ở góc thẻ, khác hình. Nếu Duy thấy ô đúng sau khi chấm "quá xanh", phương án lùi là đĩa gỉ đồng `#3B6E6A` (đổi một màu trong hai file nguồn, chạy lại `build.mjs`).

Chữ ĐÚNG / SAI dưới icon ở Discoverer (`trueFalseWord`) không thuộc asset; giữ hay bỏ là việc khác, chưa đổi.

---

## Phần 2 · Danh sách bài có ảnh

### 2.1 Artboard

| File (design/play-ui/project) | Khung | Nội dung |
| --- | --- | --- |
| `Topic-Lessons-A.dc.html` | 390×844 | **A (đề xuất)** · Album: bài xong và bài chưa học là dòng ảnh nằm thẳng trên nền điệp, chỉ bài kế là mảnh giấy nổi. Tweak: `state`, `lang`, `age` (Discoverer / Explorer) |
| `Topic-Lessons-B.dc.html` | 390×844 | B (biến thể) · Sách tranh hai cột, mỗi bài một thẻ ảnh. Tweak: `state`, `lang` |
| `Topic-Lessons-A-iPad.dc.html` | 834×1194 | A trong khung giấy 600 (regular) |

Tweak `state`: "mới vào chủ đề", "giữa chủ đề" (mặc định: bài 1–2 xong, bài 3 đang học), "có bài chưa soạn" (bài 7–8), "xong cả chủ đề". Ảnh trên canvas là ảnh thật trong gói (`content/.build/pack`), chọn đúng theo luật mục 2.4, thu nhỏ 168 px nhúng base64.

Phần đầu màn (header, mẩu câu hỏi, đĩa chủ đề, ô tiến độ, chip Từ vựng) giữ như app hiện nay; đĩa đại dương trên canvas chỉ là hình giữ chỗ cho `TopicPlate`.

### 2.2 Phương án A · số đo (pt)

Ba loại dòng, theo `JourneyLessonState` và `isNext`:

**Dòng ảnh** (bài xong, bài chưa học, bài đang học dở nhưng không phải bài kế). Không có nền giấy, không bóng thẻ; cả dòng là một `Button` (`.paperPress`).

| | Discoverer | Explorer | iPad (regular) |
| --- | --- | --- | --- |
| Chiều cao tối thiểu dòng (vùng chạm) | 80 | 88 | 96 |
| Padding dòng | top 6, bottom 6, trailing 6, leading 0 | như trên | như trên |
| Ảnh thu nhỏ | 68×68 | 76×76 | 84×84 |
| Bo góc ảnh | 8 | 12 | 10 |
| Bóng ảnh | `Shadow.paper1` | `paper1` | `paper1` |
| Khoảng ảnh → chữ | 14 | 16 | 18 |
| Tên bài | Be Vietnam Pro 16/700, tối đa 3 dòng | 17/700 | 18/700 |
| Dòng phụ | `caption` 13/600 | 14/600 | 14/600 |
| Khoảng giữa các dòng | 2 | 4 | 4 |

- Ảnh: `scaledToFill` cắt giữa trong khung vuông (ảnh gói chủ yếu 1024×1024, một số 960×640).
- Bài **đã xong**: triện lá tre có dấu tích (`DoneSeal`, 24 / 28 / 28) đè góc dưới phải ảnh, lệch (+7, +6), xoay `tiltStamp`. Dòng phụ: "Bài 2 · Đã xong" màu `textSecondary` rồi `LessonStars` (14 pt, cách 6). Chữ "Đã xong" **không** dùng lá tre vì lá tre trên nền điệp chỉ 4,19:1; màu đã nằm ở triện.
- Bài **chưa học**: dòng phụ "Bài 4 · ~8 phút", `textSecondary` (7,76:1 trên điệp).
- Bài **đang học dở mà không phải bài kế**: dòng phụ "Bài 5 · Đang học", `textAccent` (đỏ son 5,1:1 trên điệp).
- Không có nút play ở các dòng này.

**Thẻ bài kế** (`isNext`, bài viết sẵn đầu tiên chưa xong; đang học dở thì nó chính là bài này). Mảnh giấy nổi duy nhất của danh sách.

| | Discoverer | Explorer | iPad |
| --- | --- | --- | --- |
| Chiều cao tối thiểu | 104 | 116 | 132 |
| Nền, bóng | `surfacePaper`, `Shadow.offsetAccent` (vàng hoè lệch 5, 6) | như trên | như trên |
| Bo góc thẻ | `ageGroup.radius` (10) | 20 | 10 |
| Padding | 10 | 10 | 10 |
| Lề ngoài | top 4, bottom 10, trailing 6 (chỗ cho bóng lệch) | như trên | như trên |
| Ảnh | 84×84, bo 8 | 96×96, bo 12 | 112×112, bo 10 |
| Nhãn trạng thái | `PaperTag(.cut)` đỏ son, Phudu 14/700 in hoa, giãn 0,06 em, xoay −2°: "HỌC TIẾP" hoặc "ĐANG HỌC" ("UP NEXT", "LEARNING NOW") | như trên | như trên |
| Tên bài | 17/700 | 18/700 | 20/700 |
| Dòng phụ | "Bài 3 · ~8 phút", `caption`, `textSecondary` | 14/600 | 14/600 |
| Khoảng trong cột chữ | 4 | 4 | 4 |
| Nút play | `PaperPlayDisc` 48 (hiện `playDiscSmall` 52 → đổi 48), trang trí, cả thẻ là vùng bấm | 56 | 56 |
| Chuyển động | `Motion.Preset.nudge` trên nút play: chuyển động lặp duy nhất của màn | | |

**Dòng bài chưa soạn** (`ComingSoonLessonRow`): như dòng ảnh nhưng ô ảnh là ô vuông `surfaceInactive` (giấy lõm) + `Shadow.sunken`, số bài Phudu 24/900 `textSecondary` ở giữa; tên bài 15/700 `textSecondary`; dòng phụ "Chưa có nội dung" `captionS`. Vẫn là `Button`, chạm thì hiện ghi chú như hiện nay.

**Bài viết sẵn nhưng không có ảnh** (luật mục 2.4 trả `nil`): ô ảnh là ô vuông `surfaceInactive` có số bài Phudu 24/900 màu `textAccent`; phần còn lại như dòng ảnh / thẻ bài kế.

**Bài kế nằm dưới màn hình đầu** (vd bài 7 trong chủ đề 14 bài): khi mở màn, cuộn để thẻ bài kế nằm trong khung nhìn (`ScrollViewReader.scrollTo(next, anchor: .center)`), chỉ khi nó không thấy được; không animate khi bật Giảm chuyển động.

**Chuyển động**: mỗi dòng `.reveal(order: 3 + index)` như hiện nay; tổng thời gian lượt hiện nên dừng ở ~0,5 s (delay tối đa ~330 ms, các dòng sau chỉ hiện không trễ thêm). Giảm chuyển động: tắt reveal và nudge như mọi màn.

**Accessibility**: mỗi dòng một phần tử, nhãn giữ chuỗi hiện có (`topic.lesson.done_a11y`, `next_a11y`, `open_a11y`, `ready_a11y`, `soon_a11y`); ảnh `accessibilityHidden(true)` (tên bài đã nói nội dung). Identifier giữ `topic.lesson.<n>` / `topic.lesson.soon.<n>`.

### 2.3 Chuỗi cần thêm (Localizable)

| Khoá đề xuất | vi | en |
| --- | --- | --- |
| `topic.lesson.number_min %lld %lld` | Bài %1$lld · ~%2$lld phút | Lesson %1$lld · ~%2$lld min |
| `topic.lesson.number_done %lld` | Bài %lld · Đã xong | Lesson %lld · Done |
| `topic.lesson.number_going %lld` | Bài %lld · Đang học | Lesson %lld · Learning now |
| `topic.lesson.tag_next` | Học tiếp | Up next |
| `topic.lesson.tag_going` | Đang học | Learning now |

Chữ trẻ đọc: nhờ content-editor duyệt lại nếu cần ("Học tiếp" và "Đang học" đã có trong app).

### 2.4 Luật chọn ảnh thu nhỏ (không sửa nội dung)

1. Duyệt `lesson.learn[]` theo thứ tự. Trong mỗi khối, lấy `groups[i].image.asset` theo thứ tự nhóm, rồi tới mọi `image.asset` khác trong khối (chỉ asset ảnh, bỏ `audio`).
2. Chọn ảnh **đầu tiên chưa bài nào đứng trước trong cùng chủ đề dùng làm ảnh thu nhỏ** (tránh hai bài cạnh nhau cùng ảnh). Nếu mọi ảnh đều đã dùng thì lấy ảnh đầu tiên.
3. Không có ảnh nào: `nil` → ô giấy lõm có số (mục 2.2).
4. Ưu tiên một khoá tuỳ chọn `cover_image` của bài nếu sau này có (xem 2.5); có thì dùng thẳng, bỏ qua 1–3.

Kết quả trên gói hiện tại (`content/.build/pack`, manifest 29/11, kiểm bằng `design/play-ui/export/topic-thumbs/check-coverage.py`):

- **Explorer: 64/64 bài có ảnh (100 %).**
- **Discoverer: 76/78 bài (97 %).** Thiếu: *Ăn uống lành mạnh* bài 1 "Thức ăn cho ta những gì?" và bài 2 "Mâm cơm cân bằng": markdown chỉ có `image.brief` / `image.alt`, chưa có ảnh nào (chủ đề này đã lưu kho ở SK-062, nên trên danh mục đang chạy là 100 %).
- Bước 2 (tránh trùng) đổi ảnh ở 5 bài: Gọi tên động vật bài 6, Nơi sống trên Trái Đất bài 8, Thời tiết và các mùa bài 6, Não bộ bài 4, Hệ Mặt Trời bài 6.

Chất lượng (designer xem tay cả 140 ảnh): ảnh hợp tên bài ở đa số. Lệch rõ ở 2 bài, đáng sửa bằng `cover_image`:
- *Gọi tên và nhóm động vật* bài 7 "Côn trùng và con vật nhiều chân" → bộ xương khủng long (nhóm "Xương sống").
- *Đại dương* bài 8 "Sinh vật phù du" → con châu chấu (nhóm "Chuỗi thức ăn").

Hơi lệch, có thể để: *Sinh vật sống ở đâu* bài 7 "Con vật nhỏ cần gì" → rác nhựa; *Cơ thể của em* bài 1 "Con người cũng là động vật" → con trâu; *Đại dương* bài 2 "Vì sao nước biển mặn?" → ảnh ghép hai khung.

### 2.5 Đề xuất cho content-editor / dev (không chặn việc làm)

- Thêm khoá frontmatter tuỳ chọn `cover_image: <key ảnh đã có trong bài>` (không phải ảnh mới); `content-cli` kiểm khoá trỏ tới một ảnh có trong bài, build ra `lesson.cover_image.asset`. App ưu tiên khoá này (luật bước 4).
- Đặt `cover_image` cho hai bài lệch rõ ở trên.
- Ghi nhận khi kiểm gói: một số chủ đề Discoverer có hai bài trùng `order` (Hô hấp bài 4, Não bộ bài 4, Thời tiết và thiên tai bài 2 và 5, Đá và đất bài 4, 6, 9, 10). Không ảnh hưởng luật ảnh nhưng ảnh hưởng thứ tự danh sách và số "Bài n"; nhờ content-editor / dev xem.

### 2.6 Phương án B · số đo (biến thể)

Lưới 2 cột (iPad 3 cột), khoảng 12, lề phải 6 cho bóng lệch. Mỗi bài một thẻ `surfacePaper` bo 10, `Shadow.paper2`, padding 6/6/10/6; ảnh rộng hết thẻ cao 104, bo 6; tên bài 15/700 tối đa 2 dòng; dòng phụ 12/600. Bài xong: triện lá tre 28 ở góc trên phải thẻ (−6, −8). Bài kế: cùng cỡ thẻ (không chiếm cả hàng, để thứ tự lưới không vỡ), bóng `offsetAccent`, nhãn cắt "HỌC TIẾP" đè góc trên trái ảnh, nút play 44 đè góc dưới phải ảnh. Bài chưa soạn: thẻ `surfaceInactive` + `sunken`, ô ảnh chỉ có số.

B đẹp hơn khi chủ đề ngắn (4–8 bài) và ảnh nổi bật hơn, nhưng tên bài dài bị cắt 2 dòng, chủ đề 14–15 bài thành 8 hàng thẻ, và bài kế khó nổi bật bằng A. Designer đề xuất A.
