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

// MARK: - SK-197, tester

extension SK195RealPackScenesUITests {
    private static let nineScenes: [(slug: String, tag: String)] = [
        ("mat-trang-trang-tron-trang-khuyet", "moon"), ("tieng-vong-trong-hang-va-trong-nui", "echo"),
        ("giong-sam-va-set", "storm"), ("trai-dat-tu-quay-ngay-va-dem", "daynight"),
        ("trai-dat-quay-quanh-mat-troi-mot-nam", "year"), ("nhat-thuc-va-nguyet-thuc", "eclipse"),
        ("bong-doi-theo-gio", "shadow"), ("vong-tuan-hoan-cua-nuoc", "water"), ("nui-lua", "volcano"),
    ]

    /// Song ngữ, a wrong guess (the longest), the sheet as the page shows it by itself: the
    /// slider (44 high) and the three buttons whole in the scroll view's own frame, under the
    /// picture and above the arrow. No scroll by the test.
    func testSK197ExplainedControlsWholeAllScenes() throws {
        var problems: [String] = []
        for scene in Self.nineScenes {
            problems += try explainedProblems(slug: scene.slug, tag: scene.tag, pack: Self.repoPack).problems
        }
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
    }

    /// Control: the same check on the pack of before SK-197 must see the Moon's slider cut, or
    /// the check above proves nothing.
    func testSK197CheckSeesTheOldMoonCut() throws {
        let old = Self.repoPack + "-before-sk197"
        try XCTSkipUnless(FileManager.default.fileExists(atPath: old + "/catalog/v1/manifest.json"), "no backup of the old pack")
        let result = try explainedProblems(slug: "mat-trang-trang-tron-trang-khuyet", tag: "moon-old", pack: old)
        XCTAssertTrue(result.said.contains("Watch it again."), "the old pack is the one shown: \(result.said)")
        XCTAssertTrue(result.problems.contains { $0.contains("lesson.scene.slider") }, "the old cut is seen: \(result.problems)")
    }

    /// The eclipse around t 0.6 (the cover arrives) and around the hiding of "Day sky": shots by
    /// dragging the slider, then a run by itself for the recording.
    func testSK197EclipseBetweenCues() throws {
        let still = try open(slug: "nhat-thuc-va-nguyet-thuc", pack: Self.repoPack, reduce: true)
        let slider = A2Lesson.element(still.app, "lesson.scene.slider")
        XCTAssertTrue(slider.waitForExistence(timeout: 5))
        for t in [0.45, 0.55, 0.6, 0.7, 1.3, 1.65, 2.0, 2.45] {
            let frame = slider.frame
            let origin = still.app.coordinate(withNormalizedOffset: .zero)
            let from = probe(still.app).split(separator: " ").first.flatMap { Double($0.dropFirst(2)) } ?? 0
            let x = { (value: Double) in frame.minX + 13 + CGFloat(value / 9) * (frame.width - 26) }
            origin.withOffset(CGVector(dx: x(from), dy: frame.midY))
                .press(forDuration: 0.05, thenDragTo: origin.withOffset(CGVector(dx: x(t), dy: frame.midY)))
            usleep(500_000)
            print("SKT197 eclipse wanted \(t): \(probe(still.app))")
            PackPlay.shot(self, "skt197-eclipse-t\(String(format: "%.2f", t))")
        }
        still.app.terminate()

        let moving = try open(slug: "nhat-thuc-va-nguyet-thuc", pack: Self.repoPack, reduce: false)
        print(String(format: "SKT197 eclipse run picked at %.2f", Date().timeIntervalSince1970))
        sleep(8)
        print("SKT197 eclipse run after 8 s: \(probe(moving.app))")
    }

    private func open(slug: String, pack: String, reduce: Bool) throws -> (app: XCUIApplication, explanation: [String: Any], cues: Int) {
        let lesson = try Pack.load().lesson(slug)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" })
        let predict = scene["predict"] as? [String: Any] ?? [:]
        let options = predict["options"] as? [[String: Any]] ?? []
        let length = { (o: [String: Any]) in ((o["label"] as? [String: Any])?["en"] as? String ?? "").count }
        let key = try XCTUnwrap(options.filter { $0["correct"] as? Bool != true }.max { length($0) < length($1) }?["key"] as? String)
        let app = SKApp.make()
        app.launchEnvironment["SK_CONTENT_PACK"] = pack
        var arguments: [String] = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES"]
        arguments += ["-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", lesson.id]
        if reduce { arguments += ["-SKReduceMotion", "YES"] }
        arguments += PlayDrag.noHint
        arguments += LearnGate.off
        arguments += PlayDrag.probe
        arguments += ["-SKPlayProbe", "YES"]
        app.launchArguments = arguments
        app.launch()
        PackPlay.warmup(lesson, in: app)
        try toScene(app)
        A2Lesson.tap(app, "lesson.scene.option.\(key)")
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        return (app, predict["explanation_wrong"] as? [String: Any] ?? [:], (scene["cues"] as? [[String: Any]] ?? []).count)
    }

