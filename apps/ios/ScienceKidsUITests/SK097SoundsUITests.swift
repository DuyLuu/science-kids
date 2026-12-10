import XCTest

/// SK-097 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// 03/12 `4bf4fcdeb163`): Discoverer #13 *Sounds around us* (`introduction-to-sound`, slug
/// `am-thanh-quanh-ta`).
///
/// - `testTopicOpensSevenLessons`: Home → Discoverer → #13 on the map is not "Coming soon", opens,
///   and lists lessons 1–7 by their syllabus titles, none "soon".
/// - `testLesson1BasketsToReward`: lesson 1 *Sounds come from vibrations* (`sort_into_groups`):
///   every card into its basket (all baskets at once), the quiz all right (q4 `order_sequence`),
///   Tổng kết, Thưởng.
/// - `testLesson7ArrangeRowToReward`: lesson 7 *Echoes in caves and mountains* (capstone,
///   `arrange_board` `row`): the board right at the first check, the quiz (q1 `true_false`),
///   Thưởng.
///
/// SK-159 (ios-dev 10/12): read again against the rewritten md (English title now *Sounds in
/// nature*). Lesson 1 keeps two baskets, its card keys and q4 `order_sequence` (word `croak` left,
/// `shake` new: Tổng kết is not read here); lesson 7 keeps the 6-place `row`, q1 `true_false`;
/// three card names reworded and q2 `q2_grow` for `q2_freeze`, all read from the pack, so no
/// change here. New tests of the rewrite: `SK117DiscovererPlayUITests.testSoundLesson5BasketsToReward`,
/// `testEveryLightAndSoundLessonOpensItsPlay`.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK097SoundsUITests: XCTestCase {
    static let topicKey = "introduction-to-sound"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOpensSevenLessons() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 7, "7 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...7), "all 7 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "discoverer", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk097-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk097-02-topic-last")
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
        PackPlay.shot(self, "sk097-l1-01-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk097-l1")
    }

    func testLesson7ArrangeRowToReward() throws {
        let lesson = try lesson(7)
        XCTAssertEqual(lesson.playLayout, "row", "lesson 7 plays a row board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 7 has free places on the board")
        XCTAssertEqual(lesson.quiz.first?.format, "true_false", "lesson 7 q1 is true_false")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "sk097-l7-01-board")
        quizToReward(lesson, in: app, shotPrefix: "sk097-l7")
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
