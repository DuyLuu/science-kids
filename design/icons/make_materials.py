# SK-101 · Thư viện icon đồ dùng thí nghiệm (material_id), style E giấy cắt.
# Mỗi icon: khung 64 × 64, lớp giấy từ dưới lên, chỉ path / circle / ellipse / rect / g fill / transform (rotate, translate),
# fill-rule evenodd. Không filter, không opacity, không chữ, không gradient, không clipPath, không use, không stroke
# (cùng luật icon chủ đề, design/play-ui/journey-roadmap-spec.md mục 8). App thêm bóng shadow.paper_1.
# Danh sách id: content/rules.json › scientist.authoring.home_experiment.material_ids (45 id) + `scissors` (kéo trẻ em
# đầu tròn, đề xuất thêm, pm 02/12 cho phép kéo).
#
#   python3 design/icons/make_materials.py      # ghi design/icons/materials/<id>.svg
#
# Hình vẽ của designer Science Kids (credit "Science Kids", changes: ["drawn"]), không ảnh AI tạo sinh, không chữ.
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'materials')

INK = '#1E1B18'; SUB = '#4E4336'; GIAY = '#FBF6EA'; LOM = '#E2D4B4'; LOM_D = '#C9B993'; THAM = '#E6D9BC'
DO = '#A93A27'; DO_D = '#6E2216'; VANG = '#E2A52A'; VANG_D = '#B97F16'; VANG_L = '#F0C873'
GI = '#3B6E6A'; GI_D = '#2F5B57'; CHAM = '#2E4A6E'; CHAM_D = '#24395A'; NAU = '#8A5E3B'
# màu tự nhiên dịu ngoài token (trộn từ token, như icon chủ đề)
ICE = '#CFDCD8'; ICE_M = '#9FBDB8'; ICE_D = '#7EA39E'
STEEL = '#B8C4C2'; STEEL_D = '#8E9C9A'
LEAF = '#6F8F3E'; LEAF_D = '#557230'; LEAF_L = '#A9BF6E'
KRAFT = '#D6B27C'; KRAFT_D = '#C29A62'; WOOD = '#D9B26A'; WOOD_D = '#B98A5A'; WOOD_DD = '#9A7048'
SKIN = '#E4B48A'; PINK = '#D98A76'; RED_L = '#C9584A'; SOIL = '#6B4A2E'; SOIL_D = '#4E3420'
CHAM_M = '#4F6E8E'


def ring(cx, cy, ro, ri):
    return (f'<path fill-rule="evenodd" d="M{cx-ro} {cy} A{ro} {ro} 0 1 0 {cx+ro} {cy} A{ro} {ro} 0 1 0 {cx-ro} {cy} Z '
            f'M{cx-ri} {cy} A{ri} {ri} 0 1 0 {cx+ri} {cy} A{ri} {ri} 0 1 0 {cx-ri} {cy} Z"/>')


def ering(cx, cy, rxo, ryo, rxi, ryi):
    return (f'<path fill-rule="evenodd" d="M{cx-rxo} {cy} A{rxo} {ryo} 0 1 0 {cx+rxo} {cy} A{rxo} {ryo} 0 1 0 {cx-rxo} {cy} Z '
            f'M{cx-rxi} {cy} A{rxi} {ryi} 0 1 0 {cx+rxi} {cy} A{rxi} {ryi} 0 1 0 {cx-rxi} {cy} Z"/>')


def drop(cx, top, r):
    """giọt nước: đỉnh nhọn ở (cx, top), đáy tròn bán kính r."""
    cy = top + r * 2.1
    return (f'<path d="M{cx} {top} C {cx} {top}, {cx+r} {cy-r*0.9}, {cx+r} {cy} A{r} {r} 0 0 1 {cx-r} {cy} '
            f'C {cx-r} {cy-r*0.9}, {cx} {top}, {cx} {top} Z"/>')


def iso_cube(x, y, s, top, left, right):
    """khối lập phương nhìn chéo; (x, y) = đỉnh trên cùng, s = cạnh."""
    h = s * 0.5
    return [(left, 'p', f'<path d="M{x-s} {y+h} L{x} {y+2*h} V{y+2*h+s} L{x-s} {y+h+s} Z"/>'),
            (right, 'p', f'<path d="M{x} {y+2*h} L{x+s} {y+h} V{y+h+s} L{x} {y+2*h+s} Z"/>'),
            (top, 'p', f'<path d="M{x} {y} L{x+s} {y+h} L{x} {y+2*h} L{x-s} {y+h} Z"/>')]


# Mỗi icon: (id, en, vi, mô tả, [(fill, 'p' lớp giấy | 'd' chi tiết, nội dung)])
M = []


def add(mid, en, vi, desc, layers):
    M.append((mid, en, vi, desc, layers))


add('apple', 'apple', 'quả táo', 'quả táo đỏ, cuống, lá', [
    (LEAF, 'p', '<path d="M34 17 C 37 8, 46 6, 51 8 C 48 15, 41 19, 34 17 Z"/>'),
    (DO_D, 'p', '<path d="M32 22 C 24 15, 10 19, 10 34 C 10 49, 20 59, 27 59 C 30 59, 31 57.5, 32 57.5 C 33 57.5, 34 59, 37 59 C 44 59, 54 49, 54 34 C 54 19, 40 15, 32 22 Z"/>'),
    (DO, 'p', '<path d="M32 21 C 24 14, 11 18, 11 32 C 11 46, 20 55, 27 55.6 C 30 55.8, 31 54.6, 32 54.6 C 33 54.6, 34 55.8, 37 55.6 C 44 55, 53 46, 53 32 C 53 18, 40 14, 32 21 Z"/>'),
    (NAU, 'p', '<rect x="30.6" y="8" width="3" height="15" rx="1.5" transform="rotate(12 32 15)"/>'),
    (RED_L, 'd', '<ellipse cx="20" cy="30" rx="3" ry="6" transform="rotate(20 20 30)"/>'),
])

add('ball', 'ball', 'quả bóng', 'quả bóng sọc đỏ son, giấy, vàng hoè; bóng đổ dưới chân', [
    (LOM_D, 'p', '<ellipse cx="32" cy="58" rx="17" ry="3.4"/>'),
    (DO, 'p', '<circle cx="32" cy="32" r="22"/>'),
    (GIAY, 'p', '<path d="M32 10 C 22 17, 21 47, 32 54 C 43 47, 42 17, 32 10 Z"/>'),
    (VANG, 'p', '<path d="M32 10 C 27 18, 27 46, 32 54 C 37 46, 37 18, 32 10 Z"/>'),
    (PINK, 'd', '<ellipse cx="18" cy="22" rx="2.4" ry="4.6" transform="rotate(35 18 22)"/>'),
])

