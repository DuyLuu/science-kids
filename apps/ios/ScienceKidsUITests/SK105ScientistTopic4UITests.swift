import XCTest

/// SK-105 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// tiếp 04/12 `330c8d3d4f14`): Scientist #4 *Climates of the world* (`new-climates-of-the-world`,
/// slug `khi-hau-tren-trai-dat`).
///
/// - `testTopicOnTheMapSevenLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–7 in order, each row "Lesson n: <syllabus title n>", none "soon".
/// - `testLesson4WithExperimentToReward`: lesson 4 *Monsoons* (home experiment: two cups, soil,
///   water, a timer; `arrange_board` `cycle`) from Khởi động to Thưởng: Đọc, Chơi, the whole
///   experiment, the quiz, the open question, Tổng kết.
/// - `testLesson7CapstoneStackToReward`: lesson 7 *Climate and life* (capstone, `stack` board, no
///   experiment) to Thưởng.
///
/// SK-138 (08/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 4). The tests read every
/// key, answer and card from the pack, so the new keys need no change here (lesson 5 q1 bank
/// `q1_polar_desert`, `q1_monsoon`, `q1_climate_zone`, q3 `q3_climbing`; lesson 6 q2
/// `q2_cold_current`, q4 a new right answer; lesson 7 w2 and q2 new choices, q3 card `q3_biome`;
/// lesson 4 q3 `q3_dry_river` with a new meaning, its key kept; lesson 1 word `weather` for
/// `rainfall`, lesson 2 `reflect` for `absorb`). Lessons 4 and 7 above play the rewritten lessons
/// (experiment, `cycle` and `stack` kept) and now also read Tổng kết against the pack
/// (`checkRecap`: one card per key point with its words, the four new words and no word the
/// rewrite left, the objective).
///
/// - `testLesson6RebuiltWithExperimentToReward`: lesson 6 *Ocean currents* (rebuilt from the
///   sample review; home experiment with ice and food colouring, Chơi `cycle`; q2, q4 new
///   choices) to Thưởng, Tổng kết read against the pack.
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   7 lessons with the VI subtitle on (35), one `SK102 fit` line each, then a summary tightest
///   first (`sk138-fit-summary`); fails for a paragraph that needs a scroll at the default text
///   size. `TEST_RUNNER_SK_FIT_LESSONS` narrows it (`PackPlay.expectEveryParagraphFits`).
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK105ScientistTopic4UITests: XCTestCase {
    static let topicKey = "new-climates-of-the-world"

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
        PackPlay.shot(self, "sk105-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk105-02-topic-last")
    }

    func testLesson4WithExperimentToReward() throws {
        let lesson = try lesson(4)
        XCTAssertTrue(lesson.hasExperiment, "lesson 4 has the home experiment")
        XCTAssertTrue(lesson.materialIds.contains("cup"), "lesson 4 uses the cup material")
        XCTAssertEqual(lesson.playLayout, "cycle", "lesson 4 plays a cycle board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 4 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk138-l4", checkRecap: true)
    }

    func testLesson7CapstoneStackToReward() throws {
        let lesson = try lesson(7)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "stack", "lesson 7 plays a stack board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 7 has free places on the board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 7 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk138-l7", checkRecap: true)
    }

    // MARK: - SK-138

    func testLesson6RebuiltWithExperimentToReward() throws {
        let lesson = try lesson(6)
        XCTAssertTrue(lesson.hasExperiment, "lesson 6 has the home experiment")
        XCTAssertTrue(lesson.materialIds.contains("ice"), "lesson 6 uses the ice material")
        XCTAssertEqual(lesson.playLayout, "cycle", "lesson 6 plays a cycle board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 6 has new words")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk138-l6", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk138-fit")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
