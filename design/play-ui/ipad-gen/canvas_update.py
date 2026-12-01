import json
import os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'project', 'canvas.json')
t = open(P).read()
d = json.loads(t)
assert json.dumps(d, ensure_ascii=False, indent=2) == t

Y0 = 23300
RULES = '''Bố cục iPad riêng (SK-112, designer 01/12) · thay quy tắc khung giấy 600
• Dùng khi horizontalSizeClass = regular (iPad dọc, ngang, Split View 1/2). Compact (Split View 1/3, Slide Over) dùng bố cục iPhone. Ngang khi khung rộng > cao. iPhone giữ khoá dọc
• Lề: trái phải 32, trên 32 (dưới vùng an toàn), dưới 28. Header 64 (Discoverer) / 72 (Explorer), cách vùng dưới 20
• Hai vùng. Ngang: cột lời 372 (= 31,5 % bề rộng, kẹp 340–420) | khe 32 | vùng nội dung phần còn lại (712 ở 1180). Chơi dùng cột sân giỏ 452. Dọc: dải lời trên (linh vật trái, bong bóng phải, cao theo chữ) | khe 24 | vùng nội dung (756 ở 820)
• Linh vật: ngang 96 / 112 (Explorer) đứng trên, bong bóng có đuôi hướng lên; dọc 88 / 104 bên trái, đuôi trái như iPhone
• Lưới nhiều cột, ô không phóng to: ≤ 4 mục → một hàng; 5–6 → 3 × 2; 7–8 → 4 × 2. Chọn ảnh theo số lựa chọn và tỉ lệ ảnh (T18): 2–3 ảnh 5:2 là một cột thẻ 424 × 184 dọc / 334 × 148 ngang; Explorer 2 lựa chọn 340 × 210; Explorer 4 ô vuông 177 / 166; Discoverer ≥ 4 ô đứng 200 × 250 / 184 × 230 (token layout.ipad.grid.choice_picture.*)
• Nút chính có chữ rộng 360, nút mũi tên 200, luôn ở góc dưới phải vùng nội dung (dọc và ngang). Quiz: khoang đáy 140 chứa Kiểm tra; phiếu kết quả trượt lên trong khoang, Tiếp đúng chỗ Kiểm tra
• Chữ và vùng chạm giữ token iPhone (câu 19, chạm 72 / 56 / 48). Chỉ ảnh to lên: ảnh Học tối đa 712 × 600 (ngang), 756 × 680 (dọc)
• VoiceOver: thứ tự DOM là vùng lời rồi vùng nội dung; mỗi vùng là một section có nhãn
• Xoay: giữ một cây view, chỉ đổi HStack ↔ VStack; không mất trạng thái, không phát lại lời đọc
• Motion: chép bộ CSS chung (lay, rise, stamp, pop, fall, slide, grow, sway, nudge); một chuyển động lặp mỗi màn; Giảm chuyển động tắt hết
• Token: layout.ipad.* trong packages/design-tokens/tokens.json (cần npm run export:swift)
• Tweak trên mỗi board: age (Explorer/Discoverer) và trạng thái. Hình là giấy cắt tạm; app dùng ảnh của gói. Chữ tiếng Anh là nháp designer'''

