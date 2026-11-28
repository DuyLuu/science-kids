#!/usr/bin/env python3
"""SK-054 · Máy quét `alt` của thẻ lựa chọn Explorer.

VoiceOver đọc `alt` của ảnh lựa chọn TRƯỚC khi bé trả lời
(apps/ios/Packages/SKKit/Sources/LessonPlayer/ChoiceAccessibility.swift).
Vậy `alt` phải: có đủ en/vi, gọi đúng thứ trong hình, phân biệt được các lựa chọn,
và không lộ đáp án.

Đầu vào: thư mục JSON do `content-cli import` sinh ra (schema v1), + thư mục markdown gốc
để tra số dòng.

Mã báo:
  alt_missing        lựa chọn có ảnh nhưng thiếu alt.en hoặc alt.vi (hoặc rỗng)
  alt_duplicate      hai lựa chọn trong cùng một câu có alt giống hệt nhau (en hoặc vi)
  alt_is_label       alt trùng chính label của lựa chọn -> nghe alt = nghe label (hỏng mục tiêu SK-054)
  reveal_prompt      alt chứa từ nội dung có trong prompt mà alt của lựa chọn khác không có
                     (correct=true -> lộ đáp án; correct=false -> echo gây hiểu nhầm)
  reveal_marker      alt chứa chữ chỉ đúng/sai ("correct", "the answer", "đáp án", "đúng rồi"...)
  alt_long           alt.en dài hơn ngưỡng Explorer (ALT_MAX_WORDS_EN = 10, như validate alt_words_en)
  label_discrim      (tầng 2, theo chữ ticket) alt của lựa chọn đúng chứa từ phân biệt của label đáp án
                     (từ có trong label đúng mà không có trong label sai nào)
"""
from __future__ import annotations

import json
import re
import sys
import unicodedata
from pathlib import Path

ALT_MAX_WORDS_EN = 10  # tools/content-cli/src/validate/age-rules.ts:735 (explorer không khai alt_max_words_en)

EN_STOP = set("""a an the this that these those is are was were be been being am
of in on at to for from with without by as and or but if then than so too also
one two three four five six seven eight nine ten
it its they them their he she his her you your we our i my
there here what which who whom whose when where why how
can could will would shall should may might must do does did done
have has had not no yes some any all each every other another
up down out over under into onto off about around near next
picture photo image view close closeup side top bottom left right front back
big small little large tiny long short new old""".split())
# ghi chú: "old"/"new" nằm trong stop list EN? KHÔNG - xem dưới, ta bỏ chúng ra.
for w in ("old", "new", "big", "small", "little", "large", "tiny", "long", "short"):
    EN_STOP.discard(w)

VI_STOP = set("""là của và với không có một hai ba bốn năm sáu bảy tám chín mười
này kia đó nào ở trên dưới trong ngoài cho từ đến tới ra vào bên cạnh
em bé mình thì mà nhưng hay hoặc khi nếu rồi đang được bị cái chiếc những các
ảnh hình chụp nhìn thấy phía góc nền trước sau giữa
con gì thế nhé theo thứ tự chạm chọn đâu ai cùng sao vậy
""".split())
# "con" là loại từ (con mèo, con cá) nên bỏ khi so từ đơn; cụm hai âm tiết "con mèo" vẫn so.

MARKERS_EN = ["correct answer", "the answer is", "right answer", "correct one", "wrong one", "true answer"]
MARKERS_VI = ["đáp án", "đúng rồi", "câu đúng", "câu sai", "trả lời đúng"]


def norm_en(text: str) -> list[str]:
    text = text.lower().replace("-", " ")
    words = re.findall(r"[a-z']+", text)
    out = []
    for w in words:
        w = w.strip("'")
        if len(w) < 3 or w in EN_STOP:
            continue
        out.append(stem(w))
    return out


def stem(w: str) -> str:
    for suf in ("ies",):
        if w.endswith(suf) and len(w) > 4:
            return w[:-3] + "y"
    for suf in ("ses", "xes", "ches", "shes"):
        if w.endswith(suf) and len(w) > 5:
            return w[:-2]
    if w.endswith("s") and not w.endswith("ss") and len(w) > 3:
        return w[:-1]
    if w.endswith("ing") and len(w) > 5:
        return w[:-3]
    return w


