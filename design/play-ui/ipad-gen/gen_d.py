from common import *
from gen_b import AGES, ag
from gen_c import NAMES, xp_chip

DOCK_H = 140

def quiz_header(age, cur_q=3, total=6, warm=False):
    if age == 'E':
        return header('E', right=steps('E', 0 if warm else 3), back_label='Thoát bài')
    cnt = f'<div role="img" aria-label="Câu {cur_q} trên {total}" style="height: 56px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; background: #FBF6EA; border-radius: 3px; {PAPER_SH}; font-family: \'Phudu\', sans-serif; font-size: 22px; font-weight: 900">{"Nhớ lại · 1/2" if warm else f"Câu {cur_q}/{total}"}</div>'
    return header('D', right=f'<div style="display: flex; align-items: center; gap: 24px">{steps("D", 0 if warm else 3)}{cnt}</div>', back_label='Thoát bài')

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

def dock(inner=''):
    return f'<div style="position: relative; height: {DOCK_H}px; flex-shrink: 0; display: flex; align-items: flex-end; justify-content: flex-end">{inner}</div>'

def check_btn(enabled=True, text='Kiểm tra'):
    return primary(text, BTN_W, age='D', arrow=False, disabled=not enabled, d=360)

def result_sheet(age, kind):
    """Phiếu kết quả trượt lên trong khoang đáy vùng nội dung; nút Tiếp đúng chỗ nút Kiểm tra."""
    r = R(age)
    if kind == 'ok':
        mark = (f'<div style="display: flex; align-items: center; gap: 10px">{seal(56, LA, label="Đúng", d=200)}'
                f'<div style="display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900; color: {LA}">{"Great!" if age=="E" else "Chính xác!"}</span>'
                + ('' if age == 'E' else f'<span style="font-size: 15px; font-weight: 600; line-height: 1.35; color: #1E1B18">Parakeets and butterflies have wings.</span><span style="font-size: 13px; color: #4E4336">Vẹt và bướm đều có cánh.</span>') + '</div></div>')
        btn = primary('' if age == 'E' else 'Tiếp', 220 if age == 'E' else 300, age=age, label='Câu tiếp' if age == 'E' else None, d=300)
        chip = '' if age == 'E' else f'<span style="position: absolute; right: 18px; top: -18px">{tag("+10 XP", bg=VANG, fg=INK, fs=16)}</span>'
        bg = GIAY
    elif kind == 'wrong':
        mark = (f'<div style="display: flex; align-items: center; gap: 12px"><span style="position: relative; display: block; width: 56px; height: 56px">{scrap(52, "left: 0; top: 0;")}</span>'
                f'<div style="display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 26px; font-weight: 900">Gần đúng!</span><span style="font-size: 15px; font-weight: 600; line-height: 1.35">Xem lại các ô được đánh dấu rồi thử lần nữa.</span></div></div>')
        btn = primary('Thử lại', 300, age='D', arrow=False, d=300)
        chip = ''; bg = GIAY
    else:  # show answer
        mark = (f'<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Phudu\', sans-serif; font-size: 24px; font-weight: 900">Đáp án là vẹt và bướm</span>'
                f'<span style="font-size: 15px; font-weight: 600; line-height: 1.35">Parakeets and butterflies have wings.</span><span style="font-size: 13px; color: #4E4336">Vẹt và bướm đều có cánh.</span></div>')
        btn = primary('Tiếp', 300, age='D', d=300)
        chip = ''; bg = GIAY
    return (f'<div class="e-rise" role="status" style="position: absolute; left: 0; right: 0; bottom: 0; height: {DOCK_H}px; box-sizing: border-box; background: {bg}; border-radius: {r}px {r}px {r}px {r}px; box-shadow: 0 -2px 4px rgba(91, 59, 23, 0.16), 0 4px 8px rgba(91, 59, 23, 0.22); padding: 16px 16px 14px 20px; display: flex; align-items: center; gap: 16px">'
            f'{chip}<div style="flex: 1; min-width: 0">{mark}</div>{btn}</div>')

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
def fmt_pick(o, age, states=None, warm=False):
    if age == 'E':
        en, vi = 'Which one can fly?', 'Con nào biết bay?'
        ps = ['pic-goldfish', 'pic-parakeet', 'pic-dog']
        sts = states or ['', '', '']
        w, h = (200, 260) if o == 'L' else (220, 270)
        opts = [pic_option('E', p, w, h, sts[i], 200 + i * 50) for i, p in enumerate(ps)]
        g = grid(opts, 3, w, 20)
        return en, vi, '', f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{g}</div>'
    en, vi = 'Tap all the animals that can fly.', 'Chạm vào tất cả con vật biết bay.'
    ps = ['pic-parakeet', 'pic-dog', 'pic-butterfly', 'pic-goldfish', 'pic-cat', 'pic-spider']
    sts = states or ['sel', '', '', '', '', '']
    w, h = (216, 196) if o == 'L' else (232, 200)
    opts = [pic_option('D', p, w, h, sts[i], 200 + i * 40) for i, p in enumerate(ps)]
    g = grid(opts, 3, w, 16)
    return en, vi, instr('Chọn tất cả đáp án đúng'), f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{g}</div>'

