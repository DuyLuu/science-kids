from common import *
from gen_b import AGES, ag
from gen_c import NAMES, xp_chip

DOCK_H = 140

# Số đo lưới chọn ảnh, khớp token layout.ipad.grid.choice_picture.* (T18, designer 01/12).
# (rộng, cao) của thẻ; ảnh trong thẻ lùi INSET mỗi bên và phủ đầy ô ảnh (fill).
INSET = 12
COLUMN = {'P': (424, 184), 'L': (334, 148)}   # 3 lựa chọn Explorer, 2–3 Discoverer: ảnh 5:2, một cột
PAIR = (340, 210)                             # 2 lựa chọn Explorer: ảnh 17:10, một hàng
SQUARE = {'P': 177, 'L': 166}                 # 4 lựa chọn Explorer: ảnh 1:1, một hàng
TALL = {'P': (200, 250), 'L': (184, 230)}     # ≥ 4 lựa chọn Discoverer: ảnh 4:5; 4 ô một hàng co rộng về SQUARE
COL_GAP = 20; CELL_GAP = 16
CHOICES = ['2', '3', '4', '6 (Discoverer)']

def q_squares(count, cur):
    """Bộ đếm câu Discoverer như app: ô vuông 22, khe 6 (xong lá tre có dấu, hiện tại vàng hoè, còn lại lõm), trên chip giấy cao 56."""
    w = count * 22 + (count - 1) * 6 + 4
    rects = ''; ticks = ''
    for i in range(count):
        x = 2 + i * 28
        col = LA if i < cur else (VANG if i == cur else LOM)
        rects += f'<rect x="{x}" y="2" width="22" height="22" rx="2" fill="{col}"></rect>'
        if i < cur:
            ticks += f'<path d="M{x+6} 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'
    svg = f'<svg width="{w}" height="28" viewBox="0 0 {w} 28" role="img" aria-label="Câu {cur+1} trên {count}" style="display: block"><g {F}>{rects}</g>{ticks}</svg>'
    return f'<div style="height: 56px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; background: #FBF6EA; border-radius: 3px; {PAPER_SH}">{svg}</div>'

def q_pips(count, cur):
    """Chấm câu Explorer như app: ô 24 (hiện tại 30), khe 9; xong gỉ đồng, hiện tại vàng hoè, còn lại lõm. Không số."""
    s = ''
    for i in range(count):
        sz = 30 if i == cur else 24
        col = GI if i < cur else (VANG if i == cur else LOM)
        s += f'<span style="width: {sz}px; height: {sz}px; border-radius: 2px; background: {col}; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3)"></span>'
    return f'<div role="img" aria-label="Câu {cur+1} trên {count}" style="display: flex; align-items: center; gap: 9px">{s}</div>'

def quiz_header(age, cur_q=3, total=6, warm=False):
    cur, n = (0, 2) if warm else (cur_q - 1, total)
    if age == 'E':
        return header('E', right=f'<div style="display: flex; align-items: center; gap: 24px">{steps("E", 0 if warm else 3)}{q_pips(n, cur)}</div>', back_label='Thoát bài')
    return header('D', right=f'<div style="display: flex; align-items: center; gap: 24px">{steps("D", 0 if warm else 3)}{q_squares(n, cur)}</div>', back_label='Thoát bài')

def opt_style(st):
    if st == 'sel':
        return f'background: #FBF6EA; box-shadow: 5px 6px 0 {VANG}, 0 3px 4px rgba(91, 59, 23, 0.22);'
    if st == 'ok':
        return f'background: #FBF6EA; box-shadow: 5px 6px 0 {LA}, 0 3px 4px rgba(91, 59, 23, 0.22);'
    if st in ('hint1',):
        return f'background: #FBF6EA; {PAPER_SH};'
    if st in ('hint2', 'show'):
        return f'background: #F8E7BC; box-shadow: 0 7px 0 {VANG}, 0 8px 10px rgba(91, 59, 23, 0.22); translate: 0 -6px;'
    if st == 'fade':
        return f'background: #FBF6EA; {PAPER_SH}; opacity: 0.45;'
    return f'background: #FBF6EA; {PAPER_SH};'

