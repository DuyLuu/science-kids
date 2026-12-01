# Bộ sinh artboard iPad (SK-112). Mỗi file .dc.html có các khối tĩnh, chọn bằng tweak qua sc-if.
import json, os, re, html, hashlib

PROJECT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'project')
# Bản xem trước cho Chrome (mỗi khối một file html tĩnh): chỉ ghi khi đặt IPAD_PREVIEW=<thư mục>
PREVIEW = os.environ.get('IPAD_PREVIEW')

INK = '#1E1B18'; SUB = '#4E4336'; DIEP = '#F0E6CF'; GIAY = '#FBF6EA'; LOM = '#E2D4B4'; LOM_D = '#C9B993'
THAM = '#E6D9BC'; DO = '#A93A27'; DO_D = '#6E2216'; VANG = '#E2A52A'; VANG_D = '#B97F16'; VANG_L = '#F0C873'
GI = '#3B6E6A'; GI_D = '#2F5B57'; CHAM = '#2E4A6E'; CHAM_D = '#24395A'; LA = '#3F7A33'; NAU = '#8A5E3B'
SH = 'rgba(91, 59, 23, 0.22)'
PAPER_SH = 'box-shadow: 0 3px 4px rgba(91, 59, 23, 0.22)'
SUNKEN = 'background: #E6D9BC; box-shadow: inset 0 2px 5px rgba(91, 59, 23, 0.28)'

# Bố cục iPad (token layout.ipad.*)
MX = 32; MT = 32; MB = 28; HGAP = 20; ZGAP_L = 32; ZGAP_P = 24; LEAD_L = 372; STAGE_L = 452; BTN_W = 360

def dims(o):
    return (820, 1180) if o == 'P' else (1180, 820)

def R(age):  # bo góc
    return 20 if age == 'E' else 10

def T(age):  # vùng chạm
    return 72 if age == 'E' else 56

HELMET = '''<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Phudu:wght@500;700;900&amp;family=Be+Vietnam+Pro:wght@400;600;700&amp;display=swap">
<style>
body{margin:0}
a{color:#A93A27}a:hover{color:#1E1B18}
@keyframes eLay { from { opacity: 0; translate: 0 -12px; scale: 1.03; } to { opacity: 1; translate: 0 0; scale: 1; } }
@keyframes eRise { from { translate: 0 105%; } to { translate: 0 0; } }
@keyframes eStamp { 0% { opacity: 0; scale: 1.7; } 55% { opacity: 1; scale: 0.9; } 78% { scale: 1.06; } 100% { opacity: 1; scale: 1; } }
@keyframes ePop { 0% { opacity: 0; scale: 0.4; } 70% { opacity: 1; scale: 1.12; } 100% { opacity: 1; scale: 1; } }
@keyframes eFall { 0% { opacity: 0; translate: 0 -70px; rotate: -50deg; } 15% { opacity: 1; } 100% { opacity: 1; translate: 0 0; rotate: 0deg; } }
@keyframes eSlide { from { opacity: 0; translate: 28px 0; } to { opacity: 1; translate: 0 0; } }
@keyframes eGrow { from { scale: 1 0; } to { scale: 1 1; } }
@keyframes eSway { 0%, 100% { rotate: -3deg; } 50% { rotate: 3deg; } }
@keyframes eNudge { 0%, 100% { translate: 0 0; } 20% { translate: 0 -5px; } 40% { translate: 0 0; } }
.e-lay { animation: eLay 460ms cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: var(--d, 0ms); }
.e-rise { animation: eRise 440ms cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: var(--d, 0ms); }
.e-stamp { animation: eStamp 520ms cubic-bezier(.3, .7, .3, 1) backwards; animation-delay: var(--d, 0ms); }
.e-pop { animation: ePop 380ms cubic-bezier(.3, .7, .3, 1.2) backwards; animation-delay: var(--d, 0ms); }
.e-fall { animation: eFall 950ms cubic-bezier(.2, .7, .3, 1) backwards; animation-delay: var(--d, 0ms); }
.e-slide { animation: eSlide 360ms cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: var(--d, 0ms); }
.e-grow { animation: eGrow 620ms cubic-bezier(.2, .8, .2, 1) backwards; animation-delay: var(--d, 0ms); transform-origin: 50% 100%; }
.e-sway { animation: eSway 3.6s ease-in-out infinite; transform-origin: 50% 100%; }
.e-nudge { animation: eNudge 2.8s ease-in-out 1.2s infinite; }
.e-svg { transform-box: fill-box; transform-origin: 50% 50%; }
.e-press { transition: translate 120ms ease, box-shadow 160ms ease, background-color 160ms ease; }
.e-press:active { translate: 0 3px; }
.e-flip { transition: rotate 560ms cubic-bezier(.3, .7, .3, 1), translate 120ms ease; transform-style: preserve-3d; }
@media (prefers-reduced-motion: reduce) {
  .e-lay, .e-rise, .e-stamp, .e-pop, .e-fall, .e-slide, .e-grow, .e-sway, .e-nudge { animation: none !important; }
  .e-press, .e-flip { transition: none !important; }
}
</style>
</helmet>'''

PAPER_FILTER = '''<filter id="paperE" x="-10%" y="-10%" width="120%" height="135%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="t"></feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="d"></feDisplacementMap>
        <feDropShadow in="d" dx="0" dy="2.5" stdDeviation="1.8" flood-color="#5B3B17" flood-opacity="0.32"></feDropShadow>
      </filter>'''

F = 'filter="url(#paperE)"'