def text_option(t, vi, st, w, d):
    extra = stamp_sq(26, DO) if st == 'sel' else ''
    return (f'<button aria-pressed="{"true" if st=="sel" else "false"}" class="e-lay e-press" style="--d: {d}ms; position: relative; width: {w}px; min-height: 76px; box-sizing: border-box; border: none; border-radius: 10px; {opt_style(st)} cursor: pointer; padding: 10px 18px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; font-family: inherit; color: #1E1B18; text-align: left">'
            f'<span style="font-size: 19px; font-weight: 700">{t}</span><span style="font-size: 14px; color: #4E4336">{vi}</span>{extra}</button>')

def fmt_text(o, age):
    en, vi = 'What is a dolphin?', 'Cá heo là con gì?'
    W = 712 if o == 'L' else 756
    w = (W - 16) // 2
    opts = [text_option('a fish', 'một loài cá', '', w, 220), text_option('a mammal', 'một loài thú', 'sel', w, 260), text_option('a bird', 'một loài chim', '', w, 300), text_option('an insect', 'một loài côn trùng', '', w, 340)]
    c = photo('art-dolphin', 300 if o == 'L' else 380, 'Cá heo nhảy trên biển', 'D') + '<div style="flex: 1"></div>' + grid(opts, 2, w)
    return en, vi, instr('Chọn một đáp án'), c