def pic_option(age, p, w, h, st='', d=0, name=None):
    r = R(age)
    en, vi = NAMES[p]
    cls = 'e-lay e-press' + (' e-nudge' if st in ('hint1', 'hint2') else '')
    extra = ''
    if st == 'ok':
        extra = f'<span style="position: absolute; right: -10px; top: -12px">{seal(48 if age=="E" else 40, LA, label="Đúng")}</span>'
    if st == 'sel' and age == 'D':
        extra = stamp_sq(26, DO, 'Đã chọn')
    if st == 'wrong':
        extra = scrap(44 if age == 'E' else 40, 'right: 10px; top: 10px;')
    show_name = name if name is not None else (age == 'D')
    nm = f'<span style="font-size: 16px; font-weight: 700">{en}</span><span style="font-size: 13px; font-weight: 600; color: #4E4336; margin-top: -4px">{vi}</span>' if show_name else ''
    psz = min(w - 28, h - (70 if show_name else 28))
    pressed = 'true' if st in ('sel', 'ok') else 'false'
    return (f'<button aria-label="{en}" aria-pressed="{pressed}" class="{cls}" style="--d: {d}ms; position: relative; width: {w}px; height: {h}px; box-sizing: border-box; border: none; border-radius: {r}px; {opt_style(st)} cursor: pointer; padding: 12px 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; font-family: inherit; color: #1E1B18">{use(p, psz)}{nm}{extra}</button>')

def grid(items, cols, w, gap=16):
    return f'<div role="group" aria-label="Lựa chọn" style="display: grid; grid-template-columns: repeat({cols}, {w}px); gap: {gap}px; justify-content: center">{"".join(items)}</div>'

TINT = {'pic-parakeet': '#CFDCDD', 'pic-goldfish': '#BFD3D2', 'pic-dog': '#DCD6AE', 'pic-cat': '#E4D3B6', 'pic-butterfly': '#D6DDB8', 'pic-spider': '#D9CFB9'}
HAND = '<span aria-hidden="true" class="e-nudge" style="position: absolute; right: -70px; bottom: 4px; width: 76px; height: 100px; z-index: 4"><svg width="76" height="100" viewBox="-4 -2 72 94.2"><use href="#hint-hand"></use></svg></span>'

def pic_card(age, p, w, h, st='', d=0, multi=False):
    """Thẻ chọn ảnh iPad (T18): ảnh phủ ô ảnh (w − 24) × (h − 24), không để giấy trống. Discoverer: tên chồng góc dưới trái ảnh (như iPhone SK-043); multi_choice có ô đánh dấu góc trên phải."""
    r = R(age); ir = max(r - 6, 4)
    en, vi = NAMES[p]
    iw, ih = w - 2 * INSET, h - 2 * INSET
    cls = 'e-lay e-press' + (' e-nudge' if st in ('hint1', 'hint2') else '')
    look = 'sel' if (st == 'sel' and not multi) else st
    extra = ''
    if st == 'ok':
        extra = f'<span style="position: absolute; right: -10px; top: -12px">{seal(48 if age=="E" else 40, LA, label="Đúng")}</span>'
    if st == 'wrong':
        extra = scrap(44 if age == 'E' else 40, f'right: {INSET + 8}px; top: {INSET + 8}px;')
    if st == 'hint2' and age == 'E':
        extra += HAND
    if multi and st not in ('wrong',):
        on = st in ('sel', 'ok', 'show')
        bg = LA if st in ('ok', 'show') else (DO if on else '#E6D9BC')
        shb = 'box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3)' if on else 'box-shadow: inset 0 2px 4px rgba(91, 59, 23, 0.28)'
        tick = f'<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="{CHECK}" fill="#FBF6EA"></path></svg>' if on else ''
        if st != 'ok':
            extra += f'<span aria-hidden="true" class="{"e-stamp" if on else ""}" style="position: absolute; right: {INSET + 8}px; top: {INSET + 8}px; width: 28px; height: 28px; border-radius: 2px; background: {bg}; {shb}; display: flex; align-items: center; justify-content: center">{tick}</span>'
    name = ''
    if age == 'D':
        name = (f'<span aria-hidden="true" style="position: absolute; left: {INSET + 12}px; bottom: {INSET + 12}px; max-width: {iw - 24}px; padding: 4px 8px; border-radius: 3px; background: #FBF6EA; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3); '
                f'font-size: 17px; font-weight: 700; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{en}</span>')
    pic = use(p, int(min(ih * 0.94, iw * 0.94)))
    img = f'<span aria-hidden="true" style="display: flex; width: {iw}px; height: {ih}px; border-radius: {ir}px; overflow: hidden; background: {TINT.get(p, "#DDD3BC")}; align-items: center; justify-content: center">{pic}</span>'
    pressed = 'true' if st in ('sel', 'ok') else 'false'
    role = f'role="checkbox" aria-checked="{pressed}"' if multi else f'aria-pressed="{pressed}"'
    return (f'<button aria-label="{en}" {role} class="{cls}" style="--d: {d}ms; position: relative; width: {w}px; height: {h}px; flex-shrink: 0; box-sizing: border-box; border: none; border-radius: {r}px; {opt_style(look)} cursor: pointer; padding: {INSET}px; display: block; font-family: inherit; color: #1E1B18">'
            f'{img}{name}{extra}</button>')

