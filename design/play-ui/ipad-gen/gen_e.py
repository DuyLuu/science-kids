from common import *
from gen_b import AGES, ag
from gen_a import sidebar, tabbar, topbar, gear, FIRE, STAR
from gen_c import NAMES

CARDS = [('pic-parakeet', '#DCE3C8', 1), ('pic-goldfish', '#D5DEE6', 1), ('pic-butterfly', '#F4E1D6', 1), (None, None, 4), (None, None, 5),
         ('pic-frog', '#DCE3C8', 1), ('pic-spider', '#E6D9BC', 1), (None, None, 3), (None, None, 4), (None, None, 5)]

def card_tile(age, p, bg, n, w, d):
    r = R(age)
    h = int(w * 1.34)
    if not p:
        return (f'<div role="img" aria-label="Thẻ chưa có. Học xong bài {n} để nhận" class="e-lay" style="--d: {d}ms; width: {w}px; height: {h}px; box-sizing: border-box; border-radius: {r}px; {SUNKEN}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px">'
                f'<span style="font-family: \'Phudu\', sans-serif; font-size: 36px; font-weight: 900; color: #C9B993">?</span><span style="font-size: 13px; font-weight: 700; color: #4E4336">Bài {n}</span></div>')
    en, vi = NAMES[p]
    return (f'<button aria-label="Thẻ {vi}, đã có. Chạm để mở thẻ" class="e-lay e-press" style="--d: {d}ms; width: {w}px; height: {h}px; box-sizing: border-box; border: none; border-radius: {r}px; background: #FBF6EA; {PAPER_SH}; cursor: pointer; padding: 8px; display: flex; flex-direction: column; gap: 6px; font-family: inherit; color: #1E1B18">'
            f'<span style="flex: 1; border-radius: {max(r-4,4)}px; background: {bg}; display: flex; align-items: center; justify-content: center">{use(p, int(w*0.66))}</span>'
            f'<span style="font-family: \'Phudu\', sans-serif; font-size: 17px; font-weight: 900">{en}</span></button>')

def set_head(title, sub):
    return f'<div style="display: flex; align-items: baseline; gap: 12px"><span style="font-family: \'Phudu\', sans-serif; font-size: 22px; font-weight: 900">{title}</span><span style="font-size: 14px; font-weight: 600; color: #4E4336">{sub}</span></div>'

def cards_tab(age, o):
    cols = 5 if o == 'L' else 4
    W = (1180 - 300 - 32 - 36) if o == 'L' else 756
    w = (W - (cols - 1) * 18) // cols
    w = min(w, 168)
    a = ''.join(card_tile(age, p, bg, n, w, 120 + i * 25) for i, (p, bg, n) in enumerate(CARDS[:5]))
    b = ''.join(card_tile(age, p, bg, n, w, 260 + i * 25) for i, (p, bg, n) in enumerate(CARDS[5:]))
    g = lambda x: f'<div role="list" style="display: grid; grid-template-columns: repeat({cols}, {w}px); gap: 18px">{x}</div>'
    return (f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'Phudu\', sans-serif; font-size: 32px; font-weight: 900">Bộ thẻ</span><span style="font-size: 15px; color: #4E4336">Chạm thẻ đã có để xem mặt sau</span></div>'
            + set_head('Thẻ động vật', 'Đã có 3/5') + g(a) + set_head('Thẻ vòng đời', 'Đã có 2/5') + g(b))

WORDS = [('wing', 'cánh', 'pic-parakeet'), ('feather', 'lông vũ', 'pic-feather'), ('fin', 'vây', 'pic-goldfish'), ('paw', 'bàn chân', 'pic-dog'),
         ('tadpole', 'nòng nọc', 'pic-tadpole'), ('insect', 'côn trùng', 'pic-butterfly'), ('legs', 'chân', 'pic-spider'), ('shell', 'mai', 'pic-crab'), ('frog', 'con ếch', 'pic-frog')]

