import XCTest

/// SK-188: the motion scene page of Học (Discoverer) on the test fixture
/// `apps/ios/TestContent/discoverer/fixture-discoverer-scene` (lesson 1, the Moon in a month:
/// 6 cues, the scene after the group `explore_moon_orbit`), played from the Mac folder with
/// `-SKContentFolder` (debug builds only; the layers are the designer's SVGs as WebP).
///
/// `-SKPlayProbe YES` adds `lesson.scene.probe` (`t=… cue=… end=… playing=… opens=…`). Texts the
/// tests compare (cue lines, `alt`) are read from the fixture, never written here.
@MainActor
final class SK188MotionSceneUITests: XCTestCase {
    nonisolated static let lessonID = "00000000-0000-4000-8000-000000018801"
    nonisolated static let fixtureDir = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
        .appendingPathComponent("TestContent")
        .appendingPathComponent("discoverer/fixture-discoverer-scene")
    nonisolated static let lessonURL = fixtureDir.appendingPathComponent("01-fixture-discoverer-scene-moon.json")
    /// The three scenes of the fixture: lesson id and file.
    nonisolated static let allScenes: [(id: String, file: String)] = [
        ("00000000-0000-4000-8000-000000018801", "01-fixture-discoverer-scene-moon.json"),
        ("00000000-0000-4000-8000-000000018802", "02-fixture-discoverer-scene-echo.json"),
        ("00000000-0000-4000-8000-000000018803", "03-fixture-discoverer-scene-storm.json"),
    ]

    override func setUp() {
        continueAfterFailure = false
    }

    // MARK: Tests

