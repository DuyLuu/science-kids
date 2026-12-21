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
        XCTAssertTrue(element(app, "lesson.scene.guess").exists, "the question folds into the guess strip")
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
        shot(app, "sk188-03-explained-wrong")
        drag(slider, from: 1.0, to: 0.0)
        XCTAssertTrue(element(app, "lesson.scene.subtitle").waitForExistence(timeout: 3), "back from the last cue: the running layout again")
        XCTAssertTrue(element(app, "lesson.scene.subtitle").label.contains(scene.cueSay[0]), "and the new Moon's line")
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

    /// iPhone 16 (844 pt): at the end (strip with the explanation) the page fits with the arrow
    /// on screen; with large text (XXXL) the page scrolls and nothing is cut; the audit passes.
    func testSK188FitsAndLargeText() throws {
        let scene = try Scene.load()
        for category in ["UICTContentSizeCategoryL", "UICTContentSizeCategoryXXXL"] {
            let app = launch(reduceMotion: true, extra: ["-UIPreferredContentSizeCategoryName", category])
            toScene(app, warmup: scene.warmup)
            A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
            XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
            for _ in 1..<scene.cueCount { A2Lesson.tap(app, "lesson.scene.next") }
            XCTAssertTrue(element(app, "lesson.scene.explanation").waitForExistence(timeout: 3))
            let window = app.windows.firstMatch.frame
            let arrow = app.buttons["lesson.explorer.next"].firstMatch
            XCTAssertTrue(arrow.isHittable, "\(category): the arrow on screen")
            XCTAssertTrue(window.contains(arrow.frame), "\(category): \(arrow.frame) in \(window)")
            if category == "UICTContentSizeCategoryL" {
                XCTAssertFalse(element(app, "lesson.scene.guess").exists, "at the end the guess folds into the explanation sheet")
                for id in ["lesson.scene.explained", "lesson.scene.canvas", "lesson.scene.slider", "lesson.scene.play"] {
                    let frame = element(app, id).frame
                    XCTAssertTrue(window.contains(frame), "\(id) fits 844 pt without scrolling: \(frame)")
                }
                XCTAssertGreaterThanOrEqual(element(app, "lesson.scene.canvas").frame.height, 180, "the scene stays readable")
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
            }
            shot(app, "sk188-06-fit-\(category == "UICTContentSizeCategoryL" ? "default" : "xxxl")")
            app.terminate()
        }
    }

    /// Vòng 2 (tester lỗi 2): iPhone 16 at the default text size, the running layout (guess
    /// strip, scene, axis row, slider, buttons, subtitle) of every cue but the last fits on screen
    /// above the arrow, the subtitle whole, the scene at least 180 pt; for the three scenes.
    func testSK188SubtitleFitsWhileRunning() throws {
        for (index, entry) in Self.allScenes.enumerated() {
            let scene = try Scene.load(Self.fixtureDir.appendingPathComponent(entry.file))
            let app = launch(reduceMotion: true, lesson: entry.id)
            toScene(app, warmup: scene.warmup)
            A2Lesson.tap(app, "lesson.scene.option.\(scene.wrongOption)")
            XCTAssertTrue(element(app, "lesson.scene.canvas").waitForExistence(timeout: 5))
            let window = app.windows.firstMatch.frame
            let arrow = app.buttons["lesson.explorer.next"].firstMatch
            for cue in 0..<(scene.cueCount - 1) {
                if cue > 0 { A2Lesson.tap(app, "lesson.scene.next") }
                XCTAssertTrue(waitProbe(app, timeout: 3) { $0.contains("cue=\(cue) ") }, probe(app))
                let subtitle = element(app, "lesson.scene.subtitle")
                XCTAssertTrue(subtitle.waitForExistence(timeout: 2), "scene \(index + 1) cue \(cue + 1): the subtitle")
                XCTAssertTrue(subtitle.label.contains(scene.cueSay[cue]), subtitle.label)
                XCTAssertTrue(window.contains(subtitle.frame), "scene \(index + 1) cue \(cue + 1): the subtitle \(subtitle.frame) in \(window)")
                XCTAssertLessThanOrEqual(subtitle.frame.maxY, arrow.frame.minY, "scene \(index + 1) cue \(cue + 1): above the arrow's bar")
                for id in ["lesson.scene.guess", "lesson.scene.canvas", "lesson.scene.slider", "lesson.scene.play"] {
                    XCTAssertTrue(window.contains(element(app, id).frame), "scene \(index + 1) cue \(cue + 1): \(id) \(element(app, id).frame)")
                }
                XCTAssertGreaterThanOrEqual(element(app, "lesson.scene.canvas").frame.height, 179.5, "the scene stays readable")
                if cue == 1 { shot(app, "sk188-07-running-\(["moon", "echo", "storm"][index])") }
            }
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
                labelsEN: (scene["layers"] as? [[String: Any]] ?? []).filter { $0["kind"] as? String == "label" }.map { en($0["label"]) }
            )
        }
    }
}
