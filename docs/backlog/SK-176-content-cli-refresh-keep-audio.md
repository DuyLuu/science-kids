# SK-176 · content-cli: `tts` không làm mất clip thứ tiếng kia, `--cache-only` và lệnh `refresh` một bước

Trạng thái: done (14/12, tester PASS; góp ý nhỏ: help --cache-only nói rõ index.json có thể được ghi lại khi đủ clip; carry chưa kiểm hash còn trong cache, build báo) · Ngày: 2026-12-14 · Phụ trách: dev · Tester: tester
Nguồn: [SK-175](SK-175-explorer-choice-alt-no-reveal.md) mục "Gói" (lần chạy đầu `tts --lang vi` đọc JSON gốc, ghi đè bản EN trong `content/.build/tts/explorer`, `build` báo thiếu `audio.en`); `docs/autopilot.md` dòng A5 (SK-168: `run-en.sh` 15 chủ đề ghi đè `audio.vi` 11 chủ đề; quy tắc "sau mỗi `run-en.sh` phải chạy `run-vi.sh`"); `cho-duy.md` mục 18 (lệnh `import` + `tts` bị chặn trong phiên tự chạy, phải hỏi Duy dù chỉ dùng cache); `tools/content-cli/README.md` mục "Đường đi đầy đủ", "Tiếng Việt (`--lang vi`, SK-024)"; `tools/content-cli/src/build/command.ts:268`; `tools/content-cli/scripts/run-vi.sh`.

## Mục tiêu
Người chạy pipeline (dev, phiên chính) cập nhật gói sau khi sửa nội dung bằng một lệnh, không thể lỡ tay làm mất `audio.en` hay `audio.vi`, và khi chỉ đổi chữ không đọc (`alt`, ảnh, thứ tự) thì không phải chạy model TTS.

## Vì sao làm bây giờ (pm 14/12)
- Lỗi đã xảy ra hai lần theo hai chiều (SK-168 mất `audio.vi`, SK-175 mất `audio.en`). Hiện chỉ được chặn bằng quy tắc nhớ miệng.
- SK-175 phải dừng chờ Duy (cho-duy mục 18) chỉ để chạy `tts` trên clip đã có sẵn trong cache. Có chế độ chỉ đọc cache thì các lần sửa `alt`, ảnh, thứ tự sau này chạy được mà không gọi model.
- Không cần Duy, không cần simulator, không cần chạy TTS thật (test bằng fixture và cache giả).

## Phạm vi
1. **Giữ clip thứ tiếng kia khi ghi đè (`tts`).** Khi `tts --lang X` ghi vào một file `--out` đã tồn tại mà file đó có `audio.<Y>` (Y khác X) còn input thì không có:
   - nếu chữ `<Y>` của Spoken đó giống hệt giữa input và file cũ thì chép `audio.<Y>` sang (giữ clip);
   - nếu chữ khác thì không chép, đếm và in danh sách pointer "clip <Y> cũ không còn khớp chữ, cần `tts --lang <Y>`";
   - cuối lệnh in một dòng tổng: giữ bao nhiêu `audio.<Y>`, bỏ bao nhiêu.
   Cách so (chuỗi gốc hay khoá cache đã chuẩn hoá) do dev chọn, ghi lý do vào "Quyết định đã ghi".