    /// Đoán trước, then Xem: the pick opens the scene, which runs by itself; the slider moves the
    /// scene, the cue counter and the subtitle (no number of the axis on screen).
    func testSK188PredictThenScrub() throws {
        let scene = try Scene.load()
        let app = launch()
        toScene(app, warmup: scene.warmup)
        XCTAssertTrue(element(app, "lesson.scene.question").exists, "the guess first")
        XCTAssertTrue(element(app, "lesson.scene.pick_hint").exists)
        XCTAssertFalse(element(app, "lesson.scene.canvas").exists, "no scene before the pick")
        shot(app, "sk188-01-predict")

        A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
        XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5), "the scene after the pick")
        XCTAssertFalse(element(app, "lesson.scene.guess").exists, "SK-196: on a phone the pick comes back with the explanation, not while the scene runs")
        XCTAssertFalse(element(app, "lesson.scene.option.\(scene.rightOption)").exists, "no second guess")
        XCTAssertTrue(waitProbe(app, timeout: 5) { $0.contains("playing=1") }, "Reduce Motion off: it runs by itself; \(probe(app))")
        A2Lesson.tap(app, "lesson.scene.play") // Dừng
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("playing=0") }, probe(app))

        let slider = element(app, "lesson.scene.slider")
        drag(slider, from: 0.0, to: 0.02)
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=0") }, probe(app))
        // Vòng 2 (tester lỗi 1): a long drag to the right on the slider (a "back" swipe on the
        // other pages) moves `t` and stays on the scene page.
        drag(slider, from: 0.1, to: 0.9)
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "the drag stays on the scene page; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(waitProbe(app, timeout: 3) { !$0.hasPrefix("t=0.00") }, "and moves t: \(probe(app))")
        drag(slider, from: 0.9, to: 0.02)
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "to the left too")
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=0") }, probe(app))
        let subtitleStart = element(app, "lesson.scene.subtitle").label
        XCTAssertTrue(subtitleStart.contains(scene.cueSay[0]), "the subtitle is the cue's line: \(subtitleStart)")
        drag(slider, from: 0.02, to: 0.55)
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=3") }, "about half the month: the full Moon; \(probe(app))")
        XCTAssertTrue(element(app, "lesson.scene.subtitle").label.contains(scene.cueSay[3]))
        XCTAssertTrue(element(app, "lesson.scene.cue_count").label.contains("4"), element(app, "lesson.scene.cue_count").label)
        XCTAssertTrue((element(app, "lesson.scene.canvas").value as? String ?? "").contains(scene.cueAltEN[3]), "VoiceOver value = the cue's alt")
        shot(app, "sk188-02-scrub")

        drag(slider, from: 0.55, to: 1.0)
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("end=1") }, probe(app))
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "still the scene page at the end")
        XCTAssertTrue(element(app, "lesson.scene.mark.not_yet").waitForExistence(timeout: 3), "the not-right mark at the end")
        XCTAssertTrue(element(app, "lesson.scene.explanation").label.contains(scene.explanationWrongEN), element(app, "lesson.scene.explanation").label)
        XCTAssertTrue(Self.saysTheGuess(app, scene.optionEN[scene.wrongOption] ?? "?"), "SK-196: the sheet says what the child guessed")
        shot(app, "sk188-03-explained-wrong")
        // SK-196: from the thumb's middle (a scroll view takes no touch on its right edge itself).
        // On the way the explanation gives way to the subtitle and the scene grows; the drag goes
        // on under the finger to where it lifts.
        drag(slider, from: 0.96, to: 0.0)
        print("SK-196 dragged back from the explanation: \(probe(app))")
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=0") }, "the drag goes on past the change of layout: \(probe(app))")
        XCTAssertTrue(element(app, "lesson.scene.subtitle").waitForExistence(timeout: 3), "back from the last cue: the running layout again")
        XCTAssertTrue(element(app, "lesson.scene.subtitle").label.contains(scene.cueSay[0]), "and the new Moon's line")
        let problems = Self.runningFits(app, "fixture moon dragged back")
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
        let row = Self.axisRow(app)
        XCTAssertTrue(row.whole && row.ink > 0, "the axis's words are back with the running layout: \(row.detail)")
        shot(app, "sk196-dragged-back")
    }

    /// SK-196: a long explanation scrolls the axis row (its words, the cue count) up to the scene:
    /// the row is whole or not drawn, never cut through its words. It comes back when scrolled
    /// back and on the running page, and VoiceOver has the count all the time.
    func testSK196AxisRowIsNeverCut() throws {
        let scene = try Scene.load()
        let app = launch(reduceMotion: true)
        toScene(app, warmup: scene.warmup)
        A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
        XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        let running = Self.axisRow(app)
        print("SK-196 axis row, running: \(running.detail)")
        XCTAssertTrue(running.whole && running.ink > 0, "running: \(running.detail)")

        for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
        XCTAssertTrue(element(app, "lesson.scene.explanation").waitForExistence(timeout: 3))
        usleep(1_000_000)
        shot(app, "sk196-axis-row-explained")
        let explained = Self.axisRow(app)
        print("SK-196 axis row, explained: \(explained.detail)")
        XCTAssertFalse(explained.whole, "the case to look at, the row partly past the edge: \(explained.detail)")
        XCTAssertEqual(explained.ink, 0, "no half of a line under the scene: \(explained.detail)")
        XCTAssertTrue(element(app, "lesson.scene.cue_count").label.contains("\(scene.cueCount)"), "VoiceOver still has the count: \(element(app, "lesson.scene.cue_count").label)")

        let reach = Self.reachable(app, "lesson.scene.cue_count")
        XCTAssertTrue(reach.ok, reach.detail)
        let back = Self.axisRow(app)
        print("SK-196 axis row, scrolled back: \(back.detail)")
        shot(app, "sk196-axis-row-scrolled-back")
        XCTAssertTrue(back.whole && back.ink > 0, "scrolled back: \(back.detail)")
    }

    /// Reduce Motion: no run by itself; "Next step" jumps cue by cue; the slider still moves it.
    func testSK188ReduceMotionNoAutoplay() throws {
        let scene = try Scene.load()
        let app = launch(reduceMotion: true)
        toScene(app, warmup: scene.warmup)
        A2Lesson.tap(app, "lesson.scene.option.\(scene.rightOption)")
        XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        sleep(3)
        XCTAssertTrue(probe(app).hasPrefix("t=0.00 cue=0") && probe(app).contains("playing=0"), "nothing ran: \(probe(app))")
        XCTAssertEqual(app.buttons["lesson.scene.play"].label, "Next step")
        A2Lesson.tap(app, "lesson.scene.play")
        XCTAssertTrue(waitProbe(app, timeout: 2) { $0.contains("cue=1") && $0.contains("playing=0") }, probe(app))
        drag(element(app, "lesson.scene.slider"), from: 0.2, to: 0.8)
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "the drag stays on the scene page; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(waitProbe(app, timeout: 2) { !$0.hasPrefix("t=4.51") }, "the slider still moves the scene: \(probe(app))")
        shot(app, "sk188-04-reduce-motion")
    }

    /// VoiceOver: the scene is one adjustable element (vòng 2: its accessibility is a stepped
    /// `Slider`, so XCUI lists it as a slider, not an image) named by the scene's title and its
    /// labels, its value the cue's `alt`; ▶ (what a swipe up does, `SceneDriver.next`) moves the
    /// value to the next cue's `alt`. XCUITest on iOS cannot send the adjustable increment itself
    /// (no `increment()` outside macOS): the swipe up / down with VoiceOver on is in the tester's
    /// manual list (ticket).
    func testSK188VoiceOverAdjustable() throws {
        let scene = try Scene.load()
        let app = launch(reduceMotion: true)
        toScene(app, warmup: scene.warmup)
        A2Lesson.tap(app, "lesson.scene.option.\(scene.rightOption)")
        let canvas = app.sliders["lesson.scene.canvas"].firstMatch
        XCTAssertTrue(canvas.waitForExistence(timeout: 5), "the scene is adjustable; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(canvas.label.contains(scene.titleEN), "the scene's name: \(canvas.label)")
        for label in scene.labelsEN {
            XCTAssertTrue(canvas.label.contains(label), "the scene's labels in its name (kind: label): \(canvas.label)")
        }
        XCTAssertEqual(app.images.matching(identifier: "lesson.scene.canvas").count, 0, "not an image any more")
        XCTAssertTrue((canvas.value as? String ?? "").contains(scene.cueAltEN[0]), canvas.value as? String ?? "")
        A2Lesson.tap(app, "lesson.scene.next")
        XCTAssertTrue(waitProbe(app, timeout: 2) { $0.contains("cue=1") }, probe(app))
        XCTAssertTrue((canvas.value as? String ?? "").contains(scene.cueAltEN[1]), canvas.value as? String ?? "")
        A2Lesson.tap(app, "lesson.scene.prev")
        XCTAssertTrue(waitProbe(app, timeout: 2) { $0.contains("cue=0") }, probe(app))
        XCTAssertTrue(app.sliders["lesson.scene.slider"].exists, "the slider is adjustable too")
        XCTAssertEqual(app.sliders["lesson.scene.slider"].value as? String, canvas.value as? String, "both read the cue's alt")
    }

    /// The page's arrow: locked before the guess and before the last cue; open after both.
    func testSK188NextLocksUntilGuessAndEnd() throws {
        let scene = try Scene.load()
        let app = launch(reduceMotion: true)
        toScene(app, warmup: scene.warmup)
        let next = app.buttons["lesson.explorer.next"].firstMatch
        XCTAssertEqual(next.value as? String, "Locked", "before the guess")
        next.tap()
        XCTAssertTrue(element(app, "lesson.scene.page").waitForExistence(timeout: 2), "a locked arrow stays on the page")
        A2Lesson.tap(app, "lesson.scene.option.\(scene.rightOption)")
        XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        XCTAssertEqual(next.value as? String, "Locked", "guessed, not watched to the end")
        for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("end=1") && $0.contains("opens=1") }, probe(app))
        XCTAssertNotEqual(next.value as? String, "Locked")
        XCTAssertTrue(element(app, "lesson.scene.mark.right").exists, "the right mark")
        shot(app, "sk188-05-explained-right")
        next.tap()
        XCTAssertTrue(element(app, "lesson.scene.page").waitForNonExistence(timeout: 5), "open: the next page")
    }

    /// iPhone 16: at the end (the explanation sheet) the scene keeps its least size, the sheet
    /// shows whole and the buttons are a scroll away at most, the arrow on screen; with large
    /// text (XXXL) the page scrolls, running and at the end, and nothing is cut (SK-196: down to
    /// the buttons and the subtitle's last line, the scene as large); the audit passes.
    func testSK188FitsAndLargeText() throws {
        let scene = try Scene.load()
        for category in ["UICTContentSizeCategoryL", "UICTContentSizeCategoryXXXL"] {
            let app = launch(reduceMotion: true, extra: ["-UIPreferredContentSizeCategoryName", category])
            toScene(app, warmup: scene.warmup)
            A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
            XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
            if category == "UICTContentSizeCategoryXXXL" {
                shot(app, "sk196-xxxl-running")
                XCTAssertGreaterThanOrEqual(element(app, "lesson.scene.canvas").frame.width, Self.leastSceneWidth - 0.5, "XXXL: the scene as large")
                for id in ["lesson.scene.prev", "lesson.scene.play", "lesson.scene.next", "lesson.scene.subtitle"] {
                    let reach = Self.reachable(app, id)
                    print("SK-196 XXXL running, \(id): \(reach.detail)")
                    XCTAssertTrue(reach.ok, "XXXL, running: \(id) by scrolling; \(reach.detail)")
                }
                shot(app, "sk196-xxxl-running-scrolled")
            }
            for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
            XCTAssertTrue(element(app, "lesson.scene.explanation").waitForExistence(timeout: 3))
            let window = app.windows.firstMatch.frame
            let arrow = app.buttons["lesson.explorer.next"].firstMatch
            XCTAssertTrue(arrow.isHittable, "\(category): the arrow on screen")
            XCTAssertTrue(window.contains(arrow.frame), "\(category): \(arrow.frame) in \(window)")
            if category == "UICTContentSizeCategoryL" {
                XCTAssertFalse(element(app, "lesson.scene.guess").exists, "at the end the guess folds into the explanation sheet")
                let readable = Self.explanationReadable(app)
                XCTAssertTrue(readable.ok, readable.detail)
                XCTAssertGreaterThanOrEqual(element(app, "lesson.scene.canvas").frame.height, Self.leastSceneWidth * 300 / 360 - 0.5, "the scene stays readable")
                try app.performAccessibilityAudit(for: [.hitRegion, .sufficientElementDescription, .trait, .textClipped]) { issue in
                    // The scene's slider is drawn paper (no text), its name comes from the axis.
                    print("SK188 audit: \(issue.auditType) \(issue.compactDescription) \(issue.element?.identifier ?? "")")
                    return false
                }
            } else {
                // Vòng 2 (tester lỗi 3): a swipe up that starts on the slider scrolls the page and
                // leaves `t` alone (the slider takes only a sideways drag).
                let before = probe(app)
                let slider = element(app, "lesson.scene.slider")
                if slider.isHittable {
                    let start = slider.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.5))
                    start.press(forDuration: 0.05, thenDragTo: start.withOffset(CGVector(dx: 0, dy: -260)))
                    XCTAssertEqual(probe(app).prefix(6), before.prefix(6), "XXXL: t unchanged by a swipe up on the slider")
                    XCTAssertTrue(element(app, "lesson.scene.explanation").exists, "still at the last cue")
                }
                let sheet = element(app, "lesson.scene.explanation")
                if !window.contains(sheet.frame) {
                    let middle = app.windows.firstMatch.coordinate(withNormalizedOffset: CGVector(dx: 0.08, dy: 0.6))
                    middle.press(forDuration: 0.05, thenDragTo: middle.withOffset(CGVector(dx: 0, dy: -300)))
                }
                XCTAssertTrue(window.intersects(sheet.frame), "XXXL: the explanation reachable by scrolling: \(sheet.frame)")
                for id in ["lesson.scene.prev", "lesson.scene.play", "lesson.scene.next", "lesson.scene.explained"] {
                    let reach = Self.reachable(app, id)
                    print("SK-196 XXXL explained, \(id): \(reach.detail)")
                    XCTAssertTrue(reach.ok, "XXXL, explained: \(id) by scrolling; \(reach.detail)")
                }
            }
            shot(app, "sk188-06-fit-\(category == "UICTContentSizeCategoryL" ? "default" : "xxxl")")
            app.terminate()
        }
    }

    /// Vòng 2 (tester lỗi 2): iPhone 16 at the default text size, the running layout (scene, axis
    /// row, slider, buttons, subtitle) of every cue but the last fits on screen above the arrow,
    /// the subtitle whole; SK-196: the scene at least 264 pt wide; for the three scenes.
    func testSK188SubtitleFitsWhileRunning() throws {
        for (index, entry) in Self.allScenes.enumerated() {
            let scene = try Scene.load(Self.fixtureDir.appendingPathComponent(entry.file))
            let app = launch(reduceMotion: true, lesson: entry.id)
            toScene(app, warmup: scene.warmup)
            A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
            XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
            var problems: [String] = []
            for cue in 0..<(scene.cueCount - 1) {
                if cue > 0 { A2Lesson.tap(app, "lesson.scene.next") }
                XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=\(cue) ") }, probe(app))
                let subtitle = element(app, "lesson.scene.subtitle")
                XCTAssertTrue(subtitle.waitForExistence(timeout: 2), "scene \(index + 1) cue \(cue + 1): the subtitle")
                XCTAssertTrue(subtitle.label.contains(scene.cueSay[cue]), subtitle.label)
                problems += Self.runningFits(app, "fixture \(["moon", "echo", "storm"][index]) cue \(cue + 1)")
                if cue == 1 { shot(app, "sk188-07-running-\(["moon", "echo", "storm"][index])") }
            }
            XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
            app.terminate()
        }
    }

    /// Vòng 3 (tester lỗi A): a wrong guess (the longest one, so the "You guessed" line is the
    /// longest too), every cue to the last: the explanation sheet (EN + VI in Song ngữ) is whole
    /// on screen, inside the page and above the arrow, after scrolling if the page scrolls; for the
    /// three scenes at the default text size on iPhone 16.
    func testSK188WrongGuessExplanationReadable() throws {
        for (index, entry) in Self.allScenes.enumerated() {
            let scene = try Scene.load(Self.fixtureDir.appendingPathComponent(entry.file))
            let app = launch(reduceMotion: true, lesson: entry.id)
            toScene(app, warmup: scene.warmup)
            A2Lesson.tap(app, "lesson.scene.option.\(scene.longestWrongOption)")
            XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
            for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
            XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("end=1") }, probe(app))
            XCTAssertTrue(element(app, "lesson.scene.mark.not_yet").waitForExistence(timeout: 3), "scene \(index + 1): the not-right mark")
            let explanation = element(app, "lesson.scene.explanation")
            XCTAssertTrue(explanation.label.contains(scene.explanationWrongEN), "scene \(index + 1): \(explanation.label)")
            XCTAssertTrue(explanation.label.contains(scene.explanationWrongVI), "scene \(index + 1): the VI line too: \(explanation.label)")
            let readable = Self.explanationReadable(app)
            XCTAssertTrue(readable.ok, "scene \(index + 1): \(readable.detail)")
            XCTAssertTrue(Self.saysTheGuess(app, scene.optionEN[scene.longestWrongOption] ?? "?"), "scene \(index + 1): the sheet says what the child guessed")
            shot(app, "sk188-08-explained-wrong-\(["moon", "echo", "storm"][index])")
            app.terminate()
        }
    }

    /// SK-189 mục 4: a sideways swipe turns nothing on the scene page (before the guess, on the
    /// scene, on the subtitle), and turns the plain Học page right after it both ways: back to
    /// the scene page, forward to the page after (the page's own gesture is `.all` again there).
    func testSK189SwipeTurnsPagesAroundTheScene() throws {
        let scene = try Scene.load()
        let app = launch(reduceMotion: true)
        toScene(app, warmup: scene.warmup)
        let bar = element(app, "lesson.learn.page")
        let scenePage = try XCTUnwrap(Self.pageNumber(bar.label), bar.label)

        // Đoán trước: a swipe either way on the question stays.
        swipe(app, on: element(app, "lesson.scene.question"), forward: true)
        swipe(app, on: element(app, "lesson.scene.question"), forward: false)
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "before the guess: no page turn; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(Self.pageNumber(bar.label), scenePage, bar.label)

        A2Lesson.tap(app, "lesson.scene.option.\(scene.rightOption)")
        XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        // Xem: on the scene and on the subtitle, either way.
        for target in ["lesson.scene.canvas", "lesson.scene.subtitle"] {
            swipe(app, on: element(app, target), forward: true)
            swipe(app, on: element(app, target), forward: false)
            XCTAssertTrue(element(app, "lesson.scene.page").exists, "\(target): no page turn; \(A2Lesson.screenNow(app))")
            XCTAssertEqual(Self.pageNumber(bar.label), scenePage, "\(target): \(bar.label)")
        }
        XCTAssertTrue(probe(app).hasPrefix("t=0.00 cue=0"), "the swipes moved nothing of the scene: \(probe(app))")

        for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
        XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("opens=1") }, probe(app))
        let arrow = app.buttons["lesson.explorer.next"].firstMatch
        arrow.tap()
        XCTAssertTrue(element(app, "lesson.scene.page").waitForNonExistence(timeout: 5), "the arrow turns the scene page")
        XCTAssertEqual(Self.pageNumber(bar.label), scenePage + 1, bar.label)

        // The plain page after the scene: a swipe back turns to the scene page.
        swipe(app, on: app.windows.firstMatch, forward: false, y: 0.45)
        XCTAssertTrue(element(app, "lesson.scene.page").waitForExistence(timeout: 3), "swipe back from the page after: the scene page; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(Self.pageNumber(bar.label), scenePage, bar.label)
        shot(app, "sk189-swipe-back-to-scene")

        // Again past the scene (its arrow stays open), then a swipe forward on the plain page.
        arrow.tap()
        XCTAssertTrue(element(app, "lesson.scene.page").waitForNonExistence(timeout: 5))
        swipe(app, on: app.windows.firstMatch, forward: true, y: 0.45)
        let turned = waitFor(timeout: 3) { Self.pageNumber(bar.label) == scenePage + 2 }
        XCTAssertTrue(turned, "swipe forward on the page after the scene: \(bar.label); \(A2Lesson.screenNow(app))")
        shot(app, "sk189-swipe-forward-after-scene")
    }

    /// "Page 5 of 6" → 5.
    static func pageNumber(_ label: String) -> Int? {
        label.split(separator: " ").compactMap { Int($0) }.first
    }

    /// A slow sideways drag across `element`'s middle (from 80 % to 20 % of its width forward,
    /// the other way back), longer than the page's 40 pt threshold.
    private func swipe(_ app: XCUIApplication, on element: XCUIElement, forward: Bool, y: CGFloat = 0.5) {
        let from = element.coordinate(withNormalizedOffset: CGVector(dx: forward ? 0.8 : 0.2, dy: y))
        let to = element.coordinate(withNormalizedOffset: CGVector(dx: forward ? 0.2 : 0.8, dy: y))
        from.press(forDuration: 0.05, thenDragTo: to)
        usleep(700_000)
    }

    private func waitFor(timeout: TimeInterval, _ test: () -> Bool) -> Bool {
        let end = Date().addingTimeInterval(timeout)
        repeat {
            if test() { return true }
            usleep(150_000)
        } while Date() < end
        return test()
    }

    /// Whether the explanation's words lie whole in what the child sees: in the window, in the
    /// scene page (the scrolling layout's viewport) and above the arrow's bar. When not, the page
    /// is scrolled up from the sheet (at most three times) and looked at again.
    ///
    /// SK-189 mục 2: and the scene whole on screen with it, above the sheet (its labels, "From
    /// above" and "We see" on the Moon, are at the frame's top): the scrolling layout pins the
    /// scene, so the sheet never scrolls under it nor the scene off the top. `drags`: the scrolls
    /// it took (0 = the page showed the sheet by itself).
    static func explanationReadable(_ app: XCUIApplication) -> (ok: Bool, detail: String, drags: Int) {
        let explanation = A2Lesson.element(app, "lesson.scene.explanation")
        let page = A2Lesson.element(app, "lesson.scene.page")
        let canvas = A2Lesson.element(app, "lesson.scene.canvas")
        let arrow = app.buttons["lesson.explorer.next"].firstMatch
        let window = app.windows.firstMatch.frame
        func visible() -> (Bool, String) {
            let frame = explanation.frame
            let scene = canvas.frame
            let shown = window.intersection(page.frame).insetBy(dx: -0.5, dy: -0.5)
            let ok = shown.contains(frame) && frame.maxY <= arrow.frame.minY + 0.5
                && shown.contains(scene) && scene.maxY <= frame.minY + 0.5
            return (ok, "explanation \(frame), scene \(scene), page \(page.frame), arrow top \(arrow.frame.minY)")
        }
        var (ok, detail) = visible()
        var drags = 0
        while !ok, drags < 3 {
            let sheet = A2Lesson.element(app, "lesson.scene.explained")
            let start = sheet.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.2))
            start.press(forDuration: 0.05, thenDragTo: start.withOffset(CGVector(dx: 0, dy: -220)))
            usleep(600_000)
            drags += 1
            (ok, detail) = visible()
        }
        return (ok, detail + " after \(drags) scroll(s)", drags)
    }

    /// SK-196: the least width of a scene on a phone: its words (13 of the frame's 360 u) are then
    /// 9.5 pt.
    static let leastSceneWidth: CGFloat = 264

    /// SK-196: a phone's running page at the default text size. Everything is on screen in its
    /// order, none under another, the subtitle above the arrow: the page does not scroll; the
    /// scene is at least `leastSceneWidth` wide; the pick is not said again. What is wrong, in
    /// words; the numbers are printed.
    static func runningFits(_ app: XCUIApplication, _ what: String) -> [String] {
        var problems: [String] = []
        let window = app.windows.firstMatch.frame
        let arrow = app.buttons["lesson.explorer.next"].firstMatch.frame
        let scene = A2Lesson.element(app, "lesson.scene.canvas").frame
        let subtitle = A2Lesson.element(app, "lesson.scene.subtitle")
        print(String(format: "SK-196 %@: scene %.1f × %.1f, words %.2f pt, subtitle %.1f high to %.1f, arrow from %.1f", what,
                     scene.width, scene.height, scene.width * 13 / 360, subtitle.frame.height, subtitle.frame.maxY, arrow.minY))
        if scene.width < leastSceneWidth - 0.5 { problems.append("\(what): the scene is \(scene.width) wide") }
        if A2Lesson.element(app, "lesson.scene.guess").exists { problems.append("\(what): the pick is on the running page") }
        var above = scene
        for id in ["lesson.scene.slider", "lesson.scene.play", "lesson.scene.subtitle"] {
            let frame = A2Lesson.element(app, id).frame
            if !window.contains(frame) || frame.minY < above.maxY - 0.5 { problems.append("\(what): \(id) \(frame) under \(above) in \(window)") }
            above = frame
        }
        for id in ["lesson.scene.prev", "lesson.scene.next"] where !app.buttons[id].firstMatch.isHittable {
            problems.append("\(what): \(id) cannot be tapped")
        }
        // The slip's paper goes 10 below its words.
        if above.maxY + 10 > arrow.minY + 0.5 { problems.append("\(what): the subtitle \(above) under the arrow \(arrow)") }
        return problems
    }

    /// SK-196: the axis row under the scene of a phone. `whole`: none of it is past the edge it
    /// scrolls under (10 below the scene). `ink`: the dark pixels (words) drawn between that edge
    /// and the slider.
    static func axisRow(_ app: XCUIApplication) -> (whole: Bool, ink: Int, detail: String) {
        let edge = A2Lesson.element(app, "lesson.scene.canvas").frame.maxY + 10
        let count = A2Lesson.element(app, "lesson.scene.cue_count").frame
        let slider = A2Lesson.element(app, "lesson.scene.slider").frame
        let band = CGRect(x: slider.minX, y: edge, width: slider.width, height: max(slider.minY - edge, 0))
        let ink = darkPixels(in: band)
        return (count.minY >= edge - 0.5, ink, "count \(count), edge \(edge), slider from \(slider.minY), \(ink) dark pixels")
    }

    /// Pixels of the screen in `rect` (points) as dark as the app's text on its paper.
    private static func darkPixels(in rect: CGRect) -> Int {
        let image = XCUIScreen.main.screenshot().image
        let pixels = rect.applying(CGAffineTransform(scaleX: image.scale, y: image.scale)).integral
        guard rect.height >= 1, let crop = image.cgImage?.cropping(to: pixels) else { return 0 }
        var bytes = [UInt8](repeating: 0, count: crop.width * crop.height)
        bytes.withUnsafeMutableBytes { buffer in
            let context = CGContext(data: buffer.baseAddress, width: crop.width, height: crop.height, bitsPerComponent: 8, bytesPerRow: crop.width,
                                    space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)
            context?.draw(crop, in: CGRect(x: 0, y: 0, width: crop.width, height: crop.height))
        }
        return bytes.count { $0 < 128 }
    }

    /// SK-196: whether the explanation sheet says "You guessed: <option>".
    static func saysTheGuess(_ app: XCUIApplication, _ option: String) -> Bool {
        app.staticTexts.matching(NSPredicate(format: "label == %@", "You guessed: \(option)")).firstMatch.exists
    }

    /// SK-196: scrolls the part under the scene until `id` shows whole between the scene and the
    /// arrow (or, taller than that part, until its last line does).
    static func reachable(_ app: XCUIApplication, _ id: String) -> (ok: Bool, detail: String) {
        let element = A2Lesson.element(app, id)
        let top = A2Lesson.element(app, "lesson.scene.canvas").frame.maxY
        let bottom = app.buttons["lesson.explorer.next"].firstMatch.frame.minY
        let room = bottom - top
        func ok() -> Bool {
            let frame = element.frame
            return frame.maxY <= bottom + 0.5 && frame.maxY > top && (frame.minY >= top - 0.5 || frame.height > room)
        }
        var drags = 0
        while !ok(), drags < 6 {
            let up = element.frame.maxY > bottom
            let edge = app.windows.firstMatch.coordinate(withNormalizedOffset: .zero)
            // The page's left margin, clear of the round buttons.
            let start = edge.withOffset(CGVector(dx: 28, dy: up ? bottom - 0.2 * room : top + 0.2 * room))
            start.press(forDuration: 0.05, thenDragTo: start.withOffset(CGVector(dx: 0, dy: (up ? -0.5 : 0.5) * room)))
            usleep(600_000)
            drags += 1
        }
        return (ok(), "\(element.frame) between \(top) and \(bottom) after \(drags) scroll(s)")
    }

    // MARK: Helpers

    private func launch(reduceMotion: Bool = false, lesson: String = SK188MotionSceneUITests.lessonID, extra: [String] = []) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKPlayProbe", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", lesson]
            + PlayDrag.noHint + (reduceMotion ? ["-SKReduceMotion", "YES"] : []) + extra
        app.launch()
        return app
    }

    /// Khởi động right, then Học's pages up to the scene page (the group pages open when heard;
    /// the fixture has no audio, so at once).
    private func toScene(_ app: XCUIApplication, warmup: [Item], file: StaticString = #filePath, line: UInt = #line) {
        for item in warmup {
            item.answerRight(in: app)
            A2Lesson.next(app)
        }
        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))", file: file, line: line)
        var taps = 0
        while !element(app, "lesson.scene.page").exists, taps < 12 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            taps += 1
            _ = element(app, "lesson.scene.page").waitForExistence(timeout: 1.5)
        }
        XCTAssertTrue(element(app, "lesson.scene.page").exists, "no scene page after \(taps) turns; \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        A2Lesson.element(app, identifier)
    }

    private func probe(_ app: XCUIApplication) -> String {
        element(app, "lesson.scene.probe").value as? String ?? "no probe"
    }

    private func waitProbe(_ app: XCUIApplication, timeout: TimeInterval, _ test: (String) -> Bool) -> Bool {
        let end = Date().addingTimeInterval(timeout)
        repeat {
            if test(probe(app)) { return true }
            usleep(100_000)
        } while Date() < end
        return test(probe(app))
    }

    /// A drag along the slider from `start` to `end` (fractions of its width).
    private func drag(_ slider: XCUIElement, from start: CGFloat, to end: CGFloat) {
        let from = slider.coordinate(withNormalizedOffset: CGVector(dx: start, dy: 0.5))
        let to = slider.coordinate(withNormalizedOffset: CGVector(dx: end, dy: 0.5))
        from.press(forDuration: 0.05, thenDragTo: to)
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

    // MARK: Fixture

    struct Item {
        let raw: [String: Any]
        var format: String { raw["format"] as? String ?? "" }

        @MainActor
        func answerRight(in app: XCUIApplication) {
            switch format {
            case "true_false": A2Lesson.tap(app, "lesson.tf.\(raw["answer"] as? Bool ?? false)", timeout: 10)
            default:
                let key = (raw["options"] as? [[String: Any]] ?? []).first { $0["correct"] as? Bool == true }?["key"] as? String ?? ""
                A2Lesson.tap(app, "lesson.choice.\(key)", timeout: 10)
            }
        }
    }

    /// The moon lesson and its scene, read from the fixture.
    struct Scene {
        let warmup: [Item]
        let titleEN: String
        let cueSay: [String]
        let cueAltEN: [String]
        let rightOption: String
        let wrongOption: String
        let explanationWrongEN: String
        let explanationWrongVI: String
        /// The wrong choice with the longest EN words.
        let longestWrongOption: String
        /// EN words of the choices by key.
        let optionEN: [String: String]
        /// EN words of the `kind: label` layers.
        let labelsEN: [String]
        var cueCount: Int { cueSay.count }

        static func load(_ url: URL = lessonURL) throws -> Scene {
            let lesson = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
            let learn = lesson["learn"] as? [[String: Any]] ?? []
            let scene = try XCTUnwrap(learn.first { $0["type"] as? String == "motion_scene" })
            let cues = scene["cues"] as? [[String: Any]] ?? []
            let en = { (value: Any?) in (value as? [String: Any])?["en"] as? String ?? "" }
            let predict = scene["predict"] as? [String: Any] ?? [:]
            let options = predict["options"] as? [[String: Any]] ?? []
            return Scene(
                warmup: (lesson["warmup"] as? [[String: Any]] ?? []).map(Item.init),
                titleEN: en(scene["title"]),
                cueSay: cues.map { en($0["say"]) },
                cueAltEN: cues.map { en($0["alt"]) },
                rightOption: options.first { $0["correct"] as? Bool == true }?["key"] as? String ?? "",
                wrongOption: options.first { $0["correct"] as? Bool != true }?["key"] as? String ?? "",
                explanationWrongEN: en(predict["explanation_wrong"]),
                explanationWrongVI: (predict["explanation_wrong"] as? [String: Any])?["vi"] as? String ?? "",
                longestWrongOption: options.filter { $0["correct"] as? Bool != true }
                    .max { en($0["label"]).count < en($1["label"]).count }?["key"] as? String ?? "",
                optionEN: Dictionary(uniqueKeysWithValues: options.map { ($0["key"] as? String ?? "", en($0["label"])) }),
                labelsEN: (scene["layers"] as? [[String: Any]] ?? []).filter { $0["kind"] as? String == "label" }.map { en($0["label"]) }
            )
        }
    }
}

