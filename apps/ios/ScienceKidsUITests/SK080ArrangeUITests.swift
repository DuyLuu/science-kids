import XCTest

/// SK-080 đợt 1, criteria "iPhone 16": the `arrange_board` Chơi and question on the iOS test
/// lessons (played from the repo's folder with `-SKContentFolder`: no audio, stand-in pictures)
/// until content-editor writes the real lessons (Explorer #8 bài 1, *Sông hồ* 1, 3, 5, 6):
///
/// - `explorer/fixture-explorer-arrange/01` (`cycle`, ô mốc trứng, 3 cards) and `/02` (`row`);
/// - `discoverer/fixture-discoverer-arrange/01` (`stack` 4 tiers with words, background picture;
///   câu 5 `axis`) and `/02` (`row` with named arrows).
///
/// VoiceOver labels are read in English (`-AppleLanguages (en)`); a fixed place says "placed
/// already", a locked one "locked", a revealed one "the right card"; the lit place's value is
/// "The lit place". Screens are attached (and written to `SK_SHOT_DIR` when set).
@MainActor
final class SK080ArrangeUITests: XCTestCase {
    static let explorerCycle = "00000000-0000-4000-8000-000000008002"
    static let explorerRow = "00000000-0000-4000-8000-000000008003"
    static let discovererStack = "00000000-0000-4000-8000-000000008012"
    static let discovererRow = "00000000-0000-4000-8000-000000008013"

    override func setUp() {
        continueAfterFailure = false
    }

    // MARK: Explorer, one place at a time

