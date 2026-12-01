# designer 30/11 · Kiểm luật ảnh thu nhỏ của bài (màn Chủ đề) trên gói đã build.
# Luật: duyệt learn[] theo thứ tự; trong mỗi khối lấy groups[i].image.asset trước, rồi mọi image.asset khác;
# chọn ảnh đầu tiên chưa bài nào trước đó (cùng chủ đề, theo order) dùng làm ảnh thu nhỏ; hết ảnh mới thì lấy ảnh đầu.
# Không có ảnh nào: trả None (app vẽ ô giấy lõm có số bài).
# Dùng: python3 design/play-ui/export/topic-thumbs/check-coverage.py content/.build/pack
import json, os, sys, collections
root = sys.argv[1] if len(sys.argv) > 1 else 'content/.build/pack'
ext = {f.split('.')[0]: f.split('.')[-1] for f in os.listdir(os.path.join(root, 'assets'))}
IMG = ('jpg', 'jpeg', 'png', 'webp')

def learn_images(lesson):
    out = []
    def walk(o):
        if isinstance(o, dict):
            a = o.get('asset')
            if isinstance(a, str) and ext.get(a) in IMG: out.append(a)
            for k, v in o.items():
                if k not in ('audio', 'groups'): walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    for block in lesson.get('learn', []):
        for g in block.get('groups') or []:
            a = (g.get('image') or {}).get('asset')
            if a and ext.get(a) in IMG: out.append(a)
        walk({k: v for k, v in block.items() if k != 'groups'})
    return out

manifest = json.load(open(os.path.join(root, 'catalog/v1/manifest.json')))
count, missing = collections.Counter(), []
for t in manifest['topics']:
    pack = json.load(open(os.path.join(root, t['path'])))
    used = set()
    for lesson in sorted(pack['lessons'], key=lambda l: l['order']):
        imgs = learn_images(lesson)
        pick = next((a for a in imgs if a not in used), imgs[0] if imgs else None)
        count[t['age_group'], 'lessons'] += 1
        if pick:
            used.add(pick); count[t['age_group'], 'with_image'] += 1
        else:
            missing.append(f"{t['age_group']} · {t['slug']} · bài {lesson['order']} · {lesson['title']['vi']}")
for age in sorted({a for a, _ in count}):
    n, k = count[age, 'lessons'], count[age, 'with_image']
    print(f'{age}: {k}/{n} bài có ảnh ({100 * k / n:.0f}%)')
print('Thiếu ảnh:' if missing else 'Không bài nào thiếu ảnh.')
for m in missing: print('  ' + m)
