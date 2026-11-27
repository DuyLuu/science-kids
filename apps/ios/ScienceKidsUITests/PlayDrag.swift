import XCTest

/// SK-070: Học's arrow waits for each page's voice. UI tests that run through Học without
/// checking that launch with `-SKLearnGateOff YES` (debug builds only);
/// `SK047FlowUITests.testLearnWaitsForTheVoice` runs without it.
enum LearnGate {
    nonisolated static let off = ["-SKLearnGateOff", "YES"]
}

/// SK-059: on Chơi a tap on a shelf picture opens it big; a picture is picked by a long press
/// then a drag onto the tray. UI tests that only need foods on the tray use `pick`.
@MainActor
enum PlayDrag {
    /// Launch arguments of a UI test that is not about the first-time hint.
    nonisolated static let noHint = ["-SKNoPlayHint", "YES"]
    /// SK-073 T3/T8: Chơi's debug probe (`lesson.play.dragmode.<mode>`, `lesson.play.hint.hand`).
    nonisolated static let probe = ["-SKPlayProbe", "YES"]

    /// SK-073 A1: after a picture is still again the screen ignores touches for 0.3 s; a test
    /// waits this long before its next tap.
    nonisolated static let settle: useconds_t = 400_000

    /// Long press (longer than the app's 0.2 s hold) on the shelf picture, then a drag onto the
    /// tray; then waits out the touch lock (SK-073), so the test's next tap counts.
    static func pick(_ app: XCUIApplication, _ key: String, expectOnTray: Bool = true,
                     file: StaticString = #filePath, line: UInt = #line) {
        let item = app.buttons["lesson.shelf.\(key)"].firstMatch
        guard item.waitForExistence(timeout: 5) else {
            XCTFail("no shelf picture \(key)", file: file, line: line)
            return
        }
        let tray = app.descendants(matching: .any)["lesson.play.tray"].firstMatch
        XCTAssertTrue(tray.waitForExistence(timeout: 3), "no tray", file: file, line: line)
        item.press(forDuration: 0.6, thenDragTo: tray)
        if expectOnTray {
            XCTAssertTrue(app.buttons["lesson.tray.\(key)"].firstMatch.waitForExistence(timeout: 3),
                          "\(key) did not go on the tray", file: file, line: line)
        }
        usleep(settle)
    }

    /// A tap on the picture in the tray takes it off (as before SK-059).
    static func unpick(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) {
        let item = app.buttons["lesson.tray.\(key)"].firstMatch
        XCTAssertTrue(item.waitForExistence(timeout: 3), "\(key) is not on the tray", file: file, line: line)
        item.tap()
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
