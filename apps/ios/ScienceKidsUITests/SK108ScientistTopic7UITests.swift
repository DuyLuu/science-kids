import XCTest

/// SK-108 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 9
/// 05/12 `cc7854f05ce4`): Scientist #5 *Earth's history and life* (`new-earth-history-and-life`,
/// slug `lich-su-trai-dat-va-su-song`), seventh Scientist topic in learning order.
///
/// - `testTopicOnTheMapSevenLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–7 in order, each row "Lesson n: <syllabus title n>", none "soon". Two home
///   experiments: lesson 3 (layers in a jar) and lesson 5 "Melting land ice".
/// - `testLesson5WithExperimentToReward`: lesson 5 *Thời kỳ băng hà* (experiment: a plastic jar, a
///   cup, water, ice, sticky tape; `arrange_board` `row`) from Khởi động to Thưởng: Đọc, Chơi, the
///   whole experiment, the quiz, the open question, Tổng kết.
/// - `testLesson7CapstoneAxisToReward`: lesson 7 (capstone, `axis` board, no experiment) to Thưởng.
///
/// SK-151 (09/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 7). The tests read every
/// key, answer and card from the pack, so the changed keys need no change here (lesson 1 q2
/// `q2_crash`, q4 `q4_iron`, `q4_moon`; lesson 2 q2 `q2_cells`, `q2_mats`, `q2_sponges`, q4
/// `q4_trees`, q5 `q5_sponges`, word `cell`; lesson 3 q2, q3, q4 new choices, word `fossil` for
/// `ammonite`; lesson 4 q5 `q5_big`, `q5_plant`; lesson 5 q3 `q3_grassland`, word `climate` for
/// `ice_sheet`, `tusk`; lesson 6 Chơi card `arrange_shaped_stone` for `arrange_hand_axe`, q1, q2,
/// q5 new choices, words `skull`, `fossil`; lesson 7 q3 `q3_layers`, q5 `q5_group`, word
/// `species`). The two experiments (lessons 3 and 5; lesson 5 still the same five materials on a
/// `row` board) and lesson 7's `axis` board are kept, so the three tests above hold as they are.
///
/// - `testLesson6RewrittenStackToReward`: lesson 6 *Con người xuất hiện* (the lesson that moved
///   most: new Chơi card on the `stack` over a cave-floor background, quiz q1, q2, q5 with new
///   choices, two new words) from Khởi động to Thưởng, Tổng kết read against the pack
///   (`checkRecap`: one card per key point with its words, the new words and no word the rewrite
///   left, the objective).
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   7 lessons with the VI subtitle on (35), one `SK102 fit` line each, then a summary tightest
///   first (`sk151-fit-summary`); fails for a paragraph that needs a scroll at the default text
///   size (the card must end above the bottom row). `TEST_RUNNER_SK_FIT_LESSONS` narrows it
///   (`PackPlay.expectEveryParagraphFits`).
///
/// Every lesson decodes: `ContentPackTests` (SKKit) opens the whole pack. Lessons, answers and keys
/// are read from the pack (`Pack`), never written here. Helpers: `PackPlay`
/// (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK108ScientistTopic7UITests: XCTestCase {
    static let topicKey = "new-earth-history-and-life"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapSevenLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 7, "7 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...7), "all 7 lessons in the pack")
        let withExperiment = pack.lessons(ofTopic: Self.topicKey).filter { $0.lesson.hasExperiment }.map(\.number)
        XCTAssertEqual(withExperiment, [3, 5], "lessons 3 and 5 have the home experiment")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk108-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk108-02-topic-last")
    }

    func testLesson5WithExperimentToReward() throws {
        let lesson = try lesson(5)
        XCTAssertTrue(lesson.hasExperiment, "lesson 5 has the home experiment")
        XCTAssertEqual(Set(lesson.materialIds), ["glass_jar", "cup", "water", "ice", "sticky_tape"],
                       "lesson 5 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "row", "lesson 5 plays a row board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk108-l5")
    }

    func testLesson7CapstoneAxisToReward() throws {
        let lesson = try lesson(7)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 7 plays an axis board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 7 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk108-l7")
    }

    // MARK: - SK-151

    func testLesson6RewrittenStackToReward() throws {
        let lesson = try lesson(6)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "stack", "lesson 6 plays a stack board")
        XCTAssertNotNil((lesson.raw["play"] as? [String: Any])?["background_image"], "lesson 6: the stack has a background picture")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 6 has free places on the board")
        XCTAssertFalse(lesson.words.isEmpty, "lesson 6 has new words")
        XCTAssertEqual(lesson.paragraphCount, 5, "lesson 6 reads five paragraphs")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk151-l6", checkRecap: true)
    }

    func testEveryParagraphWithVIFits() throws {
        let paragraphs = pack.lessons(ofTopic: Self.topicKey).map { $0.lesson.paragraphCount }
        XCTAssertEqual(paragraphs, Array(repeating: 5, count: 7), "five paragraphs in each of the 7 lessons (35)")
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk151-fit")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
