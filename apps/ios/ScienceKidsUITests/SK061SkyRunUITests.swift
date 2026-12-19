import XCTest

/// SK-061 (ios-dev 20/11): the run-through of Explorer #10 "Bầu trời ngày và đêm" on the built
/// pack: the Explorer map (SK-064: two stages of 5, the last one #6–#10; six stages by Oak year
/// until then; the sky icon), lesson 3 "Mặt Trời mọc, Mặt Trời lặn" played from Khởi động to
/// Thưởng (the order question; SK-078: no Chơi any more, its tray left the pack), the card in the
/// "Sky cards" set, and lesson 2 going from Học to the quiz.
///
/// SK-187 (ios-dev 19/12): the lessons got their Chơi back since SK-078. Lesson 3 plays an
/// Explorer `arrange_board` (a day in order, `row`, one place at a time) and lesson 2 sorts its
/// pictures into two baskets (`sort_into_groups`), so both runs now go Học → Chơi → quiz. The
/// Chơi kind and its cards are read from the pack (`Pack.Lesson.arrangeCards`, `sortCards`), not
/// written here; a lesson whose Chơi left the pack again goes straight from Học to the quiz.
///
/// A run with screenshots, not part of the normal suite: skipped unless `SK_SHOT_DIR` is set
/// (`TEST_RUNNER_SK_SHOT_DIR=<dir> xcodebuild test … -only-testing:ScienceKidsUITests/SK061SkyRunUITests`).
@MainActor
final class SK061SkyRunUITests: XCTestCase {
    private var pack: Pack!
    private var dir: String!
    private let topicKey = "new-sky-day-and-night"

    override func setUp() async throws {
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else {
            throw XCTSkip("SK_SHOT_DIR not set")
        }
        self.dir = dir
        continueAfterFailure = true
        XCUIDevice.shared.orientation = .portrait
        pack = try Pack.load()
    }

    func testSkyTopicRun() throws {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKSyncOff", "YES",
                               "-SKReduceMotion", "YES", "-SKTestProfile", "YES", "-SKResetProfile", "YES"] + PlayDrag.noHint + LearnGate.off
        app.launch()

        // Explorer map.
        let chip = app.buttons["home.group.explorer"].firstMatch
        XCTAssertTrue(chip.waitForExistence(timeout: 20), "no Explorer chip; \(screenNow(app))")
        chip.tap()
        shot(app, "01-explorer-map-top")
        let sky = app.buttons["home.topic.\(topicKey)"].firstMatch
        // SK-064: Explorer has two stages of 5 topics (six by Oak year until then). The map draws
        // its rows lazily: stage 2's post is looked for on the way down to #10.
        var sawStage2 = element(app, "home.segment.2").exists
        var swipes = 0
        while !(sky.exists && sky.isHittable), swipes < 10 {
            app.swipeUp(velocity: .slow)
            swipes += 1
            sawStage2 = sawStage2 || element(app, "home.segment.2").exists
        }
        XCTAssertTrue(sky.exists, "no sky topic on the Explorer map")
        XCTAssertTrue(sawStage2, "no stage 2")
        XCTAssertFalse(element(app, "home.segment.3").exists, "a stage 3")
        XCTAssertTrue(app.buttons["home.topic.new-mountains-rivers-and-seas"].exists, "#9 not on the map")
        XCTAssertFalse(app.buttons["home.topic.new-water-around-us"].exists, "#10 water still on the map")
        shot(app, "02-explorer-map-last-stage")
        for _ in 0..<3 { app.swipeUp(velocity: .slow) }
        let finish = element(app, "home.journey.finish")
        record("finish flag: \(finish.exists ? finish.label : "missing")")
        record("segment 2: \(element(app, "home.segment.2").label)")
        shot(app, "03-explorer-map-finish")
        for _ in 0..<2 where !sky.isHittable { app.swipeDown(velocity: .slow) }
        sky.tap()

        // Topic screen, lesson 3.
        let lesson3 = app.buttons["topic.lesson.3"].firstMatch
        XCTAssertTrue(lesson3.waitForExistence(timeout: 10), "topic screen; \(screenNow(app))")
        shot(app, "04-topic")
        lesson3.tap()
        let lesson = try pack.lesson("mat-troi-moc-mat-troi-lan")