def vi_tokens(text: str) -> list[str]:
    text = text.lower()
    return [t for t in re.findall(r"[^\W\d_]+", text, re.UNICODE) if t]


def vi_units(text: str) -> set[str]:
    """Đơn vị so khớp VI: cụm 2 âm tiết liền nhau + âm tiết đơn (bỏ hư từ)."""
    toks = vi_tokens(text)
    units = set()
    for t in toks:
        if t not in VI_STOP and len(t) >= 2:
            units.add(t)
    for a, b in zip(toks, toks[1:]):
        units.add(a + " " + b)
    return units


def words_en(text: str) -> int:
    return len([w for w in re.split(r"\s+", text.strip()) if w])


ART_EN = re.compile(r"^(a|an|the)\s+", re.I)
ART_VI = re.compile(r"^(một|con|chiếc|cái|bông|quả|cây|đàn|chú)\s+", re.I)


def bare(text: str, lang: str) -> str:
    t = text.strip().rstrip(".").lower()
    t = (ART_EN if lang == "en" else ART_VI).sub("", t)
    return re.sub(r"\s+", " ", t)


def pick(d, *path):
    cur = d
    for p in path:
        if not isinstance(cur, dict):
            return None
        cur = cur.get(p)
    return cur


class Finding:
    def __init__(self, topic, lesson_file, q_key, opt_key, code, lang, detail, correct, scope="choice"):
        self.topic, self.file, self.q, self.opt = topic, lesson_file, q_key, opt_key
        self.code, self.lang, self.detail, self.correct = code, lang, detail, correct
        self.scope = scope