SYMBOLS = f'''
      <symbol id="m-body" viewBox="0 0 100 100">
        <rect x="48.5" y="9" width="3" height="18" rx="1.5" fill="#1E1B18"></rect>
        <g {F}><circle cx="50" cy="9" r="6.5" fill="#E2A52A"></circle></g>
        <g {F}><circle cx="50" cy="58" r="36" fill="#3B6E6A"></circle></g>
        <g {F}><ellipse cx="50" cy="73" rx="21" ry="14" fill="#F0E6CF"></ellipse></g>
        <circle cx="27" cy="62" r="4.5" fill="#A93A27" opacity="0.55"></circle><circle cx="73" cy="62" r="4.5" fill="#A93A27" opacity="0.55"></circle>
      </symbol>
      <symbol id="m-talk" viewBox="0 0 100 100">
        <use href="#m-body"></use>
        <g {F}><circle cx="38" cy="50" r="9.5" fill="#FBF6EA"></circle><circle cx="62" cy="50" r="9.5" fill="#FBF6EA"></circle></g>
        <circle cx="40" cy="52" r="4.2" fill="#1E1B18"></circle><circle cx="64" cy="52" r="4.2" fill="#1E1B18"></circle>
        <ellipse cx="50" cy="69.5" rx="7" ry="6" fill="#1E1B18"></ellipse><ellipse cx="50" cy="72.6" rx="4" ry="2.3" fill="#A93A27"></ellipse>
      </symbol>
      <symbol id="m-happy" viewBox="0 0 100 100">
        <use href="#m-body"></use>
        <path d="M29 54 Q38 39 47 54 Q38 47 29 54 Z" fill="#1E1B18"></path><path d="M53 54 Q62 39 71 54 Q62 47 53 54 Z" fill="#1E1B18"></path>
        <path d="M38 64 Q50 83 62 64 Q50 70 38 64 Z" fill="#1E1B18"></path>
      </symbol>
      <symbol id="m-think" viewBox="0 0 100 100">
        <use href="#m-body"></use>
        <g {F}><circle cx="38" cy="50" r="9.5" fill="#FBF6EA"></circle><circle cx="62" cy="50" r="9.5" fill="#FBF6EA"></circle></g>
        <circle cx="35.5" cy="46.5" r="4.2" fill="#1E1B18"></circle><circle cx="59.5" cy="46.5" r="4.2" fill="#1E1B18"></circle>
        <ellipse cx="54" cy="69" rx="3.6" ry="3.3" fill="#1E1B18"></ellipse>
      </symbol>
      <symbol id="pic-dog" viewBox="0 0 100 100">
        <g {F}><ellipse cx="50" cy="77" rx="24" ry="15" fill="#D9A066"></ellipse></g>
        <g {F}><circle cx="50" cy="42" r="22" fill="#D9A066"></circle></g>
        <g {F} fill="#8A5E3B"><path d="M31 28 Q16 34 21 58 Q31 54 33 42 Z"></path><path d="M69 28 Q84 34 79 58 Q69 54 67 42 Z"></path></g>
        <g {F}><ellipse cx="50" cy="53" rx="10" ry="8" fill="#EFD9B8"></ellipse></g>
        <ellipse cx="50" cy="49" rx="4" ry="3" fill="#1E1B18"></ellipse>
        <circle cx="42" cy="39" r="3.6" fill="#1E1B18"></circle><circle cx="58" cy="39" r="3.6" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="pic-cat" viewBox="0 0 100 100">
        <g {F}><path d="M70 84 C 92 82, 96 62, 86 50 C 86 62, 82 72, 68 74 Z" fill="#7D7368"></path></g>
        <g {F}><ellipse cx="50" cy="72" rx="26" ry="19" fill="#9C9184"></ellipse></g>
        <g {F} fill="#9C9184"><path d="M30 32 L28 8 L48 21 Z"></path><path d="M70 32 L72 8 L52 21 Z"></path></g>
        <g fill="#E9D3B5"><path d="M32 25 L31 14 L41 21 Z"></path><path d="M68 25 L69 14 L59 21 Z"></path></g>
        <g {F}><circle cx="50" cy="40" r="22" fill="#9C9184"></circle></g>
        <g {F}><ellipse cx="50" cy="50" rx="10" ry="7" fill="#E9D3B5"></ellipse></g>
        <circle cx="41" cy="38" r="3.6" fill="#1E1B18"></circle><circle cx="59" cy="38" r="3.6" fill="#1E1B18"></circle>
        <path d="M46.5 46 L53.5 46 L50 50 Z" fill="#A93A27"></path>
      </symbol>
      <symbol id="pic-parakeet" viewBox="0 0 100 100">
        <g {F}><rect x="14" y="82" width="72" height="6" rx="3" fill="#8A5E3B"></rect></g>
        <g {F}><path d="M40 70 L22 97 L29 98 L48 74 Z" fill="#3B6E6A"></path></g>
        <g {F}><ellipse cx="54" cy="58" rx="21" ry="25" fill="#7FA84E"></ellipse></g>
        <g {F}><ellipse cx="58" cy="66" rx="12" ry="15" fill="#A7C66C"></ellipse></g>
        <g {F}><path d="M36 46 Q56 42 58 76 Q38 72 36 46 Z" fill="#5E8A3A"></path></g>
        <g {F}><circle cx="62" cy="31" r="15" fill="#E8CF62"></circle></g>
        <ellipse cx="72" cy="27" rx="4" ry="2.6" fill="#6E8EB0"></ellipse>
        <g {F}><path d="M72 30 Q80 32 77 40 Q72 38 72 30 Z" fill="#D9A066"></path></g>
        <g {F}><circle cx="65" cy="29" r="4" fill="#FBF6EA"></circle></g>
        <circle cx="65.6" cy="29" r="2.3" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="pic-goldfish" viewBox="0 0 100 100">
        <g {F}><path d="M66 50 L93 32 L87 50 L93 68 Z" fill="#B85A2E"></path></g>
        <g {F}><path d="M34 34 Q48 14 64 35 Z" fill="#B85A2E"></path></g>
        <g {F}><path d="M40 66 Q 49 80 58 66 Z" fill="#B85A2E"></path></g>
        <g {F}><ellipse cx="44" cy="50" rx="30" ry="20" fill="#D9803A"></ellipse></g>
        <path d="M40 33 Q 30 50 40 67 Q 36 50 43 33.5 Z" fill="#B85A2E"></path>
        <g {F}><circle cx="26" cy="46" r="5.2" fill="#FBF6EA"></circle></g>
        <circle cx="25.5" cy="46" r="3" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="pic-butterfly" viewBox="0 0 100 100">
        <g {F}><ellipse cx="31" cy="36" rx="20" ry="17" transform="rotate(-20 31 36)" fill="#E2A52A"></ellipse><ellipse cx="69" cy="36" rx="20" ry="17" transform="rotate(20 69 36)" fill="#E2A52A"></ellipse></g>
        <g {F}><ellipse cx="34" cy="64" rx="14" ry="12" transform="rotate(20 34 64)" fill="#A93A27"></ellipse><ellipse cx="66" cy="64" rx="14" ry="12" transform="rotate(-20 66 64)" fill="#A93A27"></ellipse></g>
        <circle cx="29" cy="34" r="5" fill="#FBF6EA"></circle><circle cx="71" cy="34" r="5" fill="#FBF6EA"></circle>
        <g {F}><rect x="46.5" y="26" width="7" height="50" rx="3.5" fill="#1E1B18"></rect></g>
        <path d="M47 27 Q42 14 36 12 L37 10 Q44 13 49 26 Z M53 27 Q58 14 64 12 L63 10 Q56 13 51 26 Z" fill="#1E1B18"></path>
      </symbol>
      <symbol id="pic-spider" viewBox="0 0 100 100">
        <g fill="#4A4643"><path d="M44 50 L14 30 L12 33 L40 54 Z"></path><path d="M44 55 L10 50 L10 54 L42 58 Z"></path><path d="M44 60 L14 72 L16 75 L45 63 Z"></path><path d="M46 64 L24 88 L27 90 L49 66 Z"></path>
        <path d="M56 50 L86 30 L88 33 L60 54 Z"></path><path d="M56 55 L90 50 L90 54 L58 58 Z"></path><path d="M56 60 L86 72 L84 75 L55 63 Z"></path><path d="M54 64 L76 88 L73 90 L51 66 Z"></path></g>
        <g {F}><ellipse cx="50" cy="66" rx="15" ry="17" fill="#5E5955"></ellipse></g>
        <g {F}><circle cx="50" cy="46" r="10" fill="#4A4643"></circle></g>
        <circle cx="46" cy="44" r="2.4" fill="#FBF6EA"></circle><circle cx="54" cy="44" r="2.4" fill="#FBF6EA"></circle>
      </symbol>
      <symbol id="pic-crab" viewBox="0 0 100 100">
        <g fill="#8E3322"><path d="M30 64 L12 74 L14 78 L32 70 Z"></path><path d="M32 72 L18 86 L22 88 L36 76 Z"></path><path d="M70 64 L88 74 L86 78 L68 70 Z"></path><path d="M68 72 L82 86 L78 88 L64 76 Z"></path></g>
        <g {F}><path d="M22 40 Q8 30 14 18 Q22 26 30 22 Q28 34 34 44 Z" fill="#C2553A"></path><path d="M78 40 Q92 30 86 18 Q78 26 70 22 Q72 34 66 44 Z" fill="#C2553A"></path></g>
        <g {F}><ellipse cx="50" cy="60" rx="30" ry="20" fill="#C2553A"></ellipse></g>
        <rect x="40" y="34" width="3" height="12" rx="1.5" fill="#8E3322"></rect><rect x="57" y="34" width="3" height="12" rx="1.5" fill="#8E3322"></rect>
        <circle cx="41.5" cy="33" r="4" fill="#FBF6EA"></circle><circle cx="58.5" cy="33" r="4" fill="#FBF6EA"></circle><circle cx="41.5" cy="33" r="2" fill="#1E1B18"></circle><circle cx="58.5" cy="33" r="2" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="pic-feather" viewBox="0 0 100 100">
        <g {F}><path d="M74 10 Q92 34 70 62 Q52 84 30 86 Q34 60 48 40 Q60 22 74 10 Z" fill="#D3E0DF"></path></g>
        <g {F}><path d="M74 10 Q80 40 62 62 Q48 78 30 86 Q46 62 56 42 Q64 24 74 10 Z" fill="#E9E2D2"></path></g>
        <path d="M73 13 Q60 48 22 92 L19 90 Q56 46 70 12 Z" fill="#8A5E3B"></path>
      </symbol>
      <symbol id="pic-frog" viewBox="0 0 100 100">
        <g {F}><path d="M16 84 Q14 66 30 62 L36 72 Q26 74 26 84 Z M84 84 Q86 66 70 62 L64 72 Q74 74 74 84 Z" fill="#4F7A3A"></path></g>
        <g {F}><ellipse cx="50" cy="64" rx="30" ry="22" fill="#6E9A48"></ellipse></g>
        <g {F}><ellipse cx="50" cy="70" rx="18" ry="12" fill="#C7D59A"></ellipse></g>
        <g {F}><circle cx="36" cy="40" r="10" fill="#6E9A48"></circle><circle cx="64" cy="40" r="10" fill="#6E9A48"></circle></g>
        <circle cx="36" cy="39" r="5.5" fill="#FBF6EA"></circle><circle cx="64" cy="39" r="5.5" fill="#FBF6EA"></circle><circle cx="37" cy="40" r="3" fill="#1E1B18"></circle><circle cx="63" cy="40" r="3" fill="#1E1B18"></circle>
        <path d="M38 58 Q50 64 62 58 Q50 61 38 58 Z" fill="#1E1B18"></path>
      </symbol>
      <symbol id="pic-eggs" viewBox="0 0 100 100">
        <g {F}><ellipse cx="50" cy="56" rx="38" ry="28" fill="#C9D8C8"></ellipse></g>
        <g fill="#E8EEE2"><circle cx="30" cy="50" r="9"></circle><circle cx="48" cy="44" r="9"></circle><circle cx="66" cy="48" r="9"></circle><circle cx="38" cy="66" r="9"></circle><circle cx="58" cy="64" r="9"></circle><circle cx="76" cy="62" r="8"></circle><circle cx="22" cy="66" r="7"></circle></g>
        <g fill="#1E1B18"><circle cx="30" cy="50" r="3"></circle><circle cx="48" cy="44" r="3"></circle><circle cx="66" cy="48" r="3"></circle><circle cx="38" cy="66" r="3"></circle><circle cx="58" cy="64" r="3"></circle><circle cx="76" cy="62" r="2.6"></circle><circle cx="22" cy="66" r="2.4"></circle></g>
      </symbol>
      <symbol id="pic-tadpole" viewBox="0 0 100 100">
        <g {F}><path d="M46 50 Q70 30 92 46 Q74 48 92 62 Q70 70 46 50 Z" fill="#7D7368"></path></g>
        <g {F}><ellipse cx="38" cy="50" rx="22" ry="17" fill="#4A4643"></ellipse></g>
        <circle cx="26" cy="45" r="3.4" fill="#FBF6EA"></circle><circle cx="25.5" cy="45" r="1.8" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="pic-froglet" viewBox="0 0 100 100">
        <g {F}><path d="M62 62 Q84 58 96 70 Q82 70 64 72 Z" fill="#5E7A3E"></path></g>
        <g {F}><path d="M24 80 Q22 66 34 62 L38 70 Q32 72 32 80 Z M66 80 Q68 66 56 62 L52 70 Q58 72 58 80 Z" fill="#4F7A3A"></path></g>
        <g {F}><ellipse cx="45" cy="62" rx="24" ry="17" fill="#6E9A48"></ellipse></g>
        <g {F}><circle cx="35" cy="44" r="8" fill="#6E9A48"></circle><circle cx="55" cy="44" r="8" fill="#6E9A48"></circle></g>
        <circle cx="35" cy="43" r="4.4" fill="#FBF6EA"></circle><circle cx="55" cy="43" r="4.4" fill="#FBF6EA"></circle><circle cx="35.6" cy="44" r="2.4" fill="#1E1B18"></circle><circle cx="54.4" cy="44" r="2.4" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="art-egret" viewBox="0 0 140 110">
        <rect width="140" height="110" rx="0" fill="#D3E0DF"></rect>
        <g {F}><circle cx="112" cy="22" r="11" fill="#F0C873"></circle></g>
        <path d="M0 90 Q50 82 140 88 V110 H0 Z" fill="#A9BC78"></path>
        <path d="M0 98 Q60 92 140 99 V110 H0 Z" fill="#8FA65E"></path>
        <g {F}><path d="M58 52 L30 14 L44 16 L78 48 Z" fill="#E9E2D2"></path></g>
        <g {F}><ellipse cx="70" cy="56" rx="28" ry="10" fill="#FBF8F1"></ellipse></g>
        <g {F}><path d="M62 54 L46 92 L60 90 L80 56 Z" fill="#F4EFE3"></path></g>
        <g {F}><path d="M94 54 Q106 50 104 42 Q102 36 108 34 L112 38 Q108 40 110 46 Q112 56 98 60 Z" fill="#FBF8F1"></path></g>
        <g {F}><path d="M110 34 L128 36 L111 40 Z" fill="#E2A52A"></path></g>
        <circle cx="108.5" cy="36.5" r="1.5" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="art-buffalo" viewBox="0 0 140 110">
        <rect width="140" height="110" fill="#DCE3C8"></rect>
        <path d="M0 80 Q40 72 80 78 T140 76 V110 H0 Z" fill="#9DB36A"></path>
        <g {F} fill="#4A4643"><rect x="34" y="62" width="8" height="30" rx="3.5"></rect><rect x="48" y="64" width="8" height="30" rx="3.5"></rect><rect x="80" y="64" width="8" height="30" rx="3.5"></rect><rect x="94" y="62" width="8" height="30" rx="3.5"></rect></g>
        <g {F}><path d="M28 54 Q18 70 22 76 Q26 66 32 60 Z" fill="#4A4643"></path></g>
        <g {F}><ellipse cx="66" cy="56" rx="40" ry="19" fill="#5E5955"></ellipse></g>
        <g {F}><path d="M96 46 Q112 56 112 76 L102 80 Q100 62 90 58 Z" fill="#5E5955"></path></g>
        <g {F}><ellipse cx="111" cy="80" rx="11" ry="8" fill="#5E5955"></ellipse></g>
        <g {F}><path d="M98 70 Q92 58 104 56 Q99 62 104 68 Z M114 68 Q126 60 122 52 Q118 60 110 64 Z" fill="#CDBFA6"></path></g>
        <circle cx="113" cy="77" r="1.8" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="art-dolphin" viewBox="0 0 140 110">
        <rect width="140" height="110" fill="#D5DEE6"></rect>
        <path d="M0 82 Q18 74 35 82 T70 82 T105 82 T140 82 V110 H0 Z" fill="#4F6E8E"></path>
        <path d="M0 92 Q18 86 35 92 T70 92 T105 92 T140 92 V110 H0 Z" fill="#2E4A6E"></path>
        <g {F}><path d="M62 30 L70 14 L76 32 Z" fill="#5E7686"></path></g>
        <g {F}><path d="M24 78 Q34 34 76 28 Q106 26 116 44 L126 46 L116 52 Q100 42 80 46 Q48 52 38 80 Z" fill="#7D93A3"></path></g>
        <g {F}><path d="M44 68 Q60 50 90 47 Q74 56 54 72 Z" fill="#C9D3DA"></path></g>
        <g {F}><path d="M26 76 L10 70 L18 82 L14 94 Z" fill="#5E7686"></path></g>
        <circle cx="106" cy="40" r="2" fill="#1E1B18"></circle>
      </symbol>
      <symbol id="hint-hand" viewBox="-4 -2 72 94.2">
        <g {F}><path d="M20 66h30l3 18H17z" fill="#3B6E6A"></path></g>
        <g {F}><path d="M13 42q0-8 8-8h26q9 0 9 9v14q0 13-13 13H27q-14 0-14-13z" fill="#E4B48A"></path></g>
        <g {F}><rect x="30" y="30" width="10" height="17" rx="5" fill="#D6A074"></rect><rect x="39" y="31" width="10" height="16" rx="5" fill="#D6A074"></rect><rect x="47.5" y="34" width="9" height="14" rx="4.5" fill="#D6A074"></rect></g>
        <g {F}><rect x="17" y="3" width="13.5" height="44" rx="6.75" fill="#E4B48A"></rect></g>
        <g {F}><path d="M14 52q-9-3-8.5-11 .5-6 6.5-4l11 8z" fill="#D6A074"></path></g>
        <rect x="19.5" y="5" width="8.5" height="9" rx="4.25" fill="#F2D6BA"></rect>
      </symbol>
      <symbol id="thumb-up" viewBox="0 0 100 100">
        <g {F}><rect x="14" y="50" width="16" height="38" rx="3" fill="#2F5B57"></rect></g>
        <g {F}><rect x="28" y="46" width="52" height="42" rx="12" fill="#E4B48A"></rect></g>
        <g {F}><rect x="34" y="12" width="17" height="46" rx="8.5" fill="#D6A074"></rect></g>
        <g fill="#C98F63"><rect x="56" y="57" width="20" height="4" rx="2"></rect><rect x="56" y="67" width="20" height="4" rx="2"></rect><rect x="56" y="77" width="18" height="4" rx="2"></rect></g>
      </symbol>
      <symbol id="thumb-down" viewBox="0 0 100 100">
        <g transform="rotate(180 50 50)"><use href="#thumb-up"></use></g>
      </symbol>
'''

