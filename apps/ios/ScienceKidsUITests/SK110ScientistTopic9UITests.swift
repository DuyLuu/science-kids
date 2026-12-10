import XCTest

/// SK-110 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 10
/// 06/12 `8c007520b447`): Scientist #9 *Earth is getting warmer* (`climate-change-and-sustainability-non-statutory`,
/// slug `trai-dat-dang-nong-len`), ninth Scientist topic in learning order.
///
/// - `testTopicOnTheMapEightLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–8 in order, each row "Lesson n: <syllabus title n>", none "soon". Two home
///   experiments: lesson 3 "Melting floating ice" and lesson 7 "Water from higher up".
/// - `testLesson3WithExperimentToReward`: lesson 3 *Băng tan, nước biển dâng* (experiment: a cup,
///   ice, water, sticky tape; `arrange_board` `axis`) from Khởi động to Thưởng: Đọc, Chơi, the
///   whole experiment, the quiz, the open question, Tổng kết.
/// - `testLesson8CapstoneCycleToReward`: lesson 8 *Rừng và biển giữ khí các-bon* (capstone, `cycle`
///   board, no experiment) to Thưởng.
///
/// SK-156 (10/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 9; every lesson "viết lại
/// chữ"). The tests read every key, answer and card from the pack, so the changed keys need no
/// change here (lesson 1 word `non_renewable` left, `swamp` new; lesson 2 q5 choice `q5_ozone`
/// keeps its key, now "The ground stopped giving off heat" with a new picture; lesson 3 word
/// `meltwater` left, `sea_level`, `ice_age` new; lesson 4 words `heatwave`, `timing` left, `coral`,
/// `habitat` new, q3 `q3_algae`, `q3_forest` for `q3_heatwave`, `q3_timing`; lesson 5 word
/// `run_out` left, q3 `q3_swim` for `q3_sleep`; lesson 6 word `gust` left; "plankton" is no word
/// key). The two experiments (lesson 3 the same four materials on an `axis`
/// board, lesson 7 "Water from higher up") are kept, and lesson 8 still plays a `cycle` board, so
/// the three tests above hold as they are. The card set `green_planet` and the keys of its eight
/// reward cards are unchanged.
///
/// - `testLesson2RewrittenToReward`: lesson 2 *Khí nhà kính giữ nhiệt* (the sample lesson B6 that
///   failed 11 K before the rewrite; `row` board, q5 with a new choice) from Khởi động to Thưởng,
///   Tổng kết read against the pack (`checkRecap`: one card per key point with its words, the new
///   words and no word the rewrite left, the objective).
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   8 lessons with the VI subtitle on (40), one `SK102 fit` line each, then a summary tightest
///   first (`sk156-fit-summary`); fails for a paragraph that needs a scroll at the default text
///   size (the card must end above the bottom row). `TEST_RUNNER_SK_FIT_LESSONS` narrows it
///   (`PackPlay.expectEveryParagraphFits`).
///
/// Every lesson decodes: `ContentPackTests.builtPackEveryLessonDecodes` (SKKit) opens the whole
/// pack and counts this topic's 8 lessons. The card set `green_planet` has its name:
/// `InfoPlistTests.collectibleSetNamesScientistLate`. Lessons, answers and keys are read from the
/// pack (`Pack`), never written here. Helpers: `PackPlay` (SK102ScientistTopic1UITests.swift).
/// Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK110ScientistTopic9UITests: XCTestCase {
    static let topicKey = "climate-change-and-sustainability-non-statutory"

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
        XCTAssertEqual(withExperiment, [3, 7], "lessons 3 and 7 have the home experiment")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk110-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk110-02-topic-last")
    }

    func testLesson3WithExperimentToReward() throws {
        let lesson = try lesson(3)
        XCTAssertTrue(lesson.hasExperiment, "lesson 3 has the home experiment")
        XCTAssertEqual(experimentTitle(lesson), "Melting floating ice")
        XCTAssertEqual(Set(lesson.materialIds), ["cup", "ice", "water", "sticky_tape"],
                       "lesson 3 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 3 plays an axis board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk110-l3")
    }

    func testLesson8CapstoneCycleToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment, "lesson 8 has no home experiment")
        XCTAssertEqual(lesson.playLayout, "cycle", "lesson 8 plays a cycle board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk110-l8")
    }

    // MARK: - SK-156

    func testLesson2RewrittenToReward() throws {
        let lesson = try lesson(2)
        XCTAssertFalse(lesson.hasExperiment, "lesson 2 has no home experiment")
        XCTAssertEqual(lesson.playLayout, "row", "lesson 2 plays a row board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 2 has new words")
        XCTAssertEqual(lesson.paragraphCount, 5, "lesson 2 reads five paragraphs")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk156-l2", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        let paragraphs = pack.lessons(ofTopic: Self.topicKey).map { $0.lesson.paragraphCount }
        XCTAssertEqual(paragraphs, Array(repeating: 5, count: 8), "five paragraphs in each of the 8 lessons (40)")
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk156-fit")
    }

    private func experimentTitle(_ lesson: Pack.Lesson) -> String? {
        ((lesson.raw["experiment"] as? [String: Any])?["title"] as? [String: Any])?["en"] as? String
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
