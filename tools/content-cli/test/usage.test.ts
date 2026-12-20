// SK-069 mục 1, 2: image_small and image_reused (src/images/usage.ts), pure.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { SlotTable } from "../src/images/aspect.ts";
import { imageMaxPerRun, imageUsageWarnings, usageWarningText, type UsedImage } from "../src/images/usage.ts";

const TABLE = {
  max_factor: 2.2,
  default: { question: "4:3", choice_2: "2:1", choice_3: "3:1", choice_4: "1:1", order_item: "1:1", bank_item: "1:1", learn_group: "1:1", tray_item: "1:1", vocab: "1:1", reward: "1:1", arrange_card: "1:1", arrange_background: "5:6", read_paragraph: "3:2", read_choice: "3:2", experiment_choice: "3:2", experiment_step: "8:5", open_question: "5:2" },
  age_groups: { discoverer: { hide_question_image_with_picture_choices: true } },
} as SlotTable;
const img = { alt: { en: "x", vi: "x" } };
const option = (key: string, picture = true) => ({ key, ...(picture ? { image: img } : {}) });
/** A lesson: w3 and q6 are true_false with a picture; q1 has picture options (its question picture is hidden); q2 does not; q3 has word-bank cards, q4 order cards. */
const LESSON = {
  warmup: [{ key: "w1" }, { key: "w2" }, { key: "w3", format: "true_false", image: img }],
  learn: [{ type: "explore_groups", groups: [{ key: "explore_a", image: img }] }],
  quiz: [
    { key: "q1", image: img, options: [option("q1_a"), option("q1_b")] },
    { key: "q2", image: img, options: [option("q2_a", false), option("q2_b", false)] },
    { key: "q3", bank: [option("q3_a"), option("q3_b")] },
    { key: "q4", items: [option("q4_a"), option("q4_b")] },
    { key: "q5" },
    { key: "q6", format: "true_false", image: img },
  ],
  vocab: [{ key: "lake", image: img }],
};
const at = (key: string, pointer: string, sha: string, size = 1024, sourceUrl?: string): UsedImage => ({ key, pointer, sha256: sha.repeat(64).slice(0, 64), width: size, height: Math.round(size * 0.75), ...(sourceUrl ? { sourceUrl } : {}) });
const run = (used: UsedImage[], ageGroup = "discoverer") => imageUsageWarnings(LESSON, ageGroup, used, TABLE);
const reasons = (warnings: ReturnType<typeof run>) => warnings.map((w) => (w.code === "image_reused" ? [w.reason, w.places.map((p) => p.key)] : [w.code]));

