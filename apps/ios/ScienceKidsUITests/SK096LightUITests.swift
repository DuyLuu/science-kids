import XCTest

/// SK-096 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// `f454106ff4ce`): Discoverer #12 *Light, shadows and rainbows* (`introduction-to-light-and-shadows`,
/// slug `anh-sang-bong-va-cau-vong`).
///
/// - `testTopicOpensEightLessons`: Home → Discoverer → #12 on the map is not "Coming soon", opens,
///   and lists lessons 1–8 by their syllabus titles, none "soon".
/// - `testLesson4BasketsToReward`: lesson 4 *What lets light through?* (`sort_into_groups`): every
///   card into its basket (all baskets at once), the quiz all right, Tổng kết, Thưởng.
/// - `testLesson8ArrangeBoardToReward`: lesson 8 *Rainbows* (capstone, `arrange_board` `row`):
///   the board right at the first check, the quiz (q1 `true_false`), Thưởng.
///
/// SK-158 (ios-dev 10/12): read again against the rewritten md. Lesson 4 keeps three baskets and
/// its card keys; lesson 8 keeps the 6-place `row` (one fixed), q1 `true_false`, its card names
/// shortened (read from the pack, so no change here). New tests of the rewrite:
/// `SK117DiscovererPlayUITests.testLightLesson7BasketsToReward`,
/// `testEveryLightAndSoundLessonOpensItsPlay`.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK096LightUITests: XCTestCase {
    static let topicKey = "introduction-to-light-and-shadows"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOpensEightLessons() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 8, "8 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...8), "all 8 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "discoverer", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk096-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk096-02-topic-last")
    }

    func testLesson4BasketsToReward() throws {
        let lesson = try lesson(4)
        XCTAssertFalse(lesson.sortCards.isEmpty, "lesson 4 plays the baskets")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in Set(lesson.sortCards.map(\.group)) {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "every basket open at once: \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk096-l4-01-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk096-l4")
    }

    func testLesson8ArrangeBoardToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 plays an arrange_board")
        XCTAssertEqual(lesson.quiz.first?.format, "true_false", "lesson 8 q1 is true_false")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "sk096-l8-01-board")
        quizToReward(lesson, in: app, shotPrefix: "sk096-l8")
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
