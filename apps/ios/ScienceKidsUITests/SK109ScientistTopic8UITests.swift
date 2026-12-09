import XCTest

/// SK-109 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 9
/// 05/12 `7880853e65ce`, still in the lượt 10 pack `8c007520b447`): Scientist #6 *Inheritance and adaptation* (`evolution-and-inheritance`,
/// slug `di-truyen-va-thich-nghi`), eighth Scientist topic in learning order.
///
/// - `testTopicOnTheMapSixLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–6 in order, each row "Lesson n: <syllabus title n>", none "soon". Two home
///   experiments: lesson 1 "Measure a handful of beans" and lesson 6 "Hidden beetles".
/// - `testLesson1WithExperimentToReward`: lesson 1 *Con giống bố mẹ* (experiment: seeds, a ruler,
///   squared paper, a pencil; `arrange_board` `axis`) from Khởi động to Thưởng: Đọc, Chơi, the
///   whole experiment, the quiz, the open question, Tổng kết.
/// - `testLesson6CapstoneCycleWithExperimentToReward`: lesson 6 (capstone, `cycle` board,
///   experiment: paper, crayons, soil, a tray) to Thưởng.
///
/// SK-154 (09/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 8). The tests read every
/// key, answer and card from the pack, so the changed keys need no change here (lesson 1 w1
/// `w1_chrysalis` for `w1_ladybird_larva`, q2 `q2_one`, q4 `q4_foal`; lesson 2 w1 `w1_siblings`,
/// q1 `q1_shade`; lesson 3 rebuilt: q2–q5 new choices, words `generation`, `inherit` for
/// `blubber`, `behaviour`; lesson 4 words without `canopy`, `pitcher_plant`; lesson 5 q2
/// `q2_small_deep`, `q2_very_big` for `q2_flat`, `q2_hooked`, q4 instruction "Pick the right answer or answers.", words `drought`, `survive` for `crack`,
/// `record`; lesson 6 q4 `q4_beetles`, word `pass_on` left). The two experiments (lesson 1 the
/// same four materials on an `axis` board, lesson 6 the same four on a `cycle` board) are kept, so
/// the three tests above hold as they are. The card set and the six reward cards are unchanged.
///
/// - `testLesson3RebuiltAxisToReward`: lesson 3 *Động vật thích nghi* (rebuilt, the lesson that
///   moved most: every quiz question with new choices, two new words, the four-fox `axis`) from
///   Khởi động to Thưởng, Tổng kết read against the pack (`checkRecap`: one card per key point
///   with its words, the new words and no word the rewrite left, the objective).
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   6 lessons with the VI subtitle on (30), one `SK102 fit` line each, then a summary tightest
///   first (`sk154-fit-summary`); fails for a paragraph that needs a scroll at the default text
///   size (the card must end above the bottom row). `TEST_RUNNER_SK_FIT_LESSONS` narrows it
///   (`PackPlay.expectEveryParagraphFits`).
///
/// Every lesson decodes: `ContentPackTests` (SKKit) opens the whole pack. The card set
/// `adaptations` has its name: `InfoPlistTests.collectibleSetNamesScientistLate`. Lessons, answers
/// and keys are read from the pack (`Pack`), never written here. Helpers: `PackPlay`
/// (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK109ScientistTopic8UITests: XCTestCase {
    static let topicKey = "evolution-and-inheritance"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapSixLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 6, "6 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...6), "all 6 lessons in the pack")
        let withExperiment = pack.lessons(ofTopic: Self.topicKey).filter { $0.lesson.hasExperiment }.map(\.number)
        XCTAssertEqual(withExperiment, [1, 6], "lessons 1 and 6 have the home experiment")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk109-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk109-02-topic-last")
    }

    func testLesson1WithExperimentToReward() throws {
        let lesson = try lesson(1)
        XCTAssertTrue(lesson.hasExperiment, "lesson 1 has the home experiment")
        XCTAssertEqual(experimentTitle(lesson), "Measure a handful of beans")
        XCTAssertEqual(Set(lesson.materialIds), ["seeds", "ruler", "squared_paper", "pencil"],
                       "lesson 1 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 1 plays an axis board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk109-l1")
    }

    func testLesson6CapstoneCycleWithExperimentToReward() throws {
        let lesson = try lesson(6)
        XCTAssertTrue(lesson.hasExperiment, "lesson 6 has the home experiment")
        XCTAssertEqual(experimentTitle(lesson), "Hidden beetles")
        XCTAssertEqual(Set(lesson.materialIds), ["paper", "crayons", "soil", "tray"],
                       "lesson 6 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "cycle", "lesson 6 plays a cycle board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 6 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk109-l6")
    }

    // MARK: - SK-154

    func testLesson3RebuiltAxisToReward() throws {
        let lesson = try lesson(3)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 3 plays an axis board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 3 has new words")
        XCTAssertEqual(lesson.paragraphCount, 5, "lesson 3 reads five paragraphs")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk154-l3", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        let paragraphs = pack.lessons(ofTopic: Self.topicKey).map { $0.lesson.paragraphCount }
        XCTAssertEqual(paragraphs, Array(repeating: 5, count: 6), "five paragraphs in each of the 6 lessons (30)")
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk154-fit")
    }

    private func experimentTitle(_ lesson: Pack.Lesson) -> String? {
        ((lesson.raw["experiment"] as? [String: Any])?["title"] as? [String: Any])?["en"] as? String
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
