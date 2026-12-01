from common import *
from gen_b import AGES, ag, ICON_FIRE, stars

SIDEBAR_W = 300
TABS = [('Hành trình', 'Journey'), ('Thẻ', 'Cards'), ('Từ vựng', 'Words'), ('Huy hiệu', 'Badges')]

def tab_icon(i, col=INK, s=30):
    paths = [
        f'<path d="M4 18c3-6 6-2 9-7s4-6 7-7" fill="none" stroke="{col}" stroke-width="2.6" stroke-linecap="round"></path><circle cx="4" cy="18" r="2.6" fill="{col}"></circle><circle cx="20" cy="4" r="2.6" fill="{col}"></circle>',
        f'<rect x="4" y="5" width="11" height="15" rx="2" fill="{col}" transform="rotate(-8 9 12)"></rect><rect x="10" y="4" width="11" height="15" rx="2" fill="{col}" opacity="0.55" transform="rotate(8 15 11)"></rect>',
        f'<rect x="3" y="5" width="18" height="14" rx="2" fill="{col}"></rect><path d="M7 10h10M7 14h6" stroke="#FBF6EA" stroke-width="2" stroke-linecap="round"></path>',
        f'<circle cx="12" cy="9" r="6" fill="{col}"></circle><path d="M8 13l-2 8 6-3 6 3-2-8z" fill="{col}"></path>']
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0">{paths[i]}</svg>'

def gear(s=26, col=INK):
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 2h3.4l.5 2.6 1.9.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.9 2.6.5v3.4l-2.6.5-.8 1.9 1.5 2.2-2.4 2.4-2.2-1.5-1.9.8-.5 2.6h-3.4l-.5-2.6-1.9-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.9L2 13.7v-3.4l2.6-.5.8-1.9-1.5-2.2 2.4-2.4 2.2 1.5 1.9-.8z" fill="{col}"></path><circle cx="12" cy="12" r="3.4" fill="#FBF6EA"></circle></svg>'

def chip(icon, num, label):
    return f'<a href="#" aria-label="{label}" class="e-press" style="height: 56px; box-sizing: border-box; padding: 0 14px; display: flex; align-items: center; gap: 8px; background: #FBF6EA; border-radius: 3px; {PAPER_SH}; text-decoration: none; color: #1E1B18; font-family: \'Phudu\', sans-serif; font-size: 24px; font-weight: 900">{icon}{num}</a>'

STAR = f'<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" fill="{VANG}"></path></svg>'
FIRE = ICON_FIRE.replace('width="34" height="34"', 'width="28" height="28"')

def avatar(s=64):
    return f'<span aria-hidden="true" style="width: {s}px; height: {s}px; flex-shrink: 0; border-radius: 50%; background: #F8E7BC; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.25); display: flex; align-items: center; justify-content: center">{use("m-happy", int(s*0.86))}</span>'

