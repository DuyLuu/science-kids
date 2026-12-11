import XCTest

/// SK-162 lô E2 (ios-dev 11/12) on the built pack the app embeds (`content/.build/pack`): Explorer
/// #4 *Habitats around the world* (`new-habitats-around-the-world`, slug `noi-song-tren-trai-dat`,
/// 8 lessons), #5 *Weather and seasons* (`new-weather-and-seasons`, `thoi-tiet-va-cac-mua`, 6) and
/// #6 *Human body parts* (`human-body-parts`, `co-the-cua-em`, 6) reviewed to the K1–K16 rubric at
/// the Explorer threshold.
///
/// - `testE2PackRebuiltForSK162`: no app; marks of the new content in the pack (noi/03 group "Hot,
///   rainy forest", q4 right answer `q4_sloth`, no `q4_gibbon`; noi/05 q4 shallow → open → deep
///   with `q4_open`, no `q4_reef`; noi/06 `wildebeest` in the words, no `herd` key nor "herd" in
///   any English line, group "Big group", baskets without the elephant, q3 "Wildebeest walk far in
///   big groups." true; noi/08 key point 3; tt/01 key points; tt/02 key point 2, baskets with
///   `tray_sun`, `tray_tshirt` and without `tray_lotus`, `tray_cicada`, no "autumn" or "winter" in
///   an English line but the unread `examples`, q3 "yellow leaf", q6 "Only spring has flowers."
///   false; tt/05 `cold` in, `festival` out, q3 holiday or Tet, q5 `q5_cold`; ct/02 key point 1, q4
///   elbow → knee → foot, q5 `q5_eye`; ct/03 key points; ct/05 q3 right answer the ripe mango
///   `q3_ripe`, no `q3_red`). Fails with "(pack not rebuilt after SK-162?)" on the pack before.
/// - `testSpringAndSummerBasketsToReward`: tt/02 *Spring and summer* (key point 2, Chơi cards, q1,
///   q2, q5 bumped, q3 and q6 reworded) from Khởi động to Thưởng, all right on the first try: Học
///   page by page, the baskets one at a time, the quiz, Tổng kết read against the pack (one card
///   per key point with its words, exactly the words of `word_list`, the objective, the myth card
///   of q6 with its claim), Thưởng. Shots `sk162-t2-*`.
/// - `testEveryE2LessonOpensItsPlay`: the 20 lessons opened right at Chơi (`-SKOpenAtPlay`): a
///   basket open (one at a time) or the Explorer board (tt/05, tt/06 `cycle`; SK-165 adds tt/03
///   `axis`) with its first card. Shots `sk162-play-noi1…8`, `-tt1…6`, `-ct1…6`.
///
/// Helpers shared with SK-161 (`ExplorerBatch`). Muted (`SKApp.make()`), Reduce Motion. Run once
/// on iPhone 16.
@MainActor
final class SK162ExplorerE2UITests: XCTestCase {
    static let habitatsKey = "new-habitats-around-the-world"
    static let weatherKey = "new-weather-and-seasons"
    static let bodyKey = "human-body-parts"
    /// (syllabus key, lesson count, shot tag) of the three topics, in syllabus order.
    static let topics: [(String, Int, String)] = [(habitatsKey, 8, "noi"), (weatherKey, 6, "tt"), (bodyKey, 6, "ct")]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testE2PackRebuiltForSK162() throws {
        continueAfterFailure = true
        let rebuilt = "(pack not rebuilt after SK-162?)"
        for (key, count, _) in Self.topics {
            XCTAssertEqual(pack.lessons(ofTopic: key).map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
        }

        // noi/03: the Vietnam group renamed; q4 (version 2) the sloth, not the gibbon.
        let rainforest = try lesson(Self.habitatsKey, 3)
        let forestGroups = ExplorerBatch.groupLabels(rainforest)
        XCTAssertTrue(forestGroups.contains("Hot, rainy forest"), "noi/03 Học: 'Hot, rainy forest' \(rebuilt), got \(forestGroups)")
        XCTAssertFalse(forestGroups.contains("Rainforest in Vietnam"), "noi/03 Học: 'Rainforest in Vietnam' left \(rebuilt)")
        let trees = try XCTUnwrap(rainforest.item("q4"), "noi/03: q4")
        XCTAssertEqual(trees.rightKeys, ["q4_sloth"], "noi/03 q4: right answer `q4_sloth` \(rebuilt), got \(trees.optionKeys)")
        XCTAssertFalse(trees.optionKeys.contains("q4_gibbon"), "noi/03 q4: `q4_gibbon` left \(rebuilt)")

        // noi/05 q4 (version 2): shallow → open sea → deep sea; the reef left.
        let sea = try lesson(Self.habitatsKey, 5)
        let depth = try XCTUnwrap(sea.item("q4"), "noi/05: q4")
        XCTAssertEqual(depth.format, "order_sequence", "noi/05 q4 is order_sequence")
        XCTAssertEqual(depth.answerOrder, ["q4_beach", "q4_open", "q4_deep"], "noi/05 q4 order \(rebuilt)")

        // noi/06: `herd` left the words for `wildebeest`; the group is "Big group"; no elephant card.
        let savanna = try lesson(Self.habitatsKey, 6)
        let savannaWords = ExplorerBatch.vocabKeys(savanna)
        XCTAssertTrue(savannaWords.contains("wildebeest"), "noi/06 words: `wildebeest` \(rebuilt), got \(savannaWords)")
        XCTAssertFalse(savannaWords.contains("herd"), "noi/06 words: `herd` left \(rebuilt), got \(savannaWords)")
        let herd = ExplorerBatch.englishLines(savanna.raw).filter { mentions($0, "herds?") }
        XCTAssertEqual(herd, [], "noi/06: no English line says herd \(rebuilt)")
        let savannaGroups = ExplorerBatch.groupLabels(savanna)
        XCTAssertTrue(savannaGroups.contains("Big group"), "noi/06 Học: 'Big group' \(rebuilt), got \(savannaGroups)")
        XCTAssertEqual(Set(savanna.sortCards.map(\.key)), ["tray_zebra", "tray_giraffe", "tray_lion", "tray_wildebeest"],
                       "noi/06 Chơi: four cards, the elephant left \(rebuilt)")
        let walk = try XCTUnwrap(savanna.item("q3"), "noi/06: q3")
        XCTAssertEqual(walk.format, "true_false", "noi/06 q3 is true_false")
        XCTAssertEqual(walk.prompt, "Wildebeest walk far in big groups.", "noi/06 q3 \(rebuilt)")
        XCTAssertTrue(walk.isTrue, "noi/06 q3 is true")

        // noi/08 key point 3.
        let places = try lesson(Self.habitatsKey, 8)
        XCTAssertEqual(places.keyPoints.last, "Each animal needs its own kind of place.", "noi/08 key point 3 \(rebuilt)")

        // tt/01: three new key points.
        let today = try lesson(Self.weatherKey, 1)
        XCTAssertEqual(today.keyPoints, ["Sunny days are bright and hot.", "Rain falls. Everything gets wet.",
                                         "On cold days, we wear warm clothes."], "tt/01 key points \(rebuilt)")

        // tt/02: key point 2; the summer basket takes the hot sun and the T-shirt; no autumn, no winter.
        let spring = try lesson(Self.weatherKey, 2)
        XCTAssertEqual(spring.keyPoints.count, 3, "tt/02: three key points")
        XCTAssertEqual(spring.keyPoints.dropFirst().first, "Spring gets warmer. Many trees have flowers.", "tt/02 key point 2 \(rebuilt)")
        let springCards = Set(spring.sortCards.map(\.key))
        XCTAssertEqual(springCards, ["tray_peach", "tray_banh_chung", "tray_flame", "tray_sun", "tray_tshirt"],
                       "tt/02 Chơi: Hot sun and T-shirt for the lotus and the cicada \(rebuilt)")
        let seasons = ExplorerBatch.englishLines(spring.raw, skipping: ["examples"]).filter { mentions($0, "autumn|winter") }
        XCTAssertEqual(seasons, [], "tt/02: no English line the child hears says autumn or winter \(rebuilt)")
        let four = try XCTUnwrap(spring.item("q3"), "tt/02: q3")
        XCTAssertEqual(four.rightKeys, ["q3_seasons"], "tt/02 q3: right answer `q3_seasons`")
        let leaf = (four.raw["options"] as? [[String: Any]] ?? []).first { $0["key"] as? String == "q3_autumn" }
        XCTAssertEqual((leaf?["label"] as? [String: Any])?["en"] as? String, "yellow leaf", "tt/02 q3: 'autumn leaf' is 'yellow leaf' \(rebuilt)")
        let flowers = try XCTUnwrap(spring.item("q6"), "tt/02: q6")
        XCTAssertEqual(flowers.format, "true_false", "tt/02 q6 is true_false")
        XCTAssertEqual(flowers.prompt, "Only spring has flowers.", "tt/02 q6 \(rebuilt)")
        XCTAssertFalse(flowers.isTrue, "tt/02 q6 is false")

        // tt/05: `festival` left the words for `cold`; q3 (version 2) holiday or Tet; q5 (version 2) cold days.
        let months = try lesson(Self.weatherKey, 5)
        let monthWords = ExplorerBatch.vocabKeys(months)
        XCTAssertTrue(monthWords.contains("cold"), "tt/05 words: `cold` \(rebuilt), got \(monthWords)")
        XCTAssertFalse(monthWords.contains("festival"), "tt/05 words: `festival` left \(rebuilt), got \(monthWords)")
        let newYear = try XCTUnwrap(months.item("q3"), "tt/05: q3")
        XCTAssertEqual(Set(newYear.optionKeys), ["q3_holiday", "q3_tet"], "tt/05 q3 options \(rebuilt)")
        XCTAssertEqual(newYear.rightKeys, ["q3_tet"], "tt/05 q3: right answer Tet")
        let flame = try XCTUnwrap(months.item("q5"), "tt/05: q5")
        XCTAssertTrue(flame.optionKeys.contains("q5_cold"), "tt/05 q5: `q5_cold` \(rebuilt), got \(flame.optionKeys)")
        XCTAssertFalse(flame.optionKeys.contains("q5_tet"), "tt/05 q5: `q5_tet` left \(rebuilt)")

        // ct/02: key point 1; q4 (version 2) elbow → knee → foot; q5 (version 2) the eye, not the foot.
        let outside = try lesson(Self.bodyKey, 2)
        XCTAssertEqual(outside.keyPoints.first, "Hands and fingers are body parts.", "ct/02 key point 1 \(rebuilt)")
        let topDown = try XCTUnwrap(outside.item("q4"), "ct/02: q4")
        XCTAssertEqual(topDown.format, "order_sequence", "ct/02 q4 is order_sequence")
        XCTAssertEqual(topDown.answerOrder, ["q4_elbow", "q4_knee", "q4_foot"], "ct/02 q4 order \(rebuilt)")
        let bends = try XCTUnwrap(outside.item("q5"), "ct/02: q5")
        XCTAssertTrue(bends.optionKeys.contains("q5_eye"), "ct/02 q5: `q5_eye` \(rebuilt), got \(bends.optionKeys)")
        XCTAssertFalse(bends.optionKeys.contains("q5_foot"), "ct/02 q5: `q5_foot` left \(rebuilt)")
        XCTAssertEqual(bends.rightKeys, ["q5_elbow"], "ct/02 q5: right answer the elbow")

        // ct/03: three new key points; SK-164 (Q, key point 2 joins a Học box) "Your heart pumps blood.".
        let inside = try lesson(Self.bodyKey, 3)
        XCTAssertEqual(inside.keyPoints, ["Some parts are hidden inside you.", "Your heart pumps blood.", "Each part does its own job."],
                       "ct/03 key points (pack not rebuilt after SK-164?)")

        // ct/05 q3 (version 2): the ripe mango, not the red light.
        let senses = try lesson(Self.bodyKey, 5)
        let mango = try XCTUnwrap(senses.item("q3"), "ct/05: q3")
        XCTAssertEqual(Set(mango.optionKeys), ["q3_green", "q3_ripe"], "ct/05 q3 options \(rebuilt)")
        XCTAssertEqual(mango.rightKeys, ["q3_ripe"], "ct/05 q3: right answer the ripe mango \(rebuilt)")
    }

    // MARK: One lesson to Thưởng

    func testSpringAndSummerBasketsToReward() throws {
        let spring = try lesson(Self.weatherKey, 2)
        XCTAssertEqual(spring.words, ["season", "spring", "summer"], "tt/02 word_list (pack not rebuilt after SK-162?)")
        XCTAssertNotNil(ExplorerBatch.mythItem(spring), "tt/02: q6 gives the myth card (true_false, false, misconception)")
        ExplorerBatch.playToReward(spring, test: self, shots: "sk162-t2", name: "tt/02")
    }

    // MARK: Every Chơi

    func testEveryE2LessonOpensItsPlay() throws {
        continueAfterFailure = true
        var seen = 0
        for (key, count, tag) in Self.topics {
            let lessons = pack.lessons(ofTopic: key)
            XCTAssertEqual(lessons.map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
            for (number, lesson) in lessons {
                let name = "\(key)/\(number) \(lesson.slug)"
                let opened = XCTContext.runActivity(named: name) { _ in
                    ExplorerBatch.openPlay(lesson, name: name, shot: "sk162-play-\(tag)\(number)", test: self)
                }
                if opened { seen += 1 }
            }
        }
        XCTAssertEqual(seen, 20, "20 lessons opened at Chơi")
    }

    // MARK: Helpers

    /// Whether `line` has one of the words of `pattern` (a regex alternation), whole word, any case.
    private func mentions(_ line: String, _ pattern: String) -> Bool {
        line.range(of: "\\b(\(pattern))\\b", options: [.regularExpression, .caseInsensitive]) != nil
    }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }
}
