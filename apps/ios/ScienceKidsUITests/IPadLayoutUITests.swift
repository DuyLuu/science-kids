import XCTest

/// SK-013: the iPad layouts (regular width) of Trang chủ, Học, Chơi, Quiz (SK-112 B–D: own zones), the 600pt paper frame of
/// the other screens, rotation in the middle of a quiz. On iPhone the same tests check that the
/// phone layout is unchanged where it matters (frames, touch targets). Sync off (`-SKSyncOff`).
///
/// `SK_SCREENSHOT_DIR` (as `TEST_RUNNER_SK_SCREENSHOT_DIR`) saves `<device>-ipad-<screen>-<orientation>.png`.
@MainActor
final class IPadLayoutUITests: XCTestCase {
    private var fixture: LessonFixture!

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        fixture = try LessonFixture.load()
    }

    override func tearDown() async throws {
        XCUIDevice.shared.orientation = .portrait
    }

    private var isPad: Bool { UIDevice.current.userInterfaceIdiom == .pad }

    private func launch() -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = [
            "-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKResetProfile", "YES", "-SKReduceMotion", "YES", "-SKSyncOff", "YES",
        ] + PlayDrag.noHint + LearnGate.off
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    private func tap(_ app: XCUIApplication, _ identifier: String, file: StaticString = #filePath, line: UInt = #line) {
        let target = app.buttons[identifier].firstMatch
        XCTAssertTrue(target.waitForExistence(timeout: 5), "no button \(identifier)", file: file, line: line)
        target.tap()
    }

    private func createProfile(_ app: XCUIApplication, shots: Bool = false) throws {
        XCTAssertTrue(app.buttons["welcome.mode.bilingual"].waitForExistence(timeout: 15), "Welcome did not open")
        if shots { try shot("01-welcome") }
        app.buttons["welcome.mode.bilingual"].tap()
        app.buttons["welcome.next"].tap()
        let field = app.textFields["profile.name"]
        XCTAssertTrue(field.waitForExistence(timeout: 5))
        field.tap()
        field.typeText("Minh")
        app.buttons["profile.avatar.ech"].tap()
        app.buttons["profile.grade.3"].tap()
        if shots { try shot("02-profile") }
        app.buttons["profile.start"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 10), "Home did not open")
    }

    /// Right on the first try, then on to the next screen (SK-060: the tap is the answer since
    /// SK-043; multi choice has "Xong").
    private func answer(_ question: LessonFixture.Question, check: Bool, in app: XCUIApplication) {
        A2Lesson.answer(question, question.right, in: app)
        A2Lesson.next(app)
    }

    private func toLearn(_ app: XCUIApplication, shots: Bool = false) throws {
        // SK-035 tester #1: the fixture lesson through its topic ("Học tiếp" opens the journey's
        // first written lesson, another one).
        fixture.open(in: app)
        if shots {
            // Khởi động 1 answered right: the word in the blank and the result sheet.
            let w1 = fixture.warmup[0]
            A2Lesson.answer(w1, w1.right, in: app)
            A2Lesson.waitResult(app, "w1")
            try shot("08-warmup-right")
            A2Lesson.next(app)
            for question in fixture.warmup.dropFirst() { answer(question, check: false, in: app) }
        } else {
            for question in fixture.warmup { answer(question, check: false, in: app) }
        }
        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 5), "Học did not open")
    }

    /// Học, then the sample lesson's baskets when it has them (29/11 pack, SK-079), to the quiz.
    private func toQuiz(_ app: XCUIApplication) {
        A2Lesson.learnThroughPlay(app, cards: fixture.sortCards, slug: "sample lesson")
    }

    private func shot(_ name: String) throws {
        guard let directory = ProcessInfo.processInfo.environment["SK_SCREENSHOT_DIR"], !directory.isEmpty else { return }
        let device = (ProcessInfo.processInfo.environment["SIMULATOR_DEVICE_NAME"] ?? "device")
            .lowercased().replacingOccurrences(of: " ", with: "-")
            .replacingOccurrences(of: "(", with: "").replacingOccurrences(of: ")", with: "")
        let orientation = XCUIDevice.shared.orientation.isLandscape ? "landscape" : "portrait"
        sleep(1)
        try XCUIScreen.main.screenshot().pngRepresentation
            .write(to: URL(fileURLWithPath: directory).appendingPathComponent("\(device)-ipad-\(name)-\(orientation).png"))
    }

    /// Portrait and, on iPad, landscape of the screen showing now.
    private func shotBothWays(_ name: String) throws {
        try shot(name)
        guard isPad else { return }
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        try shot(name)
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
    }

    /// The frame of the screen's content: the lesson title (or another anchor) must sit inside the
    /// 600pt paper frame, centred, in regular width; across the phone in compact.
    private func checkPaperFrame(_ app: XCUIApplication, anchor: String, _ screen: String, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let target = element(app, anchor)
        XCTAssertTrue(target.waitForExistence(timeout: 5), "\(screen): no \(anchor)", file: file, line: line)
        let frame = target.frame
        if isPad {
            let frameMinX = (window.width - 600) / 2
            XCTAssertGreaterThanOrEqual(frame.minX, frameMinX + 27, "\(screen): \(anchor) at \(frame) is left of the paper frame (window \(window.width))", file: file, line: line)
            XCTAssertLessThanOrEqual(frame.maxX, frameMinX + 600 - 27, "\(screen): \(anchor) at \(frame) is right of the paper frame", file: file, line: line)
        } else {
            XCTAssertGreaterThanOrEqual(frame.minX, 19, "\(screen): \(anchor) at \(frame)", file: file, line: line)
        }
    }

    /// SK-112 B: on iPad, the words zone and the content zone (`IPadZoneCheck`); on iPhone the
    /// phone layout (the anchor across the phone).
    private func checkZones(_ app: XCUIApplication, anchor: String, lead: String, button: String, _ screen: String,
                            buttonInLeadWhenLandscape: Bool = false, file: StaticString = #filePath, line: UInt = #line) {
        guard isPad else {
            checkPaperFrame(app, anchor: anchor, screen, file: file, line: line)
            return
        }
        IPadZoneCheck.check(app, lead: lead, button: button, screen, buttonInLeadWhenLandscape: buttonInLeadWhenLandscape, file: file, line: line)
    }

    /// SK-112 D: the question (`lesson.prompt`) in the words zone, the choices in the content zone
    /// (landscape right of the `372` column; portrait under the strip).
    private func checkQuizZones(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let prompt = element(app, "lesson.prompt")
        XCTAssertTrue(prompt.waitForExistence(timeout: 5), "Quiz: no prompt", file: file, line: line)
        let choice = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "lesson.choice.")).firstMatch.frame
        if window.width > window.height {
            XCTAssertLessThanOrEqual(prompt.frame.maxX, 32 + 372 + 1, "landscape: the question in the words column \(prompt.frame)", file: file, line: line)
            XCTAssertGreaterThanOrEqual(choice.minX, 32 + 372 + 32 - 2, "landscape: the choices in the content zone \(choice)", file: file, line: line)
        } else {
            XCTAssertLessThan(prompt.frame.maxY, choice.minY, "portrait: the question over the choices \(prompt.frame) \(choice)", file: file, line: line)
        }
        print("SK-112 D quiz \(window.width > window.height ? "landscape" : "portrait"): prompt \(prompt.frame), choice \(choice)")
    }

    /// SK-112 B (quyết định 5): Tổng kết on iPad. Landscape: the two pages open as a book, the key
    /// points on the left sheet, the objective on the right one, one arrow to the reward.
    /// Portrait: page 1 with the key points in three columns.
    private func checkRecap(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        guard isPad else {
            checkPaperFrame(app, anchor: "lesson.recap.key_point.1", "Tổng kết", file: file, line: line)
            return
        }
        let window = app.windows.firstMatch.frame
        let first = element(app, "lesson.recap.key_point.1")
        let second = element(app, "lesson.recap.key_point.2")
        XCTAssertTrue(first.waitForExistence(timeout: 5), "Tổng kết: no key point 1", file: file, line: line)
        if window.width > window.height {
            let objective = element(app, "lesson.recap.objective")
            XCTAssertTrue(objective.waitForExistence(timeout: 5), "landscape: the objective is on the right sheet", file: file, line: line)
            XCTAssertLessThan(first.frame.maxX, window.midX, "landscape: key points on the left sheet \(first.frame)", file: file, line: line)
            XCTAssertGreaterThan(objective.frame.minX, window.midX, "landscape: objective on the right sheet \(objective.frame)", file: file, line: line)
            XCTAssertTrue(app.buttons["lesson.recap.to_reward"].exists, "landscape: one arrow to the reward", file: file, line: line)
            XCTAssertFalse(app.buttons["lesson.recap.next"].exists, "landscape: no second page", file: file, line: line)
            print("SK-112 recap landscape: key point 1 \(first.frame), objective \(objective.frame)")
        } else {
            XCTAssertTrue(second.exists)
            XCTAssertEqual(first.frame.minY, second.frame.minY, accuracy: 2, "portrait: key points side by side", file: file, line: line)
            XCTAssertGreaterThan(second.frame.minX, first.frame.maxX, "portrait: three columns", file: file, line: line)
            print("SK-112 recap portrait: key point 1 \(first.frame), key point 2 \(second.frame)")
        }
    }

    /// Checks then shoots the screen in portrait and, on iPad, in landscape too (back to portrait).
    private func checkBothWays(_ name: String, _ check: () -> Void) throws {
        check()
        try shot(name)
        guard isPad else { return }
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        check()
        try shot(name)
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
    }

    // MARK: - Acceptance

    /// Trang chủ: the sidebar with the four tabs and the journey in regular width, the bottom strip
    /// in compact; then Học, Chơi, Quiz, Thưởng in the paper frame. Screenshots of each, both ways.
    func testScreensAndScreenshots() throws {
        let app = launch()
        try createProfile(app, shots: true)
        // Home.
        let journeyTab = app.buttons["tab.journey"]
        XCTAssertTrue(journeyTab.waitForExistence(timeout: 5))
        let window = app.windows.firstMatch.frame
        if isPad {
            XCTAssertLessThan(journeyTab.frame.minY, window.height / 2, "regular: the tabs are on the sidebar, at the top")
            XCTAssertLessThan(journeyTab.frame.maxX, 341, "regular: in the 340pt sidebar")
            XCTAssertGreaterThan(element(app, "home.greeting").frame.minX, 340, "regular: the greeting in the content column")
            // SK-034 spec 11: the map in the content column, the stages on the sidebar.
            XCTAssertGreaterThan(app.buttons["home.topic.\(fixture.topicKey)"].frame.minX, 340, "regular: the journey map in the content column")
            XCTAssertLessThan(app.buttons["home.sidebar.segment.1"].frame.maxX, 341, "regular: the stages on the sidebar")
        } else {
            XCTAssertGreaterThan(journeyTab.frame.minY, window.height / 2, "compact: the bottom strip")
        }
        XCTAssertGreaterThanOrEqual(app.buttons["home.streak"].frame.height, 55.5, "chips raised to 56")
        try shotBothWays("04-home")
        // SK-035: the Thẻ tab stays in the content column.
        tap(app, "tab.cards")
        XCTAssertTrue(element(app, "cards.title").waitForExistence(timeout: 5))
        if isPad { XCTAssertGreaterThan(element(app, "cards.title").frame.minX, 340) }
        tap(app, "tab.journey")
        // Chủ đề: the phone layout in the paper frame (SK-062: the sample lesson's topic).
        tap(app, "home.topic.\(fixture.topicKey)")
        checkPaperFrame(app, anchor: "topic.title", "Chủ đề")
        try shot("05-topic")
        tap(app, "header.back")
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 5))

        try toLearn(app, shots: true)
        try checkBothWays("09-learn") { checkZones(app, anchor: "lesson.learn.sentence", lead: "lesson.learn.sentence", button: "lesson.explorer.next", "Học") }
        // SK-043: "Từ mới" is the last page of the picture book.
        let words = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH %@", "lesson.word_list."))
        for _ in 0..<fixture.exploreGroups.count where !words.firstMatch.exists {
            tap(app, "lesson.explorer.next")
            _ = words.firstMatch.waitForExistence(timeout: 2)
        }
        XCTAssertTrue(words.firstMatch.exists, "no Từ mới page")
        for word in words.allElementsBoundByIndex {
            XCTAssertGreaterThanOrEqual(word.frame.height, 55.5, "Từ mới \(word.identifier) raised to 56")
        }
        try checkBothWays("09-learn-words") { checkZones(app, anchor: words.firstMatch.identifier, lead: "ipad.lead.line", button: "lesson.explorer.next", "Từ mới") }
        // SK-078: no Chơi in the sample lesson; the baskets' shelf on iPad is SK-071's (`SK071SortUITests`).
        toQuiz(app)
        // A2 `q1-ask`: three picture cards, 136 high one under the other. SK-112 D: on iPad the
        // question in the words zone, the cards in the content zone. T18 (tester 01/12, D2): three
        // picture choices are a column of 5:2 cards, `424 × 184` portrait, `334 × 148` landscape
        // (token `layout.ipad.grid.choice_picture.column_*`), not the old `232 × 200` / `216 × 196`
        // row — `SK112QuizIPadUITests` checks the column's gap and centre.
        try checkBothWays("11-quiz") {
            if isPad {
                checkQuizZones(app)
            } else {
                checkPaperFrame(app, anchor: "lesson.prompt", "Quiz")
            }
            let option = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "lesson.choice.")).firstMatch.frame
            let landscape = app.windows.firstMatch.frame.width > app.windows.firstMatch.frame.height
            XCTAssertEqual(option.height, isPad ? (landscape ? 148 : 184) : 136, accuracy: 1, "quiz cell \(option)")
            if isPad {
                XCTAssertEqual(option.width, landscape ? 334 : 424, accuracy: 1, "quiz cell \(option)")
            }
        }
        // The result sheet: phone, the arrow across the frame; iPad (SK-112 D, quyết định 4), the
        // sheet in the dock at the bottom of the content zone, the arrow 300 at its right.
        answer(fixture.quiz[0], check: true, in: app)
        let next = fixture.quiz[1]
        A2Lesson.answer(next, next.right, in: app)
        A2Lesson.waitResult(app, next.key)
        let button = app.buttons["lesson.result.next"].frame
        if isPad {
            XCTAssertEqual(button.width, 300, accuracy: 2, "result arrow 300: \(button)")
            XCTAssertEqual(button.maxX, window.width - 32 - 16, accuracy: 4, "at the sheet's right: \(button)")
            XCTAssertGreaterThan(button.minY, window.height * 0.75, "in the dock: \(button)")
        }
        try shot("11-quiz-result")
        tap(app, "lesson.result.next")
        for question in fixture.quiz.dropFirst(2) { answer(question, check: true, in: app) }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết did not open")
        try checkBothWays("12-recap") { checkRecap(app) }
        if isPad {
            // Portrait page 2 ("Nhớ nhé"), then on to the reward.
            tap(app, "lesson.recap.next")
            XCTAssertTrue(element(app, "lesson.recap.objective").waitForExistence(timeout: 5))
            try shot("12-recap-page2")
            tap(app, "lesson.recap.to_reward")
            XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open")
        } else {
            A2Lesson.throughRecap(app)
        }
        try checkBothWays("13-reward") { checkZones(app, anchor: "lesson.reward.score", lead: "lesson.reward.title", button: "lesson.reward.home", "Thưởng", buttonInLeadWhenLandscape: true) }
    }

    /// Ticket: at the multi choice question with answers picked (question 5 of Ăn uống lành mạnh;
    /// SK-062: question 3 of the sample lesson, found by its format), turn the iPad from portrait to
    /// landscape and back: same question, the picks are still there. Two cards are picked (not
    /// checked), right or not, so the question stays open.
    func testRotationKeepsTheQuizState() throws {
        try XCTSkipUnless(isPad, "iPhone is portrait only")
        let app = launch()
        try createProfile(app)
        try toLearn(app)
        toQuiz(app)
        let index = try XCTUnwrap(fixture.quiz.firstIndex { $0.format == "multi_choice" }, "the sample lesson has a multi choice question")
        let number = "Câu \(index + 1) trên \(fixture.quiz.count)"
        for question in fixture.quiz.prefix(index) { answer(question, check: true, in: app) }
        A2Lesson.waitQuiz(app)
        let counter = element(app, "lesson.progress")
        XCTAssertEqual(counter.label, number)
        let question = fixture.quiz[index]
        let picks = Array(question.options.prefix(2))
        for key in picks { tap(app, "lesson.choice.\(key)") }
        for key in picks { XCTAssertTrue(app.buttons["lesson.choice.\(key)"].isSelected, "\(key) picked") }

        for orientation in [UIDeviceOrientation.landscapeLeft, .portrait, .landscapeRight, .portrait] {
            XCUIDevice.shared.orientation = orientation
            sleep(1)
            XCTAssertEqual(counter.label, number, "after turning to \(orientation.rawValue)")
            for key in picks {
                XCTAssertTrue(app.buttons["lesson.choice.\(key)"].isSelected, "\(key) still picked after turning to \(orientation.rawValue)")
            }
            for key in question.options.dropFirst(2) { XCTAssertFalse(app.buttons["lesson.choice.\(key)"].isSelected, "\(key) not picked") }
            checkQuizZones(app)
        }
        print("rotation: '\(number)' and picks \(picks) kept through landscape left, portrait, landscape right, portrait")
    }

    /// SK-112 B: turning the iPad on Học keeps the page (page 2), its voice is not played again
    /// (`-SKAudioProbe`: the page's `learn.explore.<group>` autoplayed once), the zones follow
    /// the orientation; VoiceOver order: the words zone before the content zone.
    func testRotationKeepsTheLearnPage() throws {
        try XCTSkipUnless(isPad, "iPhone is portrait only")
        try XCTSkipUnless(fixture.exploreGroups.count >= 2, "the sample lesson has two Học pages")
        let app = SKApp.make()
        app.launchArguments = [
            "-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKResetProfile", "YES", "-SKReduceMotion", "YES", "-SKSyncOff", "YES", "-SKAudioProbe", "YES",
        ] + PlayDrag.noHint + LearnGate.off
        app.launch()
        try createProfile(app)
        try toLearn(app)
        tap(app, "lesson.explorer.next")
        let group = fixture.exploreGroups[1]
        let pageGroup = element(app, "lesson.learn.group.\(group)")
        XCTAssertTrue(pageGroup.waitForExistence(timeout: 5), "page 2 (\(group)) did not open")
        let pageBar = element(app, "lesson.learn.page")
        let pageLabel = pageBar.label
        let voice = "learn.explore.\(group)"
        func autoplays() -> Int {
            let value = element(app, "debug.audio").value as? String ?? ""
            guard let data = value.data(using: .utf8),
                  let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let stats = json["stats"] as? [String: Any], let list = stats["autoplayed"] as? [String] else { return -1 }
            return list.filter { $0 == voice }.count
        }
        sleep(1)
        let before = autoplays()
        XCTAssertEqual(before, 1, "page 2 played by itself once")
        for orientation in [UIDeviceOrientation.landscapeLeft, .portrait, .landscapeRight, .portrait] {
            XCUIDevice.shared.orientation = orientation
            sleep(1)
            XCTAssertTrue(pageGroup.exists, "still page 2 after turning to \(orientation.rawValue)")
            XCTAssertEqual(pageBar.label, pageLabel, "page bar after turning to \(orientation.rawValue)")
            XCTAssertEqual(autoplays(), before, "the page's voice did not play again after turning to \(orientation.rawValue)")
            checkZones(app, anchor: "lesson.learn.sentence", lead: "lesson.learn.sentence", button: "lesson.explorer.next", "Học \(orientation.rawValue)")
            // VoiceOver reads the elements in this order: the words zone comes first.
            let zones = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH %@", "ipad.zone.")).allElementsBoundByIndex.map(\.identifier)
            XCTAssertEqual(zones, ["ipad.zone.lead", "ipad.zone.content"], "zones in reading order")
        }
        print("SK-112 learn rotation: '\(pageLabel)', \(voice) autoplayed \(before)× through landscape left, portrait, landscape right, portrait")
    }

    /// Every button ≥ 56 × 56 on Trang chủ in both orientations (sidebar rows, chips, journey).
    func testHomeTouchTargetsBothWays() throws {
        let app = launch()
        try createProfile(app)
        for orientation in isPad ? [UIDeviceOrientation.portrait, .landscapeLeft] : [.portrait] {
            XCUIDevice.shared.orientation = orientation
            sleep(1)
            var count = 0
            for button in app.buttons.allElementsBoundByIndex where button.isHittable {
                XCTAssertGreaterThanOrEqual(button.frame.width, 55.5, "'\(button.label)' \(button.frame)")
                XCTAssertGreaterThanOrEqual(button.frame.height, 55.5, "'\(button.label)' \(button.frame)")
                XCTAssertFalse(button.label.isEmpty)
                count += 1
            }
            print("home touch targets (\(orientation.isLandscape ? "landscape" : "portrait")): \(count) buttons ≥ 56pt")
        }
    }
}