NOTES = {
'Learn': '''Học · trang nhóm, Bé có biết?, Từ mới (tweak age, page)
• Khác iPhone: lời (linh vật, câu, loa) tách khỏi ảnh. Ngang: cột trái 372 có câu, "Bé có biết?" ngay dưới, đáy cột là hàng trang (về trang trước 56 / 72 + chấm trang). Phải: ảnh 712 × ≤ 600 có nhãn nhóm (vàng hoè), mũi tên 200 × 66 / 84 góc dưới phải
• Dọc: dải lời trên, ảnh 756 × ≤ 680, "Bé có biết?" dưới ảnh như iPhone, hàng trang trái + mũi tên phải ở đáy
• Ảnh cắt đầy, viền giấy 10, bo 10 / 22 (Explorer)
• Từ mới: hàng từ 2 cột (iPhone 1 cột), hàng 150: ảnh 122, từ Phudu 32, nghĩa 16, Discoverer có dấu loa 40; khe 16. "Chơi thôi!" 360
• Header Discoverer: tên bài + chủ đề · bài n/N trái, 4 ô bước có nhãn phải (mỗi ô 84 rộng). Explorer: nút về 72 + ô bước 30
• Ảnh Học cần xuất ≥ 1424 px rộng (@2x của 712): dev kiểm content-cli assets''',
'Recap': '''Tổng kết (tweak age; dọc có tweak trang)
• Ngang (khác iPhone): hai trang mở như sách trên một màn, mỗi tờ 546 × 568, nền #F7EFDD, padding 20, khe 24. Tờ trái "Em đã học", tờ phải "Nhớ nhé". Một mũi tên 200 → Thưởng (iPhone cần hai lần chạm). Lời tự đọc: hết tờ trái sang tờ phải
• Discoverer: ý là hàng ảnh 120 + chữ + loa 56; ý đang đọc nâng trên lớp vàng hoè (−4, lớp 8). Tờ phải: thẻ Ý sai → Ý đúng, từ mới 4 cột ô 140, "I can…" có triện lá tre ở đáy
• Explorer: linh vật + bong bóng đọc ý trên tờ trái, ba ảnh vuông 160 một hàng; tờ phải: ảnh 170 × 130 có ngón cái xuống + hai dòng + loa 72, từ mới, mục tiêu
• Dọc: giữ hai trang như iPhone; trang 1 ba ý thành 3 cột 242 (ảnh 4:3 trên, chữ dưới; Explorer ba ảnh 236); trang 2 từ mới ô 180
• Header: Đóng + 4 ô lá tre''',
'Reward': '''Thưởng (tweak age)
• Ngang Discoverer: cột trái 470 (linh vật vui 110, "Well done!" Phudu 48, tên bài, 3 sao 64; đáy: ba ô số cao 72 (đúng, XP, chuỗi) và hàng nút Xem bộ thẻ | mũi tên về 200). Phải: thẻ mới 440, ảnh 330 cao, nghiêng −1,5°, lớp lệch vàng hoè 6 / 8, nhãn đỏ "Thẻ mới". Khe hai vùng 56
• Ngang Explorer: cột trái 420 (linh vật 140, "Great job!" 56, sao 76); phải là sticker tròn 400 chạm để dán; mũi tên 200 góc dưới phải
• Dọc: dải khen trên (linh vật + chữ + sao), thẻ 460 / sticker 440 ở giữa, ô số và nút ở đáy
• Giấy vụn rơi một lần trong dải 180 đầu màn, toàn bề rộng''',
'Play-OneBasket': '''Chơi · Explorer một giỏ (tweak state)
• Ngang (giỏ và kệ cạnh nhau): sân giỏ 452 trái (lời trên, giỏ dưới); kệ phải 3 cột ô 190 × 180, khe 18, giữa vùng. Dọc: lời, sân giỏ, kệ 3 cột ô 200 × 180
• Giỏ mở 240 × 379 (khung 190 × 300 phóng 1,26). Giỏ chờ 88 × 139 xếp dọc bên phải, mờ 45 %, nhãn n/3 rõ. Giỏ đã đủ (nắp, triện) xếp dọc bên trái; chỗ 88 bên trái giữ sẵn từ đầu để giỏ mở không xê dịch
• Đúng/sai/sai lần 2 như iPhone (SK-071); đường bay SK-090, iPad 420 ms
• Xong: ba giỏ đóng 120 (ngang) / 160 (dọc) một hàng trong sân giỏ; mũi tên sang Quiz 280 × 84 giữa vùng kệ, nhún (chuyển động lặp duy nhất)''',
'Play-Sort': '''Chơi · Discoverer mọi giỏ (tweak state)
• Header như iPhone: không in tên bài; 4 ô bước có nhãn + chip +10 XP cao 56
• Ngang: cột 452 trái: hàng lời rồi 3 giỏ 136 × 215 khe 18 ở giữa cột; kệ phải 4 cột ô 146 × 170. Dọc: lời, 3 giỏ 196 × 309 khe 28, kệ 4 cột ô 172 × 176
• Xem to (khác iPhone): thẻ 380 (ảnh 290) nổi giữa vùng kệ, nền điệp 86 % chỉ phủ vùng kệ; không có hàng giỏ mini, ba giỏ thật nâng lên (lớp vàng hoè 6 / 8, −6) và nhận chạm. Đóng 56 ở góc thẻ. VoiceOver: giỏ đọc "Bỏ vào giỏ …"
• Sai lần 2: giỏ đúng nâng vàng hoè, hai giỏ kia mờ 40 %; loa vàng hoè "Nghe gợi ý"
• Xong: kệ thành lỗ lõm rồi thay bằng nút Quiz 360 giữa vùng kệ (nhún); chip XP đóng triện''',
'Arrange': '''Ráp hình arrange_board (tweak age, layout)
• Ngang (kho và bảng cạnh nhau): cột trái 372 là lời + kho (2 cột ô 150 Discoverer có tên / 160 Explorer) + Kiểm tra 340 (Discoverer, xám tới khi đủ ô); phải là bảng 712 × 520 giữa vùng. Dọc: lời, bảng 756 × 520, kho một hàng khe 16, Kiểm tra 360 góc phải
• row: 4 ô với mũi tên giấy 34 giữa. cycle: vòng giấy lõm dày 26, bán kính min(W, H)/2 − ô/2 − 10, 4 ô 150 / 160 ở trên, phải, dưới, trái, ô mốc có ghim đỏ son, mũi tên giấy trên vòng. axis: 3 ô trên nêm chàm mảnh → dày; hai đầu chữ (Discoverer) hoặc chấm nhỏ/to (Explorer). stack: 3 tầng cao (H − 20)/3, nhãn tầng góc trái (Discoverer)
• Explorer: ô đang sáng vàng hoè nhạt (lớp 7, −4), ô xong lá tre. Discoverer: thẻ nhấc ×1,08, −3°, bóng lệch vàng hoè; ô trống còn lại sáng nhạt #F4E6C2; thẻ đã đặt chưa có lá tre tới khi chấm''',
'Quiz': '''Quiz mọi định dạng (tweak age, format; Explorer có chọn ảnh, Đúng/Sai, order_sequence; định dạng khác của Explorer hiện chọn ảnh)
• Header: ô bước có nhãn, rồi bộ đếm câu: Discoverer ô vuông 22 trên chip giấy 56 (VoiceOver "Câu 3 trên 6"), Explorer chấm 24 / 30 (không số)
• Ngang: cột câu hỏi 372 (linh vật, câu, loa). Vùng nội dung 712: hình / bảng trên, lựa chọn dưới, khoang đáy 140 (Kiểm tra 360 phải). Dọc: dải câu hỏi trên, nội dung 756, khoang đáy 140
• chọn ảnh (tweak choices, T18; ảnh phủ ô ảnh, đệm 12): Explorer 3 và Discoverer 2–3 (ảnh 5:2) một cột thẻ 424 × 184 dọc / 334 × 148 ngang, ảnh 400 × 160 / 310 × 124, khe 20 (ngoại lệ của ≤ 4 một hàng); Explorer 2 (17:10) một hàng 340 × 210, ảnh 316 × 186; Explorer 4 ô vuông 177 / 166 khe 16; Discoverer ≥ 4 (4:5) ô đứng 200 × 250 / 184 × 230, 5–6 là 3 × 2, 4 ô một hàng co rộng 177 / 166. Discoverer: tên chồng góc dưới trái ảnh như iPhone
• Chạm là trả lời; chỉ multi_choice (6) có ô đánh dấu góc phải, dòng "Chọn tất cả đáp án đúng." dưới bóng nói (chữ nháp, content-editor chốt) và nút mũi tên 360 (VoiceOver "Kiểm tra"). Không in nhãn hướng dẫn ở định dạng khác
• chọn chữ: ảnh câu hỏi cao 300 / 380, đáp án 2 × 2, ô chữ ≥ 76 (chạm là trả lời)
• Đúng/Sai: ảnh cao tối đa 360 / 440, hai nút cạnh nhau, mỗi nút (vùng − 20)/2 × 150 (Explorer, chỉ ngón cái 104) / 120 (Discoverer, ngón cái 84 + True/Đúng)
• order_sequence: khay lõm có 4 ô số 140 / 150 và mũi tên; thẻ ở hàng dưới khe 24, chỗ đã lấy là lỗ lõm; ô kế tiếp sáng vàng hoè
• picture_bar_chart: biểu đồ cao 300 / 360, cột 96, vạch 0–8; hàng 4 ô ảnh thẳng dưới từng cột là lựa chọn
• điền từ: giấy câu (ảnh 170 × 150 + câu 30, ô trống vàng hoè), thẻ từ 160 × 72 một hàng''',
'QuizResult': '''Phiếu kết quả và gợi ý SK-084 (tweak age, state)
• Khác iPhone: phiếu không phủ cả màn, chỉ trượt lên trong khoang đáy 140 của vùng nội dung (712 ngang, 756 dọc); câu hỏi và lựa chọn vẫn thấy. Discoverer: triện Đúng + lời giải thích + loa + mũi tên 300 (VoiceOver "Câu tiếp") đúng chỗ Kiểm tra; chip +10 XP trên mép phiếu
• Đúng: ô đúng lớp lá tre 5 / 6 + triện 40 / 48. Explorer: không phiếu, linh vật vui, khoang chỉ có mũi tên 220 (VoiceOver "Câu tiếp")
• Sai lần 1, Discoverer: ô sai có mẩu giấy gấp góc, mẩu giấy gập trong khoang (không nút Thử lại: chạm là trả lời, SK-043), loa vàng hoè "Nghe gợi ý"; multi_choice giữ nút Kiểm tra cạnh mẩu. Explorer: không phiếu, ô sai gấp góc, ô đúng nhún nhẹ một lần (bậc 1), bong bóng đọc gợi ý
• Gợi ý bậc 2, Explorer: ô đúng nâng vàng hoè nhạt (lớp 7, −6) và nhún, bàn tay 76 × 100 dưới ô. Discoverer hết lượt: ô đúng vàng hoè nhạt, ô khác mờ 45 %, phiếu linh vật + "Đáp án là…" + mũi tên''',
'Warmup': '''Khởi động (tweak age)
• Cùng khung Quiz; ô bước 1 vàng hoè; bộ đếm câu 2 ô (Discoverer ô vuông, Explorer chấm); nhãn gỉ đồng "Nhớ lại" dưới bong bóng. Không XP
• Discoverer: điền từ (ô trống, 4 thẻ từ; chạm là trả lời, không nút Kiểm tra); Explorer: chọn ảnh 3 lựa chọn một cột thẻ 5:2 như Quiz''',
'Home': '''Trang chủ · Hành trình (tweak age)
• Ngang: thanh bên 300 (#F7EFDD, bóng phải): chào + nhóm tuổi, chip chuỗi ngày và sao 56, 4 mục Hành trình, Thẻ, Từ vựng, Huy hiệu cao 72 / 56 (mục hiện tại giấy sáng + lớp vàng hoè), Cài đặt · Bố mẹ ở đáy. Nội dung 816: thẻ Học tiếp (ảnh 195 × 150, lớp vàng hoè 8, nút 200), bản đồ hai chặng cạnh nhau (2 cột, khe 40)
• Dọc: thanh đầu (avatar 64, chip, cài đặt 56), thẻ Học tiếp, bản đồ một cột zigzag, dải tab đáy 600 canh giữa (ô 64 / 72)
• Trạm: đĩa 76 / 96 (Explorer); đang học có vòng vàng hoè 6; sắp có mờ 55 %. Đường mòn là đá giấy bầu dục 14 × 9, không nét
• Thay Discoverer-Home-iPad (thanh bên 340 + cột 600)''',
'Topic': '''Chủ đề · danh sách bài (tweak age)
• Ngang: cột trái 372: ảnh bìa 372 × 230, tên chủ đề Phudu 30 / 34, tiến độ 5 vạch 40 × 10, linh vật + bong bóng "bài tiếp" ở đáy. Phải: lưới 3 cột ô 220 (ảnh cao 145), khe 26 × 20
• Bài kế nổi (−6, lớp vàng hoè 8) có nhãn đỏ "Học tiếp"; bài xong có triện lá tre 40; bài sắp có là giấy lõm
• Dọc: dải đầu (bìa 300 × 210 + tên, tiến độ), linh vật, lưới 3 cột ô 236
• Thay Topic-Lessons-A-iPad (2 cột)''',
'Onboarding': '''Onboarding (tweak state)
• Chào mừng, ngang: cảnh giấy 560 × 560 bên trái (linh vật trên đồi), chữ + nút 360 bên phải. Dọc: cảnh 600 × 520 trên, chữ giữa (rộng tối đa 560), nút
• Hồ sơ của bé, ngang: cột trái 400 (linh vật 150, câu hỏi, giải thích, ghi chú riêng tư), form tối đa 620, khe 56. Dọc: một cột 640 giữa màn
• Ô nhập 56; lớp và giọng đọc là dải lõm, ô chọn giấy sáng + lớp vàng hoè; avatar 72''',
'Collection': '''Bộ sưu tập (tweak age, tab)
• Ngang: thanh bên 300 dùng chung với Trang chủ (mục hiện tại = tab). Thẻ: lưới 5 cột, ô ≤ 168 × 225, theo bộ. Từ vựng: 3 cột hàng 104 (ảnh 84). Huy hiệu: dải tuần (ô ngày 52), tổng sao, Câu hỏi lớn 3 cột
• Dọc: thanh đầu + dải tab đáy; Thẻ 4 cột, Từ vựng 2 cột, Huy hiệu 3 cột
• Thẻ chưa có: giấy lõm, "?" + "Bài n"; bộ lọc chủ đề là dải lõm''',
'Parent': '''Bố mẹ: Cài đặt, Góc phụ huynh, Nguồn hình (tweak screen)
• Vùng người lớn: chữ 15–17, chạm ≥ 48
• Ngang: danh sách mục 340 trái (Hồ sơ, Tài khoản, Về ứng dụng; mục chọn giấy sáng + lớp vàng hoè), chi tiết phải rộng tối đa 640, khe 40
• Dọc: một cột 640 giữa màn, dải chọn 3 mục trên đầu
• Ngoại lệ có chủ ý với nguyên tắc hai vùng: chữ người lớn giữ dòng ≤ 640''',
}

