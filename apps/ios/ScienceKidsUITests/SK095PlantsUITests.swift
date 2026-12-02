import XCTest

/// SK-095 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 6
/// `3d5e5f925b61`): Discoverer #11 *How plants live* (`what-plants-do-and-what-they-need`).
///
/// - `testTopicOpensNineLessons`: Home → Discoverer → #11 on the map is not "Coming soon", opens,
///   and lists lessons 1–9 by their syllabus titles, none "soon".
/// - `testLesson1BasketsToReward`: lesson 1 *Roots take up water*: Khởi động, Học, every card into
///   its basket (all baskets at once), the quiz all right (`fill_blank_bank`, `multi_choice`,
///   `order_sequence`…), Tổng kết, Thưởng.
/// - `testLesson9ArrangeBoardToReward`: lesson 9 *Plants adapted to hard places* (capstone,
///   `arrange_board` axis of 5): the board right at the first check, the quiz, Thưởng.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK095PlantsUITests: XCTestCase {
    static let topicKey = "what-plants-do-and-what-they-need"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOpensNineLessons() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 9, "9 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...9), "all 9 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "discoverer", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk095-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk095-02-topic-last")
    }

    func testLesson1BasketsToReward() throws {
        let lesson = try lesson(1)
        XCTAssertFalse(lesson.sortCards.isEmpty, "lesson 1 plays the baskets")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in Set(lesson.sortCards.map(\.group)) {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "every basket open at once: \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk095-l1-01-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk095-l1")
    }

    func testLesson9ArrangeBoardToReward() throws {
        let lesson = try lesson(9)
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 9 plays an arrange_board")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "sk095-l9-01-board")
        quizToReward(lesson, in: app, shotPrefix: "sk095-l9")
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
