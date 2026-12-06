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

    private func experimentTitle(_ lesson: Pack.Lesson) -> String? {
        ((lesson.raw["experiment"] as? [String: Any])?["title"] as? [String: Any])?["en"] as? String
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