GROUPS = [
    ('B', 'iPad riêng · B Học, Tổng kết, Thưởng', [('Learn', 'Học'), ('Recap', 'Tổng kết'), ('Reward', 'Thưởng')]),
    ('C', 'iPad riêng · C Chơi: một giỏ, mọi giỏ, xem to, arrange_board', [('Play-OneBasket', 'Chơi · Explorer một giỏ'), ('Play-Sort', 'Chơi · Discoverer mọi giỏ, xem to'), ('Arrange', 'Ráp hình · 4 layout')]),
    ('D', 'iPad riêng · D Quiz mọi định dạng, phiếu kết quả, gợi ý, Khởi động', [('Quiz', 'Quiz · mọi định dạng'), ('QuizResult', 'Quiz · phiếu kết quả, gợi ý SK-084'), ('Warmup', 'Khởi động')]),
    ('A', 'iPad riêng · A Trang chủ, danh sách bài, onboarding', [('Home', 'Trang chủ · Hành trình'), ('Topic', 'Chủ đề · danh sách bài'), ('Onboarding', 'Onboarding')]),
    ('E', 'iPad riêng · E Bộ sưu tập, Bố mẹ', [('Collection', 'Bộ sưu tập'), ('Parent', 'Bố mẹ · Cài đặt · Nguồn hình')]),
]

