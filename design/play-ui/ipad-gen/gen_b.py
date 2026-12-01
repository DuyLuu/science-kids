from common import *

AGES = ['Explorer', 'Discoverer']
def ag(a): return 'E' if a == 'Explorer' else 'D'

LESSON = 'Con vật di chuyển thế nào?'
LESSON_SUB = 'Động vật quanh em · Bài 1/5'

def lesson_header(age, cur, labels=('Khởi động', 'Học', 'Chơi', 'Quiz'), back_label='Về danh sách bài'):
    if age == 'E':
        return header('E', right=steps('E', cur, labels), back_label=back_label)
    return header('D', LESSON, LESSON_SUB, steps('D', cur, labels), back_label=back_label)

def fact_note(age, o):
    en = 'An egret folds its long neck when it flies.'
    vi = 'Cò gấp cổ dài lại khi bay.'
    r = R(age)
    return (f'<div class="e-lay" style="--d: 180ms; position: relative; margin-top: 12px; background: #FBF6EA; border-radius: {r}px; {PAPER_SH}; padding: 22px 18px 14px 18px">'
            f'<span style="position: absolute; left: 14px; top: -12px">{tag("Did you know?", fs=14)}</span>'
            f'<div style="display: flex; flex-direction: column; gap: 3px"><span style="font-size: {19 if age=="E" else 17}px; font-weight: 700; line-height: 1.3">{en}</span>'
            f'<span style="font-size: 14px; line-height: 1.38; color: #4E4336">{vi}</span></div></div>')

def page_nav(age, n, cur):
    s = T(age)
    prev = (f'<button aria-label="Trang trước" class="e-press" style="width: {s}px; height: {s}px; flex-shrink: 0; padding: 0; border: none; background: transparent; cursor: pointer">'
            f'<svg width="{s}" height="{s}" viewBox="0 0 {s} {s}" aria-hidden="true"><g {F}><circle cx="{s/2}" cy="{s/2-1}" r="{s/2-4}" fill="#FBF6EA"></circle></g><path d="M{s/2+4} {s/2-12}L{s/2-8} {s/2}l12 12" fill="none" stroke="#1E1B18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>')
    return f'<div style="display: flex; align-items: center; gap: 16px">{prev}{dots(n, cur)}</div>'

