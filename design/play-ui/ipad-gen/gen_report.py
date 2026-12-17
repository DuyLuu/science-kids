#!/usr/bin/env python3
"""SK-185 · Account-Report (iPhone 390x844) + Account-Report-iPad (820x1180), và lối vào Báo cáo ở Account-Parent(+iPad).
Chạy lại an toàn (ghi đè hai file Account-Report*, vá Account-Parent* một lần, đặt board + note trong canvas.json).
  python3 gen_report.py
  REPORT_PREVIEW=/tmp/rp python3 gen_report.py     # thêm html tĩnh từng state để chụp bằng Chrome headless
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.join(HERE, '..', 'project')
PREVIEW = os.environ.get('REPORT_PREVIEW')

INK='#1E1B18'; SUB='#4E4336'; GIAY='#FBF6EA'; LOM='#E2D4B4'; LOM_D='#C9B993'; THAM='#E6D9BC'; DIEP='#F0E6CF'
DO='#A93A27'; DO_D='#6E2216'; VANG='#E2A52A'; GI='#3B6E6A'; GI_D='#2F5B57'; CHAM='#2E4A6E'; LA='#3F7A33'
PAPER='background:#FBF6EA; border-radius:10px; box-shadow:0 3px 4px rgba(91,59,23,0.22)'
PH='font-family:\'Phudu\', sans-serif'

# ---------------------------------------------------------------- khung (chép từ Account-Parent)
def read(n): return open(os.path.join(PROJ, n), encoding='utf-8').read()
def prefix_of(n):
    s = read(n)
    return s[:s.index('<div style="position: relative; z-index: 1;')]
def avatars():
    s = read('Account-Parent.dc.html')
    svgs = re.findall(r'<svg width="48" height="48" viewBox="0 0 100 100".*?</svg>', s)
    return svgs[0], svgs[1]
AV_MINH, AV_SU = avatars()
def av(svg, px): return svg.replace('width="48" height="48"', f'width="{px}" height="{px}"', 1)

def lock_chip():
    return ('<span style="height:30px; box-sizing:border-box; padding:0 10px 0 8px; border-radius:3px; background:#E2D4B4; display:flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:#1E1B18">'
            '<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3h-2.6V8a1.9 1.9 0 0 0-3.8 0v3z" fill="#1E1B18"></path><rect x="5" y="10.5" width="14" height="10.5" rx="2" fill="#1E1B18"></rect></svg><span>Dành cho bố mẹ</span></span>')
ARROW = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10.5H9.8l4.1-4.1-2.1-2.1L4 12l7.8 7.7 2.1-2.1-4.1-4.1H20z" fill="#1E1B18"></path></svg>'
CHEV = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink:0"><path d="M8.6 4.6 7.2 6l6 6-6 6 1.4 1.4L16 12z" fill="#4E4336"></path></svg>'

def back(href, label, right=''):
    return (f'<div class="e-lay" style="--d:0ms; flex-shrink:0; display:flex; align-items:center; justify-content:space-between; min-height:48px">'
            f'<a href="{href}" class="e-press" aria-label="{label}" style="width:48px; height:48px; box-sizing:border-box; border-radius:3px; background:#FBF6EA; box-shadow:0 2px 3px rgba(91,59,23,0.28); display:flex; align-items:center; justify-content:center; text-decoration:none">{ARROW}</a>'
            f'{right}{lock_chip()}</div>')

def tabs(sel, rep, acc):
    def t(label, href, on):
        st = ('background:#E2A52A; color:#1E1B18; box-shadow:0 2px 3px rgba(91,59,23,0.3)' if on else 'background:transparent; color:#4E4336')
        cur = ' aria-current="page"' if on else ''
        return (f'<a href="{href}"{cur} class="e-press" style="height:44px; box-sizing:border-box; padding:0 6px; border-radius:7px; display:flex; align-items:center; justify-content:center; text-decoration:none; {PH}; font-size:16px; font-weight:700; line-height:1.1; {st}">{label}</a>')
    return ('<div class="e-lay" role="group" aria-label="Mục trong Góc phụ huynh" style="--d:80ms; flex-shrink:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4px; padding:4px; border-radius:10px; background:#E6D9BC; box-shadow:inset 0 2px 5px rgba(91,59,23,0.28)">'
            + t('Báo cáo', rep, sel == 'rep') + t('Tài khoản', acc, sel == 'acc') + '</div>')

def btn_primary(text, href, d=0):
    return (f'<a href="{href}" class="e-press" style="display:flex; align-items:center; justify-content:center; gap:10px; box-sizing:border-box; width:100%; min-height:56px; border-radius:10px; {PH}; font-size:21px; font-weight:800; letter-spacing:0.3px; text-decoration:none; background:#A93A27; color:#FBF6EA; box-shadow:0 5px 0 #6E2216, 0 8px 8px rgba(91,59,23,0.25); margin-bottom:5px">{text}</a>')
def btn_second(text, href):
    return (f'<a href="{href}" class="e-press" style="display:flex; align-items:center; justify-content:center; gap:8px; box-sizing:border-box; width:100%; min-height:52px; padding:0 16px; border-radius:10px; background:#FBF6EA; color:#1E1B18; box-shadow:0 2px 3px rgba(91,59,23,0.28); font-size:16px; font-weight:700; text-decoration:none">{text}</a>')

def star(on):
    c = VANG if on else LOM
    return f'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17l-6.1 3.6 1.4-6.8L2.2 9.1l6.9-.8z" fill="{c}"></path></svg>'
def stars(n):
    return (f'<span role="img" aria-label="{n} sao trên 3" style="display:flex; gap:2px; flex-shrink:0">' + ''.join(star(i < n) for i in range(3)) + '</span>')

def tag(text, color=DO):
    return (f'<span style="display:inline-block; transform:rotate(-2deg); filter:drop-shadow(0 2px 2px rgba(91,59,23,0.32))"><span style="display:block; padding:2px 8px; background:{color}; color:#FBF6EA; {PH}; font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; clip-path:polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)">{text}</span></span>')

def h2(text, sub='', id=''):
    s = f'<span style="font-size:13px; font-weight:600; color:#4E4336">{sub}</span>' if sub else ''
    return (f'<div id="{id}" role="heading" aria-level="2" style="display:flex; justify-content:space-between; align-items:baseline; gap:8px"><span style="{PH}; font-size:19px; font-weight:900; line-height:1.15">{text}</span>{s}</div>')

# ---------------------------------------------------------------- dữ liệu mẫu (CHỮ TẠM, designer)
LESSON_MINH = [
  ('Âm thanh đi tới tai', 'Âm thanh quanh ta', 3, 'Con giải thích được âm thanh đi tới tai thế nào.', True),
  ('Âm cao và âm thấp', 'Âm thanh quanh ta', 2, 'Con phân biệt được âm cao và âm thấp.', True),
  ('Bóng từ đâu ra?', 'Ánh sáng, bóng và cầu vồng', 3, 'Con giải thích được bóng hình thành thế nào và đổi cỡ ra sao.', False),
]
LESSON_SU = [
  ('Cây có những phần nào?', 'Cây quanh em', 3, 'Con gọi được tên rễ, thân, lá và hoa.', True),
  ('Hạt nảy mầm', 'Cây quanh em', 2, 'Con kể được hạt cần nước để nảy mầm.', True),
]
KIDS = {
 'minh': dict(name='Minh', sub='Discoverer · Year 3', av=av(AV_MINH, 40), av_l=av(AV_MINH, 52), dok3=True,
   r7=dict(frm='11/12', to='17/12', vals=[18,0,32,25,0,41,39], dl=['T6','T7','CN','T2','T3','T4','T5'], total=155, avg='22', lesson=118, distinct=9, active='5/7', streak='2 ngày',
           prev_min=120, prev_les=7, cmp='Nhiều hơn 35 phút so với 7 ngày trước đó.', cmp2='', label=''),
   r30=dict(frm='18/11', to='17/12', vals=[None]*10+[20,0,25,30,0,18,35,22,0,28,31,0,24]+[18,0,32,25,0,41,39], total=388, avg='19', lesson=296, distinct=21, active='14/30', streak='2 ngày',
            prev_min=None, prev_les=12, cmp='Chưa có gì để so sánh.', cmp2='', since='28/11', label=''),
   lessons=LESSON_MINH,
   topics=[('Năng lượng và lực', [('Âm thanh quanh ta', 5, 7), ('Ánh sáng, bóng và cầu vồng', 2, 8)]), ('Chất và vật liệu', [('Các thể của vật chất', 2, 6)])],
   words=[('vibration','rung động'),('travel','đi; truyền đi'),('solid','vật rắn'),('woodpecker','chim gõ kiến'),('pitch','độ cao của âm'),('echo','tiếng vang'),('shadow','cái bóng'),('whale','cá voi')],
   review=[('miscon', 'Âm thanh chỉ đi qua không khí.', 'Âm thanh còn đi qua vật rắn, như gỗ và mặt đất.', 'Âm thanh đi tới tai'),
           ('miscon', 'Bóng luôn to bằng vật chắn.', 'Vật càng gần nguồn sáng thì bóng càng to.', 'Bóng từ đâu ra?'),
           ('ask', 'Vì sao nói to trong hang lại nghe thấy tiếng vang?', None, 'Tiếng vang trong hang và trong núi')],
   answers=[('Nhớ', 'Nhớ lại một điều đã học hoặc một từ.', 12, 14), ('Hiểu và giải thích', 'Dùng một ý để phân loại, so sánh hoặc giải thích.', 9, 15), ('Suy luận', 'Dùng điều đã biết trong tình huống mới, hoặc kiểm tra ý của người khác.', 3, 7)]),
 'su': dict(name='Su', sub='Explorer · 5–7 tuổi', av=av(AV_SU, 40), av_l=av(AV_SU, 52), dok3=False,
   r7=dict(frm='11/12', to='17/12', vals=[10,0,12,0,15,0,14], dl=['T6','T7','CN','T2','T3','T4','T5'], total=51, avg='7', lesson=40, distinct=4, active='4/7', streak='1 ngày',
           prev_min=38, prev_les=3, cmp='Nhiều hơn 13 phút so với 7 ngày trước đó.', cmp2='', label=''),
   r30=dict(frm='18/11', to='17/12', vals=[None]*10+[8,0,10,0,12,0,9,0,11,0,10,0,8]+[10,0,12,0,15,0,14], total=119, avg='6', lesson=90, distinct=9, active='11/30', streak='1 ngày',
            prev_min=None, prev_les=5, cmp='Chưa có số phút của 30 ngày trước đó.', cmp2='Nhiều hơn 4 bài.', since='28/11', label=''),
   lessons=LESSON_SU,
   topics=[('Thực vật và động vật', [('Cây quanh em', 4, 7)])],
   words=[('root','rễ'),('stem','thân'),('leaf','lá'),('seed','hạt')],
   review=[('miscon', 'Cây ăn đất để lớn.', 'Cây cần nước, ánh sáng và đất để lớn.', 'Cây có những phần nào?'),
           ('ask', 'Hạt cần gì để nảy mầm?', None, 'Hạt nảy mầm')],
   answers=[('Nhớ', 'Nhớ lại một điều đã học hoặc một từ.', 6, 8), ('Hiểu và giải thích', 'Dùng một ý để phân loại, so sánh hoặc giải thích.', 3, 5)]),
}

# ---------------------------------------------------------------- thành phần báo cáo
def chart(rg, kid, nodata_all=False):
    vals = rg['vals']; n = len(vals)
    if nodata_all: vals = [None]*n
    known = [v for v in vals if v is not None]
    mx = max(known) if known else 1
    mxi = vals.index(mx) if known else -1
    ghosts = sum(1 for v in vals if v is None)
    seven = n == 7
    cols = []; labs = []
    for i, v in enumerate(vals):
        d = min(i * (60 if seven else 14), 400)
        if v is None:
            body = '<span style="width:100%; height:78px; flex-shrink:0; border-radius:3px; background:#E6D9BC; box-shadow:inset 0 1px 3px rgba(91,59,23,0.3)"></span>'
            lab = ''
        elif v == 0:
            body = '<span style="width:%s; height:3px; flex-shrink:0; border-radius:2px; background:#C9B993"></span>' % ('26px' if seven else '100%')
            lab = f'<span style="{PH}; font-size:13px; font-weight:700; line-height:1.2; color:#4E4336">0</span>' if seven else ''
        else:
            h = max(6, round(v / mx * 70))
            body = f'<span class="e-grow" style="--d:{d}ms; width:{"26px" if seven else "100%"}; height:{h}px; flex-shrink:0; border-radius:3px 3px 1px 1px; background:#2E4A6E; box-shadow:0 2px 3px rgba(91,59,23,0.3)"></span>'
            show = seven or i == mxi
            lab = f'<span style="{PH}; font-size:13px; font-weight:700; line-height:1.2; color:#1E1B18; white-space:nowrap">{v}{"" if seven else " ph"}</span>' if show else ''
        cols.append(f'<span style="height:96px; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:3px; min-width:0; {"" if seven else "overflow:visible"}">{lab}{body}</span>')
    gap = '6px' if seven else '2px'
    if seven:
        labs = [f'<span style="text-align:center; font-size:12px; font-weight:600; line-height:1.3; color:#4E4336">{x}</span>' for x in rg['dl']]
    else:
        idxs = {0: rg['frm'], 6: '24/11', 12: '30/11', 18: '6/12', 24: '12/12', 29: rg['to']}
        labs = []
        for i in range(n):
            t = idxs.get(i, '')
            labs.append(f'<span style="position:relative; height:16px"><span style="position:absolute; left:50%; translate:-50% 0; white-space:nowrap; font-size:12px; font-weight:600; line-height:1.3; color:#4E4336">{t}</span></span>')
    if nodata_all:
        sumv = 'Những ngày này chưa lưu số phút.'
    else:
        dayname = rg['to']
        sumv = f'Số phút mỗi ngày trong {n} ngày qua. Tổng cộng {rg["total"]} phút. Nhiều phút nhất là {mx} phút.'
    legend = ''
    note = ''
    if ghosts:
        since = rg.get('since', '15/12')
        legend = (f'<div style="display:flex; flex-wrap:wrap; gap:6px 16px; margin-top:10px; font-size:12px; font-weight:600; color:#4E4336">'
                  f'<span style="display:flex; align-items:center; gap:6px"><span aria-hidden="true" style="width:14px; height:14px; border-radius:3px; background:#E6D9BC; box-shadow:inset 0 1px 3px rgba(91,59,23,0.3)"></span>Chưa có số phút</span>'
                  f'<span style="display:flex; align-items:center; gap:6px"><span aria-hidden="true" style="width:14px; height:3px; border-radius:2px; background:#C9B993"></span>0 phút</span></div>')
        note = f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Chưa có số phút trước ngày {since}.</span>'
    tot = '' if nodata_all else f'{rg["total"]} phút'
    return (f'<div class="e-lay" style="--d:210ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:10px">'
            f'<div style="display:flex; justify-content:space-between; align-items:baseline"><span style="font-size:15px; font-weight:700">Số phút mỗi ngày</span><span style="font-size:13px; font-weight:600; color:#4E4336">{tot}</span></div>'
            f'<div role="img" aria-label="{sumv}" style="display:flex; flex-direction:column">'
            f'<div style="height:96px; display:grid; grid-template-columns:repeat({n},minmax(0,1fr)); gap:{gap}; align-items:end">{"".join(cols)}</div>'
            f'<span aria-hidden="true" style="display:block; height:6px; margin-top:2px; border-radius:3px; background:#E6D9BC; box-shadow:inset 0 1px 3px rgba(91,59,23,0.3)"></span>'
            f'<div aria-hidden="true" style="margin-top:4px; display:grid; grid-template-columns:repeat({n},minmax(0,1fr)); gap:{gap}">{"".join(labs)}</div></div>'
            f'{legend}{note}</div>')

def help_btn():
    return ('<a href="#" class="e-press" style="align-self:flex-start; display:flex; align-items:center; min-height:44px; padding:0 2px; font-size:14px; font-weight:700; color:#A93A27; text-decoration:underline">Con số này đếm gì?</a>')

def overview(rg, kid, nousage=False):
    if nousage:
        big = (f'<div style="border-radius:6px; background:#F0E6CF; padding:10px 12px; display:flex; flex-direction:column; gap:2px">'
               f'<span style="font-size:13px; font-weight:700; color:#4E4336">Thời gian dùng app</span>'
               f'<span style="{PH}; font-size:20px; font-weight:800">Những ngày này chưa lưu số phút</span>'
               f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Báo cáo chỉ đếm số phút từ ngày 15/12. Các bài học vẫn được hiện.</span></div>')
    else:
        big = (f'<div style="display:flex; flex-direction:column; gap:2px"><span style="font-size:13px; font-weight:700; color:#4E4336">Thời gian dùng app</span>'
               f'<span style="display:flex; align-items:baseline; gap:6px"><span style="{PH}; font-size:42px; font-weight:900; line-height:1.05">{rg["total"]}</span><span style="{PH}; font-size:18px; font-weight:700">phút</span></span>'
               f'<div style="display:flex; gap:16px; margin-top:4px"><div style="display:flex; flex-direction:column"><span style="font-size:12px; font-weight:600; color:#4E4336">Trung bình mỗi ngày</span><span style="{PH}; font-size:16px; font-weight:800">{rg["avg"]} phút</span></div>'
               f'<div style="display:flex; flex-direction:column"><span style="font-size:12px; font-weight:600; color:#4E4336">Trong đó học bài</span><span style="{PH}; font-size:16px; font-weight:800">{rg["lesson"]} phút</span></div></div>'
               f'{help_btn()}</div>')
    def cell(v, l): return (f'<div style="border-radius:6px; background:#F0E6CF; padding:8px 6px; display:flex; flex-direction:column; align-items:center; gap:1px; text-align:center">'
                            f'<span style="{PH}; font-size:20px; font-weight:900; line-height:1.15">{v}</span><span style="font-size:12px; font-weight:600; line-height:1.3; color:#4E4336">{l}</span></div>')
    days = rg["active"].split('/')[0] + ' ngày'
    st = rg["streak"]
    return (f'<div class="e-lay" style="--d:150ms; flex-shrink:0; {PAPER}; padding:14px 16px 10px; display:flex; flex-direction:column; gap:12px">{big}'
            f'<div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px">{cell(str(rg["distinct"]) + " bài", "Số bài khác nhau")}{cell(days, "Số ngày có học bài")}{cell(st, "Ngày học liên tiếp")}</div>'
            f'{help_btn() if nousage else ""}</div>')

def compare(rg, nousage=False):
    mx_min = max(rg['total'], rg['prev_min'] or 0, 1)
    mx_les = max(rg['distinct'], rg['prev_les'], 1)
    def line(lbl, w, color, val):
        return (f'<div style="display:flex; align-items:center; gap:8px"><span style="width:70px; flex-shrink:0; font-size:12px; font-weight:600; color:#4E4336">{lbl}</span>'
                f'<span style="flex:1; display:flex; align-items:center; gap:8px"><span style="width:{w}%; max-width:calc(100% - 64px); min-width:6px; height:14px; border-radius:2px; background:{color}; box-shadow:0 1px 2px rgba(91,59,23,0.3)"></span><span style="{PH}; font-size:14px; font-weight:700; white-space:nowrap">{val}</span></span></div>')
    def row(label, a, b, unit, mx):
        r = f'<div style="display:flex; flex-direction:column; gap:6px"><span style="font-size:14px; font-weight:700">{label}</span>' + line('Lần này', round(a / mx * 100), '#2E4A6E', f'{a} {unit}')
        if b is not None: r += line('Lần trước', round(b / mx * 100), '#C9B993', f'{b} {unit}')
        return r + '</div>'
    sent = f'<span style="font-size:14px; line-height:1.5">{rg["cmp"]}</span>'
    if nousage or rg['prev_min'] is None:
        r1 = ''
        if rg['prev_min'] is None and not nousage:
            sent = '<span style="font-size:14px; line-height:1.5">Chưa có gì để so sánh số phút.</span>'
        else:
            sent = ''
    else:
        r1 = row('Thời gian dùng app', rg['total'], rg['prev_min'], 'phút', mx_min)
    r2 = row('Số bài khác nhau', rg['distinct'], rg['prev_les'], 'bài', mx_les)
    return (f'<div class="e-lay" style="--d:250ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:12px">'
            f'{h2("So với những ngày trước đó")}{r1}{r2}{sent}</div>')

def lessons_block(kid, rg):
    out = []
    for (t, topic, s_, obj, first) in kid['lessons']:
        out.append(f'<div class="e-lay" style="--d:300ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:8px">'
                   f'<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px"><div style="display:flex; flex-direction:column; gap:2px; min-width:0"><span style="{PH}; font-size:17px; font-weight:800; line-height:1.2">{t}</span><span style="font-size:13px; font-weight:600; color:#4E4336">{topic}</span></div>{stars(s_)}</div>'
                   f'<div style="display:flex; flex-direction:column; gap:2px"><span style="font-size:12px; font-weight:700; color:#4E4336">Con đã học được</span><span style="font-size:14px; line-height:1.45">{obj}</span></div></div>')
    more = rg['distinct'] - len(kid['lessons'])
    mb = btn_second(f'Xem thêm {more} bài', '#') if more > 0 else ''
    return (f'<div style="flex-shrink:0; display:flex; flex-direction:column; gap:8px">{h2("Các bài đã học xong", f"{rg["distinct"]} bài trong kỳ này", "sec-learn")}'
            + ''.join(out) + mb + '</div>')

def topics_block(kid):
    rows = ''
    for strand, ts in kid['topics']:
        rows += (f'<div style="display:flex; flex-direction:column; gap:6px"><div style="display:flex; align-items:center; gap:8px"><span style="font-size:12px; font-weight:600; color:#4E4336">Lĩnh vực</span><span style="display:inline-block; padding:2px 8px; border-radius:3px; background:#2E4A6E; color:#FBF6EA; {PH}; font-size:12px; font-weight:700; letter-spacing:0.04em">{strand}</span></div>'
                 + ''.join(f'<div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; min-height:28px"><span style="font-size:15px; font-weight:600">{n}</span><span style="font-size:13px; font-weight:700; color:#4E4336; white-space:nowrap">Xong {a} trên {b} bài</span></div>' for n, a, b in ts) + '</div>')
    return (f'<div class="e-lay" style="--d:330ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:12px">{h2("Chủ đề trong kỳ này")}{rows}</div>')

def words_block(kid):
    chips = ''.join(f'<span style="padding:6px 10px; border-radius:3px; background:#F0E6CF; font-size:14px; line-height:1.3"><b lang="en" style="font-weight:700">{e}</b> <span style="color:#4E4336">· {v}</span></span>' for e, v in kid['words'])
    return (f'<div class="e-lay" style="--d:360ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:10px">{h2("Từ mới", f"{len(kid["words"])} từ")}'
            f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Từ của những bài con học xong lần đầu.</span><div style="display:flex; flex-wrap:wrap; gap:8px">{chips}</div></div>')

def review_block(kid):
    out = []
    for kind, a, b, lesson in kid['review']:
        src = f'<span style="font-size:12px; font-weight:600; color:#4E4336">Từ bài: {lesson}</span>'
        if kind == 'miscon':
            out.append(f'<div style="flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:8px">'
                       f'<div style="border-radius:6px; background:#E2D4B4; padding:8px 24px 8px 10px; display:flex; flex-direction:column; gap:2px; clip-path:polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)"><span style="font-size:12px; font-weight:700; color:#4E4336">Con có thể đang nghĩ</span><span style="font-size:15px; line-height:1.4; font-weight:600">{a}</span></div>'
                       f'<div style="display:flex; border-radius:6px; background:#F0E6CF; overflow:hidden"><span aria-hidden="true" style="width:6px; background:#3F7A33; flex-shrink:0"></span><div style="padding:8px 10px; display:flex; flex-direction:column; gap:2px"><span style="font-size:12px; font-weight:700; color:#4E4336">Ý đúng hơn</span><span style="font-size:15px; line-height:1.4; font-weight:600">{b}</span></div></div>{src}</div>')
        else:
            out.append(f'<div style="flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:4px"><span style="font-size:12px; font-weight:700; color:#4E4336">Một câu hỏi để cùng nói chuyện</span><span style="font-size:15px; line-height:1.4; font-weight:600">{a}</span>{src}</div>')
    return (f'<div class="e-lay" style="--d:390ms; flex-shrink:0; display:flex; flex-direction:column; gap:8px">{h2("Nên ôn cùng con", "", "sec-review")}'
            f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Những ý con chưa chắc. Trò chuyện ngắn là đủ.</span>' + ''.join(out)
            + '<span style="font-size:13px; line-height:1.45; color:#4E4336">Bố mẹ thử nhờ con giải thích bằng lời của con.</span></div>')

def answers_block(kid):
    rows = ''
    for name, expl, ok, tot in kid['answers']:
        pc = round(ok / tot * 100)
        rows += (f'<div style="display:flex; flex-direction:column; gap:4px"><span style="{PH}; font-size:16px; font-weight:800">{name}</span>'
                 f'<span style="font-size:13px; line-height:1.4; color:#4E4336">{expl}</span>'
                 f'<span role="img" aria-label="{name}: đúng ngay lần đầu {ok} trên {tot} câu" style="display:block; height:12px; border-radius:6px; background:#E6D9BC; box-shadow:inset 0 1px 3px rgba(91,59,23,0.3); overflow:hidden"><span style="display:block; width:{pc}%; height:100%; border-radius:6px; background:#2E4A6E"></span></span>'
                 f'<span style="font-size:13px; font-weight:700">Đúng ngay lần đầu: {ok} trên {tot} câu</span></div>')
    return (f'<div class="e-lay" style="--d:420ms; flex-shrink:0; {PAPER}; padding:12px 14px; display:flex; flex-direction:column; gap:12px">{h2("Cách con trả lời", "", "sec-answers")}'
            f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Câu hỏi có {"ba" if kid["dok3"] else "hai"} loại.</span>{rows}'
            f'<span style="font-size:13px; line-height:1.45; color:#4E4336">Câu con trả lời đúng ở lần thứ hai cũng là một bước học.</span></div>')


def range_pick(kid, rng, rg):
    def o(label, on, href):
        st = 'background:#E2A52A; color:#1E1B18; box-shadow:0 2px 3px rgba(91,59,23,0.3)' if on else 'background:transparent; color:#4E4336'
        cur = ' aria-pressed="true"' if on else ' aria-pressed="false"'
        return f'<a href="{href}" role="button"{cur} class="e-press" style="height:44px; box-sizing:border-box; padding:0 6px; border-radius:7px; display:flex; align-items:center; justify-content:center; text-decoration:none; {PH}; font-size:16px; font-weight:700; {st}">{label}</a>'
    return ('<div class="e-lay" role="group" aria-label="Kỳ báo cáo" style="--d:60ms; flex-shrink:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:4px; padding:4px; border-radius:10px; background:#E6D9BC; box-shadow:inset 0 2px 5px rgba(91,59,23,0.28)">'
            + o('7 ngày', rng == 7, '#') + o('30 ngày', rng == 30, '#') + '</div>'
            + f'<span style="flex-shrink:0; font-size:13px; font-weight:600; color:#4E4336">Từ {rg["frm"]} đến {rg["to"]} · Tính đến hôm nay</span>')

def report_title(kid, rg):
    return (f'<div class="e-lay" style="--d:0ms; flex-shrink:0; display:flex; flex-direction:column; gap:2px"><span role="heading" aria-level="1" style="{PH}; font-size:26px; font-weight:900; line-height:1.12">Báo cáo</span>'
            f'<span style="font-size:14px; font-weight:600; color:#4E4336">{kid["name"]} · {kid["sub"]}</span></div>')

def icon_slab(path, extra=''):
    return (f'<span aria-hidden="true" style="width:72px; height:72px; flex-shrink:0; border-radius:50%; background:#F0E6CF; box-shadow:inset 0 2px 5px rgba(91,59,23,0.25); display:flex; align-items:center; justify-content:center">'
            f'<svg width="36" height="36" viewBox="0 0 24 24"><path d="{path}" fill="#1E1B18"></path></svg></span>')
P_CLOUD_OFF = 'M19.35 10.04A7.49 7.49 0 0 0 12 4c-1.48 0-2.85.43-4.01 1.17l1.46 1.46a5.5 5.5 0 0 1 8.05 4.87v.5H19c1.66 0 3 1.34 3 3 0 1.13-.64 2.11-1.56 2.62l1.45 1.45C23.16 18.16 24 16.68 24 15c0-2.64-2.05-4.78-4.65-4.96zM3 5.27l2.75 2.74C2.56 8.15 0 10.77 0 14c0 3.31 2.69 6 6 6h11.73l2 2L21 20.73 4.27 4 3 5.27zM7.73 10l8 8H6c-2.21 0-4-1.79-4-4s1.79-4 4-4h1.73z'
P_LOCK = 'M12 1a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2h-1V6a5 5 0 0 0-5-5zm-3 5a3 3 0 0 1 6 0v3H9z'
P_BOOK = 'M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1 3v2h9V6zm0 4v2h9v-2zm0 4v2h6v-2z'

def msg_card(icon, title, text, button='', d=100):
    return (f'<div class="e-lay" style="--d:{d}ms; flex-shrink:0; {PAPER}; padding:20px 18px; display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center">{icon}'
            f'<span style="{PH}; font-size:21px; font-weight:800; line-height:1.2">{title}</span><span style="font-size:15px; line-height:1.5; color:#4E4336">{text}</span>{("<div style=\"width:100%; margin-top:6px\">" + button + "</div>") if button else ""}</div>')

def skeleton():
    def slab(h, w='100%'): return f'<span style="display:block; width:{w}; height:{h}px; border-radius:6px; background:#E6D9BC; box-shadow:inset 0 2px 4px rgba(91,59,23,0.22)"></span>'
    return (f'<div class="e-lay" style="--d:100ms; flex-shrink:0; {PAPER}; padding:14px 16px; display:flex; flex-direction:column; gap:10px" aria-hidden="true">{slab(14,"40%")}{slab(40,"55%")}{slab(14,"80%")}<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px">{slab(54)}{slab(54)}{slab(54)}</div></div>'
            f'<div class="e-lay" style="--d:160ms; flex-shrink:0; {PAPER}; padding:14px 16px; display:flex; flex-direction:column; gap:10px" aria-hidden="true">{slab(14,"50%")}{slab(96)}</div>'
            f'<div class="e-lay" style="--d:220ms; flex-shrink:0; {PAPER}; padding:14px 16px; display:flex; flex-direction:column; gap:10px" aria-hidden="true">{slab(18,"60%")}{slab(14)}{slab(40)}</div>')

# ---------------------------------------------------------------- nội dung một báo cáo (cuộn)
def report_scroll(kid, state, mt, ipad=False):
    rng = 30 if state == 'report30' else 7
    rg = kid['r30'] if rng == 30 else kid['r7']
    body = [report_title(kid, rg)] + ([] if state in ('locked', 'offline') else [range_pick(kid, rng, rg)])
    if state in ('report7', 'report30', 'usageHelp'):
        body += [overview(rg, kid), chart(rg, kid), compare(rg), lessons_block(kid, rg), topics_block(kid), words_block(kid), review_block(kid), answers_block(kid)]
    elif state == 'noUsageYet':
        rg2 = dict(kid['r7']); rg2['vals'] = [None]*7
        body += [overview(rg2, kid, True), chart(rg2, kid, True), compare(rg2, True), lessons_block(kid, rg2), topics_block(kid), words_block(kid), review_block(kid), answers_block(kid)]
    elif state == 'empty':
        body += [msg_card(icon_slab(P_BOOK), 'Kỳ này chưa có bài học nào', f'Khi {kid["name"]} học xong một bài, báo cáo sẽ hiện ở đây.', btn_second('Xem 30 ngày qua', '#') if rng == 7 else '')]
    elif state == 'offline':
        body += [msg_card(icon_slab(P_CLOUD_OFF), 'Báo cáo cần có mạng', 'Bố mẹ kết nối mạng rồi thử lại nhé. Báo cáo không được lưu trên máy này.', btn_primary('Thử lại', '#'))]
    elif state == 'locked':
        body += [msg_card(icon_slab(P_LOCK), 'Báo cáo hiện chưa dùng được', 'Tài khoản này hiện chưa xem được báo cáo. <!-- [CẦN DUY DUYỆT giá] --><br>Con vẫn học bình thường.', btn_second('Quay lại', '#'))]
    elif state == 'loading':
        body += [skeleton(), f'<span role="status" style="text-align:center; font-size:14px; font-weight:600; color:#4E4336">Đang tải báo cáo…</span>']
    return (f'<div role="region" aria-label="Báo cáo của {kid["name"]}" style="flex:1; min-height:0; overflow-y:auto; overflow-x:hidden; margin:0 -20px; padding:0 20px"><div style="display:flex; flex-direction:column; gap:14px; margin-top:{mt}; padding:14px 0 28px">'
            + ''.join(body) + '</div></div>')

def profile_row(kid, d):
    return (f'<a href="Account-Report.dc.html" class="e-press e-lay" style="--d:{d}ms; flex-shrink:0; display:flex; align-items:center; gap:14px; box-sizing:border-box; min-height:80px; padding:10px 14px; {PAPER}; text-decoration:none; color:#1E1B18">'
            f'{kid["av_l"]}<span style="flex:1; display:flex; flex-direction:column; gap:1px"><span style="{PH}; font-size:22px; font-weight:800; line-height:1.15">{kid["name"]}</span><span style="font-size:13px; font-weight:600; color:#4E4336">{kid["sub"]}</span></span>{CHEV}</a>')

def list_block():
    return (f'<div class="e-lay" style="--d:100ms; flex-shrink:0; display:flex; flex-direction:column; gap:4px"><span role="heading" aria-level="2" style="{PH}; font-size:19px; font-weight:900">Chọn hồ sơ</span>'
            f'<span style="font-size:14px; line-height:1.45; color:#4E4336">Mỗi báo cáo chỉ nói về một bé.</span></div>'
            + profile_row(KIDS['minh'], 160) + profile_row(KIDS['su'], 220))

def guest_block(w):
    ill = ('<svg width="132" height="84" viewBox="0 0 132 84" aria-hidden="true" style="overflow:visible"><g filter="url(#paperE)"><rect x="6" y="66" width="120" height="12" rx="3" fill="#E2D4B4"></rect></g>'
           '<g filter="url(#paperE)"><rect x="20" y="40" width="22" height="26" rx="2" fill="#2E4A6E"></rect></g><g filter="url(#paperE)"><rect x="50" y="22" width="22" height="44" rx="2" fill="#E2A52A"></rect></g>'
           '<g filter="url(#paperE)"><rect x="80" y="8" width="22" height="58" rx="2" fill="#A93A27"></rect></g><g filter="url(#paperE)"><path d="M111 6l3 6.4 7 .8-5.2 4.8 1.4 6.9-6.2-3.6-6.2 3.6 1.4-6.9-5.2-4.8 7-.8z" fill="#3B6E6A" transform="translate(-4 -12)"></path></g></svg>')
    return (f'<div class="e-lay" style="--d:100ms; flex-shrink:0; {PAPER}; padding:20px 18px 16px; display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center">{ill}'
            f'<span role="heading" aria-level="2" style="{PH}; font-size:22px; font-weight:800; line-height:1.2">Xem con đã học được gì</span>'
            f'<span style="font-size:15px; line-height:1.5; color:#4E4336">Bố mẹ đăng ký bằng email để xem báo cáo cho từng hồ sơ.</span>'
            f'<div style="width:100%; margin-top:4px">{btn_primary("Đăng ký tài khoản", "Account-Gate.dc.html")}{btn_second("Để sau", "Discoverer-Profiles.dc.html")}</div></div>')


def usage_sheet(w):
    items = ['Đây là thời gian app mở trên màn hình khi bé đang dùng một hồ sơ.', 'Số này cộng tất cả các máy dùng tài khoản này.', 'Thời gian ở Góc phụ huynh không được tính. Lúc bé không chạm vào máy trong vài phút cũng không được tính.', 'Chúng tôi chỉ giữ tổng số phút của mỗi ngày. Chúng tôi không giữ giờ nào trong ngày.']
    lis = ''.join(f'<span style="font-size:15px; line-height:1.5">{t}</span>' for t in items)
    ph = w == 390
    return (f'<!-- [CẦN DUY DUYỆT pháp lý] 4 câu giải thích thời gian dùng app (cho-duy 22a) --><div role="dialog" aria-modal="true" aria-label="Về thời gian dùng app" style="position:absolute; left:{-20 if ph else -60}px; right:{-20 if ph else -60}px; top:{-18 if ph else -48}px; bottom:{-22 if ph else -40}px; background:rgba(30,27,24,0.38); display:flex; align-items:flex-end; justify-content:center; z-index:5">'
            f'<div class="e-rise" style="width:100%; max-width:{390 if ph else 560}px; box-sizing:border-box; background:#FBF6EA; border-radius:14px 14px 0 0; box-shadow:0 -4px 8px rgba(91,59,23,0.25); padding:20px 20px 24px; display:flex; flex-direction:column; gap:12px">'
            f'<span role="heading" aria-level="2" style="{PH}; font-size:20px; font-weight:800">Về thời gian dùng app</span>{lis}'
            f'<a href="#" class="e-press" style="display:flex; align-items:center; justify-content:center; min-height:52px; border-radius:10px; background:#E2D4B4; color:#1E1B18; font-size:16px; font-weight:700; text-decoration:none; margin-top:4px">Đã hiểu</a></div></div>')

# ---------------------------------------------------------------- ráp màn
STATES = ['guest', 'list', 'report7', 'report30', 'empty', 'noUsageYet', 'offline', 'locked', 'loading', 'usageHelp']
KID_DEP = {'guest': False, 'list': False, 'locked': False}

def title_block(d=60):
    return (f'<div class="e-lay" style="--d:{d}ms; flex-shrink:0; display:flex; flex-direction:column; gap:4px; text-align:left"><span style="{PH}; font-size:28px; font-weight:900; line-height:1.12">Góc phụ huynh</span>'
            f'<span lang="en" style="font-size:15px; font-weight:600; color:#4E4336">Thời gian dùng app và những gì con đã học</span></div>')

def phone_screen(state, kid_id, mt):
    kid = KIDS[kid_id]
    if state in ('guest', 'list'):
        inner = back('Discoverer-Profiles.dc.html', 'Quay lại') + '<div style="height:14px; flex-shrink:0"></div>' + title_block() + '<div style="height:16px; flex-shrink:0"></div>' + tabs('rep', 'Account-Report.dc.html', 'Account-Parent.dc.html') + '<div style="height:16px; flex-shrink:0"></div>'
        inner += f'<div style="display:flex; flex-direction:column; gap:12px; flex:1; min-height:0">{guest_block(390) if state == "guest" else list_block()}</div>'
    else:
        mid = (f'<span style="display:flex; align-items:center; gap:8px; font-size:15px; font-weight:700">{kid["av"]}{kid["name"]}</span>')
        inner = back('Account-Report.dc.html', 'Về danh sách hồ sơ', mid) + report_scroll(kid, state, mt)
    sh = usage_sheet(390) if state == 'usageHelp' else ''
    return f'<div style="height:808px; display:flex; flex-direction:column; position:relative">{inner}{sh}</div>'

def pad_screen(state, kid_id, mt):
    kid = KIDS[kid_id]
    head = back('Discoverer-Profiles.dc.html', 'Quay lại') + '<div style="height:14px; flex-shrink:0"></div>' + title_block() + '<div style="height:16px; flex-shrink:0"></div>' + tabs('rep', 'Account-Report-iPad.dc.html', 'Account-Parent-iPad.dc.html') + '<div style="height:18px; flex-shrink:0"></div>'
    if state == 'guest':
        main = f'<div style="width:520px; margin:24px auto 0">{guest_block(520)}</div>'
        return f'<div style="height:1092px; display:flex; flex-direction:column; width:700px; margin:0 auto">{head}{main}</div>'
    # danh sách | báo cáo
    sel = kid_id if state != 'list' else None
    def row(k, on):
        sh = 'box-shadow:5px 6px 0 #E2A52A, 0 3px 4px rgba(91,59,23,0.22)' if on else 'box-shadow:0 3px 4px rgba(91,59,23,0.22)'
        K = KIDS[k]
        cur = ' aria-current="true"' if on else ''
        return (f'<a href="Account-Report-iPad.dc.html"{cur} class="e-press" style="flex-shrink:0; display:flex; align-items:center; gap:12px; box-sizing:border-box; min-height:80px; padding:10px 12px; border-radius:10px; background:#FBF6EA; {sh}; text-decoration:none; color:#1E1B18">'
                f'{K["av_l"]}<span style="flex:1; display:flex; flex-direction:column; gap:1px; min-width:0"><span style="{PH}; font-size:20px; font-weight:800; line-height:1.15">{K["name"]}</span><span style="font-size:12px; font-weight:600; color:#4E4336">{K["sub"]}</span></span></a>')
    left = (f'<div style="width:250px; flex-shrink:0; display:flex; flex-direction:column; gap:14px; padding-right:6px"><span role="heading" aria-level="2" style="{PH}; font-size:19px; font-weight:900">Chọn hồ sơ</span>'
            f'{row("minh", sel == "minh")}{row("su", sel == "su")}<span style="font-size:13px; line-height:1.45; color:#4E4336">Mỗi báo cáo chỉ nói về một bé.</span></div>')
    if state == 'list':
        right = ('<div style="flex:1; min-width:0; display:flex; align-items:center; justify-content:center"><div style="max-width:340px; display:flex; flex-direction:column; align-items:center; gap:12px; text-align:center">'
                 f'{icon_slab(P_BOOK)}<span style="{PH}; font-size:20px; font-weight:800">Chọn hồ sơ</span><span style="font-size:15px; line-height:1.5; color:#4E4336">Mỗi báo cáo chỉ nói về một bé.</span></div></div>')
    else:
        right = f'<div style="flex:1; min-width:0; display:flex; flex-direction:column; min-height:0">{report_scroll(kid, state, mt, True).replace("margin:0 -20px; padding:0 20px", "margin:0 -6px 0 0; padding:0 6px 0 0")}</div>'
    main = f'<div style="display:flex; gap:20px; flex:1; min-height:0">{left}{right}</div>'
    sh = usage_sheet(820) if state == 'usageHelp' else ''
    return f'<div style="height:1092px; display:flex; flex-direction:column; width:780px; margin:0 auto; position:relative">{head}{main}{sh}</div>'

def script(w, h, mts):
    opts = json.dumps(STATES)
    return (f'<script type="text/x-dc" data-dc-script data-props=\'{{"$preview": {{"width": {w}, "height": {h}}}, "state": {{"editor": "enum", "options": {opts}, "default": "report7"}}, '
            f'"kid": {{"editor": "enum", "options": ["minh","su"], "default": "minh"}}, "part": {{"editor": "enum", "options": ["top","learn","review","end"], "default": "top"}}}}\'>\n'
            'class Component extends DCLogic {\n  renderVals() {\n'
            "    const state = this.props.state ?? 'report7';\n    const kid = this.props.kid ?? 'minh';\n    const part = this.props.part ?? 'top';\n"
            f'    const MT = {json.dumps(mts)};\n'
            '    const is = {};\n'
            f"    {json.dumps(STATES)}.forEach((s) => {{ is[s] = state === s; ['minh','su'].forEach((k) => {{ is[s + '_' + k] = state === s && kid === k; }}); }});\n"
            '    return { is, mt: MT[part] ?? "0px" };\n  }\n}\n</script>\n</body>\n</html>\n')

def build(name, title, w, h, screen, offs):
    pre = prefix_of('Account-Parent.dc.html' if w == 390 else 'Account-Parent-iPad.dc.html')
    pre = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', pre)
    pre = re.sub(r'<!-- CHỮ TẠM:.*?-->', '<!-- CHỮ TẠM: chữ trên artboard này là bản tạm của designer (SK-185). ios-dev lấy chữ chuẩn từ content/ui/SK-185-parent-report-strings.md (content-editor) khi file có; câu thời gian dùng app chờ Duy duyệt pháp lý, câu màn khoá chờ Duy duyệt giá. -->', pre, flags=re.S)
    pad = ('padding: 18px 20px 22px 20px' if w == 390 else 'padding: 48px 20px 40px 20px')
    pre = re.sub(r'(<div style="position: relative; z-index: 1;[^>]*>)?$', '', pre)
    blocks = []
    for st in STATES:
        if KID_DEP.get(st, True):
            for k in ('minh', 'su'):
                blocks.append(f'<sc-if value="{{{{is.{st}_{k}}}}}" hint-placeholder-val="{{{{false}}}}">{screen(st, k, "{{mt}}")}</sc-if>')
        else:
            blocks.append(f'<sc-if value="{{{{is.{st}}}}}" hint-placeholder-val="{{{{false}}}}">{screen(st, "minh", "{{mt}}")}</sc-if>')
    doc = (pre + f'<div style="position: relative; z-index: 1; height: {h}px; box-sizing: border-box; {pad}">\n' + '\n'.join(blocks) + '\n  </div>\n</div>\n</x-dc>\n' + script(w, h, offs))
    open(os.path.join(PROJ, name), 'w', encoding='utf-8').write(doc)
    if PREVIEW:
        os.makedirs(PREVIEW, exist_ok=True)
        helm = pre[pre.index('<helmet>') + 8:pre.index('</helmet>')]
        bg = pre[pre.index('<svg width="0"'):pre.index('<div style="position: relative; z-index: 1') if '<div style="position: relative; z-index: 1' in pre else len(pre)]
        shell = pre[pre.index('<div style="width:'):pre.index('<svg width="0"')]
        for st in STATES:
            for k in (('minh', 'su') if KID_DEP.get(st, True) else ('minh',)):
                for part in (['top'] if st not in ('report7', 'report30', 'noUsageYet') else ['top', 'full']):
                    h2_ = h if part == 'top' else 3600
                    sc = screen(st, k, '0px')
                    sc = sc.replace('overflow-y:auto', 'overflow:visible') if part == 'full' else sc
                    sc = re.sub(r'height:(808|1092)px', f'height:{h2_}px', sc, count=1) if part == 'full' else sc
                    shell2 = re.sub(r'height: \d+px', f'height: {h2_}px', shell, count=1)
                    pad2 = pad.replace('padding', 'padding')
                    out = (f'<!doctype html><html lang="vi"><head><meta charset="utf-8">{helm}</head><body>{shell2}{bg.replace(f"height=\"{h}\"", f"height=\"{h2_}\"")}'
                           f'<div style="position:relative; z-index:1; height:{h2_}px; box-sizing:border-box; {pad}">{sc}</div></div>'
                           '<script>document.addEventListener("DOMContentLoaded",()=>setTimeout(()=>{const o={};document.querySelectorAll("[id^=sec-]").forEach(e=>{o[e.id]=Math.round(e.getBoundingClientRect().top)});const s=document.querySelector("[role=region]");if(s){o.h=s.firstElementChild.scrollHeight}document.title=JSON.stringify(o)},1500))</script></body></html>')
                    open(os.path.join(PREVIEW, f'{name[:-8]}-{st}-{k}-{part}.html'), 'w', encoding='utf-8').write(out)

def patch_parent():
    pat = re.compile(r'(Tài khoản và hồ sơ</span></div><div style="height: (\d+)px; flex-shrink: 0"></div>)')
    for fn, rep, acc, gap in (('Account-Parent.dc.html', 'Account-Report.dc.html', 'Account-Parent.dc.html', 14), ('Account-Parent-iPad.dc.html', 'Account-Report-iPad.dc.html', 'Account-Parent-iPad.dc.html', 16)):
        p = os.path.join(PROJ, fn); s = open(p, encoding='utf-8').read()
        s = re.sub(r'<div class="e-lay" role="group" aria-label="Mục trong Góc phụ huynh".*?</div><div style="height: \d+px; flex-shrink: 0"></div>', '', s, flags=re.S) if 'aria-label="Mục trong Góc phụ huynh"' in s else s
        s = pat.sub(lambda m: m.group(1) + tabs('acc', rep, acc) + f'<div style="height: {gap}px; flex-shrink: 0"></div>', s)
        open(p, 'w', encoding='utf-8').write(s)

NOTE = """SK-185 · Báo cáo cho phụ huynh (designer 17/12)
• Lối vào: Góc phụ huynh có hai tab, Báo cáo (mặc định khi có tài khoản) và Tài khoản. Khách thấy thẻ mời ở tab Báo cáo. Cổng phụ huynh → chạm hồ sơ = 2 chạm. Trả lời Q7: tab, không thẻ
• Artboard Account-Report (390 × 844) và Account-Report-iPad (820 × 1180). Tweak state: guest, list, report7, report30, empty, noUsageYet, offline, locked, loading, usageHelp; kid: minh (Discoverer, ba loại câu) / su (Explorer, hai loại); part: top, learn, review, end (cuộn tới đoạn)
• Báo cáo một hồ sơ cuộn dọc dưới thanh trên cố định (Về danh sách | avatar tên | Dành cho bố mẹ). Dài nhất (report30, Minh) ≈ 2910 pt nội dung (iPhone), ≈ 2670 pt trong ô phải (iPad); ghi để ios-dev dùng ScrollView
• Thứ tự: Báo cáo / tên bé · chọn 7|30 ngày + dòng ngày · Thời gian dùng app (số 42 Phudu 900, trung bình, trong đó học bài, nút chữ Con số này đếm gì? cao 44) · 3 ô (bài, ngày, chuỗi) · Số phút mỗi ngày · So với những ngày trước đó · Các bài đã học xong (3 bài + Xem thêm) · Chủ đề · Từ mới · Nên ôn cùng con · Cách con trả lời
• Biểu đồ giấy cắt: cột chàm #2E4A6E, rãnh điệp thẫm, không viền, không lưới. 7 cột rộng 26 có số trên cột; 30 cột mỏng (lưới 30 cột, khe 2), chỉ ghi số của ngày nhiều nhất, nhãn ngày mỗi 6 cột (Q6: cột mỏng, không gộp tuần). Ngày 0 phút = mẩu giấy 3pt #C9B993; ngày chưa có số liệu = khe lõm cao 78pt #E6D9BC. Có chú giải khi có ngày chưa có số liệu. VoiceOver: một câu tóm tắt trên cả biểu đồ. Giảm chuyển động: tắt e-grow
• So kỳ trước: hai dải ngang, Lần này chàm, Lần trước #C9B993, kèm số; không màu khen chê. Kỳ trước chưa có số phút (30 ngày) → câu Chưa có gì để so sánh, vẫn so số bài
• Nên ôn: ý con có thể đang nghĩ = mẩu giấy lõm gấp góc; ý đúng hơn = mảnh giấy điệp có thanh lá tre 6 pt bên trái; chỉ có câu hỏi = một mảnh giấy. Ba loại câu: tên Phudu 16 + một dòng giải thích 13 + rãnh 12 pt, đầy chàm theo số câu đúng ngay lần đầu + dòng chữ số (không %); loại không có câu thì ẩn
• Tờ giải thích usageHelp: giấy trượt lên từ đáy (iPad: rộng 560 căn giữa), 4 câu, nút Đã hiểu 52. Màn khoá: không giá, không chữ gói, không nút mua; chỉ nút Quay lại
• Vùng chạm: tab, chọn kỳ 44; hàng hồ sơ 80; nút 52–56; nút chữ 44. iPad: danh sách hồ sơ 250 | báo cáo (khe 20), tab chung ở trên
• Chữ lấy từ content/ui/SK-185-parent-report-strings.md (report.lessons.can.label, report.compare.this/before). Sinh bằng design/play-ui/ipad-gen/gen_report.py"""

def canvas():
    P = os.path.join(PROJ, 'canvas.json')
    d = json.load(open(P, encoding='utf-8'))
    d['boards']['Account-Report.dc.html'] = {"x": 0, "y": 48200, "w": 390, "h": 844, "title": "SK-185 · Báo cáo cho phụ huynh (tweak state, kid, part)", "radius": 24, "is_interactive": True}
    d['boards']['Account-Report-iPad.dc.html'] = {"x": 470, "y": 48200, "w": 820, "h": 1180, "title": "SK-185 iPad dọc · Báo cáo: danh sách | báo cáo (tweak state, kid, part)", "radius": 24, "is_interactive": True}
    for n in ('Account-Report.dc.html', 'Account-Report-iPad.dc.html'):
        if n not in d['order']: d['order'].append(n)
    d['notes']['sk185Report'] = {"x": 1370, "y": 48200, "w": 460, "fill": "pink", "size": "m", "text": NOTE}
    json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(P, 'a').write('')

if __name__ == '__main__':
    offs_path = os.path.join(HERE, 'report_offsets.json')
    offs = json.load(open(offs_path)) if os.path.exists(offs_path) else {'phone': {'top': '0px', 'learn': '0px', 'review': '0px', 'end': '0px'}, 'pad': {'top': '0px', 'learn': '0px', 'review': '0px', 'end': '0px'}}
    build('Account-Report.dc.html', 'Tài khoản · Báo cáo cho phụ huynh', 390, 844, phone_screen, offs['phone'])
    build('Account-Report-iPad.dc.html', 'iPad · Báo cáo cho phụ huynh', 820, 1180, pad_screen, offs['pad'])
    patch_parent()
    canvas()
    print('ok')
