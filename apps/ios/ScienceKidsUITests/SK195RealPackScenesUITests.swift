import XCTest

/// SK-195: the six new scenes of the built pack `content/.build/pack`, opened like
/// `SK188RealPackScenesUITests`: warm-up answered, Học turned to the scene, a guess picked, every
/// cue stepped and shot, the explanation readable at the end. The shots are for the eyes.
@MainActor
final class SK195RealPackScenesUITests: XCTestCase {
    private static let repoPack: String = {
        URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
            .appending(path: "../../content/.build/pack").standardizedFileURL.path
    }()

    override func setUp() { continueAfterFailure = false }

    func testDayNightScene() throws { try play(slug: "trai-dat-tu-quay-ngay-va-dem", tag: "daynight", pickWrong: false, reduce: true) }
    func testYearScene() throws { try play(slug: "trai-dat-quay-quanh-mat-troi-mot-nam", tag: "year", pickWrong: false, reduce: true) }
    func testEclipseScene() throws { try play(slug: "nhat-thuc-va-nguyet-thuc", tag: "eclipse", pickWrong: true, reduce: true) }
    func testShadowScene() throws { try play(slug: "bong-doi-theo-gio", tag: "shadow", pickWrong: true, reduce: true) }
    func testWaterScene() throws { try play(slug: "vong-tuan-hoan-cua-nuoc", tag: "water", pickWrong: true, reduce: true) }
    func testVolcanoScene() throws { try play(slug: "nui-lua", tag: "volcano", pickWrong: true, reduce: true) }

    /// Motion on: after the pick the scene runs by itself, every cue, to the explanation.
    func testEclipseRunsByItself() throws { try run(slug: "nhat-thuc-va-nguyet-thuc", tag: "eclipse") }
    func testWaterRunsByItself() throws { try run(slug: "vong-tuan-hoan-cua-nuoc", tag: "water") }

    private func run(slug: String, tag: String) throws {
        let lesson = try Pack.load().lesson(slug)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" }, "\(slug) has no motion_scene in the pack")
        let options = (scene["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        let key = try XCTUnwrap(options.first { $0["correct"] as? Bool == true }?["key"] as? String)
        let app = launch(lesson.id, reduce: false)
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5), "the scene after the pick")
        let end = Date().addingTimeInterval(90)
        var shots = 0
        while !A2Lesson.element(app, "lesson.scene.explanation").exists, Date() < end {
            shots += 1
            PackPlay.shot(self, "sk195-run-\(tag)-\(String(format: "%02d", shots))", probe: probe(app))
            usleep(1_500_000)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explanation").exists, "\(tag): no explanation after 90 s, probe \(probe(app))")
        PackPlay.shot(self, "sk195-run-\(tag)-end", probe: probe(app))
    }

    private func play(slug: String, tag: String, pickWrong: Bool, reduce: Bool) throws {
        let pack = try Pack.load()
        let lesson = try pack.lesson(slug)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" }, "\(slug) has no motion_scene in the pack")
        let cues = scene["cues"] as? [[String: Any]] ?? []
        let options = (scene["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        let label = { (option: [String: Any]) in ((option["label"] as? [String: Any])?["en"] as? String ?? "").count }
        let key = try XCTUnwrap((pickWrong
            ? options.filter { $0["correct"] as? Bool != true }.max { label($0) < label($1) }
            : options.first { $0["correct"] as? Bool == true })?["key"] as? String)
        let app = launch(lesson.id, reduce: reduce)
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        PackPlay.shot(self, "sk195-real-\(tag)-00-predict", probe: nil)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5), "the scene after the pick")
        usleep(1_000_000)
        PackPlay.shot(self, "sk195-real-\(tag)-01-cue1", probe: probe(app))
        // SK-196: the running page of every cue, all of it on screen, the scene's words readable.
        var problems = SK188MotionSceneUITests.runningFits(app, "\(tag) cue 1")
        for index in 1..<cues.count {
            A2Lesson.tap(app, "lesson.scene.next")
            usleep(1_000_000)
            PackPlay.shot(self, "sk195-real-\(tag)-\(String(format: "%02d", index + 1))-cue\(index + 1)", probe: probe(app))
            if index < cues.count - 1 { problems += SK188MotionSceneUITests.runningFits(app, "\(tag) cue \(index + 1)") }
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explanation").waitForExistence(timeout: 3), "the explanation at the last cue")
        let readable = SK188MotionSceneUITests.explanationReadable(app)
        XCTAssertTrue(readable.ok, "\(tag): \(readable.detail)")
        PackPlay.shot(self, "sk195-real-\(tag)-last-readable", probe: probe(app))
        // SK-196: the sheet says the pick; the scene keeps its least size; the buttons are there.
        let picked = try XCTUnwrap(options.first { $0["key"] as? String == key }?["label"] as? [String: Any])["en"] as? String ?? ""
        XCTAssertTrue(SK188MotionSceneUITests.saysTheGuess(app, picked), "\(tag): 'You guessed: \(picked)' on the sheet")
        let canvas = A2Lesson.element(app, "lesson.scene.canvas").frame
        print("SK-196 \(tag) explained: scene \(canvas.size), sheet \(A2Lesson.element(app, "lesson.scene.explained").frame), \(readable.drags) scroll(s)")
        if canvas.width < SK188MotionSceneUITests.leastSceneWidth - 0.5 { problems.append("\(tag) explained: the scene is \(canvas.width) wide") }
        let row = SK188MotionSceneUITests.axisRow(app)
        print("SK-196 \(tag) explained, axis row: \(row.detail)")
        if row.whole != (row.ink > 0) { problems.append("\(tag) explained: the axis row is whole or not drawn; \(row.detail)") }
        let back = SK188MotionSceneUITests.reachable(app, "lesson.scene.prev")
        XCTAssertTrue(back.ok, "\(tag): the buttons from the explanation; \(back.detail)")
        app.buttons["lesson.scene.prev"].firstMatch.tap()
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.subtitle").waitForExistence(timeout: 3), "\(tag): back to the running page; \(back.detail)")
        problems += SK188MotionSceneUITests.runningFits(app, "\(tag) back from the end")
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
        print("SK195 real \(tag): last cue reached, probe \(probe(app))")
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
        if let probe { print("SK195 shot \(name): \(probe)") }
        shot(test, name)
    }
}