def learn(o, age_name, page):
    age = ag(age_name)
    r = R(age)
    head = lesson_header(age, 1)
    if page.startswith('Từ mới'):
        en, vi = ('New words. Tap a word to hear it.', 'Từ mới. Chạm vào từ để nghe nhé.')
        words = [('wing', 'cánh', 'pic-parakeet'), ('feather', 'lông vũ', 'pic-feather'), ('fin', 'vây', 'pic-goldfish'), ('paw', 'bàn chân', 'pic-dog')]
        cells = ''
        for i, (w_, v_, p_) in enumerate(words):
            sp = '' if age == 'E' else f'<span aria-hidden="true" style="flex-shrink: 0">{speaker_mark()}</span>'
            cells += (f'<button class="e-lay e-press" aria-label="{w_}, {v_}" style="--d: {220+i*50}ms; height: 150px; box-sizing: border-box; border: none; border-radius: {r}px; background: #FBF6EA; {PAPER_SH}; cursor: pointer; padding: 14px 16px 14px 14px; display: flex; align-items: center; gap: 16px; font-family: inherit; color: #1E1B18; text-align: left">'
                      f'<span style="width: 122px; height: 122px; flex-shrink: 0; border-radius: {max(r-6,6)}px; background: #F0E6CF; display: flex; align-items: center; justify-content: center">{use(p_, 104)}</span>'
                      f'<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Phudu\', sans-serif; font-size: 32px; font-weight: 900; line-height: 1.05">{w_}</span><span style="font-size: 16px; font-weight: 600; color: #4E4336">{v_}</span></span>{sp}</button>')
        grid = f'<div role="list" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px">{cells}</div>'
        nxt = primary('Chơi thôi!', BTN_W, age=age, d=420)
        if o == 'L':
            lead = lead_block(o, age, en, vi) + '<div style="flex: 1"></div>' + page_nav(age, 4, 3)
            content = grid + '<div style="flex: 1"></div>' + f'<div style="display: flex; justify-content: flex-end">{nxt}</div>'
        else:
            lead = lead_block(o, age, en, vi)
            content = grid + '<div style="flex: 1"></div>' + f'<div style="display: flex; align-items: center; justify-content: space-between">{page_nav(age, 4, 3)}{nxt}</div>'
        return frame(o, head + zones(o, lead, content))
    has_fact = 'Bé có biết' in page
    if age == 'E':
        en, vi = ('These animals can fly.', 'Những con vật này biết bay.')
    else:
        en, vi = ('Birds and many insects can fly.', 'Chim và nhiều loài côn trùng biết bay.')
    note = fact_note(age, o) if has_fact else ''
    pic = (f'<div class="e-lay" style="--d: 120ms; position: relative; flex: 1; min-height: 0; max-height: {680 if o=="P" else 600}px; border-radius: {22 if age=="E" else r}px; overflow: hidden; background: #FBF6EA; {PAPER_SH}; padding: 10px; box-sizing: border-box">'
           f'<div role="img" aria-label="Con cò đang bay" style="width: 100%; height: 100%; border-radius: {16 if age=="E" else 6}px; overflow: hidden">{art("art-egret", "100%", "100%")}</div>'
           f'<span style="position: absolute; left: 22px; top: 22px">{tag("Flies · Biết bay", bg=VANG, fg=INK, fs=20 if age=="E" else 17)}</span></div>')
    nxt = primary('', 200, age=age, label='Trang sau', d=300)
    if o == 'L':
        lead = lead_block(o, age, en, vi, below=note) + '<div style="flex: 1"></div>' + page_nav(age, 4, 1)
        content = pic + f'<div style="display: flex; justify-content: flex-end">{nxt}</div>'
    else:
        lead = lead_block(o, age, en, vi)
        content = pic + (note if has_fact else '') + f'<div style="display: flex; align-items: center; justify-content: space-between">{page_nav(age, 4, 1)}{nxt}</div>'
    return frame(o, head + zones(o, lead, content))

def speaker_mark():
    return (f'<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><g {F}><circle cx="20" cy="19" r="17" fill="#F0E6CF"></circle></g>'
            f'<g transform="translate(8.5 7.5)"><path d="M3 9.5h4.2L13 4.8v14.4l-5.8-4.7H3z" fill="#1E1B18"></path><path d="M16.2 8.6a4.6 4.6 0 0 1 0 6.8" fill="none" stroke="#1E1B18" stroke-width="2.4" stroke-linecap="round"></path></g></svg>')

# ---------- Tổng kết ----------
KP = [('Some animals walk on their legs.', 'Có con vật đi bằng chân.', 'art-buffalo', 'Trâu đi trên cánh đồng'),
      ('Birds and many insects fly.', 'Chim và nhiều côn trùng biết bay.', 'art-egret', 'Cò bay'),
      ('Fish and dolphins swim.', 'Cá và cá heo biết bơi.', 'art-dolphin', 'Cá heo bơi')]
WORDS = [('wing', 'cánh', 'pic-parakeet'), ('feather', 'lông vũ', 'pic-feather'), ('fin', 'vây', 'pic-goldfish'), ('paw', 'bàn chân', 'pic-dog')]

def recap_header(age):
    return header(age, '' if age == 'E' else LESSON, '' if age == 'E' else 'Tổng kết', _all_done(age), back_label='Đóng bài')