2. **`tts --cache-only`.** Không nạp model, không gọi Whisper. Spoken nào có clip trong `content/.audio` theo đúng khoá cache hiện hành thì gắn `audio.<lang>` như lần chạy thường. Thiếu clip nào thì in pointer + chữ, ghi không file nào và exit 1. Không ghi file nghe thử `review-*`. Với `--lang vi`: clip lấy từ cache coi như đã qua tự kiểm lúc sinh, không kiểm lại.
3. **Lệnh `refresh <thư mục chủ đề hoặc .md>...`.** Chạy trọn chuỗi đúng thứ tự cho từng chủ đề: `import` (vào `content/.build/json`) → `tts --lang en` (input là JSON import, out `content/.build/tts/<nhóm>/<slug>`) → `tts --lang vi` (input là **đầu ra EN**, cùng out). Mặc định `--cache-only`. Có cờ `--synth` để cho phép sinh clip mới (khi đó chạy y như `tts` thường, kể cả tự kiểm VI). Không tự chạy `build`; cuối lệnh in sẵn lệnh `build` (phẳng và `--split`) cho các chủ đề vừa làm. Nếu chủ đề nào lỗi ở bước nào thì dừng chủ đề đó, giữ nguyên file cũ của nó trong `content/.build/tts`, làm tiếp chủ đề khác, exit khác 0.
4. **`run-vi.sh`** giữ được, nhưng README ghi rõ đường chính là `refresh`; bỏ quy tắc nhớ miệng "sau `run-en.sh` phải chạy `run-vi.sh`" khỏi README nếu có, thay bằng mô tả hành vi mục 1.
5. **Help và README:** `src/cli.ts` (help `tts`, `refresh`), README content-cli mục "Đường đi đầy đủ" và "Tiếng Việt": chuỗi mới, `--cache-only`, `--synth`, mã exit.
6. **Unit test** (`test/`), không nạp model, dùng cache giả trong thư mục tạm:
   - `tts --lang vi` trên JSON không có `audio.en`, ghi vào out đã có `audio.en` cùng chữ → file ra còn `audio.en` y cũ.
   - Cùng ca nhưng chữ EN của một Spoken đổi → Spoken đó không có `audio.en`, có trong danh sách in ra; các Spoken khác giữ.
   - Chiều ngược lại (`--lang en` ghi đè, giữ `audio.vi`).
   - `--cache-only` đủ cache → exit 0, hash đúng sha256 file clip; thiếu một clip → exit 1, không file nào bị ghi (so mtime hoặc nội dung trước/sau), không nạp model (stub model ném lỗi nếu bị gọi).
   - `refresh` trên một chủ đề fixture (bản chép trong `test/fixtures`, không đọc `content/` thật): ra JSON có cả `audio.en` lẫn `audio.vi` cho mọi Spoken, `build` từ đầu ra này không báo "thiếu audio".
   - `refresh` khi một chủ đề thiếu cache: chủ đề đó giữ file cũ, chủ đề kia vẫn cập nhật, exit khác 0.

## Ngoài phạm vi
- Chạy `refresh` hay `tts` trên `content/` thật để build lại gói: không làm trong ticket này (gói hiện tại `bca7bb9b2697` đã đúng). Lần dùng thật đầu tiên là SK-177.
- Đổi giọng, chuẩn hoá, khoá cache, định dạng clip (Opus SK-119) hay `build`.
- iOS, simulator.

## Tiêu chí nghiệm thu
- [x] `npm test` trong `tools/content-cli` exit 0 (kể cả `test:audio`), `typecheck` sạch; đủ 6 ca test ở phạm vi 6, tester đọc từng ca và thấy đúng điều tiêu đề nói.
- [x] Tester tái hiện lỗi SK-175 trên thư mục tạm (chép một chủ đề fixture, chạy `tts --lang en` rồi `tts --lang vi` với input là JSON import gốc, cả hai `--cache-only` với cache giả): file cuối vẫn có `audio.en` cho mọi Spoken; `build` vào thư mục tạm exit 0.
- [x] Không test nào đọc hay ghi `content/.build`, `content/.audio` thật: tester grep thư mục test, và `git status` sau `npm test` không đổi file nào ngoài `tools/content-cli`.
- [x] `--cache-only` thiếu clip: exit 1, thông điệp có pointer và chữ; test chứng minh model không được gọi.
- [x] Help `node src/cli.ts tts --help` (hoặc help chung) có `--cache-only`; có `refresh` với `--synth`; README có chuỗi `refresh` và mô tả giữ clip thứ tiếng kia.
- [x] Không boot simulator, không chạy model TTS thật, không chạy `build` trên `content/` thật.

