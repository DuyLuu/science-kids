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
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk105-l4")
    }

    func testLesson7CapstoneStackToReward() throws {
        let lesson = try lesson(7)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "stack", "lesson 7 plays a stack board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 7 has free places on the board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk105-l7")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
