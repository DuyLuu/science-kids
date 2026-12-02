# SK-101 · Format bài Scientist: Đọc (read_passage), Thí nghiệm (home_experiment), Câu hỏi mở (open_response).
# Mỗi màn 3 board: iPhone 390 × 844 (Scientist-*.dc.html), iPad dọc 820 × 1180 và ngang 1180 × 820 (Scientist-*-iPad-*.dc.html).
# Tên file không bắt đầu bằng "iPad-" để canvas_update.py (SK-112) không xoá. Chạy: python3 gen_s101.py (ghi file + canvas.json).
import json, os, hashlib, itertools
import common, sys
from common import *
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'icons'))
import make_materials  # thư viện icon đồ dùng (design/icons/materials, SK-101 lượt 2)

# khung iPhone ('S') cho write_board
_dims = common.dims
common.dims = lambda o: (390, 844) if o == 'S' else _dims(o)

R_S = 8          # bo góc thẻ Scientist (6–8)
TOUCH = 48       # vùng chạm Scientist
CHAM_L = '#DCE2EA'  # nền ảnh trời nhạt (đã dùng ở Scientist-Learn)
LABELS = ('Khởi động', 'Đọc', 'Chơi', 'Thí nghiệm', 'Quiz')
LESSON = 'Vì sao có mùa? Trục Trái Đất nghiêng'  # tên VI thật của bài (pm 02/12 (e): giữ như danh mục, header xuống dòng)
LESSON_SUB = 'Hệ Mặt Trời và trọng lực · Bài 4/8'

def ph(o): return o == 'S'

# ---------- chữ ----------

def en_vi(en, vi, vi_on, fs=17, vfs=14, fw=700, lh=1.35, gap=3, extra=''):
    v = f'<span style="font-size: {vfs}px; line-height: 1.42; color: #4E4336">{vi}</span>' if vi_on else ''
    return (f'<div style="display: flex; flex-direction: column; gap: {gap}px; min-width: 0; {extra}">'
            f'<span style="font-size: {fs}px; font-weight: {fw}; line-height: {lh}">{en}</span>{v}</div>')

def eyebrow(text, color=CHAM):
    return f'<span style="font-family: \'Phudu\', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: {color}">{text}</span>'

# ---------- thành phần Scientist ----------

def back_s(label='Về danh sách bài'):
    return (f'<a href="#" class="e-press" aria-label="{label}" style="width: 48px; height: 48px; flex-shrink: 0; display: block; line-height: 0">'
            f'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g {F}><circle cx="24" cy="23" r="21" fill="#FBF6EA"></circle></g>'
            f'<path d="M27 15l-8 8 8 8" fill="none" stroke="#1E1B18" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>')

def vi_btn(on):
    st = f'background: {VANG}' if on else f'background: {GIAY}'
    return (f'<button aria-pressed="{"true" if on else "false"}" aria-label="Phụ đề tiếng Việt" class="e-press" style="width: 48px; height: 48px; flex-shrink: 0; border: none; background: transparent; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">'
            f'<span style="width: 42px; height: 42px; margin-top: -2px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: \'Phudu\', sans-serif; font-size: 16px; font-weight: 900; letter-spacing: 0.5px; color: #1E1B18; {st}; box-shadow: 0 2.5px 3px rgba(91, 59, 23, 0.32)">VI</span></button>')

def spk(label='Nghe đoạn này', active=False, size=48):
    return speaker(size, CHAM, GIAY, label, active)

def steps_compact(cur, labels=LABELS):
    n = len(labels); w = n * 30
    rects = ''; ticks = ''
    for i in range(n):
        x = 4 + i * 30
        col = LA if i < cur else (VANG if i == cur else LOM)
        rects += f'<rect x="{x}" y="2" width="22" height="22" rx="2" fill="{col}"></rect>'
        if i < cur:
            ticks += f'<path d="M{x+6} 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'
    return (f'<div class="e-lay" style="--d: 40ms; display: flex; align-items: center; gap: 10px; flex-shrink: 0">'
            f'<svg width="{w}" height="28" viewBox="0 0 {w} 28" role="img" aria-label="Bước {cur+1} trên {n}: {labels[cur]}"><g {F}>{rects}</g>{ticks}</svg>'
            f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">bước {cur+1}/{n} · {labels[cur]}</span></div>')

def steps_labelled(cur, labels=LABELS, cw=76):
    n = len(labels); w = n * cw
    rects = ''; ticks = ''; texts = ''
    for i in range(n):
        cx = i * cw + cw / 2
        col = LA if i < cur else (VANG if i == cur else LOM)
        rects += f'<rect x="{cx-11}" y="2" width="22" height="22" rx="2" fill="{col}"></rect>'
        if i < cur:
            ticks += f'<path d="M{cx-5} 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'
        texts += f'<text x="{cx}" y="40" font-weight="{700 if i == cur else 600}" fill="{INK if i == cur else SUB}">{labels[i]}</text>'
    return (f'<svg width="{w}" height="44" viewBox="0 0 {w} 44" role="img" aria-label="Bước {cur+1} trên {n}: {labels[cur]}" style="display: block; flex-shrink: 0">'
            f'<g {F}>{rects}</g>{ticks}<g font-family="\'Be Vietnam Pro\', sans-serif" font-size="12" text-anchor="middle">{texts}</g></svg>')

def quiz_counter(o):
    """6 câu đã làm (giấy lõm sẫm) + câu mở (tròn vàng hoè). Không báo đúng sai ở bộ đếm."""
    sq = ''.join(f'<rect x="{4+i*26}" y="4" width="18" height="18" rx="2" fill="#C9B993"></rect>' for i in range(6))
    w = 6 * 26 + 30
    svg = f'<svg width="{w}" height="26" viewBox="0 0 {w} 26" role="img" aria-label="Câu mở, sau 6 câu Quiz"><g {F}>{sq}<circle cx="{6*26+13}" cy="13" r="11" fill="{VANG}"></circle></g></svg>'
    lab = '<span style="font-size: 13px; font-weight: 600; color: #4E4336">Quiz · câu mở</span>'
    if ph(o):
        return f'<div class="e-lay" style="--d: 40ms; display: flex; align-items: center; gap: 10px; flex-shrink: 0">{svg}{lab}</div>'
    return f'<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0">{svg}{lab}</div>'

def head(o, vi_on, cur=1, title=LESSON, sub=LESSON_SUB, extra_right='', counter=''):
    if ph(o):
        h = (f'<header class="e-lay" style="--d: 0ms; display: flex; align-items: center; gap: 12px; min-height: 48px; flex-shrink: 0">{back_s()}'
             f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900; line-height: 1.05; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden">{title}</span>'
             f'<span style="font-size: 13px; font-weight: 600; color: #4E4336; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>{vi_btn(vi_on)}</header>')
        return h + (counter if counter else steps_compact(cur))
    right = counter if counter else steps_labelled(cur)
    return (f'<header class="e-lay" style="--d: 0ms; display: flex; align-items: center; gap: 20px; min-height: 64px; flex-shrink: 0">{back_s()}'
            f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Phudu\', sans-serif; font-size: 22px; font-weight: 900; line-height: 1.1">{title}</span>'
            f'<span style="font-size: 13px; font-weight: 600; color: #4E4336; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>{right}{vi_btn(vi_on)}</header>')

def folder(label, inner, tab_w=170, pad='10px 16px 14px 16px', extra='', d=0, cls='e-lay', aria='', flex=False):
    """Thẻ sổ hồ sơ có tab (dấu riêng của Scientist). Bóng bằng drop-shadow vì có clip-path."""
    clip = (f'polygon(0 3px, 3px 0, {tab_w-16}px 0, {tab_w}px 26px, calc(100% - 6px) 26px, 100% 32px, '
            f'100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px))')
    fl = 'flex: 1; min-height: 0; display: flex; flex-direction: column; ' if flex else ''
    lab = f' role="group" aria-label="{aria}"' if aria else ''
    return (f'<div class="{cls}"{lab} style="--d: {d}ms; {fl}filter: drop-shadow(0 3px 3px rgba(91, 59, 23, 0.28)); flex-shrink: 0; {extra}">'
            f'<div style="{fl}background: #FBF6EA; clip-path: {clip}; padding: 0; height: {"100%" if flex else "auto"}; box-sizing: border-box">'
            f'<div style="height: 26px; padding-left: 14px; display: flex; align-items: center">{eyebrow(label)}</div>'
            f'<div style="{fl}padding: {pad}; display: flex; flex-direction: column; gap: 10px">{inner}</div></div></div>')

def sprimary(text, w='100%', h=60, disabled=False, label='', arrow=True, d=0, href='#', cls='e-lay e-press', fs=21):
    top, under = (LOM, LOM_D) if disabled else (DO, DO_D)
    color = SUB if disabled else GIAY
    face = h - 14
    w_css = f'{w}px' if isinstance(w, int) else w
    ar = f'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="{ARROW}" fill="{color}"></path></svg>' if arrow and not disabled else ''
    lab = f' aria-label="{label}"' if label else ''
    tag_ = 'div' if disabled else 'a'
    hr = ' aria-disabled="true"' if disabled else f' href="{href}"'
    return (f'<{tag_}{hr}{lab} class="{cls}" style="--d: {d}ms; position: relative; display: block; width: {w_css}; height: {h}px; flex-shrink: 0; text-decoration: none; color: {color}; font-family: \'Phudu\', sans-serif; font-size: {fs if not disabled else 16}px; font-weight: {800 if not disabled else 700}; letter-spacing: 0.3px">'
            f'<svg width="100%" height="100%" viewBox="0 0 350 {h}" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; left: 0; top: 0"><g {F}><rect x="3" y="10" width="344" height="{face}" rx="8" fill="{under}"></rect></g><g {F}><rect x="3" y="3" width="344" height="{face}" rx="8" fill="{top}"></rect></g></svg>'
            f'<span style="position: relative; display: flex; align-items: center; justify-content: center; gap: 10px; height: {face+6}px; padding: 0 10px; text-align: center; line-height: 1.1">{text}{ar}</span></{tag_}>')

def ssecondary(text, w=None, h=48, label='', d=0):
    w_css = f'width: {w}px; ' if w else ''
    lab = f' aria-label="{label}"' if label else ''
    return (f'<button{lab} class="e-lay e-press" style="--d: {d}ms; {w_css}height: {h}px; flex-shrink: 0; box-sizing: border-box; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 0 12px; border-radius: 6px; background: #FBF6EA; {PAPER_SH}; font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 700; color: #1E1B18">{text}</button>')

def later_btn(o, d=0):
    """Làm sau: bỏ qua thí nghiệm, không mất sao (luôn cạnh nút chính)."""
    icon = ('<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><g fill="#4E4336"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2.6a6.4 6.4 0 1 1 0 12.8 6.4 6.4 0 0 1 0-12.8z"></path>'
            '<path d="M11 7h2.4v4.6l3 1.8-1.2 2-4.2-2.6z"></path></g></svg>')
    w = 128 if ph(o) else 180
    return ssecondary(icon + '<span style="white-space: nowrap">Làm sau</span>', w, 56 if not ph(o) else 60, label='Làm sau. Bỏ qua thí nghiệm, không mất sao', d=d)

def prev_btn(label='Đoạn trước'):
    return (f'<button aria-label="{label}" class="e-press" style="width: 48px; height: 48px; flex-shrink: 0; padding: 0; border: none; background: transparent; cursor: pointer; line-height: 0">'
            f'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g {F}><circle cx="24" cy="23" r="21" fill="#FBF6EA"></circle></g><path d="M27 15l-8 8 8 8" fill="none" stroke="#1E1B18" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>')

def segs(n, cur, think_after=None, think_cur=False, label='', bw=28):
    """Chỉ báo đoạn: thanh 28 × 8; đoạn đã đọc giấy lõm sẫm, đoạn hiện tại vàng hoè, còn lại lõm. Ô thoi = Dừng lại nghĩ."""
    out = ''
    for i in range(n):
        cur_i = (i == cur and not think_cur)
        col = VANG if cur_i else (LOM_D if i < cur or (think_cur and i <= cur) else LOM)
        sh = 'box-shadow: 0 1px 2px rgba(91, 59, 23, 0.3)' if cur_i else ('box-shadow: inset 0 1px 2px rgba(91, 59, 23, 0.25)' if col == LOM else '')
        out += f'<span style="width: {bw}px; height: 8px; flex-shrink: 0; border-radius: 2px; background: {col}; {sh}"></span>'
        if think_after is not None and i == think_after:
            tc = VANG if think_cur else (LOM_D if cur > think_after else LOM)
            out += f'<span style="width: 10px; height: 10px; background: {tc}; transform: rotate(45deg); border-radius: 1px; box-shadow: 0 1px 2px rgba(91, 59, 23, 0.25)"></span>'
    lab = label or (f'Dừng lại nghĩ, sau đoạn {cur+1}' if think_cur else f'Đoạn {cur+1} trên {n}')
    txt = 'Dừng lại nghĩ' if think_cur else f'Đoạn {cur+1}/{n}'
    return (f'<div role="img" aria-label="{lab}" style="display: flex; flex-direction: column; gap: 5px; min-width: 0">'
            f'<div style="display: flex; align-items: center; gap: 5px">{out}</div><span style="font-size: 13px; font-weight: 600; color: #4E4336">{txt}</span></div>')

def vocab(word, sel=False):
    bg = VANG if sel else LOM
    exp = 'true' if sel else 'false'
    return (f'<button class="e-press" aria-expanded="{exp}" aria-label="{word}, từ vựng. Chạm để xem nghĩa" style="display: inline; margin: 0; padding: 0 4px; border: none; border-radius: 3px; '
            f'background: {bg}; font: inherit; font-weight: 700; color: #1E1B18; cursor: pointer; box-shadow: {"0 2px 2px rgba(91, 59, 23, 0.3)" if sel else "none"}">{word}</button>')

def mark_words(text, sel=None):
    import re
    return re.sub(r'\[([^\]]+)\]', lambda m: vocab(m.group(1), m.group(1) == sel), text)

def checkbox(on, size=32):
    if on:
        return (f'<span aria-hidden="true" style="position: relative; width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 4px; {SUNKEN}">'
                f'<svg class="e-stamp" width="{size}" height="{size}" viewBox="0 0 24 24" style="position: absolute; left: 0; top: -2px; border-radius: 4px; background: {DO}; transform: rotate(-8deg); box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3)"><path d="{CHECK}" transform="translate(3.6 3.6) scale(0.7)" fill="#FBF6EA"></path></svg></span>')
    return f'<span aria-hidden="true" style="width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 4px; {SUNKEN}"></span>'

def picked_style(on):
    return f'background: #FBF6EA; box-shadow: 4px 5px 0 {VANG}, 0 2px 3px rgba(91, 59, 23, 0.28);' if on else f'background: #FBF6EA; {PAPER_SH};'

# ---------- hình giấy cắt (3–6 lớp mỗi vật, bóng paperE) ----------

def earth(cx, cy, r, tilt=23, night='left', axis=True):
    side = f'M{cx} {cy-r} A{r} {r} 0 0 0 {cx} {cy+r} Z' if night == 'left' else f'M{cx} {cy-r} A{r} {r} 0 0 1 {cx} {cy+r} Z'
    ax = (f'<g transform="rotate({tilt} {cx} {cy})"><rect x="{cx-1.6}" y="{cy-r-12}" width="3.2" height="{2*r+24}" rx="1.6" fill="#1E1B18"></rect>'
          f'<circle cx="{cx}" cy="{cy-r-12}" r="3.2" fill="#FBF6EA"></circle></g>') if axis else ''
    return (f'<g {F}><circle cx="{cx}" cy="{cy}" r="{r}" fill="#4F6E8E"></circle></g>'
            f'<g transform="rotate({tilt} {cx} {cy})"><path d="M{cx-r*0.55} {cy-r*0.45} q{r*0.4} -{r*0.3} {r*0.7} 0 q-{r*0.1} {r*0.35} -{r*0.45} {r*0.3} z M{cx+r*0.05} {cy+r*0.1} q{r*0.45} -{r*0.1} {r*0.6} {r*0.3} q-{r*0.3} {r*0.4} -{r*0.55} {r*0.2} z" fill="#7FA84E"></path></g>'
            f'<path d="{side}" fill="#24395A" opacity="0.55"></path>{ax}')

def art_seasons(w, h, vi_on=False):
    """Sơ đồ: Mặt Trời giữa, quỹ đạo giấy lõm, Trái Đất trục nghiêng ở tháng 6 (trái) và tháng 12 (phải)."""
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="display: block">'
           f'<ellipse cx="160" cy="92" rx="132" ry="50" fill="#C5CFDB"></ellipse><ellipse cx="160" cy="92" rx="124" ry="43" fill="{CHAM_L}"></ellipse>'
           f'<g {F}><circle cx="160" cy="88" r="30" fill="{VANG}"></circle></g><g {F}><circle cx="160" cy="88" r="19" fill="{VANG_L}"></circle></g>'
           f'{earth(38, 94, 22, 23, "left")}{earth(282, 94, 22, 23, "right")}</svg>')
    lj = 'June · tháng 6' if vi_on else 'June'
    ld = 'December · tháng 12' if vi_on else 'December'
    return (f'<div role="img" aria-label="Sơ đồ: Trái Đất quay quanh Mặt Trời, trục luôn nghiêng cùng một phía. Tháng 6 nửa bắc ngả về Mặt Trời, tháng 12 nửa bắc ngả ra xa" '
            f'style="position: relative; width: {w}; height: {h}; background: {CHAM_L}; border-radius: 6px; overflow: hidden">{svg}'
            f'<span style="position: absolute; left: 10px; bottom: 10px">{tag(lj, bg=INK, fs=13)}</span>'
            f'<span style="position: absolute; right: 10px; bottom: 10px">{tag(ld, bg=INK, fs=13, rot=2)}</span></div>')