// MARK: - SK-196, tester

extension SK188MotionSceneUITests {
    private static let testerPack = URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
        .appending(path: "../../content/.build/pack").standardizedFileURL.path

    private func stamp(_ what: String) {
        print(String(format: "SKT %.2f %@", Date().timeIntervalSince1970, what))
    }

    /// A scene of the built pack, up to the scene page, the guess picked.
    private func openPackScene(_ slug: String, wrong: Bool, reduce: Bool, language: String = "YES",
                               category: String? = nil) throws -> (app: XCUIApplication, pick: [String: Any], cues: Int) {
        let lesson = try Pack.load().lesson(slug)
        let scene = try XCTUnwrap(lesson.learn.first { $0["type"] as? String == "motion_scene" })
        let options = (scene["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []
        let length = { (o: [String: Any]) in ((o["label"] as? [String: Any])?["en"] as? String ?? "").count }
        let option = try XCTUnwrap(wrong ? options.filter { $0["correct"] as? Bool != true }.max { length($0) < length($1) }
                                         : options.first { $0["correct"] as? Bool == true })
        let app = SKApp.make()
        app.launchEnvironment["SK_CONTENT_PACK"] = Self.testerPack
        var arguments: [String] = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES"]
        arguments += ["-SKTestProfile", language, "-SKResetProfile", "YES", "-SKOpenLesson", lesson.id]
        if reduce { arguments += ["-SKReduceMotion", "YES"] }
        if let category { arguments += ["-UIPreferredContentSizeCategoryName", category] }
        arguments += PlayDrag.noHint
        arguments += LearnGate.off
        arguments += PlayDrag.probe
        arguments += ["-SKPlayProbe", "YES"]
        app.launchArguments = arguments
        app.launch()
        PackPlay.warmup(lesson, in: app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 15))
        var taps = 0
        while !A2Lesson.element(app, "lesson.scene.page").exists, taps < 12 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            taps += 1
            _ = A2Lesson.element(app, "lesson.scene.page").waitForExistence(timeout: 1.5)
        }
        let button = A2Lesson.element(app, "lesson.scene.option.\(option["key"] as? String ?? "")")
        XCTAssertTrue(button.waitForExistence(timeout: 5))
        var scrolls = 0
        while !button.isHittable, scrolls < 4 { app.swipeUp(); scrolls += 1 }
        button.tap()
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
        return (app, option, (scene["cues"] as? [[String: Any]] ?? []).count)
    }

