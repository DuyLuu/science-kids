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
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK117DiscovererPlayUITests: XCTestCase {
    static let oceansKey = "new-oceans"
    static let waterKey = "introduction-to-states-of-matter-and-changing-states"
    static let solarKey = "new-solar-system"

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

    // MARK: Helpers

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