def defs():
    return f'''  <svg width="0" height="0" aria-hidden="true" style="position: absolute">
    <defs>
      {PAPER_FILTER}
{SYMBOLS}
    </defs>
  </svg>'''

def background(w, h):
    return f'''  <svg width="{w}" height="{h}" aria-hidden="true" style="position: absolute; left: 0; top: 0; z-index: 0">
    <filter id="fiberE" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.5" numOctaves="2" seed="4"></feTurbulence><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0.9 -0.35"></feColorMatrix></filter>
    <filter id="diepE" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="21"></feTurbulence><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 11 -7.2"></feColorMatrix></filter>
    <rect width="{w}" height="{h}" filter="url(#fiberE)" opacity="0.25"></rect>
    <rect width="{w}" height="{h}" filter="url(#diepE)" opacity="0.8"></rect>
  </svg>'''

# ---------- thành phần ----------

def sr(text):
    return f'<span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap">{text}</span>'

def use(href, size, extra=''):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="display: block; flex-shrink: 0; {extra}"><use href="#{href}"></use></svg>'

def art(href, w, h, rx=0, extra=''):
    # ảnh cảnh 140 × 110, cắt đầy khung
    return f'<svg width="{w}" height="{h}" viewBox="0 0 140 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="display: block; border-radius: {rx}px; {extra}"><use href="#{href}"></use></svg>'