    private func goToLastCue(_ app: XCUIApplication, cues: Int) {
        for _ in 0..<cues where !probe(app).contains("cue=\(cues - 1) ") { app.buttons["lesson.scene.next"].firstMatch.tap() }
        XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explained").waitForExistence(timeout: 3), probe(app))
        usleep(1_200_000)
    }

    private func drag(_ app: XCUIApplication, from: CGPoint, toX: CGFloat) {
        let origin = app.coordinate(withNormalizedOffset: .zero)
        origin.withOffset(CGVector(dx: from.x, dy: from.y))
            .press(forDuration: 0.05, thenDragTo: origin.withOffset(CGVector(dx: toX, dy: from.y)))
        usleep(1_000_000)
    }

    /// Where a finger can start on the thumb at the last cue: the right edge and around it, on
    /// the fixture's sheet and on the real Moon's (the tallest: the slider partly under the scene).
    func testSK196TesterSliderRightEdge() throws {
        for slug in ["fixture", "mat-trang-trang-tron-trang-khuyet"] {
            let app: XCUIApplication
            let cues: Int
            if slug == "fixture" {
                let scene = try Scene.load()
                app = launch(reduceMotion: true)
                toScene(app, warmup: scene.warmup)
                A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
                cues = scene.cueCount
            } else {
                let open = try openPackScene(slug, wrong: true, reduce: true)
                app = open.app
                cues = open.cues
            }
            for offset in [-13.0, -4, -1, -0.5, 0, 3, 8] as [CGFloat] {
                goToLastCue(app, cues: cues)
                let slider = A2Lesson.element(app, "lesson.scene.slider").frame
                let edge = A2Lesson.element(app, "lesson.scene.canvas").frame.maxY + 10
                let y = (max(slider.minY, edge) + slider.maxY) / 2
                drag(app, from: CGPoint(x: slider.maxX + offset, y: y), toX: slider.minX + 20)
                let moved = !probe(app).contains("cue=\(cues - 1) ")
                stamp("edge \(slug) offset \(offset): slider \(slider), cut at \(edge), visible \(slider.maxY - max(slider.minY, edge)) pt, moved=\(moved); \(probe(app))")
                if offset <= -1 { XCTAssertTrue(moved, "\(slug) offset \(offset): the drag did not take; \(probe(app))") }
            }
            app.terminate()
        }
    }

