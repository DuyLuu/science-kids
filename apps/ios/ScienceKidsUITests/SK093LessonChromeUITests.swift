import XCTest

/// SK-093 (phương án B): inside a lesson (Khởi động → Thưởng) the lesson's own words follow the
/// profile's language mode, not the device language; Cả hai prints English (A2). The Discoverer
/// reward card is read by VoiceOver as one label in one language (Cả hai: English, then
/// Vietnamese), never "Thẻ mới" before an English name. Outside the lesson nothing changes.
///
/// The sample lesson (`LessonFixture`, Discoverer #1 lesson 1) played right on the first try,
/// opened with `-SKOpenLesson`. Muted (`SKApp.make()`, SK-113). Shots go to the `.xcresult` and to
/// `SK_SHOT_DIR` when set (`TEST_RUNNER_SK_SHOT_DIR=…/build/sk093-shots`).
///
/// The Explorer sticker's label is built by the same rule (`LessonChrome.stickerLabel`), checked
/// by `LessonChromeTests` (not walked here: no Explorer lesson opens at Thưởng).
@MainActor
final class SK093LessonChromeUITests: XCTestCase {
    private var fixture: LessonFixture!

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        fixture = try LessonFixture.load()
    }

    /// Criterion 1: English device, Tiếng Việt profile → every lesson word is Vietnamese; five shots.
    func testEnglishDeviceVietnameseMode() throws {
        let app = launch(device: "en", profile: "vi_first")
        defer { app.terminate() }
        let words = Words.vi
        play(app, words: words, shots: "sk093-en-device-vi")
        let card = A2Lesson.element(app, "lesson.reward.card.info")
        XCTAssertTrue(card.label.hasPrefix("Thẻ mới: "), "card label in Vietnamese: '\(card.label)'")
        XCTAssertFalse(card.label.contains("New card"), "no English frame in Tiếng Việt: '\(card.label)'")
    }

    /// Criterion 2: Vietnamese device, English profile → the lesson words are English.
    func testVietnameseDeviceEnglishMode() throws {
        let app = launch(device: "vi", profile: "en_first")
        defer { app.terminate() }
        play(app, words: Words.en, shots: "sk093-vi-device-en")
        let card = A2Lesson.element(app, "lesson.reward.card.info")
        XCTAssertTrue(card.label.hasPrefix("New card: "), "card label in English: '\(card.label)'")
        XCTAssertFalse(card.label.contains("Thẻ mới"), "no Vietnamese frame in English: '\(card.label)'")
    }

    /// Criteria 3 and 4: Vietnamese device, Cả hai → English lesson words (A2); the card's label
    /// says the English sentence, then the Vietnamese one (the old "Thẻ mới, Sunrise" case).
    func testVietnameseDeviceBothMode() throws {
        let app = launch(device: "vi", profile: "bilingual")
        defer { app.terminate() }
        play(app, words: Words.en, shots: "sk093-vi-device-both")
        let label = A2Lesson.element(app, "lesson.reward.card.info").label
        let english = try XCTUnwrap(label.range(of: "New card: "), "English first: '\(label)'")
        let vietnamese = try XCTUnwrap(label.range(of: " Thẻ mới: "), "then Vietnamese: '\(label)'")
        XCTAssertEqual(english.lowerBound, label.startIndex, "English first: '\(label)'")
        XCTAssertLessThan(english.upperBound, vietnamese.lowerBound, "English, then Vietnamese: '\(label)'")
        print("SK-093 card label (Cả hai): '\(label)'")
    }

    // MARK: - Helpers

    /// What the lesson's own words start with, per language (string catalog, `lesson.*`).
    private struct Words {
        let question: String      // lesson.warmup/quiz.progress_a11y "Câu 1 trên 3" · "Question 1 of 3"
        let page: String          // lesson.learn.page_a11y "Trang 1 trên 4" · "Page 1 of 4"
        let nextPage: String      // lesson.learn.next_page (Tổng kết's arrow)
        let starsSuffix: String   // lesson.reward.stars_a11y "Được 2 trên 3 sao" · "2 of 3 stars"
        let home: String          // lesson.reward.home

        static let vi = Words(question: "Câu 1 trên ", page: "Trang 1 trên ", nextPage: "Trang tiếp",
                              starsSuffix: " trên 3 sao", home: "Về hành trình")
        static let en = Words(question: "Question 1 of ", page: "Page 1 of ", nextPage: "Next page",
                              starsSuffix: " of 3 stars", home: "Back to the journey")
    }

    private func launch(device language: String, profile: String) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(\(language))", "-AppleLocale", language == "vi" ? "vi_VN" : "en_US",
                               "-SKSyncOff", "YES", "-SKReduceMotion", "YES",
                               "-SKTestProfile", profile, "-SKResetProfile", "YES", "-SKOpenLesson", LessonFixture.lessonID]
            + PlayDrag.noHint + LearnGate.off
        app.launch()
        return app
    }

    /// Khởi động → Học (→ Chơi) → Quiz → Tổng kết → Thưởng, all right on the first try, checking the
    /// lesson's own words on each screen and taking its shot (`<shots>-1-warmup` … `-5-reward`).
    private func play(_ app: XCUIApplication, words: Words, shots: String,
                      file: StaticString = #filePath, line: UInt = #line) {
        let progress = A2Lesson.element(app, "lesson.progress")
        XCTAssertTrue(progress.waitForExistence(timeout: 20), "Khởi động; \(A2Lesson.screenNow(app))", file: file, line: line)
        XCTAssertTrue(progress.label.hasPrefix(words.question), "Khởi động counter: '\(progress.label)'", file: file, line: line)
        shot("\(shots)-1-warmup")
        for question in fixture.warmup {
            A2Lesson.answer(question, question.right, in: app, file: file, line: line)
            A2Lesson.waitResult(app, question.key, file: file, line: line)
            A2Lesson.next(app, file: file, line: line)
        }

        let page = A2Lesson.element(app, "lesson.learn.page")
        XCTAssertTrue(page.waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))", file: file, line: line)
        XCTAssertTrue(page.label.hasPrefix(words.page), "Học page: '\(page.label)'", file: file, line: line)
        shot("\(shots)-2-learn")
        A2Lesson.learnThroughPlay(app, cards: fixture.sortCards, slug: "sample lesson", file: file, line: line)

        XCTAssertTrue(progress.label.hasPrefix(words.question), "Quiz counter: '\(progress.label)'", file: file, line: line)
        shot("\(shots)-3-quiz")
        for question in fixture.quiz {
            A2Lesson.answer(question, question.right, in: app, file: file, line: line)
            A2Lesson.waitResult(app, question.key, file: file, line: line)
            A2Lesson.next(app, file: file, line: line)
        }

        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10),
                      "Tổng kết; \(A2Lesson.screenNow(app))", file: file, line: line)
        let nextPage = app.buttons["lesson.recap.next"].firstMatch
        XCTAssertEqual(nextPage.label, words.nextPage, "Tổng kết arrow", file: file, line: line)
        shot("\(shots)-4-recap")
        A2Lesson.tap(app, "lesson.recap.next", file: file, line: line)
        A2Lesson.tap(app, "lesson.recap.to_reward", file: file, line: line)

        let stars = A2Lesson.element(app, "lesson.reward.stars")
        XCTAssertTrue(stars.waitForExistence(timeout: 15), "Thưởng; \(A2Lesson.screenNow(app))", file: file, line: line)
        XCTAssertTrue(stars.label.hasSuffix(words.starsSuffix), "Thưởng stars: '\(stars.label)'", file: file, line: line)
        XCTAssertEqual(app.buttons["lesson.reward.home"].firstMatch.label, words.home, "Thưởng home arrow", file: file, line: line)
        XCTAssertTrue(A2Lesson.element(app, "lesson.reward.card.info").waitForExistence(timeout: 5), "the new card", file: file, line: line)
        sleep(1)
        shot("\(shots)-5-reward")
    }

    private func shot(_ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
