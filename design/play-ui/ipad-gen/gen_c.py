from common import *
from gen_b import AGES, ag, lesson_header, LESSON, LESSON_SUB

G = {'walk': dict(en='Walks', vi='Biết đi', color=GI, deep=GI_D, text=GIAY, pic='art-buffalo'),
     'fly': dict(en='Flies', vi='Biết bay', color=VANG, deep=VANG_D, text=INK, pic='art-egret'),
     'swim': dict(en='Swims', vi='Biết bơi', color=CHAM, deep=CHAM_D, text=GIAY, pic='art-dolphin')}
NAMES = {'pic-dog': ('Dog', 'Con chó'), 'pic-cat': ('Cat', 'Con mèo'), 'pic-spider': ('Spider', 'Con nhện'), 'pic-parakeet': ('Parakeet', 'Vẹt'),
         'pic-butterfly': ('Butterfly', 'Bướm'), 'pic-goldfish': ('Goldfish', 'Cá vàng'), 'pic-tadpole': ('Tadpole', 'Nòng nọc'), 'pic-crab': ('Crab', 'Con cua'),
         'pic-eggs': ('Frog eggs', 'Trứng ếch'), 'pic-froglet': ('Froglet', 'Ếch con'), 'pic-frog': ('Frog', 'Con ếch')}

def basket_svg(g, w, show_label=True, label_mode='both', discs=(), closed=False, lit=False, dim=False, cls=''):
    """Giỏ giấy, khung 190 × 300 (như Explorer-Play-OneBasket), phóng theo w."""
    h = round(w * 300 / 190)
    c = G[g]
    sc = w / 190
    lit_css = f'filter: drop-shadow(6px 8px 0 {VANG}); translate: 0 -6px;' if lit else ''
    dim_css = 'opacity: 0.4;' if dim else ''
    disc_html = ''
    if discs and not closed:
        ds = max(40, round(54 * sc * 1.05))
        disc_html = f'<span style="position: absolute; left: 0; right: 0; top: {round(4*sc)}px; display: flex; justify-content: center; gap: 2px">' + ''.join(
            f'<span style="width: {ds}px; height: {ds}px; border-radius: 50%; background: #FBF6EA; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.3); display: flex; align-items: center; justify-content: center">{use(d, round(ds*0.8))}</span>' for d in discs) + '</span>'
    lid = ''
    if closed:
        lid = (f'<g {F}><ellipse cx="95" cy="48" rx="98" ry="25" fill="{c["deep"]}"></ellipse></g><g {F}><ellipse cx="95" cy="41" rx="90" ry="20" fill="{c["color"]}"></ellipse></g><g {F}><rect x="76" y="20" width="38" height="16" rx="8" fill="{c["deep"]}"></rect></g>')
    rim = '' if closed else f'<g {F}><ellipse cx="95" cy="50" rx="93" ry="22" fill="#C9B993"></ellipse></g><ellipse cx="95" cy="54" rx="82" ry="15" fill="#B3A27C"></ellipse>'
    body = (f'<g {F}><path d="M2 50 A93 22 0 0 0 188 50 L188 280 Q188 300 168 300 L22 300 Q2 300 2 280 Z" fill="{c["color"]}"></path></g>'
            f'<path d="M2 50 A93 22 0 0 0 188 50 L188 60 A93 22 0 0 1 2 60 Z" fill="{c["deep"]}"></path>'
            f'<g {F}><rect x="25" y="86" width="140" height="112" rx="12" fill="#FBF6EA"></rect></g>'
            f'<svg x="29" y="90" width="132" height="104" viewBox="0 0 140 110" preserveAspectRatio="xMidYMid slice"><use href="#{c["pic"]}"></use></svg>')
    lab = ''
    if show_label:
        fs1 = max(14, round(26 * sc)) if w >= 150 else 16
        fs2 = max(12, round(15 * sc)) if w >= 150 else 12
        sub = f'<span style="font-size: {fs2}px; font-weight: 600; line-height: 1.2">{c["vi"]}</span>' if label_mode == 'both' else ''
        lab = (f'<span style="position: absolute; left: 6px; right: 6px; top: {round(204*sc)}px; height: {round(70*sc)}px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; text-align: center; color: {c["text"]}">'
               f'<span style="font-family: \'Phudu\', sans-serif; font-size: {fs1}px; font-weight: 900; line-height: 1.05">{c["en"]}</span>{sub}</span>')
    seal_html = ''
    if closed:
        ss = max(30, round(56 * sc))
        seal_html = f'<span style="position: absolute; right: {-round(8*sc)}px; top: {round(70*sc)}px">{seal(ss, LA, d=420)}</span>'
    return (f'<div class="{cls}" style="position: relative; width: {w}px; height: {h}px; flex-shrink: 0; {lit_css}{dim_css}">'
            f'<svg width="{w}" height="{h}" viewBox="0 0 190 300" aria-hidden="true" style="position: absolute; left: 0; top: 0; overflow: visible">{rim}{body}{lid}</svg>{disc_html}{lab}{seal_html}</div>')

