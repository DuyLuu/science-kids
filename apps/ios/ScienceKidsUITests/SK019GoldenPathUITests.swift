import XCTest

/// SK-019 (tester 13/12): the pieces the golden-path run of the three age groups still lacked, on
/// one iPhone 16, muted (`SKApp.make()`, SK-113). The lessons are read from the built pack
/// (`Pack`, `LessonFixture`), never written here.
///
/// - `testExplorerTouchTargetsAndAudit`: Explorer *What animals eat* (`naming-and-grouping-animals`
///   lesson 6, baskets) Khởi động → Thưởng; every hittable button and switch measured against the
///   B7.8 floor (72 pt), `performAccessibilityAudit` on the key screens.
/// - `testScientistTouchTargetsAndAudit`: Scientist lesson 2 of `earth-sun-and-moon` (experiment)
///   Khởi động → Thưởng, floor 48 pt (48–56 pt are listed as "góp ý", not failures).
/// - `testLargestTextEveryGroup`: one lesson per group at AccessibilityXXXL (the app caps at
///   `Tokens.Typography.DynamicType.maxCategory`); on every screen the `.textClipped` audit, every
///   static text inside the window (sideways), none crossing a button.
/// - `testSystemReduceMotionExplorerAndScientist`: skipped unless the simulator has Reduce Motion
///   on (`xcrun simctl spawn <udid> defaults write com.apple.Accessibility ReduceMotionEnabled
///   -bool YES`); no `-SKReduceMotion`; the card flying into a basket and the reward card must not
///   change between shots 0.3 s apart.
///
/// Findings go to the log as `SK019 TOUCH|AUDIT|TEXT|MOTION …` lines and to the attachments; shots
/// to `SK_SHOT_DIR` (`TEST_RUNNER_SK_SHOT_DIR`). Run once.
@MainActor
final class SK019GoldenPathUITests: XCTestCase {
    static let explorerTopic = "naming-and-grouping-animals"
    static let scientistTopic = "earth-sun-and-moon"
    /// B7.8 floors in pt.
    static let floors: [String: CGFloat] = ["explorer": 72, "discoverer": 56, "scientist": 48]
    static let largest = ["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityXXXL"]

    /// What a screen hook does.
    struct Screen {
        let name: String
        /// Worth a full `performAccessibilityAudit` (the others are only measured).
        let audit: Bool
    }

