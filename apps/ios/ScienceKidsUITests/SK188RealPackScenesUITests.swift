import XCTest

/// SK-188 (tester, 21/12): the three real scenes of the built pack `content/.build/pack`
/// (flat, 0.5.0), not the fixture. Each lesson is opened with `SK_CONTENT_PACK` pointing at that
/// pack (the app's embedded bundle and the split tree are the older 0.4.0 build, no scenes), its
/// Khởi động answered, Học turned to the scene page, the guess picked, every cue stepped with
/// "next moment" and shot. Nothing is asserted about looks: the shots are for the tester's eyes.
@MainActor
final class SK188RealPackScenesUITests: XCTestCase {
    private static let repoPack: String = {
        URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
            .appending(path: "../../content/.build/pack").standardizedFileURL.path
    }()

    override func setUp() { continueAfterFailure = false }

    func testMoonRealScene() throws { try play(slug: "mat-trang-trang-tron-trang-khuyet", tag: "moon", pickWrong: true, reduce: true) }
    func testEchoRealScene() throws { try play(slug: "tieng-vong-trong-hang-va-trong-nui", tag: "echo", pickWrong: false, reduce: true) }
    func testStormRealScene() throws { try play(slug: "giong-sam-va-set", tag: "storm", pickWrong: false, reduce: true) }
    /// Vòng 3 (tester lỗi A): a wrong guess on the echo and the storm too.
    func testEchoRealSceneWrong() throws { try play(slug: "tieng-vong-trong-hang-va-trong-nui", tag: "echo-wrong", pickWrong: true, reduce: true) }
    func testStormRealSceneWrong() throws { try play(slug: "giong-sam-va-set", tag: "storm-wrong", pickWrong: true, reduce: true) }

    /// The echo scene running by itself (Reduce Motion off): shots while it runs.
    func testEchoRealSceneRunning() throws {
        let pack = try Pack.load()
        let lesson = try pack.lesson("tieng-vong-trong-hang-va-trong-nui")
        let app = launch(lesson.id, reduce: false)
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" })
        let options = (scene["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        let key = try XCTUnwrap(options.first { $0["correct"] as? Bool == true }?["key"] as? String)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        for n in 0..<4 {
            usleep(1_400_000)
            PackPlay.shot(self, "sk188-real-echo-run-\(n)", probe: probe(app))
        }
    }

    private func play(slug: String, tag: String, pickWrong: Bool, reduce: Bool) throws {
        let pack = try Pack.load()
        let lesson = try pack.lesson(slug)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" }, "\(slug) has no motion_scene in the pack")
        let cues = scene["cues"] as? [[String: Any]] ?? []
        let options = (scene["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        // A wrong guess: the one with the longest EN words (the Moon's "Earth's shadow covers it",
        // the tester's vòng 2 case), so the explanation sheet is at its tallest.
        let label = { (option: [String: Any]) in ((option["label"] as? [String: Any])?["en"] as? String ?? "").count }
        let key = try XCTUnwrap((pickWrong
            ? options.filter { $0["correct"] as? Bool != true }.max { label($0) < label($1) }
            : options.first { $0["correct"] as? Bool == true })?["key"] as? String)
        let app = launch(lesson.id, reduce: reduce)
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        PackPlay.shot(self, "sk188-real-\(tag)-00-predict", probe: nil)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5), "the scene after the pick")
        usleep(1_000_000)
        PackPlay.shot(self, "sk188-real-\(tag)-01-cue1", probe: probe(app))
        for index in 1..<cues.count {
            A2Lesson.tap(app, "lesson.scene.next")
            usleep(1_000_000)
            PackPlay.shot(self, "sk188-real-\(tag)-\(String(format: "%02d", index + 1))-cue\(index + 1)", probe: probe(app))
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explanation").waitForExistence(timeout: 3), "the explanation at the last cue")
        // Vòng 3 (tester lỗi A): the whole explanation readable (after scrolling if the page scrolls).
        let readable = SK188MotionSceneUITests.explanationReadable(app)
        XCTAssertTrue(readable.ok, "\(tag): \(readable.detail)")
        PackPlay.shot(self, "sk188-real-\(tag)-last-readable", probe: probe(app))
        print("SK188 real \(tag): last cue reached, probe \(probe(app))")
    }

    private func launch(_ lessonID: String, reduce: Bool) -> XCUIApplication {
        let app = SKApp.make()
        app.launchEnvironment["SK_CONTENT_PACK"] = Self.repoPack
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", lessonID]
            + (reduce ? ["-SKReduceMotion", "YES"] : []) + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + ["-SKPlayProbe", "YES"]
        app.launch()
        return app
    }

    private func toScene(_ app: XCUIApplication) throws {
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 15), "Học; \(A2Lesson.screenNow(app))")
        var taps = 0
        while !A2Lesson.element(app, "lesson.scene.page").exists, taps < 12 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            taps += 1
            _ = A2Lesson.element(app, "lesson.scene.page").waitForExistence(timeout: 1.5)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.page").exists, "no scene page after \(taps) turns; \(A2Lesson.screenNow(app))")
    }

    private func probe(_ app: XCUIApplication) -> String {
        let element = A2Lesson.element(app, "lesson.scene.probe")
        return element.exists ? (element.value as? String ?? "?") : "no probe"
    }
}

private extension PackPlay {
    /// A shot named `name`, the probe's text printed beside it.
    static func shot(_ test: XCTestCase, _ name: String, probe: String?) {
        if let probe { print("SK188 shot \(name): \(probe)") }
        shot(test, name)
    }
}