def art_equator(w, h):
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 320 170" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="display: block">'
           f'<defs><clipPath id="eqc"><circle cx="130" cy="86" r="62"></circle></clipPath></defs>'
           f'<g {F}><circle cx="330" cy="86" r="58" fill="{VANG}"></circle></g><g {F}><circle cx="330" cy="86" r="40" fill="{VANG_L}"></circle></g>'
           f'<g {F} fill="{VANG_L}"><path d="M264 80 L214 72 L214 88 Z"></path><path d="M264 100 L214 112 L214 98 Z" opacity="0.9"></path><path d="M262 62 L218 44 L214 58 Z" opacity="0.8"></path><path d="M262 112 L214 130 L218 116 Z" opacity="0.8"></path></g>'
           f'<g {F}><circle cx="130" cy="86" r="62" fill="#4F6E8E"></circle></g>'
           f'<path d="M84 50 q30 -22 56 -6 q-8 22 -38 20 z M120 96 q40 -8 52 18 q-26 26 -50 6 z M74 104 q12 -6 20 6 q-8 12 -20 4 z" fill="#7FA84E"></path>'
           f'<g clip-path="url(#eqc)"><rect x="60" y="72" width="150" height="28" fill="{VANG_L}" opacity="0.75"></rect></g>'
           f'<path d="M130 24 A62 62 0 0 0 130 148 Z" fill="#24395A" opacity="0.5"></path></svg>')
    return (f'<div role="img" aria-label="Sơ đồ: dải quanh xích đạo nhận nắng gần như thẳng quanh năm" style="position: relative; width: {w}; height: {h}; background: {CHAM_L}; border-radius: 6px; overflow: hidden">{svg}'
            f'<span style="position: absolute; left: 10px; bottom: 10px">{tag("Equator · xích đạo", bg=INK, fs=13)}</span></div>')

def art_upright(w, h):
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="display: block">'
           f'<g {F}><circle cx="70" cy="75" r="40" fill="{VANG}"></circle></g><g {F}><circle cx="70" cy="75" r="26" fill="{VANG_L}"></circle></g>'
           f'{earth(230, 75, 34, 0, "right")}'
           f'<g {F}><rect x="270" y="20" width="34" height="34" rx="4" fill="{DO}" transform="rotate(8 287 37)"></rect></g>'
           f'<text x="287" y="46" text-anchor="middle" font-family="Phudu, sans-serif" font-size="26" font-weight="900" fill="#FBF6EA" transform="rotate(8 287 37)">?</text></svg>')
    return (f'<div role="img" aria-label="Hình: Trái Đất có trục thẳng đứng, không nghiêng, cạnh Mặt Trời" style="position: relative; width: {w}; height: {h}; background: {CHAM_L}; border-radius: 6px; overflow: hidden">{svg}</div>')