def mascot(size, face='m-talk', sway=False):
    cls = ' class="e-sway"' if sway else ''
    return f'<span aria-hidden="true"{cls} style="display: block; width: {size}px; height: {size}px; flex-shrink: 0"><svg width="{size}" height="{size}" viewBox="0 0 100 100"><use href="#{face}"></use></svg></span>'

ARROW = 'M4 10.5h10.2l-4.1-4.1 2.1-2.1L20 12l-7.8 7.7-2.1-2.1 4.1-4.1H4z'
CHECK = 'M3.5 12.5l2.4-2.4 3.9 3.9 8.3-8.3 2.4 2.4L9.8 18.8z'

def back(age, href='#', label='Quay lại'):
    s = T(age); c = s / 2; r = c - 4
    if age == 'E':
        icon = f'<path d="M40 23L28 35l12 12" fill="none" stroke="#1E1B18" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"></path>'
    else:
        icon = f'<g transform="translate(41.8 13.2) scale(-1.15 1.15)"><path d="{ARROW}" fill="#1E1B18"></path></g>'
    return f'<a href="{href}" class="e-press" aria-label="{label}" style="display: block; width: {s}px; height: {s}px; flex-shrink: 0"><svg width="{s}" height="{s}" viewBox="0 0 {s} {s}" aria-hidden="true"><g {F}><circle cx="{c}" cy="{c-1}" r="{r}" fill="#FBF6EA"></circle></g>{icon}</svg></a>'