add('balloon', 'balloon', 'bóng bay', 'bóng bay đỏ, nút buộc, dây', [
    (SUB, 'd', '<path d="M31 47 C 27 51, 35 54, 30 62 L31.8 62.4 C 37 54, 29 51, 32.8 47 Z"/>'),
    (DO, 'p', '<ellipse cx="32" cy="24" rx="17" ry="20"/>'),
    (DO_D, 'p', '<path d="M29 43 H35 L33.6 47.6 H30.4 Z"/>'),
    (PINK, 'd', '<ellipse cx="24" cy="17" rx="3" ry="6.5" transform="rotate(28 24 17)"/>'),
])

add('bowl', 'bowl', 'cái bát', 'bát chàm có chân, viền vàng hoè', [
    (CHAM_D, 'p', '<rect x="23" y="51" width="18" height="7" rx="2"/>'),
    (CHAM, 'p', '<path d="M7 28 H57 C 57 43, 46 54, 32 54 C 18 54, 7 43, 7 28 Z"/>'),
    (CHAM_D, 'p', '<ellipse cx="32" cy="28" rx="25" ry="5.4"/>'),
    (VANG, 'd', '<path d="M9.2 37 H54.8 C 54.4 38.6, 53.8 40, 53 41.4 H11 C 10.2 40, 9.6 38.6, 9.2 37 Z"/>'),
])

add('book', 'book', 'quyển sách', 'sách mở, bìa đỏ son, hai trang giấy', [
    (DO, 'p', '<path d="M3 22 C 13 18, 23 18, 32 22 C 41 18, 51 18, 61 22 V55 C 51 51, 41 51, 32 55 C 23 51, 13 51, 3 55 Z"/>'),
    (GIAY, 'p', '<path d="M7 18 C 15 15, 24 15, 31 19 V50 C 24 46.6, 15 46.6, 7 49 Z"/><path d="M57 18 C 49 15, 40 15, 33 19 V50 C 40 46.6, 49 46.6, 57 49 Z"/>'),
    (LOM_D, 'd', ''.join(f'<path d="M11 {24+i*6} C 16 {22.6+i*6}, 22 {22.6+i*6}, 27 {24+i*6} V{25.4+i*6} C 22 {24+i*6}, 16 {24+i*6}, 11 {25.4+i*6} Z"/>'
                         f'<path d="M37 {24+i*6} C 42 {22.6+i*6}, 48 {22.6+i*6}, 53 {24+i*6} V{25.4+i*6} C 48 {24+i*6}, 42 {24+i*6}, 37 {25.4+i*6} Z"/>' for i in range(4))),
])

add('bottle', 'plastic bottle', 'chai nhựa', 'chai nhựa trong, nắp đỏ son, nước gỉ đồng nhạt', [
    (ICE, 'p', '<path d="M21 24 C 21 19, 26 17, 27 13 V11 H37 V13 C 38 17, 43 19, 43 24 V56 C 43 59, 41 61, 38 61 H26 C 23 61, 21 59, 21 56 Z"/>'),
    (ICE_D, 'p', '<path d="M21 38 H43 V56 C 43 59, 41 61, 38 61 H26 C 23 61, 21 59, 21 56 Z"/>'),
    (GI, 'p', '<rect x="21" y="26" width="22" height="7"/>'),
    (DO, 'p', '<rect x="26" y="4" width="12" height="8" rx="2"/>'),
    (GIAY, 'd', '<rect x="24.6" y="41" width="2.4" height="15" rx="1.2"/><rect x="24.6" y="18" width="2.4" height="5" rx="1.2"/>'),
])

add('coin', 'coins', 'đồng xu', 'hai đồng xu vàng hoè, không chữ, không số', [
    (VANG_D, 'p', '<circle cx="23" cy="27" r="15"/>'),
    (VANG, 'p', '<circle cx="23" cy="24.6" r="15"/>'),
    (VANG_D, 'p', '<circle cx="40" cy="42.4" r="17"/>'),
    (VANG, 'p', '<circle cx="40" cy="39.6" r="17"/>'),
    (VANG_D, 'd', ring(40, 39.6, 12.6, 11) + ring(23, 24.6, 11, 9.6)),
])

add('cotton_wool', 'cotton wool', 'bông gòn', 'ba cục bông trắng chồng nhau', [
    (LOM_D, 'p', '<g><circle cx="16" cy="46" r="9"/><circle cx="24" cy="47" r="8"/><circle cx="20" cy="40" r="8"/></g>'
                 '<g><circle cx="42" cy="47" r="9"/><circle cx="50" cy="45" r="8"/><circle cx="45" cy="39" r="8"/></g>'
                 '<g><circle cx="27" cy="28" r="9"/><circle cx="36" cy="27" r="9"/><circle cx="32" cy="20" r="8"/></g>'),
    (GIAY, 'p', '<g><circle cx="16" cy="44" r="8.4"/><circle cx="24" cy="45" r="7.4"/><circle cx="20" cy="38.4" r="7.6"/></g>'
                '<g><circle cx="42" cy="45" r="8.4"/><circle cx="50" cy="43" r="7.4"/><circle cx="45" cy="37.4" r="7.6"/></g>'
                '<g><circle cx="27" cy="26" r="8.4"/><circle cx="36" cy="25" r="8.4"/><circle cx="32" cy="18.4" r="7.6"/></g>'),
    (LOM, 'd', '<ellipse cx="22" cy="46" rx="4" ry="2"/><ellipse cx="47" cy="46" rx="4" ry="2"/><ellipse cx="32" cy="28" rx="4" ry="2"/>'),
])

add('crayons', 'crayons', 'bút sáp màu', 'ba bút sáp đỏ son, vàng hoè, chàm xoè quạt', [
    *[(c, 'p', f'<g transform="rotate({r} 32 58)"><path d="M27.5 22 L30 12 C 30.6 10, 33.4 10, 34 12 L36.5 22 Z"/><rect x="27" y="21" width="10" height="37" rx="1.6"/></g>')
      for r, c in ((-24, DO), (24, CHAM), (0, VANG))],
    *[(d, 'd', f'<g transform="rotate({r} 32 58)"><rect x="27" y="30" width="10" height="3"/><rect x="27" y="48" width="10" height="3"/></g>')
      for r, d in ((-24, DO_D), (24, CHAM_D), (0, VANG_D))],
])

