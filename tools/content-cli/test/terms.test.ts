// SK-128: `content-cli terms` (K14 by learning order): words, analysis, order of the group, CLI.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { analyzeLesson, isProperPhrase, SeenText } from "../src/terms/analyze.ts";
import { boldPhrases, plainText, termMentions, textItems } from "../src/terms/collect.ts";
import { groupLessons, learningRank } from "../src/terms/group.ts";
import { knownTerms, listsWithKnownTerms, readGroups } from "../src/terms/lexicon.ts";
import { analyzeGroup, renderTerms } from "../src/terms/report.ts";
import { loadWordLists, phraseKeys, stem } from "../src/terms/words.ts";
import { CLI_ROOT } from "./helpers.ts";

const lists = loadWordLists();

/** A small Scientist-style lesson: bold terms in the passage, a vocabulary list, a Chơi card. */
function lessonMd(opts: { read: string[]; vocab?: string[]; cards?: string[]; quiz?: string[]; quizFeedback?: string[]; notes?: string[] }): string {
  const lines = ["---", "id: x", "---", "", "## Tiêu đề", "en: A lesson", "vi: Bài", "", "## Đọc", ...(opts.notes ?? []).map((note) => `> ${note}`), "", "### read", "type: read_passage"];
  opts.read.forEach((text, i) => lines.push("", `#### paragraph p${i + 1}`, `text.en: ${text}`, `text.vi: Chữ ${i + 1}`));
  if (opts.cards) {
    lines.push("", "## Chơi", "", "### arrange", "type: arrange_board");
    opts.cards.forEach((label, i) => lines.push("", `#### card c${i + 1}`, `label.en: ${label}`, `label.vi: Thẻ ${i + 1}`));
  }
  if (opts.quiz) {
    lines.push("", "## Quiz");
    opts.quiz.forEach((prompt, i) => {
      lines.push("", `### q${i + 1}`, `prompt.en: ${prompt}`, `prompt.vi: Câu ${i + 1}`);
      if (opts.quizFeedback?.[i]) lines.push(`feedback.en: ${opts.quizFeedback[i]}`, `feedback.vi: Đúng ${i + 1}`);
    });
  }
  lines.push("", "## Từ vựng");
  for (const term of opts.vocab ?? []) lines.push("", `### ${term.replace(/\s+/g, "_")}`, "tier: core", `term.en: ${term}`, "term.vi: từ");
  return `${lines.join("\n")}\n`;
}
const parse = (text: string, name = "01-a.md") => parseMarkdown("lesson", `/x/${name}`, `content/scientist/t/${name}`, text);

describe("words: gộp cùng gốc", () => {
  test("supernova và supernovas, star và stars cùng một khoá; cụm giữ thứ tự", () => {
    assert.equal(stem("supernovas"), stem("supernova"));
    assert.equal(stem("Stars"), stem("star"));
    assert.deepEqual(phraseKeys("Red giants"), phraseKeys("red giant"));
    assert.deepEqual(phraseKeys("star's light"), phraseKeys("star light"));
  });
  test("danh sách từ thường có nguồn và giấy phép ở đầu file, và không chứa tên khái niệm", () => {
    for (const word of ["nebula", "fusion", "supernova", "hydrogen", "core", "gravity", "volcano", "energy"]) assert.equal(lists.common.has(stem(word)), false, word);
    for (const word of ["the", "star", "stars", "happen", "water"]) assert.ok(lists.common.has(stem(word)), word);
    assert.ok(lists.nonConcept.has(stem("fuel")) && lists.nonConcept.has(stem("squeeze")) && lists.nonConcept.has(stem("swell")));
  });
});

describe("collect: chữ bé đọc, từ in đậm, từ vựng, nhãn", () => {
  const doc = parse(lessonMd({ read: ["Stars form inside a **nebula**{nebula}, a giant cloud.", "Plain text."], vocab: ["nebula"], cards: ["Nebula", "Red giant", "A star shines by fusion"], notes: ["Từ in đậm: **ghi chú**"] }));
  test("không đọc dòng > và chữ VI", () => {
    const text = textItems(doc).map((item) => item.text).join(" | ");
    assert.ok(!text.includes("ghi chú") && !text.includes("Chữ 1"));
    assert.ok(text.includes("Stars form inside a nebula, a giant cloud."));
  });
  test("in đậm bỏ {key}; nhãn dài hơn hai từ là thẻ câu, không phải thuật ngữ", () => {
    assert.deepEqual(boldPhrases("a **red giant**{red_giant} and **fusion**"), ["red giant", "fusion"]);
    assert.equal(plainText("a **red giant**{red_giant}"), "a red giant");
    const mentions = termMentions(doc).map((mention) => `${mention.source}:${mention.phrase}`);
    assert.deepEqual(mentions.sort(), ["bold:nebula", "label:Nebula", "label:Red giant", "vocab:nebula"].sort());
  });
});

