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

    private func experimentTitle(_ lesson: Pack.Lesson) -> String? {
        ((lesson.raw["experiment"] as? [String: Any])?["title"] as? [String: Any])?["en"] as? String
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