describe("image_small, image_reused (SK-069)", () => {
  test("image_small: cạnh dài < 600 px, mỗi chỗ một dòng; 600 thì không", () => {
    const warnings = run([at("q1.q1_a", "/quiz/0/options/0/image", "a", 599), at("q1.q1_b", "/quiz/0/options/1/image", "b", 600)]);
    assert.deepEqual(warnings.map((w) => [w.code, w.key]), [["image_small", "q1.q1_a"]]);
    assert.match(usageWarningText("01-x", warnings[0]!), /\[image_small\] cảnh báo: bài 01-x · hình q1\.q1_a: ảnh 599×449/);
  });

  test("image_small: lớp motion_scene (/learn/N/layers/J/image) được miễn, lựa chọn câu đoán thì không (SK-188)", () => {
    const warnings = run([at("learn.scene.marker_dot", "/learn/3/layers/0/image", "m", 48), at("learn.scene.guess_a", "/learn/3/predict/options/0/image", "n", 48)]);
    assert.deepEqual(warnings.map((w) => [w.code, w.key]), [["image_small", "learn.scene.guess_a"]]);
  });

  test("twice_in_run: một ảnh ở w3 và q6, cả hai là true_false (ca giả lập của tiêu chí)", () => {
    const warnings = run([at("w3", "/warmup/2/image", "c"), at("q6", "/quiz/5/image", "c")]);
    assert.deepEqual(warnings.map((w) => (w.code === "image_reused" ? [w.reason, w.places.map((p) => p.key)] : w.code)), [["twice_in_run", ["w3", "q6"]]]);
  });

  test("ca Lower Twin (SK-068 bài 4): ô Học, hình câu q1 bị ẩn, hình câu q6 = 3 chỗ: không cảnh báo", () => {
    assert.deepEqual(run([at("learn.explore.explore_a", "/learn/0/groups/0/image", "d"), at("q1", "/quiz/0/image", "d"), at("q6", "/quiz/5/image", "d")]), []);
  });

  test("places_in_lesson: 4 chỗ (tính cả hình câu bị ẩn) là cảnh báo, liệt kê cả 4 chỗ; hình câu q2 không bị ẩn (lựa chọn không có hình) nên tính trong lượt", () => {
    const used = [at("learn.explore.explore_a", "/learn/0/groups/0/image", "e"), at("q1", "/quiz/0/image", "e"), at("q2", "/quiz/1/image", "e"), at("vocab.lake", "/vocab/0/image", "e")];
    const warnings = run(used);
    assert.deepEqual(warnings.map((w) => (w.code === "image_reused" ? w.reason : w.code)), ["places_in_lesson"]);
    const text = usageWarningText("04-x", warnings[0]!);
    assert.match(text, /places_in_lesson: bài 04-x · một ảnh ở 4 chỗ .*q1 \(hình câu bị ẩn\), q2, vocab\.lake/);
  });

  test("cùng source_url (hai crop của một ảnh) là cùng ảnh; khác sha và khác nguồn thì không", () => {
    const url = "https://commons.wikimedia.org/wiki/File:Lake.jpg";
    const warnings = run([at("q1.q1_a", "/quiz/0/options/0/image", "f", 1024, url), at("q6", "/quiz/5/image", "g", 1024, url), at("q1.q1_b", "/quiz/0/options/1/image", "h", 1024, "https://x/other")]);
    assert.deepEqual(warnings.map((w) => (w.code === "image_reused" ? [w.reason, w.places.map((p) => p.key)] : w.code)), [["twice_in_run", ["q1.q1_a", "q6"]]]);
  });

  test("Discoverer: lựa chọn của hai câu (không có thẻ) hiện 2 lần: twice_in_run, ngưỡng 1", () => {
    const warnings = run([at("q1.q1_a", "/quiz/0/options/0/image", "i"), at("q2.q2_a", "/quiz/1/options/0/image", "i")]);
    assert.deepEqual(reasons(warnings), [["twice_in_run", ["q1.q1_a", "q2.q2_a"]]]);
    assert.match(usageWarningText("02-x", warnings[0]!), /twice_in_run: bài 02-x · một ảnh hiện 2 lần trong một lượt Khởi động \+ Quiz \(tối đa 1\)/);
  });

  test("ngưỡng luật 11 theo nhóm tuổi (SK-069 mục 9): Explorer 2, Discoverer 1, Scientist 1; authoring.image_max_per_run ghi đè", () => {
    assert.equal(imageMaxPerRun("explorer"), 2);
    assert.equal(imageMaxPerRun("discoverer"), 1);
    assert.equal(imageMaxPerRun("scientist"), 1);
    assert.equal(imageMaxPerRun("discoverer", { image_max_per_run: 2 }), 2);
    assert.equal(imageMaxPerRun("explorer", {}), 2);
    // An explicit threshold wins over the age table.
    assert.deepEqual(imageUsageWarnings(LESSON, "discoverer", [at("w3", "/warmup/2/image", "j"), at("q6", "/quiz/5/image", "j")], TABLE, 2), []);
  });

  test("Explorer: một ảnh hiện 2 lần trong lượt không báo; 3 lần báo twice_in_run (tối đa 2)", () => {
    const twice = [at("w3", "/warmup/2/image", "k"), at("q6", "/quiz/5/image", "k")];
    assert.deepEqual(run(twice, "explorer"), []);
    const thrice = [...twice, at("q1.q1_a", "/quiz/0/options/0/image", "k")];
    const warnings = run(thrice, "explorer");
    assert.deepEqual(reasons(warnings), [["twice_in_run", ["w3", "q6", "q1.q1_a"]]]);
    assert.match(usageWarningText("03-x", warnings[0]!), /một ảnh hiện 3 lần trong một lượt Khởi động \+ Quiz \(tối đa 2\)/);
  });

  test("option_and_card: lựa chọn của câu này là thẻ từ của câu khác, hiện 2 lần, báo ở Explorer (dưới ngưỡng) và Discoverer, mỗi ảnh một dòng", () => {
    const used = [at("q1.q1_a", "/quiz/0/options/0/image", "l"), at("q3.q3_a", "/quiz/2/bank/0/image", "l")];
    for (const group of ["explorer", "discoverer", "scientist"]) {
      const warnings = run(used, group);
      assert.deepEqual(reasons(warnings), [["option_and_card", ["q1.q1_a", "q3.q3_a"]]], group);
      assert.match(usageWarningText("04-x", warnings[0]!), /option_and_card: bài 04-x · một ảnh vừa là lựa chọn của câu này vừa là thẻ \(thẻ từ, thẻ xếp thứ tự\) của câu khác: q1\.q1_a, q3\.q3_a \(TEMPLATE luật 7\)/);
    }
  });

  test("option_and_card: lựa chọn và thẻ xếp thứ tự, kể cả khi ảnh hiện 3 lần ở Explorer, chỉ một dòng option_and_card (không thêm twice_in_run)", () => {
    const used = [at("w3", "/warmup/2/image", "m"), at("q2.q2_a", "/quiz/1/options/0/image", "m"), at("q4.q4_b", "/quiz/3/items/1/image", "m")];
    const warnings = run(used, "explorer");
    assert.deepEqual(reasons(warnings), [["option_and_card", ["w3", "q2.q2_a", "q4.q4_b"]]]);
    // The line points at the choice of the pair, not at w3 (first place of the run).
    assert.deepEqual([warnings[0]!.key, warnings[0]!.pointer], ["q2.q2_a", "/quiz/1/options/0/image"]);
  });

  test("option_and_card trỏ vào lựa chọn của cặp (tester dev lượt 2): hình câu đứng đầu lượt, thẻ đứng trước lựa chọn", () => {
    // bau-troi-ngay-va-dem/06: q2 question picture (true_false), q4 order card, q5 choice: one picture.
    const used = [at("q2", "/quiz/1/image", "o"), at("q4.q4_kite", "/quiz/3/items/0/image", "o"), at("q5.q5_kite", "/quiz/4/options/1/image", "o")];
    for (const group of ["explorer", "discoverer"]) {
      const warnings = run(used, group);
      assert.deepEqual(reasons(warnings), [["option_and_card", ["q2", "q4.q4_kite", "q5.q5_kite"]]], group);
      assert.deepEqual([warnings[0]!.key, warnings[0]!.pointer], ["q5.q5_kite", "/quiz/4/options/1/image"], group);
    }
    // Two choices with a card: the first choice in lesson order.
    const two = [at("w3", "/warmup/2/image", "p"), at("q1.q1_b", "/quiz/0/options/1/image", "p"), at("q2.q2_a", "/quiz/1/options/0/image", "p"), at("q3.q3_a", "/quiz/2/bank/0/image", "p")];
    assert.equal(run(two, "explorer").find((w) => w.code === "image_reused" && w.reason === "option_and_card")?.pointer, "/quiz/0/options/1/image");
  });

  test("option_and_card: lựa chọn và thẻ cùng một câu không tính; lựa chọn của câu khác thì trỏ vào lựa chọn đó", () => {
    // q1 choice and a card of q1 itself (not possible in a real item, but the rule needs another item), plus q2 choice.
    const used = [at("q1.q1_a", "/quiz/0/options/0/image", "q"), at("q1.q1_c", "/quiz/0/bank/0/image", "q"), at("q2.q2_a", "/quiz/1/options/0/image", "q")];
    const warnings = run(used, "explorer");
    assert.deepEqual(reasons(warnings), [["option_and_card", ["q1.q1_a", "q1.q1_c", "q2.q2_a"]]]);
    assert.equal(warnings[0]!.pointer, "/quiz/1/options/0/image");
  });

  test("không phải option_and_card: thẻ của hai câu (thẻ từ và thẻ xếp thứ tự), hay hai lựa chọn: theo ngưỡng như twice_in_run", () => {
    const cards = [at("q3.q3_a", "/quiz/2/bank/0/image", "n"), at("q4.q4_a", "/quiz/3/items/0/image", "n")];
    assert.deepEqual(run(cards, "explorer"), []);
    assert.deepEqual(reasons(run(cards, "discoverer")), [["twice_in_run", ["q3.q3_a", "q4.q4_a"]]]);
  });
});
