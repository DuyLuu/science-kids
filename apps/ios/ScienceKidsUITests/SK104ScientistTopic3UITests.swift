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
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk104-l7")
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