    /// The place after the fixed egg lights; a wrong card hops back (no mark), twice wrong lights
    /// the right card ("Answer"); the right card goes in and the next place lights; no check
    /// button; done → the arrow, then the quiz, Chơi counted.
    func testExplorerCycleOnePlaceAtATime() throws {
        let app = launch(Self.explorerCycle, reduceMotion: false)
        XCTAssertTrue(slot(app, "arrange_s1").label.contains("placed already"), "the fixed egg: \(slot(app, "arrange_s1").label)")
        XCTAssertEqual(slot(app, "arrange_s2").value as? String, "The lit place")
        XCTAssertFalse(app.buttons["lesson.arrange.check"].exists, "Explorer has no check button")
        shot(app, "sk080-e01-cycle-start")

        card(app, "arrange_frog").tap()
        usleep(500_000)
        XCTAssertTrue(card(app, "arrange_frog").exists, "a wrong card is back in the bank")
        XCTAssertEqual(slot(app, "arrange_s2").value as? String, "The lit place", "the same place stays lit")
        shot(app, "sk080-e02-cycle-wrong")
        card(app, "arrange_froglet").tap()
        usleep(500_000)
        XCTAssertTrue(card(app, "arrange_tadpole").waitForExistence(timeout: 2))
        shot(app, "sk080-e03-cycle-hinted")

        card(app, "arrange_tadpole").tap()
        XCTAssertTrue(card(app, "arrange_tadpole").waitForNonExistence(timeout: 3), "the right card leaves the bank")
        XCTAssertTrue(slot(app, "arrange_s2").label.contains("Tadpole"), "in place 2: \(slot(app, "arrange_s2").label)")
        XCTAssertEqual(slot(app, "arrange_s3").value as? String, "The lit place", "the next place lights")
        card(app, "arrange_froglet").tap()
        usleep(400_000)
        card(app, "arrange_frog").tap()
        let done = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(done.waitForExistence(timeout: 5), "done: the arrow; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.message").label.contains("Frogs lay eggs again")
                      || A2Lesson.element(app, "lesson.play.message").label.contains("Ếch lại đẻ trứng"), "messages.done")
        shot(app, "sk080-e04-cycle-done")
        done.tap()
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.completed").waitForExistence(timeout: 5))
        XCTAssertEqual(A2Lesson.element(app, "lesson.play.completed").value as? String, "true", "Chơi counted as played")
    }

    /// Reduce Motion: no hop; the board plays the same.
    func testExplorerRowReduceMotion() throws {
        let app = launch(Self.explorerRow, reduceMotion: true)
        XCTAssertEqual(slot(app, "arrange_s1").value as? String, "The lit place", "row lights left to right")
        card(app, "arrange_hen").tap()
        usleep(400_000)
        shot(app, "sk080-e05-row-rm-wrong")
        for key in ["arrange_egg", "arrange_chick", "arrange_hen"] {
            card(app, key).tap()
            usleep(400_000)
        }
        XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 5), "done; \(A2Lesson.screenNow(app))")
        shot(app, "sk080-e06-row-rm-done")
    }

    // MARK: Discoverer, place then check

    /// `stack`: the check is dim until the board is full; tap a card, then a place; swap; check 1
    /// with two wrong → two places lock, two cards back, the speaker says it has a hint; check 2
    /// still wrong → the right cards show; the arrow to Quiz; câu 5 `axis` scored like the others.
    func testDiscovererStackThenQuizAxis() throws {
        let app = launch(Self.discovererStack, reduceMotion: true)
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.exists && !check.isEnabled, "dim until every place has a card")
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.xp").exists, "the XP chip")
        shot(app, "sk080-d01-stack-start")

        put(app, "arrange_grass", "arrange_s1")
        put(app, "arrange_soil", "arrange_s1")
        XCTAssertTrue(card(app, "arrange_grass").waitForExistence(timeout: 2), "a full place swaps: the old card is back")
        put(app, "arrange_grass", "arrange_s2")
        put(app, "arrange_groundwater", "arrange_s3")
        put(app, "arrange_rock", "arrange_s4")
        XCTAssertTrue(check.isEnabled, "full: the check is on")
        shot(app, "sk080-d02-stack-full")
        check.tap()
        XCTAssertTrue(slot(app, "arrange_s3").waitForExistence(timeout: 2))
        XCTAssertTrue(slot(app, "arrange_s3").label.contains("locked") && slot(app, "arrange_s4").label.contains("locked"), "right places lock")
        XCTAssertTrue(card(app, "arrange_grass").exists && card(app, "arrange_soil").exists, "wrong cards back in the bank")
        XCTAssertEqual(app.buttons["lesson.play.listen"].firstMatch.label, "Listen to the hint")
        shot(app, "sk080-d03-stack-check1")

        put(app, "arrange_soil", "arrange_s1")
        put(app, "arrange_grass", "arrange_s2")
        check.tap()
        XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 5), "out of checks: done; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(slot(app, "arrange_s1").label.contains("the right card"), "revealed: \(slot(app, "arrange_s1").label)")
        shot(app, "sk080-d04-stack-revealed")
        app.buttons["lesson.play.done"].firstMatch.tap()

        // Quiz: q1 right, then câu 5 `axis` right at the first check.
        A2Lesson.tap(app, "lesson.choice.q1_brain", timeout: 10)
        A2Lesson.next(app)
        XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 10), "câu 5 board; \(A2Lesson.screenNow(app))")
        shot(app, "sk080-d05-quiz-axis")
        for (card, slot) in [("q5_drop", "q5_s1"), ("q5_puddle", "q5_s2"), ("q5_pond", "q5_s3"), ("q5_lake", "q5_s4")] {
            put(app, card, slot)
        }
        app.buttons["lesson.arrange.check"].firstMatch.tap()
        A2Lesson.waitResult(app, "câu 5 right")
        XCTAssertTrue(A2Lesson.element(app, "lesson.result.xp").exists, "right at the first check: xp_per_correct")
        shot(app, "sk080-d06-quiz-axis-right")
    }

    /// `row` with named arrows: right at the first check → done, the chip stamps, the arrow.
    func testDiscovererRowRightFirstCheck() throws {
        let app = launch(Self.discovererRow, reduceMotion: false)
        shot(app, "sk080-d07-row-start")
        for (card, slot) in [("arrange_source", "arrange_s1"), ("arrange_stream", "arrange_s2"), ("arrange_river", "arrange_s3"), ("arrange_sea", "arrange_s4")] {
            put(app, card, slot)
        }
        app.buttons["lesson.arrange.check"].firstMatch.tap()
        XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 5), "done; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(slot(app, "arrange_s4").label.contains("locked"))
        shot(app, "sk080-d08-row-done")
    }

    // MARK: - Helpers

    private func launch(_ lesson: String, reduceMotion: Bool) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", lesson]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        return app
    }

    private func slot(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        A2Lesson.element(app, "lesson.arrange.slot.\(key)")
    }

    private func card(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.arrange.card.\(key)"].firstMatch
    }

    /// Discoverer: tap the card (it lifts), then the place.
    private func put(_ app: XCUIApplication, _ cardKey: String, _ slotKey: String) {
        let target = card(app, cardKey)
        XCTAssertTrue(target.waitForExistence(timeout: 5), "card \(cardKey); \(A2Lesson.screenNow(app))")
        PackPlay.showCard(app, cardKey)
        target.tap()
        usleep(300_000)
        slot(app, slotKey).tap()
        usleep(300_000)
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
}