describe("analyze: thuật ngữ ứng viên", () => {
  test("in đậm + từ vựng + nhãn, kèm dòng lần đầu và nguồn; từ thường và tên riêng không tính", () => {
    const doc = parse(
      lessonMd({
        read: ["The Sun is a star. Stars form inside a **nebula**, a giant cloud.", "A star runs out of **fuel**. Then it swells into a **red giant**. We see Betelgeuse in Orion."],
        vocab: ["nebula", "red giant", "fuel"],
        cards: ["Red giant"],
      }),
    );
    const result = analyzeLesson(doc, new SeenText(), lists);
    assert.deepEqual(result.candidates.map((c) => c.term), ["nebula", "red giant"]);
    assert.ok(result.candidates[0]!.sources.includes("bold") && result.candidates[0]!.sources.includes("vocab"));
    assert.ok(result.candidates[1]!.sources.includes("label"));
    assert.ok(result.candidates[0]!.line > 0);
    assert.ok(result.ignored.includes("fuel"), "fuel là từ thường, không phải tên khái niệm");
    assert.ok(result.strange.some((w) => w.word === "fuel"), "nhưng vẫn hiện ở từ lạ khác để người rà soi");
    assert.ok(!result.strange.some((w) => w.word === "betelgeuse"), "tên riêng giữa câu không phải từ lạ");
    assert.ok(result.strange.some((w) => w.word === "swells"));
  });
  test("dòng nhiều từ ở non-concept-words-en.txt miễn đúng nhãn đó; từ lẻ trong dòng vẫn tính khi đứng riêng (SK-134)", () => {
    assert.ok(lists.nonConceptPhrases?.has(phraseKeys("space rock").join(" ")), "dòng 'space rock' thành mục cụm");
    assert.ok(!lists.nonConcept.has(stem("space")) && !lists.nonConcept.has(stem("rock")), "space và rock không vào danh sách từ lẻ");
    const phraseOnly = analyzeLesson(parse(lessonMd({ read: ["A **space rock** hit Earth."], vocab: ["space rock"] })), new SeenText(), lists);
    assert.deepEqual(phraseOnly.candidates.map((c) => c.term), [], "đúng nhãn 'space rock' được miễn");
    assert.ok(phraseOnly.ignored.includes("space rock"));
    const alone = analyzeLesson(parse(lessonMd({ read: ["The **space** is big. A **rock** is hard."], vocab: ["space", "rock"] })), new SeenText(), lists);
    assert.deepEqual(alone.candidates.map((c) => c.term).sort(), ["rock", "space"], "'space' và 'rock' đứng riêng vẫn là thuật ngữ");
    const longer = analyzeLesson(parse(lessonMd({ read: ["A **giant space rock** hit Earth."], vocab: ["giant space rock"] })), new SeenText(), lists);
    assert.deepEqual(longer.candidates.map((c) => c.term), ["giant space rock"], "nhãn dài hơn không khớp đúng dòng thì không được miễn");
  });
  test("số nhiều và từ cùng gốc tính một; 'clusters' cạnh 'galaxy cluster' tính một", () => {
    const doc = parse(lessonMd({ read: ["Many **supernovas** exist. One **supernova** is bright. A **galaxy cluster** holds many galaxies. Each of the **clusters** is huge."], vocab: ["supernova", "galaxy cluster"] }));
    const result = analyzeLesson(doc, new SeenText(), lists);
    assert.deepEqual(result.candidates.map((c) => c.keys.join(" ")).sort(), ["galaxy cluster", "supernova"]);
  });
  test("tên riêng viết hoa giữa câu mà không bao giờ viết thường thì không tính; chỉ đứng đầu câu thì vẫn tính", () => {
    const doc = parse(lessonMd({ read: ["We live in Asia. Asia is big.", "Rocks have **mantle** below. Mantle is hot."], vocab: ["Asia", "mantle"] }));
    const result = analyzeLesson(doc, new SeenText(), lists);
    assert.deepEqual(result.proper, ["Asia"]);
    assert.deepEqual(result.candidates.map((c) => c.term), ["mantle"]);
    assert.equal(isProperPhrase(["asia"], textItems(doc)), true);
  });
  test("từ có cả 5 phần của rubric bài sao: 4 từ in đậm/từ vựng + từ chỉ ở Quiz hiện ở từ lạ khác", () => {
    const doc = parse(lessonMd({ read: ["A star shines by **fusion**."], vocab: ["fusion"], quiz: ["What is hydrogen in the core?"] }));
    const result = analyzeLesson(doc, new SeenText(), lists);
    assert.deepEqual(result.candidates.map((c) => c.term), ["fusion"]);
    assert.deepEqual(result.strange.map((w) => w.word).sort(), ["core", "hydrogen"]);
  });
});