        // Khởi động.
        for (index, item) in lesson.warmup.enumerated() {
            _ = element(app, "lesson.explorer.bubble").waitForExistence(timeout: 10)
            if index == 0 { shot(app, "05-warmup") }
            answerRight(item, in: app)
            if index == 0 { shot(app, "06-warmup-answered") }
            tapNext(app)
        }
        // Học.
        var turns = 0
        while element(app, "lesson.learn.page").waitForExistence(timeout: turns == 0 ? 10 : 2), turns < 12 {
            if turns < 2 { shot(app, "07-learn-\(turns + 1)") }
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            turns += 1
        }
        record("learn pages: \(turns)")
        // SK-187: Chơi as the pack has it (lesson 3: the `arrange_board`), then the quiz.
        play(lesson, in: app, shots: "08-play")
        // Quiz.
        record("quiz formats: \(lesson.quiz.map { "\($0.key):\($0.format)" })")
        for (index, item) in lesson.quiz.enumerated() {
            _ = element(app, "lesson.explorer.bubble").waitForExistence(timeout: 10)
            if item.format == "order_sequence" || index == 0 { shot(app, "11-quiz-\(item.key)-\(item.format)") }
            answerRight(item, in: app)
            if item.format == "order_sequence" { shot(app, "12-quiz-\(item.key)-ordered") }
            tapNext(app)
        }
        // Tổng kết.
        if element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10) {
            shot(app, "13-recap-1")
            app.buttons["lesson.recap.next"].firstMatch.tap()
            _ = element(app, "lesson.recap.objective").waitForExistence(timeout: 5)
            shot(app, "14-recap-2")
            app.buttons["lesson.recap.to_reward"].firstMatch.tap()
        }
        // Thưởng.
        XCTAssertTrue(element(app, "lesson.reward.stars").waitForExistence(timeout: 15), "Thưởng; \(screenNow(app))")
        shot(app, "15-reward")
        let sticker = app.buttons["lesson.reward.sticker"].firstMatch
        if sticker.exists { record("sticker: \(sticker.label)"); sticker.tap() }
        shot(app, "16-reward-stuck")
        let home = app.buttons["lesson.reward.home"].firstMatch
        if home.waitForExistence(timeout: 5) { home.tap() }

        // The card in its set.
        let cards = app.buttons["tab.cards"].firstMatch
        if cards.waitForExistence(timeout: 10) {
            cards.tap()
            let setName = app.staticTexts["Thẻ bầu trời"].firstMatch
            var s = 0
            while !setName.exists, s < 10 { app.swipeUp(velocity: .slow); s += 1 }
            XCTAssertTrue(setName.exists, "no \"Thẻ bầu trời\" set on Thẻ; \(screenNow(app))")
            shot(app, "17-cards-sky-set")
        } else {
            XCTFail("no cards tab; \(screenNow(app))")
        }

        // Lesson 2: the shelf only.
        let lesson2 = try pack.lesson("ngay-va-dem")
        app.terminate()
        let again = SKApp.make()
        again.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKSyncOff", "YES",
                                 "-SKReduceMotion", "YES", "-SKTestProfile", "YES", "-SKOpenLesson", lesson2.id] + PlayDrag.noHint + LearnGate.off
        again.launch()
        for item in lesson2.warmup {
            _ = element(again, "lesson.explorer.bubble").waitForExistence(timeout: 15)
            answerRight(item, in: again)
            tapNext(again)
        }
        turns = 0
        while element(again, "lesson.learn.page").waitForExistence(timeout: turns == 0 ? 10 : 2), turns < 12 {
            again.buttons["lesson.explorer.next"].firstMatch.tap()
            turns += 1
        }
        // SK-187: lesson 2's Chơi (the baskets since SK-078 took its shelf), then its quiz.
        play(lesson2, in: again, shots: "18-lesson2-play")
        ExplorerBatch.waitQuiz(again, lesson2.slug)
        record("lesson 2: Chơi \(lesson2.sortCards.isEmpty ? (lesson2.arrangeCards.isEmpty ? "none" : "arrange_board") : "sort_into_groups"), then the quiz")
        shot(again, "19-lesson2-quiz")
    }

    /// SK-187: Chơi of an Explorer lesson as the pack has it: the `arrange_board` one place at a
    /// time, or every card into its basket, then the arrow; without `play`, Học went to the quiz.
    /// Shots `<shots>-start` (the Chơi screen) and, for a board, `<shots>-done`.
    private func play(_ lesson: Pack.Lesson, in app: XCUIApplication, shots: String) {
        guard lesson.hasPlay else {
            XCTAssertFalse(element(app, "lesson.play.message").waitForExistence(timeout: 2), "\(lesson.slug): no Chơi in the pack; \(screenNow(app))")
            record("\(lesson.slug): no Chơi")
            return
        }
        XCTAssertTrue(element(app, "lesson.play.message").waitForExistence(timeout: 10), "\(lesson.slug): Chơi; \(screenNow(app))")
        if !lesson.arrangeCards.isEmpty {
            let first = app.buttons["lesson.arrange.card.\(lesson.arrangeCards[0])"].firstMatch
            XCTAssertTrue(first.waitForExistence(timeout: 10), "\(lesson.slug): the board; \(screenNow(app))")
            usleep(PlayDrag.settle)
            shot(app, "\(shots)-start")
            PlayDrag.arrangeAll(app, lesson.arrangeCards, slug: lesson.slug, tapDone: false)
            usleep(PlayDrag.settle)
            shot(app, "\(shots)-done")
            record("\(lesson.slug): Chơi arrange_board \(lesson.arrangeCards)")
            let done = app.buttons["lesson.play.done"].firstMatch
            if done.waitForExistence(timeout: 5) { done.tap() }
        } else {
            let groups = Set(lesson.sortCards.map(\.group))
            XCTAssertTrue(ExplorerBatch.waitAnyBasket(app, groups), "\(lesson.slug): a basket of \(groups.sorted()); \(screenNow(app))")
            usleep(PlayDrag.settle)
            shot(app, "\(shots)-start")
            record("\(lesson.slug): Chơi sort_into_groups \(lesson.sortCards.map(\.key))")
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        }
    }

    // MARK: - Helpers (as in SK047FlowUITests)

    private func record(_ line: String) {
        let path = URL(fileURLWithPath: dir).appendingPathComponent("notes.txt")
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        let old = (try? String(contentsOf: path, encoding: .utf8)) ?? ""
        try? (old + line + "\n").write(to: path, atomically: true, encoding: .utf8)
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    private func answerRight(_ item: Pack.Item, in app: XCUIApplication) {
        switch item.format {
        case "true_false":
            tapElement(app, "lesson.tf.\(item.isTrue)")
        case "fill_blank_bank":
            for key in item.rightKeys { tapElement(app, "lesson.bank.\(key)") }
        case "order_sequence":
            for key in item.answerOrder { tapElement(app, "lesson.order.card.\(key)") }
        case "picture_bar_chart":
            tapElement(app, "lesson.bar.\(item.rightKeys[0])")
        case "multi_choice":
            for key in item.rightKeys { tapElement(app, "lesson.choice.\(key)") }
            tapElement(app, "lesson.check")
        default:
            tapElement(app, "lesson.choice.\(item.rightKeys[0])")
        }
    }

    private func tapNext(_ app: XCUIApplication) {
        let discoverer = app.buttons["lesson.result.next"].firstMatch
        if discoverer.waitForExistence(timeout: 3) {
            discoverer.tap()
            return
        }
        let explorer = app.buttons["lesson.explorer.next"].firstMatch
        XCTAssertTrue(explorer.waitForExistence(timeout: 8), "no arrow after the question; \(screenNow(app))")
        explorer.tap()
    }

    private func tapElement(_ app: XCUIApplication, _ identifier: String, file: StaticString = #filePath, line: UInt = #line) {
        let target = app.buttons[identifier].firstMatch
        if !target.waitForExistence(timeout: 10) {
            XCTFail("no button \(identifier); \(screenNow(app))", file: file, line: line)
            return
        }
        let bottom = app.windows.firstMatch.frame.maxY - 100
        var swipes = 0
        // SK-073: a Chơi page that fits does not scroll, and a swipe on it drags a picture (then
        // locks touches 0.3 s): a shelf picture is tapped as soon as it is hittable.
        let onShelf = identifier.hasPrefix("lesson.shelf.")
        while swipes < 4, !target.isHittable || (!onShelf && target.frame.maxY > bottom) {
            app.swipeUp(velocity: .slow)
            swipes += 1
        }
        guard target.isHittable else {
            XCTFail("button \(identifier) never came into view", file: file, line: line)
            return
        }
        target.tap()
    }

    private func screenNow(_ app: XCUIApplication) -> String {
        "buttons \(app.buttons.allElementsBoundByIndex.prefix(30).map(\.identifier))"
    }

    private func shot(_ app: XCUIApplication, _ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