def grid_paper(x, y, w, h, skew=0):
    rows = ''
    for i in range(1, int(w // 12)):
        rows += f'<rect x="{x + i*12}" y="{y}" width="0.9" height="{h}" fill="#D9CBA8"></rect>'
    for j in range(1, int(h // 12)):
        rows += f'<rect x="{x}" y="{y + j*12}" width="{w}" height="0.9" fill="#D9CBA8"></rect>'
    return f'<g {F}><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="#FBF6EA"></rect></g>{rows}'

def art_torch(w, h, slant=False, alt=''):
    """Bước thí nghiệm: tay người lớn cầm đèn pin chiếu xuống giấy kẻ ô; thẳng hoặc nghiêng."""
    if slant:
        torch = 'translate(110 18) rotate(38 30 60)'
        cone = '<path d="M126 92 L172 158 L262 146 L158 78 Z" fill="#F0C873" opacity="0.35"></path>'
        patch = '<ellipse cx="214" cy="150" rx="56" ry="14" fill="#F3DE9E"></ellipse>'
    else:
        torch = 'translate(130 6)'
        cone = '<path d="M146 84 L118 146 L202 146 L174 84 Z" fill="#F0C873" opacity="0.4"></path>'
        patch = '<ellipse cx="160" cy="148" rx="38" ry="11" fill="#F6CF6A"></ellipse>'
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="display: block">'
           f'<rect x="0" y="0" width="320" height="140" fill="#E6D9BC"></rect>'
           f'<g {F}><rect x="0" y="132" width="320" height="68" fill="#B98A5A"></rect></g><rect x="0" y="182" width="320" height="18" fill="#9A7048"></rect>'
           f'{grid_paper(70, 134, 190, 30)}'
           f'{cone}{patch}'
           f'<g transform="{torch}">'
           f'<g {F}><rect x="16" y="0" width="28" height="62" rx="6" fill="{CHAM}"></rect></g>'
           f'<g {F}><path d="M10 60 H50 L46 78 H14 Z" fill="{CHAM_D}"></path></g>'
           f'<rect x="16" y="74" width="28" height="5" rx="2" fill="{VANG_L}"></rect>'
           f'<rect x="26" y="50" width="8" height="8" rx="2" fill="{VANG}"></rect>'
           f'<g {F}><rect x="-40" y="14" width="50" height="30" rx="13" fill="{GI}"></rect></g>'
           f'<g {F}><rect x="2" y="12" width="22" height="34" rx="11" fill="#E4B48A"></rect></g>'
           f'<g {F} fill="#D6A074"><rect x="12" y="18" width="38" height="8" rx="4"></rect><rect x="12" y="28" width="40" height="8" rx="4"></rect><rect x="12" y="38" width="36" height="8" rx="4"></rect></g>'
           f'<g {F}><rect x="8" y="4" width="9" height="20" rx="4.5" fill="#E4B48A" transform="rotate(-20 12 14)"></rect></g></g>'
           f'<g {F}><rect x="232" y="122" width="62" height="7" rx="3" fill="{VANG}" transform="rotate(-14 263 125)"></rect></g>'
           f'<path d="M232 136 l-8 4 l9 2 z" fill="#E4B48A" transform="rotate(-14 263 125)"></path></svg>')
    return f'<div role="img" aria-label="{alt}" style="position: relative; width: {w}; height: {h}; background: #E6D9BC; border-radius: 6px; overflow: hidden">{svg}</div>'

def patch_pic(kind, w, h):
    """Ảnh lựa chọn dự đoán / quan sát: vệt sáng trên giấy kẻ ô."""
    if kind == 'big':
        p = '<ellipse cx="80" cy="50" rx="56" ry="24" fill="#F3DE9E"></ellipse>'
    elif kind == 'small':
        p = '<ellipse cx="80" cy="50" rx="22" ry="13" fill="#F6CF6A"></ellipse><ellipse cx="80" cy="50" rx="12" ry="7" fill="#FBE7A8"></ellipse>'
    else:
        p = '<ellipse cx="80" cy="50" rx="36" ry="17" fill="#F6CF6A"></ellipse>'
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="display: block">'
           f'<rect width="160" height="100" fill="#E6D9BC"></rect>{grid_paper(8, 8, 144, 84)}{p}</svg>')
    return f'<div style="width: {w}; height: {h}; flex-shrink: 0; border-radius: 4px; overflow: hidden">{svg}</div>'

ICONS = {
    'torch': (f'<g {F}><rect x="38" y="14" width="24" height="52" rx="6" fill="{CHAM}"></rect></g><g {F}><path d="M32 62 H68 L64 84 H36 Z" fill="{CHAM_D}"></path></g>'
              f'<rect x="38" y="80" width="24" height="5" rx="2" fill="{VANG_L}"></rect><rect x="45" y="26" width="10" height="13" rx="2" fill="{VANG}"></rect>'),
    'paper': (f'<g {F}><path d="M18 12 H70 L84 26 V88 H18 Z" fill="#FBF6EA"></path></g>'
              + ''.join(f'<rect x="{18+i*11}" y="14" width="1.2" height="72" fill="#D9CBA8"></rect>' for i in range(1, 6))
              + ''.join(f'<rect x="20" y="{14+j*11}" width="62" height="1.2" fill="#D9CBA8"></rect>' for j in range(1, 7))
              + f'<path d="M70 12 V26 H84 Z" fill="#E2D4B4"></path>'),
    'pencil': (f'<g transform="rotate(-40 50 50)"><g {F}><rect x="20" y="42" width="52" height="16" rx="2" fill="{VANG}"></rect></g>'
               f'<g {F}><rect x="12" y="42" width="12" height="16" rx="3" fill="{DO}"></rect></g>'
               f'<path d="M72 42 L88 50 L72 58 Z" fill="#E4B48A"></path><path d="M83 47.5 L88 50 L83 52.5 Z" fill="#1E1B18"></path>'
               f'<rect x="20" y="49" width="52" height="2" fill="{VANG_D}"></rect></g>'),
    'ruler': (f'<g transform="rotate(-20 50 50)"><g {F}><rect x="8" y="38" width="84" height="24" rx="3" fill="#D9B26A"></rect></g>'
              + ''.join(f'<rect x="{14+i*8}" y="38" width="2" height="{10 if i % 2 == 0 else 6}" fill="{NAU}"></rect>' for i in range(10)) + '</g>'),
}

def icon(name, size):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="display: block; flex-shrink: 0">{ICONS[name]}</svg>'

def adult_child(size=44):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="display: block; flex-shrink: 0">'
            f'<g {F}><path d="M14 96 V62 q0 -18 22 -18 q22 0 22 18 V96 Z" fill="{GI}"></path></g><g {F}><circle cx="36" cy="26" r="15" fill="#D6A074"></circle></g>'
            f'<g {F}><path d="M52 96 V74 q0 -14 16 -14 q16 0 16 14 V96 Z" fill="{DO}"></path></g><g {F}><circle cx="68" cy="46" r="11" fill="#E4B48A"></circle></g></svg>')

def safety_icon(size=18):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0; margin-top: 1px"><path d="M12 2.5 3.5 6v5.6c0 5 3.6 8.8 8.5 10 4.9-1.2 8.5-5 8.5-10V6z" fill="{GI}"></path>'
            f'<path d="M11 7h2v6.5h-2zM11 15h2v2h-2z" fill="#FBF6EA"></path></svg>')

def fact_card(vi_on, d=0):
    return (f'<div class="e-lay" style="--d: {d}ms; position: relative; margin-top: 12px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 20px 14px 12px 14px">'
            f'<span style="position: absolute; left: 12px; top: -12px">{tag("Did you know?", fs=14)}</span>'
            + en_vi(FACT[0], FACT[1], vi_on, fs=16, vfs=14) + '</div>')

def fact_tab(d=200):
    """iPhone: nút "Did you know?" nằm trên hàng tab của thẻ sổ (khoảng trống bên phải tab), không tốn chiều cao thân thẻ.
    Nhìn thấy cao 30, vùng chạm 48 (đệm trong suốt)."""
    return (f'<button class="e-lay e-press" aria-label="Did you know? Em có biết? Mở điều thú vị" aria-expanded="false" style="--d: {d}ms; position: absolute; right: 2px; top: -14px; z-index: 2; height: 48px; padding: 0 2px; border: none; background: transparent; cursor: pointer; display: flex; align-items: center">'
            + tag('Did you know?', bg=VANG, fg=INK, fs=14, rot=-2) + '</button>')

def fact_slip(o, vi_on):
    """iPhone: mẩu giấy "Did you know?" trượt lên ở đáy (che hàng điều hướng), như mẩu nghĩa từ; chạm ngoài hoặc Đóng để tắt."""
    close = (f'<button aria-label="Đóng điều thú vị" class="e-press" style="width: 48px; height: 48px; flex-shrink: 0; padding: 0; border: none; background: transparent; cursor: pointer; line-height: 0">'
             f'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g {F}><circle cx="24" cy="23" r="20" fill="#F0E6CF"></circle></g>'
             f'<path d="M17 16l14 14M31 16L17 30" fill="none" stroke="#1E1B18" stroke-width="3" stroke-linecap="round"></path></svg></button>')
    body = (f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(FACT[0], FACT[1], vi_on, fs=16, vfs=14, extra="flex: 1")}{spk("Nghe điều thú vị")}{close}</div>')
    return (f'<div class="e-rise" role="dialog" aria-label="Did you know? Em có biết?" style="--d: 0ms; position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; '
            f'background: #FBF6EA; border-radius: {R_S}px {R_S}px 0 0; box-shadow: 0 -3px 4px rgba(91, 59, 23, 0.22); padding: 12px 12px 16px 16px; box-sizing: border-box">'
            f'<div style="margin-bottom: 8px">{tag("Did you know?", bg=VANG, fg=INK, fs=14)}</div>{body}</div>')

def frame_s(inner):
    return (f'<div style="position: relative; z-index: 1; width: 390px; height: 844px; box-sizing: border-box; padding: 18px 20px 22px 20px; display: flex; flex-direction: column; gap: 10px">{inner}</div>')

def frame_any(o, inner):
    return frame_s(inner) if ph(o) else frame(o, inner)

# =====================================================================
# 1. ĐỌC (read_passage)
# =====================================================================

# Chữ thật của bài mẫu content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md (designer lượt 3, 02/12): 5 đoạn, Dừng lại nghĩ sau đoạn 3.
N_PARA = 5
THINK_AFTER = 3
PARAS = {
    2: ("Earth spins around an imaginary line called its [axis]. It goes through the North and South Poles. The axis is [tilted], and it always leans the same way in space. "
        "As Earth moves around the Sun, each half takes a turn leaning towards it. Each half is called a [hemisphere].",
        "Trái Đất tự quay quanh một đường tưởng tượng gọi là trục. Trục đi qua cực Bắc và cực Nam. Trục này nghiêng, và luôn nghiêng về cùng một phía trong không gian. "
        "Khi Trái Đất đi quanh Mặt Trời, mỗi nửa Trái Đất lần lượt ngả về phía Mặt Trời. Mỗi nửa ấy gọi là một bán cầu."),
    4: ("Six months later, your hemisphere leans away from the Sun. The Sun stays low in the sky, so its light comes in at a [slant]. "
        "The same light spreads over a bigger patch, so the ground warms slowly. Days are short too. That is winter. At the same time, the other hemisphere has summer.",
        "Sáu tháng sau, bán cầu của em ngả ra xa Mặt Trời. Mặt Trời ở thấp trên bầu trời, nên nắng chiếu xiên. Cùng lượng nắng ấy trải ra một vệt rộng hơn, nên mặt đất ấm lên chậm. "
        "Ngày cũng ngắn hơn. Đó là mùa đông. Cùng lúc đó, bán cầu bên kia đang mùa hè."),
    5: ("Near the [equator], the Sun is high all year. The light hits directly, so it stays warm, with no cold winter. Instead, many places there have a rainy season and a dry season. "
        "Southern Vietnam and northern Australia are like this. Places far from the equator, like Canada, have four clear seasons.",
        "Gần xích đạo, quanh năm Mặt Trời đều lên cao. Nắng chiếu thẳng nên trời luôn ấm, không có mùa đông lạnh. Thay vào đó, nhiều nơi ở đây có mùa mưa và mùa khô. "
        "Miền Nam Việt Nam và miền bắc nước Úc là như vậy. Những nơi xa xích đạo, như Ca-na-đa, có bốn mùa rõ rệt."),
}
FACT = ('Earth is closest to the Sun in early January. That is winter in the north!', 'Trái Đất ở gần Mặt Trời nhất vào đầu tháng Một. Lúc đó nửa phía bắc đang là mùa đông!')

READ_STATES = ['Đoạn 2 · đọc', 'Đoạn 2 · chạm từ axis', 'Dừng lại nghĩ · đã chọn', 'Đoạn 4 · Did you know?', 'Đoạn 5 · sang Từ vựng']
VI_OPTS = ['tắt', 'bật']

def passage_text(o, para, vi_on, sel=None):
    fs = 17 if ph(o) else 18
    vfs = 14 if ph(o) else 15
    en, vi = PARAS[para]
    v = f'<p lang="vi" style="margin: 0; font-size: {vfs}px; line-height: 1.45; color: #4E4336">{vi}</p>' if vi_on else ''
    return (f'<div style="display: flex; gap: 12px; align-items: flex-start">'
            f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">'
            f'<p lang="en" style="margin: 0; font-size: {fs}px; font-weight: 400; line-height: 1.55">{mark_words(en, sel)}</p>{v}</div>'
            f'{spk("Nghe đoạn " + str(para), active=(sel is None and para == 2))}</div>')