def scan_choice_set(topic, md_file, q, kind, choices, findings, tier2, scope="choice"):
    """choices: list of dicts with key/label/correct/image."""
    F = lambda *a, **k: Finding(*a, scope=scope, **k)
    prompt_en = pick(q, "prompt", "en") or ""
    prompt_vi = pick(q, "prompt", "vi") or ""
    p_en = set(norm_en(prompt_en))
    p_vi = vi_units(prompt_vi)

    alts_en, alts_vi = {}, {}
    for c in choices:
        img = c.get("image")
        key = c.get("key")
        ae = (pick(img, "alt", "en") or "").strip() if img else ""
        av = (pick(img, "alt", "vi") or "").strip() if img else ""
        le = (pick(c, "label", "en") or "").strip()
        lv = (pick(c, "label", "vi") or "").strip()
        corr = bool(c.get("correct"))

        if img is None:
            continue  # lựa chọn không có ảnh: ngoài phạm vi máy quét alt
        if not ae:
            findings.append(F(topic, md_file, q["key"], key, "alt_missing", "en", "thiếu alt.en", corr))
        if not av:
            findings.append(F(topic, md_file, q["key"], key, "alt_missing", "vi", "thiếu alt.vi", corr))
        alts_en[key] = (ae, corr)
        alts_vi[key] = (av, corr)

        if ae and le and bare(ae, "en") == bare(le, "en"):
            exact = ae.lower().rstrip(".") == le.lower().rstrip(".")
            findings.append(F(topic, md_file, q["key"], key, "alt_is_label" if exact else "alt_like_label", "en",
                              f'alt.en {"trùng" if exact else "chỉ khác mạo từ so với"} label.en "{le}": "{ae}"', corr))
        if av and lv and bare(av, "vi") == bare(lv, "vi"):
            exact = av.lower().rstrip(".") == lv.lower().rstrip(".")
            findings.append(F(topic, md_file, q["key"], key, "alt_is_label" if exact else "alt_like_label", "vi",
                              f'alt.vi {"trùng" if exact else "chỉ khác loại từ so với"} label.vi "{lv}": "{av}"', corr))

        low_e, low_v = ae.lower(), av.lower()
        for m in MARKERS_EN:
            if m in low_e:
                findings.append(F(topic, md_file, q["key"], key, "reveal_marker", "en",
                                        f'alt.en chứa "{m}": "{ae}"', corr))
        for m in MARKERS_VI:
            if m in low_v:
                findings.append(F(topic, md_file, q["key"], key, "reveal_marker", "vi",
                                        f'alt.vi chứa "{m}": "{av}"', corr))

        if ae and words_en(ae) > ALT_MAX_WORDS_EN:
            findings.append(F(topic, md_file, q["key"], key, "alt_long", "en",
                                    f"alt.en {words_en(ae)} từ (tối đa {ALT_MAX_WORDS_EN}): \"{ae}\"", corr))

    # trùng alt giữa các lựa chọn cùng câu
    for lang, table in (("en", alts_en), ("vi", alts_vi)):
        seen = {}
        for k, (a, corr) in table.items():
            if not a:
                continue
            seen.setdefault(a.lower().rstrip("."), []).append(k)
        for a, keys in seen.items():
            if len(keys) > 1:
                for k in keys:
                    findings.append(F(topic, md_file, q["key"], k, "alt_duplicate", lang,
                                            f'alt.{lang} trùng với {", ".join(x for x in keys if x != k)}: "{a}"',
                                            table[k][1]))

    # reveal_prompt: từ của prompt có trong alt của đúng một lựa chọn
    def reveal(table, prompt_units, tokenize):
        units = {k: set(tokenize(a)) for k, (a, _) in table.items() if a}
        for k, u in units.items():
            shared = u & prompt_units
            uniq = {w for w in shared if not any(w in units[o] for o in units if o != k)}
            if uniq:
                corr = table[k][1]
                yield k, sorted(uniq), corr, table[k][0]

    for k, uniq, corr, a in reveal(alts_en, p_en, norm_en):
        findings.append(F(topic, md_file, q["key"], k, "reveal_prompt", "en",
                                f'alt.en "{a}" chứa từ của prompt mà lựa chọn khác không có: {", ".join(uniq)} '
                                f'· prompt.en: "{prompt_en}"', corr))
    for k, uniq, corr, a in reveal(alts_vi, p_vi, lambda s: vi_units(s)):
        findings.append(F(topic, md_file, q["key"], k, "reveal_prompt", "vi",
                                f'alt.vi "{a}" chứa chữ của prompt mà lựa chọn khác không có: {", ".join(uniq)} '
                                f'· prompt.vi: "{prompt_vi}"', corr))

    # tầng 2a: alt đáp án chứa từ riêng của explanation_correct ("ý đúng-sai")
    exp_en = pick(q, "explanation_correct", "en") or ""
    exp_vi = pick(q, "explanation_correct", "vi") or ""
    if kind == "single_choice":
        for lang, exp, tok, table in (("en", exp_en, norm_en, alts_en), ("vi", exp_vi, vi_units, alts_vi)):
            units = {k: set(tok(a)) for k, (a, _) in table.items() if a}
            own_label = {k: set(tok((pick(c, "label", lang) or ""))) for c in choices for k in [c["key"]]}
            e = set(tok(exp)) - set(tok(prompt_en if lang == "en" else prompt_vi))
            for k, (a, corr) in table.items():
                if not corr or not a:
                    continue
                shared = (units.get(k, set()) & e) - own_label.get(k, set())
                uniq = {w for w in shared if not any(w in units[o] for o in units if o != k)}
                if uniq:
                    tier2.append(F(topic, md_file, q["key"], k, "reveal_explanation", lang,
                                   f'alt.{lang} "{a}" chứa chữ riêng của giải thích đúng: {", ".join(sorted(uniq))} · "{exp}"', True))

    # tầng 2b: từ phân biệt của label đáp án nằm trong alt đáp án
    correct_keys = [c["key"] for c in choices if c.get("correct")]
    if len(correct_keys) == 1 and kind == "single_choice":
        ck = correct_keys[0]
        cl = set(norm_en(pick(next(c for c in choices if c["key"] == ck), "label", "en") or ""))
        wrong = set()
        for c in choices:
            if c["key"] != ck:
                wrong |= set(norm_en(pick(c, "label", "en") or ""))
        discrim = cl - wrong
        ae = alts_en.get(ck, ("", False))[0]
        hit = discrim & set(norm_en(ae))
        if hit:
            tier2.append(F(topic, md_file, q["key"], ck, "label_discrim", "en",
                                 f'alt.en "{ae}" chứa từ phân biệt của label đáp án: {", ".join(sorted(hit))}', True))


