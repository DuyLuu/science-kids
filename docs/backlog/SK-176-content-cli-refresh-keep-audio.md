# SK-176 · content-cli: `tts` không làm mất clip thứ tiếng kia, `--cache-only` và lệnh `refresh` một bước

Trạng thái: todo · Ngày: 2026-12-14 · Phụ trách: dev · Tester: tester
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
- [ ] `npm test` trong `tools/content-cli` exit 0 (kể cả `test:audio`), `typecheck` sạch; đủ 6 ca test ở phạm vi 6, tester đọc từng ca và thấy đúng điều tiêu đề nói.
- [ ] Tester tái hiện lỗi SK-175 trên thư mục tạm (chép một chủ đề fixture, chạy `tts --lang en` rồi `tts --lang vi` với input là JSON import gốc, cả hai `--cache-only` với cache giả): file cuối vẫn có `audio.en` cho mọi Spoken; `build` vào thư mục tạm exit 0.
- [ ] Không test nào đọc hay ghi `content/.build`, `content/.audio` thật: tester grep thư mục test, và `git status` sau `npm test` không đổi file nào ngoài `tools/content-cli`.
- [ ] `--cache-only` thiếu clip: exit 1, thông điệp có pointer và chữ; test chứng minh model không được gọi.
- [ ] Help `node src/cli.ts tts --help` (hoặc help chung) có `--cache-only`; có `refresh` với `--synth`; README có chuỗi `refresh` và mô tả giữ clip thứ tiếng kia.
- [ ] Không boot simulator, không chạy model TTS thật, không chạy `build` trên `content/` thật.

## Phụ thuộc
Không. Không cần Duy.

## Quyết định đã ghi
- (pm 14/12) Chọn ticket này trước chủ đề mới: `syllabus.md` mục 3–5 đã soạn đủ 34 chủ đề / 228 bài (đích 01/12 đã chạm 06/12), nên không còn "chủ đề Explorer kế" để tự mở; mở thêm chủ đề ngoài danh mục là đổi phạm vi, hỏi Duy (`cho-duy.md` mục 19). Việc pipeline này giảm rủi ro cho mọi lần sửa nội dung sau, kể cả lần sửa nợ SK-177.
- (pm 14/12) `refresh` mặc định `--cache-only` để lệnh hằng ngày không bao giờ nạp model; sinh clip mới phải gõ `--synth` rõ ràng.
- (pm 14/12) `refresh` không tự `build`: `build` thay cả thư mục gói, chỉ chạy khi không ai dùng simulator (luật chạy chung), nên để người chạy tự gọi.

## Thảo luận

## Câu hỏi còn mở
- (→ dev) Lệnh mới tên `refresh` hay gộp thành cờ của `import`? pm nghiêng `refresh` riêng cho dễ đọc help; dev chọn khác thì ghi lý do.