def basket_button(g, w, label, **kw):
    return f'<button aria-label="{label}" class="e-press" style="padding: 0; border: none; background: transparent; cursor: pointer; font-family: inherit">{basket_svg(g, w, **kw)}</button>'

def card(age, p, w, h, state='', name=True, d=0):
    """Thẻ trên kệ. state: '', 'hole', 'lit', 'wrong', 'lifted'."""
    r = R(age)
    if state == 'hole':
        return f'<div aria-hidden="true" style="width: {w}px; height: {h}px; border-radius: {r}px; {SUNKEN}"></div>'
    en, vi = NAMES[p]
    st = PAPER_SH + ';'
    cls = 'e-lay e-press'
    if state == 'lit':
        st = f'background: #F8E7BC; box-shadow: 0 7px 0 {VANG}, 0 8px 10px rgba(91, 59, 23, 0.22); translate: 0 -6px;'
        cls += ' e-nudge'
    elif state == 'lifted':
        st = f'box-shadow: 8px 10px 0 rgba(226, 165, 42, 0.85), 0 10px 14px rgba(91, 59, 23, 0.3); rotate: -3deg; scale: 1.08; z-index: 3;'
    bg = '' if state == 'lit' else 'background: #FBF6EA;'
    psz = min(w - 30, h - (52 if name else 24))
    nm = f'<span style="font-size: 16px; font-weight: 700; line-height: 1.15">{en}</span>' if name else ''
    sc_ = scrap(40, 'right: 8px; top: 8px;') if state == 'wrong' else ''
    return (f'<button aria-label="{en}" class="{cls}" style="--d: {d}ms; position: relative; width: {w}px; height: {h}px; box-sizing: border-box; border: none; border-radius: {r}px; {bg}{st} cursor: pointer; padding: 10px 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font-family: inherit; color: #1E1B18">'
            f'{use(p, psz)}{nm}{sc_}</button>')

def shelf(age, items, cols, w, h, gap=16, label='Kệ thẻ'):
    cells = ''.join(card(age, p, w, h, st, name=(age == 'D'), d=200 + i * 30) if st != 'hole' else card(age, p, w, h, 'hole') for i, (p, st) in enumerate(items))
    return f'<div role="group" aria-label="{label}" style="display: grid; grid-template-columns: repeat({cols}, {w}px); gap: {gap}px; justify-content: center; align-content: center">{cells}</div>'

def xp_chip(stamped=False):
    st = f'{seal(30, LA, d=300)}' if stamped else f'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" fill="{VANG}"></path></svg>'
    return f'<div role="img" aria-label="Thêm 10 điểm kinh nghiệm" style="height: 56px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 8px; background: #FBF6EA; border-radius: 3px; {PAPER_SH}; font-family: \'Phudu\', sans-serif; font-size: 24px; font-weight: 900; flex-shrink: 0">{st}+10 XP</div>'

def play_header(age, done=False):
    if age == 'E':
        return header('E', right=steps('E', 2), back_label='Quay lại phần học')
    # như phone: Chơi không in tên bài; bước có nhãn, chip XP bên phải
    right = f'<div style="display: flex; align-items: center; gap: 24px">{steps("D", 2)}{xp_chip(done)}</div>'
    return header('D', right=right, back_label='Quay lại phần học')

