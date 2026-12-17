#!/bin/sh
# SK-123: kiểm bundle/ của một build tách gói, độc lập với code build (shasum, stat, jq, cmp).
# bundle/ phải đúng: cùng manifest với remote/; pack.json của mọi chủ đề bundled=true và chỉ của chúng; mọi asset
# của các chủ đề đó (theo files.json trong remote/) và audio tên chủ đề mà manifest nêu; không file nào khác;
# không files.json; mọi file khớp sha256 + size của manifest. Kiểm remote/ bằng check-pack.sh.
# Cách dùng: sh tools/content-cli/scripts/check-bundle.sh [gốc tách gói, mặc định content/.build/pack-split]
# Exit 0 = khớp hết, 1 = có chỗ lệch.
set -eu
ROOT=${1:-content/.build/pack-split}
B="$ROOT/bundle"; R="$ROOT/remote"
M="$B/catalog/v1/manifest.json"
[ -f "$M" ] && [ -f "$R/catalog/v1/manifest.json" ] || { echo "Thiếu manifest trong bundle/ hoặc remote/ của $ROOT"; exit 1; }
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
fail=0

cmp -s "$M" "$R/catalog/v1/manifest.json" && echo "manifest: bundle/ và remote/ giống từng byte" || { echo "manifest: bundle/ khác remote/"; fail=1; }

# File mong đợi trong bundle (trừ manifest): pack.json bundled + asset trong files.json của chúng + audio tên chủ đề.
for fp in $(jq -r '.topics[] | select(.bundled == true) | .files_path' "$M"); do
  jq -r '.files[].path' "$R/$fp"
done > "$TMP/want1"
jq -r '.topics[] | .title.audio // {} | to_entries[] | .value' "$M" | while read -r h; do jq -r --arg h "$h" '.assets[] | select(.sha256 == $h) | .path' "$M"; done >> "$TMP/want1"
# SK-185: chỉ mục báo cáo đi trong bundle/ (không có trong remote/ để publish không đổi), kiểm cấu trúc bằng check-pack.sh.
echo "catalog/v1/report-index.json" >> "$TMP/want1"
LC_ALL=C sort -u "$TMP/want1" > "$TMP/want"
( cd "$B" && find . -type f ! -path ./catalog/v1/manifest.json | sed 's|^\./||' | LC_ALL=C sort ) > "$TMP/have"
if diff "$TMP/want" "$TMP/have" > "$TMP/diff"; then
  echo "file: $(wc -l < "$TMP/have" | tr -d ' ') file trong bundle/ đúng bằng tập mong đợi ($(jq '[.topics[] | select(.bundled == true)] | length' "$M") chủ đề đóng sẵn + audio tên chủ đề)"
else
  echo "file: bundle/ lệch tập mong đợi (< mong đợi, > thực tế)"; head -20 "$TMP/diff"; fail=1
fi

# Mỗi file khớp sha256 + size của manifest (pack.json: topics[], asset: assets[]).
jq -r '(.topics[] | "\(.sha256) \(.size) \(.path)"), (.assets[] | "\(.sha256) \(.size) \(.path)")' "$M" | LC_ALL=C sort -k3 > "$TMP/man"
grep -vx "catalog/v1/report-index.json" "$TMP/have" > "$TMP/have-manifested"
bad=0
while read -r f; do
  line=$(printf '%s %s %s' "$(shasum -a 256 "$B/$f" | cut -d' ' -f1)" "$(stat -f %z "$B/$f")" "$f")
  grep -qxF "$line" "$TMP/man" || { echo "  $f: sha256/size không khớp manifest"; bad=$((bad + 1)); }
done < "$TMP/have-manifested"
echo "sha256 + size: $(wc -l < "$TMP/have-manifested" | tr -d ' ') file, lỗi: $bad"
[ "$bad" = 0 ] || fail=1

# Chủ đề bundled=false không có pack.json trong bundle/; không có files.json.
leak=0
for p in $(jq -r '.topics[] | select(.bundled != true) | .path' "$M"); do [ ! -e "$B/$p" ] || { echo "  $p: chủ đề không đóng sẵn mà có trong bundle/"; leak=$((leak + 1)); }; done
nfiles=$(find "$B" -name files.json | wc -l | tr -d ' ')
echo "chủ đề tải về không lọt vào bundle/: lỗi $leak · files.json trong bundle/: $nfiles"
[ "$leak" = 0 ] && [ "$nfiles" = 0 ] || fail=1

# SK-185: report-index.json hợp lệ, có mọi bài chưa archived của các chủ đề đóng sẵn (cấu trúc đầy đủ: check-pack.sh trên gói phẳng).
RI="$B/catalog/v1/report-index.json"
if jq -e '.schema_version == 1 and (.lessons | length) > 0' "$RI" > /dev/null 2>&1; then
  for p in $(jq -r '.topics[] | select(.bundled == true) | .path' "$M"); do jq -r '.lessons[] | select(.archived != true) | .id' "$B/$p"; done | LC_ALL=C sort > "$TMP/ri-want"
  jq -r '.lessons | keys[]' "$RI" | LC_ALL=C sort > "$TMP/ri-have"
  ri_missing=$(comm -23 "$TMP/ri-want" "$TMP/ri-have" | wc -l | tr -d ' ')
  echo "report-index.json: $(wc -l < "$TMP/ri-have" | tr -d ' ') bài, thiếu bài của chủ đề đóng sẵn: $ri_missing"
  [ "$ri_missing" = 0 ] || fail=1
else
  echo "report-index.json: thiếu hoặc không hợp lệ trong bundle/"; fail=1
fi

echo "bundle/: $(du -sk "$B" | cut -f1) KB trên đĩa · $(find "$B" -type f -exec stat -f %z {} + | awk '{s += $1} END {print s}') byte"
exit $fail
