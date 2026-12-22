# Bộ sinh artboard web (SK-202 phần A): python3 gen_web.py  →  Web-*.dc.html và canvas.json trong thư mục này.
# Mỗi file là một trạng thái, không có {{hole}}, nên mở thẳng bằng Chrome đúng cỡ ghi trong tên là thấy đúng màn.
# Dùng lại hình, helmet và thành phần của ../ipad-gen (chỉ đọc). Sửa màn thì sửa script, không sửa tay file sinh ra.
import contextlib, io, json, os, sys, tempfile

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'ipad-gen'))
import common
from common import *

common.PROJECT = tempfile.mkdtemp()  # các gen_*.py tự sinh file khi import: cho ghi ra thư mục tạm, không đụng project/
common.PREVIEW = None
with contextlib.redirect_stdout(io.StringIO()):
    import gen_a, gen_b, gen_c, gen_d

CHAM_DEEP = '#24395A'
RING = f'0 0 0 3px {GIAY}, 0 0 0 7px {CHAM_DEEP}'
RING_SH = f'{RING}, 0 4px 6px 7px rgba(91, 59, 23, 0.25)'
S3 = '0 3px 4px rgba(91, 59, 23, 0.22)'
DRAG_SH = f'8px 10px 0 rgba(226, 165, 42, 0.85), 0 14px 18px rgba(91, 59, 23, 0.3)'
DISPLAY = "font-family: 'Phudu', sans-serif"

WEB_CSS = f'''
button, a {{ -webkit-tap-highlight-color: transparent; }}
input::placeholder {{ color: {SUB}; opacity: 1; }}
a[aria-label] {{ border-radius: 50%; }}
.kf {{ box-shadow: {RING_SH} !important; border-radius: inherit; }}
:focus-visible {{ outline: 3px solid transparent; box-shadow: {RING_SH} !important; }}
@media (hover: hover) and (pointer: fine) {{
  button.e-press:hover, a.e-press:hover {{ translate: 0 -2px; box-shadow: 0 7px 10px rgba(91, 59, 23, 0.24); }}
  button.wbtn:hover {{ box-shadow: 0 9px 0 {DO_D}, 0 12px 9px rgba(91, 59, 23, 0.28); }}
}}
@media (prefers-reduced-motion: reduce) {{ .e-press:hover {{ translate: 0 0 !important; }} }}
'''

BOARDS = []