    /// Motion on: the scene runs to the end by itself, then back and forth across the last cue
    /// by dragging and by ◀ ▶.
    func testSK196TesterBackAndForth() throws {
        for slug in ["nhat-thuc-va-nguyet-thuc", "mat-trang-trang-tron-trang-khuyet"] {
            stamp("start \(slug)")
            let (app, _, cues) = try openPackScene(slug, wrong: true, reduce: false)
            stamp("running \(slug)")
            let canvas = A2Lesson.element(app, "lesson.scene.canvas")
            XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explained").waitForExistence(timeout: 120), probe(app))
            stamp("arrived \(slug)")
            usleep(1_500_000)
            var readable = SK188MotionSceneUITests.explanationReadable(app)
            XCTAssertTrue(readable.ok && readable.drags == 0, "\(slug) arrived by itself: \(readable.detail)")
            stamp("arrived \(slug): \(canvas.frame), \(Self.axisRow(app).detail)")
            shot(app, "skt-\(slug)-arrived")

            for round in 1...3 {
                var slider = A2Lesson.element(app, "lesson.scene.slider").frame
                let edge = canvas.frame.maxY + 10
                drag(app, from: CGPoint(x: slider.maxX - 13, y: (max(slider.minY, edge) + slider.maxY) / 2), toX: slider.midX)
                stamp("round \(round) back: \(probe(app)), canvas \(canvas.frame.size)")
                XCTAssertFalse(A2Lesson.element(app, "lesson.scene.explained").exists, probe(app))
                let problems = Self.runningFits(app, "\(slug) round \(round)")
                XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
                let row = Self.axisRow(app)
                XCTAssertTrue(row.whole && row.ink > 0, "\(slug) round \(round), running: \(row.detail)")

                slider = A2Lesson.element(app, "lesson.scene.slider").frame
                drag(app, from: CGPoint(x: slider.midX, y: slider.midY), toX: slider.maxX - 2)
                usleep(600_000)
                stamp("round \(round) forth: \(probe(app)), canvas \(canvas.frame.size)")
                XCTAssertTrue(A2Lesson.element(app, "lesson.scene.explained").exists, probe(app))
                readable = SK188MotionSceneUITests.explanationReadable(app)
                XCTAssertTrue(readable.ok && readable.drags == 0, "\(slug) round \(round): \(readable.detail)")
                let end = Self.axisRow(app)
                XCTAssertEqual(end.whole, end.ink > 0, "\(slug) round \(round), end: \(end.detail)")
            }

            let prev = app.buttons["lesson.scene.prev"].firstMatch
            let next = app.buttons["lesson.scene.next"].firstMatch
            let atEnd = (canvas.frame, prev.frame, next.frame)
            prev.tap()
            usleep(1_000_000)
            let before = (canvas.frame, prev.frame, next.frame)
            stamp("\(slug) buttons: end canvas \(atEnd.0) prev \(atEnd.1); running canvas \(before.0) prev \(before.1); the buttons move \(before.1.midY - atEnd.1.midY) pt")
            next.tap()
            usleep(1_000_000)
            stamp("rapid start")
            for _ in 0..<6 { prev.tap(); next.tap() }
            prev.tap(); prev.tap(); next.tap(); next.tap()
            usleep(1_500_000)
            stamp("rapid end \(probe(app))")
            XCTAssertTrue(probe(app).contains("cue=\(cues - 1) "), probe(app))
            readable = SK188MotionSceneUITests.explanationReadable(app)
            XCTAssertTrue(readable.ok && readable.drags == 0, "\(slug) after rapid taps: \(readable.detail)")
            XCTAssertEqual(canvas.frame.width, atEnd.0.width, accuracy: 0.5)
            shot(app, "skt-\(slug)-after-rapid")
            app.terminate()
        }
    }