def say_row(o, age, en, vi, face='m-talk', spk_active=False, label='Nghe lại'):
    ms = 96 if age == 'E' else 84
    return (f'<div class="e-lay" style="--d: 60ms; display: flex; align-items: flex-end; gap: 10px; flex-shrink: 0">{mascot(ms, face, True)}'
            f'{bubble(age, en, vi, "left", True, spk_active, speaker_label=label, fs=20 if age=="E" else 18)}</div>')

def tagnum(t):
    return f'<span style="position: absolute; left: -6px; top: -10px; z-index: 2">{tag(t, bg=GIAY, fg=INK, fs=15)}</span>'

# ---------- Explorer · một giỏ ----------
def one_basket(o, state):
    age = 'E'
    head = play_header('E')
    if state.startswith('1'):
        en, vi = 'Which animals walk? Put them in the basket.', 'Con nào biết đi? Cho vào giỏ nhé.'
        discs = (); items = [('pic-parakeet', ''), ('pic-dog', ''), ('pic-goldfish', ''), ('pic-cat', ''), ('pic-butterfly', ''), ('pic-spider', '')]
        face = 'm-talk'; spk = True
    elif state.startswith('4'):
        en, vi = 'Look! Does it have wings?', 'Em nhìn xem, nó có cánh không?'
        discs = ('pic-dog',); items = [('pic-parakeet', 'wrong'), ('pic-dog', 'hole'), ('pic-goldfish', ''), ('pic-cat', 'lit'), ('pic-butterfly', ''), ('pic-spider', 'lit')]
        face = 'm-think'; spk = True
    else:
        en, vi = 'You sorted them all!', 'Con xếp xong hết rồi!'
        face = 'm-happy'; spk = False
    if state.startswith('8'):
        trio = ''.join(f'<div style="position: relative">{tagnum(f"{i+1}/3")}{basket_svg(g, 120 if o=="L" else 160, closed=True, show_label=False)}</div>' for i, g in enumerate(['walk', 'fly', 'swim']))
        stage = f'<div role="img" aria-label="Ba giỏ đã đủ" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 24px">{trio}</div>'
        nxt = primary('', 280, age='E', label='Sang phần Quiz', d=200, nudge=True, cls='e-rise e-press')
        if o == 'L':
            lead = say_row(o, age, en, vi, face) + stage
            content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{nxt}</div>'
            return frame(o, head + zones(o, lead, content, lead_w=STAGE_L, lead_label='Giỏ'))
        lead = say_row(o, age, en, vi, face)
        content = stage + f'<div style="height: 260px; display: flex; align-items: center; justify-content: center">{nxt}</div>'
        return frame(o, head + zones(o, lead, content))
    ow = 240; mw = 88
    wait_b = ''.join(f'<div style="position: relative">{tagnum(t)}<div style="opacity: 0.45">{basket_svg(g, mw, show_label=False)}</div></div>' for g, t in (('fly', '2/3'), ('swim', '3/3')))
    open_b = f'<div style="position: relative">{tagnum("1/3")}{basket_button("walk", ow, "Giỏ Biết đi, đang mở, 1 trên 3", discs=discs, label_mode="both")}</div>'
    stage = (f'<div class="e-lay" style="--d: 120ms; flex: 1; display: flex; align-items: flex-end; justify-content: center; gap: 28px; padding-bottom: 12px">'
             f'<div aria-hidden="true" style="width: {mw}px"></div>{open_b}<div role="img" aria-label="Giỏ chờ: Biết bay, Biết bơi" style="display: flex; flex-direction: column; gap: 22px">{wait_b}</div></div>')
    if o == 'L':
        lead = say_row(o, age, en, vi, face, spk) + stage
        content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{shelf("E", items, 3, 190, 180, 18)}</div>'
        return frame(o, head + zones(o, lead, content, lead_w=STAGE_L, lead_label='Lời và giỏ', content_label='Kệ hình'))
    lead = say_row(o, age, en, vi, face, spk)
    content = stage + f'<div style="display: flex; justify-content: center; padding-top: 8px">{shelf("E", items, 3, 200, 180, 18)}</div>'
    return frame(o, head + zones(o, lead, content, content_label='Giỏ và kệ hình'))