add('cup', 'cup', 'cái cốc', 'cốc đỏ son có quai, chấm giấy', [
    (DO_D, 'p', ('<path fill-rule="evenodd" d="M42 27 H47 C 54 27, 57 31, 57 37 C 57 44, 52 48, 45 48 H42 V42.4 H45 C 49 42.4, 51.4 40.6, 51.4 37 C 51.4 34, 50 32.6, 47 32.6 H42 Z"/>')),
    (DO, 'p', '<path d="M11 21 H45 V49 C 45 55, 41 58, 35 58 H21 C 15 58, 11 55, 11 49 Z"/>'),
    (DO_D, 'p', '<ellipse cx="28" cy="21" rx="17" ry="3.8"/>'),
    (GIAY, 'd', ''.join(f'<circle cx="{17+i*6.5}" cy="39" r="1.8"/>' for i in range(5))),
])

add('flour', 'flour', 'bột mì', 'túi giấy nâu có bông lúa mì, đống bột trước túi', [
    (KRAFT_D, 'p', '<rect x="20" y="7" width="30" height="8" rx="1.5"/>'),
    (KRAFT, 'p', '<path d="M19 14 H51 L54 22 V58 H16 V22 Z"/>'),
    (VANG_D, 'd', '<rect x="34.2" y="26" width="1.6" height="22" rx="0.8"/>'
                  + ''.join(f'<ellipse cx="{35+dx}" cy="{30+j*4.4}" rx="1.8" ry="3.2" transform="rotate({28 if dx > 0 else -28} {35+dx} {30+j*4.4})"/>' for j in range(4) for dx in (-2.6, 2.6))),
    (LOM_D, 'p', '<path d="M4 60 C 6 51, 12 47, 18 47 C 25 47, 29 52, 31 60 Z"/>'),
    (GIAY, 'p', '<path d="M5.6 58.6 C 7.4 51, 12.6 48.6, 18 48.6 C 23.4 48.6, 27.4 52, 29.2 58.6 Z"/>'),
])

add('food_colouring', 'food colouring', 'màu thực phẩm', 'ba lọ nhỏ có ống nhỏ giọt, một giọt đỏ son', [
    *[(c, 'p', f'<rect x="{x}" y="34" width="14" height="24" rx="3"/>') for x, c in ((6, DO), (25, VANG), (44, CHAM))],
    *[(SUB, 'p', f'<path d="M{x+3} 34 V28 H{x+11} V34 Z"/><path d="M{x+4.4} 28 C {x+4.4} 22, {x+5.6} 19, {x+7} 19 C {x+8.4} 19, {x+9.6} 22, {x+9.6} 28 Z"/>') for x in (6, 25, 44)],
    *[(GIAY, 'd', f'<rect x="{x+3}" y="42" width="8" height="9" rx="1.5"/>') for x in (6, 25, 44)],
    (DO, 'p', drop(13, 6, 4.4)),
])

add('glass_jar', 'jar', 'lọ thuỷ tinh', 'lọ trong có nắp gỉ đồng', [
    (ICE, 'p', '<path d="M17 20 C 14 23, 13 26, 13 30 V54 C 13 58, 16 61, 21 61 H43 C 48 61, 51 58, 51 54 V30 C 51 26, 50 23, 47 20 Z"/>'),
    (ICE_M, 'p', '<path d="M13 50 H51 V54 C 51 58, 48 61, 43 61 H21 C 16 61, 13 58, 13 54 Z"/>'),
    (GI, 'p', '<rect x="15" y="8" width="34" height="13" rx="2.4"/>'),
    (GI_D, 'd', '<rect x="15" y="12" width="34" height="1.6"/><rect x="15" y="16" width="34" height="1.6"/>'),
    (GIAY, 'd', '<rect x="18" y="27" width="3" height="18" rx="1.5"/><rect x="18" y="47.4" width="3" height="3" rx="1.5"/>'),
])

add('ice', 'ice cubes', 'đá viên', 'hai viên đá ba mặt sáng tối', [
    *iso_cube(46, 10, 11, ICE, ICE_M, ICE_D),
    *iso_cube(26, 22, 15, ICE, ICE_M, ICE_D),
    (GIAY, 'd', '<path d="M20 29 L26 26 L28.6 27.4 L22.6 30.4 Z"/><path d="M42 14 L46 12 L47.8 13 L43.8 15 Z"/>'),
    (ICE_M, 'd', drop(52, 46, 2.6)),
])

add('leaf', 'leaf', 'chiếc lá', 'lá xanh hai nửa sáng tối, gân lá', [
    (LEAF_D, 'p', '<path d="M5 60 L13 51.6 L14.6 53.2 L6.6 61.4 Z"/>'),
    (LEAF, 'p', '<path d="M11 53 C 10 30, 26 10, 57 7 C 58 36, 38 55, 11 53 Z"/>'),
    (LEAF_D, 'p', '<path d="M11 53 C 30 43, 45 27, 57 7 C 58 36, 38 55, 11 53 Z"/>'),
    (LEAF_L, 'd', '<path d="M12 52 C 30 42, 44 27, 56 8.6 L57 9.4 C 46 28, 32 44, 13 53.6 Z"/>'
                  '<path d="M24 45.6 C 22 38, 23 32, 26 27 L27.4 27.6 C 24.6 32.6, 24 38, 25.6 45 Z"/>'
                  '<path d="M35 37.6 C 34 31, 35 25, 38 20 L39.4 20.6 C 36.6 25.6, 35.8 31, 36.6 37 Z"/>'),
])

add('lemon', 'lemon', 'quả chanh', 'quả chanh vàng có lá, một lát chanh', [
    (LEAF, 'p', '<path d="M30 15 C 33 7, 42 5, 47 7 C 44 13, 37 17, 30 15 Z"/>'),
    (VANG, 'p', '<g transform="rotate(-24 28 32)"><ellipse cx="28" cy="32" rx="20" ry="14.6"/><ellipse cx="7" cy="32" rx="3.4" ry="2.8"/><ellipse cx="49" cy="32" rx="3.4" ry="2.8"/></g>'),
    (VANG_D, 'p', '<circle cx="45" cy="47" r="13"/>'),
    (VANG_L, 'p', '<circle cx="45" cy="46" r="10.6"/>'),
    (GIAY, 'd', ''.join(f'<rect x="44.3" y="36.6" width="1.4" height="9.4" rx="0.7" transform="rotate({a} 45 46)"/>' for a in range(0, 360, 60)) + '<circle cx="45" cy="46" r="1.6"/>'),
])

