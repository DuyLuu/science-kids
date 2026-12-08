// SK-128: `content-cli terms` (K14 by learning order): words, analysis, order of the group, CLI.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import { parseMarkdown } from "../src/markdown/syntax.ts";
import { analyzeLesson, isProperPhrase, SeenText } from "../src/terms/analyze.ts";
import { boldPhrases, plainText, termMentions, textItems } from "../src/terms/collect.ts";
import { groupLessons, learningRank } from "../src/terms/group.ts";
import { analyzeGroup } from "../src/terms/report.ts";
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
  test("Scientist đọc theo 1, 2, 3, 4, 7, 8, 5, 6, 9; bài và chủ đề lưu kho bỏ qua; Discoverer theo order", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((order) => learningRank("scientist", order)), [1, 2, 3, 4, 7, 8, 5, 6, 9]);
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
      assert.deepEqual(slugs.filter((slug) => slug.endsWith("/1")).map((slug) => slug.split("/")[0]), ["t1", "t2", "t3", "t4", "t7", "t8", "t5", "t6", "t9"]);
      assert.ok(!slugs.some((slug) => slug.startsWith("old/")), "chủ đề lưu kho");
      assert.ok(!slugs.includes("t6/2"), "bài lưu kho");
      assert.deepEqual(slugs.slice(0, 2), ["t1/1", "t1/2"], "trong chủ đề theo số bài");
      assert.ok(groupLessons(root, "discoverer", (file) => file).every((lesson) => lesson.group === "discoverer"));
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
      assert.match(run("--help").stdout, /K14 máy|thuật ngữ mới/);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