def _all_done(age):
    n = 4; sq = 30 if age == 'E' else 22
    if age == 'E':
        w = n * 38 + 6 - 8
        rects = ''.join(f'<rect x="{3+i*38}" y="3" width="30" height="30" rx="2" fill="{LA}"></rect>' for i in range(n))
        ticks = ''.join(f'<path d="M{11.5+i*38} 18.5l4.6 4.6 8.4-9.2" fill="none" stroke="#FBF6EA" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>' for i in range(n))
        return f'<svg width="{w}" height="36" viewBox="0 0 {w} 36" role="img" aria-label="Xong cả 4 bước" style="flex-shrink: 0"><g {F}>{rects}</g>{ticks}</svg>'
    w = n * 34
    rects = ''.join(f'<rect x="{6+i*34}" y="2" width="22" height="22" rx="2" fill="{LA}"></rect>' for i in range(n))
    ticks = ''.join(f'<path d="M{12+i*34} 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>' for i in range(n))
    return f'<svg width="{w}" height="26" viewBox="0 0 {w} 26" role="img" aria-label="Xong cả 4 bước" style="flex-shrink: 0"><g {F}>{rects}</g>{ticks}</svg>'

def lift(on):
    return 'box-shadow: 0 8px 0 #E2A52A, 0 10px 12px rgba(91, 59, 23, 0.22); translate: 0 -4px;' if on else PAPER_SH + ';'

def kp_row(age, i, reading):
    en, vi, a, alt = KP[i]
    r = R(age)
    return (f'<div class="e-lay" style="--d: {160+i*60}ms; display: flex; align-items: center; gap: 14px; background: #FBF6EA; border-radius: {r}px; {lift(reading)} padding: 10px 10px 10px 10px">'
            f'<div role="img" aria-label="{alt}" style="width: 120px; height: 120px; flex-shrink: 0; border-radius: 6px; overflow: hidden">{art(a, 120, 120)}</div>'
            f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="font-size: 18px; font-weight: 700; line-height: 1.3">{en}</span><span style="font-size: 14px; line-height: 1.38; color: #4E4336">{vi}</span></div>'
            f'{speaker(56, DIEP, INK, "Nghe ý này", reading)}</div>')

def kp_col(age, i, reading, w):
    en, vi, a, alt = KP[i]
    r = R(age)
    ph = int((w - 20) * 0.75)
    return (f'<div class="e-lay" style="--d: {160+i*60}ms; flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; background: #FBF6EA; border-radius: {r}px; {lift(reading)} padding: 10px 10px 12px 10px">'
            f'<div role="img" aria-label="{alt}" style="height: {ph}px; border-radius: 6px; overflow: hidden">{art(a, "100%", ph)}</div>'
            f'<div style="display: flex; align-items: flex-start; gap: 8px; padding: 0 4px"><div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="font-size: 18px; font-weight: 700; line-height: 1.3">{en}</span><span style="font-size: 14px; line-height: 1.38; color: #4E4336">{vi}</span></div>{speaker(56, DIEP, INK, "Nghe ý này", reading)}</div></div>')

def kp_pic_card(i, reading, size):
    en, vi, a, alt = KP[i]
    return (f'<button aria-label="{alt}. Nghe lại" class="e-lay e-press" style="--d: {160+i*60}ms; width: {size}px; height: {size}px; flex-shrink: 0; border: none; padding: 10px; border-radius: 20px; background: #FBF6EA; {lift(reading)} cursor: pointer">'
            f'<span style="display: block; width: 100%; height: 100%; border-radius: 12px; overflow: hidden">{art(a, "100%", "100%")}</span></button>')