def main():
    json_root = Path(sys.argv[1])
    md_root = Path(sys.argv[2])
    out_tsv = Path(sys.argv[3])

    findings: list[Finding] = []
    tier2: list[Finding] = []
    n_lessons = n_questions = n_alts = n_seq = n_tray = 0

    for f in sorted(json_root.glob("explorer/*/[0-9]*.json")):
        d = json.loads(f.read_text())
        topic = f.parent.name
        md = md_root / "explorer" / topic / (f.stem + ".md")
        n_lessons += 1
        for sec in ("warmup", "quiz"):
            for q in d.get(sec) or []:
                if q["format"] == "single_choice" and q.get("options"):
                    n_questions += 1
                    n_alts += sum(1 for o in q["options"] if o.get("image"))
                    scan_choice_set(topic, md, q, "single_choice", q["options"], findings, tier2, "choice")
                elif q["format"] == "order_sequence" and q.get("items"):
                    n_seq += 1
                    n_alts += sum(1 for o in q["items"] if o.get("image"))
                    scan_choice_set(topic, md, q, "order_sequence", q["items"], findings, tier2, "order")
        play = d.get("play")
        if play and play.get("items"):
            n_tray += 1
            n_alts += sum(1 for o in play["items"] if o.get("image"))
            scan_choice_set(topic, md, dict(play, key=play.get("key", "play")), "play", play["items"], findings, tier2, "play")

    # số dòng markdown
    def md_line(path: Path, opt_key: str) -> int:
        try:
            lines = path.read_text().splitlines()
        except OSError:
            return 0
        pats = (f"#### option {opt_key}", f"#### item {opt_key}", f"#### step {opt_key}", f"#### {opt_key}")
        for i, line in enumerate(lines, 1):
            s = line.strip()
            if any(s.startswith(p) and s[len(p):].strip() == "" for p in pats):
                return i
        for i, line in enumerate(lines, 1):
            if opt_key in line and line.strip().startswith("####"):
                return i
        return 0

    rows = []
    for fd in findings + tier2:
        rows.append([
            "tier2" if fd.code in ("label_discrim", "reveal_explanation") else "tier1", fd.scope,
            fd.topic, str(fd.file.relative_to(md_root.parent)) if fd.file.is_absolute() else str(fd.file),
            str(md_line(fd.file, fd.opt)), fd.q, fd.opt, fd.code, fd.lang,
            "correct" if fd.correct else "wrong", fd.detail.replace("\t", " "),
        ])
    out_tsv.write_text("\n".join("\t".join(r) for r in rows) + "\n")

    print(f"Bài quét: {n_lessons}")
    print(f"Câu single_choice có lựa chọn: {n_questions} · order_sequence: {n_seq} · khay Chơi: {n_tray}")
    print(f"Số ảnh lựa chọn/thẻ đã soi alt: {n_alts}")
    print(f"TSV: {out_tsv}")
    print()
    import collections
    for scope, title in (("choice", "A. THẺ LỰA CHỌN single_choice (VoiceOver ĐỌC alt - SK-054)"),
                         ("order", "B. Thẻ xếp order_sequence (app đọc label, không đọc alt)"),
                         ("play", "C. Món khay/giỏ Chơi (app đọc label, không đọc alt)")):
        sel = [f for f in findings if f.scope == scope]
        print(f"== {title}: {len(sel)} dòng")
        print("   theo mã:", dict(collections.Counter(f.code for f in sel)))
        by_topic = collections.Counter(f.topic for f in sel)
        for t in sorted(set(f.topic for f in findings)):
            sub = collections.Counter(f.code for f in sel if f.topic == t)
            print(f"   {t}: {by_topic.get(t, 0)}" + (f" ({', '.join(f'{k}={v}' for k, v in sorted(sub.items()))})" if sub else ""))
        print()
    print("Tầng 2 (tham khảo):", dict(collections.Counter(f.code for f in tier2 if f.scope == "choice")), "trên thẻ lựa chọn")


if __name__ == "__main__":
    main()
