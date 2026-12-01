import XCTest

/// SK-112 D: Khởi động and the Quiz on iPad, portrait and landscape (canvas `iPad-Quiz-*`,
/// `iPad-QuizResult-*`, `iPad-Warmup-*`, token `layout.ipad.*`).
///
/// - Discoverer (the sample lesson, `LessonFixture`, opened with `-SKOpenLesson`): the question in
///   the words zone (landscape the `372` column, portrait the strip on top), the choices in the
///   content zone, three pictures in one row (`232 × 200` portrait, `216 × 196` landscape); a
///   wrong try's slip and then the result sheet in the dock at the bottom of the content zone, the
///   arrow `300` at the right margin; the fill's sentence in the content zone; the multi choice
///   "Xong" `360` at the bottom right; the slip and the picks kept through a turn.
/// - Explorer (`TestContent/explorer/fixture-explorer-ios`): the mascot's bubble in the words
///   zone, picture choices `220 × 270` / `200 × 260` in one row, the true / false cards side by
///   side, the order board in the content zone, the arrow `220` at the bottom right.
///
/// iPhone is portrait only and keeps its layout: these tests skip there (the phone runs
/// `LessonUITests`, `SK047FlowUITests`, `SK084*`). Screens are attached and written to
/// `SK_SHOT_DIR` when set.
@MainActor
final class SK112QuizIPadUITests: XCTestCase {
    private let margin: CGFloat = 32
    private let lead: CGFloat = 372
    private let zoneGap: CGFloat = 32

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        try XCTSkipUnless(UIDevice.current.userInterfaceIdiom == .pad, "iPad layouts; iPhone is portrait only")
    }

    override func tearDown() async throws {
        XCUIDevice.shared.orientation = .portrait
    }

    // MARK: Discoverer

    func testDiscovererQuizBothWays() throws {
        let fixture = try LessonFixture.load()
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", LessonFixture.lessonID,
                               "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off
        app.launch()

        // Khởi động 1: the question, the tag, the choices.
        let w1 = fixture.warmup[0]
        XCTAssertTrue(A2Lesson.element(app, "lesson.warmup.tag").waitForExistence(timeout: 20), "Khởi động; \(A2Lesson.screenNow(app))")
        try checkBothWays(app, "sk112d-d-warmup") { where_ in
            checkQuestion(app, where_, lead: "lesson.prompt", answers: w1.options.map { "lesson.choice.\($0)" }, explorer: false)
            XCTAssertTrue(A2Lesson.element(app, "lesson.warmup.tag").exists, "\(where_): the Khởi động tag")
            assertInLead(app, "lesson.warmup.tag", where_)
        }

        // A wrong try: the slip in the dock; kept through a turn.
        A2Lesson.answer(w1, w1.wrongs[0], in: app)
        let slip = A2Lesson.element(app, "lesson.hint")
        XCTAssertTrue(slip.waitForExistence(timeout: 5), "the slip after a wrong try; \(A2Lesson.screenNow(app))")
        try checkBothWays(app, "sk112d-d-retry") { where_ in
            XCTAssertTrue(slip.exists, "\(where_): the slip stays")
            assertInDock(app, slip.frame, where_, "slip")
        }

        // Right: the result sheet in the dock, the arrow 300 at the right margin.
        A2Lesson.answer(w1, w1.right, in: app)
        A2Lesson.waitResult(app, "w1")
        try checkBothWays(app, "sk112d-d-result") { where_ in
            let next = app.buttons["lesson.result.next"].firstMatch.frame
            let window = app.windows.firstMatch.frame
            XCTAssertEqual(next.width, 300, accuracy: 2, "\(where_): the arrow 300 \(next)")
            XCTAssertEqual(next.maxX, window.width - margin - 16, accuracy: 4, "\(where_): the arrow at the sheet's right \(next)")
            assertInDock(app, next, where_, "arrow")
            assertInDock(app, A2Lesson.element(app, "lesson.result.explanation").frame, where_, "explanation")
        }
        A2Lesson.next(app)
        for question in fixture.warmup.dropFirst() {
            A2Lesson.answer(question, question.right, in: app)
            A2Lesson.next(app)
        }

        // Học, Chơi, then the quiz.
        A2Lesson.learnThroughPlay(app, cards: fixture.sortCards, slug: "sample lesson")
        for question in fixture.quiz {
            switch question.format {
            case "fill_blank_bank":
                XCTAssertTrue(app.buttons["lesson.bank.\(question.right[0])"].waitForExistence(timeout: 10), "the fill; \(A2Lesson.screenNow(app))")
                try checkBothWays(app, "sk112d-d-fill") { where_ in
                    checkQuestion(app, where_, lead: "lesson.question", answers: question.right.map { "lesson.bank.\($0)" }, explorer: false, oneRow: false, checkSize: false)
                    assertInContent(app, A2Lesson.element(app, "lesson.prompt").frame, where_, "the sentence")
                }
            case "multi_choice":
                XCTAssertTrue(app.buttons["lesson.choice.\(question.options[0])"].waitForExistence(timeout: 10), "the multi choice; \(A2Lesson.screenNow(app))")
                A2Lesson.answer(question, question.right, check: false, in: app)
                try checkBothWays(app, "sk112d-d-multi") { where_ in
                    checkQuestion(app, where_, lead: "lesson.prompt", answers: question.options.map { "lesson.choice.\($0)" }, explorer: false)
                    let check = app.buttons["lesson.check"].firstMatch.frame
                    let window = app.windows.firstMatch.frame
                    XCTAssertEqual(check.width, 360, accuracy: 2, "\(where_): Xong 360 \(check)")
                    XCTAssertEqual(check.maxX, window.width - margin, accuracy: 3, "\(where_): Xong at the right margin \(check)")
                    assertInDock(app, check, where_, "Xong")
                    for key in question.right {
                        XCTAssertTrue(app.buttons["lesson.choice.\(key)"].isSelected, "\(where_): \(key) still picked")
                    }
                }
                A2Lesson.tap(app, "lesson.check")
                A2Lesson.waitResult(app, question.key)
                A2Lesson.next(app)
                continue
            case "true_false":
                XCTAssertTrue(app.buttons["lesson.tf.true"].waitForExistence(timeout: 10), "the true / false; \(A2Lesson.screenNow(app))")
                try checkBothWays(app, "sk112d-d-tf") { where_ in
                    checkQuestion(app, where_, lead: A2Lesson.element(app, "lesson.statement").exists ? "lesson.statement" : "lesson.prompt",
                                  answers: ["lesson.tf.true", "lesson.tf.false"], explorer: false, checkSize: false)
                }
            default:
                break
            }
            A2Lesson.answer(question, question.right, in: app)
            A2Lesson.waitResult(app, question.key)
            A2Lesson.next(app)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
    }

    // MARK: Explorer

    func testExplorerQuizBothWays() throws {
        let questions = try explorerQuestions()
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", SK084OrderHintUITests.lessonID,
                               "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off
        app.launch()

        for (index, item) in (questions["warmup"] ?? []).enumerated() {
            XCTAssertTrue(app.buttons[A2Lesson.answerID(item.format, item.right)].waitForExistence(timeout: 20), "Khởi động \(item.key); \(A2Lesson.screenNow(app))")
            if index == 0 {
                try checkBothWays(app, "sk112d-x-warmup") { where_ in
                    checkQuestion(app, where_, lead: "lesson.explorer.bubble", answers: item.options.map { "lesson.choice.\($0)" }, explorer: true)
                }
            }
            answerRight(item, in: app)
        }
        A2Lesson.learnToQuiz(app)
        for item in questions["quiz"] ?? [] {
            let first = item.format == "order_sequence" ? "lesson.order.card.\(item.order[0])" : A2Lesson.answerID(item.format, item.right)
            XCTAssertTrue(app.buttons[first].waitForExistence(timeout: 15), "\(item.key); \(A2Lesson.screenNow(app))")
            switch item.format {
            case "true_false" where item.key == (questions["quiz"] ?? []).first { $0.format == "true_false" }?.key:
                try checkBothWays(app, "sk112d-x-tf") { where_ in
                    checkQuestion(app, where_, lead: "lesson.explorer.bubble", answers: ["lesson.tf.true", "lesson.tf.false"], explorer: true, checkSize: false)
                }
            case "order_sequence":
                try checkBothWays(app, "sk112d-x-order") { where_ in
                    checkQuestion(app, where_, lead: "lesson.explorer.bubble", answers: item.order.map { "lesson.order.card.\($0)" }, explorer: true, oneRow: false, checkSize: false)
                }
            default:
                break
            }
            if item.format == "order_sequence" {
                for key in item.order {
                    A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 10)
                    usleep(300_000)
                }
            } else {
                A2Lesson.tap(app, A2Lesson.answerID(item.format, item.right), timeout: 20)
            }
            let next = app.buttons["lesson.explorer.next"].firstMatch
            XCTAssertTrue(next.waitForExistence(timeout: 10), "\(item.key): the arrow; \(A2Lesson.screenNow(app))")
            if item.key == (questions["quiz"] ?? []).first?.key {
                try checkBothWays(app, "sk112d-x-right") { where_ in
                    let window = app.windows.firstMatch.frame
                    XCTAssertEqual(next.frame.width, 220, accuracy: 2, "\(where_): the arrow 220 \(next.frame)")
                    XCTAssertEqual(next.frame.maxX, window.width - margin, accuracy: 3, "\(where_): the arrow at the right margin \(next.frame)")
                    assertInDock(app, next.frame, where_, "arrow")
                }
            }
            next.tap()
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.title").waitForExistence(timeout: 10)
                      || A2Lesson.element(app, "lesson.recap.key_point.1").exists, "Tổng kết; \(A2Lesson.screenNow(app))")
    }

    // MARK: - Checks

    /// The question in the words zone, the answers in the content zone; picture choices in one row
    /// at the token's size (`checkSize`); the header's steps on the right.
    private func checkQuestion(_ app: XCUIApplication, _ where: String, lead: String, answers: [String], explorer: Bool,
                               oneRow: Bool = true, checkSize: Bool = true, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let landscape = window.width > window.height
        assertInLead(app, lead, `where`, file: file, line: line)
        let frames = answers.map { app.buttons[$0].firstMatch.frame }
        XCTAssertFalse(frames.isEmpty, "\(`where`): answers", file: file, line: line)
        for (id, frame) in zip(answers, frames) {
            assertInContent(app, frame, `where`, id, file: file, line: line)
            XCTAssertGreaterThanOrEqual(frame.height, explorer ? 71.5 : 55.5, "\(`where`): \(id) touch target \(frame)", file: file, line: line)
        }
        if oneRow, frames.count <= 4 {
            for frame in frames.dropFirst() {
                XCTAssertEqual(frame.minY, frames[0].minY, accuracy: 1, "\(`where`): one row \(frames)", file: file, line: line)
            }
            let row = frames.reduce(frames[0]) { $0.union($1) }
            let zoneMid = landscape ? (margin + self.lead + zoneGap + window.width - margin) / 2 : window.midX
            XCTAssertEqual(row.midX, zoneMid, accuracy: 3, "\(`where`): the row centred in the content zone \(row)", file: file, line: line)
        }
        if checkSize {
            let expected: CGSize = explorer
                ? (landscape ? CGSize(width: 200, height: 260) : CGSize(width: 220, height: 270))
                : (landscape ? CGSize(width: 216, height: 196) : CGSize(width: 232, height: 200))
            XCTAssertEqual(frames[0].width, expected.width, accuracy: 1.5, "\(`where`): cell width \(frames[0])", file: file, line: line)
            // (tester 01/12, vòng 2: the right answer's button carries SK-084's invisible scroll
            // anchor — `RightAnswerMark`, `ExplorerQuestionStep.swift:564`: a `Color.clear` `barGap`
            // (28) tall, offset `barGap` under the card — which XCUITest unions into the button's
            // frame, so that card measures `cell + 28`. The card itself is the cell's height: read
            // the shortest card of the row. iPhone has the same anchor.)
            let height = frames.map(\.height).min() ?? 0
            XCTAssertEqual(height, expected.height, accuracy: 1.5, "\(`where`): cell height \(frames)", file: file, line: line)
        }
        // The steps and the question counter stand together on the right, the counter flush with
        // the margin. (tester 01/12, vòng 1 mục D: the first form asked `steps.minX > width / 3`.
        // The Discoverer counter is the square chip pm accepted on 01/12 instead of the artboard's
        // "Câu 3/6" text, and six squares make it ~247 wide, so in portrait the steps start at 247.
        // The app keeps the artboard's order and right margin; only the number was wrong. Same
        // shape as the T7 fix for the Chơi header.)
        // (tester 01/12, vòng 2: T13 moved `lesson.progress` onto `ProgressSquares` itself, inside
        // the paper chip, so the Discoverer counter the test reads ends `counterPadding` (16)
        // before the margin; the Explorer pips have no chip and end on it.)
        let steps = A2Lesson.element(app, "lesson.steps").frame
        let counter = A2Lesson.element(app, explorer ? "lesson.explorer.progress" : "lesson.progress").frame
        XCTAssertLessThanOrEqual(counter.maxX, window.width - margin + 1, "\(`where`): the counter inside the right margin \(counter)", file: file, line: line)
        XCTAssertGreaterThanOrEqual(counter.maxX, window.width - margin - 17, "\(`where`): the counter at the right margin \(counter)", file: file, line: line)
        XCTAssertLessThanOrEqual(steps.maxX, counter.minX + 1, "\(`where`): the steps left of the counter \(steps) \(counter)", file: file, line: line)
        XCTAssertGreaterThan(steps.minX, app.buttons["lesson.back"].firstMatch.frame.maxX, "\(`where`): the steps on the right \(steps)", file: file, line: line)
        XCTAssertLessThanOrEqual(steps.maxX, window.width - margin + 1, "\(`where`): inside the margin \(steps)", file: file, line: line)
        // VoiceOver reads the words zone before the content zone.
        let zones = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH %@", "ipad.zone.")).allElementsBoundByIndex.map(\.identifier)
        XCTAssertEqual(zones, ["ipad.zone.lead", "ipad.zone.content"], "\(`where`): zones in reading order", file: file, line: line)
        print("SK-112 D \(`where`): \(lead) \(A2Lesson.element(app, lead).frame), answers \(frames), window \(window)")
    }

    private func assertInLead(_ app: XCUIApplication, _ id: String, _ where: String, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let frame = A2Lesson.element(app, id).frame
        XCTAssertGreaterThanOrEqual(frame.minX, margin - 2, "\(`where`): \(id) from the left margin \(frame)", file: file, line: line)
        if window.width > window.height {
            XCTAssertLessThanOrEqual(frame.maxX, margin + lead + 1, "\(`where`): \(id) in the words column \(frame)", file: file, line: line)
        } else {
            XCTAssertLessThan(frame.maxY, window.height * 0.4, "\(`where`): \(id) in the strip on top \(frame)", file: file, line: line)
        }
    }

    private func assertInContent(_ app: XCUIApplication, _ frame: CGRect, _ where: String, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        XCTAssertLessThanOrEqual(frame.maxX, window.width - margin + 2, "\(`where`): \(what) inside the right margin \(frame)", file: file, line: line)
        if window.width > window.height {
            XCTAssertGreaterThanOrEqual(frame.minX, margin + lead + zoneGap - 2, "\(`where`): \(what) in the content zone \(frame)", file: file, line: line)
        } else {
            XCTAssertGreaterThanOrEqual(frame.minX, margin - 2, "\(`where`): \(what) from the left margin \(frame)", file: file, line: line)
        }
    }

    /// The dock: the bottom `140` of the content zone (a tall slip or sheet may grow it a little).
    private func assertInDock(_ app: XCUIApplication, _ frame: CGRect, _ where: String, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        assertInContent(app, frame, `where`, what, file: file, line: line)
        XCTAssertGreaterThan(frame.minY, window.height - 28 - 220, "\(`where`): \(what) in the dock \(frame)", file: file, line: line)
        XCTAssertLessThanOrEqual(frame.maxY, window.height - 28 + 1, "\(`where`): \(what) above the bottom margin \(frame)", file: file, line: line)
    }

    // MARK: - Helpers

    private struct ExplorerQuestion {
        let key: String
        let format: String
        let right: String
        let options: [String]
        let order: [String]
    }

    private func explorerQuestions() throws -> [String: [ExplorerQuestion]] {
        let url = URL(fileURLWithPath: SK071SortUITests.contentFolder())
            .appendingPathComponent("explorer/fixture-explorer-ios/01-fixture-explorer-ios-lesson.json")
        let lesson = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        var out: [String: [ExplorerQuestion]] = [:]
        for phase in ["warmup", "quiz"] {
            out[phase] = (lesson[phase] as? [[String: Any]] ?? []).map { item in
                let format = item["format"] as? String ?? ""
                let options = item["options"] as? [[String: Any]] ?? []
                let right: String = switch format {
                case "true_false": (item["answer"] as? Bool ?? false) ? "true" : "false"
                default: options.first { $0["correct"] as? Bool == true }?["key"] as? String ?? ""
                }
                return ExplorerQuestion(key: item["key"] as? String ?? "", format: format, right: right,
                                        options: options.compactMap { $0["key"] as? String }, order: item["answer"] as? [String] ?? [])
            }
        }
        return out
    }

    private func answerRight(_ item: ExplorerQuestion, in app: XCUIApplication) {
        if item.format == "order_sequence" {
            for key in item.order {
                A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 10)
                usleep(300_000)
            }
        } else {
            A2Lesson.tap(app, A2Lesson.answerID(item.format, item.right), timeout: 20)
        }
        A2Lesson.tap(app, "lesson.explorer.next", timeout: 10)
    }

    /// Checks then shoots in portrait, then the same in landscape, then back to portrait.
    private func checkBothWays(_ app: XCUIApplication, _ name: String, _ check: (String) -> Void) throws {
        sleep(1)
        check("portrait")
        try shot(app, "\(name)-portrait")
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        check("landscape")
        try shot(app, "\(name)-landscape")
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
    }

    private func shot(_ app: XCUIApplication, _ name: String) throws {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