def myth_card(age, w_full=True):
    r = R(age)
    face = (f'<svg width="72" height="72" viewBox="0 0 100 100" aria-hidden="true" style="flex-shrink: 0"><use href="#m-think"></use></svg>')
    return (f'<div class="e-lay" role="group" aria-label="Ý sai, ý đúng" style="--d: 260ms; background: #FBF6EA; border-radius: {r}px; {PAPER_SH}; overflow: hidden">'
            f'<div style="background: #E2D4B4; padding: 10px 76px 14px 10px; display: flex; align-items: center; gap: 10px">{face}'
            f'<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 17px; font-weight: 700; line-height: 1.3; text-decoration: line-through; text-decoration-thickness: 2px; color: #4E4336">All animals that swim are fish.</span><span style="font-size: 14px; color: #4E4336; text-decoration: line-through">Con nào biết bơi cũng là cá.</span></div></div>'
            f'<div style="padding: 16px 76px 14px 16px; display: flex; flex-direction: column; gap: 2px; position: relative"><span style="font-size: 19px; font-weight: 700; line-height: 1.3">Dolphins swim, but they are not fish.</span><span style="font-size: 14px; line-height: 1.38; color: #4E4336">Cá heo biết bơi nhưng không phải là cá.</span>'
            f'<span style="position: absolute; right: 10px; top: -28px">{speaker(56, DIEP, INK, "Nghe ý đúng")}</span></div></div>')

def word_cells(age, cols=4, h=150):
    r = R(age)
    out = ''
    for i, (w_, v_, p_) in enumerate(WORDS):
        out += (f'<button aria-label="{w_}, {v_}" class="e-lay e-press" style="--d: {320+i*40}ms; height: {h}px; border: none; border-radius: {r}px; background: #FBF6EA; {PAPER_SH}; cursor: pointer; padding: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-family: inherit; color: #1E1B18">'
                f'{use(p_, 72)}<span style="font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900; text-transform: uppercase; line-height: 1">{w_}</span><span style="font-size: 13px; font-weight: 600; color: #4E4336">{v_}</span></button>')
    return f'<div role="group" aria-label="Từ mới" style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 12px">{out}</div>'

def objective(age):
    r = R(age)
    return (f'<div class="e-lay" style="--d: 420ms; display: flex; align-items: center; gap: 14px; background: #FBF6EA; border-radius: {r}px; {PAPER_SH}; padding: 10px 14px 10px 12px">'
            f'{seal(46, LA, label="Đạt mục tiêu", d=600)}<div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; font-weight: 700; line-height: 1.3">I can sort animals by how they move.</span><span style="font-size: 14px; color: #4E4336">Em xếp được con vật theo cách di chuyển.</span></div>{speaker(56, DIEP, INK, "Nghe mục tiêu")}</div>')

def sheet(inner, label, extra=''):
    return f'<section aria-label="{label}" style="flex: 1; min-width: 0; box-sizing: border-box; background: #F7EFDD; border-radius: 4px; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.18), 0 10px 18px -12px rgba(91, 59, 23, 0.35); padding: 20px; display: flex; flex-direction: column; gap: 14px; {extra}">{inner}</section>'