# ---------- Discoverer · mọi giỏ ----------
DCARDS = ['pic-dog', 'pic-parakeet', 'pic-goldfish', 'pic-spider', 'pic-butterfly', 'pic-tadpole', 'pic-cat']
def sort_all(o, state):
    age = 'D'
    done = state.startswith('9')
    head = play_header('D', done)
    bw = 136 if o == 'L' else 196
    discs = {'walk': (), 'fly': (), 'swim': ()}
    lit = None; dimmed = False; items = [(p, '') for p in DCARDS]
    en, vi = 'Look at each animal. Which basket fits it?', 'Em xem từng con vật. Con đó hợp với giỏ nào?'
    face = 'm-talk'; spk = False; zoom = False
    if state.startswith('2'):
        zoom = True; en, vi = 'Which basket fits the parakeet?', 'Vẹt hợp với giỏ nào?'
        items[1] = ('pic-parakeet', 'hole')
    elif state.startswith('7'):
        discs = {'walk': ('pic-dog',), 'fly': (), 'swim': ('pic-goldfish',)}
        items[0] = ('pic-dog', 'hole'); items[2] = ('pic-goldfish', 'hole'); items[1] = ('pic-parakeet', 'wrong')
        lit = 'fly'; dimmed = True; face = 'm-think'; spk = True
        en, vi = 'Look! Does it have wings?', 'Em nhìn xem, nó có cánh không?'
    elif done:
        discs = {'walk': ('pic-dog', 'pic-spider', 'pic-cat'), 'fly': ('pic-parakeet', 'pic-butterfly'), 'swim': ('pic-goldfish', 'pic-tadpole')}
        items = [(p, 'hole') for p in DCARDS]
        en, vi = 'Great sorting!', 'Em xếp giỏi lắm!'; face = 'm-happy'
    bs = ''
    for g in ['walk', 'fly', 'swim']:
        lt = (lit == g) or zoom
        dm = dimmed and lit != g
        bs += basket_button(g, bw, f'Giỏ {G[g]["vi"]}', discs=discs[g][:2] if bw < 150 else discs[g], lit=lt, dim=dm)
    baskets = f'<div class="e-lay" role="group" aria-label="Giỏ" style="--d: 120ms; display: flex; justify-content: center; gap: {18 if o=="L" else 28}px">{bs}</div>'
    cw, ch = (146, 170) if o == 'L' else (172, 176)
    sh = shelf('D', items, 4, cw, ch, 16) if not done else ''
    nxt = primary('Quiz', BTN_W if o == 'P' else 360, age='D', d=200, cls='e-rise e-press', nudge=True) if done else ''
    zoom_html = ''
    if zoom:
        zoom_html = (f'<div class="e-rise" role="dialog" aria-label="Xem to: Vẹt" style="position: absolute; inset: -8px; z-index: 5; background: rgba(240, 230, 207, 0.86); display: flex; align-items: center; justify-content: center">'
                     f'<div style="position: relative; width: 380px; background: #FBF6EA; border-radius: 10px; box-shadow: 0 6px 12px rgba(91, 59, 23, 0.3); padding: 14px; display: flex; flex-direction: column; gap: 10px">'
                     f'<div role="img" aria-label="Vẹt" style="height: 290px; border-radius: 6px; background: #DCE3C8; display: flex; align-items: center; justify-content: center">{use("pic-parakeet", 250)}</div>'
                     f'<div style="display: flex; align-items: center; gap: 10px"><div style="flex: 1; display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">Parakeet</span><span style="font-size: 15px; font-weight: 600; color: #4E4336">Vẹt yến phụng</span></div>{speaker(56, DIEP, INK, "Nghe tên")}</div>'
                     f'<span style="font-size: 14px; font-weight: 600; color: #4E4336">Chạm một giỏ để bỏ vào</span>'
                     f'<button aria-label="Đóng, để thẻ lại kệ" class="e-press" style="position: absolute; right: -14px; top: -14px; width: 56px; height: 56px; border: none; padding: 0; background: transparent; cursor: pointer"><svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><g {F}><circle cx="28" cy="27" r="24" fill="#FBF6EA"></circle></g><path d="M20 19l16 16M36 19L20 35" stroke="#1E1B18" stroke-width="3.4" stroke-linecap="round"></path></svg></button></div></div>')
    if o == 'L':
        lead = say_row(o, age, en, vi, face, spk, 'Nghe gợi ý' if spk else 'Nghe lại') + '<div style="flex: 1"></div>' + baskets + '<div style="flex: 1"></div>'
        if done:
            content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{nxt}</div>'
        else:
            content = f'<div style="position: relative; flex: 1; display: flex; align-items: center; justify-content: center">{sh}{zoom_html}</div>'
        return frame(o, head + zones(o, lead, content, lead_w=STAGE_L, lead_label='Lời và giỏ', content_label='Kệ thẻ'))
    lead = say_row(o, age, en, vi, face, spk, 'Nghe gợi ý' if spk else 'Nghe lại')
    if done:
        content = baskets + f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{nxt}</div>'
    else:
        content = baskets + f'<div style="position: relative; flex: 1; display: flex; align-items: center; justify-content: center">{sh}{zoom_html}</div>'
    return frame(o, head + zones(o, lead, content, content_label='Giỏ và kệ thẻ'))

