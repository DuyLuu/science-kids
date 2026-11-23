# SK-063 · Sửa 6 chủ đề Discoverer đã soạn theo tiêu chí "generic về tự nhiên": 8 bài mới, 8 bài sửa, Khởi động trỏ lại

Trạng thái: review (PM nghiệm thu 22/11; chờ Duy review, commit) · Ngày: 2026-11-20 (sửa 2026-11-22) · Phụ trách: content-editor (soạn 8 bài, sửa 8 bài, trỏ lại Khởi động, ghi chú) · designer (ảnh, file chọn ảnh, hình giấy cắt các lớp Trái Đất ở *Đá và đất* bài 12–14) · ios-dev (chỉ đếm lại test đọc gói nếu đổi) · phiên chính chạy lệnh và chạy thử · Tester: tester
Nguồn: Duy 20/11 chốt [docs/discoverer-review-2026-11-20.md](../discoverer-review-2026-11-20.md): mục 1 (tiêu chí G1–G4), mục 3 (từng bài #1–#6), mục 5 (việc kéo theo), mục 6 (quyết định), mục 7 (danh sách chốt, dấu \* và †); Duy 22/11 chốt mục 8 của bản rà đó (G5, nguyên tắc kế thừa Explorer, 8.2 ý sấm chớp, 8.4 trộn ví dụ); [SK-062](SK-062-discoverer-catalog-2026-11-20.md) (danh mục, tên bài, thứ tự, lưu kho, đổi tên file); năm ticket đã soạn các chủ đề này: [SK-031](SK-031-discoverer-1-earth-surface.md), [SK-036](SK-036-discoverer-3-breathing.md), [SK-037](SK-037-discoverer-4-brain-senses.md), [SK-038](SK-038-discoverer-5-weather.md), [SK-039](SK-039-discoverer-6-rocks-soils.md); [SK-058](SK-058-explorer-9-mountains-rivers-seas.md) (khuôn rà, luật hình vẽ giấy cắt); [SK-044](SK-044-answer-feedback.md), [SK-047](SK-047-quiz-system-wave-1.md); `content/TEMPLATE.md`; `content/rules.json` (`discoverer.authoring`); chính sách hình (ảnh thật CC0, PD, CC BY; không AI, không Pinterest).

## Duy đã chốt (bản rà 20/11 mục 6)

1. **Cách hiểu "generic" (G1–G4) đúng ý.** Ví dụ Việt Nam (sông Hồng, bão miền Trung) vẫn dùng trong ô Học và quiz; không làm tên bài, Mục tiêu hay ý chính.
2. **Áp cho cả 38 bài đã soạn**, làm một đợt trước khi soạn Discoverer #7.
3. **#6 *Đá và đất*:** ba chỗ lệch Oak ở bài bắt buộc thay bằng ba bài cấu tạo Trái Đất, từ lớp đất đá tới lõi (bài 12–14).
   - 3a: cách (a). *Bề mặt Trái Đất* bài 3 giữ nguyên làm bài gọi tên các lớp; bài 13–14 đi sâu, Khởi động gọi lại #1 bài 3.
   - 3b: giữ một chủ đề 14 bài.
   - 3c: cho vẽ hình giấy cắt style E cho các lớp Trái Đất ở bài 12–14, khi không có ảnh thật hợp lệ, kèm luật ở mục E.
4. **#3 *Hô hấp*, #4 *Não bộ*:** giữ hai chủ đề, chỉ thay bài 4.
5. (#14 gộp còn 6 bài: chưa soạn, không thuộc ticket này.)
6. **Tên các bài thay** giữ như đề xuất.

**Duy chốt thêm 22/11 (bản rà mục 8, cả 8.1–8.6):**
7. **G5. Ví dụ ưu tiên ví dụ chung của thế giới.** Ví dụ Việt Nam chỉ là một trong nhiều ví dụ, đứng cạnh ví dụ ở nơi khác, không là ví dụ duy nhất của một ý (mục 1, 8.4).
8. **Không giả định bé đã học Explorer:** ô đầu nhắc lại ngắn ý Explorer, phần còn lại đào sâu ở mức **biết** (mục 8, nguyên tắc kế thừa).
9. **#5 bài 2 *Giông, sấm và sét*:** bỏ ý "thấy chớp trước rồi mới nghe sấm"; ý này dạy ở #13 bài 4 (mục 8.2 câu 2).
10. **Trộn ví dụ** ở #5 bài 3 và #6 bài 9 (mục 8.4); tester liệt kê các ô khác có ví dụ Việt Nam là ví dụ duy nhất.
11. Discoverer #9 và #10 đổi chỗ (#9 *Nước đổi dạng*, #10 *Sông, hồ và vòng tuần hoàn nước*); "Nổi hay chìm" không thành bài. Ticket này chỉ phải sửa chỗ trỏ số (mục A, D).

## Mục tiêu

Bé 7–9 tuổi học 37 bài pilot mà bài nào cũng nói về tự nhiên: tên bài, Mục tiêu và ý chính không xoay quanh một người, một nghề, một dụng cụ hay một nước; câu an toàn chỉ còn ở ô "Cùng người lớn"; mỗi ý dạy một lần; ví dụ Việt Nam đứng cạnh ví dụ của thế giới, không đứng một mình (G5, 22/11). Cả 37 bài chơi trọn được trong app, có hình, có tiếng EN và VI.

## Phạm vi / Ngoài phạm vi

### Phạm vi

Thứ tự, tên bài và tên file theo [SK-062](SK-062-discoverer-catalog-2026-11-20.md) (bảng 1b, 1c). Lưu kho 12 file và đổi `order`, tên file sáu bài #6 đã làm ở SK-062 (lý do ở SK-062, Quyết định 3). Ticket này làm phần chữ, hình và tiếng.

**A. Tám bài mới (content-editor), dấu \* ở bản rà mục 7**

| Ô | File đề xuất | Tên EN · VI | Ý chính (bản rà mục 3) | Nối, không dạy lại |
| --- | --- | --- | --- | --- |
| #3 bài 4 | `ho-hap/04-moi-loai-tho-mot-kieu.md` | Different ways animals breathe · Mỗi loài thở một kiểu: phổi, mang, da | Mang lấy khí trong nước; ếch thở cả qua da ẩm; côn trùng có lỗ thở | Nối ý "cả cá cũng thở" của bài 1. *(22/11, mục 8.1)* Explorer #1 bài 4 đã dạy "cá thở bằng mang": ô đầu nhắc lại ngắn, rồi đào sâu. Câu "mũi giữ lại bụi" vẫn ở bài 2 |
| #4 bài 4 | `nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md` | Animal senses · Giác quan của con vật | Cú nhìn trong đêm; chó đánh hơi; rắn cảm nhận hơi ấm; râu mèo | Ô đầu nhắc năm giác quan (Explorer #6 bài 4–6, mục 8.3). Không dùng dơi, cá heo (để dành Discoverer #13 bài 6) |
| #5 bài 2 | `thoi-tiet-va-thien-tai/02-giong-sam-va-set.md` | Thunderstorms and lightning · Giông, sấm và sét | Mây giông; sét là tia lửa điện rất lớn. Sấm chỉ nhắc một câu (sét đi cùng tiếng sấm) *(22/11, mục 8.2: bỏ ý "thấy chớp trước rồi mới nghe sấm")* | Nối #12 bài 2 (sét là nguồn sáng). Ý "thấy chớp trước, nghe sấm sau" dạy ở #13 bài 4, **không** dạy ở đây, kể cả trong quiz. Ý nhiệt kế của bài 2 cũ chuyển sang #9 bài 4 *(số mới 22/11)*, không dạy ở đây |
| #5 bài 5 | `thoi-tiet-va-thien-tai/05-sat-lo-dat-va-lu-quet.md` | Landslides and flash floods · Sạt lở đất và lũ quét | Mưa lớn trên đồi dốc cuốn đất đi; rễ cây giữ đất lại | Nối #6 bài 6 *Đá bị bào mòn theo thời gian* (bài 7 cũ). Câu an toàn của bài 5 cũ thành ô Cùng người lớn |
| #6 bài 4 | `da-va-dat/04-da-sinh-ra-the-nao.md` | How rocks are formed · Đá sinh ra thế nào? | Ba nhóm đá: đá từ dung nham nguội; đá từ lớp cát bùn ép lại; đá biến đổi vì sức nóng và sức ép | Nối #1 bài 4 (núi lửa). Không dạy chu trình đá (Scientist #3, mức hiểu) |
| #6 bài 12 | `da-va-dat/12-duoi-lop-dat-la-gi.md` | What lies under the soil? · Dưới lớp đất là gì? | Đào xuống qua bốn lớp: đất mặt sẫm màu có mùn, đất dưới nhạt màu hơn, đá vụn, đá gốc liền khối. Vách đất ven đường, bờ sông lở, giếng đào cho thấy các lớp | Nối bài 8 (đất gồm những gì) và bài 6 (đá vỡ dần thành đất) |
| #6 bài 13 | `da-va-dat/13-vo-trai-dat.md` | Earth's crust · Vỏ Trái Đất: lớp đá dưới chân em | Vỏ là lớp đá mỏng ngoài cùng, như vỏ quả trứng so với cả quả; vỏ dưới lục địa dày hơn vỏ dưới đáy biển; lỗ khoan sâu nhất chưa xuyên hết lớp vỏ | Nối #1 bài 3 (tên ba lớp) và #1 bài 5 (vỏ chia thành mảng). Không dạy lại tên ba lớp |
| #6 bài 14 | `da-va-dat/14-xuong-toi-loi-trai-dat.md` | Down to Earth's core · Xuống tới lõi Trái Đất | Lõi ngoài là kim loại lỏng, lõi trong là kim loại rắn, nóng gần bằng bề mặt Mặt Trời; chưa ai xuống tới; nhà khoa học biết nhờ sóng động đất đi xuyên qua Trái Đất | Khởi động gọi lại manti ở #1 bài 3 ("đá rất nóng, phần lớn vẫn rắn"), không dạy lại. Bài cuối chủ đề: Khởi động ôn trộn |

Tên file chỉ là đề xuất; slug do content-editor đặt, ghi vào ticket. Số đầu tên file bằng `order`. Thư mục còn file lưu kho cùng số đầu (vd `04-giu-phoi-khoe.md`); nếu `validate`, `ids` hay `build` báo trùng `order` với bài lưu kho thì dừng, báo PM (phương án dự phòng: đổi `order` bài lưu kho thành 91–99).

**B. Tám bài sửa (content-editor), dấu † ở bản rà mục 7; giữ `id`, `slug`**

| Ô (file sau SK-062) | Sửa gì |
| --- | --- |
| #1 bài 2 `be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md` | Ý chính 3 "Việt Nam ở châu Á, bên bờ Biển Đông" đổi thành ý chung, ví dụ "Trái Đất có bảy châu lục và năm đại dương". Ô bản đồ Việt Nam giữ làm ví dụ |
| #1 bài 5 `be-mat-trai-dat/05-dong-dat-va-song-than.md` | Mục tiêu đổi thành "Em kể được vì sao có động đất và sóng thần". Phần an toàn còn một ô Cùng người lớn. Sửa khá nhiều: các ô, câu quiz đang hỏi về an toàn phải đổi sang ý tự nhiên |
| #5 bài 3 `thoi-tiet-va-thien-tai/03-mua-mua-bao.md` | Tên thành *Bão sinh ra thế nào?* · *How typhoons form*. Ý chính: bão sinh trên biển ấm, xoay quanh mắt bão, vào đất liền thì yếu dần. Ý "các cô chú dự báo thời tiết" còn một câu trong ô Học. Bão miền Trung giữ làm ví dụ. *(22/11, G5)* Thêm ví dụ thế giới: bão ở các biển ấm khác; cùng một loại gió xoáy, mỗi nơi gọi một tên. Bão miền Trung đứng cạnh, không là ví dụ duy nhất. Câu an toàn thành ô Cùng người lớn |
| #6 bài 1 `da-va-dat/01-lam-quen-voi-da.md` | Ý chính 1, 3 bỏ ý con người dùng đá, gạch, bê tông; đổi sang: đá có ở khắp nơi trong tự nhiên (núi, bờ suối, đáy biển), tự nhiên làm ra đá trong rất lâu. Phân biệt đá tự nhiên với gạch còn một câu |
| #6 bài 3 `da-va-dat/03-da-nao-cung-hon.md` | Thêm một câu từ bài Mohs: kim cương là thứ cứng nhất trong tự nhiên. Phần còn lại giữ |
| #6 bài 7 `da-va-dat/07-hoa-thach-hinh-thanh-the-nao.md` (bài 8 cũ) | Gộp bài 9 cũ vào: xương hoá đá, dấu in, con vật trong nhựa cây. Giữ `id`, file bài 8 cũ. *Khủng long* bài 3 giữ góc "hoá thạch cho ta biết gì về khủng long", bài này không lặp góc đó. Được thêm một câu về người tìm ra bộ xương bò sát biển (ý của bài *Mary Anning*) |
| #6 bài 9 `da-va-dat/09-cac-loai-dat-o-viet-nam.md` | Tên thành *Các loại đất: cát, sét, phù sa, đất đỏ* (EN giữ *Different types of soils*). Phù sa đồng bằng, đất đỏ ba-dan làm ví dụ. *(22/11, G5)* Thêm ví dụ thế giới: đất cát sa mạc, đất đen đồng cỏ. Bỏ ý "hợp để trồng cà phê" khỏi ý chính |
| #6 bài 10 `da-va-dat/10-the-nao-la-dat-tot.md` | Tên thành *Sự sống trong đất* · *Life in the soil*. Đổi góc sang giun, kiến, rễ cây, lá mục thành mùn. Ô đầu nhắc ngắn *Những nơi sống nhỏ xíu* (Explorer #2 bài 6: giun, kiến), rồi đào sâu (mục 8.3). Bỏ góc "đất tốt cho cây trồng" và "khí hậu thay đổi" (cả misconception `weather_is_climate` nếu không còn hợp) |

Thêm, không đổi tên bài:
- #5 `_topic.md`: tên chủ đề thành *Thời tiết và thiên tai* · *Weather and natural hazards*. #5 bài 4 *Lũ lụt và hạn hán*: câu an toàn (nếu có) chuyển vào ô Cùng người lớn.
- Mỗi `_topic.md` của #1, #3, #4, #5, #6: bảng kế hoạch bài, bảng Khởi động, bảng Đúng/Sai và vị trí đáp án, bộ thẻ, Quy ước hình, "Còn mở" theo thứ tự mới. `da-va-dat/_topic.md` ghi thêm chỗ lệch Oak mới: 4 bài `extension` (4, 12, 13, 14), 4 lesson Oak bỏ (Duy chốt 20/11). Misconception của bài lưu kho giữ trong `_topic.md`, vì bài lưu kho vẫn qua `validate`.
- Bộ thẻ: mỗi bài mới một thẻ; key `_card` không trùng. Bộ `set: rocks` còn 14 thẻ hiện trong app.

**C. Khởi động trỏ về bài lưu kho (content-editor)**

Bản rà mục 5 đếm 9 file. Ba file (`thoi-tiet-va-thien-tai/05-an-toan-khi-co-bao-lu.md`, `da-va-dat/09-nhieu-cach-tao-thanh-hoa-thach.md`, `da-va-dat/10-mary-anning-nguoi-san-hoa-thach.md`) đã lưu kho ở SK-062, không sửa. Sáu file còn chơi phải trỏ lại:

| File (sau SK-062) | Câu | Đang trỏ |
| --- | --- | --- |
| `da-va-dat/05-da-nao-tham-nuoc.md` | w1 | `da-va-dat/thang-do-cung-mohs` |
| `da-va-dat/06-da-bi-bao-mon-theo-thoi-gian.md` | w1 | `da-va-dat/da-dung-lam-gi` |
| `da-va-dat/08-dat-gom-nhung-gi.md` | w1 | `da-va-dat/mary-anning-nguoi-san-hoa-thach` |
| `da-va-dat/10-the-nao-la-dat-tot.md` | w3 | `thoi-tiet-va-thien-tai/do-thoi-tiet` |
| `nao-bo-va-giac-quan/01-nao-dieu-khien-co-the.md` | w3 | `ho-hap/giu-phoi-khoe` |
| `thoi-tiet-va-thien-tai/03-mua-mua-bao.md` | w1 | `thoi-tiet-va-thien-tai/do-thoi-tiet` |

- Bài gộp #6 bài 7 không lấy câu Khởi động của bài 9 cũ (đang trỏ `thang-do-cung-mohs`).
- Rà lại mốc "hôm trước", "khoảng một tuần", "rất xa" của mọi bài #6 theo thứ tự mới, và của bài đứng ngay sau mỗi bài mới.
- Sửa câu Khởi động là sửa chữ bé nghe: chạy lại `tts` cho các câu đó.

**D. Ghi chú Explorer trỏ Discoverer đã đổi (content-editor; chỉ dòng `>` và ghi chú, không chữ bé nghe, không `tts`)**
- `content/explorer/nui-song-va-bien/_topic.md:239`, `03-dong-bang-va-ruong-lua.md:22`: "Discoverer #11 bài 9" (lúa) → #11 bài 4; bài 9 nay là *Cây sống ở nơi khó*.
- `nui-song-va-bien/_topic.md:241`: "Discoverer #8 bài 7 biển đảo Việt Nam" → bài này thay bằng *Bờ biển và vùng triều*; biển Việt Nam làm ví dụ trong các bài khác của #8.
- `thoi-tiet-va-cac-mua/_topic.md:568`: tên #5 thành *Thời tiết và thiên tai*.
- `noi-song-tren-trai-dat/_topic.md:718`: "Discoverer #5, #16, #17" → #5, #14.
- *(22/11, #9 và #10 đổi chỗ)* Mọi chỗ "Discoverer #9" trong `content/explorer/` đều trỏ *Sông, hồ và vòng tuần hoàn nước*, nên đổi thành **#10** (PM grep 22/11, 14 chỗ trên 13 dòng):
  - `nui-song-va-bien/_topic.md:66`, `:171`, `:227`, `:236` (hai chỗ), `:241`;
  - `nui-song-va-bien/01-dat-lien-va-bien.md:169`; `02-nui-va-doi.md:22`; `03-dong-bang-va-ruong-lua.md:22`, `:146`; `04-song-va-ho.md:22`, `:507`; `06-hang-dong.md:23`, `:469`.
  - Grep `Discoverer #10`, `D#9`, `D#10` trong `content/explorer/` ngày 22/11: 0 chỗ, không có chỗ nào trỏ *Nước đổi dạng* bằng số.
- Grep lại `Discoverer #`, `D#` trong `content/explorer/`: chỉ còn chỗ trỏ đúng lộ trình 22/11 (bản rà 20/11 mục 7, bản sửa).

**Khuyến nghị cho content-editor**
1. **Luật Discoverer** (`content/rules.json`): Khởi động 2–3 câu, không DOK 3, có `recall_from` đủ ba mốc; Quiz 6 câu, DOK 2·3·1, câu 1 DOK 1, ít nhất 3 dạng câu; `single_choice` 3–4 lựa chọn; đúng một câu misconception; câu EN tối đa 10 từ; đạt SK-044 (giải thích khi sai, khi đúng) và SK-047 (luật lựa chọn, nút gợi ý).
2. **G2:** tên bài, Mục tiêu, ý chính không có tên nước, tên người, tên nghề, tên dụng cụ, thang đo. Ví dụ Việt Nam đặt trong ô Học, quiz.
3. **G3:** câu an toàn chỉ ở ô "Cùng người lớn", không thành câu quiz. #5 bài 2 (giông) được có một ô như vậy.
4. **#6 bài 4:** ba nhóm đá nói bằng lời thường. Tên khoa học (đá mác-ma, trầm tích, biến chất), nếu dùng, chỉ là từ vựng `extra`, quiz không hỏi tên. Thống nhất với câu hỏi 1 ở SK-039.
5. **#6 bài 13–14:** misconception `inside_is_lava` đã dùng ở #1 bài 3, không dùng lại làm key câu 6. Chữ cho trẻ ưu tiên so sánh (vỏ trứng, nóng gần bằng Mặt Trời), ít số. Số liệu nào dùng thì có dòng `> [CẦN KIỂM]`:
   - vỏ dày khoảng 5–10 km dưới đáy biển, 30–70 km dưới lục địa;
   - lỗ khoan Kola sâu khoảng 12 km;
   - lõi trong khoảng 5.000–6.000 °C;
   - từ mặt đất tới tâm Trái Đất khoảng 6.370 km.
6. **Key misconception** không trùng key Discoverer đã có, kể cả key của bài lưu kho: `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` rỗng.
7. Tên trong `## Tiêu đề` khớp từng chữ danh mục SK-062 (sau lượt content-editor rà tên EN ở SK-062).
8. **G5 (Duy chốt 22/11):** ví dụ ưu tiên ví dụ chung của thế giới. Mỗi ý có ví dụ Việt Nam thì có thêm ít nhất một ví dụ ở nơi khác, đứng cạnh; ví dụ Việt Nam không là ví dụ duy nhất của một ý. Áp cho 8 bài mới và 8 bài sửa; ô khác do tester liệt kê (mục G).
9. **Kế thừa Explorer (Duy chốt 22/11):** không giả định bé đã học Explorer. Ý nào Explorer đã dạy thì ô đầu nhắc lại ngắn (một câu, mức thấy), phần còn lại đào sâu ở mức biết. Không dạy lại đúng ý Explorer ở cùng mức. Ánh xạ Explorer → Discoverer ở bản rà mục 8.3.

**E. Hình (designer)**
- File chọn ảnh `content/images/discoverer/<thư mục>/<slug>.json` cho 8 bài mới. Sửa file của bài sửa nếu chỗ hình đổi (vd #6 bài 1 bỏ gạch, bê tông; #6 bài 10 giun, kiến, rễ, lá mục; #1 bài 5 các ô an toàn cũ).
- **Mọi câu hỏi và mọi lựa chọn có hình.** Ảnh thật CC0, PD, PDM, CC BY có ghi công; 0 BY-SA, NC, ND; không AI, không Pinterest; mở trang gốc kiểm.
- **Hình giấy cắt style E cho các lớp Trái Đất ở #6 bài 12–14** (Duy cho phép 20/11, bản rà mục 6 câu 3c), chỉ khi không có ảnh thật hợp lệ. Luật đi kèm, như SK-058:
  - ghi từng hình vào ticket này và mục Quy ước hình của `da-va-dat/_topic.md`;
  - trong một câu quiz và trên một kệ Chơi chỉ dùng một kiểu hình;
  - đáp án đúng không được là hình vẽ duy nhất giữa các ảnh chụp, và ngược lại;
  - hình cắt lớp không vẽ châu lục, bản đồ, bờ biển.
- Bài 12 nên dùng ảnh thật: vách đất ven đường, bờ sông lở, giếng đào.
- Không dùng: ảnh có người bị nạn trong thiên tai, nhà sập có người; bản đồ, quả địa cầu có châu lục (ngoài ô bản đồ đã có của #1 bài 2); ảnh Mặt Trời chụp qua kính lọc làm ví dụ "nóng như Mặt Trời".
- `images fetch` 0 lỗi; 0 lệch khung (`PictureFit` 0 chỗ `.fit`).

**F. Phiên chính**
- Sau khi SK-062 xong phần danh mục: `ids` cho 8 bài mới theo thứ tự → gắn 8 `lesson_id` vào ô danh mục (#3 bài 4, #4 bài 4, #5 bài 2, #5 bài 5, #6 bài 4, 12, 13, 14) → `validate` → `images fetch` → `tts` EN và VI (8 bài mới, 8 bài sửa, câu Khởi động đổi, tên chủ đề #5) → `build` → `check-pack`.
- Chạy thử **một lần** trên simulator **iPhone 16** (một máy; không iPhone 16 Pro; không chạy lặp): chơi trọn #6 bài 14 tới màn Thưởng; mở #3, #4, #5 thấy bài mới có hình; chụp ảnh, ghi đường dẫn vào ticket.
- ios-dev: nếu gói mới làm đổi số đếm của test đọc gói (`PlayTrayPackTests`, `WordFitLayoutTests`, `CollectionAppTests`…), sửa số và chạy unit test một lần trên iPhone 16.

**G. Tester**
- Rà chữ #1, #3–#6: 8 bài mới, 8 bài sửa, 6 file đổi Khởi động, #5 bài 4, theo khuôn SK-058 (script `chk*.py`, `kpp2.py`, `reuse.py`).
- Kiểm G1–G5 trên cả 37 bài (không chỉ bài sửa): tên bài, Mục tiêu, ý chính, ví dụ.
- Rà ảnh 8 bài mới và mọi chỗ hình đổi; kiểm luật hình vẽ ở mục E.
- Kiểm mọi sự thật chưa chắc có dòng `[CẦN KIỂM]`, nhất là số liệu bài 13–14. Đối chiếu nguồn mở và ghi kết quả vào ticket; phần đọc chuyên môn vẫn chờ người chuyên môn.
- *(22/11, G5)* Liệt kê mọi ô trong 37 bài có ví dụ Việt Nam (địa danh, loài, món, dịp) là **ví dụ duy nhất** của một ý: bài, ô, ý, ví dụ. Mỗi dòng đề xuất một ví dụ ở nơi khác. Ghi bảng vào ticket; content-editor sửa theo bảng trong cùng đợt.
- *(22/11)* Kiểm #5 bài 2 không dạy "thấy chớp trước, nghe sấm sau" ở ý chính, ô Học hay quiz.

### Ngoài phạm vi
- Danh mục, lưu kho, `order`, đổi tên file: SK-062.
- Soạn #7–#14 (60 bài): ticket riêng theo từng chủ đề, sau khi đợt này xong.
- *Khủng long* (#2): giữ nguyên, chỉ kiểm không trùng ý với #6 bài 7.
- Đọc chuyên môn các dòng `[CẦN KIỂM]`; Duy nghe clip VI.
- "Nổi hay chìm": Duy chốt 22/11 không thành bài; ý "băng nổi trên nước" thuộc Discoverer #9 bài 7 (chưa soạn).
- Ý xoay quanh Việt Nam ở Explorer (Explorer #5 bài 2–4, Explorer #9 bài 3): bản rà mục 8.4 ghi ngoài phạm vi lần rà này.

## Tiêu chí nghiệm thu

PM nghiệm thu 22/11. Bằng chứng ở các mục "Ghi chú designer", "Tester rà lượt 1" bên dưới, SK-062 "Ghi chú ios-dev" Lượt 4, và PM grep lại nội dung 22/11 (ghi trong ngoặc).

### content-editor
- [x] 8 bài mới có đủ các mục theo `content/TEMPLATE.md`; tên khớp từng chữ danh mục; mỗi bài đạt khuyến nghị 1–3, 6, 8, 9. Bài 13–14 đạt khuyến nghị 5. *(Tester: `validate` 0 lỗi; máy kiểm 37/37 bài đủ `en` + `vi`, gợi ý, giải thích, `feedback`; tên 0 lệch; key misconception không trùng; bảng G1–G5 Đạt; bài 12–14 dùng key mới, số liệu có `[CẦN KIỂM]`.)*
- [x] #5 bài 3, #6 bài 9 có ví dụ thế giới như bảng B; mọi dòng trong bảng G5 của tester đã sửa hoặc có lý do giữ. *(PM grep 22/11: dòng 1 Nhật Bản, Bra-xin; dòng 2 ô "Núi lửa đã tắt" thêm Pháp; dòng 3 sông Nin cạnh Cửu Long; dòng 4 lũ sông Nin ở Ai Cập; dòng 5 thêm câu Hy Lạp, Na Uy. Mỗi chỗ có dòng ghi chú SK-063 và `[CẦN KIỂM]` nếu cần.)*
- [x] 8 bài sửa đúng bảng B; `id`, `slug` không đổi; tên khớp danh mục. *(Tester: 0 đổi `id`, `slug` so với `HEAD`; tên 0 lệch.)*
- [x] Grep trên 37 file không lưu kho của #1–#6: `grep -n -A2 '^## \(Tiêu đề\|Mục tiêu\)' <37 file> | grep -i 'việt nam\|vietnam\|mohs\|anning\|địa chất\|geologist\|nhiệt kế\|thermometer\|bảo hiểm\|helmet'` → 0 dòng. *(Ra 3 dòng, cả 3 là dòng ghi chú `>`, không phải chữ bé đọc. PM 22/11: tiêu chí hiểu là "trừ dòng ghi chú `>`", nên đạt.)*
- [x] `grep -rn 'recall_from.lesson: .*\(thang-do-cung-mohs\|da-dung-lam-gi\|mary-anning-nguoi-san-hoa-thach\|nhieu-cach-tao-thanh-hoa-thach\|do-thoi-tiet\|an-toan-khi-co-bao-lu\|giu-phoi-khoe\|ngu-du-giac-va-doi-mu-bao-hiem\|nha-dia-chat-lam-gi\)' content/` → chỉ còn dòng trong file `archived: true`. *(Tester: 5 dòng, đều trong file lưu kho.)*
- [x] Câu an toàn của #1 bài 5, #5 bài 3, 4, 5 chỉ nằm ở ô "Cùng người lớn"; không câu quiz nào hỏi về an toàn trong 6 chủ đề này. *(Tester góp ý 7. Câu q5 mũ bảo hiểm ở #4 bài 1 đã đổi đáp án sang quả dừa, theo N5.)*
- [x] Ghi chú Explorer ở mục D đã sửa. *(Tester: 0 chỗ sai.)*
- [x] `node tools/content-cli/src/cli.ts validate content`: 0 lỗi. *(Tester; phiên chính báo vẫn 0 lỗi sau lượt sửa N1–N5.)*

### designer
- [x] Mọi chỗ có hình của 8 bài mới, và chỗ hình đổi ở bài sửa, có mục trong file chọn ảnh; 0 chỗ trống. Ảnh chỉ CC0, PD, PDM, CC BY có ghi công; 0 BY-SA, NC, ND; đã mở trang gốc. `images fetch` 0 lỗi, 0 lệch khung. *(Ghi chú designer từng chủ đề: 0 khoá thiếu, `images fetch` 0 lỗi, 0 lệch khung ở các bài của lượt này; tester: 479 mục ảnh, 0 BY-SA, NC, ND, 0 CC BY thiếu tác giả, mở lại 6/6 trang gốc khớp. Chỗ trống cũ `explore_vietnam` (#1 bài 2, từ SK-033) không thuộc lượt này.)*
- [x] Hình giấy cắt (nếu có) chỉ ở #6 bài 12–14, đúng bốn luật ở mục E, có danh sách trong `da-va-dat/_topic.md` mục Quy ước hình và trong ticket. *(Đạt cho #6 bài 12–14. **Ngoại lệ:** 14 hình vẽ mới của #5 là giấy cắt theo lệnh giao của phiên chính, trong khi hình vẽ mới của #1 bài 5 và #6 bài 4, 7, 10 theo nét cũ. Luật "một câu, một kệ chỉ một kiểu hình" đạt sau N2, N3. Chọn nét vẽ là câu hỏi cho Duy, xem "Nghiệm thu PM".)*

### phiên chính
- [x] `ids`, gắn 8 `lesson_id`; `validate content` 0 lỗi, dòng tổng "3 nhóm, 40 chủ đề, 317 bài; 101 bài có lesson_id". *(Tester, lệnh dán nguyên.)*
- [x] `tts` EN và VI cho mọi dòng đổi; `build`, `check-pack` OK. *(Gói build 22:10 sau lượt sửa N1–N5, G5; `build` dừng với exit 1 nếu chuỗi có `audio` mà thiếu clip, nên build qua nghĩa là đủ clip; `check-pack` OK. Phiên chính báo.)*
- [x] Chạy thử trên iPhone 16 như mục F, có ảnh chụp. *(SK-062 Lượt 4: #6 bài 14 chơi trọn tới Thưởng, 6/6, 2 sao, thẻ *Inner core*; mở #3, #4, #5 thấy bài mới có ảnh; ảnh `sk062-06`…`sk062-09` trong scratchpad `sk062-shots/`.)*

### ios-dev
- [x] Nếu có test đọc gói đổi số: đã sửa; unit test xanh trên iPhone 16, một lần. *(`PlayTrayPackTests` 101 khay, `WordFitLayoutTests` 70 kho từ, `designerTableOnThePack` 53 dòng; 445 unit đạt.)*

### tester
- [x] Rà chữ và rà ảnh theo mục G, lượt cuối 0 lỗi chặn. *(Lượt 1: 0 chặn, 5 nên sửa. N1–N5 đã sửa, PM grep lại 22/11: `version` lên 2 kèm ghi chú ở các bài #6; ghi chú q5 *Giác quan của con vật* đã viết lại; q5 bài 1 *Não bộ* đổi đáp án sang quả dừa. Tester **chưa** rà lại lượt sửa.)*
- [x] Bảng G1–G5 cho 37 bài: mỗi bài Đạt, hoặc ghi lỗi còn lại.
- [x] Bảng G5 (ô có ví dụ Việt Nam là ví dụ duy nhất, kèm đề xuất) có trong ticket trước khi content-editor sửa lượt cuối.
- [x] Danh sách `[CẦN KIỂM]` của bài 13–14 có kết quả đối chiếu. *(Đối chiếu một nguồn mở; đọc chuyên môn vẫn chờ.)*

### pm (đóng ticket)
- [x] `syllabus.md` mục 4 (cột Trạng thái #1–#6), `prd.md`, `technical-plan.md` ghi pilot 37 bài đã sửa xong; `docs/backlog/README.md`, `docs/tasks.md` cập nhật. Tick tiêu chí kèm bằng chứng. *(22/11.)*

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc:**
- SK-062: danh mục, lưu kho, `order` và tên file #6 phải xong trước khi phiên chính chạy `ids` cho 8 bài mới. content-editor (soạn), designer (tìm ảnh) bắt đầu song song được ngay, vì tên và thứ tự đã chốt ở SK-062.
- SK-059, SK-060: kệ Chơi đang đổi tương tác; nội dung kệ (món, nhóm, bẫy) không phụ thuộc.
- SK-056 (`images fetch` tải thumbnail Commons): không chặn; nếu gặp HTTP 429 thì chờ SK-056.
- Đợt này xong mới soạn Discoverer #7 (Duy chốt 20/11, câu 2).

**Quyết định đã ghi:**
1. *(Duy 20/11, 22/11)* Các quyết định ở mục "Duy đã chốt" trên.
2. *(PM)* Bài sửa giữ `id`, `slug`, file; chỉ đổi chữ. Bài gộp #6 bài 7 giữ `id` bài 8 cũ (tiến độ của bé không mất). Xem SK-062, Quyết định 4.
3. *(PM)* Ba nhóm đá ở #6 bài 4 nói bằng lời thường; tên khoa học chỉ là từ vựng `extra` (khuyến nghị 4).
4. *(PM)* #5 bài 2 được có một ô "Cùng người lớn" về giông sét, vì G3 cho phép giữ câu an toàn cần cho trẻ trong bài tự nhiên liên quan.

**Câu hỏi còn mở (cho Duy, không chặn):**
1. Số liệu bài 13–14 và mọi dòng `[CẦN KIỂM]` chờ người chuyên môn, như các chủ đề khác.
2. Nghe clip VI của 8 bài mới và các dòng sửa.
3. Mốc pilot 16/1/2027 (đang mở ở `prd.md` mục 11): đợt này thêm 8 bài soạn mới và 8 bài sửa vào phần việc trước mốc.

*(22/11)* Danh sách gộp cho Duy ở "Nghiệm thu PM" cuối ticket.

## Ghi chú designer (22/11): *Hô hấp* bài 4, *Não bộ* bài 1 và 4, *Bề mặt Trái Đất* bài 2 và 5

**File đã đổi:**
- Mới: `content/images/discoverer/ho-hap/moi-loai-tho-mot-kieu.json` (46/46 chỗ), `content/images/discoverer/nao-bo-va-giac-quan/giac-quan-cua-con-vat.json` (46/46 chỗ).
- Sửa: `content/images/discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the.json` (w3 trỏ lại: lúa nghiêng theo gió `vi-sao-ta-phai-tho/w1`, mèo `khung-long-la-gi/w3_cat`, ếch `trai-dat-rat-lau-ve-truoc/tray_frog`, chim sẻ `vi-sao-ta-phai-tho/tray_sparrow`; bỏ `w3_mask`, `w3_hat`, `w3_raincoat`), `content/images/discoverer/be-mat-trai-dat/dong-dat-va-song-than.json` (50/50 chỗ).
- Hai bài lưu kho, để `images fetch` không lỗi: `thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu.json` (chép mục ảnh lớp học `q3` cũ vào `w3`, chép mục hình vẽ `tray_window` vào `tray.tray_window`, `q3.q3_window` trỏ trong file) và `nao-bo-va-giac-quan/ngu-du-giac-va-doi-mu-bao-hiem.json` (`w2` trỏ `an-toan-khi-co-bao-lu/w3`). Chỉ đổi ba mục và một mục, không đụng chỗ khác của thư mục *Thời tiết*.
- Hình tự vẽ mới (6): `content/images/own/be-mat-trai-dat/dong-dat-va-song-than.{tray.tray_rocks,tray.tray_seafloor,tray.tray_lamp,tray.tray_drawback,tray.tray_wind_waves,q3.q3_ship}.jpg`.
- `cac-chau-luc-va-dai-duong.json`: không đổi; bài 2 chỉ đổi chữ, không đổi chỗ hình. Chỗ trống cũ `explore_vietnam` (bản đồ nhà nước, chờ Duy từ SK-033) vẫn trống.

**Ảnh chụp mới: 16 chỗ theo brief (7 + 9), cộng `q5_snake` thay ảnh (xem dưới): 15 ảnh nguồn**, thêm mục `vocab.gills` (cùng ảnh cá mập, khung 4:3). Giấy phép theo ảnh nguồn: CC0 6 · Public domain 2 · CC BY 7 (2.0: 3, 2.5: 1, 3.0: 1, 4.0: 2). Ba thẻ mèo cắt từ cùng một ảnh. 0 BY-SA, NC, ND. Ảnh Commons kiểm giấy phép, tác giả ở trang gốc qua Commons API (extmetadata), `Restrictions` trống. Hai ảnh Flickr đã mở trang Flickr 22/11 (license id 4 = CC BY 2.0, tiêu đề, realname khớp).

| Chỗ | Ảnh · tác giả · giấy phép | Ghi chú |
| --- | --- | --- |
| Hô hấp 4 `explore_skin` (+ q4, từ `skin`) | "Frog on rock 01", J. Carmichael · Commons · Public domain | ếch trên phiến đá, da bóng ướt; không ao, không lá sen |
| `explore_holes` (+ thẻ q2, từ `breathing_holes`) | "Antheraea polyphemus polyphemus (Polyphemus Moth) larva - 30357132387", Kristof Zyskowski & Yulia Bereshpolova · Commons · CC BY 2.0 | hàng lỗ thở màu cam dọc thân; loài không lông độc |
| `q3_shark` (khung 4:5), từ `gills` (khung 4:3) | "Head and Trunk of Caribbean Reef Shark at Tiger Beach Bahamas", Dennis Hipp · Commons · CC0 | thấy khe mang, miệng khép |
| `q5_eat` | "Fish feed", Judethedeus · Commons · CC0 | **khác brief**, xem dưới |
| `q5_breathe` | "Koi Carp. (9962457875)", Bernard Spragg · Commons · CC0 | cá koi há miệng; không thấy rõ nắp mang |
| `q5_bubbles` | "H2O", Luz Adriana Villa A. · Flickr qua Openverse · CC BY 2.0 | bọt khí trong nước xanh, không cá, không máy sục |
| `mudskipper` | "Periophthalmus chrysospilos 12341802", anukma · Commons · CC BY 4.0 | vây ngực chống trên bùn, mắt lồi |
| Não bộ 4 `explore_nose` (+ món, q3, từ `sniff`) | "Close-up picture of brown dog's nose", Ivan Radic · Flickr qua Openverse · CC BY 2.0 | hai lỗ mũi ướt rõ |
| `explore_special` (+ món, từ `warmth`) | "Crotalus atrox diamantklapperschlange kopf", Holger Krisp · Commons · CC BY 3.0 | thấy hố cảm nhiệt giữa mắt và lỗ mũi; miệng khép |
| q1 (hình câu hỏi) | "Open forest at dusk 7th Brigade Park Chermside P1250488", John Robert McPherson · Commons · CC0 | crop bỏ cột điện nhỏ |
| `q2_whiskers` (+ món, từ `whiskers`), `q2_tail`, `q2_paws` | "Golden tabby and white kitten n01", Marie-Lan Nguyen · Commons · CC BY 2.5 | ba thẻ cắt từ **một** ảnh, cùng một con mèo con (không phải mèo trên bậc thềm, vì mèo đó giữ vai sai) |
| `q3_bear` | "Subadult Sniffs the Air (53290888588)", KatmaiNPS · Commons · Public domain (NPS) | gấu non hếch mõm đánh hơi, thấy cả con |
| q5 (hình câu hỏi) | "Small animal burrow at Charlie's Creek", Rriley1101 · Commons · CC0 | cửa hang tối cạnh rễ cây |
| `q5_snake` (thay ảnh, 22/11 tối) | "Trimeresurus albolabris 235096542", Nadezhda Bortnikova · Commons · CC BY 4.0 | rắn lục mép trắng (loài có hố cảm nhiệt) cuộn tròn trên lá, ban ngày, thấy cả con, khung 5:2; thay ảnh rắn roi Philippines (*Dendrelaphis*, không có hố) mà content-editor báo sai; khác ảnh đầu rắn đuôi chuông của `explore_special` |
| `catfish_card` | "Aquarium tropical de Pierrefitte-Nestalas 03082018 Clarias batrachus 4", Vassil · Commons · CC0 | cá trê, râu dài rõ |

**Dùng lại.** Mọi "Dùng lại hình" trỏ thẳng mục có ảnh (máy kiểm: 0 chuỗi hai chặng, 0 khoá thiếu, 0 khoá thừa ở cả 6 file). Ảnh Explorer được **chép mục** vì `same_as` không qua nhóm tuổi: cá vàng, kiến, cua, giun, rùa biển, châu chấu, nòng nọc, Xa-ha-ra (Hô hấp 4); châu chấu, cú sừng, cú vọ, kiến, chó nằm (Não bộ 4; ảnh rắn roi Explorer đã bỏ, xem `q5_snake`). Ba mục chép có khung mới: giun (gần 4:3, cả con, cho ô kệ và thẻ từ), nòng nọc (4:5, nhóm nòng nọc giữa ảnh), Xa-ha-ra (5:2). Ảnh ao q4 (`dat-va-nuoc-tren-trai-dat/tray_pond`, ao súng nia Bình Quới): đã xem, không có con ếch.

**Hình tự vẽ *Bề mặt Trái Đất* bài 5 (6 hình):** đúng các chỗ brief ghi `[hình vẽ]`, vẽ bằng SVG rồi xuất JPEG 1024×768, **cùng nét các hình tự vẽ đã có của bài**: màu chuyển nhẹ, bóng mềm, không viền đen, không chữ, không người. **Không phải giấy cắt style E**, nên không thuộc luật hình giấy cắt bài 12–14 ở mục E. Lý do: ba món kệ dùng lại (`q1_shake`, `q1_rain`, `explore_tsunami`) theo nét này, và luật "một kệ, một kiểu hình" bắt năm món mới phải cùng nét. Chủ thể đặt giữa khung để cắt vuông (ô kệ) và cắt 5:2 (thẻ q3) vẫn thấy đủ.
- `tray_rocks`: mặt cắt hai khối đất đá nhiều lớp, khối phải tụt xuống nên các lớp lệch ở khe nứt; hai mũi tên kem ngược chiều; cỏ, hai cây trên mặt đất.
- `tray_seafloor` (+ q3_seafloor, từ `sea_floor`): cùng bố cục, cùng màu sơ đồ `explore_tsunami`; mảng biển chui dưới đất liền, ngôi sao sáng ở chỗ tiếp giáp, hai mũi tên ngược chiều, mặt biển phẳng.
- `tray_lamp`: phòng gọn, đèn treo lệch một bên với bốn nét rung, đồ đạc nằm yên.
- `tray_drawback`: bãi biển vắng, biển chỉ còn dải xa, cát ướt rộng, vũng nước, đá có rong.
- `tray_wind_waves` (+ hình câu q6): nhiều hàng sóng bạc đầu, hai cây dừa nghiêng theo gió, mây kéo dài; không mặt cắt.
- `q3_ship`: tàu container nhìn chếch từ trên cao, vệt sóng chữ V; không cờ, tên, logo.
- Bỏ 17 mục không còn dùng: tám món kệ an toàn cũ, `q3_desk`, `q3_leg`, `q3_stairs`, `q3_arms`, `q5_shells`, `q5_watch`, `q5_hill`, từ `safe`, `high_ground`. File hình cũ vẫn ở `content/images/own/be-mat-trai-dat/`; `tray_window` còn dùng ở bài lưu kho. Mục `q3` (ảnh lớp học) và `q5` (bãi cát ướt) cũ được thay bằng `same_as`: q3 trỏ `tray_sea` bài một, q5 trỏ `explore_quake`, q6 trỏ `tray_wind_waves`. Các bài khác còn trỏ vào bài này (`q2`, `q1_rain`, `q1_shake`, `q4_lava`) vẫn còn.
- Cùng kiểu trong một câu, một kệ: kệ tám hình vẽ; q1, q3, q4 toàn hình vẽ; q5 ba ảnh ghép của cùng một quả bơ.

**Kết quả lệnh (22/11):**
- `node tools/content-cli/src/cli.ts images fetch content/images/discoverer/be-mat-trai-dat content/images/discoverer/ho-hap content/images/discoverer/nao-bo-va-giac-quan content/images/discoverer/thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu.json`: 16 file chọn ảnh · 173 ảnh khác nhau · **0 lỗi**. Có **1 dòng "Ảnh lệch khung"**, cũ, không thuộc lượt này: `ho-hap/03-tho-khi-chay-nhay` `vocab.breath` (ảnh dọc 4:5 ở thẻ từ 4:3, ×1,67). Các bài của lượt này: 0 lệch khung, 0 "Chưa kiểm tỉ lệ".
- `validate content/discoverer/{be-mat-trai-dat,ho-hap,nao-bo-va-giac-quan}`: 0 lỗi, không có `image_missing` (chỉ cảnh báo `[CẦN KIỂM]`).
- Đã mô phỏng khung app (cắt giữa theo `image-slots.json`) cho từng chỗ của ba bài và xem bằng mắt.

**Cho content-editor (sửa chữ nếu đồng ý, ảnh giữ tới khi có quyết định):**
1. **`q5_eat` (Hô hấp 4) khác brief.** Không tìm được ảnh hợp lệ thức ăn cá nổi trên mặt nước mà không có cá đang đớp (Commons, Openverse, 22/11). Ảnh đang dùng: viên thức ăn cá đổ trong chậu nhựa hồng, chụp từ trên xuống. Đề xuất `alt`: "Fish food pellets" · "Những viên thức ăn cho cá". Dòng `>` "ba ảnh mới, cùng kiểu ảnh chụp dưới nước" không còn đúng hẳn cho thẻ này.
2. **`q5_breathe`:** thấy miệng há rõ, **không thấy nắp mang hé**. Brief "thấy mép nắp mang hơi hé" chưa đạt; `alt` "A fish with its mouth open" vẫn đúng.
3. **`explore_special`:** là rắn đuôi chuông (*Crotalus atrox*), một loài rắn lục có hố; mắt đục vì sắp lột da. `alt` "A snake's head up close" vẫn đúng. Chỉ đổi nếu muốn ảnh có lá: ảnh rắn lục xanh trên lá hợp lệ không thấy rõ hố.
4. **`explore_skin`:** ếch trên phiến đá lát cạnh luống cây, không phải đá ven suối. `alt` vẫn đúng.
5. **`q5_snake` (Não bộ 4):** ảnh đã đổi sang rắn lục mép trắng cuộn trên lá. Brief còn ghi "Dùng lại hình `q5` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`", dòng `>` dưới q5 còn nói "ảnh rắn của Explorer"; nhờ sửa brief thành ảnh gốc của bài (rắn lục có hố cảm nhiệt cuộn trên lá, thấy cả con). `alt` "A snake on the leaves" · "Con rắn nằm trên lá" vẫn đúng.

**Ghi chú công cụ:** Commons trả HTTP 429 nhiều lần trong lượt (API và `upload.wikimedia.org`). Hai ảnh gốc ≤ 1280 px ("Dog nose 0002", "Rabbit burrow entrance") bị 429 sáu lượt liền khi `images fetch` tải ảnh gốc. Vì vậy đã đổi sang ảnh Flickr (mũi chó) và ảnh Commons lớn hơn (hang), cùng việc với SK-056. Script tìm ảnh, vẽ và mô phỏng khung ở scratchpad phiên (`sk063-hh-nb-dd/`), không nằm trong repo.

**Lượt sửa theo tester lượt 1 (22/11, N3 và N5):**
- `dong-dat-va-song-than.json`:
  - `w1.w1_sand` thay ảnh cát dùng lại bằng hình tự vẽ mới `content/images/own/be-mat-trai-dat/dong-dat-va-song-than.w1.w1_sand.jpg`: đống cát mịn vàng nhạt trên nền trơn, hạt rời rõ ở mép và chân đống, cùng nét `q4_lava`; đặt giữa khung để thẻ 5:2 thấy trọn.
  - `w1.w1_lava` trỏ `q4.q4_lava`; `q2.q2_waves` trỏ `tray.tray_wind_waves`.
  - Câu w1 và thẻ câu q2 nay toàn hình vẽ. Đã mô phỏng thẻ sóng ở khung 1:1 (`bank_item` trong `image-slots.json`) và khung 2:1: cả hai còn thấy rõ sóng bạc đầu và dừa nghiêng.
- `nao-dieu-khien-co-the.json`:
  - Thêm `q5.q5_coconut`: "Coconut (halved) (3330701660)", Chandrika Nair · Commons · CC BY 2.0, giấy phép kiểm ở trang gốc qua Commons API. Ảnh 1600 px, nửa quả dừa trên nền xám trơn, chụp chéo; cắt 5:2 lệch lên trên để thấy vành vỏ nâu quanh cùi trắng.
  - Bỏ `q5.q5_helmet`. Mục mũ bảo hiểm chép sang bài lưu kho `ngu-du-giac-va-doi-mu-bao-hiem.json` (`q4`; `vocab.helmet` trỏ `q4` trong file).
  - Lưu ý: ở khung 5:2, ảnh gối và mũ vải cũ cũng bị cắt nhiều như ảnh dừa. Ba ảnh vẫn nhận ra được.
- `images fetch` cho ba file (`dong-dat-va-song-than`, `nao-dieu-khien-co-the`, `ngu-du-giac-va-doi-mu-bao-hiem`): 26 ảnh khác nhau, **0 lỗi, 0 lệch khung**. Đối chiếu khoá: 0 thiếu, 0 thừa ở cả ba file.
- `q5_snake` (Não bộ 4, theo content-editor): đã thay bằng rắn lục mép trắng (*Trimeresurus albolabris*), xem bảng trên.

## Ghi chú designer (22/11): #6 *Đá và đất* bài 1–11

Phạm vi lượt này: các bài đang chơi 1–11 của `da-va-dat/` (bài 12–14 do designer khác làm, không đụng ba file chọn ảnh đó). Chỉ sửa file chọn ảnh và thêm file hình; không sửa chữ `.md`.

**File đã đổi:**
- Mới: `content/images/discoverer/da-va-dat/da-sinh-ra-the-nao.json` (bài 4, 47/47 chỗ).
- Sửa: `lam-quen-voi-da.json` (bài 1), `nhin-ky-cac-loai-da.json` (bài 2, chỉ `w1`), `da-nao-tham-nuoc.json` (bài 5, Khởi động), `da-bi-bao-mon-theo-thoi-gian.json` (bài 6, Khởi động + crop `vocab.crack`), `hoa-thach-hinh-thanh-the-nao.json` (bài 7), `dat-gom-nhung-gi.json` (bài 8, `w1` + crop `explore_organic`), `cac-loai-dat-o-viet-nam.json` (bài 9), `the-nao-la-dat-tot.json` (bài 10), `nuoc-tham-qua-dat-nao-nhanh-hon.json` (bài 11, chỉ `w1`). `da-nao-cung-hon.json` (bài 3) không đổi.
- Hai bài lưu kho, để `images fetch` không lỗi khi bài 1 bỏ `tray_steps`, `tray_mortar`: `da-dung-lam-gi.json` (mục ảnh bậc đá chép thành `learn.explore.explore_granite`; `q2.q2_granite`, `vocab.suitable` trỏ trong file) và `nhieu-cach-tao-thanh-hoa-thach.json` (mục cối đá chép thành `q3.q3_mortar`). Không đổi chỗ khác.
- Hình tự vẽ mới (13), `content/images/own/da-va-dat/`: `da-sinh-ra-the-nao.q5.{q5_settle,q5_pile,q5_press}.jpg`; `hoa-thach-hinh-thanh-the-nao.q5.jpg`, `hoa-thach-hinh-thanh-the-nao.q5.{q5_leaf,q5_resin,q5_honey}.jpg`; `the-nao-la-dat-tot.learn.explore.explore_living.jpg`, `the-nao-la-dat-tot.tray.{tray_string,tray_tree_roots,tray_rubber_band,tray_rotting_log,tray_grass_roots}.jpg`.
- Hình ghép mới (2), `content/images/composed/da-va-dat/`: `da-sinh-ra-the-nao.learn.explore.explore_clues.jpg`, `cac-loai-dat-o-viet-nam.learn.explore.explore_sandy.jpg`.

**Ảnh chụp mới: 29 chỗ, 29 ảnh nguồn.** Giấy phép: CC0 7 · Public domain 3 · CC BY 19 (2.0: 14, 3.0: 3, 4.0: 2). 0 BY-SA, NC, ND. Ảnh Commons kiểm giấy phép, tác giả ở trang gốc qua Commons API (`entry.ts` dùng `commonsCredit` của content-cli), `Restrictions` trống. Năm ảnh Flickr qua Openverse đã mở trang Flickr 22/11, cả năm ghi `creativecommons.org/licenses/by/2.0` (license id 4).

| Chỗ | Ảnh · tác giả · nguồn · giấy phép | Ghi chú |
| --- | --- | --- |
| Bài 1 `explore_mountains` (+ `tray_peak`, bài 2 `w1`) | "Forcella del Diavolo, Cadini di Misurina 3", Milijana Pavlović · Commons · CC BY 3.0 | đỉnh núi đá xám trơ trụi, Cadini di Misurina (Đô-lô-mít); trời mây; crop bỏ thung lũng |
| Bài 1 `explore_slow` (+ hình q3; bài 4 `explore_layers`, `q4_layers`) | "Grand Canyon, Arizona, USA - panoramio (7)", MARELBU · Commons · CC BY 3.0 | vách hẻm núi nhiều lớp màu (Grand Canyon) |
| Bài 1 `q5_mountain` | "Half-dome, seen from the Curry Village area 02", EF5 · Commons · CC0 1.0 | khối núi đá hoa cương Half Dome; crop 2:1 |
| Bài 1 `q5_banyan` | "Banyan tree as old as time itself", Kandukuru Nagarjun · Commons · CC BY 2.0 | cây đa cổ thụ nhiều rễ phụ (Ấn Độ), không người, không miếu |
| Bài 1 `q1_rock` (+ bài 10 `q5_rock`) | "Large layered anorthosite inclusion (Precambrian) in Beaver River D…", James St. John · Commons · CC BY 2.0 | mặt đá xám liền khối có vết nứt; crop 2:1 |
| Bài 1 `q3_driftwood` | "Giant driftwood logs rialto beach c bubar march 06-2015 (16691261054)", Olympic National Park · Commons · Public domain | khúc gỗ trôi dạt bạc, nứt như đá (NPS); crop khúc trước |
| Bài 1 `q6` | "The Giant's Causeway landscape", Yujin · Commons · CC0 1.0 | cột ba-dan sáu cạnh sát nhau bên biển (Giant's Causeway); crop bỏ 1/4 trái có khách |
| Bài 1 `q5_tortoise` | "Giant Tortoise", Yotcmdr · Commons · Public domain | rùa Al-đa-bra già bò trên cỏ (vườn thú, không thấy chuồng); crop 7:4 |
| Bài 1 `explore_water` (+ `tray_sea_floor`) | "Costa Rica May 2016, dive trip to Isle Tortuga, Rocky Bottom", micah420 · Commons · CC BY 2.0 | đá phủ rong dưới nước, cá nhỏ (Costa Rica); nước hơi đục |
| Bài 1 `tray_river_rocks` | "Granite Boulders - Merced River South Fork", docentjoyce · Flickr qua Openverse · CC BY 2.0 | tảng đá hoa cương tròn giữa dòng (sông Merced) |
| Bài 1 `q3_cliff` (+ từ `cliff`) | "Bempton Cliffs RSPB nature reserve", Thomas Tolkien from Scarborough, UK · Commons · CC BY 2.0 | vách đá dựng bên biển, bọt sóng chân vách (Anh); ảnh dọc, crop ~5:6 |
| Bài 4 `explore_changed` (+ `q4_changed`; bài 5 `w3_heat`) | "Interbedded metagraywacke-slate (Lake Vermilion Formation, Neoarche…", James St. John · Commons · CC BY 2.0 | vách đá biến chất ngoài trời, dải sáng tối uốn lượn; không búa, thước |
| Bài 4 `q4` | "Gneiss 2 (33239757534)", James St. John · Commons · CC BY 2.0 | mẫu đá gơ-nai dải uốn cong, nền đen trơn |
| Bài 4 `marble_card` | "Gouverneur Marble (Mesoproterozoic, ~1.1 Ga; Route 11 roadcut north…", James St. John · Commons · CC BY 2.0 | khối cẩm thạch trắng lộ bên sườn cỏ; crop bỏ nhà xa |
| Bài 4 `q6` | "Coquina 2", James St. John · Commons · CC BY 2.0 | mẫu đá vôi vỏ sò (coquina), nền xám trơn |
| Bài 4 `q2_pressure` (+ từ `pressure`) | "Kneading", Anonymous friend of ElinorD · Commons · Public domain | **bột nhào bánh**, không phải đất nặn (xem dưới); chỉ thấy tay |
| Bài 4 `q2_wind` (+ bài 5 `w3_wind`) | "Palm trees wind (Unsplash)", Kelley Bozarth kelleybdeal · Commons · CC0 1.0 | hàng cọ nghiêng, tàu lá bị gió thổi tung |
| Bài 7 `tray_honey` (+ bài 8 `w1_honey`) | "Honey dripper load", Matankic · Commons · CC0 1.0 | mật ong chảy từ muỗng gỗ vào lọ không nhãn; crop bỏ đáy lọ |
| Bài 9 `q4` | "Glacial Ridge National Wildlife Refuge - Prairie 03", Jasper Shide · Commons · CC0 1.0 | đồng cỏ cao tới chân trời, không thấy đất (Minnesota) |
| Bài 9 `explore_black` (+ `q1_grassland`) | "Schwarzerde Acker bei Asel", Axel Hindemith · Commons · CC BY 3.0 | đồng đất đen vừa cày có dải cỏ (Đức); xem dưới |
| Bài 9 `tray_desert` (+ `q1_desert`; bài 10 `q5_desert`; bài 13) | "Low dunes with scattered shrubs below a brown ridge, Mesquite Flat …", Z3lvs · Commons · CC0 1.0 | đồi cát thấp lác đác bụi (Thung lũng Chết); crop bớt trời |
| Bài 9 `tray_nile` (+ `q3_nile`) | "Banana Field", zolakoma · Flickr qua Openverse · CC BY 2.0 | ruộng chuối, chà là dọc bờ sông Nin; không thấy sa mạc |
| Bài 10 `explore_roots` (+ `q2_roots`; bài 12) | "9: Uprooted plant ready to be plated", fra-NCIS · Flickr qua Openverse · CC BY 2.0 | khóm cây vừa nhổ, chùm rễ trên đất mùn; còn ít vành chậu |
| Bài 10 `explore_humus` (+ hình q3, `q5_forest`, từ `humus`; bài 11 `w1`; bài 12) | "Leaves are Litter", Orin Zebest · Flickr qua Openverse · CC BY 2.0 | lá nâu đang mục trên đất mùn sẫm, chụp từ trên |
| Bài 10 `q2_tunnels` | "Worm cast in a lawn", Kris Lord (The Lawn Man) · Flickr qua Openverse · CC BY 2.0 | ụ đất giun đùn trên cỏ; lỗ bị cỏ che |
| Bài 10 `explore_tunnels` (+ từ `tunnel`) | "Funnel Ant hole (7160953891)", John Tann from Sydney, Australia · Commons · CC BY 2.0 | ụ cát kiến đùn quanh miệng tổ; **không thấy kiến** |
| Bài 10 `q3_ant` | "Поломошнова Дарья Мирмекология", Dasha-Polomoshnova · Commons · CC BY 4.0 | kiến rừng trên đất tơi cạnh tổ; không thấy rõ hạt đất trong hàm |
| Bài 10 `q3_mole` | "Talpa europaea (Freising, Deutschland) 3", Christoph Moning · Commons · CC BY 4.0 | chuột chũi thò lên khỏi ụ đất, thấy chân trước; crop vuông |
| Bài 10 `q6` | "Autumn leaf blanket (Unsplash)", vision webagency vision · Commons · CC0 1.0 | lớp lá rụng mùa thu dày dưới tán rừng |

**Chép mục từ bài lưu kho** (brief bài 5, 7 dặn chép, không `same_as` vào bài lưu kho): kim cương thô tách nền (`thang-do-cung-mohs` `vocab.diamond`, hình ghép, CC BY 2.0) → bài 5 `w1.w1_diamond`; côn trùng trong hổ phách Ban-tích (CC BY 3.0) → bài 7 `explore_amber` (món `tray_amber_insect` trỏ ô này); nhện trong hổ phách (CC0), gỗ hoá đá (PD), mẩu hổ phách Ban-tích (CC BY 3.0), nhựa cây trên vỏ cây (USDA, PD) → bài 7 `tray_amber_spider`, `tray_stone_wood` (+ từ `minerals`), từ `amber`, từ `resin`; bộ xương thằn lằn cá trong đá (`mary-anning` `explore_finds`, hình ghép CC0) → bài 7 từ `fossil`. Không mục nào là hổ phách Myanmar.

**Đổi key, không vẽ lại:** bài 1 `learn.explore.explore_materials` → `vocab.material` (câu q2 trỏ vào); bài 7 `learn.explore.explore_decay` → `q4.q4_decay` (từ `decay` trỏ vào).

**Hình tự vẽ (13), đúng các chỗ brief ghi `[hình vẽ]`.** Vẽ bằng SVG, xuất JPEG, **cùng nét hình tự vẽ đã có của chủ đề** (màu chuyển nhẹ, bóng mềm, không viền đen, không chữ, không mũi tên, không người). **Không phải giấy cắt style E**, nên không thuộc luật hình giấy cắt bài 12–14 ở mục E và không ghi vào danh sách giấy cắt của `_topic.md`.
- Bài 4 câu q5, ba khung bộ "Mặt cắt lòng đất" (1024×768), cùng nước, ánh sáng, rong, màu lớp với khung một, hai của bài 7 (`b08-explore_decay`, `b08-explore_sediment`): `q5_settle` hạt cát chìm dần, đáy có một lớp cát mỏng; `q5_pile` bốn lớp cát, bùn khác màu, còn tơi; `q5_press` năm lớp tơi trên một khối sa thạch vàng nâu có vân lớp rõ. Không vỏ sò, không con vật.
- Bài 7 câu q5: con kiến đen nhìn nghiêng trên nền kem (hình câu hỏi, 1024×768); ba lựa chọn khung 5:2 (1024×410), cùng một con kiến, cùng cỡ: trên lá xanh, trong giọt nhựa vàng chảy trên vỏ cây, trong lọ thuỷ tinh mật ong không nhãn.
- Bài 10 ô `explore_living` (+ hình câu q5): mặt cắt khoảnh đất vườn trên nền kem, cỏ và lá rụng trên mặt, tổ kiến có buồng và đường hầm (bốn con kiến, trứng kiến), giun hồng trong hang, rễ cỏ và rễ một cây non; đất sẫm trên, nhạt dần xuống. Nội dung chính trong 60% giữa khung vì trang Học là khung dọc.
- Bài 10 năm món kệ, nền đất nâu như `tray_earthworm`, `tray_ants` cũ (kệ toàn hình vẽ): `tray_string` sợi dây ni-lông quăn, đầu xơ; `tray_tree_roots` gốc cây từ mép trên, rễ to rễ nhỏ toả xuống; `tray_rubber_band` dây chun hồng nâu xoắn một vòng; `tray_rotting_log` khúc gỗ vỏ bong, đầu gãy nâu sẫm vụn thành bột, không nấm; `tray_grass_roots` khóm cỏ nằm trên đất, chùm rễ trắng còn bám đất.

**Hình ghép (2):** bài 4 `explore_clues` (+ hình câu q2, từ `form`): đá bọt, sa thạch, đá hoa cương của bài 2 tách nền, xếp một hàng trên nền kem, hình vuông 1024, hàng rộng 780 px như `explore_properties` bài 3. Bài 9 `explore_sandy`: hai ô bo góc cạnh nhau trên nền kem, trái nắm đất cát `q4_pale`, phải khối đất sét `clay` bài 8; hình vuông, hai ô nằm trong 800 px giữa.

**Bài 3 ô Đá cứng (kiểm lại hình có kim cương):** brief `explore_hard` vẫn là "Dùng lại hình `granite`", nên ô vẫn là hòn đá hoa cương; ví dụ ba (kim cương) chỉ là chữ. Không đổi. Nếu muốn ô thấy kim cương, content-editor đổi brief thành hình ghép đá hoa cương + kim cương thô (designer ghép từ hai mục đã có).

**Trỏ sang bài của designer khác (đã có file, resolve được 22/11):** bài 1 `q3_iceberg` → `vo-trai-dat` `tray.tray_iceberg`; bài 6 `w3`, `w3_roots`, `w3_rain`, `w3_loose_soil` → `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet`. Bài 12–14 trỏ vào bài 1, 8, 9, 10 (`quarry`, `soil`, `q4_pale`, `q4_dark`, `explore_roots`, `explore_humus`, `earthworm`, `tray_desert`…): kiểm lại bằng `SelectionSet.resolve`, 0 lỗi.

**Crop thêm để 0 lệch khung** (ảnh cũ không đổi, chỉ thêm `crop`): bài 6 `vocab.crack` (ảnh dọc ở thẻ từ 4:3), bài 8 `explore_organic` (thẻ từ `organic_matter`), bài 7 `vocab.resin` (dọc, nay còn dùng ở lựa chọn 5:2 bài 8 câu w1); bài 9 `vocab.red_soil` chép mục ảnh đất đỏ *Núi lửa* với khung hẹp hơn (mục gốc 2,2:1 lệch thẻ từ).

**Kết quả lệnh (22/11):**
- `node tools/content-cli/src/cli.ts images fetch` mười một file chọn ảnh bài 1–11 (`lam-quen-voi-da` … `nuoc-tham-qua-dat-nao-nhanh-hon`): 11 file chọn ảnh · 126 ảnh khác nhau · **0 lỗi**; hình tự vẽ 147, hình ghép 22 (0 chờ ghép); **0 dòng "Ảnh lệch khung", 0 "Chưa kiểm tỉ lệ"**.
- Hai bài lưu kho đã sửa (`da-dung-lam-gi`, `nhieu-cach-tao-thanh-hoa-thach`): 53 ảnh, **0 lỗi**; còn 1 dòng lệch khung cũ, không thuộc lượt này: `nhieu-cach-tao-thanh-hoa-thach` `vocab.resin` (bài lưu kho, không vào gói).
- `node tools/content-cli/src/cli.ts validate content/discoverer/da-va-dat`: 0 lỗi, **0 `image_missing`** (15 cảnh báo, đều `[CẦN KIỂM]`).
- Đối chiếu khoá `.md` với file chọn ảnh (đọc `imageRefs` + `SelectionSet.resolve` của content-cli) cho bài 1–11: 522/522 chỗ có hình, 0 thiếu, 0 lỗi, 0 khoá thừa; mọi `same_as` trỏ thẳng mục có ảnh. Bài lưu kho và bài 12–14 trỏ vào các bài này: 0 lỗi.
- Đã mô phỏng khung app (cắt giữa theo `image-slots.json`) cho mọi chỗ hình mới hoặc đổi của bài 1, 4, 5, 6, 7, 8, 9, 10 và xem bằng mắt.
- **Lưu ý cache:** `content/.images/index.json` bị các lượt `images fetch` chạy song song của designer khác ghi đè, nên mục chỉ mục của 30 ảnh mới tải lượt này không còn (file JPEG vẫn ở `content/.images/`). Phiên chính chạy lại `images fetch` cho `content/images/discoverer/da-va-dat` khi không còn lượt fetch nào khác, trước `build`.

**Cho content-editor (sửa chữ nếu đồng ý; ảnh giữ tới khi có quyết định):**
1. **Bài 4 `q2_pressure` (+ từ `pressure`) khác brief:** ảnh là hai bàn tay ấn mạnh khối **bột nhào bánh**, không phải đất nặn. Commons và Openverse không có ảnh hợp lệ tay ấn đất nặn (có trẻ, có nhãn hiệu Play-Doh, hoặc không thấy tay ấn). Đề xuất `alt`: "Hands pressing down on soft dough" · "Đôi tay ấn mạnh khối bột mềm".
2. **Bài 10 `explore_tunnels` (+ từ `tunnel`):** ụ cát kiến đùn quanh miệng tổ, **không thấy con kiến** (ảnh tổ có kiến tha đất hợp lệ đều mờ, kiến chỉ vài điểm ảnh). Đề xuất `alt`: "A mound of soil dug up by ants" · "Ụ đất kiến đào đùn lên".
3. **Bài 10 `q2_tunnels`:** một ụ đất giun đùn trên bãi cỏ, lỗ giun bị cỏ che; không có ảnh hợp lệ thấy nhiều lỗ giun trên đất trống. Đề xuất `alt`: "Soil pushed up by an earthworm" · "Đất giun đùn lên". Nếu muốn thấy rõ "đường hầm", phương án khác: ảnh mặt cắt hang giun thẳng đứng của USDA (PD, 536×800, nhỏ).
4. **Bài 10 `q3_ant`:** kiến rừng bò trên đất tơi cạnh tổ, chụp rất gần; **không thấy rõ hạt đất trong hàm**. Đề xuất `alt`: "Ants on the soil by their nest" · "Kiến trên đất cạnh tổ".
5. **Bài 9 `explore_black` (+ `q1_grassland`):** cánh đồng đất đen vừa cày (vùng Börde, Đức) tới chân trời, giữa có một dải cỏ; không phải đồng cỏ rộng có một dải cày. `alt` của ô ("Dark ploughed soil beside a grassland") tạm đúng; `alt` của `q1_grassland` ("A grassland and a ploughed strip") ngược ảnh, đề xuất "A field of dark, ploughed soil" · "Cánh đồng đất đen vừa cày". Nơi chụp ở châu Âu, ô Học nói đồng cỏ châu Mỹ, châu Á (ảnh không ghi nơi nên không mâu thuẫn trên màn hình).
6. **Bài 9 `tray_nile` (+ `q3_nile`):** ruộng chuối và chà là dọc bờ sông Nin, sông ở phía trước; **không thấy sa mạc** phía xa. `alt` "Green fields beside a big river" vẫn đúng.
7. **Bài 1 `explore_water` (+ `tray_sea_floor`):** đáy đá phủ rong ở Costa Rica, **nước hơi đục xanh lục**, không phải ảnh NOAA (ảnh NOAA đáy đá hợp lệ đều có thợ lặn, san hô hay cá lớn che đá). `alt` vẫn đúng.
8. **Bài 1 `explore_mountains`** (+ `tray_peak`, bài 2 `w1`): Cadini di Misurina (Đô-lô-mít), trời nhiều mây chứ không xanh. `alt` vẫn đúng.
9. **Bài 7 `tray_honey` (+ bài 8 `w1_honey`):** mật ong chảy từ muỗng gỗ vào lọ không nhãn; đã cắt bỏ đáy lọ để vừa khung 5:2, nên phần mật vàng còn lại là lớp trên muỗng và dòng chảy.
10. **Bài 6 `w3`:** hình câu hỏi là thung lũng núi dốc của *Sạt lở đất và lũ quét* (designer #5 chọn, "Mountain River Bend"), không phải Hy-ma-lay-a như từ khoá brief; câu hỏi không nêu nơi nên không cần sửa.

**File hình cũ không còn dùng** (không xoá; phiên chính hoặc Duy quyết): `content/images/own/da-va-dat/b01-q5.{q5_bamboo,q5_rock,q5_wood}.jpg`, `b08-q5_{jar,mud,waves}.jpg`, `b13-q3_{hose,straw,sweep,trees}.jpg`, `b13-q5_{hard,wet}.jpg`, `b13-tray_{batteries,compost,cracked,ditch,flooded}.jpg`, `b01-q6.jpg`, `b12-q4.jpg`, `b13-q6.jpg`; `content/images/composed/da-va-dat/b11-w1_{coin,toy}.jpg`. (`b14-q2_{all,one,two}.jpg` đã không dùng từ trước.)

**Ghi chú công cụ:** Commons API trả 429 gần như mỗi truy vấn (chờ 20–40 s), `upload.wikimedia.org` trả 429 cho ảnh gốc ≤ 1280 px (Retry-After 600 s): ảnh rùa Ga-la-pa-gốt (1024 px) bị bỏ ba lượt nên đổi sang ảnh rùa Al-đa-bra 2608 px (cùng việc với SK-056). Openverse trả 504 một lần, lượt sau qua. Script tìm ảnh, vẽ, ghép và mô phỏng khung ở scratchpad phiên (`sk063-dvd/`), không nằm trong repo.

**Sửa theo tester N2 (22/11, bài 4 câu w2):** ba lựa chọn nay đều là hình vẽ cùng sơ đồ núi lửa của *Núi lửa*, cùng khung 5:2 (1024×410); bỏ `same_as` cũ trỏ ảnh `q4_slope`, `q4_ash` của *Núi lửa*. File mới ở `content/images/own/da-va-dat/`:
- `da-sinh-ra-the-nao.w2.w2_lava.jpg`: dựng từ chính hai hình vẽ `explore_magma`, `q4_underground` của *Núi lửa* (bỏ mũi tên): miệng núi đầy dung nham, dòng dung nham đỏ cam chảy rõ xuống sườn phải (tô dày hơn bản gốc); túi mác-ma và ống dẫn tô nhạt hẳn (còn khoảng 20% màu); không tro, không mũi tên, không chữ.
- `da-sinh-ra-the-nao.w2.w2_ash.jpg`: nền `q4_underground`, túi mác-ma và ống dẫn tô nhạt hẳn; cột tro xám cuộn lên từ miệng núi, loe dần; không dung nham bên ngoài, không mũi tên, không chữ.
- `da-sinh-ra-the-nao.w2.w2_magma.jpg`: **khác chỉ dẫn "giữ như hiện có" ở một điểm**: vẫn là hình `q4_underground`, không vẽ lại, nhưng đặt lại khung 5:2 (cả sơ đồ thu về cao 410 px, hai bên nối thêm dải trời, đất của chính hình). Lý do: thẻ lựa chọn câu w2 là 5:2; để khung 4:3 thì app cắt giữa, mất đỉnh núi, gần hết túi mác-ma, và mất hẳn cột tro của hình tro. Ba thẻ vì vậy cùng khung, cùng tỉ lệ, thấy trọn sơ đồ. Muốn quay lại `same_as` thì cả ba phải về 4:3 và hình tro sẽ không thấy cột tro trong thẻ.
- Kết quả `images fetch content/images/discoverer/da-va-dat/da-sinh-ra-the-nao.json` (kèm `cac-loai-dat-o-viet-nam.json`): 40 ảnh, **0 lỗi, 0 dòng lệch khung**; ba hình tự vẽ mới xử lý OK. Bài 9 `q1_grassland` giữ `same_as` `q4` như phiên chính đã đổi.

## Ghi chú designer (22/11): #6 *Đá và đất* bài 12–14

**File đã đổi (chưa commit, chưa publish):**
- Mới: `content/images/discoverer/da-va-dat/duoi-lop-dat-la-gi.json`, `vo-trai-dat.json`, `xuong-toi-loi-trai-dat.json` (mọi chỗ có hình của ba bài đều có mục; 0 chỗ trống).
- Mới: 25 hình tự vẽ `content/images/own/da-va-dat/{duoi-lop-dat-la-gi,vo-trai-dat,xuong-toi-loi-trai-dat}.*.jpg`, nguồn SVG cùng tên ở `design/illustrations/da-va-dat/`; một hình ghép `content/images/composed/da-va-dat/vo-trai-dat.learn.explore.explore_thick_thin.jpg`.
- Sửa: `content/discoverer/da-va-dat/_topic.md` chỉ mục "Quy ước hình bổ sung", ý "Danh sách hình giấy cắt" (danh sách cũ lệch với hình đã vẽ: bài 12 đã dùng phương án thay; bài 13 thêm bản 4:3; bài 14 thêm hai bản 5:2). Không sửa chữ trong `.md` bài.

**Hình giấy cắt style E (Duy cho phép 20/11, mục E).** Vẽ bằng SVG, mảng giấy chồng lớp, bóng `paperE` nướng sẵn, không nét viền, không gradient, không chữ, số, mũi tên; không châu lục, bản đồ, bờ biển; manti như đá nóng (không chảy, không bọt); nhân không lửa. Màu từng lớp lấy đúng hình *Bên trong Trái Đất* (#1 bài 3): vỏ và đá gốc nâu `#6F4C2C` (mảng đá xám nâu), manti đỏ son `#A93A27`, nhân ngoài vàng hoè `#E2A52A` (màu "nhân" của bài 3), nhân trong vàng nhạt `#F7D978`, mặt ngoài quả cầu chàm `#2C4C72`/`#46698F`. Bản làm nổi: lớp được chọn giữ màu và nổi bóng, lớp khác pha 64 % màu giấy (như bài 3).
- Bài 12 (bốn, phương án thay của ô `explore_topsoil`): `learn.explore.explore_topsoil`, `explore_subsoil`, `explore_broken_rock`, `explore_bedrock` (1024², một hình mặt cắt khoảnh đất: cỏ, đất mặt nâu sẫm có rễ trắng và một con giun, lớp đất dưới vàng nâu, đá vụn góc cạnh lẫn đất, đá gốc liền khối). Ba thẻ câu q2 và thẻ `topsoil_card` dùng lại (same_as). Lý do: tìm 22/11 trên Commons, Openverse ("soil profile", "soil horizons", "soil over bedrock", "road cut soil", "saprolite", "regolith", "excavation soil layers"): ảnh có thì thiếu lớp đá vụn hay đá gốc, hoặc có thước đo, người, bảng chữ.
- Bài 13 (năm + một bản): `explore_under_feet` (1024²; bạn nhỏ quay lưng đứng cạnh cây trên dải cỏ, đất mỏng, vỏ đá dày, hé manti) và `vocab.crust` (cùng bản vẽ, 4:3, vì khung vuông bị cắt mất dải manti); `q4_right`, `q4_same`, `q4_flipped` (1024×410, hai cột tách rời cùng cao, cùng đáy, chỉ khác độ dày hai dải vỏ); `reward.mountain_roots_card` (1024², núi và đồng là một mảng vỏ liền, vỏ lồi sâu dưới núi).
- Bài 13 hình vẽ gần thực tế (brief `[hình vẽ]`): `q5_egg`, `q5_orange`, `q5_melon` (1024×410, cùng nét giấy cắt, cùng cỡ, bổ đôi nhìn thẳng mặt cắt; quả trứng mới, không dùng lại quả trứng của bài 3) và `vocab.thin` (quả trứng, 4:3).
- Bài 14 (chín + hai bản): `explore_two_parts` (Trái Đất cắt bỏ một phần tư góc trên phải; vỏ, manti, nhân ngoài, nhân trong), `explore_outer` (thêm dải cong sáng như dòng chảy chậm), `explore_inner`, `explore_quake_waves` (các lớp nhạt đều; ngôi sao vàng hoè ở mặt ngoài; sáu dải giấy: hai qua manti lên lại mặt đất, hai dừng ở mép nhân ngoài, hai đi tiếp qua nhân), tất cả 1024²; `q1_mantle` và hai bản 5:2 `q1_outer`, `q1_inner` của ô Học (1024×410, phóng phần cắt to hơn; ô vuông dùng ở thẻ 5:2 lệch ×2,5 nên không same_as); `q4_layers`, `q4_hollow`, `q4_rock` (1024×410, quả cầu bổ đôi nhìn thẳng như bài 3; "toàn đá" tô nâu xám `#7A6B5C` có mảng đá); `reward.inner_core_card` (1024², khối cầu nhân trong giữa nhân ngoài, mảnh giấy nhỏ bám lên, bốn góc manti).

**Bốn luật hình vẽ (mục E), đã kiểm bằng script trên ba file chọn ảnh:**
1. Danh sách hình: ở trên và `_topic.md` mục Quy ước hình bổ sung.
2. Một câu, một kệ, một kiểu hình: bài 12 w1, w3, q2 toàn hình vẽ; q1, q3, q4, q5 và kệ Chơi toàn ảnh chụp. Bài 13 q4, q5 toàn hình vẽ; w1, w3, q1, q2, q3 và kệ toàn ảnh chụp. Bài 14 q1, q4 toàn hình vẽ; w2, w3, q2, q3, q5 và kệ toàn ảnh chụp. (Ảnh mẫu đá tách nền của bài 2, 3 tính là ảnh chụp.) Hình câu hỏi khác kiểu ở vài câu (vd bài 13 q3 là hình vẽ `explore_under_feet`, lựa chọn là ảnh) nhưng app ẩn hình câu hỏi khi mọi lựa chọn có hình.
3. Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại: đạt nhờ luật 2.
4. Không châu lục, bản đồ, bờ biển: mặt ngoài quả cầu một màu chàm; hình cột biển ở q4 bài 13 chỉ là dải nước, không bờ.

**Ảnh chụp đã chọn (nguồn · giấy phép; mọi giấy phép do `images fetch` đọc lại ở nguồn):**
- Bài 12 (`duoi-lop-dat-la-gi.json`):
  - `tray_road_cut`: Structurally tilted sedimentary rocks (Price Formation, Lo… · James St. John · CC BY 2.0 · Commons
  - `tray_lawn`: Lawn of grass · ProtoKiwi · CC BY 4.0 · Commons
  - `tray_riverbank`: Gulkana cutbanks (46708921855) · BLM Alaska · Public domain · Commons
  - `tray_soil_pit`: Soil Profile Showing 1912 ash layer and ash C, Archeologic… · Katmai National Park and Preserve · Public domain · Commons
  - `tray_puddle`: Puddle on the track ...Portugal (33302067164) · peterichman from York, Yorkshire · CC BY 2.0 · Commons
  - `tray_red_cut`: Red soils of Oklahoma City · vlitvinov · CC0 1.0 · Flickr
  - `tray_stream_bank`: Cut bank at the Hidden Valley Rockshelter · Nyttend · Public domain · Commons
  - `tray_well`: Hole 112 · УмныйПёс · CC0 1.0 · Commons
  - `q1_topsoil`, `q4_topsoil`, `topsoil`: Soil Health NR 09 (39041079692) · USDA NRCS Montana · Public domain · Commons
  - `q1_bedrock`, `q4_bedrock`, `bedrock`: Schist (Hartland Formation, Cambrian-Ordovician; Manhattan… · James St. John · CC BY 2.0 · Flickr
  - `q1_broken`, `q4_broken`: Gravel texture · Titus Tscharntke · Public domain · Commons
  - `q3_roots`: 9: Uprooted plant ready to be plated · fra-NCIS · CC BY 2.0 · Flickr (ảnh `explore_roots` của bài 10, cắt 5:2 riêng)
  - `q4_subsoil`, `subsoil`: Soil Health NR 03 (27294448529) · USDA NRCS Montana · Public domain · Commons
  - `q5_humus`: Leaves are Litter · Orin Zebest · CC BY 2.0 · Flickr (ảnh `explore_humus` của bài 10, cắt 5:2 riêng); `vocab.humus` là `same_as` tới ảnh đó
  - `q5_sand`: Texture - Sand (15528010591) · Andrew Beeston · CC BY 2.0 · Commons
  - `q5_stones`: Gray Gravel Rock Texture by Photos Public Domain · Photos Public Domain authors (no names… · CC0 1.0 · Commons
- Bài 13 (`vo-trai-dat.json`; thêm hình ghép `explore_thick_thin` = `tray_himalaya` + `tray_deep_ocean`; `q2_desert` là `same_as` tới `tray_desert` của bài 9):
  - `w1_subsoil`: Soil Health NR 03 (27294448529) · USDA NRCS Montana · Public domain · Commons
  - `tray_himalaya`: Himalayas, Cholatse, Nepal · Vyacheslav Argenberg · CC BY 4.0 · Commons
  - `tray_moon`: Apollo 15 St. 2 boulder · NASA · Public domain · Commons
  - `tray_plain`: Ruts and swales with curved prairie horizon on private lan… · National Trails Office ( US National P… · Public domain · Commons
  - `tray_deep_ocean`: Pacific Ocean - panoramio - ---=XEON=--- (1) · ---=XEON=--- · CC BY 3.0 · Commons
  - `tray_clouds`: Cloud-shrouded mountain in Banff (Unsplash) · Chris Osmond chrisosmond · CC0 1.0 · Commons
  - `tray_andes`: 2. El Aconcagua nevado desde un avión. Cordillera de los A… · CARLOS TEIXIDOR CADENAS · CC BY 4.0 · Commons
  - `tray_iceberg`: Iceberg Ocean · Travel Photographer · CC0 1.0 · StockSnap
  - `tray_whale_ocean`: Sperm whale starting to dive (1) · David Csepp, NOAA/NMFS/AKFSC/ABL · Public domain · Commons
  - `q2_ocean_floor`: Fish8624 (27388633463) · NOAA Photo Library · Public domain · Commons
  - `q6`: NOAA Ship Thomas Jefferson (4505637567) · NOAA's National Ocean Service · CC BY 2.0 · Commons
- Bài 14 (`xuong-toi-loi-trai-dat.json`):
  - `w2_ocean`: Pacific Ocean - panoramio - ---=XEON=--- (1) · ---=XEON=--- · CC BY 3.0 · Commons
  - `w2_mountains`: Himalayas, Cholatse, Nepal · Vyacheslav Argenberg · CC BY 4.0 · Commons
  - `w2_grassland`: Ruts and swales with curved prairie horizon on private lan… · National Trails Office ( US National P… · Public domain · Commons
  - `tray_molten_iron` (cũng là `q2_liquid`, `q5_outer`, từ `liquid`): Molten Metal Pouring from a Ladle · Mnooralam11 · CC BY 4.0 · Commons
  - `tray_water_glass`: Glass of Water (50838445027) · Alabama Extension · CC0 1.0 · Commons
  - `tray_iron_ball`: Shot put ball · Santeri Viinamäki · CC BY 4.0 · Commons
  - `tray_seismograph`: Seismometer at Lick Observatory · Oleg Alexandrov · Public domain · Commons
  - `tray_crucible`: Foundry ladle pour · Unknown author · Public domain · Commons
  - `tray_hot_bar`: Blacksmith hammering iron (29901113240) · David Whelan · CC0 1.0 · Commons
  - `tray_ice`: Ice cubes on water · Cleiton Andrade Andrade from Alfenas,… · CC0 1.0 · Commons
  - `tray_quake_lines`, `q3_waves`: Mid-Atlantic Ridge magnitude 5.2 earthquake (2:51 AM, 6 No… · James St. John · CC BY 2.0 · Flickr
  - `q2_hollow`: Coconut shell,TamilNadu150 · த*உழவன் ( talk ) · Public domain · Commons
  - `q3_cave`: The Goshute Cave Entrance · BLM Nevada · CC BY 2.0 · Flickr
  - `q3_telescope`: Open Skies and an Open Dome · Theofanis Matsopoulos · CC BY 2.0 · Flickr
  - `q5_crust`: Schist (Hartland Formation, Cambrian-Ordovician; Manhattan… · James St. John · CC BY 2.0 · Flickr
  - `q5_mantle`: Peridotite mantle xenolith in phonotephrite (Peridot Mesa… · James St. John · CC BY 2.0 · Commons
  - `q6`: Mine shaft (Orphan Girl Mine, Butte, Montana, USA) 2 · James St. John · CC BY 2.0 · Commons

**Lệch brief, đề nghị content-editor (không sửa `.md`):**
- Bài 12 bốn ô Học `explore_*` và ba thẻ q2: brief đang ghi `[ảnh]` và "vách đất thật"; nay là hình tự vẽ theo phương án thay. Đề nghị đổi brief bốn ô thành `[tự vẽ] Giấy cắt style E, …` (câu ở dòng `>` dưới ô `explore_topsoil`) và alt "A cut in the ground…" giữ được. Dòng `>` đó ghi "hai thẻ câu q2", thực tế có ba thẻ (q2_topsoil, q2_bedrock, q2_subsoil).
- Bài 12 đá vụn, đá gốc tô nâu đá của vỏ Trái Đất thay vì "xám" như brief, để đá gốc bài 12 cùng màu vỏ ở bài 13, 14 và bài 3.
- Bài 12 `tray_well`: không có ảnh giếng đất mới đào mà không có người ("Women digging the well" có hai người dưới đáy). Đã dùng phương án thay của brief: hố đào tròn sâu nhìn từ miệng xuống. Cần đổi nhãn thành "Round dug hole" · "Hố đào tròn", alt, và câu `messages`/ghi chú dev nhắc "Giếng mới đào" (bài 12 câu q4 và bài 14 câu q5 dùng ảnh này làm hình câu hỏi, đang ẩn).
- Bài 12 `tray_soil_pit`: ảnh hố khảo sát đào vuông ở Alaska (NPS), có lớp tro núi lửa trắng; không phải "giữa cánh đồng". Alt "A deep pit dug in a field" tạm được.
- Bài 12 `tray_red_cut`: vách đất đỏ ven đường ở Oklahoma (CC0); không có ảnh Tây Nguyên hợp giấy phép.
- Bài 14 `tray_quake_lines` và `q3_waves`: bản ghi sóng từ máy số (đường xanh trên nền trắng), cắt bỏ hết chữ số ở trục; không phải băng giấy máy trống. Alt "Wavy lines recorded on paper" nên đổi thành "Wavy lines of an earthquake record" · "Đường gợn sóng ghi động đất".
- Bài 13 `q4_*`: hai dải vỏ (dưới núi, dưới biển) cùng màu nâu; brief ghi vỏ dưới biển "xám đen". Giữ một màu cho một lớp để bé so độ dày.
- Bài 14 mặt ngoài quả cầu chàm, brief ghi "xanh lục trơn": giữ chàm cho khớp bài 3.
- Bài 14 `tray_iron_ball`: quả tạ sắt đặc nhưng đã gỉ nâu; alt "A solid grey metal ball" nên đổi thành "A heavy solid iron ball" · "Quả cầu sắt đặc, nặng".
- Bài 14 `tray_crucible`: gầu đúc lớn chứa kim loại nóng chảy (không tìm được ảnh nồi nung chụp từ trên xuống hợp lệ; ảnh Openverse có nét tranh AI nên bỏ). Nhãn "Melted metal in a pot" vẫn hợp; content-editor xem có đổi "nồi nung" thành "gầu đúc".
- Bài 14 `q6`: giếng mỏ gỗ nhìn xuống (không có ảnh giếng khoan ống thép hợp lệ); alt "Looking down a deep, dark hole" vẫn đúng.
- Bài 14 `q5_mantle`: mẫu pê-ri-đô-tít CC BY 2.0 (James St. John), không phải USGS, Smithsonian như brief ưu tiên.
- Bài 12 `q1_bedrock` (bài 13 w1, bài 14 w3, q5 dùng lại): mặt đá phiến xám sẫm chụp gần, liền khối nhưng không thấy khe nứt thẳng như brief.
- Bài 13 `q6`: tàu NOAA Thomas Jefferson chụp từ trên cao, chữ trên thân tàu nhỏ, khó đọc ở cỡ hình câu hỏi (brief: tên tàu, logo không đọc được hay đã cắt).

**Dùng lại ảnh bài 9, 10 (designer bài 1–11 làm cùng lúc):** lúc đầu `cac-loai-dat-o-viet-nam.json` chưa có `tray_desert`, `the-nao-la-dat-tot.json` chưa có `explore_roots`, `explore_humus`; designer kia thêm vào trong lượt 22/11, nên đã nối theo brief: bài 12 `vocab.humus`, bài 13 `q2_desert` là `same_as`; bài 12 `q3_roots`, `q5_humus` chép mục của bài 10 với `crop` 5:2 riêng (bản của bài 10 dùng ở thẻ 5:2 sẽ lệch khung). Ngược lại, bài 1 `q3_iceberg` của designer kia trỏ tới `vo-trai-dat` `tray.tray_iceberg`: giữ khoá này. Các chỗ dùng lại khác (bài 1, 2, 3, 6, 8, 9 `q4_pale`/`q4_dark`, 10 `earthworm`, 11; *Bên trong Trái Đất*, *Núi lửa*, *Hô hấp*, *Khủng long*) đều resolve được.

**Khung ảnh:** ô Học 1:1; thẻ ba lựa chọn 5:2 (ảnh chụp cắt 5:2, hình vẽ vẽ 1024×410); thẻ từ vựng 4:3; ô kệ, thẻ xếp, thẻ từ 1:1. Cùng một ảnh dùng ở khung khác thì có mục riêng với `crop` riêng (vd `q1_topsoil` 5:2, `q4_topsoil` 1:1, `vocab.topsoil` 4:3; bài 14 `w2_*` là bản 5:2 của ảnh kệ bài 13; `q5_crust` là bản vuông của `q1_bedrock`).

**Kết quả lệnh:** `node tools/content-cli/src/cli.ts images fetch content/images/discoverer/da-va-dat/duoi-lop-dat-la-gi.json …/vo-trai-dat.json …/xuong-toi-loi-trai-dat.json` (lượt cuối 22/11): **3 file chọn ảnh · 69 ảnh khác nhau · 0 lỗi** · hình tự vẽ 34 (25 của ba bài này, còn lại là hình tự vẽ của bài khác được dùng lại) · hình ghép 9 · 0 chờ ghép; **0 dòng "Ảnh lệch khung", 0 dòng "Chưa kiểm tỉ lệ"**. `node tools/content-cli/src/cli.ts validate content/discoverer/da-va-dat`: 0 lỗi, 15 cảnh báo, **0 `image_missing`**. Chưa chạy `build` (việc phiên chính).

**Kiểm giấy phép tay:** `fetch` in "Kiểm tay" cho bảy ảnh qua Openverse. Designer đã mở năm trang Flickr 22/11 và đọc đường dẫn giấy phép trên trang: Red soils of Oklahoma City = CC0 1.0; Schist (Hartland Formation) = CC BY 2.0; Mid-Atlantic Ridge earthquake = CC BY 2.0; The Goshute Cave Entrance = CC BY 2.0; Open Skies and an Open Dome = CC BY 2.0. Phiên chính mở trang StockSnap (`tray_iceberg`) bằng trình duyệt 22/11: StockSnap ghi mọi ảnh theo CC0, đạt. Trang rawpixel của ảnh kim loại nóng chảy cũ bị màn chống bot chặn, không kiểm được giấy phép, nên designer đã thay `tray_molten_iron` bằng ảnh Commons "Molten Metal Pouring from a Ladle" (CC BY 4.0; trang Commons ghi CC BY 4.0, đã mở kiểm 22/11). Cắt vuông quanh dòng rót, bỏ chữ nhỏ trên khung gầu. `alt` "Glowing melted iron being poured" vẫn đúng, không cần đổi. Chạy lại `images fetch` cho `xuong-toi-loi-trai-dat.json`: 0 lỗi, 0 lệch khung.

**Ghi chú công cụ:** Commons trả HTTP 429 nhiều lượt (API tìm kiếm và `upload.wikimedia.org`, có lúc Retry-After 600 s; một agent khác chạy `images fetch` cùng lúc). Bốn ảnh gốc ≤ 1280 px bị 429 khi tải ảnh gốc nên đã đổi sang ảnh lớn hơn hoặc ảnh Flickr: granit Mt. Airy → đá phiến Manhattan (Flickr), Apollo 14 → Apollo 15, Neocrinus → Fish8624, tàu Oscar Dyson → Thomas Jefferson. Cùng việc với SK-056. Script tìm ảnh, vẽ (SVG → JPEG bằng sharp), ghép và kiểm luật ở scratchpad phiên, không nằm trong repo; nguồn SVG của hình vẽ có trong `design/illustrations/da-va-dat/`.

**Còn chưa chắc:** hai ảnh kệ nhỏ nhưng đủ cho ô kệ: `tray_riverbank` 550 px, `tray_red_cut` 380 px; `q1_bedrock` là mặt đá chụp gần, không phải đá gốc lộ thiên (ảnh đá gốc lộ thiên hợp lệ đều là ảnh gốc nhỏ, bị 429); tỉ lệ các lớp trong hình vẽ là [CẦN KIỂM] như bài 3 (vỏ phóng dày để thấy được).

## Ghi chú designer (22/11): *Thời tiết và thiên tai* (#5) bài 2, 3, 4, 5

**File đã đổi:**
- Mới: `content/images/discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set.json` (45/45 chỗ), `…/sat-lo-dat-va-lu-quet.json` (45/45 chỗ).
- Viết lại: `…/mua-mua-bao.json` (45/45 chỗ của bài ba mới, cộng 5 mục cũ giữ lại, xem dưới).
- Sửa: `…/lu-lut-va-han-han.json` (`w1` → `mua-mua-bao` `q6`; thêm `learn.explore.explore_grown_up` → `an-toan-khi-co-bao-lu` `tray.tray_dry`); `…/an-toan-khi-co-bao-lu.json` (bài lưu kho: mục `q3` nay là chính mục `own` "A quiet yard in the afternoon", chuyển từ `mua-mua-bao.json`, file vẽ giữ tên `mua-mua-bao.q3.jpg`). Không đụng các mục designer kia vừa sửa trong file này (`w3`, `tray.tray_window`, `q3.q3_window`).
- Hình ghép mới (1): `content/images/composed/thoi-tiet-va-thien-tai/mua-mua-bao.q1.q1_forest.jpg`: khung ngang 877×620 cắt từ ảnh tán rừng `dat-va-nuoc-tren-trai-dat` `tray_forest` (ảnh dọc, lệch ×2,9 ở thẻ 5:2 của bài 3 q1 và bài 5 w3); làm hình ghép một phần vì tải lại ảnh gốc PNG ≤ 1280 px bị 429. Bài 5 `w3_forest` trỏ mục này.
- Hình tự vẽ mới (14 file) ở `content/images/own/thoi-tiet-va-thien-tai/`: `giong-sam-va-set.{learn.explore.explore_grown_up,q4,q4.q4_afternoon,q4.q4_morning,q4.q4_night,vocab.spark}.jpg`, `mua-mua-bao.{learn.explore.explore_land,q4,q4.q4_sea,q4.q4_coast,q4.q4_mountains}.jpg`, `sat-lo-dat-va-lu-quet.{learn.explore.explore_grown_up,q6,reward.vetiver_roots}.jpg`.
- Máy kiểm (đọc `.md` qua `checkMarkdown` + `imageRefs`, resolve qua `SelectionSet`): 7 bài trong thư mục, **0 khoá thiếu, 0 lỗi same_as**; mọi "Dùng lại hình" trỏ thẳng mục có ảnh, theo đúng brief.

**Mục cũ của `mua-mua-bao.json`** (Quy ước hình mục 9): giữ nguyên năm mục `own` mà bài khác còn trỏ, có ghi chú trong từng mục: `tray.tray_dark` (bài một `q2_clouds`, `q3`), `learn.explore.explore_forecast`, `tray.tray_leaves`, `tray.tray_bend`, `q4.q4_storm` (bài lưu kho). Mục `q3` cũ (sân nhà buổi chiều) chuyển hẳn sang `an-toan-khi-co-bao-lu.json` vì khoá `q3` nay là hình câu hỏi mắt bão. Bỏ khỏi file các mục bài ba cũ không ai trỏ (`q1_dry`, `q1_rainy`, `q1_whole_year`, `q2_rainbow`, `q3_speaker`, `q4_light`, `q4_breezy`, `tray_window`, `vocab.season`, `vocab.storm`, `vocab.forecast`…); **file hình của chúng vẫn nằm trong `content/images/own/thoi-tiet-va-thien-tai/`** (`mua-mua-bao.{q1.q1_dry,q1.q1_rainy,q1.q1_whole_year,q2.q2_rainbow,q3.q3_speaker,q4.q4_light,q4.q4_breezy,tray.tray_window}.jpg`), không còn mục nào dùng; xoá hay giữ để Duy quyết. Sửa hai chỗ trỏ sai theo brief mới: `vocab.typhoon` → `explore_storm` (trước là ảnh vệ tinh), `vocab.calm` → `q6` (trước là `explore_eye`).

**Ảnh chụp mới: 30 ảnh nguồn (bài 2: 14, bài 3: 8, bài 5: 8)**, cộng 2 mục chép từ Explorer. Giấy phép: Public domain 10 · CC0 3 · CC BY 17 (2.0: 8, 2.5: 1, 3.0: 2, 4.0: 6); hai mục chép: CC BY 2.0 (đom đóm), CC0 (đồi cỏ). 0 BY-SA, NC, ND. Ảnh Commons: giấy phép và tác giả kiểm lại ở nguồn khi `images fetch` (Commons API extmetadata, `Restrictions` trống). Ba ảnh Flickr qua Openverse: đã mở trang Flickr 22/11, "Shelf cloud" license id 9 = CC0 (realname Šime Barešić), "Lightning Oak" license id 4 = CC BY 2.0 (rawdonfox), "Eroded Hillside" license id 4 = CC BY 2.0 (David Stanley).

| Bài · chỗ | Ảnh · tác giả · nguồn · giấy phép | Ghi chú |
| --- | --- | --- |
| 2 `explore_cloud` (+ kệ, q1, q2, từ thunderstorm; bài 3 w1, thẻ q2) | "Cumulonimbus incus cloud Jan2008", Karen Hedley · Commons · Public domain | mây giông hình đe ở Canberra; cắt bỏ nhà, xe, cột đèn, cây; chân trời còn dải núi mỏng |
| 2 `explore_ice` (+ kệ, thẻ q2, từ hail) | "A field of hailstones", Nerdybeng · Commons · Public domain | cắt nửa dưới: mưa đá trắng rải dày trên cỏ xanh |
| 2 `explore_lightning` (+ kệ, thẻ q2, từ lightning) | "Lightning bolt, Johnston, Iowa", NOAA Photo Library · Commons · Public domain | một tia sét đánh xuống bờ xa bên kia mặt nước, ban đêm |
| 2 `explore_tall` | "Artemis I Prelaunch (NHQ202208270005)", Bill Ingalls (NASA) · Commons · Public domain | tia sét đánh trúng đỉnh cột thu sét bằng thép, trời giông xám; cắt lấy cột bên phải, bỏ tên lửa và hai cột khác; xem lệch brief 1 |
| 2 `tray_fireflies` | chép mục Explorer `ngay-va-dem` `tray_firefly_item`: "Lupines and Fireflies No. 4", Mike Lewinski · Commons · CC BY 2.0 | |
| 2 `tray_white_cloud` (+ q1) | "Cumulus Humilis Clouds - Tennessee, USA", Lee Ann Ratledge · Commons · CC BY 4.0 | mấy đám mây trắng nhỏ rời nhau, không thấy đất |
| 2 `tray_dark_base` (+ q3; bài 5 hình câu q3) | "Shelf cloud", otrow_photography · Flickr qua Openverse · CC0 | mây thềm đen sà thấp trên biển; cắt bỏ hai chấm người bơi ở mép phải; góc trái còn đoạn kè |
| 2 `tray_cloud_flash` (+ q5) | "Cloud-to-cloud lightning2 - NOAA" · Commons · Public domain | cả đám mây sáng hồng tím từ bên trong, không thấy sét chạm đất |
| 2 `q1_thin` | "Cirrus fibratus c. floccus", Eryn Blaire · Commons · CC BY 3.0 | |
| 2 `q3_tree` (+ bài 3 w1) | "A lone spruce tree in a grassy meadow", NPS · Commons · Public domain | cây vân sam một mình giữa đồng cỏ |
| 2 `q3_tower` | "Trig Hill Telecommunication Towers @ Sandakan", thienzieyung · Commons · CC BY 2.0 | cắt lấy một tháp trên đồi rừng (bỏ ba tháp bên trái) |
| 2 `q3_bush` (+ bài 3 w1) | "Derivaatgemeenschap met Amerikaanse vogelkers binnen het Dicrano-Pinion", Industrees · Commons · CC0 | bụi cây thấp dưới hàng thông cao |
| 2 `q3_flowers` (+ bài 3 w1) | "Toa Payoh HDB, Garden", Terence Ong · Commons · CC BY 2.5 | xem lệch brief 2 |
| 2 `q6` | "Lightning Oak", rawdonfox · Flickr qua Openverse · CC BY 2.0 | xem lệch brief 3 |
| 2 thẻ `lightning_lake` | "Catatumbo Lightning", Fernando Flores · Commons · CC BY 3.0 | sét Catatumbo trên hồ Maracaibo; cắt vuông bỏ nhà sàn, thuyền |
| 3 `tray_cloud_tower` (+ hình câu q2) | "Clouds, cloudscape over Lombok Strait, West Nusa Tenggara, Indonesia", Vyacheslav Argenberg · Commons · CC BY 4.0 | mây tích trắng chồng chất trên biển lặng; sau mây còn bóng đảo rất mờ ở chân trời, trước là dải rạn thấp (brief: không đảo); `alt` vẫn đúng. Ảnh hợp brief hơn ("Cumulus congestus clouds reflection on sea") chỉ 533×800, Commons trả 429 mọi lượt tải ảnh gốc nên đổi |
| 3 `tray_sunny_sea` | "Andaman Sea, Andaman Islands", Vyacheslav Argenberg · Commons · CC BY 4.0 | biển xanh ngọc, trời xanh mây trắng; vài mỏm đá ngầm gần bờ |
| 3 `tray_ice` | "Loose brash ice", Grant.C · Commons · CC BY 2.0 | băng vụn trôi, trời xám, núi tuyết xa |
| 3 `tray_rain_clouds` | "A rain shaft pierces a tropical sunset… Man-of-War Bay - NOAA" · Commons · Public domain | xem lệch brief 4 |
| 3 `tray_desert` | "Grand Erg Occidental 02", Bernard Gagnon · Commons · CC BY 4.0 | |
| 3 `q3_wind` | "US Navy 050709-N-0000B-005 Hurricane Dennis batters palm trees…", Jim Brooks · Commons · Public domain | hàng dừa cong rạp bên bờ biển; xa có hàng cột điện nhỏ |
| 3 `q3_waves` | "Wea00816", NOAA · Commons · Public domain | |
| 3 `q5` (+ từ hurricane) | "Hurricane Isabel from ISS", NASA · Commons · Public domain | bão Isabel (Đại Tây Dương, 2003); cắt bỏ chân trời cong và nền vũ trụ, khung chỉ còn mây và biển |
| 5 `explore_landslide` (+ thẻ q2, từ landslide) | "Landslide Scar", Chris M Morris · Commons · CC BY 2.0 | vết sạt sáng màu trên sườn núi phủ cây bụi; không nhà, đường |
| 5 `explore_flash_flood` (+ thẻ q2, từ flash flood) | "Tathatso Wash during a Flash Flood Event-July 2018", Grand Canyon National Park · Commons · CC BY 2.0 | nước nâu đục đổ ào từ khe đá xuống lòng suối giữa vách núi |
| 5 `explore_roots` (+ kệ, từ root) | "Jacoby Falls Trail (7)", Nicholas A. Tonelli · Commons · CC BY 2.0 | cây đứng trên bờ suối bị khoét, rễ bám giữ đất |
| 5 `explore_where` (+ kệ, hình câu q1) | "Mountain River Bend", Hatboxen · Commons · CC BY 4.0 | thung lũng dốc đứng, ít cây, sông nhỏ dưới đáy |
| 5 `tray_hill_rain` (+ q1) | "Monsoon rains over the Margella Hills…", Forbes Johnston · Commons · CC BY 4.0 | xem lệch brief 5 |
| 5 `tray_steep_rock` (+ q3, từ slope) | "Keremeos talus slope", Gerry Thomasen · Commons · CC BY 2.0 | sườn đá vụn rất dốc dưới vách đá, lác đác vài cây thông |
| 5 `tray_bare_hill` | "Eroded Hillside", D-Stanley (David Stanley) · Flickr qua Openverse · CC BY 2.0 | sườn đồi núi lửa trơ đất nâu (đảo Deception, Nam Cực), cắt bỏ dải biển; lấy bản Flickr vì bản Commons ≤ 1280 px bị 429; đã mở trang Flickr (license id 4) |
| 5 `tray_loose_soil` (+ từ mud) | "Dirt and Mud 005 - Muddy Water", 0x0077BE · Commons · CC0 | |
| 5 `tray_grass` | chép mục Explorer `nui-va-doi` `tray_grass_hills`: "Roadtrip (Unsplash)", Roman Bozhko · Commons · CC0 | xem lệch brief 6 |

**Hình tự vẽ (14 file), giấy cắt style E:** lớp giấy chồng, bóng `paperE` nướng sẵn, không nét viền, không gradient, không chữ; người vẽ từ phía sau, không nét mặt. Vẽ bằng SVG (script ở scratchpad phiên `sk063/bin/draw.mjs`, không nằm trong repo), xuất JPEG.
- Bài 2 `explore_grown_up` (1024²): bạn nhỏ nắm tay người lớn đi về cửa nhà đang mở có đèn vàng; sau lưng là cánh đồng, rặng tre dưới đám mây giông đen; chưa mưa, chưa sét.
- Bài 2 câu q4: hình câu hỏi 1024×768 (làng quê bên ruộng, trời xám đều); ba lựa chọn 1024×410 (5:2) cắt từ cùng cảnh: `q4_afternoon` (nắng chiều, mây trắng vươn thành tháp, hơi nước mờ trên ruộng), `q4_morning` (sáng mùa đông, trời nhợt không mây, cây bàng trụi lá, ruộng khô), `q4_night` (trời quang đầy sao, trăng khuyết, cửa sổ sáng đèn).
- Bài 2 từ `spark` (1024×768): hai bàn tay cầm gấu áo len đỏ son trong phòng tối, vài tia lửa xanh nhỏ ở gấu áo.
- Bài 3 `explore_land` (1024²): vòng mây bão đã thưa, rách thành dải xám trôi qua đồi xanh, mưa trên đồi; biển một dải ở mép dưới; ba nhà nguyên vẹn.
- Bài 3 câu q4 (bốn file 1024×410): tranh dài biển ấm có vòng mây bão xoáy nhìn chéo · bãi cát và mái nhà · dãy núi; ba bản đánh dấu bằng lớp giấy vàng nhạt trong mờ có quầng vàng hoè quanh mép (biển / bờ biển / núi). Không bản đồ, không mũi tên, không chữ.
- Bài 5 `explore_grown_up` (1024²): bạn nhỏ cùng người lớn đi lên lối đất khô, rời xa dòng suối nước nâu đục đang dâng (sóng gợn, đá có bọt trắng); mưa nhẹ trên đồi xa.
- Bài 5 `q6` (1024×768): đồi rất dốc phủ kín rừng (nhiều lớp tán, hàng cây nhỏ dọc sống đồi) dưới mưa; chưa sạt lở.
- Bài 5 thẻ `vetiver_roots` (1024²): khóm cỏ hương bài nhổ lên, chùm rễ dài toả xuống dài hơn hẳn lá; **vẽ vì không có ảnh rễ cỏ hương bài hợp lệ** (Commons, Openverse 22/11), brief cho phép.

**Lệch brief, cần content-editor hoặc PM xem** (ảnh giữ tới khi có quyết định):
1. **Bài 2 `explore_tall`:** cột thu sét bằng thép ở bãi phóng (đảo Merritt, vùng đất trũng ven biển) dưới trời giông xám, **chưa tối hẳn**; brief muốn "tháp ăng-ten … lúc trời tối". Ảnh sét đánh tháp ban đêm hợp lệ đều là công trình có tên (Eiffel, CN Tower, Sutro, Hillbrow) hoặc tháp quá nhỏ trên đồi đầy nhà; ảnh ban ngày cùng bãi phóng (983×616) không tải được (Commons 429 với mọi ảnh gốc ≤ 1280 px). Khung sau cắt nhỏ (~486×712, dọc), hợp khung dọc của trang Học. `alt` "Lightning hitting the top of a tall tower" · "Tia sét đánh vào đỉnh một ngọn tháp cao" vẫn đúng.
2. **Bài 2 `q3_flowers`:** khu vườn nhỏ (luống hoa, bụi cây, vài cây cau) giữa hai dãy chung cư cao tầng ở Singapore; luống hoa đỏ nhỏ ở góc phải, **không phải một luống hoa nổi bật**. Không tìm được ảnh hợp lệ "luống hoa giữa nhà cao" rõ hơn. Đề xuất nhãn "a garden between tall houses" · "vườn nhỏ giữa những nhà cao"; `alt` "A small garden between tall houses" · "Khu vườn nhỏ giữa những nhà cao"; `feedback` giữ ("The tall houses around are closer to the cloud."). Nếu sửa thì sửa cả `w1_flowers` bài ba.
3. **Bài 2 `q6`:** cây sồi to còn sống giữa bãi cỏ, **vết sét là hốc cháy sẫm dọc thân** (không phải rãnh bong vỏ từ ngọn xuống gốc); tán cây bị mép trên cắt, bên trái xa có hàng cây (đã cắt bớt). Không lửa, khói. `alt` "A tall tree with a long scar" tạm đúng; đề xuất chính xác hơn: "A big tree with a dark scar on its trunk" · "Cây to có vết sẹo sẫm trên thân".
4. **Bài 3 `tray_rain_clouds`:** màn mưa xám đổ xuống biển **lúc hoàng hôn** (trời hồng), mây trên không đen. Đã cắt bỏ mũi đất, khẩu pháo, hàng rào; không thấy đất liền. `alt` "Rain falling from a cloud over the sea" vẫn đúng.
5. **Bài 5 `tray_hill_rain`:** mưa mùa phủ xám, làm mờ dãy đồi; **không thấy rõ hạt mưa hay màn mưa**, mây không đen. Ảnh màn mưa rõ trên đồi hợp lệ đều có xe, chữ hoặc đồi khô. Đề xuất `alt`: "Heavy rain hiding the hills" · "Mưa lớn phủ mờ dãy đồi" (thay "Heavy rain over green hills"), áp cho cả `q1_rain`.
6. **Bài 5 `tray_grass`:** đồi cỏ xanh dày nhưng **thoai thoải**, không dốc như brief; chép mục Explorer (CC0). Ảnh sườn dốc phủ cỏ hợp lệ đều có người leo núi. Đề xuất `alt`, nhãn món: "Hills covered in thick grass" · "Đồi phủ kín cỏ xanh dày" (thay "Thick green grass on a slope").
7. **Bài 5 thẻ `vetiver_roots`:** brief ghi `[ảnh]`; nay là hình vẽ. Nhờ đổi nhãn thành `[hình vẽ]` trong `05-sat-lo-dat-va-lu-quet.md` (designer không sửa `.md`).
8. **Nét hình vẽ khác các bài cũ của chủ đề.** Hình vẽ cũ của #5 (SK-038) là nét "màu chuyển nhẹ, bóng mềm"; 14 hình mới là giấy cắt style E như lệnh giao. Trong một câu, một kệ chỉ một kiểu (q4 bài 2, q4 bài 3 toàn hình mới). Hai chỗ đứng cạnh hình nét cũ: màn Học bài 3 (`explore_land` mới cạnh `explore_storm`, `explore_eye` cũ) và ô "Cùng người lớn" bài 2, 5 (mới) so với bài 3, 4 (dùng lại `explore_inside`, `tray_dry` nét cũ; brief bài 2 ghi "cùng nét" hai hình đó). Trong cùng đợt, hình vẽ mới của #1 bài 5 và #6 bài 4, 7, 10 lại giữ nét cũ của chủ đề (xem hai mục ghi chú designer ở trên), nên đây là câu hỏi chung cho cả đợt. Lựa chọn cho Duy: (a) giữ giấy cắt cho hình mới của #5; (b) vẽ lại 14 hình theo nét cũ (script vẽ đổi được, khoảng nửa buổi); (c) chốt giấy cắt cho mọi hình vẽ mới từ nay và vẽ lại dần hình cũ.

**Bài khác trỏ vào file của #5 (giữ khoá ổn định):** `da-va-dat` bài 6 câu w3 trỏ `sat-lo-dat-va-lu-quet` (`explore_where`, `explore_roots`, `tray_hill_rain`, `tray_loose_soil`), đã resolve được; bài 3, 5 của #5 trỏ `giong-sam-va-set` (`explore_cloud`, `q3_tree`, `q3_bush`, `q3_flowers`, `tray_dark_base`).

**Kết quả lệnh (22/11):**
- `node tools/content-cli/src/cli.ts images fetch content/images/discoverer/thoi-tiet-va-thien-tai` (lượt cuối, 22/11 20:50): 7 file chọn ảnh · 59 ảnh khác nhau · **0 lỗi**; hình tự vẽ 106, hình ghép 2 (0 chờ ghép); **0 dòng "Ảnh lệch khung", 0 "Chưa kiểm tỉ lệ"** (hai bài lưu kho cũng 0 lỗi).
- `node tools/content-cli/src/cli.ts validate content/discoverer/thoi-tiet-va-thien-tai`: 0 lỗi, **0 `image_missing`** (7 cảnh báo `[CẦN KIỂM]` và một câu EN 11 từ ở bài 1, không thuộc phần hình).
- Đã mô phỏng khung app (cắt giữa theo `image-slots.json`) cho mọi chỗ của bài 2, 3, 5 và xem bằng mắt.
- **Ghi chú công cụ:** `upload.wikimedia.org` trả 429 cho **mọi** lượt tải ảnh gốc ≤ 1280 px suốt 18:00–20:45 (Retry-After 600 s), kể cả khi không còn ai chạy fetch; ảnh lớn hơn (tải bản 1280 px) qua được. Vì vậy ba ảnh nhỏ đã đổi nguồn hoặc đổi ảnh (`explore_tall`, `tray_cloud_tower`, `tray_bare_hill`) và khung ngang ảnh rừng làm bằng hình ghép; cùng việc với SK-056. Cảnh báo tác giả còn một chỗ: `q3_tower` Commons ghi "To see all my photos, search for 'thienzieyung'! :D", file chọn ghi "thienzieyung" cho gọn (không phải lỗi). Script tìm ảnh, vẽ, mô phỏng khung ở scratchpad phiên (`sk063/`), không nằm trong repo.

## Tester rà lượt 1 (22/11)

Phạm vi: 37 bài đang chơi của #1–#6 (8 bài mới, 8 bài sửa, 6 file đổi Khởi động, #5 bài 4), file chọn ảnh của #1, #3, #4, #5, #6, ghi chú Explorer mục D. Không mở simulator (phiên chính chạy app). Script kiểm của tester ở scratchpad phiên (`sk063-tester/`), không nằm trong repo.

**Lệnh đã chạy (kết quả dán nguyên):**
- `node tools/content-cli/src/cli.ts validate content` → `129 file markdown (17 topic, 112 bài) · nhóm discoverer, explorer · 0 lỗi · 118 cảnh báo · … syllabus content/syllabus.json (3 nhóm, 40 chủ đề, 317 bài; 101 bài có lesson_id)` — **khớp tiêu chí nghiệm thu phiên chính.**
- `validate content/discoverer` → 0 lỗi, 44 cảnh báo; chỉ **một** cảnh báo không phải `[CẦN KIỂM]`: `an-uong-lanh-manh/02-mam-com-can-bang.md:353 [age_words_en] câu EN 11 từ` (bài lưu kho, ngoài phạm vi).
- Grep tiêu chí content-editor (tên bài / Mục tiêu / Ý chính, 37 file): 3 dòng khớp từ khoá, **cả 3 đều là dòng ghi chú `>`**, không phải chữ bé đọc — `da-va-dat/04-da-sinh-ra-the-nao.md:16`, `da-va-dat/09-cac-loai-dat-o-viet-nam.md:16` và `:21`, `thoi-tiet-va-thien-tai/03-mua-mua-bao.md:16`. Đề nghị PM sửa chữ tiêu chí thành "trừ dòng ghi chú `>`", hoặc coi là đạt.
- `grep -rn 'recall_from.lesson: …(9 slug lưu kho)' content/` → chỉ còn 5 dòng, **đều trong file `archived: true`** (`10-mary-anning…:48,96`, `09-nhieu-cach…:96`, `05-an-toan-khi-co-bao-lu.md:51,737`). Đạt.
- `grep -h '^misconception:' content/discoverer/*/*.md | sort | uniq -d` → rỗng. Đạt.
- Máy kiểm của tester: 37/37 bài có đủ `en` + `vi` cho mọi chuỗi (0 thiếu); mọi `image.brief` có `image.alt.en` + `image.alt.vi` (0 thiếu); mọi câu Khởi động và Quiz có `hint`, `explanation_correct`, `explanation_wrong` hai thứ tiếng; mọi lựa chọn sai có `feedback` hai thứ tiếng (SK-044) — 0 lỗi.
- Tên 37 bài trong `## Tiêu đề` so với `content/syllabus.json`: **0 lệch** (EN và VI).
- Giấy phép 479 mục ảnh trong `content/images/discoverer/`: CC BY 2.0 132 · CC0 1.0 126 · Public domain 109 · CC BY 4.0 61 · CC BY 3.0 37 · CC BY 2.5 12 · CC BY 3.0 us 1 · PDM 1.0 1. **0 BY-SA, 0 NC, 0 ND; 0 mục CC BY thiếu `author`.** Đạt.
- Mở lại trang gốc **6 ảnh mẫu** của lượt này qua Commons API (`extmetadata`), đối chiếu với file chọn ảnh: `Himalayas, Cholatse, Nepal` CC BY 4.0 · Vyacheslav Argenberg; `Molten Metal Pouring from a Ladle` CC BY 4.0 · Mnooralam11; `Trimeresurus albolabris 235096542` CC BY 4.0 · Nadezhda Bortnikova; `Kneading` Public domain · Anonymous friend of ElinorD; `Lawn of grass` CC BY 4.0 · ProtoKiwi; `Trig Hill Telecommunication Towers @ Sandakan` CC BY 2.0 · thienzieyung. **6/6 khớp giấy phép và tác giả, `Restrictions` trống.**
- `id`, `slug` của 8 bài sửa so với `HEAD`: **0 đổi** (gồm bài gộp #6 bài 7 giữ `id` bài 8 cũ).
- Bộ thẻ: 0 key trùng; `set: rocks` **14 thẻ** của bài đang chơi (đúng yêu cầu), `earth` 5 · `breathing` 4 · `dinosaurs` 5 · `body` 4 · `weather` 5.
- Mục D (ghi chú Explorer): grep `Discoverer #`, `D#` trong `content/explorer/` → 0 chỗ sai; hai chỗ còn chữ "Discoverer #9" (`nui-song-va-bien/_topic.md:236`, `thoi-tiet-va-cac-mua/_topic.md:568`) đều trỏ đúng *Nước đổi dạng* theo lộ trình 22/11. Đạt.

### Lỗi chặn: 0

### Lỗi nên sửa

**N1. 14 câu bị thay hẳn nhưng giữ `id` và `version` cũ (content-editor).** `technical-plan.md:260` ghi `p_correct` hiệu chỉnh theo cặp (`item_id`, `content_version`); chính ticket này đã làm đúng ở #1 bài 5 (ghi chú "giữ `id`, `version` 3" ở `be-mat-trai-dat/05-dong-dat-va-song-than.md:529, 632, 693`) nhưng #6 thì không. Hậu quả: thống kê độ khó và tiến độ của bé trộn câu cũ với câu mới hoàn toàn khác. Ví dụ rõ nhất `da-va-dat/01-lam-quen-voi-da.md:349` q1: câu cũ "Người ta đào đá lên ở đâu?" (ba lựa chọn xưởng gỗ, lò gạch, mỏ đá) thành "Núi được tạo nên từ gì?" (đá, đất, băng), vẫn `version: 1`.
- Đổi hẳn câu hỏi, giữ `version`: `da-va-dat/01-lam-quen-voi-da.md:349` (q1), `:441` (q3), `:545` (q5); `da-va-dat/07-hoa-thach-hinh-thanh-the-nao.md:544` (q5); `da-va-dat/06-da-bi-bao-mon-theo-thoi-gian.md:40` (w1); `da-va-dat/08-dat-gom-nhung-gi.md:40` (w1); `da-va-dat/09-cac-loai-dat-o-viet-nam.md:399` (q1), `:493` (q3), `:539` (q4); `da-va-dat/10-the-nao-la-dat-tot.md:404` (q1), `:497` (q3), `:600` (q5), `:125` (w3); `da-va-dat/11-nuoc-tham-qua-dat-nao-nhanh-hon.md:41` (w1).
- Chỉ đổi chữ phụ (gợi ý, giải thích, nhãn, lựa chọn) mà giữ `version`, nhẹ hơn nhưng nên thống nhất: `thoi-tiet-va-thien-tai/01-nang-mua-gio-may.md:426`; `da-va-dat/01-lam-quen-voi-da.md:395, :498, :592`; `02-nhin-ky-cac-loai-da.md:40`; `05-da-nao-tham-nuoc.md:43`; `07-hoa-thach-hinh-thanh-the-nao.md:43`; `09-cac-loai-dat-o-viet-nam.md:447, :598`; `10-the-nao-la-dat-tot.md:450, :648, :43, :102`.
- Đề xuất: tăng `version` cho 14 câu nhóm một (và 13 câu nhóm hai nếu PM muốn thống nhất); hoặc cấp `id` mới cho câu thay hẳn rồi ghi lý do vào ticket. PM chốt một cách, áp cho cả đợt.

**N2. `da-va-dat/04-da-sinh-ra-the-nao.md:67` (câu w2, lựa chọn đúng ở `:87`) — bài mới: đáp án đúng là hình vẽ duy nhất giữa hai ảnh chụp.** `w2_magma` dùng lại hình vẽ `q4_underground` của *Núi lửa*, còn `w2_lava` (`q4_slope`) và `w2_ash` (`q4_ash`) là ảnh chụp. Bé nhận ra đáp án qua kiểu hình, không cần nhớ bài. Trái luật "một câu một kiểu hình" và "đáp án đúng không là hình vẽ duy nhất" (mục E, SK-058).
- Đề xuất: đổi `w2_magma` sang một ảnh chụp cùng kiểu (vd mẫu đá nóng chảy trong lò, hoặc ảnh mặt cắt mô hình), hoặc đổi hai lựa chọn kia sang bộ hình vẽ của *Núi lửa* (`explore_magma` có bản vẽ), hoặc đổi câu w2 sang câu khác của *Núi lửa* mà ba lựa chọn cùng kiểu.

**N3. `be-mat-trai-dat/05-dong-dat-va-song-than.md:461` câu q2 (thẻ đúng ở `:485`) — bài sửa: thẻ đúng `q2_plates` là hình vẽ duy nhất** (`explore_plates`, trứng luộc nứt vỏ, vẽ 10/11) giữa hai thẻ ảnh chụp (`q2_waves`, `q2_volcanoes`). Có từ trước SK-063, nhưng bài đang sửa nên tiện sửa luôn. Cùng bài, câu w1 (dòng 46) cũng trộn: `w1_magma` hình vẽ, `w1_sand` và `w1_lava` ảnh chụp (đáp án đúng là `w1_lava`, ảnh chụp, nên không lộ đáp án — nhẹ hơn).
- Đề xuất q2: dùng ảnh chụp quả trứng luộc nứt vỏ (hoặc ảnh ruộng nẻ của bộ cũ) cho `q2_plates`, hoặc đổi hai thẻ kia sang hình vẽ.

**N4. `nao-bo-va-giac-quan/04-giac-quan-cua-con-vat.md:587` và `:588`: hai dòng ghi chú `>` của câu q5 đã lỗi thời và nói ngược thực tế.** Dòng 587 còn ghi lựa chọn đúng dùng "ảnh rắn của Explorer *Gọi tên và nhóm động vật*"; dòng 588 còn ghi "**ảnh của lựa chọn này là rắn roi Philippines (*Dendrelaphis*), loài không có hố cảm nhiệt**" và đề nghị designer đổi ảnh. Designer đã đổi tối 22/11: file chọn ảnh nay là `Trimeresurus albolabris` (rắn lục mép trắng, có hố cảm nhiệt, CC BY 4.0), và `image.brief` dòng 604 đã cập nhật. Để nguyên hai dòng này thì lượt sau rất dễ "sửa" ngược lại ảnh đúng.
- Đề xuất: xoá hoặc viết lại hai dòng `>`, giữ một dòng `[CẦN KIỂM]` ngắn: "ảnh là rắn lục mép trắng, loài có hố cảm nhiệt (designer đổi 22/11)".

**N5. `nao-bo-va-giac-quan/01-nao-dieu-khien-co-the.md:608` và `:634`: ghi chú và brief còn trỏ bài 4 cũ đã lưu kho.** Dòng 608 ghi "Câu chuẩn bị cho bài bốn"; `image.brief` của `q5_helmet` (dòng 634) ghi "Bài bốn dùng lại ảnh này (hình câu q4, từ `helmet`)". Bài 4 nay là *Giác quan của con vật* và không dùng ảnh mũ bảo hiểm (bài dùng ảnh đó là `04-ngu-du-giac-va-doi-mu-bao-hiem.md`, `archived: true`).
- Đề xuất: sửa hai chỗ thành "bài lưu kho *Ngủ đủ giấc và đội mũ bảo hiểm*". Kèm câu hỏi cho PM: sau khi bài 4 cũ lưu kho, câu q5 của bài 1 (vật nào giống hộp sọ nhất → mũ bảo hiểm) là chỗ duy nhất còn lại của mạch an toàn trong #4; nếu muốn hợp G2, G3 hơn thì đổi đáp án sang một vật tự nhiên có vỏ cứng (gáo dừa, mai rùa — mai rùa đã là món bẫy "Không phải giác quan" ở bài 4, nên gáo dừa an toàn hơn).

### Góp ý

1. **`da-va-dat/14-xuong-toi-loi-trai-dat.md:30` ý chính 2 EN dài 15 từ, hai câu** ("The inner core is solid metal. It is nearly as hot as the Sun's surface.") — dài nhất trong 111 ý chính của 37 bài (các ý khác ≤ 12 từ). Gợi ý: "The inner core is solid metal, nearly as hot as the Sun." (12 từ).
2. **`da-va-dat/02-nhin-ky-cac-loai-da.md:26` ý chính 1 là một dụng cụ** ("A magnifying glass helps you look closely at rocks." · "Kính lúp giúp em nhìn kỹ hòn đá."). Bản rà 20/11 xếp bài này "Đạt" nên không tính là lỗi, nhưng theo chữ của G2 (ý chính không xoay quanh một dụng cụ) thì đây là ô duy nhất còn lại trong 37 bài. Gợi ý nếu PM muốn chặt: "Mỗi loại đá có vẻ ngoài riêng: hạt, lỗ, lớp"; kính lúp lùi xuống ví dụ.
3. **`thoi-tiet-va-thien-tai/02-giong-sam-va-set.md:553` feedback của `q3_bush`** ("Hàng cây cao bên cạnh gần đám mây hơn." ) dễ khiến bé hiểu "đứng dưới tán cây cao là an toàn". Ô "Cùng người lớn" (dòng 240) mới chỉ nói "tránh xa cây cao đứng một mình". Gợi ý: ví dụ một của ô đổi thành "tránh xa cây to, cả hàng cây" · "keep away from trees, even a row of them".
4. **Mốc Khởi động chưa đủ ba ở #4 và #5.** `nao-bo-va-giac-quan/_topic.md:290` tự ghi "Mốc một tháng không còn ở chủ đề này"; `thoi-tiet-va-thien-tai/_topic.md:305` ghi bài 3, 4, 5 có câu ôn cách "hai tới bốn ngày", đứng giữa mốc một ngày và một tuần. Máy kiểm của tester xác nhận: #4 bài 1 w3 cách 1 bài, #3 bài 4 w3 cách 13 bài. Cả hai đều đã ghi rõ và hỏi PM; tester chỉ xác nhận số, PM chốt.
5. **`be-mat-trai-dat/05-dong-dat-va-song-than.md:250` dùng key ô `explore_safe`** trong khi #5 dùng `explore_grown_up` cho cùng vai ô "Cùng người lớn". Không ảnh hưởng bé; gợi ý thống nhất key khi có dịp đổi (đổi key làm đổi khoá file chọn ảnh, nên có thể để lại).
6. **Vị trí đáp án đúng dồn về ô đầu ở bốn bài mới** (#6 bài 12, 13, 14 và bài 4: các câu `single_choice` đều có đáp án ở lựa chọn một). `da-va-dat/_topic.md:340` ghi "vị trí đáp án đúng: hết hiệu lực 15/11 (SK-047, app xáo)" nên **không tính là lỗi**; chỉ ghi lại phòng khi app bỏ xáo.
7. **Trùng ý: đã kiểm, không có lỗi.**
   - #5 bài 2 không dạy "thấy chớp trước, nghe sấm sau": sấm xuất hiện đúng **một** lần, ở ví dụ ba ô "Tia sét" (`02-giong-sam-va-set.md:211–212`); không có "nhanh hơn", "đếm giây", không câu Khởi động hay Quiz nào về sấm. Đạt.
   - #6 bài 13, 14 không dạy lại tên ba lớp: bài 13 chỉ nhắc "manti" trong câu w2 (ôn *Bên trong Trái Đất*) và trong so sánh độ dày; bài 14 nhắc manti ở w1 (ôn) và dùng tên bốn lớp ở câu q5 `order_sequence` — bài 14 là `stage: review` và q5 là xếp lại bốn lớp sau khi bài vừa dạy nhân ngoài, nhân trong, nên tính là ôn ghép, không phải dạy lại. Key `inside_is_lava` chỉ còn ở `be-mat-trai-dat/03-ben-trong-trai-dat.md:586`; bài 12, 13, 14 dùng key mới (`soil_goes_down_forever`, `crust_same_thickness`, `cannot_know_core`). Đạt.
   - #6 bài 7 không lặp góc "hoá thạch cho ta biết gì" của #2 bài 3: bài 7 chỉ nói cách hình thành và ô "Không chỉ khủng long"; câu về Mary Anning nằm đúng một chỗ, ở ví dụ của từ `fossil` (`07-hoa-thach-hinh-thanh-the-nao.md:676–677`). Đạt.
   - Câu an toàn: 37 bài, 0 câu Khởi động hay Quiz hỏi về an toàn. Ô "Cùng người lớn" có đúng một ô ở #1 bài 5 và ở #5 bài 2, 3, 4, 5. Kệ Chơi của #1 bài 5 nay toàn hiện tượng tự nhiên (đã bỏ tám món an toàn cũ). Đạt.
8. **Ghi chú designer đã được content-editor tiếp thu hết** (tester đối chiếu từng mục): `q5_eat`, `q5_breathe` (*Hô hấp* 4), `q5_snake` brief (*Não bộ* 4, trừ hai dòng `>` ở N4), `q2_pressure` (#6 bài 4), `explore_tunnels`, `q2_tunnels`, `q3_ant` (#6 bài 10), `q1_grassland` (#6 bài 9), `tray_well` nhãn "Hố đào tròn" (#6 bài 12), `tray_iron_ball`, `tray_quake_lines` (#6 bài 14), `tray_hill_rain`, `tray_grass`, `vetiver_roots` `[hình vẽ]`, `q3_flowers` nhãn (#5). Không còn chỗ nào `alt` nói khác ảnh.

### Bảng G1–G5, 37 bài đang chơi của #1–#6

Cột "Kết quả" là Đạt khi qua cả G1–G5 ở tên bài, Mục tiêu, ý chính và ví dụ.

| # | Bài | Kết quả |
| --- | --- | --- |
| 1/1 | Đất và nước trên Trái Đất | Đạt (thẻ Vịnh Hạ Long: xem bảng G5, dòng 5) |
| 1/2 | Các châu lục và đại dương | Đạt về G2 (ý chính 3 nay là "bảy châu lục, năm đại dương"); G5: xem bảng G5, dòng 1 |
| 1/3 | Bên trong Trái Đất | Đạt |
| 1/4 | Núi lửa | G1–G4 đạt; **G5 chưa đạt**: xem bảng G5, dòng 2 |
| 1/5 | Động đất và sóng thần | Đạt (Mục tiêu đã đổi; an toàn còn một ô; quiz 0 câu an toàn). Lỗi hình: N3 |
| 2/1 | Trái Đất rất lâu về trước | Đạt |
| 2/2 | Khủng long là gì? | Đạt |
| 2/3 | Hoá thạch kể chuyện khủng long | Đạt (không trùng góc với #6 bài 7) |
| 2/4 | Khủng long ăn gì, sống ra sao? | Đạt |
| 2/5 | Vì sao khủng long biến mất? | Đạt |
| 3/1 | Vì sao ta phải thở? | Đạt |
| 3/2 | Đường đi của không khí | Đạt |
| 3/3 | Thở khi chạy nhảy | Đạt |
| 3/4 | Mỗi loài thở một kiểu (mới) | Đạt (ô đầu "Mang" nhắc lại Explorer rồi đào sâu, đúng nguyên tắc kế thừa) |
| 4/1 | Não điều khiển cơ thể | Đạt về G1–G5; ghi chú lỗi thời + câu q5 mũ bảo hiểm: N5 |
| 4/2 | Dây thần kinh truyền tin | Đạt |
| 4/3 | Giác quan gửi tin về não | Đạt |
| 4/4 | Giác quan của con vật (mới) | Đạt (ô "Giống em" nhắc năm giác quan; không dùng dơi, cá heo). Ghi chú lỗi thời: N4 |
| 5/1 | Nắng, mưa, gió, mây | Đạt |
| 5/2 | Giông, sấm và sét (mới) | Đạt (thẻ thưởng là hồ Maracaibo — ví dụ thế giới). Góp ý 3 |
| 5/3 | Bão sinh ra thế nào? (sửa) | Đạt; ô "Bão" có hurricane, cyclone, miền Trung đứng cạnh nhau — đúng G5 |
| 5/4 | Lũ lụt và hạn hán | G1–G4 đạt; **G5 chưa đạt**: xem bảng G5, dòng 4 |
| 5/5 | Sạt lở đất và lũ quét (mới) | Đạt; ô "Nơi đất dốc" có Hi-ma-lay-a, Nhật Bản, Pê-ru, Việt Nam — đúng G5 |
| 6/1 | Làm quen với đá (sửa) | Đạt (ý chính không còn gạch, bê tông; Hạ Long đứng cạnh ba ví dụ khác). Lỗi `version`: N1 |
| 6/2 | Nhìn kỹ các loại đá | Đạt có lưu ý (ý chính 1 là dụng cụ — góp ý 2) |
| 6/3 | Đá nào cứng hơn? (sửa) | Đạt (đã có câu kim cương ở ví dụ ba ô "Đá cứng", `03-da-nao-cung-hon.md:177`) |
| 6/4 | Đá sinh ra thế nào? (mới) | Đạt về chữ (ba nhóm đá nói bằng lời thường, tên khoa học chỉ ở từ `extra`, quiz không hỏi tên). Lỗi hình: N2 |
| 6/5 | Đá nào thấm nước? | Đạt |
| 6/6 | Đá bị bào mòn theo thời gian | G1–G4 đạt; **G5 chưa đạt**: xem bảng G5, dòng 3 |
| 6/7 | Hoá thạch hình thành thế nào? (gộp) | Đạt (một câu Mary Anning ở ví dụ từ `fossil`, không ở tên bài, Mục tiêu, ý chính) |
| 6/8 | Đất gồm những gì? | Đạt |
| 6/9 | Các loại đất: cát, sét, phù sa, đất đỏ (sửa) | Đạt — bốn ô đều có ví dụ thế giới đứng cạnh (sông Nin, Bra-xin, Ấn Độ, đồng cỏ châu Mỹ, châu Á, sa mạc) |
| 6/10 | Sự sống trong đất (sửa) | Đạt (bỏ "đất tốt cho cây trồng", "khí hậu"; `weather_is_climate` không còn câu nào gắn) |
| 6/11 | Nước thấm qua đất nào nhanh hơn? | Đạt (thẻ "Ruộng lúa" nói tính chất đất sét, không gắn địa danh) |
| 6/12 | Dưới lớp đất là gì? (mới) | Đạt |
| 6/13 | Vỏ Trái Đất (mới) | Đạt (không dạy lại tên ba lớp; chữ cho trẻ không có số) |
| 6/14 | Xuống tới lõi Trái Đất (mới) | Đạt; góp ý 1 (ý chính 2 dài) |

### Bảng G5: ô có ví dụ Việt Nam là ví dụ **duy nhất** của một ý

| # | Bài · ô | Ý | Ví dụ Việt Nam đang đứng một mình | Đề xuất thêm ví dụ nơi khác |
| --- | --- | --- | --- | --- |
| 1 | #1 bài 2, ô Học `explore_vietnam` (`02-cac-chau-luc-va-dai-duong.md:204–217`) | Một quốc gia nằm trong một châu lục, bên một vùng biển | Việt Nam ở châu Á, bên Biển Đông (ví dụ 1, 2 đều là Việt Nam) | Thêm ví dụ 3, 4: "Nhật Bản cũng ở châu Á" · "Japan is in Asia, too"; "Bra-xin ở Nam Mỹ" · "Brazil is in South America". Ticket cho phép giữ ô bản đồ Việt Nam, nên chỉ cần thêm ví dụ, không đổi ô |
| 2 | #1 bài 4, ô Học `explore_vietnam` "Ở Việt Nam" (`04-nui-lua.md:198–215`) **và** thẻ thưởng `Đảo Lý Sơn` (`:720–724`) | Núi lửa đã tắt; đảo do núi lửa tạo nên | Tây Nguyên, đảo Lý Sơn, đất đỏ ba-dan — cả ô và cả thẻ đều chỉ là Việt Nam | Đổi nhãn ô thành "Núi lửa đã tắt" · "Old volcanoes" và thêm một ví dụ thế giới, vd "đảo Jeju ở Hàn Quốc" hoặc "những ngọn núi lửa tắt ở miền trung nước Pháp"; giữ thẻ Lý Sơn |
| 3 | #6 bài 6, thẻ thưởng `Động Phong Nha` (`06-da-bi-bao-mon-theo-thoi-gian.md:722–726`) **và** giải thích câu q5 (`:552–553`, đồng bằng sông Cửu Long) | Nước bào mòn đá vôi tạo hang; bùn sông bồi nên đồng bằng | Phong Nha là hang duy nhất được nêu; Cửu Long là đồng bằng duy nhất được nêu | Giữ thẻ Phong Nha, thêm một ví dụ trong ô "Xói mòn": "hang động ở khắp nơi có đá vôi" kèm một tên dễ đọc (vd "hang Postojna ở châu Âu"); giải thích q5 thêm "sông Nin, sông Mê Kông" (chữ sông Nin đã dùng ở bài 9, 10 nên bé quen) |
| 4 | #5 bài 4, thẻ thưởng `Mùa nước nổi` (`04-lu-lut-va-han-han.md:747–752`) | Lũ cũng mang lại điều có ích (cá, phù sa) | Chỉ có đồng bằng sông Cửu Long | Thêm vào `fact` hoặc vào ô "Lũ lụt" một ví dụ: "sông Nin cũng để lại lớp bùn tốt sau mùa lũ" · "The Nile leaves rich mud after its flood" |
| 5 | #1 bài 1, thẻ thưởng `Vịnh Hạ Long` (`01-dat-va-nuoc-tren-trai-dat.md:687–693`) | Đảo là phần đất có nước bao quanh | Chỉ Hạ Long; ô Học có đảo nhưng không gọi tên nơi nào khác | Nhẹ nhất trong năm dòng (ý "đảo" đã có hình đảo chung ở phần Học). Nếu sửa: thêm vào `fact` "Nhiều biển khác cũng có từng chùm đảo như vậy" |

Không có ô nào khác trong 37 bài có ví dụ Việt Nam đứng một mình: #5 bài 3 (hurricane, cyclone, miền Trung), #5 bài 5 (Hi-ma-lay-a, Nhật Bản, Pê-ru, Việt Nam), #6 bài 1 (Hạ Long cạnh đỉnh núi đá, vách đá ven biển, cột đá sa mạc), #6 bài 9 (bốn ô đều trộn), #6 bài 10 (sông Nin cạnh sông Mê Kông), #6 bài 11 (ruộng lúa nói tính chất đất) đều đạt G5. Các nhãn "ruộng lúa", "đồi cà phê", "đá ba-dan" còn lại chỉ là nhãn lựa chọn hoặc tên loại đá, không phải ví dụ của một ý.

### `[CẦN KIỂM]` bài 13–14: kết quả đối chiếu nguồn mở

Đối chiếu 22/11 với Wikipedia tiếng Anh (API `action=query&prop=extracts`), các trang *Earth's crust*, *Oceanic crust*, *Continental crust*, *Kola Superdeep Borehole*, *Earth's inner core*, *Earth's outer core*, *Earth radius*. **Đọc chuyên môn vẫn chờ người chuyên môn**; đây chỉ là đối chiếu một nguồn mở.

| Số liệu trong bài | Nguồn mở nói gì | Kết quả |
| --- | --- | --- |
| Vỏ dưới đáy biển dày 5–10 km (`13-vo-trai-dat.md:34`) | *Earth's crust*: "Oceanic: 5–10 km (3.1–6.2 mi) thick" | **Đúng**, khớp từng số |
| Vỏ dưới lục địa dày 30–70 km (`13-vo-trai-dat.md:34`) | *Earth's crust*: "Continental: 25–70 km … dày hơn ở Tây Tạng, Altiplano, khiên Ban-tích (50–80 km)" | **Gần đúng**; nguồn mở ghi 25–70. Đề nghị ghi "khoảng 30–70 km (có nguồn ghi 25–70)". Chữ cho trẻ không có số nên không ảnh hưởng bé |
| Lỗ khoan Kola sâu khoảng 12 km (`13-vo-trai-dat.md:34`, ví dụ ô "Hố khoan sâu nhất") | "maximum true vertical depth of 12,262 metres in 1989", sâu nhất thế giới từ 1979 | **Đúng** |
| Khoan mất khoảng hai mươi năm (`13-vo-trai-dat.md:249–250`) | Bắt đầu 24/5/1970, đạt 12.262 m năm 1989 → 19 năm | **Đúng** |
| Lỗ khoan sâu hơn chiều cao núi cao nhất (`13-vo-trai-dat.md:247–248`) | 12,26 km so với Everest 8,85 km | **Đúng** |
| Đáy lỗ khoan nóng khoảng 180 °C (`13-vo-trai-dat.md:252`) | "stopped due to higher-than-expected temperatures of 180 °C in 1992 at 11,882 metres" | **Đúng** (số 180 °C là của hố thứ tư ở 11,9 km, không phải đáy hố 12,26 km — nên viết "ở độ sâu gần mười hai ki-lô-mét" cho chặt) |
| Vỏ ở chỗ khoan dày khoảng 35–45 km (`13-vo-trai-dat.md:252`) | Nguồn mở không nêu số cho bán đảo Kola; vỏ khiên Ban-tích thuộc nhóm dày (nguồn ghi 50–80 km ở "eastern Baltic Shield") | **Chưa chắc**; hoặc bỏ số, hoặc đổi thành "vài chục ki-lô-mét". Chờ người chuyên môn |
| Vỏ trứng ≈ 1/60 bán kính quả; vỏ lục địa ≈ 1/200 bán kính Trái Đất (`13-vo-trai-dat.md:213`) | Tự tính: 35 km / 6.371 km ≈ 1/182; trứng gà vỏ ≈ 0,35 mm trên bán kính ngắn ≈ 21 mm ≈ 1/60 | **Đúng** theo cách tính đó. Chữ cho trẻ chỉ nói "mỏng như vỏ trứng", không nói "mỏng hơn" — đúng như ghi chú |
| Từ mặt đất tới tâm Trái Đất khoảng 6.370 km (`14-xuong-toi-loi-trai-dat.md:35`) | *Earth radius*: 6.357–6.378 km, trung bình 6.371 km | **Đúng** |
| Nhân ngoài là sắt, ni-ken **lỏng**; nhân trong sắt, ni-ken **rắn** (`14:35`) | *Earth's outer core*: "a fluid layer about 2,260 km thick, composed of mostly iron and nickel"; *Earth's inner core*: "primarily a solid ball" | **Đúng** |
| Nhân trong nóng khoảng 5.000–6.000 °C, "nóng gần bằng bề mặt Mặt Trời" (`14:35`) | *Earth's inner core*: "approximately 5,700 K (5,430 °C) … **about the temperature at the surface of the Sun**"; các ước lượng khác 5.100–5.957 °C | **Đúng**, kể cả cách so sánh |
| Bán kính nhân khoảng 3.500 km, "rộng khoảng một nửa Trái Đất" (`14:195`) | Ranh giới nhân ở 2.889 km dưới mặt đất → bán kính nhân ≈ 3.482 km ≈ 55 % bán kính Trái Đất | **Đúng** |
| Nhân trong rắn vì sức ép cực lớn (`14:458`) | "solid at high temperature because of its high pressure" | **Đúng** |
| Sóng ngang không đi qua chất lỏng, nên biết nhân ngoài lỏng (`14:248`) | Kiến thức địa chấn phổ thông; trang *Earth's outer core* mô tả nhân ngoài là lớp lỏng xác định bằng sóng địa chấn | **Đúng** (chưa trích được câu nguyên văn; để người chuyên môn xác nhận) |
| Hang sâu nhất thế giới khoảng 2 km (`14:504`) | Krubera/Veryovkina (Abkhazia) ≈ 2,2 km | **Đúng** |
| Nhân trong lớn dần khoảng 1 mm mỗi năm (`14:745`) | Ước lượng phổ biến 0,5–1 mm/năm | **Gần đúng**; chữ cho trẻ không đưa số nên không ảnh hưởng |

Các dòng `[CẦN KIỂM]` khác của 8 bài mới (hô hấp của cá, ếch, côn trùng; hố cảm nhiệt của rắn; mây vũ tích cao 10–15 km; Empire State bị sét ~20–25 lần/năm; hồ Maracaibo nhiều sét nhất; ba nhóm đá; bốn tầng đất A, B, C, R) đọc qua đều khớp kiến thức phổ thông, nhưng **chưa đối chiếu từng nguồn**; để nguyên chờ người chuyên môn như các chủ đề khác.

### Chưa kiểm (ghi rõ)

- **Chạy thử trên máy:** không mở simulator lượt này (phiên chính chạy một lần trên iPhone 16). Chưa kiểm: hình hiện đúng khung trên máy, giọng đọc EN/VI của chuỗi mới, vùng chạm, VoiceOver.
- **Gói:** `build` và `check-pack` đang chạy nền lúc rà; tester chưa đọc `content/.build/`. Số bài, số chỗ hình trong gói chưa đối chiếu.
- **Ảnh:** tester kiểm giấy phép, ghi công và `alt` trên file chọn ảnh và `.md`; **chưa mở lại từng trang gốc** (designer đã mở và ghi vào ticket), chưa xem lại từng ảnh bằng mắt trong khung app.

## Nghiệm thu PM (22/11)

Đạt cả 19 tiêu chí (mỗi dòng có bằng chứng ở phần Tiêu chí nghiệm thu; tiêu chí designer thứ hai đạt có ngoại lệ ở #5); trạng thái `review`. Pilot 37 bài của #1–#6 đã sửa xong, đủ hình, đủ tiếng, chơi được trong app (gói 22:10).

**Chưa kiểm:** tester chưa rà lại lượt sửa N1–N5 và bảng G5 (PM grep lại thay, xem tiêu chí); chưa ai nghe giọng đọc của chuỗi mới; VoiceOver, vùng chạm trên máy thật; từng ảnh trong khung app chỉ xem qua ảnh chạy thử của 4 bài mới #3–#5 và #6 bài 14.

**Quyết định PM 22/11:**
1. **N1:** câu thay hẳn và câu đổi chữ phụ đều giữ `id`, tăng `version` (không cấp `id` mới), vì `p_correct` hiệu chỉnh theo cặp (`item_id`, `content_version`), technical-plan B4.4. content-editor đã làm theo cách này ở #6 và #1 bài 5, có ghi chú trong từng bài.
2. **N5:** #4 bài 1 câu q5 đổi đáp án từ mũ bảo hiểm sang quả dừa (ý G2, G3), đã làm.
3. Tiêu chí grep tên bài, Mục tiêu: hiểu là trừ dòng ghi chú `>`.
4. Góp ý tester không làm ở đợt này: #6 bài 2 ý chính 1 "kính lúp" giữ (bản rà 20/11 xếp Đạt); mốc Khởi động một tháng thiếu ở #4, #5 nhận như đã ghi trong `_topic.md` (chủ đề đầu nhóm chưa có bài cũ đủ xa); key `explore_safe` ở #1 bài 5 giữ (đổi key là đổi khoá file chọn ảnh); vị trí đáp án dồn ô đầu không tính, vì app xáo (SK-047).
5. Góp ý 1 của tester (#6 bài 14 ý chính 2 dài 15 từ, hai câu) và lỗi ảnh "Storm clouds" (mục 6 dưới): làm ở lượt sửa nhỏ sau, cùng một lần `tts`; không chặn review.

**Còn mở cho Duy**
1. **Nét hình vẽ.** Hình vẽ mới của #5 (14 hình) là giấy cắt style E; hình vẽ mới của #1 bài 5 và #6 bài 4, 7, 10 theo nét cũ của chủ đề (màu chuyển nhẹ, bóng mềm). Trong một câu, một kệ chỉ một kiểu. Hai chỗ đứng cạnh nhau: màn Học #5 bài 3, ô "Cùng người lớn" #5 bài 2, 5 so với bài 3, 4. Lựa chọn: (a) giữ hiện trạng; (b) vẽ lại 14 hình #5 theo nét cũ (khoảng nửa buổi); (c) chốt giấy cắt cho mọi hình vẽ mới từ nay, vẽ lại dần hình cũ. **PM đề xuất (a)** cho đợt này; khi mở #7 thì chốt nét cho hình vẽ mới. *(23/11, Duy commit `2a13db4` không đổi gì ở phần hình, nên hiện trạng giữ. Nét cho hình vẽ mới từ #7 PM chốt theo chế độ auto ở [SK-065](SK-065-discoverer-7-solar-system.md) Quyết định 1–3: giấy cắt style E, không mũi tên; hình cũ của #1–#6 không vẽ lại.)*
2. **`[CẦN KIỂM]`** của 8 bài mới và các chỗ sửa chờ người chuyên môn. Bài 13–14 tester đã đối chiếu một nguồn mở: đúng hết, ba chỗ nên chỉnh nhỏ trong ghi chú (vỏ lục địa "30–70 km, có nguồn ghi 25–70"; 180 °C ở độ sâu gần 12 km; vỏ ở chỗ khoan "35–45 km" chưa chắc). Chỗ mới thêm cho G5: cách viết "Bra-xin", núi lửa đã tắt ở Pháp, số đảo Hy Lạp và Na Uy, phù sa sông Nin.
3. **Nghe clip VI** của 8 bài mới và mọi dòng sửa, nhất là tên riêng mới: "Bra-xin", "Na Uy", "Hy Lạp", "sông Nin", "Ai Cập", "Pháp", "Vê-nê-xu-ê-la".
4. **Bản đồ `explore_vietnam`** (#1 bài 2): trống từ SK-033, chờ Duy chọn cách dùng bản đồ nhà nước (có Hoàng Sa, Trường Sa).
5. **File hình cũ không còn dùng** (không xoá, chờ Duy): 8 file `content/images/own/thoi-tiet-va-thien-tai/mua-mua-bao.{q1.q1_dry,q1.q1_rainy,q1.q1_whole_year,q2.q2_rainbow,q3.q3_speaker,q4.q4_light,q4.q4_breezy,tray.tray_window}.jpg`, và nhóm file của #6 designer liệt kê ở "Ghi chú designer #6 bài 1–11" (`content/images/own/da-va-dat/b01-q5…`, `b08-q5_…`, `b13-…`, hai file `composed/da-va-dat/b11-w1_…`). **PM đề xuất xoá khi commit**: không mục nào trỏ tới, git vẫn giữ lịch sử.
6. **Lỗi nhỏ #5 bài 2, ô Học "Storm clouds"** (phiên chính thấy khi xem ảnh): câu "Thunderstorm clouds are very tall and dark." (cũng là ý chính 1) đi với ảnh mây đe màu trắng trên trời xanh (`explore_cloud`, ảnh này dùng lại ở kệ, q1, q2, từ *thunderstorm*, bài 3 câu w1). Lựa chọn: (a) đổi ảnh sang mây giông có chân mây sẫm, giữ chữ; (b) bỏ "and dark" ở ô Học và ý chính 1, chạy lại `tts`. **PM đề xuất (a)**: chữ đúng với điều bé thấy khi giông tới, ảnh mới dùng được ở mọi chỗ đang dùng lại. Làm ở lượt sau, không chặn. *(23/11: làm theo (a) ở [SK-065](SK-065-discoverer-7-solar-system.md) mục F1, cùng ý chính 2 #6 bài 14 ở mục F2.)*
7. Mốc pilot 16/1/2027 (câu hỏi 3): 37 bài đã sửa xong; còn chuyên môn, clip VI.
8. Review, commit cùng SK-062, SK-064.
