# SK-101 lượt 2 · Board tổng hợp thư viện icon đồ dùng thí nghiệm (material_id).
# Icon vẽ trong design/icons/make_materials.py (nguồn), file app dùng: design/icons/materials/<material_id>.svg.
# Chạy: python3 gen_s101_materials.py (ghi design/play-ui/project/Material-Icons.dc.html + board/note trong canvas.json,
# chạy lại không nhân đôi). Đặt dưới mục SK-101 (gen_s101.py kết thúc ở y = 41570); tên note không bắt đầu bằng "sk101"
# để gen_s101.py không xoá.
import json, os, sys
import common
from common import *

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'icons'))
import make_materials as mm

NAME = 'Material-Icons.dc.html'
W, H = 1440, 1500
Y = 41700
TITLE = 'Icon đồ dùng thí nghiệm · material_id (SK-101)'
RULES = json.load(open(os.path.join(PROJECT, '..', '..', '..', 'content', 'rules.json')))
WANT = RULES['scientist']['authoring']['home_experiment']['material_ids']


def mono(t, fs=11):
    return f'<span style="font-family: ui-monospace, Menlo, monospace; font-size: {fs}px; line-height: 1.3; color: #4E4336; word-break: break-all">{t}</span>'


def cell(mid, en, vi):
    new = mid not in WANT
    flag = (f'<span style="position: absolute; right: -6px; top: -10px">{tag("id mới", bg=CHAM, fs=12, rot=3)}</span>' if new else '')
    return (f'<div role="listitem" style="position: relative; width: 138px; box-sizing: border-box; background: #FBF6EA; border-radius: 6px; {PAPER_SH}; '
            f'padding: 10px 8px 10px 8px; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center">'
            f'<span style="width: 112px; height: 112px; border-radius: 4px; background: #F0E6CF; display: flex; align-items: center; justify-content: center">{mm.inline(mid, 96)}</span>'
            f'<span lang="en" style="font-size: 14px; font-weight: 700; line-height: 1.2">{en}</span>'
            f'<span style="font-size: 12px; font-weight: 600; line-height: 1.25; color: #4E4336">{vi}</span>{mono(mid, 10)}{flag}</div>')


def phone_row():
    mats = [('torch', 'torch', 'đèn pin'), ('squared_paper', 'squared paper', 'giấy kẻ ô'), ('pencil', 'pencil', 'bút chì'), ('ruler', 'ruler', 'thước kẻ')]
    cells = ''.join(
        f'<div style="background: #FBF6EA; border-radius: 6px; {PAPER_SH}; padding: 8px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px">'
        f'<span style="width: 54px; height: 54px; border-radius: 4px; background: #F0E6CF; display: flex; align-items: center; justify-content: center">{mm.inline(i, 48)}</span>'
        f'<span lang="en" style="font-size: 13px; font-weight: 700; line-height: 1.2; text-align: center">{en}</span>'
        f'<span style="font-size: 12px; font-weight: 600; color: #4E4336; text-align: center">{vi}</span></div>' for i, en, vi in mats)
    return f'<div style="width: 350px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{cells}</div>'


def small_row():
    return ''.join(f'<span title="{m[0]}" style="width: 30px; height: 30px; display: flex; align-items: center; justify-content: center">{mm.inline(m[0], 28)}</span>' for m in mm.M)


def body():
    grid = ''.join(cell(m[0], m[1], m[2]) for m in mm.M)
    head = (f'<header style="display: flex; flex-direction: column; gap: 8px; max-width: 1240px">'
            f'<h1 style="margin: 0; font-family: \'Phudu\', sans-serif; font-size: 34px; font-weight: 900; line-height: 1.1">Icon đồ dùng thí nghiệm tại nhà · material_id</h1>'
            f'<span style="font-size: 15px; font-weight: 600; line-height: 1.5; color: #4E4336">{len(mm.M)} icon giấy cắt cho ô "Đồ dùng" của thí nghiệm Scientist (SK-101): {len(WANT)} id trong rules.json › scientist.authoring.home_experiment.material_ids '
            f'và 1 id đề xuất thêm (kéo trẻ em đầu tròn). Khung 64, lớp giấy màu token và màu tự nhiên dịu, không chữ, không nét viền, không số. '
            f'Hình vẽ của designer Science Kids: credit "Science Kids", changes: ["drawn"], không ảnh AI tạo sinh. File: design/icons/materials/&lt;material_id&gt;.svg</span></header>')
    lst = f'<div role="list" aria-label="Icon đồ dùng" style="display: grid; grid-template-columns: repeat(9, 138px); gap: 18px 13px">{grid}</div>'
    sizes = (f'<section aria-label="Cỡ trên màn" style="display: flex; gap: 48px; align-items: flex-start">'
             f'<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 700">iPhone · ô 54, icon 48 (4 cột trong 350)</span>{phone_row()}</div>'
             f'<div style="display: flex; flex-direction: column; gap: 10px; max-width: 520px"><span style="font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 700">Cỡ nhỏ nhất · 28 (kiểm còn nhận ra)</span>'
             f'<div style="display: flex; flex-wrap: wrap; gap: 6px; padding: 10px; border-radius: 6px; background: #FBF6EA; {PAPER_SH}">{small_row()}</div></div>'
             f'<div style="display: flex; flex-direction: column; gap: 6px; max-width: 360px; font-size: 13px; line-height: 1.5; color: #1E1B18">'
             f'<span style="font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 700">Luật vẽ</span>'
             f'<span>• Chỉ path, circle, ellipse, rect, g fill, transform rotate/translate, fill-rule evenodd (CoreSVG, VectorDrawable đọc được)</span>'
             f'<span>• Không filter, opacity, chữ, gradient, clipPath, use, stroke trong file; app thêm bóng shadow.paper_1, canvas dùng paperE</span>'
             f'<span>• Đồ trắng (giấy, bông, đường, muối) luôn có lớp dưới giấy lõm để tách khỏi nền điệp</span>'
             f'<span>• Kéo: lưỡi ngắn, đầu tròn; bước dùng kéo phải có adult.*</span></div></section>')
    return (f'<div style="position: relative; z-index: 1; box-sizing: border-box; padding: 40px 48px; display: flex; flex-direction: column; gap: 32px">'
            f'{head}{lst}{sizes}</div>')


