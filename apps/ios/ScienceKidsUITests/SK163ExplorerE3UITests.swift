import XCTest

/// SK-163 lô E3 (ios-dev 11/12) on the built pack the app embeds (`content/.build/pack`): Explorer
/// #7 *Plants around us* (`identifying-plants-and-their-basic-parts`, slug `cay-quanh-em`, 7
/// lessons), #8 *Growing up* (`new-life`, `lon-len`, 6), #9 *Mountains, rivers and seas*
/// (`new-mountains-rivers-and-seas`, `nui-song-va-bien`, 6) and #10 *The sky by day and night*
/// (`new-sky-day-and-night`, `bau-troi-ngay-va-dem`, 6) reviewed to the K1–K16 rubric at the
/// Explorer threshold (the last batch: Explorer 64/64).
///
/// - `testE3PackRebuiltForSK163`: no app; marks of the new content in the pack: the key points
///   reworded (cay/03, 05, 06; lon/01, 03, 05; nui/03, 05, 06); the nine questions bumped to
///   version 2 (cay/07 w3, lon/02 q1 q2, nui/01 w1, nui/05 q4, nui/06 q5, bau/03 q2 q5, bau/04
///   q5); cay/07 `sunflower` for `bloom`; lon/02 q2 "Which one is all grown up?"; nui/01 `fact`
///   "The sea looks blue from up high."; nui/02 `cool` for `peak`; nui/04 card
///   `mountain_lake_card` and the basket card "Mountain lake", no "Ba Be"; nui/05 card
///   `rock_islands_card`, no "Ha Long" but the unread `examples`; nui/06 (the lesson rebuilt) q5
///   cave or `q5_cliff`, no `q5_tunnel`, words cave, rock, stalactite, dark, no "torch" nor
///   "tunnel"; bau/03 `noon`, no "midday"; bau/04 q5 `q5_ball` for `q5_lantern`, `fact` "In the
///   blue sky, it looks pale.", the card "Moon at sunset"; bau/05 no "flicker". Fails with "(pack
///   not rebuilt after SK-163?)" on the pack before.
/// - `testCaveBasketsToReward`: nui/06 *Caves* (the one lesson the batch rebuilt: q5 cave or rock
///   wall, `torch` left the words) from Khởi động to Thưởng, all right on the first try: Học page
///   by page, the baskets one at a time, the quiz, Tổng kết read against the pack (one card per
///   key point with its words, exactly the words of `word_list`, the objective, the myth card of
///   q6 with its claim), Thưởng. Shots `sk163-n6-*`.
/// - `testEveryE3LessonOpensItsPlay`: the 25 lessons opened right at Chơi (`-SKOpenAtPlay`): a
///   basket open (one at a time; 21 lessons, 19 since SK-165) or the Explorer board (cay/01,
///   lon/01, lon/05, bau/03; SK-165 adds cay/07 `cycle` and lon/04 `row`) with its first card. Shots `sk163-play-cay1…7`, `-lon1…6`, `-nui1…6`, `-bau1…6`.
///
/// Helpers shared with SK-161 and SK-162 (`ExplorerBatch`). Muted (`SKApp.make()`), Reduce
/// Motion. Run once on iPhone 16.
@MainActor
final class SK163ExplorerE3UITests: XCTestCase {
    static let plantsKey = "identifying-plants-and-their-basic-parts"
    static let growingKey = "new-life"
    static let landKey = "new-mountains-rivers-and-seas"
    static let skyKey = "new-sky-day-and-night"
    /// (syllabus key, lesson count, shot tag) of the four topics, in syllabus order.
    static let topics: [(String, Int, String)] = [(plantsKey, 7, "cay"), (growingKey, 6, "lon"), (landKey, 6, "nui"), (skyKey, 6, "bau")]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testE3PackRebuiltForSK163() throws {
        continueAfterFailure = true
        let rebuilt = "(pack not rebuilt after SK-163?)"
        for (key, count, _) in Self.topics {
            XCTAssertEqual(pack.lessons(ofTopic: key).map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
        }

        // Key points reworded in the batch (one or two per lesson).
        let keyPoints: [(String, Int, String, [Int: String])] = [
            (Self.plantsKey, 3, "cay/03", [0: "A tree is a big plant, too."]),
            (Self.plantsKey, 5, "cay/05", [1: "We eat some roots, like carrots.", 2: "We eat fruit and seeds, too."]),
            (Self.plantsKey, 6, "cay/06", [1: "Some leaves are very long. Some are round.", 2: "Some leaves have many tiny leaves."]),
            (Self.growingKey, 1, "lon/01", [0: "Living things start small, like puppies.", 1: "Puppies grow, then grow old.", 2:"Grown dogs have puppies. Life starts again."]),
            (Self.growingKey, 3, "lon/03", [0: "Many animals lay eggs, like hens.", 2: "Some chicks grow into hens."]),
            (Self.growingKey, 5, "lon/05", [1: "Flowers turn into fruit with seeds.", 2: "Seeds grow new plants again."]),
            (Self.landKey, 3, "nui/03", [0: "Wide, flat land is a plain."]),
            (Self.landKey, 5, "nui/05", [2: "Sea curving into land is a bay."]),
            (Self.landKey, 6, "nui/06", [0: "A big space inside rock is a cave."]),
        ]
        for (topic, number, name, expected) in keyPoints {
            let shown = try lesson(topic, number).keyPoints
            XCTAssertEqual(shown.count, 3, "\(name): three key points")
            for (index, text) in expected.sorted(by: { $0.key < $1.key }) {
                XCTAssertEqual(shown.indices.contains(index) ? shown[index] : nil, text, "\(name) key point \(index + 1) \(rebuilt)")
            }
        }

        // The nine questions bumped to version 2 (dev A2 mục 5, `git show HEAD:` + 1).
        let bumped: [(String, Int, String, String)] = [
            (Self.plantsKey, 7, "cay/07", "w3"), (Self.growingKey, 2, "lon/02", "q1"), (Self.growingKey, 2, "lon/02", "q2"),
            (Self.landKey, 1, "nui/01", "w1"), (Self.landKey, 5, "nui/05", "q4"), (Self.landKey, 6, "nui/06", "q5"),
            (Self.skyKey, 3, "bau/03", "q2"), (Self.skyKey, 3, "bau/03", "q5"), (Self.skyKey, 4, "bau/04", "q5"),
        ]
        // SK-164 bumped two of them again (nui/06 q5 rebuilt on the stalactites; bau/04 q5 the
        // orange for the ball): version 3.
        let againInSK164: Set<String> = ["nui/06 q5", "bau/04 q5"]
        for (topic, number, name, key) in bumped {
            let item = try XCTUnwrap(try lesson(topic, number).item(key), "\(name): \(key)")
            let version = againInSK164.contains("\(name) \(key)") ? 3 : 2
            XCTAssertEqual(item.raw["version"] as? Int, version, "\(name) \(key): version \(version) \(rebuilt)")
        }

        // cay/07: `bloom` left the words for `sunflower`; w3 asks about the flame tree now.
        let flowers = try lesson(Self.plantsKey, 7)
        let flowerWords = ExplorerBatch.vocabKeys(flowers)
        XCTAssertTrue(flowerWords.contains("sunflower"), "cay/07 words: `sunflower` \(rebuilt), got \(flowerWords)")
        XCTAssertFalse(flowerWords.contains("bloom"), "cay/07 words: `bloom` left \(rebuilt), got \(flowerWords)")
        XCTAssertEqual(lines(flowers, "bloom(s|ed|ing)?"), [], "cay/07: no English line says bloom \(rebuilt)")
        let flame = try XCTUnwrap(flowers.item("w3"), "cay/07: w3")
        XCTAssertEqual(flame.prompt, "Flame trees have red flowers in summer.", "cay/07 w3 \(rebuilt)")
        XCTAssertTrue(flame.isTrue, "cay/07 w3 is true")

        // lon/02 q2: the grown-up cat.
        let born = try lesson(Self.growingKey, 2)
        let grown = try XCTUnwrap(born.item("q2"), "lon/02: q2")
        XCTAssertEqual(grown.prompt, "Which one is all grown up?", "lon/02 q2 \(rebuilt)")
        XCTAssertEqual(grown.rightKeys, ["q2_cat"], "lon/02 q2: right answer the cat")

        // nui/01: the `fact` of the From up high group (phiên chính after A2, 7 words).
        let land = try lesson(Self.landKey, 1)
        XCTAssertTrue(facts(land).contains("The sea looks blue from up high."), "nui/01 fact \(rebuilt), got \(facts(land))")

        // nui/02: `peak` left the words for `cool`.
        let mountains = try lesson(Self.landKey, 2)
        let mountainWords = ExplorerBatch.vocabKeys(mountains)
        XCTAssertTrue(mountainWords.contains("cool"), "nui/02 words: `cool` \(rebuilt), got \(mountainWords)")
        XCTAssertFalse(mountainWords.contains("peak"), "nui/02 words: `peak` left \(rebuilt), got \(mountainWords)")

        // nui/04: the Ba Be card is the mountain lake card; the basket card too.
        let rivers = try lesson(Self.landKey, 4)
        XCTAssertEqual(rewardKey(rivers), "mountain_lake_card", "nui/04 card \(rebuilt)")
        XCTAssertEqual(trayLabel(rivers, "tray_ba_be"), "Mountain lake", "nui/04 Chơi: card `tray_ba_be` \(rebuilt)")
        XCTAssertEqual(lines(rivers, "Ba Be"), [], "nui/04: no English line says Ba Be \(rebuilt)")

        // nui/05: the Ha Long card is the rocky islands card; "Ha Long" only in the unread `examples`.
        let beaches = try lesson(Self.landKey, 5)
        XCTAssertEqual(rewardKey(beaches), "rock_islands_card", "nui/05 card \(rebuilt)")
        XCTAssertEqual(lines(beaches, "Ha Long"), [], "nui/05: no English line the child hears says Ha Long \(rebuilt)")

        // nui/06 (rebuilt): `torch` left the words; no torch, no tunnel. q5: SK-163 asked cave or
        // rock wall; SK-164 (R, K5: it repeated q1) asks for the stalactites or the rock wall.
        let caves = try lesson(Self.landKey, 6)
        let inside = try XCTUnwrap(caves.item("q5"), "nui/06: q5")
        XCTAssertEqual(inside.prompt, "Which picture shows long rocks pointing down?", "nui/06 q5 (pack not rebuilt after SK-164?)")
        XCTAssertEqual(Set(inside.optionKeys), ["q5_stalactites", "q5_cliff"], "nui/06 q5 options (pack not rebuilt after SK-164?)")
        XCTAssertEqual(inside.rightKeys, ["q5_stalactites"], "nui/06 q5: right answer the stalactites")
        XCTAssertEqual(Set(ExplorerBatch.vocabKeys(caves)), ["cave", "rock", "stalactite", "dark"], "nui/06 words: `torch` left \(rebuilt)")
        XCTAssertEqual(lines(caves, "torch(es)?|tunnels?"), [], "nui/06: no English line says torch or tunnel \(rebuilt)")

        // bau/03: midday → noon.
        let sunrise = try lesson(Self.skyKey, 3)
        XCTAssertEqual(lines(sunrise, "midday"), [], "bau/03: no English line says midday \(rebuilt)")
        let highest = try XCTUnwrap(sunrise.item("q2"), "bau/03: q2")
        XCTAssertEqual(highest.rightKeys, ["q2_noon"], "bau/03 q2: right answer noon")
        let noon = (highest.raw["options"] as? [[String: Any]] ?? []).first { $0["key"] as? String == "q2_noon" }
        XCTAssertEqual((noon?["label"] as? [String: Any])?["en"] as? String, "noon", "bau/03 q2: 'midday' is 'noon' \(rebuilt)")

        // bau/04: q5 the ball for the lantern; the Moon by day `fact`; the sunset card.
        let moon = try lesson(Self.skyKey, 4)
        let round = try XCTUnwrap(moon.item("q5"), "bau/04: q5")
        XCTAssertEqual(Set(round.optionKeys), ["q5_ball", "q5_full", "q5_banana"], "bau/04 q5 options \(rebuilt)")
        XCTAssertEqual(round.rightKeys, ["q5_full"], "bau/04 q5: right answer the full Moon")
        XCTAssertTrue(facts(moon).contains("In the blue sky, it looks pale."), "bau/04 fact \(rebuilt), got \(facts(moon))")
        XCTAssertEqual(trayLabel(moon, "tray_crescent"), "Moon at sunset", "bau/04 Chơi: card `tray_crescent` \(rebuilt)")

        // bau/05: `flicker` left.
        let stars = try lesson(Self.skyKey, 5)
        XCTAssertEqual(lines(stars, "flicker(s|ing)?"), [], "bau/05: no English line says flicker \(rebuilt)")
    }

    // MARK: One lesson to Thưởng

    func testCaveBasketsToReward() throws {
        let caves = try lesson(Self.landKey, 6)
        XCTAssertEqual(caves.words, ["cave", "rock"], "nui/06 word_list (pack not rebuilt after SK-163?)")
        XCTAssertEqual(caves.item("q5")?.raw["version"] as? Int, 3, "nui/06 q5 rebuilt again (pack not rebuilt after SK-164?)")
        XCTAssertNotNil(ExplorerBatch.mythItem(caves), "nui/06: q6 gives the myth card (true_false, false, misconception)")
        ExplorerBatch.playToReward(caves, test: self, shots: "sk163-n6", name: "nui/06")
    }

    // MARK: Every Chơi

    func testEveryE3LessonOpensItsPlay() throws {
        continueAfterFailure = true
        var seen = 0
        for (key, count, tag) in Self.topics {
            let lessons = pack.lessons(ofTopic: key)
            XCTAssertEqual(lessons.map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
            for (number, lesson) in lessons {
                let name = "\(key)/\(number) \(lesson.slug)"
                let opened = XCTContext.runActivity(named: name) { _ in
                    ExplorerBatch.openPlay(lesson, name: name, shot: "sk163-play-\(tag)\(number)", test: self)
                }
                if opened { seen += 1 }
            }
        }
        XCTAssertEqual(seen, 25, "25 lessons opened at Chơi")
    }

    // MARK: Helpers

    /// The English lines of `lesson` the child can hear or read (the unread `examples` left out)
    /// that have one of the words of `pattern` (a regex alternation), whole word, any case.
    private func lines(_ lesson: Pack.Lesson, _ pattern: String) -> [String] {
        ExplorerBatch.englishLines(lesson.raw, skipping: ["examples"]).filter {
            $0.range(of: "\\b(\(pattern))\\b", options: [.regularExpression, .caseInsensitive]) != nil
        }
    }

    /// The EN `fact` of every Học group.
    private func facts(_ lesson: Pack.Lesson) -> [String] {
        let explore = lesson.learn.first { $0["type"] as? String == "explore_groups" }
        return (explore?["groups"] as? [[String: Any]] ?? []).compactMap { ($0["fact"] as? [String: Any])?["en"] as? String }
    }

    private func rewardKey(_ lesson: Pack.Lesson) -> String? {
        ((lesson.raw["reward"] as? [String: Any])?["collectible"] as? [String: Any])?["key"] as? String
    }

    /// The EN label of the Chơi card `key`.
    private func trayLabel(_ lesson: Pack.Lesson, _ key: String) -> String? {
        let items = ExplorerBatch.play(lesson)["items"] as? [[String: Any]] ?? []
        return (items.first { $0["key"] as? String == key }?["label"] as? [String: Any])?["en"] as? String
    }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }
}