## Phụ thuộc
Không. Không cần Duy.

## Quyết định đã ghi
- (pm 14/12) Chọn ticket này trước chủ đề mới: `syllabus.md` mục 3–5 đã soạn đủ 34 chủ đề / 228 bài (đích 01/12 đã chạm 06/12), nên không còn "chủ đề Explorer kế" để tự mở; mở thêm chủ đề ngoài danh mục là đổi phạm vi, hỏi Duy (`cho-duy.md` mục 19). Việc pipeline này giảm rủi ro cho mọi lần sửa nội dung sau, kể cả lần sửa nợ SK-177.
- (pm 14/12) `refresh` mặc định `--cache-only` để lệnh hằng ngày không bao giờ nạp model; sinh clip mới phải gõ `--synth` rõ ràng.
- (pm 14/12) `refresh` không tự `build`: `build` thay cả thư mục gói, chỉ chạy khi không ai dùng simulator (luật chạy chung), nên để người chạy tự gọi.

- (dev 14/12) **Lệnh riêng `refresh`**, không gộp thành cờ của `import`: `import` chỉ đọc markdown và không bao giờ nạp module `src/tts` (ghi ở đầu `cli.ts`); gộp sẽ phá ranh giới đó, và help `refresh` đọc một chỗ. `npm run refresh` thêm vào `package.json`.
- (dev 14/12) **So chữ, không so khoá cache,** khi giữ `audio.<Y>`: file `--out` cũ là bản chép của một input nên chữ `<Y>` trong nó chính là chữ clip được sinh từ; so chuỗi NFC cùng con trỏ không cần dựng lại chuẩn hoá, giọng, biến thể của lần chạy cũ. Chữ gốc đổi mà chuẩn hoá giống vẫn bị bỏ (an toàn hơn); `tts --lang <Y> --cache-only` lấy lại từ cache, không tốn model. Chép xong thì `audio` luôn theo thứ tự `en`, `vi`.
- (dev 14/12) `refresh` làm từng chủ đề vào thư mục tạm (`<tạm>/en/<nhóm>/<slug>`, `<tạm>/vi/...`; tên thư mục giữ slug vì content-schema kiểm `topic.json` nằm trong thư mục mang tên slug) và chỉ chép vào `content/.build/tts/<nhóm>/<slug>` khi cả hai bước xong, nên chủ đề lỗi giữ nguyên file cũ. Bước EN đọc bản cũ ở thư mục đích (`previousDir`) để giữ `audio.vi` cùng chữ; bước VI đọc đầu ra EN. File JSON của chủ đề không còn trong import bị xoá khỏi thư mục đích (chỉ `topic.json` và `nn-*.json`).
- (dev 14/12) `--cache-only` chỉ nhận clip `cache.usable` đúng khoá hiện hành (không "khôi phục" file mồ côi không có trong `index.json`, vì việc đó cần `afinfo` và ghi `index.json`); không ghi báo cáo `report-*.json` (cache đứng yên); chạy được với `--lang vi` (đọc `tts-vi/variants.json` như thường, không ghi). `refresh` không nhận `--voice`, `--vi-numbers`, `--recheck`, `--pin-variant`: những việc đó dùng `tts` trực tiếp. `refresh` không ghi file nghe thử.
- (dev 14/12) Móc cho test: `TtsOptions.engine` (thay engine, cùng descriptor, `load` ném lỗi: chứng minh không nạp model), `previousDir`, `cacheOnly`; xuất `clipKeyOf`, `carryOtherLanguage`.