def fmt_tf(o, age):
    E = age == 'E'
    en, vi = ('A goldfish can walk.', 'Cá vàng biết đi.')
    W = 712 if o == 'L' else 756
    w = (W - 20) // 2
    hh = 150 if E else 120
    def tf(up, st):
        lab = '' if E else f'<span style="font-family: \'Phudu\', sans-serif; font-size: 26px; font-weight: 900">{"True" if up else "False"}</span><span style="font-size: 15px; font-weight: 600; color: #4E4336">{"Đúng" if up else "Sai"}</span>'
        extra = stamp_sq(28, DO) if st == 'sel' else ''
        return (f'<button aria-label="{"Đúng" if up else "Sai"}" aria-pressed="{"true" if st=="sel" else "false"}" class="e-lay e-press" style="--d: {260 if up else 310}ms; position: relative; width: {w}px; height: {hh}px; box-sizing: border-box; border: none; border-radius: {R(age)}px; {opt_style(st)} cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 18px; font-family: inherit; color: #1E1B18">'
                f'{use("thumb-up" if up else "thumb-down", 104 if E else 84)}<span style="display: flex; flex-direction: column; align-items: flex-start">{lab}</span>{extra}</button>')
    c = photo('art-dolphin', 300 if o == 'L' else 400, 'Cá vàng trong nước', age).replace('art-dolphin', 'art-dolphin')
    c = (f'<div class="e-lay" role="img" aria-label="Cá vàng" style="--d: 140ms; flex: 1; min-height: 0; max-height: {360 if o=="L" else 440}px; border-radius: {R(age)}px; background: #D5DEE6; {PAPER_SH}; display: flex; align-items: center; justify-content: center">{use("pic-goldfish", 260 if o=="L" else 320)}</div>'
         f'<div style="display: flex; gap: 20px; justify-content: center">{tf(True, "")}{tf(False, "" if E else "sel")}</div>')
    return en, vi, ('' if E else instr('Đúng hay sai?')), c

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
    return en, vi, ('' if E else instr('Chạm thẻ theo thứ tự')), c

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
    opts = [pic_option('D', p, w, 168, 'sel' if i == 3 else '', 300 + i * 40) for i, (p, n, c_) in enumerate(data)]
    c = chart + f'<div style="display: grid; grid-template-columns: repeat(4, {w}px); gap: 0; justify-content: space-around; padding-left: 40px">{"".join(opts)}</div>'
    return en, vi, instr('Đọc biểu đồ rồi chọn'), c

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
    return en, vi, instr('Chạm một từ để điền'), c

FORMATS = ['chọn ảnh', 'chọn chữ', 'Đúng/Sai', 'order_sequence', 'picture_bar_chart', 'điền từ']
E_FORMATS = {'chọn ảnh': fmt_pick, 'Đúng/Sai': fmt_tf, 'order_sequence': fmt_order}
D_FORMATS = {'chọn ảnh': fmt_pick, 'chọn chữ': fmt_text, 'Đúng/Sai': fmt_tf, 'order_sequence': fmt_order, 'picture_bar_chart': fmt_chart, 'điền từ': fmt_fill}

def quiz(o, age_name, fmt):
    age = ag(age_name)
    table = E_FORMATS if age == 'E' else D_FORMATS
    f = table.get(fmt, fmt_pick)
    en, vi, ins, content = f(o, age)
    head = quiz_header(age)
    lead = qlead(o, age, en, vi, below=ins)
    dk = dock('' if age == 'E' else check_btn(True))
    return layout(o, age, head, lead, content, dk)

def result(o, age_name, state):
    age = ag(age_name)
    head = quiz_header(age)
    if age == 'E':
        if state.startswith('đúng'):
            sts = ['fade', 'ok', 'fade']; face = 'm-happy'; en, vi = 'Yes! A parakeet can fly.', 'Đúng rồi! Vẹt biết bay.'; dk = dock(result_sheet('E', 'ok'))
        elif state.startswith('sai'):
            sts = ['wrong', 'hint1', '']; face = 'm-think'; en, vi = 'A fish has fins, not wings.', 'Cá có vây, không có cánh.'; dk = dock()
        else:
            sts = ['wrong', 'hint2', 'wrong']; face = 'm-think'; en, vi = 'Look for wings and feathers!', 'Tìm con có cánh và lông vũ nhé!'; dk = dock()
        _, _, ins, content = fmt_pick(o, 'E', sts)
        if state.startswith('gợi ý'):
            hand = f'<span aria-hidden="true" class="e-nudge" style="position: absolute; left: 50%; bottom: -40px; margin-left: 30px; width: 76px; height: 100px; z-index: 4"><svg width="76" height="100" viewBox="-4 -2 72 94.2"><use href="#hint-hand"></use></svg></span>'
            content = content.replace('<div style="flex: 1; display: flex; align-items: center; justify-content: center">', '<div style="position: relative; flex: 1; display: flex; align-items: center; justify-content: center">' + hand, 1)
        lead = qlead(o, 'E', en, vi, face, spk_active=not state.startswith('đúng'))
        return layout(o, 'E', head, lead, content, dk)
    if state.startswith('đúng'):
        sts = ['ok', '', 'ok', '', '', '']; face = 'm-happy'; kind = 'ok'
    elif state.startswith('sai'):
        sts = ['ok', 'wrong', '', '', '', '']; face = 'm-think'; kind = 'wrong'
    else:
        sts = ['show', 'fade', 'show', 'fade', 'fade', 'fade']; face = 'm-think'; kind = 'show'
    en, vi, ins, content = fmt_pick(o, 'D', sts)
    lead = qlead(o, 'D', en, vi, face, spk_active=(kind == 'wrong'), below=ins, label='Nghe gợi ý' if kind == 'wrong' else 'Nghe lại câu hỏi')
    return layout(o, 'D', head, lead, content, dock(result_sheet('D', kind)))