def sidebar(age, cur=0, h=None):
    t = T(age)
    items = ''
    for i, (vi, en) in enumerate(TABS):
        on = i == cur
        st = f'background: #FBF6EA; box-shadow: 5px 6px 0 {VANG}, 0 3px 4px rgba(91, 59, 23, 0.22);' if on else 'background: transparent;'
        items += (f'<a href="#" {"aria-current=\"page\" " if on else ""}class="e-press" style="height: {t}px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 14px; border-radius: {R(age)}px; {st} text-decoration: none; color: #1E1B18; font-family: \'Phudu\', sans-serif; font-size: {24 if age=="E" else 21}px; font-weight: {900 if on else 700}">'
                  f'{tab_icon(i, DO if on else INK)}{vi}</a>')
    greet = (f'<div style="display: flex; align-items: center; gap: 12px">{avatar(64)}<div style="display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 26px; font-weight: 900">Chào Minh!</span>'
             f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">{"Explorer · Year 1" if age=="E" else "Discoverer · Year 3"}</span></div></div>')
    chips = f'<div style="display: flex; gap: 10px">{chip(FIRE, "3", "Chuỗi 3 ngày, xem huy hiệu")}{chip(STAR, "12", "12 sao, xem huy hiệu")}</div>'
    settings = f'<a href="#" class="e-press" style="height: 48px; display: flex; align-items: center; gap: 10px; padding: 0 12px; text-decoration: none; color: #4E4336; font-size: 15px; font-weight: 700">{gear(24, SUB)}Cài đặt · Bố mẹ</a>'
    return (f'<nav aria-label="Điều hướng chính" class="e-lay" style="width: {SIDEBAR_W}px; flex-shrink: 0; box-sizing: border-box; height: 100%; padding: {MT}px 20px {MB}px 24px; background: #F7EFDD; box-shadow: 6px 0 10px -4px rgba(91, 59, 23, 0.25); display: flex; flex-direction: column; gap: 22px">'
            f'{greet}{chips}<div style="display: flex; flex-direction: column; gap: 8px">{items}</div><div style="flex: 1"></div>{settings}</nav>')

def tabbar(age, cur=0):
    t = 72 if age == 'E' else 64
    items = ''
    for i, (vi, en) in enumerate(TABS):
        on = i == cur
        st = f'background: #FBF6EA; box-shadow: 4px 5px 0 {VANG}, 0 3px 4px rgba(91, 59, 23, 0.22);' if on else ''
        items += f'<a href="#" {"aria-current=\"page\" " if on else ""}class="e-press" style="flex: 1; height: {t}px; border-radius: {R(age)}px; {st} display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; text-decoration: none; color: #1E1B18; font-size: 13px; font-weight: {700 if on else 600}">{tab_icon(i, DO if on else INK, 28)}{vi}</a>'
    return f'<nav aria-label="Điều hướng chính" style="flex-shrink: 0; align-self: center; width: 600px; display: flex; gap: 8px; padding: 6px; border-radius: {R(age)+4}px; background: #F7EFDD; box-shadow: 0 -2px 8px rgba(91, 59, 23, 0.18)">{items}</nav>'

def topbar(age):
    return (f'<header class="e-lay" style="display: flex; align-items: center; gap: 14px; flex-shrink: 0">{avatar(64)}<div style="flex: 1; display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 28px; font-weight: 900">Chào Minh!</span>'
            f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">{"Explorer · Year 1" if age=="E" else "Discoverer · Year 3"}</span></div>{chip(FIRE, "3", "Chuỗi 3 ngày")}{chip(STAR, "12", "12 sao")}'
            f'<a href="#" aria-label="Cài đặt" class="e-press" style="width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #FBF6EA; {PAPER_SH}">{gear(26)}</a></header>')

TOPICS = [('Động vật quanh em', 'pic-parakeet', GI, 'learning', '2/5'), ('Cá và loài bơi', 'pic-goldfish', CHAM, 'new', '0/4'),
          ('Côn trùng nhỏ', 'pic-butterfly', VANG, 'new', '0/5'), ('Vòng đời của ếch', 'pic-frog', LA, 'new', '0/4'),
          ('Nhện và cua', 'pic-spider', NAU, 'soon', ''), ('Chim và lông vũ', 'pic-feather', DO, 'soon', '')]

def continue_card(age, w_css='100%', big=False):
    r = R(age) + 2
    ph = 170 if big else 150
    lesson = 'Bài 2/5 · Con vật ăn gì?' if age == 'D' else ''
    txt = (f'<span style="font-size: 13px; font-weight: 700; color: {DO}">Học tiếp</span>'
           f'<span style="font-family: \'Phudu\', sans-serif; font-size: {30 if age=="E" else 26}px; font-weight: 900; line-height: 1.05">Động vật quanh em</span>'
           + (f'<span style="font-size: 15px; font-weight: 600">{lesson}</span><span style="font-size: 13px; color: #4E4336">2/5 bài · khoảng 8 phút</span>' if age == 'D' else '')
           + f'<div role="img" aria-label="Đã xong 2 trên 5 bài" style="display: flex; gap: 4px; margin-top: 6px">' + ''.join(f'<span style="width: 26px; height: 8px; border-radius: 2px; background: {LA if i<2 else LOM}"></span>' for i in range(5)) + '</div>')
    btn = primary('Học tiếp' if age == 'D' else '', 200 if age == 'D' else 160, age=age, label='Học tiếp bài 2', d=200)
    return (f'<div class="e-lay" style="--d: 80ms; width: {w_css}; box-sizing: border-box; display: flex; align-items: center; gap: 20px; background: #FBF6EA; border-radius: {r}px; box-shadow: 0 8px 0 {VANG}, 0 10px 14px rgba(91, 59, 23, 0.22); padding: 14px 20px 14px 14px">'
            f'<div role="img" aria-label="Ảnh chủ đề" style="width: {int(ph*1.3)}px; height: {ph}px; flex-shrink: 0; border-radius: {max(r-4,6)}px; overflow: hidden">{art("art-egret", int(ph*1.3), ph)}</div>'
            f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">{txt}</div>{btn}</div>')

def station(age, t, side, i):
    name, pic, col, state, cnt = t
    disc = 96 if age == 'E' else 76
    op = 'opacity: 0.55;' if state == 'soon' else ''
    ring = f'box-shadow: 0 0 0 6px {VANG}, 0 4px 6px rgba(91, 59, 23, 0.3);' if state == 'learning' else 'box-shadow: 0 3px 4px rgba(91, 59, 23, 0.3);'
    sub = {'learning': f'Đang học · {cnt} bài', 'new': f'Chủ đề mới · {cnt} bài', 'soon': 'Sắp có'}[state]
    label = (f'<span style="display: flex; flex-direction: column; text-align: {"left" if side=="L" else "right"}"><span style="font-family: \'Phudu\', sans-serif; font-size: {22 if age=="E" else 19}px; font-weight: 900; line-height: 1.1">{name}</span>'
             + (f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">{sub}</span>' if age == 'D' else '') + '</span>')
    d = f'<span style="{op} width: {disc}px; height: {disc}px; flex-shrink: 0; border-radius: 50%; background: {col}; {ring} display: flex; align-items: center; justify-content: center"><span style="width: {disc-16}px; height: {disc-16}px; border-radius: 50%; background: #FBF6EA; display: flex; align-items: center; justify-content: center">{use(pic, disc-28)}</span></span>'
    inner = d + label if side == 'L' else label + d
    tagname = 'div' if state == 'soon' else 'a'
    href = '' if state == 'soon' else ' href="#"'
    return (f'<{tagname}{href} class="e-lay e-press" style="--d: {200+i*50}ms; display: flex; align-items: center; gap: 14px; text-decoration: none; color: #1E1B18; align-self: {"flex-start" if side=="L" else "flex-end"}; min-height: {disc}px">{inner}</{tagname}>')

def stones(n=5, flip=False):
    out = ''
    for k in range(n):
        x = 20 + k * 18 if not flip else 20 + (n - 1 - k) * 18
        out += f'<span style="width: 14px; height: 9px; border-radius: 50%; background: #C9B993; margin-left: {x}%; box-shadow: 0 1px 1px rgba(91, 59, 23, 0.25)"></span>'
    return f'<div aria-hidden="true" style="display: flex; flex-direction: column; gap: 6px; padding: 0 60px">{out}</div>'

def journey(age, n=4):
    seg = f'<div style="display: flex; align-items: baseline; gap: 12px"><span style="font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900">Chặng 1</span><span style="font-size: 13px; font-weight: 600; color: #4E4336">1/6 xong</span></div>'
    out = seg
    for i, t in enumerate(TOPICS[:n]):
        side = 'L' if i % 2 == 0 else 'R'
        out += station(age, t, side, i)
        if i < n - 1:
            out += stones(4, side == 'R')
    return f'<section aria-label="Hành trình Year 3" style="display: flex; flex-direction: column; gap: 4px; padding: 0 12px">{out}</section>'

def home(o, age_name):
    age = ag(age_name)
    w, h = dims(o)
    if o == 'L':
        content = (f'<main style="flex: 1; min-width: 0; box-sizing: border-box; padding: {MT}px {MX}px {MB}px 36px; display: flex; flex-direction: column; gap: 22px; overflow: hidden">'
                   f'{continue_card(age)}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0 40px">{journey(age, 3)}{journey_b(age)}</div></main>')
        return f'<div style="position: relative; z-index: 1; width: {w}px; height: {h}px; display: flex">{sidebar(age, 0)}{content}</div>'
    body = topbar(age) + continue_card(age, big=True) + f'<div style="flex: 1; min-height: 0; overflow: hidden">{journey(age, 5)}</div>' + tabbar(age, 0)
    return frame(o, body)

def journey_b(age):
    out = f'<div style="display: flex; align-items: baseline; gap: 12px"><span style="font-family: \'Phudu\', sans-serif; font-size: 20px; font-weight: 900">Chặng 2</span><span style="font-size: 13px; font-weight: 600; color: #4E4336">0/5 xong</span></div>'
    for i, t in enumerate(TOPICS[3:6]):
        side = 'L' if i % 2 == 0 else 'R'
        out += station(age, t, side, i + 4)
        if i < 2:
            out += stones(4, side == 'R')
    return f'<section aria-label="Chặng 2" style="display: flex; flex-direction: column; gap: 4px; padding: 0 12px">{out}</section>'

# ---------- Chủ đề · danh sách bài ----------
LESSONS = [('Con vật di chuyển thế nào?', 'done', 'art-buffalo'), ('Con vật ăn gì?', 'next', 'art-egret'), ('Nhà của con vật', 'todo', 'art-dolphin'),
           ('Con vật lớn lên', 'todo', 'art-buffalo'), ('Ôn tập chủ đề', 'soon', None)]

def lesson_card(age, i, t, w, d):
    name, st, pic = t
    r = R(age)
    ph = int(w * 0.66)
    if st == 'soon':
        return (f'<div class="e-lay" style="--d: {d}ms; width: {w}px; box-sizing: border-box; border-radius: {r}px; {SUNKEN}; padding: 10px; display: flex; flex-direction: column; gap: 8px">'
                f'<div style="height: {ph}px; border-radius: {max(r-4,4)}px; background: #E2D4B4"></div><span style="font-size: 13px; font-weight: 700; color: #4E4336">Bài {i+1} · Sắp có</span><span style="font-size: 17px; font-weight: 700; color: #4E4336">{name}</span></div>')
    raised = st == 'next'
    sh = f'box-shadow: 0 8px 0 {VANG}, 0 10px 14px rgba(91, 59, 23, 0.25); translate: 0 -6px;' if raised else PAPER_SH + ';'
    mark = ''
    if st == 'done':
        mark = f'<span style="position: absolute; right: -8px; top: -10px">{seal(40, LA, label="Đã xong")}</span>'
    nxt = f'<span style="position: absolute; left: 14px; top: 14px">{tag("Học tiếp", bg=DO, fg=GIAY, fs=15)}</span>' if raised else ''
    return (f'<a href="#" class="e-lay e-press" style="--d: {d}ms; position: relative; width: {w}px; box-sizing: border-box; border-radius: {r}px; background: #FBF6EA; {sh} padding: 10px; display: flex; flex-direction: column; gap: 6px; text-decoration: none; color: #1E1B18">'
            f'<div style="height: {ph}px; border-radius: {max(r-4,4)}px; overflow: hidden">{art(pic, "100%", ph)}</div>{nxt}{mark}'
            f'<span style="font-size: 13px; font-weight: 700; color: #4E4336; padding: 0 4px">Bài {i+1}</span><span style="font-size: {19 if age=="E" else 17}px; font-weight: 700; line-height: 1.25; padding: 0 4px 4px">{name}</span></a>')

def topic(o, age_name):
    age = ag(age_name)
    head = header(age, '' if age == 'E' else 'Động vật quanh em', '' if age == 'E' else 'Chủ đề · Mức 2', back_label='Về hành trình')
    prog = (f'<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 15px; font-weight: 700">2/5 bài · khoảng 8 phút mỗi bài</span>'
            f'<div role="img" aria-label="Đã xong 2 trên 5 bài" style="display: flex; gap: 5px">' + ''.join(f'<span style="width: 40px; height: 10px; border-radius: 2px; background: {LA if i<1 else (VANG if i==1 else LOM)}"></span>' for i in range(5)) + '</div></div>')
    cover = lambda w_, h_: f'<div class="e-lay" role="img" aria-label="Ảnh bìa chủ đề" style="--d: 60ms; width: {w_}; height: {h_}px; flex-shrink: 0; border-radius: {R(age)+2}px; overflow: hidden; background: #FBF6EA; padding: 8px; box-sizing: border-box; {PAPER_SH}"><div style="width: 100%; height: 100%; border-radius: {R(age)}px; overflow: hidden">{art("art-buffalo", "100%", "100%")}</div></div>'
    title = f'<span style="font-family: \'Phudu\', sans-serif; font-size: {34 if age=="E" else 30}px; font-weight: 900; line-height: 1.05">Động vật quanh em</span>'
    say = (f'<div class="e-lay" style="--d: 120ms; display: flex; align-items: flex-end; gap: 10px">{mascot(72 if age=="D" else 88, "m-talk")}'
           f'{bubble(age, "Next: What do animals eat?", "Bài tiếp: Con vật ăn gì?", "left", True, fs=17 if age=="D" else 19)}</div>')
    if o == 'L':
        cw = 220
        cards = ''.join(lesson_card(age, i, t, cw, 160 + i * 40) for i, t in enumerate(LESSONS))
        lead = cover('100%', 230) + title + prog + '<div style="flex: 1"></div>' + say
        content = f'<div role="list" aria-label="Các bài" style="display: grid; grid-template-columns: repeat(3, {cw}px); gap: 26px 20px; justify-content: center; padding-top: 8px">{cards}</div>'
        return frame(o, head + zones(o, lead, content, lead_label='Chủ đề', content_label='Các bài'))
    cw = 236
    cards = ''.join(lesson_card(age, i, t, cw, 160 + i * 40) for i, t in enumerate(LESSONS))
    lead = f'<div style="display: flex; gap: 22px; align-items: center">{cover("300px", 210)}<div style="flex: 1; display: flex; flex-direction: column; gap: 12px">{title}{prog}</div></div>' + say
    content = f'<div role="list" aria-label="Các bài" style="display: grid; grid-template-columns: repeat(3, {cw}px); gap: 26px 24px; justify-content: center; padding-top: 6px">{cards}</div>'
    return frame(o, head + zones(o, lead, content, content_label='Các bài'))

# ---------- Onboarding ----------
def scene(w, h):
    return (f'<div role="img" aria-label="Bạn đồng hành vẫy chào trên đồi" class="e-lay" style="position: relative; width: {w}px; height: {h}px; flex-shrink: 0">'
            f'<svg width="{w}" height="{h}" viewBox="0 0 400 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true" style="position: absolute; inset: 0">'
            f'<g {F}><circle cx="320" cy="70" r="34" fill="{VANG_L}"></circle></g>'
            f'<g {F}><path d="M0 250 Q100 190 210 236 T400 220 V320 H0 Z" fill="#A9BC78"></path></g>'
            f'<g {F}><path d="M0 280 Q140 240 260 276 T400 268 V320 H0 Z" fill="#8FA65E"></path></g>'
            f'<g {F}><ellipse cx="80" cy="230" rx="30" ry="20" fill="{GI_D}"></ellipse></g><g {F}><rect x="77" y="236" width="6" height="26" rx="3" fill="{NAU}"></rect></g>'
            f'</svg><div style="position: absolute; left: 50%; bottom: {int(h*0.12)}px; translate: -50% 0">{mascot(int(h*0.55), "m-happy", True)}</div></div>')

def field(label, value, hint=''):
    return (f'<label style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 15px; font-weight: 700">{label}</span>'
            f'<span style="height: 56px; box-sizing: border-box; display: flex; align-items: center; padding: 0 16px; border-radius: 10px; background: #FBF6EA; box-shadow: inset 0 2px 4px rgba(91, 59, 23, 0.2); font-size: 18px; font-weight: 600">{value}</span>'
            + (f'<span style="font-size: 13px; color: #4E4336">{hint}</span>' if hint else '') + '</label>')

def seg(label, opts, cur):
    items = ''.join(f'<button aria-pressed="{"true" if i==cur else "false"}" class="e-press" style="flex: 1; height: 56px; border: none; border-radius: 3px; cursor: pointer; font-family: inherit; font-size: 16px; font-weight: 700; color: #1E1B18; {"background: #FBF6EA; box-shadow: 4px 5px 0 " + VANG + ", 0 2px 3px rgba(91, 59, 23, 0.25);" if i==cur else "background: transparent;"}">{o}</button>' for i, o in enumerate(opts))
    return f'<div role="group" aria-label="{label}" style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 15px; font-weight: 700">{label}</span><div style="display: flex; gap: 6px; padding: 5px; border-radius: 6px; {SUNKEN}">{items}</div></div>'

def onboarding(o, state):
    w, h = dims(o)
    if state.startswith('Chào'):
        title = f'<span style="font-family: \'Phudu\', sans-serif; font-size: 60px; font-weight: 900; line-height: 0.95; color: {DO}">Science Kids</span>'
        sub = '<span style="font-size: 22px; font-weight: 700; line-height: 1.3">Learn science in English and Vietnamese.</span><span style="font-size: 17px; color: #4E4336">Học khoa học bằng tiếng Anh và tiếng Việt.</span>'
        btns = primary('Bắt đầu', BTN_W, age='E', d=300) + '<a href="#" style="font-size: 16px; font-weight: 700; padding: 12px 0">Bố mẹ đã có tài khoản? Đăng nhập</a>'
        if o == 'L':
            body = (f'<div style="flex: 1; display: flex; align-items: center; gap: 48px">{scene(560, 560)}'
                    f'<div style="flex: 1; display: flex; flex-direction: column; gap: 14px">{title}{sub}<div style="height: 18px"></div>{btns}</div></div>')
        else:
            body = (f'<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; text-align: center">{scene(600, 520)}'
                    f'<div style="display: flex; flex-direction: column; align-items: center; gap: 12px; max-width: 560px">{title}{sub}<div style="height: 14px"></div>{btns}</div></div>')
        return frame(o, body)
    head = header('D', 'Hồ sơ của bé', 'Bố mẹ thiết lập · 2/2', back_label='Quay lại chọn chế độ học')
    privacy = f'<div style="display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px; border-radius: 10px; background: #F7EFDD"><span aria-hidden="true" style="width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; background: {GI}; flex-shrink: 0"></span><span style="font-size: 14px; line-height: 1.45; color: #4E4336">Chỉ lưu tên gọi và lớp của bé. Không cần email hay ảnh của bé.</span></div>'
    av = ''.join(f'<button aria-label="Hình {i+1}" aria-pressed="{"true" if i==1 else "false"}" class="e-press" style="width: 72px; height: 72px; border: none; padding: 0; border-radius: 50%; cursor: pointer; background: {c}; {"box-shadow: 0 0 0 5px " + VANG + ", 0 3px 4px rgba(91, 59, 23, 0.3);" if i==1 else PAPER_SH + ";"} display: flex; align-items: center; justify-content: center">{use(p, 56)}</button>' for i, (p, c) in enumerate([('pic-cat', '#E6D9BC'), ('m-happy', '#F8E7BC'), ('pic-parakeet', '#DCE3C8'), ('pic-goldfish', '#D5DEE6'), ('pic-butterfly', '#F4E1D6')]))
    form = (field('Tên gọi của bé', 'Minh', 'Tên gọi, ví dụ Minh') + seg('Bé đang học lớp mấy?', ['Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4', 'Lớp 5'], 2)
            + seg('Giọng đọc', ['Cả hai', 'Chỉ tiếng Anh', 'Tiếng Việt'], 0)
            + f'<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 15px; font-weight: 700">Chọn hình đại diện</span><div role="group" aria-label="Chọn hình đại diện" style="display: flex; gap: 14px">{av}</div></div>')
    start = primary('Bắt đầu hành trình', BTN_W, age='D', d=300)
    if o == 'L':
        lead = f'<div class="e-lay" style="display: flex; flex-direction: column; gap: 18px">{mascot(150, "m-happy", True)}<span style="font-family: \'Phudu\', sans-serif; font-size: 34px; font-weight: 900; line-height: 1.05">Bé tên gì nhỉ?</span><span style="font-size: 16px; line-height: 1.45; color: #4E4336">Bố mẹ điền giúp bé nhé. Lớp của bé quyết định bài học bắt đầu từ đâu.</span>{privacy}</div>'
        content = f'<div class="e-lay" style="--d: 120ms; display: flex; flex-direction: column; gap: 22px; max-width: 620px">{form}</div><div style="flex: 1"></div><div style="display: flex; justify-content: flex-end; max-width: 620px">{start}</div>'
        return frame(o, head + zones(o, lead, content, lead_w=400, gap=56, lead_label='Giới thiệu', content_label='Hồ sơ'))
    lead = f'<div class="e-lay" style="display: flex; align-items: center; gap: 18px">{mascot(110, "m-happy", True)}<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-family: \'Phudu\', sans-serif; font-size: 32px; font-weight: 900">Bé tên gì nhỉ?</span><span style="font-size: 15px; color: #4E4336">Bố mẹ điền giúp bé nhé.</span></div></div>{privacy}'
    content = f'<div class="e-lay" style="--d: 120ms; display: flex; flex-direction: column; gap: 24px">{form}</div><div style="flex: 1"></div><div style="display: flex; justify-content: flex-end">{start}</div>'
    return frame(o, head + f'<div style="flex: 1; display: flex; justify-content: center"><div style="width: 640px; display: flex; flex-direction: column; gap: 24px">{zones(o, lead, content)}</div></div>')

if __name__ == '__main__':
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        on = 'dọc' if o == 'P' else 'ngang'
        build(f'iPad-Home-{nm}.dc.html', f'iPad {on} · Trang chủ · Hành trình', [('age', AGES, 'Discoverer')], lambda a, o=o: home(o, a), 'SK-112 A · Trang chủ')
        build(f'iPad-Topic-{nm}.dc.html', f'iPad {on} · Chủ đề · danh sách bài', [('age', AGES, 'Discoverer')], lambda a, o=o: topic(o, a), 'SK-112 A · danh sách bài')
        build(f'iPad-Onboarding-{nm}.dc.html', f'iPad {on} · Onboarding', [('state', ['Chào mừng', 'Hồ sơ của bé'], 'Chào mừng')], lambda s, o=o: onboarding(o, s), 'SK-112 A · onboarding')
