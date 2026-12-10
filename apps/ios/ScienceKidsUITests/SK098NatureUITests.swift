import XCTest

/// SK-098 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// tiếp 04/12 `c0db1e5d1c43`): Discoverer #14 *Caring for nature*
/// (`living-things-and-the-environment`, slug `bao-ve-thien-nhien`).
///
/// - `testTopicOpensSixLessons`: Home → Discoverer → #14 on the map is not "Coming soon", opens,
///   and lists lessons 1–6 by their syllabus titles, none "soon".
/// - `testLesson5BasketsToReward`: lesson 5 *Animals in danger* (`sort_into_groups`): every card
///   into its basket (both baskets at once), the quiz all right, Tổng kết, Thưởng. The long basket
///   name `tray_taken` ("Taken too much" · "Bị bắt, hái quá nhiều") is checked (`expectWhole`).
/// - `testLesson6ArrangeRowToReward`: lesson 6 *Keeping nature* (capstone, `arrange_board`
///   `row`): the board right at the first check, the quiz (q1 `true_false`), Thưởng. The long
///   cards `arrange_seeds` ("Birds drop seeds" · "Chim thả hạt") and `arrange_saplings` ("New
///   native trees" · "Trồng cây bản địa") are checked (`expectWhole`); labels as in
///   `content/discoverer/bao-ve-thien-nhien/06-giu-thien-nhien.md` (shortened 04/12).
///
/// SK-160 (10/12, SK-125 lô 11): the topic rewritten to the K1–K16 rubric. Read again against the
/// md: lesson 5 baskets (`tray_home`, `tray_taken` "Taken too much") and lesson 6 `row` board
/// (`arrange_seeds` "Birds drop seeds", `arrange_saplings` "New native trees") kept; lesson 6 q1
/// is still `true_false` but now false (version 2), which `PackPlay.answerRight` reads from the
/// pack. No change here; the new checks are in `SK117DiscovererPlayUITests` (MARK SK-160).
///
/// Long labels: a SwiftUI `Text` cut short draws "…" but its button keeps the whole string as its
/// accessibility label, so a test cannot read the cut. `expectWhole` checks what it can (the
/// element's label is the pack's whole name, the element lies inside the window and is at least
/// 56 pt each way) and attaches a picture of the element alone (`sk098-label-*`) for the eye.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK098NatureUITests: XCTestCase {
    static let topicKey = "living-things-and-the-environment"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOpensSixLessons() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 6, "6 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...6), "all 6 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "discoverer", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk098-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk098-02-topic-last")
    }

    func testLesson5BasketsToReward() throws {
        let lesson = try lesson(5)
        XCTAssertFalse(lesson.sortCards.isEmpty, "lesson 5 plays the baskets")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in Set(lesson.sortCards.map(\.group)) {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "every basket open at once: \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk098-l5-01-baskets")
        expectWhole(app.buttons["lesson.sort.basket.tray_taken"].firstMatch, contains: "Taken too much", in: app,
                    name: "sk098-label-l5-tray_taken")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk098-l5")
    }

    func testLesson6ArrangeRowToReward() throws {
        let lesson = try lesson(6)
        XCTAssertEqual(lesson.playLayout, "row", "lesson 6 plays a row board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 6 has free places on the board")
        XCTAssertEqual(lesson.quiz.first?.format, "true_false", "lesson 6 q1 is true_false")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk098-l6-00-bank")
        expectWhole(app.buttons["lesson.arrange.card.arrange_seeds"].firstMatch, contains: "Birds drop seeds", in: app,
                    name: "sk098-label-l6-arrange_seeds")
        expectWhole(app.buttons["lesson.arrange.card.arrange_saplings"].firstMatch, contains: "New native trees", in: app,
                    name: "sk098-label-l6-arrange_saplings")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "sk098-l6-01-board")
        quizToReward(lesson, in: app, shotPrefix: "sk098-l6")
    }

    /// A long name: the whole name in the element's label, the element inside the window and at
    /// least 56 pt each way; its picture attached for the eye (a cut "…" is not readable here).
    private func expectWhole(_ element: XCUIElement, contains text: String, in app: XCUIApplication, name: String,
                             file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(element.waitForExistence(timeout: 10), "\(name): no element; \(A2Lesson.screenNow(app))", file: file, line: line)
        // SK-116 S6: a card of the strip may sit off screen until swiped in.
        if element.identifier.hasPrefix("lesson.arrange.card.") {
            PackPlay.showCard(app, String(element.identifier.dropFirst("lesson.arrange.card.".count)))
        }
        let frame = element.frame
        let window = app.windows.firstMatch.frame
        XCTAssertTrue(element.label.contains(text), "\(name): label '\(element.label)' lacks '\(text)'", file: file, line: line)
        XCTAssertFalse(element.label.contains("…"), "\(name): label '\(element.label)' is cut", file: file, line: line)
        XCTAssertTrue(window.contains(frame), "\(name): \(frame) not inside the window \(window)", file: file, line: line)
        XCTAssertGreaterThanOrEqual(frame.width, 55.5, "\(name): \(frame.width) wide", file: file, line: line)
        XCTAssertGreaterThanOrEqual(frame.height, 55.5, "\(name): \(frame.height) high", file: file, line: line)
        let attachment = XCTAttachment(screenshot: element.screenshot())
        attachment.name = "\(name) (\(Int(frame.width))×\(Int(frame.height)) pt)"
        attachment.lifetime = .keepAlways
        add(attachment)
        if let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty {
            try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
            try? element.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
        }
    }

    /// The quiz all right on the first try, Tổng kết, Thưởng.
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

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
