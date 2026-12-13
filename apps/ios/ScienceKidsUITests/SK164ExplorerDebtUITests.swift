import XCTest

/// SK-164 (nợ Explorer sau ba lô soi E1–E3), part App, on the built pack the app embeds
/// (`content/.build/pack`).
///
/// - `testLongBasketNamesPrintWholeInVietnamese`: the two baskets of the debt (E1
///   `sk161-play-gn6` "PLANT-EATER…", E2 `sk162-play-noi6` "EATS LEAVES"), `gn/06`
///   (`con-vat-an-gi`) and `noi/06` (`dong-co-xavan`), opened right at Chơi in "Cả hai"
///   (`-SKTestProfile YES`): the bubble's EN and VI lines print whole (probe
///   `lesson.play.message.first` / `.second`: as drawn against the whole line at full size; the
///   message row is as high as the screen's longest line, đề xuất A). `gn/06` again in "Tiếng
///   Việt" (`vi_first`, one language). Shots `sk164-play-gn6-vi`, `sk164-play-noi6-vi`,
///   `sk164-play-gn6-vi-first` for the tester.
///
/// - `testPackRebuiltForSK164`: no app; the marks of the SK-164 content in the pack (P: gn/01
///   `fact` Wild, gn/04 q6 hint, noi/04 key points 1–2, noi/05 Deep sea sentence; Q: ct/01 hair
///   `fact`, ct/03 key point 2, ct/05 See sentence and the Lightning card (no Red light), ct/06
///   no phở in what the child hears; R: cay/01 jackfruit `fact`, cay/05 water spinach `fact` and
///   q2 (version 2), cay/07 rebuilt (key point 3, q3 and q5 version 2, q5 the flower bed), nui/06
///   q5 the stalactites (version 3), bau/01 q5 rebuilt (R vòng 2, version 2), bau/04 q5 the
///   orange (version 3)). Fails with "(pack not rebuilt after SK-164?)" on an older pack.
/// - `testFlowersLesson7ToReward`: cay/07 (rebuilt) from Khởi động to Thưởng, every answer right on
///   the first try (`ExplorerBatch.playToReward`). Shots `sk164-c7-*`. Since SK-165 its Chơi is
///   the mango `cycle` board (`playToReward` plays either).
///
/// Every other Explorer basket is swept by `ExplorerBatch.openPlay` (`SK161`/`SK162`/`SK163`
/// `…OpensItsPlay`, same probe) and by `OneBasketBubbleFitTests` (unit, every line of every
/// basket, three machines). Muted (`SKApp.make()`), Reduce Motion. Run once on iPhone 16.
@MainActor
final class SK164ExplorerDebtUITests: XCTestCase {
    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = true
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK164() throws {
        let rebuilt = "(pack not rebuilt after SK-164?)"
        let animals = SK161ExplorerE1UITests.animalsKey, habitats = SK162ExplorerE2UITests.habitatsKey
        let body = SK162ExplorerE2UITests.bodyKey, plants = SK163ExplorerE3UITests.plantsKey
        let land = SK163ExplorerE3UITests.landKey, sky = SK163ExplorerE3UITests.skyKey

        // P: gn/01 the Wild group's `fact` carries q5's sign (K10); gn/04 q6 hint; noi/04 key
        // points 1–2 join their Học boxes; noi/05 the Deep sea sentence says one thing.
        XCTAssertTrue(facts(try lesson(animals, 1)).contains("Wild animals, like doucs, find their own food."), "gn/01 fact \(rebuilt)")
        let dolphin = try XCTUnwrap(try lesson(animals, 4).item("q6"), "gn/04: q6")
        XCTAssertEqual(text(dolphin.raw["hint"]), "Remember how fish breathe.", "gn/04 q6 hint \(rebuilt)")
        XCTAssertTrue(facts(try lesson(animals, 4)).contains("A dolphin comes up to breathe air."), "gn/04 fact \(rebuilt)")
        XCTAssertEqual(Array(try lesson(habitats, 4).keyPoints.prefix(2)), ["Mangrove water is salty.", "Swamp water is fresh, like a pond."],
                       "noi/04 key points 1–2 \(rebuilt)")
        XCTAssertTrue(sentences(try lesson(habitats, 5)).contains("The deep sea is dark and cold."), "noi/05 Deep sea \(rebuilt)")

        // Q: ct/01, ct/03, ct/05, ct/06.
        XCTAssertTrue(facts(try lesson(body, 1)).contains("Your hair is like a cat's fur."), "ct/01 fact \(rebuilt)")
        XCTAssertEqual(try lesson(body, 3).keyPoints.dropFirst().first, "Your heart pumps blood.", "ct/03 key point 2 \(rebuilt)")
        let senses = try lesson(body, 5)
        XCTAssertTrue(sentences(senses).contains("Your eyes see colour and shape."), "ct/05 See \(rebuilt)")
        XCTAssertEqual(trayLabel(senses, "tray_lightning"), "Lightning", "ct/05 Chơi: the Lightning card \(rebuilt)")
        XCTAssertNil(trayLabel(senses, "tray_red_light"), "ct/05 Chơi: the Red light card left \(rebuilt)")
        XCTAssertEqual(ExplorerBatch.play(senses)["version"] as? Int, 2, "ct/05 Chơi version 2 \(rebuilt)")
        let taste = try lesson(body, 6)
        let pho = (texts(taste.raw, "en") + texts(taste.raw, "vi")).filter {
            $0.range(of: "\\b(phở|pho)\\b", options: [.regularExpression, .caseInsensitive]) != nil
        }
        XCTAssertEqual(pho, [], "ct/06: no line the child hears or reads says phở \(rebuilt)")

        // R: cay/01, cay/05, cay/07 (rebuilt; key point 3 from R vòng 2), nui/06 q5, bau/01 q5, bau/04 q5.
        XCTAssertTrue(facts(try lesson(plants, 1)).contains("A jackfruit holds lots of big seeds."), "cay/01 fact \(rebuilt)")
        let food = try lesson(plants, 5)
        XCTAssertTrue(facts(food).contains("Water spinach stems are hollow inside."), "cay/05 fact \(rebuilt)")
        let spinach = try XCTUnwrap(food.item("q2"), "cay/05: q2")
        XCTAssertEqual(spinach.prompt, "We eat water spinach stems and leaves.", "cay/05 q2 \(rebuilt)")
        XCTAssertEqual(spinach.raw["version"] as? Int, 2, "cay/05 q2 version 2 \(rebuilt)")
        let flowers = try lesson(plants, 7)
        XCTAssertEqual(flowers.keyPoints.last, "Petals are big and soft.", "cay/07 key point 3 \(rebuilt)")
        XCTAssertEqual(flowers.keyPoints.count, 3, "cay/07: three key points")
        let petals = try XCTUnwrap(flowers.item("q3"), "cay/07: q3")
        // SK-170 (C vòng 1): "hard and grey" gave the answer away → "soft and yellow", version 3
        // (SK170SmallDebtUITests checks the new text).
        XCTAssertEqual(petals.prompt, "These petals are soft and yellow.", "cay/07 q3 (pack not rebuilt after SK-170?)")
        XCTAssertFalse(petals.isTrue, "cay/07 q3 is false")
        XCTAssertEqual(petals.raw["version"] as? Int, 3, "cay/07 q3 version 3 (pack not rebuilt after SK-170?)")
        let colours = try XCTUnwrap(flowers.item("q5"), "cay/07: q5")
        XCTAssertEqual(colours.prompt, "Which picture shows flowers of many colours?", "cay/07 q5 \(rebuilt)")
        XCTAssertEqual(Set(colours.optionKeys), ["q5_pumpkin_flower", "q5_hibiscus", "q5_bed"], "cay/07 q5 options \(rebuilt)")
        XCTAssertEqual(colours.rightKeys, ["q5_bed"], "cay/07 q5: right answer the flower bed")
        XCTAssertEqual(colours.raw["version"] as? Int, 2, "cay/07 q5 version 2 \(rebuilt)")
        let cave = try XCTUnwrap(try lesson(land, 6).item("q5"), "nui/06: q5")
        XCTAssertEqual(cave.rightKeys, ["q5_stalactites"], "nui/06 q5: the stalactites \(rebuilt)")
        XCTAssertEqual(cave.raw["version"] as? Int, 3, "nui/06 q5 version 3 \(rebuilt)")
        let cupboard = try XCTUnwrap(try lesson(sky, 1).item("q5"), "bau/01: q5")
        XCTAssertEqual(cupboard.prompt, "Plants grow well in a dark cupboard.", "bau/01 q5 rebuilt \(rebuilt)")
        XCTAssertEqual(cupboard.format, "true_false", "bau/01 q5 is true_false")
        XCTAssertFalse(cupboard.isTrue, "bau/01 q5 is false")
        XCTAssertEqual(cupboard.raw["version"] as? Int, 2, "bau/01 q5 version 2 \(rebuilt)")
        let moon = try XCTUnwrap(try lesson(sky, 4).item("q5"), "bau/04: q5")
        XCTAssertEqual(moon.raw["version"] as? Int, 3, "bau/04 q5 version 3 \(rebuilt)")
        let orange = (moon.raw["options"] as? [[String: Any]] ?? []).first { $0["key"] as? String == "q5_ball" }
        XCTAssertEqual(text(orange?["label"]), "round orange", "bau/04 q5: the ball is an orange \(rebuilt)")
    }

