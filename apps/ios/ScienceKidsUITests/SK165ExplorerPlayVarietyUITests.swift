import XCTest

/// SK-165 (đa dạng dạng Chơi Explorer, ios-dev 11/12) on the built pack the app embeds
/// (`content/.build/pack`). Three Explorer lessons trade their baskets for an `arrange_board`,
/// one place at a time (the engine already had `row`, `cycle`, `axis`; no app change):
/// - `cay/07` *Hoa nhiều màu, nhiều hình* (`hoa-nhieu-mau-nhieu-hinh`): `cycle`, the mango tree's
///   life, five places, the seed fixed.
/// - `tt/03` *Mùa thu và mùa đông* (`mua-thu-va-mua-dong`): `axis` cold → hot (phương án B), three
///   cards, no fixed place, `axis.ends` Cold · Lạnh / Hot · Nóng (Explorer draws the wedge and its two dots,
///   not the words: see the ticket, "ios-dev (11/12)").
/// - `lon/04` *Con vật đổi hình dạng* (`con-vat-doi-hinh-dang`): `row`, a frog's life, five
///   places, the eggs fixed.
///
/// - `testPackRebuiltForSK165`: no app; the three Chơi blocks in the pack (type, layout, version
///   2, the places' answers in order, the fixed place, `messages.start` / `done`, tt/03's axis
///   ends; tt/03's `start` / `done` not yet), and no basket left in them. Fails with "(pack not rebuilt after SK-165?)" before.
/// - `testMangoCycleToReward`, `testColdToHotAxisToReward`, `testFrogRowToReward`: each lesson
///   from Khởi động to Thưởng, all right on the first try (`ExplorerBatch.playToReward`: the board
///   one place at a time, its bubble whole at the start and once done). Shots `sk165-c7-*`,
///   `sk165-t3-*`, `sk165-l4-*` (`-01-board` is the Chơi screen).
/// - `testBoardBubblesPrintWholeInVietnamese`: each board opened right at Chơi in "Cả hai"
///   (`-SKTestProfile YES`), tt/03 again in "Tiếng Việt" (`vi_first`): the bubble's EN and VI
///   lines print whole (`lesson.play.message.first` / `.second`, `fit85=whole`) at the start,
///   after each of two wrong cards (the card's `feedback`, then whatever the second wrong tap
///   says), and once the board is done (`messages.done`). Shots `sk165-play-<tag>-start`,
///   `-wrong`, `-done`.
/// - `testGrowingLesson2CalfQuestionShot`: SK-164 debt (Quyết định (d)): `lon/02` played to its q2
///   ("Which one is all grown up?"), the shot `sk165-l2-q2-calf` shows `q2_calf` in the app.
///
/// Muted (`SKApp.make()`), Reduce Motion. Run once on iPhone 16.
@MainActor
final class SK165ExplorerPlayVarietyUITests: XCTestCase {
    private var pack: Pack!

    /// (topic key, number, name, shot tag, layout, the places' answers in board order, fixed place).
    private static let boards: [(topic: String, number: Int, name: String, tag: String, layout: String, answers: [String], fixed: [String])] = [
        (SK163ExplorerE3UITests.plantsKey, 7, "cay/07", "c7", "cycle",
         ["arrange_seed", "arrange_young", "arrange_tree", "arrange_flowers", "arrange_mango"], ["arrange_s1"]),
        (SK162ExplorerE2UITests.weatherKey, 3, "tt/03", "t3", "axis",
         ["arrange_winter", "arrange_autumn", "arrange_sunny"], []),
        (SK163ExplorerE3UITests.growingKey, 4, "lon/04", "l4", "row",
         ["arrange_eggs", "arrange_tadpole", "arrange_tadpole_legs", "arrange_froglet", "arrange_frog"], ["arrange_s1"]),
    ]