def gloss_slip(o, vi_on):
    """Mẩu giấy từ vựng trượt lên ở đáy cột chữ (che hàng điều hướng), chạm ngoài hoặc Đóng để tắt."""
    close = (f'<button aria-label="Đóng nghĩa từ" class="e-press" style="width: 48px; height: 48px; flex-shrink: 0; padding: 0; border: none; background: transparent; cursor: pointer; line-height: 0">'
             f'<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><g {F}><circle cx="24" cy="23" r="20" fill="#F0E6CF"></circle></g>'
             f'<path d="M17 16l14 14M31 16L17 30" fill="none" stroke="#1E1B18" stroke-width="3" stroke-linecap="round"></path></svg></button>')
    vi_def = '<span style="font-size: 14px; line-height: 1.42; color: #4E4336">Đường tưởng tượng xuyên qua giữa Trái Đất, từ cực bắc tới cực nam. Trái Đất tự quay quanh nó.</span>'
    body = (f'<div style="display: flex; align-items: flex-start; gap: 12px">'
            f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">'
            f'<div style="display: flex; align-items: baseline; gap: 10px"><span lang="en" style="font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900; line-height: 1">axis</span>'
            f'<span style="font-size: 17px; font-weight: 700; color: #1E1B18">trục</span></div>'
            f'<span lang="en" style="font-size: 15px; line-height: 1.4">An imaginary line through the middle of Earth, from the North Pole to the South Pole. Earth spins around it.</span>'
            f'{vi_def}</div>{spk("Nghe từ axis")}{close}</div>')
    return (f'<div class="e-rise" role="dialog" aria-label="Nghĩa của từ axis" style="--d: 0ms; position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; '
            f'background: #FBF6EA; border-radius: {R_S}px {R_S}px 0 0; box-shadow: 0 -3px 4px rgba(91, 59, 23, 0.22); padding: 12px 12px 16px 16px; box-sizing: border-box">'
            f'<div style="margin-bottom: 6px">{eyebrow("Từ vựng · Word")}</div>{body}</div>')

THINK_Q = ('In winter, the Sun stays low. Will the ground warm faster or slower?', 'Mùa đông, Mặt Trời ở thấp. Mặt đất sẽ ấm nhanh hơn hay chậm hơn?')
THINK_OPTS = [('It warms faster', 'Ấm nhanh hơn', 'faster'), ('It warms more slowly', 'Ấm chậm hơn', 'slower')]