    // MARK: One lesson to Thưởng

    func testFlowersLesson7ToReward() throws {
        let flowers = try lesson(SK163ExplorerE3UITests.plantsKey, 7)
        XCTAssertEqual(flowers.item("q5")?.raw["version"] as? Int, 2, "cay/07 q5 rebuilt (pack not rebuilt after SK-164?)")
        ExplorerBatch.playToReward(flowers, test: self, shots: "sk164-c7", name: "cay/07")
    }

    // MARK: Long basket names

    func testLongBasketNamesPrintWholeInVietnamese() throws {
        let cases: [(slug: String, tag: String, profile: String)] = [
            ("con-vat-an-gi", "gn6-vi", "YES"),
            ("dong-co-xavan", "noi6-vi", "YES"),
            ("con-vat-an-gi", "gn6-vi-first", "vi_first"),
        ]
        for (slug, tag, profile) in cases {
            let lesson = try pack.lesson(slug)
            let play = ExplorerBatch.play(lesson)
            XCTAssertEqual(play["type"] as? String, "sort_into_groups", "\(slug) plays baskets")
            let app = SKApp.make()
            app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                                   "-SKTestProfile", profile, "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                                   "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
                + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
            app.launch()
            let groups = Set(lesson.sortCards.map(\.group))
            guard ExplorerBatch.waitAnyBasket(app, groups) else {
                XCTFail("\(slug): no basket of \(groups.sorted()); \(A2Lesson.screenNow(app))")
                app.terminate()
                continue
            }
            usleep(PlayDrag.settle)
            let cut = ExplorerBatch.bubbleCut(app, name: "\(slug) \(profile)")
            XCTAssertTrue(cut.isEmpty, cut.joined(separator: "; "))
            let first = A2Lesson.element(app, "lesson.play.message.first").value as? String ?? "?"
            let second = A2Lesson.element(app, "lesson.play.message.second")
            let secondValue = second.exists ? (second.value as? String ?? "?") : "none"
            let longest = A2Lesson.element(app, "lesson.play.message.longest").value as? String ?? "?"
            print("SK164 bubble \(slug) \(profile): first \(first) · second \(secondValue) · longest \(longest)")
            if profile == "YES" {
                XCTAssertTrue(first.contains("second=true"), "\(slug): 'Cả hai' shows the VI line")
            }
            PackPlay.shot(self, "sk164-play-\(tag)")
            app.terminate()
        }
    }