    /// English only and Tiếng Việt only: one line a label (shots), the page fits, the sheet says
    /// the pick.
    func testSK196TesterOneLanguage() throws {
        for (language, key) in [("en_first", "en"), ("vi_first", "vi")] {
            for slug in ["nhat-thuc-va-nguyet-thuc", "bong-doi-theo-gio", "trai-dat-tu-quay-ngay-va-dem", "mat-trang-trang-tron-trang-khuyet"] {
                let (app, pick, cues) = try openPackScene(slug, wrong: true, reduce: true, language: language)
                usleep(800_000)
                var problems = Self.runningFits(app, "\(language) \(slug)")
                shot(app, "skt-\(language)-\(slug)-cue1")
                for _ in 1..<(cues - 1) { app.buttons["lesson.scene.next"].firstMatch.tap() }
                usleep(800_000)
                problems += Self.runningFits(app, "\(language) \(slug) cue \(cues - 1)")
                shot(app, "skt-\(language)-\(slug)-cue\(cues - 1)")
                goToLastCue(app, cues: cues)
                let readable = Self.explanationReadable(app)
                XCTAssertTrue(readable.ok, "\(language) \(slug): \(readable.detail)")
                let words = (pick["label"] as? [String: Any])?[key] as? String ?? "?"
                // Tiếng Việt: the interface is Vietnamese too.
                let said = "\(key == "vi" ? "Em đoán" : "You guessed"): \(words)"
                XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label == %@", said)).firstMatch.exists, "\(language) \(slug): '\(said)'")
                stamp("\(language) \(slug) explained: canvas \(A2Lesson.element(app, "lesson.scene.canvas").frame.size), \(readable.detail), row \(Self.axisRow(app).detail)")
                shot(app, "skt-\(language)-\(slug)-explained")
                XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
                app.terminate()
            }
        }
    }