# ---------- arrange_board ----------
def slot(age, size, p=None, state='', label='', pin=False):
    """state: '' trống, 'cur' ô đang sáng (Explorer), 'ok' đúng (lá tre), 'filled' đã đặt (Discoverer), 'target' ô trống sáng nhạt khi đang nhấc."""
    r = R(age)
    if age == 'D' and state == 'ok':
        state = ''  # Discoverer chưa chấm: thẻ đã đặt là giấy thường
    if state == 'cur':
        st = f'background: #F8E7BC; box-shadow: 0 7px 0 {VANG}, 0 8px 10px rgba(91, 59, 23, 0.22); translate: 0 -4px;'
    elif state == 'target':
        st = f'background: #F4E6C2; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.2), 0 0 0 0 transparent;'
    elif p:
        st = 'background: #FBF6EA; ' + (f'box-shadow: 5px 6px 0 {LA}, 0 3px 4px rgba(91, 59, 23, 0.22);' if state == 'ok' else PAPER_SH + ';')
    else:
        st = SUNKEN + ';'
    inner = use(p, round(size * 0.72)) if p else ''
    lab = f'<span style="position: absolute; left: 0; right: 0; bottom: -26px; text-align: center; font-size: 14px; font-weight: 700">{label}</span>' if label else ''
    pin_html = f'<span aria-hidden="true" style="position: absolute; left: 50%; top: -8px; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; background: {DO}; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.35)"></span>' if pin else ''
    okseal = f'<span style="position: absolute; right: -8px; top: -8px">{seal(30, LA)}</span>' if state == 'ok' and age == 'D' else ''
    aria = f'Ô: {NAMES[p][0]}' if p else 'Ô trống'
    return (f'<button aria-label="{aria}" class="e-press" style="position: relative; width: {size}px; height: {size}px; flex-shrink: 0; box-sizing: border-box; border: none; border-radius: {r}px; {st} padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center">{inner}{pin_html}{okseal}{lab}</button>')

def paper_arrow(w=40, rot=0, color=LOM_D):
    return f'<svg width="{w}" height="{w}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0; rotate: {rot}deg"><g {F}><path d="{ARROW}" fill="{color}"></path></g></svg>'

