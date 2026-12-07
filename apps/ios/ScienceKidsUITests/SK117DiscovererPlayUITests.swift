import XCTest

/// SK-117 lô 1–2 on the built pack the app embeds (`content/.build/pack`, `44778bfee12d`):
/// Discoverer *Oceans* (`new-oceans`, slug `dai-duong`, 8 lessons) and *Water changes state*
/// (`introduction-to-states-of-matter-and-changing-states`, slug `nuoc-doi-dang`, 7 lessons) lost
/// the old tray for the new Chơi (baskets or `arrange_board`).
///
/// - `testOceansLesson8RowToReward`: *dai-duong* lesson 8 (capstone, `row` of 6 places, one fixed)
///   from Khởi động to Thưởng: the board right at the first check, the quiz all right, Tổng kết.
/// - `testWaterLesson6StackToReward`: *nuoc-doi-dang* lesson 6 (`stack` of 3 tiers on a background
///   picture) to Thưởng. The picture is hidden from VoiceOver, so it is checked in the pack and
///   by eye on the shot `sk117-w6-00-board`.
/// - `testEveryLessonOfBothTopicsOpensItsPlay`: the 15 lessons, opened right at Chơi
///   (`-SKOpenAtPlay`): every one shows its baskets or its board (no lesson skips Chơi any more,
///   which is what an old tray did after SK-078); the pack's `play` of each is one of the two.
///
/// SK-117 lô 3 (pack `a4640f32a8dd`, 05/12): Discoverer #7 *The Solar System* (`new-solar-system`,
/// slug `he-mat-troi`, 8 lessons).
///
/// - `testSolarLesson4CycleToReward`: lesson 4 *The Moon: full and crescent* (`cycle` board) to
///   Thưởng.
/// - `testSolarLesson8ThreeBasketsToReward`: lesson 8 (capstone, `sort_into_groups` with three
///   baskets) to Thưởng: every card into its basket, the quiz all right, Tổng kết.
/// - `testEverySolarLessonOpensItsPlay`: the 8 lessons opened right at Chơi, each shows its baskets
///   or its board (no tray left).
///
/// SK-117 lô 4 and lô 5 (pack `8c007520b447`, 06/12, lượt 10): the last 13 trays; with them
/// Discoverer is 97/97 on the new Chơi (`ContentPackTests.builtPackDiscovererHasNoBuildTray`).
/// Lô 4: *Earth's surface* (`new-earth-surface`) lessons 3, 5 · *Dinosaurs* (`new-dinosaurs`)
/// lessons 1, 5 · *Breathing* (`new-breathing`) lessons 2, 3. Lô 5: *Brain* (`new-brain`) lesson 2 ·
/// *Weather* (`new-weather`) lesson 4 · *Rocks and soils* (`rocks-and-soils`) lessons 3, 12, 13,
/// 14 · *Rivers and lakes* (`new-rivers-and-lakes`) lesson 7.
///
/// - `testDinosaursLesson5AxisSixToReward`: *khung-long* lesson 5 (`axis` of 6 places, staggered)
///   to Thưởng; before the check every card name, in the bank and in its place, prints whole at
///   0.85 (the SK-116 probe, `SK116ArrangeLabelsUITests.seenWhole`): the six-place axis kept (pm
///   lượt 10, `row` the fallback).
/// - `testRocksLesson14StackFiveToReward`: *da-va-dat* lesson 14 (`stack` of 5 tiers on a
///   background picture) to Thưởng; every tier's picture probe `ok` (shows whole).
/// - `testEveryBatch4LessonOpensItsPlay` (6 lessons), `testEveryBatch5LessonOpensItsPlay` (7):
///   each opened right at Chơi shows its baskets or its board.
///
/// SK-131 (pack `2e2a56aee253`, 07/12): *Earth's surface* (`new-earth-surface`, bundled) rewritten
/// to the K1–K16 rubric (SK-125 lô 1; words, hints, one card of q2 in lessons 1 and 4, two
/// lesson 3 and four lesson 4 words left).
///
/// - `testEarthLesson3StackToReward`: lesson 3 *Inside the Earth* (`stack` of 3 tiers on a
///   background picture) from Khởi động to Thưởng.
/// - `testEarthLesson4BasketsToReward`: lesson 4 *Volcanoes* (two baskets; q2 bank with the new
///   card, q4 `multi_choice` with a renamed choice) to Thưởng.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK117DiscovererPlayUITests: XCTestCase {
    static let oceansKey = "new-oceans"
    static let waterKey = "introduction-to-states-of-matter-and-changing-states"
    static let solarKey = "new-solar-system"
    /// Lô 4 and lô 5: (syllabus key, lesson numbers, shot tag).
    static let batch4: [(String, [Int], String)] = [
        ("new-earth-surface", [3, 5], "es"), ("new-dinosaurs", [1, 5], "dn"), ("new-breathing", [2, 3], "br"),
    ]
    static let batch5: [(String, [Int], String)] = [
        ("new-brain", [2], "bn"), ("new-weather", [4], "wt"), ("rocks-and-soils", [3, 12, 13, 14], "rs"),
        ("new-rivers-and-lakes", [7], "rl"),
    ]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testOceansLesson8RowToReward() throws {
        let lesson = try lesson(Self.oceansKey, 8)
        XCTAssertEqual(lesson.playLayout, "row", "dai-duong lesson 8 plays a row board")
        XCTAssertEqual(slotCount(lesson), 6, "dai-duong lesson 8: 6 places")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        playToReward(lesson, shotPrefix: "sk117-o8")
    }

    func testWaterLesson6StackToReward() throws {
        let lesson = try lesson(Self.waterKey, 6)
        XCTAssertEqual(lesson.playLayout, "stack", "nuoc-doi-dang lesson 6 plays a stack board")
        XCTAssertNotNil(play(lesson)["background_image"], "nuoc-doi-dang lesson 6: the stack has a background picture")
        playToReward(lesson, shotPrefix: "sk117-w6")
    }

    func testSolarLesson4CycleToReward() throws {
        let lesson = try lesson(Self.solarKey, 4)
        XCTAssertEqual(lesson.playLayout, "cycle", "he-mat-troi lesson 4 plays a cycle board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        playToReward(lesson, shotPrefix: "sk117-s4")
    }

    func testSolarLesson8ThreeBasketsToReward() throws {
        let lesson = try lesson(Self.solarKey, 8)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "he-mat-troi lesson 8 plays baskets")
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertEqual(groups.count, 3, "he-mat-troi lesson 8: three baskets, got \(groups.sorted())")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in groups.sorted() {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "basket \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-s8-00-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk117-s8")
    }

    func testEverySolarLessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay([(Self.solarKey, 8)], tag: { _ in "s" }), 8, "8 lessons opened")
    }

    func testEveryLessonOfBothTopicsOpensItsPlay() throws {
        let seen = openEveryPlay([(Self.oceansKey, 8), (Self.waterKey, 7)], tag: { $0 == Self.oceansKey ? "o" : "w" })
        XCTAssertEqual(seen, 15, "15 lessons opened")
    }

    // MARK: Lô 4 and lô 5

    func testDinosaursLesson5AxisSixToReward() throws {
        let lesson = try lesson("new-dinosaurs", 5)
        XCTAssertEqual(lesson.playLayout, "axis", "khung-long lesson 5 plays an axis board")
        XCTAssertEqual(slotCount(lesson), 6, "khung-long lesson 5: 6 places")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-d5-00-board")
        let bank = probes(app, suffix: ".name", prefix: "lesson.arrange.card.")
        XCTAssertGreaterThan(bank.count, 0, "name probes on the bank (is -SKPlayProbe on?), \(lesson.arrangeCards.count) cards")
        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-d5-01-board-filled")
        let places = probes(app, suffix: ".name", prefix: "lesson.arrange.slot.")
        XCTAssertGreaterThan(places.count, 0, "name probes on the places")
        let cut = (bank + places).filter { !SK116ArrangeLabelsUITests.seenWhole($0.value) }
        XCTAssertTrue(cut.isEmpty, "names cut on the six-place axis:\n" + cut.map { "\($0.id) \($0.value)" }.joined(separator: "\n"))
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))")
        check.tap()
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)
        quizToReward(lesson, in: app, shotPrefix: "sk117-d5")
    }

    func testRocksLesson14StackFiveToReward() throws {
        let lesson = try lesson("rocks-and-soils", 14)
        XCTAssertEqual(lesson.playLayout, "stack", "da-va-dat lesson 14 plays a stack board")
        XCTAssertEqual(slotCount(lesson), 5, "da-va-dat lesson 14: 5 tiers")
        XCTAssertNotNil(play(lesson)["background_image"], "da-va-dat lesson 14: the stack has a background picture")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-r14-00-board")
        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-r14-01-board-filled")
        let pictures = probes(app, suffix: ".picture", prefix: "lesson.arrange.slot.")
        XCTAssertEqual(pictures.count, 5, "a picture probe per stack tier")
        let short = pictures.filter { !$0.value.hasPrefix("ok") }
        XCTAssertTrue(short.isEmpty, "stack pictures not whole: \(short)")
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.isEnabled, "every tier filled; \(A2Lesson.screenNow(app))")
        check.tap()
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)
        quizToReward(lesson, in: app, shotPrefix: "sk117-r14")
    }

    // MARK: SK-131

    func testEarthLesson3StackToReward() throws {
        let lesson = try lesson("new-earth-surface", 3)
        XCTAssertEqual(lesson.playLayout, "stack", "be-mat-trai-dat lesson 3 plays a stack board")
        playToReward(lesson, shotPrefix: "sk131-e3")
    }

    func testEarthLesson4BasketsToReward() throws {
        let lesson = try lesson("new-earth-surface", 4)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "be-mat-trai-dat lesson 4 plays baskets")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "multi_choice" }, "be-mat-trai-dat lesson 4 has a multi_choice question")
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertFalse(groups.isEmpty, "be-mat-trai-dat lesson 4: cards in baskets")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in groups.sorted() {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "basket \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk131-e4-00-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk131-e4")
    }

    func testEveryBatch4LessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay(lessonsOf: Self.batch4), 6, "6 lessons of lô 4 opened")
    }

    func testEveryBatch5LessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay(lessonsOf: Self.batch5), 7, "7 lessons of lô 5 opened")
    }

    // MARK: Helpers

    /// The given lessons of the topics opened right at Chơi. Returns how many.
    private func openEveryPlay(lessonsOf batch: [(String, [Int], String)]) -> Int {
        var seen = 0
        for (key, numbers, tag) in batch {
            for number in numbers {
                guard let lesson = pack.lessons(ofTopic: key).first(where: { $0.number == number })?.lesson else {
                    XCTFail("lesson \(number) of \(key) is not in content/.build/pack")
                    continue
                }
                if openPlay(lesson, name: "\(key)/\(number) \(lesson.slug)", shot: "sk117-play-\(tag)\(number)") { seen += 1 }
            }
        }
        return seen
    }

    /// One lesson opened right at Chơi: its baskets or its board. False when it has neither.
    @discardableResult
    private func openPlay(_ lesson: Pack.Lesson, name: String, shot: String) -> Bool {
        let type = play(lesson)["type"] as? String
        XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")")
        let app = launchAtPlay(lesson)
        defer { app.terminate() }
        if type == "arrange_board" {
            guard A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20) else {
                XCTFail("\(name): no board; \(A2Lesson.screenNow(app))"); return false
            }
            XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 5),
                          "\(name): no check; \(A2Lesson.screenNow(app))")
        } else {
            let group = lesson.sortCards.first?.group ?? ""
            XCTAssertFalse(group.isEmpty, "\(name): no card in the baskets")
            guard app.buttons["lesson.sort.basket.\(group)"].firstMatch.waitForExistence(timeout: 20) else {
                XCTFail("\(name): no basket \(group); \(A2Lesson.screenNow(app))"); return false
            }
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, shot)
        return true
    }

    /// The SK-116 probes (`-SKPlayProbe YES`): (identifier, value) of every element whose
    /// identifier starts with `prefix` and ends with `suffix`.
    private func probes(_ app: XCUIApplication, suffix: String, prefix: String) -> [(id: String, value: String)] {
        let query = app.descendants(matching: .any)
            .matching(NSPredicate(format: "identifier BEGINSWITH %@ AND identifier ENDSWITH %@", prefix, suffix))
        return query.allElementsBoundByIndex.map { ($0.identifier, $0.value as? String ?? "") }
    }

    /// Every lesson of the topics opened right at Chơi: its baskets or its board. Returns how many.
    private func openEveryPlay(_ topics: [(String, Int)], tag: (String) -> String) -> Int {
        var seen = 0
        for (key, count) in topics {
            let lessons = pack.lessons(ofTopic: key)
            XCTAssertEqual(lessons.map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
            for (number, lesson) in lessons {
                let name = "\(key)/\(number) \(lesson.slug)"
                let type = play(lesson)["type"] as? String
                XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")")
                let app = launchAtPlay(lesson)
                if type == "arrange_board" {
                    XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20),
                                  "\(name): no board; \(A2Lesson.screenNow(app))")
                    XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 5),
                                  "\(name): no check; \(A2Lesson.screenNow(app))")
                } else {
                    let group = lesson.sortCards.first?.group ?? ""
                    XCTAssertFalse(group.isEmpty, "\(name): no card in the baskets")
                    XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].firstMatch.waitForExistence(timeout: 20),
                                  "\(name): no basket \(group); \(A2Lesson.screenNow(app))")
                }
                usleep(PlayDrag.settle)
                PackPlay.shot(self, "sk117-play-\(tag(key))\(number)")
                app.terminate()
                seen += 1
            }
        }
        return seen
    }

    /// Khởi động, Học, the board right at the first check, the quiz all right, Tổng kết, Thưởng.
    private func playToReward(_ lesson: Pack.Lesson, shotPrefix: String) {
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "\(shotPrefix)-00-board")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "\(shotPrefix)-01-board-filled")
        quizToReward(lesson, in: app, shotPrefix: shotPrefix)
    }

    /// The quiz all right, Tổng kết, Thưởng.
    private func quizToReward(_ lesson: Pack.Lesson, in app: XCUIApplication, shotPrefix: String) {
        A2Lesson.waitQuiz(app)
        for (index, item) in lesson.quiz.enumerated() {
            PackPlay.answerRight(item, in: app)
            if item.format == "order_sequence" { PackPlay.shot(self, "\(shotPrefix)-02-quiz-order-q\(index + 1)") }
            A2Lesson.next(app)
        }
        A2Lesson.throughRecap(app)
        PackPlay.shot(self, "\(shotPrefix)-03-reward")
        app.terminate()
    }

    private func launchAtPlay(_ lesson: Pack.Lesson) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        return app
    }

    private func play(_ lesson: Pack.Lesson) -> [String: Any] { lesson.raw["play"] as? [String: Any] ?? [:] }

    private func slotCount(_ lesson: Pack.Lesson) -> Int { (play(lesson)["slots"] as? [Any])?.count ?? 0 }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }
}