add('magnet', 'magnet', 'nam châm', 'nam châm chữ U đỏ son, hai đầu thép', [
    (DO_D, 'p', '<path d="M12 12 H26 V35 C 26 39, 28 42, 32 42 C 36 42, 38 39, 38 35 V12 H52 V35 C 52 48, 44 56.6, 32 56.6 C 20 56.6, 12 48, 12 35 Z"/>'),
    (DO, 'p', '<path d="M12 10 H26 V33 C 26 37, 28 40, 32 40 C 36 40, 38 37, 38 33 V10 H52 V33 C 52 46, 44 54, 32 54 C 20 54, 12 46, 12 33 Z"/>'),
    (STEEL, 'p', '<rect x="12" y="6" width="14" height="10" rx="1"/><rect x="38" y="6" width="14" height="10" rx="1"/>'),
    (RED_L, 'd', '<rect x="15" y="20" width="2.6" height="14" rx="1.3"/>'),
])

add('marble', 'marbles', 'bi ve', 'hai viên bi ve chàm và gỉ đồng có vệt xoáy', [
    (CHAM, 'p', '<circle cx="26" cy="32" r="17"/>'),
    (VANG, 'd', '<path d="M14 36 C 18 26, 30 22, 38 28 C 32 26, 24 30, 20 40 C 18 40, 15 38, 14 36 Z"/>'),
    (ICE_M, 'p', '<circle cx="47" cy="47" r="10"/>'),
    (GI, 'd', '<path d="M40 50 C 42 44, 48 41, 54 44 C 50 44, 46 47, 43.6 52.6 C 42 52.4, 40.6 51.6, 40 50 Z"/>'),
    (GIAY, 'd', '<ellipse cx="20" cy="23" rx="3" ry="4.6" transform="rotate(40 20 23)"/><ellipse cx="43.6" cy="42" rx="1.8" ry="2.8" transform="rotate(40 43.6 42)"/>'),
])

add('mirror', 'mirror', 'gương', 'gương tay cán vàng, mặt kính trong có vệt sáng', [
    (VANG_D, 'p', '<rect x="25" y="40" width="8" height="22" rx="3.4" transform="rotate(-38 29 27)"/>'),
    (VANG_D, 'p', '<circle cx="27" cy="26" r="20"/>'),
    (ICE, 'p', '<circle cx="27" cy="26" r="15.4"/>'),
    (GIAY, 'd', '<path d="M17 28 L29 16 L32.4 17.6 L18.6 31.4 Z"/><path d="M21.6 34 L35 20.6 L36.4 23 L23.4 36 Z"/>'),
    (VANG, 'd', ring(27, 26, 17.4, 15.4)),
])

add('oil', 'cooking oil', 'dầu ăn', 'chai trong đựng dầu vàng hoè, nắp gỉ đồng, một giọt dầu', [
    (ICE, 'p', '<path d="M19 24 C 19 19, 23 17, 24 13 V10 H32 V13 C 33 17, 37 19, 37 24 V57 C 37 60, 35 61.4, 32.6 61.4 H23.4 C 21 61.4, 19 60, 19 57 Z"/>'),
    (VANG, 'p', '<path d="M21 30 H35 V56.6 C 35 58.4, 34 59.4, 32.4 59.4 H23.6 C 22 59.4, 21 58.4, 21 56.6 Z"/>'),
    (GI, 'p', '<rect x="23" y="4" width="10" height="7" rx="1.6"/>'),
    (GIAY, 'd', '<rect x="23" y="33" width="2.4" height="20" rx="1.2"/>'),
    (VANG, 'p', drop(49, 30, 7)),
    (VANG_L, 'd', '<ellipse cx="46.6" cy="47" rx="1.8" ry="3" transform="rotate(20 46.6 47)"/>'),
])

add('paper', 'paper', 'tờ giấy', 'hai tờ giấy trắng, tờ trên gấp góc', [
    (LOM_D, 'p', '<rect x="14" y="10" width="36" height="46" rx="1" transform="rotate(-9 32 33)"/>'),
    (GIAY, 'p', '<path d="M15 9 H40 L51 20 V58 H15 Z"/>'),
    (LOM, 'p', '<path d="M40 9 V20 H51 Z"/>'),
])

add('paper_towel', 'paper towel', 'giấy lau', 'cuộn giấy lau nằm ngang, một tờ rủ xuống', [
    (LOM_D, 'p', '<rect x="8" y="16" width="40" height="28" rx="3"/>'),
    (GIAY, 'p', '<rect x="8" y="14" width="40" height="26" rx="3"/>'),
    (LOM, 'p', '<ellipse cx="48" cy="28" rx="7" ry="14"/>'),
    (KRAFT_D, 'p', '<ellipse cx="48.6" cy="28" rx="2.8" ry="6"/>'),
    (GIAY, 'p', '<path d="M10 36 H44 V58 L40 60.4 L35.6 58 L31.4 60.4 L27 58 L22.6 60.4 L18.4 58 L14.2 60.4 L10 58 Z"/>'),
    (LOM, 'd', ''.join(f'<circle cx="{14+i*6}" cy="{44+j*6}" r="1.1"/>' for i in range(6) for j in range(2))),
])

add('peanut', 'peanuts', 'lạc', 'vỏ lạc hai khúc và hai hạt lạc', [
    (KRAFT_D, 'p', '<g transform="rotate(-30 30 32)"><ellipse cx="20" cy="32" rx="11" ry="10"/><ellipse cx="40" cy="32" rx="11" ry="10"/><rect x="20" y="25.6" width="20" height="12.8" rx="4"/></g>'),
    (KRAFT, 'p', '<g transform="rotate(-30 30 30)"><ellipse cx="20" cy="30" rx="10" ry="9"/><ellipse cx="40" cy="30" rx="10" ry="9"/><rect x="20" y="25" width="20" height="10" rx="4"/></g>'),
    (KRAFT_D, 'd', ''.join(f'<circle cx="{x}" cy="{y}" r="1.2"/>' for x, y in ((16, 38), (21, 34), (25, 39), (33, 25), (38, 21), (40, 27), (19, 42), (43, 22)))),
    (PINK, 'p', '<ellipse cx="44" cy="53" rx="7" ry="5" transform="rotate(-20 44 53)"/><ellipse cx="56" cy="47" rx="5" ry="6.4" transform="rotate(30 56 47)"/>'),
    (GIAY, 'd', '<ellipse cx="42" cy="51.6" rx="2" ry="1" transform="rotate(-20 42 51.6)"/>'),
])