def board(age, layout, o, W, H):
    s = 150 if age == 'D' else 160
    if o == 'P':
        s = 160 if age == 'D' else 168
    E = age == 'E'
    if layout == 'row':
        seq = ['pic-eggs', 'pic-tadpole', 'pic-froglet', 'pic-frog']
        sts = (['ok', 'cur', '', ''] if E else ['filled', 'target', 'filled', 'target'])
        ps = ([seq[0], None, None, None] if E else [seq[0], None, seq[2], None])
        labs = ['', '', '', ''] if E else ['', '', '', '']
        cells = ''
        for i in range(4):
            cells += slot(age, s - 10, ps[i], sts[i] if sts[i] != 'filled' else '')
            if i < 3:
                cells += paper_arrow(34)
        return f'<div role="group" aria-label="Bảng hàng: ếch lớn lên" style="width: {W}px; height: {H}px; display: flex; align-items: center; justify-content: center; gap: 10px">{cells}</div>'
    if layout == 'cycle':
        cx, cy = W / 2, H / 2; rad = min(W, H) / 2 - s / 2 - 10
        pos = [(cx, cy - rad), (cx + rad, cy), (cx, cy + rad), (cx - rad, cy)]
        seq = ['pic-eggs', 'pic-tadpole', 'pic-froglet', 'pic-frog']
        sts = ['ok', 'ok', 'cur', ''] if E else ['ok', '', 'target', '']
        ps = [seq[0], seq[1], None, None] if E else [seq[0], seq[1], None, None]
        out = f'<svg width="{W}" height="{H}" aria-hidden="true" style="position: absolute; left: 0; top: 0"><g {F}><path fill-rule="evenodd" d="M{cx-rad-13} {cy} a{rad+13} {rad+13} 0 1 0 {2*(rad+13)} 0 a{rad+13} {rad+13} 0 1 0 {-2*(rad+13)} 0 Z M{cx-rad+13} {cy} a{rad-13} {rad-13} 0 1 0 {2*(rad-13)} 0 a{rad-13} {rad-13} 0 1 0 {-2*(rad-13)} 0 Z" fill="#E2D4B4"></path></g></svg>'
        for i, (x, y) in enumerate(pos):
            out += f'<div style="position: absolute; left: {x - s/2}px; top: {y - s/2}px">{slot(age, s, ps[i], sts[i], pin=(i == 0))}</div>'
        # mũi tên giữa các ô (theo chiều kim đồng hồ)
        import math
        for i in range(4):
            a = -45 + i * 90
            ax = cx + rad * math.cos(math.radians(a)); ay = cy + rad * math.sin(math.radians(a))
            out += f'<div style="position: absolute; left: {ax-20}px; top: {ay-20}px">{paper_arrow(40, a + 90, LOM_D if E else SUB)}</div>'
        return f'<div role="group" aria-label="Bảng vòng: vòng đời ếch" style="position: relative; width: {W}px; height: {H}px">{out}</div>'
    if layout == 'axis':
        seq = ['pic-goldfish', 'pic-dog', None]
        cells = ''
        sts = ['ok', 'cur', ''] if E else ['', 'target', '']
        ps = ['pic-goldfish', None, None] if E else ['pic-goldfish', None, 'pic-cat']
        for i in range(3):
            cells += slot(age, s, ps[i], sts[i])
        ends = '' if E else '<div style="display: flex; justify-content: space-between; font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900"><span>Small · Nhỏ</span><span>Big · To</span></div>'
        wedge = f'<svg width="{W-40}" height="60" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><g {F}><path d="M0 34 L600 6 L600 54 Z" fill="{CHAM}"></path></g></svg>'
        if E:
            ends = f'<div aria-hidden="true" style="display: flex; justify-content: space-between; align-items: center"><span style="width: 18px; height: 18px; border-radius: 50%; background: {CHAM}"></span><span style="width: 44px; height: 44px; border-radius: 50%; background: {CHAM}"></span></div>'
        return (f'<div role="group" aria-label="Bảng trục: nhỏ đến to" style="width: {W}px; height: {H}px; display: flex; flex-direction: column; justify-content: center; gap: 22px; padding: 0 20px; box-sizing: border-box">'
                f'<div style="display: flex; justify-content: space-around; align-items: flex-end">{cells}</div>{wedge}{ends}</div>')
    # stack
    tiers = [('In the air', 'Trên không', '#D3E0DF', 'pic-butterfly'), ('In the water', 'Dưới nước', '#9FB6C9', None), ('On the mud', 'Dưới bùn', '#B79B78', None)]
    rows = ''
    th = (H - 20) / 3
    for i, (en, vi, col, p) in enumerate(tiers):
        st = 'ok' if (i == 0) else ('cur' if (E and i == 1) else ('target' if (not E and i == 1) else ''))
        pp = p if i == 0 else None
        lab = '' if E else f'<span style="position: absolute; left: 16px; top: 12px">{tag(en + " · " + vi, bg=GIAY, fg=INK, fs=15)}</span>'
        rows += f'<div style="position: relative; height: {th}px; background: {col}; border-radius: {4 if i else 10}px {4 if i else 10}px {10 if i==2 else 4}px {10 if i==2 else 4}px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.2)">{lab}{slot(age, min(s, int(th)-24), pp, st)}</div>'
    return f'<div role="group" aria-label="Bảng tầng: ao ba tầng" style="width: {W}px; height: {H}px; display: flex; flex-direction: column; gap: 6px; justify-content: center">{rows}</div>'