    /// XXXL on the real Moon and eclipse (long sheets), Song ngữ: every control by scrolling,
    /// the sheet from its first line to its last.
    func testSK196TesterLargeTextRealPack() throws {
        for slug in ["mat-trang-trang-tron-trang-khuyet", "nhat-thuc-va-nguyet-thuc"] {
            let (app, _, cues) = try openPackScene(slug, wrong: true, reduce: true, category: "UICTContentSizeCategoryXXXL")
            usleep(800_000)
            let canvas = A2Lesson.element(app, "lesson.scene.canvas")
            stamp("XXXL \(slug) running: canvas \(canvas.frame)")
            shot(app, "skt-xxxl-\(slug)-running")
            for id in ["lesson.scene.slider", "lesson.scene.prev", "lesson.scene.play", "lesson.scene.next", "lesson.scene.subtitle"] {
                let reach = Self.reachable(app, id)
                XCTAssertTrue(reach.ok, "\(slug) running \(id): \(reach.detail)")
            }
            XCTAssertTrue(app.buttons["lesson.scene.next"].firstMatch.isHittable)
            shot(app, "skt-xxxl-\(slug)-running-bottom")
            for _ in 1..<cues {
                let reach = Self.reachable(app, "lesson.scene.next")
                XCTAssertTrue(reach.ok, reach.detail)
                app.buttons["lesson.scene.next"].firstMatch.tap()
            }
            let sheet = A2Lesson.element(app, "lesson.scene.explained")
            XCTAssertTrue(sheet.waitForExistence(timeout: 3))
            usleep(1_500_000)
            stamp("XXXL \(slug) explained: canvas \(canvas.frame), sheet \(sheet.frame), arrow \(app.buttons["lesson.explorer.next"].firstMatch.frame)")
            shot(app, "skt-xxxl-\(slug)-explained-arrived")
            XCTAssertTrue(sheet.frame.minY >= canvas.frame.maxY - 0.5, "the sheet shows from its first line: \(sheet.frame)")
            for id in ["lesson.scene.explained", "lesson.scene.prev", "lesson.scene.play", "lesson.scene.next", "lesson.scene.slider", "lesson.scene.cue_count", "lesson.scene.explained"] {
                let reach = Self.reachable(app, id)
                stamp("XXXL \(slug) explained \(id): \(reach.detail)")
                XCTAssertTrue(reach.ok, "\(slug) explained \(id): \(reach.detail)")
                shot(app, "skt-xxxl-\(slug)-reach-\(id)")
            }
            XCTAssertTrue(app.buttons["lesson.explorer.next"].firstMatch.isHittable)
            app.terminate()
        }
    }
}
