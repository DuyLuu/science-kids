import XCTest

/// SK-103 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 7
/// `f454106ff4ce`): Scientist #2 *Stars and the universe* (`new-stars-and-the-universe`, slug
/// `cac-vi-sao-va-vu-tru`).
///
/// - `testTopicOnTheMapEightLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → lessons 1–8 in order, each row "Lesson n: <syllabus title n>", none "soon".
/// - `testLesson3WithExperimentToReward`: lesson 3 *Constellations* (home experiment) from Khởi động
///   to Thưởng: Đọc, Chơi `arrange_board`, the whole experiment, the quiz, the open question,
///   Tổng kết.
/// - `testLesson8CapstoneToReward`: lesson 8 *How did the universe begin?* (capstone, `row`
///   board, no experiment) to Thưởng.
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK103ScientistTopic2UITests: XCTestCase {
    static let topicKey = "new-stars-and-the-universe"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapEightLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 8, "8 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...8), "all 8 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk103-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk103-02-topic-last")
    }

    func testLesson3WithExperimentToReward() throws {
        let lesson = try lesson(3)
        XCTAssertTrue(lesson.hasExperiment, "lesson 3 has the home experiment")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk103-l3")
    }

    func testLesson8CapstoneToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "lesson 8 plays an arrange_board")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk103-l8")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