    private var pack: Pack!
    private var problems: [String] = []
    private var suggestions: [String] = []
    private var measuredScreens = 0
    private var measuredElements = 0
    private var auditedScreens: [String] = []
    private var auditCounts: [String: Int] = [:]

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        pack = try Pack.load()
    }

    // MARK: - Tests

    func testExplorerTouchTargetsAndAudit() throws {
        let lesson = try packLesson(Self.explorerTopic, 6)
        let app = launch(lesson.id)
        defer { app.terminate() }
        walkExplorer(lesson, app: app, shotTag: "explorer") { screen in
            self.measure(app, group: "explorer", screen: screen.name)
            if screen.audit { try? self.audit(app, group: "explorer", screen: screen.name) }
        }
        report(group: "explorer")
    }

    func testScientistTouchTargetsAndAudit() throws {
        let lesson = try packLesson(Self.scientistTopic, 2)
        XCTAssertTrue(lesson.hasExperiment, "lesson 2 has the experiment")
        let app = launch(lesson.id)
        defer { app.terminate() }
        walkScientist(lesson, app: app, shotTag: "scientist") { screen in
            self.measure(app, group: "scientist", screen: screen.name)
            if screen.audit { try? self.audit(app, group: "scientist", screen: screen.name) }
        }
        report(group: "scientist")
    }

    func testLargestTextEveryGroup() throws {
        let explorer = try packLesson(Self.explorerTopic, 6)
        let scientist = try packLesson(Self.scientistTopic, 2)
        let fixture = try LessonFixture.load()
        let discoverer = try XCTUnwrap(pack.lessons(ofTopic: fixture.topicKey).first { $0.lesson.id == LessonFixture.lessonID }?.lesson,
                                       "Discoverer sample lesson in the pack")
        var perGroup: [(String, Int)] = []

        let e = launch(explorer.id, extra: Self.largest)
        walkExplorer(explorer, app: e, shotTag: "xxxl-explorer") { self.checkLargest(e, group: "explorer", screen: $0.name) }
        e.terminate()
        perGroup.append(("explorer", measuredScreens))

        let before = measuredScreens
        let d = launch(discoverer.id, extra: Self.largest)
        walkDiscoverer(discoverer, app: d, shotTag: "xxxl-discoverer") { self.checkLargest(d, group: "discoverer", screen: $0.name) }
        d.terminate()
        perGroup.append(("discoverer", measuredScreens - before))

        let before2 = measuredScreens
        let s = launch(scientist.id, extra: Self.largest)
        walkScientist(scientist, app: s, shotTag: "xxxl-scientist") { self.checkLargest(s, group: "scientist", screen: $0.name) }
        s.terminate()
        perGroup.append(("scientist", measuredScreens - before2))

        print("SK019 TEXT screens per group: \(perGroup)")
        attach("sk019-xxxl-summary", "screens \(perGroup)\nproblems \(problems.count)\n" + problems.joined(separator: "\n"))
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
    }

    func testSystemReduceMotionExplorerAndScientist() throws {
        try XCTSkipUnless(UIAccessibility.isReduceMotionEnabled, "system Reduce Motion is off")
        let explorer = try packLesson(Self.explorerTopic, 6)
        let scientist = try packLesson(Self.scientistTopic, 2)

        // Explorer: the card tapped into its basket, then the reward card.
        let e = launch(explorer.id, reduceMotion: false)
        defer { e.terminate() }
        var flew = false
        walkExplorer(explorer, app: e, shotTag: "motion-explorer", beforeBasketCards: {
            flew = true
            return self.checkBasketFlyStill(e, explorer)
        }) { screen in
            if screen.name == "reward" { self.checkStill(e, "explorer reward card flip") }
        }
        XCTAssertTrue(flew, "the basket step was reached")

        // Scientist: the reward card.
        let s = launch(scientist.id, reduceMotion: false)
        defer { s.terminate() }
        walkScientist(scientist, app: s, shotTag: "motion-scientist") { screen in
            if screen.name == "reward" { self.checkStill(s, "scientist reward card flip") }
        }
        attach("sk019-motion-summary", "problems \(problems.count)\n" + problems.joined(separator: "\n"))
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
    }

    // MARK: - Walks

    /// An Explorer lesson with baskets, every answer right on the first try. `beforeBasketCards`
    /// runs once the baskets are open (the walk then does not sort them itself).
    private func walkExplorer(_ lesson: Pack.Lesson, app: XCUIApplication, shotTag: String,
                              beforeBasketCards: (() -> String?)? = nil, hook: (Screen) -> Void) {
        XCTAssertEqual(ExplorerBatch.play(lesson)["type"] as? String, "sort_into_groups", "baskets")
        for (index, item) in lesson.warmup.enumerated() {
            if index == 0 {
                _ = app.buttons.firstMatch.waitForExistence(timeout: 20)
                usleep(1_500_000)
                hook(Screen(name: "warmup q1", audit: true))
            }
            ExplorerBatch.answerRight(item, in: app)
            if index == 0 { hook(Screen(name: "warmup q1 result", audit: false)) }
            ExplorerBatch.next(app)
        }
        // Học, page by page.
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        var turns = 0
        while !A2Lesson.element(app, "lesson.play.message").exists, turns < 12 {
            hook(Screen(name: "learn page \(turns + 1)", audit: turns == 0))
            A2Lesson.tap(app, "lesson.explorer.next")
            turns += 1
            _ = A2Lesson.element(app, "lesson.play.message").waitForExistence(timeout: 1)
        }
        // Chơi.
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertTrue(ExplorerBatch.waitAnyBasket(app, groups), "a basket of \(groups.sorted()); \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        hook(Screen(name: "play baskets", audit: true))
        let done = beforeBasketCards?()
        PlayDrag.sortAll(app, lesson.sortCards.filter { $0.key != done }, slug: lesson.slug)
        // Quiz.
        ExplorerBatch.waitQuiz(app, lesson.slug)
        let last = lesson.quiz.count - 1
        for (index, item) in lesson.quiz.enumerated() {
            let name = "quiz q\(index + 1)"
            usleep(800_000) // the choice pictures load
            hook(Screen(name: name, audit: index == 0 || index == last))
            if index == 0 { PackPlay.shot(self, "sk019-\(shotTag)-quiz") }
            ExplorerBatch.answerRight(item, in: app)
            hook(Screen(name: "\(name) result", audit: index == 0))
            ExplorerBatch.next(app)
        }
        recapAndReward(app, shotTag: shotTag, hook: hook)
    }

    /// Scientist lesson with an experiment: Đọc, Chơi board, experiment, quiz, open question.
    private func walkScientist(_ lesson: Pack.Lesson, app: XCUIApplication, shotTag: String, hook: (Screen) -> Void) {
        for (index, item) in lesson.warmup.enumerated() {
            if index == 0 {
                XCTAssertTrue(app.buttons["lesson.progress"].exists || A2Lesson.element(app, "lesson.warmup.tag").waitForExistence(timeout: 20),
                              "Khởi động; \(A2Lesson.screenNow(app))")
                hook(Screen(name: "warmup q1", audit: true))
            }
            PackPlay.answerRight(item, in: app, timeout: 20)
            A2Lesson.next(app)
        }
        // Đọc.
        XCTAssertTrue(A2Lesson.element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10), "Đọc; \(A2Lesson.screenNow(app))")
        var turns = 0
        var sawStop = false
        while !A2Lesson.element(app, "lesson.read.words").exists, turns < 14 {
            turns += 1
            let stop = A2Lesson.element(app, "lesson.read.stop").exists
            hook(Screen(name: stop ? "read stop (think)" : "read paragraph \(turns)", audit: turns == 1 || (stop && !sawStop)))
            if turns == 1 { PackPlay.shot(self, "sk019-\(shotTag)-read1") }
            // SK-186: Dừng lại nghĩ as the child first sees it (XXXL: the choices run under the bar).
            if stop, !sawStop { PackPlay.shot(self, "sk019-\(shotTag)-stop") }
            if stop, let key = lesson.thinkKeys.first {
                sawStop = true
                A2Lesson.tap(app, "lesson.read.think.\(key)")
            }
            A2Lesson.tap(app, "lesson.read.next")
            _ = A2Lesson.element(app, "lesson.read.words").waitForExistence(timeout: 1)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.read.words").exists, "Từ vựng; \(A2Lesson.screenNow(app))")
        hook(Screen(name: "read words", audit: false))
        A2Lesson.tap(app, "lesson.read.next")
        // Chơi board.
        XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 10), "Chơi board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        hook(Screen(name: "play board", audit: true))
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "sk019-\(shotTag)-play")
        // Thí nghiệm.
        if lesson.hasExperiment {
            XCTAssertTrue(A2Lesson.element(app, "lesson.experiment.title").waitForExistence(timeout: 10), "Thí nghiệm; \(A2Lesson.screenNow(app))")
            hook(Screen(name: "experiment materials", audit: true))
            A2Lesson.toggle(app, "lesson.experiment.adult")
            A2Lesson.tap(app, "lesson.experiment.next")
            A2Lesson.tap(app, "lesson.experiment.predict.\(lesson.predictKeys[0])")
            hook(Screen(name: "experiment predict", audit: false))
            A2Lesson.tap(app, "lesson.experiment.next")
            for step in 1...max(lesson.stepCount, 1) {
                XCTAssertTrue(A2Lesson.element(app, "lesson.experiment.step.\(step)").waitForExistence(timeout: 5), "step \(step)")
                if step == 1 {
                    hook(Screen(name: "experiment step 1", audit: false))
                    PackPlay.shot(self, "sk019-\(shotTag)-step1")
                }
                A2Lesson.tap(app, "lesson.experiment.next")
            }
            hook(Screen(name: "experiment observe", audit: false))
            A2Lesson.tap(app, "lesson.experiment.observe.\(lesson.observeKeys[0])")
            XCTAssertTrue(A2Lesson.element(app, "lesson.experiment.explain").waitForExistence(timeout: 3), "Giải thích")
            hook(Screen(name: "experiment explain", audit: false))
            A2Lesson.tap(app, "lesson.experiment.next")
        }
        // Quiz.
        A2Lesson.waitQuiz(app)
        for (index, item) in lesson.quiz.enumerated() {
            usleep(800_000)
            hook(Screen(name: "quiz q\(index + 1)", audit: index == 0))
            if index == 0 { PackPlay.shot(self, "sk019-\(shotTag)-quiz") }
            PackPlay.answerRight(item, in: app)
            if index == 0 { hook(Screen(name: "quiz q1 result", audit: false)) }
            A2Lesson.next(app)
        }
        // Câu hỏi mở.
        XCTAssertTrue(A2Lesson.element(app, "lesson.open.prompt").waitForExistence(timeout: 10), "Câu hỏi mở; \(A2Lesson.screenNow(app))")
        hook(Screen(name: "open question", audit: true))
        A2Lesson.tap(app, "lesson.open.reveal")
        XCTAssertTrue(A2Lesson.element(app, "lesson.open.sample").waitForExistence(timeout: 3), "the model answer")
        if let key = lesson.pointKeys.first { A2Lesson.toggle(app, "lesson.open.point.\(key)") }
        hook(Screen(name: "open question answer", audit: false))
        A2Lesson.tap(app, "lesson.open.next")
        recapAndReward(app, shotTag: shotTag, hook: hook)
    }

    /// The Discoverer sample lesson (baskets), every answer right.
    private func walkDiscoverer(_ lesson: Pack.Lesson, app: XCUIApplication, shotTag: String, hook: (Screen) -> Void) {
        for (index, item) in lesson.warmup.enumerated() {
            if index == 0 {
                XCTAssertTrue(A2Lesson.element(app, "lesson.warmup.tag").waitForExistence(timeout: 20), "Khởi động; \(A2Lesson.screenNow(app))")
                hook(Screen(name: "warmup q1", audit: true))
            }
            PackPlay.answerRight(item, in: app, timeout: 20)
            A2Lesson.next(app)
        }
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        hook(Screen(name: "learn page 1", audit: true))
        A2Lesson.learn(app)
        hook(Screen(name: "play baskets", audit: true))
        PackPlay.shot(self, "sk019-\(shotTag)-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        A2Lesson.waitQuiz(app)
        for (index, item) in lesson.quiz.enumerated() {
            usleep(800_000)
            hook(Screen(name: "quiz q\(index + 1)", audit: true))
            if index == 0 { PackPlay.shot(self, "sk019-\(shotTag)-quiz") }
            PackPlay.answerRight(item, in: app)
            hook(Screen(name: "quiz q\(index + 1) result", audit: true))
            A2Lesson.next(app)
        }
        recapAndReward(app, shotTag: shotTag, hook: hook)
    }

    private func recapAndReward(_ app: XCUIApplication, shotTag: String, hook: (Screen) -> Void) {
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        hook(Screen(name: "recap 1", audit: true))
        let next = app.buttons["lesson.recap.next"].firstMatch
        if next.waitForExistence(timeout: 2) {
            next.tap()
            _ = A2Lesson.element(app, "lesson.recap.objective").waitForExistence(timeout: 5)
            hook(Screen(name: "recap 2", audit: false))
        }
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(A2Lesson.element(app, "lesson.reward.title").waitForExistence(timeout: 15), "Thưởng; \(A2Lesson.screenNow(app))")
        // The system Reduce Motion test reads the card flip the moment the title shows.
        hook(Screen(name: "reward", audit: true))
        usleep(1_500_000)
        PackPlay.shot(self, "sk019-\(shotTag)-reward")
    }

    // MARK: - Checks

    /// Hittable buttons and switches: size against the group's floor, and a label.
    private func measure(_ app: XCUIApplication, group: String, screen: String) {
        let floor = Self.floors[group] ?? 48
        // Frames only: `isHittable` throws on a card the sideways strip has not scrolled to
        // ("Activation point invalid", seen on the Scientist board). On screen = the frame lies
        // inside the window.
        let window = app.windows.firstMatch.frame.insetBy(dx: -1, dy: -1)
        var elements = app.buttons.allElementsBoundByIndex + app.switches.allElementsBoundByIndex
        elements = elements.filter { !$0.frame.isEmpty && window.contains($0.frame) }
        var below: [String] = []
        for element in elements {
            let frame = element.frame
            let name = element.identifier.isEmpty ? element.label : element.identifier
            if element.label.isEmpty { problems.append("[\(group)] \(screen): control without label '\(name)' \(frame)") }
            if frame.width < floor - 0.5 || frame.height < floor - 0.5 {
                below.append("'\(name)' \(Int(frame.width.rounded()))×\(Int(frame.height.rounded()))")
                problems.append("[\(group)] \(screen): '\(name)' is \(frame.width)×\(frame.height), under \(Int(floor)) pt")
            } else if group == "scientist", frame.width < 55.5 || frame.height < 55.5 {
                suggestions.append("[\(group)] \(screen): '\(name)' is \(Int(frame.width.rounded()))×\(Int(frame.height.rounded())) (48–56 pt)")
            }
        }
        measuredScreens += 1
        measuredElements += elements.count
        print("SK019 TOUCH \(group) | \(screen) | n=\(elements.count) | below \(Int(floor)) pt: \(below.count) \(below)")
    }

    /// SK-186: the Chơi screens whose mascot bubble prints a VI line under the EN one. There the
    /// audit's `.elementDetection` ("Potentially inaccessible text") names no element although the
    /// VI line is in the bubble's label (and, tried, as its own static text with its exact frame):
    /// hiding that line alone makes it go; text colour, shrink, the probes, the basket's tags and
    /// name changed nothing. An issue that names an element still fails.
    static let playBubbleScreens: Set<String> = ["play baskets", "play board"]

    /// `performAccessibilityAudit`, one pass over the types of `LessonUITests.testAccessibilityAudit`;
    /// the same findings allowed.
    private func audit(_ app: XCUIApplication, group: String, screen: String) throws {
        let started = Date()
        let window = app.windows.firstMatch.frame
        var found = 0
        let types: XCUIAccessibilityAuditType = [.contrast, .elementDetection, .hitRegion, .sufficientElementDescription, .trait, .textClipped, .dynamicType]
        try app.performAccessibilityAudit(for: types) { issue in
            let label = issue.element?.label ?? "-"
            if let frame = issue.element?.frame, Self.isProbe(frame) { return true }
            let line = "[\(group)] audit \(screen): \(issue.auditType.rawValue) \(issue.compactDescription) · "
                + (issue.element.map { "\($0.elementType.rawValue) '\($0.label)' \($0.frame)" } ?? "-")
            print("SK019 AUDIT raw \(line) | \(issue.detailedDescription)")
            self.auditCounts[String(describing: issue.auditType.rawValue), default: 0] += 1
            if issue.auditType == .dynamicType, issue.compactDescription.contains("partially") { return true }
            if let frame = issue.element?.frame, !window.insetBy(dx: -1, dy: -1).contains(frame) { return true }
            if issue.auditType == .contrast {
                // Decision 13/12: contrast is a note for the designer, not a failure.
                if label.contains("\u{2007}?\u{2007}") { return true }
                self.suggestions.append("[contrast] \(group) \(screen): '\(label)' \(issue.element?.frame ?? .zero) · \(issue.compactDescription)")
                return true
            }
            if issue.auditType == .textClipped, label == "fish" { return true }
            if issue.auditType == .elementDetection, issue.element == nil, Self.playBubbleScreens.contains(screen) {
                // SK-186: a note, not a failure (reason in the ticket, "Quyết định đã ghi" 3).
                self.suggestions.append("[elementDetection] \(group) \(screen): no element named (SK-186 known false positive on the play bubble's VI line)")
                return true
            }
            found += 1
            self.problems.append(line)
            if let element = issue.element { self.saveIssueShot(element, "sk019-audit-\(group)-\(screen)-\(label)") }
            return true
        }
        auditedScreens.append("\(group)/\(screen)")
        print("SK019 AUDIT \(group) | \(screen) | issues \(found) | \(String(format: "%.1f", Date().timeIntervalSince(started))) s")
        settle(app, after: "audit \(screen)")
    }

    /// Largest text: `.textClipped` audit, every static text inside the window sideways, none
    /// crossing a button's edge (a text inside its button is that button's label).
    private func checkLargest(_ app: XCUIApplication, group: String, screen: String) {
        measuredScreens += 1
        let window = app.windows.firstMatch.frame
        var issues = 0
        do {
            try app.performAccessibilityAudit(for: .textClipped) { issue in
                if let frame = issue.element?.frame, !window.insetBy(dx: -1, dy: -1).contains(frame) { return true }
                if let frame = issue.element?.frame, Self.isProbe(frame) { return true }
                let label = issue.element?.label ?? "-"
                if label == "fish" { return true }
                issues += 1
                let line = "[\(group) XXXL] \(screen): textClipped \(issue.compactDescription) · '\(label)' \(issue.element?.frame ?? .zero)"
                print("SK019 TEXT audit \(line)")
                self.problems.append(line)
                if let element = issue.element { self.saveIssueShot(element, "sk019-xxxl-\(group)-\(screen)-\(label)") }
                return true
            }
        } catch {
            problems.append("[\(group) XXXL] \(screen): audit threw \(error)")
        }
        // SK-186: an element of a scroll view is seen only inside the scroll view's frame (the
        // intersection of every scroll view it is in); the rest is scrolled out of sight, under
        // the fixed button bar or past the sideways strip's edge. Which scroll view an element is
        // in comes from the tree (one `snapshot()`), not from frames: text wholly below the
        // scroll view's frame ("No marks here. Read on to check." at y 770 under the bar, 13/12
        // and 17/12) intersects no scroll frame, so the old frame test took it for fixed text,
        // and a scroll view's button running under the bar "crossed" the bar's words.
        // `Seen.frame` is the part in sight; an element scrolled wholly out of sight is left out.
        struct Seen { let label: String; let identifier: String; let frame: CGRect; let inScroll: Bool }
        var seenTexts: [Seen] = [], seenButtons: [Seen] = []
        func walk(_ node: XCUIElementSnapshot, clip: CGRect?) {
            var clip = clip
            if node.elementType == .scrollView, !node.frame.isEmpty {
                clip = clip.map { $0.intersection(node.frame) } ?? node.frame
            }
            let kind = node.elementType
            if kind == .staticText || kind == .button || kind == .switch, !node.frame.isEmpty, node.frame.intersects(window) {
                let part = clip.map { node.frame.intersection($0) } ?? node.frame
                if !part.isNull, part.width >= 1, part.height >= 1 {
                    let seen = Seen(label: node.label, identifier: node.identifier, frame: part, inScroll: clip != nil)
                    if kind == .staticText {
                        if !Self.isProbe(node.frame) { seenTexts.append(seen) }
                    } else {
                        seenButtons.append(seen)
                    }
                }
            }
            for child in node.children { walk(child, clip: clip) }
        }
        do {
            walk(try app.snapshot(), clip: nil)
        } catch {
            problems.append("[\(group) XXXL] \(screen): snapshot threw \(error)")
        }
        let buttons = seenButtons.map { ($0, $0.frame) }
        var outside = 0, crossing = 0
        let texts = seenTexts
        // Text inside a scroll view is not checked against buttons (the scroll view's own
        // buttons move with it); text outside every scroll view is checked against the part in
        // sight of every button outside every scroll view. A scroll view's button under fixed
        // text is not "crossing" either: the fixed rows are drawn over the scroll view, which
        // slides under them (Tổng kết's page bar over the word cards, whose scroll view runs to
        // the screen's bottom under the bar, 18/12).
        for text in texts {
            let frame = text.frame, inScroll = text.inScroll
            let inWindowSideways = frame.minX >= window.minX - 1 && frame.maxX <= window.maxX + 1
            if !inWindowSideways {
                outside += 1
                problems.append("[\(group) XXXL] \(screen): text '\(text.label.prefix(40))' \(frame) leaves the window \(window)")
            }
            let isCounter = text.label.range(of: #"^\d+/\d+$"#, options: .regularExpression) != nil
            if isCounter { continue }
            for (button, box) in buttons where !inScroll && !button.inScroll {
                let overlap = frame.intersection(box)
                if overlap.isNull || overlap.width * overlap.height < 16 { continue }
                if box.insetBy(dx: -1, dy: -1).contains(frame) || frame.insetBy(dx: -1, dy: -1).contains(box) { continue }
                if box.contains(CGPoint(x: frame.midX, y: frame.midY)) { continue } // the button's own label
                crossing += 1
                problems.append("[\(group) XXXL] \(screen): text '\(text.label.prefix(40))' \(frame) crosses button '\(button.identifier.isEmpty ? button.label : button.identifier)' \(box)")
            }
        }
        print("SK019 TEXT \(group) | \(screen) | texts \(texts.count) | clipped \(issues) | outside \(outside) | crossing \(crossing)")
    }

    /// The `-SKPlayProbe` elements are invisible hairlines (a " " 0.33 pt wide): not content, so the
    /// audit must not judge them (Dynamic Type / contrast noise). Filtered by size, not identifier.
    private static func isProbe(_ frame: CGRect) -> Bool { frame.width < 2 || frame.height < 2 }

    /// Two shots 0.3 s apart must be the same picture.
    private func checkStill(_ app: XCUIApplication, _ what: String) {
        let a = XCUIScreen.main.screenshot().pngRepresentation
        usleep(300_000)
        let b = XCUIScreen.main.screenshot().pngRepresentation
        usleep(1_500_000)
        let c = XCUIScreen.main.screenshot().pngRepresentation
        let still = a == b
        print("SK019 MOTION \(what): first==+0.3s \(still), first==settled \(a == c)")
        if !still {
            problems.append("\(what): the screen changed 0.3 s after it showed (Reduce Motion on)")
            for (name, data) in [("a", a), ("b", b), ("c", c)] { saveData(data, "sk019-motion-\(what.replacingOccurrences(of: " ", with: "-"))-\(name)") }
        }
    }

    /// A card tapped into its basket: shots right after the tap, +0.15 s, +0.3 s are the same.
    private func checkBasketFlyStill(_ app: XCUIApplication, _ lesson: Pack.Lesson) -> String? {
        guard let card = lesson.sortCards.first(where: { app.buttons["lesson.shelf.\($0.key)"].firstMatch.exists }) else {
            problems.append("motion: no card on the shelf to tap"); return nil
        }
        let cell = app.buttons["lesson.shelf.\(card.key)"].firstMatch
        cell.tap()
        let a = XCUIScreen.main.screenshot().pngRepresentation
        usleep(150_000)
        let b = XCUIScreen.main.screenshot().pngRepresentation
        usleep(150_000)
        let c = XCUIScreen.main.screenshot().pngRepresentation
        let gone = cell.waitForNonExistence(timeout: 1.5)
        print("SK019 MOTION basket fly: a==b \(a == b), b==c \(b == c), card gone \(gone)")
        if a != b || b != c {
            problems.append("explorer basket: the screen kept changing after the tap (Reduce Motion on)")
            for (name, data) in [("a", a), ("b", b), ("c", c)] { saveData(data, "sk019-motion-basket-\(name)") }
        }
        if !gone {
            // A big card opens first (a tap on a small basket sorts it).
            let mini = app.buttons["lesson.play.zoom.sort.\(card.group)"].firstMatch
            if mini.waitForExistence(timeout: 3) { mini.tap() }
        }
        usleep(PlayDrag.settle)
        return card.key
    }

    // MARK: - Report

    private func report(group: String) {
        let text = "\(group): screens measured \(measuredScreens), controls measured \(measuredElements), "
            + "problems \(problems.count), suggestions \(suggestions.count), audited \(auditedScreens.count) screens \(auditedScreens), "
            + "audit findings by type (raw, before allowances) \(auditCounts)\n"
            + "PROBLEMS\n" + problems.joined(separator: "\n") + "\nSUGGESTIONS\n" + suggestions.joined(separator: "\n")
        print("SK019 REPORT " + text)
        attach("sk019-report-\(group)", text)
        XCTAssertGreaterThanOrEqual(auditedScreens.count, 6, "at least 6 screens audited: \(auditedScreens)")
        XCTAssertTrue(problems.isEmpty, problems.joined(separator: "\n"))
    }

    // MARK: - Helpers

    private func packLesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson, "lesson \(number) of \(topic) is not in content/.build/pack")
    }

    /// Fresh test profile, English interface, the lesson opened, muted; `reduceMotion` false
    /// leaves the app to the system setting.
    private func launch(_ lessonID: String, reduceMotion: Bool = true, extra: [String] = []) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", lessonID]
            + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + extra
        app.launch()
        return app
    }

    private func attach(_ name: String, _ text: String) {
        let attachment = XCTAttachment(string: text)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    private func saveIssueShot(_ element: XCUIElement, _ rawName: String) {
        let name = rawName.replacingOccurrences(of: " ", with: "-").replacingOccurrences(of: "/", with: "-").prefix(120)
        saveData(XCUIScreen.main.screenshot().pngRepresentation, String(name))
    }

    private func saveData(_ data: Data, _ name: String) {
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? data.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }

    /// After an audit cycles the text size the app lays the screen out again: wait until the
    /// buttons stop moving (as `LessonUITests.settle`).
    private func settle(_ app: XCUIApplication, after what: String) {
        let started = Date()
        var previous: [CGRect] = []
        while Date().timeIntervalSince(started) < 10 {
            let frames = app.buttons.allElementsBoundByIndex.map(\.frame)
            if !frames.isEmpty, frames == previous { return }
            previous = frames
            usleep(300_000)
        }
        problems.append("\(what): screen still moving after 10 s")
    }
}
