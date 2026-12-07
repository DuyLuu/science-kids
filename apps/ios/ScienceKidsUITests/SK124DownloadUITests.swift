import XCTest

/// SK-124 · topics downloaded on demand. The app runs with its bundle only (4 topics:
/// `content/.build/pack-split/bundle`) and an empty store; `SK_CONTENT_BASE_URL` says where
/// topics come from.
///
/// - `testBundledTopicOpensWithoutServer`, `testWithoutBaseURLTopicIsNotOnDevice`,
///   `testUnreachableServerShowsOfflineNotice`: no server needed.
/// - `testDownloadThenOpen`: needs the test server on the Mac and its URL given to the runner,
///   else it is skipped:
///   `cd content/.build/r2-dryrun && python3 -m http.server 8765` (tree of
///   `content-cli publish --out-dir`, SK-123), then
///   `TEST_RUNNER_SK124_SERVER=http://localhost:8765 xcodebuild test … -only-testing:ScienceKidsUITests/SK124DownloadUITests`.
@MainActor
final class SK124DownloadUITests: XCTestCase {
    /// The local test server (`TEST_RUNNER_SK124_SERVER` of xcodebuild's environment).
    nonisolated static let server = ProcessInfo.processInfo.environment["SK124_SERVER"] ?? ""
    /// Discoverer #1 (bundled) and #4 "Não bộ và giác quan" (not bundled, 7.5 MB, the smallest
    /// Discoverer topic in the syllabus).
    static let bundledKey = "new-earth-surface"
    static let remoteKey = "new-brain"

    override func setUp() {
        continueAfterFailure = false
    }

    private func launch(baseURL: String) -> XCUIApplication {
        let app = SKApp.makeBundleOnly(baseURL: baseURL)
        app.launchArguments = ["-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKResetDownloads", "YES", "-SKSyncOff", "YES", "-SKReduceMotion", "YES"]
        app.launch()
        return app
    }

    /// The stop of `key` on the journey, scrolled into view from wherever Home is scrolled: up
    /// when the stop is below the middle of the screen, down when it is above (a test that has
    /// scrolled to a later stop comes back to an earlier one). At most 12 swipes.
    private func stop(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) -> XCUIElement {
        let stop = app.buttons["home.topic.\(key)"].firstMatch
        XCTAssertTrue(stop.waitForExistence(timeout: 15), "no stop \(key) on Home", file: file, line: line)
        let middle = app.windows.firstMatch.frame.midY
        var tries = 0
        while !stop.isHittable, tries < 12 {
            if stop.frame.midY < middle {
                app.swipeDown()
            } else {
                app.swipeUp()
            }
            tries += 1
        }
        XCTAssertTrue(stop.isHittable, "stop \(key) not on screen", file: file, line: line)
        return stop
    }

    func testBundledTopicOpensWithoutServer() {
        let app = launch(baseURL: "none")
        stop(app, Self.bundledKey).tap()
        XCTAssertTrue(app.buttons["topic.lesson.1"].firstMatch.waitForExistence(timeout: 5), "bundled topic did not open")
    }

    func testWithoutBaseURLTopicIsNotOnDevice() {
        let app = launch(baseURL: "none")
        let remote = stop(app, Self.remoteKey)
        XCTAssertTrue(
            remote.label.contains("Not on this device") || remote.label.contains("Chưa có trên máy"),
            "label: \(remote.label)"
        )
        XCTAssertFalse(remote.label.contains("Double tap to get it") || remote.label.contains("Chạm hai lần để tải về"))
        remote.tap()
        XCTAssertFalse(app.buttons["topic.lesson.1"].firstMatch.waitForExistence(timeout: 2), "a topic not on the device opened")
    }

    /// No server at that port: the tap starts a download that cannot connect → the card shows the
    /// error, the offline notice opens once, the topic does not open; a bundled topic still does.
    func testUnreachableServerShowsOfflineNotice() {
        let app = launch(baseURL: "http://localhost:9")
        let remote = stop(app, Self.remoteKey)
        XCTAssertTrue(remote.label.contains("megabyte"), "not-downloaded label: \(remote.label)")
        remote.tap()
        let notice = app.descendants(matching: .any)["download.notice.offline"].firstMatch
        XCTAssertTrue(notice.waitForExistence(timeout: 20), "no offline notice")
        app.buttons["download.notice.ok"].firstMatch.tap()
        XCTAssertFalse(notice.waitForExistence(timeout: 1), "notice did not close")
        XCTAssertTrue(
            remote.label.contains("Could not get it") || remote.label.contains("Chưa tải được"),
            "error label: \(remote.label)"
        )
        XCTAssertFalse(app.buttons["topic.lesson.1"].firstMatch.exists, "the topic opened")
        stop(app, Self.bundledKey).tap()
        XCTAssertTrue(app.buttons["topic.lesson.1"].firstMatch.waitForExistence(timeout: 5), "bundled topic did not open")
    }

    /// With the local server: tap → progress → ready (not opened by itself, pm 06/12) → tap opens
    /// the topic with its lessons.
    func testDownloadThenOpen() throws {
        try XCTSkipIf(Self.server.isEmpty, "TEST_RUNNER_SK124_SERVER not set (python3 -m http.server 8765 in content/.build/r2-dryrun)")
        let app = launch(baseURL: Self.server)
        let remote = stop(app, Self.remoteKey)
        remote.tap()
        let ready = NSPredicate { object, _ in
            guard let label = (object as? XCUIElementAttributes)?.label else { return false }
            return label.contains("Double tap to open") || label.contains("Chạm hai lần để mở")
                || !(label.contains("megabyte") || label.contains("percent") || label.contains("phần trăm")
                    || label.contains("Could not") || label.contains("Chưa tải được"))
        }
        expectation(for: ready, evaluatedWith: remote)
        waitForExpectations(timeout: 180)
        XCTAssertFalse(app.buttons["topic.lesson.1"].firstMatch.exists, "the topic opened by itself")
        remote.tap()
        XCTAssertTrue(app.buttons["topic.lesson.1"].firstMatch.waitForExistence(timeout: 10), "downloaded topic did not open")
    }
}