add('pencil', 'pencil', 'bút chì', 'bút chì vàng hoè, tẩy đỏ son', [
    (VANG, 'p', '<g transform="rotate(-40 32 32)"><rect x="13" y="26" width="32" height="12" rx="1"/></g>'),
    (SKIN, 'p', '<g transform="rotate(-40 32 32)"><path d="M45 26 L57 32 L45 38 Z"/></g>'),
    (STEEL, 'p', '<g transform="rotate(-40 32 32)"><rect x="9" y="25.4" width="5" height="13.2" rx="1"/></g>'),
    (DO, 'p', '<g transform="rotate(-40 32 32)"><rect x="3" y="26" width="7" height="12" rx="3"/></g>'),
    (INK, 'd', '<g transform="rotate(-40 32 32)"><path d="M53.2 30.1 L57 32 L53.2 33.9 Z"/></g>'),
    (VANG_D, 'd', '<g transform="rotate(-40 32 32)"><rect x="13" y="31" width="32" height="2"/></g>'),
])

add('plate', 'plate', 'cái đĩa', 'đĩa trắng nhìn chéo, vành chàm', [
    (LOM_D, 'p', '<ellipse cx="32" cy="40" rx="29" ry="14.4"/>'),
    (GIAY, 'p', '<ellipse cx="32" cy="37" rx="29" ry="14.4"/>'),
    (LOM, 'p', '<ellipse cx="32" cy="37.6" rx="18" ry="8.4"/>'),
    (CHAM, 'd', ering(32, 37, 26.4, 12.8, 24, 11.4)),
])

