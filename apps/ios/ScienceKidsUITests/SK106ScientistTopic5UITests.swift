import XCTest

/// SK-106 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// tiếp 04/12 `c0db1e5d1c43`): Scientist #7 *Life cycles and reproduction*
/// (`reproduction-and-life-cycles-animals`, slug `vong-doi-va-sinh-san`), fifth Scientist topic in
/// learning order.
///
/// - `testTopicOnTheMapEightLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–8 in order, each row "Lesson n: <syllabus title n>", none "soon".
/// - `testLesson6WithExperimentToReward`: lesson 6 *Hạt ngủ chờ nảy mầm* (the topic's only home
///   experiment: seeds, a paper towel, a plate, water; `arrange_board` `row`) from Khởi động to
///   Thưởng: Đọc, Chơi, the whole experiment, the quiz, the open question, Tổng kết.
/// - `testLesson8CapstoneAxisToReward`: lesson 8 (capstone, `axis` board, no experiment) to Thưởng.
///
/// SK-143 (08/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 5). The tests read every
/// key, answer and card from the pack, so the new keys need no change here (lesson 1 words
/// `mammal`, `life_cycle` for `reproduce`, `pouch`, `teenager`; lesson 1 q2, lesson 3 q2, lesson 5
/// q5 reworded, `version` 2; lesson 6 w2 and q2 bank `q2_rot`, `q2_shrink`, `q2_rest`; lesson 7 q1
/// bank `q1_feed`, `q1_grow`, q2 one right answer; lesson 8 q3 cards reworded and q5 `q5_grey`,
/// `version` 2). Lessons 6 and 8 above play the rewritten lessons (experiment, `row` and `axis`
/// kept) and now also read Tổng kết against the pack (`checkRecap`: one card per key point with
/// its words, the four new words and no word the rewrite left, the objective).
///
/// - `testLesson1RewrittenToReward`: lesson 1 *Mammal life cycles* (`row` board; q3
///   `order_sequence` of five; the new words) to Thưởng, Tổng kết read against the pack.
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   8 lessons with the VI subtitle on (40), one `SK102 fit` line each, then a summary tightest
///   first (`sk143-fit-summary`); fails for a paragraph that needs a scroll at the default text
///   size. `TEST_RUNNER_SK_FIT_LESSONS` narrows it (`PackPlay.expectEveryParagraphFits`).
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK106ScientistTopic5UITests: XCTestCase {
    static let topicKey = "reproduction-and-life-cycles-animals"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapEightLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 8, "8 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...8), "all 8 lessons in the pack")
        let withExperiment = pack.lessons(ofTopic: Self.topicKey).filter { $0.lesson.hasExperiment }.map(\.number)
        XCTAssertEqual(withExperiment, [6], "only lesson 6 has the home experiment")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk106-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk106-02-topic-last")
    }

    func testLesson6WithExperimentToReward() throws {
        let lesson = try lesson(6)
        XCTAssertTrue(lesson.hasExperiment, "lesson 6 has the home experiment")
        XCTAssertEqual(Set(lesson.materialIds), ["seeds", "paper_towel", "plate", "water"],
                       "lesson 6 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "row", "lesson 6 plays a row board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 6 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk143-l6", checkRecap: true)
    }

    func testLesson8CapstoneAxisToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 8 plays an axis board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 has free places on the board")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "lesson 8 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 8 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk143-l8", checkRecap: true)
    }

    // MARK: - SK-143

    func testLesson1RewrittenToReward() throws {
        let lesson = try lesson(1)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "row", "lesson 1 plays a row board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 1 has free places on the board")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "lesson 1 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 1 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk143-l1", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk143-fit")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