def words_tab(age, o):
    cols = 3 if o == 'L' else 2
    r = R(age)
    rows = ''.join(f'<button aria-label="{w_}, {v_}" class="e-lay e-press" style="--d: {120+i*25}ms; height: 104px; box-sizing: border-box; border: none; border-radius: {r}px; background: #FBF6EA; {PAPER_SH}; cursor: pointer; padding: 10px 12px 10px 10px; display: flex; align-items: center; gap: 14px; font-family: inherit; color: #1E1B18; text-align: left">'
                   f'<span style="width: 84px; height: 84px; flex-shrink: 0; border-radius: {max(r-4,4)}px; background: #F0E6CF; display: flex; align-items: center; justify-content: center">{use(p_, 70)}</span>'
                   f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 24px; font-weight: 900">{w_}</span><span style="font-size: 14px; font-weight: 600; color: #4E4336">{v_}</span></span></button>' for i, (w_, v_, p_) in enumerate(WORDS))
    filt = ''.join(f'<button aria-pressed="{"true" if i==0 else "false"}" class="e-press" style="height: 48px; padding: 0 16px; border: none; border-radius: 3px; cursor: pointer; font-family: inherit; font-size: 15px; font-weight: 700; color: #1E1B18; {"background: #FBF6EA; box-shadow: 4px 5px 0 " + VANG + ", 0 2px 3px rgba(91, 59, 23, 0.25);" if i==0 else "background: transparent;"}">{t}</button>' for i, t in enumerate(['Tất cả · 9', 'Động vật quanh em · 6', 'Vòng đời của ếch · 3']))
    return (f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'Phudu\', sans-serif; font-size: 32px; font-weight: 900">Từ vựng</span><span style="font-size: 15px; color: #4E4336">Chạm một từ để nghe</span></div>'
            f'<div role="group" aria-label="Lọc theo chủ đề" style="display: flex; gap: 6px; padding: 5px; border-radius: 6px; {SUNKEN}; align-self: flex-start">{filt}</div>'
            f'<div role="list" style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 16px">{rows}</div>')

def badges_tab(age, o):
    days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
    stt = ['done', 'done', 'rest', 'done', 'today', '', '']
    cells = ''
    for d_, s_ in zip(days, stt):
        if s_ == 'done':
            box = f'<span style="width: 52px; height: 52px; border-radius: 3px; background: {LA}; box-shadow: 0 2px 3px rgba(91, 59, 23, 0.3); display: flex; align-items: center; justify-content: center"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="{CHECK}" fill="#FBF6EA"></path></svg></span>'
        elif s_ == 'rest':
            box = f'<span style="width: 52px; height: 52px; border-radius: 3px; background: #E2D4B4; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #4E4336">nghỉ</span>'
        elif s_ == 'today':
            box = f'<span style="width: 52px; height: 52px; border-radius: 3px; background: #FBF6EA; box-shadow: 0 0 0 4px {VANG}, 0 2px 3px rgba(91, 59, 23, 0.3)"></span>'
        else:
            box = f'<span style="width: 52px; height: 52px; border-radius: 3px; {SUNKEN}"></span>'
        cells += f'<span style="display: flex; flex-direction: column; align-items: center; gap: 6px">{box}<span style="font-size: 13px; font-weight: 700">{d_}</span></span>'
    week = (f'<div class="e-lay" role="img" aria-label="Tuần này: đã học thứ Hai, thứ Ba, thứ Năm; nghỉ thứ Tư; hôm nay thứ Sáu" style="--d: 100ms; display: flex; align-items: center; gap: 24px; background: #FBF6EA; border-radius: {R(age)}px; {PAPER_SH}; padding: 18px 22px">'
            f'<div style="display: flex; flex-direction: column; gap: 4px; min-width: 170px"><span style="display: flex; align-items: center; gap: 8px; font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">{FIRE}Chuỗi 3 ngày</span><span style="font-size: 14px; color: #4E4336">Mỗi tuần, em được nghỉ 1 ngày mà không mất chuỗi.</span></div>'
            f'<div style="flex: 1; display: flex; justify-content: space-between">{cells}</div></div>')
    stars_ = f'<div class="e-lay" style="--d: 160ms; display: flex; align-items: center; gap: 10px; font-family: \'Phudu\', sans-serif; font-size: 26px; font-weight: 900">{STAR}12 sao</div>'
    bq = [('Con vật sống thế nào?', 'pic-parakeet', GI, 'Đang học · 1/3 chủ đề'), ('Nước đi đâu?', 'pic-goldfish', CHAM, 'Chưa bắt đầu'), ('Cây cần gì?', 'pic-frog', LA, 'Chưa bắt đầu'),
          ('Ánh sáng từ đâu?', 'pic-butterfly', VANG, 'Chưa bắt đầu'), ('Vật liệu là gì?', 'pic-crab', DO, 'Chưa bắt đầu'), ('Trái đất đổi thay', 'pic-spider', NAU, 'Chưa bắt đầu')]
    cols = 3 if o == 'L' else 3
    tiles = ''.join(f'<a href="#" class="e-lay e-press" style="--d: {220+i*30}ms; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 10px; border-radius: {R(age)}px; background: #FBF6EA; {PAPER_SH}; text-decoration: none; color: #1E1B18; text-align: center">'
                    f'<span style="{"opacity: 0.5; " if i else ""}width: 84px; height: 84px; border-radius: 50%; background: {c}; display: flex; align-items: center; justify-content: center; box-shadow: 0 3px 4px rgba(91, 59, 23, 0.3)"><span style="width: 68px; height: 68px; border-radius: 50%; background: #FBF6EA; display: flex; align-items: center; justify-content: center">{use(p, 54)}</span></span>'
                    f'<span style="font-family: \'Phudu\', sans-serif; font-size: 18px; font-weight: 900; line-height: 1.1">{t}</span><span style="font-size: 13px; font-weight: 600; color: #4E4336">{s}</span></a>' for i, (t, p, c, s) in enumerate(bq))
    return (f'<span style="font-family: \'Phudu\', sans-serif; font-size: 32px; font-weight: 900">Huy hiệu và chuỗi ngày</span>{week}{stars_}'
            + set_head('Câu hỏi lớn', 'Chạm để xem chủ đề') + f'<div role="list" style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 16px">{tiles}</div>')

def collection(o, age_name, tab):
    age = ag(age_name)
    w, h = dims(o)
    i = ['Thẻ', 'Từ vựng', 'Huy hiệu'].index(tab)
    body = [cards_tab, words_tab, badges_tab][i](age, o)
    if o == 'L':
        content = f'<main style="flex: 1; min-width: 0; box-sizing: border-box; padding: {MT}px {MX}px {MB}px 36px; display: flex; flex-direction: column; gap: 18px; overflow: hidden">{body}</main>'
        return f'<div style="position: relative; z-index: 1; width: {w}px; height: {h}px; display: flex">{sidebar(age, i + 1)}{content}</div>'
    return frame(o, topbar(age) + f'<main style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 18px; overflow: hidden">{body}</main>' + tabbar(age, i + 1))

# ---------- Góc phụ huynh · Cài đặt · Nguồn hình ----------
def list_row(title, sub='', on=False, chevron=True):
    st = f'background: #FBF6EA; box-shadow: 4px 5px 0 {VANG}, 0 2px 3px rgba(91, 59, 23, 0.25);' if on else 'background: transparent;'
    ch = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="#4E4336" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>' if chevron else ''
    return (f'<a href="#" {"aria-current=\"page\" " if on else ""}class="e-press" style="min-height: 56px; box-sizing: border-box; padding: 8px 14px; display: flex; align-items: center; gap: 12px; border-radius: 6px; {st} text-decoration: none; color: #1E1B18">'
            f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 16px; font-weight: 700">{title}</span>' + (f'<span style="font-size: 13px; color: #4E4336">{sub}</span>' if sub else '') + f'</span>{ch}</a>')

def settings_detail():
    opts = [('Cả hai', 'Tiếng Anh kèm tiếng Việt bên dưới, đọc cả hai giọng', True), ('English', 'Chỉ chữ và giọng tiếng Anh', False), ('Tiếng Việt', 'Chữ và giọng tiếng Việt; từ mới vẫn có từ tiếng Anh', False)]
    rows = ''.join(f'<button role="radio" aria-checked="{"true" if on else "false"}" class="e-press" style="min-height: 64px; box-sizing: border-box; border: none; border-radius: 10px; cursor: pointer; padding: 10px 16px; display: flex; align-items: center; gap: 14px; text-align: left; font-family: inherit; color: #1E1B18; background: #FBF6EA; {"box-shadow: 5px 6px 0 " + VANG + ", 0 3px 4px rgba(91, 59, 23, 0.22);" if on else PAPER_SH + ";"}">'
                   f'<span aria-hidden="true" style="width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; {"background: " + DO + "; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3);" if on else "background: #E6D9BC; box-shadow: inset 0 1px 3px rgba(91, 59, 23, 0.3);"}">{"<span style=\"width: 8px; height: 8px; border-radius: 50%; background: #FBF6EA\"></span>" if on else ""}</span>'
                   f'<span style="display: flex; flex-direction: column"><span style="font-size: 17px; font-weight: 700">{t}</span><span style="font-size: 14px; color: #4E4336">{s}</span></span></button>' for t, s, on in opts)
    return (f'<span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">Ngôn ngữ</span><span style="font-size: 15px; color: #4E4336">Cho bài học của Minh. Đổi là áp dụng ngay.</span>'
            f'<div role="radiogroup" aria-label="Ngôn ngữ" style="display: flex; flex-direction: column; gap: 12px">{rows}</div>')

def parent_detail():
    bars = ''.join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px"><div style="width: 34px; height: {h}px; border-radius: 3px 3px 0 0; background: {GI if h else LOM}"></div><span style="font-size: 12px; font-weight: 700">{d}</span></div>' for d, h in zip(['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], [60, 84, 4, 72, 40, 4, 4]))
    stat = lambda n, l: f'<div style="flex: 1; background: #FBF6EA; border-radius: 10px; {PAPER_SH}; padding: 14px 16px; display: flex; flex-direction: column"><span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">{n}</span><span style="font-size: 13px; font-weight: 600; color: #4E4336">{l}</span></div>'
    return (f'<span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">Tiến độ của Minh</span>'
            f'<div style="display: flex; gap: 14px">{stat("6", "bài đã xong")}{stat("41 phút", "tuần này")}{stat("83%", "câu đúng lần đầu")}</div>'
            f'<div role="img" aria-label="Số phút học mỗi ngày trong tuần" style="background: #FBF6EA; border-radius: 10px; {PAPER_SH}; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px"><span style="font-size: 15px; font-weight: 700">Phút học mỗi ngày</span><div style="display: flex; align-items: flex-end; justify-content: space-between; height: 110px">{bars}</div></div>'
            f'<div style="background: #FBF6EA; border-radius: 10px; {PAPER_SH}; padding: 14px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-size: 15px; font-weight: 700">Bài gần đây</span>'
            + ''.join(f'<div style="display: flex; justify-content: space-between; font-size: 15px; padding: 6px 0"><span>{a}</span><span style="font-weight: 700">{b}</span></div>' for a, b in [('Con vật di chuyển thế nào?', '2 sao'), ('Con vật ăn gì?', '3 sao'), ('Cá và loài bơi · bài 1', '2 sao')]) + '</div>')

def credits_detail():
    items = [('Cò bay trên ruộng', 'CC BY 4.0', 'Wikimedia Commons'), ('Cá heo nhảy', 'CC0', 'Openverse'), ('Trâu gặm cỏ', 'CC BY-SA 4.0', 'Wikimedia Commons'), ('Vẹt yến phụng', 'Hình vẽ của Science Kids', ''), ('Nòng nọc', 'CC BY 2.0', 'Flickr')]
    arts = ['art-egret', 'art-dolphin', 'art-buffalo', None, None]
    rows = ''
    for (t, lic, src), a in zip(items, arts):
        th = art(a, 72, 56, 4) if a else f'<span style="display: flex; width: 72px; height: 56px; border-radius: 4px; background: #DCE3C8; align-items: center; justify-content: center">{use("pic-parakeet", 48)}</span>'
        rows += f'<a href="#" style="display: flex; align-items: center; gap: 14px; padding: 10px 12px; border-radius: 6px; background: #FBF6EA; {PAPER_SH}; text-decoration: none; color: #1E1B18">{th}<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 700">{t}</span><span style="font-size: 13px; color: #4E4336">Giấy phép: {lic}{" · Nguồn: " + src if src else ""}</span></span></a>'
    return (f'<span style="font-family: \'Phudu\', sans-serif; font-size: 30px; font-weight: 900">Nguồn hình</span><span style="font-size: 15px; line-height: 1.45; color: #4E4336">Ảnh và hình vẽ trong bài học lấy từ các nguồn miễn phí cho phép dùng trong ứng dụng. Số hình trong bản này: 128</span>'
            f'<div role="list" style="display: flex; flex-direction: column; gap: 10px">{rows}</div>')

def parent(o, screen):
    w, h = dims(o)
    i = ['Cài đặt', 'Góc phụ huynh', 'Nguồn hình'].index(screen)
    detail = [settings_detail, parent_detail, credits_detail][i]()
    head = header('D', 'Bố mẹ', 'Đã qua cổng phụ huynh', back_label='Về trang chủ')
    lst = (f'<nav aria-label="Mục cho bố mẹ" style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: #4E4336; padding: 0 14px">HỒ SƠ · MINH</span>'
           + list_row('Ngôn ngữ', 'Cả hai', i == 0) + list_row('Tiến độ', '6 bài đã xong', i == 1)
           + '<span style="height: 12px"></span><span style="font-size: 13px; font-weight: 700; color: #4E4336; padding: 0 14px">TÀI KHOẢN</span>'
           + list_row('Gói và mở khoá', 'Miễn phí') + list_row('Hồ sơ con', '1 hồ sơ') + '<span style="height: 12px"></span><span style="font-size: 13px; font-weight: 700; color: #4E4336; padding: 0 14px">VỀ ỨNG DỤNG</span>'
           + list_row('Nguồn hình', '128 hình', i == 2) + list_row('Quyền riêng tư') + '</nav>')
    if o == 'L':
        return frame(o, head + f'<div style="flex: 1; min-height: 0; display: flex; gap: 40px"><div style="width: 340px; flex-shrink: 0">{lst}</div><section aria-label="{screen}" class="e-lay" style="flex: 1; max-width: 640px; display: flex; flex-direction: column; gap: 16px">{detail}</section></div>')
    # dọc: một cột 640 giữa màn; danh sách mục thành dải chọn trên đầu
    segs = ''.join(f'<a href="#" {"aria-current=\"page\" " if j==i else ""}class="e-press" style="flex: 1; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 3px; text-decoration: none; color: #1E1B18; font-size: 15px; font-weight: 700; {"background: #FBF6EA; box-shadow: 4px 5px 0 " + VANG + ", 0 2px 3px rgba(91, 59, 23, 0.25);" if j==i else ""}">{t}</a>' for j, t in enumerate(['Cài đặt', 'Tiến độ', 'Nguồn hình']))
    return frame(o, head + f'<div style="flex: 1; display: flex; justify-content: center"><div style="width: 640px; display: flex; flex-direction: column; gap: 18px"><nav aria-label="Mục cho bố mẹ" style="display: flex; gap: 6px; padding: 5px; border-radius: 6px; {SUNKEN}">{segs}</nav><section aria-label="{screen}" class="e-lay" style="display: flex; flex-direction: column; gap: 16px">{detail}</section></div></div>')

if __name__ == '__main__':
    for o, nm in (('P', 'Portrait'), ('L', 'Landscape')):
        on = 'dọc' if o == 'P' else 'ngang'
        build(f'iPad-Collection-{nm}.dc.html', f'iPad {on} · Bộ sưu tập (Thẻ, Từ vựng, Huy hiệu)', [('age', AGES, 'Discoverer'), ('tab', ['Thẻ', 'Từ vựng', 'Huy hiệu'], 'Thẻ')], lambda a, t, o=o: collection(o, a, t), 'SK-112 E · Bộ sưu tập')
        build(f'iPad-Parent-{nm}.dc.html', f'iPad {on} · Bố mẹ (Cài đặt, Góc phụ huynh, Nguồn hình)', [('screen', ['Cài đặt', 'Góc phụ huynh', 'Nguồn hình'], 'Cài đặt')], lambda s, o=o: parent(o, s), 'SK-112 E · Bố mẹ')