## Kết quả dev (14/12)
- Code: `src/tts/command.ts` (giữ clip thứ tiếng kia, `--cache-only`, `clipKeyOf`), `src/tts/refresh.ts` (mới), `src/cli.ts` (cờ + lệnh + help), `package.json` (script), `README.md` (mục "Đường đi đầy đủ", "Tiếng Việt"). `scripts/run-vi.sh` giữ nguyên; README không còn quy tắc nhớ miệng.
- Test: `test/tts-keep-refresh.test.ts` (8 ca: 6 ca của phạm vi 6, thêm ca `--cache-only` kèm `--force`… exit 2, và build đọc đầu ra `refresh`). Cache giả trong thư mục tạm, fixture `test/fixtures/markdown/valid` (copy), engine stub; không đọc hay ghi `content/`.
- `npm test`: 850/850 (+ `test:audio` 20/20), `tsc` sạch; `validate ../../content` vẫn 0 lỗi, 642 cảnh báo. Chưa chạy `refresh`/`tts` trên `content/` thật (ngoài phạm vi, SK-177 dùng lần đầu).

## Kết quả tester (14/12)
Kết luận: PASS (không lỗi chặn, không lỗi; 2 góp ý nhỏ).
- `npm test`: phần chính 850/850 pass (có suite "tts: giữ audio của tiếng kia, --cache-only (SK-176)" và "refresh (SK-176)"), `test:audio` 20/20, `npm run typecheck` sạch. `validate ../../content`: 0 lỗi, 642 cảnh báo (y mốc). `git status` sau test: không đổi file nào ngoài `tools/content-cli` và ticket này; `content/.build` có sẵn từ trước, test không đụng.
- Grep `test/tts-keep-refresh.test.ts`: không có đường dẫn `content/.build` hay `content/.audio`; mọi thứ dưới `mkdtempSync(tmpdir())`, engine stub `load` ném lỗi (đếm `loads`).
- Đọc từng ca: 8 ca đúng tiêu đề (giữ audio.en khi chữ không đổi, chữ đổi thì rơi và được liệt kê, chiều ngược en giữ vi, cache-only đủ, cache-only thiếu 1 clip không ghi gì và không tạo thư mục out, cờ xung đột exit 2, refresh 1 chủ đề + build exit 0, refresh thiếu cache giữ file cũ và chủ đề kia vẫn chạy).
- Tái hiện SK-175 (thư mục tạm S176, cache giả dựng bằng đúng `clipKeyOf` + variants.json, CLI thật, descriptor thật, không model): `tts --lang en --cache-only` rồi `tts --lang vi --cache-only` trên JSON import gốc vào cùng `--out`. Kết quả: dòng "Giữ audio.en ... giữ 110, bỏ 0"; topic.json 2/2 có en và vi; bài 01 108/108 có en và vi; `build --require-lang en,vi` vào thư mục tạm exit 0. Lần đầu tôi dựng cache giả sai (bỏ qua variants.json) nên VI báo thiếu 14 clip và exit 1 không ghi gì: đó cũng là bằng chứng cache-only đúng, lỗi nằm ở cache giả của tôi, đã sửa.
- Help: `tts --help` có `--cache-only`; `refresh --help` có `--synth`; `refresh` không đối số exit 2 kèm help; README có `refresh`, mô tả giữ clip, bỏ quy tắc nhớ miệng.
- Góp ý (không chặn): (1) `--cache-only` thành công vẫn gọi `cache.save()` (src/tts/command.ts:377) nên có thể ghi lại `index.json` y nội dung; mô tả help nói "không ghi gì" chỉ đúng khi thiếu clip, nên ghi rõ. (2) `carryOtherLanguage` (command.ts:49) giữ hash `audio.<Y>` mà không kiểm clip còn trong cache; hash cũ mồ côi sẽ chỉ lộ ở `build`. Chấp nhận được, build báo.
- Chưa kiểm: `refresh --synth` và `tts` thật (cần model, ngoài phạm vi); chưa chạy `refresh` trên `content/` thật (SK-177).

## Thảo luận

## Câu hỏi còn mở
- (đã trả lời) Tên lệnh: `refresh` riêng, xem "Quyết định đã ghi".