add('rice', 'rice', 'gạo', 'đống gạo trắng, bông lúa vàng hoè', [
    (VANG_D, 'd', '<path d="M8 50 C 8 34, 16 18, 32 10 L33 11.4 C 18 19.4, 10 35, 10 50 Z"/>'),
    (VANG, 'p', ''.join(f'<ellipse cx="{x}" cy="{y}" rx="2.2" ry="4" transform="rotate({r} {x} {y})"/>' for x, y, r in
                        ((14, 22, 40), (18, 17, 55), (23, 13, 68), (12, 28, 25), (11, 34, 12), (19, 22, -20), (24, 17, -10), (15, 29, -35)))),
    (LOM_D, 'p', '<path d="M14 60 C 18 46, 26 38, 36 38 C 46 38, 54 46, 58 60 Z"/>'),
    (GIAY, 'p', '<path d="M16 58.4 C 20 47, 27 40, 36 40 C 45 40, 52 47, 56 58.4 Z"/>'),
    (LOM_D, 'd', ''.join(f'<ellipse cx="{x}" cy="{y}" rx="0.9" ry="1.9" transform="rotate({r} {x} {y})"/>' for x, y, r in
                         ((28, 48, 30), (34, 45, -20), (40, 50, 60), (46, 54, 10), (24, 54, -50), (35, 53, 80), (42, 44, 40), (30, 56, 20)))
                + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="1.1" ry="2.2" transform="rotate({r} {x} {y})"/>' for x, y, r in ((8, 59, 70), (61, 57, -30), (58, 61, 40)))),
])

add('rubber_band', 'rubber band', 'dây chun', 'hai dây chun nằm chồng: vòng đỏ son to, vòng vàng hoè nhỏ hơn, vệt sáng', [
    (LOM_D, 'p', '<ellipse cx="32" cy="48" rx="25" ry="5"/>'),
    (VANG_D, 'p', ering(40, 36, 17, 11, 13.6, 7.8).replace('"/>', '" transform="rotate(-24 40 36)"/>')),
    (VANG, 'p', ering(40, 34.6, 17, 11, 13.6, 7.8).replace('"/>', '" transform="rotate(-24 40 34.6)"/>')),
    (DO_D, 'p', ering(27, 30, 21, 15, 17, 11).replace('"/>', '" transform="rotate(14 27 30)"/>')),
    (DO, 'p', ering(27, 28.4, 21, 15, 17, 11).replace('"/>', '" transform="rotate(14 27 28.4)"/>')),
    (RED_L, 'd', '<path d="M10.6 22 C 14 16.4, 20 13.6, 26 13.8 L25.8 15.8 C 20.4 15.8, 15.4 18.4, 12.4 23 Z"/>'),
])

add('ruler', 'ruler', 'thước kẻ', 'thước gỗ, vạch nâu, không số', [
    (WOOD_D, 'p', '<rect x="3" y="26" width="58" height="16" rx="2" transform="rotate(-20 32 34)"/>'),
    (WOOD, 'p', '<rect x="3" y="24" width="58" height="15" rx="2" transform="rotate(-20 32 32)"/>'),
    (NAU, 'd', '<g transform="rotate(-20 32 32)">' + ''.join(f'<rect x="{7+i*5}" y="24" width="1.4" height="{7 if i % 2 == 0 else 4}"/>' for i in range(11)) + '</g>'),
])

add('salt', 'salt', 'muối', 'lọ rắc muối thân trong, nắp thép, hạt muối', [
    (ICE, 'p', '<path d="M18 26 C 18 22, 20 20, 24 20 H40 C 44 20, 46 22, 46 26 V56 C 46 59, 44 61, 41 61 H23 C 20 61, 18 59, 18 56 Z"/>'),
    (GIAY, 'p', '<path d="M20 38 H44 V55.6 C 44 57.8, 42.8 59, 40.6 59 H23.4 C 21.2 59, 20 57.8, 20 55.6 Z"/>'),
    (STEEL_D, 'p', '<rect x="19" y="15" width="26" height="8" rx="2"/>'),
    (STEEL, 'p', '<path d="M20 15 C 20 8, 26 5, 32 5 C 38 5, 44 8, 44 15 Z"/>'),
    (INK, 'd', '<circle cx="27" cy="11" r="1.1"/><circle cx="32" cy="9" r="1.1"/><circle cx="37" cy="11" r="1.1"/><circle cx="32" cy="13" r="1.1"/>'),
    (LOM, 'd', '<rect x="21" y="27" width="2.4" height="8" rx="1.2"/>'),
])

add('seeds', 'seeds', 'hạt giống', 'bốn hạt đậu nâu, một hạt nảy mầm', [
    (LEAF, 'p', '<path d="M41 34 C 41 26, 43 20, 47 16 L48.6 17 C 45 21, 43.2 27, 43.2 34 Z"/><path d="M47 17 C 47 10, 53 6, 59 7 C 59 13, 54 17, 47 17 Z"/><path d="M46 19 C 41 14, 35 14, 31 17 C 34 22, 40 23, 46 19 Z"/>'),
    (NAU, 'p', '<ellipse cx="42" cy="38" rx="8" ry="6" transform="rotate(-15 42 38)"/>'),
    (WOOD_D, 'p', '<ellipse cx="16" cy="48" rx="8" ry="6" transform="rotate(20 16 48)"/><ellipse cx="32" cy="54" rx="8" ry="6" transform="rotate(-10 32 54)"/><ellipse cx="50" cy="54" rx="8" ry="6" transform="rotate(25 50 54)"/>'),
    (SOIL_D, 'd', '<ellipse cx="17" cy="46" rx="2.4" ry="1" transform="rotate(20 17 46)"/><ellipse cx="33" cy="52" rx="2.4" ry="1" transform="rotate(-10 33 52)"/><ellipse cx="51" cy="52" rx="2.4" ry="1" transform="rotate(25 51 52)"/>'),
])

add('soil', 'soil', 'đất', 'đống đất nâu, cục đất, sỏi, giun hồng', [
    (SOIL, 'p', '<path d="M3 59 C 6 46, 14 38, 22 37 C 26 30, 36 28, 42 33 C 50 33, 58 42, 61 59 Z"/>'),
    (NAU, 'p', '<path d="M8 59 C 11 49, 17 43, 24 42 C 28 36, 36 35, 41 39 C 48 39, 54 46, 56 59 Z"/>'),
    (SOIL_D, 'd', '<circle cx="20" cy="50" r="2.4"/><circle cx="33" cy="45" r="2"/><circle cx="44" cy="52" r="2.6"/><circle cx="27" cy="56" r="1.8"/><circle cx="38" cy="38" r="1.6"/>'),
    (LOM_D, 'd', '<ellipse cx="47" cy="44" rx="2.6" ry="2"/><ellipse cx="14" cy="55" rx="2.2" ry="1.7"/>'),
    (PINK, 'p', '<path d="M24 31 C 22 24, 28 20, 32 23 C 35 25, 38 22, 40 19 L42.4 20.6 C 39.6 25, 35 28.6, 30.6 25.6 C 28 24, 25.6 26, 27 31 Z"/>'),
])

add('sponge', 'sponge', 'miếng bọt biển', 'miếng mút rửa bát vàng hoè, lớp cọ gỉ đồng', [
    (VANG_D, 'p', '<path d="M50 30 L58 24 V48 L50 54 Z"/>'),
    (VANG, 'p', '<rect x="6" y="30" width="44" height="24" rx="1.5"/>'),
    (GI_D, 'p', '<path d="M50 22 L58 16 V24 L50 30 Z"/>'),
    (GI, 'p', '<path d="M6 22 L14 16 H58 L50 22 Z"/><rect x="6" y="22" width="44" height="8"/>'),
    (VANG_D, 'd', ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*0.8}"/>' for x, y, rx in ((13, 37, 2), (22, 44, 2.4), (31, 36, 1.6), (40, 46, 2.2), (44, 37, 1.8), (16, 49, 1.6), (30, 49, 1.4)))),
])

add('spoon', 'spoon', 'thìa', 'thìa thép đặt chéo', [
    (STEEL_D, 'p', '<g transform="rotate(-40 32 32)"><ellipse cx="14.6" cy="33.6" rx="11" ry="8"/><rect x="22" y="31" width="38" height="5.6" rx="2.8"/></g>'),
    (STEEL, 'p', '<g transform="rotate(-40 32 32)"><ellipse cx="14" cy="32" rx="11" ry="8"/><rect x="22" y="29.4" width="38" height="5.2" rx="2.6"/></g>'),
    (GIAY, 'd', '<g transform="rotate(-40 32 32)"><ellipse cx="11" cy="30" rx="4.4" ry="2.2"/><rect x="30" y="30.6" width="22" height="1.4" rx="0.7"/></g>'),
])

add('squared_paper', 'squared paper', 'giấy kẻ ô', 'tờ giấy kẻ ô gấp góc', [
    (LOM_D, 'p', '<rect x="13" y="10" width="38" height="46" rx="1" transform="rotate(7 32 33)"/>'),
    (GIAY, 'p', '<path d="M12 8 H41 L52 19 V58 H12 Z"/>'),
    (LOM_D, 'd', ''.join(f'<rect x="{12+i*6.6}" y="{8 if 12+i*6.6 < 41 else 8+(12+i*6.6-41)+0.6}" width="0.9" height="{50 if 12+i*6.6 < 41 else 50-(12+i*6.6-41)-0.6}"/>' for i in range(1, 6))
                 + ''.join(f'<rect x="12" y="{8+j*6.6}" width="{40 if 8+j*6.6 >= 19 else 29+(8+j*6.6-8)-0.6}" height="0.9"/>' for j in range(1, 8))),
    (LOM, 'p', '<path d="M41 8 V19 H52 Z"/>'),
])

add('sticky_tape', 'sticky tape', 'băng dính', 'cuộn băng dính, lõi giấy, đầu băng thò ra', [
    (LOM_D, 'p', ring(30, 32, 21, 10.4)),
    (VANG_L, 'p', ring(30, 30, 21, 10.4)),
    (KRAFT_D, 'p', ring(30, 30, 12.6, 10.4)),
    (VANG_L, 'p', '<path d="M44 45 L58 56 L54.6 61 L39.6 49 Z"/>'),
    (GIAY, 'd', '<path d="M15 24 C 17 18, 22 14, 28 13 L28.4 15.4 C 23 16.4, 19 19.6, 17.4 25 Z"/>'),
])

add('straw', 'straw', 'ống hút', 'ống hút uốn đỏ son sọc giấy', [
    (DO, 'p', '<rect x="27" y="22" width="8" height="40" rx="1.6"/>'),
    (DO_D, 'p', '<rect x="26.6" y="14.4" width="8.8" height="8.6" rx="1.4"/>'),
    (DO, 'p', '<rect x="27" y="0" width="8" height="16" rx="1.6" transform="rotate(38 31 15)"/>'),
    (GIAY, 'd', ''.join(f'<path d="M27 {y} L35 {y-4} V{y-1.4} L27 {y+2.6} Z"/>' for y in (30, 40, 50, 60))
                + '<g transform="rotate(38 31 15)"><path d="M27 6 L35 2 V4.6 L27 8.6 Z"/></g>'),
    (DO, 'd', ''.join(f'<rect x="26.6" y="{15.6+i*2.4}" width="8.8" height="1"/>' for i in range(3))),
])

add('string', 'string', 'sợi dây', 'cuộn dây gai nâu, đầu dây thả ra', [
    (KRAFT, 'p', '<path d="M42 40 C 52 44, 49 53, 58 57 L57 59 C 47 55, 50 46, 41 42.6 Z"/>'),
    (KRAFT, 'p', '<circle cx="27" cy="31" r="19"/>'),
    (KRAFT_D, 'd', '<path d="M10 26 C 18 20, 34 18, 44 24 L43.6 26 C 34 21, 18 22.4, 10.4 28.6 Z"/>'
                   '<path d="M9 33 C 18 28, 36 28, 45.6 33 L45 35 C 36 30.6, 18 30.6, 9.6 35.6 Z"/>'
                   '<path d="M12 41 C 22 36, 36 37, 43 41 L42 43 C 35 39, 22 38.6, 13 43.2 Z"/>'
                   '<path d="M20 14 C 28 22, 30 38, 24 49 L22 48.6 C 27.4 38, 26 23, 18.4 15.4 Z"/>'),
])

add('sugar', 'sugar cubes', 'đường viên', 'ba viên đường trắng xếp chồng', [
    *iso_cube(20, 30, 12, GIAY, LOM, LOM_D),
    *iso_cube(44, 30, 12, GIAY, LOM, LOM_D),
    *iso_cube(32, 12, 12, GIAY, LOM, LOM_D),
    (LOM, 'd', '<circle cx="31" cy="17" r="0.9"/><circle cx="35" cy="19" r="0.9"/><circle cx="19" cy="35" r="0.9"/><circle cx="45" cy="36" r="0.9"/><circle cx="23" cy="36.6" r="0.9"/>'),
])

add('timer', 'sand timer', 'đồng hồ cát', 'đồng hồ cát khung gỗ, cát vàng hoè', [
    (ICE, 'p', '<path d="M18 11 H46 C 46 22, 38 28, 34 32 C 38 36, 46 42, 46 53 H18 C 18 42, 26 36, 30 32 C 26 28, 18 22, 18 11 Z"/>'),
    (VANG, 'p', '<path d="M22.4 20 H41.6 C 40 24, 36 27.6, 32 30 C 28 27.6, 24 24, 22.4 20 Z"/>'
                '<path d="M20 53 C 21 47, 26 43, 32 42 C 38 43, 43 47, 44 53 Z"/><rect x="31.3" y="30" width="1.4" height="12"/>'),
    (WOOD_DD, 'p', '<rect x="14" y="10" width="5" height="44"/><rect x="45" y="10" width="5" height="44"/>'),
    (NAU, 'p', '<rect x="10" y="4" width="44" height="7" rx="1.6"/><rect x="10" y="53" width="44" height="7" rx="1.6"/>'),
    (GIAY, 'd', '<rect x="21" y="13" width="2.2" height="5" rx="1.1"/>'),
])

add('torch', 'torch (battery)', 'đèn pin', 'đèn pin chạy pin thân chàm, chùm sáng vàng nhạt', [
    (VANG_L, 'p', '<path d="M41 22 L62 6 V40 L45 33 Z"/>'),
    (CHAM, 'p', '<rect x="3" y="27" width="30" height="13" rx="3" transform="rotate(-22 32 30)"/>'),
    (CHAM_D, 'p', '<path d="M31 23 L43 18 L48 33 L35 36 Z"/>'),
    (VANG, 'p', '<path d="M43 18 L46 17 L51 32 L48 33 Z"/>'),
    (VANG, 'd', '<rect x="14" y="27" width="7" height="3.4" rx="1.2" transform="rotate(-22 32 30)"/>'),
    (CHAM_D, 'd', '<rect x="5" y="36.2" width="24" height="1.6" transform="rotate(-22 32 30)"/>'),
])

add('toy_car', 'toy car', 'ô tô đồ chơi', 'xe đồ chơi đỏ son, cửa kính trong, bánh than', [
    (DO_D, 'p', '<path d="M18 22 C 20 17, 23 16, 27 16 H38 C 42 16, 44 18, 47 24 L50 30 H14 Z"/>'),
    (DO, 'p', '<path d="M4 34 C 4 30, 7 28, 12 28 H52 C 57 28, 60 31, 60 36 V44 H4 Z"/>'),
    (ICE, 'p', '<path d="M21 24 C 22 21, 24 20, 26 20 H31 V28 H19 Z"/><path d="M34 20 H38 C 40 20, 41.6 21, 43 24 L45 28 H34 Z"/>'),
    (INK, 'p', '<circle cx="17" cy="45" r="7"/><circle cx="47" cy="45" r="7"/>'),
    (STEEL, 'd', '<circle cx="17" cy="45" r="2.8"/><circle cx="47" cy="45" r="2.8"/>'),
    (VANG, 'd', '<rect x="55" y="32" width="5" height="4" rx="1.4"/>'),
])

add('tray', 'tray', 'cái khay', 'khay gỗ nhìn chéo, thành khay, lỗ quai', [
    (WOOD_DD, 'p', '<path d="M4 34 L14 22 H50 L60 34 V42 L50 54 H14 L4 42 Z"/>'),
    (WOOD_D, 'p', '<path d="M4 34 L14 22 H50 L60 34 L50 46 H14 Z"/>'),
    (WOOD, 'p', '<path d="M10 34 L17.4 25.4 H46.6 L54 34 L46.6 42.6 H17.4 Z"/>'),
    (NAU, 'd', '<rect x="27" y="23" width="10" height="1.6" rx="0.8"/><rect x="27" y="43.4" width="10" height="1.6" rx="0.8"/>'),
])

add('vinegar', 'vinegar', 'giấm', 'lọ bụng tròn nút gỗ, giấm vàng nhạt', [
    (ICE, 'p', '<path d="M27 22 V12 H37 V22 C 46 25, 52 32, 52 42 C 52 53, 43 61, 32 61 C 21 61, 12 53, 12 42 C 12 32, 18 25, 27 22 Z"/>'),
    (VANG_L, 'p', '<path d="M14.4 40 H49.6 C 50 41, 50 41.6, 50 42 C 50 52, 42 59, 32 59 C 22 59, 14 52, 14 42 C 14 41.6, 14 41, 14.4 40 Z"/>'),
    (NAU, 'p', '<path d="M26 4 H38 L37 14 H27 Z"/>'),
    (GIAY, 'd', '<path d="M17 36 C 18 32, 21 28.6, 25 27 L25.8 29 C 22.4 30.4, 20 33.4, 19 37 Z"/><rect x="29.4" y="14" width="2" height="7" rx="1"/>'),
])

add('baking_soda', 'baking soda', 'muối nở', 'hộp muối nở vàng hoè in bọt chàm, một đống bột', [
    (VANG_D, 'p', '<path d="M44 14 L54 8 V44 L44 50 Z"/>'),
    (VANG, 'p', '<rect x="12" y="14" width="32" height="36" rx="1"/>'),
    (VANG_L, 'p', '<path d="M12 14 L22 8 H54 L44 14 Z"/>'),
    (GIAY, 'p', '<circle cx="28" cy="31" r="10"/>'),
    (CHAM, 'd', '<circle cx="25" cy="34" r="3.4"/><circle cx="31.6" cy="28" r="2.4"/><circle cx="31" cy="35.4" r="1.6"/><circle cx="25.6" cy="27" r="1.4"/>'),
    (LOM_D, 'p', '<path d="M28 61 C 31 54, 36 51, 42 51 C 48 51, 53 54, 56 61 Z"/>'),
    (GIAY, 'p', '<path d="M30 59.6 C 33 54.6, 37 52.6, 42 52.6 C 47 52.6, 51 54.6, 54 59.6 Z"/>'),
])

add('water', 'water', 'nước', 'giọt nước chàm, giọt nhỏ, vòng gợn', [
    (ICE_M, 'p', ering(30, 55, 22, 6, 15, 3.6)),
    (CHAM, 'p', drop(30, 4, 16)),
    (CHAM_M, 'p', drop(52, 26, 6)),
    (ICE_M, 'd', '<path d="M20 34 C 20 30, 22 26, 25 24 L26.6 25.4 C 24 27.6, 22.6 30.6, 22.6 34.4 Z"/>'),
])

add('scissors', 'child scissors (round tips)', 'kéo trẻ em đầu tròn', 'kéo trẻ em: hai lưỡi ngắn đầu tròn, quai đỏ son', [
    (STEEL_D, 'p', '<path d="M29 36 V13 C 29 8, 36 8, 36 13 L35 36 Z" transform="rotate(16 32 36)"/>'),
    (STEEL, 'p', '<path d="M29 36 V13 C 29 8, 36 8, 36 13 L35 36 Z" transform="rotate(-16 32 36)"/>'),
    (DO, 'p', '<path fill-rule="evenodd" d="M30 34 L35 37 L28 46 C 31 48, 32 51, 31 54 C 29.6 59, 24 61.6, 18.6 60 C 13 58.4, 10.4 53, 12.4 48 C 14.4 43, 19.6 41, 24.4 42.4 Z M21 46 C 17.6 46, 16 48.6, 16.4 51.4 C 16.8 54.4, 19.6 56.4, 22.6 55.8 C 25.6 55.2, 27.2 52.6, 26.6 49.8 C 26 47.2, 23.8 46, 21 46 Z"/>'),
    (DO, 'p', '<path fill-rule="evenodd" d="M34 34 L29 37 L36 46 C 33 48, 32 51, 33 54 C 34.4 59, 40 61.6, 45.4 60 C 51 58.4, 53.6 53, 51.6 48 C 49.6 43, 44.4 41, 39.6 42.4 Z M43 46 C 46.4 46, 48 48.6, 47.6 51.4 C 47.2 54.4, 44.4 56.4, 41.4 55.8 C 38.4 55.2, 36.8 52.6, 37.4 49.8 C 38 47.2, 40.2 46, 43 46 Z"/>'),
    (INK, 'd', '<circle cx="32" cy="35.6" r="1.8"/>'),
])


def svg_file(mid, en, vi, desc, layers):
    body = '\n'.join(f'  <g fill="{c}">{e}</g>' for c, k, e in layers)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">\n'
            f'  <!-- Science Kids · material icon · {mid} · {desc} ({en} / {vi}). Style E, paper layers bottom to top, no filter: the app adds shadow.paper_1. '
            f'Drawn by Science Kids designer (credit "Science Kids", changes: ["drawn"]), SK-101. -->\n{body}\n</svg>\n')