def recap(o, age_name, page):
    age = ag(age_name)
    head = recap_header(age)
    nxt = primary('', 200, age=age, label='Sang phần thưởng', d=480)
    if o == 'L':
        # trải hai trang như sách mở
        if age == 'E':
            left = (f'<div class="e-lay" style="display: flex; align-items: flex-end; gap: 10px">{mascot(96, "m-talk", True)}{bubble("E", KP[1][0], KP[1][1], "left", True, True)}</div>'
                    f'<div style="flex: 1"></div><div style="display: flex; justify-content: space-between">{kp_pic_card(0, False, 160)}{kp_pic_card(1, True, 160)}{kp_pic_card(2, False, 160)}</div><div style="flex: 1"></div>')
            right = (f'<div class="e-lay" style="--d: 260ms; display: flex; gap: 14px; background: #FBF6EA; border-radius: 20px; {PAPER_SH}; padding: 10px">'
                     f'<div style="position: relative; width: 170px; height: 130px; flex-shrink: 0; border-radius: 14px; overflow: hidden">{art("art-dolphin", 170, 130)}<span style="position: absolute; left: 8px; bottom: 6px">{use("thumb-down", 56)}</span></div>'
                     f'<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 4px"><span style="font-size: 17px; font-weight: 700; color: #4E4336; text-decoration: line-through">A dolphin is a fish.</span><span style="font-size: 19px; font-weight: 700; line-height: 1.3">A dolphin is not a fish.</span></div>{speaker(72, GI, GIAY, "Nghe ý đúng")}</div>'
                     + word_cells('E', 4, 140) + objective('E'))
        else:
            left = ''.join(kp_row('D', i, i == 1) for i in range(3))
            right = myth_card('D') + word_cells('D', 4, 140) + '<div style="flex: 1"></div>' + objective('D')
        body = (f'<div style="flex: 1; min-height: 0; display: flex; gap: 24px">{sheet(left, "Em đã học")}{sheet(right, "Nhớ nhé")}</div>'
                f'<div style="display: flex; align-items: center; justify-content: flex-end; gap: 16px">{nxt}</div>')
        return frame(o, head + body)
    # Dọc: hai trang như phone, ba ý xếp ba cột
    if page.startswith('Trang 1'):
        if age == 'E':
            lead = lead_block(o, 'E', KP[1][0], KP[1][1], spk_active=True)
            content = (f'<div style="flex: 1"></div><div style="display: flex; justify-content: space-between">{kp_pic_card(0, False, 236)}{kp_pic_card(1, True, 236)}{kp_pic_card(2, False, 236)}</div><div style="flex: 1"></div>')
        else:
            lead = ''
            content = f'<div style="display: flex; gap: 14px; align-items: flex-start">{kp_col("D", 0, False, 242)}{kp_col("D", 1, True, 242)}{kp_col("D", 2, False, 242)}</div><div style="flex: 1"></div>'
        content += f'<div style="display: flex; align-items: center; justify-content: space-between">{dots(2, 0)}{nxt}</div>'
        if not lead:
            return frame(o, head + f'<section aria-label="Em đã học" style="flex: 1; display: flex; flex-direction: column; gap: 16px">{content}</section>')
        return frame(o, head + zones(o, lead, content))
    if age == 'E':
        content = (f'<div class="e-lay" style="--d: 120ms; display: flex; align-items: center; gap: 16px; background: #FBF6EA; border-radius: 20px; {PAPER_SH}; padding: 12px">'
                   f'<div style="position: relative; width: 300px; height: 236px; flex-shrink: 0; border-radius: 14px; overflow: hidden">{art("art-dolphin", 300, 236)}<span style="position: absolute; left: 10px; bottom: 8px">{use("thumb-down", 72)}</span></div>'
                   f'<div style="flex: 1; display: flex; flex-direction: column; gap: 6px"><span style="font-size: 18px; font-weight: 700; color: #4E4336; text-decoration: line-through">A dolphin is a fish.</span><span style="font-size: 24px; font-weight: 700; line-height: 1.3">A dolphin is not a fish.</span></div>{speaker(72, GI, GIAY, "Nghe ý đúng")}</div>'
                   + word_cells('E', 4, 180) + objective('E'))
    else:
        content = myth_card('D') + word_cells('D', 4, 180) + objective('D')
    content += f'<div style="flex: 1"></div><div style="display: flex; align-items: center; justify-content: space-between">{dots(2, 1)}{nxt}</div>'
    return frame(o, head + f'<section aria-label="Nhớ nhé" style="flex: 1; display: flex; flex-direction: column; gap: 18px">{content}</section>')

# ---------- Thưởng ----------
def stars(n=2, total=3, size=64):
    out = ''
    for i in range(total):
        col = VANG if i < n else LOM
        out += f'<svg class="e-stamp" width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true" style="--d: {300+i*120}ms"><g {F}><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" fill="{col}"></path></g></svg>'
    return f'<div role="img" aria-label="{n} trên {total} sao" style="display: flex; gap: 6px">{out}</div>'