    override func setUp() async throws {
        continueAfterFailure = true
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK165() throws {
        let rebuilt = "(pack not rebuilt after SK-165?)"
        for board in Self.boards {
            let lesson = try lesson(board.topic, board.number)
            let play = ExplorerBatch.play(lesson)
            let name = board.name
            XCTAssertEqual(play["type"] as? String, "arrange_board", "\(name) Chơi is an arrange_board \(rebuilt)")
            XCTAssertEqual(play["layout"] as? String, board.layout, "\(name) layout \(rebuilt)")
            XCTAssertEqual(play["version"] as? Int, 2, "\(name) Chơi version 2 \(rebuilt)")
            XCTAssertNil(play["items"], "\(name): no basket card left \(rebuilt)")
            XCTAssertNil(play["groups"], "\(name): no basket left \(rebuilt)")
            let slots = play["slots"] as? [[String: Any]] ?? []
            XCTAssertEqual(slots.compactMap { $0["answer"] as? String }, board.answers, "\(name): the places' answers in order \(rebuilt)")
            XCTAssertEqual(play["fixed"] as? [String] ?? [], board.fixed, "\(name): fixed place \(rebuilt)")
            let cards = Set((play["cards"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String })
            XCTAssertEqual(cards, Set(board.answers), "\(name): one card per place")
            // Every card a child puts has a `feedback` (EN and VI): the app reads it on a wrong tap.
            let fixedCards = Set(slots.filter { board.fixed.contains($0["key"] as? String ?? "") }.compactMap { $0["answer"] as? String })
            for card in play["cards"] as? [[String: Any]] ?? [] where !fixedCards.contains(card["key"] as? String ?? "") {
                let feedback = card["feedback"] as? [String: Any]
                XCTAssertNotNil(feedback?["en"] as? String, "\(name) \(card["key"] ?? "?"): feedback EN")
                XCTAssertNotNil(feedback?["vi"] as? String, "\(name) \(card["key"] ?? "?"): feedback VI")
            }
        }

        let flowers = try lesson(SK163ExplorerE3UITests.plantsKey, 7)
        XCTAssertEqual(message(flowers, "start"), "The seed comes first. What is next?", "cay/07 start \(rebuilt)")
        XCTAssertEqual(message(flowers, "done"), "Great! Fruit holds seeds. Plants start again.", "cay/07 done \(rebuilt)")
        XCTAssertEqual(cardLabel(flowers, "arrange_flowers"), "Mango flowers", "cay/07 card Mango flowers \(rebuilt)")

        let autumn = try lesson(SK162ExplorerE2UITests.weatherKey, 3)
        // Phương án B (phiên chính 11/12): cold → hot. The `start` / `done` lines are left out
        // until content-editor's new words are in the md.
        let ends = ((ExplorerBatch.play(autumn)["axis"] as? [String: Any])?["ends"] as? [String: Any]) ?? [:]
        XCTAssertEqual((ends["low"] as? [String: Any])?["en"] as? String, "Cold", "tt/03 axis low \(rebuilt)")
        XCTAssertEqual((ends["low"] as? [String: Any])?["vi"] as? String, "Lạnh", "tt/03 axis low VI \(rebuilt)")
        XCTAssertEqual((ends["high"] as? [String: Any])?["en"] as? String, "Hot", "tt/03 axis high \(rebuilt)")
        XCTAssertEqual((ends["high"] as? [String: Any])?["vi"] as? String, "Nóng", "tt/03 axis high VI \(rebuilt)")
        XCTAssertEqual(cardLabel(autumn, "arrange_winter"), "Winter day", "tt/03 card Winter day \(rebuilt)")

        let frogs = try lesson(SK163ExplorerE3UITests.growingKey, 4)
        XCTAssertEqual(message(frogs, "start"), "Frog eggs come first. What is next?", "lon/04 start \(rebuilt)")
        XCTAssertEqual(message(frogs, "done"), "Great! A frog changes as it grows.", "lon/04 done \(rebuilt)")
        XCTAssertEqual(cardLabel(frogs, "arrange_froglet"), "Young frog", "lon/04 card Young frog \(rebuilt)")
    }

    // MARK: Each lesson to Thưởng

    func testMangoCycleToReward() throws { try toReward(0) }
    func testColdToHotAxisToReward() throws { try toReward(1) }
    func testFrogRowToReward() throws { try toReward(2) }

    private func toReward(_ index: Int, file: StaticString = #filePath, line: UInt = #line) throws {
        let board = Self.boards[index]
        let lesson = try lesson(board.topic, board.number)
        XCTAssertEqual(ExplorerBatch.play(lesson)["layout"] as? String, board.layout,
                       "\(board.name) plays \(board.layout) (pack not rebuilt after SK-165?)", file: file, line: line)
        ExplorerBatch.playToReward(lesson, test: self, shots: "sk165-\(board.tag)", name: board.name, file: file, line: line)
    }

    // MARK: The bubble, VI

    func testBoardBubblesPrintWholeInVietnamese() throws {
        let cases: [(index: Int, profile: String)] = [(0, "YES"), (1, "YES"), (2, "YES"), (1, "vi_first")]
        for (index, profile) in cases {
            let board = Self.boards[index]
            let lesson = try lesson(board.topic, board.number)
            let cards = lesson.arrangeCards
            let name = "\(board.name) \(profile)"
            let tag = profile == "YES" ? board.tag : "\(board.tag)-\(profile)"
            guard ExplorerBatch.play(lesson)["type"] as? String == "arrange_board", cards.count >= 3 else {
                XCTFail("\(name): no arrange_board with three cards (pack not rebuilt after SK-165?)")
                continue
            }
            let app = SKApp.make()
            app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                                   "-SKTestProfile", profile, "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                                   "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
                + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
            app.launch()
            guard app.buttons["lesson.arrange.card.\(cards[0])"].firstMatch.waitForExistence(timeout: 20) else {
                XCTFail("\(name): no board card \(cards[0]); \(A2Lesson.screenNow(app))")
                app.terminate()
                continue
            }
            usleep(PlayDrag.settle)
            var problems = ExplorerBatch.arrangeBubbleCut(app, name: "\(name) start")
            if profile == "YES" {
                let first = A2Lesson.element(app, "lesson.play.message.first").value as? String ?? ""
                XCTAssertTrue(first.contains("second=true"), "\(name): 'Cả hai' shows the VI line")
            }
            PackPlay.shot(self, "sk165-play-\(tag)-start")

            // Two wrong cards for the lit place (the first free one): each hops back, the bubble
            // says the card's `feedback` (the second may light the right card).
            for wrong in cards.dropFirst().prefix(2) {
                let card = app.buttons["lesson.arrange.card.\(wrong)"].firstMatch
                guard card.waitForExistence(timeout: 5), card.isHittable else {
                    problems.append("\(name): wrong card \(wrong) not on screen")
                    continue
                }
                card.tap()
                usleep(PlayDrag.settle * 2)
                problems += ExplorerBatch.arrangeBubbleCut(app, name: "\(name) after \(wrong)")
                PackPlay.shot(self, "sk165-play-\(tag)-wrong-\(wrong)")
            }

            PlayDrag.arrangeAll(app, cards, slug: lesson.slug, tapDone: false)
            usleep(PlayDrag.settle)
            problems += ExplorerBatch.arrangeBubbleCut(app, name: "\(name) done")
            PackPlay.shot(self, "sk165-play-\(tag)-done")
            XCTAssertTrue(problems.isEmpty, problems.joined(separator: "; "))
            app.terminate()
        }
    }

    // MARK: SK-164 debt: lon/02 q2_calf in the app

    func testGrowingLesson2CalfQuestionShot() throws {
        let born = try lesson(SK163ExplorerE3UITests.growingKey, 2)
        let grown = try XCTUnwrap(born.item("q2"), "lon/02: q2")
        XCTAssertEqual(grown.prompt, "Which one is all grown up?", "lon/02 q2 (pack not rebuilt after SK-163?)")
        XCTAssertTrue(grown.optionKeys.contains("q2_calf"), "lon/02 q2 has the calf, got \(grown.optionKeys)")
        XCTAssertEqual(ExplorerBatch.play(born)["type"] as? String, "sort_into_groups", "lon/02 plays baskets")

        let app = PackPlay.launch(openLesson: born.id)
        defer { app.terminate() }
        for item in born.warmup {
            ExplorerBatch.answerRight(item, in: app)
            ExplorerBatch.next(app)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 10), "lon/02 Học; \(A2Lesson.screenNow(app))")
        A2Lesson.learn(app)
        let groups = Set(born.sortCards.map(\.group))
        XCTAssertTrue(ExplorerBatch.waitAnyBasket(app, groups), "lon/02: a basket; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PlayDrag.sortAll(app, born.sortCards, slug: born.slug)
        ExplorerBatch.waitQuiz(app, born.slug)
        for item in born.quiz {
            if item.key == "q2" {
                let calf = app.buttons["lesson.choice.q2_calf"].firstMatch
                XCTAssertTrue(calf.waitForExistence(timeout: 10), "lon/02 q2: the calf option; \(A2Lesson.screenNow(app))")
                usleep(PlayDrag.settle)
                XCTAssertTrue(calf.isHittable, "lon/02 q2: the calf option on screen")
                PackPlay.shot(self, "sk165-l2-q2-calf")
                return
            }
            ExplorerBatch.answerRight(item, in: app)
            ExplorerBatch.next(app)
        }
        XCTFail("lon/02: q2 not reached")
    }

    // MARK: Helpers

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }

    /// The EN text of the Chơi message `key` (`start`, `done`).
    private func message(_ lesson: Pack.Lesson, _ key: String) -> String? {
        ((ExplorerBatch.play(lesson)["messages"] as? [String: Any])?[key] as? [String: Any])?["en"] as? String
    }

    /// The EN label of the board card `key`.
    private func cardLabel(_ lesson: Pack.Lesson, _ key: String) -> String? {
        let cards = ExplorerBatch.play(lesson)["cards"] as? [[String: Any]] ?? []
        return (cards.first { $0["key"] as? String == key }?["label"] as? [String: Any])?["en"] as? String
    }
}
