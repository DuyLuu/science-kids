import XCTest

/// Duy 30/11 (iPhone 13 Pro Max, 0.3.0): a tapped card "jumps to the left, then into the basket"
/// on the one-basket screen. Motion on, the real lesson `dang-song-da-chet-chua-tung-song`: two
/// right taps in the open basket. The flight is checked by eye on a video of the run
/// (`xcrun simctl io recordVideo`); the test checks the cards end in the basket.
@MainActor
final class BasketFlyUITests: XCTestCase {
    func testTapFliesIntoOpenBasket() throws {
        continueAfterFailure = false
        let pack = try Pack.load()
        let lesson = try pack.lesson("dang-song-da-chet-chua-tung-song")
        let cards = lesson.sortCards
        let open = try XCTUnwrap(cards.first?.group, "a sort_into_groups Chơi")
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", lesson.id]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        for item in lesson.warmup {
            switch item.format {
            case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20)
            default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 20)
            }
            let discoverer = app.buttons["lesson.result.next"].firstMatch
            if discoverer.waitForExistence(timeout: 5) { discoverer.tap() } else { A2Lesson.tap(app, "lesson.explorer.next") }
        }
        A2Lesson.learn(app)
        let basket = app.buttons["lesson.sort.basket.\(open)"].firstMatch
        XCTAssertTrue(basket.waitForExistence(timeout: 10), "the open basket; \(A2Lesson.screenNow(app))")
        sleep(2)
        // Every card of the open basket, the right-most first (the farthest sideways from the
        // basket's middle), so the discs in the basket make room each time.
        let mine = cards.filter { $0.group == open }.map(\.key)
        let byX = mine.map { (key: $0, x: app.buttons["lesson.shelf.\($0)"].firstMatch.frame.midX) }.sorted { $0.x > $1.x }
        for (index, entry) in byX.enumerated() {
            let card = app.buttons["lesson.shelf.\(entry.key)"].firstMatch
            card.tap()
            XCTAssertTrue(card.waitForNonExistence(timeout: 3), "\(entry.key) goes in")
            if index < byX.count - 1 {
                XCTAssertTrue(basket.label.contains(lesson.sortName(of: entry.key)), basket.label)
            }
            sleep(2)
        }
    }
}

private extension Pack.Lesson {
    /// The card's English name (the open basket's label lists the names of its cards).
    func sortName(of key: String) -> String {
        let play = raw["play"] as? [String: Any]
        let item = (play?["items"] as? [[String: Any]] ?? []).first { $0["key"] as? String == key }
        return (item?["label"] as? [String: Any])?["en"] as? String ?? key
    }
}