STORE = {'row': ['pic-frog', 'pic-tadpole', 'pic-froglet'], 'cycle': ['pic-frog', 'pic-froglet'], 'axis': ['pic-cat', 'pic-dog'], 'stack': ['pic-crab', 'pic-goldfish']}
PROMPT = {'row': ('How does a frog grow up?', 'Ếch lớn lên thế nào?'), 'cycle': ('Finish the frog life cycle.', 'Hoàn thành vòng đời của ếch.'),
          'axis': ('Put them from small to big.', 'Xếp từ nhỏ đến to.'), 'stack': ('Where does each animal live?', 'Mỗi con sống ở tầng nào?')}

def arrange(o, age_name, layout_name):
    age = ag(age_name)
    layout = layout_name.split(' ')[0]
    head = play_header(age)
    en, vi = PROMPT[layout]
    items = STORE[layout]
    if age == 'D':
        if layout == 'row':
            items = ['pic-tadpole', 'pic-frog']
        lifted = items[0]
    sw = 150 if age == 'D' else 160
    if o == 'L':
        W, H = 712, 520
    else:
        W, H = 756, 520
    bd = f'<div class="e-lay" style="--d: 120ms; flex-shrink: 0; display: flex; justify-content: center">{board(age, layout, o, W, H)}</div>'
    store = ''.join(card(age, p, sw, sw + (26 if age == 'D' else 0), 'lifted' if (age == 'D' and p == items[0]) else ('lit' if False else ''), name=(age == 'D'), d=240 + i * 40) for i, p in enumerate(items))
    check = primary('Kiểm tra', BTN_W if o == 'P' else 340, age='D', disabled=True, arrow=False, d=300) if age == 'D' else ''
    if o == 'L':
        kho = f'<div role="group" aria-label="Kho thẻ" style="display: grid; grid-template-columns: repeat(2, {sw}px); gap: 16px; justify-content: center">{store}</div>'
        lead = say_row(o, age, en, vi) + '<div style="flex: 1"></div>' + kho + '<div style="flex: 1"></div>' + (f'<div style="display: flex; justify-content: center">{check}</div>' if check else '')
        content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{bd}</div>'
        return frame(o, head + zones(o, lead, content, lead_label='Lời và kho thẻ', content_label='Bảng'))
    kho = f'<div role="group" aria-label="Kho thẻ" style="display: flex; gap: 16px; justify-content: center">{store}</div>'
    lead = say_row(o, age, en, vi)
    content = bd + '<div style="flex: 1"></div>' + kho + '<div style="flex: 1"></div>' + (f'<div style="display: flex; justify-content: flex-end">{check}</div>' if check else '')
    return frame(o, head + zones(o, lead, content, content_label='Bảng và kho thẻ'))

if __name__ == '__main__':
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        on = 'dọc' if o == 'P' else 'ngang'
        build(f'iPad-Play-OneBasket-{nm}.dc.html', f'iPad {on} · Chơi · Explorer một giỏ mở',
              [('state', ['1 · mở màn', '4 · sai lần 2: thẻ đúng sáng', '8 · xong'], '1 · mở màn')], lambda s, o=o: one_basket(o, s), 'SK-112 C · một giỏ')
        build(f'iPad-Play-Sort-{nm}.dc.html', f'iPad {on} · Chơi · Discoverer mọi giỏ, màn phóng to',
              [('state', ['1 · bắt đầu', '2 · xem to (phóng to)', '7 · sai lần 2: giỏ đúng sáng', '9 · xong'], '1 · bắt đầu')], lambda s, o=o: sort_all(o, s), 'SK-112 C · mọi giỏ')
        build(f'iPad-Arrange-{nm}.dc.html', f'iPad {on} · Ráp hình arrange_board · 4 layout',
              [('age', AGES, 'Discoverer'), ('layout', ['row · hàng', 'cycle · vòng', 'axis · trục', 'stack · tầng'], 'row · hàng')], lambda a, l, o=o: arrange(o, a, l), 'SK-112 C · arrange_board')
