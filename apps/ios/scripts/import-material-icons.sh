#!/usr/bin/env sh
# SK-101 (D4): copies the designer's experiment material icons (design/icons/materials/<id>.svg)
# into the asset catalog as `Material-<id>` image sets (vector kept, single scale), like
# import-topic-icons.sh. Only the ids of `content/rules.json › scientist.authoring.home_experiment
# .material_ids` are taken (an SVG of an id that left the list, e.g. `peanut`, is skipped), and an
# image set whose id left the list is removed. Run again after the designer edits an icon or the
# list changes.
#
#   sh apps/ios/scripts/import-material-icons.sh
set -eu

cd "$(dirname "$0")/../../.."
src="design/icons/materials"
dst="apps/ios/ScienceKids/Resources/Assets.xcassets/Art/Materials"
rules="content/rules.json"

ids=$(python3 -c 'import json, sys
for i in json.load(open(sys.argv[1]))["scientist"]["authoring"]["home_experiment"]["material_ids"]:
    print(i)' "$rules")

mkdir -p "$dst"
# A plain folder of the catalog (no "provides-namespace"): the images are `Material-<id>`.
printf '{\n  "info" : {\n    "author" : "xcode",\n    "version" : 1\n  }\n}\n' > "$dst/Contents.json"

count=0
missing=""
for k in $ids; do
  f="$src/$k.svg"
  if [ ! -f "$f" ]; then
    missing="$missing $k"
    continue
  fi
  d="$dst/Material-$k.imageset"
  mkdir -p "$d"
  cp "$f" "$d/Material-$k.svg"
  printf '{\n  "images" : [ { "filename" : "Material-%s.svg", "idiom" : "universal" } ],\n  "info" : { "author" : "xcode", "version" : 1 },\n  "properties" : { "preserves-vector-representation" : true }\n}\n' "$k" > "$d/Contents.json"
  count=$((count + 1))
done

# Image sets of ids no longer in the list.
removed=0
for d in "$dst"/Material-*.imageset; do
  [ -d "$d" ] || continue
  k=$(basename "$d" .imageset)
  k=${k#Material-}
  if ! printf '%s\n' $ids | grep -qx "$k"; then
    rm -rf "$d"
    removed=$((removed + 1))
  fi
done

for f in "$src"/*.svg; do
  k=$(basename "$f" .svg)
  printf '%s\n' $ids | grep -qx "$k" || echo "==> skipped $f (not in material_ids)"
done
[ -z "$missing" ] || echo "==> no icon yet for:$missing (the app draws an empty paper well)"
echo "==> $count material icons in $dst ($removed removed)"
