import XCTest

/// SK-089 "Chưa kiểm được" (tester 01/12): the two paths no UI test walked.
///
/// - 1c: a card put in a basket from the big view (its small baskets) with motion ON flies into
///   the right basket, and its disc arrives by the flight (SK-090 (2): no `pop`, no second
///   landing). Checked by state and frames, not pixels: the card leaves the shelf, the basket's
///   VoiceOver label has it, the basket is back at its place and size (L5), and the play probe lists it as flown in.
/// - 3b: the Topic screen scrolls to the next lesson when it is far down the list (Discoverer
///   `da-va-dat`, 14 lessons, the first 10 seeded done with `-SKSeedProgress`).
@MainActor
final class SK089DeviceGapsUITests: XCTestCase {
    override func setUp() {
        continueAfterFailure = false
    }

    // MARK: 1c

    func testZoomPickFliesIntoBasketWithMotion() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", SK071SortUITests.lessonID]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.allAtOnce + PlayDrag.probe
        app.launch()
        A2Lesson.learn(app)
        let walk = app.buttons["lesson.sort.basket.sort_walk"].firstMatch
        XCTAssertTrue(walk.waitForExistence(timeout: 5), "the baskets; \(A2Lesson.screenNow(app))")
        sleep(1)

        // The test lesson's right pairs (`TestContent/explorer/fixture-explorer-sort`).
        let pairs = [("sort_cat", "sort_walk", "cat"), ("sort_parakeet", "sort_fly", "parakeet"),
                     ("sort_goldfish", "sort_swim", "goldfish"), ("sort_dog", "sort_walk", "dog")]
        var flown: [String] = []
        for (key, group, name) in pairs {
            let basket = app.buttons["lesson.sort.basket.\(group)"].firstMatch
            let before = basket.frame
            let card = app.buttons["lesson.shelf.\(key)"].firstMatch
            XCTAssertTrue(card.waitForExistence(timeout: 3), "\(key) on the shelf")
            card.tap()
            let mini = app.buttons["lesson.play.zoom.sort.\(group)"].firstMatch
            XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(group) in the big view of \(key)")
            mini.tap()
            XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3), "the big view closes")
            XCTAssertTrue(card.waitForNonExistence(timeout: 3), "\(key) leaves the shelf")
            sleep(1)
            XCTAssertTrue(basket.label.lowercased().contains(name), "\(key) in \(group): \(basket.label)")
            // The probe first (tester 01/12): it is what L1 is about.
            flown.append(key)
            let probe = A2Lesson.element(app, "lesson.play.sort.flown")
            XCTAssertTrue(probe.waitForExistence(timeout: 2), "the flown-in probe")
            let keys = Set((probe.value as? String ?? "").split(separator: ",").map(String.init))
            XCTAssertEqual(keys, Set(flown), "every card went in by a flight (disc shows at once, no pop)")
            // SK-089 L5: the nod (1.04, anchored at the bottom) is over after 300 ms and the basket
            // is back at its size, not left at 1.0136.
            let after = basket.frame
            XCTAssertEqual(after.minX, before.minX, accuracy: 0.5, "\(group) back to its place: \(before) → \(after)")
            XCTAssertEqual(after.minY, before.minY, accuracy: 0.5, "\(group) back to its place: \(before) → \(after)")
            XCTAssertEqual(after.width, before.width, accuracy: 0.5, "\(group) back to its size: \(before) → \(after)")
            XCTAssertEqual(after.maxY, before.maxY, accuracy: 0.5, "\(group) bottom never moves: \(before) → \(after)")
        }
        XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 5),
                      "every card in: the arrow; \(A2Lesson.screenNow(app))")
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = "sk089-1c-zoom-flight-done"
        shot.lifetime = .keepAlways
        add(shot)
    }

    // MARK: 3b

    func testTopicScrollsToFarNextLesson() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKOpenTopic", "da-va-dat", "-SKSeedProgress", "10"]
        app.launch()
        let rows = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'topic.lesson.'"))
        XCTAssertTrue(rows.firstMatch.waitForExistence(timeout: 20), "the Topic screen; \(A2Lesson.screenNow(app))")
        let next = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'topic.lesson.' AND label ENDSWITH 'up next'")).firstMatch
        XCTAssertTrue(next.waitForExistence(timeout: 5), "the next lesson's card")
        sleep(2)
        let number = Int(next.identifier.replacingOccurrences(of: "topic.lesson.", with: "")) ?? 0
        XCTAssertGreaterThanOrEqual(number, 11, "10 lessons seeded done: the next is lesson 11 or later (\(next.identifier))")
        let window = app.windows.firstMatch.frame
        let card = next.frame
        XCTAssertTrue(next.isHittable, "the next card is on screen: \(card) in \(window)")
        XCTAssertGreaterThanOrEqual(card.minY, window.minY, "top of the next card on screen: \(card)")
        XCTAssertLessThanOrEqual(card.maxY, window.maxY, "bottom of the next card on screen: \(card)")
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = "sk089-3b-topic-next-far"
        shot.lifetime = .keepAlways
        add(shot)
    }
}