PICK_E = ['pic-goldfish', 'pic-parakeet', 'pic-dog', 'pic-cat']
PICK_D = ['pic-parakeet', 'pic-dog', 'pic-goldfish', 'pic-cat']
PICK_D6 = ['pic-parakeet', 'pic-dog', 'pic-butterfly', 'pic-goldfish', 'pic-cat', 'pic-spider']

def pick_cells(o, age, n):
    """(rộng, cao, số cột, khe) theo số lựa chọn (T18)."""
    W = 712 if o == 'L' else 756
    if age == 'E' and n == 2:
        return PAIR[0], PAIR[1], 2, COL_GAP
    if n <= 3:  # Explorer 3; Discoverer 2–3: cột thẻ 5:2
        w, h = COLUMN[o]
        return w, h, 1, COL_GAP
    if age == 'E':
        return SQUARE[o], SQUARE[o], 4, CELL_GAP
    w, h = TALL[o]
    cols = 4 if n == 4 else 3
    w = min(w, (W - (cols - 1) * CELL_GAP) // cols)
    return w, h, cols, CELL_GAP

def multi_line():
    # chữ nháp designer; content-editor chốt chuỗi (D2)
    return '<p class="e-lay" style="--d: 120ms; margin: 0; font-size: 15px; font-weight: 600; line-height: 1.4; color: #4E4336">Chọn tất cả đáp án đúng.</p>'

def pick_grid(cards, w, cols, gap):
    if cols == 1:
        return f'<div role="group" aria-label="Lựa chọn" style="display: flex; flex-direction: column; align-items: center; gap: {gap}px">{"".join(cards)}</div>'
    return grid(cards, cols, w, gap)

def fmt_pick(o, age, states=None, warm=False, n=3):
    if age == 'E':
        n = min(n, 4)
        en, vi = 'Which one can fly?', 'Con nào biết bay?'
        ps = PICK_E[:n] if n != 2 else ['pic-parakeet', 'pic-dog']
        multi = False
    elif n >= 5:
        en, vi = 'Tap all the animals that can fly.', 'Chạm vào tất cả con vật biết bay.'
        ps = PICK_D6; multi = True
    else:
        en, vi = 'Which animal can fly?', 'Con vật nào biết bay?'
        ps = PICK_D[:n]; multi = False
    if states is None:
        states = ['sel', '', '', '', '', ''] if multi else [''] * len(ps)
    w, h, cols, gap = pick_cells(o, age, len(ps))
    cards = [pic_card(age, p, w, h, states[i], 200 + i * (50 if age == 'E' else 40), multi) for i, p in enumerate(ps)]
    return en, vi, (multi_line() if multi else ''), f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{pick_grid(cards, w, cols, gap)}</div>'

def dock(inner=''):
    return f'<div style="position: relative; height: {DOCK_H}px; flex-shrink: 0; display: flex; align-items: flex-end; justify-content: flex-end">{inner}</div>'

def check_btn(label='Kiểm tra'):
    """multi_choice (và arrange_board): nút mũi tên 360 không chữ như app, VoiceOver đọc "Kiểm tra"."""
    return primary('', BTN_W, age='D', label=label, d=360)

def next_arrow(age):
    """Nút sang câu: Explorer 220 (khoang chỉ có mũi tên), Discoverer 300 trong phiếu; VoiceOver "Câu tiếp"."""
    return primary('', 220 if age == 'E' else 300, age=age, label='Câu tiếp', d=300)

def result_sheet(kind):
    """Discoverer: phiếu kết quả trượt lên trong khoang đáy, mũi tên Câu tiếp đúng chỗ nút Kiểm tra (như IPadResultSheet).
    kind 'ok': triện Đúng + lời giải thích + loa; 'show' (hết lượt): linh vật + đáp án + loa."""
    r = R('D')
    if kind == 'ok':
        mark = seal(56, LA, label='Đúng', d=200)
        text = ('<span style="font-size: 19px; font-weight: 700; line-height: 1.3">Parakeets and butterflies have wings.</span>'
                '<span style="font-size: 14px; line-height: 1.38; color: #4E4336">Vẹt và bướm đều có cánh.</span>')
        chip = f'<span style="position: absolute; right: 18px; top: -18px">{tag("+10 XP", bg=VANG, fg=INK, fs=16)}</span>'
    else:
        mark = mascot(64, 'm-think')
        text = ('<span style="font-size: 19px; font-weight: 700; line-height: 1.3">The answer is the parakeet and the butterfly.</span>'
                '<span style="font-size: 14px; line-height: 1.38; color: #4E4336">Đáp án là vẹt và bướm.</span>')
        chip = ''
    spk = speaker(56, DIEP, INK, 'Nghe lời giải thích')
    return (f'<div class="e-rise" role="status" style="position: absolute; left: 0; right: 0; bottom: 0; min-height: {DOCK_H}px; box-sizing: border-box; background: {GIAY}; border-radius: {r}px; box-shadow: 0 -2px 4px rgba(91, 59, 23, 0.16), 0 4px 8px rgba(91, 59, 23, 0.22); padding: 16px 16px 14px 20px; display: flex; align-items: center; gap: 16px">'
            f'{chip}{mark}<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">{text}</div>{spk}{next_arrow("D")}</div>')

def feedback_slip():
    """Sai lần 1 Discoverer: mẩu giấy gập trong khoang đáy, không nút (chạm thẻ khác là trả lời lại, SK-043)."""
    return (f'<div class="e-rise" role="status" style="position: absolute; left: 0; bottom: 0; max-width: calc(100% - 380px); box-sizing: border-box; background: {GIAY}; border-radius: 3px; {PAPER_SH}; padding: 14px 20px 14px 14px; display: flex; align-items: center; gap: 14px">'
            f'<span style="position: relative; display: block; width: 48px; height: 48px; flex-shrink: 0">{scrap(46, "left: 0; top: 0;")}</span>'
            f'<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 19px; font-weight: 700; line-height: 1.3">Not quite. Which one has wings?</span>'
            f'<span style="font-size: 14px; line-height: 1.38; color: #4E4336">Chưa đúng. Con nào có cánh?</span></div></div>')

def qlead(o, age, en, vi, face='m-talk', spk_active=False, below='', label='Nghe lại câu hỏi'):
    return lead_block(o, age, en, vi, face, spk_active, below, speaker_label=label)

def instr(text):
    return f'<span class="e-lay" style="--d: 120ms; align-self: flex-start">{tag(text, bg=GIAY, fg=INK, rot=-1, fs=15)}</span>'

def photo(href, h, alt, age):
    r = R(age)
    return f'<div class="e-lay" role="img" aria-label="{alt}" style="--d: 140ms; flex-shrink: 0; height: {h}px; border-radius: {r}px; overflow: hidden; background: #FBF6EA; {PAPER_SH}; padding: 8px; box-sizing: border-box"><div style="width: 100%; height: 100%; border-radius: {max(r-4,4)}px; overflow: hidden">{art(href, "100%", "100%")}</div></div>'

def layout(o, age, head, lead_html, content_html, dock_html, lead_below_L=''):
    if o == 'L':
        lead = lead_html + lead_below_L
        content = content_html + dock_html
    else:
        lead = lead_html
        content = content_html + dock_html
    return frame(o, head + zones(o, lead, content, lead_label='Câu hỏi', content_label='Lựa chọn'))

# ---------- định dạng ----------
def text_option(t, vi, st, w, d):
    extra = stamp_sq(26, DO) if st == 'sel' else ''
    return (f'<button aria-pressed="{"true" if st=="sel" else "false"}" class="e-lay e-press" style="--d: {d}ms; position: relative; width: {w}px; min-height: 76px; box-sizing: border-box; border: none; border-radius: 10px; {opt_style(st)} cursor: pointer; padding: 10px 18px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; font-family: inherit; color: #1E1B18; text-align: left">'
            f'<span style="font-size: 19px; font-weight: 700">{t}</span><span style="font-size: 14px; color: #4E4336">{vi}</span>{extra}</button>')

def fmt_text(o, age):
    en, vi = 'What is a dolphin?', 'Cá heo là con gì?'
    W = 712 if o == 'L' else 756
    w = (W - 16) // 2
    opts = [text_option('a fish', 'một loài cá', '', w, 220), text_option('a mammal', 'một loài thú', '', w, 260), text_option('a bird', 'một loài chim', '', w, 300), text_option('an insect', 'một loài côn trùng', '', w, 340)]
    c = photo('art-dolphin', 300 if o == 'L' else 380, 'Cá heo nhảy trên biển', 'D') + '<div style="flex: 1"></div>' + grid(opts, 2, w)
    return en, vi, '', c

def fmt_tf(o, age):
    E = age == 'E'
    en, vi = ('A goldfish can walk.', 'Cá vàng biết đi.')
    W = 712 if o == 'L' else 756
    tg = 20 if E else 12  # khe hai thẻ: app Discoverer Space.s12 (372 dọc / 350 ngang)
    w = (W - tg) // 2
    # SK-112 T30 (designer 02/12): Discoverer theo app — thẻ 210 = illustration(150) × 1,4, ngón tay 120
    # (illustration(86)) ở trên, một chữ theo ngôn ngữ câu (Typography.title: Phudu 21/900) ở dưới, khe 6.
    # Explorer giữ thẻ 150, ngón tay 104, không chữ (T14, IPadQuizMetrics.trueFalseHeight).
    hh = 150 if E else 210
    def tf(up, st):
        extra = stamp_sq(28, DO) if st == 'sel' else ''
        if E:
            inner = use("thumb-up" if up else "thumb-down", 104)
            flow = 'align-items: center; justify-content: center'
        else:
            inner = (f'{use("thumb-up" if up else "thumb-down", 120)}'
                     f'<span style="font-family: \'Phudu\', sans-serif; font-size: 21px; font-weight: 900; line-height: 1.1; text-transform: none">{"True" if up else "False"}</span>')
            flow = 'flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px'
        return (f'<button aria-label="{"Đúng" if up else "Sai"}" aria-pressed="{"true" if st=="sel" else "false"}" class="e-lay e-press" style="--d: {260 if up else 310}ms; position: relative; width: {w}px; height: {hh}px; box-sizing: border-box; border: none; border-radius: {R(age)}px; {opt_style(st)} cursor: pointer; display: flex; {flow}; font-family: inherit; color: #1E1B18">'
                f'{inner}{extra}</button>')
    c = photo('art-dolphin', 300 if o == 'L' else 400, 'Cá vàng trong nước', age).replace('art-dolphin', 'art-dolphin')
    c = (f'<div class="e-lay" role="img" aria-label="Cá vàng" style="--d: 140ms; flex: 1; min-height: 0; max-height: {360 if o=="L" else 440}px; border-radius: {R(age)}px; background: #D5DEE6; {PAPER_SH}; display: flex; align-items: center; justify-content: center">{use("pic-goldfish", 260 if o=="L" else 320)}</div>'
         f'<div style="display: flex; gap: {tg}px; justify-content: center">{tf(True, "")}{tf(False, "")}</div>')
    return en, vi, '', c

def fmt_order(o, age):
    E = age == 'E'
    en, vi = ('Put the frog\'s life in order.', 'Xếp đời con ếch theo thứ tự.')
    seq = ['pic-eggs', 'pic-tadpole', 'pic-froglet', 'pic-frog']
    s = 140 if o == 'L' else 150
    placed = ['pic-eggs', 'pic-tadpole', None, None]
    slots = ''
    for i in range(4):
        p = placed[i]
        num = f'<span style="position: absolute; left: 8px; top: 6px; font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900; color: #4E4336">{i+1}</span>'
        if p:
            slots += f'<div style="position: relative; width: {s}px; height: {s}px; border-radius: {R(age)}px; background: #FBF6EA; {PAPER_SH}; display: flex; align-items: center; justify-content: center">{num}{use(p, s-36)}</div>'
        else:
            st = f'background: #F8E7BC; box-shadow: 0 7px 0 {VANG}, 0 8px 10px rgba(91, 59, 23, 0.22); translate: 0 -4px;' if (i == 2) else SUNKEN + ';'
            slots += f'<div style="position: relative; width: {s}px; height: {s}px; border-radius: {R(age)}px; {st}">{num}</div>'
        if i < 3:
            slots += f'<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="{ARROW}" fill="#C9B993"></path></svg>'
    row = f'<div class="e-lay" role="list" aria-label="Thứ tự" style="--d: 160ms; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 18px 0; background: #F7EFDD; border-radius: {R(age)}px; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.18)">{slots}</div>'
    pool = [('pic-frog', ''), ('pic-eggs', 'hole'), ('pic-froglet', ''), ('pic-tadpole', 'hole')]
    cells = ''
    for i, (p, st) in enumerate(pool):
        if st == 'hole':
            cells += f'<div aria-hidden="true" style="width: {s}px; height: {s}px; border-radius: {R(age)}px; {SUNKEN}"></div>'
        else:
            cells += pic_option(age, p, s, s + (0 if E else 30), '', 260 + i * 40)
    c = row + '<div style="flex: 1"></div>' + f'<div role="group" aria-label="Thẻ để xếp" style="display: flex; justify-content: center; gap: 24px">{cells}</div><div style="flex: 1"></div>'
    return en, vi, '', c

def fmt_chart(o, age):
    en, vi = 'Which animal has the most legs?', 'Con nào có nhiều chân nhất?'
    data = [('pic-parakeet', 2, VANG), ('pic-dog', 4, GI), ('pic-butterfly', 6, DO), ('pic-spider', 8, CHAM)]
    W = 712 if o == 'L' else 756
    ch = 300 if o == 'L' else 360
    bw = 96
    colw = (W - 80) // 4
    bars = ''
    for i, (p, n, col) in enumerate(data):
        bh = int((ch - 40) * n / 8)
        bars += (f'<div style="width: {colw}px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px">'
                 f'<span style="font-family: \'Phudu\', sans-serif; font-size: 22px; font-weight: 900">{n}</span>'
                 f'<div class="e-grow" style="--d: {200+i*60}ms; width: {bw}px; height: {bh}px; border-radius: 4px 4px 0 0; background: {col}; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.3)"></div></div>')
    grid_lines = ''.join(f'<div style="position: absolute; left: 56px; right: 16px; bottom: {16 + int((ch-40)*k/8)}px; height: 2px; background: #E2D4B4"></div><span style="position: absolute; left: 20px; bottom: {6 + int((ch-40)*k/8)}px; font-size: 13px; font-weight: 600; color: #4E4336">{k}</span>' for k in (0, 2, 4, 6, 8))
    chart = (f'<div class="e-lay" role="img" aria-label="Biểu đồ số chân: vẹt 2, chó 4, bướm 6, nhện 8" style="--d: 140ms; position: relative; height: {ch}px; background: #FBF6EA; border-radius: 10px; {PAPER_SH}; padding: 16px 16px 16px 56px; box-sizing: border-box">{grid_lines}'
             f'<div style="position: relative; height: 100%; display: flex; align-items: flex-end; justify-content: space-around">{bars}</div></div>')
    w = colw
    opts = [pic_option('D', p, w, 168, '', 300 + i * 40) for i, (p, n, c_) in enumerate(data)]
    c = chart + f'<div style="display: grid; grid-template-columns: repeat(4, {w}px); gap: 0; justify-content: space-around; padding-left: 40px">{"".join(opts)}</div>'
    return en, vi, '', c

def fmt_fill(o, age):
    en, vi = 'Pick the missing word.', 'Chọn từ còn thiếu.'
    blank = f'<span style="display: inline-flex; align-items: center; justify-content: center; min-width: 150px; height: 52px; margin: 0 6px; vertical-align: middle; border-radius: 3px; background: #F8E7BC; box-shadow: 0 5px 0 {VANG}; font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900; color: #1E1B18">wings</span>'
    sent = (f'<div class="e-lay" style="--d: 140ms; display: flex; align-items: center; gap: 20px; background: #FBF6EA; border-radius: 10px; {PAPER_SH}; padding: 18px 22px">'
            f'<div role="img" aria-label="Con cò bay" style="width: 170px; height: 150px; flex-shrink: 0; border-radius: 6px; overflow: hidden">{art("art-egret", 170, 150)}</div>'
            f'<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 30px; font-weight: 700; line-height: 1.6">Birds use their{blank}to fly.</span><span style="font-size: 17px; color: #4E4336">Chim dùng <b style="color: #1E1B18">cánh</b> để bay.</span></div></div>')
    chips = ''
    for i, (wd, st) in enumerate([('fins', ''), ('wings', 'used'), ('paws', ''), ('tails', '')]):
        if st == 'used':
            chips += f'<div aria-hidden="true" style="width: 160px; height: 72px; border-radius: 3px; {SUNKEN}"></div>'
        else:
            chips += f'<button class="e-lay e-press" style="--d: {260+i*40}ms; width: 160px; height: 72px; border: none; border-radius: 3px; background: #FBF6EA; {PAPER_SH}; cursor: pointer; font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900; color: #1E1B18">{wd}</button>'
    c = sent + '<div style="flex: 1"></div>' + f'<div role="group" aria-label="Từ để chọn" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px">{chips}</div><div style="flex: 1"></div>'
    return en, vi, '', c

FORMATS = ['chọn ảnh', 'chọn chữ', 'Đúng/Sai', 'order_sequence', 'picture_bar_chart', 'điền từ']
E_FORMATS = {'chọn ảnh': fmt_pick, 'Đúng/Sai': fmt_tf, 'order_sequence': fmt_order}
D_FORMATS = {'chọn ảnh': fmt_pick, 'chọn chữ': fmt_text, 'Đúng/Sai': fmt_tf, 'order_sequence': fmt_order, 'picture_bar_chart': fmt_chart, 'điền từ': fmt_fill}

def quiz(o, age_name, fmt, choices='3'):
    age = ag(age_name)
    table = E_FORMATS if age == 'E' else D_FORMATS
    f = table.get(fmt, fmt_pick)
    n = int(choices.split()[0])
    if f is fmt_pick:
        en, vi, ins, content = fmt_pick(o, age, n=n)
    else:
        en, vi, ins, content = f(o, age)
    head = quiz_header(age)
    lead = qlead(o, age, en, vi, below=ins)
    multi = f is fmt_pick and age == 'D' and n >= 5
    dk = dock(check_btn() if multi else '')
    return layout(o, age, head, lead, content, dk)

def result(o, age_name, state):
    age = ag(age_name)
    head = quiz_header(age)
    if age == 'E':
        if state.startswith('đúng'):
            sts = ['fade', 'ok', 'fade']; face = 'm-happy'; en, vi = 'Yes! A parakeet can fly.', 'Đúng rồi! Vẹt biết bay.'; dk = dock(next_arrow('E'))
        elif state.startswith('sai'):
            sts = ['wrong', 'hint1', '']; face = 'm-think'; en, vi = 'A fish has fins, not wings.', 'Cá có vây, không có cánh.'; dk = dock()
        else:
            sts = ['wrong', 'hint2', 'wrong']; face = 'm-think'; en, vi = 'Look for wings and feathers!', 'Tìm con có cánh và lông vũ nhé!'; dk = dock()
        _, _, ins, content = fmt_pick(o, 'E', sts, n=3)
        lead = qlead(o, 'E', en, vi, face, spk_active=not state.startswith('đúng'))
        return layout(o, 'E', head, lead, content, dk)
    if state.startswith('đúng'):
        sts = ['ok', '', 'ok', '', '', '']; face = 'm-happy'; dk = dock(result_sheet('ok'))
    elif state.startswith('sai'):
        sts = ['sel', 'wrong', 'sel', '', '', '']; face = 'm-think'; dk = dock(feedback_slip() + f'<span style="position: relative">{check_btn()}</span>')
    else:
        sts = ['show', 'fade', 'show', 'fade', 'fade', 'fade']; face = 'm-think'; dk = dock(result_sheet('show'))
    en, vi, ins, content = fmt_pick(o, 'D', sts, n=6)
    wrong = state.startswith('sai')
    lead = qlead(o, 'D', en, vi, face, spk_active=wrong, below=ins, label='Nghe gợi ý' if wrong else 'Nghe lại câu hỏi')
    return layout(o, 'D', head, lead, content, dk)

def warmup(o, age_name):
    age = ag(age_name)
    head = quiz_header(age, warm=True)
    if age == 'E':
        en, vi = 'Do you remember? Which one is a bird?', 'Con còn nhớ không? Con nào là chim?'
        w, h = COLUMN[o]
        cards = [pic_card('E', p, w, h, '', 200 + i * 50) for i, p in enumerate(['pic-dog', 'pic-parakeet', 'pic-goldfish'])]
        content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{pick_grid(cards, w, 1, COL_GAP)}</div>'
        lead = qlead(o, 'E', en, vi, below=f'<span class="e-lay" style="--d: 120ms; align-self: flex-start">{tag("Nhớ lại", bg=GI, fg=GIAY, fs=15)}</span>')
        return layout(o, 'E', head, lead, content, dock())
    en, vi = 'Animals need food, water and air to live.', 'Động vật cần thức ăn, nước và không khí để sống.'
    _, _, _, content = fmt_fill(o, 'D')
    content = content.replace('Birds use their', 'Animals need food, water and').replace('>wings<', '>air<', 1).replace('to fly.', 'to live.').replace('Chim dùng <b style="color: #1E1B18">cánh</b> để bay.', 'Động vật cần thức ăn, nước và <b style="color: #1E1B18">không khí</b> để sống.')
    content = content.replace('>fins<', '>food<').replace('>paws<', '>water<').replace('>tails<', '>light<')
    lead = qlead(o, 'D', 'Remember Year 2? Pick the missing word.', 'Nhớ lại Year 2: chọn từ còn thiếu.', below=f'<span class="e-lay" style="--d: 120ms; align-self: flex-start">{tag("Nhớ lại", bg=GI, fg=GIAY, fs=15)}</span>')
    return layout(o, 'D', head, lead, content, dock())

if __name__ == '__main__':
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        on = 'dọc' if o == 'P' else 'ngang'
        build(f'iPad-Quiz-{nm}.dc.html', f'iPad {on} · Quiz · mọi định dạng',
              [('age', AGES, 'Discoverer'), ('format', FORMATS, 'chọn ảnh'), ('choices', CHOICES, '3')], lambda a, f, c, o=o: quiz(o, a, f, c),
              'SK-112 D · Quiz; Explorer chỉ có chọn ảnh, Đúng/Sai, order_sequence (định dạng khác hiện chọn ảnh); choices chỉ đổi chọn ảnh (T18: 2–3 cột thẻ 5:2, Explorer 2 hàng 17:10, 4 ô vuông/ô đứng, 6 = multi_choice Discoverer)')
        build(f'iPad-QuizResult-{nm}.dc.html', f'iPad {on} · Quiz · phiếu kết quả và gợi ý SK-084',
              [('age', AGES, 'Discoverer'), ('state', ['đúng · phiếu kết quả', 'sai lần 1', 'gợi ý bậc 2 / hiện đáp án'], 'đúng · phiếu kết quả')], lambda a, s, o=o: result(o, a, s), 'SK-112 D · phiếu kết quả')
        build(f'iPad-Warmup-{nm}.dc.html', f'iPad {on} · Khởi động',
              [('age', AGES, 'Discoverer')], lambda a, o=o: warmup(o, a), 'SK-112 D · Khởi động')
