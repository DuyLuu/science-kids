# SK-074 · Đưa bài cũ lên template mới (kế hoạch và điều phối)

Trạng thái: hết hiệu lực (pm 13/12: mọi bài đã lên TEMPLATE hiện hành qua SK-125 GĐ 2 (Discoverer 97, Scientist 67 viết lại; Explorer 64 soi lại) và SK-164–SK-170; các đợt còn lại không còn việc) · Ghi cũ: in_progress (**29/11, PM:** thêm đợt G (SK-079 giỏ pilot trước lô `fact`, xong 25/25) và A1 (SK-080 đợt 1, Duy giao làm ngay); sửa câu "mỗi bài Discoverer mở một lần". Đợt 10 (SK-071 bước 2) nội dung 57/64 bài, 7 chờ A1.) (**28/11: đợt 1, 2, 2b, 3, 4 xong, PM đã nghiệm thu (mục "Nghiệm thu PM đợt 3 và đợt 4 (28/11)"). Đợt 10 chờ Duy thử mẫu giỏ #1. Kế tiếp làm được ngay: đợt 5 (designer ảnh #1 *Bề mặt Trái Đất*, rồi SK-076 D0) và đợt 6**) · Lịch sử: (27/11 lượt 3: đợt 1, 2, 2b xong; mở 27/11; đợt 1 bắt đầu; 27/11 lượt 2: đợt 2 xong phần chính, thêm đợt 2b, phân cảnh báo SK-069 vào đợt) · Ngày: 2026-11-27 · Phụ trách: pm (điều phối); các ticket con ghi người làm · Tester: tester
Nguồn: `docs/audit-template-2026-11-27.md` (bản rà, mục 8 là quyết định 27/11). Duy 27/11 trả lời "có" cho G1–G5 Explorer và cho `fact` Discoverer. Duy kết luận, nguyên văn: "tóm lại lại cập nhật lại những bài cũ theo những ý đã chốt mới, những changes mới." Ba câu còn lại Duy không trả lời; chế độ auto (Duy 17/11, 22/11) nên PM chốt theo đề xuất.

## Mục tiêu

20 chủ đề đang chơi được (Explorer 64 bài, Discoverer 67 bài) theo đúng template hiện hành (luật T1–T15 của bản rà). Pilot Discoverer #1–#6 (37 bài) xong phần của mình trước mốc nội dung 16/1/2027.

## Các ticket con

| Ticket | Việc | Luật bản rà |
| --- | --- | --- |
| [SK-070](SK-070-learn-listen-gate-and-fact.md) lô 4 | `fact` Explorer #9, #10 và dọn 28 chỗ "Dùng lại hình" hai chặng | T7, T14 |
| [SK-069](SK-069-content-cli-image-warnings.md) | Máy kiểm: `image_small`, `image_reused`, `alt_words_en`, ghép ý chính `key_point_picture`; tải bản lớn; chạy cả `content/` | T11, T12, T13 (một phần) |
| [SK-075](SK-075-explorer-g1-g5-and-template.md) | G1–G5 cho 7 bài Explorer; sửa chữ `content/TEMPLATE.md` | T9, TEMPLATE |
| [SK-071](SK-071-explorer-play-sort-into-groups.md) | Chơi Explorer xếp vào giỏ: bước 1 mẫu #1, bước 2 cho 56 bài; gộp sửa ý chính, `alt`, ảnh máy báo | T15 (và T11, T12 Explorer) |
| [SK-076](SK-076-discoverer-learn-fact.md) | `fact` Discoverer: app, pipeline, 67 bài trong 6 lô | T7 Discoverer |
| [SK-077](SK-077-image-fixes-rules-6-13.md) | Sửa ảnh: mục máy báo, 6 ảnh mượn lỗi, lượt #10, rà mắt 37 bài pilot | T12, T13 |
| [SK-054](SK-054-explorer-choice-voiceover-label.md) | VoiceOver: `alt` trước khi trả lời; test hình câu hỏi ẩn ("hàng rào tre") | (bản rà câu 4) |

## Thứ tự (đợt)

Ba luật xếp thứ tự:
1. Một file bài chỉ một phiên sửa tại một lúc.
2. Mỗi bài mở ít lần nhất: việc cùng file thì gộp.
3. Pilot Discoverer đi trước Explorer khi phải chọn, vì mốc 16/1/2027.

| Đợt | Ticket | Việc | Số bài mở | Agent | Bắt đầu khi |
| --- | --- | --- | --- | --- | --- |
| **1** ✓ | SK-070 lô 4 | `fact` 48 nhóm Explorer #9, #10; dọn "Dùng lại hình" (24 dòng, không phải 28: SK-070 Quyết định 52); sửa dòng `>` `lon-len/04`; designer xem 3 ảnh #7, #8. **Xong 27/11, PM nghiệm thu** ("Nghiệm thu PM lô 4"); SK-070 sang `review` | 12 (+1 dòng #8) | content-editor, designer, tester; phiên chính (agent web mở link, TTS, build, chạy thử) | — |
| 2 ✓ | SK-076 mục B → SK-071 bước 1 (dev, vector) → SK-069 | Máy và mẫu, không đụng `content/`: pipeline `fact` Discoverer; schema và vector giỏ; cảnh báo ảnh và ghép ý chính. Designer: màn giỏ, rồi mẫu `fact` Discoverer. ios-dev: engine và màn giỏ, rồi SK-054. **Xong 27/11, PM nghiệm thu** (mục "Nghiệm thu PM đợt 2" ở SK-071, SK-076, SK-069, SK-054) | 0 | dev, tester, designer, ios-dev | — |
| **2b** ✓ | SK-069 mục 9 + SK-076 B4; SK-069 việc phiên chính | Dev: luật 11 theo tuổi (Explorer 2 lần), lý do `option_and_card`, chỉnh `fact_numbers`; chạy lại mục 8. Tester: rà diff, ghim 3 case `key_point_warnings`. Phiên chính: `images fetch --larger` Lower Twin, một lượt fetch `content/images/discoverer` (429); chạy simulator một lần cho màn giỏ (SK-071). **Xong 27/11** (dev 493/493; fetch 0 lỗi; iPhone 16 một lượt). Mẩu `fact` Discoverer trên máy gộp vào D0 (đợt 5). Tester dev lượt 2: 0 lỗi chặn; bốn góp ý nhỏ giao dev ở đợt 4 (SK-069 mục 10, SK-076 B5) | 0 | dev, tester; phiên chính | — |
| **3** ✓ | SK-075 | **Xong 28/11, PM nghiệm thu; SK-075 sang `review`.** G1–G5 cho 7 bài Explorer; sửa `TEMPLATE.md`, gồm luật ảnh 11 nới cho Explorer (B7) và câu `--key-points` ở luật 4 (B8); dọn 3 chỗ "Dùng lại hình" ở `thoi-tiet-va-cac-mua/02`; tester rà lại hai câu đổi sau tester lô 4 | 7 | content-editor, tester; designer (nếu cần ảnh ví dụ thế giới); phiên chính | **Ngay** (đợt 1 xong). Song song đợt 4, xem "Đợt 3 và đợt 4 · brief" |
| **4** ✓ | SK-071 bước 1 (+ SK-077 phần C cho #1, SK-054 máy quét `alt`) | **Xong 28/11, PM nghiệm thu trừ phần của Duy; SK-071 sang `review`, bản Release đã cài iPhone Duy.** Phiên chính thêm `play_types` vào `content/rules.json` (SK-071 Quyết định 16). Đổi khay 8 bài #1 sang giỏ; gộp sửa máy báo của #1; chạy thử; **Duy thử mẫu** | 8 | designer (ảnh #1), content-editor; ios-dev; dev (test `rules`); tester; phiên chính | **Ngay** (đợt 2b xong). Song song đợt 3, trừ đoạn TEMPLATE: chờ SK-075 mục B xong |
| 5 | SK-077 phần A #1 → SK-076 D0 | Designer: ảnh #1 *Bề mặt Trái Đất* trước. Rồi app Discoverer hiện, đọc `fact`; luật `fact` Discoverer vào TEMPLATE; `fact` #1, gộp sửa máy báo | 5 | designer → ios-dev; content-editor; tester; phiên chính | Sau SK-070 lô 4 nghiệm thu, mẫu designer, đợt 2b |
| 6 | SK-077 phần A (designer, theo chủ đề) | Phần ảnh của pilot #2–#6: `--larger`, `images check`, rà mắt, 6 ảnh mượn lỗi, bảng "câu tả ảnh thật". Chỉ sửa `content/images/`; chữ trong bài sửa ở lô `fact` (SK-076 Quyết định 10). Mỗi chủ đề xong trước lô của nó | 0 (chữ gộp vào đợt 7–9) | designer, tester | Rà mắt: ngay khi designer rảnh. Chạy song song đợt 5–9, luôn đi trước lô kế |
| 7 | SK-076 D1 | `fact` #2, #3, #4 + sửa máy báo (ý chính, `alt`, brief) | 13 | content-editor, designer (ảnh brief mới), tester; phiên chính | Sau D0 và phần A của #2–#4 |
| 8 | SK-076 D2 | `fact` #5, #6 file 01–07 + sửa máy báo | 12 | như trên | Sau D1 và phần A của #5, #6 |
| 9 | SK-076 D3 | `fact` #6 file 08–14 + sửa máy báo; **pilot xong** | 7 | như trên | Sau D2; xong trước 16/1/2027 |
| 10 | SK-071 bước 2 (+ SK-077 phần C, SK-054 `alt`) | Giỏ cho 56 bài Explorer #2–#10, mỗi lượt một chủ đề; lấy lại ý chính của 17 bài; gộp sửa ghép ý chính, ảnh, `alt` máy báo (thứ tự trong lượt: SK-071 Quyết định 18) | 56 | designer, content-editor, tester; phiên chính | Sau khi Duy thử mẫu #1 và sau đợt 3. Chạy song song đợt 7–9 được nếu có hai content-editor làm hai thư mục khác nhau; phải chọn thì làm pilot trước |
| 11 | SK-077 phần B → SK-076 D4, D5 | Ảnh Discoverer #7–#10 (máy báo, lượt sửa ảnh #10, khung Lower Twin); rồi `fact` #7, #8 (16 bài), #9, #10 (14 bài) + sửa máy báo; bảng `--key-points` thay bảng tay ở `_topic.md` #10 | 30 | designer, content-editor, tester; phiên chính | Sau đợt 9 |
| **G** ✓ (chèn trước đợt 5–9) | SK-079 bước C, pilot loại (a) | **Giỏ pilot trước lô `fact`** (Duy 28/11 tối "giỏ trước", mốc 16/1; PM chốt qua đêm 29/11 mục 4): đổi 25 bài (a) của pilot #1–#6 sang giỏ 3 giỏ; lượt này **chỉ** sửa `## Chơi` và dòng `>`/`note` tả khay, không đụng `fact`, ý chính, ảnh ô Học. **Xong 29/11 sáng** (25/25; số ở SK-079 "Lô giỏ pilot"). Lô `fact` (đợt 5, 7–9) mở lại các bài này lần nữa | 25 | content-editor, designer (ảnh giỏ), tester | Xong |
| **A1** | SK-080 đợt 1 + SK-079 (b) + SK-081 | Bài chờ `arrange_board` `row`/`cycle`/`axis`/`stack`: 7 bài Explorer (`chuoi-thuc-an/03`, `thoi-tiet-va-cac-mua/05, 06`, `lon-len/01, 05`, `cay-quanh-em/01`, `bau-troi-ngay-va-dem/03`), *Sông hồ* 1, 3, 5, 6; Explorer #1 bài 2, 4, 5, 7 theo lộ trình mẫu; Discoverer (b) pilot còn lại theo bảng rà. Chỉ sửa `## Chơi` (và câu 5 nếu lộ trình đổi); bài Discoverer ở lô `fact` đang chạy thì chờ lô đóng | ≈ 11 + 4 + (b) pilot | dev → ios-dev; content-editor; tester | Duy 29/11 sáng giao làm ngay (SK-080 Quyết định) |
| 12 | SK-070 Quyết định 30, 41, 45; bản rà lại | Danh sách từ Starters/Movers và cảnh báo `validate` (dev); rà từ EN ngoài danh sách trong `fact` cả hai nhóm tuổi (content-editor); PM chạy lại bản rà template, đóng SK-074 | theo máy báo | dev, content-editor, tester, pm | Sau đợt 10, 11 |

Ngoài đợt (ios-dev, không đụng nội dung): SK-054 phần app, làm khi rảnh giữa đợt 2 và đợt 5.

Gộp vào đợt có sẵn (PM 27/11, SK-070 Quyết định 52): ~~18~~ **16** chỗ "Dùng lại hình" trỏ hai chặng ở Explorer (tester lô 4 đếm bằng `reuse.py`, 27/11): `cay-quanh-em/03`, `/05`, `/07` (5 chỗ) và `thoi-tiet-va-cac-mua/01`, `/02` (11 chỗ); danh sách đủ ở SK-070 "Tester lô 4", mục Dọn "Dùng lại hình". Ghi chú SK-058 n5 lượt 2 còn nêu `discoverer/thoi-tiet-va-thien-tai` (dọn ở lô D2, tester đếm lại khi mở) và `discoverer/an-uong-lanh-manh` (đã lưu kho ở SK-062, ngoài SK-074). Content-editor dọn chỗ nào khi mở bài đó: Explorer ở đợt 10, Discoverer ở đợt `fact` SK-076 của chủ đề đó. *(27/11 lượt 3)* Riêng 3 chỗ ở `thoi-tiet-va-cac-mua/02` (`w1` dòng 49, `q1_lotus` 369, `q3_dry` 431) dọn ở **đợt 3**, vì SK-075 mở bài này (luật 2). Cách làm theo SK-070 "Bổ sung brief lô 4" mục 5′. Tester chạy `reuse.py` ở mỗi đợt.

Tổng số bài phải mở lại: 12 + 7 + 8 + 5 + 13 + 12 + 7 + 56 + 30 = **150 lượt mở bài** (Explorer 83, Discoverer 67). *(27/11 lượt 2)* Sửa máy báo của SK-069 (ảnh, `alt`, ý chính) **không thêm lượt mở bài**: mọi bài có cảnh báo đều nằm trong một lượt có sẵn (Explorer: đợt 4, 10; Discoverer: lô `fact` của chủ đề). Phần ảnh của designer chỉ sửa `content/images/`. Mỗi bài Explorer mở tối đa hai lần (`fact` hoặc G1–G5, rồi giỏ), trừ #9 bài 3 mở ba lần (`fact`, G1–G5, giỏ); mỗi bài Discoverer mở **một** lần (lô `fact` gộp chữ của SK-077). Ảnh đổi sau lô thì mở thêm một lần (SK-076 Quyết định 7). *(PM 29/11: câu "một lần" không còn đúng cho Discoverer. Bài Discoverer pilot mở **hai** lần: đợt G (giỏ, chỉ `## Chơi`) hoặc A1 (`arrange_board`), rồi lô `fact`; bài (b) mở ở A1 nếu lô `fact` của chủ đề đã đóng, không thì gộp vào lô. Explorer #1 mở thêm một lần ở A1 cho bài 2, 4, 5, 7 (SK-081, Duy 29/11 sáng chấp nhận). Tổng lượt mở cộng thêm 25 (G) + phần A1.)*

## Phân cảnh báo máy vào đợt (PM 27/11 lượt 2, theo SK-069 mục 8)

`validate content` 27/11: 0 lỗi, **290 cảnh báo** = 151 `md_needs_check` + 64 `explorer_play_legacy` + 54 `key_point_picture` (45 `no_shared_words`, 9 `same_best_group`, 0 `declared_mismatch`) + 20 `alt_words_en` + 1 `age_words_en`. `images check content/images` (27/11 lượt 2, sau SK-069 mục 9): `image_small` **145**, `image_reused` **449** (257 `places_in_lesson`, 93 `option_and_card`, 99 `twice_in_run`). Danh sách từng dòng: `SK-069-canh-bao.tsv` (668 dòng, mọi dòng có số dòng markdown).

| Đợt | Phạm vi | Bài | Bài có cảnh báo* | `image_small` | `places_in_lesson` | `option_and_card` | `twice_in_run` | `alt_words_en` | `no_shared_words` | `same_best_group` | `explorer_play_legacy` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | Explorer #1 | 8 | 8 | 10 | 13 | 7 | 4 | 0 | 2 | 2 | 8 |
| 5 (D0) | Discoverer #1 | 5 | 5 | 6 | 10 | 10 | 12 | 0 | 0 | 0 | — |
| 7 (D1) | Discoverer #2, #3, #4 | 13 | 13 | 27 | 10 | 4 | 15 | 9 | 4 | 0 | — |
| 8 (D2) | Discoverer #5, #6 file 01–07 | 12 | 10 | 3 | 8 | 0 | 4 | 0 | 2 | 1 | — |
| 9 (D3) | Discoverer #6 file 08–14 | 7 | 6 | 10 | 5 | 4 | 3 | 2 | 0 | 2 | — |
| 10 | Explorer #2–#10 | 56 | 56 | 78 | 166 | 39 | 27 | 3 | 37 | 4 | 56 |
| 11 (D4) | Discoverer #7, #8 | 16 | 16 | 11 | 45 | 29 | 30 | 1 | 0 | 0 | — |
| 11 (D5) | Discoverer #9, #10 | 14 | 4 | 0 | 0 | 0 | 4 | 5 | 0 | 0 | — |
| | **Tổng** | **131** | **118** | **145** | **257** | **93** | **99** | **20** | **45** | **9** | **64** |

\* Hai cột `option_and_card`, `twice_in_run` là số chạy lại sau SK-069 mục 9 (27/11 lượt 2, `SK-069-canh-bao.tsv` 668 dòng; PM tách theo đợt 27/11 lượt 3). Lần chạy đầu (789 dòng) có một cột `twice_in_run` 313. Cột "Bài có cảnh báo" vẫn là số lần chạy đầu: ở Explorer, mọi bài vẫn có ít nhất `explorer_play_legacy`, nên không đổi.

Ghi chú:
- Pilot (đợt 5, 7–9): 34/37 bài, 151 dòng. Không bài pilot nào phải mở thêm.
- `places_in_lesson` ở Explorer chạy lại **sau khi** đổi giỏ, vì ảnh giỏ lấy từ ô Học thêm một chỗ dùng.
- `image_small`: chạy `images fetch --larger` cho chủ đề trước (SK-077 Quyết định 8); dự kiến một phần tự hết, phần còn lại đổi ảnh.
- `md_needs_check` (151, dòng `[CẦN KIỂM]` chờ người chuyên môn) và `age_words_en` (1) có từ trước 27/11, không thuộc các đợt này.

## Đợt 1 · brief

Brief đầy đủ ở SK-070: "Nghiệm thu PM lô 3" mục 6 (brief content-editor, tester, designer), cộng "Bổ sung brief lô 4 (PM 27/11)". PM đã kiểm lại ngày 27/11: kế hoạch và ba brief **vẫn đúng**, bổ sung bốn điểm:
1. dọn 28 chỗ "Dùng lại hình" trước khi viết `fact` (Quyết định 43);
2. `fact` #9 bài 3 không dựa vào lúa, ruộng (Quyết định 44);
3. chữ cần sửa ở `lon-len/04:127` là "nhìn thấy được trong ảnh (trâu mẹ có sừng đứng cạnh nghé)";
4. không đụng hình câu hỏi giữ chỗ "hàng rào tre" (Quyết định 42).

Thứ tự trong đợt 1, theo SK-070 mục 6:
1. Content-editor làm lượt sửa đầu. Song song, designer xem 3 ảnh.
2. Content-editor dọn "Dùng lại hình", rồi soạn `fact` #9, rồi #10. Bài 3, 6 của #10 làm sau cùng. Song song, agent web mở link.
3. Phiên chính chạy `validate`, `tts`, `build --require-lang en,vi`, `check-pack`.
4. Tester rà, kể cả máy `reuse.py` và bốn câu lô 3.
5. Phiên chính chạy thử một lần trên iPhone 16.
6. PM nghiệm thu lô 4.

## Đợt 2 · brief ngắn (chạy song song đợt 1 nếu phiên chính muốn)

- **dev:** theo thứ tự (SK-069 Quyết định 4).
  1. SK-076 mục B: thêm `discoverer` vào `FACT_AGE_GROUPS` trong `tools/content-cli/src/validate/age-rules.ts`, kèm test.
  2. SK-071 phần dev: block `sort_into_groups` trong schema, zod, `rules.json`, `validate`, `build`.
  3. SK-069 mục 1–8.

  Xong mỗi ticket thì ghi số test và file đã sửa vào ticket đó. Không sửa `content/`.
- **tester:** vector `packages/content-schema/test-vectors/sort-into-groups.json` (SK-071, ≥ 12 ca) và `key-point-pictures.json` (SK-069 mục 7, ≥ 8 ca, kết quả mong đợi lấy từ `LessonRecap.swift`).
- **designer** (sau 3 ảnh của đợt 1):
  1. màn `sort_into_groups` theo SK-071 mục designer, dùng luật kéo của SK-073;
  2. mẫu "Bé có biết?" Discoverer theo SK-076 mục A.

  Chỉ sửa `design/`.
- **ios-dev:** `SortIntoGroups` trong ContentModel và `sortIntoGroups` trong LessonEngine, chạy vector khi tester xong. Màn giỏ khi có spec. Rồi SK-076 mục C khi có mẫu, rồi SK-054. SK-073 còn sửa `LessonPlayer` mà chưa commit: làm trên bản hiện tại, không đụng phần của SK-073.

## Nghiệm thu PM đợt 1, 2, 2b (27/11, lượt 3)

- **Đợt 1** (SK-070 lô 4): đạt, lô 4 done. 64/64 bài Explorer có `fact`. SK-070 sang `review`. Chi tiết: SK-070 "Nghiệm thu PM lô 4".
- **Đợt 2 và 2b:** đạt. Mỗi ticket có mục "Nghiệm thu PM đợt 2": [SK-071](SK-071-explorer-play-sort-into-groups.md) (phần máy và màn bước 1; còn nội dung #1), [SK-076](SK-076-discoverer-learn-fact.md) (A, B1–B4, C; tiêu chí trên máy chuyển D0), [SK-069](SK-069-content-cli-image-warnings.md) (14/14 tiêu chí, `review`), [SK-054](SK-054-explorer-choice-voiceover-label.md) (phần app; còn máy quét `alt`).
- **Chạy một lần trên iPhone 16 (phiên chính 27/11):** unit ContentModel 33, LessonEngine 24 (`sort-into-groups` 27/27), LessonPlayer 196 pass. UI pass: `SK071SortUITests` ×2, `SK054ChoiceVoiceOverUITests` ×2, `SK047FlowUITests` (LearnWaits, SK062 RunThrough, SK072, SK073 Pick, ShelfTapZooms). `content-cli` 493/493, `content-schema` 196/196, `validate content` 0 lỗi.
- **Tester dev lượt 2** (SK-069 mục 9, SK-076 B4): 0 lỗi chặn. Bốn góp ý nhỏ thành việc dev ở đợt 4: SK-069 mục 10 (pointer `option_and_card`, tóm tắt theo `reason`, `--rules` cho `images check`) và SK-076 B5 (đơn vị viết liền chữ số).
- **Còn mở, không chặn đợt 3, 4:** thiết kế hướng 1 (giỏ) và hướng A (`fact` Discoverer) chốt tạm theo designer, Duy chưa trả lời. Dấu gấp góc SK-044 trên màn giỏ: Duy xem khi thử mẫu.

## Đợt 3 và đợt 4 · brief (PM 27/11, lượt 3)

### Chạy song song được không

**Được, với ba điều kiện.** Hai đợt mở hai nhóm file bài khác nhau. Chúng chỉ chung một file nguồn là `content/TEMPLATE.md`, chung gói build và chung simulator.

| Vùng | Đợt 3 (SK-075) | Đợt 4 (SK-071 bước 1) |
| --- | --- | --- |
| Bài | `sinh-vat-song-o-dau/07`, `noi-song-tren-trai-dat/03`, `thoi-tiet-va-cac-mua/02`–`05`, `nui-song-va-bien/03`, cộng file có Khởi động trỏ tới các bài đó (`cay-quanh-em/07`, `noi-song-tren-trai-dat/04`, `nui-song-va-bien/04`, `/06`, `thoi-tiet-va-cac-mua/06`) | `goi-ten-va-nhom-dong-vat/01`–`08` |
| `_topic.md` | bốn chủ đề trên | `goi-ten-va-nhom-dong-vat` |
| `content/TEMPLATE.md` | mục B1–B5, B7, B8 | đoạn khay Chơi Explorer (khung `sort_into_groups`) |
| `content/rules.json` | — | `play_types` (phiên chính) |
| `content/syllabus.json` | tên #9/3 (phiên chính) | — |
| `content/images/` | json của chủ đề có ảnh mới (nếu có) | `content/images/explorer/goi-ten-va-nhom-dong-vat/` |
| `tools/`, `apps/ios/` | — | `tools/content-cli` (dev: `test/rules.test.ts`, SK-069 mục 10, SK-076 B5); UI test bài thật (ios-dev) |

Ba điều kiện:
1. **`TEMPLATE.md` một người một lúc.** Content-editor đợt 3 làm mục B của SK-075 **trước tiên**, báo phiên chính khi xong. Content-editor đợt 4 chỉ sửa đoạn khay Chơi **sau** mốc đó; trước đó làm 8 bài.
2. **Đợt 4 không mở file ngoài `goi-ten-va-nhom-dong-vat/`.** Bốn file ở chủ đề khác có Khởi động trỏ vào #1/7 (`chuoi-thuc-an/01`, `sinh-vat-song-o-dau/04`, `/06`, `/07`); `/07` là bài của đợt 3. Khi sửa ghép ý chính #1/7 (`no_shared_words`), ưu tiên sửa câu chính hay nhãn ô trong bài #1, không đổi ý của ý chính. Nếu buộc phải đổi ý mà Khởi động ở chủ đề khác mất căn cứ, ghi vào SK-071 để sửa ở đợt 10 (các file đó mở lại ở đợt 10), không tự mở.
3. **Phiên chính chạy pipeline và simulator tuần tự.** Lệnh `validate`, `tts`, `build`, `check-pack` không chạy chồng lên nhau. Gói `content/.build/pack` build sau khi lượt chữ của đợt nào xong. Chỉ một iPhone 16; nếu hai đợt xong gần nhau thì gộp một lượt chạy thử.

Hai content-editor làm song song trên hai thư mục là cách SK-074 đã cho ở đợt 10. Nếu chỉ chạy được một content-editor, làm **đợt 4 trước** (nằm trên đường găng vì còn chờ Duy thử mẫu), nhưng mục B của SK-075 vẫn làm trước đoạn TEMPLATE của đợt 4.

### Đợt 3 · SK-075 (G1–G5 cho 7 bài Explorer, TEMPLATE)

**content-editor** (chỉ sửa `content/` và ticket SK-075)
- Đọc: [SK-075](SK-075-explorer-g1-g5-and-template.md) toàn bộ; `content/TEMPLATE.md`; `docs/discoverer-review-2026-11-20.md` dòng 17–21 (G1–G5); SK-063 (cách sửa Discoverer); SK-070 Quyết định 21–55 (luật `fact`); [SK-069](SK-069-content-cli-image-warnings.md) Quyết định 8, 9.
- Bước 1, `TEMPLATE.md` mục B, làm trước:
  - B1–B5 như ticket;
  - **B7, luật ảnh 11 mới:** lượt là Khởi động + Quiz; Discoverer, Scientist một ảnh hiện một lần; Explorer tối đa hai lần, ở hai câu hỏi hai điều khác nhau, lần sau không để bé trả lời bằng cách nhớ đáp án câu trước; mọi tuổi không để ảnh vừa là lựa chọn câu này vừa là thẻ câu khác (máy báo `option_and_card`, luật 7);
  - **B8, luật 4:** "Bảng 'Ghép ý chính' lấy từ `validate --key-points`, không đếm tay.";
  - B6: không sửa đoạn `fact` và đoạn khay Chơi. Xong thì báo phiên chính để mở khoá cho đợt 4.
- Bước 2, bảy bài theo mục A. Tên mới #9/3 (EN, VI) và cách xử lý #2/7 (ba hướng) ghi đề xuất có lý do. PM chốt theo đề xuất (Quyết định 3), không chờ Duy.
- Hệ quả A3, ghi thành bảng. Khay Chơi chỉ sửa chữ. Ghép ý chính phải đúng ô ở cả 7 bài; nhờ phiên chính in `validate --key-points`.
- Gộp cùng lượt: dọn 3 chỗ "Dùng lại hình" hai chặng ở `thoi-tiet-va-cac-mua/02` (`w1`, `q1_lotus`, `q3_dry`), theo SK-070 "Bổ sung brief lô 4" mục 5′. Cảnh báo ảnh khác của 7 bài (`image_small`, `places_in_lesson`, `option_and_card`, `twice_in_run`) để đợt 10.
- `fact` đổi (nếu có): ≤ 8 từ EN, luật SK-070, hai nguồn. Ghi link đề xuất; phiên chính nhờ agent web mở rồi mới chốt.
- Bàn giao: mục "Content-editor (đợt 3)" trong SK-075. Gồm: bảng đổi từng bài, bảng hệ quả, ghép ý chính, danh sách chuỗi đổi (để TTS), chữ VI nên nghe, câu hỏi cho PM.

**tester** (thư mục test, scratchpad, ghi vào ticket)
- Ngay, không chờ content-editor:
  1. Quét A′ trên 64 bài Explorer, ghi vào SK-075.
  2. Rà lại hai câu đổi sau tester lô 4 của SK-070 (Bay EN/VI, Twinkle EN): mở ảnh Bay trong gói, đo clip bằng `afinfo`, đọc log Whisper. Ghi "Tester rà lại lô 4" vào cuối SK-070.
  3. Khi rảnh: ghim `key_point_warnings` case 004, 007, 013 (SK-069 Quyết định 12); chạy lệnh `validate` của dev trên fixture `play-sort-into-groups.json` (SK-071 dev lượt 2).
- Sau phiên chính đóng gói: rà theo mọi tiêu chí SK-075, đọc lại `TEMPLATE.md` (B1–B5, B7, B8), chạy `reuse.py` trên `thoi-tiet-va-cac-mua/`. Ghi "Tester đợt 3" vào SK-075.

**phiên chính**
- Agent web mở link `fact` mới (nếu có).
- `validate` (cả `--key-points` cho 7 bài). TTS EN, VI cho bốn chủ đề có chuỗi đổi. Rồi `build --require-lang en,vi`, `check-pack`.
- Sửa tên #9/3 trong `content/syllabus.json`. Cắt clip VI mới vào thư mục nghe; cắt thêm ba clip lô 4 SK-070 (Bay EN, VI; Twinkle EN).
- iPhone 16 một lần: Chủ đề #9 hiện tên mới; mở một bài #5 đã sửa.

**designer** (chỉ khi có brief ảnh mới cho ví dụ thế giới): tìm ảnh theo luật 6–13 vào json của chủ đề đó, chạy `images check`.

**PM:** sửa `syllabus.md` (và `syllabus-lessons.md` nếu có) theo tên mới; ghi thay đổi vào SK-048, SK-050, SK-058; nghiệm thu.

**Xong là:** tiêu chí SK-075 tick hết; `validate` 0 lỗi; `check-pack` OK; tester 0 lỗi chặn.

### Đợt 4 · SK-071 bước 1 (giỏ cho 8 bài Explorer #1) + SK-077 phần C (#1) + SK-054 máy quét `alt`

Thứ tự (SK-071 Quyết định 16, 18; SK-054):
1. **Phiên chính + dev, ngay:**
   - Phiên chính thêm vào `content/rules.json`: `"play_types": ["sort_into_groups"]` ở `explorer.authoring`; `["build_tray"]` ở `discoverer.authoring` và `scientist.authoring`.
   - Dev, cùng lượt: sửa bảng `AUTHORING` trong `tools/content-cli/test/rules.test.ts`, thêm test "`PLAY_TYPES_BY_AGE` trùng `rules.json`". Gộp bốn sửa nhỏ của tester dev lượt 2: [SK-069](SK-069-content-cli-image-warnings.md) mục 10 (pointer `option_and_card`, tóm tắt theo `reason`, `--rules` cho `images check`; sinh lại TSV) và [SK-076](SK-076-discoverer-learn-fact.md) B5 (đơn vị viết liền chữ số). Rồi `npm test`, ghi số vào từng ticket. Không sửa `content/`.
   - Kiểm: `validate content` vẫn 0 lỗi, 290 cảnh báo; `build`, `check-pack` OK; ghi vào SK-071.
2. **Tester, trước khi content-editor mở #1:** viết máy quét `alt` lựa chọn của SK-054, chạy trên 64 bài Explorer. Ghi số câu đã quét và số `alt` bị báo theo chủ đề vào SK-054, kèm danh sách của #1.
3. **Designer, song song bước 2:** `images fetch --larger` cho `content/images/explorer/goi-ten-va-nhom-dong-vat/`, rồi `images check`, xem lại khung ảnh mới tải. Ghi số #1 vào SK-077 phần C. Số hiện tại: `image_small` 10, `places_in_lesson` 13, `option_and_card` 7, `twice_in_run` 4.
4. **Content-editor** (chỉ sửa `goi-ten-va-nhom-dong-vat/` và ticket SK-071):
   - Đọc SK-071: Khuyến nghị, Phạm vi › content-editor, Quyết định 1–22, Designer "Cho content-editor", Dev "Cú pháp markdown"; `tools/content-cli/README.md` mục "Đọc markdown"; fixture `packages/content-schema/fixtures/variants/play-sort-into-groups.json`.
   - Mỗi bài: khối `### tray` thành `type: sort_into_groups`. Nhóm `required` thành giỏ (2–3); món thành thẻ (4–6, chia đều); bỏ bẫy, có dòng `>` lý do.
   - `feedback` mỗi thẻ ≤ 8 từ EN, chỉ chỗ cần nhìn, không nói đáp án. `prompt`, `messages.start`, `messages.done`. Tên giỏ khoảng 20 ký tự trở xuống.
   - Ảnh giỏ lấy từ ô Học, **khác loài với mọi thẻ** và không giống thẻ nào.
   - Lấy lại ý chính SK-072 làm mất: `all_birds_fly` (#1/3) và #1/6.
   - Ý phân biệt của bẫy cũ chưa có câu Quiz nào hỏi thì ghi đề xuất, không thêm câu.
   - Gộp máy báo của #1:
     - ghép ý chính: `same_best_group` #1/5, #1/6; `no_shared_words` #1/7 ý 1, ý 3 (điều kiện 2 ở trên);
     - `alt` máy quét SK-054 báo;
     - ảnh: `option_and_card` 7, `twice_in_run` 4 (hiện từ 3 lần), `image_small` còn lại sau `--larger`. Sửa `alt` và brief, designer lấy ảnh. Hai lần hiện của một ảnh phải hỏi hai điều khác nhau (kiểm bằng mắt).
   - Câu chính ô đổi thì kiểm lại `fact` của ô đó theo luật SK-070 (lô 1). Không đổi `fact` nếu không buộc.
   - Bảng "số chỗ dùng mỗi ảnh" ở Ghi chú cho hoạ sĩ. Chốt bảng **sau** khi chạy lại `images check`, vì ảnh giỏ là thêm một chỗ dùng.
   - Cuối cùng, sau khi SK-075 mục B xong: đoạn khay Chơi Explorer của `content/TEMPLATE.md` có khung `sort_into_groups`.
   - Bàn giao: mục "Content-editor bước 1 (đợt 4)" trong SK-071. Gồm: bảng giỏ và thẻ từng bài, bảng hệ quả, máy báo đã sửa hay để lại (có lý do), chuỗi đổi, chữ VI nên nghe.
5. **Designer:** lấy ảnh cho brief mới (ảnh giỏ, ảnh đổi), `images check` lại.
6. **Phiên chính:** `validate --key-points` cho #1, `images check`, TTS EN, VI cho `goi-ten-va-nhom-dong-vat`, `build --require-lang en,vi`, `check-pack`.
7. **ios-dev:**
   - UI test cho các tiêu chí SK-071 "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo" chạy trên **bài thật** `goi-ten-va-nhom-dong-vat/01` (mèo, chim, giỏ đi, bay, bơi).
   - Chạy `content-cli validate` trên `apps/ios/TestContent/explorer/fixture-explorer-sort`.
   - Một lượt trên iPhone 16, có hẹn giờ: unit ContentModel, ContentKit, LessonEngine, LessonPlayer, ScienceKidsTests; UI SK071, SK054, SK047; một bài Explorer chưa đổi (`cay-quanh-em/01`) tới Quiz; Reduce Motion.
   - iPad: Duy kiểm máy thật, trừ khi Duy cho chạy simulator iPad.
8. **Tester:** rà 8 bài theo tiêu chí "Nội dung #1" của SK-071, `alt` đã sửa (SK-054), `images check` #1, `reuse.py`, diff `rules.test.ts`. Ghi "Tester đợt 4" vào SK-071.
9. **Phiên chính:** bản Release, cài iPhone Duy. **Duy thử mẫu #1**, so với khay SK-072 và SK-073.
10. **PM:** nghiệm thu bước 1 trừ phần của Duy; ghi kết luận vào SK-026, SK-040, SK-043, SK-047 câu 4.

**Xong là:**
- 8/8 bài #1 dùng giỏ; `validate` 0 lỗi, `explorer_play_legacy` còn 56; `check-pack` OK;
- #1 có 0 cảnh báo ảnh theo ngưỡng Explorer, hoặc mỗi dòng còn lại có lý do;
- tiêu chí bước 1 tick, trừ phần cần Duy;
- bản Release đã cài trên iPhone Duy.

## Nghiệm thu PM đợt 3 và đợt 4 (28/11, chế độ auto)

**Kết luận: cả hai đợt đạt.** SK-075 sang `review` (11/11 tiêu chí). SK-071 sang `review` cho bước 1: 8/11 tiêu chí, ba dòng còn lại cần Duy (Giảm chuyển động phần nhìn bằng mắt, VoiceOver thật, iPad). Chi tiết ở "Nghiệm thu PM (28/11)" của SK-075 và "Nghiệm thu PM bước 1 (28/11)" của SK-071.

### 1. Đối chiếu "Xong là"

| Đợt | Điều | Kết quả |
| --- | --- | --- |
| 3 | Tiêu chí SK-075 tick hết | Đạt, 11/11 |
| 3 | `validate` 0 lỗi; `check-pack` OK; tester 0 lỗi chặn | Đạt |
| 4 | 8/8 bài #1 dùng giỏ; `validate` 0 lỗi, `explorer_play_legacy` còn 56; `check-pack` OK | Đạt |
| 4 | #1 có 0 cảnh báo ảnh theo ngưỡng Explorer | Đạt: `images check` #1 0 dòng |
| 4 | Tiêu chí bước 1 tick, trừ phần cần Duy | Đạt: 8 tick, 3 chờ Duy |
| 4 | Bản Release cài trên iPhone Duy | Đạt |

Lượt chạy của phiên chính 28/11 (một lượt cho cả hai đợt):
- `content/rules.json` có `play_types`.
- `content/syllabus.json` có ba tên mới.
- `validate content`: 0 lỗi, 270 cảnh báo (trước hai đợt 290); `explorer_play_legacy` 56.
- `images check`: #1 0 cảnh báo.
- TTS EN, VI; `build --require-lang en,vi`; `check-pack` OK (2523 ảnh, 0 lỗi).
- iPhone 16: unit 406/406, UI 30/30. Test SK047 sửa sau lượt chạy, phiên chính chạy lại riêng test đó, đạt.
- Clip nghe cho Duy: 40 clip ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/2e25a331-48c3-4725-8af8-ae524833a084/scratchpad/sk074-r34-nghe-vi/` (có `README`), đã ghi vào `docs/tasks.md` mục 5.

Dev đợt 4: `rules.test.ts` có test `PLAY_TYPES_BY_AGE` trùng `rules.json`; `content-cli` 503/503 (tester chạy). SK-069 mục 10 và SK-076 B5 đã làm (ghi ở hai ticket đó).

### 2. Tên bài đổi (PM chốt theo chế độ auto)

- #9/3 **Plains · Đồng bằng**.
- #2/7 **What tiny animals need · Con vật nhỏ cần gì**.
- #1/1, chỉ tên VI: **Những con vật quen thuộc**.

PM đã sửa `syllabus.md` (nhật ký 28/11), `syllabus-lessons.md`, `docs/oak/` (hai file), và ghi vào SK-041, SK-046, SK-048, SK-050, SK-058. Đã ghi kết luận về giỏ vào SK-026, SK-040, SK-043, SK-047 câu 4.

### 3. Dời sang đợt 10, 11

**Đợt 10** (Explorer #2–#10, giỏ và máy báo; lượt mở bài có sẵn, không thêm lượt):
1. **`alt` P1 của các chủ đề khác.** Máy quét SK-054 đã chạy trên 64 bài; #1 nay 0 dòng. Sửa `alt` lựa chọn lộ đáp án ở chủ đề nào thì làm trong lượt giỏ của chủ đề đó (SK-071 Quyết định 27/11 điểm 2). Danh sách theo chủ đề ở SK-054.
2. **#1 bài 8 q5 cá ngựa:** cá ngựa nay là ảnh mới duy nhất, mà lại là đáp án, nên có thể vướng luật "đáp án không là ảnh mới duy nhất". Content-editor chọn: giữ và ghi lý do DOK 2, hoặc đổi một lựa chọn sai sang ảnh lạ. #1 không mở lại riêng cho việc này: sửa khi có lượt mở #1, hoặc ghi vào SK-071 nếu Duy thử mẫu xong mà phải sửa #1.
3. **Miệng giỏ che mép trên của ảnh mẫu 8–10 pt** (cánh cò bài 1, mép trời bài 2). Designer so với canvas `x71-start`. Nếu lệch spec thì ghi việc cho ios-dev; nếu đúng ý thì ghi lại để content-editor, designer chọn khung ảnh giỏ chừa mép trên. Làm trước khi chọn ảnh giỏ cho #2.
4. Đầu đợt, tester chạy `reuse.py` trên #1 (lượt sửa sau tester không có tester lượt hai). Sửa 5 dòng "Dùng lại hình" hỏng (`tray_stool`, `tray_rubber_duck`) ở `chuoi-thuc-an/01`, `co-the-cua-em/01`, `/02`, `lon-len/01`.
5. Từ SK-075:
   - `thoi-tiet-va-cac-mua/01`: `no_shared_words` ý 1, ý 3; ghi chú theo miền.
   - #5/5: ghép ý chính hoà 2–2, chạy `--key-points` ngay sau khi sửa.
   - Ô Spring #5/2: thêm ví dụ nơi khác ngay trong ô (tuỳ chọn).
   - `nui-song-va-bien/03`: chữ "dự kiến" ở dòng `>` ghép ý chính.
   - #2/7: hai chữ hành vi trong quiz, nếu Duy muốn sạch hơn.
   - Ô "Tet" #5/5 thành "New Year" chung, nếu Duy muốn.
6. Ảnh giỏ: luật SK-071 Quyết định 24 (ưu tiên ô Học, được lấy ảnh khác khi có lý do).

**Đợt 11:** tên bài cũ #9/3 trong ghi chú biên tập ba bài Discoverer: `song-ho-va-vong-tuan-hoan-nuoc/_topic.md`, `/03`, `dai-duong/01` (SK-075 góp ý 5). PM grep thêm một chỗ cùng loại: `song-ho-va-vong-tuan-hoan-nuoc/07` dòng 708 còn tên VI cũ #1/01 "Con vật nuôi trong nhà". Sửa cùng lượt đó.

### 4. Đề xuất ticket nhỏ cho ios-dev (ngoài đợt)

`AVAudioPlayer.play` (và `prepareToPlay`) chạy trên luồng chính trong `AVClipBackend.play`. Khi CoreAudio kẹt (gặp trên Mac 28/11), cả app đứng. PM đề xuất mở ticket nhỏ cho ios-dev:
- chuyển phát clip sang hàng đợi nền, hoặc có hẹn giờ bỏ qua clip;
- tiêu chí: backend giả treo thì màn vẫn chạm được và bài đi tiếp không tiếng.

Không chặn đợt nào; làm khi ios-dev rảnh. Phiên chính đồng ý thì PM viết ticket (số kế tiếp).

### 5. Việc của Duy (không ai làm thay được)

- **Có chặn đợt 10:** thử mẫu giỏ #1 trên iPhone thật (bản Release đã cài), so với khay SK-072, SK-073.
- Nghe 40 clip ở `sk074-r34-nghe-vi`.
- Kiểm trên máy thật: iPad (bài #1/5, 3 giỏ 6 thẻ), VoiceOver ("Put in …"), Giảm chuyển động.
- Các quyết định PM chốt tạm, Duy đổi được:
  - ba bài hai giỏ;
  - ảnh giỏ không lấy từ ô Học ở bài 1, 2, 3, 5;
  - ba tên mới;
  - #5/5 giữ tên "Twelve months";
  - giữ ô "Tet".
- Commit.

## Ngoài phạm vi

- Rà ảnh bằng mắt toàn bộ 131 bài (phương án (c) của bản rà).
- Explorer bài khác ngoài 7 bài G1–G5, trừ khi máy quét của SK-075 báo.
- Scientist.
- Commit, publish: Duy làm.

## Tiêu chí nghiệm thu (đóng SK-074)

- [ ] SK-070 lô 4, SK-069, SK-075, SK-071 (bước 1 và 2), SK-076 (D0–D5), SK-077 (A, B, C) đều ở `review` hoặc `done`, PM đã nghiệm thu. *(27/11 lượt 3: SK-070 lô 4 và SK-069 xong, `review`. 28/11: SK-075 `review`; SK-071 bước 1 `review`, chờ Duy thử mẫu; SK-077 phần C cho #1 xong)*
- [ ] PM chạy lại bản rà template (cùng cách mục 1 của bản rà 27/11). Kết quả:
  - 20 chủ đề đạt T1–T15;
  - T10: Discoverer #1–#6 giữ nét cũ, có chủ ý;
  - T13: phần rà bằng mắt chỉ áp cho 37 bài pilot.
- [ ] `validate` cả `content/` 0 lỗi; 0 cảnh báo `explorer_play_legacy`; 0 cảnh báo `fact_age_group` ở Discoverer (tên mã mới của `fact_not_explorer`). Cảnh báo ảnh (theo ngưỡng theo tuổi của SK-069 mục 9), ghép ý chính và `fact_numbers` còn lại đều có lý do ghi trong ticket.
- [ ] Pilot: 37 bài có `fact`, qua rà ảnh bằng mắt, xong trước 16/1/2027.
- [ ] Clip VI mới của mọi đợt có trong danh sách nghe cho Duy (`docs/tasks.md` mục 5).

## Phụ thuộc · Câu hỏi còn mở

**Chờ Duy, có chặn:**
- Duy thử mẫu giỏ #1 thì mới làm đợt 10. *(28/11: đợt 4 xong, bản Release đã cài iPhone Duy.)*

**Chờ Duy, không chặn:**
- commit lô 3 SK-070 và các đợt sau;
- SK-061 (#10 bài 3, bài 6). Đợt 1 làm hai bài này sau cùng;
- nghe clip VI;
- `[CẦN KIỂM]` chờ người chuyên môn;
- publish canvas (màn giỏ, mẫu `fact` Discoverer). *(27/11 lượt 3)* Hướng 1 (giỏ) và hướng A (`fact` Discoverer) đang chốt tạm theo designer;
- *(27/11 lượt 3)* nhãn "Bé có biết?" dùng chung cho Discoverer (SK-076 Quyết định 12; nên trả lời trước khi D0 đóng ở đợt 5);
- *(27/11 lượt 3)* #10/6 Far away gần ý thẻ `sun_card` (SK-070 Quyết định 55, để mở, giữ câu).
- *(28/11)* nghe 40 clip đợt 3–4; iPad, VoiceOver, Giảm chuyển động của màn giỏ; các quyết định chốt tạm ở mục "Nghiệm thu PM đợt 3 và đợt 4" mục 5.