def think_pic(kind, w, h):
    """Ảnh lựa chọn Dừng lại nghĩ (read_choice, khung 3:2), bản giữ chỗ của hình thật read_think_faster / read_think_slower:
    cánh đồng ấm có hơi nóng bốc lên, hoặc cánh đồng úa phủ sương giá. Không Mặt Trời."""
    warm = kind == 'faster'
    sky = '#A9CBDC' if warm else '#BFCACC'
    ground = '#D7A45C' if warm else '#B9B28D'
    # hơi nóng: dải giấy gợn sóng tô đặc (không nét)
    extra = (''.join(f'<path d="M{x-3} 60 q6 -8 0 -16 q-6 -8 0 -16 q6 -8 0 -16 h6 q6 8 0 16 q-6 8 0 16 q6 8 0 16 Z" fill="#E59A55" opacity="0.7"></path>' for x in (30, 75, 120))
             if warm else ''.join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="#F4F0E6"></circle>' for x, y in ((12, 66), (30, 70), (48, 64), (66, 72), (84, 66), (102, 70), (120, 65), (138, 71), (20, 78), (58, 80), (96, 79), (132, 81))))
    svg = (f'<svg width="100%" height="100%" viewBox="0 0 150 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="display: block">'
           f'<rect width="150" height="100" fill="{sky}"></rect><g {F}><rect x="0" y="60" width="150" height="40" fill="{ground}"></rect></g>'
           f'<rect x="0" y="80" width="150" height="20" fill="#A47D52"></rect>{extra}</svg>')
    return f'<div style="width: {w}; height: {h}; flex-shrink: 0; border-radius: 4px; overflow: hidden">{svg}</div>'

def think_card(o, vi_on, picked=1):
    rows = ''
    h = 64 if ph(o) else 88
    for i, (en, vi, kind) in enumerate(THINK_OPTS):
        on = i == picked
        st = stamp_sq(26, DO, 'Đã chọn') if on else ''
        rows += (f'<button class="e-lay e-press" aria-pressed="{"true" if on else "false"}" style="--d: {160+i*60}ms; position: relative; min-height: {h}px; box-sizing: border-box; border: none; border-radius: 6px; cursor: pointer; '
                 f'padding: 4px 14px 4px 4px; text-align: left; font-family: inherit; color: #1E1B18; display: flex; align-items: center; gap: 12px; {picked_style(on)}">'
                 f'{think_pic(kind, "84px" if ph(o) else "120px", "56px" if ph(o) else "80px")}{en_vi(en, vi, vi_on, fs=17 if ph(o) else 18, vfs=13 if ph(o) else 14, gap=1, extra="flex: 1")}{st}</button>')
    note = en_vi('No marks here. Read on to check.', 'Không chấm điểm. Đọc tiếp để kiểm tra nhé.', vi_on, fs=14, vfs=13, fw=600)
    face = f'<svg width="56" height="56" viewBox="0 0 100 100" aria-hidden="true" style="flex-shrink: 0"><use href="#m-think"></use></svg>'
    return folder('Stop and think · Dừng lại nghĩ',
                  f'<div style="display: flex; align-items: flex-start; gap: 12px">{face}{en_vi(THINK_Q[0], THINK_Q[1], vi_on, fs=19 if not ph(o) else 18, vfs=14, extra="flex: 1")}{spk("Nghe câu hỏi")}</div>'
                  f'<div role="radiogroup" aria-label="Chọn nhanh, không chấm điểm" style="display: flex; flex-direction: column; gap: 10px; margin-top: 4px">{rows}</div>'
                  f'<div style="display: flex; align-items: center; gap: 8px; margin-top: 2px">{note}</div>', tab_w=240, d=80, aria='Dừng lại nghĩ')

def read_render(o, state, vi):
    vi_on = vi == 'bật'
    hd = head(o, vi_on, 1)
    think = state.startswith('Dừng')
    para = 4 if state.startswith('Đoạn 4') else (5 if state.startswith('Đoạn 5') else 2)
    sel = 'axis' if 'chạm từ' in state else None
    # iPhone: thanh 28 cho tới 4 đoạn; 5 đoạn thì 18 (5 × 18 + 5 khe + ô thoi vừa chỗ giữa nút về 48 và nút chính 150)
    seg_n = segs(N_PARA, THINK_AFTER - 1 if think else para - 1, think_after=THINK_AFTER - 1, think_cur=think, bw=(28 if N_PARA <= 4 or not ph(o) else 18))
    nxt_label = 'Đọc tiếp' if think else ('Sang Từ vựng' if para == N_PARA else 'Đoạn sau')
    if para == N_PARA and not think:
        nxt_txt = 'Từ vựng'
    else:
        nxt_txt = ''
    pic_alt_para = art_seasons if para == 2 else art_equator

    if ph(o):
        if think:
            pic = f'<div class="e-lay" style="--d: 40ms; height: 132px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 6px; box-sizing: border-box">{art_seasons("100%", "100%", vi_on)}</div>'
            body = pic + think_card(o, vi_on)
            dock = (f'<div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0">{prev_btn(f"Về đoạn {THINK_AFTER}")}<div style="flex: 1">{seg_n}</div>'
                    f'{sprimary("Đọc tiếp", 140, label=f"Đọc tiếp, đoạn {THINK_AFTER + 1}", d=300)}</div>')
            return frame_s(hd + body + '<div style="flex: 1"></div>' + dock)
        # ảnh 150, co tới 104 khi đoạn dài cộng phụ đề VI không đủ chỗ (lượt 3, đo bằng chữ thật)
        txt = passage_text(o, para, vi_on, sel)
        card = folder(f'Đoạn {para}/{N_PARA} · Paragraph {para}',
                      f'<div style="flex: 0 1 150px; min-height: 104px">{pic_alt_para("100%", "100%", vi_on) if para == 2 else art_equator("100%", "100%")}</div><div style="flex-shrink: 0">{txt}</div>',
                      tab_w=200, pad='8px 14px 14px 14px', d=60, flex=True, aria=f'Đoạn {para} trên {N_PARA}')
        if para == 4:
            card = f'<div style="position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column">{card}{fact_tab()}</div>'
        nxt = sprimary(nxt_txt, 132 if not nxt_txt else 150, label=nxt_label, d=300)
        dock = f'<div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0">{prev_btn("Đoạn trước")}<div style="flex: 1">{seg_n}</div>{nxt}</div>'
        slip = gloss_slip(o, vi_on) if sel else (fact_slip(o, vi_on) if para == 4 else '')
        inner = hd + card + f'<div style="position: relative; flex-shrink: 0">{dock}</div>'
        if slip:
            inner = hd + card + dock + f'<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 0">{slip}</div>'
        return frame_s(inner)

    # ---- iPad ----
    pic_w_L = 444
    if o == 'L':
        if think:
            left = think_card(o, vi_on) + '<div style="flex: 1"></div>' + f'<div style="display: flex; align-items: center; gap: 16px">{prev_btn(f"Về đoạn {THINK_AFTER}")}{seg_n}</div>'
            right = (f'<div class="e-lay" style="--d: 120ms; height: 300px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 8px; box-sizing: border-box">{art_seasons("100%", "100%", vi_on)}</div>'
                     + en_vi('Look at the picture again.', 'Nhìn lại hình nhé.', vi_on, fs=15, vfs=14, fw=600)
                     + '<div style="flex: 1"></div>' + f'<div style="display: flex; justify-content: flex-end">{sprimary("Đọc tiếp", 360, h=66, label=f"Đọc tiếp, đoạn {THINK_AFTER + 1}", d=300)}</div>')
        else:
            txt = passage_text(o, para, vi_on, sel)
            card = folder(f'Đoạn {para}/{N_PARA} · Paragraph {para}', txt + (fact_card(vi_on, 260) if para == 4 else ''), tab_w=200, pad='10px 20px 18px 24px', d=60, flex=True, aria=f'Đoạn {para} trên {N_PARA}')
            nav = f'<div style="display: flex; align-items: center; gap: 16px; flex-shrink: 0">{prev_btn("Đoạn trước")}{seg_n}</div>'
            slip = f'<div style="position: absolute; left: 0; right: 0; bottom: 0">{gloss_slip(o, vi_on)}</div>' if sel else ''
            left = f'<div style="position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px">{card}{nav}{slip}</div>'
            ph_h = 420
            right = (f'<div class="e-lay" style="--d: 120ms; height: {ph_h}px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 10px; box-sizing: border-box">'
                     f'{art_seasons("100%", "100%", vi_on) if para == 2 else art_equator("100%", "100%")}</div>'
                     + '<div style="flex: 1"></div>'
                     + f'<div style="display: flex; justify-content: flex-end">{sprimary(nxt_txt, 200 if not nxt_txt else 360, h=66, label=nxt_label, d=300)}</div>')
        body = (f'<div style="flex: 1; min-height: 0; display: flex; gap: 32px">'
                f'<section aria-label="Đoạn đọc" style="width: 640px; flex-shrink: 0; display: flex; flex-direction: column; gap: 16px">{left}</section>'
                f'<section aria-label="Hình minh hoạ" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px">{right}</section></div>')
        return frame(o, hd + body)
    # dọc
    if think:
        pic = f'<div class="e-lay" style="--d: 60ms; height: 300px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 10px; box-sizing: border-box">{art_seasons("100%", "100%", vi_on)}</div>'
        body = pic + think_card(o, vi_on) + '<div style="flex: 1"></div>'
        dock = f'<div style="display: flex; align-items: center; gap: 16px">{prev_btn(f"Về đoạn {THINK_AFTER}")}<div style="flex: 1">{seg_n}</div>{sprimary("Đọc tiếp", 360, h=66, label=f"Đọc tiếp, đoạn {THINK_AFTER + 1}", d=300)}</div>'
        return frame(o, hd + body + dock)
    pic = (f'<div class="e-lay" style="--d: 60ms; flex: 0 1 560px; min-height: 300px; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 10px; box-sizing: border-box">'
           f'{art_seasons("100%", "100%", vi_on) if para == 2 else art_equator("100%", "100%")}</div>')
    txt = passage_text(o, para, vi_on, sel)
    card = folder(f'Đoạn {para}/{N_PARA} · Paragraph {para}', f'<div style="max-width: 640px">{txt}</div>' + (f'<div style="max-width: 640px">{fact_card(vi_on, 260)}</div>' if para == 4 else ''),
                  tab_w=200, pad='10px 24px 18px 24px', d=120, aria=f'Đoạn {para} trên {N_PARA}')
    dock = f'<div style="display: flex; align-items: center; gap: 16px; flex-shrink: 0">{prev_btn("Đoạn trước")}<div style="flex: 1">{seg_n}</div>{sprimary(nxt_txt, 200 if not nxt_txt else 360, h=66, label=nxt_label, d=300)}</div>'
    slip = f'<div style="position: absolute; left: 0; right: 0; bottom: 0">{gloss_slip(o, vi_on)}</div>' if sel else ''
    return frame(o, hd + pic + f'<div style="position: relative; flex: 1 0 auto; display: flex; flex-direction: column; gap: 16px">{card}<div style="flex: 1"></div>{dock}{slip}</div>')

# =====================================================================
# 2. THÍ NGHIỆM (home_experiment)
# =====================================================================

EXP_TITLE = LESSON
EXP_SUB = 'Thí nghiệm tại nhà · 10 phút'
EXP_NAME = ('Straight and slanted light', 'Nắng thẳng, nắng xiên')
GOAL = ('See how slanted light spreads out.', 'Xem ánh sáng chiếu xiên trải rộng ra thế nào.')
MATS = [('torch', 'torch', 'đèn pin (chạy pin)'), ('squared_paper', 'squared paper', 'giấy kẻ ô'), ('pencil', 'pencil', 'bút chì'), ('ruler', 'ruler', 'thước kẻ')]
SAFE = ('Use a battery torch only. Never shine it into anyone\'s eyes.', 'Chỉ dùng đèn pin chạy pin. Không bao giờ chiếu vào mắt ai.')
PRED_Q = ('If you tilt the torch, what will happen to the patch of light?', 'Nếu em nghiêng đèn pin, vệt sáng sẽ thế nào?')
OPTS = [('big', 'It gets bigger and dimmer', 'To hơn và mờ hơn'), ('small', 'It gets smaller and brighter', 'Nhỏ hơn và sáng hơn'), ('same', 'It stays the same', 'Vẫn như cũ')]
STEPS = [('Put the squared paper flat on a table. Make the room a little darker.', 'Đặt tờ giấy kẻ ô nằm phẳng trên bàn. Làm phòng tối bớt một chút.', 'Set up', 'Chuẩn bị giấy'),
         ('Hold the torch straight down, thirty centimetres above the paper. Draw around the light.', 'Cầm đèn pin chiếu thẳng xuống, cách tờ giấy ba mươi xăng-ti-mét. Vẽ viền quanh vệt sáng.', 'Straight down', 'Chiếu thẳng'),
         ('Keep it thirty centimetres away, but tilt the torch. Draw around the new patch.', 'Vẫn giữ cách ba mươi xăng-ti-mét, nhưng nghiêng đèn pin. Vẽ viền quanh vệt sáng mới.', 'Tilt it', 'Chiếu nghiêng'),
         ('Count the squares inside each patch. Which patch looks brighter?', 'Đếm số ô trong mỗi vệt sáng. Vệt nào trông sáng hơn?', 'Count', 'Đếm ô')]
ADULT = {1: ('A grown-up holds the torch. You draw.', 'Người lớn cầm đèn, em vẽ.'), 2: ('A grown-up tilts the torch. You draw.', 'Người lớn nghiêng đèn, em vẽ.')}
OBS_Q = ('What happened to the patch when the torch was tilted?', 'Khi nghiêng đèn pin, vệt sáng đã thế nào?')
EXPLAIN = ('The same light spread over more squares, so each square got less light. Low winter sunlight spreads out in the same way. Each part of the ground gets less heat, so it warms more slowly.',
           'Cùng một lượng ánh sáng trải ra nhiều ô hơn, nên mỗi ô nhận ít sáng hơn. Nắng mùa đông chiếu thấp cũng trải ra như vậy. Mỗi chỗ trên mặt đất nhận ít hơi ấm hơn, nên ấm lên chậm hơn.')

EXP_STATES = ['Chuẩn bị · chưa đánh dấu', 'Chuẩn bị · đã đánh dấu', 'Dự đoán · đã chọn', 'Làm · bước 2/4', 'Quan sát · chưa chọn', 'Giải thích']

def adult_box(o, on, vi_on, d=200):
    req = tag('Bắt buộc', bg=CHAM, fs=12, rot=0)
    return (f'<button class="e-lay e-press" role="checkbox" aria-checked="{"true" if on else "false"}" aria-label="Em làm cùng người lớn. Bắt buộc" '
            f'style="--d: {d}ms; position: relative; width: 100%; min-height: {64 if ph(o) else 72}px; box-sizing: border-box; border: none; border-radius: {R_S}px; cursor: pointer; padding: 10px 14px 10px 12px; '
            f'display: flex; align-items: center; gap: 12px; text-align: left; font-family: inherit; color: #1E1B18; {picked_style(on) if on else "background: #FBF6EA; " + PAPER_SH + ";"}">'
            f'{checkbox(on)}{adult_child(44)}{en_vi("I am doing this with a grown-up.", "Em làm cùng người lớn.", vi_on, fs=16, vfs=13, gap=1, extra="flex: 1")}'
            f'<span style="position: absolute; right: 10px; top: -10px">{req}</span></button>')

def mat_tiles(o, vi_on):
    cells = ''
    big = not ph(o)
    for i, (ic, en, vi) in enumerate(MATS):
        v = f'<span style="font-size: {13 if big else 12}px; font-weight: 600; line-height: 1.25; color: #4E4336; text-align: center">{vi}</span>' if vi_on else ''
        cells += (f'<div role="listitem" class="e-lay" style="--d: {140+i*50}ms; background: #FBF6EA; border-radius: 6px; {PAPER_SH}; padding: {12 if big else 8}px 6px {12 if big else 8}px 6px; display: flex; flex-direction: column; align-items: center; gap: 4px">'
                  f'<span style="width: {112 if big else 54}px; height: {112 if big else 54}px; border-radius: 4px; background: #F0E6CF; display: flex; align-items: center; justify-content: center">{make_materials.inline(ic, 96 if big else 48)}</span>'
                  f'<span lang="en" style="font-size: {16 if big else 13}px; font-weight: 700; line-height: 1.2; text-align: center">{en}</span>{v}</div>')
    return f'<div role="list" aria-label="Đồ dùng" style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: {16 if big else 8}px">{cells}</div>'

def safe_line(vi_on):
    v = f'<span style="display: block; color: #4E4336; font-weight: 400">{SAFE[1]}</span>' if vi_on else ''
    return f'<div style="display: flex; align-items: flex-start; gap: 8px; font-size: 13px; font-weight: 600; line-height: 1.38">{safety_icon()}<span>{SAFE[0]}{v}</span></div>'

def option_rows(o, items, vi_on, picked=None, cols=False, label='Chọn một', pic_h=150):
    """items: (pic, en, vi). Dọc (phone): hàng ảnh trái chữ phải. cols (iPad): thẻ đứng 3 cột."""
    out = ''
    for i, (pk, en, vi) in enumerate(items):
        on = picked == i
        st = stamp_sq(28, DO, 'Đã chọn') if on else ''
        if cols:
            out += (f'<button class="e-lay e-press" aria-pressed="{"true" if on else "false"}" style="--d: {180+i*60}ms; position: relative; border: none; border-radius: {R_S}px; cursor: pointer; padding: 10px 10px 14px 10px; '
                    f'display: flex; flex-direction: column; gap: 10px; text-align: left; font-family: inherit; color: #1E1B18; {picked_style(on)}">'
                    f'{patch_pic(pk, "100%", f"{pic_h}px")}{en_vi(en, vi, vi_on, fs=17, vfs=14, gap=2)}{st}</button>')
        else:
            out += (f'<button class="e-lay e-press" aria-pressed="{"true" if on else "false"}" style="--d: {180+i*60}ms; position: relative; min-height: 64px; box-sizing: border-box; border: none; border-radius: 6px; cursor: pointer; padding: 6px 12px 6px 6px; '
                    f'display: flex; align-items: center; gap: 12px; text-align: left; font-family: inherit; color: #1E1B18; {picked_style(on)}">'
                    f'{patch_pic(pk, "84px", "56px")}{en_vi(en, vi, vi_on, fs=16, vfs=13, gap=1, extra="flex: 1")}{st}</button>')
    lay = 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px' if cols else 'display: flex; flex-direction: column; gap: 10px'
    return f'<div role="radiogroup" aria-label="{label}" style="{lay}">{out}</div>'

def step_list(cur, vi_on, label='Các bước'):
    rows = ''
    for i, (_, _, en, vi) in enumerate(STEPS):
        done = i < cur; now = i == cur
        col = LA if done else (VANG if now else LOM)
        tick = f'<path d="M7 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>' if done else f'<text x="12.5" y="17" text-anchor="middle" font-family="Phudu, sans-serif" font-size="14" font-weight="900" fill="#1E1B18">{i+1}</text>'
        bg = f'background: #FBF6EA; {PAPER_SH};' if now else ''
        v = f' · <span style="font-weight: 400; color: #4E4336">{vi}</span>' if vi_on else ''
        rows += (f'<li class="e-lay" style="--d: {200+i*40}ms; display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 10px; border-radius: 6px; {bg}">'
                 f'<svg width="25" height="25" viewBox="0 0 25 25" aria-hidden="true" style="flex-shrink: 0"><g {F}><rect x="1" y="1" width="23" height="23" rx="2" fill="{col}"></rect></g>{tick}</svg>'
                 f'<span style="font-size: 15px; font-weight: {700 if now else 600}; color: {INK if now or done else SUB}">{en}{v}</span>'
                 + (sr(', đã xong') if done else (sr(', đang làm') if now else '')) + '</li>')
    return f'<ol aria-label="{label}" style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px">{rows}</ol>'

def step_text(o, vi_on, i=1):
    en, vi, _, _ = STEPS[i]
    adult = (f'<div style="display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; padding: 4px 10px 4px 4px; border-radius: 3px; background: {GI}; color: #FBF6EA; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3); font-size: 13px; font-weight: 700">'
             f'<span style="width: 28px; height: 28px; border-radius: 50%; background: #FBF6EA; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{adult_child(24)}</span>'
             f'<span style="display: flex; flex-direction: column; gap: 1px"><span>{ADULT[i][0]}</span>{"<span style=\'font-weight: 600\'>" + ADULT[i][1] + "</span>" if vi_on else ""}</span></div>')
    return (f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(en, vi, vi_on, fs=18 if not ph(o) else 17, vfs=14, extra="flex: 1")}{spk("Nghe bước 2")}</div>{adult}')

def exp_render(o, state, vi):
    vi_on = vi == 'bật'
    hd = head(o, vi_on, 3, EXP_TITLE, EXP_SUB)
    st = state
    P = ph(o)
    W_btn = None if P else 360

    def dock(primary_html, later=True, prev=False):
        items = (prev_btn('Bước trước') if prev else '') + (later_btn(o, 280) if later else '')
        if P:
            return f'<div style="display: flex; align-items: center; gap: 10px; flex-shrink: 0">{items}<div style="flex: 1; min-width: 0">{primary_html}</div></div>'
        return f'<div style="display: flex; align-items: center; justify-content: flex-end; gap: 16px; flex-shrink: 0">{items}{primary_html}</div>'

    def prim(text, disabled=False, label=''):
        return sprimary(text, '100%' if P else 360, h=60 if P else 66, disabled=disabled, label=label, d=320)

    if st.startswith('Chuẩn bị'):
        on = 'đã' in st
        name = f'<span style="font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900; line-height: 1.1">{EXP_NAME[0]}{" · " + EXP_NAME[1] if vi_on and not P else ""}</span>'
        goal = folder('1 · Chuẩn bị · Get ready', name + f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(GOAL[0], GOAL[1], vi_on, fs=17 if P else 18, vfs=14, extra="flex: 1")}{spk("Nghe mục tiêu")}</div>', tab_w=230, d=60, aria='Mục tiêu')
        mats_head = f'<div class="e-lay" style="--d: 120ms; display: flex; align-items: baseline; gap: 8px">{eyebrow("You need · Đồ dùng", INK)}</div>'
        steps_head = f'<div class="e-lay" style="--d: 200ms; margin-top: 8px">{eyebrow("Steps · Các bước", INK)}</div>'
        btn = prim('Tiếp: dự đoán', label='Tiếp, sang dự đoán') if on else prim('Đánh dấu ô người lớn', disabled=True)
        if P:
            body = goal + mats_head + mat_tiles(o, vi_on) + safe_line(vi_on) + '<div style="height: 6px"></div>' + adult_box(o, on, vi_on) + '<div style="flex: 1"></div>' + dock(btn)
            return frame_s(hd + body)
        if o == 'L':
            left = goal + adult_box(o, on, vi_on) + safe_line(vi_on)
            right = mats_head + mat_tiles(o, vi_on) + steps_head + f'<div style="width: 520px">{step_list(-1, vi_on, "Xem trước các bước")}</div>' + '<div style="flex: 1"></div>' + dock(btn)
            return frame(o, hd + zones(o, left, right, lead_label='Mục tiêu và người lớn', content_label='Đồ dùng'))
        lead = goal
        content = (mats_head + mat_tiles(o, vi_on) + safe_line(vi_on) + steps_head + f'<div style="width: 520px">{step_list(-1, vi_on, "Xem trước các bước")}</div>'
                   + '<div style="height: 8px"></div>' + f'<div style="width: 560px">{adult_box(o, on, vi_on)}</div>' + '<div style="flex: 1"></div>' + dock(btn))
        return frame(o, hd + zones(o, lead, content, content_label='Đồ dùng và người lớn'))

    if st.startswith('Dự đoán'):
        q = folder('2 · Dự đoán · Predict', f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(PRED_Q[0], PRED_Q[1], vi_on, fs=18, vfs=14, extra="flex: 1")}{spk("Nghe câu hỏi")}</div>'
                   + en_vi('There is no wrong guess. Scientists guess first, then test.', 'Đoán thế nào cũng được. Nhà khoa học đoán trước rồi mới thử.', vi_on, fs=14, vfs=13, fw=600), tab_w=210, d=60, aria='Dự đoán')
        btn = prim('Bắt đầu làm', label='Bắt đầu làm thí nghiệm')
        if P:
            return frame_s(hd + q + option_rows(o, OPTS_I(), vi_on, 0, label='Dự đoán của em') + '<div style="flex: 1"></div>' + dock(btn))
        content = option_rows(o, OPTS_I(), vi_on, 0, cols=True, label='Dự đoán của em') + '<div style="flex: 1"></div>' + dock(btn)
        return frame(o, hd + zones(o, q, content, lead_label='Câu hỏi dự đoán', content_label='Các khả năng'))

    if st.startswith('Làm'):
        btn = prim('Xong bước 2', label='Xong bước 2, sang bước 3')
        pic_alt = 'Tay người lớn cầm đèn pin chiếu thẳng xuống tờ giấy kẻ ô, vệt sáng tròn trên giấy'
        seg = (f'<div style="display: flex; align-items: center; gap: 5px">' + ''.join(
            f'<span style="width: 28px; height: 8px; border-radius: 2px; background: {LA if i < 1 else (VANG if i == 1 else LOM)}; {"box-shadow: inset 0 1px 2px rgba(91, 59, 23, 0.25)" if i > 1 else ""}"></span>' for i in range(4))
            + '<span style="margin-left: 6px; font-size: 13px; font-weight: 600; color: #4E4336">Bước 2/4</span></div>')
        seg = f'<div role="img" aria-label="Bước 2 trên 4">{seg}</div>'
        if P:
            card = folder('3 · Làm · Do it', f'<div style="height: 200px">{art_torch("100%", "100%", False, pic_alt)}</div>{seg}{step_text(o, vi_on)}', tab_w=160, pad='8px 14px 14px 14px', d=60, aria='Bước 2 trên 4')
            return frame_s(hd + card + '<div style="flex: 1"></div>' + dock(btn, prev=True))
        lead = folder('3 · Làm · Do it', f'{seg}{step_text(o, vi_on)}', tab_w=160, d=60, aria='Bước 2 trên 4')
        if o == 'L':
            left = lead + step_list(1, vi_on)
            right = (f'<div class="e-lay" style="--d: 120ms; height: 460px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 10px; box-sizing: border-box">{art_torch("100%", "100%", False, pic_alt)}</div>'
                     + '<div style="flex: 1"></div>' + dock(btn, prev=True))
            return frame(o, hd + zones(o, left, right, lead_label='Bước đang làm', content_label='Hình bước'))
        content = (f'<div class="e-lay" style="--d: 120ms; height: 470px; flex-shrink: 0; background: #FBF6EA; border-radius: {R_S}px; {PAPER_SH}; padding: 10px; box-sizing: border-box">{art_torch("100%", "100%", False, pic_alt)}</div>'
                   + f'<div style="width: 520px">{step_list(1, vi_on)}</div>' + '<div style="flex: 1"></div>' + dock(btn, prev=True))
        return frame(o, hd + zones(o, lead, content, lead_label='Bước đang làm', content_label='Hình bước và các bước'))

    # Quan sát / Giải thích
    explain = st.startswith('Giải')
    picked = 0 if explain else None
    pred_chip = (f'<div class="e-lay" style="--d: 140ms; display: flex; align-items: center; gap: 10px; padding: 6px 12px 6px 6px; border-radius: 6px; {SUNKEN}">'
                 f'{patch_pic("big", "56px", "36px")}<div style="display: flex; flex-direction: column; gap: 1px; min-width: 0"><span style="font-size: 12px; font-weight: 600; color: #4E4336">Em đã đoán · Your guess</span>'
                 f'<span style="font-size: 14px; font-weight: 700">{OPTS[0][1]}</span></div></div>')
    q = folder('4 · Quan sát · Observe', f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(OBS_Q[0], OBS_Q[1], vi_on, fs=18, vfs=14, extra="flex: 1")}{spk("Nghe câu hỏi")}</div>', tab_w=220, d=60, aria='Quan sát')
    exp_box = ''
    if explain:
        diag = (f'<svg width="132" height="86" viewBox="0 0 132 86" aria-hidden="true" style="flex-shrink: 0"><rect width="132" height="86" rx="4" fill="#E6D9BC"></rect>'
                f'<g {F}><rect x="0" y="66" width="132" height="20" fill="#B98A5A"></rect></g>'
                f'<path d="M20 4 L42 4 L40 66 L22 66 Z" fill="#F6CF6A" opacity="0.8"></path><path d="M60 4 L80 4 L126 66 L74 66 Z" fill="#F3DE9E" opacity="0.75"></path>'
                f'<rect x="22" y="64" width="18" height="4" fill="#F6CF6A"></rect><rect x="74" y="64" width="52" height="4" fill="#F3DE9E"></rect></svg>')
        exp_box = folder('Vì sao? · Why?', f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(EXPLAIN[0], EXPLAIN[1], vi_on, fs=16 if P else 17, vfs=13 if P else 14, fw=600, extra="flex: 1")}{spk("Nghe giải thích")}</div>'
                         + (f'<div role="img" aria-label="Hình: nắng chiếu thẳng dồn vào chỗ hẹp, nắng chiếu nghiêng trải ra chỗ rộng" style="display: flex; align-items: center; gap: 12px">{diag}'
                            f'<span style="font-size: 13px; font-weight: 600; line-height: 1.38; color: #4E4336">Straight: small and strong. Slanted: spread out.{"<br>Thẳng: nhỏ mà mạnh. Nghiêng: trải rộng." if vi_on else ""}</span></div>' if not P or not vi_on else ''),
                         tab_w=150, cls='e-rise', d=0, aria='Giải thích')
        btn = prim('Làm quiz', label='Xong thí nghiệm, sang Quiz')
    else:
        btn = prim('Chọn điều em thấy', disabled=True)
    obs_items = [(k, e.replace('It gets', 'It got').replace('It stays', 'It stayed'), v) for k, e, v in OPTS]
    if P:
        if explain:
            sel_row = option_rows(o, [obs_items[0]], vi_on, 0, label='Điều em thấy')
            body = q + sel_row + pred_chip + exp_box
        else:
            body = q + option_rows(o, obs_items, vi_on, None, label='Điều em thấy') + pred_chip
        return frame_s(hd + body + '<div style="flex: 1"></div>' + dock(btn, later=False))
    if o == 'L':
        left = q + pred_chip
        content = option_rows(o, obs_items, vi_on, picked, cols=True, label='Điều em thấy', pic_h=110 if explain else 150)
        right = content + exp_box + '<div style="flex: 1"></div>' + dock(btn, later=False)
        return frame(o, hd + zones(o, left, right, lead_label='Câu hỏi quan sát', content_label='Điều em thấy'))
    lead = q + pred_chip
    content = option_rows(o, obs_items, vi_on, picked, cols=True, label='Điều em thấy') + exp_box + '<div style="flex: 1"></div>' + dock(btn, later=False)
    return frame(o, hd + zones(o, lead, content, lead_label='Câu hỏi quan sát', content_label='Điều em thấy'))

