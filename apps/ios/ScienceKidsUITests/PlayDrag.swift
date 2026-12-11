import XCTest

/// SK-070: Học's arrow waits for each page's voice. UI tests that run through Học without
/// checking that launch with `-SKLearnGateOff YES` (debug builds only);
/// `SK047FlowUITests.testLearnWaitsForTheVoice` runs without it.
enum LearnGate {
    nonisolated static let off = ["-SKLearnGateOff", "YES"]
}

/// SK-059: on Chơi a tap on a shelf picture opens it big. SK-078: the tray (and its `pick` /
/// `unpick` helpers) is gone; the baskets (`sort_into_groups`) remain.
@MainActor
enum PlayDrag {
    /// Launch arguments of a UI test that is not about the first-time hint.
    nonisolated static let noHint = ["-SKNoPlayHint", "YES"]
    /// SK-073 T3/T8: Chơi's debug probe (`lesson.play.dragmode.<mode>`, `lesson.play.hint.hand`).
    nonisolated static let probe = ["-SKPlayProbe", "YES"]

    /// SK-073 A1: after a picture is still again the screen ignores touches for 0.3 s; a test
    /// waits this long before its next tap.
    nonisolated static let settle: useconds_t = 400_000

    /// SK-071 step 2: launch arguments that pin step 1's screen (every basket at once,
    /// `-SKPlayMode`) whatever `play_mode` the embedded pack's rules carry. One basket at a time
    /// needs no argument since the pack's manifest has `explorer.play_mode` (29/11).
    nonisolated static let allAtOnce = ["-SKPlayMode", "all_at_once"]

    /// SK-071: every card into its basket, then the arrow to the quiz. Works on both screens:
    /// every basket at once (a tap opens the card big, a tap on its small basket sorts it), and
    /// one basket at a time (step 2: only the open basket is a button; a tap on one of its cards
    /// puts it in; the next basket opens once it is full).
    static func sortAll(_ app: XCUIApplication, _ cards: [(key: String, group: String)], slug: String, tapDone: Bool = true,
                        file: StaticString = #filePath, line: UInt = #line) {
        var left = cards
        while !left.isEmpty {
            // The first card whose basket takes cards now (one basket at a time: wait for it).
            var next: Int?
            let deadline = Date().addingTimeInterval(10)
            repeat {
                next = left.firstIndex { app.buttons["lesson.sort.basket.\($0.group)"].exists }
                if next == nil { usleep(200_000) }
            } while next == nil && Date() < deadline
            guard let index = next else {
                XCTFail("no basket open for \(left.map(\.key)) (\(slug))", file: file, line: line)
                return
            }
            let card = left.remove(at: index)
            let cell = app.buttons["lesson.shelf.\(card.key)"].firstMatch
            guard cell.waitForExistence(timeout: 10) else {
                XCTFail("no card \(card.key) (\(slug))", file: file, line: line)
                return
            }
            cell.tap()
            let mini = app.buttons["lesson.play.zoom.sort.\(card.group)"].firstMatch
            if !cell.waitForNonExistence(timeout: 1.5) {
                XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(card.group) (\(slug))", file: file, line: line)
                mini.tap()
            }
            XCTAssertTrue(cell.waitForNonExistence(timeout: 3), "\(card.key) in its basket (\(slug))", file: file, line: line)
            usleep(settle)
        }
        let done = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(done.waitForExistence(timeout: 5), "the baskets are not done (\(slug))", file: file, line: line)
        if tapDone { done.tap() }
    }

    /// SK-080 (E4 30/11): an Explorer `arrange_board` Chơi (one place at a time), then the arrow.
    /// A tap on a card is the answer for the lit place; a wrong card hops back, so the cards are
    /// tapped in the content's order round after round until the board is done. `tapDone` false
    /// (SK-165): the board is left done, its arrow not tapped (the `done` bubble can be read).
    static func arrangeAll(_ app: XCUIApplication, _ cards: [String], slug: String, tapDone: Bool = true,
                           file: StaticString = #filePath, line: UInt = #line) {
        let done = app.buttons["lesson.play.done"].firstMatch
        var rounds = 0
        while !done.exists, rounds <= cards.count {
            for key in cards where !done.exists {
                let card = app.buttons["lesson.arrange.card.\(key)"].firstMatch
                guard card.waitForExistence(timeout: rounds == 0 ? 5 : 0.5), card.isHittable else { continue }
                card.tap()
                usleep(settle)
            }
            rounds += 1
        }
        XCTAssertTrue(done.waitForExistence(timeout: 5), "the board is not done (\(slug))", file: file, line: line)
        if tapDone { done.tap() }
    }
}

/// SK-073 T8: the app's string catalog (`ScienceKids/Resources/Localizable.xcstrings`), read from
/// the repo through `#filePath` like the pack, so a test expects the words the app ships, never
/// a copy of them.
struct StringCatalog {
    let strings: [String: Any]

    static func load(file: String = #filePath) throws -> StringCatalog {
        let url = URL(fileURLWithPath: file).deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("ScienceKids/Resources/Localizable.xcstrings")
        let data = try Data(contentsOf: url)
        let root = try XCTUnwrap(try JSONSerialization.jsonObject(with: data) as? [String: Any], "catalog at \(url.path)")
        return StringCatalog(strings: try XCTUnwrap(root["strings"] as? [String: Any], "no strings"))
    }

    /// English and Vietnamese values of `key` (empty when missing).
    func value(of key: String) -> (en: String, vi: String) {
        func text(_ language: String) -> String {
            let entry = strings[key] as? [String: Any]
            let localizations = entry?["localizations"] as? [String: Any]
            let unit = (localizations?[language] as? [String: Any])?["stringUnit"] as? [String: Any]
            return unit?["value"] as? String ?? ""
        }
        return (text("en"), text("vi"))
    }
}