    private func explainedProblems(slug: String, tag: String, pack: String) throws -> (problems: [String], said: String) {
        let (app, newWords, cues) = try open(slug: slug, pack: pack, reduce: true)
        defer { app.terminate() }
        for _ in 1..<cues { A2Lesson.tap(app, "lesson.scene.next") }
        let explanation = A2Lesson.element(app, "lesson.scene.explanation")
        XCTAssertTrue(explanation.waitForExistence(timeout: 3))
        usleep(2_000_000)
        PackPlay.shot(self, "skt197-explained-\(tag)")
        var problems: [String] = []
        let said = explanation.label
        if pack == Self.repoPack {
            for language in ["en", "vi"] where !said.contains(newWords[language] as? String ?? "?") {
                problems.append("\(tag): the sheet does not say the pack's \(language) words: \(said)")
            }
        }
        let canvas = A2Lesson.element(app, "lesson.scene.canvas").frame
        let scroll = app.scrollViews.containing(.slider, identifier: "lesson.scene.slider").firstMatch.frame
        let arrow = app.buttons["lesson.explorer.next"].firstMatch.frame
        let top = max(scroll.minY, canvas.maxY), bottom = min(scroll.maxY, arrow.minY)
        if abs(scroll.minY - canvas.maxY - 10) > 1 { problems.append("\(tag): scroll view \(scroll) not 10 under the scene \(canvas)") }
        var seen: [String] = []
        for id in ["lesson.scene.slider", "lesson.scene.prev", "lesson.scene.play", "lesson.scene.next"] {
            let element = A2Lesson.element(app, id)
            let frame = element.frame
            seen.append(String(format: "%@ %.1f…%.1f", String(id.dropFirst(13)), frame.minY, frame.maxY))
            if frame.height < 43.5 || frame.minY < top - 0.5 || frame.maxY > bottom + 0.5 {
                problems.append("\(tag): \(id) \(frame) not whole between \(top) and \(bottom)")
            }
        }
        print(String(format: "SKT197 %@: scene %.1f × %.1f to %.1f, visible %.1f…%.1f, sheet %.1f high, words %.1f high; %@", tag,
                     canvas.width, canvas.height, canvas.maxY, top, bottom, A2Lesson.element(app, "lesson.scene.explained").frame.height,
                     explanation.frame.height, seen.joined(separator: ", ")))
        return (problems, said)
    }
}

private extension PackPlay {
    /// A shot named `name`, the probe's text printed beside it.
    static func shot(_ test: XCTestCase, _ name: String, probe: String?) {
        if let probe { print("SK195 shot \(name): \(probe)") }
        shot(test, name)
    }
}

// MARK: - SK-217, batch 2

/// The thirteen scenes of batch 2: every cue stepped, shot, the running page and the explanation
/// whole on iPhone 16. Six with the right guess, seven with a wrong one, so both sheets are seen.
/// Split in five tests so one can run again by itself.
extension SK195RealPackScenesUITests {
    func testSK217Plants() throws {
        try play(slug: "nuoc-di-trong-than-cay", tag: "stem", pickWrong: false, reduce: true)
        try play(slug: "hoa-va-su-thu-phan", tag: "pollination", pickWrong: true, reduce: true)
        try play(slug: "san-moi-va-can-bang-tu-nhien", tag: "harelynx", pickWrong: false, reduce: true)
    }

    func testSK217Body() throws {
        try play(slug: "duong-di-cua-khong-khi", tag: "breath", pickWrong: true, reduce: true)
        try play(slug: "day-than-kinh-truyen-tin", tag: "nerves", pickWrong: false, reduce: true)
        try play(slug: "am-cao-va-am-thap", tag: "rulers", pickWrong: true, reduce: true)
    }

    func testSK217Earth() throws {
        try play(slug: "dong-dat-va-song-than", tag: "quake", pickWrong: true, reduce: true)
        try play(slug: "hoa-thach-hinh-thanh-the-nao", tag: "fossil", pickWrong: false, reduce: true)
        try play(slug: "vi-sao-khung-long-bien-mat", tag: "dust", pickWrong: true, reduce: true)
    }

    func testSK217Water() throws {
        try play(slug: "song-va-thuy-trieu", tag: "tide", pickWrong: true, reduce: true)
        try play(slug: "nuoc-bay-hoi", tag: "puddle", pickWrong: false, reduce: true)
        try play(slug: "thac-nuoc-va-hem-nui", tag: "waterfall", pickWrong: true, reduce: true)
    }

    func testSK217Light() throws {
        try play(slug: "cau-vong-anh-sang-co-nhieu-mau", tag: "rainbow", pickWrong: false, reduce: true)
    }

    /// Motion on: the two scenes with the most moving at once run by themselves to the end.
    func testSK217QuakeRunsByItself() throws { try run(slug: "dong-dat-va-song-than", tag: "quake") }
    func testSK217RainbowRunsByItself() throws { try run(slug: "cau-vong-anh-sang-co-nhieu-mau", tag: "rainbow") }

    /// A wrong guess in all thirteen: the slider and the buttons whole on the page as it opens.
    func testSK217ExplainedControlsWhole() throws {
        var problems: [String] = []
        for (slug, tag) in [
            ("nuoc-di-trong-than-cay", "stem"), ("hoa-va-su-thu-phan", "pollination"), ("duong-di-cua-khong-khi", "breath"),
            ("day-than-kinh-truyen-tin", "nerves"), ("song-va-thuy-trieu", "tide"), ("dong-dat-va-song-than", "quake"),
            ("hoa-thach-hinh-thanh-the-nao", "fossil"), ("nuoc-bay-hoi", "puddle"), ("thac-nuoc-va-hem-nui", "waterfall"),
            ("cau-vong-anh-sang-co-nhieu-mau", "rainbow"), ("am-cao-va-am-thap", "rulers"),
            ("san-moi-va-can-bang-tu-nhien", "harelynx"), ("vi-sao-khung-long-bien-mat", "dust"),
        ] {
            problems += try explainedProblems(slug: slug, tag: tag, pack: Self.repoPack).problems
        }
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
    }
}