def OPTS_I():
    return OPTS

# =====================================================================
# 3. CÂU HỎI MỞ (open_response)
# =====================================================================

OQ = ("What would happen to the seasons if Earth's axis were not tilted?", 'Nếu trục Trái Đất không nghiêng thì các mùa sẽ ra sao?')
HINTS = [('Think about how sunlight would hit each place all year.', 'Em nghĩ xem nắng sẽ chiếu xuống mỗi nơi thế nào suốt cả năm.'), ('Think about how long the days would be.', 'Em nghĩ xem ngày sẽ dài hay ngắn.')]
TALK = ('Say your answer out loud to a grown-up.', 'Nói to câu trả lời của em cho người lớn nghe.')
MODEL = ('Sunlight would hit each place the same way all year. Days would stay the same length. So summer and winter would almost disappear.',
         'Nắng sẽ chiếu xuống mỗi nơi như nhau suốt cả năm. Ngày sẽ dài như nhau. Vì vậy mùa hè và mùa đông gần như biến mất.')
IDEAS = [('Same sunlight all year', 'Nắng như nhau cả năm'), ('Same day length all year', 'Ngày dài như nhau cả năm'), ('Almost no summer or winter', 'Gần như không có hè, đông')]
OPEN_STATES = ['Nghĩ', 'Câu mẫu', 'Đã đánh dấu 2/3']