boards = d['boards']; order = d['order']; notes = d['notes']
for k in list(boards):
    if k.startswith('iPad-'):
        del boards[k]
order[:] = [k for k in order if not k.startswith('iPad-')]
for k in list(notes):
    if k.startswith('ipad112'):
        del notes[k]

notes['ipad112Title'] = {'x': 0, 'y': Y0, 'text': 'iPad riêng · dọc 820 × 1180 và ngang 1180 × 820 (SK-112) · designer 01/12, chờ PM duyệt', 'kind': 'title1', 'maxW': 5600}
notes['ipad112Rules'] = {'x': 5600, 'y': Y0 + 250, 'w': 460, 'fill': 'blue', 'size': 'm', 'text': RULES}
y = Y0 + 250
PAIR_W = 2780
for code, gtitle, items in GROUPS:
    notes[f'ipad112Group{code}'] = {'x': 0, 'y': y, 'text': gtitle, 'kind': 'title1', 'maxW': 5400}
    y += 220
    for i, (key, vn) in enumerate(items):
        col = i % 2
        if i and col == 0:
            y += 1180 + 140
        x = col * PAIR_W
        p = f'iPad-{key}-Portrait.dc.html'; l = f'iPad-{key}-Landscape.dc.html'
        boards[p] = {'x': x, 'y': y, 'w': 820, 'h': 1180, 'title': f'iPad dọc · {vn} (SK-112 {code})', 'radius': 24, 'is_interactive': True}
        boards[l] = {'x': x + 900, 'y': y, 'w': 1180, 'h': 820, 'title': f'iPad ngang · {vn} (SK-112 {code})', 'radius': 24, 'is_interactive': True}
        order += [p, l]
        notes[f'ipad112{key.replace("-", "")}'] = {'x': x + 2160, 'y': y, 'w': 460, 'fill': 'blue', 'size': 's', 'text': NOTES[key]}
    y += 1180 + 260