def inline(mid, size, filtered=True, extra=''):
    """SVG nội dòng cho canvas: lớp giấy có filter paperE, chi tiết không."""
    for m in M:
        if m[0] == mid:
            layers = m[4]
            break
    else:
        raise KeyError(mid)
    g = ''.join(f'<g{" filter=" + chr(34) + "url(#paperE)" + chr(34) if filtered and k == "p" else ""} fill="{c}">{e}</g>' for c, k, e in layers)
    return f'<svg width="{size}" height="{size}" viewBox="0 0 64 64" aria-hidden="true" style="display: block; flex-shrink: 0{extra}">{g}</svg>'


def ids():
    return [m[0] for m in M]


if __name__ == '__main__':
    import json
    os.makedirs(OUT, exist_ok=True)
    rules = json.load(open(os.path.join(HERE, '..', '..', 'content', 'rules.json')))
    want = rules['scientist']['authoring']['home_experiment']['material_ids']
    have = ids()
    missing = [x for x in want if x not in have]
    extra = [x for x in have if x not in want]
    assert not missing, f'thiếu icon: {missing}'
    assert len(have) == len(set(have))
    for mid, en, vi, desc, layers in M:
        s = svg_file(mid, en, vi, desc, layers)
        for bad in ('stroke', 'filter', 'opacity', '<text', 'gradient', 'clipPath', '<use'):
            assert bad not in s.split('-->')[1], (mid, bad)
        open(os.path.join(OUT, f'{mid}.svg'), 'w').write(s)
    print(f'{len(have)} icon ({len(want)} theo rules.json, thêm ngoài danh sách: {extra}) → {OUT}')
