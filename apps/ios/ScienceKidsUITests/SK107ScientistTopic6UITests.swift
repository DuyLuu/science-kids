import XCTest

/// SK-107 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`): Scientist
/// #8 *Variety of life: grouping living things* (`why-we-group-and-classify-living-things`, slug
/// `da-dang-su-song`), sixth Scientist topic in learning order.
///
/// - `testTopicOnTheMapEightLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–8 in order, each row "Lesson n: <syllabus title n>", none "soon". Two home
///   experiments: lesson 1 "Sort your leaves", lesson 7 "Build a seed key".
/// - `testLesson7WithExperimentToReward`: lesson 7 *Khoá phân loại* (experiment: seeds, a plate,
///   paper, a pencil; `arrange_board` `stack`) from Khởi động to Thưởng: Đọc, Chơi, the whole
///   experiment, the quiz, the open question, Tổng kết.
/// - `testLesson8CapstoneAxisToReward`: lesson 8 (capstone, `axis` board, no experiment) to Thưởng.
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK107ScientistTopic6UITests: XCTestCase {
    static let topicKey = "why-we-group-and-classify-living-things"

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
        XCTAssertEqual(withExperiment, [1, 7], "lessons 1 and 7 have the home experiment")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk107-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk107-02-topic-last")
    }

    func testLesson7WithExperimentToReward() throws {
        let lesson = try lesson(7)
        XCTAssertTrue(lesson.hasExperiment, "lesson 7 has the home experiment")
        XCTAssertEqual(Set(lesson.materialIds), ["seeds", "plate", "paper", "pencil"],
                       "lesson 7 materials: \(lesson.materialIds)")
        XCTAssertEqual(lesson.playLayout, "stack", "lesson 7 plays a stack board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk107-l7")
    }

    func testLesson8CapstoneAxisToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "axis", "lesson 8 plays an axis board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk107-l8")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