# board iPad cũ: đánh dấu đã thay
OLD = {'Discoverer-Home-iPad.dc.html': 'Home', 'Discoverer-Learn-iPad.dc.html': 'Learn', 'Discoverer-Play-iPad.dc.html': 'Play-Sort',
       'Discoverer-QuizFill-iPad.dc.html': 'Quiz', 'Discoverer-Quiz-iPad.dc.html': 'Quiz', 'Topic-Lessons-A-iPad.dc.html': 'Topic'}
import re
for k, new in OLD.items():
    # idempotent (T4): gỡ mọi hậu tố cũ rồi gắn đúng một lần
    base = re.sub(r'( · cũ \(khung 600\), thay bằng iPad-[A-Za-z-]+ SK-112)+$', '', boards[k]['title'])
    boards[k]['title'] = base + f' · cũ (khung 600), thay bằng iPad-{new} SK-112'
r = notes['discovererIpadRules']['text']
if not r.startswith('ĐÃ THAY'):
    notes['discovererIpadRules']['text'] = 'ĐÃ THAY bằng bố cục iPad riêng SK-112 (01/12, mục "iPad riêng" cuối canvas); giữ để lưu lại.\n' + r

for f in boards:
    import os
    assert os.path.exists(os.path.join(os.path.dirname(P), f)), f
assert len(order) == len(set(order)) and set(order) == set(boards)
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2))
json.loads(open(P).read())
print('boards', len(boards), 'notes', len(notes), 'end y', y)