def speaker(size, bg=GI, fg=GIAY, label='Nghe lại', active=False):
    if active:
        bg, fg = VANG, INK
    c = size / 2; r = c - 3; sc = size / 56 * 1.0
    tx = c - 12 * sc; ty = c - 13 * sc
    return (f'<button aria-label="{label}" class="e-press" style="width: {size}px; height: {size}px; flex-shrink: 0; padding: 0; border: none; background: transparent; cursor: pointer">'
            f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" aria-hidden="true"><g {F}><circle cx="{c}" cy="{c-1}" r="{r}" fill="{bg}"></circle></g>'
            f'<g transform="translate({tx:.1f} {ty:.1f}) scale({sc*1.1:.2f})"><path d="M3 9.5h4.2L13 4.8v14.4l-5.8-4.7H3z" fill="{fg}"></path><path d="M16.2 8.6a4.6 4.6 0 0 1 0 6.8M18.8 6a8.4 8.4 0 0 1 0 12" fill="none" stroke="{fg}" stroke-width="2.4" stroke-linecap="round"></path></g></svg></button>')

def steps(age, cur, labels=('Khởi động', 'Học', 'Chơi', 'Quiz'), done_color=LA):
    """Ô bước: các bước trước xong (lá tre, dấu), bước hiện tại vàng hoè, còn lại giấy lõm."""
    n = len(labels)
    sq = 30 if age == 'E' else 22
    gap = 8 if age == 'E' else 0
    if age == 'E':
        w = n * sq + (n - 1) * gap + 6
        rects = ''; ticks = ''
        for i in range(n):
            x = 3 + i * (sq + gap)
            col = done_color if i < cur else (VANG if i == cur else LOM)
            rects += f'<rect x="{x}" y="3" width="{sq}" height="{sq}" rx="2" fill="{col}"></rect>'
            if i < cur:
                ticks += f'<path d="M{x+8.5} 18.5l4.6 4.6 8.4-9.2" fill="none" stroke="#FBF6EA" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>'
        return (f'<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0">'
                f'<svg width="{w}" height="36" viewBox="0 0 {w} 36" role="img" aria-label="Bước {cur+1} trên {n}: {labels[cur]}"><g {F}>{rects}</g>{ticks}</svg>'
                f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">bước {cur+1} · {labels[cur]}</span></div>')
    # Discoverer: ô 22 + nhãn dưới, mỗi bước rộng 84
    cw = 84; w = n * cw
    rects = ''; ticks = ''; texts = ''
    for i in range(n):
        cx = i * cw + cw / 2
        col = done_color if i < cur else (VANG if i == cur else LOM)
        rects += f'<rect x="{cx-11}" y="2" width="22" height="22" rx="2" fill="{col}"></rect>'
        if i < cur:
            ticks += f'<path d="M{cx-5} 13.5l3.6 3.6 6.6-7.2" fill="none" stroke="#FBF6EA" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>'
        fw = 700 if i == cur else 600
        fc = INK if i == cur else SUB
        texts += f'<text x="{cx}" y="40" font-weight="{fw}" fill="{fc}">{labels[i]}</text>'
    return (f'<svg width="{w}" height="44" viewBox="0 0 {w} 44" role="img" aria-label="Bước {cur+1} trên {n}: {labels[cur]}" style="display: block; flex-shrink: 0">'
            f'<g {F}>{rects}</g>{ticks}<g font-family="\'Be Vietnam Pro\', sans-serif" font-size="12" text-anchor="middle">{texts}</g></svg>')

def header(age, title='', sub='', right='', back_href='#', back_label='Quay lại', d=0):
    h = 72 if age == 'E' else 64
    mid = ''
    if title:
        mid = (f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">'
               f'<span style="font-family: \'Phudu\', sans-serif; font-size: 22px; font-weight: 900; line-height: 1.1">{title}</span>'
               + (f'<span style="font-size: 13px; font-weight: 600; color: #4E4336">{sub}</span>' if sub else '') + '</div>')
    else:
        mid = '<div style="flex: 1"></div>'
    return (f'<header class="e-lay" style="--d: {d}ms; display: flex; align-items: center; gap: 16px; height: {h}px; flex-shrink: 0">'
            f'{back(age, back_href, back_label)}{mid}{right}</header>')

def bubble(age, en, vi='', tail='left', spk=True, spk_active=False, fs=None, extra='', speaker_label='Nghe lại', min_h=0):
    """Bong bóng lời. tail='left' (linh vật bên trái, dọc) hoặc 'top' (linh vật ở trên, cột ngang)."""
    r = 22 if age == 'E' else 16
    radius = f'{r}px {r}px {r}px 6px' if tail == 'left' else f'6px {r}px {r}px {r}px'
    if tail == 'left':
        t = f'<span aria-hidden="true" style="position: absolute; left: -9px; bottom: 9px; width: 12px; height: 16px; background: #FBF6EA; clip-path: polygon(100% 0, 0 100%, 100% 100%)"></span>'
    else:
        t = f'<span aria-hidden="true" style="position: absolute; left: 14px; top: -10px; width: 18px; height: 12px; background: #FBF6EA; clip-path: polygon(0 0, 100% 100%, 0 100%)"></span>'
    fs = fs or (21 if age == 'E' else 19)
    vfs = 15 if age == 'E' else 14
    sp = speaker(T(age), GI if age == 'E' else DIEP, GIAY if age == 'E' else INK, speaker_label, spk_active) if spk else ''
    vi_html = f'<span style="font-size: {vfs}px; line-height: 1.38; color: #4E4336">{vi}</span>' if vi else ''
    mh = f'min-height: {min_h}px; ' if min_h else ''
    return (f'<div style="position: relative; {mh}box-sizing: border-box; flex: 1; min-width: 0; background: #FBF6EA; border-radius: {radius}; {PAPER_SH}; padding: 14px 12px 14px 18px; display: flex; align-items: center; gap: 12px; {extra}">'
            f'{t}<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">'
            f'<span style="font-size: {fs}px; font-weight: 700; line-height: 1.26">{en}</span>{vi_html}</div>{sp}</div>')

def lead_block(o, age, en, vi='', face='m-talk', spk_active=False, below='', msize=None, d=60, speaker_label='Nghe lại', min_h=0):
    """Vùng lời: dọc = hàng (linh vật trái, bóng nói phải); ngang = cột (linh vật trên, bóng nói dưới)."""
    if o == 'P':
        ms = msize or (104 if age == 'E' else 88)
        return (f'<section aria-label="Lời bạn đồng hành" class="e-lay" style="--d: {d}ms; display: flex; flex-direction: column; gap: 14px; flex-shrink: 0">'
                f'<div style="display: flex; align-items: flex-end; gap: 10px">{mascot(ms, face, True)}{bubble(age, en, vi, "left", True, spk_active, speaker_label=speaker_label, min_h=min_h)}</div>{below}</section>')
    ms = msize or (112 if age == 'E' else 96)
    return (f'<div class="e-lay" style="--d: {d}ms; display: flex; flex-direction: column; gap: 14px">'
            f'<div style="padding-left: 4px">{mascot(ms, face, True)}</div>'
            f'<div style="display: flex">{bubble(age, en, vi, "top", True, spk_active, speaker_label=speaker_label, min_h=min_h)}</div>{below}</div>')

def primary(text, w=BTN_W, h=None, age='D', href='#', arrow=True, label=None, disabled=False, d=0, cls='e-lay e-press', nudge=False):
    h = h or (84 if age == 'E' else 66)
    rx = 20 if age == 'E' else 10
    face_h = h - 14
    top, under = (LOM, LOM_D) if disabled else (DO, DO_D)
    color = SUB if disabled else GIAY
    fs = 27 if age == 'E' else 23
    if disabled:
        fs = 20 if age == 'E' else 18
    asz = (26 if age == 'E' else 22) if text else (40 if age == 'E' else 34)
    ar = f'<svg width="{asz}" height="{asz}" viewBox="0 0 24 24" aria-hidden="true"><path d="{ARROW}" fill="{color}"></path></svg>' if arrow else ''
    w_css = f'{w}px' if isinstance(w, int) else w
    lab = f' aria-label="{label}"' if label else ''
    tag = 'div' if disabled else 'a'
    hr = '' if disabled else f' href="{href}"'
    if nudge:
        cls += ' e-nudge'
    return (f'<{tag}{hr}{lab} class="{cls}" style="--d: {d}ms; position: relative; display: block; width: {w_css}; height: {h}px; flex-shrink: 0; text-decoration: none; font-family: \'Phudu\', sans-serif; font-size: {fs}px; font-weight: 800; letter-spacing: 0.5px; color: {color}">'
            f'<svg width="100%" height="100%" viewBox="0 0 360 {h}" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; left: 0; top: 0"><g {F}><rect x="4" y="10" width="352" height="{face_h}" rx="{rx}" fill="{under}"></rect></g><g {F}><rect x="4" y="3" width="352" height="{face_h}" rx="{rx}" fill="{top}"></rect></g></svg>'
            f'<span style="position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; height: {face_h+6}px">{text}{ar}</span></{tag}>')

def secondary(text, w=None, h=56, age='D', href='#', icon=''):
    rx = 20 if age == 'E' else 10
    w_css = f'width: {w}px; ' if w else ''
    return (f'<a href="{href}" class="e-press" style="{w_css}height: {h}px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 10px; padding: 0 22px; border-radius: {rx}px; background: #FBF6EA; {PAPER_SH}; text-decoration: none; font-family: \'Phudu\', sans-serif; font-size: 19px; font-weight: 700; color: #1E1B18">{icon}{text}</a>')

def seal(size=44, color=LA, rot=-8, cls='e-stamp', d=0, label=''):
    lab = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<span class="{cls}" {lab} style="--d: {d}ms; display: block; width: {size}px; height: {size}px; flex-shrink: 0; transform: rotate({rot}deg)"><svg width="{size}" height="{size}" viewBox="0 0 66 66"><g {F}><circle cx="33" cy="32" r="29" fill="{color}"></circle></g><path transform="translate(13.5 12.8) scale(1.6)" d="{CHECK}" fill="#FBF6EA"></path></svg></span>')

def stamp_sq(size=26, color=DO, label='Đã chọn'):
    return (f'<svg class="e-stamp" width="{size}" height="{size}" viewBox="0 0 24 24" role="img" aria-label="{label}" style="position: absolute; top: -8px; right: -7px; border-radius: 3px; background: {color}; transform: rotate(-8deg); box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3)"><path d="{CHECK}" transform="translate(3.6 3.6) scale(0.7)" fill="#FBF6EA"></path></svg>')

def scrap(size=44, pos='right: 10px; top: 10px;'):
    """Mẩu giấy gấp góc khi sai (không X đỏ)."""
    return (f'<span aria-hidden="true" class="e-pop" style="--d: 200ms; position: absolute; {pos} filter: drop-shadow(0 2px 3px rgba(91, 59, 23, 0.3))">'
            f'<span style="position: relative; display: flex; width: {size}px; height: {size}px; background: #E2D4B4; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%); align-items: center; justify-content: center">'
            f'<span style="position: absolute; top: 0; right: 0; width: 12px; height: 12px; background: #C9B993; clip-path: polygon(0 0, 0 100%, 100% 100%)"></span>'
            f'<span style="font-family: \'Phudu\', sans-serif; font-size: {int(size*0.5)}px; font-weight: 900; color: #4E4336">?</span></span></span>')

def tag(text, bg=INK, fg=GIAY, rot=-2, fs=15, extra=''):
    return f'<span style="display: inline-block; padding: 4px 10px 3px 10px; border-radius: 3px; background: {bg}; color: {fg}; box-shadow: 0 2px 2px rgba(91, 59, 23, 0.3); transform: rotate({rot}deg); font-family: \'Phudu\', sans-serif; font-size: {fs}px; font-weight: 700; line-height: 1.15; white-space: nowrap; {extra}">{text}</span>'

def paper(inner, age='D', pad='16px', extra='', tagname='div', attrs=''):
    return f'<{tagname} {attrs} style="background: #FBF6EA; border-radius: {R(age)}px; {PAPER_SH}; padding: {pad}; box-sizing: border-box; {extra}">{inner}</{tagname}>'

def dots(n, cur, color=DO):
    s = ''
    for i in range(n):
        if i == cur:
            s += f'<span style="width: 26px; height: 10px; border-radius: 2px; background: {color}; box-shadow: 0 1px 2px rgba(91, 59, 23, 0.3)"></span>'
        elif i < cur:
            s += f'<span style="width: 10px; height: 10px; border-radius: 2px; background: #C9B993"></span>'
        else:
            s += f'<span style="width: 10px; height: 10px; border-radius: 2px; background: #E2D4B4; box-shadow: inset 0 1px 2px rgba(91, 59, 23, 0.25)"></span>'
    return f'<div role="img" aria-label="Trang {cur+1} trên {n}" style="display: flex; align-items: center; gap: 6px">{s}</div>'

def confetti(w):
    import random
    rnd = random.Random(7)
    cols = [DO, VANG, GI, CHAM, LA, VANG_L]
    out = ''
    for i in range(18):
        x = rnd.randint(20, w - 30); y = rnd.randint(8, 150); c = cols[i % len(cols)]
        rw = rnd.choice([10, 12, 14]); rh = rnd.choice([6, 8, 18]); rot = rnd.randint(-40, 40)
        out += f'<span class="e-fall" style="--d: {i*40}ms; position: absolute; left: {x}px; top: {y}px; width: {rw}px; height: {rh}px; border-radius: 1px; background: {c}; rotate: {rot}deg; box-shadow: 0 1px 2px rgba(91, 59, 23, 0.25)"></span>'
    return f'<div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: {w}px; height: 180px; pointer-events: none; z-index: 2">{out}</div>'

# ---------- khung màn ----------

def frame(o, inner, padding=None):
    w, h = dims(o)
    pad = padding or f'{MT}px {MX}px {MB}px {MX}px'
    return (f'<div style="position: relative; z-index: 1; width: {w}px; height: {h}px; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {HGAP}px">{inner}</div>')

def zones(o, lead, content, lead_w=LEAD_L, gap=None, lead_label='Lời bạn đồng hành', content_label='Nội dung'):
    """Hai vùng: ngang = trái/phải, dọc = trên/dưới. Thứ tự DOM = thứ tự VoiceOver: lời trước, nội dung sau."""
    if o == 'L':
        g = gap if gap is not None else ZGAP_L
        return (f'<div style="flex: 1; min-height: 0; display: flex; gap: {g}px">'
                f'<section aria-label="{lead_label}" style="width: {lead_w}px; flex-shrink: 0; display: flex; flex-direction: column; gap: 16px">{lead}</section>'
                f'<section aria-label="{content_label}" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px">{content}</section></div>')
    g = gap if gap is not None else ZGAP_P
    return (f'<div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: {g}px">'
            f'<div style="flex-shrink: 0; display: flex; flex-direction: column; gap: 14px">{lead}</div>'
            f'<section aria-label="{content_label}" style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px">{content}</section></div>')

# ---------- file ----------

def write_board(name, o, title, props, blocks, combos, extra_vals='', comment=''):
    """props: list of (key, options, default); blocks: list of html; combos: dict tuple(option idx) -> block idx."""
    w, h = dims(o)
    keys = [p[0] for p in props]
    body = ''
    for i, b in enumerate(blocks):
        first = '{{true}}' if i == combos[tuple(p[1].index(p[2]) for p in props)] else '{{false}}'
        body += f'\n<sc-if value="{{{{v.k{i}}}}}" hint-placeholder-val="{first}">\n{b}\n</sc-if>'
    pjson = {}
    for k, opts, dflt in props:
        pjson[k] = {"editor": "enum", "options": opts, "default": dflt}
    pjson["$preview"] = {"width": w, "height": h}
    table = {'|'.join(str(x) for x in k): v for k, v in combos.items()}
    js_props = json.dumps([[k, opts, d] for k, opts, d in props], ensure_ascii=False)
    script = f'''class Component extends DCLogic {{
  renderVals() {{
    // {comment}
    const P = {js_props};
    const idx = P.map(([k, opts, d]) => {{ const i = opts.indexOf(this.props[k]); return i < 0 ? opts.indexOf(d) : i; }});
    const T = {json.dumps(table)};
    const on = T[idx.join('|')] ?? 0;
    const v = {{}};
    for (let i = 0; i < {len(blocks)}; i++) v['k' + i] = i === on;
    return {{ v{extra_vals} }};
  }}
}}'''
    doc = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
{HELMET}
<div style="width: {w}px; height: {h}px; box-sizing: border-box; position: relative; overflow: hidden; background: #F0E6CF; font-family: 'Be Vietnam Pro', 'Segoe UI', sans-serif; color: #1E1B18">
{defs()}
{background(w, h)}
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{json.dumps(pjson, ensure_ascii=False)}'>
{script}
</script>
</body>
</html>
'''
    with open(os.path.join(PROJECT, name), 'w') as f:
        f.write(doc)
    # bản xem trước cho Chrome: mỗi khối một file
    if not PREVIEW:
        return len(doc)
    os.makedirs(PREVIEW, exist_ok=True)
    for i, b in enumerate(blocks):
        pv = f'''<!doctype html><html lang="vi"><head><meta charset="utf-8">{HELMET.replace('<helmet>', '').replace('</helmet>', '')}</head><body>
<div style="width: {w}px; height: {h}px; box-sizing: border-box; position: relative; overflow: hidden; background: #F0E6CF; font-family: 'Be Vietnam Pro', 'Segoe UI', sans-serif; color: #1E1B18">
{defs()}{background(w, h)}{b}</div></body></html>'''
        with open(os.path.join(PREVIEW, f'{name[:-8]}-{i}.html'), 'w') as f:
            f.write(pv)
    return len(doc)

def build(name, title, props, render, comment=''):
    """render(*option_values) -> html. Gộp khối trùng."""
    import itertools
    blocks = []; index = {}; combos = {}
    ranges = [range(len(p[1])) for p in props]
    for combo in itertools.product(*ranges):
        vals = [props[i][1][c] for i, c in enumerate(combo)]
        html_ = render(*vals)
        hsh = hashlib.md5(html_.encode()).hexdigest()
        if hsh not in index:
            index[hsh] = len(blocks); blocks.append(html_)
        combos[combo] = index[hsh]
    o = 'P' if 'Portrait' in name else 'L'
    size = write_board(name, o, title, props, blocks, combos, comment=comment)
    print(f'{name}: {len(blocks)} khối, {size//1024} KB')
    return blocks
