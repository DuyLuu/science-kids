import XCTest

/// SK-112 A: the iPad's own layouts of Chào mừng, Hồ sơ của bé, Trang chủ and Chủ đề, portrait
/// (820 × 1180) and landscape (1180 × 820), canvas `iPad-Onboarding-*`, `iPad-Home-*`,
/// `iPad-Topic-*`. Each screen is measured in both orientations: the main frame is not the old
/// 600pt paper frame in the middle. Skipped on iPhone (phone layouts: `OnboardingUITests`,
/// `IPadLayoutUITests`). Sync off.
///
/// Screenshots: attached to the test (`sk112a-<screen>-<orientation>`, export them from the
/// `.xcresult`), and written to `SK_SCREENSHOT_DIR` when the runner has it.
@MainActor
final class SK112HomeIPadUITests: XCTestCase {
    private var fixture: LessonFixture!
    private let margin: CGFloat = 32

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        fixture = try LessonFixture.load()
    }

    override func tearDown() async throws {
        XCUIDevice.shared.orientation = .portrait
    }

    /// The grid's trailing inset (`LayoutMetrics.gridTrailingInset`, the widest `offsetAccent`
    /// layer, 5pt): the last avatar ends that far inside the column.
    private let gridInset: CGFloat = 5

    // Each screen is its own test (SK-112 A-1 round 3): a failure on Hồ sơ does not hide Trang
    // chủ and Chủ đề. Every test starts from a reset profile.

    func testWelcomeBothWays() throws {
        let app = try launch()
        // Chào mừng: "Tiếp" 360 at the bottom right; the modes beside the scene (landscape) or in
        // the 560 column in the middle (portrait).
        let bilingual = app.buttons["welcome.mode.bilingual"]
        try bothWays(app, "welcome") { landscape, window in
            let next = app.buttons["welcome.next"].frame
            let card = bilingual.frame
            print("SK-112 A welcome \(landscape ? "landscape" : "portrait"): window \(window.size), next \(next), mode \(card)")
            XCTAssertEqual(next.width, 360, accuracy: 4, "Tiếp 360 \(next)")
            XCTAssertEqual(next.maxX, window.width - margin, accuracy: 4, "Tiếp at the right margin \(next)")
            if landscape {
                XCTAssertGreaterThan(card.minX, margin + 560 + 40, "landscape: the modes right of the scene \(card)")
            } else {
                XCTAssertLessThanOrEqual(card.width, 561, "portrait: the modes in the 560 column \(card)")
                XCTAssertEqual(card.midX, window.width / 2, accuracy: 8, "portrait: the column in the middle \(card)")
            }
        }
    }

    func testProfileBothWays() throws {
        let app = try launch()
        try fillProfile(app)
        // Hồ sơ của bé: landscape words column 400 | form ≤ 620; portrait one 640 column.
        //
        // The column is measured on the avatars: the first starts on the column's left edge, the
        // last ends `gridInset` inside its right edge, and their frames are the cards' own. The
        // zone `ipad.zone.content` (`.contain`, the union of its children) and the text field
        // both report the paper field 7pt out on every side (654 for 640, tester round 2), so
        // the name field is only checked to sit in the middle and to be at most column + 16.
        let field = app.textFields["profile.name"]
        try bothWays(app, "profile") { landscape, window in
            let avatars = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "profile.avatar.")).allElementsBoundByIndex
                .map(\.frame).sorted { $0.minX < $1.minX }
            let name = field.frame
            let start = app.buttons["profile.start"].frame
            print("SK-112 A profile \(landscape ? "landscape" : "portrait"): window \(window.size), avatars \(avatars), name \(name), start \(start)")
            XCTAssertEqual(avatars.count, 6, "six avatars \(avatars)")
            XCTAssertEqual(Set(avatars.map { Int($0.minY.rounded()) }).count, 1, "every avatar on one row \(avatars)")
            guard let firstAvatar = avatars.first, let lastAvatar = avatars.last else { return }
            let left = firstAvatar.minX
            XCTAssertEqual(start.width, 360, accuracy: 4, "Bắt đầu hành trình 360 \(start)")
            if landscape {
                XCTAssertGreaterThan(left, margin + 400 + 50, "landscape: the form right of the 400 column \(firstAvatar)")
                XCTAssertLessThanOrEqual(lastAvatar.maxX + gridInset - left, 621, "landscape: form at most 620 \(avatars)")
                XCTAssertLessThanOrEqual(name.width, 620 + 16, "landscape: the name field in the form \(name)")
                XCTAssertEqual(name.midX, (left + lastAvatar.maxX + gridInset) / 2, accuracy: 8, "landscape: the name field across the form \(name)")
                XCTAssertEqual(start.maxX, window.width - margin, accuracy: 4, "landscape: start at the right margin \(start)")
            } else {
                // The 640 column in the middle: left edge (820 − 640) / 2 = 90, right edge 730.
                let right = window.width - left
                XCTAssertEqual(left, (window.width - 640) / 2, accuracy: 1, "portrait: the 640 column in the middle \(firstAvatar)")
                XCTAssertGreaterThanOrEqual(lastAvatar.maxX, right - gridInset - 1, "portrait: the avatars across the column \(lastAvatar)")
                XCTAssertLessThanOrEqual(lastAvatar.maxX, right + 1, "portrait: the avatars in the column \(lastAvatar)")
                XCTAssertEqual(name.midX, window.width / 2, accuracy: 2, "portrait: the name field in the middle \(name)")
                XCTAssertLessThanOrEqual(name.width, 640 + 16, "portrait: the name field in the 640 column \(name)")
                XCTAssertEqual(start.maxX, right, accuracy: 1, "portrait: start at the right of the column \(start) column \(left)…\(right)")
            }
        }
    }

    func testHomeBothWays() throws {
        let app = try launch()
        try fillProfile(app)
        try openHome(app)
        // Trang chủ: landscape sidebar 300 + column; portrait top bar + the 600 strip at the bottom.
        try bothWays(app, "home") { landscape, window in
            let journey = app.buttons["tab.journey"].frame
            let greeting = app.staticTexts["home.greeting"].frame
            let topic = app.buttons["home.topic.\(fixture.topicKey)"].firstMatch.frame
            let start = app.buttons["home.start_lesson"].firstMatch
            print("SK-112 A home \(landscape ? "landscape" : "portrait"): window \(window.size), tab \(journey), greeting \(greeting), topic \(topic), start \(start.exists ? "\(start.frame)" : "none")")
            if landscape {
                XCTAssertLessThanOrEqual(journey.maxX, 301, "landscape: the tabs on the 300 sidebar \(journey)")
                XCTAssertLessThan(journey.minY, window.height * 0.6, "landscape: the tabs high on the sidebar \(journey)")
                XCTAssertLessThanOrEqual(greeting.maxX, 301, "landscape: the greeting on the sidebar \(greeting)")
                XCTAssertGreaterThan(topic.minX, 300, "landscape: the map in the column \(topic)")
                if start.exists {
                    XCTAssertEqual(start.frame.maxX, window.width - margin - 20, accuracy: 6, "landscape: Học tiếp across the column \(start.frame)")
                }
            } else {
                XCTAssertGreaterThan(journey.minY, window.height * 0.8, "portrait: the tab strip at the bottom \(journey)")
                XCTAssertGreaterThanOrEqual(journey.minX, (window.width - 600) / 2 - 1, "portrait: the strip 600 in the middle \(journey)")
                let words = app.buttons["tab.words"].frame
                XCTAssertLessThanOrEqual(words.maxX, (window.width + 600) / 2 + 1, "portrait: the strip 600 in the middle \(words)")
                XCTAssertLessThan(greeting.minY, window.height * 0.2, "portrait: the greeting on the top bar \(greeting)")
                if start.exists {
                    XCTAssertEqual(start.frame.maxX, window.width - margin - 20, accuracy: 6, "portrait: Học tiếp across the screen \(start.frame)")
                }
            }
        }
    }

    func testTopicBothWays() throws {
        let app = try launch()
        try fillProfile(app)
        try openHome(app)
        // Chủ đề: the header across, then the topic's zone and the lessons as cards in 3 columns.
        let topicButton = app.buttons["home.topic.\(fixture.topicKey)"].firstMatch
        XCTAssertTrue(topicButton.waitForExistence(timeout: 5))
        topicButton.tap()
        XCTAssertTrue(app.descendants(matching: .any)["topic.title"].firstMatch.waitForExistence(timeout: 5), "Topic did not open")
        try bothWays(app, "topic") { landscape, window in
            let cards = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "topic.lesson.")).allElementsBoundByIndex
                .filter { $0.exists && $0.frame.height > 0 }.map(\.frame).sorted { ($0.minY, $0.minX) < ($1.minY, $1.minX) }
            let progress = app.descendants(matching: .any)["topic.progress"].firstMatch.frame
            print("SK-112 A topic \(landscape ? "landscape" : "portrait"): window \(window.size), progress \(progress), cards \(cards.prefix(6))")
            XCTAssertFalse(cards.isEmpty, "no lesson card")
            guard let top = cards.first else { return }
            // The next lesson's card is raised 6pt: the first row is every card about as high as
            // the topmost one, and `first` is its leftmost card.
            let firstRow = cards.filter { abs($0.midY - top.midY) < top.height / 2 }.sorted { $0.minX < $1.minX }
            guard let first = firstRow.first else { return }
            let width: CGFloat = landscape ? 220 : 236
            for card in firstRow { XCTAssertEqual(card.width, width, accuracy: 2, "card \(width) wide \(card)") }
            XCTAssertEqual(firstRow.count, min(3, cards.count), "3 columns \(firstRow)")
            if landscape {
                XCTAssertGreaterThan(first.minX, margin + 340 + 30, "landscape: the cards right of the words column \(first)")
                XCTAssertLessThanOrEqual(progress.maxX, margin + 420 + 1, "landscape: progress in the words column \(progress)")
            } else {
                XCTAssertEqual(first.minX, margin, accuracy: 3, "portrait: 3 × 236 + 2 × 24 fill 756 \(first)")
                XCTAssertLessThan(progress.maxY, first.minY, "portrait: the topic's strip over the cards \(progress)")
            }
        }
        app.buttons["header.back"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 5))
    }

    // MARK: Steps

    /// iPad only; a fresh profile, Chào mừng open.
    private func launch() throws -> XCUIApplication {
        try XCTSkipUnless(UIDevice.current.userInterfaceIdiom == .pad, "SK-112 A: iPad layouts only")
        let app = SKApp.make()
        app.launchArguments = [
            "-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKResetProfile", "YES", "-SKReduceMotion", "YES", "-SKSyncOff", "YES",
        ] + PlayDrag.noHint + LearnGate.off
        app.launch()
        XCTAssertTrue(app.buttons["welcome.mode.bilingual"].waitForExistence(timeout: 15), "Welcome did not open")
        return app
    }

    /// Chào mừng → Song ngữ → Tiếp → name "Minh", avatar Ếch, grade 3 (Hồ sơ stays open).
    private func fillProfile(_ app: XCUIApplication) throws {
        app.buttons["welcome.mode.bilingual"].tap()
        app.buttons["welcome.next"].tap()
        let field = app.textFields["profile.name"]
        XCTAssertTrue(field.waitForExistence(timeout: 5), "Profile did not open")
        field.tap()
        field.typeText("Minh")
        app.buttons["profile.avatar.ech"].tap()
        app.buttons["profile.grade.3"].tap()
    }

    private func openHome(_ app: XCUIApplication) throws {
        app.buttons["profile.start"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 10), "Home did not open")
    }

    /// Portrait, then landscape left: `check` with the window, a screenshot of each.
    private func bothWays(_ app: XCUIApplication, _ name: String, _ check: (Bool, CGRect) -> Void) throws {
        for orientation in [UIDeviceOrientation.portrait, .landscapeLeft] {
            XCUIDevice.shared.orientation = orientation
            sleep(1)
            let window = app.windows.firstMatch.frame
            check(orientation.isLandscape, window)
            try shot("\(name)-\(orientation.isLandscape ? "landscape" : "portrait")")
        }
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
    }

    private func shot(_ name: String) throws {
        let screenshot = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: screenshot)
        attachment.name = "sk112a-\(name)"
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let directory = ProcessInfo.processInfo.environment["SK_SCREENSHOT_DIR"], !directory.isEmpty else { return }
        try screenshot.pngRepresentation.write(to: URL(fileURLWithPath: directory).appendingPathComponent("sk112a-\(name).png"))
    }
}
