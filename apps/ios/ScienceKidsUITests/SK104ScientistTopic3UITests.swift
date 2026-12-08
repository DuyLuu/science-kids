import XCTest

/// SK-104 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// 03/12 `4bf4fcdeb163`): Scientist #3 *Our moving Earth* (`new-moving-earth`, slug
/// `trai-dat-chuyen-dong`, lessons 6/7 swapped in the syllabus).
///
/// - `testTopicOnTheMapSevenLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–7 in order, each row "Lesson n: <syllabus title n>", none "soon".
/// - `testLesson5WithExperimentToReward`: lesson 5 *Faults and earthquakes* (home experiment with
///   the `rubber_band` material) from Khởi động to Thưởng: Đọc, Chơi `arrange_board` `row`, the
///   whole experiment, the quiz, the open question, Tổng kết.
/// - `testLesson7CapstoneCycleToReward`: lesson 7 *The rock cycle* (capstone, `cycle` board, no
///   experiment) to Thưởng.
///
/// SK-136 (08/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 3). The tests read every
/// key, answer and card from the pack, so the new keys need no change here (lesson 1 w2 now
/// `true_false`, q2 bank with `q2_plate`; lesson 2 q2 bank `q2_supercontinent`; lesson 4 q3
/// `q3_hill` for `q3_crater`; lesson 5 q4 new choices; lesson 7 q2 bank `q2_sedimentary`,
/// `q2_igneous`, `q2_metamorphic`, `q2_magma`). Lesson 5 above plays the rewritten lesson
/// (experiment and `row` kept).
///
/// - `testLesson7CapstoneCycleToReward` now also reads Tổng kết against the pack (lesson 7 was
///   rebuilt: three key points, four words, `deposition` left).
/// - `testLesson1ToReward`: lesson 1 *Earth's layers* (Khởi động w2 now `true_false`; new words
///   crust, mantle, core, plate and layer, four old words left; Chơi `axis`) to Thưởng, Tổng kết
///   read against the pack.
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   7 lessons with the VI subtitle on, one `SK102 fit` line each, then a summary tightest first
///   (`sk136-fit-summary`); fails for a paragraph that needs a scroll at the default text size.
///   `TEST_RUNNER_SK_FIT_LESSONS` narrows it (`PackPlay.expectEveryParagraphFits`).
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK104ScientistTopic3UITests: XCTestCase {
    static let topicKey = "new-moving-earth"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapSevenLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 7, "7 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...7), "all 7 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk104-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk104-02-topic-last")
    }

    func testLesson5WithExperimentToReward() throws {
        let lesson = try lesson(5)
        XCTAssertTrue(lesson.hasExperiment, "lesson 5 has the home experiment")
        XCTAssertTrue(lesson.materialIds.contains("rubber_band"), "lesson 5 uses the rubber_band material")
        XCTAssertEqual(lesson.playLayout, "row", "lesson 5 plays a row board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk104-l5")
    }

    func testLesson7CapstoneCycleToReward() throws {
        let lesson = try lesson(7)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "cycle", "lesson 7 plays a cycle board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 7 has free places on the board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 7 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk136-l7", checkRecap: true)
    }

    // MARK: - SK-136

    func testLesson1ToReward() throws {
        let lesson = try lesson(1)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 1 plays an axis board")
        XCTAssertTrue(lesson.warmup.contains { $0.format == "true_false" }, "lesson 1 Khởi động has a true_false question")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 1 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk136-l1", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk136-fit")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
