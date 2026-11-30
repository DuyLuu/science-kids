import XCTest

/// SK-084 (tester 29/11 finding 9): the hint ladder on an Explorer `order_sequence`, on the iOS
/// test lesson `apps/ios/TestContent/explorer/fixture-explorer-ios` (quiz q4: egg → chick → hen),
/// played from the repo's folder with `-SKContentFolder` (no audio: the words of a wrong try end
/// at once, so bậc 1 comes after the 1.6 s fallback). The answers are read from the fixture.
///
/// - Wrong try 1 → bậc 1 (`lesson.explorer.hint` = `soft`), once for the question (PM 29/11): it
///   stays `soft` while the child places cards, never comes back as a new series.
/// - Wrong try 2 → bậc 2 (`strong`) on the first place the last try had wrong; a tap on that
///   place goes on to the next question.
/// - Reduce Motion: the same ladder; the still hand sits inside the place (screenshot `sk084-22`).
@MainActor
final class SK084OrderHintUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-0000000004b0"

    private struct Question {
        let key: String
        let format: String
        let right: String
        let order: [String]
    }

    private var questions: [String: [Question]] = [:]

    override func setUp() async throws {
        continueAfterFailure = false
        let url = URL(fileURLWithPath: SK071SortUITests.contentFolder())
            .appendingPathComponent("explorer/fixture-explorer-ios/01-fixture-explorer-ios-lesson.json")
        let lesson = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        for phase in ["warmup", "quiz"] {
            questions[phase] = (lesson[phase] as? [[String: Any]] ?? []).map { item in
                let format = item["format"] as? String ?? ""
                let options = item["options"] as? [[String: Any]] ?? []
                let right: String = switch format {
                case "true_false": (item["answer"] as? Bool ?? false) ? "true" : "false"
                default: options.first { $0["correct"] as? Bool == true }?["key"] as? String ?? ""
                }
                return Question(key: item["key"] as? String ?? "", format: format, right: right, order: item["answer"] as? [String] ?? [])
            }
        }
    }

    func testOrderLadder() throws {
        try ladder(reduceMotion: false, shots: ("sk084-20-order-soft", "sk084-21-order-strong"))
    }

    func testOrderLadderReduceMotion() throws {
        try ladder(reduceMotion: true, shots: ("sk084-22-rm-order-soft", "sk084-23-rm-order-strong"))
    }

    private func ladder(reduceMotion: Bool, shots: (soft: String, strong: String)) throws {
        let quiz = try XCTUnwrap(questions["quiz"])
        let orderIndex = try XCTUnwrap(quiz.firstIndex { $0.format == "order_sequence" })
        let order = quiz[orderIndex]
        XCTAssertEqual(order.order.count, 3)
        let app = launch(reduceMotion: reduceMotion)

        // Khởi động, Học, then the quiz up to the order, every answer right.
        for item in questions["warmup"] ?? [] { answerRight(item, in: app) }
        A2Lesson.learnToQuiz(app)
        for item in quiz.prefix(orderIndex) { answerRight(item, in: app) }
        let first = app.buttons["lesson.order.card.\(order.order[0])"].firstMatch
        XCTAssertTrue(first.waitForExistence(timeout: 10), "the order question; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(hint(app), "off")

        // Try 1, every place wrong (the answer turned once: hen, egg, chick).
        let wrong = [order.order[2], order.order[0], order.order[1]]
        place(wrong, in: app)
        XCTAssertTrue(wait(timeout: 15) { self.hint(app) == "soft" }, "bậc 1 after the first wrong try; hint=\(hint(app))")
        shot(app, shots.soft)
        // Bậc 1 is once per question: placing the first card does not start another hint.
        tapCard(order.order[0], in: app)
        usleep(800_000)
        XCTAssertEqual(hint(app), "soft", "placing a card keeps bậc 1 as it was")

        // Try 2 wrong again (egg is in place 1; then hen, chick): out of tries → bậc 2 on place 2.
        place([order.order[2], order.order[1]], in: app)
        XCTAssertTrue(wait(timeout: 15) { self.hint(app) == "strong" }, "bậc 2 once out of tries; hint=\(hint(app))")
        let hinted = app.buttons["lesson.order.place.2"].firstMatch
        XCTAssertTrue(hinted.exists, "the place that carries bậc 2")
        sleep(1)
        shot(app, shots.strong)
        hinted.tap()
        let next = quiz[orderIndex + 1]
        XCTAssertTrue(app.buttons[A2Lesson.answerID(next.format, next.right)].firstMatch.waitForExistence(timeout: 10),
                      "the hinted place goes on to the next question; \(A2Lesson.screenNow(app))")
    }

    // MARK: - Helpers

    private func launch(reduceMotion: Bool) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        return app
    }

    private func answerRight(_ item: Question, in app: XCUIApplication) {
        if item.format == "order_sequence" {
            place(item.order, in: app)
        } else {
            A2Lesson.tap(app, A2Lesson.answerID(item.format, item.right), timeout: 20)
        }
        A2Lesson.tap(app, "lesson.explorer.next", timeout: 10)
    }

    private func place(_ keys: [String], in app: XCUIApplication) {
        for key in keys { tapCard(key, in: app) }
    }

    private func tapCard(_ key: String, in app: XCUIApplication) {
        A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 10)
        usleep(300_000)
    }

    private func hint(_ app: XCUIApplication) -> String {
        A2Lesson.element(app, "lesson.explorer.hint").value as? String ?? "?"
    }

    private func wait(timeout: TimeInterval, until condition: () -> Bool) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            if condition() { return true }
            usleep(250_000)
        } while Date() < deadline
        return false
    }

    private func shot(_ app: XCUIApplication, _ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"] else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