def board(name, w, h, title, body):
    helmet = HELMET.replace('</style>', WEB_CSS + '</style>')
    doc = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
{helmet}
<div style="width: {w}px; height: {h}px; box-sizing: border-box; position: relative; overflow: hidden; background: {DIEP}; font-family: 'Be Vietnam Pro', 'Segoe UI', sans-serif; color: {INK}">
{defs()}
{background(w, h)}
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview": {{"width": {w}, "height": {h}}}}}'>
class Component extends DCLogic {{}}
</script>
</body>
</html>
'''
    open(os.path.join(HERE, name + '.dc.html'), 'w').write(doc)
    BOARDS.append((name + '.dc.html', w, h, title))

# ---------- thành phần web ----------
def btn(text, w=360, h=66, age='D', focus=False, secondary_=False, disabled=False, extra='', label=None, fs=None, nudge=False, color=None):
    """Nút hai lớp dựng bằng CSS (cách dev dựng trên web)."""
    r = {'E': 20, 'D': 10, 'S': 6}[age]
    face = h - 8
    fs = fs or (27 if age == 'E' else 23)
    if secondary_:
        bg, fg, sh = GIAY, color or INK, S3
    elif disabled:
        bg, fg, sh = LOM, SUB, f'0 7px 0 {LOM_D}'
    else:
        bg, fg, sh = DO, GIAY, f'0 7px 0 {DO_D}, 0 9px 6px rgba(91, 59, 23, 0.3)'
    if focus:
        sh = f'{RING}, {sh}'
    ww = f'{w}px' if isinstance(w, int) else w
    lab = f' aria-label="{label}"' if label else ''
    cls = 'e-press' + ('' if secondary_ or disabled else ' wbtn') + (' e-nudge' if nudge else '')
    dis = ' disabled' if disabled else ''
    return (f'<button{lab}{dis} class="{cls}" style="width: {ww}; height: {face}px; margin-bottom: 8px; flex-shrink: 0; border: none; border-radius: {r}px; background: {bg}; color: {fg}; box-shadow: {sh}; cursor: pointer; '
            f'display: flex; align-items: center; justify-content: center; gap: 14px; padding: 0 16px; {DISPLAY}; font-size: {fs}px; font-weight: 900; letter-spacing: 0.5px; {extra}">{text}</button>')

def play_tri(s=28, col=GIAY):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M6 3.5L20.5 12 6 20.5z" fill="{col}"></path></svg>'

def arrow_i(s=30, col=GIAY):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true"><path d="{ARROW}" fill="{col}"></path></svg>'

def kbd(t):
    return f'<kbd style="display: inline-flex; align-items: center; justify-content: center; min-width: 28px; height: 28px; box-sizing: border-box; padding: 0 8px; border-radius: 3px; background: {GIAY}; box-shadow: 0 3px 0 {LOM_D}, 0 4px 4px rgba(91, 59, 23, 0.25); {DISPLAY}; font-size: 14px; font-weight: 700">{t}</kbd>'

def keytip(rows, title='Chơi bằng bàn phím', wrap=False, extra=''):
    items = ''.join(f'<span style="display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; white-space: nowrap">{kbd(k)}{t}</span>' for k, t in rows)
    d = 'flex-direction: row; flex-wrap: wrap; gap: 8px 18px' if wrap else 'flex-direction: column; gap: 8px'
    return (f'<aside aria-label="{title}" class="e-lay" style="--d: 240ms; background: {THAM}; border-radius: 6px; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.2); padding: 10px 14px; box-sizing: border-box; {extra}">'
            f'<div style="{DISPLAY}; font-size: 15px; font-weight: 700; margin-bottom: 8px">{title}</div><div style="display: flex; {d}">{items}</div></aside>')

def num(n):
    return f'<span aria-hidden="true" style="position: absolute; left: -8px; top: -10px; z-index: 3">{kbd(n)}</span>'

def sframe(inner, w=1280, h=640, gap=12, pad='20px 32px 16px'):
    return f'<div style="position: relative; z-index: 1; width: {w}px; height: {h}px; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {gap}px">{inner}</div>'

def cols(lead, content, lead_w, lead_label='Lời bạn đồng hành', content_label='Nội dung'):
    return (f'<div style="flex: 1; min-height: 0; display: flex; gap: 32px">'
            f'<section aria-label="{lead_label}" style="width: {lead_w}px; flex-shrink: 0; min-height: 0; display: flex; flex-direction: column; gap: 14px">{lead}</section>'
            f'<section aria-label="{content_label}" style="position: relative; flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 14px">{content}</section></div>')

def say(age, en, vi, face='m-talk', d=60):
    return (f'<div class="e-lay" style="--d: {d}ms; display: flex; align-items: flex-end; gap: 10px; flex-shrink: 0">{mascot(72, face, True)}'
            f'{bubble(age, en, vi, "left", True, fs=20 if age == "E" else 18)}</div>')

def leaf(x, y, rot, col, s=70):
    return (f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 70 70" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg); z-index: 0; overflow: visible">'
            f'<g {F}><path d="M6 64 Q8 18 62 6 Q58 56 6 64 Z" fill="{col}"></path></g><path d="M8 62 Q28 40 54 16 L56 18 Q32 42 11 64 Z" fill="{GIAY}" opacity="0.5"></path></svg>')

def desk(w, h, band):
    """Mặt bàn: dải giấy lõm mép xé ở đáy (shape.torn_edge_top), chỉ trang trí."""
    pts = [(0, 6), (.06, 1), (.12, 5), (.19, 0), (.27, 4), (.35, 1), (.43, 6), (.52, 2), (.6, 5), (.68, 0), (.77, 4), (.85, 1), (.93, 5), (1, 2)]
    d = 'M' + ' L'.join(f'{x*w:.0f} {y+4}' for x, y in pts) + f' L{w} {band} L0 {band} Z'
    return (f'<svg aria-hidden="true" width="{w}" height="{band}" viewBox="0 0 {w} {band}" style="position: absolute; left: 0; top: {h-band}px; z-index: 0">'
            f'<g {F}><path d="{d}" fill="{LOM}"></path></g></svg>')

# ---------- 1 · nút bắt đầu bài ----------
START = {
    'Explorer': dict(age='E', art='art-buffalo', topic='Động vật quanh em · Bài 1/5', en='Who lives near you?', vi='Con gì sống gần em?'),
    'Discoverer': dict(age='D', art='art-egret', topic='Động vật quanh em · Bài 1/5', en='How do animals move?', vi='Con vật di chuyển thế nào?'),
    'Scientist': dict(age='S', art='art-dolphin', topic='Lực và chuyển động · Bài 3/6', en='Why do some things float?', vi='Vì sao có vật nổi được?'),
}
SOUND = (f'<p style="margin: 0; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; font-weight: 600; color: {SUB}">'
         f'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5h4.2L13 4.8v14.4l-5.8-4.7H3z" fill="{SUB}"></path><path d="M16.2 8.6a4.6 4.6 0 0 1 0 6.8" fill="none" stroke="{SUB}" stroke-width="2.4" stroke-linecap="round"></path></svg>'
         f'<span>Turn your sound on. · Em bật tiếng lên nhé.</span></p>')

def cover(c, w, h, r, pad=14):
    return (f'<div role="img" aria-label="Ảnh bìa bài: {c["vi"]}" style="width: {w}px; height: {h}px; box-sizing: border-box; padding: {pad}px; background: {GIAY}; border-radius: {r}px; box-shadow: {S3}">'
            f'{art(c["art"], w - 2*pad, h - 2*pad, max(r-6, 4))}</div>')

def start_label(age):
    fs = 36 if age == 'E' else 28
    return (f'{play_tri(40 if age == "E" else 28)}<span style="display: flex; flex-direction: column; align-items: flex-start; line-height: 1.05"><span>Start</span>'
            f'<span style="font-family: \'Be Vietnam Pro\', sans-serif; font-size: {18 if age == "E" else 14}px; font-weight: 700; letter-spacing: 0">Bắt đầu</span></span>')

def start_button(c, w, h):
    return btn(start_label(c['age']), w, h, c['age'], label=f'Bắt đầu bài: {c["vi"]}', fs=36 if c['age'] == 'E' else 28, nudge=True)

def titles(c, size, center=False):
    al = 'center' if center else 'left'
    return (f'<div style="display: flex; flex-direction: column; gap: 8px; text-align: {al}">'
            f'<span style="font-size: 14px; font-weight: 700; color: {CHAM if c["age"] == "S" else (GI if c["age"] == "E" else DO)}">{c["topic"]}</span>'
            f'<h1 style="margin: 0; {DISPLAY}; font-size: {size}px; font-weight: 900; line-height: 1.08; text-wrap: balance">{c["en"]}</h1>'
            f'<span style="font-size: {18 if size > 30 else 16}px; font-weight: 600; color: {SUB}">{c["vi"]}</span></div>')

def folder(w, h, inner, tab):
    """Bìa hồ sơ Scientist (shape.folder_tab_*, folder_corner)."""
    return (f'<div style="position: relative; width: {w}px; height: {h}px; filter: drop-shadow(0 3px 3px rgba(91, 59, 23, 0.3))">'
            f'<div style="position: absolute; left: 0; top: 0; height: 30px; max-width: 100%; white-space: nowrap; box-sizing: border-box; padding: 0 30px 0 14px; background: {CHAM}; color: {GIAY}; clip-path: polygon(6px 0, calc(100% - 16px) 0, 100% 100%, 0 100%, 0 6px); {DISPLAY}; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; display: flex; align-items: center">{tab}</div>'
            f'<div style="position: absolute; left: 0; top: 30px; right: 0; bottom: 0; background: {GIAY}; clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px)); box-sizing: border-box">{inner}</div></div>')

DOSSIER = 'Hồ sơ khám phá · Bài 3'  # web.start.dossier %lld

def start_wide(name):
    c = START[name]; age = c['age']
    head = f'<header class="e-lay" style="display: flex; align-items: center; height: 72px; flex-shrink: 0">{back("E" if age == "E" else "D", label="Về danh sách bài")}</header>'
    deco = desk(1280, 720, 150) + leaf(1190, 40, 18, GI, 66) + leaf(1140, 24, -40, VANG, 40) + leaf(26, 640, -12, LA, 56)
    if age == 'S':
        inner = (f'<div style="height: 100%; box-sizing: border-box; padding: 24px; display: flex; gap: 36px; align-items: stretch">'
                 f'{art(c["art"], 640, 490, 4)}'
                 f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 28px">{titles(c, 46)}{start_button(c, "100%", 66)}{SOUND}</div></div>')
        body = f'<div class="e-lay" style="--d: 80ms; align-self: center; margin-top: 6px">{folder(1140, 568, inner, DOSSIER)}</div>'
    else:
        r = 22 if age == 'E' else 12
        ms = 150 if age == 'E' else 110
        layers = (f'<div aria-hidden="true" style="position: absolute; inset: 0; background: {VANG}; border-radius: {r}px; transform: rotate(-1.6deg); box-shadow: {S3}"></div>'
                  f'<div aria-hidden="true" style="position: absolute; inset: 0; background: {GI if age == "E" else CHAM}; border-radius: {r}px; transform: rotate(1.1deg); box-shadow: {S3}"></div>')
        left = f'<div class="e-lay" style="--d: 80ms; position: relative; width: 660px; height: 530px">{layers}<div style="position: relative">{cover(c, 660, 530, r)}</div></div>'
        right = (f'<div class="e-lay" style="--d: 160ms; width: 470px; height: 530px; box-sizing: border-box; padding: 28px 40px 30px; background: {GIAY}; border-radius: {r}px; box-shadow: {S3}; display: flex; flex-direction: column; align-items: center; justify-content: space-between">'
                 f'{mascot(ms, "m-happy", False)}{titles(c, 46 if age == "E" else 40, True)}'
                 f'<div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{start_button(c, 360, 112 if age == "E" else 84)}{SOUND}</div></div>')
        body = f'<main style="display: flex; justify-content: center; align-items: center; gap: 14px; margin-top: 8px">{left}{right}</main>'
    board(f'Web-Start-{name}-1280x720', 1280, 720, f'Web · Nút bắt đầu · {name} · 1280×720', deco + sframe(head + body, 1280, 720, 6))

def start_phone(name):
    c = START[name]; age = c['age']
    head = f'<header class="e-lay" style="display: flex; align-items: center; height: 72px; flex-shrink: 0">{back("E" if age == "E" else "D", label="Về danh sách bài")}</header>'
    bh = {'E': 112, 'D': 84, 'S': 66}[age]
    foot = (f'<div style="display: flex; flex-direction: column; gap: 12px; align-items: center">{start_button(c, 350, bh)}{SOUND}</div>')
    if age == 'S':
        inner = (f'<div style="height: 100%; box-sizing: border-box; padding: 16px; display: flex; flex-direction: column; justify-content: center; gap: 22px">{art(c["art"], 318, 300, 4)}{titles(c, 32)}</div>')
        mid = f'<div class="e-lay" style="--d: 80ms">{folder(350, 540, inner, DOSSIER)}</div>'
        body = head + mid + '<div style="flex: 1"></div>' + foot
    else:
        r = 22 if age == 'E' else 12
        layers = (f'<div aria-hidden="true" style="position: absolute; inset: 0; background: {VANG}; border-radius: {r}px; transform: rotate(-2.2deg); box-shadow: {S3}"></div>'
                  f'<div aria-hidden="true" style="position: absolute; inset: 0; background: {GI if age == "E" else CHAM}; border-radius: {r}px; transform: rotate(1.6deg); box-shadow: {S3}"></div>')
        h = 320
        pic = f'<div class="e-lay" style="--d: 80ms; position: relative; margin-top: 6px">{layers}<div style="position: relative">{cover(c, 350, h, r, 12)}</div></div>'
        who = f'<div class="e-lay" style="--d: 180ms; flex: 1; display: flex; align-items: center; justify-content: center">{mascot(112 if age == "E" else 96, "m-happy", False)}</div>'
        body = head + pic + titles(c, 32, True) + who + foot
    deco = desk(390, 844, 150)
    board(f'Web-Start-{name}-390x844', 390, 844, f'Web · Nút bắt đầu · {name} · 390×844', deco + sframe(body, 390, 844, 16, '14px 20px 20px'))

# ---------- 2 · Học ----------
def learn():
    head = header('D', gen_b.LESSON, gen_b.LESSON_SUB, steps('D', 1), back_label='Về danh sách bài')
    fact = gen_b.fact_note('D', 'L')
    lead = say('D', 'Birds and many insects can fly.', 'Chim và nhiều loài côn trùng biết bay.') + fact + '<div style="flex: 1"></div>' + f'<div style="height: 66px; display: flex; align-items: center">{gen_b.page_nav("D", 4, 1)}</div>'
    pic = (f'<div class="e-lay" style="--d: 120ms; position: relative; flex: 1; min-height: 0; border-radius: 10px; background: {GIAY}; box-shadow: {S3}; padding: 10px; box-sizing: border-box">'
           f'<div role="img" aria-label="Con cò đang bay" style="width: 100%; height: 100%; border-radius: 6px; overflow: hidden">{art("art-egret", "100%", "100%")}</div>'
           f'<span style="position: absolute; left: 22px; top: 22px">{tag("Flies · Biết bay", bg=VANG, fg=INK, fs=17)}</span></div>')
    nxt = f'<div style="display: flex; justify-content: flex-end; flex-shrink: 0">{btn(arrow_i(34), 200, 66, label="Trang sau")}</div>'
    board('Web-Learn-1280x640', 1280, 640, 'Web · Học · 1280×640', sframe(head + cols(lead, pic + nxt, 403)))

# ---------- 3 · Quiz ----------
def quiz_choice(age):
    e = age == 'E'
    head = gen_d.quiz_header(age, 3, 6)
    if e:
        lead = say('E', 'Which one can fly?', 'Con nào biết bay?')
        ps = ['pic-goldfish', 'pic-parakeet', 'pic-dog']; w = 249
    else:
        lead = say('D', 'Which animal can fly?', 'Con vật nào biết bay?')
        ps = ['pic-parakeet', 'pic-dog', 'pic-goldfish', 'pic-cat']; w = 183
    cards = ''
    for i, p in enumerate(ps):
        c = gen_d.pic_card(age, p, w, 230, '', 160 + i * 40)
        focus = i == 1
        cards += f'<div style="position: relative; border-radius: {R(age)}px"><div class="{"kf" if focus else ""}" style="border-radius: {R(age)}px">{c}</div>{num(i+1)}</div>'
    group = f'<div role="group" aria-label="Lựa chọn" style="flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; gap: 16px">{cards}</div>'
    hint = f'<div style="height: 112px; flex-shrink: 0"></div>'
    name = 'Explorer' if e else 'Discoverer'
    board(f'Web-Quiz-{name}-1280x640', 1280, 640, f'Web · Quiz chọn ảnh, focus bàn phím · {name} · 1280×640', sframe(head + cols(lead, group + hint, 403)))

def quiz_text():
    head = gen_d.quiz_header('D', 5, 6)
    lead = say('D', 'Why can an egret fly a long way without getting very tired?', 'Vì sao con cò bay được quãng xa mà không quá mệt?')
    pic = (f'<div class="e-lay" style="--d: 100ms; flex: 1; min-height: 0; aspect-ratio: 16 / 9; align-self: center; border-radius: 10px; background: {GIAY}; box-shadow: {S3}; padding: 8px; box-sizing: border-box">'
           f'<div role="img" aria-label="Con cò sải cánh" style="width: 100%; height: 100%; border-radius: 6px; overflow: hidden">{art("art-egret", "100%", "100%")}</div></div>')
    opts = ['It has wide wings that can glide on the wind.', 'It sleeps the whole time it is in the air.', 'It has no bones, so it weighs almost nothing.', 'Its legs push the air down like two paddles.']
    cells = ''
    for i, t in enumerate(opts):
        ok = i == 0
        sh = f'5px 6px 0 {LA}, {S3}' if ok else S3
        sl = f'<span style="position: absolute; right: -10px; top: -12px">{seal(40, LA, label="Đúng")}</span>' if ok else ''
        cells += (f'<button class="e-lay e-press" aria-pressed="{"true" if ok else "false"}" style="--d: {140+i*40}ms; position: relative; min-height: 72px; border: none; border-radius: 10px; background: {GIAY}; box-shadow: {sh}; padding: 10px 16px; font-family: inherit; font-size: 16px; font-weight: 700; line-height: 1.3; color: {INK}; text-align: left; cursor: pointer">{t}{sl}</button>')
    grid = f'<div role="group" aria-label="Lựa chọn" style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; flex-shrink: 0">{cells}</div>'
    sheet = (f'<div class="e-rise" role="status" tabindex="-1" style="height: 112px; box-sizing: border-box; flex-shrink: 0; display: flex; align-items: center; gap: 14px; background: {GIAY}; border-radius: 10px; box-shadow: 0 -3px 4px rgba(91, 59, 23, 0.22), {S3}; padding: 10px 18px">'
             f'{seal(48, LA, d=200, label="Đúng")}<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{DISPLAY}; font-size: 24px; font-weight: 900; color: {LA}">Chính xác!</span>'
             f'<span style="font-size: 14px; font-weight: 600; line-height: 1.35">Wide wings let an egret glide, so it flaps less.</span><span style="font-size: 13px; color: {SUB}; line-height: 1.35">Cánh rộng giúp cò lượn, nên đập cánh ít hơn.</span></div>'
             f'{speaker(56, DIEP, INK, "Nghe lời giải thích")}{btn(arrow_i(32), 168, 66, label="Câu tiếp", focus=True)}</div>')
    board('Web-Quiz-Text-1280x640', 1280, 640, 'Web · Quiz chọn chữ, phiếu kết quả · 1280×640', sframe(head + cols(lead, pic + grid + sheet, 403)))

# ---------- 4 · Chơi ----------
def phead(done=False):
    right = f'<div style="display: flex; align-items: center; gap: 24px">{steps("D", 2)}{gen_c.xp_chip(done)}</div>'
    return header('D', right=right, back_label='Quay lại phần học')

def baskets_d():
    bs = ''.join(gen_c.basket_button(g, 136, f'Giỏ {gen_c.G[g]["vi"]}') for g in ['walk', 'fly', 'swim'])
    return f'<div class="e-lay" role="group" aria-label="Giỏ" style="--d: 120ms; display: flex; justify-content: center; gap: 18px; flex-shrink: 0">{bs}</div>'

def shelf_d(focus=None, hole=None):
    out = ''
    for i, p in enumerate(gen_c.DCARDS + ['pic-crab']):
        if p == hole:
            out += gen_c.card('D', p, 146, 170, 'hole')
            continue
        c = gen_c.card('D', p, 146, 170, '', True, 200 + i * 30)
        out += f'<div class="{"kf" if i == focus else ""}" style="border-radius: 10px">{c}</div>'
    return f'<div role="group" aria-label="Kệ thẻ" style="display: grid; grid-template-columns: repeat(4, 146px); gap: 16px; justify-content: center; align-content: center; flex: 1">{out}</div>'

def play_sort():
    lead = (say('D', 'Look at each animal. Which basket fits it?', 'Em xem từng con vật. Con đó hợp với giỏ nào?') + baskets_d()
            + keytip([('Tab', 'Phím Tab để tới một thẻ.'), ('Enter', 'Phím Enter để xem hình to.')]))
    board('Web-Play-Sort-1280x640', 1280, 640, 'Web · Chơi mọi giỏ, focus trên thẻ · 1280×640', sframe(phead() + cols(lead, shelf_d(focus=1), 452, 'Lời và giỏ', 'Kệ thẻ')))

def play_zoom():
    lead = say('D', 'Which basket fits the parakeet?', 'Vẹt hợp với giỏ nào?') + baskets_d()
    tip = keytip([('Tab', 'Phím Tab tới một giỏ, rồi bấm Enter.'), ('Esc', 'Phím Escape để đóng hình to.')], wrap=True)
    minis = ''
    for i, g in enumerate(['walk', 'fly', 'swim']):
        b = gen_c.basket_button(g, 92, f'Xếp vào {gen_c.G[g]["vi"]}')
        ring = f'box-shadow: {RING_SH}; translate: 0 -6px;' if g == 'fly' else ''
        minis += f'<div style="border-radius: 10px; {ring}">{b}</div>'
    sheet = (f'<div role="dialog" aria-modal="true" aria-label="Xem to: Parakeet" class="e-rise" style="position: relative; width: 440px; box-sizing: border-box; background: {GIAY}; border-radius: 10px; box-shadow: 0 6px 12px rgba(91, 59, 23, 0.3); padding: 16px; display: flex; flex-direction: column; gap: 10px">'
             f'<div role="img" aria-label="Vẹt" style="height: 170px; border-radius: 6px; background: #DCE3C8; display: flex; align-items: center; justify-content: center">{use("pic-parakeet", 160)}</div>'
             f'<div style="display: flex; align-items: center; gap: 10px"><div style="flex: 1; display: flex; flex-direction: column"><span style="{DISPLAY}; font-size: 28px; font-weight: 900; line-height: 1.05">Parakeet</span><span style="font-size: 14px; font-weight: 600; color: {SUB}">Vẹt · Chạm một giỏ để bỏ vào</span></div>{speaker(56, DIEP, INK, "Nghe tên")}</div>'
             f'<div role="group" aria-label="Chọn giỏ" style="display: flex; justify-content: center; gap: 22px; padding-top: 4px">{minis}</div>{tip}'
             f'<button aria-label="Đóng" class="e-press" style="position: absolute; right: -16px; top: -16px; width: 56px; height: 56px; border: none; border-radius: 50%; padding: 0; background: {GIAY}; box-shadow: {S3}; cursor: pointer"><svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><path d="M20 20l16 16M36 20L20 36" stroke="{INK}" stroke-width="3.4" stroke-linecap="round"></path></svg></button></div>')
    scrim = f'<div style="position: absolute; left: 0; top: 0; width: 1280px; height: 640px; z-index: 5; background: rgba(240, 230, 207, 0.86); display: flex; align-items: center; justify-content: center">{sheet}</div>'
    content = shelf_d(hole='pic-parakeet')
    board('Web-Play-SortZoom-1280x640', 1280, 640, 'Web · Chơi mọi giỏ, tờ xem to, focus trên giỏ · 1280×640', sframe(phead() + cols(lead, content, 452, 'Lời và giỏ', 'Kệ thẻ')) + scrim)

def play_one():
    head = header('E', right=steps('E', 2), back_label='Quay lại phần học')
    tn = gen_c.tagnum
    wait = ''.join(f'<div style="position: relative">{tn(t)}<div style="opacity: 0.45">{gen_c.basket_svg(g, 88, show_label=False)}</div></div>' for g, t in (('fly', '2/3'), ('swim', '3/3')))
    opened = f'<div style="position: relative">{tn("1/3")}{gen_c.basket_button("walk", 200, "Giỏ Biết đi, đang mở, 1 trên 3", label_mode="both")}</div>'
    stage = (f'<div class="e-lay" style="--d: 120ms; flex: 1; display: flex; align-items: flex-end; justify-content: center; gap: 28px">'
             f'<div aria-hidden="true" style="width: 88px"></div>{opened}<div role="img" aria-label="Giỏ chờ: Biết bay, Biết bơi" style="display: flex; flex-direction: column; gap: 14px">{wait}</div></div>')
    lead = say('E', 'Which animals walk? Put them in the basket.', 'Con nào biết đi? Cho vào giỏ nhé.') + stage
    cells = ''
    for i, p in enumerate(['pic-parakeet', 'pic-dog', 'pic-goldfish', 'pic-cat', 'pic-butterfly', 'pic-spider']):
        c = gen_c.card('E', p, 190, 180, '', False, 200 + i * 30)
        cells += f'<div class="{"kf" if i == 1 else ""}" style="border-radius: 20px">{c}</div>'
    shelf = f'<div role="group" aria-label="Kệ hình" style="display: grid; grid-template-columns: repeat(3, 190px); gap: 18px; justify-content: center">{cells}</div>'
    tip = keytip([('Tab', 'Phím Tab để tới một thẻ.'), ('Enter', 'Phím Enter để chọn thẻ này.')], wrap=True, extra='align-self: center')
    content = f'<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 24px">{shelf}{tip}</div>'
    board('Web-Play-OneBasket-1280x640', 1280, 640, 'Web · Chơi một giỏ Explorer, focus trên thẻ · 1280×640', sframe(head + cols(lead, content, 452, 'Lời và giỏ', 'Kệ hình')))

def play_arrange():
    cards = {'tad': ('pic-tadpole', 'Tadpole'), 'leg': ('pic-froglet', 'Tadpole grows back legs, then front legs'), 'frog': ('pic-frog', 'Adult frog'),
             'young': ('pic-froglet', 'Young frog with a short tail'), 'spawn': ('pic-eggs', 'Eggs stick together in a pond')}
    tray = ''
    def tcard(k, lifted=False):
        p, t = cards[k]
        st = f'box-shadow: {DRAG_SH}; rotate: -3deg; scale: 1.06; z-index: 3;' if lifted else f'box-shadow: {S3};'
        return (f'<button aria-pressed="{"true" if lifted else "false"}" class="e-press" style="position: relative; width: 123px; height: 150px; box-sizing: border-box; border: none; border-radius: 10px; background: {GIAY}; {st} padding: 8px 6px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; font-family: inherit; color: {INK}; cursor: grab">'
                f'{use(p, 78)}<span style="font-size: 13px; font-weight: 700; line-height: 1.2; min-height: 47px; display: flex; align-items: center; text-align: center">{t}</span></button>')
    tray = (tcard('frog') + tcard('leg', True) + tcard('young') + tcard('tad') + tcard('spawn') + f'<div aria-hidden="true" style="width: 123px; height: 150px; border-radius: 10px; {SUNKEN}"></div>')
    lead = (say('D', 'How does a frog grow up? Put each stage in order.', 'Ếch lớn lên thế nào? Em xếp từng chặng theo thứ tự.')
            + f'<div role="group" aria-label="Kho thẻ" style="display: grid; grid-template-columns: repeat(3, 123px); gap: 12px; justify-content: center; flex-shrink: 0">{tray}</div>'
            )
    sz = 110; gap = 24
    slots = ''
    for i in range(6):
        if i == 0:
            inner = use('pic-eggs', 82); st = f'background: {GIAY}; box-shadow: {S3};'; lab = 'Thẻ: Frog eggs'
            cap = 'Frog eggs'
        else:
            inner = ''; cap = ''
            st = f'background: #F0C873; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.25);'
            lab = f'Ô {i+1}, đang trống'
            if i == 1:
                st = f'background: #F0C873; box-shadow: {RING_SH}; translate: 0 -10px;'
                lab = 'Ô 2, đang chọn'
        slots += (f'<div style="position: relative; width: {sz}px"><button aria-label="{lab}" class="e-press" style="width: {sz}px; height: {sz}px; border: none; border-radius: 10px; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; {st}">{inner}</button>'
                  f'<span style="position: absolute; left: 0; right: 0; top: {sz+10}px; text-align: center; font-size: 13px; font-weight: 700">{cap}</span></div>')
        if i < 5:
            slots += f'<svg aria-hidden="true" width="{gap}" height="{gap}" viewBox="0 0 24 24" style="flex-shrink: 0; margin: 0 -0px"><g {F}><path d="{ARROW}" fill="#C9B993"></path></g></svg>'
    tip = keytip([('← →', 'Phím mũi tên để chọn chỗ đặt.'), ('Enter', 'Phím Enter để đặt thẻ vào đó.'), ('Esc', 'Phím Escape để trả thẻ về.')], wrap=True, extra='flex: 1; min-width: 0')
    foot = f'<div style="display: flex; align-items: flex-end; gap: 16px; flex-shrink: 0">{tip}{btn("Kiểm tra", 220, 66, disabled=True, fs=20)}</div>'
    content = (f'<div role="group" aria-label="Bảng sắp xếp" style="flex: 1; display: flex; align-items: center; justify-content: center">{slots}</div>{foot}')
    # 6 ô 110 + 5 mũi tên 24 = 780, vừa vùng 781
    board('Web-Play-Arrange-1280x640', 1280, 640, 'Web · Bảng sắp xếp, đang nhấc thẻ bằng bàn phím · 1280×640', sframe(phead() + cols(lead, content, 403, 'Lời và kho thẻ', 'Bảng')))

# ---------- 5 · Trang chủ ----------
def home():
    # thứ tự mục như iOS (HomeScreen.swift) và spec: Hành trình, Thẻ, Huy hiệu, Từ vựng
    icon = gen_a.tab_icon
    gen_a.TABS = [gen_a.TABS[i] for i in (0, 1, 3, 2)]
    gen_a.tab_icon = lambda i, col=INK, s=30: icon((0, 1, 3, 2)[i], col, s)
    side = gen_a.sidebar('D', 0).replace('Cài đặt · Bố mẹ', 'Cài đặt')
    assert 'height: 48px; display: flex; align-items: center; gap: 10px' in side
    side = side.replace('height: 48px; display: flex; align-items: center; gap: 10px', f'height: {T("D")}px; flex-shrink: 0; display: flex; align-items: center; gap: 10px')
    side = side.replace('padding: 32px 20px 28px 24px', 'padding: 20px 20px 16px 24px')
    bars = ''.join(f'<span style="width: 26px; height: 8px; border-radius: 2px; background: {LA if i < 2 else LOM}"></span>' for i in range(5))
    cont = (f'<div class="e-lay" style="--d: 80ms; display: flex; align-items: center; gap: 22px; background: {GIAY}; border-radius: 12px; box-shadow: 0 8px 0 {VANG}, 0 10px 14px rgba(91, 59, 23, 0.22); padding: 14px 22px 14px 14px; flex-shrink: 0">'
            f'<div role="img" aria-label="Ảnh chủ đề" style="width: 195px; height: 140px; flex-shrink: 0">{art("art-egret", 195, 140, 8)}</div>'
            f'<div style="flex: 1; display: flex; flex-direction: column; gap: 3px"><span style="font-size: 13px; font-weight: 700; color: {DO}">Học tiếp</span><span style="{DISPLAY}; font-size: 28px; font-weight: 900; line-height: 1.05">Động vật quanh em</span>'
            f'<span style="font-size: 15px; font-weight: 600">Bài 2/5 · Con vật ăn gì?</span><span style="font-size: 13px; color: {SUB}">2/5 bài · khoảng 8 phút</span><div role="img" aria-label="Đã xong 2 trên 5 bài" style="display: flex; gap: 4px; margin-top: 6px">{bars}</div></div>'
            f'{btn("Học tiếp " + arrow_i(22), 220, 66, label="Học tiếp bài 2")}</div>')
    hills = (f'<svg aria-hidden="true" width="980" height="130" viewBox="0 0 980 130" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: 0; z-index: 0">'
             f'<g {F}><path d="M0 74 Q170 18 360 66 T720 56 T980 48 V140 H0 Z" fill="#CBD3A4"></path></g><g {F}><path d="M0 108 Q230 66 470 100 T980 92 V140 H0 Z" fill="#A9BC78"></path></g></svg>')
    j = f'<div style="position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 0 40px">{gen_a.journey("D", 3)}{gen_a.journey_b("D")}</div>'
    main = (f'<main style="position: relative; flex: 1; min-width: 0; box-sizing: border-box; padding: 20px 32px 16px 36px; display: flex; flex-direction: column; gap: 22px; overflow: hidden">{hills}{cont}{j}</main>')
    board('Web-Home-1280x720', 1280, 720, 'Web · Trang chủ · 1280×720', f'<div style="position: relative; z-index: 1; width: 1280px; height: 720px; display: flex">{side}{main}</div>')

# ---------- 6 · Cài đặt ----------
def radio(t, sub, on):
    sh = f'5px 6px 0 {VANG}, {S3}' if on else S3
    dot = f'<span aria-hidden="true" style="width: 26px; height: 26px; flex-shrink: 0; border-radius: 50%; background: {THAM}; box-shadow: inset 0 2px 4px rgba(91, 59, 23, 0.3); display: flex; align-items: center; justify-content: center">' + (f'<span style="width: 16px; height: 16px; border-radius: 50%; background: {DO}; box-shadow: 0 1px 2px rgba(91, 59, 23, 0.35)"></span>' if on else '') + '</span>'
    return (f'<button role="radio" aria-checked="{"true" if on else "false"}" class="e-press" style="min-height: 64px; border: none; border-radius: 10px; background: {GIAY}; box-shadow: {sh}; padding: 10px 14px; display: flex; align-items: center; gap: 14px; text-align: left; font-family: inherit; color: {INK}; cursor: pointer">{dot}'
            f'<span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 700">{t}</span><span style="font-size: 14px; color: {SUB}; line-height: 1.35">{sub}</span></span></button>')

def switch():
    return (f'<button role="switch" aria-checked="true" aria-label="Tự đọc" class="e-press" style="flex-shrink: 0; height: 48px; padding: 0; border: none; background: transparent; border-radius: 6px; display: flex; align-items: center; gap: 10px; cursor: pointer; font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 700; color: {INK}">'
            f'<span style="position: relative; width: 64px; height: 34px; border-radius: 6px; background: {CHAM}; box-shadow: inset 0 2px 5px rgba(30, 27, 24, 0.35)"><span style="position: absolute; right: 4px; top: 4px; width: 28px; height: 26px; border-radius: 3px; background: {GIAY}; box-shadow: 0 2px 2px rgba(30, 27, 24, 0.3)"></span></span>Bật</button>')

def h2(t):
    return f'<h2 style="margin: 0; {DISPLAY}; font-size: 24px; font-weight: 900">{t}</h2>'

def sheet_(inner, extra=''):
    return f'<section class="e-lay" style="background: #F7EFDD; border-radius: 10px; box-shadow: {S3}; padding: 20px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; {extra}">{inner}</section>'

def p_(t, col=INK, fs=15):
    return f'<p style="margin: 0; font-size: {fs}px; line-height: 1.45; color: {col}">{t}</p>'

def settings_parts():
    lang = (h2('Ngôn ngữ') + p_('Cho bài học của Minh. Đổi là áp dụng ngay.', SUB, 14)
            + '<div role="radiogroup" aria-label="Ngôn ngữ" style="display: flex; flex-direction: column; gap: 12px">'
            + radio('English', 'Chỉ chữ và giọng tiếng Anh', False) + radio('Tiếng Việt', 'Chữ và giọng tiếng Việt; từ mới vẫn có từ tiếng Anh', False) + radio('Cả hai', 'Tiếng Anh kèm tiếng Việt bên dưới, đọc cả hai giọng', True) + '</div>'
            + f'<div style="display: flex; align-items: center; gap: 16px; background: {GIAY}; border-radius: 10px; box-shadow: {S3}; padding: 12px 14px; margin-top: 4px"><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 700">Tự đọc</span><span style="font-size: 14px; color: {SUB}">Sang trang mới là app tự đọc.</span></div>{switch()}</div>'
            + p_('Bố mẹ đang dùng trình đọc màn hình cho bé? Hãy tắt mục này để hai giọng không chồng lên nhau.', SUB, 13))
    store = (h2('Tiến độ lưu trên trình duyệt này')
             + p_('Tên, sao và bài đã học của bé chỉ nằm trên trình duyệt này. Chúng tôi không nhận các dữ liệu đó.')
             + p_('Nếu bố mẹ xoá dữ liệu trình duyệt, mọi tiến độ sẽ mất. Không lấy lại được.')
             + p_('Trình duyệt khác hay máy khác sẽ không có tiến độ này. Cửa sổ ẩn danh không giữ lại được.')
             + p_('Một số trình duyệt, như Safari, có thể tự xoá nếu lâu bố mẹ không mở lại trang này.')
             + p_('Lần sau bố mẹ mở trang bằng đúng trình duyệt này nhé.', SUB, 14))
    foot = (f'<a href="#" class="e-press" style="min-height: 56px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; border-radius: 10px; background: {GIAY}; box-shadow: {S3}; text-decoration: none; color: {INK}; font-size: 16px; font-weight: 700">Nguồn hình{arrow_i(20, INK)}</a>'
            + btn('Xoá dữ liệu của bé trên trình duyệt này', '100%', 56, secondary_=True, color=DO, fs=17)
            + p_('Phiên bản bài học: 2026.12.21', SUB, 13))
    return lang, store, foot

def shead():
    return header('D', 'Cài đặt', back_label='Về trang chủ')

def settings_wide():
    lang, store, foot = settings_parts()
    body = (f'<main style="flex: 1; min-height: 0; display: flex; justify-content: center; align-items: flex-start; gap: 24px">'
            f'{sheet_(lang, "width: 596px")}{sheet_(store + foot, "width: 596px; --d: 80ms")}</main>')
    return sframe(shead() + body, 1280, 720, 12)

def settings_phone():
    lang, store, foot = settings_parts()
    body = shead() + sheet_(lang, 'padding: 16px') + sheet_(store + foot, 'padding: 16px; --d: 80ms')
    return sframe(body, 390, 1500, 14, '18px 20px 22px')

def dialog(under, w, h, title, body_text, keep, go, danger):
    d = (f'<div style="position: absolute; left: 0; top: 0; width: {w}px; height: {h}px; z-index: 5; background: rgba(240, 230, 207, 0.9); display: flex; align-items: center; justify-content: center">'
         f'<div role="alertdialog" aria-modal="true" aria-label="{title}" class="e-rise" style="width: {min(520, w-40)}px; box-sizing: border-box; background: {GIAY}; border-radius: 10px; box-shadow: 0 8px 16px rgba(91, 59, 23, 0.32); padding: 26px 24px 18px; display: flex; flex-direction: column; gap: 16px">'
         f'<span style="{DISPLAY}; font-size: 28px; font-weight: 900; line-height: 1.1">{title}</span>{p_(body_text, INK, 16)}'
         f'<div style="display: flex; flex-direction: column; gap: 6px; margin-top: 6px">{btn(keep, "100%", 66, focus=True, fs=21)}{btn(go, "100%", 56, secondary_=True, color=DO if danger else INK, fs=19)}</div></div></div>')
    return under + d

def settings():
    board('Web-Settings-1280x720', 1280, 720, 'Web · Cài đặt · 1280×720', settings_wide())
    board('Web-Settings-390x1500', 390, 1500, 'Web · Cài đặt · điện thoại 390, cả trang cuộn', settings_phone())
    board('Web-Delete-Step1-1280x720', 1280, 720, 'Web · Xoá dữ liệu bước 1 · 1280×720', dialog(settings_wide(), 1280, 720, 'Xoá dữ liệu của bé?',
          'Việc này xoá tên, bài đã học, sao, điểm và chuỗi ngày của Minh. Thẻ, huy hiệu, từ đã nhớ, cài đặt và bài đang học dở cũng mất. Không có bản sao nào khác. Không lấy lại được.', 'Giữ hồ sơ', 'Tiếp tục', False))
    lang, store, foot = settings_parts()
    under = sframe(shead() + sheet_(lang, 'padding: 16px'), 390, 844, 14, '18px 20px 22px')
    board('Web-Delete-Step2-390x844', 390, 844, 'Web · Xoá dữ liệu bước 2 · 390×844', dialog(under, 390, 844, 'Kiểm tra lần cuối',
          'Xoá hẳn hồ sơ "Minh"? Sẽ không có cách nào lấy lại.', 'Giữ hồ sơ', 'Xoá hẳn', True))

# ---------- cổng phụ huynh trước khi xoá (gate.*, ParentGateScreen.swift, canvas Account-Gate) ----------
def gate():
    back_ = (f'<button aria-label="Quay lại" class="e-press" style="width: 48px; height: 48px; flex-shrink: 0; border: none; padding: 0; border-radius: 3px; background: {GIAY}; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.28); cursor: pointer; display: flex; align-items: center; justify-content: center">'
             f'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{ARROW}" transform="matrix(-1 0 0 1 24 0)" fill="{INK}"></path></svg></button>')
    head = (f'<header class="e-lay" style="display: flex; align-items: center; gap: 14px">{back_}<div style="display: flex; flex-direction: column; gap: 2px">'
            f'<h1 style="margin: 0; {DISPLAY}; font-size: 26px; font-weight: 900">Dành cho bố mẹ</h1><span style="font-size: 14px; font-weight: 600; color: {SUB}">Để xoá dữ liệu của bé.</span></div></header>')
    lock = (f'<div class="e-lay" style="--d: 60ms; display: flex; align-items: center; gap: 16px"><svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">'
            f'<path d="M18 26v-8a10 10 0 0 1 20 0v8" fill="none" stroke="{VANG_D}" stroke-width="6" stroke-linecap="round"></path><g {F}><rect x="10" y="24" width="36" height="28" rx="5" fill="{VANG}"></rect></g><circle cx="28" cy="36" r="4" fill="{INK}"></circle><rect x="26" y="37" width="4" height="8" rx="2" fill="{INK}"></rect></svg>'
            f'<span style="font-size: 15px; color: {SUB}">Nhờ bố mẹ giúp em nhé.</span></div>')
    form = (f'<form class="e-lay" style="--d: 120ms; display: flex; flex-direction: column; gap: 12px"><span style="{DISPLAY}; font-size: 18px; font-weight: 700">Nhập kết quả để tiếp tục.</span>'
            f'<span aria-label="13 nhân 7 bằng mấy?" role="text" style="{DISPLAY}; font-size: 34px; font-weight: 900">13 × 7 = ?</span>'
            f'<input aria-label="Kết quả" type="text" inputmode="numeric" autocomplete="off" placeholder="?" class="kf" style="height: 56px; box-sizing: border-box; border: none; border-radius: 10px !important; background: {THAM}; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.28); padding: 0 16px; font-family: inherit; font-size: 20px; font-weight: 700; color: {INK}">'
            f'<div style="padding-top: 6px">{btn("Xác nhận", "100%", 66, disabled=True, fs=21)}</div></form>')
    sheet = f'<main style="width: 600px; box-sizing: border-box; align-self: center; margin: auto 0; padding: 32px 28px; background: {GIAY}; border-radius: 10px; box-shadow: {S3}; display: flex; flex-direction: column; gap: 20px">{head}{lock}{form}</main>'
    board('Web-Gate-1280x640', 1280, 640, 'Web · Cổng phụ huynh trước khi xoá · 1280×640', sframe(sheet))

# ---------- 7 · tờ mẫu trạng thái ----------
def states():
    def cap(t):
        return f'<span style="font-size: 13px; font-weight: 600; color: {SUB}; text-align: center">{t}</span>'
    def cell(inner, t, w=None):
        ws = f'width: {w}px; ' if w else ''
        return f'<div style="{ws}display: flex; flex-direction: column; align-items: center; gap: 14px">{inner}{cap(t)}</div>'
    def tile(extra='', label='Dog', p='pic-dog', attrs=''):
        return (f'<button {attrs} style="width: 112px; height: 128px; border: none; border-radius: 10px; background: {GIAY}; box-shadow: {S3}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-family: inherit; font-size: 15px; font-weight: 700; color: {INK}; {extra}">{use(p, 80)}{label}</button>')
    def row(title, cells):
        return (f'<section aria-label="{title}" style="display: flex; flex-direction: column; gap: 14px">{h2(title)}<div style="display: flex; align-items: flex-end; gap: 28px">{cells}</div></section>')

    hover = row('Rê chuột', cell(btn('Kiểm tra', 190, 66), 'nút thường') + cell(btn('Kiểm tra', 190, 66, extra=f'translate: 0 -2px; box-shadow: 0 9px 0 {DO_D}, 0 12px 9px rgba(91, 59, 23, 0.28) !important;'), 'rê chuột')
                + cell(tile(), 'ô thường') + cell(tile('translate: 0 -2px; box-shadow: 0 7px 10px rgba(91, 59, 23, 0.24);'), 'rê chuột') + cell(btn('Kiểm tra', 190, 66, disabled=True, fs=19), 'tắt: không đổi'))

    def swatch(bg, t, child=None):
        ch = child or f'<button style="width: 96px; height: 56px; border: none; border-radius: 10px; background: {GIAY}; box-shadow: {RING_SH}; {DISPLAY}; font-size: 19px; font-weight: 700">Tiếp</button>'
        return cell(f'<div style="width: 136px; height: 100px; border-radius: 6px; {bg}; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative">{ch}</div>', t)
    photo = f'<div style="position: absolute; inset: 0">{art("art-dolphin", 136, 100)}</div><button style="position: relative; width: 96px; height: 56px; border: none; border-radius: 10px; background: #5E7686; color: {GIAY}; box-shadow: {RING_SH}; {DISPLAY}; font-size: 19px; font-weight: 700">Ảnh</button>'
    red = f'<button style="width: 96px; height: 56px; border: none; border-radius: 10px; background: {DO}; color: {GIAY}; box-shadow: {RING_SH}; {DISPLAY}; font-size: 19px; font-weight: 700">Tiếp</button>'
    sel = tile(f'box-shadow: {RING}, 12px 13px 0 {VANG};', 'Dog', attrs='aria-pressed="true"')
    focus = row('Vòng focus bàn phím', swatch(f'background: {DIEP}; box-shadow: {S3}', 'giấy điệp 9,36') + swatch(f'background: {GIAY}; box-shadow: {S3}', 'giấy sáng 10,77') + swatch(f'background: {CHAM}', 'nền chàm 8,39')
                + swatch('background: #D5DEE6', 'trên ảnh ≥ 3,28', photo) + swatch(f'background: {DIEP}; box-shadow: {S3}', 'nút đỏ son', red) + cell(sel, 'đang chọn + focus'))

    lifted = tile(f'box-shadow: {DRAG_SH}; rotate: -3deg; scale: 1.06;')
    hole = f'<div style="width: 112px; height: 128px; border-radius: 10px; {SUNKEN}"></div>'
    slot_ok = f'<div style="width: 110px; height: 110px; border-radius: 10px; background: #F0C873; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.25)"></div>'
    slot_over = f'<div style="width: 110px; height: 110px; border-radius: 10px; background: #F0C873; box-shadow: {RING_SH}; translate: 0 -10px"></div>'
    bask = gen_c.basket_svg('walk', 80)
    drag = row('Nhấc thẻ, chỗ thả', cell(lifted, 'đang nhấc') + cell(hole, 'chỗ cũ khi kéo') + cell(slot_ok, 'ô nhận được') + cell(slot_over, 'ô đang chọn')
               + cell(gen_c.basket_svg('walk', 80, lit=True), 'giỏ nhận được') + cell(f'<div style="border-radius: 10px; box-shadow: {RING_SH}; translate: 0 -10px">{bask}</div>', 'giỏ đang chọn'))

    def mini(inner, t, w):
        return cell(f'<div style="width: {w}px; height: 280px; box-sizing: border-box; border-radius: 10px; background: #F7EFDD; box-shadow: {S3}; padding: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; overflow: hidden">{inner}</div>', t)
    blk = lambda w, h: f'<span aria-hidden="true" style="display: block; width: {w}px; height: {h}px; border-radius: 6px; background: {LOM}; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.2)"></span>'
    loading = (f'<div role="status" style="display: flex; flex-direction: column; align-items: center; gap: 12px">{mascot(72, "m-think", True)}{blk(190, 84)}{blk(150, 16)}{blk(120, 40)}<span style="font-size: 15px; font-weight: 700">Đang mở bài cho em…</span></div>')
    broken = (f'<button style="position: relative; width: 190px; border: none; border-radius: 10px; background: {GIAY}; box-shadow: {S3}; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 8px; font-family: inherit; color: {INK}">'
              f'<span style="position: relative; width: 170px; height: 130px; border-radius: 6px; background: {LOM}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px">'
              f'<span aria-hidden="true" style="position: absolute; right: 0; top: 0; width: 22px; height: 22px; background: {LOM_D}; clip-path: polygon(0 0, 0 100%, 100% 100%)"></span><span aria-hidden="true" style="position: absolute; right: 0; top: 0; width: 22px; height: 22px; background: #F7EFDD; clip-path: polygon(0 0, 100% 0, 100% 100%)"></span>'
              f'<svg width="56" height="30" viewBox="0 0 56 30" aria-hidden="true"><g {F}><path d="M0 28 Q16 0 32 20 Q42 8 56 28 Z" fill="#C9B993"></path></g></svg><span style="font-size: 13px; font-weight: 600; color: {SUB}">Hình chưa hiện được</span></span>'
              f'<span style="font-size: 16px; font-weight: 700">Parakeet</span></button>')
    offline = (f'<div role="status" class="e-slide" style="align-self: stretch; background: {GIAY}; border-radius: 6px; box-shadow: {S3}; padding: 10px 12px; font-size: 14px; font-weight: 700">Bây giờ chưa có mạng</div>'
               + p_('Mẩu giấy dưới header khi bài đã tải; không chặn bài.', SUB, 13))
    fail = (mascot(72, 'm-think') + f'<span style="{DISPLAY}; font-size: 22px; font-weight: 900">Chưa mở được bài học</span>{p_("Nhờ bố mẹ giúp em nhé.", SUB)}{btn("Thử lại", 190, 58, fs=20)}'
            + f'<button style="min-height: 48px; border: none; background: transparent; color: {DO}; font-family: inherit; font-size: 15px; font-weight: 700; text-decoration: underline">Về hành trình</button>')
    lost = (mascot(72, 'm-think') + f'<span style="{DISPLAY}; font-size: 22px; font-weight: 900">Không tìm thấy bài này</span>{p_("Mình chọn bài khác nhé.", SUB)}{btn("Về hành trình", 200, 58, fs=20)}')
    misc = row('Đang tải, ảnh lỗi, mạng, không tìm thấy', mini(loading, 'đang tải (sau 300 ms)', 214) + mini(broken, 'ảnh lỗi ở một lựa chọn', 214) + mini(offline, 'mất mạng giữa bài', 214) + mini(fail, 'không tải được', 214) + mini(lost, 'không tìm thấy', 214))
    body = f'<main style="position: relative; z-index: 1; width: 1280px; box-sizing: border-box; padding: 24px 40px; display: flex; flex-direction: column; gap: 24px">{hover}{focus}{drag}{misc}</main>'
    board('Web-States-1280x1100', 1280, 1100, 'Web · Trạng thái mới: rê chuột, focus, nhấc thẻ, tải, lỗi', body)

for n in START:
    start_wide(n); start_phone(n)
learn(); quiz_choice('D'); quiz_choice('E'); quiz_text()
play_sort(); play_zoom(); play_one(); play_arrange()
home(); settings(); gate(); states()

# canvas.json riêng của web: để phiên chính ghép vào project/canvas.json khi publish
boards = {}; x = y = rowh = 0
for n, w, h, title in BOARDS:
    if x and x + w > 5200:
        x = 0; y += rowh + 160; rowh = 0
    boards[n] = {'x': x, 'y': y, 'w': w, 'h': h, 'title': title, 'radius': 24, 'is_interactive': True}
    x += w + 100; rowh = max(rowh, h)
json.dump({'boards': boards, 'order': [b[0] for b in BOARDS]}, open(os.path.join(HERE, 'canvas.json'), 'w'), ensure_ascii=False, indent=2)
print(len(BOARDS), 'artboard')