def hints_block(o, vi_on, d=140):
    chips = ''
    for i, (en, vi) in enumerate(HINTS):
        v = f'<span style="font-size: 13px; color: #4E4336">{vi}</span>' if vi_on else ''
        chips += (f'<li style="display: flex; align-items: flex-start; gap: 8px; padding: 8px 12px 8px 10px; border-radius: 3px; background: #FBF6EA; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.28)">'
                  f'<span aria-hidden="true" style="width: 8px; height: 8px; margin-top: 7px; flex-shrink: 0; border-radius: 50%; background: {DO}"></span>'
                  f'<span style="display: flex; flex-direction: column; gap: 1px"><span style="font-size: 15px; font-weight: 700; line-height: 1.35">{en}</span>{v}</span></li>')
    return (f'<div class="e-lay" style="--d: {d}ms; display: flex; flex-direction: column; gap: 8px">{eyebrow("Think about · Gợi ý nghĩ", INK)}'
            f'<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: {"column" if ph(o) or o == "L" else "row"}; gap: 8px">{chips}</ul></div>')

def talk_card(o, vi_on, d=200):
    return (f'<div class="e-lay" style="--d: {d}ms; position: relative; display: flex; align-items: center; gap: 12px; padding: 10px 26px 10px 10px; background: #FBF6EA; clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%); filter: drop-shadow(0 2px 3px rgba(91, 59, 23, 0.28))">'
            f'{adult_child(48)}{en_vi(TALK[0], TALK[1], vi_on, fs=15, vfs=13, fw=600, extra="flex: 1")}'
            f'<span aria-hidden="true" style="position: absolute; top: 0; right: 0; width: 16px; height: 16px; background: #E2D4B4; clip-path: polygon(0 0, 0 100%, 100% 100%)"></span></div>')

def question_card(o, vi_on, pic=True, pic_h=130, fs=19):
    p = f'<div style="height: {pic_h}px">{art_upright("100%", "100%")}</div>' if pic else ''
    # iPhone, sau khi mở câu mẫu: thẻ câu hỏi thu gọn (không ảnh, không loa; loa đã có ở trạng thái Nghĩ) để câu mẫu và các ý vừa 844 khi bật VI
    sp = spk("Nghe câu hỏi") if (pic or not ph(o)) else ''
    return folder('Câu hỏi mở · không chấm điểm', p + f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(OQ[0], OQ[1], vi_on, fs=fs, vfs=14, extra="flex: 1")}{sp}</div>',
                  tab_w=250, pad='8px 14px 14px 14px', d=60, aria='Câu hỏi mở')

def idea_rows(o, vi_on, marked=(), xp=''):
    rows = ''
    for i, (en, vi) in enumerate(IDEAS):
        on = i in marked
        rows += (f'<button class="e-lay e-press" role="checkbox" aria-checked="{"true" if on else "false"}" style="--d: {220+i*60}ms; position: relative; min-height: {48 if ph(o) else 64}px; box-sizing: border-box; border: none; border-radius: 6px; cursor: pointer; '
                 f'padding: 6px 12px 6px 10px; display: flex; align-items: center; gap: 12px; text-align: left; font-family: inherit; color: #1E1B18; {picked_style(on)}">'
                 f'{checkbox(on, 30)}{en_vi(en, vi, vi_on, fs=16, vfs=13, gap=1, extra="flex: 1")}</button>')
    return (f'<div class="e-lay" style="--d: 180ms; display: flex; flex-direction: column; gap: 8px">'
            + f'<div style="display: flex; align-items: center; gap: 12px">' + en_vi('Which ideas did you think of?', 'Em đã nghĩ tới ý nào?', vi_on, fs=15, vfs=13, extra='flex: 1') + xp + '</div>'
            + f'<div role="group" aria-label="Các ý của câu trả lời mẫu" style="display: flex; flex-direction: column; gap: 8px">{rows}</div></div>')

def model_card(o, vi_on):
    return folder('Câu trả lời mẫu · Model answer', f'<div style="display: flex; align-items: flex-start; gap: 12px">{en_vi(MODEL[0], MODEL[1], vi_on, fs=16 if ph(o) else 17, vfs=13 if ph(o) else 14, fw=600, extra="flex: 1")}{spk("Nghe câu trả lời mẫu")}</div>',
                  tab_w=270, cls='e-rise', d=0, aria='Câu trả lời mẫu')

def xp_chip():
    return (f'<span class="e-pop" role="img" aria-label="Cộng 10 XP vì em đã suy nghĩ" style="--d: 300ms; display: inline-flex; align-items: center; padding: 6px 12px; border-radius: 3px; background: {VANG}; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3); '
            f'font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 800; color: #1E1B18; white-space: nowrap; flex-shrink: 0">+10 XP</span>')

def effort_line(o, vi_on, marked):
    n = len(marked)
    xp = (f'<span class="e-pop" style="--d: 300ms; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 3px; background: {VANG}; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3); '
          f'font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 800; color: #1E1B18; white-space: nowrap">+10 XP</span>')
    txt = en_vi(f'You marked {n} of 3. Thinking counts!' if n else 'Not yet? Now you know more.', f'Em đánh dấu {n}/3 ý. Suy nghĩ là đã giỏi!' if n else 'Chưa nghĩ tới cũng không sao: giờ em biết thêm.', vi_on, fs=14, vfs=13, fw=600, extra='flex: 1')
    return f'<div style="display: flex; align-items: center; gap: 12px">{txt}{xp}</div>'

def sealed(o, vi_on):
    return (f'<div class="e-lay" style="--d: 160ms; flex: 1; min-height: 0; border-radius: {R_S}px; {SUNKEN}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px">'
            f'<svg width="120" height="96" viewBox="0 0 120 96" aria-hidden="true"><g {F}><path d="M8 20 H92 L112 40 V88 H8 Z" fill="#FBF6EA"></path></g><path d="M92 20 V40 H112 Z" fill="#E2D4B4"></path>'
            f'<rect x="22" y="40" width="60" height="5" rx="2" fill="#E2D4B4"></rect><rect x="22" y="54" width="76" height="5" rx="2" fill="#E2D4B4"></rect><rect x="22" y="68" width="50" height="5" rx="2" fill="#E2D4B4"></rect>'
            f'<g {F}><circle cx="96" cy="74" r="16" fill="{DO}"></circle></g><path d="M89 74h14M96 67v14" stroke="#FBF6EA" stroke-width="3" stroke-linecap="round"></path></svg>'
            + en_vi('Think first. Then open the model answer.', 'Nghĩ xong rồi mở câu trả lời mẫu nhé.', vi_on, fs=16, vfs=14, fw=600, extra='align-items: center; text-align: center') + '</div>')

def open_render(o, state, vi):
    vi_on = vi == 'bật'
    P = ph(o)
    hd = head(o, vi_on, 4, LESSON, LESSON_SUB, counter=quiz_counter(o))
    marked = (0, 2) if state.startswith('Đã') else ()
    reveal = state != 'Nghĩ'
    if not reveal:
        btn = sprimary('Xem câu trả lời mẫu', '100%' if P else 360, h=60 if P else 66, label='Xem câu trả lời mẫu', d=320)
    else:
        btn = sprimary('Tiếp', '100%' if P else 360, h=60 if P else 66, label='Tiếp, sang Tổng kết', d=320)
    if P:
        if not reveal:
            body = question_card(o, vi_on) + hints_block(o, vi_on) + talk_card(o, vi_on)
        else:
            body = question_card(o, vi_on, pic=False, fs=17) + model_card(o, vi_on) + idea_rows(o, vi_on, marked, xp_chip())
        return frame_s(hd + body + '<div style="flex: 1"></div>' + btn)
    dock = f'<div style="display: flex; justify-content: flex-end; flex-shrink: 0">{btn}</div>'
    if o == 'L':
        left = question_card(o, vi_on, pic_h=150) + hints_block(o, vi_on) + talk_card(o, vi_on)
        if not reveal:
            right = sealed(o, vi_on) + dock
        else:
            right = model_card(o, vi_on) + idea_rows(o, vi_on, marked) + effort_line(o, vi_on, marked) + '<div style="flex: 1"></div>' + dock
        return frame(o, hd + zones(o, left, right, lead_label='Câu hỏi', content_label='Câu trả lời mẫu'))
    # iPad dọc: sau khi mở câu mẫu, thẻ câu hỏi bỏ ảnh (đã xem ở trạng thái Nghĩ) để câu mẫu, các ý và nút vừa 1180 với gợi ý chữ thật
    lead = question_card(o, vi_on, pic=not reveal, pic_h=200) + (f'<div style="display: flex; gap: 16px; align-items: flex-start"><div style="flex: 1">{hints_block(o, vi_on)}</div><div style="width: 330px; padding-top: 24px">{talk_card(o, vi_on)}</div></div>' if True else '')
    if not reveal:
        content = sealed(o, vi_on) + dock
    else:
        content = model_card(o, vi_on) + idea_rows(o, vi_on, marked) + effort_line(o, vi_on, marked) + '<div style="flex: 1"></div>' + dock
    return frame(o, hd + zones(o, lead, content, lead_label='Câu hỏi', content_label='Câu trả lời mẫu'))

# =====================================================================

def build_s(name, o, title, props, render, comment=''):
    blocks = []; index = {}; combos = {}
    for combo in itertools.product(*[range(len(p[1])) for p in props]):
        vals = [props[i][1][c] for i, c in enumerate(combo)]
        h = render(o, *vals)
        k = hashlib.md5(h.encode()).hexdigest()
        if k not in index:
            index[k] = len(blocks); blocks.append(h)
        combos[combo] = index[k]
    size = write_board(name, o, title, props, blocks, combos, comment=comment)
    print(f'{name}: {len(blocks)} khối, {size//1024} KB')

SCREENS = [
    ('Read', 'Đọc · read_passage', [('state', READ_STATES, READ_STATES[0]), ('vi', VI_OPTS, 'tắt')], read_render),
    ('Experiment', 'Thí nghiệm tại nhà · home_experiment', [('state', EXP_STATES, EXP_STATES[0]), ('vi', VI_OPTS, 'tắt')], exp_render),
    ('OpenResponse', 'Câu hỏi mở · open_response', [('state', OPEN_STATES, OPEN_STATES[0]), ('vi', VI_OPTS, 'tắt')], open_render),
]

def files(key):
    return {'S': f'Scientist-{key}.dc.html', 'P': f'Scientist-{key}-iPad-Portrait.dc.html', 'L': f'Scientist-{key}-iPad-Landscape.dc.html'}

if __name__ == '__main__':
    for key, vn, props, fn in SCREENS:
        for o, f in files(key).items():
            kind = {'S': 'iPhone', 'P': 'iPad dọc', 'L': 'iPad ngang'}[o]
            build_s(f, o, f'Scientist · {vn} · {kind} (SK-101)', props, fn, comment=f'SK-101 {key} {kind}: tweak state, vi')

