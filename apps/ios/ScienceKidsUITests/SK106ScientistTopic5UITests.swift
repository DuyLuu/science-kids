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
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk106-l6")
    }

    func testLesson8CapstoneAxisToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 8 plays an axis board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk106-l8")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