    // MARK: Helpers

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }

    /// The EN text of a `{"en": …, "vi": …}` value.
    private func text(_ value: Any?) -> String? { (value as? [String: Any])?["en"] as? String }

    /// Every `language` line of a lesson (`{"en": …, "vi": …}` anywhere in it), the unread
    /// `examples` left out.
    private func texts(_ value: Any, _ language: String) -> [String] {
        if let object = value as? [String: Any] {
            let own = (object[language] as? String).map { [$0] } ?? []
            return own + object.filter { $0.key != "examples" }.values.flatMap { texts($0, language) }
        }
        if let array = value as? [Any] { return array.flatMap { texts($0, language) } }
        return []
    }

    private func groups(_ lesson: Pack.Lesson) -> [[String: Any]] {
        let explore = lesson.learn.first { $0["type"] as? String == "explore_groups" }
        return explore?["groups"] as? [[String: Any]] ?? []
    }

    /// The EN `fact` and `sentence` of every Học group.
    private func facts(_ lesson: Pack.Lesson) -> [String] { groups(lesson).compactMap { text($0["fact"]) } }
    private func sentences(_ lesson: Pack.Lesson) -> [String] { groups(lesson).compactMap { text($0["sentence"]) } }

    /// The EN label of the Chơi card `key` (nil: no such card).
    private func trayLabel(_ lesson: Pack.Lesson, _ key: String) -> String? {
        let items = ExplorerBatch.play(lesson)["items"] as? [[String: Any]] ?? []
        return text(items.first { $0["key"] as? String == key }?["label"])
    }
}
