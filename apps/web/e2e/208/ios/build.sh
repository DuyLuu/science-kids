#!/bin/bash
# SK-208 mục 3: biên dịch nguồn Swift thật của SKKit (chỉ đọc) thành một chương trình dòng lệnh
# Mac Catalyst, không cần simulator. Dùng: build.sh [thư mục build]
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
SRC=$HERE/../../../../ios/Packages/SKKit/Sources
OUT=${1:-${TMPDIR:-/tmp}/sk208-ios}
SDK=$(xcrun --sdk macosx --show-sdk-path)
FLAGS=(-sdk "$SDK" -target arm64-apple-ios17.0-macabi -Fsystem "$SDK/System/iOSSupport/System/Library/Frameworks"
  -I "$SDK/System/iOSSupport/usr/lib/swift" -swift-version 6 -D DEBUG -Onone -j 3 -I "$OUT/obj")
mkdir -p "$OUT/obj"
cd "$OUT/obj"
for m in ContentModel LessonEngine Profiles AudioKit DesignSystem LessonPlayer; do
  echo "== $m"
  swiftc "${FLAGS[@]}" -suppress-warnings -parse-as-library -emit-library -static -emit-module -module-name $m $(find "$SRC/$m" -name '*.swift') -o lib$m.a
done
swiftc "${FLAGS[@]}" -suppress-warnings -module-name sk "$HERE/main.swift" -L . -lLessonPlayer -lDesignSystem -lAudioKit -lProfiles -lLessonEngine -lContentModel -o "$OUT/sk"
echo "$OUT/sk"