def stat_tile(icon_svg, num, label):
    return (f'<div role="img" aria-label="{label}" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px; height: 72px; background: #FBF6EA; border-radius: 10px; {PAPER_SH}">{icon_svg}<span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">{num}</span></div>')

ICON_OK = f'<svg width="34" height="34" viewBox="0 0 66 66" aria-hidden="true"><g {F}><circle cx="33" cy="32" r="29" fill="{LA}"></circle></g><path transform="translate(13.5 12.8) scale(1.6)" d="{CHECK}" fill="#FBF6EA"></path></svg>'
ICON_XP = f'<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><g {F}><path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="{VANG}"></path></g></svg>'
ICON_FIRE = f'<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><g {F}><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 2 1 3 2 3 0-3-1-5 1-8z" fill="{DO}"></path></g></svg>'

def new_card(age, w, pic_h):
    r = R(age)
    return (f'<div class="e-lay" style="--d: 520ms; position: relative; width: {w}px; box-sizing: border-box; background: #FBF6EA; border-radius: {r+4}px; box-shadow: 6px 8px 0 #E2A52A, 0 4px 8px rgba(91, 59, 23, 0.25); padding: 12px; transform: rotate(-1.5deg)">'
            f'<span style="position: absolute; left: -8px; top: -14px; z-index: 1">{tag("Thẻ mới", bg=DO, fg=GIAY, fs=16)}</span>'
            f'<div role="img" aria-label="Vẹt yến phụng" style="height: {pic_h}px; border-radius: {max(r-4,6)}px; background: #DCE3C8; display: flex; align-items: center; justify-content: center">{use("pic-parakeet", int(pic_h*0.85))}</div>'
            f'<div style="display: flex; align-items: flex-start; gap: 10px; padding: 12px 4px 2px 6px"><div style="flex: 1; display: flex; flex-direction: column; gap: 3px">'
            f'<span style="font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900; line-height: 1.05">Parakeet</span><span style="font-size: 14px; font-weight: 600; color: #4E4336">Vẹt yến phụng</span>'
            f'<span style="font-size: 16px; font-weight: 700; line-height: 1.32; margin-top: 6px">A parakeet can fly fast and far.</span><span style="font-size: 14px; color: #4E4336">Vẹt yến phụng bay nhanh và xa.</span></div>{speaker(T(age), GI if age=="E" else DIEP, GIAY if age=="E" else INK, "Nghe tên thẻ")}</div></div>')

def sticker(size):
    return (f'<button aria-label="Dán hình vẹt vào sổ" class="e-lay e-press" style="--d: 420ms; position: relative; width: {size}px; height: {size}px; border: none; padding: 0; background: transparent; cursor: pointer">'
            f'<span style="position: absolute; inset: 0; border-radius: 50%; background: #FBF6EA; box-shadow: 10px 12px 0 #E2A52A, 0 4px 8px rgba(91, 59, 23, 0.3); transform: rotate(-6deg); display: flex; align-items: center; justify-content: center">{use("pic-parakeet", int(size*0.72))}</span></button>')