# ---------- canvas.json (idempotent) ----------
Y0 = 37300
RULES_101 = '''Format bài Scientist (SK-101, designer 02/12) · chờ PM duyệt
• Khung bài như Discoverer: header (về 48, tên bài + chủ đề · bài n/N, nút VI 48), hàng bước; nút chính đỏ son ở đáy (iPhone hết bề ngang, iPad 360 / mũi tên 200 góc dưới phải vùng nội dung)
• Bước bài: Khởi động · Đọc · Chơi · Thí nghiệm · Quiz (5 ô; bài không có thí nghiệm còn 4). Từ vựng là trang cuối của Đọc (như Từ mới trong Học Discoverer), Câu hỏi mở là câu cuối của Quiz. iPhone: ô 22 + "bước n/N · tên"; iPad: ô có nhãn rộng 76
• Dấu riêng Scientist: thẻ sổ hồ sơ có tab (tab 26, vát 16, góc cắt 6, nhãn eyebrow chàm), bo 6–8, chạm ≥ 48, loa chàm 48. VI ẩn mặc định, nút VI bật cho cả màn (vàng hoè khi bật)
• Vai trò màu: đỏ son = nút chính, triện đánh dấu (dự đoán, ô người lớn, ý tự đánh dấu); vàng hoè = đang chọn / đang ở (lớp lệch 4/5), đoạn hiện tại; lá tre chỉ cho bước đã xong. Không có đúng/sai ở Dừng lại nghĩ, Dự đoán, Quan sát, Câu hỏi mở
• Motion: mỗi màn một lượt lay (header → hình → thẻ → nút, xong ≤ 0,5 s); đổi đoạn / đổi bước: slide 360; chạm từ, mở câu trả lời mẫu, giải thích: rise 440; chọn / đánh dấu: stamp 520; +XP: pop 380. Không lặp, không giấy vụn. Giảm chuyển động: tắt hết, trạng thái đổi tức thì
• Không ô nhập chữ, không ghi âm, không chụp ảnh ở cả ba màn
• Token mới: typography.reading*, shape.folder_*, layout.scientist.*, layout.ipad.read_* / experiment_* (cần npm run export:swift)
• Tweak mỗi board: state, vi. Hình là giấy cắt tạm; chữ là chữ mẫu (content-editor soạn thật)'''

NOTES_101 = {
'Read': '''Đọc · read_passage (tweak state, vi)
• iPhone: thẻ sổ "Đoạn n/N" chiếm phần giữa: ảnh 150 → đoạn EN 17/1,55 + loa → phụ đề VI 14 (khi bật VI). Ảnh co giãn 150 → 104 khi đoạn dài cộng VI không đủ chỗ (lượt 3, chữ thật bài 4: đoạn 5 bật VI ảnh còn 108). Đoạn ≤ 55 từ EN; Dynamic Type lớn thì thân thẻ cuộn. Đáy: về đoạn trước 48 | chỉ báo đoạn | mũi tên 132 (đoạn cuối: "Từ vựng" 150)
• Chỉ báo: thanh 28 × 8 mỗi đoạn (iPhone 5 đoạn: 18 × 8), đã đọc lõm sẫm, hiện tại vàng hoè, chưa đọc lõm; ô thoi = Dừng lại nghĩ; chữ "Đoạn 2/5". VoiceOver "Đoạn 2 trên 5"
• Từ vựng in đậm: nút inline nền giấy lõm, đang mở nền vàng hoè. Chạm: mẩu giấy từ trượt lên ở đáy (iPhone: cả bề ngang; iPad: đáy cột chữ), có từ Phudu 28, nghĩa VI, định nghĩa EN + VI, loa, Đóng 48. Chạm ngoài cũng đóng. VoiceOver: "axis, từ vựng. Chạm để xem nghĩa"; mẩu giấy là dialog. Từ inline thấp hơn 48: ngoại lệ chữ trong câu, iOS nới vùng chạm dọc theo dòng (contentShape) và rotor Liên kết
• Dừng lại nghĩ: trang riêng giữa hai đoạn (không chồng lên đoạn), ảnh đoạn trước thu nhỏ trên (hiện cả ảnh, không cắt), câu hỏi + 2–3 hàng chọn có ảnh 3:2 (iPhone hàng 64, ảnh 84 × 56; iPad hàng 88, ảnh 120 × 80), chọn thì triện đỏ son "Đã chọn", không chấm, "Đọc tiếp" luôn bấm được
• Did you know?: iPhone là tag vàng hoè trên hàng tab của thẻ sổ (bên phải tab, vùng chạm 48), chạm mở mẩu giấy từ đáy như nghĩa từ (lượt 3: đoạn 53 từ + VI + thẻ fact tràn 844 khoảng 150); iPad giữ thẻ dưới đoạn (nhãn than tre)
• iPad ngang: cột chữ 640 trái (thẻ cao hết cột, hàng đoạn ở đáy), ảnh 444 × 420 phải, mũi tên 200 góc dưới phải. Dọc: ảnh 756 cao 300–560 trên, thẻ chữ theo nội dung (chữ trong ≤ 640), hàng đáy trái + mũi tên phải
• Motion: đổi đoạn slide 360 (cả thẻ và ảnh); mẩu giấy từ rise 440; chọn ở Dừng lại nghĩ stamp. Loa đang đọc tô vàng hoè. Giảm chuyển động: thay ngay''',
'Experiment': '''Thí nghiệm tại nhà · home_experiment (tweak state, vi)
• Bốn chặng trong thẻ sổ: 1 Chuẩn bị · 2 Dự đoán · 3 Làm (3–6 bước, mỗi bước một trang) · 4 Quan sát → Giải thích
• Chuẩn bị: tên thí nghiệm Phudu 20 + mục tiêu + loa; Đồ dùng 4 ô (iPhone 4 cột ô ~81, icon 48 trên ô 54; iPad một hàng ô 166–177, icon 96 trên ô 112), icon từ thư viện design/icons/materials/<material_id>.svg; dòng an toàn (khiên gỉ đồng); ô "Em làm cùng người lớn" (role checkbox, nhãn Bắt buộc chàm). Chưa đánh dấu: nút chính xám "Đánh dấu ô người lớn"; đánh dấu: triện đỏ son + lớp vàng hoè, nút "Tiếp: dự đoán". iPad thêm danh sách bước xem trước
• Dự đoán: câu hỏi + "Đoán thế nào cũng được"; 2–3 lựa chọn có ảnh 3:2 (iPhone hàng 64, ảnh 84 × 56; iPad 3 thẻ một hàng, ảnh cao 150). Chọn: triện + lớp vàng hoè. Nút "Bắt đầu làm"
• Làm: ảnh bước (iPhone 350 × 200; iPad ngang 712 × 460, dọc 756 × 470), thanh bước 28 × 8 "Bước 2/4", chữ bước + loa, nhãn gỉ đồng `adult.*` ("A grown-up holds the torch. You draw." + VI khi bật) ở bước cần người lớn. iPad: danh sách bước (xong lá tre, đang làm giấy sáng + ô vàng hoè, chưa làm lõm). Đáy: bước trước 48 | Làm sau | "Xong bước n"
• Quan sát: câu hỏi + "Em đã đoán" (giấy lõm, không đánh giá); lựa chọn như Dự đoán; nút xám tới khi chọn. Giải thích rise 440 dưới lựa chọn, có sơ đồ nhỏ; nút "Làm quiz"
• Làm sau: luôn cạnh nút chính ở Chuẩn bị, Dự đoán, Làm (iPhone 128, iPad 180 × 56); bỏ qua không mất sao, bài ghi "thí nghiệm để dành". VoiceOver "Làm sau. Bỏ qua thí nghiệm, không mất sao"
• Motion: đổi chặng / đổi bước slide 360; triện stamp 520; Giải thích rise. Giảm chuyển động: thay ngay''',
'OpenResponse': '''Câu hỏi mở · open_response (tweak state, vi)
• Vị trí: câu cuối của Quiz, sau 6 câu. Bộ đếm: 6 ô lõm sẫm (không màu đúng sai) + tròn vàng hoè; VoiceOver "Câu mở, sau 6 câu Quiz"
• Nghĩ: thẻ sổ "Câu hỏi mở · không chấm điểm" (hình 130 / 150 / 200, câu 19 + loa); "Gợi ý nghĩ" 2 mẩu giấy chấm đỏ son; thẻ gấp góc "Nói to câu trả lời của em cho người lớn nghe" (hình người lớn + bé). Nút "Xem câu trả lời mẫu" luôn bấm được (không bắt chờ)
• iPad: vùng câu trả lời giữ chỗ bằng ô giấy lõm có tờ gấp + dấu cộng ("Nghĩ xong rồi mở câu trả lời mẫu"), để mở ra không xô bố cục
• Câu mẫu (rise 440): thẻ sổ "Câu trả lời mẫu" ≤ 40 từ + loa; "Em đã nghĩ tới ý nào?" + chip +10 XP (pop, cố định, không phụ thuộc số ý); 2–3 ý là hàng role checkbox (iPhone 48, iPad 64), đánh dấu = triện đỏ son + lớp vàng hoè. iPhone thu câu hỏi (bỏ hình, bỏ loa, chữ 17), iPad dọc bỏ hình câu hỏi, để vừa khung khi bật VI (lượt 3, chữ thật)
• Nút "Tiếp" bấm được với 0 ý; iPad có dòng phản hồi "Em đánh dấu 2/3 ý. Suy nghĩ là đã giỏi!" / "Chưa nghĩ tới cũng không sao"
• Không ô nhập chữ, không ghi âm; chỉ lưu số ý đã đánh dấu trên máy cho Tổng kết
• Giảm chuyển động: câu mẫu hiện ngay, triện hiện ngay''',
}

def update_canvas():
    P = os.path.join(PROJECT, 'canvas.json')
    t = open(P).read(); d = json.loads(t)
    boards = d['boards']; order = d['order']; notes = d['notes']
    for k in list(boards):
        if k.startswith('Scientist-') and ('-iPad-' in k or k[len('Scientist-'):-8] in ('Read', 'Experiment', 'OpenResponse')):
            del boards[k]
    order[:] = [k for k in order if k in boards]
    for k in list(notes):
        if k.startswith('sk101'):
            del notes[k]
    notes['sk101Title'] = {'x': 0, 'y': Y0, 'text': 'Scientist · format bài SK-101: Đọc, Thí nghiệm tại nhà, Câu hỏi mở · iPhone, iPad dọc, iPad ngang · designer 02/12, chờ PM duyệt', 'kind': 'title1', 'maxW': 3200}
    notes['sk101Rules'] = {'x': 3170, 'y': Y0 + 250, 'w': 460, 'fill': 'purple', 'size': 'm', 'text': RULES_101}
    y = Y0 + 250
    for key, vn, _, _ in SCREENS:
        f = files(key)
        boards[f['S']] = {'x': 0, 'y': y, 'w': 390, 'h': 844, 'title': f'Scientist · {vn} · iPhone (SK-101)', 'radius': 24, 'is_interactive': True}
        boards[f['P']] = {'x': 470, 'y': y, 'w': 820, 'h': 1180, 'title': f'Scientist · {vn} · iPad dọc (SK-101)', 'radius': 24, 'is_interactive': True}
        boards[f['L']] = {'x': 1370, 'y': y, 'w': 1180, 'h': 820, 'title': f'Scientist · {vn} · iPad ngang (SK-101)', 'radius': 24, 'is_interactive': True}
        order += [f['S'], f['P'], f['L']]
        notes[f'sk101{key}'] = {'x': 2630, 'y': y, 'w': 480, 'fill': 'purple', 'size': 's', 'text': NOTES_101[key]}
        y += 1180 + 160
    for k in boards:
        assert os.path.exists(os.path.join(PROJECT, k)), k
    assert len(order) == len(set(order)) and set(order) == set(boards)
    out = json.dumps(d, ensure_ascii=False, indent=2)
    open(P, 'w').write(out)
    json.loads(open(P).read())
    print('canvas.json: boards', len(boards), 'notes', len(notes), 'end y', y)

if __name__ == '__main__':
    update_canvas()