def warmup(o, age_name):
    age = ag(age_name)
    head = quiz_header(age, warm=True)
    if age == 'E':
        en, vi = 'Do you remember? Which one is a bird?', 'Con còn nhớ không? Con nào là chim?'
        ps = ['pic-dog', 'pic-parakeet', 'pic-goldfish']
        w, h = (200, 260) if o == 'L' else (220, 270)
        content = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{grid([pic_option("E", p, w, h, "", 200+i*50) for i, p in enumerate(ps)], 3, w, 20)}</div>'
        lead = qlead(o, 'E', en, vi, below=f'<span class="e-lay" style="--d: 120ms; align-self: flex-start">{tag("Nhớ lại", bg=GI, fg=GIAY, fs=15)}</span>')
        return layout(o, 'E', head, lead, content, dock())
    en, vi = 'Animals need food, water and air to live.', 'Động vật cần thức ăn, nước và không khí để sống.'
    _, _, _, content = fmt_fill(o, 'D')
    content = content.replace('Birds use their', 'Animals need food, water and').replace('>wings<', '>air<', 1).replace('to fly.', 'to live.').replace('Chim dùng <b style="color: #1E1B18">cánh</b> để bay.', 'Động vật cần thức ăn, nước và <b style="color: #1E1B18">không khí</b> để sống.')
    content = content.replace('>fins<', '>food<').replace('>paws<', '>water<').replace('>tails<', '>light<')
    lead = qlead(o, 'D', 'Remember Year 2? Pick the missing word.', 'Nhớ lại Year 2: chọn từ còn thiếu.', below=f'<span class="e-lay" style="--d: 120ms; align-self: flex-start">{tag("Nhớ lại · 2 câu nhanh", bg=GI, fg=GIAY, fs=15)}</span>')
    return layout(o, 'D', head, lead, content, dock(check_btn(True, 'Kiểm tra')))

if __name__ == '__main__':
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        on = 'dọc' if o == 'P' else 'ngang'
        build(f'iPad-Quiz-{nm}.dc.html', f'iPad {on} · Quiz · mọi định dạng',
              [('age', AGES, 'Discoverer'), ('format', FORMATS, 'chọn ảnh')], lambda a, f, o=o: quiz(o, a, f), 'SK-112 D · Quiz; Explorer chỉ có chọn ảnh, Đúng/Sai, order_sequence (định dạng khác hiện chọn ảnh)')
        build(f'iPad-QuizResult-{nm}.dc.html', f'iPad {on} · Quiz · phiếu kết quả và gợi ý SK-084',
              [('age', AGES, 'Discoverer'), ('state', ['đúng · phiếu kết quả', 'sai lần 1', 'gợi ý bậc 2 / hiện đáp án'], 'đúng · phiếu kết quả')], lambda a, s, o=o: result(o, a, s), 'SK-112 D · phiếu kết quả')
        build(f'iPad-Warmup-{nm}.dc.html', f'iPad {on} · Khởi động',
              [('age', AGES, 'Discoverer')], lambda a, o=o: warmup(o, a), 'SK-112 D · Khởi động')