def reward(o, age_name):
    age = ag(age_name)
    w, h = dims(o)
    home = primary('', 200, age=age, label='Về hành trình', d=700, href='#')
    if age == 'E':
        praise = f'<span class="e-lay" style="--d: 120ms; font-family: \'Phudu\', sans-serif; font-size: 56px; font-weight: 900; line-height: 1; color: {DO}">Great job!</span>'
        sub = '<span class="e-lay" style="--d: 160ms; font-size: 18px; color: #4E4336">Con làm tốt lắm!</span>'
        if o == 'L':
            left = f'<div style="display: flex; flex-direction: column; gap: 18px">{mascot(140, "m-happy")}{praise}{sub}{stars(2, 3, 76)}</div><div style="flex: 1"></div>'
            right = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{sticker(400)}</div><div style="display: flex; justify-content: flex-end">{home}</div>'
            return confetti(w) + frame(o, zones(o, left, right, lead_w=420), padding=f'{MT+24}px {MX}px {MB}px {MX+16}px')
        top = f'<div style="display: flex; align-items: center; gap: 24px">{mascot(140, "m-happy")}<div style="display: flex; flex-direction: column; gap: 10px">{praise}{sub}{stars(2, 3, 76)}</div></div>'
        mid = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{sticker(440)}</div><div style="display: flex; justify-content: flex-end">{home}</div>'
        return confetti(w) + frame(o, zones(o, top, mid), padding=f'{MT+24}px {MX}px {MB}px {MX}px')
    praise = f'<span class="e-lay" style="--d: 120ms; font-family: \'Phudu\', sans-serif; font-size: 48px; font-weight: 900; line-height: 1; color: {DO}">Well done!</span>'
    sub = f'<span class="e-lay" style="--d: 160ms; font-size: 15px; font-weight: 600; color: #4E4336">{LESSON}</span>'
    tiles = f'<div class="e-lay" style="--d: 420ms; display: flex; gap: 12px">{stat_tile(ICON_OK, "5/6", "5 trên 6 câu đúng")}{stat_tile(ICON_XP, "+40", "40 điểm kinh nghiệm")}{stat_tile(ICON_FIRE, "3", "3 ngày liên tiếp")}</div>'
    cards = secondary('Xem bộ thẻ', age='D')
    if o == 'L':
        left = f'<div style="display: flex; flex-direction: column; gap: 16px">{mascot(110, "m-happy")}{praise}{sub}{stars(2, 3, 64)}</div><div style="flex: 1"></div>{tiles}<div style="display: flex; gap: 12px; align-items: center">{cards}<div style="flex: 1"></div>{home}</div>'
        right = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{new_card("D", 440, 330)}</div>'
        return confetti(w) + frame(o, zones(o, left, right, lead_w=470, gap=56), padding=f'{MT+24}px {MX+8}px {MB}px {MX+8}px')
    top = f'<div style="display: flex; align-items: center; gap: 20px">{mascot(120, "m-happy")}<div style="display: flex; flex-direction: column; gap: 8px">{praise}{sub}{stars(2, 3, 60)}</div></div>'
    mid = f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{new_card("D", 460, 340)}</div>{tiles}<div style="display: flex; gap: 12px; align-items: center">{cards}<div style="flex: 1"></div>{home}</div>'
    return confetti(w) + frame(o, zones(o, top, mid), padding=f'{MT+24}px {MX}px {MB}px {MX}px')

if __name__ == '__main__':
    PAGES = ['Trang nhóm', 'Trang nhóm · Bé có biết?', 'Từ mới']
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        build(f'iPad-Learn-{nm}.dc.html', f'iPad {"dọc" if o=="P" else "ngang"} · Học (trang nhóm, Bé có biết?, Từ mới)',
              [('age', AGES, 'Discoverer'), ('page', PAGES, 'Trang nhóm · Bé có biết?')], lambda a, p, o=o: learn(o, a, p), 'SK-112 B · Học')
        if o == 'P':
            build(f'iPad-Recap-{nm}.dc.html', 'iPad dọc · Tổng kết bài',
                  [('age', AGES, 'Discoverer'), ('page', ['Trang 1 · Em đã học', 'Trang 2 · Nhớ nhé'], 'Trang 1 · Em đã học')], lambda a, p, o=o: recap(o, a, p), 'SK-112 B · Tổng kết')
        else:
            build(f'iPad-Recap-{nm}.dc.html', 'iPad ngang · Tổng kết bài (hai trang mở như sách)',
                  [('age', AGES, 'Discoverer')], lambda a, o=o: recap(o, a, ''), 'SK-112 B · Tổng kết')
        build(f'iPad-Reward-{nm}.dc.html', f'iPad {"dọc" if o=="P" else "ngang"} · Thưởng',
              [('age', AGES, 'Discoverer')], lambda a, o=o: reward(o, a), 'SK-112 B · Thưởng')