def write():
    doc = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>{TITLE}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
{HELMET}
<div style="width: {W}px; height: {H}px; box-sizing: border-box; position: relative; overflow: hidden; background: #F0E6CF; font-family: 'Be Vietnam Pro', 'Segoe UI', sans-serif; color: #1E1B18">
{defs()}
{background(W, H)}
{body()}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{W},"height":{H}}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
    open(os.path.join(PROJECT, NAME), 'w').write(doc)
    if common.PREVIEW:
        os.makedirs(common.PREVIEW, exist_ok=True)
        pv = (f'<!doctype html><html lang="vi"><head><meta charset="utf-8">{HELMET.replace("<helmet>", "").replace("</helmet>", "")}</head><body>'
              f'<div style="width: {W}px; height: {H}px; box-sizing: border-box; position: relative; overflow: hidden; background: #F0E6CF; font-family: \'Be Vietnam Pro\', \'Segoe UI\', sans-serif; color: #1E1B18">'
              f'{defs()}{background(W, H)}{body()}</div></body></html>')
        open(os.path.join(common.PREVIEW, 'Material-Icons-0.html'), 'w').write(pv)
    print(f'{NAME}: {len(doc)//1024} KB, {len(mm.M)} icon')


def update_canvas():
    P = os.path.join(PROJECT, 'canvas.json')
    d = json.loads(open(P).read())
    boards, order, notes = d['boards'], d['order'], d['notes']
    boards[NAME] = {'x': 0, 'y': Y, 'w': W, 'h': H, 'title': TITLE, 'radius': 24, 'is_interactive': False}
    if NAME not in order:
        order.append(NAME)
    notes['matIconsTitle'] = {'x': 0, 'y': Y - 130, 'text': 'Thư viện icon đồ dùng thí nghiệm (material_id) · SK-101 lượt 2 · designer 02/12', 'kind': 'title1', 'maxW': 3200}
    notes['matIconsNote'] = {'x': W + 80, 'y': Y, 'w': 460, 'fill': 'purple', 'size': 's', 'text': (
        'Icon đồ dùng (SK-101, pm chốt D4)\n'
        '• Nguồn vẽ: design/icons/make_materials.py → file app: design/icons/materials/<material_id>.svg (45 file)\n'
        '• 44 id theo rules.json › scientist.authoring.home_experiment.material_ids + scissors (kéo trẻ em đầu tròn, đề xuất dev thêm id)\n'
        '• Khung 64, cùng luật icon chủ đề (journey-roadmap-spec mục 8); app thêm shadow.paper_1, icon là trang trí (accessibilityHidden), nhãn ở chữ ô\n'
        '• Trên màn Thí nghiệm: iPhone ô 54 icon 48; iPad ô 112 icon 96\n'
        '• material_id lạ: app hiện ô giấy lõm trống (không icon), chữ nhãn vẫn đủ\n'
        '• Credit "Science Kids", changes: ["drawn"]; không ảnh AI tạo sinh, không chữ trên hình')}
    assert len(order) == len(set(order)) and set(order) == set(boards)
    for k in boards:
        assert os.path.exists(os.path.join(PROJECT, k)), k
    out = json.dumps(d, ensure_ascii=False, indent=2)
    open(P, 'w').write(out)
    json.loads(open(P).read())
    print('canvas.json: boards', len(boards), 'notes', len(notes))


if __name__ == '__main__':
    write()
    update_canvas()
