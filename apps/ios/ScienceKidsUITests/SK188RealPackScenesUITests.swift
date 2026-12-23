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

    /// SK-189 mục 3: Reduce Motion on and a wrong guess on the Moon (the longest sheet, the page
    /// that scrolls on 844 pt). The scene does not run by itself after the pick; at the last cue
    /// the page shows the sheet by itself (no scroll by hand), with no movement (its frame is the
    /// same from the first look on), the scene and its labels whole above it (mục 2).
    func testMoonWrongReduceMotion() throws {
        let pack = try Pack.load()
        let lesson = try pack.lesson("mat-trang-trang-tron-trang-khuyet")
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" })
        let cues = scene["cues"] as? [[String: Any]] ?? []
        let predict = scene["predict"] as? [String: Any] ?? [:]
        let options = predict["options"] as? [[String: Any]] ?? []
        let label = { (option: [String: Any]) in ((option["label"] as? [String: Any])?["en"] as? String ?? "").count }
        let key = try XCTUnwrap(options.filter { $0["correct"] as? Bool != true }.max { label($0) < label($1) }?["key"] as? String)
        let wrongEN = try XCTUnwrap((predict["explanation_wrong"] as? [String: Any])?["en"] as? String)
        let labels = (scene["layers"] as? [[String: Any]] ?? []).filter { $0["kind"] as? String == "label" }
            .compactMap { ($0["label"] as? [String: Any])?["en"] as? String }
        XCTAssertFalse(labels.isEmpty, "the pack's Moon scene has its labels (kind: label)")

        let app = launch(lesson.id, reduce: true)
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        let canvas = app.sliders["lesson.scene.canvas"].firstMatch
        XCTAssertTrue(canvas.waitForExistence(timeout: 5), "the scene after the pick")
        sleep(3)
        XCTAssertTrue(probe(app).hasPrefix("t=0.00 cue=0") && probe(app).contains("playing=0"), "Reduce Motion: nothing ran: \(probe(app))")
        XCTAssertEqual(app.buttons["lesson.scene.play"].label, "Next step")
        for label in labels {
            XCTAssertTrue(canvas.label.contains(label), "the scene's name has its label \(label): \(canvas.label)")
        }

        for _ in 1..<cues.count { A2Lesson.tap(app, "lesson.scene.next") }
        let sheet = A2Lesson.element(app, "lesson.scene.explained")
        XCTAssertTrue(sheet.waitForExistence(timeout: 3), "the explanation at the last cue")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.mark.not_yet").exists, "the not-right mark")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explanation").label.contains(wrongEN), A2Lesson.element(app, "lesson.scene.explanation").label)
        // No movement: the sheet's place, looked at for 1.5 s from 0.2 s after it appears (the
        // page goes to it 80 ms after it is laid out), never changes; with motion on the sheet
        // rises for 0.44 s and the page slides to it until about 0.44 s.
        usleep(200_000)
        let first = sheet.frame
        var frames = [first]
        for _ in 0..<6 {
            usleep(250_000)
            frames.append(sheet.frame)
        }
        for frame in frames {
            XCTAssertEqual(frame.minY, first.minY, accuracy: 0.5, "the sheet does not move: \(frames)")
            XCTAssertEqual(frame.height, first.height, accuracy: 0.5, "\(frames)")
        }
        XCTAssertTrue(probe(app).contains("playing=0"), "still nothing runs: \(probe(app))")
        let readable = SK188MotionSceneUITests.explanationReadable(app)
        XCTAssertTrue(readable.ok, readable.detail)
        XCTAssertEqual(readable.drags, 0, "the page went to the sheet by itself: \(readable.detail)")
        let count = A2Lesson.element(app, "lesson.scene.cue_count").frame
        print("SK189 moon reduce: sheet \(first), scene \(canvas.frame), axis row top \(count.minY) (above scene bottom + gap = scrolled)")
        PackPlay.shot(self, "sk189-real-moon-wrong-reduce-last", probe: probe(app))
    }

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
        // SK-196: the running page of every cue, all of it on screen, the scene's words readable.
        var problems = SK188MotionSceneUITests.runningFits(app, "\(tag) cue 1")
        for index in 1..<cues.count {
            A2Lesson.tap(app, "lesson.scene.next")
            usleep(1_000_000)
            PackPlay.shot(self, "sk188-real-\(tag)-\(String(format: "%02d", index + 1))-cue\(index + 1)", probe: probe(app))
            if index < cues.count - 1 { problems += SK188MotionSceneUITests.runningFits(app, "\(tag) cue \(index + 1)") }
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explanation").waitForExistence(timeout: 3), "the explanation at the last cue")
        // Vòng 3 (tester lỗi A): the whole explanation readable (after scrolling if the page scrolls).
        let readable = SK188MotionSceneUITests.explanationReadable(app)
        XCTAssertTrue(readable.ok, "\(tag): \(readable.detail)")
        PackPlay.shot(self, "sk188-real-\(tag)-last-readable", probe: probe(app))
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