describe("analyze: cụm nhiều từ mà từ nào cũng đã gặp (SK-145)", () => {
  const group = (second: Parameters<typeof lessonMd>[0]) => {
    const one = { group: "discoverer", topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: 1, file: "/x/01-a.md", doc: parse(lessonMd({ read: ["An **earthquake** shakes the ground. Rock moves in a **fault**. Waves of shaking spread."], vocab: ["earthquake", "fault"] }), "01-a.md") };
    const two = { group: "discoverer", topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: 2, file: "/x/02-b.md", doc: parse(lessonMd(second), "02-b.md") };
    return analyzeGroup([one, two], lists)[1]!.terms;
  };
  test("bỏ qua 'earthquake waves' (earthquake đã gặp, waves là từ thường), liệt kê ở compoundSeen", () => {
    const terms = group({ read: ["Earthquake waves travel far."], cards: ["Earthquake waves"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), []);
    assert.deepEqual(terms.compoundSeen.map((c) => c.term), ["earthquake waves"]);
  });
  test("vẫn tính cụm là khối từ vựng hoặc in đậm dù từng từ quen", () => {
    const vocab = group({ read: ["Earthquake waves travel far."], vocab: ["earthquake waves"] });
    assert.deepEqual(vocab.candidates.map((c) => c.term), ["earthquake waves"]);
    assert.deepEqual(vocab.compoundSeen, []);
    const bold = group({ read: ["**Earthquake waves** travel far."] });
    assert.deepEqual(bold.candidates.map((c) => c.term), ["earthquake waves"]);
  });
  test("vẫn tính cụm có một từ chưa gặp", () => {
    const terms = group({ read: ["Seismic waves travel far."], cards: ["Seismic waves"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["seismic waves"]);
    assert.deepEqual(terms.compoundSeen, []);
  });
  test("từ lẻ không bị ảnh hưởng: một từ chưa gặp vẫn tính", () => {
    const terms = group({ read: ["A **tsunami** is a big wave."] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["tsunami"]);
  });
});

describe("analyze: nhãn có dấu phẩy, từ lẻ cạnh cụm, 'đã gặp' của luật cụm (SK-149)", () => {
  // Không phụ thuộc mục cụm trong data/non-concept-words-en.txt (vd 'shooting star'): dùng danh sách không có cụm nào.
  const isolated = { ...lists, nonConceptPhrases: new Set<string>() };
  const one = (opts: Parameters<typeof lessonMd>[0]) => analyzeLesson(parse(lessonMd(opts)), new SeenText(), isolated);
  const second = (first: Parameters<typeof lessonMd>[0], next: Parameters<typeof lessonMd>[0]) => {
    const row = (order: number, o: Parameters<typeof lessonMd>[0]) => ({ group: "discoverer", topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: order, file: `/x/0${order}-a.md`, doc: parse(lessonMd(o), `0${order}-a.md`) });
    return analyzeGroup([row(1, first), row(2, next)], lists)[1]!.terms;
  };

  test("nhãn 'Sunrise, sunset' ra hai ứng viên, không ứng viên nào có dấu phẩy", () => {
    const terms = one({ read: ["The day starts."], cards: ["Sunrise, sunset"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["sunrise", "sunset"]);
    assert.ok(termMentions(parse(lessonMd({ read: ["x"], cards: ["Sunrise, sunset"] }))).every((m) => !m.phrase.includes(",")));
  });
  test("một từ không đếm hai lần: nhãn có dấu phẩy cộng khối từ vựng cùng từ", () => {
    const terms = one({ read: ["The day starts."], cards: ["Sunrise, sunset"], vocab: ["sunrise"] });
    assert.deepEqual(terms.candidates.map((c) => c.term).sort(), ["sunrise", "sunset"]);
  });
  test("nhãn dài hơn hai từ vẫn là thẻ câu, không tách", () => {
    assert.deepEqual(termMentions(parse(lessonMd({ read: ["x"], cards: ["Sunrise, sunset, noon"] }))).filter((m) => m.source === "label"), []);
  });

  test("'Shooting star' không sinh 'shooting' riêng: đếm một lần, dưới tên cả nhãn", () => {
    const terms = one({ read: ["Rocks glow."], cards: ["Shooting star"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["shooting star"]);
  });
  test("'shooting' in đậm hoặc là nhãn một từ ở chỗ khác vẫn đếm riêng", () => {
    const bold = one({ read: ["A **shooting** light."], cards: ["Shooting star"] });
    assert.deepEqual(bold.candidates.map((c) => c.term), ["shooting"]);
    const alone = one({ read: ["Rocks glow."], cards: ["Shooting star", "Shooting"] });
    assert.deepEqual(alone.candidates.map((c) => c.term), ["shooting"]);
  });
  test("nhãn cùng cụm in đậm thì gộp một ứng viên, không đếm cả 'shooting' lẫn 'shooting star'", () => {
    const terms = one({ read: ["A **shooting star** glows."], cards: ["Shooting star"], vocab: ["shooting star"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["shooting star"]);
    assert.deepEqual([...terms.candidates[0]!.sources].sort(), ["bold", "label", "vocab"]);
  });
  test("tên cả nhãn là khoá: ghi 'shooting star' vào non-concept-words thì bỏ qua", () => {
    const withPhrase = { ...lists, nonConceptPhrases: new Set(["shoot star"]) };
    const terms = analyzeLesson(parse(lessonMd({ read: ["Rocks glow."], cards: ["Shooting star"] })), new SeenText(), withPhrase);
    assert.deepEqual(terms.candidates, []);
    assert.deepEqual(terms.ignored, ["Shooting star"]);
  });
  test("nhãn 'More continents' vẫn rút gọn còn 'continents' (từ thường đứng đầu)", () => {
    const terms = one({ read: ["Land is big."], cards: ["More continents"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["continents"]);
  });

  const first = { read: ["An earthquake makes a hum."], quiz: ["What shakes?"], quizFeedback: ["A seismic wave."] };
  test("cụm có một từ chỉ gặp ở feedback bài trước vẫn tính", () => {
    const terms = second(first, { read: ["Ground moves."], cards: ["Seismic hum"] });
    assert.deepEqual(terms.candidates.map((c) => c.term), ["seismic hum"]);
    assert.deepEqual(terms.compoundSeen, []);
  });
  test("cụm có mọi từ gặp ở phần Đọc bài trước vẫn bỏ", () => {
    const terms = second(first, { read: ["Ground moves."], cards: ["Earthquake hum"] });
    assert.deepEqual(terms.candidates, []);
    assert.deepEqual(terms.compoundSeen.map((c) => c.term), ["earthquake hum"]);
  });
  test("từ in đậm ở bài trước (ngoài phần Đọc) cũng là đã dạy", () => {
    const terms = second({ read: ["A hum is a sound."], quiz: ["What is a **seismic** wave?"] }, { read: ["Ground moves."], cards: ["Seismic hum"] });
    assert.deepEqual(terms.compoundSeen.map((c) => c.term), ["seismic hum"]);
  });
  test("luật từ lẻ không đổi: từ chỉ gặp ở feedback vẫn là 'đã gặp'", () => {
    const terms = second(first, { read: ["Ground moves."], cards: ["Seismic"] });
    assert.deepEqual(terms.candidates, []);
    assert.deepEqual(terms.alreadySeen.map((c) => c.term), ["seismic"]);
  });
});

describe("analyze: thuật ngữ dùng không in đậm (SK-150 a)", () => {
  const row = (order: number, o: Parameters<typeof lessonMd>[0], topicSlug = "t", group = "scientist") => ({ group, topicSlug, topicOrder: 1, topicRank: 1, lessonOrder: order, file: `/x/0${order}-a.md`, doc: parse(lessonMd(o), `0${order}-a.md`) });
  /** `known` = bold + Từ vựng terms of the lessons themselves (same topic scope). */
  const run = (...lessons: ReturnType<typeof row>[]) => {
    const withKnown = { ...lists, known: knownTerms(lessons, lists) };
    return analyzeGroup(lessons, withKnown).map((report) => report.terms);
  };
  test("từ vựng ở bài sau, bài này dùng không in đậm và chưa gặp: tính, nguồn plain; bài sau thành đã gặp", () => {
    const [one, two] = run(row(1, { read: ["Hot lava runs down. A **crust** forms."], vocab: ["crust"] }), row(2, { read: ["**Lava** is melted rock."], vocab: ["lava"] }));
    assert.deepEqual(one!.candidates.map((c) => [c.term, c.sources.join("+")]).sort(), [["crust", "bold+vocab"], ["lava", "plain"]]);
    assert.deepEqual(two!.candidates, []);
    assert.deepEqual(two!.alreadySeen.map((c) => c.term), ["lava"]);
  });
  test("dòng đầu của lần dùng không in đậm là dòng báo cáo; số nhiều và hoa thường cùng một từ", () => {
    const [one] = run(row(1, { read: ["Hot lavas run down."], quiz: ["Is Lava hot?"] }), row(2, { read: ["**Lava** is melted rock."], vocab: ["lava"] }));
    assert.equal(one!.candidates.length, 1);
    assert.equal(one!.candidates[0]!.term, "lavas");
    assert.ok(one!.candidates[0]!.line < one!.items.find((item) => item.text.startsWith("Is Lava"))!.line);
  });
  test("từ thường (common) in đậm ở bài khác thì dùng không in đậm không tính", () => {
    const [one] = run(row(1, { read: ["The water is cold."] }), row(2, { read: ["The **water** moves."], vocab: ["water"] }));
    assert.deepEqual(one!.candidates, []);
  });
  test("từ đã gặp ở bài trước không tính lại", () => {
    const [, two] = run(row(1, { read: ["Lava is hot."] }), row(2, { read: ["Lava runs far."] }), row(3, { read: ["**Lava** cools."], vocab: ["lava"] }));
    assert.deepEqual(two!.candidates, []);
    assert.deepEqual(two!.alreadySeen.map((c) => c.term), ["lava"]);
  });
  test("vừa in đậm vừa không in đậm trong bài: đếm một lần, nguồn bold", () => {
    const [one] = run(row(1, { read: ["Lava is hot. A **lava** flow is slow."], vocab: ["lava"] }));
    assert.deepEqual(one!.candidates.map((c) => [c.term, c.sources.join("+")]), [["lava", "bold+vocab"]]);
  });
  test("từ nằm trong cụm đã in đậm của bài không bị đếm lại (giant trong red giant)", () => {
    const [one] = run(row(1, { read: ["A **red giant** is big. Giant stars swell."], vocab: ["red giant", "giant"] }));
    assert.deepEqual(one!.candidates.map((c) => c.term), ["red giant"]);
  });
  test("cụm dài nhất thắng: 'rain shadow' không tách thành 'rain'", () => {
    const [one] = run(row(1, { read: ["A rain shadow is dry."] }), row(2, { read: ["A **rain shadow** is dry."], vocab: ["rain shadow", "rain"] }));
    assert.deepEqual(one!.candidates.map((c) => c.term), ["rain shadow"]);
  });
  test("không có tập known (mặc định, hoặc --unbold off): không tìm từ không in đậm", () => {
    const lessons = [row(1, { read: ["Hot lava runs down."] }), row(2, { read: ["**Lava** is melted rock."], vocab: ["lava"] })];
    assert.deepEqual(analyzeGroup(lessons, lists)[0]!.terms.candidates, []);
  });
  test("câu ở dòng > và alt không tính (không phải chữ bé đọc)", () => {
    const [one] = run(row(1, { read: ["Nothing here."], notes: ["Lava ở ghi chú"] }), row(2, { read: ["**Lava** is melted rock."], vocab: ["lava"] }));
    assert.deepEqual(one!.candidates, []);
  });
  test("tên riêng viết hoa giữa câu vẫn không tính", () => {
    const [one] = run(row(1, { read: ["We saw Asia. Asia is big."] }), row(2, { read: ["**Asia** is big."], vocab: ["Asia"] }));
    assert.deepEqual(one!.candidates, []);
    assert.deepEqual(one!.proper, ["Asia"]);
  });
  test("báo cáo chữ ghi nguồn 'không in đậm'", () => {
    const lessons = [row(1, { read: ["Hot lava runs down."] }), row(2, { read: ["**Lava** is melted rock."], vocab: ["lava"] })];
    const reports = analyzeGroup(lessons, { ...lists, known: knownTerms(lessons, lists) });
    const text = renderTerms({ reports, display: (file) => file, unknownLimit: 5 });
    assert.match(text, /lava \([^)]*; không in đậm\)/);
  });
});

describe("lexicon: phạm vi của thuật ngữ không in đậm (SK-150 a)", () => {
  test("topic (mặc định) chỉ lấy từ cùng chủ đề; group lấy cả nhóm; all lấy cả kho; off không lấy gì", () => {
    const root = mkdtempSync(path.join(tmpdir(), "terms-lexicon-"));
    try {
      const topic = (group: string, slug: string, order: number, body: string) => {
        const dir = path.join(root, group, slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "_topic.md"), `---\nslug: ${slug}\nage_group: ${group}\norder: ${order}\narchived: false\n---\n`);
        writeFileSync(path.join(dir, "01-a.md"), body);
      };
      topic("scientist", "ta", 1, lessonMd({ read: ["Hot lava runs. Tiny plankton float."] }));
      topic("scientist", "tb", 2, lessonMd({ read: ["**Lava** is rock."], vocab: ["lava"] }));
      topic("discoverer", "td", 1, lessonMd({ read: ["**Plankton** drift."], vocab: ["plankton"] }));
      const display = (file: string) => file;
      const keysOf = (scope: "off" | "topic" | "group" | "all") => {
        const lists = listsWithKnownTerms(readGroups(root, display), scope);
        return { sci: lists.knownBy?.("scientist", "ta") ?? lists.known, own: lists.knownBy?.("scientist", "tb") };
      };
      assert.equal(keysOf("off").sci, undefined);
      assert.deepEqual([...keysOf("topic").sci!], []);
      assert.deepEqual([...keysOf("topic").own!], ["lava"]);
      assert.deepEqual([...keysOf("group").sci!], ["lava"]);
      assert.deepEqual([...keysOf("all").sci!].sort(), ["lava", "plankton"]);
      // Same result through the group analysis: the lesson of topic ta counts "lava" only when the scope reaches topic tb.
      const lessons = groupLessons(root, "scientist", display);
      const count = (scope: "topic" | "group") => analyzeGroup(lessons, listsWithKnownTerms(readGroups(root, display), scope))[0]!.terms.candidates.map((c) => c.term);
      assert.deepEqual(count("topic"), []);
      assert.deepEqual(count("group"), ["lava"]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("words: gốc từ khác hậu tố (SK-150 b)", () => {
  const key = (word: string) => phraseKeys(word, lists.sameRoot)[0];
  test("migrate và migration, drift và drifters, pollinate và pollinator cùng một khoá; số nhiều vẫn theo luật cũ", () => {
    assert.equal(key("migration"), key("migrate"));
    assert.equal(key("migrations"), key("migrate"));
    assert.equal(key("drifters"), key("drift"));
    assert.equal(key("pollinators"), key("pollination"));
    assert.equal(key("pollination"), key("pollinate"));
  });
  test("ca âm: những cặp trông giống mà khác nghĩa không bị gộp", () => {
    const pairs = [["plant", "planet"], ["cell", "cellar"], ["layer", "lay"], ["flower", "flow"], ["mother", "moth"], ["corner", "corn"], ["tuber", "tub"], ["shower", "show"], ["ruler", "rule"], ["station", "state"], ["sweater", "sweat"], ["pitcher", "pitch"], ["observatory", "observe"], ["meteor", "meteorite"], ["water", "wat"]];
    for (const [a, b] of pairs) assert.notEqual(key(a!), key(b!), `${a} / ${b}`);
  });
  test("file same-root-en.txt: mỗi dòng ít nhất hai từ, không từ nào ở hai dòng, từ gốc không là từ khác của dòng khác", () => {
    const text = readFileSync(path.join(CLI_ROOT, "data", "same-root-en.txt"), "utf8");
    const seen = new Map<string, string>();
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      if (line === "" || line.startsWith("#")) continue;
      const words = line.split(/\s+/);
      assert.ok(words.length >= 2, line);
      for (const word of words) {
        const own = stem(word);
        assert.equal(seen.get(own), undefined, `${word} ở hai dòng`);
        seen.set(own, line);
      }
    }
  });
  test("cặp gộp: migrate (từ vựng) và nhãn Migration cùng bài là một thuật ngữ; từ đã gặp ở dạng khác không tính lại", () => {
    const one = analyzeLesson(parse(lessonMd({ read: ["Whales **migrate** far."], vocab: ["migrate"], cards: ["Migration"] })), new SeenText(lists.sameRoot), lists);
    assert.deepEqual(one.candidates.map((c) => c.term), ["migrate"]);
    const seen = new SeenText(lists.sameRoot);
    seen.add(analyzeLesson(parse(lessonMd({ read: ["The migration is long."] })), seen, lists).items);
    const later = analyzeLesson(parse(lessonMd({ read: ["Whales **migrate**."], vocab: ["migrate"] })), seen, lists);
    assert.deepEqual(later.candidates, []);
    assert.deepEqual(later.alreadySeen.map((c) => c.term), ["migrate"]);
  });
  test("drifters là dạng của drift (từ thường): nhãn 'Drifters' không thành thuật ngữ mới", () => {
    const result = analyzeLesson(parse(lessonMd({ read: ["Tiny things drift."], cards: ["Drifters"] })), new SeenText(lists.sameRoot), lists);
    assert.deepEqual(result.candidates, []);
  });
  test("ca âm trong bài: 'layer' in đậm vẫn tính dù 'lay' là từ thường; 'plant' và 'planet' là hai từ", () => {
    const result = analyzeLesson(parse(lessonMd({ read: ["Hens lay eggs. A **layer** of rock. The **planet** and a **plant**."], vocab: ["layer"] })), new SeenText(lists.sameRoot), lists);
    assert.ok(result.candidates.some((c) => c.term === "layer"));
    assert.ok(result.candidates.some((c) => c.term === "planet") || lists.common.has(stem("planet")));
  });
});

describe("data: tail và từ thường thiếu (SK-150 c)", () => {
  test("tail là từ thường: nhãn 'Tail kitten' chỉ còn 'kitten', 'Tail' một mình bị bỏ", () => {
    assert.ok(lists.common.has(stem("tail")));
    const result = analyzeLesson(parse(lessonMd({ read: ["A kitten has a tail."], cards: ["Tail kitten", "Tail"] })), new SeenText(lists.sameRoot), lists);
    assert.ok(!result.candidates.some((c) => c.keys.includes(stem("tail"))));
    assert.ok(result.ignored.includes("Tail"));
  });
  test("không thêm từ khái niệm: wing, fur, beak, feather, claw vẫn là ứng viên khi in đậm", () => {
    for (const word of ["wing", "fur", "beak", "feather", "claw", "gill", "fin"]) assert.equal(lists.common.has(stem(word)), false, word);
  });
});

describe("thứ tự học: bài sau không tính lại từ ở bài trước", () => {
  const lesson1 = (name: string) => ({ group: "scientist", topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: 1, file: `/x/${name}`, doc: parse(lessonMd({ read: ["A **nebula** is a cloud. A **comet** has a tail."], vocab: ["nebula", "comet"] }), name) });
  const lesson2 = { group: "scientist", topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: 2, file: "/x/02-b.md", doc: parse(lessonMd({ read: ["A **nebula** makes stars. A **quasar** is far."], vocab: ["nebula", "quasar"] }), "02-b.md") };
  test("hai bài giả: nebula ở bài 1 không tính ở bài 2, quasar tính; nebula hiện ở 'đã gặp'", () => {
    const [one, two] = analyzeGroup([lesson1("01-a.md"), lesson2], lists);
    assert.deepEqual(one!.terms.candidates.map((c) => c.term), ["nebula", "comet"]);
    assert.deepEqual(two!.terms.candidates.map((c) => c.term), ["quasar"]);
    assert.deepEqual(two!.terms.alreadySeen.map((c) => c.term), ["nebula"]);
  });
  test("bài ở nhóm khác vẫn tính (mặc định); có --below thì tính là đã học", () => {
    const lower = { ...lesson1("01-a.md"), group: "discoverer" };
    const [alone] = analyzeGroup([lesson2], lists, []);
    const [withBelow] = analyzeGroup([lesson2], lists, [lower]);
    assert.deepEqual(alone!.terms.candidates.map((c) => c.term), ["nebula", "quasar"]);
    assert.deepEqual(withBelow!.terms.candidates.map((c) => c.term), ["quasar"]);
  });
  test("từ chỉ gặp thường ở bài trước (không in đậm) cũng là đã học", () => {
    const plain = { ...lesson1("01-a.md"), doc: parse(lessonMd({ read: ["The nebula is big."] }), "01-a.md") };
    const [, two] = analyzeGroup([plain, lesson2], lists);
    assert.deepEqual(two!.terms.candidates.map((c) => c.term), ["quasar"]);
  });
});

describe("group: thứ tự chủ đề và bài", () => {
  test("Scientist đọc theo order 1…9 (order là vị trí học, SK-153); bài và chủ đề lưu kho bỏ qua; Discoverer theo order", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((order) => learningRank("scientist", order)), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.deepEqual([1, 2, 3].map((order) => learningRank("discoverer", order)), [1 + 0, 2 + 0, 3 + 0]);
    const root = mkdtempSync(path.join(tmpdir(), "terms-group-"));
    try {
      const topic = (group: string, slug: string, order: number, archived = false) => {
        const dir = path.join(root, group, slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "_topic.md"), `---\nslug: ${slug}\nage_group: ${group}\norder: ${order}\narchived: ${archived}\n---\n`);
        for (const n of ["02", "01"]) writeFileSync(path.join(dir, `${n}-x.md`), `---\norder: ${Number(n)}\narchived: ${n === "02" && slug === "t6" ? "true" : "false"}\n---\n`);
      };
      for (const order of [9, 5, 7, 1, 2, 3, 4, 6, 8]) topic("scientist", `t${order}`, order);
      topic("scientist", "old", 3, true);
      topic("discoverer", "d1", 1);
      const slugs = groupLessons(root, "scientist", (file) => file).map((lesson) => `${lesson.topicSlug}/${lesson.lessonOrder}`);
      assert.deepEqual(slugs.filter((slug) => slug.endsWith("/1")).map((slug) => slug.split("/")[0]), ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9"]);
      assert.ok(!slugs.some((slug) => slug.startsWith("old/")), "chủ đề lưu kho");
      assert.ok(!slugs.includes("t6/2"), "bài lưu kho");
      assert.deepEqual(slugs.slice(0, 2), ["t1/1", "t1/2"], "trong chủ đề theo số bài");
      assert.ok(groupLessons(root, "discoverer", (file) => file).every((lesson) => lesson.group === "discoverer"));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("group: từ ở chủ đề order 6 đã học khi tới order 7, không ngược lại (SK-153)", () => {
  test("Scientist: bacteria dạy ở order 6 (Đa dạng) là đã gặp ở order 7 (Lịch sử); order 7 không làm order 6 mất từ", () => {
    const root = mkdtempSync(path.join(tmpdir(), "terms-order-"));
    try {
      const make = (slug: string, order: number, word: string) => {
        const dir = path.join(root, "scientist", slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, "_topic.md"), `---\nslug: ${slug}\nage_group: scientist\norder: ${order}\narchived: false\n---\n`);
        writeFileSync(path.join(dir, "01-a.md"), lessonMd({ read: [`A **${word}** is tiny. A **bacteria** lives here.`], vocab: [word, "bacteria"] }));
      };
      make("six", 6, "microbe");
      make("seven", 7, "fossil");
      const rows = analyzeGroup(groupLessons(root, "scientist", (file) => file), lists);
      assert.deepEqual(rows.map((row) => path.basename(path.dirname(row.lesson.file))), ["six", "seven"]);
      assert.ok(rows[0]!.terms.candidates.some((c) => c.term === "bacteria"));
      assert.ok(!rows[1]!.terms.candidates.some((c) => c.term === "bacteria"));
      assert.ok(rows[1]!.terms.alreadySeen.some((c) => c.term === "bacteria"));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("CLI terms", () => {
  test("--json cho một chủ đề: K14 và thuật ngữ; không ghi file; thiếu đường dẫn exit 1", () => {
    const root = mkdtempSync(path.join(tmpdir(), "terms-cli-"));
    try {
      const dir = path.join(root, "scientist", "t1");
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, "_topic.md"), "---\nslug: t1\nage_group: scientist\norder: 1\narchived: false\n---\n");
      writeFileSync(path.join(dir, "01-a.md"), lessonMd({ read: ["A **nebula** is a cloud."], vocab: ["nebula"] }));
      const run = (...args: string[]) => spawnSync("node", ["src/cli.ts", "terms", ...args], { cwd: CLI_ROOT, encoding: "utf8" });
      const done = run(dir, "--content-root", root, "--json");
      assert.equal(done.status, 0, done.stderr);
      const rows = JSON.parse(done.stdout);
      assert.equal(rows.length, 1);
      assert.equal(rows[0].k14, 1);
      assert.equal(rows[0].ceiling, 4);
      assert.equal(rows[0].terms[0].term, "nebula");
      assert.equal(run(path.join(root, "missing")).status, 1);
      assert.equal(run("--group", "nope").status, 2);
      assert.equal(run("--unbold", "nope").status, 2);
      for (const scope of ["off", "topic", "group", "all"]) assert.equal(JSON.parse(run(dir, "--content-root", root, "--unbold", scope, "--json").stdout)[0].k14, 1, scope);
      assert.match(run("--help").stdout, /K14 máy|thuật ngữ mới/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("SK-161: tên thấy được của Explorer (data/explorer-picture-names-en.txt)", () => {
  const row = (group: string, o: Parameters<typeof lessonMd>[0], order = 1) => ({ group, topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: order, file: `/x/0${order}-a.md`, doc: parse(lessonMd(o), `0${order}-a.md`) });
  const names = { read: ["A **dolphin** has smooth skin. A **kitten** has soft **fur**. A **mammal** feeds milk."], vocab: ["dolphin", "kitten", "fur", "mammal"], cards: ["Sea sponge", "Tadpoles"] };
  test("danh sách có nguồn ở đầu file và đủ tên pm duyệt; không có tên nhóm, quá trình, bộ phận không thấy", () => {
    const text = readFileSync(path.join(CLI_ROOT, "data", "explorer-picture-names-en.txt"), "utf8");
    assert.match(text, /Source and licence/);
    for (const word of ["dolphin", "sea sponge", "sensitive plant", "fur", "feathers", "roots", "bark", "mudskipper"]) assert.ok(lists.explorerPictureNames!.has(phraseKeys(word, lists.sameRoot).join(" ")), word);
    for (const word of ["mammal", "reptile", "amphibian", "insect", "arthropod", "mollusc", "pets", "gills", "backbone", "brain", "habitat", "graze", "hunt", "food chain", "arrow", "role"]) assert.equal(lists.explorerPictureNames!.has(phraseKeys(word, lists.sameRoot).join(" ")), false, word);
  });
  test("SK-162 (D0.1): tên con vật, vật và bộ phận ngoài của lô E2 có trong danh sách; nơi sống, mùa, thời tiết, bộ phận trong thì không", () => {
    const lists = loadWordLists();
    const has = (word: string) => lists.explorerPictureNames!.has(phraseKeys(word, lists.sameRoot).join(" "));
    for (const word of ["polar bear", "seal", "arctic fox", "walrus", "emperor penguin", "whale", "gibbon", "hornbill", "sloth", "fiddler crab", "crane", "camel", "fennec fox", "giraffe", "cicada", "hump", "raincoat", "scarf", "coat", "t-shirt", "puddle", "torch"]) assert.ok(has(word), word);
    for (const word of ["rainforest", "savanna", "swamp", "desert", "oasis", "ocean", "ice", "weather", "season", "spring", "summer", "autumn", "winter", "herd", "huddle", "sense", "heart", "lungs", "stomach", "brain"]) assert.equal(has(word), false, word);
  });
  test("SK-162 (A1, góp ý tester D0): 17 từ bổ sung ở picture-names; ice và sáu từ phiên chính ở explorer-common; không từ nào vào danh sách chung", () => {
    const lists = loadWordLists();
    const key = (word: string) => phraseKeys(word, lists.sameRoot).join(" ");
    for (const word of ["reindeer", "snowy owl", "wildebeest", "lion", "elephant", "macaw", "poison dart frog", "egret", "climbing perch", "lotus", "clownfish", "sea turtle", "lizard", "date palm", "tusk", "flipper", "claw"]) assert.ok(lists.explorerPictureNames!.has(key(word)), `picture-names: ${word}`);
    for (const word of ["ice", "sour", "salty", "bitter", "prickly", "clothes", "tummy"]) {
      assert.ok(lists.explorerCommon!.has(key(word)), `explorer-common: ${word}`);
      assert.equal(lists.common.has(key(word)), false, `không ở danh sách chung: ${word}`);
    }
  });
  test("SK-163 (D0): 12 từ bổ sung ở picture-names; năm từ ở explorer-common; không từ nào vào danh sách chung", () => {
    const lists = loadWordLists();
    const key = (word: string) => phraseKeys(word, lists.sameRoot).join(" ");
    for (const word of ["piglet", "shoot", "mung bean", "sprouting bean", "petal", "newborn puppy", "duckling", "chrysalis", "seedling", "stalactite", "fansipan", "bean pod", "streetlight"]) assert.ok(lists.explorerPictureNames!.has(key(word)), `picture-names: ${word}`);
    for (const word of ["noon", "sunset", "sunrise", "countryside", "steep"]) {
      assert.ok(lists.explorerCommon!.has(key(word)), `explorer-common: ${word}`);
      assert.equal(lists.common.has(key(word)), false, `không ở danh sách chung: ${word}`);
    }
    assert.equal(lists.explorerPictureNames!.has(key("streetlights on")), false);
  });
  test("Explorer: tên thấy được không tính, in riêng ở pictureNames (cả cụm và số nhiều); tên nhóm vẫn tính", () => {
    const terms = analyzeGroup([row("explorer", names)], lists)[0]!.terms;
    assert.deepEqual(terms.candidates.map((c) => c.term), ["mammal"]);
    assert.deepEqual(terms.pictureNames.map((c) => c.term).sort(), ["dolphin", "fur", "kitten", "sea sponge", "tadpoles"]);
  });
  test("nhóm khác: danh sách không áp, các từ ấy vẫn là ứng viên và pictureNames rỗng", () => {
    for (const group of ["discoverer", "scientist"]) {
      const terms = analyzeGroup([row(group, names)], lists)[0]!.terms;
      assert.deepEqual(terms.pictureNames, [], group);
      for (const word of ["dolphin", "kitten", "fur", "mammal", "sponge", "tadpoles"]) assert.ok(terms.candidates.some((c) => c.term === word), `${group} ${word}`);
    }
  });
  test("analyzeLesson một mình (không qua nhóm) không áp danh sách", () => {
    assert.deepEqual(analyzeLesson(parse(lessonMd(names)), new SeenText(), lists).pictureNames, []);
  });
  test("bảng, text và JSON của `terms` có cột / dòng tên thấy được cho Explorer; đã học thì không tính tên nữa vào bài sau", () => {
    const reports = analyzeGroup([row("explorer", names), row("explorer", { read: ["A **dolphin** swims."], vocab: ["dolphin"] }, 2)], lists);
    const text = renderTerms({ reports, display: (file) => file, unknownLimit: 5 });
    assert.match(text, /tên thấy được, không tính/);
    assert.match(text, /\| Tên thấy được \(không tính\) \|/);
    assert.deepEqual(reports[1]!.terms.pictureNames.map((c) => c.term), ["dolphin"], "tên thấy được không rơi vào 'đã gặp' hay ứng viên");
    assert.deepEqual(reports[1]!.terms.candidates, []);
  });
  test("nhóm Discoverer: bảng không thêm cột", () => {
    const text = renderTerms({ reports: analyzeGroup([row("discoverer", names)], lists), display: (file) => file, unknownLimit: 5 });
    assert.ok(!text.includes("Tên thấy được"));
  });
});

describe("SK-161: từ thường chỉ cho Explorer (explorer-common-words-en.txt)", () => {
  const row = (group: string, o: Parameters<typeof lessonMd>[0]) => ({ group, topicSlug: "t", topicOrder: 1, topicRank: 1, lessonOrder: 1, file: "/x/01-a.md", doc: parse(lessonMd(o), "01-a.md") });
  test("19 từ nằm ở danh sách Explorer, không ở danh sách chung", () => {
    for (const word of ["plant", "rubbish", "harm", "gently", "protect", "plastic", "compare", "feed", "mud", "pond", "branch", "air", "light", "sounds", "rocks", "flows", "shade", "soil", "human"]) {
      assert.ok(lists.explorerCommon!.has(stem(word)), word);
      assert.equal(lists.common.has(stem(word)), false, `${word} không vào danh sách chung`);
    }
  });
  test("Explorer không đếm các từ ấy; Discoverer, Scientist vẫn đếm (từ khái niệm của họ)", () => {
    const md = { read: ["The **light** is bright. The **soil** is wet."], vocab: ["light", "soil"] };
    assert.deepEqual(analyzeGroup([row("explorer", md)], lists)[0]!.terms.candidates, []);
    for (const group of ["discoverer", "scientist"]) assert.deepEqual(analyzeGroup([row(group, md)], lists)[0]!.terms.candidates.map((c) => c.term), ["light", "soil"], group);
  });
  test("nhãn 'Plant eaters' vẫn bị bỏ qua (mục cụm hoặc từ `eater`); 'Meat eaters' không còn là 'eaters'", () => {
    const terms = analyzeLesson(parse(lessonMd({ read: ["Cows eat grass."], cards: ["Plant eaters", "Meat eaters"] })), new SeenText(lists.sameRoot), lists);
    assert.deepEqual(terms.candidates, []);
  });
});
