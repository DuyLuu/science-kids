import XCTest

/// SK-078 (tester góp ý, overnight 29/11): four SK-073 UI tests left with the tray. What still
/// applies is moved here, on the Discoverer basket screen (`SortStep`, every basket at once) of
/// the iOS test lesson `apps/ios/TestContent/discoverer/fixture-discoverer-sort`, played from the
/// repo's folder with `-SKContentFolder`:
///
/// 1. First-time hint (SK-073 T8): the hint bubble prints the Discoverer line and the hand shows
///    (`lesson.play.hint.hand`, probe).
/// 2. "Chọn" by language (SK-073 T2): the big view of the baskets has no "Chọn" button any more;
///    its small baskets take the language instead: English names only in English, the
///    Vietnamese name in Tiếng Việt.
/// 3. Drag does not open the big view (SK-073 T5): a dragged card, right or wrong, never opens
///    the big view.
///
/// Left out: SK-073 "hold mode" (a drag needs a hold when the page scrolls). On the baskets the
/// mode follows `DiscovererSortLayout.fits`, and 3 baskets + 8 cards fit iPhone 16 (the one
/// simulator of a run), so the hold mode cannot be reached there; it is covered by the unit test
/// `DiscovererSortTests.iPhoneSEPageScrolls` (fits == false → `.hold`).
@MainActor
final class SK078BasketCarryOverUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-0000000079b2"
    let think = (en: "Think and remember", vi: "Suy nghĩ và ghi nhớ")

    override func setUp() {
        continueAfterFailure = false
    }

    func testFirstHintWithHand() throws {
        let app = launch(profile: "YES", hint: true)
        let catalog = try StringCatalog.load()
        let first = catalog.value(of: "lesson.play.hint.first.sort_discoverer")
        let bubble = A2Lesson.element(app, "lesson.play.hint")
        XCTAssertTrue(bubble.waitForExistence(timeout: 5), "the first-time hint; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(bubble.label, first.en, "Cả hai prints the EN line of the Discoverer hint")
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.hint.hand").waitForExistence(timeout: 5), "the hint's hand shows")
        shot(app, "sk078-01-first-hint")
    }

    func testSmallBasketsFollowTheLanguage() throws {
        for (mode, expectsVI) in [("en_first", false), ("vi_first", true)] {
            let app = launch(profile: mode, hint: false)
            app.buttons["lesson.shelf.tray_book"].firstMatch.tap()
            XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "\(mode): the big view")
            let mini = app.buttons["lesson.play.zoom.sort.tray_think"].firstMatch
            XCTAssertTrue(mini.waitForExistence(timeout: 3))
            XCTAssertTrue(mini.label.contains(think.en), "\(mode): the English name is always said: \(mini.label)")
            XCTAssertEqual(mini.label.contains(think.vi), expectsVI, "\(mode): the Vietnamese name only in Tiếng Việt: \(mini.label)")
            shot(app, "sk078-02-mini-\(mode)")
            app.terminate()
        }
    }

    func testDragNeverOpensTheBigView() throws {
        let app = launch(profile: "YES", hint: false)
        let card = app.buttons["lesson.shelf.tray_bike"].firstMatch
        let zoom = A2Lesson.element(app, "lesson.play.zoom")
        card.press(forDuration: 0.6, thenDragTo: app.buttons["lesson.sort.basket.tray_think"].firstMatch)
        XCTAssertFalse(zoom.waitForExistence(timeout: 1.5), "a wrong drag does not open the big view")
        XCTAssertTrue(card.exists, "the wrong card is back on the shelf")
        usleep(PlayDrag.settle)
        card.press(forDuration: 0.6, thenDragTo: app.buttons["lesson.sort.basket.tray_move"].firstMatch)
        XCTAssertTrue(card.waitForNonExistence(timeout: 3), "the right drag puts it in")
        XCTAssertFalse(zoom.exists, "a right drag does not open the big view")
    }

    // MARK: - Helpers

    private func launch(profile: String, hint: Bool) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", profile, "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + (hint ? [] : PlayDrag.noHint) + LearnGate.off + PlayDrag.probe
        app.launch()
        let page = A2Lesson.element(app, "lesson.learn.page")
        XCTAssertTrue(page.waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        var turns = 0
        let basket = app.buttons["lesson.sort.basket.tray_think"].firstMatch
        while !basket.exists, turns < 12 {
            A2Lesson.tap(app, "lesson.explorer.next")
            turns += 1
            _ = basket.waitForExistence(timeout: 1)
        }
        XCTAssertTrue(basket.waitForExistence(timeout: 5), "the baskets; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        return app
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
