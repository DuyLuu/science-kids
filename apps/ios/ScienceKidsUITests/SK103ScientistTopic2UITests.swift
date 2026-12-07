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
/// SK-130 (pack `2e2a56aee253`, 07/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 1).
///
/// - `testLesson1ToReward`: lesson 1 *How stars are born and die* (rebuilt on the sample of
///   `docs/audit/sk-125-mau-truoc-sau.md`: q3 with new choices, q4 `order_sequence` with a new
///   card, the `row` board's last card renamed) to Thưởng.
/// - `testLesson5TwoRightChoicesToReward`: lesson 5 *Galaxies and the universe* (q3 now a
///   `multi_choice` of 4 with 2 right) to Thưởng.
/// - `testEveryParagraphWithVIFits`: SK-129 on the device: every paragraph of every lesson with
///   the VI subtitle on, one `SK102 fit` line each, then a summary tightest first; fails for a
///   paragraph that needs a scroll at the default text size. The runner's environment may narrow
///   it (`TEST_RUNNER_` prefix on xcodebuild's command line): `SK_FIT_TOPIC=<syllabus key>`
///   (default this topic), `SK_FIT_LESSONS=1,3` (default every lesson).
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

    func testLesson1ToReward() throws {
        let lesson = try lesson(1)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "row", "lesson 1 plays a row board")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "lesson 1 has an order_sequence question")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk130-l1")
    }

    func testLesson5TwoRightChoicesToReward() throws {
        let lesson = try lesson(5)
        let multi = try XCTUnwrap(lesson.quiz.first { $0.format == "multi_choice" }, "lesson 5 has a multi_choice question")
        XCTAssertEqual(multi.optionKeys.count, 4, "\(multi.key): 4 choices")
        XCTAssertEqual(multi.rightKeys.count, 2, "\(multi.key): 2 right")
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: "sk130-l5")
    }

    func testEveryParagraphWithVIFits() throws {
        continueAfterFailure = true
        let environment = ProcessInfo.processInfo.environment
        let topic = environment["SK_FIT_TOPIC"].flatMap { $0.isEmpty ? nil : $0 } ?? Self.topicKey
        let only = Set((environment["SK_FIT_LESSONS"] ?? "").split(separator: ",").compactMap { Int($0.trimmingCharacters(in: .whitespaces)) })
        let lessons = pack.lessons(ofTopic: topic).filter { only.isEmpty || only.contains($0.number) }
        XCTAssertFalse(lessons.isEmpty, "no lesson of \(topic) \(only.sorted()) in content/.build/pack")
        var measured: [PackPlay.ReadFit] = []
        for (number, lesson) in lessons where lesson.paragraphCount > 0 {
            measured += PackPlay.readFit(lesson, name: "\(topic) lesson \(number)", test: self, shotPrefix: "sk130-fit-l\(number)")
        }
        XCTAssertFalse(measured.isEmpty, "no paragraph measured")
        let summary = "SK102 fit summary, \(measured.count) paragraphs, tightest first:\n"
            + measured.sorted { $0.gap < $1.gap }.map(\.line).joined(separator: "\n")
        print(summary)
        let attachment = XCTAttachment(string: summary)
        attachment.name = "sk130-fit-summary"
        attachment.lifetime = .keepAlways
        add(attachment)
        for fit in measured where !fit.fits {
            XCTFail("needs a scroll at the default text size: \(fit.line)")
        }
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }
}
